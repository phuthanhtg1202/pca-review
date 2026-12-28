/* YCT 6 Lesson 9 on the class screen: the email and the moving van, Superman in the little library, the untidy room and the masks,
   Xiaoli's letter and the Nezha song, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Nhà mới ở đâu?" }, 2: { title: "Siêu nhân áo xanh" }, 3: { title: "Căn phòng bừa bộn" }, 4: { title: "Tiểu anh hùng Na Tra" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "他家搬到动物园附近了。", tone: "tā jiā bān dào dòng wù yuán fù jìn le", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 9", say: "他家搬到动物园附近了。" } },
  plan: { 1: [["搬到……附近了", "Chuyển đến gần đâu"], ["找得到，找不到", "Tìm được, không tìm được"], ["如果……", "Nếu …"], ["比飞机还快", "So sánh"], ["小英雄", "Bài hát và bài kiểm tra"]] },
  flow: {
    1: ["cover", "plan", "words:listen", "dialogue", "structure:1", "move", "structure:2", "structure:3", "game", "write"],
    2: ["cover", "words:reveal", "passage", "matchup", "structure:1", "structure:2", "game", "write"],
    3: ["cover", "find", "masks"],
    4: ["cover", "chars", "song"],
    5: ["cover", "hear3", "test", "compose"],
    big: ["match", "day:0-3", "cando", "end"],
  },
  end: "Về nhà hỏi bố mẹ: gần nhà mình có gì? Nói bằng 附近 nhé. Hẹn gặp lại ở bài 10!",
});
