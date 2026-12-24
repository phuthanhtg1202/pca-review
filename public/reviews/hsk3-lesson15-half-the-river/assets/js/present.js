/* HSK 3 Lesson 15 on the class screen, one class session. Each part runs its own way:
   课文 1  city pictures, the talk, a wall, 根据, choose by what, build
   课文 2  words by ear, the talk, one by one, count it out, change the word, writing
   课文 3  words by picture, the talk, 在……看来, six places down the river
   课文 4  the diary, words by picture, blanks, pictures, talk in pairs
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => `<div class="cr">${PCA_UNIT.river(150)}</div>`, me: "yixue", endImage: "assets/img/hero.webp", endSay: "在我看来，你学得很好！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" d="M4 24C3 12 12 6 22 6s15 8 14 17-8 13-17 12S5 33 4 24z"/><path class="l" d="M11 20q4-7 11-8" stroke-width="3.500" stroke-linecap="round"/></svg>',
  covers: { 1: { zh: "小区真不错！", title: "Khu nhà Trời Xanh", say: "小区真不错！" }, 2: { zh: "我是半个南京人！", title: "Kể về Nam Kinh", say: "我是半个南京人！" }, 3: { zh: "这是什么河？", title: "Con sông mang tên màu sắc", say: "这是什么河？" }, 4: { zh: "我最喜欢的地方", title: "Con sông hồi nhỏ", say: "我最喜欢的地方" }, big: { zh: "你学得很好！", title: "Ôn cả bài", sub: "Ôn cả bài 15", say: "在我看来，你学得很好！" } },
  plan: { 1: [["根据他们的需要", "Dựa theo điều gì"], ["一点儿一点儿讲", "Làm từng chút một"], ["在我看来，……", "Theo tôi thấy"], ["不一会儿就忘了", "Chẳng mấy chốc"]] },
  warm: { 1: [["assets/img/w-he.webp", "河", "sông"], ["assets/img/w-laoren.webp", "老人", "người già"], ["assets/img/w-caodi.webp", "草地", "bãi cỏ"], ["assets/img/w-lan.webp", "蓝天", "trời xanh"], ["assets/img/w-malu.webp", "马路", "đường phố"], ["assets/img/w-youxi.webp", "游戏", "trò chơi"]] },
  kinds: {
    boat(_, { add, K }) { const U = PCA_UNIT, T = U.places; add("Xuôi dòng", T.length * 2, (f) => { const i = f >> 1, p = T[i], on = f % 2; return `<article class="s-boat"><div class="a">${U.spot(p[4])}<b>${K.rich(p[0])}</b></div><div class="m">${U.river(170)}<span style="top:${12 + i * 15}%;left:${U.rx((12 + i * 15) / 100)}%">${U.boat}</span></div><div class="t"><p class="z">${K.rich("在")}<b>${on || i ? K.rich(p[1]) : "……"}</b>${K.rich("看来，")}</p><p class="z">${on ? K.rich(p[2] + "。") : "……"}</p><p class="vi">${on ? p[3] : "Đoán xem người đó nói gì về nơi này?"}</p></div></article>`; }, (f) => (f % 2 ? U.view(T[f >> 1]) : f ? "" : "你想去哪儿？")); },
    by(_, { add, K }) { const U = PCA_UNIT, T = U.by; add("Dựa theo gì?", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-by"><div class="o"><span>${K.rich(t[0])}</span><span>${K.rich(t[1])}</span></div><p class="z">${on ? K.rich(U.bySay(t)) : K.rich("我根据……")}</p><p class="vi">${on ? t[2] : "Ghép hai tấm thẻ thành một câu"}</p></article>`; }, (f) => (f % 2 ? U.bySay(T[f >> 1]) : "")); },
    twice(_, { add, K }) { const U = PCA_UNIT, T = U.twice; add("Từng cái một", T.length * 3, (f) => { const t = T[Math.floor(f / 3)], n = f % 3; return `<article class="s-tw"><div class="o">${[0, 1].map((k) => `<span class="${n > k ? "is-on" : ""}">${n > k ? K.rich(t[1]) : ""}</span>`).join("")}<em>${K.rich("地")}</em><strong>${K.rich(t[0])}</strong></div><p class="vi">${n > 1 ? t[2] : "Đếm từng cái, rồi nói cả cụm"}</p></article>`; }, (f) => (f % 3 > 1 ? U.twiceSay(T[Math.floor(f / 3)]) : "")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "wall", "structure:1", "by", "build:1"],
    2: ["cover", "words:listen", "dialogue", "structure:1", "twice", "chain:1", "write"],
    3: ["cover", "words:reveal", "dialogue", "structure:1", "boat"],
    4: ["cover", "passage", "words:reveal", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Về nhà giới thiệu nơi mình sống bằng ba câu 在……看来",
});
