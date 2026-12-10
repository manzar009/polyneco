// Japanese B1/B2: put each JLPT word into the unit topic it fits best (or 0 = not needed now).
// TASK_ARGS: level (B1 or B2). Writes ja/out/<lv>_assign.json {word|reading: unit number}
import fs from "node:fs";
import path from "node:path";
import { askHard, sleep, checkpoint } from "./gemini.mjs";
const here = path.dirname(new URL(import.meta.url).pathname);
const LV = (process.env.TASK_ARGS || "B1").trim();
const SRC = { B1: "n3.csv", B2: "n2.csv" }[LV];
const syl = JSON.parse(fs.readFileSync(path.join(here, "ja", "syllabus.json"), "utf8"))[LV];
function csv(t) { const rows = []; let row = [], cur = "", q = false;
  for (let i = 0; i < t.length; i++) { const c = t[i];
    if (q) { if (c === '"' && t[i + 1] === '"') { cur += '"'; i++ } else if (c === '"') q = false; else cur += c }
    else if (c === '"') q = true; else if (c === ",") { row.push(cur); cur = "" } else if (c === "\n") { row.push(cur); rows.push(row); row = []; cur = "" } else if (c !== "\r") cur += c }
  if (cur || row.length) { row.push(cur); rows.push(row) } return rows }
const words = csv(fs.readFileSync(path.join(here, "ja", "src", SRC), "utf8")).slice(1).filter((r) => r[0]);
fs.mkdirSync(path.join(here, "ja", "out"), { recursive: true });
const OUT = path.join(here, "ja", "out", `${LV}_assign.json`);
const done = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};
const key = (r) => r[0] + "|" + r[1];
const todo = words.filter((r) => !(key(r) in done));
console.log(`${LV}: ${todo.length} of ${words.length} words to place`);
const deadline = Date.now() + Number(process.env.MINUTES || 60) * 60000;
const topics = syl.map((u, i) => `${i + 1}. ${u[0]} (${u[2]})`).join("\n");
for (let i = 0; i < todo.length; i += 120) {
  const b = todo.slice(i, i + 120);
  const p = `You are designing a ${LV} (JLPT ${LV === "B1" ? "N3" : "N2"}) Japanese course. These are its 30 lesson topics:
${topics}

For each Japanese word below, give the number of the ONE lesson whose topic it fits best, so the lesson can teach it as topic vocabulary.
Give 0 if the word does not clearly fit any topic, is very rare or old-fashioned, is only a grammar ending, or is unsuitable for a friendly app.
Return only a JSON array: [{"i": <line number>, "u": <lesson number or 0>}].

${b.map((r, k) => `${k}. ${r[0]} (${r[1]}) = ${r[2]}`).join("\n")}`;
  const res = await askHard(p, { temperature: 0.1 }, deadline);
  if (!res) { console.log("stopping for now"); break; }
  for (const o of res) { const r = b[o && o.i]; if (r) done[key(r)] = Number(o.u) || 0; }
  fs.writeFileSync(OUT, JSON.stringify(done)); checkpoint();
  console.log(`  ${Object.keys(done).length} / ${words.length}`);
  await sleep(3000);
}
