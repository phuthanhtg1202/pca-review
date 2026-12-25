/* YCT 2 Lesson 8 on the class screen: the family in a row, the birthday friends, candles, four pairs, the table with your desk mate, the camel and the goat, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Hai bạn đứng lên! Ai cao hơn?" }, 2: { title: "Chúc mừng sinh nhật!" }, 3: { title: "Hơn nhau bao nhiêu?" }, 4: { title: "Cao hơn thì giỏi hơn à?" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "你也来！", tone: "nǐ yě lái", title: "Đến lượt bạn!", sub: "Ôn cả bài 8", say: "你也来！" } },
  plan: { 1: [["谁比我高？", "Ai cao hơn mình"], ["马丁比我大三岁。", "Hơn mấy tuổi"], ["也", "Nói “cũng”"], ["比高矮", "Truyện lạc đà và dê"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "words", "passage", "structure:1", "family"],
    2: ["cover", "words:reveal", "passage", "structure:1", "structure:2", "cakes"],
    3: ["cover", "cards", "mate", "write"],
    4: ["cover", "words:act", "story"],
    5: ["cover", "test"],
    big: ["match", "spin", "day:1-3", "cando", "end"],
  },
  end: "Tối nay về đo chiều cao cả nhà nhé! Hẹn gặp lại ở bài 9!",
});
