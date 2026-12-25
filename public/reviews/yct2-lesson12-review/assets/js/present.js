/* YCT 2 Lesson 12 on the class screen: bingo, meeting again, the word basket, six stalls, the yellow cat, a look back at eleven lessons, the certificate */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Lễ hội mở cửa!" }, 2: { title: "Ai làm đổ rổ từ thế này?" }, 3: { title: "Sáu gian hàng hỏi đáp" }, 4: { title: "Tranh nào vẽ sai?" }, big: { zh: "你真棒！", tone: "nǐ zhēn bàng", title: "Mười một bài, nhớ hết không?", sub: "Ôn cả sách YCT 2", say: "你真棒！" } },
  plan: { 1: [["宾果", "Bingo chín hình"], ["选一选", "Nhặt từ vào rổ"], ["看图问答", "Hỏi đáp theo tranh"], ["小黄", "Chú mèo Tiểu Hoàng"], ["你真棒！", "Nhận giấy khen"]] },
  flow: {
    1: ["cover", "plan", "bingo", "cards", "write"],
    2: ["cover", "matchup", "structure:1", "structure:2"],
    3: ["cover", "cards"],
    4: ["cover", "words:reveal", "passage", "wrong"],
    big: ["match", "spin", "day:1-4", "lookback", "cando", "award", "end"],
  },
  end: "Chúc mừng! Bạn đã học xong cả sách YCT 2.",
});
