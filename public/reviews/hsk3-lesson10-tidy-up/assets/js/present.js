/* HSK 3 Lesson 10 on the class screen, one class session. Each part runs its own way:
   课文 1  school pictures, the talk, words one by one by picture, tidy the room with 把, writing
   课文 2  a wall of words, the talk, where a thing happens: on, during, under
   课文 3  words by ear, the talk, give it to someone, build, change the word
   课文 4  the letter, a wall, blanks, pictures, talk in pairs
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "xiaoxue", endImage: "assets/img/hero.webp", endSay: "都放好了！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
  covers: { 1: { zh: "这个方法真好！", title: "Hỏi cách học", say: "这个方法真好！" }, 2: { zh: "你考得怎么样？", title: "Sau giờ thi", say: "你考得怎么样？" }, 3: { zh: "我终于懂了！", title: "Lên hỏi cô Lý", say: "我终于懂了！" }, 4: { zh: "你最近忙不忙？", title: "Thư gửi chị Gia Nguyệt", say: "你最近忙不忙？" }, big: { zh: "都放好了！", title: "Ôn cả bài", sub: "Ôn cả bài 10", say: "都放好了！" } },
  plan: { 1: [["把书放在桌子上", "Đặt đồ ở đâu"], ["在学习上", "Về mặt nào, nhờ điều gì"], ["把书还给我", "Đưa đồ cho ai"], ["家月姐姐：", "Đọc một lá thư"]] },
  warm: { 1: [["assets/img/w-bangongshi.webp", "办公室", "văn phòng"], ["assets/img/w-heiban.webp", "黑板", "bảng đen"], ["assets/img/w-shuxue.webp", "数学", "môn toán"], ["assets/img/w-zuoye.webp", "作业", "bài tập"], ["assets/img/w-lishi.webp", "历史", "lịch sử"], ["assets/img/w-fuxi.webp", "复习", "ôn bài"]] },
  kinds: {
    room(_, { add, K }) { const U = PCA_UNIT, S = [[0, 0], [1, 2], [2, 1], [3, 3], [1, 0], [0, 3]], at = (n) => { const a = [null, null, null, null]; S.slice(0, n).forEach(([t, p]) => { a[t] = p; }); return a; };
      add("Cất vào đâu?", S.length * 2, (f) => { const k = f >> 1, on = f % 2, [t, p] = S[k], m = U.put(t, p), s = U.spots[p]; return `<article class="s-room"><div class="c">${U.room(at(k + on)).replace(`data-th="${t}"`, `data-th="${t}" data-on`)}</div><p class="z">${on ? K.rich(m[0]) : `${K.rich(U.things[t][0])}<i></i>${K.rich(p === 3 ? "给老师" : s[0])}`}</p><p class="vi">${on ? m[1] : "Nói câu có 把"}</p></article>`; }, (f) => (f % 2 ? U.put(...S[f >> 1])[0] : f ? "" : "放在哪儿？")); },
    scope(_, { add, K }) { const T = PCA_UNIT.scopes; add("上, 中 hay 下?", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-scope"><p class="z">${K.rich("在")}<span>${K.rich(t[0])}</span><b class="${on ? "is-on" : ""}">${on ? K.rich(t[1]) : "?"}</b></p><div class="o">${["上", "中", "下"].map((x) => `<span class="${on && x === t[1] ? "is-on" : ""}">${K.rich(x)}</span>`).join("")}</div><p class="vi">${t[3]}</p></article>`; }, (f) => (f % 2 ? T[f >> 1][2] : "")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "words:reveal", "structure:1", "room", "write"],
    2: ["cover", "wall", "dialogue", "structure:1", "scope"],
    3: ["cover", "words:listen", "dialogue", "structure:1", "build:1", "chain:1"],
    4: ["cover", "passage", "wall", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Về nhà cất sáu món đồ, cất món nào nói câu 把 món đó",
});
