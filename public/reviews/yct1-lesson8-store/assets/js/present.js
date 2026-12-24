/* YCT 1 Lesson 8 on the class screen, one class session for children. The bus stops at each part of the toy town:
   课文 1   guess the people and the home from the pictures, words come out of the blur, the talk at the door, 在 and 在家吗, write
   课文 2   hear each word first, the talk in front of the house, 去 and 去哪儿, 们, then the book's match as hear-and-answer
   故事     the race story bubble by bubble, the story words, 回家, build a sentence, act it out in roles
   读一读   all the body words on one board, the rhyme line by line and together, 这儿 and 那儿, look and say, ask a neighbour
   复习     match, four of the six bus stops, can-do, the end */
PcaPresent.start({
  coverArt: () => "", me: "yueyue", endImage: "assets/img/hero.webp", endSay: "谢谢你们，再见！", mapTitle: "Bản đồ thị trấn",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><rect class="b" x="4" y="12" width="40" height="22" rx="6"/><rect class="w" x="9" y="16" width="8" height="7" rx="1.5"/><rect class="w" x="20" y="16" width="8" height="7" rx="1.5"/><rect class="w" x="31" y="16" width="8" height="7" rx="1.5"/><circle class="t" cx="14" cy="36" r="5"/><circle class="t" cx="34" cy="36" r="5"/></svg>',
  covers: {
    1: { zh: "在家吗？", title: "Chị gái Lạc Lạc có ở nhà không?", say: "你姐姐在家吗？" },
    2: { zh: "去哪儿？", title: "Mẹ đi cửa hàng, ai đi cùng?", say: "我去商店，你们去吗？" },
    3: { zh: "你们去哪儿？", title: "Truyện: cuộc đua của bạn Rùa", say: "你们去哪儿？" },
    4: { zh: "鼻子在这儿", title: "Đọc vè và chỉ vào mình", say: "鼻子，鼻子，鼻子在这儿。" },
    big: { zh: "我去商店", title: "Chuyến xe buýt của cả lớp", sub: "Ôn cả bài 8", say: "我去商店。" },
  },
  warm: { 1: [["assets/img/warm-jia.webp", "家", "nhà"], ["assets/img/warm-jiejie.webp", "姐姐", "chị gái"], ["assets/img/warm-gege.webp", "哥哥", "anh trai"], ["../_cast/assets/img/face-yct-teacher.webp", "老师", "cô giáo"]] },
  /* the book's 连一连 (page 36) as hear-and-answer */
  replies: [["你姐姐在家吗？", "她不在。", "Chị ấy không có ở nhà."], ["你去哪儿？", "我去商店。", "Tớ đi cửa hàng."], ["你去学校吗？", "我不去学校。", "Tớ không đến trường."]],
  teams: ["Đội Xe Hồng", "Đội Xe Vàng"],
  kinds: {
    /* the rhyme: one line per slide (picture, then meaning), then the whole rhyme with the line being read lit up */
    chant(_, { add, tap, ch, K }) {
      const C = ch.L.chant, hearB = (t) => `<button type="button" class="p-hear" data-say="${K.esc(t)}"><span>Nghe</span></button>`;
      C.forEach((l, i) => add(`Bài vè ${i + 1}`, 2, (f) => `<article class="duo s-tw s-chant"><figure class="pic"><img src="${l.image}" alt=""></figure><div class="txt"><p class="tw is-long">${K.zh(l.zh)}</p>${hearB(l.zh)}${f >= 1 ? `<p class="w-vi${f === 1 ? " is-new" : ""}">${K.esc(l.vi)}</p>` : `<p class="ask">Đọc và chỉ vào mình!</p>`}</div></article>`, () => l.zh));
      const read = tap((m) => K.say(C.map((l) => [l.zh]), { slow: m === "slow", each: (i) => document.querySelectorAll(".ch-all li").forEach((r, j) => r.classList.toggle("is-on", i === j)) }));
      add("Cả bài vè", 1, () => `<article class="s-twall"><h2>${K.zh("鼻子在这儿")}</h2><ol class="tw-all ch-all">${C.map((l) => `<li><p class="tw">${K.zh(l.zh)}</p></li>`).join("")}</ol><div class="row"><button type="button" class="p-btn"${read("slow")}>Đọc chậm</button><button type="button" class="p-btn"${read("")}>Đọc cùng nhau</button></div></article>`);
    },
  },
  flow: {
    1: ["cover", "warm", "words:reveal", "dialogue", "structure:1", "structure:2", "write"],
    2: ["cover", "words:listen", "dialogue", "structure:1", "structure:2", "reply"],
    3: ["cover", "dialogue", "words", "structure:1", "build:1", "roles"],
    4: ["cover", "wall", "chant", "structure:1", "look", "pair"],
    big: ["match", "day:0-4", "cando", "end"],
  },
  end: "Xe buýt về đến bến rồi. Hẹn gặp lại ở bài 9!",
});
