/* YCT 5 Lesson 1 on the class screen: the Warm-up pictures, questions, match and life line, who can do kung fu, the quick-point game,
   Kung Fu Panda at the cinema, the six pictures of 对……感兴趣, the two pictures to compare, the sister who speaks Chinese, the class survey, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Nhớ lại YCT 4 nào!" }, 2: { zh: "你会功夫吗？", tone: "nǐ huì gōng fu ma", say: "你会中国功夫吗？", title: "Ai biết võ Trung Quốc?" }, 3: { zh: "真厉害！", tone: "zhēn lì hai", say: "熊猫阿宝真厉害！", title: "Đi xem phim Kung Fu Panda" }, 4: { zh: "感兴趣", tone: "gǎn xìng qù", say: "他们对什么感兴趣？", title: "Bạn thích gì?" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "感兴趣！", tone: "gǎn xìng qù", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 1", say: "我对中国功夫非常感兴趣！" } },
  plan: { 1: [["热身", "Khởi động: hình, câu hỏi, nối câu, các tuổi"], ["对……感兴趣", "Nói mình thích gì"], ["会 / 当然不会", "Ai biết võ? Ai biết bay?"], ["和……一样", "Muốn giống A Bảo"], ["练一练", "Tranh, điều tra và bài kiểm tra"]] },
  flow: {
    1: ["cover", "plan", "pics", "pair", "matchrows", "life"],
    2: ["cover", "words", "dialogue", "who", "structure:1", "structure:2", "point", "pair", "write"],
    3: ["cover", "words:act", "dialogue", "structure:1", "structure:2", "structure:3", "pair"],
    4: ["cover", "sayrows", "compare", "passage", "survey"],
    5: ["cover", "test", "gaps", "compose"],
    big: ["match", "day:0-3", "cando", "end"],
  },
  end: "Luyện võ xong rồi! Hẹn gặp lại ở bài 2!",
});
