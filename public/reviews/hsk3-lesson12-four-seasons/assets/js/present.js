/* HSK 3 Lesson 12 on the class screen, one class session. Each part runs its own way:
   课文 1  weather pictures, the talk, words by ear, either ... or, build
   课文 2  the talk, a wall of eleven words, something begins, the sky changes on the big tree, change the word
   课文 3  words by picture, the talk, only this once, neither ... nor, writing
   课文 4  the tree goes through the year, the diary, a wall, keep going to the end, blanks, pictures, pairs
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: ({ L }) => `<i class="cs cs-${L ? L.id : 0}"></i>`, me: "jiayue", endImage: "assets/img/hero.webp", endSay: "天气好起来了！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
  covers: { 1: { zh: "花都开了！", title: "Hoa nở đầy phố", say: "花都开了！" }, 2: { zh: "下起雨来了！", title: "Trời đổi nhanh quá", say: "下起雨来了！" }, 3: { zh: "今年就下了一次雪", title: "Trú mưa trong lớp", say: "今年就下了一次雪。" }, 4: { zh: "你最喜欢哪个季节？", title: "Nhật ký bốn mùa", say: "你最喜欢哪个季节？" }, big: { zh: "天气好起来了！", title: "Ôn cả bài", sub: "Ôn cả bài 12", say: "天气好起来了！" } },
  plan: { 1: [["或者……或者……", "Hoặc … hoặc …"], ["下起雨来了", "Bắt đầu mưa rồi"], ["就今天没带", "Chỉ riêng hôm nay"], ["北京的四季", "Nghe kể bốn mùa"]] },
  warm: { 1: [["assets/img/w-dongtian.webp", "冬天", "mùa đông"], ["assets/img/w-yuyi.webp", "雨衣", "áo mưa"], ["assets/img/w-chuan.webp", "船", "thuyền"], ["assets/img/w-san.webp", "雨伞", "cái ô"], ["assets/img/w-gongyuan.webp", "公园", "công viên"], ["assets/img/w-jie.webp", "街", "phố"]] },
  kinds: {
    sky(_, { add, K }) { const U = PCA_UNIT, S = [[2, 0], [1, 1], [3, 2], [0, 3]]; add("Trời thế nào rồi?", S.length * 2, (f) => { const [s, k] = S[f >> 1], on = f % 2, x = U.skies[k]; return `<article class="s-year">${U.tree(s, on ? k : -1)}<div class="t"><p class="z">${K.rich(on ? x[1] : x[0])}</p><p class="vi">${on ? x[2] : "Nói: bắt đầu có " + x[3]}</p></div></article>`; }, (f) => (f % 2 ? U.skies[S[f >> 1][1]][1] : "")); },
    year(_, { add, K }) { const U = PCA_UNIT; add("Mùa nào?", 8, (f) => { const s = f >> 1, on = f % 2, x = U.seasons[s]; return `<article class="s-year">${U.tree(s)}<div class="t"><p class="z">${K.rich(on ? x[1] : "什么季节？")}</p><p class="vi">${on ? x[2] : "Mùa gì đây?"}</p></div></article>`; }, (f) => (f % 2 ? U.seasons[f >> 1][1] : f ? "" : "什么季节？")); },
    mid(_, { add, K }) { const U = PCA_UNIT, T = U.middles; add("Vừa vừa thôi", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-mid"><div class="b"><span>${K.rich(t[0])}</span><i class="${on ? "is-on" : ""}"></i><span>${K.rich(t[1])}</span></div><p class="z">${on ? K.rich(U.mid(t)) : "不……不……"}</p><p class="vi">${on ? t[2] : "Ở giữa hai đầu, nói thế nào?"}</p></article>`; }, (f) => (f % 2 ? U.mid(T[f >> 1]) : "")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "words:listen", "structure:1", "build:1"],
    2: ["cover", "dialogue", "wall", "structure:1", "sky", "chain:1"],
    3: ["cover", "words:reveal", "dialogue", "structure:1", "mid", "write"],
    4: ["cover", "year", "passage", "wall", "structure:1", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Về nhà nhìn trời ba lần, nói ba câu về thời tiết",
});
