// Polyneco v15: meanings of course sentences, grammar cards and unit names in every app language.
// The pivot is English: every course row has its English line (for the English course it is the sentence itself).
// Reads  tools/course15/strings.json   [[english, kind], ...]  kind: s = sentence, g = grammar title/note, u = unit name
// Writes app/tr/<ui>.json              {english: translation}  for ja, zh, es, fr, de, ar
// Safe to stop and run again: what is done is kept.
import fs from "node:fs";
import path from "node:path";
import { askHard, sleep, checkpoint } from "./gemini.mjs";
const here = path.dirname(new URL(import.meta.url).pathname);
const root = path.join(here, "..", "..");
const UI = ["ja", "zh", "es", "fr", "de", "ar"];
const NAME = { ja: "Japanese", zh: "Simplified Chinese", es: "Spanish", fr: "French", de: "German", ar: "Arabic" };
const list = JSON.parse(fs.readFileSync(path.join(here, "strings.json"), "utf8"));
const outDir = path.join(root, "app", "tr");
fs.mkdirSync(outDir, { recursive: true });
const TR = Object.fromEntries(UI.map((u) => { const f = path.join(outDir, u + ".json"); return [u, fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {}]; }));
const save = () => UI.forEach((u) => fs.writeFileSync(path.join(outDir, u + ".json"), JSON.stringify(TR[u])));
const todo = list.filter(([en]) => UI.some((u) => !TR[u][en]));
console.log(`${todo.length} of ${list.length} strings still need meanings`);
const BATCH = Number(process.env.BATCH || 40);
const deadline = Date.now() + Number(process.env.MINUTES || 80) * 60000;
const KIND = { s: "sentence", g: "grammar note", u: "lesson title", w: "dictionary meaning of a word" };
function prompt(batch) {
  return `You translate content for Polyneco, a friendly language-learning app. Each English line below is the meaning of a sentence, grammar note or lesson title in a beginner-to-intermediate course.
Translate every line into ${UI.map((u) => NAME[u] + ` ("${u}")`).join(", ")}.
Rules:
- Natural, everyday wording a native speaker would use; keep the same tone (casual stays casual, polite stays polite).
- Keep names (Mia, Ken, Yuki, Mrs García …) as they are, written the usual way in each language.
- Grammar notes quote words from the language being learned (Japanese, Spanish, French, German, Arabic or English words, often in quotes or another script). Keep those quoted words and any non-English script exactly as they are; translate only the explanation around them.
- Japanese: normal kanji and kana as adults write. Chinese: simplified characters. Arabic: Modern Standard Arabic, no vowel marks needed.
- Short lesson titles stay short. Dictionary meanings stay short like a dictionary entry (the most common meaning first).
Return only a JSON array with one object per line: {"i": <number>, ${UI.map((u) => `"${u}": "…"`).join(", ")}}.

${batch.map(([en, k, ctx], i) => `${i}. [${KIND[k] || "sentence"}${ctx ? " of " + ctx : ""}] ${en}`).join("\n")}`;
}
let n = 0;
for (let i = 0; i < todo.length; i += BATCH) {
  const batch = todo.slice(i, i + BATCH);
  const res = await askHard(prompt(batch), { temperature: 0.2 }, deadline);
  if (!res) { console.log("stopping: out of time or no answer; the next run carries on"); break; }
  for (const o of Array.isArray(res) ? res : []) {
    const row = batch[o && o.i]; if (!row) continue;
    for (const u of UI) if (typeof o[u] === "string" && o[u].trim()) TR[u][row[0]] = o[u].trim();
  }
  save(); n += batch.length; checkpoint();
  console.log(`  ${Math.min(i + BATCH, todo.length)} / ${todo.length}`);
  await sleep(Number(process.env.GAP_MS || 4000));
}
const left = list.filter(([en]) => UI.some((u) => !TR[u][en])).length;
console.log(`Done for now. ${left} still to go.`);
