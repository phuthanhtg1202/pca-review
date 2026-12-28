/* YCT 6 Lesson 7 on the class screen: Mary returns the dictionary to the wrong brother, the photo booth, Mr Zhang's pushchair and its sign,
   four pairs to compare, halves to match, borrowing and returning, Yuanyuan and Fangfang, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Trả nhầm người rồi!" }, 2: { zh: "他们俩很像。", tone: "tā men liǎ hěn xiàng", title: "Có phải sinh đôi không?" }, 3: { title: "Ai giống ai nhất?" }, 4: { zh: "圆圆和方方", title: "Mẹ tắm nhầm rồi!" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "他们不是双胞胎！", tone: "tā men bú shì shuāng bāo tāi", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 7", say: "他们不是双胞胎。" } },
  plan: { 1: [["借给我……，可以吗？", "Mượn và trả đồ"], ["我以为……", "Nói mình đã nhầm"], ["虽然……但是……", "Tuy … nhưng …"], ["为了……", "Làm để được gì"], ["圆圆和方方", "Truyện và bài kiểm tra"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "booth", "game", "write"],
    2: ["cover", "words:act", "passage", "structure:1", "structure:2", "sign", "write"],
    3: ["cover", "cards", "matchup", "maker"],
    4: ["cover", "story", "matchup"],
    5: ["cover", "test", "compose"],
    big: ["match", "day:0-3", "cando", "end"],
  },
  end: "Về nhà nhìn vào gương: con giống bố hay giống mẹ? Hẹn gặp lại ở bài 8!",
});
