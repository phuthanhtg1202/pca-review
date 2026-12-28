/* YCT 6 Lesson 8 on the class screen: the kitten and the fishbowl, David and his games, again or once more, six cases, the ladder,
   the thief who covered his ears, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Mèo con đâu rồi?" }, 2: { title: "Hôm nay lại bị cô phê bình" }, 3: { title: "又 hay 再? Giỏi đến đâu?" }, 4: { title: "Bịt tai trộm chuông" }, 5: { title: "Ai ăn táo của tớ?" }, big: { zh: "小鱼被小猫吃了。", tone: "xiǎo yú bèi xiǎo māo chī le", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 8", say: "小鱼被小猫吃了。" } },
  plan: { 1: [["小鱼被小猫吃了。", "Bị ai làm gì"], ["又……了 / 再……", "Lại, nữa"], ["先……再……", "Việc trước, việc sau"], ["踢得好极了", "Giỏi đến đâu"], ["掩耳盗铃", "Truyện và bài kiểm tra"]] },
  flow: {
    1: ["cover", "plan", "dialogue", "words:reveal", "structure:1", "structure:2", "game", "write"],
    2: ["cover", "passage", "words:listen", "structure:1", "order2", "structure:2", "write"],
    3: ["cover", "matchup", "case", "ladder"],
    4: ["cover", "story", "matchup", "write"],
    5: ["cover", "listen5", "test", "compose"],
    big: ["match", "day:0-3", "cando", "end"],
  },
  end: "Về nhà kể cho bố mẹ: hôm nay cái gì bị ai làm gì? Nhớ dùng 被 nhé. Hẹn gặp lại ở bài 9!",
});
