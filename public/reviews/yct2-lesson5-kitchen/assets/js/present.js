/* YCT 2 Lesson 5 on the class screen: guess what the chef can cook, two talks, six balloons, the dice game in two teams, the ugly duckling, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Ai biết nấu ăn, giơ tay!" }, 2: { title: "Ai làm mà ngon thế?" }, 3: { title: "Bóng bay và xúc xắc" }, 4: { title: "Vịt con sẽ ra sao?" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "好吃不好吃？", tone: "hǎo chī bu hǎo chī", title: "Món cuối cùng: ôn tập!", sub: "Ôn cả bài 5", say: "好吃不好吃？" } },
  plan: { 1: [["会不会做饭？", "Hỏi có biết làm không"], ["真好吃！", "Khen món ăn"], ["掷骰子", "Bóng bay và cờ xúc xắc"], ["丑小鸭", "Truyện vịt con xấu xí"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "pots", "dialogue", "words:tone", "structure:1", "write"],
    2: ["cover", "words:reveal", "dialogue", "structure:1", "pair"],
    3: ["cover", "matchup", "dice"],
    4: ["cover", "wall", "story"],
    5: ["cover", "test"],
    big: ["teams", "cando", "end"],
  },
  end: "Bếp nghỉ rồi! Hẹn gặp lại ở bài 6!",
});
