/* HSK 3 Lesson 8 on the class screen, one class session. Each part runs its own way:
   课文 1  pictures of the unit, a wall of words, the talk, keep on, build
   课文 2  the talk, words by ear, split verbs, change the word
   课文 3  a wall, the talk, how long since, four calendars, writing
   课文 4  the story, a wall, the pill box, before and after, blanks, pictures, talk in pairs
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "tian", endImage: "assets/img/hero.webp", endSay: "好好休息！",
  badge: '<svg class="flower" viewBox="0 0 48 32" aria-hidden="true"><rect class="o" x="2" y="5" width="44" height="22" rx="11"/><path class="p" d="M24 5h11a11 11 0 010 22H24z"/><path class="l" d="M12 11h9"/></svg>',
  covers: { 1: { zh: "别胖下去了！", title: "Ở phòng thể thao", say: "别胖下去了！" }, 2: { zh: "你怎么了？", title: "Đau tai", say: "你怎么了？" }, 3: { zh: "别担心！", title: "Nằm viện", say: "别担心！" }, 4: { zh: "睡前吃！", title: "Ra viện", say: "睡前吃！" }, big: { zh: "好好休息！", title: "Ôn cả bài", sub: "Ôn cả bài 8", say: "好好休息！" } },
  plan: { 1: [["再胖下去", "Nếu cứ tiếp tục như thế"], ["游完泳以后", "Xong việc này rồi mới việc kia"], ["已经两年了", "Đã bao lâu rồi"], ["睡前，饭后", "Trước khi ngủ, sau bữa ăn"]] },
  warm: { 1: [["assets/img/w-erduo.webp", "耳朵", "tai"], ["assets/img/w-tui.webp", "腿", "chân"], ["assets/img/w-fashao.webp", "发烧", "sốt"], ["assets/img/w-bingren.webp", "病人", "bệnh nhân"], ["assets/img/w-ganmao.webp", "感冒", "cảm"], ["assets/img/w-pang.webp", "胖", "béo"]] },
  kinds: {
    dose(_, { add, K }) { const U = PCA_UNIT, S = [[0, 4], [1, 1], [2, 0], [1, 3], [0, 2]];
      add("Uống lúc nào?", S.length * 2, (f) => { const [p, l] = S[f >> 1], on = f % 2, m = U.dose(p, l, 1); return `<article class="s-dose"><div class="c">${U.lids.map((x, i) => `<div class="${on && i === l ? "is-open" : ""}">${U.cell(i, [0, 1, 2].map((q) => on && i === l && q === p))}<b>${K.rich(x[0])}</b></div>`).join("")}</div><div class="q">${U.pillIcon(p)}<p class="z">${K.rich(on ? m[0] : "什么时候吃？")}</p></div><p class="vi">${on ? m[1] : "Nhìn hộp thuốc rồi đoán"}</p></article>`; }, (f) => (f % 2 ? U.dose(...S[f >> 1], 1)[0] : f ? "" : "什么时候吃？")); },
    since(_, { add, K }) { const T = [["结婚", "三年", "他们结婚三年了。", "Họ cưới ba năm rồi."], ["来中国", "半年", "他来中国半年了。", "Anh ấy đến Trung Quốc nửa năm rồi."], ["回家", "两个月", "她回家两个月了。", "Bạn ấy về nhà hai tháng rồi."], ["住院", "五天", "爷爷住院五天了。", "Ông nằm viện năm ngày rồi."]];
      add("Đã bao lâu rồi?", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-since"><div class="r"><b>${K.rich(t[0])}</b><i>${K.rich(t[1])}</i><b>${K.rich("今天")}</b></div><p class="z">${K.rich(on ? t[2] : "多长时间了？")}</p><p class="vi">${on ? t[3] : "Nói cả câu"}</p></article>`; }, (f) => (f % 2 ? T[f >> 1][2] : f ? "" : "多长时间了？")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "wall", "dialogue", "structure:1", "build:1"],
    2: ["cover", "dialogue", "words:listen", "structure:1", "chain:1"],
    3: ["cover", "wall", "dialogue", "structure:1", "since", "write"],
    4: ["cover", "passage", "wall", "dose", "structure:1", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Về nhà kể một thói quen tốt cho sức khoẻ",
});
