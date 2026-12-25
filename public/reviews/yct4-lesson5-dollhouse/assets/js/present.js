/* YCT 4 Lesson 5 on the class screen: the dog's bath, the missing fish, a survey, the dinner chant, the test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Cốc cốc, vào được không?" }, 2: { title: "Ai ăn mất cá?" }, 3: { title: "Nhà báo nhí đi hỏi" }, 4: { title: "Đọc vè bên mâm cơm" }, 5: { title: "Làm bài rồi ăn cơm" }, big: { zh: "把门关上！", tone: "bǎ mén guān shang", title: "Đóng cửa, chào cả nhà!", sub: "Ôn cả bài 5", say: "把门关上。" } },
  plan: { 1: [["把门关上", "Nhờ làm một việc"], ["在给它洗澡", "Đang làm gì cho ai"], ["小猫把鱼吃了", "Kể ai ăn mất gì"], ["最爱吃什么", "Hỏi cả nhà thích gì"], ["谁知道？", "Bài vè bữa cơm"]] },
  flow: {
    1: ["cover", "plan", "words", "dialogue", "structure:1", "house", "structure:2"],
    2: ["cover", "words:reveal", "dialogue", "structure:1", "game", "maker"],
    3: ["cover", "survey", "write"],
    4: ["cover", "song"],
    5: ["cover", "test"],
    big: ["match", "day:2-3", "cando", "end"],
  },
  end: "Về nhà hỏi bố mẹ thích ăn gì nhất, mai kể cho cả lớp nghe nhé!",
});
