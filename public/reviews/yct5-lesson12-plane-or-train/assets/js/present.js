/* YCT 5 Lesson 12 on the class screen: the map and the subway, Dad's train to Beijing, six pictures to answer with 或者, the cut sentences, the departures board, going home for Spring Festival, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Đi thế nào đây?" }, 2: { title: "Bố thích đi tàu hỏa" }, 3: { title: "Cái nào cũng được!" }, 4: { zh: "春节回家", tone: "Chūn jié huí jiā", say: "春节回家", title: "Cả nhà về quê ăn Tết" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "都可以！", tone: "dōu kě yǐ", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 12", say: "坐飞机或者坐火车都可以。" } },
  plan: { 1: [["……或者……都可以。", "Cái nào cũng được"], ["如果……，那么就……吧。", "Khuyên bạn nên làm gì"], ["不但……而且……", "Khen hai điều tốt"], ["北京—上海", "So sánh ô tô, tàu hỏa, máy bay"], ["春节回家", "Truyện về quê ăn Tết"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "write"],
    2: ["cover", "passage", "words:act", "structure:1", "structure:2", "write"],
    3: ["cover", "either", "matchup", "board"],
    4: ["cover", "story"],
    5: ["cover", "test", "gaps", "compose"],
    big: ["match", "day:1-3", "cando", "end"],
  },
  end: "Tàu về đến ga rồi. Chúc cả lớp năm mới vui vẻ!",
});
