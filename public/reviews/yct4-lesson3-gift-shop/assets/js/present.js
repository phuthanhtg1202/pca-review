/* YCT 4 Lesson 3 on the class screen: when the shop opens, the tiger mugs that are sold out, the opposite cards, telling about the shop, the monkey and the door, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Mấy giờ cửa hàng mở cửa?" }, 2: { zh: "卖完了！", tone: "mài wán le", say: "老虎杯子都卖完了。", title: "Cốc con hổ đâu rồi?" }, 3: { title: "Mở và đóng, mua và bán" }, 4: { title: "Sao cửa không đóng được?" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "几点开门？", tone: "jǐ diǎn kāi mén", title: "Đi một vòng phố mua sắm!", sub: "Ôn cả bài 3", say: "商店几点开门？" } },
  plan: { 1: [["几点开门？", "Hỏi giờ mở cửa"], ["卖完了", "Bán hết rồi"], ["开，关", "Cặp ngược nghĩa và kể về cửa hàng"], ["关不上", "Truyện khỉ con và cánh cửa"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "words:act", "dialogue", "structure:2", "clock", "game"],
    2: ["cover", "words:reveal", "dialogue", "structure:2", "pair"],
    3: ["cover", "opposite", "sayshop", "write"],
    4: ["cover", "words", "story"],
    5: ["cover", "test"],
    big: ["flash", "match", "day:0-2", "cando", "end"],
  },
  end: "Cửa hàng đóng cửa rồi! Hẹn gặp lại ở bài 4!",
});
