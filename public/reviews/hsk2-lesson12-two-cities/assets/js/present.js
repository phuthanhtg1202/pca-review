/* HSK 2 Lesson 12 on the class screen, one class session. Each part runs its own way:
   课文 1  words on the wall, the call, two cities side by side, the rule, ask round
   课文 2  words by ear, the call, 比 changes place, the rule
   课文 3  the call first, words with actions, the rule, build, writing
   课文 4  the diary as one page, blanks, pictures, a weather call in pairs
   复习    a mystery word, matching, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "jiayue", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M24 0l5 8 9-3 1 9 9 3-5 7 5 8-9 2-1 10-9-3-5 7-5-7-9 3-1-10-9-2 5-8-5-7 9-3 1-9 9 3z"/><circle class="p" cx="24" cy="24" r="12"/></svg>',
  covers: { 1: { zh: "冷多了！", title: "Bên cô trời thế nào?", say: "冷多了！" }, 2: { zh: "下得大不大？", title: "Tuyết rơi có to không?", say: "下得大不大？" }, 3: { zh: "去跑步吧！", title: "Bạn chạy nhanh hơn mình", say: "去跑步吧！" }, 4: { zh: "大晴天！", title: "Nhật ký ngày nắng", say: "大晴天！" }, big: { zh: "楼下见！", title: "Hẹn gặp, ôn cả bài", sub: "Ôn cả bài 12", say: "楼下见！" } },
  plan: { 1: [["冷多了！", "Nói hơn nhiều"], ["下得大不大？", "So hai lần làm một việc"], ["去跑步吧！", "Khen bạn làm giỏi hơn mình"], ["大晴天！", "Đọc nhật ký ngày nắng"]] },
  warm: { 1: [["assets/img/w-ditie.webp", "地铁", "tàu điện ngầm"], ["assets/img/w-qing.webp", "晴", "nắng"], ["assets/img/w-yin.webp", "阴", "âm u"], ["assets/img/w-lou.webp", "楼", "tòa nhà"]] },
  kinds: {
    vs(_, { add, K }) { const U = PCA_UNIT, C = U.cities, T = [[0, 1], [1, 2], [2, 3], [4, 0]], f1 = (c) => `<figure><div>${U.view(c)}</div><figcaption>${K.rich(C[c][0])} <b>${C[c][2] < 0 ? "−" : ""}${Math.abs(C[c][2])}°</b></figcaption></figure>`; add("Nơi nào lạnh hơn?", T.length * 2, (f) => { const [a, b] = T[f >> 1], s = U.versus(a, b); return `<article class="s-vs">${f1(a)}${f1(b)}<p class="z">${K.rich(f % 2 ? s[0] : "哪儿更冷？")}</p><p class="v">${f % 2 ? s[1] : "Nhìn nhiệt độ: hơn nhiều hay hơn một chút?"}</p></article>`; }, (f) => (f % 2 ? U.versus(...T[f >> 1])[0] : "哪儿更冷？")); },
    way(_, { add, K }) { const U = PCA_UNIT; add("比 đứng được hai chỗ", U.ways.length * 2, (f) => { const w = U.ways[f >> 1], a = f % 2 ? [0, 2, 1, 3] : [0, 1, 2, 3]; return `<article class="s-way"><p class="z">${a.map((n) => `<span class="${n === 1 ? "is-bi" : ""}">${K.rich(w[n])}</span>`).join("")}</p><p class="v">${w[4]}</p></article>`; }, (f) => U.way(f >> 1, f % 2)); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:reveal", "dialogue", "vs", "structure:1", "chain:1"],
    2: ["cover", "words:listen", "dialogue", "way", "structure:1"],
    3: ["cover", "dialogue", "words:act", "structure:1", "build:1", "write"],
    4: ["cover", "passage", "fill", "look", "pair"],
    big: ["mystery", "match", "day:2-5", "cando", "end"],
  },
  end: "Hôm nay cả lớp đã so thời tiết, gọi điện và đi chạy bộ. Hẹn gặp ở bài 13!",
});
