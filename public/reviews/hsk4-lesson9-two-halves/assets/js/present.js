/* HSK 4 Lesson 9 on the class screen, one class session. Each text runs its own way:
   课文 1  the talk first, words by picture, a board, 不……也……, say the other half
   课文 2  words acted out, the talk, 尽管, choose the half that fits
   课文 3  the board, words by ear, the reading, 此, from talking to writing
   课文 4  five meetings, words, the reading, 从来, never yet, blanks, pictures, talk about a friend
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "yixue", endImage: "assets/img/hero.webp", endSay: "遇见你，刚刚好！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
  covers: { 1: { zh: "你怎么知道？", title: "Sinh nhật của Gia Nguyệt", say: "你怎么知道？" }, 2: { zh: "祝他们幸福！", title: "Đôi vợ chồng mới", say: "祝他们幸福！" }, 3: { zh: "他人真好！", title: "May mắn nhân đôi", say: "他人真好！" }, 4: { zh: "遇见你真好！", title: "Yêu thì phải vun đắp", say: "遇见你真好！" }, big: { zh: "遇见你，刚刚好！", title: "Ôn cả bài", sub: "Ôn cả bài 9", say: "遇见你，刚刚好！" } },
  plan: { 1: [["我不说你也懂", "Không … cũng …"], ["尽管……但是……", "Mặc dù … nhưng …"], ["此次、此人、此事", "Này (văn viết)"], ["我从来没去过", "Chưa bao giờ …"]] },
  warm: { 1: [["assets/img/w-langman.webp", "浪漫", "lãng mạn"], ["assets/img/w-rensheng.webp", "人生", "cuộc đời"], ["assets/img/w-qiaokeli.webp", "巧克力", "sô cô la"], ["assets/img/w-zhichi.webp", "支持", "ủng hộ"], ["assets/img/w-naixin.webp", "耐心", "kiên nhẫn"], ["assets/img/w-zhu.webp", "祝", "chúc"]] },
  kinds: {
    still(_, { add, K }) { const U = PCA_UNIT, T = U.stills; add("Không … cũng …", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-two ${on ? "is-met" : ""}"><div><p>${K.rich(t[0])}</p></div><div><p>${on ? K.rich(t[1]) : "……也……"}</p></div><p class="vi">${on ? t[2] : "Nửa còn lại là gì?"}</p></article>`; }, (f) => (f % 2 ? U.stillSay(T[f >> 1]) : T[f >> 1][0])); },
    though(_, { choose, K }) { PCA_UNIT.thoughs.forEach(([q, a, b], i) => choose("Mặc dù … nhưng …", K.rich(q), i % 2 ? [b, a] : [a, b], a, { cls: "is-though", say: q.replace("，……", "") })); },
    ci(_, { add, K }) { const T = PCA_UNIT.cis; add("Nói và viết", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-two ${on ? "is-met" : ""}"><div><p>${K.rich(t[0])}</p></div><div><p>${on ? K.rich(t[1]) : "此……"}</p></div><p class="vi">${on ? t[2] : "Khi viết thì nói thế nào?"}</p></article>`; }, (f) => T[f >> 1][f % 2]); },
    meet(_, { add, K }) { const U = PCA_UNIT, T = U.meets; add("Năm lần gặp gỡ", T.length * 2, (f) => { const i = f >> 1, on = f % 2; return `<article class="s-meet ${on ? "is-met" : ""}"><div class="yu-h">${U.half(i, 0)}</div><div class="yu-h">${U.half(i, 1)}</div><div class="cap">${on ? `<p class="q">${K.rich(T[i][1])}</p><p class="vi">${T[i][2]}</p>` : `<p class="vi">Hai người này gặp nhau ở đâu, vì sao?</p>`}</div></article>`; }, (f) => (f % 2 ? T[f >> 1][1] : "")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "words:reveal:1-4", "wall::5-10", "structure:1", "still"],
    2: ["cover", "words:act:1-3", "wall::4-8", "dialogue", "structure:1", "though"],
    3: ["cover", "wall::5-12", "words:listen:1-4", "passage", "structure:1", "ci"],
    4: ["cover", "meet", "words:reveal:1-4", "wall::5-10", "passage", "structure:1", "chain:1", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Về nhà viết về một người bạn mà bạn thấy may mắn vì đã gặp",
});
