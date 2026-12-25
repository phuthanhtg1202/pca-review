/* HSK 4B Lesson 15 on the class screen, one class session. Each text runs its own way:
   课文 1  the talk first, words by picture, a board, 再也不, pick the ending
   课文 2  words by ear, a board, the talk, 由, who does it
   课文 3  words acted out, a board, the reading, 把 with a doubled verb, the mirror
   课文 4  the board, the reading, 不如, which is better, blanks, pictures, a job interview
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "liwen", endImage: "assets/img/hero.webp", endSay: "不论结果怎么样，肯定有帮助！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="t" d="M6 4l14 10L34 4" fill="none"/><path class="o" d="M15 12h10l5 16-10 11-10-11z"/></svg>',
  covers: { 1: { zh: "你在忙什么呢？", title: "Dạo này bạn bận gì?", say: "你在忙什么呢？" }, 2: { zh: "有点儿紧张！", title: "Kể chuyện phỏng vấn", say: "有点儿紧张！" }, 3: { zh: "我通过了！", title: "Tin nhắn báo đỗ", say: "我通过了！" }, 4: { zh: "自己做一遍！", title: "Thực tập học được gì?", say: "自己做一遍！" }, big: { zh: "新的开始！", title: "Ôn cả bài", sub: "Ôn cả bài 15", say: "新的开始！" } },
  plan: { 1: [["再也不迟到了", "từ nay không đến muộn nữa"], ["由负责人来面试", "do người phụ trách phỏng vấn"], ["把头发理了理", "cắt tóc một chút"], ["坐公交不如坐地铁", "xe buýt không bằng tàu điện ngầm"]] },
  warm: { 1: [["assets/img/w-gongchang.webp", "工厂", "nhà máy"], ["assets/img/w-jingzi.webp", "镜子", "gương"], ["assets/img/w-lifa.webp", "理发", "cắt tóc"], ["assets/img/w-mianshi.webp", "面试", "phỏng vấn"], ["assets/img/w-duanxin.webp", "短信", "tin nhắn"], ["assets/img/w-biyesheng.webp", "毕业生", "sinh viên tốt nghiệp"]] },
  kinds: {
    never(_, { choose, K }) { PCA_UNIT.never.forEach(([q, a, b], i) => choose("再也不 hay 再也没?", K.rich(q), i % 2 ? [b, a] : [a, b], a, { cls: "is-never", say: q.replace("……", "") })); },
    who(_, { add, K }) { const T = PCA_UNIT.who; add("Việc này do ai làm?", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-who"><p class="q">${K.rich(t[0])}</p><p class="a ${on ? "is-new" : ""}">${on ? K.rich(t[1]) : K.rich("由……")}</p><p class="vi">${on ? t[2] : "Trả lời bằng 由."}</p></article>`; }, (f) => T[f >> 1][f % 2]); },
    glass(_, { add, K }) { const T = PCA_UNIT.jobs; add("Trước buổi phỏng vấn", T.length + 1, (f) => `<article class="s-glass"><div class="gl ${T.map((_, i) => (i < f ? `d${i}` : "")).join(" ")}">${PCA_UNIT.candidate()}<i class="dust"></i></div><div><p class="q">${K.rich(f ? T[f - 1][1] : "明天要面试了，怎么准备？")}</p><p class="vi">${f ? T[f - 1][2] : "Nhìn người trong gương, nói xem cần làm gì."}</p></div></article>`, (f) => (f ? T[f - 1][1] : "明天要面试了，怎么准备？")); },
    less(_, { add, K }) { const U = PCA_UNIT, T = U.less; add("Cái nào hơn?", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-less"><div><p>${K.rich(t[0])}</p><b>&lt;</b><p class="up">${K.rich(t[1])}</p></div><p class="a ${on ? "is-new" : ""}">${on ? K.rich(U.lessSay(t)) : K.rich("……不如……")}</p><p class="vi">${on ? t[3] : "Nói trọn câu bằng 不如."}</p></article>`; }, (f) => (f % 2 ? U.lessSay(T[f >> 1]) : "")); },
    ask(_, { add, K }) { const T = PCA_UNIT.ask; add("Phỏng vấn thử", T.length, (f) => `<article class="s-iv"><p class="vi">Một bạn hỏi, một bạn trả lời, rồi đổi vai.</p>${T.map((t, i) => `<div class="${i <= f ? "is-open" : ""}"><p>${i <= f ? K.rich(t[0]) : "？"}</p><i>${i <= f ? t[1] : ""}</i></div>`).join("")}</article>`, (f) => T[f][0]); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "words:reveal:1-4", "wall::5-10", "structure:1", "chain:1", "never"],
    2: ["cover", "words:listen:1-3", "wall::4-10", "dialogue", "structure:1", "who"],
    3: ["cover", "words:act:1-3", "wall::4-8", "passage", "structure:1", "glass"],
    4: ["cover", "wall::1-9", "passage", "structure:1", "less", "fill", "look", "ask", "pair"],
    big: ["flash", "day:2-6", "cando", "end"],
  },
  end: "Về nhà viết cho bạn một danh sách lời khuyên khi đi xin việc",
});
