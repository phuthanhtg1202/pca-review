/* YCT 4 Lesson 6 on the class screen: the new building, the view from the window, sun and shadow, the shoes, the test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Đi xem lớp mới" }, 2: { title: "Lớp mình ở đâu?" }, 3: { title: "Thám tử cái bóng" }, 4: { title: "Bí mật dưới đế giày" }, 5: { title: "Tô nốt bản đồ" }, big: { zh: "走吧！", tone: "zǒu ba", title: "Đi một vòng trường!", sub: "Ôn cả bài 6", say: "我们走吧！" } },
  plan: { 1: [["去过吗？", "Hỏi đã từng tới chưa"], ["前后左右", "Chỉ trước, sau, trái, phải"], ["在二年级的后边", "Nói ở phía nào của cái gì"], ["太阳和影子", "Nhìn bóng đoán giờ"], ["鞋下边的画儿", "Truyện đôi giày"]] },
  flow: {
    1: ["cover", "plan", "words", "dialogue", "structure:1", "game"],
    2: ["cover", "words:reveal", "treasure", "dialogue", "structure:1", "structure:2", "matchup", "maker"],
    3: ["cover", "sun"],
    4: ["cover", "story"],
    5: ["cover", "test"],
    big: ["match", "day:2-3", "cando", "end"],
  },
  end: "Trên đường về, thử nói bằng tiếng Trung bên trái, bên phải có gì nhé!",
});
