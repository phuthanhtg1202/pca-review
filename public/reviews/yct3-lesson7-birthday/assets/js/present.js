/* YCT 3 Lesson 7 on the class screen, one class session for children (about 48 slides).
   读一读 1    five words out of a blur, the secret talk, …吧, 但是, build, write
   读一读 2    four words acted, the surprise, 送, who gets a present, pairs, write
   唱一唱      the birthday song, the present table
   中国生日    four customs one by one, then compare with 但是
   练一练      the book's test
   复习        match, two stops, two questions, can-do candles */
(() => {
  /* a custom on its own slide: picture first, then what it is */
  const custom = (_, { ch, add, K }) => ch.L.culture.items.forEach((c, i, all) => add(c.vi, 2, (f) => `<article class="duo"><figure class="pic"><img src="${c.image}" alt=""></figure><div class="txt"><p class="n">${i + 1}/${all.length}</p>${f ? `<p class="cu-zh">${K.rich(c.zh)}</p><h2>${K.esc(c.vi)}</h2><p class="cu-t">${K.rich(c.text)}</p>` : '<p class="ask">Đây là gì nhỉ? Đoán xem!</p>'}</div></article>`, (f) => (f ? c.zh : "")));
  PcaPresent.start({
    me: "didi", endSay: "祝你每天快乐！再见！", endImage: "assets/img/hero.webp", mapTitle: "Tám cây nến", coverArt: () => "",
    badge: '<svg class="flower" viewBox="0 0 30 64" aria-hidden="true"><path class="fl" d="M15 1c6 7 8 11 8 15a8 8 0 0 1-16 0c0-4 3-8 8-15z"/><rect class="st" x="8" y="28" width="14" height="36" rx="3"/></svg>',
    covers: { 1: { zh: "做蛋糕吧！", title: "Mình làm bánh cho mẹ đi!" }, 2: { zh: "生日快乐！", title: "Mẹ ơi, chúc mừng sinh nhật!" }, 3: { zh: "祝你生日快乐！", title: "Hát mừng và gói quà" }, 4: { zh: "中国人过生日", title: "Sinh nhật ở Trung Quốc" }, 5: { zh: "练一练", title: "Làm bài trong sách nào!" }, big: { zh: "生日快乐！", title: "Thổi nến!", sub: "Ôn cả bài 7", say: "妈妈，生日快乐！" } },
    plan: { 1: [["…吧", "Rủ nhau làm bánh"], ["但是", "Nói “nhưng”"], ["送礼物", "Tặng quà, gói quà"], ["唱歌", "Hát mừng sinh nhật"], ["长寿面", "Sinh nhật ở Trung Quốc"]] },
    kinds: { ...YCT.kinds, custom },
    flow: { 1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "build:1", "structure:2", "write"], 2: ["cover", "words:act", "dialogue", "structure:1", "chain", "pair", "write"], 3: ["cover", "chant", "game"], 4: ["cover", "custom", "say"], 5: ["cover", "listen", "read"], big: ["match", "day:4-6", "quiz:2", "cando", "end"] },
    end: "Nhà mình ai sắp sinh nhật? Hát tặng người ấy bằng tiếng Trung nhé!",
  });
})();
