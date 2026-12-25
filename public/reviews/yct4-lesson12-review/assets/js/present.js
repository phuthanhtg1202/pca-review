/* YCT 4 Lesson 12 on the class screen: two folders, then all four, the drawers with clapped words, the lanterns of opposites, a look back at eleven lessons, the certificate */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Mở tủ hồ sơ nào!" }, 2: { title: "Ốm thì nói gì? Đi bằng gì?" }, 3: { title: "Vỗ tay thay cho từ!" }, 4: { title: "Thắp đèn lồng trái nghĩa" }, big: { zh: "你真棒！", tone: "nǐ zhēn bàng", title: "Mười một bài, nhớ hết không?", sub: "Ôn cả sách YCT 4", say: "你真棒！" } },
  plan: { 1: [["分一分", "Xếp hình vào ngăn"], ["说一说", "Ốm và đi lại"], ["拍手猜词", "Vỗ tay đoán từ"], ["反义词", "Đèn lồng trái nghĩa"], ["你真棒！", "Nhận giấy khen"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "folders"],
    2: ["cover", "words:reveal", "folders", "cards"],
    3: ["cover", "drawers", "structure:1", "structure:2", "write"],
    4: ["cover", "lanterns", "cards"],
    big: ["match", "spin", "day:1-4", "lookback", "cando", "award", "end"],
  },
  end: "Chúc mừng! Bạn đã học xong cả sách YCT 4.",
});
