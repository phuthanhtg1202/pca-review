/* YCT 4 Lesson 4 on the class screen: the phone call to the teacher, the guessing game, the sick-day tray, three questions and answers, the morning song, seeing a doctor, Doctor Rooster and the fox, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Đại Minh bị sao thế nhỉ?" }, 2: { title: "Ăn gì chưa? Uống thuốc chưa?" }, 3: { title: "Hỏi một câu, đáp một câu, hát một bài" }, 4: { title: "Ai đang xếp hàng chờ khám?" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "身体好！", tone: "shēn tǐ hǎo", title: "Khỏe rồi, chơi thôi!", sub: "Ôn cả bài 4", say: "我们身体都很好。" } },
  plan: { 1: [["我感冒了。", "Nói mình bị cảm"], ["吃了一点儿面包", "Kể đã ăn uống một chút"], ["你哪儿不舒服？", "Hỏi han và đi khám bác sĩ"], ["狐狸生病了吗？", "Truyện Bác sĩ Gà Trống"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "dialogue", "words:reveal", "structure:1", "game", "write"],
    2: ["cover", "dialogue", "words", "structure:1", "maker", "write"],
    3: ["cover", "matchup", "song", "cards"],
    4: ["cover", "words:act", "story", "rooster"],
    5: ["cover", "test"],
    big: ["teams", "day:0-3", "cando", "end"],
  },
  end: "Giữ gìn sức khỏe nhé! Hẹn gặp lại ở bài 5!",
});
