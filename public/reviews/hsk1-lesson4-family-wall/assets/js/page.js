/* HSK 1 Lesson 4: a wall of family photos. On the landing the learner hangs their own family; the page counts and says the sentence. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, py, store, btn, $, $$ }) => {
  const M = U.meta, F = U.family, on = () => store.get("family", ["爸爸", "妈妈"]), CN = " 一两三四五六七";
  const count = () => `我家有${CN[on().length + 1]}口人。`, parts = () => F.filter((f) => on().includes(f[0]));
  const FRAME = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="cord" d="M24 3L12 13M24 3l12 10" fill="none" stroke-width="2"/><rect class="o" x="5" y="12" width="38" height="33" rx="3"/><rect class="i" x="10" y="17" width="28" height="23"/><path class="p" d="M24 37c-9-6-10-9-10-11.500a5 5 0 0 1 10-1.500 5 5 0 0 1 10 1.500C34 28 33 31 24 37z"/></svg>';
  const say = () => { const p = parts(), names = p.map((f) => f[0]); const t = p.length ? `我家有${CN[p.length + 1]}口人，${names.join("、")}和我。` : "我家有一口人。"; return `<button type="button" class="say-all">${zh(t)}</button><p class="vi">${p.length ? `Nhà tôi có ${p.length + 1} người: ${p.map((f) => f[1]).join(", ")} và tôi.` : "Nhà tôi có một người."}</p>`; };
  const play = () => K.say([[count()], ...parts().map((f) => [f[0]]), ...(parts().length ? [["和我"]] : [])], { each() {} });
  const lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  return {
    names: {
      review: { time: "复习", zh: "看照片", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi treo sáu khung ảnh lên tường."] },
      games: { time: "游戏", zh: "玩一玩", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "做一做", vi: "Tất cả câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: FRAME, walk: { zh: "这是谁？", vi: "Treo ảnh gia đình" },
    landing: () => `<div class="wall-in"><figure class="fr fr-big"><img src="${U.hero.image}" alt=""></figure>
      <div class="w-text"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p><div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>
      <div class="w-me"><h2>Nhà bạn có ai? Chạm để treo ảnh.</h2><ul class="fam">${F.map(([z, v, i], k) => `<li><button type="button" class="fr s${k % 3}" data-fam="${z}" aria-pressed="${on().includes(z)}"><img src="assets/img/${i}.webp" alt=""><span>${zh(z)}<em>${v}</em></span></button></li>`).join("")}</ul><div class="w-say" aria-live="polite">${say()}</div></div></div>`,
    start(root) { root.addEventListener("click", (e) => { const b = e.target.closest("[data-fam]"); if (b) { const z = b.dataset.fam, l = on(); store.set("family", l.includes(z) ? l.filter((x) => x !== z) : [...l, z]); b.setAttribute("aria-pressed", on().includes(z)); $(".w-say", root).innerHTML = say(); K.say(z); } else if (e.target.closest(".say-all")) play(); }); },
    nav: (p, cur, i) => `<span class="fr s${i % 3}">${lesson(p) ? `<img src="${lesson(p).image}" alt="">` : ""}<b lang="zh-CN">${p.zh}</b></span><span class="nm"><time lang="zh-CN">${p.time}</time> ${esc(p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="wrap"><figure class="fr fr-big"><img src="${img}" alt=""></figure><div><h2>${esc(title)}</h2><p>${rich(text)}</p></div></div></header>`,
    order: { 1: ["talk", "words", "grammar", "count", "strokes", "practice"], 2: ["words", "talk", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "strokes", "practice"], 4: ["look", "fill", "pair", "strokes", "practice"] },
    parts: {
      count: () => `<section class="field on-main" data-part="count"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">数数</span> Ghép số từ 1 đến 99</h3></div>
        <div class="cnt"><div><p>Hàng chục</p><div class="keys" role="group" aria-label="Hàng chục">${Array.from({ length: 10 }, (_, i) => `<button type="button" data-ten="${i}">${i ? i * 10 : "–"}</button>`).join("")}</div><p>Hàng đơn vị</p><div class="keys" role="group" aria-label="Hàng đơn vị">${Array.from({ length: 10 }, (_, i) => `<button type="button" data-one="${i}">${i}</button>`).join("")}</div></div>
        <div class="cnt-out fr" aria-live="polite"></div></div></div></section>`,
    },
    wire: {
      count(sec) { let t = 2, o = 4; const draw = (sound) => { const n = t * 10 + o; $$("[data-ten]", sec).forEach((b) => b.setAttribute("aria-pressed", +b.dataset.ten === t)); $$("[data-one]", sec).forEach((b) => b.setAttribute("aria-pressed", +b.dataset.one === o)); const z = n ? U.num(n) : "零"; $(".cnt-out", sec).innerHTML = `<b>${n}</b><button type="button" data-say="${z}" aria-label="Nghe số ${n}">${zh(z)}</button>`; if (sound && n) K.say(z); };
        sec.addEventListener("click", (e) => { const b = e.target.closest("[data-ten],[data-one]"); if (!b) return; if (b.dataset.ten) t = +b.dataset.ten; else o = +b.dataset.one; draw(true); }); draw(); },
    },
  };
};
