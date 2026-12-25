/* HSK 2 Lesson 14 on the class screen, one class session. Each part runs its own way:
   课文 1  the lanterns first, two words, the talk, the rule, build
   课文 2  words by ear, the talk, the rule, ask round
   课文 3  the talk first, words with actions, the stairs, the rule, writing
   课文 4  the diary as one page, blanks, pictures, look at a house in pairs
   复习    two teams, matching, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "wang", endImage: "assets/img/hero.webp", teams: ["Đội Đèn Lồng", "Đội Pháo Hoa"],
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
  covers: { 1: { zh: "楼下有人！", title: "Ai đứng dưới nhà?", say: "楼下有人！" }, 2: { zh: "多没意思啊！", title: "Bất ngờ gặp nhau", say: "多没意思啊！" }, 3: { zh: "跑上来！", title: "Hàng xóm dưới tầng", say: "跑上来！" }, 4: { zh: "他姓什么？", title: "Kể về bạn trai", say: "他姓什么？" }, big: { zh: "一起过年！", title: "Đón Tết, ôn cả bài", sub: "Ôn cả bài 14", say: "一起过年！" } },
  plan: { 1: [["楼下有人！", "Nói ở đâu có ai đang làm gì"], ["多没意思啊！", "Khen, chê thật mạnh"], ["跑上来！", "Tả hướng đi"], ["他姓什么？", "Đọc nhật ký kể về một người"]] },
  warm: { 1: [["assets/img/w-bao.webp", "包", "túi"], ["assets/img/w-nvhair.webp", "女孩儿", "bé gái"], ["assets/img/w-tiaowu.webp", "跳舞", "nhảy múa"], ["assets/img/w-yanjing.webp", "眼睛", "mắt"]] },
  kinds: {
    lamp(_, { add, K }) { const U = PCA_UNIT, n = U.lamps.length; const t = (f) => f === 0 ? U.alone : f > n ? U.party : [U.lamps[f - 1][1], U.lamps[f - 1][2]]; add("Thắp đèn lồng", n + 2, (f) => `<article class="s-lamp"><div class="tx"><p class="z">${K.rich(t(f)[0])}</p><p class="v">${t(f)[1]}</p></div>${U.street(f - 1)}</article>`, (f) => t(f)[0]); },
    steps(_, { add, K }) { const U = PCA_UNIT, T = ["11", "10", "00", "01"]; add("Lên hay xuống, 来 hay 去?", T.length * 2, (f) => { const c = T[f >> 1], s = U.stairs[c]; return `<article class="s-steps">${U.steps(c[0] === "1", c[1] === "1")}<div class="tx"><p class="z">${f % 2 ? K.rich(s[0]) : ""}</p><p class="v">${f % 2 ? s[1] : `Mình đứng ở ${c[1] === "1" ? "trên tầng" : "dưới nhà"}. Em bé chạy thế nào?`}</p></div></article>`; }, (f) => (f % 2 ? U.stairs[T[f >> 1]][0] : "")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "lamp", "words:reveal", "dialogue", "structure:1", "build:1"],
    2: ["cover", "words:listen", "dialogue", "structure:1", "chain:1"],
    3: ["cover", "dialogue", "words:act", "steps", "structure:1", "write"],
    4: ["cover", "passage", "fill", "look", "pair"],
    big: ["teams", "match", "day:3-6", "cando", "end"],
  },
  end: "Hôm nay cả lớp đã thắp đèn, đón khách và chạy lên chạy xuống. Hẹn gặp ở bài 15!",
});
