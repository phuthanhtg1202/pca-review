/* YCT 3 Lesson 3 on the class screen: the covered easels, the studio talk, grandparents in the park, a sentence to paint,
   asking to try, the little detective, the grandparents' story, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Bạn ấy đang vẽ gì nhỉ?" }, 2: { title: "Ông bà đang làm gì thế?" }, 3: { title: "Cho tớ thử với, được không?" }, 4: { zh: "爷爷和奶奶", say: "爷爷和奶奶", title: "Ai thích mặt trời, ai thích mặt trăng?" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "你在做什么呢？", tone: "nǐ zài zuò shén me ne", title: "Cả lớp đang làm gì thế?", sub: "Ôn cả bài 3", say: "你在做什么呢？" } },
  plan: { 1: [["我在画画儿呢。", "Nói mình đang làm gì"], ["爷爷唱歌呢。", "Kể ông bà đang làm gì"], ["让我看看，好吗？", "Xin xem, xin thử"], ["爷爷和奶奶", "Truyện ông và bà"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "easels", "game", "write"],
    2: ["cover", "dialogue", "words:act", "structure:1", "maker", "write"],
    3: ["cover", "structure:1", "matchup", "alibi", "game", "write"],
    4: ["cover", "story", "structure:1", "cards", "write"],
    5: ["cover", "test"],
    big: ["match", "cando", "end"],
  },
  end: "Tranh đã treo lên tường rồi. Hẹn gặp lại ở bài 4!",
});
