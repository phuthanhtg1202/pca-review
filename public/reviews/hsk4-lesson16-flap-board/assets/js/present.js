/* HSK 4B Lesson 16 on the class screen, one class session. Each text runs its own way:
   课文 1  the talk first, words by picture, a board, 把……了, say what you did
   课文 2  words by ear, a board, the talk, 并且, 说X就X
   课文 3  words acted out, a board, the reading, 说不定, pick the guess
   课文 4  words by picture, a board, the reading, 却, finish the turn, blanks, pictures, the flap board, a debate
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "jiayue", endImage: "assets/img/hero.webp", endSay: "学会接受变化，适应变化！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
  covers: { 1: { zh: "真可惜！", title: "Chuyến đi Nam Kinh phải hoãn", say: "真可惜！" }, 2: { zh: "怎么说变就变？", title: "Cuộc họp đổi giờ", say: "怎么说变就变？" }, 3: { zh: "做不做计划？", title: "Có cần lên kế hoạch không?", say: "做不做计划？" }, 4: { zh: "一切都变了！", title: "Đổi rồi, vẫn vui", say: "一切都变了！" }, big: { zh: "计划赶不上变化！", title: "Ôn cả bài", sub: "Ôn cả bài 16", say: "计划赶不上变化！" } },
  plan: { 1: [["把酒店取消了", "đã huỷ khách sạn"], ["做完了，并且很好", "làm xong, mà còn tốt"], ["说不定会下雨", "có khi trời mưa"], ["很累，却睡不着", "mệt mà lại không ngủ được"]] },
  warm: { 1: [["assets/img/w-shijianbiao.webp", "时间表", "thời gian biểu"], ["assets/img/w-guankan.webp", "观看", "xem"], ["assets/img/w-zengjia.webp", "增加", "tăng thêm"], ["assets/img/w-zaochen.webp", "早晨", "buổi sáng sớm"], ["assets/img/w-lvxing.webp", "旅行", "đi du lịch"], ["assets/img/w-shiwang.webp", "失望", "thất vọng"]] },
  kinds: {
    done(_, { add, K }) { const T = PCA_UNIT.do3; add("Nói bằng 把……了", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-two"><p class="q">${K.rich(t[0])}</p><p class="a ${on ? "is-new" : ""}">${on ? K.rich(t[1]) : K.rich("把……了。")}</p><p class="vi">${on ? t[2] : "Nói nốt câu."}</p></article>`; }, (f) => (f % 2 ? T[f >> 1][1] : T[f >> 1][0].replace("，……", "，"))); },
    quick(_, { add, K }) { const U = PCA_UNIT, T = U.quick; add("说……就……", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-two"><p class="q">${K.rich(`${t[0]} + ${t[1]}`)}</p><p class="a ${on ? "is-new" : ""}">${on ? K.rich(U.quickSay(t)) : K.rich("说……就……")}</p><p class="vi">${on ? t[2] : "Đổi nhanh đến bất ngờ."}</p></article>`; }, (f) => (f % 2 ? U.quickSay(T[f >> 1]) : "")); },
    maybe(_, { choose, K }) { PCA_UNIT.maybe.forEach(([q, a, b], i) => choose("Đoán xem", K.rich(q), i % 2 ? [b, a] : [a, b], a, { cls: "is-maybe", say: q.replace("，……", "，") })); },
    turn(_, { add, K }) { const T = PCA_UNIT.turn; add("Nhưng lại …", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-two"><p class="q">${K.rich(t[0])}</p><p class="a ${on ? "is-new" : ""}">${on ? K.rich(t[1]) : K.rich("却……")}</p><p class="vi">${on ? t[2] : "Đoán vế sau bằng 却."}</p></article>`; }, (f) => T[f >> 1][0] + (f % 2 ? T[f >> 1][1] : "")); },
    board(_, { add, K }) { const T = PCA_UNIT.board, tl = (t, n) => K.zh(t) + "<i></i>".repeat(n - t.length); add("Kế hoạch đổi rồi", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-flap ${on ? "is-new" : ""}"><div class="tm">${tl(t[0], 5)}</div><div class="to">${tl(on ? t[2] : t[1], 5)}</div><p class="q">${on ? K.rich(t[3]) : ""}</p><p class="vi">${on ? t[4] : "Đoán xem chuyện gì đã xảy ra."}</p></article>`; }, (f) => T[f >> 1][f % 2 ? 3 : 1]); },
    sides(_, { add, K }) { const T = PCA_UNIT.side; add("Tranh luận", 3, (f) => `<article class="s-side"><h2>${K.rich("做计划好，还是随意好？")}</h2><div>${T.map((t, i) => `<p class="${i < f ? "is-open" : ""}">${i < f ? K.rich(t[0]) : "？"}<span>${i < f ? t[1] : ""}</span></p>`).join("")}</div><p class="vi">Chia hai nhóm, mỗi nhóm nói ba lý do.</p></article>`, (f) => (f ? T[f - 1][0] : "做计划好，还是随意好？")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "words:reveal:1-3", "wall::4-9", "structure:1", "chain:1", "done"],
    2: ["cover", "words:listen:1-3", "wall::4-8", "dialogue", "structure:1", "quick"],
    3: ["cover", "words:act:1-3", "wall::4-11", "passage", "structure:1", "maybe"],
    4: ["cover", "words:reveal:1-3", "wall::4-13", "passage", "structure:1", "turn", "fill", "look", "board", "sides", "pair"],
    big: ["flash", "day:2-6", "cando", "end"],
  },
  end: "Về nhà viết lời khuyên cho một người bạn hay trễ việc, ít nhất 140 chữ",
});
