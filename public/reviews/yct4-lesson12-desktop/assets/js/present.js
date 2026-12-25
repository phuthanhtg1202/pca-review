/* YCT 4 Lesson 12 on the class screen: filing 21 pictures, clap and guess, ten pairs of lanterns, a look back at eleven lessons, the certificate */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Ai bày bừa thế này?" }, 2: { title: "Vỗ tay ở đâu, từ ở đó" }, 3: { title: "Phố lồng đèn" }, 4: { title: "Còn mười một câu nữa" }, big: { zh: "你真棒！", tone: "nǐ zhēn bàng", title: "Học xong YCT 4 rồi!", sub: "Ôn cả sách YCT 4", say: "你真棒！" } },
  plan: { 1: [["分类", "Cất hình vào thư mục"], ["拍手猜词", "Vỗ tay đoán từ"], ["反义词", "Lồng đèn trái nghĩa"], ["你还记得吗？", "Hỏi đáp chuyện thật"], ["你真棒！", "Nhận giấy khen"]] },
  flow: {
    1: ["cover", "plan", "folders", "write"],
    2: ["cover", "clap", "game", "structure:1", "structure:2"],
    3: ["cover", "lamps", "write"],
    4: ["cover", "cards"],
    big: ["match", "spin", "day:1-4", "lookback", "cando", "award", "end"],
  },
  end: "Chúc mừng! Bạn đã học xong cả sách YCT 4.",
});
