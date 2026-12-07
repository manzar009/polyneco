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
const NAME = { es: "Spanish", fr: "French", de: "German", en: "English", ar: "Arabic", ja: "Japanese" }[LG];
const here = path.dirname(new URL(import.meta.url).pathname);
const IN = path.join(here, `${LG}_candidates.json`), OUT = path.join(here, `${LG}_words.json`);
const words = JSON.parse(fs.readFileSync(IN, "utf8"));
const done = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};
const MODELS = (process.env.TEXT_MODEL || "gemini-2.5-pro,gemini-2.5-flash").split(",");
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
- the most common everyday meaning (the one a beginner needs first), short like a dictionary entry, in each of these languages: ${UI.map((l) => `"${l}"`).join(", ")}${UI.includes("ja") ? ' (Japanese meanings in simple kana/kanji)' : ""}.
Return only a JSON array, no commentary.

${batch.map((w) => w.join(" | ")).join("\n")}`;
}

async function ask(p) {
  for (const model of MODELS) {
    for (let t = 0; t < 3; t++) {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "content-type": "application/json", "x-goog-api-key": KEY },
        body: JSON.stringify({ contents: [{ parts: [{ text: p }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.2 } }),
      });
      if (r.status === 429 || r.status >= 500) { console.log(`  ${model} busy (${r.status}), waiting…`); await sleep(30000); continue; }
      if (!r.ok) { console.log(`  ${model}: ${r.status} ${(await r.text()).slice(0, 200)}`); break; }
      const j = await r.json();
      const txt = j.candidates?.[0]?.content?.parts?.map((x) => x.text || "").join("") || "";
      try { return JSON.parse(txt); } catch { console.log("  could not read the answer, retrying"); }
    }
  }
  return null;
}

const todo = words.filter((w) => !done[w[0]]);
console.log(`${LG}: ${todo.length} words to do`);
for (let i = 0; i < todo.length; i += BATCH) {
  const batch = todo.slice(i, i + BATCH);
  const res = await ask(prompt(batch));
  if (!res) { console.log("stopping: no answer"); break; }
  for (const o of res) if (o && o.w) done[o.w] = o;
  fs.writeFileSync(OUT, JSON.stringify(done, null, 0));
  console.log(`  ${Object.keys(done).length} / ${words.length}`);
}
