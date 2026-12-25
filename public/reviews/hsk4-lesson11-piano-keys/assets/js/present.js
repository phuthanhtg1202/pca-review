/* HSK 4B Lesson 11 on the class screen, one class session. Each text runs its own way:
   课文 1  words by picture, a board, the talk, 即使……也, hard but still learning, what follows
   课文 2  the talk first, words by ear, a board, 就是……也
   课文 3  words acted out, a board, the diary, 不是……而是, not this but that
   课文 4  the board, the reading, 就是说, blanks, pictures, good and bad of the net, a talk in pairs
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => '<i class="keys" aria-hidden="true"></i>', me: "liwen", endImage: "assets/img/hero.webp", endSay: "活到老学到老！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" d="M14 6l21-4v7l-17 3.500v18.500a7 6 0 1 1-4-5.400z"/><path class="t" d="M31 9v15" fill="none"/><ellipse class="o" cx="27" cy="27" rx="7" ry="6"/></svg>',
  covers: { 1: { zh: "真丰富啊！", title: "Dạo công viên", say: "真丰富啊！" }, 2: { zh: "线上还是线下？", title: "Lớp học số", say: "线上还是线下？" }, 3: { zh: "真棒！", title: "Nhật ký ngày thứ bảy", say: "真棒！" }, 4: { zh: "活到老学到老！", title: "Học để sống có ý nghĩa", say: "活到老学到老！" }, big: { zh: "重新当一回学生！", title: "Ôn cả bài", sub: "Ôn cả bài 11", say: "重新当一回学生！" } },
  plan: { 1: [["即使下雨，也……", "Dù mưa cũng …"], ["就是再忙，也……", "Bận mấy cũng …"], ["不是……，而是……", "Không phải … mà là …"], ["就是说", "Tức là"]] },
  warm: { 1: [["assets/img/w-ziliao.webp", "资料", "tài liệu"], ["assets/img/w-jiazhang.webp", "家长", "phụ huynh"], ["assets/img/w-fenshu.webp", "分数", "điểm số"], ["assets/img/w-wangye.webp", "网页", "trang web"], ["assets/img/w-gangqin.webp", "钢琴", "đàn piano"], ["assets/img/w-zixue.webp", "自学", "tự học"]] },
  kinds: {
    even(_, { choose, K }) { PCA_UNIT.even.forEach(([q, a, b], i) => choose("Dù … cũng …", K.rich(q), i % 2 ? [b, a] : [a, b], a, { cls: "is-even", say: q.replace("，……", "，") })); },
    notbut(_, { add, K }) { const U = PCA_UNIT, T = U.notbut; add("Không phải … mà là …", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-not"><p class="who">${K.rich(t[0])}</p><div><p class="no">${K.rich(`不是${t[1]}`)}</p><p class="yes ${on ? "is-new" : ""}">${on ? K.rich(`而是${t[2]}`) : "？"}</p></div><p class="vi">${on ? t[3] : "Vậy thật ra là gì? Cả lớp đoán nào!"}</p></article>`; }, (f) => (f % 2 ? U.notSay(T[f >> 1]) : "")); },
    effect(_, { add, K }) { const T = PCA_UNIT.effect, q = "网络给我们带来什么影响？"; add("Mạng tốt hay xấu?", 3, (f) => `<article class="s-eff"><p class="q">${K.rich(q)}</p><div>${T.map((t, i) => `<section class="${f > i ? "is-open" : ""}"><b>${i ? "Ảnh hưởng xấu" : "Ảnh hưởng tốt"}</b>${f > i ? `<p>${K.rich(t[0])}</p><i>${t[1]}</i>` : "<i>Mỗi nhóm nói một câu</i>"}</section>`).join("")}</div></article>`, (f) => (f ? T[f - 1][0] : q)); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:reveal:1-4", "wall::5-9", "dialogue", "structure:1", "chain:1", "even"],
    2: ["cover", "dialogue", "words:listen:1-4", "wall::5-12", "structure:1"],
    3: ["cover", "words:act:1-3", "wall::4-10", "passage", "structure:1", "notbut"],
    4: ["cover", "wall::1-10", "passage", "structure:1", "fill", "look", "effect", "pair"],
    big: ["flash", "day:2-6", "cando", "end"],
  },
  end: "Về nhà viết về cách học bạn thích nhất",
});
