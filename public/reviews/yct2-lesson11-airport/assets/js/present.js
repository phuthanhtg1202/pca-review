/* YCT 2 Lesson 11 on the class screen: the big clock, ten minutes to play, Mary's year, shout and whisper, the cat, a Sunday in hours, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Mấy giờ máy bay cất cánh?" }, 2: { title: "Một năm thay đổi những gì?" }, 3: { zh: "大声！小声！", tone: "dà shēng xiǎo shēng", say: "你大声，我小声。", title: "Suỵt… rồi hét thật to!" }, 4: { title: "Chủ nhật bạn làm gì?" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "几点了？", tone: "jǐ diǎn le", title: "Đến giờ chơi rồi!", sub: "Ôn cả bài 11", say: "几点了？" } },
  plan: { 1: [["三点零五了。", "Đọc giờ lẻ"], ["玩十分钟", "Làm gì bao lâu"], ["来北京一年了", "Đã được bao lâu"], ["我的星期天", "Truyện ngày Chủ nhật"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "words", "dialogue", "structure:1", "clock", "structure:2"],
    2: ["cover", "passage", "words:reveal", "structure:1", "write"],
    3: ["cover", "game", "cards"],
    4: ["cover", "words:act", "story", "sunday"],
    5: ["cover", "test"],
    big: ["match", "day:2-3", "cando", "end"],
  },
  end: "Máy bay sắp cất cánh. Chỉ còn một bài nữa là hết sách!",
});
