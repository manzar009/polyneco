// Polyneco v15: rebuild an A1/A2 course as real lessons. Each lesson = one topic + one grammar point + topic words + 6 practice sentences.
// TASK_ARGS: "<lang> <level>", e.g. "es A1". Reads plan/<lang>_<level>.json. Writes out/<lang>_<level>.json (resumable).
import fs from "node:fs";
import path from "node:path";
import { askHard, sleep } from "./gemini.mjs";
const here = path.dirname(new URL(import.meta.url).pathname);
const [LG, LV] = (process.env.TASK_ARGS || "es A1").trim().split(/\s+/);
const NAME = { es: "Spanish", fr: "French", de: "German", en: "English", ar: "Arabic", ja: "Japanese" }[LG];
const plan = JSON.parse(fs.readFileSync(path.join(here, "plan", `${LG}_${LV}.json`), "utf8"));
fs.mkdirSync(path.join(here, "out"), { recursive: true });
const OUT = path.join(here, "out", `${LG}_${LV}.json`);
const st = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : { assign: {}, units: {} };
const save = () => fs.writeFileSync(OUT, JSON.stringify(st, null, 1));
const deadline = Date.now() + Number(process.env.MINUTES || 60) * 60000;
const U = plan.units;
const topics = U.map((u, i) => `${i + 1}. ${u.topic} (${u.about})`).join("\n");
const wtxt = (w) => `${w[1]}${w[3] && w[3] !== w[1] ? " / " + w[3] : ""}${w[2] ? " [" + w[2] + "]" : ""} = ${w[4]}`;
// 1. place every word in its best and second-best lesson
const todo = plan.words.filter((w) => !st.assign[w[0]]);
console.log(`${LG} ${LV}: ${todo.length} of ${plan.words.length} words to place`);
for (let i = 0; i < todo.length; i += 120) {
  const b = todo.slice(i, i + 120);
  const res = await askHard(`A ${NAME} ${LV} course has these lessons:
${topics}

For each ${NAME} word below, give the lesson it fits best ("a") and the next best ("b"), so each lesson teaches words about its topic.
Every word must get a lesson: little words (articles, pronouns, prepositions, question words) go where they are most useful.
Return only a JSON array: [{"i": <line number>, "a": <lesson>, "b": <lesson>}].

${b.map((w, k) => `${k}. ${wtxt(w)}`).join("\n")}`, { temperature: 0.1 }, deadline);
  if (!res) { console.log("stopping for now"); save(); process.exit(0); }
  for (const o of res) { const w = b[o && o.i]; if (w) st.assign[w[0]] = [Number(o.a) || 1, Number(o.b) || Number(o.a) || 1]; }
  save(); console.log(`  placed ${Object.keys(st.assign).length} / ${plan.words.length}`); await sleep(3000);
}
// 2. balance: first choice, then second choice when a lesson is full
function balance() {
  const n = U.length, cap = Math.ceil(plan.words.length / n) + 5, out = U.map(() => []);
  for (const w of plan.words) { const [a, b] = st.assign[w[0]] || [1, 1]; out[a - 1 < n ? a - 1 : 0].push([w, b]); }
  for (let k = 0; k < n; k++) while (out[k].length > cap) {
    const idx = out[k].findIndex(([, b]) => b - 1 !== k && b - 1 < n && out[b - 1].length < cap);
    if (idx < 0) break; const [x] = out[k].splice(idx, 1); out[x[1] - 1].push([x[0], x[1]]);
  }
  return out.map((l) => l.map(([w]) => w));
}
const groups = balance();
st.groups = groups.map((g) => g.map((w) => w[0])); save();
// 3. write the lesson sentences
const isJa = LG === "ja";
for (let k = 0; k < U.length; k++) {
  if (st.units[k]) continue;
  const u = U[k], ws = groups[k], [gT, gP, gN] = u.grammar, need = Math.max(0, 12 - ws.length);
  const res = await askHard(`You write lesson ${k + 1} of a ${NAME} ${LV} course in Polyneco, a friendly language app. Learners know the earlier lessons.
Topic: "${u.topic}" (${u.about}).
Grammar point: ${gT} — ${gP}. ${gN}
Lesson words: ${ws.map(wtxt).join("; ") || "(none yet)"}

Write 6 practice sentences for this lesson:
- each sentence is about the topic AND uses the grammar point; use the lesson words where natural;
- natural, correct ${NAME} a native speaker would really say, ${LV} level, 4 to 12 words, everyday situations; vary them (statements, questions, short dialogue lines);
- wrap the grammar part (or the key word that shows the grammar) in curly braces exactly once, like "{Tengo} que estudiar.";
${isJa ? `- give "t": the sentence in hiragana/katakana only, with a space between each phrase (bunsetsu), braces inside it, e.g. "まいにち {コーヒーを} のみます。"; "kanji": the same sentence written normally with kanji, braces around the same part; "en": English meaning.`
 : LG === "en" ? `- give "t": the English sentence (with braces).`
 : `- give "t": the ${NAME} sentence (with braces); "en": its natural English meaning.${LG === "ar" ? " Modern Standard Arabic, no vowel marks." : ""}`}
${need ? `Also give "extra": ${need} more useful ${LV} words for this topic that are not in the list, each {"w": the word${LG === "ar" ? " fully vowelled" : ""}${["es", "fr", "de"].includes(LG) ? " (nouns with the definite article)" : ""}, "tr": ${isJa ? "the kana reading" : LG === "ar" ? "simple Latin transliteration" : "\"\""}, ${isJa ? '"kanji": kanji form or "", ' : ""}"en": short English meaning${LG === "en" ? " (simple explanation)" : ""}, ${["ja", "zh", "es", "fr", "de", "ar"].filter((x) => x !== LG).map((x) => `"${x}"`).join(", ")}: short meanings in those languages}.` : 'Give "extra": [].'}
Avoid anything violent, sexual, political or religious. Use names like Mia, Ken, Yuki, Ana, Leo.
Return only JSON: {"sentences": [...], "extra": [...]}`, { temperature: 0.5 }, deadline);
  if (!res) { console.log("stopping for now"); break; }
  st.units[k] = res; save();
  console.log(`  ${LG} ${LV} lesson ${k + 1}: ${ws.length} words, ${(res.sentences || []).length} sentences, ${(res.extra || []).length} extra`);
  await sleep(2500);
}
console.log(`${LG} ${LV}: ${Object.keys(st.units).length} / ${U.length} lessons written`);
