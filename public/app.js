const $ = s => document.querySelector(s);
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const today = () => new Date().toISOString().slice(0, 10);

// ---------- Content: study plan + roleplays ----------
const FREE = { id: "free", icon: "🎙️", title: "Free talk", goal: "Chat about anything you like", tag: "Any level", prompt: "Have a relaxed chat about whatever the learner wants. Start by asking how their day is going." };
const GASK = { id: "gp-ask", icon: "💬", title: "Grammar questions", goal: "Ask anything about Spanish grammar", tag: "Any level", prompt: "The learner will ask grammar questions. Answer clearly with a short explanation and 2-3 examples, then give a mini-exercise to check understanding. Use English for explanations." };
// SCENARIOS (lessons + roleplays) live in lessons.js
const byId = id => id === "free" ? FREE : id === "gp-ask" ? GASK : id.startsWith("gp:") ? grammarScenario(id.slice(3)) : SCENARIOS.find(s => s.id === id);
// Photo avatars: [x%, y%] is the mouth position on the photo (for the speaking overlay).
const TUTORS = {
  sofia: { name: "Sofía", img: "avatars/sofia.webp", mouth: [127, 142, 20], eyes: [[108, 94], [150, 94]], ew: 11, persona: "Sofía, a warm, patient female Spanish teacher", voice: { "Spain (Castilian)": "es-ES-ElviraNeural", "Latin American (neutral)": "es-MX-DaliaNeural" } },
  valentina: { name: "Valentina", img: "avatars/valentina.webp", mouth: [123, 142, 19], eyes: [[105, 100], [155, 100]], ew: 11, persona: "Valentina, a cheerful, energetic female Spanish teacher", voice: { "Spain (Castilian)": "es-ES-XimenaNeural", "Latin American (neutral)": "es-MX-LarissaNeural" } },
  mateo: { name: "Mateo", img: "avatars/mateo.webp", mouth: [125, 139, 16], eyes: [[105, 101], [142, 101]], ew: 9, persona: "Mateo, a relaxed, funny male Spanish teacher", voice: { "Spain (Castilian)": "es-ES-AlvaroNeural", "Latin American (neutral)": "es-MX-JorgeNeural" } },
  diego: { name: "Diego", img: "avatars/diego.webp", mouth: [127, 140, 19], eyes: [[107, 98], [151, 98]], ew: 11, persona: "Diego, a calm, thoughtful male Spanish teacher", voice: { "Spain (Castilian)": "es-ES-AlvaroNeural", "Latin American (neutral)": "es-MX-LibertoNeural" } } };

// ---------- State ----------
let settings = Object.assign({ tutor: "sofia", speed: "1", level: "A1", variant: "Spain (Castilian)", tone: "balanced", english: "often, explaining new words and grammar in short English", voiceMode: "auto", rate: "default", goal: "10", hands: true }, load("settings", {}));
if (!TUTORS[settings.tutor]) settings.tutor = "sofia"; if (!["1", "1.25", "1.5", "1.75", "2"].includes(String(settings.speed))) settings.speed = "1"; settings.speed = String(settings.speed);
let vocab = load("vocab", []), stats = load("stats", { days: {}, messages: 0, corrections: 0, sessions: 0, xp: 0 }), memory = load("memory", []), done = load("done", {});
stats.days ||= {}; stats.xp ||= 0;
let S = null; // current session {sc, history, transcript, start, last}
let lastSession = load("lastSession", null);
const lang = () => settings.variant.startsWith("Spain") ? "es-ES" : "es-MX";
const T = () => TUTORS[settings.tutor];

// ---------- Tabs / settings ----------
function show(tab) { document.querySelectorAll("nav button").forEach(b => b.classList.toggle("on", b.dataset.tab === tab)); document.querySelectorAll(".tab").forEach(x => x.classList.toggle("on", x.id === tab));
  if (tab === "home") renderHome(); if (tab === "vocab") renderVocab(); if (tab === "grammar") renderGrammar(); if (tab === "settings") renderAvPick(); if (tab === "progress") renderStats(); }
