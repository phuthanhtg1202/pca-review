/* HSK 1 Lesson 5 on the class screen, one class session. Each part runs its own way:
   课文 1  the book's warm-up pictures, words, the talk, days of the week, read dates off a calendar sheet, 是 or not
   课文 2  the talk first, dishes on a wall, 会 / 不会, change the dish, gaps in the talk
   课文 3  act the words out, the talk, 真 / 很, roles, a sentence step by step
   练习    pictures from the book, blanks, the group game
   复习    a quick quiz, the week, can-do */
PcaPresent.start({
  coverArt: ({ L, big }) => `<span class="week" lang="zh-CN">${[..."一二三四五六日"].map((c, i) => `<i class="${i === (big ? 6 : +L.id - 1) ? "on" : ""}">${c}</i>`).join("")}</span>`, me: "tongle", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><rect class="o" x="5" y="8" width="38" height="36" rx="5"/><path class="t" d="M5 18V13a5 5 0 0 1 5-5h28a5 5 0 0 1 5 5v5z"/><path class="p" d="M29 21c-8-2-14 2-14 9s6 10 11 9 9-5 8-11-6-9-13-7"/></svg>',
  covers: { 1: { title: "Hôm nay ngày mấy, thứ mấy?", say: "今天几号？" }, 2: { zh: "你会吗？", title: "Ai biết nấu ăn giơ tay!", say: "你会做饭吗？" }, 3: { zh: "真好看！", title: "Khen máy tính mới của đồng nghiệp", say: "真好看！" }, 4: { title: "Ai biết làm nhiều thứ nhất?", say: "你们会做饭吗？" }, big: { zh: "星期天", title: "Cuối tuần rồi, ôn lại nào", sub: "Ôn cả bài 5", say: "星期天" } },
  plan: { 1: [["几号", "Ngày, tháng, thứ"], ["做饭", "Nói mình biết làm gì với 会"], ["新电脑", "Khen và nói mình thích"], ["会不会", "Luyện tập và trò chơi nhóm"]] },
  warm: { 1: [["assets/img/w-hao.webp", "五月", "tháng Năm"], ["assets/img/w-xiuxi.webp", "休息", "nghỉ ngơi"], ["assets/img/w-jiaozi.webp", "饺子", "sủi cảo"], ["assets/img/w-diannao.webp", "电脑", "máy tính"], ["assets/img/w-zuofan.webp", "做饭", "nấu ăn"], ["assets/img/w-xingqi.webp", "星期一", "thứ Hai"]] },
  kinds: {
    /* a calendar sheet appears, the class says the date, then it is written and read */
    dates(_, { add, K }) { const V = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"], n = K.U.num, P = [[9, 8], [5, 1], [10, 22], [12, 30], [2, 14]].map(([m, d]) => { const w = new Date(new Date().getFullYear(), m - 1, d).getDay(); return { m, d, v: V[w], z: `${n(m)}月${n(d)}号`, w: `星期${K.U.WEEK[w]}` }; });
      add("Đọc ngày trên lịch", P.length * 2, (f) => { const p = P[f >> 1]; return `<article class="s-date"><div class="page"><p>Tháng ${p.m}</p><p>${p.d}</p><p>${p.v}</p></div><p class="han">${f % 2 ? `${K.zh(p.z)}，${K.zh(p.w)}` : ""}</p></article>`; }, (f) => { const p = P[f >> 1]; return f % 2 ? [[`${n(p.m)}月`], [`${n(p.d)}号`], [p.w]] : ""; }); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:reveal", "dialogue", "table:2", "structure:1", "dates", "structure:3"],
    2: ["cover", "dialogue", "wall", "structure:1", "chain", "cloze", "write"],
    3: ["cover", "words:act", "dialogue", "structure:1", "build", "roles"],
    4: ["cover", "look", "fill", "pair"],
    big: ["match", "day:4-6", "cando", "end"],
  },
  end: "Hôm nay học xong rồi, nghỉ thôi. Hẹn gặp lại ở bài 6!",
});
