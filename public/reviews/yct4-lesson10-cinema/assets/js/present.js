/* YCT 4 Lesson 10 on the class screen: busy dad, the strange poster, six frames without a reason, the whispering boy, the test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Bố đi đâu thế?" }, 2: { title: "Phim gì mà lạ vậy?" }, 3: { title: "Cuộn phim bị kẹt!" }, 4: { title: "Ai đang nói thầm?" }, 5: { title: "Bỏng ngô và tám câu hỏi" }, big: { zh: "电影开始了！", tone: "diàn yǐng kāi shǐ le", title: "Đèn tắt, phim bắt đầu!", sub: "Ôn cả bài 10", say: "你看过这个电影吗？" } },
  plan: { 1: [["为什么？", "Hỏi vì sao"], ["因为……所以……", "Vì … nên …"], ["在电脑上看的", "Kể xem ở đâu"], ["找理由", "Trò tìm cớ"], ["每个人都很忙", "Truyện cười qua điện thoại"]] },
  flow: {
    1: ["cover", "plan", "words", "dialogue", "structure:1", "structure:2", "maker"],
    2: ["cover", "words:reveal", "dialogue", "structure:1", "matchup", "maker"],
    3: ["cover", "film", "game"],
    4: ["cover", "story"],
    5: ["cover", "test"],
    big: ["match", "day:2", "cando", "end"],
  },
  end: "Tối nay hỏi bố mẹ một câu 为什么 nhé!",
});
