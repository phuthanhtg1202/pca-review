/* YCT 3 Lesson 4 on the class screen, one class session for children (about 46 slides).
   读一读 1    three words, the call to the hospital, 我找…, change the person, write
   读一读 2    three words acted, the call to school, …在吗, 可以问您吗, build, pairs, write
   打电话      join the halves, the call game, the rhyme in two verses
   找一找      what are you looking for
   练一练      the book's test
   复习        match, two stops, two questions, can-do keys */
PcaPresent.start({
  me: "yueyue", endSay: "老师，再见！同学们，再见！", endImage: "assets/img/hero.webp", mapTitle: "Tám phím bấm", coverArt: () => "",
  badge: '<svg class="flower" viewBox="0 0 44 44" aria-hidden="true"><rect class="st" x="3" y="3" width="38" height="38" rx="13"/><path fill="#fff" d="M14 12l5-1 3 6-3 3c1 3 3 5 6 6l3-3 6 3-1 5c-1 2-3 2-5 2-8-1-14-7-16-15-1-2 0-5 2-6z"/></svg>',
  covers: { 1: { zh: "喂，您好！", title: "Cháu tìm mẹ cháu ạ" }, 2: { zh: "张老师在吗？", title: "Thầy Trương có ở đó không ạ?" }, 3: { zh: "喂喂喂！", title: "Gọi điện nào!" }, 4: { zh: "你找什么？", title: "Tìm đồ giấu trong tranh" }, 5: { zh: "练一练", title: "Làm bài trong sách nào!" }, big: { zh: "喂，您好！", title: "Gọi thêm một cuộc cuối", sub: "Ôn cả bài 4", say: "喂，您好！" } },
  plan: { 1: [["喂，您好", "Nhấc máy và chào lễ phép"], ["我找…", "Nói mình tìm ai"], ["在吗", "Hỏi có ai ở đó không"], ["问问题", "Xin phép hỏi một câu"], ["你找什么", "Chơi tìm đồ"]] },
  kinds: YCT.kinds,
  flow: { 1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "build:1", "chain", "write"], 2: ["cover", "words:act", "dialogue", "structure:1", "structure:2", "build:2", "pair", "write"], 3: ["cover", "join", "game", "chant"], 4: ["cover", "say"], 5: ["cover", "listen", "read"], big: ["match", "day:2-4", "quiz:2", "cando", "end"] },
  end: "Gác máy thôi! Về nhà, gọi cho ông bà và chào bằng tiếng Trung nhé.",
});
