/* YCT 4 Lesson 3 on the class screen: opening hours, tiger mugs, a shop to talk about, the monkey's door, the test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Mấy giờ mở cửa?" }, 2: { title: "Hổ hay mèo đây?" }, 3: { title: "Vào cửa hàng nào!" }, 4: { title: "Cái gì kẹt ở cửa?" }, 5: { title: "Làm bài rồi đóng cửa!" }, big: { zh: "关门了！", tone: "guān mén le", title: "Dạo phố lần cuối!", sub: "Ôn cả bài 3", say: "关门了！" } },
  plan: { 1: [["几点开门？", "Hỏi giờ mở cửa, đóng cửa"], ["八点半就开门", "Nói sớm thế với 就"], ["卖完了", "Nói bán hết rồi"], ["门怎么关不上呢？", "Truyện chú khỉ con"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "words", "dialogue", "structure:1", "street", "structure:2"],
    2: ["cover", "words:reveal", "dialogue", "structure:1", "write"],
    3: ["cover", "shopsay", "opposites", "cards", "game"],
    4: ["cover", "story"],
    5: ["cover", "test"],
    big: ["match", "day:2-3", "cando", "end"],
  },
  end: "Cả phố đóng cửa rồi. Về nhà hỏi xem cửa hàng gần nhà mở lúc mấy giờ nhé!",
});
