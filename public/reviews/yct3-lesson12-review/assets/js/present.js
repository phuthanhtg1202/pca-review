/* YCT 3 Lesson 12 on the class screen: the four folders, four little talks, the drawer chest and the clapping game, 把 and 别/让, the picnic diary and its eight differences, a look back at eleven lessons, the certificate */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Mở nhật ký: bốn ngăn" }, 2: { title: "Ngăn kéo nào giấu từ gì?" }, 3: { title: "Hai tranh, tám chỗ khác nhau" }, 4: { title: "Mười một bài đã học" }, big: { zh: "你真棒！", tone: "nǐ zhēn bàng", title: "Học xong cả sách rồi!", sub: "Ôn cả sách YCT 3", say: "你真棒！" } },
  plan: { 1: [["分一分", "Xếp hình vào bốn ngăn"], ["拍手猜词", "Vỗ tay đoán từ"], ["找不同", "Tìm chỗ khác nhau"], ["十一课", "Mười một bài"], ["你真棒！", "Nhận giấy khen"]] },
  flow: {
    1: ["cover", "plan", "sort", "cards", "write"],
    2: ["cover", "drawers", "game", "structure:1", "structure:2", "matchup"],
    3: ["cover", "words:reveal", "passage", "diff"],
    4: ["cover", "lookback"],
    big: ["match", "spin", "day:0-6", "cando", "award", "end"],
  },
  end: "Chúc mừng! Bạn đã học xong cả sách YCT 3.",
});
