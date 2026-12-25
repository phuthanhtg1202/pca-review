/* YCT 4 Lesson 1 on the class screen: the Warm-up pictures and word search, 108 and 1800 students, the new computer, counting by tens and hundreds, the price tag, the guessing game, the chant, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Nhớ lại YCT 3 nào!" }, 2: { title: "Trường ai đông học sinh hơn?" }, 3: { zh: "再说吧！", tone: "zài shuō ba", say: "你有了一千二百块再说吧。", title: "Bố ơi, con muốn mua máy tính!" }, 4: { title: "Đếm đến một nghìn!" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "多少？", tone: "duō shao", title: "Đếm lại cả bài thôi!", sub: "Ôn cả bài 1", say: "多少？" } },
  plan: { 1: [["热身", "Khởi động: hình, ô chữ, câu hỏi"], ["一百零八", "Đọc số có 百, 千, 零"], ["想买新电脑", "Muốn mua máy tính mới"], ["一百有两个零", "Đếm, thẻ giá, vè"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "pics", "search", "matchup", "pair"],
    2: ["cover", "words", "dialogue", "table:1", "structure:1", "structure:2", "structure:3", "counter", "write"],
    3: ["cover", "words:act", "dialogue", "structure:1", "structure:2", "write"],
    4: ["cover", "count", "maker", "game", "song"],
    5: ["cover", "test"],
    big: ["match", "day:0-3", "cando", "end"],
  },
  end: "Đếm xong rồi! Hẹn gặp lại ở bài 2!",
});
