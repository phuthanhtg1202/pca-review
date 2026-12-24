/* HSK 2 Lesson 2 on the class screen, one class session. Each part runs its own way:
   课文 1  words come in one by one, the talk, 还是……吧, a sentence to build
   课文 2  sound first, the talk, big numbers to read with 多
   课文 3  act the two words, play the parts, 的, say what this is
   课文 4  the message on one page, a sentence to put in order, blanks, pictures, pairs
   复习    four reasons on the road, wheel, teams, can-do */
PcaPresent.start({
  coverArt: () => "", me: "anni", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M4 34V25q0-4 4-5l5-1 6-8q1-2 4-2h9q3 0 5 2l6 8q3 1 3 5v10z"/><path class="p" d="M17 19l4-6h4v6zM28 13h4l5 6h-9zM8 24h34v4H8z"/><circle cx="14" cy="35" r="5" fill="#0b2140"/><circle cx="36" cy="35" r="5" fill="#0b2140"/></svg>',
  covers: { 1: { zh: "还是打车吧", title: "Đi bằng gì thì hơn?", say: "还是打车吧" }, 2: { zh: "四万多名学生", title: "Hơn bao nhiêu người?", say: "四万多名学生" }, 3: { zh: "电影票", title: "Vé phim họ bán", say: "电影票" }, 4: { zh: "北京大学", title: "Tin nhắn từ cổng trường", say: "北京大学" }, big: { zh: "上车！", title: "Lên xe, ôn cả bài", sub: "Ôn cả bài 2", say: "上车！" } },
  plan: { 1: [["还是打车吧", "Chọn cách tốt hơn bằng 还是……吧"], ["四万多名学生", "Nói số ước chừng bằng 多"], ["电影票", "Tả một thứ bằng cả một câu ngắn"], ["北京大学", "Đọc tin nhắn về một ngôi trường"]] },
  warm: { 1: [["assets/img/w-piao.webp", "票", "vé"], ["assets/img/w-jiaoshi.webp", "教室", "phòng học"], ["assets/img/w-dache.webp", "打车", "bắt taxi"], ["assets/img/w-gongjiaoche.webp", "公交车", "xe buýt"]] },
  kinds: {
    ways(_, { add, K }) { const W = PCA_UNIT.ways; add("Đi thế nào?", W.length * 2, (f) => { const w = W[f >> 1], on = f % 2; return `<article class="s-road"><p class="q">${K.rich(w[0])}</p><p class="an">${on ? K.rich(w[2]) : K.rich("我们还是……吧。")}</p>${PCA_UNIT.road(w[4], on ? 690 : -260)}</article>`; }, (f) => W[f >> 1][f % 2 ? 2 : 0]); },
    nums(_, { add, K }) { const N = PCA_UNIT.nums; add("Hơn bao nhiêu?", N.length * 2, (f) => { const n = N[f >> 1]; return `<article class="s-num"><p class="big-n">${n[0]}<sup>+</sup></p><p class="z">${f % 2 ? K.rich(n[1]) : "?"}</p><p class="v">${n[2]}</p></article>`; }, (f) => (f % 2 ? N[f >> 1][1] : "")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:reveal", "dialogue", "structure:1", "build:1"],
    2: ["cover", "words:listen", "dialogue", "nums", "structure:1"],
    3: ["cover", "words:act", "roles", "structure:1", "chain:1", "write"],
    4: ["cover", "passage", "order:2", "fill", "look", "pair"],
    big: ["ways", "spin", "day:3-6", "cando", "end"],
  },
  end: "Hôm nay cả lớp đã đi từ khách sạn đến Bắc Đại. Hẹn gặp ở bài 3!",
});
