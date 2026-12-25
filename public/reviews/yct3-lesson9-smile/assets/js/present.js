/* YCT 3 Lesson 9 on the class screen: a boy who cries, what is lost, looking together, the room to search, Let's match, opposites, the panda chant, the lost little brother, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Ai đang khóc thế?" }, 2: { title: "Cùng tìm nào!" }, 3: { title: "Khóc thì ngược lại là gì?" }, 4: { zh: "找到了！", tone: "zhǎo dào le", say: "找到了，找到了！", title: "Đứng dậy đọc vè nào!" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "笑一笑！", tone: "xiào yi xiào", title: "Cười lên rồi chơi thôi!", sub: "Ôn cả bài 9", say: "笑一笑！" } },
  plan: { 1: [["你怎么哭了？", "Hỏi vì sao bạn khóc"], ["找到了！", "Nói đã tìm thấy"], ["反义词", "Từ ngược nghĩa"], ["小熊猫", "Bài vè và truyện"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "words:act", "dialogue", "structure:1"],
    2: ["cover", "words", "dialogue", "structure:1", "search", "write"],
    3: ["cover", "matchup", "game", "opposite"],
    4: ["cover", "song", "words:reveal", "story"],
    5: ["cover", "test"],
    big: ["teams", "day:1-4", "cando", "end"],
  },
  end: "Về nhà kể cho bố mẹ nghe truyện gấu trúc tìm em trai nhé. Hẹn gặp lại ở bài 10!",
});