document.querySelectorAll("nav button").forEach(b => b.onclick = () => { if (S) stopAll(); show(b.dataset.tab); });
for (const k of ["level", "variant", "tone", "english", "voiceMode", "speed", "goal"]) { const el = $("#" + k); el.value = settings[k]; el.onchange = () => { settings[k] = el.value; save("settings", settings); if (k === "speed") $("#speedQ").value = settings.speed; }; }
$("#speedQ").value = settings.speed; $("#speedQ").onchange = e => { settings.speed = e.target.value; $("#speed").value = settings.speed; save("settings", settings); };
const speedRate = () => +settings.speed === 1 ? "default" : "+" + Math.round((settings.speed - 1) * 100) + "%";
function renderAvPick() { $("#avPick").innerHTML = Object.entries(TUTORS).map(([k, t]) => `<button type="button" class="avopt ${k === settings.tutor ? "on" : ""}" data-k="${k}"><img src="${t.img}" alt="${t.name}" loading="lazy"><span>${t.name}</span></button>`).join(""); document.querySelectorAll(".avopt").forEach(b => b.onclick = () => { settings.tutor = b.dataset.k; save("settings", settings); setAvatar(); renderAvPick(); }); }
$("#hands").checked = settings.hands; $("#hands").onchange = e => { settings.hands = e.target.checked; save("settings", settings); };
$("#resetAll").onclick = () => { if (confirm("Delete all progress, vocab and memory on this device?")) { localStorage.clear(); location.reload(); } };
let avSrc = null, avFor = "", avLevel = 0, avTarget = 0, avBlink = 0, avNextBlink = performance.now() + 2500, avCtx = null, avOut = null;
function setAvatar() { const t = T(), key = settings.tutor; if (avFor === key && avSrc) return; avFor = key; avSrc = null; const im = new Image(); im.onload = () => { if (avFor !== key) return; const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(im, 0, 0, 256, 256); avSrc = x.getImageData(0, 0, 256, 256).data; const cv = $("#avCanvas"); avCtx = cv.getContext("2d"); avOut = avCtx.createImageData(256, 256); drawAvatar(0, 0, 0); }; im.src = t.img; }
const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function drawAvatar(open, blink, now) { // photo warp: jaw drops with the audio level, lips part with a dark mouth + teeth; eyelids blink
  if (!avSrc) return; const t = T(), [mx, my, hw] = t.mouth, d = open * hw * 0.62, src = avSrc, out = avOut.data, chin = hw * 1.9, sig = hw * 1.45;
  out.set(src);
  if (d > 0.15) for (let x = Math.max(0, mx - hw * 3 | 0); x < Math.min(256, mx + hw * 3); x++) { const wx = Math.exp(-(((x - mx) / sig) ** 2)); if (wx < 0.02) continue;
    for (let y = my | 0; y < Math.min(255, my + chin * 1.5); y++) { const r = (y - my) / chin, p = smooth(0, 0.12, r) * (1 - smooth(0.5, 1.45, r)), sy = y - d * wx * p; if (sy < 0) continue; const y0 = sy | 0, f = sy - y0, i0 = (y0 * 256 + x) * 4, i1 = (Math.min(255, y0 + 1) * 256 + x) * 4, o = (y * 256 + x) * 4;
      out[o] = src[i0] + (src[i1] - src[i0]) * f; out[o + 1] = src[i0 + 1] + (src[i1 + 1] - src[i0 + 1]) * f; out[o + 2] = src[i0 + 2] + (src[i1 + 2] - src[i0 + 2]) * f; } }
  avCtx.putImageData(avOut, 0, 0);
  if (d > 0.4) { const cy = my + d * 0.5, rx = hw * (0.55 + 0.25 * open), ry = Math.max(0.8, d * 0.5);
    const gr = avCtx.createRadialGradient(mx, cy, 0, mx, cy, rx); gr.addColorStop(0, "rgba(48,8,16,.95)"); gr.addColorStop(0.7, "rgba(70,14,24,.9)"); gr.addColorStop(1, "rgba(70,14,24,0)");
    avCtx.save(); avCtx.translate(mx, cy); avCtx.scale(1, ry / rx); avCtx.translate(-mx, -cy); avCtx.fillStyle = gr; avCtx.beginPath(); avCtx.arc(mx, cy, rx, 0, 7); avCtx.fill(); avCtx.restore();
    if (open > 0.22) { avCtx.fillStyle = `rgba(246,240,232,${Math.min(.85, open * 1.3)})`; avCtx.beginPath(); avCtx.ellipse(mx, my + d * 0.16 + 0.6, rx * 0.62, Math.min(2.6, d * 0.2 + 0.4), 0, 0, 7); avCtx.fill(); }
    if (open > 0.5) { avCtx.fillStyle = "rgba(190,80,92,.55)"; avCtx.beginPath(); avCtx.ellipse(mx, my + d * 0.85, rx * 0.5, d * 0.17 + 0.3, 0, 0, 7); avCtx.fill(); } }
  if (blink > 0.04) for (const [ex, ey] of t.eyes) { const ew = t.ew, i = (((ey + ew * 1.15) | 0) * 256 + (ex | 0)) * 4, col = `rgb(${src[i]},${src[i + 1]},${src[i + 2]})`, ry = ew * 0.5 * blink;
    avCtx.fillStyle = col; avCtx.beginPath(); avCtx.ellipse(ex, ey, ew * 0.98, ry + 0.5, 0, 0, 7); avCtx.fill();
    if (blink > 0.55) { avCtx.strokeStyle = "rgba(30,16,10,.55)"; avCtx.lineWidth = 1.1; avCtx.beginPath(); avCtx.ellipse(ex, ey + ry * 0.2, ew * 0.95, ry * 0.5, 0, 0.1 * Math.PI, 0.9 * Math.PI); avCtx.stroke(); } }
  const el = $("#avCanvas").style, n = (now || 0) / 1000; el.transform = `translateY(${(open * 1.2 + Math.sin(n * 1.3) * 0.5).toFixed(2)}px) rotate(${(Math.sin(n * 0.8) * 0.5 + Math.sin(n * 3.1) * open * 0.9).toFixed(2)}deg) scale(${(1.02 + open * 0.012).toFixed(4)})`;
}
function avTick(now) { requestAnimationFrame(avTick); if (!avSrc || !$("#session").classList.contains("on")) return;
  if (now > avNextBlink && !avBlink) { avBlink = now; avNextBlink = now + 2200 + Math.random() * 3500; }
  let b = 0; if (avBlink) { const p = (now - avBlink) / 170; if (p >= 1) avBlink = 0; else b = p < 0.5 ? p * 2 : (1 - p) * 2; }
  avLevel += (avTarget - avLevel) * (avTarget > avLevel ? 0.6 : 0.3); const o = avLevel < 0.03 ? 0 : Math.pow(avLevel, 0.75);
  drawAvatar(o, b, now); }
requestAnimationFrame(avTick);

