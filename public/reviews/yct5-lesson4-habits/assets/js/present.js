/* YCT 5 Lesson 4 on the class screen: the neighbour's piano, four windows on the street, the family's habits, six pictures for 每……都……, the answers with 一会儿, Lu Xun's reading habits, two circles of habits, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Tiếng đàn từ nhà bên" }, 2: { title: "Ông, bố và mẹ có thói quen gì?" }, 3: { title: "Lần nào cũng …" }, 4: { zh: "读书好习惯", tone: "dú shū hǎo xí guàn", say: "读书时要心到、眼到、口到。", title: "Lỗ Tấn đọc sách thế nào?" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "每个人都有自己的习惯。", tone: "měi ge rén dōu yǒu zì jǐ de xí guàn", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 4", say: "每个人都有自己的习惯。" } },
  plan: { 1: [["我的邻居有个习惯。", "Kể thói quen của hàng xóm"], ["每个人都有自己的习惯。", "Thói quen của cả nhà"], ["我们每天都有汉语课。", "Nói câu 每……都……"], ["读书好习惯", "Truyện Lỗ Tấn đọc sách"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "windows", "write"],
    2: ["cover", "passage", "wall", "structure:1", "structure:2", "whose", "write"],
    3: ["cover", "cards", "matchup", "maker", "write"],
    4: ["cover", "story", "venn"],
    5: ["cover", "hear", "pick", "pinyin"],
    big: ["match", "day:1-3", "cando", "end"],
  },
  end: "Mỗi ngày đọc sách một lúc nhé. Hẹn gặp lại ở bài 5!",
});
