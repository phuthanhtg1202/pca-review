/* HSK 4 Lesson 1 on the class screen, one class session: the key words slowly, the others on one board. Each text runs its own way:
   课文 1  what you need for the trip, the talk, 任何, build
   课文 2  the talk, 要是……就……, which building, change the condition
   课文 3  words by ear, the reading, 随着, as one thing grows
   课文 4  words by picture, the reading, 一方面……另一方面, two reasons, blanks, pictures, a video call
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "jiayue", endImage: "assets/img/hero.webp", endSay: "我们一起加油！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
  covers: { 1: { zh: "欢迎来到中国！", title: "Làm thủ tục nhập học", say: "欢迎来到中国！" }, 2: { zh: "校园真大！", title: "Dạo quanh trường", say: "校园真大！" }, 3: { zh: "我们一起学习！", title: "Học và sống ở đại học", say: "我们一起学习！" }, 4: { zh: "将来做什么？", title: "Chọn ngành, chọn nghề", say: "将来做什么？" }, big: { zh: "我们一起加油！", title: "Ôn cả bài", sub: "Ôn cả bài 1", say: "我们一起加油！" } },
  plan: { 1: [["有任何问题都可以来", "Bất cứ …"], ["要是……，就……", "Nếu … thì …"], ["随着中国的发展", "Cùng với …"], ["一方面……，另一方面……", "Một mặt … mặt khác …"]] },
  warm: { 1: [["assets/img/w-zhengjian.webp", "证件", "giấy tờ"], ["assets/img/w-boshi.webp", "博士", "tiến sĩ"], ["assets/img/w-shitang.webp", "食堂", "nhà ăn"], ["assets/img/w-cailiao.webp", "材料", "hồ sơ"], ["assets/img/w-jiaoshi.webp", "教师", "giáo viên"], ["assets/img/w-jiayou.webp", "加油", "cố lên"]] },
  kinds: {
    town(_, { add, K }) { const U = PCA_UNIT, T = U.campus; add("Đi toà nhà nào?", T.length * 2, (f) => { const i = f >> 1, on = f % 2; return `<article class="s-town"><div class="d">${U.city(i)}</div><p class="z ${on ? "is-on" : ""}">${K.rich(on ? T[i][1] : `要是……，就去${T[i][0]}。`)}</p><p class="vi">${on ? T[i][2] : "Khi nào thì đến toà nhà sáng đèn?"}</p></article>`; }, (f) => (f % 2 ? T[f >> 1][1] : T[f >> 1][0])); },
    grow(_, { add, K }) { const U = PCA_UNIT, T = U.grow; add("Cùng với …", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-grow"><div class="bars ${on ? "is-on" : ""}"><i></i><i></i><i></i><i></i><i></i></div><p class="z"><b>${K.rich("随着")}</b>${K.rich(t[0])}，</p><p class="z">${on ? K.rich(t[1]) : "……"}</p><p class="vi">${on ? t[2] : "Một việc đổi thì việc gì đổi theo?"}</p></article>`; }, (f) => (f % 2 ? U.growSay(T[f >> 1]) : "")); },
    sides(_, { add, K }) { const U = PCA_UNIT, T = U.sides; add("Hai lý do", T.length * 3, (f) => { const t = T[(f / 3) | 0], k = f % 3; return `<article class="s-side"><p class="q">${K.rich(t[0])}</p><div class="two"><p class="${k > 0 ? "is-on" : ""}"><b>${K.rich("一方面")}</b>${k > 0 ? K.rich(t[1]) : "？"}</p><p class="${k > 1 ? "is-on" : ""}"><b>${K.rich("另一方面")}</b>${k > 1 ? K.rich(t[2]) : "？"}</p></div><p class="vi">${k > 1 ? t[3] : "Nghĩ ra đủ hai lý do nhé"}</p></article>`; }, (f) => (f % 3 === 2 ? U.sideSay(T[(f / 3) | 0]) : f % 3 ? "" : T[(f / 3) | 0][0])); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:reveal:1-4", "dialogue", "structure:1", "build:1"],
    2: ["cover", "wall::5-11", "words:reveal:1-4", "dialogue", "structure:1", "town", "chain:1"],
    3: ["cover", "words:listen:1-4", "wall::5-12", "passage", "structure:1", "grow"],
    4: ["cover", "wall::5-10", "words:listen:1-4", "passage", "structure:1", "sides", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Về nhà nói ba câu: vì sao mình học tiếng Trung",
});
