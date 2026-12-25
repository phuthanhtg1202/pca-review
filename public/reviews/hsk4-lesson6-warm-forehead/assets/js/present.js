/* HSK 4 Lesson 6 on the class screen, one class session. Each text runs its own way:
   课文 1  words acted out, the talk, 厉害, make it worse
   课文 2  words by picture, the talk, 有什么好×的, build
   课文 3  words by ear, two boards, the reading, 偶尔 on a month of dots
   课文 4  the board, four steps at the hospital, the reading, 好, for what, blanks, pictures, doctor and patient
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "jiayue", endImage: "assets/img/hero.webp", endSay: "早点儿好起来！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
  covers: { 1: { zh: "我陪你去！", title: "Mình đưa bạn đi", say: "我陪你去！" }, 2: { zh: "别着急！", title: "Ở sảnh bệnh viện", say: "别着急！" }, 3: { zh: "按时吃药！", title: "Một lần đi khám", say: "按时吃药！" }, 4: { zh: "一步一步来！", title: "Khám bệnh ở Trung Quốc", say: "一步一步来！" }, big: { zh: "早点儿好起来！", title: "Ôn cả bài", sub: "Ôn cả bài 6", say: "早点儿好起来！" } },
  plan: { 1: [["疼得厉害", "… dữ lắm"], ["有什么好客气的", "Có gì mà phải …"], ["偶尔才生一次病", "Thỉnh thoảng mới …"], ["早点儿睡，好早点儿起床", "… để …"]] },
  warm: { 1: [["assets/img/w-han.webp", "汗", "mồ hôi"], ["assets/img/w-xing3.webp", "醒", "tỉnh dậy"], ["assets/img/w-hushi.webp", "护士", "y tá"], ["assets/img/w-dazhen.webp", "打针", "tiêm"], ["assets/img/w-kesou.webp", "咳嗽", "ho"], ["assets/img/w-dating.webp", "大厅", "sảnh"]] },
  kinds: {
    hurt(_, { add, K }) { const T = PCA_UNIT.hurts; add("Nói mạnh hơn", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-hurt ${on ? "is-hot" : ""}"><p class="q">${K.rich(t[0])}</p><p class="z">${on ? K.rich(t[1]) : "……得厉害！"}</p><p class="vi">${on ? t[2] : "Nói mạnh hơn nhé!"}</p></article>`; }, (f) => T[f >> 1][f % 2]); },
    often(_, { add, K }) { const T = PCA_UNIT.often, on = (n, i) => (n === 28 ? 1 : n === 14 ? i % 2 === 0 : [4, 13, 23].includes(i)); add("Bao lâu một lần?", T.length, (f) => `<article class="s-often"><div class="mon">${Array.from({ length: 28 }, (_, i) => `<i class="${on(T[f][2], i) ? "is-in" : ""}"></i>`).join("")}</div><div><p class="z">${K.rich(T[f][0])}</p><p class="vi">${T[f][1]}</p></div></article>`, (f) => T[f][0]); },
    steps(_, { add, K }) { const T = PCA_UNIT.steps; add("Từng bước", T.length, (f) => `<article class="s-steps"><p class="q">${K.rich("在中国看病，一步一步来：")}</p><ol>${T.map((t, i) => `<li class="${i < f ? "is-past" : i === f ? "is-now" : ""}">${i <= f ? `${K.rich(t[0])}<span>${t[1]}</span>` : "<b>？</b>"}</li>`).join("")}</ol></article>`, (f) => T[f][0]); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:act:1-4", "wall::5-7", "dialogue", "structure:1", "hurt"],
    2: ["cover", "words:reveal:1-4", "wall::5-9", "dialogue", "structure:1"],
    3: ["cover", "words:listen:1-4", "wall::5-10", "wall::11-15", "passage", "structure:1", "often"],
    4: ["cover", "wall::4-8", "words:reveal:1-3", "steps", "passage", "structure:1", "chain:1", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Về nhà viết các bước đi khám cho một người bạn",
});
