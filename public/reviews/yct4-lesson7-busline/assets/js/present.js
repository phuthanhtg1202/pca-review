/* YCT 4 Lesson 7 on the class screen: waiting for the bus, asking the way, the driver's song, patterns, the test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Chờ xe buýt" }, 2: { title: "Đường nào tới sở thú?" }, 3: { title: "Hát trên xe buýt" }, 4: { title: "Toa cuối là gì?" }, 5: { title: "Tới trạm cuối!" }, big: { zh: "到了！", tone: "dào le", title: "Tới nơi rồi!", sub: "Ôn cả bài 7", say: "动物园到了。" } },
  plan: { 1: [["怎么去学校？", "Hỏi đi bằng gì"], ["有一点儿远", "Nói hơi xa"], ["走这条路，对吗？", "Hỏi đường cho chắc"], ["我爱开公共汽车", "Bài hát bác tài"], ["下一个是什么？", "Tìm quy luật tranh"]] },
  flow: {
    1: ["cover", "plan", "words", "dialogue", "structure:1", "structure:2", "busline", "maker"],
    2: ["cover", "words:reveal", "dialogue", "structure:1", "structure:2", "cards"],
    3: ["cover", "song", "paint", "matchup"],
    4: ["cover", "pattern"],
    5: ["cover", "test"],
    big: ["match", "day:2-3", "cando", "end"],
  },
  end: "Trên đường về, đếm xem bạn gặp mấy chiếc 公共汽车 nhé!",
});
