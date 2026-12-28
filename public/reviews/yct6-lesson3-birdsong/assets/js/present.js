/* YCT 6 Lesson 3 on the class screen: waking dad up (acted first), the quiet campus at ten, the clocks and the running game,
   the silly sentences, the classroom, the story of the man and the rabbit, the book's test */
PcaYct.show({
  endSay: "小鸟正在唱歌。", covers: { 1: { zh: "快醒醒！", tone: "kuài xǐng xing", say: "快醒醒！", title: "Muộn mất rồi, bố ơi!" }, 2: { title: "Tiếng gì trên cây thế?" }, 3: { zh: "几点了？", tone: "jǐ diǎn le", say: "几点了？", title: "Chạy thôi, 12 giờ rồi!" }, 4: { title: "Thỏ có đến nữa không?" }, 5: { zh: "来得及", tone: "lái de jí", say: "来得及", title: "Làm bài trong sách nào!" }, big: { zh: "小鸟正在唱歌。", tone: "xiǎo niǎo zhèng zài chàng gē", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 3", say: "小鸟正在唱歌。" } },
  plan: { 1: [["快醒醒", "Gọi dậy, nói giờ, nói còn kịp"], ["正在", "Nói đang làm gì"], ["一边……一边……", "Làm hai việc cùng lúc"], ["守株待兔", "Nghe kể chuyện, đóng vai"], ["练一练", "Làm bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "words:act", "dialogue", "structure:1", "structure:2", "structure:3", "roles", "pair"],
    2: ["cover", "tower", "words:listen", "passage", "structure:1", "structure:2", "pair", "write"],
    3: ["cover", "clocks", "game", "silly", "room"],
    4: ["cover", "story", "tale"],
    5: ["cover", "hear3", "matchup", "chars"],
    big: ["match", "day:0-3", "cando", "end"],
  },
  end: "Về nhà kể chuyện 守株待兔 cho cả nhà nghe nhé. Hẹn gặp lại ở bài 4!",
});
