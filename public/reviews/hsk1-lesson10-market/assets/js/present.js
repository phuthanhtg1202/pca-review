/* HSK 1 Lesson 10 on the class screen, one class session. Each part runs its own way:
   warm-up  the book's six pictures
   课文 1   words by listening, the talk, how prices are read (table), pay with notes and coins
   课文 2   words one by one, the talk with gaps, adjectives without 是, change the price
   课文 3   all words on a wall, the talk, 怎么样, build it, write
   练习     blanks, describe the pictures, one sells and two buy
   复习     match, round the market, can-do */
PcaPresent.start({
  coverArt: () => '<span class="c-awn"></span>', me: "seller", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
  covers: { 1: { zh: "多少钱？", title: "Hỏi giá cái cốc", say: "多少钱？" }, 2: { zh: "两斤苹果", title: "Mua hai cân táo", say: "两斤苹果" }, 3: { zh: "怎么样？", title: "Mua áo cho con", say: "怎么样？" }, 4: { zh: "买东西", title: "Một người bán, hai người mua", say: "买东西" }, big: { zh: "真便宜！", title: "Một vòng chợ sáu quầy", sub: "Ôn cả bài 10", say: "真便宜！" } },
  plan: { 1: [["多少钱？", "Hỏi giá và đọc giá tiền"], ["水果", "Mua hoa quả, khen rẻ"], ["衣服", "Hỏi người khác thấy sao"], ["买东西", "Đóng vai người bán, người mua"]] },
  warm: { 1: [["assets/img/w-pingguo.webp", "苹果", "quả táo"], ["assets/img/w-yifu.webp", "衣服", "quần áo"], ["assets/img/w-beizi.webp", "杯子", "cái cốc"], ["assets/img/w-chuan.webp", "穿", "mặc"], ["assets/img/w-shangdian.webp", "商店", "cửa hàng"], ["assets/img/w-pianyi.webp", "便宜", "rẻ"]] },
  kinds: {
    /* hear and read a price; the class says which notes; then the money appears */
    pay(_, { add, K }) { const U = PCA_UNIT; add("Trả thế nào?", U.goods.length * 2, (f) => { const g = U.goods[f >> 1]; return `<article class="s-pay"><div class="top">${U.drawing(g[0])}<p class="big">${K.rich(g[4])}</p></div><div class="cs">${f % 2 ? U.pay(g[3]).map(U.cash).join("") : '<p class="ask">Đưa những tờ nào?</p>'}</div></article>`; }, (f) => (f % 2 ? "" : U.goods[f >> 1][1])); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:listen", "dialogue", "structure:1", "table:1", "pay"],
    2: ["cover", "words:reveal", "cloze", "structure:1", "build:1"],
    3: ["cover", "wall", "dialogue", "structure:1", "build:1", "write"],
    4: ["cover", "fill", "look", "pair"],
    big: ["match", "day:4-6", "cando", "end"],
  },
  end: "Hôm nay về nhà, hỏi giá một món đồ bằng tiếng Trung nhé. Hẹn gặp lại ở bài 11!",
});