// ---------- Home ----------
function minutesToday() { return Math.round((stats.days[today()] || 0) / 60); }
let homeFilter = load("homeFilter", "All");
function renderHome() {
  const h = new Date().getHours(); $("#greet").textContent = (h < 12 ? "Buenos días" : h < 20 ? "Buenas tardes" : "Buenas noches") + "!";
  const m = minutesToday(), g = +settings.goal; $("#ring").style.setProperty("--p", Math.min(100, m / g * 100) + "%"); $("#ringTxt").textContent = m;
  $("#goalTxt").textContent = `${m >= g ? "Daily goal reached 🎉" : `${g - m} min to your daily goal`} · ${streak()}-day streak · ${stats.xp} XP`;
  const next = SCENARIOS.find(s => !done[s.id]);
  const FILTERS = ["All", "A1", "A2", "B1", "B2", "C1", "C2", "Lessons", "Roleplays"];
  $("#filters").innerHTML = FILTERS.map(f => `<button class="chip ${f === homeFilter ? "on" : ""}" data-f="${f}">${f}</button>`).join("");
  document.querySelectorAll(".chip").forEach(b => b.onclick = () => { homeFilter = b.dataset.f; save("homeFilter", homeFilter); renderHome(); });
  const card = s => `<button class="sc ${next && s.id === next.id ? "next" : ""}" data-id="${s.id}"><span class="tag">${done[s.id] ? "✓ done · " : next && s.id === next.id ? "★ up next · " : ""}${s.tag}</span><span class="t">${s.icon} ${esc(s.title)}</span><span class="g">${esc(s.goal)}</span></button>`;
  const shown = SCENARIOS.filter(s => homeFilter === "All" || s.tag.startsWith(homeFilter + " ") || (homeFilter === "Lessons" && s.tag.endsWith("lesson")) || (homeFilter === "Roleplays" && s.tag.endsWith("roleplay")));
  let html = ""; for (const lv of ["A1", "A2", "B1", "B2", "C1", "C2"]) { const g = shown.filter(s => s.tag.startsWith(lv + " ")); if (g.length) html += `<h2>${lv} · ${g.filter(s => done[s.id]).length}/${g.length} done</h2><div class="grid">${g.map(card).join("")}</div>`; }
  $("#cards").innerHTML = html;
  document.querySelectorAll(".sc").forEach(b => b.onclick = () => startSession(b.dataset.id));
  $("#resume").hidden = !lastSession;
}
function streak() { let n = 0; const d = new Date(); if (!stats.days[today()]) d.setDate(d.getDate() - 1); for (;; d.setDate(d.getDate() - 1)) { if (stats.days[d.toISOString().slice(0, 10)]) n++; else break; } return n; }
$("#freeTalk").onclick = () => startSession("free");
$("#resume").onclick = () => lastSession && startSession(lastSession.id, lastSession);

// ---------- Prompts ----------
const system = sc => `You are ${T().persona}, a Spanish tutor for a native English speaker at CEFR level ${settings.level}. Use ${settings.variant} Spanish. Scenario: ${sc.prompt}
Learner goal for this scenario: ${sc.goal}.
This is a spoken conversation: keep replies short (1-3 sentences) at the learner's level, sound natural, and always end with a question or prompt that keeps them talking. Use English ${settings.english}. Correction tone: ${settings.tone} (soft = only fix big errors and encourage a lot; balanced = fix clear errors; strict = fix everything including accents/gender/word order). Also naturally "recast" the learner's mistake in your own reply, like a real tutor. If A1/A2: very simple present-tense Spanish, teach a few words per turn, give the English meaning of anything new. Never use Catalan.
Today the learner's speech may be transcribed by a speech recognizer; each user turn may end with a tag like [clarity 0.62]. If clarity is below 0.75, gently suggest they repeat or give a pronunciation tip for the word that was probably unclear.
What you remember about the learner: ${memory.length ? memory.join("; ") : "nothing yet (first sessions)"}.
Respond ONLY with JSON: {"reply":"Spanish reply","reply_en":"English translation","corrections":[{"original":"learner's wrong phrase","fixed":"better phrase","why":"short English explanation"}],"new_words":[{"es":"word/phrase worth learning (nouns with article, e.g. la mesa)","en":"translation","pos":"noun|verb|adjective|adverb|phrase|other","gender":"m|f|\"\"","ex":"one short Spanish example sentence","ex_en":"its English translation"}],"suggestions":["2-3 short Spanish things the learner could say next"],"pron_tip":"optional short pronunciation tip or empty string"}. corrections is [] if the learner's last message was fine. Max 3 new_words. For the first turn just open the scene and greet the learner by name only if you know it.`;

async function claude(sys, messages, max_tokens) {
  const r = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ system: sys, messages, max_tokens }) });
  const j = await r.json(); if (!r.ok) throw new Error(j.error?.message || j.error || r.status);
  return j.content.map(c => c.text || "").join("");
}
const parse = raw => { try { return JSON.parse(raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1)); } catch { return null; } };

