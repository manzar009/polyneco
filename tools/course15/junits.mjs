// Japanese B1/B2: write each unit (chosen words, grammar card, practice sentences) from the syllabus.
// TASK_ARGS: level. Reads ja/syllabus.json and ja/out/<lv>_assign.json. Writes ja/out/<lv>_units.json {unitIndex: {...}}
import fs from "node:fs";
import path from "node:path";
import { askHard, sleep, checkpoint } from "./gemini.mjs";
const here = path.dirname(new URL(import.meta.url).pathname);
const LV = (process.env.TASK_ARGS || "B1").trim();
const N = LV === "B1" ? "N3" : "N2";
const SRC = { B1: "n3.csv", B2: "n2.csv" }[LV];
const syl = JSON.parse(fs.readFileSync(path.join(here, "ja", "syllabus.json"), "utf8"))[LV];
const assign = JSON.parse(fs.readFileSync(path.join(here, "ja", "out", `${LV}_assign.json`), "utf8"));
const csvText = fs.readFileSync(path.join(here, "ja", "src", SRC), "utf8");
const mean = {}; for (const line of csvText.split("\n").slice(1)) { const m = line.match(/^([^,]*),([^,]*),("(?:[^"]|"")*"|[^,]*)/); if (m) mean[m[1] + "|" + m[2]] = m[3].replace(/^"|"$/g, "").replace(/""/g, '"'); }
const OUT = path.join(here, "ja", "out", `${LV}_units.json`);
const done = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};
const deadline = Date.now() + Number(process.env.MINUTES || 60) * 60000;
for (let u = 0; u < syl.length; u++) {
  if (done[u]) continue;
  const [name, , topic, gTitle, gPat, gNote] = syl[u];
  const cands = Object.entries(assign).filter(([, v]) => v === u + 1).map(([k]) => k).slice(0, 70);
  const p = `You are writing lesson ${u + 1} of a ${LV} (JLPT ${N}) Japanese course in the app Polyneco. Learners already know JLPT N5 and N4.
Lesson topic: "${name}" (${topic}).
Grammar point: ${gTitle} — pattern ${gPat}. ${gNote}

Candidate ${N} words for this topic (kanji|reading = meaning):
${cands.map((k, i) => `${i}. ${k} = ${mean[k] || ""}`).join("\n")}

Return one JSON object:
{
 "words": [indexes of the 14 to 16 candidate words that are most useful for this topic, most useful first; fewer if there are not enough good ones],
 "extra": [up to 6 extra very common ${N}-level words this topic needs that are missing from the list, as {"ja": kanji form, "kana": reading, "en": short English meaning}],
 "examples": [3 example sentences for the grammar card],
 "sentences": [6 more practice sentences]
}
Every sentence is an object {"ja": "...", "kana": "...", "en": "..."}:
- natural, correct Japanese a native speaker would say, about the lesson topic, using the grammar point and, where natural, the chosen words; ${LV} level, 8 to 20 characters of content, mix of polite (です・ます) and casual as fits the situation;
- "ja" is written normally with kanji; "kana" is the same sentence fully in hiragana/katakana, with a space between each phrase (bunsetsu), like "きのう ともだちと えいがを みました。";
- in BOTH "ja" and "kana" wrap the grammar part of the pattern in curly braces exactly once, e.g. "毎日 野菜を 食べる{ように している}。" / "まいにち やさいを たべる{ように している}。" — braces must hold the same words in both;
- "en" is a natural English translation.
Use names like ユキ, ケン, ミア, 田中さん. Avoid anything violent, sexual, political or religious.`;
  const res = await askHard(p, { temperature: 0.5 }, deadline);
  if (!res) { console.log("stopping for now"); break; }
  res.words = (res.words || []).map((i) => cands[i]).filter(Boolean).map((k) => [k, mean[k] || ""]);
  done[u] = res;
  fs.writeFileSync(OUT, JSON.stringify(done, null, 1)); checkpoint();
  console.log(`  ${LV} unit ${u + 1}: ${res.words.length} words, ${(res.sentences || []).length} sentences`);
  await sleep(3000);
}
console.log(`${LV}: ${Object.keys(done).length} / ${syl.length} units written`);
