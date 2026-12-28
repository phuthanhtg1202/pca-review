/* YCT 6 Lesson 12 on the class screen: the scraped leg, the teacher's rules as road signs, the 把 workshop, right or wrong and the three places, Kong Rong's pears, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Trèo cây, trầy chân rồi!" }, 2: { title: "Sáu việc phải nhớ!" }, 3: { title: "Ai làm vỡ cái cốc?" }, 4: { zh: "孔融让梨", say: "孔融让梨", title: "Quả lê nhỏ nhất cho ai?" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "注意安全！", tone: "zhù yì ān quán", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 12", say: "路上注意安全！" } },
  plan: { 1: [["怎么破的？", "Hỏi chuyện xảy ra thế nào"], ["我记住了。", "Nói mình đã nhớ"], ["必须洗干净再吃。", "Việc bắt buộc và việc không được làm"], ["他把杯子打破了。", "Ghép câu với 把"], ["孔融让梨", "Truyện và bài kiểm tra"]] },
  flow: {
    1: ["cover", "plan", "dialogue", "words:tone", "structure:1", "structure:2", "write"],
    2: ["cover", "words:act", "dialogue", "structure:1", "structure:2", "rules", "write"],
    3: ["cover", "structure:1", "ba", "matchup"],
    4: ["cover", "decide", "places", "story"],
    5: ["cover", "truth", "test", "compose"],
    big: ["match", "day:1-3", "cando", "end"],
  },
  end: "Trên đường về nhà, tìm ba tấm biển báo rồi nói bằng tiếng Trung: 不要…… hay 要……？ Bạn đã học xong bài 12!",
});