// ---------- Avatar + audio ----------
let actx, analyser, audioEl, mouthRaf, speaking = false, fallbackTimer;
function setMouth(open) { avTarget = Math.max(0, Math.min(1, open)); $("#avatar").style.setProperty("--glow", (avTarget * 18).toFixed(1) + "px"); if (!open) avLevel = Math.min(avLevel, 0.1); }
function status(t, cls) { $("#status").textContent = t; $("#avatar").classList.toggle("listening", cls === "listen"); }
function stopSpeaking() { speaking = false; clearInterval(fallbackTimer); cancelAnimationFrame(mouthRaf); if (audioEl) { audioEl.pause(); audioEl.src = ""; } window.speechSynthesis?.cancel(); setMouth(0); }
function lipSyncAudio() {
  const buf = new Uint8Array(analyser.fftSize);
  const tick = () => { analyser.getByteTimeDomainData(buf); let sum = 0; for (const v of buf) sum += (v - 128) ** 2; setMouth(Math.min(1, Math.sqrt(sum / buf.length) / 28)); mouthRaf = requestAnimationFrame(tick); };
  tick();
}
async function speak(text) { // resolves when finished (or immediately if silent / interrupted)
  stopSpeaking(); if (settings.voiceMode === "off" || !text) return;
  speaking = true; status(T().name + " is speaking… (tap avatar to skip)");
  if (settings.voiceMode === "auto") {
    try {
      const r = await fetch(`/api/tts?voice=${T().voice[settings.variant]}&rate=${encodeURIComponent(speedRate())}&text=${encodeURIComponent(text)}`);
      if (!r.ok) throw new Error("tts " + r.status);
      const blob = await r.blob(); if (!speaking) return;
      actx ||= new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === "suspended") await actx.resume();
      if (!audioEl) { audioEl = new Audio(); const src = actx.createMediaElementSource(audioEl); analyser = actx.createAnalyser(); analyser.fftSize = 512; src.connect(analyser); analyser.connect(actx.destination); }
      audioEl.src = URL.createObjectURL(blob);
      await new Promise((res, rej) => { audioEl.onended = res; audioEl.onerror = rej; audioEl.play().then(lipSyncAudio, rej); });
      stopSpeaking(); return;
    } catch (e) { console.warn("Neural voice unavailable, using browser voice:", e.message); if (!speaking) return; }
  }
  if (!window.speechSynthesis) { speaking = false; return; }
  await new Promise(res => {
    const u = new SpeechSynthesisUtterance(text); u.lang = lang(); u.rate = Math.min(2, 0.95 * settings.speed);
    const v = speechSynthesis.getVoices().find(v => v.lang === u.lang) || speechSynthesis.getVoices().find(v => v.lang.startsWith("es")); if (v) u.voice = v;
    u.onstart = () => { fallbackTimer = setInterval(() => setMouth(Math.random() * .8), 110); };
    u.onend = u.onerror = () => { stopSpeaking(); res(); }; speechSynthesis.speak(u);
  });
}
$("#avatar").onclick = () => { if (speaking) stopSpeaking(), status("Your turn"); };

// ---------- Speech recognition ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition; let rec = null, listening = false;
function stopListening() { listening = false; try { rec?.abort(); } catch {} rec = null; $("#mic").classList.remove("on"); $("#live").textContent = ""; }
function listen() {
  if (!SR) { status("Voice input needs Chrome/Edge/Safari — type instead"); return; }
  stopSpeaking(); stopListening(); rec = new SR(); rec.lang = lang(); rec.interimResults = true; rec.maxAlternatives = 1;
  let finalText = "", conf = 1; listening = true; $("#mic").classList.add("on"); status("Listening… speak Spanish", "listen");
  rec.onresult = e => { let interim = ""; for (const r of e.results) { if (r.isFinal) { finalText = r[0].transcript; conf = r[0].confidence || 1; } else interim += r[0].transcript; } $("#live").textContent = finalText || interim; };
  rec.onerror = e => { if (e.error === "not-allowed") status("Microphone blocked — allow it in the browser"); };
  rec.onend = () => { const was = listening; stopListening(); status("Your turn"); if (was && finalText.trim()) send(finalText.trim(), conf); };
  rec.start();
}
$("#mic").onclick = () => listening ? (rec?.stop()) : listen();

// ---------- Session ----------
function add(cls, html) { const d = document.createElement("div"); d.className = "m " + cls; d.innerHTML = html; $("#log").append(d); $("#log").scrollTop = 1e9; return d; }
function startSession(id, resume) {
  const sc = byId(id); stopAll(); setAvatar();
  S = { sc, history: resume?.history || [], transcript: resume?.transcript || [], start: Date.now(), last: Date.now(), busy: false, corrections: [], words: [] };
  document.querySelectorAll(".tab").forEach(x => x.classList.remove("on")); $("#session").classList.add("on");
  $("#sTitle").textContent = sc.icon + " " + sc.title; $("#log").innerHTML = ""; $("#sugg").innerHTML = ""; setMouth(0); stats.sessions++;
  if (S.history.length) { for (const t of S.transcript) add(t.role === "user" ? "u" : "", esc(t.text)); status("Welcome back — your turn"); }
  else { actx ||= new (window.AudioContext || window.webkitAudioContext)(); turn("(Begin the scenario now.)", 1, true); }
}
function stopAll() { stopSpeaking(); stopListening(); }
function tick() { if (!S) return; const dt = Math.min(90, (Date.now() - S.last) / 1000); S.last = Date.now(); stats.days[today()] = (stats.days[today()] || 0) + dt; save("stats", stats); }

