const $ = s => document.querySelector(s);
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const today = () => new Date().toISOString().slice(0, 10);

// ---------- Content: study plan + roleplays ----------
const FREE = { id: "free", icon: "🎙️", title: "Free talk", goal: "Chat about anything you like", tag: "Any level", prompt: "Have a relaxed chat about whatever the learner wants. Start by asking how their day is going." };
const SCENARIOS = [
  { id: "l1", icon: "👋", title: "Lesson 1: Greetings", goal: "Say hello, your name, where you're from", tag: "A1 lesson", prompt: "Teach greetings and introductions step by step (hola, me llamo, soy de, mucho gusto). One tiny step and one tiny exercise per turn." },
  { id: "l2", icon: "🔢", title: "Lesson 2: Numbers & age", goal: "Count to 20, say your age, phone numbers", tag: "A1 lesson", prompt: "Teach numbers 0-20, then tens, and how to say age and a phone number. One small step plus a mini-exercise per turn." },
  { id: "cafe", icon: "☕", title: "Order at a café", goal: "Order a coffee and something to eat, ask the price", tag: "A1 roleplay", prompt: "Roleplay: you are a waiter at a café in Barcelona; the learner is a customer ordering food and drinks and asking for the bill." },
  { id: "l3", icon: "👨‍👩‍👧", title: "Lesson 3: Family & friends", goal: "Describe the people in your life", tag: "A1 lesson", prompt: "Teach family vocabulary, ser vs tener, and simple descriptions. One small step plus a mini-exercise per turn." },
  { id: "dir", icon: "🗺️", title: "Ask for directions", goal: "Find the metro, a pharmacy, a street", tag: "A2 roleplay", prompt: "Roleplay: you are a passer-by in Barcelona; the learner is lost and asks for directions." },
  { id: "shop", icon: "🛒", title: "At the market", goal: "Buy fruit and vegetables, quantities, prices", tag: "A2 roleplay", prompt: "Roleplay: you are a stallholder at a market; the learner buys groceries." },
  { id: "neigh", icon: "🏠", title: "Meet a neighbour", goal: "Small talk with someone in your building", tag: "A2 roleplay", prompt: "Roleplay: you are a friendly neighbour in the learner's building; make small talk." },
  { id: "doc", icon: "🩺", title: "Doctor's appointment", goal: "Describe symptoms, understand advice", tag: "B1 roleplay", prompt: "Roleplay: you are a doctor; the learner describes symptoms." },
  { id: "flat", icon: "🔑", title: "Renting a flat", goal: "Ask questions and negotiate", tag: "B1 roleplay", prompt: "Roleplay: you are a landlord showing a flat; the learner asks questions and negotiates." },
  { id: "sepe", icon: "🧾", title: "At the unemployment office", goal: "Handle a paperwork appointment (SEPE)", tag: "B1 roleplay", prompt: "Roleplay: you are a clerk at the Spanish unemployment office (SEPE); the learner has an appointment and must give personal details and answer questions about their work history." },
  { id: "job", icon: "💼", title: "Job interview", goal: "Talk about your experience and skills", tag: "B2 roleplay", prompt: "Roleplay: you are an interviewer for a marketing job; interview the learner." },
  { id: "debate", icon: "⚖️", title: "Debate: remote work", goal: "Defend an opinion politely", tag: "B2 debate", prompt: "Debate remote vs office work; take the opposite side of the learner politely." },
];
const byId = id => id === "free" ? FREE : SCENARIOS.find(s => s.id === id);
const TUTORS = { lucia: { name: "Lucía", persona: "Lucía, a warm, patient female Spanish teacher", voice: { "Spain (Castilian)": "es-ES-ElviraNeural", "Latin American (neutral)": "es-MX-DaliaNeural" } },
  mateo: { name: "Mateo", persona: "Mateo, a relaxed, funny male Spanish teacher", voice: { "Spain (Castilian)": "es-ES-AlvaroNeural", "Latin American (neutral)": "es-MX-JorgeNeural" } } };

