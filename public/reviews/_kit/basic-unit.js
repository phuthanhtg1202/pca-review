/* Basic decks, part 1: turns one topic (basic/assets/js/topics/<slug>.js) into the PCA_UNIT that pca-kit.js and present-kit.js read.
   Load order: list.js, pics.js, topic, this file, audio.js, strokes.js, hanzi-writer, pca-kit.js, present-kit.js, basic-kit.js.
   A topic is { id, py, hero, lexicon, parts: [{ zh, py, title, img, slides, write }], quiz, end }.
   Pictures are written "hsk1.8/w-mao": the picture w-mao of HSK 1, lesson 8. A word with no picture of its own takes the one in pics.js.
   "art/scene-1" is the deck's own picture <slug>-scene-1.webp (prompts in tools/art/basic/<slug>.json). */
(() => {
  const T = window.BASIC_TOPIC, KID = (window.BASIC_KIDS || []).some((x) => x[0] === window.BASIC_TOPIC.id), L = KID ? window.BASIC_KIDS : window.BASIC_LIST, DIR = window.BASIC_DIRS || {}, PICS = { ...window.BASIC_PICS, ...(KID ? window.BASIC_PICS_KIDS : {}), ...window.BASIC_TOPIC.pics };
  const TAB = KID ? { name: "Basic YCT", hash: "#basic-yct" } : { name: "Basic", hash: "#basic" };
  T.n = L.findIndex((x) => x[0] === T.id) + 1; [, T.zh, T.vi] = L[T.n - 1]; T.next = L[T.n];
  const src = (p) => { if (!p) return ""; const [d, n] = p.split("/"); return d === "art" ? `assets/img/${T.id}-${n}.webp` : d === "cast" ? `../_cast/assets/img/face-${n}.webp` : `../${DIR[d]}/assets/img/${n}.webp`; };
  /* every Chinese string a slide can say, by kind: the recordings are made from this list */
  const HAN = /[\u3400-\u9fff]/, han = (l) => l.filter((x) => typeof x === "string" && HAN.test(x));
  const SAYS = {
    idea: (s) => han(s.pts.map((p) => (Array.isArray(p) ? p[1] : ""))),
    anat: (s) => [s.zh],
    tone: (s) => [s.zh],
    sounds: (s) => s.it.flatMap((x) => han([x[1], x[3]])),
    grid: (s) => s.rows.flat().flatMap((c) => (Array.isArray(c) ? han([c[1]]) : [])),
    vs: (s) => s.pairs.flatMap((p) => [p[0], p[2]]),
    rule: (s) => s.rows.flatMap((r) => han([r[3] || r[1]])),
    mix: (s) => s.it.map((x) => x[1]),
    strokes: (s) => s.it.map((x) => x[0]),
    order: (s) => s.it.map((x) => x[0]),
    rad: (s) => [s.name, ...s.it.map((x) => x[0])],
    phr: (s) => s.it.map((x) => x[0]),
    talk: (s) => s.it.map((x) => x[1]),
    wall: (s) => s.it.map((x) => x[0]),
    shape: (s) => s.it.flatMap((x) => [...x[2]]),
    ask: (s) => han([s.hear, s.a]),
    /* the children's kinds, basic-kids.js */
    cards: (s) => s.it.map((x) => x[0]),
    snd: (s) => s.it.flatMap((x) => [x[1], x[3]]),
    blend: (s) => s.it.map((x) => x[2]),
    pict: (s) => s.it.map((x) => x[0]),
    balls: (s) => s.it.map((x) => x[1]),
    pick: (s) => [s.a],
  };
  /* characters whose strokes are drawn */
  const DRAWN = { pict: (s) => s.it.map((x) => x[0]), strokes: (s) => s.it.map((x) => x[1]), order: (s) => s.it.map((x) => x[0]), rad: (s) => [s.r, ...s.it.flatMap((x) => (x[0].length === 1 ? [x[0]] : [x[3]]))] };
  const slides = [...T.parts.flatMap((p) => p.slides), ...T.quiz];
  window.BASIC = { T, KID, TAB, src, PICS, SAYS, slides,
    says: () => [...new Set([...slides.flatMap((s) => SAYS[s.k](s)), ...T.parts.map((p) => p.zh), ...T.parts.flatMap((p) => p.write || []), T.zh, "再见！"].filter(Boolean))],
    drawn: () => [...new Set([...slides.flatMap((s) => (DRAWN[s.k] ? DRAWN[s.k](s) : [])), ...T.parts.flatMap((p) => p.write || [])].filter(Boolean))] };
  window.PCA_UNIT = {
    meta: { id: `basic-${T.id}`, loose: true, title: T.zh, home: `../../index.html${TAB.hash}` },
    hero: { image: src(T.hero) }, lexicon: T.lexicon, questions: [], cando: [], walk: { stops: [] },
    cast: { a: { zh: "老师", image: src(KID ? "cast/yct-teacher" : "cast/wang") }, b: { zh: "学生", image: src(KID ? "cast/yueyue" : "cast/tian") } },
    lessons: T.parts.map((p, i) => ({ id: String(i + 1), time: `Phần ${i + 1}.`, zh: p.zh, say: p.zh, tone: p.py, title: p.title, image: src(p.img), words: [], grammar: [], dialogue: [], strokes: p.write || [], slides: p.slides })),
  };
})();
