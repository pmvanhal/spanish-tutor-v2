// Service worker + small "install this app" hint.
if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
(() => {
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  if (standalone || localStorage.getItem("installHintDismissed")) return;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let deferred = null;
  const show = (html, onInstall) => {
    const b = document.createElement("div");
    b.style.cssText = "position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:99;background:#5b2bd9;color:#fff;border-radius:14px;padding:12px 14px;display:flex;gap:10px;align-items:center;font:14px system-ui,sans-serif;box-shadow:0 6px 24px #0005";
    b.innerHTML = `<span style="flex:1">${html}</span>${onInstall ? '<button id="pwaGo" style="border:0;border-radius:10px;padding:8px 12px;font-weight:600">Install</button>' : ""}<button id="pwaX" aria-label="Close" style="background:none;border:0;color:#fff;font-size:20px">✕</button>`;
    document.body.appendChild(b);
    b.querySelector("#pwaX").onclick = () => { localStorage.setItem("installHintDismissed", "1"); b.remove(); };
    if (onInstall) b.querySelector("#pwaGo").onclick = async () => { b.remove(); deferred.prompt(); await deferred.userChoice; deferred = null; };
  };
  addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferred = e; show("📲 Install Mi Tutor as an app", true); });
  if (ios) addEventListener("load", () => setTimeout(() => show("📲 To install: tap the <b>Share</b> button, then <b>Add to Home Screen</b>."), 2500));
})();
