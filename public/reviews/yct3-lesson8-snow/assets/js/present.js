/* YCT 3 Lesson 8 on the class screen, one class session for children (about 48 slides).
   读一读 1    three words, the first snow, 下雪了, …吧？, look out of the window, write
   读一读 2    four words acted, the rain, 别…了, 出去 and 出来, build, pairs, write
   堆雪人      inside or outside, the snowman, the rhyme with moves
   小故事      Beijing in four seasons, tell it again
   练一练      the book's test
   复习        match, two stops, two questions, can-do snowflakes */
PcaPresent.start({
  me: "gege", endSay: "我们出去玩吧！再见！", endImage: "assets/img/hero.webp", mapTitle: "Tám bông tuyết", coverArt: () => "",
  badge: `<svg class="flower" viewBox="0 0 64 64" aria-hidden="true"><g class="st">${[0, 60, 120, 180, 240, 300].map((a) => `<path transform="rotate(${a} 32 32)" d="M32 32V6M32 14l-7-6M32 14l7-6M32 22l-6-5M32 22l6-5"/>`).join("")}</g></svg>`,
  covers: { 1: { zh: "下雪了！", title: "Tuyết rơi rồi!" }, 2: { zh: "别出去跑步了", title: "Đừng ra ngoài chạy nữa!" }, 3: { zh: "堆雪人", title: "Nặn người tuyết" }, 4: { zh: "北京", title: "Truyện: Bắc Kinh bốn mùa" }, 5: { zh: "练一练", title: "Làm bài trong sách nào!" }, big: { zh: "太阳出来了！", title: "Nắng lên, ôn bài", sub: "Ôn cả bài 8", say: "太阳出来了。" } },
  plan: { 1: [["下雪、下雨", "Tuyết rơi, mưa rơi"], ["…吧？", "Đoán"], ["别…了", "Khuyên bạn đừng làm gì"], ["堆雪人", "Nặn người tuyết"], ["北京", "Truyện bốn mùa"]] },
  kinds: YCT.kinds,
  flow: { 1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "build:2", "chain", "write"], 2: ["cover", "words:act", "dialogue", "structure:1", "build:1", "structure:2", "pair", "write"], 3: ["cover", "say", "game", "chant"], 4: ["cover", "story"], 5: ["cover", "listen", "read"], big: ["match", "day:3-5", "quiz:2", "cando", "end"] },
  end: "Hôm nay ngoài trời thế nào? Nhìn ra cửa sổ và nói bằng tiếng Trung nhé!",
});
