/* YCT 6 Lesson 4 on the class screen: dumplings tonight, wiping the foam off the family's chores, choosing a chore, 一下 and the bubbles, the robot, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Ông bà sắp đến, nhà mình bừa quá!" }, 2: { zh: "我们一家人互相帮助。", tone: "wǒ men yì jiā rén hù xiāng bāng zhù", say: "我们一家人互相帮助。", title: "Chủ nhật, cả nhà cùng dọn" }, 3: { title: "Bạn chọn việc nào?" }, 4: { zh: "我都帮你做完了", tone: "wǒ dōu bāng nǐ zuò wán le", say: "我都帮你做完了！", title: "Chú rô-bốt làm hết mọi việc!" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "你打扫一下房间好吗？", tone: "nǐ dǎ sǎo yí xià fáng jiān hǎo ma", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 4", say: "你打扫一下房间好吗？" } },
  plan: { 1: [["你打扫一下房间好吗？", "Nhờ ai làm một việc nhỏ"], ["我们一家人互相帮助。", "Kể việc nhà ngày Chủ nhật"], ["我还是洗盘子吧。", "Chọn một trong hai việc"], ["我都帮你做完了", "Truyện chú rô-bốt giúp việc"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "game", "dialogue", "pair", "structure:1", "structure:2", "roles", "write"],
    2: ["cover", "wall", "passage", "wipe", "structure:1", "structure:2", "pair", "write"],
    3: ["cover", "either", "yixia", "bubbles", "maker"],
    4: ["cover", "story"],
    5: ["cover", "hear3", "test", "compose"],
    big: ["match", "day:0-3", "cando", "end"],
  },
  end: "Về nhà, giúp bố mẹ dọn phòng một chút nhé. Hẹn gặp lại ở bài 5!",
});
