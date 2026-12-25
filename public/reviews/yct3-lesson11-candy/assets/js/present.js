/* YCT 3 Lesson 11 on the class screen: breakfast and the watermelon, the candy that went to little brother, pass it on, the flower relay, the Sun Wukong mask, the monkeys at the picnic, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Bữa sáng có gì ngon?" }, 2: { title: "Kẹo của mình đâu rồi?" }, 3: { zh: "把花给我！", tone: "bǎ huā gěi wǒ", say: "把花给我吧。", title: "Chuyền hoa nào!" }, 4: { title: "Ai lấy đồ ăn thế nhỉ?" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "把糖给我吧！", tone: "bǎ táng gěi wǒ ba", title: "Chơi xong chia kẹo nào!", sub: "Ôn cả bài 11", say: "把糖给我吧。" } },
  plan: { 1: [["把西瓜给我吧。", "Nhờ đưa đồ cho mình"], ["妈妈把糖给弟弟了。", "Kể ai đã đưa gì cho ai"], ["接力赛", "Chạy tiếp sức và tô mặt nạ"], ["野餐", "Truyện khỉ con"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "words:act", "dialogue", "structure:1", "write"],
    2: ["cover", "words", "dialogue", "structure:1", "pass"],
    3: ["cover", "game", "relay", "mask"],
    4: ["cover", "words:reveal", "story"],
    5: ["cover", "test"],
    big: ["match", "teams", "day:1-3", "cando", "end"],
  },
  end: "Về nhà nhờ bố mẹ đưa đồ bằng câu 把……给我吧 nhé. Hẹn gặp lại ở bài 12!",
});