async function turn(text, conf = 1, silentUser = false) {
  if (S.busy) return; S.busy = true; stopSpeaking();
  const tag = !silentUser && conf < 0.75 ? ` [clarity ${conf.toFixed(2)}]` : "";
  const msgs = [...S.history, { role: "user", content: text + tag }];
  status(T().name + " is thinking…"); const wait = add("", "…");
  try {
    const raw = await claude(system(S.sc), msgs, 900);
    const o = parse(raw) || { reply: raw, corrections: [], new_words: [], suggestions: [] };
    S.history = msgs; S.history.push({ role: "assistant", content: raw });
    S.transcript.push({ role: "assistant", text: o.reply });
    let h = esc(o.reply); if (o.reply_en) h += `<div class="en" data-t="${esc(o.reply_en)}">Show English</div>`; if (o.pron_tip) h += `<div class="en">🗣 ${esc(o.pron_tip)}</div>`;
    wait.innerHTML = h; wait.querySelector(".en[data-t]")?.addEventListener("click", e => e.target.textContent = e.target.dataset.t);
    if (o.corrections?.length) {
      stats.corrections += o.corrections.length; S.corrections.push(...o.corrections); const last = [...document.querySelectorAll(".m.u")].pop();
      last?.insertAdjacentHTML("beforeend", o.corrections.map(c => `<div class="fix"><s>${esc(c.original)}</s><br>Better: <b>${esc(c.fixed)}</b><i>${esc(c.why)}</i></div>`).join(""));
    }
    for (const w of o.new_words || []) if (w.es && !vocab.some(v => v.es.toLowerCase() === w.es.toLowerCase())) { vocab.push({ es: w.es, en: w.en, pos: w.pos, gender: w.gender, ex: w.ex, ex_en: w.ex_en, due: 0, step: 0, added: Date.now() }); S.words.push(w); }
    $("#sugg").innerHTML = (o.suggestions || []).map(s => `<button type="button">${esc(s)}</button>`).join("");
    document.querySelectorAll("#sugg button").forEach(b => b.onclick = () => send(b.textContent, 1));
    save("vocab", vocab); save("stats", stats); tick(); save("lastSession", lastSession = { id: S.sc.id, history: S.history, transcript: S.transcript });
    S.busy = false; $("#log").scrollTop = 1e9;
    await speak(o.reply);
    if (S && settings.hands && SR && S.busy === false && $("#session").classList.contains("on")) listen(); else status("Your turn");
  } catch (e) { S.busy = false; wait.textContent = "Error: " + e.message; status("Something went wrong — try again"); }
}
function send(text, conf = 1) {
  if (!S || S.busy) return; stopAll(); add("u", esc(text)); S.transcript.push({ role: "user", text });
  stats.messages++; stats.xp += 10; save("stats", stats); turn(text, conf);
}
$("#form").onsubmit = e => { e.preventDefault(); const t = $("#input").value.trim(); if (t) { $("#input").value = ""; send(t, 1); } };
$("#back").onclick = () => { stopAll(); tick(); S = null; show("home"); };
$("#end").onclick = async () => {
  if (!S || S.transcript.filter(t => t.role === "user").length < 1) { stopAll(); S = null; return show("home"); }
  stopAll(); tick(); const sess = S; S = null;
  document.querySelectorAll(".tab").forEach(x => x.classList.remove("on")); $("#summary").classList.add("on"); $("#sumBody").innerHTML = '<div class="sumcard">Preparing your feedback…</div>';
  const convo = sess.transcript.map(t => (t.role === "user" ? "LEARNER: " : "TUTOR: ") + t.text).join("\n");
  const mistakes = sess.corrections.map(c => `${c.original} -> ${c.fixed}`).join("; ");
  try {
    const raw = await claude(`You are a kind but honest Spanish tutor reviewing a finished practice session of a ${settings.level} English-speaking learner. Respond ONLY with JSON: {"headline":"one encouraging sentence in English","scores":{"grammar":1-5,"vocabulary":1-5,"fluency":1-5},"went_well":["max 3 short points"],"top_mistakes":[{"wrong":"","right":"","why":""}],"next_step":"one concrete suggestion for next practice","memory":["max 3 short durable facts about the learner (interests, job, recurring mistakes, goals); [] if none"],"scenario_goal_met":true|false}. Max 3 top_mistakes.`, [{ role: "user", content: `Scenario: ${sess.sc.title} (goal: ${sess.sc.goal})\nCorrections already given: ${mistakes || "none"}\n\nTranscript:\n${convo}` }], 900);
    const o = parse(raw) || {}; const sc = o.scores || {};
    if (o.scenario_goal_met !== false && sess.sc.id !== "free" && !sess.sc.id.startsWith("gp")) done[sess.sc.id] = true; save("done", done);
    stats.xp += 30; save("stats", stats); if (o.memory?.length) { memory = [...memory, ...o.memory].slice(-15); save("memory", memory); }
    lastSession = null; save("lastSession", null);
    $("#sumBody").innerHTML = `<div class="sumcard"><h3>${esc(o.headline || "Good work!")}</h3><div class="scores">${["grammar", "vocabulary", "fluency"].map(k => `<div>${k}<b>${esc(sc[k] ?? "–")}/5</b></div>`).join("")}</div><p>+${sess.transcript.filter(t => t.role === "user").length * 10 + 30} XP · ${Math.max(1, Math.round((Date.now() - sess.start) / 60000))} min</p></div>`
      + (o.went_well?.length ? `<div class="sumcard"><h3>Went well</h3>${o.went_well.map(x => "✅ " + esc(x)).join("<br>")}</div>` : "")
      + (o.top_mistakes?.length ? `<div class="sumcard"><h3>Learn from these</h3>${o.top_mistakes.map(m => `<s>${esc(m.wrong)}</s> → <b class="g">${esc(m.right)}</b><br><small>${esc(m.why)}</small><br>`).join("<br>")}</div>` : "")
      + (sess.words.length ? `<div class="sumcard"><h3>New words saved to Vocab</h3>${sess.words.map(w => `<b>${esc(w.es)}</b> — ${esc(w.en)}`).join("<br>")}</div>` : "")
      + (o.next_step ? `<div class="sumcard"><h3>Next</h3>${esc(o.next_step)}</div>` : "") + `<button class="big" id="sumDone">Done</button>`;
  } catch (e) { $("#sumBody").innerHTML = `<div class="sumcard">Couldn't build feedback (${esc(e.message)}).</div><button class="big" id="sumDone">Done</button>`; }
  $("#sumDone").onclick = () => show("home");
};

