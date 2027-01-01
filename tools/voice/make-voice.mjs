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
let MODELS = (process.env.TTS_MODEL || "gemini-3.8-flash-tts,gemini-2.5-pro-preview-tts,gemini-3.1-flash-tts-preview,gemini-2.5-flash-preview-tts").split(",");
const GAP_MS = Number(process.env.GAP_MS || 21000); // 21000 suits the free tier; a paid key can use 2000
const MAX = Number(process.env.MAX_PER_RUN || 1e9);
// one warm, clear voice per language (Gemini prebuilt voices)
const VOICE = { ja: "Kore", en: "Kore", es: "Kore", fr: "Kore", de: "Kore", ar: "Kore" };
const LANG_NAME = { ja: "Japanese", en: "English", es: "Spanish", fr: "French", de: "German", ar: "Arabic" };

const here = path.dirname(new URL(import.meta.url).pathname);
const TEXTS = JSON.parse(fs.readFileSync(path.join(here, "voice_texts.json"), "utf8"));
const DONE_F = path.join(here, "voice_done_v2.json"); // v2: natural style (kanji text, normal pace); v1 clips are redone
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
// Gemini 3.8 answers with a whole WAV file, older models with bare samples. Keep only the samples:
// the metadata block after them plays as a burst of static at the end of the clip.
function pcmOf(buf) {
  if (buf.toString("latin1", 0, 4) !== "RIFF" || buf.toString("latin1", 8, 12) !== "WAVE") return buf;
  for (let p = 12; p + 8 <= buf.length; ) {
    const size = buf.readUInt32LE(p + 4);
    if (buf.toString("latin1", p, p + 4) === "data") return buf.subarray(p + 8, Math.min(buf.length, p + 8 + size));
    p += 8 + size + (size % 2);
  }
  throw new Error("WAV answer without sound data");
}
function toDataUri(pcm) {
  const w = wav(pcm);
  if (!hasFfmpeg) return "data:audio/wav;base64," + w.toString("base64");
  const mp3 = execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-f", "wav", "-i", "pipe:0", "-af", "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse", "-ac", "1", "-b:a", "48k", "-f", "mp3", "pipe:1"], { input: w });
  return "data:audio/mpeg;base64," + mp3.toString("base64");
}

async function say(text, lg, voice) {
  lastLimit = "";
  // Only the text itself: a style note in the prompt was sometimes read out loud as part of the clip.
  const prompt = text;
  for (const model of MODELS) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": KEY },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice || VOICE[lg] || "Kore" } } } },
      }),
    });
    if (r.status === 404 || r.status === 400) continue; // model not offered to this key, try the next
    if (r.status === 429) { lastLimit = `${model}: ${(await r.text()).replace(/\s+/g, " ").slice(0, 400)}`; continue; } // try the next model

    if (!r.ok) throw new Error(`Gemini ${r.status}: ${(await r.text()).slice(0, 200)}`);
    const j = await r.json();
    const part = j.candidates?.[0]?.content?.parts?.find((p) => p.inlineData);
    if (!part) throw new Error("no audio in the answer");
    return { pcm: pcmOf(Buffer.from(part.inlineData.data, "base64")) };
  }
  if (lastLimit) return { limit: true };
  throw new Error("no TTS model available for this key");
}

let made = 0, limitHits = 0, lastLimit = "";
const keyOf = (t) => vkey(t.split("||")[0]);
const spokenOf = (t) => (t.includes("||") ? t.split("||")[1] : t);

// A clip far longer than its text means the voice read something else too (such as the instructions).
// Japanese runs about 0.2 s a character and the others about 0.1 s; good clips stay well inside this.
const tooLong = (secs, text, lg) => secs > 3 + (lg === "ja" ? 0.3 : 0.2) * vkey(text).length;
function clipSecs(uri) {
  const b = Buffer.from(uri.split(",")[1] || "", "base64").length;
  return uri.startsWith("data:audio/wav") ? (b - 44) / 48000 : b / 6000; // 24 kHz 16-bit WAV, or 48 kbit/s MP3
}
// Before making new clips, take out the ones that are too long so they are made again, first.
const redo = {};
for (const lg of LANGS) {
  const f = path.join(DIR, `${lg}.json`);
  if (!fs.existsSync(f)) continue;
  const clips = JSON.parse(fs.readFileSync(f, "utf8"));
  const textOf = {};
  for (const t of TEXTS[lg] || []) textOf[keyOf(t)] = t.split("||")[0];
  const bad = Object.keys(clips).filter((k) => tooLong(clipSecs(clips[k]), textOf[k] || k, lg));
  if (!bad.length) continue;
  for (const k of bad) delete clips[k];
  redo[lg] = new Set(bad);
  done[lg] = (done[lg] || []).filter((k) => !redo[lg].has(k));
  fs.writeFileSync(f, JSON.stringify(clips));
  fs.writeFileSync(DONE_F, JSON.stringify(done));
  console.log(`${lg}: took out ${bad.length} clips that were too long, to make them again`);
}

