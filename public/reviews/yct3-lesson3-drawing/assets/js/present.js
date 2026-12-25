/* YCT 3 Lesson 3 on the class screen, one class session for children (about 50 slides).
   读一读 1    four words out of a blur, the talk, 在…呢, 让我看看, build, write
   读一读 2    the words acted out, the short talk, 呢 alone, what is grandma doing, pairs
   玩一玩      join picture and request, the twelve alibis, the cake case
   小故事      grandpa and grandma in four pictures, tell it again
   练一练      the book's test
   复习        match, two stops, two questions, can-do blobs */
PcaPresent.start({
  me: "yueyue", endSay: "今天的画儿真漂亮！再见！", endImage: "assets/img/hero.webp", mapTitle: "Một buổi ở xưởng vẽ", coverArt: () => "",
  badge: '<svg class="flower" viewBox="0 0 60 56" aria-hidden="true"><path class="st" d="M29 3c9-3 15 4 20 8 6 5 9 12 6 19-2 6 1 10-5 15-6 6-14 3-20 6-7 3-15 2-20-4-5-5-2-11-5-17-3-7 1-14 7-17 6-4 9-7 17-10z"/></svg>',
  covers: { 2: { zh: "爷爷唱歌，奶奶跳舞", title: "Ông hát, bà múa" }, 3: { zh: "谁吃了蛋糕？", title: "Phá án: ai ăn bánh kem?", say: "昨天八点，你在做什么呢？" }, 4: { zh: "爷爷和奶奶", title: "Truyện: Ông và bà", say: "奶奶喜欢太阳，" }, 5: { zh: "练一练", title: "Làm bài trong sách nào!" }, big: { zh: "你在做什么呢？", title: "Triển lãm tranh cuối buổi", sub: "Ôn cả bài 3", say: "你在做什么呢？" } },
  plan: { 1: [["在…呢", "Nói đang làm gì"], ["让我看看", "Xin xem một chút"], ["爷爷、奶奶", "Ông bà đang làm gì"], ["谁吃了蛋糕", "Làm thám tử phá án"], ["小故事", "Truyện ông và bà"]] },
  kinds: YCT.kinds,
  flow: { 1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "build:1", "structure:2", "write"], 2: ["cover", "words:act", "dialogue", "structure:1", "chain", "pair", "write"], 3: ["cover", "join", "say", "game"], 4: ["cover", "story"], 5: ["cover", "listen", "read"], big: ["match", "day:2-4", "quiz:2", "cando", "end"] },
  end: "Rửa cọ, treo tranh lên tường. Hẹn gặp lại ở bài 4!",
});
