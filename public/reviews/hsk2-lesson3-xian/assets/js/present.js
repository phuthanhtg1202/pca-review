/* HSK 2 Lesson 3 on the class screen, one class session. Each part runs its own way:
   课文 1  the talk first, words after, results to read aloud, build
   课文 2  words listened to, the talk with gaps, the clay army doubles its verbs
   课文 3  six words on the wall and as quick cards, play the parts, 看了看
   课文 4  the phone call as one page, blanks, pictures, pairs, writing
   复习    hidden pictures, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "yixue", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M8 24Q6 6 24 6q3-7 9-4 4 3 0 8 9 5 7 16-2 18-16 20Q10 44 8 24z"/><path class="p" d="M12 24q2-9 12-9t12 9q-1 14-12 17-11-3-12-17z"/><path d="M17 25h4M27 25h4M20 34q4-3 8 0" stroke="#2a120a" stroke-width="2.500" fill="none" stroke-linecap="round"/></svg>',
  covers: { 1: { zh: "菜都做好了", title: "Xong hay chưa?", say: "菜都做好了" }, 2: { zh: "再想一想", title: "Nghĩ thêm xem đi đâu", say: "再想一想" }, 3: { zh: "去西安", title: "Đi Tây An thì sao?", say: "去西安" }, 4: { zh: "他每天都很累", title: "Ngày nào cũng mệt", say: "他每天都很累" }, big: { zh: "一起去西安！", title: "Cả lớp cùng đi Tây An", sub: "Ôn cả bài 3", say: "一起去西安！" } },
  plan: { 1: [["菜都做好了", "Nói kết quả: 做完, 做好, 来晚"], ["再想一想", "Lặp động từ cho câu nhẹ hơn"], ["去西安", "Kể đã xem qua: 看了看"], ["每天都很累", "Nghe một cuộc điện thoại kể chuyện"]] },
  warm: { 1: [["assets/img/w-xi.webp", "洗", "rửa, giặt"], ["assets/img/w-lei.webp", "累", "mệt"], ["assets/img/w-na.webp", "拿", "cầm, lấy"], ["assets/img/w-bucuo.webp", "不错", "khá tốt"]] },
  kinds: {
    army(_, { add, K }) { const V = PCA_UNIT.verbs, T = V.slice(0, 3).flatMap((v) => v[2]); add("Xếp hàng động từ", T.length, (f) => `<article class="s-army"><div class="hd"><p class="z">${K.rich(T[f][1])}</p><p class="v">${T[f][2]}</p></div><div class="st">${PCA_UNIT.army(T[f][0])}</div></article>`, (f) => T[f][1]); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "words:reveal", "structure:1", "table:1", "build:1"],
    2: ["cover", "words:listen", "cloze", "army", "structure:1", "chain:1"],
    3: ["cover", "words:act", "roles", "structure:1", "flash"],
    4: ["cover", "passage", "wall", "fill", "look", "pair", "write"],
    big: ["match", "day:1-5", "cando", "end"],
  },
  end: "Hôm nay cả lớp đã chốt chuyến đi Tây An. Hẹn gặp ở bài 4!",
});
