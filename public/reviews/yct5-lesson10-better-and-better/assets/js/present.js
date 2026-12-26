/* YCT 5 Lesson 10 on the class screen: Mary revising for the test, the teacher's blackboard, Mary's short speech, the study sprout, the five halves to match,
   advice with 只要……，你的汉语就会越来越好, the 学习 mind map, Jack's story, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Ôn bài chuẩn bị thi" }, 2: { title: "Mary học tiếng Trung thế nào?" }, 3: { title: "Chỉ cần … là …" }, 4: { title: "Jack học tiếng Trung" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "越来越好！", tone: "yuè lái yuè hǎo", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 10", say: "你的汉语会越来越好！" } },
  plan: { 1: [["我在复习汉语，准备考试。", "Nói mình đang ôn thi"], ["你一定会有好成绩。", "Nói chắc chắn sẽ …"], ["只要努力，就会有好成绩。", "Chỉ cần … là …"], ["你的汉语会越来越好。", "Ngày càng …"], ["杰克学汉语", "Truyện và bài kiểm tra"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "board", "write"],
    2: ["cover", "words:act", "passage", "structure:1", "structure:2", "sprout", "write"],
    3: ["cover", "matchup", "maker", "storm"],
    4: ["cover", "story"],
    5: ["cover", "test", "compose"],
    big: ["match", "day:1-3", "cando", "end"],
  },
  end: "Chăm chỉ mỗi ngày nhé. Hẹn gặp lại ở bài 11!",
});
