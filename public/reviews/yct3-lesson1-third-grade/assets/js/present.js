/* YCT 3 Lesson 1 on the class screen: getting to know each other again, the stairs talk, the two new teachers and the desk sign, the grade chant at six doors, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Gặp lại nhau rồi!" }, 2: { title: "Bạn mới học lớp mấy?" }, 3: { title: "Ai là thầy cô mới?" }, 4: { title: "Sáu khối lớp, sáu cánh cửa" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "我三年级。", tone: "wǒ sān nián jí", title: "Cả lớp đã sẵn sàng cho năm học mới chưa?", sub: "Ôn cả bài 1", say: "我三年级。" } },
  plan: { 1: [["热身", "Làm quen lại"], ["你几年级？", "Hỏi lớp mấy"], ["新老师", "Thầy cô mới, thẻ tên"], ["一年级、二年级", "Bài vè các khối lớp"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "maker", "hear", "matchup:1-4", "arrange"],
    2: ["cover", "dialogue", "words:reveal", "structure:1", "structure:2"],
    3: ["cover", "dialogue", "words:reveal", "structure:1", "maker", "game"],
    4: ["cover", "song", "doors"],
    5: ["cover", "test"],
    big: ["match", "cando", "end"],
  },
  end: "Chào mừng năm học mới. Hẹn gặp lại ở bài 2!",
});
