/* HSK 1 Lesson 9 on the class screen, one class session. Each part runs its own way:
   warm-up  the book's six pictures
   课文 1   four words, the talk, 有 and 是, change the building, time before place
   课文 2   words one by one, the talk with gaps, 第, count the books on the shelf, build
   课文 3   all words on a wall, the talk, 和, who does what (roles), write
   练习     describe the pictures, blanks, talk about the weekend
   复习     match, put the books back, can-do */
PcaPresent.start({
  coverArt: () => "", me: "tongle", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M9 6h26a4 4 0 0 1 4 4v32H13a4 4 0 0 1-4-4z"/><path class="p" d="M13 35h26M18 16h13" fill="none" stroke-width="3.500" stroke-linecap="round"/></svg>',
  covers: { 1: { zh: "学校前边", title: "Trước trường có gì?", say: "学校前边" }, 2: { zh: "谁的书？", title: "Quyển sách bỏ quên trên ghế", say: "谁的书？" }, 3: { zh: "星期六", title: "Thứ Bảy bạn làm gì?", say: "星期六" }, 4: { zh: "你做什么？", title: "Cuối tuần của mình", say: "你做什么？" }, big: { zh: "六本书", title: "Xếp sáu quyển sách về giá", sub: "Ôn cả bài 9", say: "六本书" } },
  plan: { 1: [["前边", "Nói ở đâu có gì"], ["第二本", "Hỏi của ai, nói thứ mấy"], ["星期六", "Kể cuối tuần làm gì, với ai"], ["说一说", "Hỏi cuối tuần của bạn"]] },
  warm: { 1: [["assets/img/w-wan.webp", "玩", "chơi"], ["assets/img/w-xuexi.webp", "学习", "học"], ["assets/img/w-gou.webp", "小狗", "chó con"], ["assets/img/w-dianshi.webp", "电视", "ti vi"], ["assets/img/w-shu.webp", "书", "sách"], ["assets/img/w-yizi.webp", "椅子", "cái ghế"]] },
  kinds: {
    /* a book moves out: which one is it? */
    nth(_, { add, K }) { const Q = [0, 2, 5, 3, 1], C = ["#0f6e66", "#c43d2b", "#2b4c9b", "#d99a1c", "#a8d8d2", "#7a2d6d"], H = [86, 100, 80, 94, 90, 98]; add("Quyển thứ mấy?", Q.length * 2, (f) => `<article class="s-nth"><p class="big">${K.rich(f % 2 ? `这是第${PCA_UNIT.nth[Q[f >> 1]]}本书。` : "这是第几本书？")}</p><div class="bks">${C.map((c, i) => `<span class="${i === Q[f >> 1] ? "is-out" : ""}" style="background:${c};height:${H[i]}%"></span>`).join("")}</div></article>`, (f) => (f % 2 ? `这是第${PCA_UNIT.nth[Q[f >> 1]]}本书。` : "这是第几本书？")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:reveal", "dialogue", "structure:1", "chain", "structure:2"],
    2: ["cover", "words:listen", "cloze", "structure:1", "nth", "build:1"],
    3: ["cover", "wall", "dialogue", "structure:1", "roles", "write"],
    4: ["cover", "look", "fill", "pair"],
    big: ["match", "day:4-6", "cando", "end"],
  },
  end: "Cuối tuần này bạn làm gì, với ai? Kể cho mình nghe ở bài 10 nhé!",
});
