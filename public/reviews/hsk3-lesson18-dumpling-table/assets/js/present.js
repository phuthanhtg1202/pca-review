/* HSK 3 Lesson 18 on the class screen, one class session. Each part runs its own way:
   课文 1  what the new year looks like, the talk, a wall, two numbers side by side, about how many dumplings, build
   课文 2  words by picture, the talk, 刚才 or 刚刚, choose, writing
   课文 3  the talk, words by ear, 只要……就……, finish the promise, change the example
   课文 4  the diary, 从……起, a line that starts on a day, blanks, pictures, talk in pairs
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "jiayue", endImage: "assets/img/hero.webp", endSay: "我学会了包饺子！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" d="M3 28Q2 18 10 13q10-7 20 0 8 5 7 15-17 8-34 0z"/><path class="l" d="M12 13q3 4 2 9M20 10v11M28 13q-3 4-2 9" stroke-width="2.500" fill="none" stroke-linecap="round"/></svg>',
  covers: { 1: { zh: "怎样过节？", title: "Về nhà ăn Tết", say: "怎样过节？" }, 2: { zh: "过年好！", title: "Đến nhà chúc Tết", say: "过年好！" }, 3: { zh: "时间过得真快！", title: "Tấm ảnh ở sân bay", say: "时间过得真快！" }, 4: { zh: "一直坚持！", title: "Điều học được từ Lý Văn", say: "一直坚持！" }, big: { zh: "我学会了包饺子！", title: "Ôn cả bài", sub: "Ôn cả bài 18", say: "我学会了包饺子！" } },
  plan: { 1: [["七八天", "Khoảng bảy tám"], ["刚才 / 刚刚", "Lúc nãy, vừa mới"], ["只要……，就……", "Chỉ cần … là …"], ["从那天起", "Kể từ …"]] },
  warm: { 1: [["assets/img/hero.webp", "包饺子", "gói sủi cảo"], ["assets/img/w-chunjie.webp", "春节", "Tết Nguyên đán"], ["assets/img/w-jieri.webp", "节日", "ngày lễ"], ["assets/img/w-guojie.webp", "过节", "ăn mừng ngày lễ"], ["assets/img/w-shou.webp", "收礼物", "nhận quà"], ["assets/img/w-lianhuan.webp", "联欢", "liên hoan"]] },
  kinds: {
    about(_, { add, K }) { const U = PCA_UNIT, T = [1, 2, 4, 6, 7].map((i) => U.tray[i]); add("Khoảng mấy cái?", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-about"><div class="d">${U.steam(t[0])}</div><div class="t"><p class="z ${on ? "is-on" : ""}">${K.rich(on ? t[1] : "大概几个？")}</p><p class="vi">${on ? t[2] : "Nhìn nhanh, đừng đếm. Nói hai số liền nhau"}</p></div></article>`; }, (f) => (f % 2 ? T[f >> 1][1] : f ? "" : "大概几个？")); },
    just(_, { add, K }) { const U = PCA_UNIT, T = U.just; add("刚才 hay 刚刚?", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-just"><p class="z">${t[0] ? K.rich(t[0]) : ""}<b class="${on ? "is-on" : ""}">${on ? K.rich(t[2] ? "刚刚" : "刚才") : "？"}</b>${K.rich(t[1])}</p><div class="o"><span class="${on && !t[2] ? "is-on" : ""}">${K.rich("刚才")}<em>lúc nãy</em></span><span class="${on && t[2] ? "is-on" : ""}">${K.rich("刚刚")}<em>vừa mới</em></span></div><p class="vi">${on ? t[3] : "Chọn một từ, rồi đọc cả câu"}</p></article>`; }, (f) => (f % 2 ? U.justSay(T[f >> 1]) : "")); },
    aslong(_, { add, K }) { const U = PCA_UNIT, T = U.aslong; add("Chỉ cần … là …", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-long"><p class="z"><b>${K.rich("只要")}</b>${K.rich(t[0])}</p><p class="z ${on ? "is-on" : ""}">${K.rich(t[1])}<b>${K.rich("就")}</b>${on ? K.rich(t[2]) : "……"}</p><p class="vi">${on ? t[3] : "Có điều kiện này là đủ. Kết quả là gì?"}</p></article>`; }, (f) => (f % 2 ? U.aslongSay(T[f >> 1]) : "")); },
    since(_, { add, K }) { const U = PCA_UNIT, T = U.since; add("Kể từ …", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-since"><div class="ln ${on ? "is-on" : ""}"><i></i></div><p class="z">${K.rich("从")}<b>${K.rich(t[0])}</b>${K.rich("起")}，</p><p class="z two">${on ? K.rich(t[1]) : "……"}</p><p class="vi">${on ? t[2] : "Từ mốc này trở đi thì sao?"}</p></article>`; }, (f) => (f % 2 ? U.sinceSay(T[f >> 1]) : "")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "wall", "structure:1", "about", "build:1"],
    2: ["cover", "words:reveal", "dialogue", "structure:1", "just", "write"],
    3: ["cover", "dialogue", "words:listen", "structure:1", "aslong", "chain:1"],
    4: ["cover", "passage", "structure:1", "since", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Về nhà kể ba câu: gia đình mình ăn Tết thế nào",
});
