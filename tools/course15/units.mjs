// Polyneco v15: rebuild an A1/A2 course as real lessons. Each lesson = one topic + one grammar point + topic words + 6 practice sentences.
// TASK_ARGS: "<lang> <level>", e.g. "es A1". Reads plan/<lang>_<level>.json. Writes out/<lang>_<level>.json (resumable).
import fs from "node:fs";
import path from "node:path";
import { askHard, sleep, checkpoint } from "./gemini.mjs";
const here = path.dirname(new URL(import.meta.url).pathname);
const [LG, LV, ONLY] = (process.env.TASK_ARGS || "es A1").trim().split(/\s+/);
const NAME = { es: "Spanish", fr: "French", de: "German", en: "English", ar: "Arabic", ja: "Japanese" }[LG];
const plan = JSON.parse(fs.readFileSync(path.join(here, "plan", `${LG}_${LV}.json`), "utf8"));
fs.mkdirSync(path.join(here, "out"), { recursive: true });
const OUT = path.join(here, "out", `${LG}_${LV}.json`);
const st = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : { assign: {}, units: {} };
const save = () => { fs.writeFileSync(OUT, JSON.stringify(st, null, 1)); checkpoint(); };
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
// 2. balance: first choice, then second choice when a lesson is full, then the emptiest lessons
function balance() {
  const n = U.length, cap = Math.min(24, Math.ceil(plan.words.length / n) + 4), out = U.map(() => []), spill = [];
  for (const w of plan.words) { const [a, b] = st.assign[w[0]] || [1, 1]; out[a - 1 < n ? a - 1 : 0].push([w, b]); }
  for (let k = 0; k < n; k++) while (out[k].length > cap) {
    const idx = out[k].findIndex(([, b]) => b - 1 !== k && b - 1 < n && out[b - 1].length < cap);
    if (idx >= 0) { const [x] = out[k].splice(idx, 1); out[x[1] - 1].push(x); } else spill.push(out[k].pop());
  }
  for (const x of spill) { let m = 0; for (let k = 1; k < n; k++) if (out[k].length < out[m].length) m = k; out[m].push(x); }
  return out.map((l) => l.map(([w]) => w));
}
const groups = st.groups ? st.groups.map((g) => g.map((id) => plan.words.find((w) => w[0] === id)).filter(Boolean)) : balance();
st.groups = groups.map((g) => g.map((w) => w[0])); save();
if (ONLY === "assign") { console.log(`${LG} ${LV}: words placed, lessons are written by hand`); }
// 3. write the lesson sentences, three lessons per request
const isJa = LG === "ja";
const spec = (k) => { const u = U[k], ws = groups[k], [gT, gP] = u.grammar, need = Math.max(0, 12 - ws.length);
  return `LESSON ${k + 1}: topic "${u.topic}" (${u.about}). New grammar in this lesson: ${gT} (${gP}).
Lesson words: ${ws.map(wtxt).join("; ") || "(none yet)"}
Extra words needed: ${need}`; };
const gramSoFar = (k) => U.slice(0, k + 1).map((u) => u.grammar[0]).join("; ");
const rules = `For EACH lesson write 6 sentences a learner would really need for that topic (things people actually say in that situation):
- the first priority is that every sentence sounds completely natural to a native ${NAME} speaker and makes sense on its own; never force a word or pattern in;
- only use grammar the learner has met so far (this lesson's grammar or the earlier ones listed), ${LV} level, 3 to 10 words; mix statements, questions and short dialogue lines;
- use the lesson words: each sentence should contain at least one of them;
- wrap ONE lesson word (or a short key phrase) in curly braces, the word the learner should fill in, like "Me gusta el {café}.";
${isJa ? `- give "t": the sentence in hiragana/katakana, written the way Japanese textbooks for beginners do, with a space only after each particle phrase (e.g. "わたしは まいあさ {コーヒーを} のみます。" — particles stay attached to the word before them); "kanji": the same sentence written normally with kanji and NO spaces, braces around the same part; "en": natural English meaning.`
 : LG === "en" ? `- give "t": the English sentence (with braces).`
 : `- give "t": the ${NAME} sentence (with braces); "en": its natural English meaning.${LG === "ar" ? " Modern Standard Arabic, no vowel marks." : ""}`}
When a lesson needs extra words, give that many more useful ${LV} words for its topic that are not in its list, each {"w": the word${LG === "ar" ? " fully vowelled" : ""}${["es", "fr", "de"].includes(LG) ? " (nouns with the definite article)" : ""}, "tr": ${isJa ? "the kana reading" : LG === "ar" ? "simple Latin transliteration" : "\"\""}, ${isJa ? '"kanji": kanji form or "", ' : ""}"en": short English meaning${LG === "en" ? " (simple explanation)" : ""}, ${["ja", "zh", "es", "fr", "de", "ar"].filter((x) => x !== LG).map((x) => `"${x}"`).join(", ")}: short meanings in those languages}.
Avoid anything violent, sexual, political or religious. Use names like Mia, Ken, Yuki, Ana, Leo.
Return only JSON: {"lessons": [{"n": <lesson number>, "sentences": [...], "extra": [...]}, ...]}`;
const todoL = ONLY === "assign" ? [] : U.map((_, k) => k).filter((k) => !st.units[k]);
for (let i = 0; i < todoL.length; i += 3) {
  const ks = todoL.slice(i, i + 3);
  const res = await askHard(`You write lessons of a ${NAME} ${LV} course in Polyneco, a friendly language app. Learners know the earlier lessons.

Grammar the learner has met up to the last of these lessons: ${gramSoFar(ks[ks.length - 1])}

${ks.map(spec).join("\n\n")}

${rules}`, { temperature: 0.5 }, deadline);
  if (!res) { console.log("stopping for now"); break; }
  for (const l of res.lessons || []) { const k = Number(l.n) - 1; if (ks.includes(k) && (l.sentences || []).length >= 4) { st.units[k] = l; console.log(`  ${LG} ${LV} lesson ${k + 1}: ${groups[k].length} words, ${l.sentences.length} sentences, ${(l.extra || []).length} extra`); } }
  save(); await sleep(2500);
}
console.log(`${LG} ${LV}: ${Object.keys(st.units).length} / ${U.length} lessons written`);
