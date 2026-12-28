/* YCT 6 Lesson 11 on the class screen: bargaining for a plate, the bingo card, David's old bicycle, the class swap market and the vote for the bravest, the snake with feet, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Đổi mũ lấy đĩa, chịu không?" }, 2: { title: "Hai tiếng là biết đi xe!" }, 3: { title: "Lớp mình mở chợ nào!" }, 4: { zh: "画蛇添足", say: "画蛇添足", title: "Rắn mà có chân ư?" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "我们换吧！", tone: "wǒ men huàn ba", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 11", say: "我们换吧！" } },
  plan: { 1: [["我用帽子换你的盘子。", "Đổi đồ với bạn"], ["多便宜啊！", "Khen và chê khi đi chợ"], ["花了两个小时就学会了", "Tốn bao nhiêu tiền, bao nhiêu thời gian"], ["我敢……", "Chọn bạn dũng cảm nhất"], ["画蛇添足", "Truyện và bài kiểm tra"]] },
  flow: {
    1: ["cover", "plan", "words:listen", "dialogue", "structure:1", "structure:2", "bingo", "write"],
    2: ["cover", "words:act", "dialogue", "structure:1", "structure:2", "maker", "write"],
    3: ["cover", "matchup", "swap", "brave"],
    4: ["cover", "story", "game"],
    5: ["cover", "test", "gaps", "chars"],
    big: ["match", "day:1-3", "cando", "end"],
  },
  end: "Về nhà tìm một món đồ mình không dùng nữa, rồi hỏi anh chị em: 我用……换你的……，可以吗？ Hẹn gặp lại ở bài 12!",
});
