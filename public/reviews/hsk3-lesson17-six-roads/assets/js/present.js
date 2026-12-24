/* HSK 3 Lesson 17 on the class screen, one class session. Each part runs its own way:
   课文 1  feelings in pictures, the talk, words by picture, 向, which way does the arrow point, build
   课文 2  words by ear, the talk, 不是……吗, turn a fact into a question
   课文 3  the talk, a wall, 更, change the example, writing
   课文 4  the diary, 只有……才……, finish the condition, blanks, pictures, talk in pairs
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "tian", endImage: "assets/img/hero.webp", endSay: "我要多向你学习！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="t" d="M17 4h6v34h-6z"/><path class="o" d="M3 8h25l9 9-9 9H3z"/><path class="l" d="M10 17h15" stroke-width="4" stroke-linecap="round"/></svg>',
  covers: { 1: { zh: "别再向前走了！", title: "Sợ gặp cô Lý", say: "别再向前走了！" }, 2: { zh: "怎么总看见你？", title: "Mặt trời mọc đằng Tây", say: "怎么总看见你？" }, 3: { zh: "去哪个国家？", title: "Đi du học ở đâu?", say: "去哪个国家？" }, 4: { zh: "以后想做什么？", title: "Sau này muốn làm gì?", say: "以后想做什么？" }, big: { zh: "我要多向你学习！", title: "Ôn cả bài", sub: "Ôn cả bài 17", say: "我要多向你学习！" } },
  plan: { 1: [["向认真的人学习", "Hướng về ai, học ai"], ["你不是喜欢玩电脑吗？", "Chẳng phải … sao?"], ["更没想好去哪儿", "Càng … hơn"], ["只有……，才……", "Chỉ có … mới …"]] },
  warm: { 1: [["assets/img/w-shengqi.webp", "生气", "tức giận"], ["assets/img/w-haipa.webp", "害怕", "sợ"], ["assets/img/w-tongyi.webp", "同意", "đồng ý"], ["assets/img/w-nanti.webp", "难题", "câu hỏi khó"], ["assets/img/w-rongyi.webp", "容易", "dễ"], ["assets/img/w-fangxiang.webp", "方向", "phương hướng"]] },
  kinds: {
    roads(_, { add, K }) { const U = PCA_UNIT, T = U.roads, A = [-90, -50, 0, 45, 90, 135]; add("Mũi tên chỉ đâu?", T.length * 2, (f) => { const i = f >> 1, r = T[i], on = f % 2; return `<article class="s-way"><div class="d"><span style="rotate:${A[i]}deg">${U.arrow}</span></div><div class="t">${U.sign(r[3])}<p class="z">${on ? K.rich(r[1]) : `${K.rich("向……")}${K.rich(r[0].replace(/^向前/, ""))}`}</p><p class="vi">${on ? r[2] : "Nhìn hình, nói trọn câu có 向"}</p></div></article>`; }, (f) => (f % 2 ? T[f >> 1][1] : f ? "" : "你想向哪边走？")); },
    isnt(_, { add, K }) { const U = PCA_UNIT, T = U.isnt; add("Chẳng phải … sao?", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-isnt"><p class="a">${K.rich(t[0])}</p><p class="z ${on ? "is-on" : ""}">${on ? K.rich(t[1]) : K.rich("……不是……吗？")}</p><p class="vi">${on ? t[2] : "Đổi thành câu hỏi có 不是……吗"}</p></article>`; }, (f) => T[f >> 1][f % 2]); },
    only(_, { add, K }) { const U = PCA_UNIT, T = U.only; add("Chỉ có … mới …", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-only"><p class="z"><b>${K.rich("只有")}</b>${K.rich(t[0])}</p><p class="z ${on ? "is-on" : ""}">${K.rich(t[1])}<b>${K.rich("才")}</b>${on ? K.rich(t[2]) : "……"}</p><p class="vi">${on ? t[3] : "Chỉ một điều kiện. Kết quả là gì?"}</p></article>`; }, (f) => (f % 2 ? U.onlySay(T[f >> 1]) : "")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "words:reveal", "structure:1", "roads", "build:1"],
    2: ["cover", "words:listen", "dialogue", "structure:1", "isnt"],
    3: ["cover", "dialogue", "wall", "structure:1", "chain:1", "write"],
    4: ["cover", "passage", "structure:1", "only", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Về nhà nói ba câu: mình muốn học hỏi ai, điều gì",
});
