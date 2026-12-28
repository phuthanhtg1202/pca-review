/* YCT 6 Lesson 6 on the class screen: guess the role, dreams and 一……就……, eight jobs and half words, the fox and the tiger, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Đoán xem tớ diễn vai gì!" }, 2: { title: "Sao lại gọi là Đèn điện?" }, 3: { title: "Đoàn kịch tuyển diễn viên!" }, 4: { title: "Cáo mượn oai hùm" }, 5: { title: "Tổng duyệt trước giờ diễn!" }, big: { zh: "你表演什么？", tone: "nǐ biǎo yǎn shén me", title: "Đêm diễn cuối cùng!", sub: "Ôn cả bài 6", say: "你表演什么？" } },
  plan: { 1: [["你猜，我表演什么？", "Đoán vai diễn"], ["大家叫我“电灯”。", "Nói nghề mình muốn làm"], ["他是做什么的？", "Tám nghề, ghép từ với 员 và 电"], ["狐假虎威", "Diễn truyện cáo mượn oai hùm"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "guess", "words", "game", "dialogue", "structure:1", "build:1", "structure:2", "roles", "pair", "write"],
    2: ["cover", "words:tone", "flash", "passage", "structure:1", "fill", "structure:2", "pair", "maker", "write"],
    3: ["cover", "jobs", "halves", "maker"],
    4: ["cover", "story"],
    5: ["cover", "test", "pick", "chars"],
    big: ["spin", "day:0-3", "match", "cando", "end"],
  },
  end: "Về nhà, đố bố mẹ: 你猜，我表演什么？ Hẹn gặp lại ở bài 7!",
});
