/* HSK 1 Lesson 4 on the class screen, one class session. Each part runs its own way:
   warm-up  guess the words of the family
   课文 1   the talk, words, 有 / 没有, numbers appear and the class calls them out
   课文 2   the whole family on one wall, the talk, 呢, 两 and 二, gaps in the talk
   课文 3   words by listening, the talk, 几岁 or 多大, roles, write
   练习     describe the photos, blanks, ask a neighbour
   复习     teams, frames on the wall, can-do */
PcaPresent.start({
  coverArt: () => "", me: "tongle", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
  covers: { 1: { zh: "多少？", title: "Cô Nhất Phi có bao nhiêu học sinh?", say: "多少" }, 2: { zh: "几口人？", title: "Nhà bạn có mấy người?", say: "你家有几口人？" }, 3: { zh: "几岁？", title: "Con trai mấy tuổi, con gái bao nhiêu tuổi?", say: "您儿子几岁？" }, 4: { zh: "我家", title: "Giờ kể về nhà mình", say: "我家有四口人。" }, big: { zh: "你呢？", title: "Nhà của cả lớp mình", sub: "Ôn cả bài 4", say: "你呢？" } },
  plan: { 1: [["多少", "Có, không có, và đếm số"], ["我家", "Nhà có mấy người, gồm những ai"], ["几岁", "Hỏi tuổi trẻ em và người lớn"], ["练习", "Kể về gia đình mình"]] },
  warm: { 1: [["assets/img/w-gege.webp", "哥哥", "anh trai"], ["assets/img/w-mama.webp", "妈妈", "mẹ"], ["assets/img/w-wu.webp", "五", "số năm"], ["assets/img/w-xuesheng.webp", "学生", "học sinh"], ["assets/img/w-laoshi.webp", "老师", "giáo viên"], ["assets/img/w-sui.webp", "六十岁", "sáu mươi tuổi"]] },
  kinds: {
    /* a number appears, the class calls it out, then it is written and said */
    count(_, { add, K }) { const pool = [7, 12, 20, 24, 38, 42, 50, 65, 71, 86, 99]; let now = pool.map((n) => [Math.random(), n]).sort((a, b) => a[0] - b[0]).slice(0, 6).map((x) => x[1]);
      add("Đọc số thật nhanh", 12, (f) => { const n = now[f >> 1]; return `<article class="s-count"><p class="digits">${n}</p><p class="han">${f % 2 ? K.zh(K.U.num(n)) : ""}</p></article>`; }, (f) => (f % 2 ? K.U.num(now[f >> 1]) : "")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "words", "structure:1", "table:2", "count"],
    2: ["cover", "wall", "dialogue", "structure:1", "structure:2", "cloze", "write"],
    3: ["cover", "words:listen", "dialogue", "structure:1", "roles", "build"],
    4: ["cover", "look", "fill", "pair"],
    big: ["match", "day:4-6", "cando", "end"],
  },
  end: "Bức tường ảnh đã kín. Hẹn gặp lại ở bài 5!",
});
