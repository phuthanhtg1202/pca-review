/* YCT 4 Lesson 10 on the class screen: why Dad does not rest, the film nobody understood, four screens, the film reel of reasons, the class game, everyone is busy, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Sao bố không nghỉ ngơi?" }, 2: { title: "Tên phim nghĩa là gì?" }, 3: { zh: "为什么？", tone: "wèi shén me", say: "为什么？", title: "Vì sao thế nhỉ?" }, 4: { title: "Ai cũng bận, bận gì thế?" }, 5: { zh: "有意思吗？", tone: "yǒu yì si ma", say: "电影有意思吗？", title: "Làm bài trong sách nào!" }, big: { zh: "太忙了！", tone: "tài máng le", title: "Hết bận rồi, chơi thôi!", sub: "Ôn cả bài 10", say: "因为爸爸太忙了。" } },
  plan: { 1: [["为什么？", "Hỏi vì sao"], ["因为……所以……", "Nói lý do và kết quả"], ["是在电脑上看的", "Nói đã xem ở đâu"], ["每个人都很忙", "Truyện ai cũng bận"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "words:act", "dialogue", "structure:1", "structure:2", "write"],
    2: ["cover", "words", "dialogue", "structure:1", "screens", "structure:2", "cards"],
    3: ["cover", "matchup", "why", "game"],
    4: ["cover", "words:reveal", "story"],
    5: ["cover", "test"],
    big: ["teams", "day:1-2", "cando", "end"],
  },
  end: "Hết giờ chiếu rồi! Hẹn gặp lại ở bài 11!",
});
