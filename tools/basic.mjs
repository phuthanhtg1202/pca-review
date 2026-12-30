/* the Basic decks (public/reviews/basic). node tools/basic.mjs pics | build <slug> <hanzi-writer-data dir> | says <slug> | check <slug> */
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { load } from "./unit.mjs";
const R = path.resolve(import.meta.dirname, "../public/reviews"), D = path.join(R, "basic"), [cmd, slug, data] = process.argv.slice(2), J = (f) => path.join(D, "assets/js", f);
const w = { localStorage: { getItem: () => null, setItem() {} } }; w.window = w; const ctx = vm.createContext(w), run = (f) => fs.existsSync(f) && vm.runInContext(fs.readFileSync(f, "utf8"), ctx, { filename: f });
if (cmd === "pics") { /* finished pictures of the lessons, by word */
  const dirs = {}, pics = {}, kids = {};
  for (const d of fs.readdirSync(R).filter((x) => /^(hsk1|hsk2|yct1)-lesson/.test(x))) dirs[d.match(/^(\w+)-lesson(\d+)/).slice(1).join(".")] = d;
  const order = Object.keys(dirs).sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  for (const k of order) for (const L of load(path.join(R, dirs[k])).U.lessons) for (const x of L.words || []) if (/^assets/.test(x.image || "") && fs.existsSync(path.join(R, dirs[k], x.image))) { const p = `${k}/${path.basename(x.image, ".webp")}`; pics[x.zh] ??= p; if (/^yct/.test(k)) kids[x.zh] ??= p; }
  fs.writeFileSync(J("pics.js"), `/* made by tools/basic.mjs pics: lesson folders, and a finished picture for each word */\nwindow.BASIC_DIRS = ${JSON.stringify(dirs)};\nwindow.BASIC_PICS = ${JSON.stringify(pics)};\nwindow.BASIC_PICS_KIDS = ${JSON.stringify(kids)}; /* the children's decks take these first */\n`); console.log(Object.keys(pics).length, "words"); process.exit();
}
["list.js", "pics.js", `topics/${slug}.js`].forEach((f) => run(J(f))); run(path.join(R, "_kit/basic-unit.js")); [`audio/${slug}.js`, `strokes/${slug}.js`].forEach((f) => run(J(f))); run(path.join(R, "_kit/pca-kit.js"));
const B = w.BASIC, T = B.T, K = w.PcaKit, says = B.says();
if (cmd === "says") console.log(JSON.stringify(says.map((t) => ({ t, py: K.pinyinOf(t) }))));
if (cmd === "build") {
  const out = {}, bad = []; for (const c of B.drawn()) { const f = path.join(data, `${c}.json`); if (fs.existsSync(f)) out[c] = JSON.parse(fs.readFileSync(f, "utf8")); else bad.push(c); }
  fs.writeFileSync(J(`strokes/${slug}.js`), `/* stroke order from hanzi-writer-data (Arphic Public License, ../../../_kit/stroke-data.LICENSE.txt) */\nwindow.PCA_STROKES = ${JSON.stringify(out)};\n`); if (bad.length) console.log("no stroke data:", bad.join(""));
  const base = fs.readFileSync(path.join(R, "hsk1-lesson1-first-day/present.html"), "utf8"), n = T.parts.length + 1;
  const cut = (a, b, s, t) => { const i = s.indexOf(a), j = s.indexOf(b, i); if (i < 0 || j < 0) throw new Error(`template: ${a}`); return s.slice(0, i) + t + s.slice(j + b.length); };
  let h = base; h = cut("<title>", "</title>", h, `<title>${T.zh} ${T.vi}, ${B.TAB.name} ${T.n}</title>`);
  h = cut('<meta name="claude:search"', ">", h, `<meta name="claude:search" content="Slide tiếng Trung cơ bản${B.KID ? " cho học sinh YCT" : ""}, bài ${T.n}: ${T.vi} (${T.zh}). ${T.parts.map((p) => p.title).join(", ")}.">`);
  h = h.replace('content="#d23b41"', `content="${B.KID ? "#1c6ea4" : "#a8322a"}"`).replace('href="assets/fonts/fonts.css"', `href="assets/fonts/${slug}.css"`).replace('<link rel="stylesheet" href="../_kit/present-base.css">', '<link rel="stylesheet" href="../_kit/present-base.css">\n  <link rel="stylesheet" href="../_kit/basic.css">' + (B.KID ? '\n  <link rel="stylesheet" href="../_kit/basic-kids.css">' : ""));
  h = cut("<!-- The slideshow", "-->", h, `<!-- Content: assets/js/topics/${slug}.js. Slide kinds: ../_kit/basic-kit.js, played by ../_kit/present-kit.js. Written by tools/basic.mjs. -->`);
  h = h.replace('src="assets/img/hero.webp"', `src="${B.src(T.hero)}"`); h = cut('<a class="p-btn is-plain p-home"', "</a>", h, `<a class="p-btn is-plain p-home" href="../../index.html${B.TAB.hash}"><span aria-hidden="true">‹</span> Tab ${B.TAB.name}</a>`);
  h = cut("<h1 lang", "</p>", h, `<h1 lang="zh-CN">${T.zh}</h1><p>${B.TAB.name}, bài ${T.n}: ${T.vi}. Chọn một phần để bắt đầu.</p>`).replace("Bắt đầu từ 8:00", "Bắt đầu").replace("<kbd>1</kbd>–<kbd>5</kbd>", `<kbd>1</kbd>–<kbd>${n}</kbd>`);
  h = cut('  <script src="assets/js/unit.js">', "</body>", h, ["assets/js/list.js", "assets/js/pics.js", `assets/js/topics/${slug}.js`, "../_kit/basic-unit.js", `assets/js/audio/${slug}.js`, `assets/js/strokes/${slug}.js`, "../_kit/hanzi-writer.min.js", "../_kit/pca-kit.js", "../_kit/present-kit.js", ...(B.KID ? ["../_kit/basic-kids.js"] : []), "../_kit/basic-kit.js"].map((s) => `  <script src="${s}"></script>\n`).join("") + "</body>");
  fs.writeFileSync(path.join(D, `${slug}.html`), h);
  fs.writeFileSync(path.join(D, `assets/fonts/${slug}.css`), `@import url("../../../_kit/fonts/andika.css"); @import url("../../../_kit/fonts/dela-gothic-one.css");\n/* LXGW WenKai GB (SIL OFL), only this deck's characters */\n@font-face { font-family: "PCA Kai"; src: url("${slug}.woff2") format("woff2"); font-weight: 400 700; font-display: swap; }\n`);
}
if (cmd === "check") {
  const bad = [], walk = (x) => { if (typeof x === "string") { K.rich(x); if (/undefined| {2}|—/.test(x)) bad.push(`odd text: ${x}`); } else if (x && typeof x === "object") for (const k in x) if (k !== "lexicon" && k !== "next") walk(x[k]); }; walk(T); const parts = new Set(B.slides.flatMap((s) => (s.k === "rad" ? [s.r] : s.k === "mix" ? s.it.flatMap((x) => x[0]) : []))); /* pieces are shown without pinyin */
  const pic = (p) => { if (p && !fs.existsSync(path.join(D, B.src(p)))) bad.push(`no picture: ${p}`); }; pic(T.hero); T.parts.forEach((p) => pic(p.img)); B.slides.forEach((s) => { pic(s.img); (s.it || []).forEach((i) => i.forEach((v) => typeof v === "string" && /^(art|cast|hsk\d\.\d+|yct1\.\d+)\//.test(v) && pic(v))); });
  const lack = [...K.missing].filter((c) => !parts.has(c)); if (lack.length) bad.push(`not in lexicon: ${lack.join("")}`);
  for (const c of T.zh + T.parts.map((p) => p.zh).join("")) if (K.HAN.test(c) && !K.read(T.zh + T.parts.map((p) => p.zh).join("")).some(([a, b]) => a === c && b)) bad.push(`title without pinyin: ${c}`);
  for (const t of says) if (!K.clip(t) || !fs.existsSync(path.join(D, K.clip(t)))) bad.push(`no recording: ${t}`);
  for (const s of B.slides) { if (s.k === "strokes") s.it.forEach(([n, c, i]) => { if (!(K.STROKES[c]?.strokes[i])) bad.push(`stroke ${i} of ${c}`); }); if (s.k === "rad") s.it.forEach(([v, , , c]) => { if (!(K.STROKES[c || v]?.radStrokes || []).length) bad.push(`no radical strokes marked in ${c || v}`); }); if (/^(ask|pick)$/.test(s.k) && new Set([s.a, ...s.o]).size !== s.o.length + 1) bad.push(`same options: ${s.q}`); if (/^(pick|cards|snd|blend)$/.test(s.k)) (s.k === "pick" ? [s.a, ...s.o].map((z) => [z]) : s.it.map((x) => (s.k === "cards" ? [x[0], x[2]] : s.k === "snd" ? [x[3], x[5]] : [x[2], x[4]]))).forEach(([z, p]) => (p || B.PICS[z] ? pic(p || B.PICS[z]) : bad.push(`no picture for ${z}`))); }
  console.log(T.parts.reduce((n, p) => n + p.slides.length, 0), "slides,", T.quiz.length, "questions"); console.log(bad.length ? bad.join("\n") : "content ok"); process.exit(bad.length ? 1 : 0);
}
