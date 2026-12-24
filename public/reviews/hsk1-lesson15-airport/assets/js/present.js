/* HSK 1 Lesson 15 on the class screen, one class session. Each part runs its own way:
   warm-up  the book's six pictures
   课文 1   the talk first, two new words, 也 and 还, build it
   课文 2   words one by one, the ticket (where, how, when), the talk with gaps, years, swap the place
   课文 3   all words on a wall, the talk, how many hours, build it, write
   练习     blanks, describe the pictures, groups of three
   复习     match, the trip to Beijing, can-do, the end of the book */
PcaPresent.start({
  coverArt: () => "", me: "jiayue", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M3 27l4-3 9 4 9-7L10 9l6-2 20 8 5-4q5-3 5 1-1 4-6 7L18 37l-6 1z"/><path class="p" d="M8 44h32" fill="none" stroke-width="4" stroke-linecap="round"/></svg>',
  covers: { 1: { zh: "都好吃！", title: "Các bạn thích món nào?", say: "都好吃！" }, 2: { zh: "想去北京", title: "Năm nay muốn đi đâu?", say: "想去北京" }, 3: { zh: "机场见！", title: "Hẹn gặp ở sân bay", say: "机场见！" }, 4: { zh: "来我家吧！", title: "Mời bạn đến nhà", say: "来我家吧！" }, big: { zh: "去北京！", title: "Chuyến đi sáu chặng", sub: "Ôn cả bài 15", say: "去北京！" } },
  plan: { 1: [["都好吃", "Nói món mình thích, nối hai ý"], ["想去北京", "Kể chuyến đi năm ngoái, năm nay"], ["机场见！", "Hỏi bay mấy tiếng, hẹn người đón"], ["来我家吧", "Rủ bạn đến nhà nấu ăn"]] },
  warm: { 1: [["assets/img/w-haowanr.webp", "好玩儿", "vui"], ["assets/img/w-beijing.webp", "北京", "Bắc Kinh"], ["assets/img/w-zaofan.webp", "早饭", "bữa sáng"], ["assets/img/w-zao.webp", "早", "sớm"], ["assets/img/w-feiji.webp", "飞机", "máy bay"], ["assets/img/w-nanpengyou.webp", "男朋友", "bạn trai"]] },
  kinds: {
    /* a trip in four taps: where, how, when, the whole sentence */
    trip(_, { add, K }) { const U = PCA_UNIT, T = U.trip, P = [[0, 0, 0], [1, 1, 2]], line = (f) => { const [a, b, c] = P[f >> 2], k = f % 4; return k === 3 ? U.go(a, b, c) : ["你想去哪儿？", "坐什么去？", "几点到？"][k]; }; add("Tấm vé", 8, (f) => { const p = P[f >> 2]; return `<article class="s-tk"><div class="pic">${f % 4 === 3 ? U.scene(...p) : U.scene(p[0], 1 - p[1], 1)}</div><p class="big">${K.rich(line(f))}</p></article>`; }, line); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "words:reveal", "structure:1", "build:1"],
    2: ["cover", "words:reveal", "trip", "cloze", "table:1", "chain:1"],
    3: ["cover", "wall", "dialogue", "structure:1", "build:1", "write"],
    4: ["cover", "fill", "look", "pair"],
    big: ["match", "day:2-6", "cando", "end"],
  },
  end: "Cả lớp đã học xong mười lăm bài HSK 1. Giỏi lắm! Sang năm mình đi Bắc Kinh nhé?",
});
