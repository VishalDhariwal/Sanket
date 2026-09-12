import { spawn } from "node:child_process";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9229;
const OUT = "C:\\Users\\ASUS\\.gemini\\antigravity\\brain\\acd823c5-3d97-4345-a0c4-fea009058c79\\scratch";
const PROFILE = path.join(OUT, "probe_thermal_" + Date.now());

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function run() {
  const proc = spawn(CHROME, [
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${PROFILE}`,
    "--headless=new",
    "--disable-extensions",
    "--disable-gpu=false",
    "--window-size=1920,1080",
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
  await sleep(6000);

  // Jump to 1.0
  await send("Runtime.evaluate", {
    expression: "if (window.__scrollStore) { window.__scrollStore.jumpTo(1.0); }"
  });
  await sleep(3000);

  const evalExpr = `(() => {
    const canvases = Array.from(document.querySelectorAll("canvas"));
    const videos = Array.from(document.querySelectorAll("video"));
    const video = videos[0];
    
    // Check global video ref
    const winRef = window.__groundVideoRef ? "window.__groundVideoRef exists" : "no winRef";
    
    return JSON.stringify({
      canvasCount: canvases.length,
      videoCount: videos.length,
      videoSrc: video ? video.src : null,
      videoReadyState: video ? video.readyState : null,
      videoCurrentTime: video ? video.currentTime : null,
      videoDuration: video ? video.duration : null,
      videoPaused: video ? video.paused : null,
      videoDisplay: video ? video.parentElement.style.display : null,
      videoOpacity: video ? video.parentElement.style.opacity : null,
      canvases: canvases.map((c, i) => {
        const gl = c.getContext("webgl2") || c.getContext("webgl");
        return {
          index: i,
          width: c.width,
          height: c.height,
          parentZIndex: c.parentElement ? c.parentElement.style.zIndex : null,
          hasGl: !!gl
        };
      })
    }, null, 2);
  })()`;

  const result = await send("Runtime.evaluate", { expression: evalExpr });
  console.log("PROBE RESULT:\n", result.result.value);

  ws.close();
  proc.kill();
}
run().catch(e => { console.error(e); process.exit(1); });
