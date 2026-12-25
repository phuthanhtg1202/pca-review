/* HSK 1 Lesson 8: the cat's house. Tap a place in the picture and the cat goes there; the parts are rooms and the cat sits in the open one. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, btn, $, $$ }) => {
  const M = U.meta, KEYS = Object.keys(U.SPOTS); let at = "xiazi";
  const mini = (cls = "") => PCA_PIC("w-mao", 120, 120, { cls: `kitty ${cls}` });
  const BADGE = '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>';
  /* a scene whose places can be tapped */
  const live = (box, on) => { const go = (e) => { const g = e.target.closest("[data-spot]"); if (!g || e.type === "keydown") return; e.preventDefault(); on(g.dataset.spot, e.type === "keydown"); }; box.addEventListener("click", go); box.addEventListener("keydown", go); };
  return {
    names: {
      review: { time: "复习", zh: "去玩", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi dẫn mèo đi qua sáu nơi."] },
      games: { time: "游戏", zh: "玩一玩", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: BADGE, walk: { zh: "小猫去哪儿？", vi: "Mèo đi qua sáu nơi" },
    landing: () => `<div class="hs"><div class="hs-top"><div><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p></div><div class="row"><a class="${btn.a}" href="#lesson-1">Vào bài học</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>
      <div class="hs-pic"></div><div class="hs-say"><button type="button" aria-live="polite"></button><p>Chọn một chỗ, mèo sẽ tới đó.</p></div></div>`,
    start(root) { const pic = $(".hs-pic", root), b = $(".hs-say button", root), draw = () => { const s = U.SPOTS[at]; pic.innerHTML = U.scene(at, { hot: true }); b.innerHTML = `${zh(`小猫在${s[0]}。`)}<span>Con mèo ở ${s[1]}.</span>`; b.dataset.say = `小猫在${s[0]}。`; };
      live(pic, (k, key) => { at = k; draw(); K.say(b.dataset.say); $(`[data-spot="${k}"]`, pic).focus(); }); draw(); requestAnimationFrame(draw); },
    nav: (p) => `${mini()}<b lang="zh-CN">${p.zh}</b><span>${esc((U.lessons.find((l) => `lesson-${l.id}` === p.id) || {}).app || p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><div class="l-sign">${mini("peek")}<div><h2>${esc(title)}</h2><p>${rich(text)}</p></div></div><img src="${img}" alt=""></header>`,
    order: { 1: ["talk", "words", "grammar", "seek", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["words", "talk", "grammar", "strokes", "practice"], 4: ["look", "fill", "pair", "strokes", "practice"] },
    parts: {
      /* the cat hides; the learner says where it is by choosing the phrase */
      seek: () => `<section class="field on-main" data-part="seek"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">小猫在哪儿呢？</span> Mèo trốn ở đâu?</h3></div><div class="sk"><div class="sk-pic"></div><div class="sk-ask" aria-live="polite"></div></div></div></section>`,
    },
    wire: {
      seek(sec) { let i = 0, ok = 0, Q = K.shuffle ? K.shuffle(KEYS) : [...KEYS].sort(() => Math.random() - .5); const draw = (picked) => { const k = Q[i % Q.length], others = KEYS.filter((x) => x !== k).sort((a, b) => ((a.length * 7 + i) % 5) - ((b.length * 7 + i) % 5)).slice(0, 2), O = [k, ...others].sort(); $(".sk-pic", sec).innerHTML = U.scene(k);
          $(".sk-ask", sec).innerHTML = `<p>${ok} lần tìm đúng</p><div>${O.map((x) => `<button type="button" data-sk="${x}" class="${picked ? (x === k ? "is-ok" : x === picked ? "is-no" : "") : ""}" ${picked ? "disabled" : ""}>${zh(`小猫在${U.SPOTS[x][0]}。`)}</button>`).join("")}</div>${picked ? `<p>${picked === k ? "Đúng rồi!" : "Chưa đúng."} Con mèo ở ${U.SPOTS[k][1]}.</p><button type="button" class="${btn.a}" data-next>Mèo trốn tiếp</button>` : ""}`; };
        sec.addEventListener("click", (e) => { const b = e.target.closest("[data-sk]"), n = e.target.closest("[data-next]"); if (b) { const k = Q[i % Q.length]; if (b.dataset.sk === k) ok++; draw(b.dataset.sk); K.say(`小猫在${U.SPOTS[k][0]}。`); $("[data-next]", sec).focus(); } if (n) { i++; draw(); $("[data-sk]", sec).focus(); } }); draw(); },
    },
  };
};
