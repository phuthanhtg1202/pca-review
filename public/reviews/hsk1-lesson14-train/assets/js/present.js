/* HSK 1 Lesson 14 on the class screen, one class session. Each part runs its own way:
   warm-up  the book's six pictures
   课文 1   words one by one, the train (what did you do?), the talk, verb + 了, split words table
   课文 2   the talk first, all words on a wall, 都, build it, swap the verb, write
   课文 3   words flash by, the talk with gaps, where 了 stands, roles
   练习     blanks, describe the pictures, pairs about last Saturday
   复习     match, the train ride, can-do */
PcaPresent.start({
  coverArt: () => "", me: "tian", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M10 6h28q6 0 6 6v20q0 6-6 6H10q-6 0-6-6V12q0-6 6-6z"/><path class="p" d="M10 13h11v11H10zM27 13h11v11H27z"/><path class="l" d="M12 38l-6 7M36 38l6 7" fill="none" stroke-width="4" stroke-linecap="round"/></svg>',
  covers: { 1: { zh: "在火车上", title: "Trên tàu bạn làm gì?", say: "在火车上" }, 2: { zh: "我们都会写了", title: "Cô hỏi cả lớp", say: "我们都会写了" }, 3: { zh: "他们都忙了", title: "Các con sắp đi học", say: "他们都忙了" }, 4: { zh: "你做什么了？", title: "Kể cuối tuần của bạn", say: "你做什么了？" }, big: { zh: "火车开了！", title: "Chuyến tàu sáu ga", sub: "Ôn cả bài 14", say: "火车开了！" } },
  plan: { 1: [["看了", "Kể việc đã làm trên tàu"], ["都会写", "Nói cả lớp đều biết viết"], ["上学后", "Chuyện các con đi học"], ["做什么了？", "Kể thứ Bảy của bạn"]] },
  warm: { 1: [["assets/img/w-kanjian.webp", "看见", "nhìn thấy"], ["assets/img/w-hanzi.webp", "汉字", "chữ Hán"], ["assets/img/w-ting.webp", "听", "nghe"], ["assets/img/w-shuohua.webp", "说话", "nói chuyện"], ["assets/img/w-xiaoxuesheng.webp", "小学生", "học sinh tiểu học"], ["assets/img/w-huoche.webp", "火车", "tàu hỏa"]] },
  kinds: {
    /* the whole train on screen: one question, then window after window */
    train(_, { add, K }) { const U = PCA_UNIT, Q = [[0, 0], [1, 0], [2, 1], [4, 0], [5, 1]]; add("Trên tàu", Q.length * 2, (f) => { const [i, n] = Q[f >> 1], on = f % 2; return `<article class="s-train"><p class="big">${K.rich(on ? U.train[i][n ? "no" : "yes"] : "你在火车上做什么了？")}</p>${U.trainSvg(i, on && !!n)}</article>`; }, (f) => { const [i, n] = Q[f >> 1]; return f % 2 ? U.train[i][n ? "no" : "yes"] : "你在火车上做什么了？"; }); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:reveal", "train", "dialogue", "structure:1", "table:2"],
    2: ["cover", "dialogue", "wall", "structure:1", "build:1", "chain:1", "write"],
    3: ["cover", "wall", "flash", "cloze", "structure:1", "roles"],
    4: ["cover", "fill", "look", "pair"],
    big: ["match", "day:3-6", "cando", "end"],
  },
  end: "Hôm nay bạn đã làm gì? Kể một câu có 了 nhé. Hẹn gặp lại ở bài 15!",
});
