/* YCT 6 Lesson 15 on the class screen: the three pens and nine words, the six small words, six photos to talk about, eight pairs to match, a look back at fourteen lessons, the certificate */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Băng, nước hay lửa?" }, 2: { title: "Từ nhỏ nào bị mất?" }, 3: { title: "Sáu tấm ảnh của lớp mình" }, 4: { title: "Tám câu hỏi cuối cùng!" }, big: { zh: "你真棒！", tone: "nǐ zhēn bàng", title: "Mười bốn bài, nhớ hết không?", sub: "Ôn cả sách YCT 6", say: "你真棒！" } },
  plan: { 1: [["涂一涂", "Tô chữ có cùng bộ"], ["填一填", "Sáu từ nhỏ"], ["看图说话", "Sáu tấm ảnh"], ["连一连", "Nối tám cặp câu"], ["你真棒！", "Nhận giấy khen"]] },
  flow: {
    1: ["cover", "plan", "pens", "words:reveal"],
    2: ["cover", "matchup", "structure:1", "structure:2", "write"],
    3: ["cover", "cards", "structure:1", "structure:2"],
    4: ["cover", "matchup"],
    big: ["match", "teams", "day:1-6", "lookback", "cando", "award", "end"],
  },
  end: "Chúc mừng! Bạn đã học xong cả sách YCT 6.",
});
