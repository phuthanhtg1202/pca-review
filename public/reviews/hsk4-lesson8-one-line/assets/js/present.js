/* HSK 4 Lesson 8 on the class screen, one class session. Each text runs its own way:
   课文 1  the talk first, words by picture, two boards, 不管, whatever happens
   课文 2  words acted out, the talk, 否则, or else
   课文 3  the board, words by ear, the reading, 跟……相比, what you like more
   课文 4  words by picture, the reading, 有A有B, two by two, blanks, pictures, plan a weekend
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "anni", endImage: "assets/img/hero.webp", endSay: "该放松时就放松！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
  covers: { 1: { zh: "出去玩吧！", title: "Ra ngoài thư giãn", say: "出去玩吧！" }, 2: { zh: "别熬夜了！", title: "Đèn đỏ của cơ thể", say: "别熬夜了！" }, 3: { zh: "学会放松！", title: "Học cách thư giãn", say: "学会放松！" }, 4: { zh: "去哪儿好呢？", title: "Đi đâu cho thư thái?", say: "去哪儿好呢？" }, big: { zh: "该放松时就放松！", title: "Ôn cả bài", sub: "Ôn cả bài 8", say: "该放松时就放松！" } },
  plan: { 1: [["不管去哪儿，都……", "Dù … cũng …"], ["早点儿睡，否则……", "…, nếu không thì …"], ["跟去年相比", "So với …"], ["有山有水", "Có … có …"]] },
  warm: { 1: [["assets/img/w-canguan.webp", "参观", "tham quan"], ["assets/img/w-jiaban.webp", "加班", "làm thêm giờ"], ["assets/img/w-xiajiang.webp", "下降", "giảm xuống"], ["assets/img/w-fengjing.webp", "风景", "phong cảnh"], ["assets/img/w-chengzuo.webp", "乘坐", "đi xe, tàu"], ["assets/img/w-maozi.webp", "帽子", "cái mũ"]] },
  kinds: {
    any(_, { add, K }) { const U = PCA_UNIT, T = U.anys; add("Dù … cũng …", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-any ${on ? "is-calm" : ""}"><p class="q">${K.rich(`不管${t[0]}，`)}</p><p class="z">${on ? K.rich(t[1]) : "……"}</p><p class="vi">${on ? t[2] : "Thế nào thì kết quả vẫn vậy. Kết quả là gì?"}</p></article>`; }, (f) => (f % 2 ? U.anySay(T[f >> 1]) : `不管${T[f >> 1][0]}`)); },
    else(_, { choose, K }) { PCA_UNIT.elses.forEach(([q, a, b], i) => choose("Nếu không thì …", K.rich(q), i % 2 ? [b, a] : [a, b], a, { cls: "is-else", say: q.replace("，否则……", "，否则") })); },
    both(_, { add, K }) { const T = PCA_UNIT.boths; add("Có … có …", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-both"><div><p>${on ? `<i lang="zh-CN">有</i>` : ""}${K.rich(t[0])}</p><p>${on ? `<i lang="zh-CN">有</i>` : ""}${K.rich(t[1])}</p></div><p class="z">${on ? K.rich(t[2]) : "有……有……"}</p><p class="vi">${on ? t[3] : "Ghép hai chữ này lại nhé!"}</p></article>`; }, (f) => (f % 2 ? T[f >> 1][2] : "")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "words:reveal:1-4", "wall::5-10", "structure:1", "any"],
    2: ["cover", "words:act:1-4", "wall::5-9", "dialogue", "structure:1", "else"],
    3: ["cover", "wall::4-9", "words:listen:1-3", "passage", "structure:1", "chain:1"],
    4: ["cover", "words:reveal:1-4", "wall::5-10", "passage", "structure:1", "both", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Về nhà viết về một nơi bạn từng đi chơi",
});
