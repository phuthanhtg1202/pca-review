/* YCT 4 Lesson 11 on the class screen: dressing as a panda, Pangpang's first year, little sister, the moon's dresses, the test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Hôm nay em là gấu trúc" }, 2: { title: "Bé bằng cây bút, lớn bằng cái tủ" }, 3: { title: "Ai trong khung ảnh kia?" }, 4: { title: "Mặt trăng mở tủ váy" }, 5: { title: "Gấu ăn trúc, mình làm bài" }, big: { zh: "你长大了！", tone: "nǐ zhǎng dà le", title: "Bạn cũng lớn rồi!", sub: "Ôn cả bài 11", say: "它长得很快。" } },
  plan: { 1: [["穿哪件？", "Hỏi mặc chiếc nào"], ["胖胖", "Gấu trúc lớn nhanh"], ["zhǎng, cháng", "Chữ 长 hai cách đọc"], ["妹妹长大了", "Em gái lớn rồi"], ["月亮的裙子", "Truyện váy mặt trăng"]] },
  flow: {
    1: ["cover", "plan", "words", "dialogue", "structure:1", "maker"],
    2: ["cover", "words:reveal", "passage", "grow", "structure:1", "cards"],
    3: ["cover", "song", "zhang"],
    4: ["cover", "story", "dress"],
    5: ["cover", "test"],
    big: ["match", "day:2", "cando", "end"],
  },
  end: "Về nhà tìm một tấm ảnh lúc nhỏ và khoe: 我长大了！",
});
