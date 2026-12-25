/* YCT 3 Lesson 10 on the class screen: four tigers at the start, who came first, half sentences and the guessing game, the chant of the two tigers, the three tigers' race, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", teams: ["Đội Hổ", "Đội Gấu trúc"],
  covers: { 1: { title: "Con hổ nào chạy nhanh nhất?" }, 2: { title: "Ai về nhất thế?" }, 3: { title: "Nối câu, đoán từ!" }, 4: { title: "Hai chú hổ thật lạ!" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "跑得快！", tone: "pǎo de kuài", title: "Cả lớp cùng về đích!", sub: "Ôn cả bài 10", say: "老虎跑得很快。" } },
  plan: { 1: [["谁跑得快？", "Hỏi ai chạy nhanh"], ["胖的第一。", "Nói con nào về nhất"], ["但是", "Nối câu và đoán từ"], ["两只老虎", "Bài vè và truyện ba chú hổ"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "race", "write"],
    2: ["cover", "words:listen", "dialogue", "structure:1", "structure:2", "maker", "write"],
    3: ["cover", "matchup", "structure:1", "game", "guess"],
    4: ["cover", "words:act", "song", "story", "write"],
    5: ["cover", "test"],
    big: ["match", "cando", "end"],
  },
  end: "Về nhà thi chạy với bạn nhé! Hẹn gặp lại ở bài 11!",
});
