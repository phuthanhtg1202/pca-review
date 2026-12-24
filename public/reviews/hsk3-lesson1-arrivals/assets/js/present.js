/* HSK 3 Lesson 1 on the class screen, one class session. Each part runs its own way:
   课文 1  words with blurred pictures, the talk, how they look, change one word
   课文 2  the talk first, all the words on one wall, blanks, the rule, build
   课文 3  a quick wall, the talk, find the person in the crowd clue by clue, the rule, writing
   课文 4  the diary as one page, blanks, pictures, pick each other up in pairs
   复习    match, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "yixue", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="l" d="M14 2v12M34 2v12" stroke-width="3"/><rect class="o" x="3" y="12" width="42" height="28" rx="6"/><path class="p" d="M12 24h14v-6l11 8-11 8v-6H12z"/></svg>',
  covers: { 1: { zh: "看起来很像！", title: "Ai trong ảnh thế này?", say: "看起来很像！" }, 2: { zh: "别着急！", title: "Vali đâu mất rồi?", say: "别着急！" }, 3: { zh: "是那个人！", title: "Người nào là Lý Văn?", say: "是那个人！" }, 4: { zh: "到北京了！", title: "Đêm đầu ở Bắc Kinh", say: "到北京了！" }, big: { zh: "接到你们了！", title: "Ôn cả bài", sub: "Ôn cả bài 1", say: "接到你们了！" } },
  plan: { 1: [["看起来很像！", "Nói ai đó trông thế nào"], ["在哪儿看到过", "Nói hình như thấy ở đâu rồi"], ["短头发的人", "Tả một người trong đám đông"], ["到北京了！", "Đọc nhật ký ngày đầu tiên"]] },
  warm: { 1: [["assets/img/w-zhaopian.webp", "照片", "tấm ảnh"], ["assets/img/w-xiangzi.webp", "箱子", "vali"], ["assets/img/w-toufa.webp", "头发", "tóc"], ["assets/img/w-shengao.webp", "身高", "chiều cao"], ["assets/img/w-huzhao.webp", "护照", "hộ chiếu"], ["assets/img/w-jie.webp", "接人", "đón người"]] },
  kinds: {
    find(_, { add, K }) { const U = PCA_UNIT, T = [[0, 0], [2, 1], [1, 1]]; add("Tìm người", T.length * 3, (f) => { const [t, h] = T[Math.floor(f / 3)], k = f % 3, a = k > 0 ? t : -1, b = k > 1 ? h : -1, s = U.who(a, b); return `<article class="s-find"><p class="z">${k ? s.parts.map((x) => `<span>${K.rich(x)}</span>`).join("") : K.rich("你接谁？")}</p><div class="hl-c">${U.crowd(a, b)}</div></article>`; }, (f) => { const [t, h] = T[Math.floor(f / 3)], k = f % 3; return k ? U.who(t, k > 1 ? h : -1).zh : "你接谁？"; }); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:reveal", "dialogue", "structure:1", "chain:1"],
    2: ["cover", "dialogue", "wall", "cloze", "structure:1", "build:1"],
    3: ["cover", "wall", "dialogue", "find", "structure:1", "write"],
    4: ["cover", "passage", "wall", "fill", "look", "pair"],
    big: ["match", "day:3-6", "cando", "end"],
  },
  end: "Đón được bạn rồi, về nhà thôi. Tối nay kể lại một ngày ở sân bay nhé!",
});
