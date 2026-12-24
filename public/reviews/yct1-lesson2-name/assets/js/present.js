/* YCT 1 Lesson 2 on the class screen, one class session for children. Each part runs its own way:
   读一读 1  hear each word first, the saucer talk, 我叫 / 你叫什么 / 很高兴, be four different children, ask a real neighbour
   读一读 2  the talk first, words out of a blur, 吗 and 不, words missing from the talk
   玩一玩    the book's family and given names one by one, the name-card talk, family name first, roles, real names in pairs
   练一练    the book's match task, then its six true-or-false pictures
   复习      match, three situations, one question, can-do stars */
PcaPresent.start({
  me: "yueyue", endSay: "星星，再见！", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="st" d="M24 3l6.2 13.3 14.5 1.7-10.7 9.9 2.9 14.4L24 35.1 11.1 42.3 14 27.9 3.3 18l14.5-1.7z"/></svg>',
  covers: { 1: { title: "Ai vừa bước ra từ đĩa bay?" }, 2: { title: "Cô bé ngoài vườn là ai?" }, 3: { zh: "名字", tone: "míng zi", title: "Mình sẽ tên là gì nhỉ?", say: "我叫李芳。" }, 4: { title: "Làm bài trong sách nào!" },
    big: { zh: "你叫什么？", tone: "nǐ jiào shén me", title: "Cả lớp đã biết tên nhau chưa?", sub: "Ôn cả bài 2", say: "你叫什么？" } },
  plan: { 1: [["你叫什么", "Tinh Tinh hỏi tên Nguyệt Nguyệt"], ["你认识她吗", "Có quen bạn ấy không?"], ["中文名字", "Tự đặt tên tiếng Trung"], ["对不对", "Nối câu, đúng hay sai"]] },
  names: { 1: [["", "你好！我叫…，你叫什么？", "Chào bạn! Tớ tên là …, bạn tên là gì?"], ["", "我叫…。", "Tớ tên là …"], ["", "认识你很高兴！", "Quen bạn tớ vui lắm!"]],
    3: [["", "你好！我叫…，你叫什么？", "Nói tên tiếng Trung vừa chọn"], ["", "你好！我叫…。认识你很高兴。", "Đáp bằng tên tiếng Trung của mình"], ["", "你认识她吗？", "Chỉ một bạn gái trong lớp"], ["", "认识。不认识。", "Quen. / Không quen."]] },
  namesTitle: "Hai bạn một cặp, nói thật tên mình",
  kinds: {
    /* page 7: family names, then boys' and girls' given names, one tap opens a card */
    namelist(_, { add, tap, K }) { const N = K.U.names;
      [["family", "Họ của người Trung Quốc"], ["boy", "Tên hay cho bạn trai"], ["girl", "Tên hay cho bạn gái"]].forEach(([k, title]) => { const L = N[k], open = new Set(), t = tap((i) => { open.add(+i); PcaShow.redraw(); K.say(L[i][0]); });
        const s = add(title, L.length + 1, () => `<article class="s-sur is-${k}"><h2>${title}</h2><ul class="n${L.length}">${L.map(([c, v], i) => `<li><button type="button" class="${open.has(i) ? "is-open" : ""}"${t(i)}>${K.zh(c)}<span>${open.has(i) ? v : "？"}</span></button></li>`).join("")}</ul></article>`);
        s.step = () => { const i = L.findIndex((_, j) => !open.has(j)); if (i < 0) return false; open.add(i); K.say(L[i][0]); return true; }; s.reset = () => open.clear(); }); },
    /* Let's match: which answer goes with this question? */
    bookmatch(_, { choose, ch, K }) { const M = ch.L.match, ans = M.map((m) => m[1]);
      M.forEach(([q, a, v], i) => choose("Nối câu", `<span class="bm-n">${i + 1}</span>${K.rich(q)}<small>Đáp câu nào?</small>`, ans, a, { first: q, after: `${K.rich(a)} ${K.esc(v)}`, say: a, cls: "is-bm" })); },
    /* the book's test: listen or read, look, true or false */
    booktest(_, { choose, ch, K }) { ch.L.test.forEach((t, i) => choose(t.kind === "listen" ? "Nghe: đúng hay sai?" : "Đọc: đúng hay sai?",
      t.kind === "listen" ? `<span class="bm-n">${i + 1}</span>Nghe, rồi nhìn hình. Đúng hay sai?` : `<span class="bm-n">${i + 1}</span>${K.rich(t.say)}<small>Chữ này có hợp với hình không?</small>`,
      ["Đúng", "Sai"], t.a, { img: t.image, first: t.kind === "listen" ? t.say : "", html: (x) => (x === "Đúng" ? "✓ Đúng" : "✗ Sai"), after: `${K.rich(t.say)} ${K.esc(t.why)}`, say: t.say, cls: "is-tf" })); },
  },
  flow: {
    1: ["cover", "plan", "words:listen", "dialogue", "structure:1", "structure:2", "chain", "structure:3", "names", "write"],
    2: ["cover", "dialogue", "words:reveal", "structure:1", "structure:2", "cloze", "write"],
    3: ["cover", "namelist", "dialogue", "structure:1", "roles", "names", "write"],
    4: ["cover", "bookmatch", "booktest"],
    big: ["match", "day:2-5", "quiz:1", "cando", "end"],
  },
  end: "Tinh Tinh bay về rồi. Hẹn gặp lại ở bài 3!",
});
