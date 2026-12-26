/* YCT 5 Lesson 15 on the class screen: the four tents, the word basket with 对, 和, 的, 都, 着, 更, six picture booths, the matching, the merry-go-round circle game, a look back at fourteen lessons, the certificate */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Vào hội chợ: bốn chiếc lều" }, 2: { title: "Giỏ từ: điền gì đây?" }, 3: { title: "Sáu gian tranh, sáu cấu trúc" }, 4: { title: "Nối câu rồi lên đu quay" }, big: { zh: "你真棒！", tone: "nǐ zhēn bàng", title: "Mười bốn bài, nhớ hết không?", sub: "Ôn cả sách YCT 5", say: "你真棒！" } },
  plan: { 1: [["分一分", "Mang từ vào lều"], ["词语篮", "Giỏ từ"], ["看图说话", "Sáu bức tranh"], ["玩一玩", "Vòng đu quay"], ["你真棒！", "Nhận giấy khen"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "tents"],
    2: ["cover", "basket", "structure:1", "structure:2", "write"],
    3: ["cover", "cards", "structure:1", "structure:2"],
    4: ["cover", "matchup", "circle"],
    big: ["match", "spin", "day:1-5", "lookback", "cando", "award", "end"],
  },
  end: "Chúc mừng! Bạn đã học xong cả sách YCT 5.",
});
