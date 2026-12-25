/* YCT 4 Lesson 7 on the class screen: the bus stop in the morning, the way to the zoo, four buses to guess, the driver's song, the pattern game, Bingo, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Mỗi ngày bạn đi học bằng gì?" }, 2: { title: "Đi sở thú đường nào?" }, 3: { title: "Xe này tên là gì?" }, 4: { zh: "我爱开公共汽车", say: "我爱开公共汽车。", title: "Cả lớp làm bác tài!" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "远不远？", tone: "yuǎn bu yuǎn", title: "Khởi động lại nào!", sub: "Ôn cả bài 7", say: "远不远？" } },
  plan: { 1: [["你们每天怎么去学校？", "Hỏi đi học bằng gì"], ["我坐公共汽车去学校。", "Cách đi + 去 + nơi đến"], ["对吗？", "Hỏi lại cho chắc"], ["我爱开公共汽车", "Bài hát và trò tìm quy luật"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "maker"],
    2: ["cover", "words:act", "dialogue", "structure:1", "structure:2", "route", "write"],
    3: ["cover", "matchup", "words:reveal", "cards"],
    4: ["cover", "song", "pattern", "game"],
    5: ["cover", "test"],
    big: ["match", "day:1-3", "cando", "end"],
  },
  end: "Hôm nay về nhà kể cho bố mẹ nghe: con đi học bằng gì, trường xa hay gần. Hẹn gặp lại ở bài 8!",
});
