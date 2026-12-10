// Polyneco v15: shared Gemini helper for the course tools (free key friendly: retries, rests, falls back to other models).
const KEY = process.env.GEMINI_API_KEY;
if (!KEY) { console.error("Set GEMINI_API_KEY first."); process.exit(1); }
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let MODELS = (process.env.TEXT_MODEL || "").split(",").filter(Boolean);
export async function models() {
  if (MODELS.length) return MODELS;
  const lr = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=300", { headers: { "x-goog-api-key": KEY } });
  const all = ((await lr.json()).models || []).filter((m) => (m.supportedGenerationMethods || []).includes("generateContent")).map((m) => m.name.replace("models/", ""));
  const text = all.filter((n) => /^gemini-\d/.test(n) && !/tts|audio|image|embed|live|vision|robotics|computer|transcribe|customtools|thinking-exp|-\d{3}$|preview-\d\d-\d\d/.test(n));
  const ver = (n) => parseFloat(n.match(/^gemini-(\d+(?:\.\d+)?)/)[1]);
  const tier = (n) => (/flash-lite/.test(n) ? 2 : /flash/.test(n) ? 1 : /pro/.test(n) ? 0 : 3);
  text.sort((a, b) => ver(b) - ver(a) || tier(a) - tier(b) || a.length - b.length);
  console.log("Text models for this key: " + text.join(", "));
  MODELS = [...text.filter((n) => tier(n) === 0).slice(0, 1), ...text.filter((n) => tier(n) === 1).slice(0, 4), ...text.filter((n) => tier(n) === 2).slice(0, 1)];
  console.log("Using: " + MODELS.join(", "));
  return MODELS;
}
// ask once with fallbacks; json=true parses the reply; search=true lets Gemini use Google Search (answer then comes as text)
export async function ask(prompt, { json = true, search = false, temperature = 0.3 } = {}) {
  for (const model of await models()) {
    for (let t = 0; t < 3; t++) {
      let r;
      const body = { contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature } };
      if (json && !search) body.generationConfig.responseMimeType = "application/json";
      if (search) body.tools = [{ google_search: {} }];
      try {
        r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
          method: "POST", headers: { "content-type": "application/json", "x-goog-api-key": KEY }, body: JSON.stringify(body), signal: AbortSignal.timeout(240000),
        });
      } catch (e) { console.log(`  ${model}: no reply (${e.cause?.code || e.name}), retrying…`); await sleep(10000); continue; }
      if (r.status === 429 || r.status >= 500) { console.log(`  ${model} busy (${r.status})`); await sleep(r.status === 429 ? 20000 : 8000); if (r.status === 429) break; continue; }
      if (!r.ok) { console.log(`  ${model}: ${r.status} ${(await r.text()).slice(0, 200)}`); break; }
      let j; try { j = await r.json(); } catch { console.log("  broken reply, retrying"); continue; }
      const cand = j.candidates?.[0];
      let txt = cand?.content?.parts?.map((x) => x.text || "").join("") || "";
      const sources = (cand?.groundingMetadata?.groundingChunks || []).map((c) => c.web && { title: c.web.title, uri: c.web.uri }).filter(Boolean);
      if (!json) return { text: txt, sources, model };
      txt = txt.replace(/^```(?:json)?\s*/m, "").replace(/```\s*$/m, "").trim();
      const a = txt.search(/[\[{]/); if (a > 0) txt = txt.slice(a);
      try { const v = JSON.parse(txt); if (search) return { data: v, sources, model }; return v; } catch { console.log(`  ${model}: could not read the answer, retrying`); }
    }
  }
  return null;
}
// keep asking through busy spells, but never past the deadline
export async function askHard(prompt, opts, deadline) {
  for (let k = 0; k < 6; k++) {
    if (Date.now() > deadline) return null;
    const r = await ask(prompt, opts);
    if (r) return r;
    console.log("  all models busy, resting 90 s…"); await sleep(90000);
  }
  return null;
}
// save work to the branch every few minutes, so a cut-off run never loses what it made
import { execSync } from "node:child_process";
let lastPush = Date.now();
export function checkpoint(force = false) {
  if (!process.env.GITHUB_ACTIONS) return;
  if (!force && Date.now() - lastPush < 8 * 60000) return;
  lastPush = Date.now();
  try {
    const br = process.env.GITHUB_REF_NAME;
    execSync(`git config user.name polyneco-course-bot && git config user.email actions@users.noreply.github.com && git add -A tools/course15 && (ls app/tr >/dev/null 2>&1 && git add -A app/tr || true) && (git diff --cached --quiet || git commit -qm "Course v15 tools: progress") && git pull --rebase -q origin ${br} && git push -q origin HEAD:${br}`, { stdio: "inherit", shell: "/bin/bash" });
    console.log("  (saved to the branch)");
  } catch (e) { console.log("  could not save yet: " + e.message.slice(0, 120)); }
}
