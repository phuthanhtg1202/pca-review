/* YCT 3 Lesson 7 on the class screen: the presents first, the plan for mum's cake, the party, four Chinese birthday customs, the song and the pair work, the book's test */
PcaYct.show({
  endSay: "祝你每天快乐！", covers: { 1: { title: "Tặng mẹ quà gì bây giờ?" }, 2: { title: "Mẹ có thích món quà không?" }, 3: { title: "Ở Trung Quốc mừng sinh nhật thế nào?" }, 4: { title: "Cả lớp cùng hát nào!" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "生日快乐！", tone: "shēng rì kuài lè", title: "Cả lớp đã biết chúc mừng sinh nhật chưa?", sub: "Ôn cả bài 7", say: "生日快乐！" } },
  plan: { 1: [["我们给妈妈做一个蛋糕吧。", "Rủ nhau làm bánh cho mẹ"], ["这是我们送您的花。", "Tặng quà và chúc mừng"], ["长寿面", "Phong tục sinh nhật Trung Quốc"], ["生日快乐歌", "Bài hát và rủ bạn chơi"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2"],
    2: ["cover", "dialogue", "words:listen", "structure:1", "structure:2", "gifts", "maker", "game"],
    3: ["cover", "words:reveal", "matchup", "maker"],
    4: ["cover", "song", "cards"],
    5: ["cover", "test"],
    big: ["match", "cando", "end"],
  },
  end: "Bữa tiệc vui quá! Hẹn gặp lại ở bài 8!",
});
