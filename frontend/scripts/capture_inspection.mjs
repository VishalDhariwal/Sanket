import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9222;
const OUT_DIR = "C:\\Users\\ASUS\\.gemini\\antigravity\\brain\\acd823c5-3d97-4345-a0c4-fea009058c79\\scratch";
const PROFILE_DIR = path.join(OUT_DIR, "chrome_profile_" + Date.now());

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  console.log("Starting clean headless Chrome with cache disabled...");
  const chromeProc = spawn(
    CHROME_PATH,
    [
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
      "http://localhost:3000",
    ],
    { stdio: "ignore" }
  );

  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    await sleep(400);
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const tabs = await res.json();
      const pageTab = tabs.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
      if (pageTab) {
        wsUrl = pageTab.webSocketDebuggerUrl;
        console.log("Found Page Target:", pageTab.title, pageTab.url);
        break;
      }
    } catch (err) {}
  }

  if (!wsUrl) {
    console.error("Could not find webSocketDebuggerUrl for page");
    chromeProc.kill();
    process.exit(1);
  }

  console.log("Connecting CDP WebSocket:", wsUrl);
  const ws = new WebSocket(wsUrl);
  let id = 1;
  const pending = new Map();

  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.method === "Runtime.consoleAPICalled") {
      console.log("[Browser Console]:", msg.params.args.map((a) => a.value ?? a.description).join(" "));
    }
    if (msg.method === "Log.entryAdded") {
      console.log("[Browser Log]:", msg.params.entry.text);
    }
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(msg.error);
      else resolve(msg.result);
    }
  };

  await new Promise((resolve) => (ws.onopen = resolve));

  function send(method, params = {}, timeoutMs = 8000) {
    return new Promise((resolve, reject) => {
      const msgId = id++;
      const timer = setTimeout(() => {
        if (pending.has(msgId)) {
          pending.delete(msgId);
          reject(new Error(`Timeout calling ${method}`));
        }
      }, timeoutMs);

      pending.set(msgId, {
        resolve: (val) => {
          clearTimeout(timer);
          resolve(val);
        },
        reject: (err) => {
          clearTimeout(timer);
          reject(err);
        },
      });

      ws.send(JSON.stringify({ id: msgId, method, params }));
    });
  }

  await send("Page.enable");
  await send("Runtime.enable");
  await send("Log.enable");
  await send("Network.enable");
  await send("Network.setCacheDisabled", { cacheDisabled: true });

  console.log("Waiting for Turbopack compilation and assets load...");
  await sleep(6000);

  const checkpoints = [
    { name: "1_india_approach", progress: 0.65 },
    { name: "2_atmosphere_occlusion", progress: 0.775 },
    { name: "3_refinery_reveal", progress: 0.84 },
    { name: "4_refinery_approach", progress: 0.94 },
    { name: "5_fire_origin_final", progress: 1.00 },
  ];

  for (const cp of checkpoints) {
    console.log(`Setting progress to ${cp.progress} (${cp.name})...`);
    await send("Runtime.evaluate", {
      expression: `
        if (window.__scrollStore) {
          window.__scrollStore.jumpTo(${cp.progress});
        }
      `,
    });

    // Wait 2.5s for R3F frame update
    await sleep(2500);

    try {
      console.log(`Capturing WebGL canvas for ${cp.name}...`);
      const evalRes = await send("Runtime.evaluate", {
        expression: `
          (() => {
            const canvas = document.querySelector('canvas');
            if (!canvas) return { error: 'Canvas element not found' };
            const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
            return { dataUrl, width: canvas.width, height: canvas.height };
          })()
        `,
        returnByValue: true,
      });

      const resVal = evalRes.result?.value;
      if (resVal && resVal.dataUrl) {
        const base64Data = resVal.dataUrl.replace(/^data:image\/jpeg;base64,/, "");
        const filePath = path.join(OUT_DIR, `${cp.name}.jpg`);
        fs.writeFileSync(filePath, Buffer.from(base64Data, "base64"));
        console.log(`Successfully saved: ${filePath} (${resVal.width}x${resVal.height})`);
      } else {
        console.error(`Failed to capture canvas for ${cp.name}:`, resVal?.error || "Unknown error");
      }
    } catch (err) {
      console.error(`Capture error for ${cp.name}:`, err.message);
    }
  }

  ws.close();
  chromeProc.kill();
  console.log("Inspection complete.");
}

main().catch((err) => {
  console.error("Main error:", err);
  process.exit(1);
});
