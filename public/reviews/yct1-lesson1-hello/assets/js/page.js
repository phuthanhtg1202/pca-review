/* YCT 1 Lesson 1: a party of ten number balloons. The landing is a string of balloons 一 to 十: tap one to hear it and pop it,
   then count what is left. The sections are balloons tied to one string; the open one floats up. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, vi, hear, store, btn, $, $$ }) => {
  const M = U.meta, NUM = U.lessons[0].words, H = U.hands;
  const COLORS = ["#e2483f", "#ffb31a", "#3b8fd9", "#3fae6a", "#9b59d0", "#f0712c", "#e9579a", "#1fa3a3", "#c9a10c", "#5d6fd8"];
  const BALLOON = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><ellipse class="b" cx="24" cy="18" rx="13" ry="15.500"/><path class="b" d="M21.500 33.200h5l-2.500 3.800z"/><path class="str" d="M24 37c-3 3 3 6 0 10" fill="none" stroke-width="1.600"/><ellipse class="shine" cx="18.500" cy="12" rx="3" ry="4.500"/></svg>';
  const balloon = (i, popped) => `<li class="bl${popped ? " is-pop" : ""}" style="--c:${COLORS[i]};--d:${(i % 5) * .35}s"><button type="button" data-pop="${i}" aria-label="Số ${i + 1}" ${popped ? "disabled" : ""}><span class="bl-body"><b lang="zh-CN">${NUM[i].zh}</b><i>${i + 1}</i></span><span class="bl-str" aria-hidden="true"></span></button></li>`;
  const popped = () => store.get("popped", []), left = () => 10 - popped().length;
  const tally = () => { const n = left(); return n ? `<button type="button" class="tally" data-say="${NUM[n - 1].zh}">Còn ${zh(NUM[n - 1].zh)} quả bóng</button>` : `<p class="tally">Nổ hết rồi! <button type="button" class="btn btn-m" data-refill>Thổi lại mười quả</button></p>`; };
  const lesson = (p) => U.lessons.find((l) => `lesson-${l.id}` === p.id);
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["fù xí", "Ôn cả bài", "Lật thẻ từ, rồi đi một vòng buộc sáu quả bóng vào chùm."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["yóu xì", "Trò chơi", "Bốn trò nhỏ, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Tất cả câu hỏi", head: ["zuò yè", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: BALLOON, walk: { zh: "气球", vi: "Buộc sáu quả bóng" }, guide: "../_cast/assets/img/face-yueyue.webp",
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}">
      <div class="land-in"><div class="land-text"><p class="land-kick">YCT 1 · Bài 1</p><h1><button type="button" data-say="${M.hero}" aria-label="Nghe ${M.hero}">${rich(M.title)}</button></h1><p>${esc(M.line)}</p>
        <div class="row"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>
        <div class="land-sky"><p class="sky-tip">Chạm vào một quả bóng để nghe số, bóng sẽ nổ. Còn mấy quả?</p><ol class="string">${NUM.map((_, i) => balloon(i, popped().includes(i))).join("")}</ol><div class="sky-out" aria-live="polite">${tally()}</div></div></div>`,
    start(root) {
      root.addEventListener("click", (e) => {
        const b = e.target.closest("[data-pop]"), r = e.target.closest("[data-refill]");
        if (r) { store.set("popped", []); $(".string", root).innerHTML = NUM.map((_, i) => balloon(i, false)).join(""); $(".sky-out", root).innerHTML = tally(); return; }
        if (!b) return; const i = +b.dataset.pop; K.say(NUM[i].zh);
        store.set("popped", [...new Set([...popped(), i])]); b.closest("li").classList.add("is-pop"); b.disabled = true; $(".sky-out", root).innerHTML = tally();
      });
    },
    nav: (p, cur, i) => `<span class="nb" style="--c:${COLORS[i % 10]}">${BALLOON}<b lang="zh-CN">${lesson(p) ? NUM[i].zh : p.zh}</b></span><span class="nm"><time lang="zh-CN">${lesson(p) ? lesson(p).zh : p.time}</time>${esc(p.vi)}</span>`,
    head: ({ img, title, text, stop }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-card"><p class="l-no">${stop && stop.x ? `Quả bóng số ${esc(stop.x.id)}` : ""}</p><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["words", "grammar", "hands", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "match", "strokes", "practice"], 4: ["sounds", "words", "grammar", "booktest", "strokes", "practice"] },
    parts: {
      /* Let's play, page 3: one hand counts to ten */
      hands: () => `<section class="field on-main" data-part="hands"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">手</span> Đếm bằng một bàn tay</h3></div>
        <p class="lead">Chạm vào một bàn tay để nghe số. Chơi theo cặp: một bạn giơ tay, bạn kia nói số.</p>
        <ol class="hands">${H.map((h) => `<li><button type="button" data-say="${h.zh}"><img src="${h.image}" alt="Bàn tay số ${h.n}"><span class="h-n">${h.n}</span>${zh(h.zh)}</button><p>${esc(h.how)}</p></li>`).join("")}</ol>
        <div class="hand-game"><button class="btn btn-a" type="button" data-hand-go>Đố bạn: bàn tay này là số mấy?</button><div class="hg" aria-live="polite"></div></div></div></section>`,
      /* Let's sing, page 3: the song, played line by line like the HSK tongue twister */
      sounds: (x) => `<section class="field on-main twist song" data-twist><div class="wrap"><div class="h3"><h3><span lang="zh-CN">唱一唱</span> Hát cùng nhau</h3><div class="row"><button class="btn btn-a" type="button" data-twist-play>Nghe cả bài</button><button class="btn btn-line" type="button" data-twist-play="slow">Nghe chậm</button></div></div>
        <ol>${x.twister.map((t, i) => `<li data-i="${i}"><img src="${t.image}" alt=""><button type="button" data-say="${t.zh}"><span class="tw-zh">${zh(t.zh)}</span></button>${vi(t.vi)}</li>`).join("")}</ol></div></section>`,
      /* Let's match, page 3 */
      match: () => `<section class="field on-pale" data-part="match"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">连一连</span> Nối câu chào với câu đáp</h3></div>
        <p class="lead">Chạm một câu bên trái, rồi chạm câu đáp hợp với nó bên phải.</p><div class="mt"></div></div></section>`,
      /* Test, page 4: listen or read, look at the picture, true or false */
      booktest: (x) => `<section class="field" data-part="booktest"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">对不对</span> Nhìn hình: đúng hay sai?</h3></div>
        <p class="lead">Câu 1 đến 3: nghe rồi nhìn hình. Câu 4 đến 6: đọc chữ rồi nhìn hình.</p>
        <ol class="bt">${x.test.map((t, i) => `<li data-i="${i}"><img src="${t.image}" alt=""><div class="bt-q">${t.kind === "listen" ? `<button class="btn btn-m" type="button" data-say="${esc(t.say)}">Nghe câu ${i + 1}</button><p class="bt-say" hidden>${rich(t.say)}</p>` : `<p class="bt-word">${rich(t.say)} ${hear(t.say)}</p>`}
          <div class="row"><button type="button" class="tf" data-tf="Đúng">✓ Đúng</button><button type="button" class="tf" data-tf="Sai">✗ Sai</button></div><p class="fb" aria-live="polite"></p></div></li>`).join("")}</ol></div></section>`,
    },
    wire: {
      hands(sec) {
        let now = -1; const host = $(".hg", sec);
        sec.addEventListener("click", (e) => {
          if (e.target.closest("[data-hand-go]")) { now = Math.floor(Math.random() * 10); host.innerHTML = `<img src="${H[now].image}" alt="Một bàn tay đang đếm"><div class="hg-opts">${K.shuffle([now, (now + 3) % 10, (now + 7) % 10]).map((j) => `<button type="button" data-hand="${j}">${zh(H[j].zh)}</button>`).join("")}</div><p class="fb"></p>`; return; }
          const b = e.target.closest("[data-hand]"); if (!b) return; const j = +b.dataset.hand, ok = j === now;
          b.classList.add(ok ? "is-right" : "is-wrong"); K.say(H[j].zh);
          $(".fb", host).textContent = ok ? `Đúng rồi! ${H[now].n} là ${H[now].zh}.` : "Chưa đúng. Nhìn kỹ các ngón tay nhé!";
        });
      },
      match(sec, x) {
        const host = $(".mt", sec), Q = x.match, R = K.shuffle(Q.map((_, i) => i)); let pick = -1, done = [], bad = -1;
        const draw = () => { host.innerHTML = `<div class="mt-cols"><ol class="mt-a">${Q.map((m, i) => `<li><button type="button" data-q="${i}" class="${done.includes(i) ? "is-got" : i === pick ? "is-on" : ""}"${done.includes(i) ? " disabled" : ""}><b>${i + 1}</b>${rich(m[0])}</button></li>`).join("")}</ol>
            <ol class="mt-b">${R.map((i, k) => `<li><button type="button" data-r="${i}" class="${done.includes(i) ? "is-got" : bad === i ? "is-wrong" : ""}"${done.includes(i) ? " disabled" : ""}><b>${"ABC"[k]}</b>${rich(Q[i][1])}</button>${done.includes(i) ? vi(Q[i][2]) : ""}</li>`).join("")}</ol></div>
            <p class="fb" aria-live="polite">${done.length === Q.length ? "Nối xong rồi! Đọc to từng cặp nhé." : bad >= 0 ? "Chưa hợp. Thử câu khác nhé." : pick < 0 ? "Chọn một câu bên trái trước." : ""}</p>${done.length === Q.length ? '<button class="btn btn-m" type="button" data-again>Làm lại</button>' : ""}`; };
        /* two answers read the same (你好。); any right answer for the picked line counts */
        host.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
          if ("again" in d) { done = []; pick = bad = -1; } else if ("q" in d) { pick = +d.q; bad = -1; K.say(Q[pick][0]); }
          else if ("r" in d && pick >= 0) { const r = +d.r; if (Q[r][1] === Q[pick][1] && !done.includes(pick)) { done.push(pick); K.say(Q[pick][1]); pick = bad = -1; } else bad = r; }
          draw(); });
        draw();
      },
      booktest(sec, x) {
        sec.addEventListener("click", (e) => { const b = e.target.closest("[data-tf]"); if (!b) return; const li = b.closest("li"), t = x.test[+li.dataset.i], ok = b.dataset.tf === t.a;
          $$("[data-tf]", li).forEach((y) => { y.disabled = true; y.classList.toggle("is-right", y.dataset.tf === t.a); y.classList.toggle("is-wrong", y === b && !ok); });
          const s = $(".bt-say", li); if (s) s.hidden = false;
          $(".fb", li).innerHTML = `${ok ? "Đúng rồi! " : `Đáp án: ${t.a}. `}${esc(t.vi ? `“${t.vi}”. ` : "")}${esc(t.why)}`; K.say(t.say); });
      },
    },
  };
};
