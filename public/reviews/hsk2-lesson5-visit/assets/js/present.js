/* HSK 2 Lesson 5 on the class screen, one class session. Each part runs its own way:
   课文 1  the talk first, eight words on the wall, the house: 来 or 去, act them
   课文 2  words by ear, the talk, where the place word goes, writing
   课文 3  two words, the talk, 都……了, hurry someone
   课文 4  the message as one page, blanks, pictures, role play, writing
   复习    teams, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "jiayue", teams: ["Đội trên lầu", "Đội dưới nhà"], endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
  covers: { 1: { zh: "快下来吧！", title: "Lên hay xuống, 来 hay 去?", say: "快下来吧！" }, 2: { zh: "快进来！", title: "Khách đến nhà", say: "快进来！" }, 3: { zh: "都十二点了", title: "Đến giờ ăn cơm", say: "都十二点了" }, 4: { zh: "走回酒店", title: "Tin nhắn gửi Lý Văn", say: "走回酒店" }, big: { zh: "别客气！", title: "Cứ tự nhiên, ôn cả bài", sub: "Ôn cả bài 5", say: "别客气！" } },
  plan: { 1: [["快下来吧！", "来 về phía mình, 去 ra xa mình"], ["快进来！", "Mời khách, giới thiệu, tặng quà"], ["都十二点了", "Giục nhau bằng 都……了"], ["走回酒店", "Đọc tin nhắn kể chuyện đi làm khách"]] },
  warm: { 1: [["assets/img/w-liwu.webp", "礼物", "quà"], ["assets/img/w-nainai.webp", "奶奶", "bà nội"], ["assets/img/w-jiudian.webp", "酒店", "khách sạn"], ["assets/img/w-yeye.webp", "爷爷", "ông nội"]] },
  kinds: {
    house(_, { add, K }) { const U = PCA_UNIT, T = [[1, 0], [0, 0], [1, 2], [2, 0], [0, 1], [2, 1]]; add("来 hay 去?", T.length * 2, (f) => { const [s, c] = T[f >> 1], x = U.spots[s][1][c]; return `<article class="s-house">${U.house(s, c)}<div class="tx"><p class="ask">Nhìn tranh, gọi bạn:</p><p class="z">${f % 2 ? K.rich(U.call(x[0])) : K.rich(`你${x[0][0]}……吧！`)}</p><p class="v">${f % 2 ? x[1] : "来 hay 去?"}</p></div></article>`; }, (f) => { const [s, c] = T[f >> 1]; return f % 2 ? U.call(U.spots[s][1][c][0]) : ""; }); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "wall", "house", "structure:1", "build:1"],
    2: ["cover", "words:listen", "dialogue", "structure:1", "write"],
    3: ["cover", "words:reveal", "dialogue", "structure:1", "chain:1"],
    4: ["cover", "passage", "words:act", "fill", "look", "pair"],
    big: ["teams", "day:1-5", "cando", "end"],
  },
  end: "Hôm nay cả lớp đã đi làm khách, tặng quà và ăn cơm. Hẹn gặp ở bài 6!",
});
