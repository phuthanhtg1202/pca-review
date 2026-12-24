/* YCT 1 Lesson 4 on the class screen, one class session for children. Each part opens a window of the dollhouse and runs its own way:
   课文 1   guess the family from the pictures, words come out one by one, the talk, 几口人 and the list with 、 and 和, write
   课文 2   hear each word first, the talk, 有 / 没有, 一个 and yí ge, hear-and-answer
   故事     the story read sentence by sentence, the story words, 爱 and 也, build a sentence
   儿歌     the chant line by line and then all together, look and say, ask a neighbour (the blanks stay on the review page)
   复习     match, four of the six windows, can-do, the end */
PcaPresent.start({
  coverArt: () => "", me: "yueyue", endImage: "assets/img/hero.webp", endSay: "我爱我的家！", mapTitle: "Ngôi nhà búp bê",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="r" d="M4 22L24 5l20 17z"/><rect class="o" x="9" y="21" width="30" height="22" rx="2"/><rect class="w" x="14" y="26" width="8" height="8"/><rect class="w" x="27" y="26" width="8" height="8"/><rect class="d" x="21" y="35" width="6" height="8"/></svg>',
  covers: {
    1: { zh: "几口人？", title: "Nhà Tinh Tinh có mấy người?", say: "你家有几口人？" },
    2: { zh: "有没有？", title: "Nguyệt Nguyệt có chị gái không?", say: "你有姐姐吗？" },
    3: { zh: "我的家", title: "Truyện: chú chó Đậu Đậu và cô mèo Đa Đa", say: "我的家" },
    4: { zh: "我爱我的家", title: "Cùng hát, rồi kể về nhà mình", say: "我爱我的家。" },
    big: { zh: "我家", title: "Ngôi nhà búp bê của cả lớp", sub: "Ôn cả bài 4", say: "我家有四口人。" },
  },
  warm: { 1: [["assets/img/w-baba.webp", "爸爸", "bố"], ["assets/img/w-mama.webp", "妈妈", "mẹ"], ["assets/img/w-gege.webp", "哥哥", "anh trai"], ["assets/img/w-jiejie.webp", "姐姐", "chị gái"], ["assets/img/w-meimei.webp", "妹妹", "em gái"], ["assets/img/w-xiaogou.webp", "小狗", "chó nhỏ"]] },
  replies: [["你家有几口人？", "我家有四口人。", "Nhà tớ có bốn người."], ["你有姐姐吗？", "没有。我有一个妹妹。", "Không có. Tớ có một em gái."], ["你有哥哥吗？", "有。我有一个哥哥。", "Có. Tớ có một anh trai."]],
  teams: ["Đội Mái Đỏ", "Đội Cửa Xanh"],
  kinds: {
    /* the chant: one line per slide (picture, then meaning), then the whole song with the line that is sung lit up */
    chant(_, { add, tap, ch, K }) {
      const C = ch.L.chant, hearB = (t) => `<button type="button" class="p-hear" data-say="${K.esc(t)}"><span>Nghe</span></button>`;
      C.forEach((l, i) => add(`Bài hát ${i + 1}`, 2, (f) => `<article class="duo s-tw s-chant"><figure class="pic"><img src="${l.image}" alt=""></figure><div class="txt"><p class="tw is-long">${K.zh(l.zh)}</p>${hearB(l.zh)}${f >= 1 ? `<p class="w-vi${f === 1 ? " is-new" : ""}">${K.esc(l.vi)}</p>` : ""}</div></article>`, () => l.zh));
      const sing = tap((m) => K.say(C.map((l) => [l.zh]), { slow: m === "slow", each: (i) => document.querySelectorAll(".ch-all li").forEach((r, j) => r.classList.toggle("is-on", i === j)) }));
      add("Cả bài hát", 1, () => `<article class="s-twall"><h2>${K.zh("我爱我的家")}</h2><ol class="tw-all ch-all">${C.map((l) => `<li><p class="tw">${K.zh(l.zh)}</p></li>`).join("")}</ol><div class="row"><button type="button" class="p-btn"${sing("slow")}>Hát chậm</button><button type="button" class="p-btn"${sing("")}>Hát cùng nhau</button></div></article>`);
    },
  },
  flow: {
    1: ["cover", "warm", "words:reveal", "dialogue", "structure:1", "structure:2", "write"],
    2: ["cover", "words:listen", "dialogue", "structure:1", "structure:2", "reply"],
    3: ["cover", "passage", "words", "structure:1", "structure:2", "build:1"],
    4: ["cover", "chant", "look", "pair"],
    big: ["match", "day:0-4", "cando", "end"],
  },
  end: "Ngôi nhà búp bê đã sáng đèn. Hẹn gặp lại ở bài 5!",
});
