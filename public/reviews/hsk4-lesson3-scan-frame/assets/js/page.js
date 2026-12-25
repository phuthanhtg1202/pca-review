/* HSK 4 Lesson 3: a table of everyday things. Tap one: the scan frame glides there, a line sweeps, the phone reads a sentence */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $ }) => {
  const M = U.meta, lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  const PHONE = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><rect class="o" x="10" y="2" width="20" height="36" rx="4"/><rect class="l" x="13" y="6" width="14" height="25"/><path class="t" d="M16 18l3 4 6-8" fill="none"/></svg>';
  const table = (box) => { const f = $(".sf-t", box), bs = [...f.querySelectorAll("[data-thing]")], q = $(".qr", f);
    const tell = (z, v) => { $(".sf-s", box).innerHTML = `<button type="button" data-say="${z}">${zh(z)}</button><p>${esc(v)}</p>`; };
    const put = (b) => { q.style.cssText = `left:${b.offsetLeft}px;top:${b.offsetTop}px;width:${b.offsetWidth}px;height:${b.offsetHeight}px`; };
    let at = 0;
    f.addEventListener("click", (e) => { const b = e.target.closest("[data-thing]"); if (!b) return; at = +b.dataset.thing; bs.forEach((x) => x.setAttribute("aria-pressed", x === b)); put(b); q.classList.remove("is-scan"); void q.offsetWidth; q.classList.add("is-scan"); const r = U.things[at]; tell(r[1], r[2]); K.say(r[1]); });
    new ResizeObserver(() => put(bs[at])).observe(f); put(bs[0]);
    tell("手机扫一下！", "Chạm vào một món đồ để quét nhé!"); };
  const desk = `<div class="sf-t" role="group" aria-label="Sáu món đồ trên bàn">${U.things.map((r, i) => `<button type="button" data-thing="${i}" aria-pressed="false"><svg viewBox="0 0 260 220" aria-hidden="true">${U.thing[i]}</svg><b>${zh(r[0])}</b></button>`).join("")}${U.frame}</div>`, panel = `<div class="sf-s" aria-live="polite"></div>`;
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi quét đủ sáu mã."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: PHONE, walk: { zh: "扫六次", vi: "Quét sáu lần" },
    landing: () => `<div class="sf"><div class="sf-a"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p></div>${desk}<div class="sf-b">${panel}<p class="row"><a class="${btn.m}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></p></div></div>`,
    start: (root) => table($(".sf", root)),
    nav: (p) => `<b lang="zh-CN">${p.zh}</b><span>${esc((lesson(p) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-p"><img src="${img}" alt=""></div><div class="l-t"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "scan", "grammar", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["words", "talk", "grammar", "fill", "look", "pair", "strokes", "practice"] },
    parts: { scan: () => `<section class="field" data-part="scan"><div class="sf is-in">${desk}${panel}</div></section>` },
    wire: { scan: (s) => table($(".sf", s)) },
  };
};
