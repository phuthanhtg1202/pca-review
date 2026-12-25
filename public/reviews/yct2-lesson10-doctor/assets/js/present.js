/* YCT 2 Lesson 10 on the class screen: the teddy's clinic, a boy who does not want to get up, the quick cure, four pictures, at the doctor's, the butterfly, before and now, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Ai đang trùm chăn thế?" }, 2: { title: "Khỏi nhanh như gió!" }, 3: { title: "Trước thế này, giờ thế kia" }, 4: { title: "Bạn là ai? Tớ không quen!" }, 5: { zh: "怎么样了？", tone: "zěn me yàng le", say: "你的脚怎么样了？", title: "Làm bài trong sách nào!" }, big: { zh: "不疼了！", tone: "bù téng le", title: "Khỏe rồi, chơi thôi!", sub: "Ôn cả bài 10", say: "现在不疼了。" } },
  plan: { 1: [["你怎么了？", "Hỏi bạn bị sao"], ["我脚疼。", "Nói chỗ đau"], ["不疼了！", "Nói điều đã thay đổi"], ["好朋友", "Truyện con bướm"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "words:act", "dialogue", "structure:1", "clinic"],
    2: ["cover", "words", "dialogue", "structure:1", "write"],
    3: ["cover", "matchup", "cards"],
    4: ["cover", "words:reveal", "story", "before"],
    5: ["cover", "test"],
    big: ["teams", "day:1-2", "cando", "end"],
  },
  end: "Giữ sức khỏe nhé! Hẹn gặp lại ở bài 11!",
});
