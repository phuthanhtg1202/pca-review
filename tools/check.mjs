/* content check: node tools/check.mjs <unit-dir> */
import fs from "node:fs"; import path from "node:path"; import { load, spoken } from "./unit.mjs";
const dir = process.argv[2], { U, K, AUDIO, STROKES } = load(dir), bad = [], say = (m) => bad.push(m);
const all = []; const walk = (x, p) => { if (typeof x === "string") all.push([x, p]); else if (x && typeof x === "object") for (const k in x) if (k !== "lexicon" && k !== "design" && k !== "warmImg") walk(x[k], `${p}.${k}`); }; walk(U, "unit");
for (const [s, p] of all) { K.rich(s); if (/^(assets|\.\.\/_cast)\//.test(s) && !fs.existsSync(path.join(dir, s))) say(`missing file ${s} (${p})`); if (/ {2}|undefined/.test(s)) say(`odd text ${p}: ${s}`); }
for (const r of spoken(U, K)) { K.rich(r.t); if (/___|undefined/.test(r.t)) say(`odd recording text: ${r.t}`); }
if (K.missing.size) say(`no pinyin in lexicon for: ${[...K.missing].join("")}`);
for (const r of spoken(U, K)) if (!AUDIO[r.key] || !fs.existsSync(path.join(dir, AUDIO[r.key]))) say(`no recording: ${r.key}`);
for (const L of U.lessons) { for (const c of L.strokes) if (!STROKES[c]) say(`no stroke data: ${c}`);
  for (const w of L.words) { const a = w.py.replace(/[ ’']/g, "").toLowerCase(), b = K.pinyinOf(w.zh).toLowerCase(); if (!w.say && a !== b.replace(/ /g, "")) say(`pinyin differs: ${w.zh} card "${w.py}" lexicon "${b}"`); }
  for (const g of L.grammar) { if (!g.arrows?.length && !g.table) say(`no arrows: ${g.title}`); if (g.arrows?.length > 3) say(`more than 3 arrows: ${g.title}`); } }
K.questions.forEach((q) => { const o = q.mode === "tf" ? ["Đúng", "Sai"] : [q.a, ...(q.o || [])]; if (q.mode === "tf" ? !o.includes(q.a) : q.mode !== "order" && new Set(o).size !== o.length) say(`options: ${q.id} ${q.q}`); if (q.mode === "tone") { const p = K.pinyinOf(q.say).replace(/ /g, ""); if (p !== q.a.replace(/'/g, "")) say(`tone answer ${q.id}: ${q.a} but ${q.say} is ${p}`); } if ((q.mode === "listen" || q.mode === "tone") && !q.say) say(`nothing to hear: ${q.id}`); });
const n = {}; K.questions.forEach((q) => { (n[q.l] ??= {})[q.mode] = (n[q.l][q.mode] || 0) + 1; }); console.log("questions", K.questions.length, JSON.stringify(n));
console.log(bad.length ? bad.join("\n") : "content ok"); process.exit(bad.length ? 1 : 0);
