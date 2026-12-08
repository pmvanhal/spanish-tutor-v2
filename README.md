# Mi Tutor de Español v2 (Praktika-style)
Personal English→Spanish AI tutor: animated avatar, voice conversation, roleplays, instant corrections, session feedback, memory, vocab SRS, progress.

## Run
    npm install
    ANTHROPIC_API_KEY=sk-... node server.js      # http://localhost:3000, use Chrome/Edge for the mic
Optional env: MODEL (default claude-haiku-5-5; use claude-sonnet-5-5 for smarter tutoring), APP_PASSWORD (login gate), HOST=0.0.0.0 (phone on same wifi).

## Free parts
- Voice out: Microsoft Edge neural voices via `msedge-tts` (free, no key). Falls back to your browser's voices automatically if unreachable.
- Voice in: browser Web Speech API (free, Chrome/Edge/Safari). Recognizer confidence is passed to the tutor for pronunciation hints.
- Avatar: built-in SVG, lip-synced to the audio level (no service).
- Only paid piece: the Claude API (Haiku is a fraction of a cent per turn).

## Deploy (Render free)
Push folder to GitHub → Render → New Blueprint (render.yaml runs `npm install`) → set ANTHROPIC_API_KEY and APP_PASSWORD. Progress is stored per browser (localStorage).
