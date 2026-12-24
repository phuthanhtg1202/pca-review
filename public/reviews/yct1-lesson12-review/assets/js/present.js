/* YCT 1 Lesson 12 (review) on the class screen, one class session for children. The boat stops at four islands:
   分一分 1   guess the people and the places from blurred pictures, the teacher's picture cards, 谁 and 哪儿, into the chests, write
   分一分 2   all the food, drink and animal pictures on one board, the beach lunch, 什么, 吃 and 喝, into the chests, write
   问一问     the book's six picture cards (question, then answer), answering where the question word stands, 很, hear and answer, pairs
   读一读     the passage words, the passage sentence by sentence, the picture that is not true, 也 and 的, write
   复习       three questions, four of the six islands, can-do, the end */
PcaPresent.start({
  coverArt: () => "", me: "yueyue", endImage: "assets/img/hero.webp", endSay: "同学们，再见！", mapTitle: "Bản đồ đảo kho báu",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="w" d="M7 20c0-7 7-11 17-11s17 4 17 11z"/><rect class="b" x="7" y="20" width="34" height="20" rx="3"/><rect class="t" x="21" y="18" width="6" height="9" rx="2"/></svg>',
  covers: {
    1: { zh: "这是谁？", title: "Gọi tên người và nơi chốn", say: "这是谁？" },
    2: { zh: "这是什么？", title: "Đồ ăn, đồ uống và con vật", say: "这是什么？" },
    3: { zh: "问一问", title: "Hỏi đáp với sáu từ cho sẵn", say: "她几岁？" },
    4: { zh: "小乌龟", title: "Truyện chú rùa nhỏ Tiểu Tiểu", say: "我家有一个小乌龟，叫小小。" },
    big: { zh: "复习", title: "Đi tìm kho báu cả bài", sub: "Ôn cả sách YCT 1", say: "复习" },
  },
  /* the book's task 2 as hear-and-answer */
  replies: [["今天几号？", "今天二十一号。", "Hôm nay ngày 21."], ["大象的鼻子长吗？", "大象的鼻子很长。", "Vòi voi rất dài."], ["他们在哪儿？", "他们在学校。", "Các bạn ấy ở trường."],
    ["他们家有几口人？", "他们家有四口人。", "Nhà các bạn ấy có bốn người."], ["她几岁？", "她六岁。", "Bạn ấy sáu tuổi."], ["小猫喜欢什么？", "小猫喜欢小鱼。", "Mèo nhỏ thích cá nhỏ."]],
  kinds: {
    /* the book's task 1: each step one picture goes into its chest, and the class says its name first */
    sort(_, { add, ch, K }) {
      const W = ch.L.words.filter((w) => w.chest !== undefined), C = K.U.chests, keys = ch.L.sort;
      add("Cất vào rương", W.length + 1, (f) => `<article class="s-sort"><h2>${f < W.length ? `Hình ${f + 1}: gọi tên, rồi đoán rương!` : "Cả lớp đọc lại từng rương nhé!"}</h2>
        <ul class="pile">${W.map((w, i) => (i < f ? "" : `<li class="${i === f ? "is-now" : ""}"><img src="${w.image}" alt=""></li>`)).join("")}</ul>
        <ol class="chests">${keys.map((k) => `<li class="c${k}"><b>${K.esc(C[k].vi)}</b><div>${W.map((w, i) => (i < f && w.chest === k ? `<span class="${i === f - 1 ? "is-new" : ""}"><img src="${w.image}" alt="">${K.zh(w.zh)}</span>` : "")).join("")}</div></li>`).join("")}</ol></article>`,
      (f) => (f ? W[f - 1].zh : ""));
    },
    /* the book's task 2: the picture and its word, then the question, then the answer */
    ask(_, { add, ch, K }) {
      ch.L.words.forEach((w, i) => { const [q, a] = w.ex;
        add(`Hỏi với ${w.zh}`, 3, (f) => `<article class="duo s-ask2"><figure class="pic"><img src="${w.image}" alt=""></figure><div class="txt"><p class="n">${i + 1}/${ch.L.words.length}</p>
          <p class="w-zh">${K.zh(w.zh)}</p><p class="w-vi">${K.esc(w.vi)}</p>${f === 0 ? `<p class="ask">Hỏi một câu với từ này!</p>` : ""}
          ${f >= 1 ? `<div class="qa${f === 1 ? " is-new" : ""}"><p class="tw">${K.rich(q[0])}</p><p class="vi">${K.esc(q[1])}</p></div>` : ""}
          ${f >= 2 ? `<div class="qa is-b is-new"><p class="tw">${K.rich(a[0])}</p><p class="vi">${K.esc(a[1])}</p></div>` : ""}</div></article>`,
        (f) => (f === 1 ? q[0] : f === 2 ? a[0] : "")); });
    },
    /* the book's task 3 */
    notrue(_, { choose, ch, K }) {
      const N = ch.L.notrue, opts = N.pics.map((_, i) => String(i + 1));
      choose("Hình nào sai?", "Hình nào <b>không đúng</b> với bài đọc?", opts, opts[N.a], { cls: "is-pics", html: (x) => `<img src="${N.pics[+x - 1].image}" alt=""><b>${x}</b>`, after: K.rich(N.pics[N.a].why) });
    },
  },
  flow: {
    1: ["cover", "words:reveal", "dialogue", "structure:1", "structure:2", "sort", "write"],
    2: ["cover", "wall", "dialogue", "structure:1", "structure:2", "sort", "write"],
    3: ["cover", "ask", "structure:1", "structure:2", "reply", "pair"],
    4: ["cover", "wall", "passage", "notrue", "structure:1", "structure:2", "write"],
    big: ["quiz:3", "day:0-4", "cando", "end"],
  },
  end: "Kho báu đã về đủ bốn rương. Học hết sách YCT 1 rồi, giỏi quá!",
});
