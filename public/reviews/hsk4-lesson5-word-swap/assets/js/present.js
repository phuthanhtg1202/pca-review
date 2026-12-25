/* HSK 4 Lesson 5 on the class screen, one class session. Each text runs its own way:
   课文 1  words by picture, the talk, 至少, build
   课文 2  the three characters swap, the talk, words acted out, 够
   课文 3  words by ear, the reading, 各×各的, everyone does their own
   课文 4  the board first, the reading, who sits where, 等, wait for what, blanks, pictures, invite a friend
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "jiayue", endImage: "assets/img/hero.webp", endSay: "下次再聚餐！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" d="M8 12c-6 14 8 27 28 24-8-3-12-10-13-20-1-6-13-10-15-4z"/><path class="c" d="M7 13c2 3 4 0 6 2 2-3 5-2 7 0 1-5-3-8-6-8 0-2-2-5-5-5 1 2 1 4 1 5-2 1-3 3-3 6z" fill="#3f8f3a"/><path class="t" d="M13 22l4 5 7-7" fill="none"/></svg>',
  covers: { 1: { zh: "多吃点儿！", title: "Nếm thử cá nấu ớt", say: "多吃点儿！" }, 2: { zh: "不怕辣！", title: "Đổi chỗ là đổi nghĩa", say: "不怕辣！" }, 3: { zh: "各付各的！", title: "Bữa trưa cuối tuần", say: "各付各的！" }, 4: { zh: "请坐！", title: "Ngồi ở đâu?", say: "请坐！" }, big: { zh: "下次再聚餐！", title: "Ôn cả bài", sub: "Ôn cả bài 5", say: "下次再聚餐！" } },
  plan: { 1: [["至少两个月", "Ít nhất …"], ["够辣，不够甜", "Đủ …, chưa đủ …"], ["各付各的", "Ai … phần nấy"], ["等老人坐下再坐", "Đợi … rồi mới …"]] },
  warm: { 1: [["assets/img/w-la.webp", "辣", "cay"], ["assets/img/w-suan.webp", "酸", "chua"], ["assets/img/w-xian.webp", "咸", "mặn"], ["assets/img/w-lajiao.webp", "辣椒", "ớt"], ["assets/img/w-tang.webp", "汤", "canh, súp"], ["assets/img/w-zhongcan.webp", "中餐", "món Trung Quốc"]] },
  kinds: {
    swap(_, { add, K }) { const U = PCA_UNIT, T = U.swaps, PY = { "不": "bú", "怕": "pà", "辣": "là" };
      const o = add("Đổi chỗ", T.length, (f) => `<article class="s-swap"><p class="tl">${["不", "怕", "辣"].map((c) => `<span style="--at:${T[f][0].indexOf(c)}"><i>${PY[c]}</i><b lang="zh-CN">${c}</b></span>`).join("")}</p><p class="m">${T[f][1]}</p>${U.chilli(T[f][4])}</article>`, (f) => T[f][0]);
      return o; },
    each(_, { add, K }) { const U = PCA_UNIT, T = U.eachs; add("Ai việc nấy", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-each"><p class="q">${K.rich(`${t[0]}，`)}</p><p class="z">${on ? K.rich(`${t[1]}。`) : `${K.rich("各")}<b>？</b>${K.rich("各的")}`}</p><p class="vi">${on ? t[2] : "Mỗi người làm gì?"}</p></article>`; }, (f) => (f % 2 ? U.eachSay(T[f >> 1]) : "")); },
    seat(_, { add, K }) { const U = PCA_UNIT, T = U.seats; add("Ngồi ở đâu?", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-seat"><div>${U.table(on ? t[3] : [])}</div><div class="r"><p class="q">${K.rich(t[0])}</p>${on ? `<p class="z">${K.rich(t[1])}</p><p class="vi">${t[2]}</p>` : `<p class="vi">Lên chỉ vào ghế. Cửa ở phía dưới.</p>`}</div></article>`; }, (f) => T[f >> 1][f % 2]); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:reveal:1-4", "wall::5-10", "dialogue", "structure:1"],
    2: ["cover", "swap", "dialogue", "words:act:1-4", "wall::5-7", "structure:1"],
    3: ["cover", "words:listen:1-4", "wall::5-9", "passage", "structure:1", "each"],
    4: ["cover", "wall::5-12", "words:reveal:1-4", "passage", "seat", "structure:1", "chain:1", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Về nhà mời cả nhà một món cay",
});