// ---------- Vocab (spaced repetition with 4 grades) ----------
const INT = [0, 1, 3, 7, 14, 30, 60]; // days per box
const POS = { noun: "noun", verb: "verb", adjective: "adj", adverb: "adv", phrase: "phrase", other: "" };
const gBadge = v => v.gender === "m" ? '<span class="gb m">m</span>' : v.gender === "f" ? '<span class="gb f">f</span>' : "";
const pBadge = v => v.pos && POS[v.pos] ? `<span class="pb">${POS[v.pos]}</span>` : "";
const hasInfo = v => v.ex && v.pos;
const hilite = (ex, w) => { const base = esc(ex), bare = w.replace(/^(el|la|los|las|un|una)\s+/i, ""), stem = bare.toLowerCase().slice(0, Math.max(3, bare.length - 2)), i = base.toLowerCase().indexOf(stem); if (i < 0) return base; const m = base.slice(i).match(/^[\p{L}]+/u); return m ? base.slice(0, i) + "<mark>" + m[0] + "</mark>" + base.slice(i + m[0].length) : base; };
let vFilter = "all", vQuery = "", vMode = load("vmode", "es"), vQueue = [], vTotal = 0;
const isDue = v => v.due <= Date.now();
function vcount() { const d = vocab.filter(isDue).length; return { due: d, nw: vocab.filter(v => !v.step && !v.seen).length, learn: vocab.filter(v => v.step > 0 && v.step < 4).length, mast: vocab.filter(v => v.step >= 4).length }; }
function renderVocab() {
  const c = vcount(); $("#vstats").innerHTML = [["Due", c.due], ["New", c.nw], ["Learning", c.learn], ["Mastered", c.mast], ["Total", vocab.length]].map(([a, b]) => `<div>${a}<b>${b}</b></div>`).join("");
  $("#review").textContent = c.due ? `Review ${c.due} due` : "Nothing due 🎉"; $("#vmode").value = vMode;
  const need = vocab.filter(v => !hasInfo(v)).length; $("#enrich").hidden = !need; $("#enrich").textContent = `✨ Fill in details (${need})`;
  let list = vocab.map((v, i) => [v, i]).filter(([v]) => (vFilter === "all") || (vFilter === "due" && isDue(v)) || (vFilter === "new" && !v.step && !v.seen) || (vFilter === "learning" && v.step > 0 && v.step < 4) || (vFilter === "mastered" && v.step >= 4));
  if (vQuery) list = list.filter(([v]) => (v.es + " " + v.en).toLowerCase().includes(vQuery));
  $("#words").innerHTML = list.reverse().map(([v, i]) => `<li data-i="${i}"><div class="wl"><b>${esc(v.es)}</b>${gBadge(v)}${pBadge(v)} <span class="wen">— ${esc(v.en)}</span><span class="wx"><button class="ic say" title="Listen">🔊</button><button class="ic del" title="Delete">🗑</button></span></div>${v.ex ? `<div class="wex">${esc(v.ex)}<br><small>${esc(v.ex_en || "")}</small></div>` : ""}</li>`).join("") || "<li class='muted'>No words here yet. Chat with the tutor, add a word or generate a pack.</li>";
  document.querySelectorAll("#words li[data-i]").forEach(li => { const v = vocab[+li.dataset.i];
    li.querySelector(".say").onclick = e => { e.stopPropagation(); speak(v.es); }; li.querySelector(".del").onclick = e => { e.stopPropagation(); if (confirm(`Delete "${v.es}"?`)) { vocab.splice(+li.dataset.i, 1); save("vocab", vocab); renderVocab(); } };
    li.onclick = () => li.classList.toggle("open"); });
}
$("#vsearch").oninput = e => { vQuery = e.target.value.trim().toLowerCase(); renderVocab(); };
$("#vfilter").onchange = e => { vFilter = e.target.value; renderVocab(); };
$("#vmode").onchange = e => { vMode = e.target.value; save("vmode", vMode); };
const askJSON = async (sys, user, max = 1800) => parse(await claude(sys, [{ role: "user", content: user }], max));
const VFIELDS = `"es":"word (nouns with article, e.g. la mesa)","en":"English meaning","pos":"noun|verb|adjective|adverb|phrase|other","gender":"m|f|\\"\\" (nouns only)","ex":"short natural Spanish example sentence using the word","ex_en":"English translation"`;
function vpanel(html) { const p = $("#vpanel"); p.hidden = !html; p.innerHTML = html || ""; }
$("#enrich").onclick = async () => {
  const todo = vocab.filter(v => !hasInfo(v)).slice(0, 15); if (!todo.length) return; vpanel("<p>Filling in details…</p>");
  try { const o = await askJSON(`You are a Spanish dictionary for a ${settings.level} learner (${settings.variant}). Respond ONLY with JSON {"cards":[{${VFIELDS}}]} with one entry per input word, same order, keeping "es" exactly as given.`, JSON.stringify(todo.map(v => ({ es: v.es, en: v.en }))));
    (o?.cards || []).forEach((c, i) => { const v = todo[i]; if (v && c) { for (const k of ["pos", "gender", "ex", "ex_en"]) if (c[k] != null && c[k] !== "") v[k] = c[k]; } }); save("vocab", vocab); vpanel(""); renderVocab();
  } catch (e) { vpanel(`<p>Couldn't fill in details (${esc(e.message)}). Try again.</p>`); }
};
$("#addBtn").onclick = () => { vpanel(`<form id="addForm" class="row"><input id="addEs" placeholder="Spanish word or phrase" autocomplete="off" required><input id="addEn" placeholder="English (optional)" autocomplete="off"><button class="big">Add</button></form>`);
  $("#addForm").onsubmit = async e => { e.preventDefault(); const es = $("#addEs").value.trim(), en = $("#addEn").value.trim(); if (!es) return;
    if (vocab.some(v => v.es.toLowerCase() === es.toLowerCase())) return vpanel("<p>Already in your list.</p>");
    const card = { es, en: en || "…", due: 0, step: 0, added: Date.now() }; vocab.push(card); save("vocab", vocab); vpanel("<p>Adding with details…</p>");
    try { const o = await askJSON(`You are a Spanish dictionary (${settings.variant}). The user adds a word or phrase (Spanish or English). Respond ONLY with JSON {${VFIELDS}} where "es" is the Spanish form.`, es + (en ? " = " + en : ""), 600); if (o?.es) Object.assign(card, { es: o.es, en: o.en || card.en, pos: o.pos, gender: o.gender, ex: o.ex, ex_en: o.ex_en }); } catch {}
    save("vocab", vocab); vpanel(""); renderVocab(); }; };
