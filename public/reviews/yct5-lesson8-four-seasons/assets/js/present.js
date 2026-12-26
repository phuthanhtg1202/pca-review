/* YCT 5 Lesson 8 on the class screen: the weekend in the mountains, the year dial, the four sums with 一共, the season word bank, the winter-clothes shop, the story of seasons and food, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Cuối tuần leo núi vui không?" }, 2: { title: "Bắc Kinh có mấy mùa?" }, 3: { title: "Đếm tất cả, tả từng mùa" }, 4: { zh: "季节和食物", say: "季节和食物", title: "Mùa nào ăn gì?" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "春夏秋冬", tone: "chūn xià qiū dōng", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 8", say: "北京一共有四个季节。" } },
  plan: { 1: [["玩得怎么样？", "Hỏi chơi có vui không"], ["一会儿晴，一会儿阴", "Trời đổi liên tục"], ["北京一共有四个季节", "Bài nói về bốn mùa"], ["一共，到处都是", "Đếm tất cả, tả từng mùa"], ["季节和食物", "Thành phố và truyện"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "sky", "cards"],
    2: ["cover", "words:act", "passage", "structure:1", "structure:2", "seasons", "maker", "write"],
    3: ["cover", "words:reveal", "structure:1", "yigong", "sort", "game"],
    4: ["cover", "branch", "story"],
    5: ["cover", "test", "matchup", "compose"],
    big: ["match", "day:1-2", "cando", "end"],
  },
  end: "Về nhà kể cho bố mẹ nghe: con thích mùa nào nhất, vì sao. Hẹn gặp lại ở bài 9!",
});