// ---------- State ----------
let settings = Object.assign({ tutor: "lucia", level: "A1", variant: "Spain (Castilian)", tone: "balanced", english: "often, explaining new words and grammar in short English", voiceMode: "auto", rate: "default", goal: "10", hands: true }, load("settings", {}));
let vocab = load("vocab", []), stats = load("stats", { days: {}, messages: 0, corrections: 0, sessions: 0, xp: 0 }), memory = load("memory", []), done = load("done", {});
stats.days ||= {}; stats.xp ||= 0;
let S = null; // current session {sc, history, transcript, start, last}
let lastSession = load("lastSession", null);
const lang = () => settings.variant.startsWith("Spain") ? "es-ES" : "es-MX";
const T = () => TUTORS[settings.tutor];

// ---------- Tabs / settings ----------
function show(tab) { document.querySelectorAll("nav button").forEach(b => b.classList.toggle("on", b.dataset.tab === tab)); document.querySelectorAll(".tab").forEach(x => x.classList.toggle("on", x.id === tab));
  if (tab === "home") renderHome(); if (tab === "vocab") renderVocab(); if (tab === "progress") renderStats(); }
document.querySelectorAll("nav button").forEach(b => b.onclick = () => { if (S) stopAll(); show(b.dataset.tab); });
for (const k of ["tutor", "level", "variant", "tone", "english", "voiceMode", "rate", "goal"]) { const el = $("#" + k); el.value = settings[k]; el.onchange = () => { settings[k] = el.value; save("settings", settings); if (k === "tutor") setAvatar(); }; }
$("#hands").checked = settings.hands; $("#hands").onchange = e => { settings.hands = e.target.checked; save("settings", settings); };
$("#resetAll").onclick = () => { if (confirm("Delete all progress, vocab and memory on this device?")) { localStorage.clear(); location.reload(); } };
function setAvatar() { $("#avatar").setAttribute("class", "tutor-" + settings.tutor); }

// ---------- Home ----------
function minutesToday() { return Math.round((stats.days[today()] || 0) / 60); }
function renderHome() {
  const h = new Date().getHours(); $("#greet").textContent = (h < 12 ? "Buenos días" : h < 20 ? "Buenas tardes" : "Buenas noches") + "!";
  const m = minutesToday(), g = +settings.goal; $("#ring").style.setProperty("--p", Math.min(100, m / g * 100) + "%"); $("#ringTxt").textContent = m;
  $("#goalTxt").textContent = `${m >= g ? "Daily goal reached 🎉" : `${g - m} min to your daily goal`} · ${streak()}-day streak · ${stats.xp} XP`;
  const next = SCENARIOS.find(s => !done[s.id]);
  $("#cards").innerHTML = SCENARIOS.map(s => `<button class="sc ${next && s.id === next.id ? "next" : ""}" data-id="${s.id}"><span class="tag">${done[s.id] ? "✓ done · " : next && s.id === next.id ? "★ up next · " : ""}${s.tag}</span><span class="t">${s.icon} ${esc(s.title)}</span><span class="g">${esc(s.goal)}</span></button>`).join("");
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
Respond ONLY with JSON: {"reply":"Spanish reply","reply_en":"English translation","corrections":[{"original":"learner's wrong phrase","fixed":"better phrase","why":"short English explanation"}],"new_words":[{"es":"word/phrase worth learning","en":"translation"}],"suggestions":["2-3 short Spanish things the learner could say next"],"pron_tip":"optional short pronunciation tip or empty string"}. corrections is [] if the learner's last message was fine. Max 3 new_words. For the first turn just open the scene and greet the learner by name only if you know it.`;

async function claude(sys, messages, max_tokens) {
  const r = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ system: sys, messages, max_tokens }) });
  const j = await r.json(); if (!r.ok) throw new Error(j.error?.message || j.error || r.status);
  return j.content.map(c => c.text || "").join("");
}
const parse = raw => { try { return JSON.parse(raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1)); } catch { return null; } };

