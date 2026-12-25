/* YCT 4 Lesson 1 on the class screen: the book's warm-up, two schools compared on the scoreboard, a dear wish, the chant, the test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Khởi động nào!" }, 2: { title: "Trường nào đông hơn?" }, 3: { title: "Hai mươi đồng mua được gì?" }, 4: { title: "Cả khán đài đọc vè!" }, 5: { zh: "加油！", tone: "jiā yóu", say: "加油！", title: "Vòng chung kết!" }, big: { zh: "多少？", tone: "duō shao", title: "Chạy vòng cuối!", sub: "Ôn cả bài 1", say: "多少？" } },
  plan: { 1: [["热身", "Ôn từ của sách trước"], ["一百零八", "Đọc số đến hàng nghìn"], ["想买电脑", "Nói món muốn mua"], ["一百有两个零", "Bài vè trăm và nghìn"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "warmpics", "pair", "find", "matchup"],
    2: ["cover", "words", "dialogue", "structure:1", "board", "structure:2"],
    3: ["cover", "words:reveal", "dialogue", "structure:1", "structure:2", "count", "price", "maker"],
    4: ["cover", "song"],
    5: ["cover", "test"],
    big: ["match", "day:2-3", "cando", "end"],
  },
  end: "Bạn đã đếm được đến hàng nghìn. Về nhà đếm thử đồ trong bếp nhé!",
});
