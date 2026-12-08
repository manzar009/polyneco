// Polyneco: word meanings for a course, in every app language, written by Gemini from a word list.
// Usage: GEMINI_API_KEY=... node tools/course/meanings.mjs <lang>
//   reads  tools/course/<lang>_candidates.json  [[word, pos, gender/reading, hint meaning], ...]
//   writes tools/course/<lang>_words.json       {word: {ok, lemma, article, en, ja, zh, es, fr, de, ar, theme}}
// Safe to stop and run again: words already done are kept.
import fs from "node:fs";
import path from "node:path";

const KEY = process.env.GEMINI_API_KEY;
if (!KEY) { console.error("Set GEMINI_API_KEY first."); process.exit(1); }
const LG = process.argv[2];
if (LG.endsWith("-gloss")) { await import("./gloss.mjs"); process.exit(0); }
const NAME = { es: "Spanish", fr: "French", de: "German", en: "English", ar: "Arabic", ja: "Japanese" }[LG];
const here = path.dirname(new URL(import.meta.url).pathname);
const IN = path.join(here, `${LG}_candidates.json`), OUT = path.join(here, `${LG}_words.json`);
const words = JSON.parse(fs.readFileSync(IN, "utf8"));
const done = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};
let MODELS = (process.env.TEXT_MODEL || "").split(",").filter(Boolean);
if (!MODELS.length) {
  // pick the strongest text models this key offers: newest version first, pro before flash before lite
  const lr = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=300", { headers: { "x-goog-api-key": KEY } });
  const all = ((await lr.json()).models || []).filter((m) => (m.supportedGenerationMethods || []).includes("generateContent")).map((m) => m.name.replace("models/", ""));
  const text = all.filter((n) => /^gemini-\d/.test(n) && !/tts|audio|image|embed|live|vision|robotics|computer|thinking-exp|-\d{3}$|preview-\d\d-\d\d/.test(n));
  const ver = (n) => parseFloat(n.match(/^gemini-(\d+(?:\.\d+)?)/)[1]);
  const tier = (n) => (/flash-lite/.test(n) ? 2 : /flash/.test(n) ? 1 : /pro/.test(n) ? 0 : 3);
  text.sort((a, b) => ver(b) - ver(a) || tier(a) - tier(b) || a.length - b.length);
  console.log("Text models for this key: " + text.join(", "));
  // a free key has no pro quota and a busy flash model is common, so keep several flash models to fall back on
  MODELS = [...text.filter((n) => tier(n) === 0).slice(0, 1), ...text.filter((n) => tier(n) === 1 && !/transcribe/.test(n)).slice(0, 3), ...text.filter((n) => tier(n) === 2).slice(0, 1)];
}
console.log("Using: " + MODELS.join(", "));
const BATCH = 40;
const UI = ["en", "ja", "zh", "es", "fr", "de", "ar"].filter((l) => l !== LG);
const THEMES = "greetings, people, family, numbers, time, food, home, places, travel, things, clothes, body, nature, animals, colors, feelings, describing, free time, school, work, actions, little words";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function prompt(batch) {
  return `You are building a ${NAME} course for a language learning app for beginners and elementary learners.
For each ${NAME} word below (word | part of speech | extra | rough English hint), return one JSON object with:
- "w": the word exactly as given
- "ok": false if the word is unsuitable for a friendly beginner app (violent, sexual, rude, religious, political, very rare, or not a real standalone word), else true
- "lemma": the word as a learner should see it${LG === "es" || LG === "fr" || LG === "de" ? ", nouns WITH their definite article (e.g. el libro, la casa / le livre, la maison / der Hund, die Katze, das Haus)" : ""}${LG === "ar" ? ", fully vowelled (with harakat)" : ""}
- "tr": ${LG === "ar" ? "simple Latin transliteration" : LG === "ja" ? "the kana reading" : "empty string"}
- "theme": one of: ${THEMES}
${LG === "en" ? '- "en": a very short, simple English explanation a beginner understands\n' : ""}- the most common everyday meaning (the one a beginner needs first), short like a dictionary entry, in each of these languages: ${UI.map((l) => `"${l}"`).join(", ")}${UI.includes("ja") ? ' (Japanese meanings in simple kana/kanji)' : ""}.
Return only a JSON array, no commentary.

${batch.map((w) => w.join(" | ")).join("\n")}`;
}

async function ask(p) {
  for (const model of MODELS) {
    for (let t = 0; t < 3; t++) {
      let r;
      try {
        r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
          method: "POST",
          headers: { "content-type": "application/json", "x-goog-api-key": KEY },
          body: JSON.stringify({ contents: [{ parts: [{ text: p }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.2 } }),
        });
      } catch (e) { console.log(`  ${model}: no reply (${e.cause?.code || e.message}), retrying…`); await sleep(15000); continue; }
      if (r.status === 429 || r.status >= 500) { console.log(`  ${model} busy (${r.status}), waiting…`); await sleep(30000); continue; }
      if (!r.ok) { console.log(`  ${model}: ${r.status} ${(await r.text()).slice(0, 200)}`); break; }
      let j; try { j = await r.json(); } catch { console.log("  broken reply, retrying"); continue; }
      const txt = j.candidates?.[0]?.content?.parts?.map((x) => x.text || "").join("") || "";
      try { return JSON.parse(txt); } catch { console.log("  could not read the answer, retrying"); }
    }
  }
  return null;
}

const todo = words.filter((w) => !done[w[0]]);
console.log(`${LG}: ${todo.length} words to do`);
const START = Date.now(); // stop well before the job's time limit so the run ends cleanly and saves
for (let i = 0; i < todo.length; i += BATCH) {
  if (Date.now() - START > 80 * 60000) { console.log("stopping: time is up for this run, the rest waits for the next one"); break; }
  const batch = todo.slice(i, i + BATCH);
  let res = await ask(prompt(batch));
  // free keys are often busy for a while: rest and try the batch again a few times before giving up
  for (let k = 0; !res && k < 4; k++) { console.log("  all models busy, resting 2 minutes…"); await sleep(120000); res = await ask(prompt(batch)); }
  if (!res) { console.log("stopping: no answer"); break; }
  for (const o of res) if (o && o.w) done[o.w] = o;
  fs.writeFileSync(OUT, JSON.stringify(done, null, 0));
  console.log(`  ${Object.keys(done).length} / ${words.length}`);
}