const TOPICS = ["Food & restaurant", "Travel & transport", "Work & office", "Health & body", "Home & furniture", "Feelings & personality", "Shopping & clothes", "Weather & nature", "Family & relationships", "Technology", "Hobbies & sport", "City & directions", "Verbs of daily life", "Useful phrases & connectors", "Bureaucracy & money"];
$("#packBtn").onclick = () => { vpanel(`<form id="packForm" class="row"><select id="packTopic">${TOPICS.map(t => `<option>${t}</option>`).join("")}</select><button class="big">Generate 15 cards (${settings.level})</button></form>`);
  $("#packForm").onsubmit = async e => { e.preventDefault(); const t = $("#packTopic").value; vpanel(`<p>Creating a "${esc(t)}" pack…</p>`);
    try { const o = await askJSON(`You create Spanish flashcards (${settings.variant}) for a ${settings.level} learner. Respond ONLY with JSON {"cards":[{${VFIELDS}}]} with 15 useful, level-appropriate cards about the topic. No duplicates of: ${vocab.slice(-40).map(v => v.es).join(", ") || "none"}.`, "Topic: " + t, 2000);
      let n = 0; for (const c of o?.cards || []) if (c.es && !vocab.some(v => v.es.toLowerCase() === c.es.toLowerCase())) { vocab.push({ es: c.es, en: c.en, pos: c.pos, gender: c.gender, ex: c.ex, ex_en: c.ex_en, due: 0, step: 0, added: Date.now() }); n++; }
      save("vocab", vocab); vpanel(`<p>Added ${n} new cards ✅</p>`); renderVocab();
    } catch (e2) { vpanel(`<p>Couldn't create the pack (${esc(e2.message)}).</p>`); } }; };
function grade(v, g) { // 0 again, 1 hard, 2 good, 3 easy
  v.seen = true; const days = a => Date.now() + a * 864e5;
  if (g === 0) { v.step = 0; v.due = Date.now() + 10 * 60e3; } else if (g === 1) { v.due = days(Math.max(1, INT[v.step] * 0.6)); } else if (g === 2) { v.step = Math.min(v.step + 1, 6); v.due = days(INT[v.step] || 0.5); } else { v.step = Math.min(v.step + 2, 6); v.due = days(INT[v.step]); }
  if (g >= 2) stats.xp += g === 3 ? 3 : 2; v.reps = (v.reps || 0) + 1; save("vocab", vocab); save("stats", stats);
}
function nextCard() {
  if (!vQueue.length) { $("#card").innerHTML = `<div class="vc done">Session finished 🎉<br><small>${vTotal} cards reviewed</small></div>`; renderVocab(); return; }
  const v = vQueue[0], dir = vMode === "mix" ? (Math.random() < .5 ? "es" : "en") : vMode, left = vQueue.length;
  const front = dir === "es" ? `<div class="vw">${esc(v.es)}</div><div class="vb">${gBadge(v)}${pBadge(v)}</div>` : `<div class="vw">${esc(v.en)}</div><div class="vb"><small>say it in Spanish</small></div>`;
  $("#card").innerHTML = `<div class="vc"><div class="vp">${vTotal - left + 1} / ${vTotal}</div>${front}<div class="row c"><button id="say" class="ic big2">🔊</button><button id="showw" class="big">Show answer</button></div></div>`;
  $("#say").onclick = () => speak(v.es); if (dir === "es" && settings.voiceMode !== "off") speak(v.es);
  $("#showw").onclick = () => { $("#card").innerHTML = `<div class="vc"><div class="vp">${vTotal - left + 1} / ${vTotal}</div><div class="vw">${esc(v.es)}</div><div class="vb">${gBadge(v)}${pBadge(v)}</div><div class="ven">${esc(v.en)}</div>${v.ex ? `<div class="vex">${hilite(v.ex, v.es)}<br><small>${esc(v.ex_en || "")}</small><br><button id="say2" class="ic">🔊 sentence</button></div>` : ""}<div class="row c"><button id="g0" class="gr g0">Again<small>10 min</small></button><button id="g1" class="gr g1">Hard</button><button id="g2" class="gr g2">Good</button><button id="g3" class="gr g3">Easy</button></div></div>`;
    $("#say2") && ($("#say2").onclick = () => speak(v.ex)); if (dir === "en") speak(v.es);
    [0, 1, 2, 3].forEach(g => $("#g" + g).onclick = () => { grade(v, g); vQueue.shift(); if (g === 0) vQueue.push(v); nextCard(); }); };
}
$("#review").onclick = () => { const q = vocab.filter(isDue).sort((a, b) => a.due - b.due).slice(0, 30); if (!q.length) { $("#card").innerHTML = '<div class="vc done">Nothing due 🎉<br><small>Add words, chat with the tutor, or generate a pack.</small></div>'; return; } vQueue = q; vTotal = q.length; nextCard(); };

