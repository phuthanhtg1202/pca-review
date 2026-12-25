/* YCT 3 Lesson 2 on the class screen, one class session for children (about 50 slides).
   读一读 1    act out the sports, the talk, 还喜欢, 太…了, change the sport, write
   读一读 2    four words out of a blur, the talk, 每天都, 一起…好吗, pairs, write
   玩一玩      join the halves, kick or hit, the rhyme
   小故事      two friends in six pictures, then tell it again
   练一练      the book's test
   复习        match, two stops, can-do medals */
PcaPresent.start({
  me: "xingxing", endSay: "太好了！同学们，再见！", endImage: "assets/img/hero.webp", mapTitle: "Ngày hội thể thao", coverArt: () => "",
  badge: '<svg class="flower" viewBox="0 0 40 60" aria-hidden="true"><path class="rib" d="M8 0h10l6 26-8 4zM32 0H22l-6 26 8 4z"/><circle class="st" cx="20" cy="42" r="16"/></svg>',
  covers: { 2: { title: "Cho tớ đá cùng nhé?" }, 3: { zh: "打篮球，踢足球", title: "Đánh hay đá?" }, 4: { zh: "两个朋友", title: "Truyện: Hai người bạn", say: "两个朋友" }, 5: { zh: "练一练", title: "Làm bài trong sách nào!" }, big: { zh: "你喜欢什么运动？", title: "Lên bục nhận huy chương", sub: "Ôn cả bài 2", say: "你喜欢什么运动？" } },
  plan: { 1: [["什么运动", "Mình thích môn thể thao nào"], ["一起踢", "Rủ bạn chơi cùng"], ["打、踢", "Bóng nào đánh, bóng nào đá"], ["两个朋友", "Truyện gấu trúc và mèo con"]] },
  kinds: YCT.kinds,
  flow: {
    1: ["cover", "plan", "words:act", "dialogue", "structure:1", "structure:2", "chain", "write"],
    2: ["cover", "words:reveal", "dialogue", "structure:1", "structure:2", "build:2", "pair", "write"],
    3: ["cover", "join", "game", "chant"],
    4: ["cover", "story"],
    5: ["cover", "listen", "read"],
    big: ["match", "day:3-5", "quiz:2", "cando", "end"],
  },
  end: "Đội mình đã lên bục! Ngày nào cũng vận động nhé. Hẹn gặp ở bài 3!",
});
