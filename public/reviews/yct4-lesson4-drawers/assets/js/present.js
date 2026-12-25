/* YCT 4 Lesson 4 on the class screen: a phone call, a pill nobody wants, a song to jump to, the hen doctor, the test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Mẹ gọi cho cô giáo" }, 2: { title: "Thuốc đắng quá!" }, 3: { title: "Đứng dậy, chạy nào!" }, 4: { title: "Bệnh nhân bí ẩn" }, 5: { title: "Tám ca khám cuối" }, big: { zh: "身体好！", tone: "shēn tǐ hǎo", title: "Khỏe lại rồi!", sub: "Ôn cả bài 4", say: "身体好！" } },
  plan: { 1: [["我感冒了", "Nói mình bị ốm, đau ở đâu"], ["吃一点儿药", "Nói một ít"], ["吃药了没有？", "Hỏi làm chưa"], ["身体好", "Bài hát chạy nhảy"], ["狐狸生病了吗？", "Truyện bác sĩ Gà"]] },
  flow: {
    1: ["cover", "plan", "words", "dialogue", "structure:1", "cabinet", "structure:2"],
    2: ["cover", "words:reveal", "dialogue", "structure:1", "structure:2", "matchup", "cards", "cold", "maker"],
    3: ["cover", "song"],
    4: ["cover", "story"],
    5: ["cover", "test"],
    big: ["match", "day:2-3", "cando", "end"],
  },
  end: "Hết giờ khám bệnh. Tối nay nhớ ngủ sớm và uống đủ nước nhé!",
});
