/* YCT 1 Lesson 11 on the class screen, one class session for children. Xingxing's first Earth picnic, one plate at a time:
   课文 1   each word out of the blur, the buffet talk, 吃 / 喝 + 什么, A 和 B 你喝哪个, write 吃 and 水
   课文 2   hear each word first, the birthday dinner, 爱 + 吃, 今天是…的生日
   故事     the round-the-world story bubble by bubble, the story words on one board, 喜欢, the book's match as hear-and-answer, roles
   念一念   the chant line by line, together and with vanishing characters, swap in your favourite food, look and say, ask a neighbour
   练一练   the book's test: listen true or false, then pick the missing word
   复习     match, four of the six plates, can-do plates, the end
   `booktest` and `bookread` are this lesson's own slide kinds. */
PcaPresent.start({
  coverArt: () => "", me: "yueyue", endImage: "assets/img/hero.webp", endSay: "谢谢，再见！", mapTitle: "Các đĩa trên khăn picnic",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><circle class="b" cx="24" cy="24" r="21"/><circle class="w" cx="24" cy="24" r="14"/><rect class="t" x="22.5" y="13" width="3" height="22" rx="1.5"/><rect class="t" x="19" y="12" width="2" height="8" rx="1"/><rect class="t" x="27" y="12" width="2" height="8" rx="1"/></svg>',
  covers: {
    1: { zh: "你吃什么？", title: "Ở quầy buffet: bạn ăn gì, uống gì?", say: "你吃什么？" },
    2: { zh: "今天吃什么？", title: "Sinh nhật bố Tinh Tinh", say: "今天吃什么？" },
    3: { zh: "你喜欢吃什么？", title: "Truyện: Tinh Tinh bay vòng quanh thế giới", say: "你喜欢吃什么？" },
    4: { zh: "熊猫爱吃竹子", title: "Đọc vè và đổi món mình thích", say: "熊猫爱吃竹子，" },
    5: { zh: "对不对？", title: "Làm bài kiểm tra trong sách nào!", say: "对不对？" },
    big: { zh: "爱吃什么", title: "Bày lại cả khăn picnic", sub: "Ôn cả bài 11", say: "爱吃什么" },
  },
  /* the book's Let's match (page 51) as hear-and-answer */
  replies: [["你爱喝什么？", "我爱喝牛奶。", "Tớ thích uống sữa."], ["你妈妈喜欢吃什么？", "她喜欢吃面条。", "Mẹ tớ thích ăn mì."], ["你吃苹果吗？", "我不吃苹果。", "Tớ không ăn táo."]],
  teams: ["Đội Táo Đỏ", "Đội Chuối Vàng"],
  kinds: {
    /* the book's test, part 1: listen, look, true or false */
    booktest(_, { choose, ch, K }) { ch.L.test.forEach((t, i) => choose("Nghe: đúng hay sai?", `<span class="bm-n">${i + 1}</span>Nghe, rồi nhìn hình. Đúng hay sai?`,
      ["Đúng", "Sai"], t.a, { img: t.image, first: t.say, html: (x) => (x === "Đúng" ? "✓ Đúng" : "✗ Sai"), after: `${K.rich(t.say)} ${K.esc(t.why)}`, say: t.say, cls: "is-tf" })); },
    /* the book's test, part 2: which word is missing? */
    bookread(_, { choose, ch, K }) { const B = ch.L.bank, hole = (t) => K.rich(t.replace("___", "（　）"));
      ch.L.read.forEach((r, i) => { const w = B.find((b) => b[0] === r.a)[1], q = r.q.replace("___", w), a = r.b.replace("___", w);
        choose("Đọc: từ nào?", `<span class="bm-n">${i + 5}</span><span class="rd-two"><span>A: ${hole(r.q)}</span><span>B: ${hole(r.b)}</span></span><small>Chỗ trống là từ nào?</small>`,
          B.map((b) => b[0]), r.a, { img: r.image, html: (k) => `<b>${k}</b> ${K.rich(B.find((b) => b[0] === k)[1])}`, after: `${K.rich(q)} ${K.rich(a)} ${K.esc(r.why)}`, say: r.q.includes("___") ? q : a, cls: "is-rd" }); }); },
  },
  flow: {
    1: ["cover", "words:reveal", "dialogue", "structure:1", "structure:2", "write"],
    2: ["cover", "words:listen", "dialogue", "structure:1", "structure:2"],
    3: ["cover", "dialogue", "wall", "structure:1", "reply", "roles"],
    4: ["cover", "twister", "chain:1", "look", "pair"],
    5: ["cover", "booktest", "bookread"],
    big: ["match", "day:0-4", "cando", "end"],
  },
  end: "Khăn picnic đã gấp lại rồi. Tinh Tinh cảm ơn cả lớp. Hẹn gặp lại ở bài 12!",
});
