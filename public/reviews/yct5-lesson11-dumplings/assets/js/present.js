/* YCT 5 Lesson 11 on the class screen: ordering at table no. 2, the menu board, the boy who only knows the fork, the doubled verbs,
   China's meals beside ours, the dumpling chant and its four steps, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Hôm nay ăn gì nhỉ?" }, 2: { title: "Tớ chỉ biết dùng nĩa!" }, 3: { title: "Tập một chút, hỏi thử xem!" }, 4: { zh: "包饺子", say: "包饺子。", title: "Cả lớp gói sủi cảo!" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "来一盘饺子！", tone: "lái yì pán jiǎo zi", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 11", say: "来一盘饺子！" } },
  plan: { 1: [["来一盘羊肉饺子。", "Gọi món ở quán"], ["还要别的吗？", "Hỏi và đáp với cô phục vụ"], ["用筷子吃饭", "Dùng gì để ăn"], ["练习练习", "Làm thử một chút"], ["包饺子", "Bài vè và bài kiểm tra"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "menu", "game", "write"],
    2: ["cover", "words:act", "dialogue", "structure:1", "structure:2", "maker", "write"],
    3: ["cover", "structure:1", "matchup", "compare", "write"],
    4: ["cover", "song", "steps"],
    5: ["cover", "hear3", "test", "chars"],
    big: ["match", "day:1-3", "cando", "end"],
  },
  end: "Về nhà tập dùng đũa và kể cho bố mẹ nghe bạn thích ăn món gì. Hẹn gặp lại ở bài 12!",
});
