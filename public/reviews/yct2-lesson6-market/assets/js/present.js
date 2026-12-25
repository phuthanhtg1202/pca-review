/* YCT 2 Lesson 6 on the class screen: the six notes first, the bun stall, the dear tea, shopping with the till, the clapping chant, the roses of 14 February, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Ai đi mua bánh bao nào?" }, 2: { zh: "太贵了！", say: "太贵了！", title: "Một tách trà mấy đồng?" }, 3: { title: "Cầm tiền đi chợ" }, 4: { title: "Vỗ tay nào!" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "多少钱？", tone: "duō shao qián", title: "Tính tiền cả bài thôi!", sub: "Ôn cả bài 6", say: "多少钱？" } },
  plan: { 1: [["多少钱一个？", "Hỏi giá"], ["太贵了！", "Chê đắt"], ["人民币", "Tiền Trung Quốc và đi chợ"], ["你拍一，我拍一", "Vè vỗ tay và truyện mua hoa"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "words:listen", "dialogue", "structure:1", "game", "write"],
    2: ["cover", "words:act", "dialogue", "structure:1", "pair"],
    3: ["cover", "money", "shop"],
    4: ["cover", "song", "story"],
    5: ["cover", "test"],
    big: ["match", "spin", "day:0-2", "cando", "end"],
  },
  end: "Chợ tan rồi! Hẹn gặp lại ở bài 7!",
});
