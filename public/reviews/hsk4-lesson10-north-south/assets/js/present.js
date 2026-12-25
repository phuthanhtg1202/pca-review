/* HSK 4 Lesson 10 on the class screen, one class session. Each text runs its own way:
   课文 1  five cities, the talk, words by picture, a board, 说什么也得, what must be done
   课文 2  words acted out, a board, the talk, 有的是, plenty of it
   课文 3  the board, words by ear, the reading, 而, south and north side by side
   课文 4  words by picture, the reading, 环保 or 浪费, 再次, blanks, pictures, plan a trip
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "tian", endImage: "assets/img/hero.webp", endSay: "南方不懂北方的冷！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
  covers: { 1: { zh: "太冷了！", title: "Từ Quảng Châu lên Cáp Nhĩ Tân", say: "太冷了！" }, 2: { zh: "我受得了！", title: "Nghỉ đông đi đâu?", say: "我受得了！" }, 3: { zh: "花城和冰城！", title: "Thành phố hoa, thành phố băng", say: "花城和冰城！" }, 4: { zh: "别浪费！", title: "Sống xanh bắt đầu từ mình", say: "别浪费！" }, big: { zh: "南方不懂北方的冷！", title: "Ôn cả bài", sub: "Ôn cả bài 10", say: "南方不懂北方的冷！" } },
  plan: { 1: [["说什么也得去", "Dù thế nào cũng phải …"], ["我有的是时间", "Có đầy …"], ["南方暖和，而北方冷", "…, còn …"], ["再次感谢您", "Lại một lần nữa …"]] },
  warm: { 1: [["assets/img/w-hanjia.webp", "寒假", "nghỉ đông"], ["assets/img/w-wendu.webp", "温度", "nhiệt độ"], ["assets/img/w-wuhui.webp", "误会", "hiểu lầm"], ["assets/img/w-zhiwu.webp", "植物", "cây cỏ"], ["assets/img/w-jujue.webp", "拒绝", "từ chối"], ["assets/img/w-laji.webp", "垃圾", "rác"]] },
  kinds: {
    trip(_, { add, K }) { const U = PCA_UNIT, T = U.trip; add("Đi lên phía bắc", T.length * 2, (f) => { const i = f >> 1, on = f % 2, t = T[i]; return `<article class="s-trip" style="--c:${t[4]}"><img src="${PCA_SRC(U.tripPics[i])}" alt=""><div><p class="deg">${on ? U.deg(t[1]) : "?"}</p><div class="q">${K.rich(on ? t[2] : t[0])}</div><p class="vi">${on ? t[3] : "Ở đây bao nhiêu độ?"}</p></div></article>`; }, (f) => T[f >> 1][f % 2 ? 2 : 0]); },
    must(_, { choose, K }) { PCA_UNIT.musts.forEach(([q, a, b], i) => choose("Dù thế nào cũng phải …", K.rich(q), i % 2 ? [b, a] : [a, b], a, { cls: "is-must", say: q.replace("，……", "") })); },
    lots(_, { add, K }) { const T = PCA_UNIT.lots; add("Có đầy …", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-lots ${on ? "is-on" : ""}"><p class="z">${K.rich(on ? t[1] : t[0])}</p><p class="vi">${on ? t[2] : "Nói là mình có rất nhiều nhé!"}</p></article>`; }, (f) => (f % 2 ? T[f >> 1][1] : "")); },
    ers(_, { add, K }) { const U = PCA_UNIT, T = U.ers; add("…, còn …", T.length * 3, (f) => { const t = T[Math.floor(f / 3)], k = f % 3; return `<article class="s-er"><div>${K.rich(t[0])}</div><div>${k ? `${k > 1 ? "<b lang='zh-CN'>而</b>" : ""}${K.rich(t[1])}` : "……"}</div><p class="vi">${k > 1 ? t[2] : k ? "Nối hai vế bằng 而." : "Còn phía kia thì sao?"}</p></article>`; }, (f) => { const t = T[Math.floor(f / 3)]; return [t[0], t[1], U.erSay(t)][f % 3]; }); },
    green(_, { add, K }) { const U = PCA_UNIT, T = U.greens; add("环保 hay 浪费?", T.length * 2, (f) => { const i = f >> 1, on = f % 2, t = T[i]; return `<article class="s-green">${U.greenPic(i)}<div><p class="q">${K.rich(t[0])}</p><p class="vi">${t[2]}</p><div class="two">${["环保", "浪费"].map((w) => `<p class="${on ? (w === t[1] ? "is-yes" : "is-no") : ""}">${K.rich(w)}</p>`).join("")}</div></div></article>`; }, (f) => T[f >> 1][f % 2]); },
  },
  flow: {
    1: ["cover", "plan", "warm", "trip", "dialogue", "words:reveal:1-4", "wall::5-10", "structure:1", "must"],
    2: ["cover", "words:act:1-3", "wall::4-8", "dialogue", "structure:1", "lots"],
    3: ["cover", "wall::5-10", "words:listen:1-4", "passage", "structure:1", "ers"],
    4: ["cover", "words:reveal:1-4", "wall::5-13", "passage", "green", "structure:1", "chain:1", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Về nhà viết về thời tiết quê bạn và cách bạn bảo vệ môi trường",
});
