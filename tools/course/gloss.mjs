// Polyneco: tap-to-see meanings for the words in the level stories.
// Usage: GEMINI_API_KEY=... node tools/course/meanings.mjs <lang>-gloss
//   reads  tools/course/<lang>_gloss_in.json  [[word as written, the sentence it is in], ...]
//   writes tools/course/<lang>_gloss.json     {word: {lemma, en, ja, zh, es, fr, de, ar}}
import fs from "node:fs";
import path from "node:path";

const KEY = process.env.GEMINI_API_KEY;
const LG = process.argv[2].replace(/-gloss$/, "");
const NAME = { es: "Spanish", fr: "French", de: "German", en: "English", ar: "Arabic", ja: "Japanese" }[LG];
const here = path.dirname(new URL(import.meta.url).pathname);
const IN = path.join(here, `${LG}_gloss_in.json`), OUT = path.join(here, `${LG}_gloss.json`);
const items = JSON.parse(fs.readFileSync(IN, "utf8"));
const done = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const lr = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=300", { headers: { "x-goog-api-key": KEY } });
const all = ((await lr.json()).models || []).filter((m) => (m.supportedGenerationMethods || []).includes("generateContent")).map((m) => m.name.replace("models/", ""));
const text = all.filter((n) => /^gemini-\d/.test(n) && !/tts|audio|image|embed|live|vision|robotics|computer|thinking-exp|-\d{3}$|preview-\d\d-\d\d/.test(n));
const ver = (n) => parseFloat(n.match(/^gemini-(\d+(?:\.\d+)?)/)[1]);
const tier = (n) => (/flash-lite/.test(n) ? 2 : /flash/.test(n) ? 1 : /pro/.test(n) ? 0 : 3);
text.sort((a, b) => ver(b) - ver(a) || tier(a) - tier(b));
const MODELS = [...text.filter((n) => tier(n) === 0).slice(0, 1), ...text.filter((n) => tier(n) === 1).slice(0, 1)];
console.log("Using: " + MODELS.join(", "));

const prompt = (batch) => `These words come from short ${NAME} stories for beginner learners. For each word, using the sentence to pick the right sense, return one JSON object:
- "w": the word exactly as given
- "lemma": its dictionary form as a learner should see it${LG === "fr" || LG === "de" || LG === "es" ? " (nouns with their definite article)" : ""}${LG === "ar" ? " (vowelled)" : ""}; for a name, the name
- "en", "ja", "zh", "es", "fr", "de", "ar": a short meaning of the word as used in that sentence (for a name, say it is a name)
Return only a JSON array.

${batch.map(([w, s]) => `${w} | ${s}`).join("\n")}`;

async function ask(p) {
  for (const model of MODELS) for (let t = 0; t < 3; t++) {
    let r; try { r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST", headers: { "content-type": "application/json", "x-goog-api-key": KEY },
      body: JSON.stringify({ contents: [{ parts: [{ text: p }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.2 } }),
    }); } catch { await sleep(15000); continue; }
    if (r.status === 429 || r.status >= 500) { await sleep(30000); continue; }
    if (!r.ok) { console.log(`  ${model}: ${r.status}`); break; }
    let j; try { j = await r.json(); } catch { continue; }
    try { return JSON.parse(j.candidates?.[0]?.content?.parts?.map((x) => x.text || "").join("") || ""); } catch { }
  }
  return null;
}
const todo = items.filter(([w]) => !done[w]);
console.log(`${LG}: ${todo.length} story words to gloss`);
const START = Date.now();
for (let i = 0; i < todo.length; i += 60) {
  if (Date.now() - START > 80 * 60000) { console.log("stopping: time is up for this run"); break; }
  const res = await ask(prompt(todo.slice(i, i + 60)));
  if (!res) { console.log("stopping: no answer"); break; }
  for (const o of res) if (o && o.w) { const { w, ...rest } = o; done[w] = rest; }
  fs.writeFileSync(OUT, JSON.stringify(done));
  console.log(`  ${Object.keys(done).length} / ${items.length}`);
}
