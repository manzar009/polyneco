// Runs the tasks listed in tools/course15/run.json, e.g. {"tasks":["translate"],"minutes":90}
import fs from "node:fs";
import path from "node:path";
import { checkpoint } from "./gemini.mjs";
const here = path.dirname(new URL(import.meta.url).pathname);
const cfg = JSON.parse(fs.readFileSync(path.join(here, "run.json"), "utf8"));
const start = Date.now(), total = (cfg.minutes || 90) * 60000;
const tasks = cfg.lanes ? cfg.lanes[Number(process.env.LANE || 0)] || [] : process.env.LANE === "1" ? [] : cfg.tasks || [];
for (const t of tasks) {
  const left = Math.floor((total - (Date.now() - start)) / 60000);
  if (left < 3) { console.log("no time left for " + t); break; }
  const [name, ...args] = String(t).split(" ");
  console.log(`\n=== ${t} (${left} min left) ===`);
  process.env.MINUTES = String(Math.min(left, cfg.taskMinutes || left));
  process.env.TASK_ARGS = args.join(" ");
  await import(`./${name}.mjs?${Math.random()}`);
}
checkpoint(true);
