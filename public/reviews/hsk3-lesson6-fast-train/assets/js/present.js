/* HSK 3 Lesson 6 on the class screen, one class session. Each part runs its own way:
   课文 1  words by ear, the talk, it is time to, change the word
   课文 2  the talk, a wall of words, if ... then, finish the sentence, build
   课文 3  a wall of words, the talk, the cabin changes, the rule, writing
   课文 4  the story as one page, a wall, blanks, pictures, plan a trip
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "liwen", endImage: "assets/img/hero.webp", endSay: "越来越快！",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M8 6h32q6 0 6 6v24q0 6-6 6H8q-6 0-6-6V12q0-6 6-6z"/><path class="p" d="M6 32q18-10 36 0v2q0 4-4 4H10q-4 0-4-4z"/><circle class="c" cx="32" cy="17" r="5"/></svg>',
  covers: { 1: { zh: "该买票了！", title: "Mua vé đi Thượng Hải", say: "该买票了！" }, 2: { zh: "小心点儿！", title: "Đi nhầm đường", say: "小心点儿！" }, 3: { zh: "别分开！", title: "Vào ga", say: "别分开！" }, 4: { zh: "又安静又舒服！", title: "Kể chuyện chuyến đi", say: "又安静又舒服！" }, big: { zh: "越来越快！", title: "Ôn cả bài", sub: "Ôn cả bài 6", say: "越来越快！" } },
  plan: { 1: [["该买票了", "Nói đến lúc phải làm gì"], ["如果……就……", "Nói nếu … thì …"], ["人越来越多", "Càng lúc càng …"], ["又安静又舒服", "Nghe kể chuyến đi tàu"]] },
  warm: { 1: [["assets/img/w-gaotie.webp", "高铁", "tàu cao tốc"], ["assets/img/w-jianpiao.webp", "检票", "soát vé"], ["assets/img/w-erji.webp", "耳机", "tai nghe"], ["assets/img/w-lukou.webp", "路口", "ngã tư"], ["assets/img/w-honglvdeng.webp", "红绿灯", "đèn giao thông"], ["assets/img/w-shafa.webp", "沙发", "ghế sofa"]] },
  kinds: {
    iff(_, { add, K }) { const T = [["如果明天下雨，", "我就在家看书。", "Nếu mai mưa, tôi ở nhà đọc sách."], ["如果你累了，", "就休息一会儿。", "Nếu bạn mệt thì nghỉ một lát."], ["如果有时间，", "我就去上海玩几天。", "Nếu có thời gian, tôi sẽ đi Thượng Hải chơi mấy hôm."]]; add("Nếu … thì …", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-iff"><p class="a">${K.rich(t[0])}</p><p class="b${on ? " is-on" : ""}">${on ? K.rich(t[1]) : "……就……"}</p><p class="v">${on ? t[2] : "Mỗi bạn nói một cách kết câu"}</p></article>`; }, (f) => T[f >> 1][0] + (f % 2 ? T[f >> 1][1] : "")); },
    ride(_, { add, K }) { const U = PCA_UNIT, S = [[[0, 1, 2], [3, 1, 2], 0, 1], [[2, 0, 2], [2, 4, 2], 1, 1], [[2, 2, 2], [2, 2, 4], 2, 1], [[2, 2, 2], [2, 2, 0], 2, 0], [[1, 4, 2], [1, 1, 2], 1, 0]];
      add("Có gì thay đổi?", S.length * 3, (f) => { const s = S[Math.floor(f / 3)], k = f % 3, w = U.grow(s[2], s[3]); return `<article class="s-ride${k ? " is-run" : ""}"><div class="v">${U.cabin(k ? s[1] : s[0])}</div><p class="z">${K.rich(k === 2 ? w[0] : k ? "怎么样了？" : U.dials[s[2]].n + "……")}</p><p class="vi">${k === 2 ? w[1] : k ? "Nói bằng 越来越" : "Nhìn kỹ rồi bấm tiếp"}</p></article>`; }, (f) => (f % 3 === 2 ? U.grow(S[Math.floor(f / 3)][2], S[Math.floor(f / 3)][3])[0] : f % 3 ? "怎么样了？" : "")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:listen", "dialogue", "structure:1", "chain:1"],
    2: ["cover", "dialogue", "wall", "structure:1", "iff", "build:1"],
    3: ["cover", "wall", "dialogue", "ride", "structure:1", "write"],
    4: ["cover", "passage", "wall", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Về nhà nói một câu có 越来越 về chính mình",
});
