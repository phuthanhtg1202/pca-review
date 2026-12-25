/* YCT 4 Lesson 5 on the class screen: knock on four doors, the bathroom talk, the missing fish, the 把 sentence maker, the class survey and bingo, the dinner chant and the empty plates, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Cốc cốc! Ai ở trong đó?" }, 2: { title: "Con cá đi đâu mất rồi?" }, 3: { title: "Phóng viên nhí đi điều tra" }, 4: { zh: "奶奶爱吃青菜", say: "奶奶爱吃青菜，把青菜吃了。", title: "Đọc vè bên bàn ăn!" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "把门关上！", tone: "bǎ mén guān shang", title: "Đóng cửa, ôn bài!", sub: "Ôn cả bài 5", say: "请进，快把门关上。" } },
  plan: { 1: [["请进，快把门关上。", "Mời vào, nhờ đóng cửa"], ["小猫把鱼吃了！", "Kể ai ăn hết thứ gì"], ["你最爱吃什么？", "Điều tra cả lớp"], ["奶奶爱吃青菜", "Bài vè bữa cơm"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "doors", "words:tone", "dialogue", "structure", "write"],
    2: ["cover", "words:reveal", "dialogue", "structure:1", "maker", "pair", "write"],
    3: ["cover", "survey", "game"],
    4: ["cover", "song", "words:act", "table"],
    5: ["cover", "test"],
    big: ["teams", "cando", "end"],
  },
  end: "Nhớ đóng cửa nhé! Hẹn gặp lại ở bài 6!",
});
