/* HSK 4B Lesson 12 on the class screen, one class session. Each text runs its own way:
   课文 1  words by picture, a board, the talk, 不怎么, gentle no, whose clothes
   课文 2  words acted out, a board, the talk, two times 不, pick the right ending
   课文 3  the board, the reading, 无论, say it in every weather
   课文 4  words by ear, a board, the reading, 为了……而……, blanks, pictures, big or small family, a phone call
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => '<i class="rope" aria-hidden="true"></i>', me: "tongle", endImage: "assets/img/hero.webp", endSay: "老妈高兴比什么都强！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="t" d="M2 13q18 8 36 0" fill="none"/><path class="o" d="M13 4h6v32l-7-3zM21 4h6l1 29-7 3z"/></svg>',
  covers: { 1: { zh: "打七折！", title: "Mua áo len cho mẹ", say: "打七折！" }, 2: { zh: "对不起，奶奶！", title: "Tiểu Minh nổi cáu", say: "对不起，奶奶！" }, 3: { zh: "喂，妈妈！", title: "Dù bận mấy cũng gọi về nhà", say: "喂，妈妈！" }, 4: { zh: "真鲜啊！", title: "Bát canh gà của mẹ", say: "真鲜啊！" }, big: { zh: "幸福的家庭！", title: "Ôn cả bài", sub: "Ôn cả bài 12", say: "幸福的家庭！" } },
  plan: { 1: [["不怎么喜欢", "không thích lắm"], ["不能不来", "không thể không đến"], ["无论多忙，都……", "Dù bận đến đâu cũng …"], ["为了……而……", "Vì … mà …"]] },
  warm: { 1: [["assets/img/w-bizi.webp", "鼻子", "mũi"], ["assets/img/w-yonggan.webp", "勇敢", "dũng cảm"], ["assets/img/w-tuo.webp", "脱", "cởi"], ["assets/img/w-dazhe.webp", "打折", "giảm giá"], ["assets/img/w-maoyi.webp", "毛衣", "áo len"], ["assets/img/w-shangxin.webp", "伤心", "buồn"]] },
  kinds: {
    whose(_, { add, K }) { const T = PCA_UNIT.line6; add("Quần áo của ai?", T.length, (f) => `<article class="s-line"><p class="q">${K.rich(f ? T[f][1] : T[0][1])}</p><div class="ln6">${T.map((t, i) => `<figure class="${i === f ? "is-on" : i < f ? "is-past" : ""}">${PCA_UNIT.garment(i)}<figcaption>${K.rich(t[0])}</figcaption></figure>`).join("")}</div><p class="vi">${T[f][2]}</p></article>`, (f) => T[f][1]); },
    must(_, { choose, K }) { PCA_UNIT.must.forEach(([q, a, b], i) => choose("Chọn vế sau", K.rich(q), i % 2 ? [b, a] : [a, b], a, { cls: "is-must", say: q.replace("，……", "，") })); },
    nomatter(_, { add, K }) { const U = PCA_UNIT, T = U.nomatter; add("Dù … cũng …", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-any"><p class="a">${K.rich(`无论${t[0]}，`)}</p><p class="b ${on ? "is-new" : ""}">${on ? K.rich(`我${t[1]}。`) : "？"}</p><p class="vi">${on ? t[2] : "Mỗi bạn nói một vế sau."}</p></article>`; }, (f) => (f % 2 ? U.anySay(T[f >> 1]) : "")); },
    homes(_, { add, K }) { const T = PCA_UNIT.homes, q = "你喜欢大家庭还是小家庭？"; add("Gia đình lớn hay nhỏ?", 3, (f) => `<article class="s-home"><p class="q">${K.rich(q)}</p><div>${T.map((t, i) => `<section class="${f > i ? "is-open" : ""}"><b>${i ? "Gia đình nhỏ" : "Gia đình lớn"}</b>${f > i ? `<p>${K.rich(t[0])}</p><i>${t[1]}</i>` : "<i>Mỗi nhóm nói một lý do</i>"}</section>`).join("")}</div></article>`, (f) => (f ? T[f - 1][0] : q)); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:reveal:1-4", "wall::5-10", "dialogue", "structure:1", "chain:1", "whose"],
    2: ["cover", "words:act:1-3", "wall::4-10", "dialogue", "structure:1", "must"],
    3: ["cover", "wall::1-12", "passage", "structure:1", "nomatter"],
    4: ["cover", "words:listen:1-4", "wall::5-11", "passage", "structure:1", "fill", "look", "homes", "pair"],
    big: ["flash", "day:2-6", "cando", "end"],
  },
  end: "Về nhà gọi điện cho người thân, nói một câu bằng 无论",
});
