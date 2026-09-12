import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9255;
const OUT = "C:\\Users\\ASUS\\.gemini\\antigravity\\brain\\acd823c5-3d97-4345-a0c4-fea009058c79\\scratch";
const PROFILE = path.join(OUT, "chrome_15_" + Date.now());

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const proc = spawn(CHROME, [
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${PROFILE}`,
    "--headless=new",
    "--disable-extensions",
    "--disable-gpu=false",
    "--use-gl=angle",
    "--use-angle=d3d11",
    "--window-size=1920,1080",
    "--no-sandbox",
    "--disable-dev-shm-usage",
    "--autoplay-policy=no-user-gesture-required",
    "http://localhost:3000",
  ], { stdio: "ignore" });

  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    await sleep(400);
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const tabs = await r.json();
      const t = tabs.find((x) => x.type === "page" && x.webSocketDebuggerUrl);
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
      const t = setTimeout(() => { pending.delete(mid); reject(new Error(method)); }, 15000);
      pending.set(mid, {
        resolve: (v) => { clearTimeout(t); resolve(v); },
        reject: (e) => { clearTimeout(t); reject(e); },
      });
      ws.send(JSON.stringify({ id: mid, method, params }));
    });

  await send("Page.enable");
  await send("Runtime.enable");
  await sleep(7000);

  const checkpoints = [
    { name: "p15_1_entry",          p: 0.00 },
    { name: "p15_2_orbit",          p: 0.24 },
    { name: "p15_3_india_target",   p: 0.50 },
    { name: "p15_4_beam",           p: 0.54 },
    { name: "p15_5_ground_video",   p: 0.88 },
    { name: "p15_6_thermal",        p: 0.96 },
    { name: "p15_7_classification", p: 1.02 },
    { name: "p15_8_alert_network",  p: 1.25 },
    { name: "p15_9_final_hero",     p: 1.70 },
  ];

  for (const cp of checkpoints) {
    console.log(`Navigating to p=${cp.p} (${cp.name})...`);
    await send("Runtime.evaluate", {
      expression: `if (window.__scrollStore) { window.__scrollStore.jumpTo(${cp.p}); }`,
    });
    await sleep(2500);

    const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: 90 });
    if (shot?.data) {
      const filePath = path.join(OUT, `${cp.name}.jpg`);
      fs.writeFileSync(filePath, Buffer.from(shot.data, "base64"));
      console.log(`Saved: ${filePath}`);
    }
  }

  ws.close();
  proc.kill();
  console.log("Phase 15 full quality check screenshots successfully captured.");
}

main().catch((e) => { console.error(e); process.exit(1); });
