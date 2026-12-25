/* HSK 4B Lesson 17 on the class screen, one class session. Each text runs its own way:
   课文 1  the talk first, words by picture, a board, 你走你的吧, turn down an offer
   课文 2  words by ear, a board, the talk, 一A一B, make the pairs
   课文 3  words acted out, a board, the reading, 表扬, join two sentences, the watch
   课文 4  words by picture, a board, the reading, 连……都, finish it, blanks, pictures, an interview
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "tongle", endImage: "assets/img/hero.webp", endSay: "坚持锻炼，身体越来越好！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><circle class="t" cx="20" cy="20" r="14" fill="none"/><path class="o" d="M20 28c-7-5-9-8-9-11 0-3 2-5 4-5 2 0 4 1 5 3 1-2 3-3 5-3 2 0 4 2 4 5 0 3-2 6-9 11z"/></svg>',
  covers: { 1: { zh: "用不用我送你？", title: "Không cần đưa em về", say: "用不用我送你？" }, 2: { zh: "太浪费时间了！", title: "Ăn nhẹ rồi đi tập", say: "太浪费时间了！" }, 3: { zh: "进步真大！", title: "Một tháng ở phòng tập", say: "进步真大！" }, 4: { zh: "我们赢了！", title: "Môn bóng quốc dân", say: "我们赢了！" }, big: { zh: "运动让我更健康！", title: "Ôn cả bài", sub: "Ôn cả bài 17", say: "运动让我更健康！" } },
  plan: { 1: [["您走您的吧", "chị cứ đi đi ạ"], ["一来一回", "cả đi cả về"], ["表扬他有进步", "khen anh ấy tiến bộ"], ["连老人都打球", "ngay cả cụ già cũng chơi bóng"]] },
  warm: { 1: [["assets/img/w-suannai.webp", "酸奶", "sữa chua"], ["assets/img/w-binggan.webp", "饼干", "bánh quy"], ["assets/img/w-guozhi.webp", "果汁", "nước ép"], ["assets/img/w-jiaolian.webp", "教练", "huấn luyện viên"], ["assets/img/w-caochang.webp", "操场", "sân vận động"], ["assets/img/w-jianshenfang.webp", "健身房", "phòng tập"]] },
  kinds: {
    yours(_, { add, K }) { const T = PCA_UNIT.yours; add("Từ chối thật khéo", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-turnx"><p class="q">${K.rich(t[0])}</p><p class="a ${on ? "is-new" : ""}">${on ? K.rich(t[2]) : K.rich(`……${t[1]}……的吧，……`)}</p><p class="vi">${on ? t[3] : "Đáp lại sao cho lịch sự?"}</p></article>`; }, (f) => T[f >> 1][f % 2 ? 2 : 0]); },
    couple(_, { add, K }) { const T = PCA_UNIT.two; add("Đi thành cặp", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-turnx"><p class="q">${K.rich(t[0])}</p><p class="a is-huge ${on ? "is-new" : ""}">${on ? K.rich(t[1]) : K.rich("一……一……")}</p><p class="vi">${on ? t[2] : "Ghép thành bốn chữ."}</p></article>`; }, (f) => (f % 2 ? T[f >> 1][1] : "")); },
    praise(_, { add, K }) { const T = PCA_UNIT.praise; add("Khen hay chê?", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-turnx"><p class="q">${K.rich(t[0])}</p><p class="a ${on ? "is-new" : ""}">${on ? K.rich(t[3]) : K.rich(`${t[1]}${t[2]}……`)}</p><p class="vi">${on ? t[4] : "Ghép hai câu thành một."}</p></article>`; }, (f) => T[f >> 1][f % 2 ? 3 : 0]); },
    ring(_, { add, K }) { const U = PCA_UNIT, T = U.ring; add("Khép kín vòng tròn", T.length + 1, (f) => `<article class="s-ring"><div>${U.watch(T.map((_, i) => i).slice(0, f), f ? f - 1 : null)}</div><div><p class="q">${K.rich(f ? T[f - 1][1] : "今天你运动了吗？")}</p><p class="vi">${f ? T[f - 1][2] : "Đoán việc tiếp theo rồi nói một câu."}</p></div></article>`, (f) => (f ? T[f - 1][1] : "今天你运动了吗？")); },
    even(_, { add, K }) { const T = PCA_UNIT.even; add("Ngay cả …", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-turnx"><p class="q">${K.rich(on ? t[1] : t[0])}</p><p class="a ${on ? "is-new" : ""}">${on ? K.rich(t[2]) : K.rich("连……，更……")}</p><p class="vi">${on ? t[3] : "Nói lại, nhấn cho mạnh."}</p></article>`; }, (f) => (f % 2 ? T[f >> 1][1] + T[f >> 1][2] : T[f >> 1][0])); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "words:reveal:1-3", "wall::4-6", "structure:1", "chain:1", "yours"],
    2: ["cover", "words:listen:1-3", "wall::4-7", "dialogue", "structure:1", "couple"],
    3: ["cover", "words:act:1-3", "wall::4-13", "passage", "structure:1", "praise", "ring"],
    4: ["cover", "words:reveal:1-4", "wall::5-15", "passage", "structure:1", "even", "fill", "look", "pair"],
    big: ["flash", "day:2-6", "cando", "end"],
  },
  end: "Hỏi ba bạn về thói quen tập luyện rồi viết báo cáo, ít nhất 140 chữ",
});
