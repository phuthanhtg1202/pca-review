/* YCT 4 Lesson 9 on the class screen: the world map, the first plane trip, thirteen hours of flight, the three files, the chant, the pandas' home, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Bạn đã đến Trung Quốc chưa?" }, 2: { title: "Lần đầu tiên đi máy bay!" }, 3: { title: "Lấy mỗi tập hồ sơ một thẻ" }, 4: { zh: "坐飞机", tone: "zuò fēi jī", say: "我和爸爸坐飞机。", title: "Dang tay làm máy bay nào!" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "你去过吗？", tone: "nǐ qù guo ma", title: "Cả lớp cùng bay một vòng!", sub: "Ôn cả bài 9", say: "你去过中国吗？" } },
  plan: { 1: [["你去过中国吗？", "Hỏi đã từng đi chưa"], ["我是去年8月去的。", "Nói đi lúc nào"], ["我们是坐飞机去的。", "Nói đi bằng gì"], ["坐飞机", "Bài vè và truyện gấu trúc"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "words", "dialogue", "structure:1", "structure:2", "write"],
    2: ["cover", "passage", "words:reveal", "structure:1", "structure:2", "flight", "write"],
    3: ["cover", "matchup", "maker", "game"],
    4: ["cover", "song", "story"],
    5: ["cover", "test"],
    big: ["match", "day:1-3", "cando", "end"],
  },
  end: "Máy bay hạ cánh rồi. Hẹn gặp lại ở bài 10!",
});
