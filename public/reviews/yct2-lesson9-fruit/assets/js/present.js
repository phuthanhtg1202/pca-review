/* YCT 2 Lesson 9 on the class screen: the lunch box, mum's questions, the panda that is a dog, the opposites game, colours by ear, the clapping song, the little rat, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Trong bụng bạn có gì?" }, 2: { title: "Con gì đây ta?" }, 3: { title: "Bạn nói xuôi, tớ nói ngược" }, 4: { zh: "拍拍手！", tone: "pāi pai shǒu", say: "拍拍手！", title: "Đứng dậy hát nào!" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "吃了吗？", tone: "chī le ma", title: "Chơi rồi về ăn cơm!", sub: "Ôn cả bài 9", say: "吃了吗？" } },
  plan: { 1: [["你吃水果了吗？", "Hỏi đã làm chưa"], ["我没画熊猫。", "Nói việc không làm"], ["说反话", "Trò chơi nói ngược"], ["看医生", "Bài hát và truyện chuột"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "lunch", "words", "dialogue", "structure:1"],
    2: ["cover", "words:act", "dialogue", "structure:1", "write"],
    3: ["cover", "game", "paint", "day:1-3"],
    4: ["cover", "song", "words:reveal", "story"],
    5: ["cover", "test"],
    big: ["match", "teams", "cando", "end"],
  },
  end: "Tối nay kể cho bố mẹ nghe hôm nay bạn đã làm gì nhé. Hẹn gặp lại ở bài 10!",
});
