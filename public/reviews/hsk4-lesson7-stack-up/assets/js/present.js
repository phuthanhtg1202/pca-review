/* HSK 4 Lesson 7 on the class screen, one class session. Each text runs its own way:
   课文 1  words by picture, two boards, the talk, 在……方面, good at what
   课文 2  the talk first, words acted out, 既然……就, what follows
   课文 3  words by ear, the reading, 拿……来说
   课文 4  the board, the reading, 使, what makes what, change jobs or stay, blanks, pictures, a job interview
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "colleague", endImage: "assets/img/hero.webp", endSay: "先把基础打好！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" d="M3 28C3 12 11 6 20 6s17 6 17 22z"/><path class="o" d="M1 29h38v5H1z"/><path class="t" d="M12 21l6 5 10-11" fill="none"/></svg>',
  covers: { 1: { zh: "打扰您一下！", title: "Báo cáo với giám đốc", say: "打扰您一下！" }, 2: { zh: "提前准备好！", title: "Chuẩn bị đi công tác", say: "提前准备好！" }, 3: { zh: "谈成了！", title: "Mỗi khách một cách", say: "谈成了！" }, 4: { zh: "打好基础！", title: "Đổi việc hay làm tiếp?", say: "打好基础！" }, big: { zh: "先把基础打好！", title: "Ôn cả bài", sub: "Ôn cả bài 7", say: "先把基础打好！" } },
  plan: { 1: [["在内容方面", "Về mặt …"], ["既然来了，就……", "Đã … thì …"], ["拿购物来说", "Lấy … mà nói"], ["使我很高兴", "Khiến …"]] },
  warm: { 1: [["assets/img/w-shichang.webp", "市场", "chợ, thị trường"], ["assets/img/w-xiangfa.webp", "想法", "ý tưởng"], ["assets/img/w-darao.webp", "打扰", "làm phiền"], ["assets/img/w-tan.webp", "谈", "nói chuyện, bàn"], ["assets/img/w-jihua.webp", "计划", "kế hoạch"], ["assets/img/w-chuchai.webp", "出差", "đi công tác"]] },
  kinds: {
    since(_, { choose, K }) { PCA_UNIT.since.forEach(([q, a, b], i) => choose("Đã … thì …", K.rich(q), i % 2 ? [b, a] : [a, b], a, { cls: "is-since", say: q.replace("，……", "，") })); },
    make(_, { add, K }) { const U = PCA_UNIT, T = U.makes; add("Khiến …", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-make"><div class="ln">${K.rich(t[0])}<b>${on ? K.rich("使") : "？"}</b>${on ? K.rich(t[2]) : K.rich(t[1])}</div><p class="vi">${on ? t[3] : "Điều này làm gì thay đổi?"}</p></article>`; }, (f) => (f % 2 ? U.makeSay(T[f >> 1]) : "")); },
    debate(_, { add, K }) { const T = PCA_UNIT.debate; add("Tranh luận", 3, (f) => `<article class="s-deb"><p class="q">${K.rich("换工作，还是继续做？")}</p><div>${T.map((t, i) => `<section class="${f > i ? "is-open" : ""}"><b lang="zh-CN">${i ? "继续做" : "换工作"}</b>${f > i ? `<p>${K.rich(t[0])}</p><i>${t[1]}</i>` : `<i>${i ? "Làm tiếp" : "Đổi việc"}: vì sao?</i>`}</section>`).join("")}</div></article>`, (f) => (f ? T[f - 1][0] : "换工作，还是继续做？")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:reveal:1-4", "wall::5-12", "dialogue", "structure:1", "chain:1"],
    2: ["cover", "dialogue", "words:act:1-4", "wall::5-8", "structure:1", "since"],
    3: ["cover", "words:listen:1-4", "wall::5-10", "passage", "structure:1"],
    4: ["cover", "wall::4-9", "words:reveal:1-3", "passage", "structure:1", "make", "debate", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Về nhà viết về công việc bạn muốn làm",
});
