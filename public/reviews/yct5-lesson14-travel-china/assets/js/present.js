/* YCT 5 Lesson 14 on the class screen: Mary asks the teacher, David's summer plan and the four postcards, the summer timetable, the family of four in China, a three-day plan and the class survey, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Đi miền Nam hay miền Bắc?" }, 2: { title: "Đi đâu trước, đi đâu sau?" }, 3: { zh: "先……然后……", say: "她先起床，然后刷牙、洗脸。", title: "Một ngày hè, một chuyến đi" }, 4: { title: "Cả nhóm lập kế hoạch!" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "我打算去中国旅游！", tone: "wǒ dǎ suàn qù Zhōng guó lǚ yóu", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 14", say: "我打算去中国旅游。" } },
  plan: { 1: [["我打算去中国旅游。", "Nói dự định"], ["去南方好还是去北方好？", "Hỏi cái nào tốt hơn"], ["先……然后……", "Việc trước, việc sau"], ["除了……还……", "Ngoài … ra, còn …"], ["旅游计划", "Lập kế hoạch và khảo sát"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "game", "write"],
    2: ["cover", "words:act", "dialogue", "structure:1", "structure:2", "map", "game", "write"],
    3: ["cover", "words:reveal", "timetable", "structure:1", "cards", "write"],
    4: ["cover", "trip3", "survey", "write"],
    5: ["cover", "hear3", "test", "compose"],
    big: ["match", "day:1-3", "cando", "end"],
  },
  end: "Về nhà kể cho bố mẹ nghe: nếu đi Trung Quốc, con muốn đến đâu trước, đâu sau. Hẹn gặp lại ở bài 15!",
});
