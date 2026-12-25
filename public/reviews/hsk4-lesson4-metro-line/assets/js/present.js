/* HSK 4 Lesson 4 on the class screen, one class session. Each text runs its own way:
   课文 1  the talk first, words by picture, 得了/不了, can't-do sentences
   课文 2  words acted out, the talk, gaps, 再说, build
   课文 3  all the words, the reading, 既……又……, both sides
   课文 4  words by ear, the reading, 来得及, in time or not, too late for what, blanks, pictures, how do you get to school
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "tian", endImage: "assets/img/hero.webp", endSay: "很高兴能帮到你！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" d="M20 36C6 26 2 19 2 13A9 9 0 0 1 20 9a9 9 0 0 1 18 4c0 6-4 13-18 23z"/><path class="t" d="M12 20l6 6 11-12" fill="none"/></svg>',
  covers: { 1: { zh: "需要帮忙吗？", title: "Gặp người tốt bụng", say: "需要帮忙吗？" }, 2: { zh: "我帮您提！", title: "Giúp cô hàng xóm", say: "我帮您提！" }, 3: { zh: "骑车去吧！", title: "Đi gần thì đi bằng gì?", say: "骑车去吧！" }, 4: { zh: "来得及！", title: "Chu đáo ở ga tàu", say: "来得及！" }, big: { zh: "很高兴能帮到你！", title: "Ôn cả bài", sub: "Ôn cả bài 4", say: "很高兴能帮到你！" } },
  plan: { 1: [["买不了票", "Không … được"], ["……，再说……", "…, vả lại …"], ["既方便，又便宜", "Vừa … vừa …"], ["来得及，来不及", "Kịp, không kịp"]] },
  warm: { 1: [["assets/img/w-daizi.webp", "袋子", "cái túi"], ["assets/img/w-ganxie.webp", "感谢", "cảm ơn"], ["assets/img/w-zaocan.webp", "早餐", "bữa sáng"], ["assets/img/w-chengke.webp", "乘客", "hành khách"], ["assets/img/w-xianhua.webp", "鲜花", "hoa tươi"], ["assets/img/w-diandongche.webp", "电动车", "xe điện"]] },
  kinds: {
    cant(_, { add, K }) { const U = PCA_UNIT, T = U.cans; add("Không … được", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-cant"><p class="q">${K.rich(`${t[0]}。`)}</p><p class="z ${on ? "is-on" : ""}">${K.rich(t[1])}<b>${on ? K.rich("不了") : "？"}</b>${t[2] ? K.rich(t[2]) : ""}</p><p class="vi">${on ? t[3] : "Làm được hay không được?"}</p></article>`; }, (f) => (f % 2 ? U.canSay(T[f >> 1]) : `${T[f >> 1][0]}。`)); },
    time(_, { choose, K }) { PCA_UNIT.times.forEach(([q, a]) => choose("Kịp không?", K.rich(q), ["来得及", "来不及"], a, { cls: "is-time", say: q })); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "words:reveal:1-4", "wall::5-9", "structure:1", "cant"],
    2: ["cover", "words:act:1-4", "wall::5-9", "dialogue", "structure:1"],
    3: ["cover", "wall::5-10", "words:reveal:1-4", "passage", "structure:1"],
    4: ["cover", "words:listen:1-4", "wall::5-11", "passage", "structure:1", "time", "chain:1", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Về nhà kể một lần bạn giúp người khác",
});
