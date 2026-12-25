/* HSK 1 Lesson 11 on the class screen, one class session. Each part runs its own way:
   warm-up  the book's six pictures
   课文 1   words one by one, the talk, A 不 A questions, change the place, build it
   课文 2   all words on a wall, the talk with gaps, three ways to say "doing now", six windows
   课文 3   words by listening, the talk, 要, roles
   练习     describe the pictures, blanks, ask whether or not
   复习     match, light up the house, can-do */
PcaPresent.start({
  coverArt: () => "", me: "xiaoxue", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
  covers: { 1: { zh: "正在找呢", title: "Đang tìm quán ăn", say: "正在找呢" }, 2: { zh: "大学生", title: "Mình còn là sinh viên", say: "大学生" }, 3: { zh: "还在睡觉", title: "Em trai dậy chưa?", say: "还在睡觉" }, 4: { zh: "做什么呢？", title: "Bạn đang làm gì?", say: "做什么呢？" }, big: { zh: "你在做什么？", title: "Thắp đèn cho sáu nhà", sub: "Ôn cả bài 11", say: "你在做什么？" } },
  plan: { 1: [["正在找呢", "Hỏi khi nào, hỏi có hay không"], ["大学生", "Nói đang làm gì, học gì"], ["还在睡觉", "Kể ai muốn làm gì"], ["做什么呢？", "Hỏi bạn đang làm gì"]] },
  warm: { 1: [["assets/img/w-fandian.webp", "饭店", "nhà hàng"], ["assets/img/w-daxuesheng.webp", "大学生", "sinh viên"], ["assets/img/w-kaiche.webp", "开车", "lái xe"], ["assets/img/w-zhao.webp", "找", "tìm"], ["assets/img/w-wen.webp", "问", "hỏi"], ["assets/img/w-shuijiao.webp", "睡觉", "ngủ"]] },
  kinds: {
    /* a window lights up: what is this person doing? */
    win(_, { add, K }) { const U = PCA_UNIT, Q = [0, 1, 2, 4, 5, 7]; add("Đang làm gì?", Q.length * 2, (f) => { const r = U.rooms[Q[f >> 1]]; return `<article class="s-win"><div class="wn">${U.room(r[0])}</div><p class="big">${K.rich(f % 2 ? r[1] : "在做什么呢？")}</p></article>`; }, (f) => (f % 2 ? U.rooms[Q[f >> 1]][1] : "在做什么呢？")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:reveal", "dialogue", "structure:1", "chain", "build:1"],
    2: ["cover", "wall", "cloze", "structure:1", "table:1", "win"],
    3: ["cover", "words:listen", "dialogue", "structure:1", "roles"],
    4: ["cover", "look", "fill", "pair"],
    big: ["match", "day:4-6", "cando", "end"],
  },
  end: "Tối nay 8 giờ bạn đang làm gì? Nói một câu bằng tiếng Trung nhé. Hẹn gặp lại ở bài 12!",
});
