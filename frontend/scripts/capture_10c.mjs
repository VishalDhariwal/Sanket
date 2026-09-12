import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9223;
const OUT_DIR = "C:\\Users\\ASUS\\.gemini\\antigravity\\brain\\acd823c5-3d97-4345-a0c4-fea009058c79\\scratch";
const PROFILE_DIR = path.join(OUT_DIR, "chrome_profile_10c_" + Date.now());

if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

async function main() {
  const chromeProc = spawn(CHROME_PATH, [
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${PROFILE_DIR}`,
    "--headless=new",
    "--disable-extensions",
    "--disable-gpu=false",
    "--use-gl=angle",
    "--use-angle=d3d11",
    "--window-size=1600,900",
    "--no-sandbox",
    "--disable-dev-shm-usage",
    "--disable-background-timer-throttling",
    "--disable-renderer-backgrounding",
    "--disable-backgrounding-occluded-windows",
    "--autoplay-policy=no-user-gesture-required",
    "http://localhost:3000",
  ], { stdio: "ignore" });

  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    await sleep(400);
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const tabs = await res.json();
      const pageTab = tabs.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
      if (pageTab) { wsUrl = pageTab.webSocketDebuggerUrl; break; }
    } catch {}
  }
  if (!wsUrl) { console.error("No WebSocket URL"); chromeProc.kill(); process.exit(1); }

  const ws = new WebSocket(wsUrl);
  let id = 1;
  const pending = new Map();
  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? reject(msg.error) : resolve(msg.result);
    }
  };
  await new Promise((r) => (ws.onopen = r));

  function send(method, params = {}, timeoutMs = 10000) {
    return new Promise((resolve, reject) => {
      const msgId = id++;
      const timer = setTimeout(() => {
        pending.delete(msgId);
        reject(new Error(`Timeout: ${method}`));
      }, timeoutMs);
      pending.set(msgId, {
        resolve: (v) => { clearTimeout(timer); resolve(v); },
        reject: (e) => { clearTimeout(timer); reject(e); },
      });
      ws.send(JSON.stringify({ id: msgId, method, params }));
    });
  }

  await send("Page.enable");
  await send("Runtime.enable");
  await send("Network.enable");
  await send("Network.setCacheDisabled", { cacheDisabled: true });

  console.log("Waiting for app load...");
  await sleep(7000);

  const checkpoints = [
    { name: "10c_p82_cloud_clearing", progress: 0.82 },
    { name: "10c_p86_crossfade", progress: 0.86 },
    { name: "10c_p90_video_full", progress: 0.90 },
    { name: "10c_p100_final", progress: 1.00 },
  ];

  // Capture canvas + full page screenshot composite
  for (const cp of checkpoints) {
    console.log(`→ p=${cp.progress} (${cp.name})`);
    await send("Runtime.evaluate", {
      expression: `if (window.__scrollStore) window.__scrollStore.jumpTo(${cp.progress});`,
    });
    await sleep(3000);

    // Capture via Page.captureScreenshot for full composite (canvas + HTML video)
    try {
      const shot = await send("Page.captureScreenshot", {
        format: "jpeg",
        quality: 88,
        captureBeyondViewport: false,
      });
      if (shot && shot.data) {
        const filePath = path.join(OUT_DIR, `${cp.name}.jpg`);
        fs.writeFileSync(filePath, Buffer.from(shot.data, "base64"));
        console.log(`  Saved: ${filePath}`);
      }
    } catch (err) {
      console.error(`  Capture error: ${err.message}`);
    }
  }

  ws.close();
  chromeProc.kill();
  console.log("Done.");
}

main().catch((e) => { console.error(e); process.exit(1); });
