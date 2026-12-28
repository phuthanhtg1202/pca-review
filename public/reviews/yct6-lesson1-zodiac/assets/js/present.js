/* YCT 6 Lesson 1 on the class screen: the Warm-up (questions, word chain, two readings, match, six pictures), the talk about animals and the zodiac ring,
   the letter with the photo, the twelve animals with the chant, the picture choice, the card and the messages, the book's test */
PcaYct.show({
  endSay: "春节快乐！", covers: { 1: { title: "Nhớ lại YCT 5 nào!" }, 2: { zh: "你属什么？", tone: "nǐ shǔ shén me", say: "你属什么？", title: "Bạn tuổi con gì?" }, 3: { zh: "春节快乐！", tone: "Chūn jié kuài lè", say: "春节快乐！", title: "Trong phong bì có gì?" }, 4: { zh: "十二生肖", tone: "shí èr shēng xiào", say: "十二生肖", title: "Mười hai con giáp" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "我属猴。", tone: "wǒ shǔ hóu", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 1", say: "我属猴。" } },
  plan: { 1: [["热身", "Khởi động: hỏi bạn, nối đuôi từ, chữ hai âm"], ["又……又……", "Khen hai điều cùng lúc"], ["我属……", "Nói tuổi con giáp"], ["门上挂着……", "Tả cửa nhà ngày Tết"], ["练一练", "Con giáp, tin nhắn và bài kiểm tra"]] },
  flow: {
    1: ["cover", "plan", "pair", "link", "poly", "matchup", "cards"],
    2: ["cover", "words:reveal", "dialogue", "structure:1", "structure:2", "ring", "pair", "write"],
    3: ["cover", "words:act", "passage", "structure:1", "structure:2", "structure:3", "pair"],
    4: ["cover", "animals", "song", "matchup", "card", "chars"],
    5: ["cover", "test", "gaps", "compose"],
    big: ["match", "day:0-3", "cando", "end"],
  },
  end: "Về nhà hỏi xem cả nhà tuổi con gì nhé. Hẹn gặp lại ở bài 2!",
});
