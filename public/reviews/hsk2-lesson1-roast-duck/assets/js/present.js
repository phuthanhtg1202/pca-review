/* HSK 2 Lesson 1 on the class screen, one class session. Each part runs its own way:
   课文 1  the talk first, then its words, 吧 and a sentence to build
   课文 2  two words, the talk, 是……的 with four questions to read out
   课文 3  sound first, the talk with gaps, 请 让 叫, what does mum say
   课文 4  the message read as one page, words on a wall, blanks, pictures, pairs
   复习    the turning table, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "jiayue", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
  covers: { 1: { zh: "接朋友", title: "Đón bạn ở sân bay", say: "接朋友" }, 2: { zh: "来旅游", title: "Hai em đến để làm gì?", say: "来旅游" }, 3: { zh: "请你帮忙", title: "Nhờ bạn giúp một việc", say: "请你帮忙" }, 4: { zh: "北京烤鸭", title: "Tin nhắn gửi cô Vương", say: "北京烤鸭" }, big: { zh: "吃烤鸭！", title: "Vào bàn, ôn cả bài", sub: "Ôn cả bài 1", say: "吃烤鸭！" } },
  plan: { 1: [["接朋友", "Đoán và hỏi lại bằng 吧"], ["来旅游", "Hỏi kỹ chuyến đi bằng 是……的"], ["请你帮忙", "Nhờ, mời, bảo ai làm gì"], ["北京烤鸭", "Đọc một tin nhắn từ Bắc Kinh"]] },
  warm: { 1: [["assets/img/w-bangmang.webp", "帮忙", "giúp đỡ"], ["assets/img/w-buhaoyisi.webp", "不好意思", "ngại quá"], ["assets/img/w-lvyou.webp", "旅游", "du lịch"], ["assets/img/w-jieshao.webp", "介绍", "giới thiệu"]] },
  kinds: {
    /* the table turns; the class says who treated whom to what */
    susan(_, { add, K }) { const U = PCA_UNIT, T = [0, 2, 1, 4]; add("Bàn xoay", T.length * 2, (f) => { const i = T[f >> 1]; return `<article class="s-ls"><div><p class="ask">Chị ấy mời chúng ta món gì?</p><p class="big">${f % 2 ? K.rich(U.treat(i)) : K.rich("她请我们……")}</p></div>${U.susan(i)}</article>`; }, (f) => (f % 2 ? U.treat(T[f >> 1]) : "")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "words:reveal", "structure:1", "build:1"],
    2: ["cover", "words:act", "dialogue", "structure:1", "table:1"],
    3: ["cover", "words:listen", "cloze", "structure:1", "chain:1", "write"],
    4: ["cover", "passage", "wall", "fill", "look", "pair"],
    big: ["susan", "match", "day:1-5", "cando", "end"],
  },
  end: "Hôm nay cả lớp đã đón khách và mời khách ăn vịt quay. Hẹn gặp ở bài 2!",
});
