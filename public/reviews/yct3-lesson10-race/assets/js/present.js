/* YCT 3 Lesson 10 on the class screen, one class session for children (about 48 slides).
   读一读 1    four words out of a blur, the talk in the stand, 得, 这些, praise, write
   读一读 2    four words acted, the result, 胖的, 最, build, pairs, write
   跑一跑      join with 但是, the race, the tiger song
   小故事      three tigers and a pair of shoes, tell the ending
   练一练      the book's test
   复习        match, two stops, two questions, can-do paws */
PcaPresent.start({
  me: "monkey", endSay: "你们学得最快！再见！", endImage: "assets/img/hero.webp", mapTitle: "Tám làn chạy", coverArt: () => "",
  badge: '<svg class="flower" viewBox="0 0 60 56" aria-hidden="true"><path class="st" d="M30 26c9 0 17 9 17 17 0 7-6 9-10 8-4-1-10-1-14 0-4 1-10-1-10-8 0-8 8-17 17-17z"/><ellipse class="st" cx="10" cy="24" rx="6" ry="8"/><ellipse class="st" cx="23" cy="11" rx="6.4" ry="9"/><ellipse class="st" cx="38" cy="11" rx="6.4" ry="9"/><ellipse class="st" cx="50" cy="24" rx="6" ry="8"/></svg>',
  covers: { 1: { zh: "谁跑得快？", title: "Ai chạy nhanh?" }, 2: { zh: "胖的第一！", title: "Con béo về nhất!" }, 3: { zh: "两只老虎", title: "Vào đường đua" }, 4: { zh: "谁跑得最快？", title: "Truyện: Đôi giày máy bay" }, 5: { zh: "练一练", title: "Làm bài trong sách nào!" }, big: { zh: "谁第一？", title: "Vòng chạy cuối", sub: "Ôn cả bài 10", say: "谁第一？" } },
  plan: { 1: [["跑得快", "Nói ai làm gì thế nào"], ["这些、那些", "Những con này, những con kia"], ["第一、第三", "Nói thứ hạng"], ["两只老虎", "Hát và chạy đua"], ["小故事", "Truyện đôi giày máy bay"]] },
  kinds: YCT.kinds,
  flow: { 1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "build:1", "structure:2", "chain", "write"], 2: ["cover", "words:act", "dialogue", "structure:1", "structure:2", "pair", "write"], 3: ["cover", "join", "game", "chant"], 4: ["cover", "story"], 5: ["cover", "listen", "read"], big: ["match", "day:3-5", "quiz:2", "cando", "end"] },
  end: "Nhà bạn ai ăn nhanh nhất, ai dậy sớm nhất? Về nhà hỏi và kể lại nhé!",
});
