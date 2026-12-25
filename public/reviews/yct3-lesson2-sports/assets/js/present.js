/* YCT 3 Lesson 2 on the class screen: the sports wheel, the two talks at the pool and the school gate, the invitation maker, match and guess the sport, the chant and the two friends, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", teams: ["Đội Bóng rổ", "Đội Bóng đá"],
  covers: { 1: { title: "Lớp mình thích môn gì nhất?" }, 2: { title: "Cho tớ chơi cùng được không?" }, 3: { zh: "猜一猜", say: "猜一猜", title: "Nhìn động tác, đoán môn!" }, 4: { title: "Cả trường cùng cổ vũ!" }, 5: { title: "Về đích: làm bài trong sách" }, big: { zh: "太好了！", tone: "tài hǎo le", title: "Chặng cuối: ôn cả bài!", sub: "Ôn cả bài 2", say: "太好了！" } },
  plan: { 1: [["你喜欢什么运动？", "Hỏi môn thể thao bạn thích"], ["我和你们一起踢，好吗？", "Rủ bạn chơi cùng"], ["猜一猜", "Nối từ và đoán môn"], ["打打打，踢踢踢", "Vè và truyện hai người bạn"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "wheel", "words:act", "dialogue", "structure:1", "structure:2", "write"],
    2: ["cover", "words:reveal", "dialogue", "structure:1", "structure:2", "maker", "pair", "write"],
    3: ["cover", "matchup", "guess", "write"],
    4: ["cover", "song", "words:listen", "story", "write"],
    5: ["cover", "test"],
    big: ["spin", "day:0-3", "cando", "end"],
  },
  end: "Hết giờ thi đấu rồi! Hẹn gặp lại ở bài 3!",
});
