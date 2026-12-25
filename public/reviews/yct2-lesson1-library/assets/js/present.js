/* YCT 2 Lesson 1 on the class screen: the chairs first, then the two library talks, signs to write, four pictures to act out, the chant in two teams, Cinderella, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Ghế này có ai ngồi chưa?" }, 2: { title: "Ai đang nói chuyện thế?" }, 3: { title: "Người ta nói một câu, mình đáp một câu" }, 4: { title: "Lọ Lem có được đi không?" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "请坐。", tone: "qǐng zuò", title: "Cả lớp đã lễ phép hơn chưa?", sub: "Ôn cả bài 1", say: "请坐。" } },
  plan: { 1: [["我可以坐这儿吗？", "Xin phép ngồi"], ["请不要说话。", "Nhắc nhau nhẹ nhàng"], ["不客气", "Đáp lời cảm ơn và xin lỗi"], ["灰姑娘", "Bài vè và truyện Lọ Lem"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "dialogue", "words:reveal", "structure:1", "seats", "write"],
    2: ["cover", "dialogue", "words:listen", "structure:1", "maker", "game"],
    3: ["cover", "matchup", "cards"],
    4: ["cover", "song", "story"],
    5: ["cover", "test"],
    big: ["match", "cando", "end"],
  },
  end: "Thư viện sắp đóng cửa. Hẹn gặp lại ở bài 2!",
});
