/* load a unit's data and the kit in node; collect every Chinese string that can be played */
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm";
export function load(dir) {
  const w = { addEventListener() {} }; w.window = w; const ctx = vm.createContext(Object.assign(w, { console, setTimeout }));
  for (const f of ["assets/js/unit.js", "assets/js/audio.js", "assets/js/strokes.js", "../_kit/pca-kit.js"]) { const p = path.join(dir, f); if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, "utf8"), ctx, { filename: f }); }
  return { U: w.PCA_UNIT, K: w.PcaKit, AUDIO: w.PCA_AUDIO || {}, STROKES: w.PCA_STROKES || {} };
}
export function spoken(U, K) {
  const out = new Map(), add = (t, who) => { t = String(t ?? "").trim(); if (K.HAN.test(t)) out.set(who ? `${who}|${t}` : t, { t, who }); };
  for (const L of U.lessons) {
    add(L.say); (L.dialogue || []).forEach(([w, t]) => { add(t, w); add(t); });
    L.words.forEach((w) => { add(w.zh); add(w.say); w.ex.forEach((e) => add(e[0])); });
    L.grammar.forEach((g) => { g.arrows.forEach((a) => { add(a.to); if (!a.fix) add(a.from); }); g.ex.forEach((e) => add(e[0])); (g.build || []).forEach((b) => add(b[0])); if (g.build) add(g.build.map((b) => b[0]).join("")); });
    (L.tones || []).forEach((t) => add(t.zh)); (L.twister || []).forEach((t) => add(t.zh)); L.strokes.forEach((c) => add(c)); (L.tricky || []).forEach((t) => add(t[3]));
  }
  U.walk.stops.forEach((s) => add(s.a)); U.cando.forEach((c) => add(c[1]));
  U.questions.forEach((q) => { add(q.say); if (q.mode === "order") add(q.a.join("")); else if (K.HAN.test(q.a)) add(q.a); });
  add(U.meta.hero);
  return [...out.entries()].map(([key, v]) => ({ key, ...v, voice: v.who ? U.cast[v.who].voice : "zh-CN-XiaoxiaoNeural" }));
}
if (process.argv[2] === "spoken") { const { U, K } = load(process.argv[3]); console.log(JSON.stringify(spoken(U, K))); }
