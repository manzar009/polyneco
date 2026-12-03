// Polyneco: make the app's voice clips once with Gemini TTS (free tier or a paid key).
// Usage:  GEMINI_API_KEY=... node make-voice.mjs [audioDir] [langs]
//   audioDir  folder holding ja.json, en.json ... (default: ./audio)
//   langs     comma list, default ja,en,es,fr,de,ar
// It is safe to stop and run again: clips already made are skipped (progress is kept in voice_done.json).
// When the free daily limit is reached it stops and tells you to run it again tomorrow.
// Needs Node 20+. If ffmpeg is installed the clips are small MP3s, otherwise WAV.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const KEY = process.env.GEMINI_API_KEY;
if (!KEY) { console.error("Set GEMINI_API_KEY first (see the guide)."); process.exit(1); }
const DIR = process.argv[2] || "audio";
const LANGS = (process.argv[3] || "ja,en,es,fr,de,ar").split(",");
const MODELS = (process.env.TTS_MODEL || "gemini-3.1-flash-tts-preview,gemini-2.5-flash-preview-tts").split(",");
const GAP_MS = Number(process.env.GAP_MS || 21000); // 21000 suits the free tier; a paid key can use 2000
const MAX = Number(process.env.MAX_PER_RUN || 1e9);
// one warm, clear voice per language (Gemini prebuilt voices)
const VOICE = { ja: "Kore", en: "Aoede", es: "Leda", fr: "Leda", de: "Kore", ar: "Aoede" };
const LANG_NAME = { ja: "Japanese", en: "English", es: "Spanish", fr: "French", de: "German", ar: "Arabic" };

const here = path.dirname(new URL(import.meta.url).pathname);
const TEXTS = JSON.parse(fs.readFileSync(path.join(here, "voice_texts.json"), "utf8"));
const DONE_F = path.join(here, "voice_done.json");
const done = fs.existsSync(DONE_F) ? JSON.parse(fs.readFileSync(DONE_F, "utf8")) : {};
const vkey = (t) => String(t).normalize("NFC").toLowerCase().replace(/[\s\p{P}\p{S}]/gu, "");
let hasFfmpeg = true; try { execFileSync("ffmpeg", ["-version"], { stdio: "ignore" }); } catch { hasFfmpeg = false; }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function wav(pcm, rate = 24000) {
  const h = Buffer.alloc(44);
  h.write("RIFF", 0); h.writeUInt32LE(36 + pcm.length, 4); h.write("WAVE", 8); h.write("fmt ", 12);
  h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(rate, 24);
  h.writeUInt32LE(rate * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write("data", 36); h.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([h, pcm]);
}
function toDataUri(pcm) {
  const w = wav(pcm);
  if (!hasFfmpeg) return "data:audio/wav;base64," + w.toString("base64");
  const mp3 = execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-f", "wav", "-i", "pipe:0", "-af", "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse", "-ac", "1", "-b:a", "48k", "-f", "mp3", "pipe:1"], { input: w });
  return "data:audio/mpeg;base64," + mp3.toString("base64");
}

async function say(text, lg) {
  lastLimit = "";
  const prompt = `Read this ${LANG_NAME[lg]} for a beginner language learner: clear, warm and natural, a little slower than normal. Say only the text:\n${text}`;
  for (const model of MODELS) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": KEY },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE[lg] || "Kore" } } } },
      }),
    });
    if (r.status === 404 || r.status === 400) continue; // model not offered to this key, try the next
    if (r.status === 429) { lastLimit = `${model}: ${(await r.text()).replace(/\s+/g, " ").slice(0, 400)}`; continue; } // try the next model

    if (!r.ok) throw new Error(`Gemini ${r.status}: ${(await r.text()).slice(0, 200)}`);
    const j = await r.json();
    const part = j.candidates?.[0]?.content?.parts?.find((p) => p.inlineData);
    if (!part) throw new Error("no audio in the answer");
    return { pcm: Buffer.from(part.inlineData.data, "base64") };
  }
  if (lastLimit) return { limit: true };
  throw new Error("no TTS model available for this key");
}

let made = 0, limitHits = 0, lastLimit = "";
outer: for (const lg of LANGS) {
  const f = path.join(DIR, `${lg}.json`);
  const clips = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {};
  done[lg] = done[lg] || [];
  const todo = (TEXTS[lg] || []).filter((t) => !done[lg].includes(vkey(t)));
  console.log(`${lg}: ${todo.length} to make`);
  for (const t of todo) {
    if (made >= MAX) break outer;
    let out;
    try { out = await say(t, lg); } catch (e) { console.log(`  skipped "${t}": ${e.message}`); await sleep(GAP_MS); continue; }
    if (out.limit) {
      limitHits++;
      if (limitHits >= 3) { console.log("\nGoogle says the limit is reached: " + lastLimit + "\nThe limit for today is used up. Run the same command again tomorrow; it carries on where it stopped."); break outer; }
      console.log("  busy, waiting a minute… (" + lastLimit + ")"); await sleep(65000); continue;
    }
    limitHits = 0;
    clips[vkey(t)] = toDataUri(out.pcm);
    done[lg].push(vkey(t)); made++;
    fs.writeFileSync(f, JSON.stringify(clips));
    fs.writeFileSync(DONE_F, JSON.stringify(done));
    console.log(`  ✓ ${lg} ${t}`);
    await sleep(GAP_MS);
  }
}
const left = LANGS.reduce((n, lg) => n + (TEXTS[lg] || []).filter((t) => !(done[lg] || []).includes(vkey(t))).length, 0);
console.log(`\nMade ${made} clips this run. ${left} still to go.`);
