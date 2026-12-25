/* YCT 3 Lesson 5 on the class screen: the hungry tummy, grandma's two kitchen talks, bingo, the train, the class survey, the food board game, the chant in two teams, four meals to act out, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Ai đang đói bụng nào?" }, 2: { title: "Ăn thêm hay no rồi?" }, 3: { title: "Cả lớp thích ăn gì nhất?" }, 4: { title: "Đoàn tàu chạy vào bụng!" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "再吃几个？", tone: "zài chī jǐ ge", title: "Toa cuối cùng: ôn tập!", sub: "Ôn cả bài 5", say: "再吃几个。" } },
  plan: { 1: [["我饿了。", "Nói mình đói, món thích nhất"], ["再吃几个。", "Mời ăn thêm, nói đã no"], ["做调查", "Khảo sát và cờ món ăn"], ["我饿了", "Bài vè và đóng vai bữa ăn"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "dialogue", "words:reveal", "structure:1", "structure:2", "bingo", "write"],
    2: ["cover", "dialogue", "words:listen", "structure:1", "structure:2", "train", "write"],
    3: ["cover", "survey", "matchup", "game"],
    4: ["cover", "song", "cards"],
    5: ["cover", "test"],
    big: ["match", "cando", "end"],
  },
  end: "Tàu bánh chẻo về ga rồi! Hẹn gặp lại ở bài 6!",
});
