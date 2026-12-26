/* YCT 5 Lesson 2 on the class screen: the costume show, the butterfly that grows up, the ring of opposites, the dog to guess, three basketball players, Lord Ye and the dragon, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Voi hay thỏ đáng yêu hơn?" }, 2: { title: "Lúc nhỏ bướm trông thế nào?" }, 3: { zh: "高，矮", say: "高，矮。", title: "Cao và thấp, dài và ngắn" }, 4: { title: "Ai cao nhất? Rồi nghe truyện cổ!" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "兔子更可爱！", tone: "tù zi gèng kě ài", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 2", say: "兔子更可爱！" } },
  plan: { 1: [["大象的鼻子长长的。", "Tả con vật bằng AA的"], ["兔子更可爱。", "Còn … hơn với 更"], ["蝴蝶小时候和虫子一样。", "Giống và không giống"], ["高，矮", "Cặp trái nghĩa, đoán chú chó"], ["叶公好龙", "So sánh và truyện cổ"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "stage", "write"],
    2: ["cover", "words:act", "passage", "structure:1", "grow", "maker", "write"],
    3: ["cover", "opposites", "dogs", "write"],
    4: ["cover", "structure:1", "compare", "story", "write"],
    5: ["cover", "hear", "test", "pinyin"],
    big: ["match", "day:1-3", "cando", "end"],
  },
  end: "Về nhà kể cho bố mẹ nghe: con thích con vật nào, vì sao? Hẹn gặp lại ở bài 3!",
});
