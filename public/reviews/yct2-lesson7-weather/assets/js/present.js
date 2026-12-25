/* YCT 2 Lesson 7 on the class screen: two cities, the phone call, ice water against hot water, the weather news, three days, the song in two teams, the little sister, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Bên đó trời thế nào?" }, 2: { title: "Nước đá hay nước nóng?" }, 3: { title: "Bản tin thời tiết của lớp" }, 4: { zh: "天气怎么样？", say: "天气怎么样？", title: "Hát to lên cho đỡ lạnh!" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "冷不冷？", tone: "lěng bu lěng", title: "Khởi động lại nào!", sub: "Ôn cả bài 7", say: "冷不冷？" } },
  plan: { 1: [["天气怎么样？", "Hỏi thời tiết"], ["今天比昨天热。", "So sánh với 比"], ["我觉得…", "Nói ý kiến của mình"], ["比一比", "Bài hát và truyện em út"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "temps"],
    2: ["cover", "words:act", "passage", "structure:1", "maker", "write"],
    3: ["cover", "cards", "three"],
    4: ["cover", "song", "story"],
    5: ["cover", "test"],
    big: ["match", "day:1-3", "cando", "end"],
  },
  end: "Nhớ xem thời tiết trước khi ra đường. Hẹn gặp lại ở bài 8!",
});
