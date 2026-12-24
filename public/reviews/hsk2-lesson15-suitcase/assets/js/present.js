/* HSK 2 Lesson 15 on the class screen, one class session. Each part runs its own way:
   课文 1  the talk first, one word, stick labels on the suitcase, the rule, ask round
   课文 2  words with the picture, the talk, where does 一次 go, the rule, build
   课文 3  words by ear, the talk, the rule, writing
   课文 4  the diary as one page, blanks, pictures, tell your trip in pairs
   复习    a quick look, spin the wheel, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "jiayue", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M9 12h30q6 0 6 6v20q0 6-6 6H9q-6 0-6-6V18q0-6 6-6z"/><path class="h" d="M16 12V8q0-4 4-4h8q4 0 4 4v4" fill="none" stroke-width="4"/><circle class="p" cx="24" cy="28" r="9"/></svg>',
  covers: { 1: { zh: "再去一次！", title: "Thi xong rồi!", say: "再去一次！" }, 2: { zh: "再吃一次！", title: "Kế hoạch đi Bắc Kinh", say: "再吃一次！" }, 3: { zh: "有一年了！", title: "Vé máy bay", say: "有一年了！" }, 4: { zh: "好像小鸟！", title: "Cùng bay về", say: "好像小鸟！" }, big: { zh: "你去过几次？", title: "Lên đường, ôn cả bài", sub: "Ôn cả bài 15", say: "你去过几次？" } },
  plan: { 1: [["再去一次！", "Nói đã đi đâu mấy lần"], ["再吃一次！", "Nói muốn làm lại một lần nữa"], ["有一年了！", "Nói đã bao lâu chưa làm gì"], ["好像小鸟！", "Đọc nhật ký trước chuyến bay"]] },
  warm: { 1: [["assets/img/w-lu.webp", "路", "con đường"], ["assets/img/w-niao.webp", "鸟", "con chim"], ["assets/img/w-jichang.webp", "机场", "sân bay"], ["assets/img/w-chumen.webp", "出门", "ra khỏi nhà"]] },
  kinds: {
    been(_, { add, K }) { const U = PCA_UNIT, T = [[0, 1], [0, 2], [1, 3], [2, 0], [3, 1]], q = "你去过几次？"; add("Đi mấy lần rồi?", T.length * 2, (f) => { const [c, n] = T[f >> 1], s = U.been(c, n); return `<article class="s-been"><div><p class="z">${K.rich(f % 2 ? s[0] : q)}</p><p class="v">${f % 2 ? s[1] : `Đi ${U.cities[c][1]}: nhìn vali rồi nói`}</p></div><div class="bg">${n ? U.label(c).repeat(n) : ""}</div></article>`; }, (f) => (f % 2 ? U.been(...T[f >> 1])[0] : q)); },
    acts(_, { add, K }) { const U = PCA_UNIT, T = [[0, 1], [1, 2], [2, 3], [3, 1], [4, 2]]; add("一次 đứng ở đâu?", T.length * 2, (f) => { const s = U.act(...T[f >> 1]); const p = f % 2 ? s.parts : [...s.parts.filter((_, i) => i !== s.at)]; return `<article class="s-acts"><div class="ps"><span>${K.rich("我")}</span>${p.map((x, i) => `<span${f % 2 && i === s.at ? ' class="is-n"' : ""}>${K.rich(x)}</span>`).join("")}</div><p class="v">${s.vi}</p></article>`; }, (f) => (f % 2 ? U.act(...T[f >> 1]).zh : "")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "words:reveal", "been", "structure:1", "chain:1"],
    2: ["cover", "words:reveal", "dialogue", "acts", "structure:1", "build:1"],
    3: ["cover", "words:listen", "dialogue", "structure:1", "write"],
    4: ["cover", "passage", "fill", "look", "pair"],
    big: ["flash", "spin", "day:2-5", "cando", "end"],
  },
  end: "Vậy là cả lớp đã học hết 15 bài của HSK 2. Hẹn gặp ở chuyến đi tiếp theo!",
});
