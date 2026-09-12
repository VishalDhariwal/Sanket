import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9224;
const OUT = "C:\\Users\\ASUS\\.gemini\\antigravity\\brain\\acd823c5-3d97-4345-a0c4-fea009058c79\\scratch";
const PROFILE = path.join(OUT, "chrome_11_" + Date.now());

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const proc = spawn(CHROME, [
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${PROFILE}`,
    "--headless=new", "--disable-extensions",
    "--disable-gpu=false", "--use-gl=angle", "--use-angle=d3d11",
    "--window-size=1600,900", "--no-sandbox", "--disable-dev-shm-usage",
    "--disable-background-timer-throttling", "--disable-renderer-backgrounding",
    "--disable-backgrounding-occluded-windows",
    "--autoplay-policy=no-user-gesture-required",
    "http://localhost:3000",
  ], { stdio: "ignore" });

  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    await sleep(400);
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const tabs = await r.json();
      const t = tabs.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
      if (t) { wsUrl = t.webSocketDebuggerUrl; break; }
    } catch {}
  }
  if (!wsUrl) { proc.kill(); process.exit(1); }

  const ws = new WebSocket(wsUrl);
  let id = 1;
  const pending = new Map();
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) {
      const { resolve, reject } = pending.get(m.id);
      pending.delete(m.id);
      m.error ? reject(m.error) : resolve(m.result);
    }
  };
  await new Promise((r) => (ws.onopen = r));

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const mid = id++;
      const t = setTimeout(() => { pending.delete(mid); reject(new Error(method)); }, 12000);
      pending.set(mid, {
        resolve: (v) => { clearTimeout(t); resolve(v); },
        reject: (e) => { clearTimeout(t); reject(e); },
      });
      ws.send(JSON.stringify({ id: mid, method, params }));
    });

  await send("Page.enable");
  await send("Runtime.enable");
  await send("Network.enable");
  await send("Network.setCacheDisabled", { cacheDisabled: true });

  console.log("Waiting for app...");
  await sleep(8000);

  const checkpoints = [
    { name: "11_normal", p: 0.87 },       // Phase A — clean video, minimal edge labels
    { name: "11_thermal_mid", p: 0.955 },  // Phase C — thermal transition midpoint
    { name: "11_thermal_full", p: 1.0 },   // Phase D — full thermal + analysis
  ];

  for (const cp of checkpoints) {
    console.log(`→ p=${cp.p} (${cp.name})`);
    await send("Runtime.evaluate", {
      expression: `if (window.__scrollStore) window.__scrollStore.jumpTo(${cp.p});`,
    });
    await sleep(3500);

    try {
      const s = await send("Page.captureScreenshot", { format: "jpeg", quality: 90 });
      if (s?.data) {
        const fp = path.join(OUT, `${cp.name}.jpg`);
        fs.writeFileSync(fp, Buffer.from(s.data, "base64"));
        console.log(`  Saved: ${fp}`);
      }
    } catch (e) { console.error("  Error:", e.message); }
  }

  ws.close();
  proc.kill();
  console.log("Done.");
}
main().catch((e) => { console.error(e); process.exit(1); });
