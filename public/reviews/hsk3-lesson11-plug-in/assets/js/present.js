/* HSK 3 Lesson 11 on the class screen, one class session. Each part runs its own way:
   课文 1  office pictures, the talk, a wall, question or answer: which "or", build
   课文 2  words by ear, the talk, clue then conclusion on the big screen, writing
   课文 3  the talk, a wall, do it until it is done, change the word
   课文 4  the diary, a wall, for me, blanks, pictures, talk in pairs
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "yixue", endImage: "assets/img/hero.webp", endSay: "接好了！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
  covers: { 1: { zh: "会议几点开始？", title: "Dời buổi họp", say: "会议几点开始？" }, 2: { zh: "什么都看不见！", title: "Máy tính hỏng rồi", say: "什么都看不见！" }, 3: { zh: "走，吃饭去！", title: "Nhiều việc quá", say: "走，吃饭去！" }, 4: { zh: "你愿意去上海吗？", title: "Có đi Thượng Hải không?", say: "你愿意去上海吗？" }, big: { zh: "接好了！", title: "Ôn cả bài", sub: "Ôn cả bài 11", say: "接好了！" } },
  plan: { 1: [["还是，或者", "Hai chữ “hoặc, hay”"], ["看来", "Nhìn dấu hiệu mà đoán"], ["把工作做完", "Làm cho xong"], ["对我来说", "Với mình thì …"]] },
  warm: { 1: [["assets/img/w-shi.webp", "会议室", "phòng họp"], ["assets/img/w-kaihui.webp", "开会", "họp"], ["assets/img/w-xiujia.webp", "休假", "nghỉ phép"], ["assets/img/w-bijiben.webp", "笔记本电脑", "máy tính xách tay"], ["assets/img/w-fa.webp", "发邮件", "gửi thư"], ["assets/img/w-jingli.webp", "经理", "giám đốc"]] },
  kinds: {
    plug(_, { add, K }) { const T = PCA_UNIT.clues; add("Đoán xem!", T.length * 2, (f) => { const c = T[f >> 1], on = f % 2; return `<article class="s-plug"><div class="k"><p class="z">${K.rich(c[0])}</p><p class="vi">${c[1]}</p><i class="${on ? "is-on" : ""}"></i></div><div class="m ${on ? "is-lit" : ""}">${on ? PCA_UNIT.pic(f >> 1) : ""}<p class="z">${on ? K.rich(c[2]) : K.rich("看来……")}</p><p class="vi">${on ? c[3] : "Xem ra …"}</p></div></article>`; }, (f) => T[f >> 1][f % 2 ? 2 : 0]); },
    either(_, { add, K }) { const U = PCA_UNIT, T = U.either; add("还是 hay 或者?", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-or"><p class="z">${K.rich(t[0])}<b class="${on ? "is-on" : ""}">${on ? K.rich(t[2] ? "或者" : "还是") : "?"}</b>${K.rich(t[1])}</p><p class="vi">${t[3]}</p><div class="o">${["还是", "或者"].map((x, i) => `<span class="${on && i === t[2] ? "is-on" : ""}">${K.rich(x)}</span>`).join("")}</div></article>`; }, (f) => (f % 2 ? U.orSay(T[f >> 1]) : "")); },
    done(_, { add, K }) { const U = PCA_UNIT, T = U.results; add("Làm xong chưa?", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-or"><div class="o">${[t[0], t[1], t[2]].map((x) => `<span class="is-on">${K.rich(x)}</span>`).join("")}</div><p class="z">${on ? K.rich(U.reSay(t)) : K.rich("我把……")}</p><p class="vi">${on ? t[3] : "Ghép thành câu có 把"}</p></article>`; }, (f) => (f % 2 ? U.reSay(T[f >> 1]) : "")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "wall", "structure:1", "either", "build:1"],
    2: ["cover", "words:listen", "dialogue", "structure:1", "plug", "write"],
    3: ["cover", "dialogue", "wall", "structure:1", "done", "chain:1"],
    4: ["cover", "passage", "wall", "structure:1", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Về nhà tìm ba dấu hiệu, nói ba câu có 看来",
});