// ---------- Grammar ----------
let gLevel = load("gLevel", "A1"), gDone = load("gDone", {});
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
function grammarScenario(id) { const t = GRAMMAR.find(x => x.id === id); return { id: "gp:" + id, icon: "📘", title: "Grammar: " + t.title, goal: "Practise " + t.title, tag: t.lv + " lesson", prompt: `Grammar practice on: ${t.title}. Rule summary: ${t.sum.replace(/<[^>]+>/g, "")} Run a short interactive drill: explain the rule in one or two sentences, then ask the learner to produce sentences using it one by one, correct them, and gradually make them harder. Keep each turn short.` }; }
function renderGrammar(open) {
  const v = $("#gView");
  if (open) { const t = GRAMMAR.find(x => x.id === open), st = gDone[open];
    const qs = t.pr.map(p => ({ ...p, o: shuffle([p.a, ...p.w]) }));
    v.innerHTML = `<button class="pill" id="gBack">← All topics</button><h2 class="gt">${t.lv} · ${esc(t.title)}</h2><div class="gsum">${t.sum}</div><h3>Examples</h3><ul class="gex">${t.ex.map(([a, b], i) => `<li><button class="ic" data-i="${i}">🔊</button> <b>${esc(a)}</b><br><small>${esc(b)}</small></li>`).join("")}</ul><h3>Practice</h3><div id="gq">${qs.map((q, i) => `<div class="q" data-i="${i}"><p>${i + 1}. ${esc(q.q)}</p><div class="opts">${q.o.map(o => `<button type="button" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div></div>`).join("")}</div><div id="gRes" class="gres">${st ? `Best score: ${st.s}/${st.n}` : ""}</div><div class="row"><button class="big" id="gTutor">🎙️ Practise with the tutor</button></div>`;
    $("#gBack").onclick = () => renderGrammar();
    v.querySelectorAll(".gex .ic").forEach(b => b.onclick = () => speak(t.ex[+b.dataset.i][0]));
    let score = 0, answered = 0;
    v.querySelectorAll(".q").forEach(qe => { const q = qs[+qe.dataset.i]; qe.querySelectorAll("button").forEach(b => b.onclick = () => { if (qe.dataset.done) return; qe.dataset.done = 1; answered++; const ok = b.dataset.o === q.a; if (ok) score++; b.classList.add(ok ? "ok" : "bad"); if (!ok) qe.querySelectorAll("button").forEach(x => x.dataset.o === q.a && x.classList.add("ok"));
      if (answered === qs.length) { const prev = gDone[open]; if (!prev || score > prev.s) { gDone[open] = { s: score, n: qs.length }; save("gDone", gDone); } stats.xp += score * 3; save("stats", stats); $("#gRes").textContent = score === qs.length ? `🎉 ${score}/${qs.length} — perfect!` : `${score}/${qs.length} — review the rule above and try the tutor drill.`; } }); });
    $("#gTutor").onclick = () => startSession("gp:" + open); return; }
  const done = id => gDone[id] ? "✓ " + gDone[id].s + "/" + gDone[id].n : "";
  v.innerHTML = `<div class="filters">${GLEVELS.map(l => `<button class="chip ${l === gLevel ? "on" : ""}" data-l="${l}">${l} <small>${GRAMMAR.filter(x => x.lv === l && gDone[x.id]).length}/${GRAMMAR.filter(x => x.lv === l).length}</small></button>`).join("")}</div><div class="row"><button class="big alt" id="gAsk">💬 Ask the tutor any grammar question</button></div><div class="glist">${GRAMMAR.filter(x => x.lv === gLevel).map(t => `<button class="gi" data-id="${t.id}"><b>${esc(t.title)}</b><span>${done(t.id)}</span></button>`).join("")}</div>`;
  v.querySelectorAll(".chip").forEach(b => b.onclick = () => { gLevel = b.dataset.l; save("gLevel", gLevel); renderGrammar(); });
  v.querySelectorAll(".gi").forEach(b => b.onclick = () => { renderGrammar(b.dataset.id); scrollTo(0, 0); });
  $("#gAsk").onclick = () => startSession("gp-ask");
}

// ---------- Progress ----------
function renderStats() {
  const mastered = vocab.filter(v => v.step >= 4).length;
  $("#stats").innerHTML = [["Day streak", streak()], ["XP", stats.xp], ["Conversations", stats.sessions], ["Messages sent", stats.messages], ["Corrections received", stats.corrections], ["Words saved", vocab.length], ["Words mastered", mastered], ["Scenarios done", Object.keys(done).length + "/" + SCENARIOS.length]].map(([a, b]) => `<div>${a}<b>${b}</b></div>`).join("");
  const days = [...Array(7)].map((_, i) => { const d = new Date(Date.now() - (6 - i) * 864e5); return [d.toISOString().slice(0, 10), "SMTWTFS"[d.getDay()]]; });
  const vals = days.map(([k]) => Math.round((stats.days[k] || 0) / 60)), max = Math.max(5, ...vals);
  $("#chart").innerHTML = days.map(([, l], i) => `<div style="height:${vals[i] / max * 100}%" title="${vals[i]} min"><span>${l}</span></div>`).join("");
  $("#mem").innerHTML = memory.length ? memory.map(m => `<li>${esc(m)}</li>`).join("") : "<li>Nothing yet — finish a conversation and I'll start remembering.</li>";
}

speechSynthesis?.getVoices(); setAvatar(); renderHome();
