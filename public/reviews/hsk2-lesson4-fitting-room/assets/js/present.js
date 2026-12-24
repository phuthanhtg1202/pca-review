/* HSK 2 Lesson 4 on the class screen, one class session. Each part runs its own way:
   课文 1  words first, the talk, 过, ask round the class
   课文 2  the talk first, words by ear, causes and effects, build
   课文 3  words on a wall, the talk with gaps, the fitting room says 红色的
   课文 4  the diary as one page, order a sentence, blanks, pictures, pairs
   复习    wheel, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "xiaoxue", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M17 6q7 6 14 0l13 7-5 11-6-3v21H15V21l-6 3L4 13z"/><path class="p" d="M24 20l2.500 5 5.500.8-4 4 1 5.500-5-2.600-5 2.600 1-5.500-4-4 5.500-.8z"/></svg>',
  covers: { 1: { zh: "来过吗？", title: "Mình đến đây bao giờ chưa?", say: "来过吗？" }, 2: { zh: "试试吧", title: "Vì chưa mặc nên phải thử", say: "试试吧" }, 3: { zh: "绿色的", title: "Chọn cái màu nào?", say: "绿色的" }, 4: { zh: "小雪的一天", title: "Nhật ký của Tiểu Tuyết", say: "小雪的一天" }, big: { zh: "你真好看！", title: "Mặc đồ mới, ôn cả bài", sub: "Ôn cả bài 4", say: "你真好看！" } },
  plan: { 1: [["来过吗？", "Kể việc từng làm bằng 过"], ["试试吧", "Nói lý do bằng 因为……所以……"], ["绿色的", "Gọi tắt một món bằng màu và 的"], ["小雪的一天", "Đọc một trang nhật ký"]] },
  warm: { 1: [["assets/img/w-kuzi.webp", "裤子", "quần"], ["assets/img/w-guoqu.webp", "过去", "đi qua đó"], ["assets/img/w-yanse.webp", "颜色", "màu sắc"], ["assets/img/w-shubao.webp", "书包", "cặp sách"]] },
  kinds: {
    fit(_, { add, K }) { const U = PCA_UNIT, T = [[0, 0], [1, 1], [2, 2], [0, 3]]; add("Phòng thử đồ", T.length * 2, (f) => { const n = f >> 1, st = [1, 0, 0]; T.slice(0, n + 1).forEach(([i, c]) => { st[i] = c; }); const [i, c] = T[n]; return `<article class="s-fit" style="--room:${U.colors[c][3]}"><div class="mir">${U.doll(st)}</div><div class="tx"><p class="z">${K.rich(U.buy(i, c))}</p><p class="v">Nói gọn thế nào?</p><p class="sh">${f % 2 ? K.rich(U.short(c)) : ""}</p></div></article>`; }, (f) => (f % 2 ? U.short(T[f >> 1][1]) : U.buy(...T[f >> 1]))); },
    why(_, { add, K }) { const W = PCA_UNIT.why; add("Vì sao thế?", W.length * 2, (f) => { const w = W[f >> 1]; return `<article class="s-why"><p class="z">${K.rich(w[0])}</p><p class="v">${w[1]}</p><p class="z b">${f % 2 ? K.rich(w[2]) : K.rich("所以……")}</p><p class="v">${f % 2 ? w[3] : "Nói tiếp đi!"}</p></article>`; }, (f) => (f % 2 ? W[f >> 1][0] + W[f >> 1][2] : W[f >> 1][0])); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:reveal", "dialogue", "structure:1", "chain:1"],
    2: ["cover", "dialogue", "words:listen", "structure:1", "why", "build:1"],
    3: ["cover", "words:act", "cloze", "fit", "structure:1", "write"],
    4: ["cover", "passage", "fill", "look", "pair"],
    big: ["spin", "match", "day:2-6", "cando", "end"],
  },
  end: "Hôm nay cả lớp đã chọn màu, thử đồ và nói vì sao. Hẹn gặp ở bài 5!",
});
