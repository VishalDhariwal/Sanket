import { spawn } from "node:child_process";

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const chrome = spawn(CHROME_PATH, [
  "--headless=new",
  "--remote-debugging-port=9222",
  "--no-sandbox",
  "about:blank"
]);

await new Promise(r => setTimeout(r, 1200));
const res = await fetch("http://127.0.0.1:9222/json/list");
const [tab] = await res.json();
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);

let id = 1;
function send(method, params = {}) {
  return new Promise(resolve => {
    const msgId = id++;
    const handler = (e) => {
      const msg = JSON.parse(e.data);
      if (msg.id === msgId) {
        ws.removeEventListener("message", handler);
        resolve(msg.result);
      }
    };
    ws.addEventListener("message", handler);
    ws.send(JSON.stringify({ id: msgId, method, params }));
  });
}

await send("Page.enable");
await send("Runtime.enable");

// Listen for console logs and errors
ws.addEventListener("message", (e) => {
  const msg = JSON.parse(e.data);
  if (msg.method === "Runtime.consoleAPICalled") {
    console.log("[PAGE CONSOLE]", msg.params.type, msg.params.args.map(a => a.value || a.description));
  }
  if (msg.method === "Runtime.exceptionThrown") {
    console.error("[PAGE EXCEPTION]", msg.params.exceptionDetails);
  }
});

console.log("Navigating...");
await send("Page.navigate", { url: "http://localhost:3000" });
await new Promise(r => setTimeout(r, 4000));

const check = await send("Runtime.evaluate", {
  expression: `
    ({
      url: window.location.href,
      title: document.title,
      bodyText: document.body.innerText.slice(0, 300),
      hasCanvas: !!document.querySelector("canvas"),
      canvasCount: document.querySelectorAll("canvas").length,
      htmlSnippet: document.body.innerHTML.slice(0, 300)
    })
  `,
  returnByValue: true
});

console.log("DOM Check:", check?.result?.value);
ws.close();
chrome.kill();