// ---------- Avatar + audio ----------
let actx, analyser, audioEl, mouthRaf, speaking = false, fallbackTimer;
function setMouth(open) { // open 0..1
  const y = 140 + open * 4, low = 128 + 12 + open * 30; $("#mouth").setAttribute("d", `M84 128 Q100 ${y} 116 128 Q100 ${low} 84 128 Z`); }
function status(t, cls) { $("#status").textContent = t; $("#avatar").classList.toggle("listening", cls === "listen"); }
function stopSpeaking() { speaking = false; clearInterval(fallbackTimer); cancelAnimationFrame(mouthRaf); if (audioEl) { audioEl.pause(); audioEl.src = ""; } window.speechSynthesis?.cancel(); setMouth(0); }
function lipSyncAudio() {
  const buf = new Uint8Array(analyser.fftSize);
  const tick = () => { analyser.getByteTimeDomainData(buf); let sum = 0; for (const v of buf) sum += (v - 128) ** 2; setMouth(Math.min(1, Math.sqrt(sum / buf.length) / 40)); mouthRaf = requestAnimationFrame(tick); };
  tick();
}
async function speak(text) { // resolves when finished (or immediately if silent / interrupted)
  stopSpeaking(); if (settings.voiceMode === "off" || !text) return;
  speaking = true; status(T().name + " is speaking… (tap avatar to skip)");
  if (settings.voiceMode === "auto") {
    try {
      const r = await fetch(`/api/tts?voice=${T().voice[settings.variant]}&rate=${encodeURIComponent(settings.rate)}&text=${encodeURIComponent(text)}`);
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
    const u = new SpeechSynthesisUtterance(text); u.lang = lang(); u.rate = settings.rate.startsWith("-") ? 0.8 : settings.rate.startsWith("+") ? 1.1 : 0.95;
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
    for (const w of o.new_words || []) if (w.es && !vocab.some(v => v.es.toLowerCase() === w.es.toLowerCase())) { vocab.push({ es: w.es, en: w.en, due: 0, step: 0 }); S.words.push(w); }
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
    if (o.scenario_goal_met !== false && sess.sc.id !== "free") done[sess.sc.id] = true; save("done", done);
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

// ---------- Vocab (Leitner SRS) ----------
const INT = [0, 1, 3, 7, 14, 30];
function renderVocab() {
  const due = vocab.filter(v => v.due <= Date.now()); $("#due").textContent = `${due.length} due · ${vocab.length} total`;
  $("#words").innerHTML = vocab.map(v => `<li><b>${esc(v.es)}</b> — ${esc(v.en)}</li>`).join(""); $("#card").textContent = "";
}
$("#review").onclick = () => {
  const q = vocab.filter(v => v.due <= Date.now()); if (!q.length) return $("#card").textContent = "Nothing due 🎉";
  const v = q[0]; $("#card").innerHTML = `${esc(v.es)}<div style="margin-top:16px"><button id="say">🔊</button> <button id="showw">Show</button></div>`;
  $("#say").onclick = () => speak(v.es);
  $("#showw").onclick = () => { $("#card").innerHTML = `${esc(v.es)}<div class="en">${esc(v.en)}</div><div style="margin-top:16px"><button id="no">Missed</button> <button id="ok" class="big">Got it</button></div>`;
    const fin = good => { v.step = good ? Math.min(v.step + 1, 5) : 0; v.due = Date.now() + INT[v.step] * 864e5; if (good) stats.xp += 2; save("vocab", vocab); save("stats", stats); renderVocab(); $("#review").click(); };
    $("#no").onclick = () => fin(false); $("#ok").onclick = () => fin(true); };
};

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
