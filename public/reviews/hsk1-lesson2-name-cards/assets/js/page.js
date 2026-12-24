/* HSK 1 Lesson 2: a rack of lanyard name badges. The landing is one big badge; the learner writes their own name on it. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, store, btn, $, $$ }) => {
  const M = U.meta, name = () => store.get("name", "");
  const TAG = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="cord" d="M16 2l8 12L32 2" fill="none" stroke-width="4"/><rect class="tg" x="6" y="13" width="36" height="31" rx="5"/><circle class="hd" cx="24" cy="25" r="5.5"/><path class="hd" d="M14 40a10 9 0 0 1 20 0z"/></svg>';
  const clip = '<span class="clip" aria-hidden="true"></span>';
  return {
    names: {
      review: { time: "复习", zh: "做朋友", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại các thẻ từ, rồi đi một vòng làm quen với cả nhóm bạn."] },
      games: { time: "游戏", zh: "玩一玩", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "做一做", vi: "Tất cả câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: TAG, walk: { zh: "认识新朋友", vi: "Đi một vòng làm quen" },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}">
      <div class="badge-big">${clip}<div class="bb-top"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p></div>
        <div class="bb-name"><button type="button" class="bb-say" data-say="我叫" aria-label="Nghe 我叫">${zh("我叫")}</button><input id="myName" maxlength="18" autocomplete="off" placeholder="gõ tên của bạn" aria-label="Tên của bạn"></div>
        <div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="${btn.plain}" href="present.html">Trình chiếu trên lớp</a></div></div>`,
    start(root) { const i = $("#myName", root); i.value = name(); i.oninput = () => { store.set("name", i.value.trim()); $$("[data-myname]").forEach((e) => { e.textContent = name() || "…"; }); }; },
    nav: (p) => `${clip}<time lang="zh-CN">${p.time}</time><b lang="zh-CN">${p.zh}</b><span>${esc(p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-tag">${clip}<h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["words", "talk", "grammar", "mine", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "surname", "strokes", "practice"] },
    parts: {
      /* the learner's own card, in every way it can be said so far */
      mine: () => `<section class="field on-main" data-part="mine"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">我的名字</span> Nói về chính mình</h3></div>
        <ul class="mycards"><li>${clip}<p>${zh("你好！我叫")} <b data-myname>${esc(name() || "…")}</b></p></li><li>${clip}<p>${zh("我是学生。")}</p></li><li>${clip}<p>${zh("请问，你叫什么名字？")}</p></li></ul></div></section>`,
      surname: () => `<section class="field on-main" data-part="surname"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">姓</span> Họ của bạn viết chữ Hán thế nào?</h3></div><p class="lead">Nhiều họ của người Việt cũng là họ của người Trung Quốc. Chạm vào họ của mình để nghe.</p>
        <div class="sur"><div class="sur-list" role="group" aria-label="Chọn họ">${U.surnames.map(([c, v]) => `<button type="button" data-sur="${c}" aria-pressed="${store.get("sur") === c}">${esc(v)}</button>`).join("")}</div><div class="sur-tag" aria-live="polite"></div></div></div></section>`,
    },
    wire: {
      surname(sec) { const box = $(".sur-tag", sec), draw = () => { const c = store.get("sur", "李"), v = U.surnames.find((s) => s[0] === c); box.innerHTML = `${clip}<button type="button" data-say="${c}" aria-label="Nghe ${c}">${zh(c)}</button><p>${esc(v[1])}</p>`; };
        sec.addEventListener("click", (e) => { const b = e.target.closest("[data-sur]"); if (!b) return; store.set("sur", b.dataset.sur); $$("[data-sur]", sec).forEach((x) => x.setAttribute("aria-pressed", x === b)); draw(); K.say(b.dataset.sur); }); draw(); },
    },
  };
};