// SAMPLE=1: make a few lines in several voices into tools/voice/samples/ to compare, without touching the app's clips
// log which speech models this key can use (listing costs no quota)
try {
  const lr = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200", { headers: { "x-goog-api-key": KEY } });
  const names = ((await lr.json()).models || []).map((m) => m.name.replace("models/", "")).filter((n) => /tts|audio|speech/i.test(n));
  console.log("Speech models for this key: " + (names.join(", ") || "none listed"));
} catch (e) { console.log("Could not list models: " + e.message); }

if (process.env.SAMPLE) {
  const lines = (process.env.SAMPLE_LINES || "わたしはユキです。|昨日すごくいい映画を見た。|すみません、それはぼくのかさです。|ねこ").split("|");
  const voices = (process.env.SAMPLE_VOICES || "Kore,Leda").split(",");
  const models = ((process.env.SAMPLE_MODELS || "").trim() || "gemini-2.5-pro-preview-tts,gemini-3.1-flash-tts-preview").split(",");
  const out = path.join(here, "samples"); fs.mkdirSync(out, { recursive: true });
  for (const m of models) for (const v of voices) for (let i = 0; i < lines.length; i++) {
    MODELS = [m];
    try { const r = await say(lines[i], "ja", v); if (r.limit) { console.log(`limit on ${m}: ` + lastLimit); continue; }
      fs.writeFileSync(path.join(out, `${m}-${v}-${i + 1}.mp3`), Buffer.from(toDataUri(r.pcm).split(",")[1], "base64")); console.log(`  ✓ ${m} ${v} ${lines[i]}`);
    } catch (e) { console.log(`  skipped ${m} ${v} ${lines[i]}: ${e.message}`); }
    await sleep(GAP_MS);
  }
  fs.writeFileSync(path.join(out, "lines.json"), JSON.stringify({ lines, voices, models }));
  process.exit(0);
}
outer: for (const lg of LANGS) {
  const f = path.join(DIR, `${lg}.json`);
  const clips = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {};
  done[lg] = done[lg] || [];
  const left = (TEXTS[lg] || []).filter((t) => !done[lg].includes(keyOf(t)));
  const again = redo[lg] || new Set();
  const todo = [...left.filter((t) => again.has(keyOf(t))), ...left.filter((t) => !again.has(keyOf(t)))];
  console.log(`${lg}: ${todo.length} to make`);
  for (const t of todo) {
    if (made >= MAX) break outer;
    let out;
    try { out = await say(spokenOf(t), lg); } catch (e) { console.log(`  skipped "${t}": ${e.message}`); await sleep(GAP_MS); continue; }
    if (out.limit) {
      limitHits++;
      if (limitHits >= 3) { console.log("\nGoogle says the limit is reached: " + lastLimit + "\nThe limit for today is used up. Run the same command again tomorrow; it carries on where it stopped."); break outer; }
      console.log("  busy, waiting a minute… (" + lastLimit + ")"); await sleep(65000); continue;
    }
    limitHits = 0;
    if (tooLong(out.pcm.length / 48000, t.split("||")[0], lg)) {
      console.log(`  too long (${(out.pcm.length / 48000).toFixed(1)} s), not saved; it is tried again next run: ${spokenOf(t)}`);
      await sleep(GAP_MS); continue;
    }
    clips[keyOf(t)] = toDataUri(out.pcm);
    done[lg].push(keyOf(t)); made++;
    fs.writeFileSync(f, JSON.stringify(clips));
    fs.writeFileSync(DONE_F, JSON.stringify(done));
    console.log(`  ✓ ${lg} ${spokenOf(t)}`);
    await sleep(GAP_MS);
  }
}
const left = LANGS.reduce((n, lg) => n + (TEXTS[lg] || []).filter((t) => !(done[lg] || []).includes(keyOf(t))).length, 0);
console.log(`\nMade ${made} clips this run. ${left} still to go.`);
