/* YCT 4 Lesson 6 on the class screen: the new classrooms, left and right from the window, the card hunt, the sun and the shadow, the shoes with pictures, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Bạn đã đến lớp mới chưa?" }, 2: { zh: "在哪儿？", say: "我们的教室在哪儿？", title: "Lớp của mình ở đâu?" }, 3: { title: "Nhìn bóng nắng đoán buổi" }, 4: { title: "Chiếc giày nào bên trái?" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "左边，右边", tone: "zuǒ bian yòu bian", title: "Đi một vòng trường mới!", sub: "Ôn cả bài 6", say: "前边，后边，左边，右边" } },
  plan: { 1: [["你去过吗？", "Hỏi đã đến chưa"], ["前边，后边，左边，右边", "Trước, sau, trái, phải"], ["太阳在左边", "Mặt trời và cái bóng"], ["鞋下边的画儿", "Truyện hình vẽ dưới đế giày"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "words:listen", "dialogue", "structure", "pair", "write"],
    2: ["cover", "words:act", "dialogue", "structure", "campus", "game", "hunt", "write"],
    3: ["cover", "matchup", "sun"],
    4: ["cover", "story"],
    5: ["cover", "test"],
    big: ["match", "spin", "cando", "end"],
  },
  end: "Hết giờ rồi! Hẹn gặp lại ở bài 7!",
});
