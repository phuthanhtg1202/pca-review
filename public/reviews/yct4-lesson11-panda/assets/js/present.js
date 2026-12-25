/* YCT 4 Lesson 11 on the class screen: the white skirt and black trousers, Pangpang's growth chart, the little sister chant, black and white, the moon's dresses, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Hôm nay bạn mặc gì?" }, 2: { title: "Bàn Bàn lớn nhanh thế nào?" }, 3: { zh: "妹妹长大了", tone: "mèi mei zhǎng dà le", say: "我的妹妹长大了。", title: "Em gái lớn rồi!" }, 4: { title: "Mặt Trăng mặc váy gì?" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "它长得很快", tone: "tā zhǎng de hěn kuài", title: "Lớn nhanh như Bàn Bàn!", sub: "Ôn cả bài 11", say: "它长得很快。" } },
  plan: { 1: [["哪件衣服？", "Chọn quần áo với 件 và 条"], ["为什么？因为……", "Hỏi và nói lý do"], ["长得很快", "Lớn thế nào"], ["妹妹长大了", "Bài vè"], ["月亮的裙子", "Truyện chiếc váy của Mặt Trăng"]] },
  flow: {
    1: ["cover", "plan", "words", "dialogue", "structure:1", "maker", "structure:2"],
    2: ["cover", "passage", "words:reveal", "structure:1", "grow", "structure:2", "write"],
    3: ["cover", "song", "game", "cards"],
    4: ["cover", "story", "maker"],
    5: ["cover", "test"],
    big: ["match", "day:2-3", "cando", "end"],
  },
  end: "Bàn Bàn chào tạm biệt. Chỉ còn bài ôn tập nữa là hết sách!",
});
