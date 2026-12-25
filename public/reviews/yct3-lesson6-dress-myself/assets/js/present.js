/* YCT 3 Lesson 6 on the class screen: the morning jobs, the two talks between the sisters, everybody's shoes, can I do it myself, the centipede who puts on shoes, help cards, the chant, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Ai tự mặc áo được?" }, 2: { title: "Giày của chị ở đâu?" }, 3: { title: "Em tự làm được những gì?" }, 4: { title: "Rết con đi giày lâu thế!" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "我能自己穿！", tone: "wǒ néng zì jǐ chuān", title: "Cả lớp tự làm được những gì?", sub: "Ôn cả bài 6", say: "我能自己穿！" } },
  plan: { 1: [["我帮你，好不好？", "Hỏi để giúp bạn"], ["我能自己穿。", "Nói mình tự làm được"], ["我能…吗？ 不能。", "Hỏi được không, đáp không được"], ["我在穿鞋呢！", "Truyện rết con đi giày"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "dialogue", "words:reveal", "structure:1", "structure:2", "morning", "game", "write"],
    2: ["cover", "dialogue", "words:listen", "structure:1", "structure:2", "shoes"],
    3: ["cover", "matchup", "structure:1", "maker", "write"],
    4: ["cover", "words:act", "story", "cards", "song"],
    5: ["cover", "test"],
    big: ["flash", "match", "cando", "end"],
  },
  end: "Sáng mai em tự mặc áo, tự đi giày nhé! Hẹn gặp lại ở bài 7!",
});
