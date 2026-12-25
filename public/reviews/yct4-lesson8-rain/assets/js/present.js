/* YCT 4 Lesson 8 on the class screen: Mum at the door, the umbrella stand, the turtle's slow car, the four pictures of 要……了，你……了吗？, the chant with actions, the turtle's watch, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Mây đen kéo đến rồi!" }, 2: { title: "Rùa ơi, nhanh lên!" }, 3: { title: "Sắp … rồi, bạn … chưa?" }, 4: { zh: "要下雨了", say: "要下雨了，要下雨了。", title: "Các con vật biết trời sắp mưa" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "要下雨了！", tone: "yào xià yǔ le", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 8", say: "要下雨了！" } },
  plan: { 1: [["要下雨了。", "Nói việc sắp xảy ra"], ["别拿蓝色的雨伞。", "Bảo ai đừng làm"], ["快一点儿吧。", "Nhanh lên, chậm lại"], ["要……了，你……了吗？", "Ghép câu theo tranh"], ["乌龟的表", "Bài vè và truyện"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "umbrellas", "write"],
    2: ["cover", "words:act", "dialogue", "structure:1", "structure:2", "speed", "write"],
    3: ["cover", "matchup", "maker", "write"],
    4: ["cover", "song", "story"],
    5: ["cover", "test", "gaps"],
    big: ["match", "day:1-3", "cando", "end"],
  },
  end: "Trời mưa nhớ mang ô nhé. Hẹn gặp lại ở bài 9!",
});
