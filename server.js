// Small server: static files + /api/chat (Claude proxy) + /api/tts (free Microsoft Edge neural voices via msedge-tts).
const http = require("http"), fs = require("fs"), path = require("path");
let Edge = null; try { Edge = require("msedge-tts"); } catch { console.warn("msedge-tts not installed: using browser voices only (run npm install)."); }
const KEY = process.env.ANTHROPIC_API_KEY, MODEL = process.env.MODEL || "claude-haiku-5-5", PORT = process.env.PORT || 3000, PASS = process.env.APP_PASSWORD;
if (!KEY) console.warn("Set ANTHROPIC_API_KEY before starting.");
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp" };
const VOICES = new Set(["es-ES-ElviraNeural", "es-ES-AlvaroNeural", "es-ES-XimenaNeural", "es-MX-DaliaNeural", "es-MX-JorgeNeural", "es-MX-LarissaNeural", "es-MX-LibertoNeural"]);
const json = (res, code, o) => { res.writeHead(code, { "content-type": "application/json" }); res.end(JSON.stringify(o)); };
const readBody = async req => { let b = ""; for await (const c of req) { b += c; if (b.length > 2e6) break; } return b; };

async function tts(text, voice, rate) {
  const t = new Edge.MsEdgeTTS();
  await t.setMetadata(voice, Edge.OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  const { audioStream } = t.toStream(text, { rate });
  const chunks = []; for await (const c of audioStream) chunks.push(c);
  try { t.close(); } catch {}
  return Buffer.concat(chunks);
}

http.createServer(async (req, res) => {
  const open = /^\/(icons\/[\w.-]+|manifest\.json|sw\.js)$/.test(req.url.split("?")[0]); // public: icons/manifest/sw (phones fetch these without the password)
  if (PASS && !open) { // simple password gate (browser asks once, then remembers); any username
    const given = Buffer.from((req.headers.authorization || "").split(" ")[1] || "", "base64").toString().split(":").slice(1).join(":");
    if (given !== PASS) { res.writeHead(401, { "www-authenticate": 'Basic realm="Tutor"' }); return res.end("Password required"); }
  }
  const url = new URL(req.url, "http://x");
  if (req.method === "POST" && url.pathname === "/api/chat") {
    try {
      const { system, messages, max_tokens } = JSON.parse(await readBody(req));
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST", headers: { "x-api-key": KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
        body: JSON.stringify({ model: MODEL, max_tokens: Math.min(max_tokens || 900, 2000), system, messages }),
      });
      res.writeHead(r.status, { "content-type": "application/json" }); res.end(await r.text());
    } catch (e) { json(res, 500, { error: String(e) }); }
    return;
  }
  if (url.pathname === "/api/tts") { // GET /api/tts?text=..&voice=..&rate=..  -> audio/mpeg, or 503 so the client falls back to browser voices
    const text = (url.searchParams.get("text") || "").slice(0, 700), voice = url.searchParams.get("voice");
    if (!Edge || !text || !VOICES.has(voice)) return json(res, 503, { error: "tts unavailable" });
    try {
      const audio = await Promise.race([tts(text, voice, /^(default|[+-]\d{1,3}%)$/.test(url.searchParams.get("rate") || "") ? url.searchParams.get("rate") : "default"), new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 15000))]);
      if (!audio.length) throw new Error("empty audio");
      res.writeHead(200, { "content-type": "audio/mpeg", "cache-control": "private, max-age=86400" }); res.end(audio);
    } catch (e) { console.warn("tts failed:", e.message); json(res, 503, { error: "tts failed" }); }
    return;
  }
  const pub = path.join(__dirname, "public");
  const f = path.join(pub, url.pathname === "/" ? "index.html" : path.normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[\/\\])+/, ""));
  if (!f.startsWith(pub)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (err, data) => {
    if (err) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(200, { "content-type": types[path.extname(f)] || "text/plain" }); res.end(data);
  });
}).listen(PORT, process.env.HOST || (process.env.PORT ? "0.0.0.0" : "127.0.0.1"), () => console.log(`Spanish tutor on http://localhost:${PORT}  (model ${MODEL})`));
