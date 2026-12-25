/* YCT 2 Lesson 2 on the class screen: the day with the sun, the two talks, pass the question, the class schedule, wake up and go to sleep, the squirrel's winter, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Ai dậy sớm nhất lớp?" }, 2: { title: "Cá con ngủ lúc mấy giờ nhỉ?" }, 3: { zh: "我的一天", say: "我的一天", title: "Một ngày của lớp mình" }, 4: { title: "Dậy mau, trời sáng rồi!" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "快快起床！", tone: "kuài kuài qǐ chuáng", title: "Ai còn buồn ngủ nào?", sub: "Ôn cả bài 2", say: "快快起床！" } },
  plan: { 1: [["你几点起床？", "Hỏi giờ dậy"], ["不睡觉可以吗？", "Nói mình muốn gì với 要"], ["我的一天", "Làm thời gian biểu"], ["快快起床", "Vè và truyện sóc con"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "sun", "words:act", "dialogue", "structure:1", "structure:2", "game", "write"],
    2: ["cover", "words:tone", "dialogue", "structure:1", "write"],
    3: ["cover", "structure:1", "schedule", "pair"],
    4: ["cover", "song", "wall", "story"],
    5: ["cover", "test"],
    big: ["spin", "day:0-2", "cando", "end"],
  },
  end: "Trăng lên rồi, chúc cả lớp ngủ ngon. Hẹn gặp lại ở bài 3!",
});
