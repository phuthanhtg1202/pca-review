/* YCT 3 Lesson 5 on the class screen, one class session for children (about 46 slides).
   读一读 1    act out the words, the talk, 饿了, 最爱, change the dish, write
   读一读 2    words out of a blur, the talk, 再…, 不…了, build, pairs, write
   说一说      the survey, the rhyme for girls and boys
   大富翁      the food board, two teams
   练一练      the book's test
   复习        match, two stops, two questions, can-do steamers */
PcaPresent.start({
  me: "mingming", endSay: "我们都吃饱了！再见！", endImage: "assets/img/hero.webp", mapTitle: "Quán há cảo của bà", coverArt: () => "",
  badge: '<svg class="flower" viewBox="0 0 64 56" aria-hidden="true"><path class="jz" d="M10 28c1-9 13-9 14 0M25 27c1-10 15-10 16 0M41 28c1-9 13-9 14 0"/><rect class="st" x="5" y="26" width="54" height="24" rx="5"/><path class="wv" d="M6 34h52M6 42h52"/></svg>',
  covers: { 1: { title: "Cháu thích ăn há cảo nhất", say: "我最爱吃奶奶做的饺子。" }, 2: { zh: "再吃几个。", title: "Ăn thêm mấy cái nữa đi!" }, 3: { zh: "我最爱吃……", title: "Bạn thích món nào nhất?" }, 4: { zh: "吃饱了吗？", title: "Bàn cờ đồ ăn" }, 5: { zh: "练一练", title: "Làm bài trong sách nào!" }, big: { zh: "吃饱了！", title: "Tráng miệng", sub: "Ôn cả bài 5", say: "我吃饱了。" } },
  plan: { 1: [["饿、饱", "Nói đói rồi, no rồi"], ["最爱吃", "Kể món mình thích nhất"], ["再吃几个", "Mời ăn thêm"], ["大富翁", "Chơi bàn cờ đồ ăn"]] },
  kinds: YCT.kinds,
  flow: { 1: ["cover", "plan", "words:act", "dialogue", "structure:1", "structure:2", "chain", "write"], 2: ["cover", "words:reveal", "dialogue", "structure:1", "build:1", "structure:2", "pair", "write"], 3: ["cover", "say", "chant"], 4: ["cover", "game"], 5: ["cover", "listen", "read"], big: ["match", "day:3-5", "quiz:2", "cando", "end"] },
  end: "Dọn bát đĩa giúp bà nhé! Tối nay thử nói 我最爱吃… với bố mẹ xem.",
});
