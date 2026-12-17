// Narration for the unslop before-and-after clips, with Gemini TTS (same key and models as the app's voice job).
// Usage: GEMINI_API_KEY=... node tools/unslop/narrate.mjs   -> tools/unslop/narration/<clip>.wav
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
const here = path.dirname(new URL(import.meta.url).pathname);
const KEY = process.env.GEMINI_API_KEY;
if (!KEY) { console.error("GEMINI_API_KEY is not set"); process.exit(1); }
const { voice, lines } = JSON.parse(fs.readFileSync(path.join(here, "narration.json"), "utf8"));
const MODELS = (process.env.TTS_MODEL || "gemini-3.1-flash-tts-preview,gemini-2.5-flash-preview-tts,gemini-2.5-pro-preview-tts").split(",");
const out = path.join(here, "narration");
fs.mkdirSync(out, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function say(text) {
  for (const model of MODELS) {
    for (let attempt = 0; attempt < 3; attempt++) {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "content-type": "application/json", "x-goog-api-key": KEY },
        // Only the text itself: a style note in the prompt can be read out loud.
        body: JSON.stringify({ contents: [{ parts: [{ text }] }], generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } } } }),
      });
      if (r.status === 404 || r.status === 400) break;
      if (r.status === 429 || r.status >= 500) {
        const body = (await r.text()).replace(/\s+/g, " ");
        console.log(`${model}: ${r.status} ${body.slice(0, 300)}`);
        if (/per ?day|PerDay/i.test(body)) break; // daily limit for this model: try the next one
        await sleep(65000); continue; // per-minute limit: wait a minute
      }
      if (!r.ok) throw new Error(`Gemini ${r.status}: ${(await r.text()).slice(0, 200)}`);
      const part = (await r.json()).candidates?.[0]?.content?.parts?.find((p) => p.inlineData);
      if (part) return { pcm: Buffer.from(part.inlineData.data, "base64"), model };
    }
  }
  return null;
}
for (const [name, text] of Object.entries(lines)) {
  const file = path.join(out, `${name}.wav`);
  if (fs.existsSync(file) && !process.env.REDO) { console.log(`${name}: kept`); continue; }
  await sleep(Number(process.env.GAP_MS || 22000)); // stay under the per-minute limit
  let best = null;
  for (let tryNo = 0; tryNo < 3 && !best; tryNo++) {
    const got = await say(text);
    if (!got) { console.log(`${name}: no model gave audio this time`); break; }
    const { pcm, model } = got;
    const secs = pcm.length / 48000; // 24 kHz, 16-bit mono
    const words = text.split(/\s+/).length;
    console.log(`${name}: ${model} ${secs.toFixed(1)}s for ${words} words`);
    if (secs < words * 0.6 + 2) best = pcm; // longer means it read something else too
  }
  if (!best) { console.log(`${name}: every take was too long, skipped`); continue; }
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", "pipe:0", "-af", "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse", file], { input: best });
}
