/* HSK 2 Lesson 13 on the class screen, one class session. Each part runs its own way:
   课文 1  words with the picture, the talk, gifts on the board, the rule
   课文 2  the talk first, words with actions, count the strokes, the rule, build
   课文 3  words by ear, the talk, the rule, ask round, writing
   课文 4  the diary as one page, blanks, pictures, swap gifts in pairs
   复习    a quick look, spin the wheel, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "jiayue", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><g class="o"><circle cx="24" cy="10" r="9"/><circle cx="37" cy="20" r="9"/><circle cx="32" cy="36" r="9"/><circle cx="16" cy="36" r="9"/><circle cx="11" cy="20" r="9"/></g><circle class="p" cx="24" cy="24" r="8"/></svg>',
  covers: { 1: { zh: "送给谁？", title: "Quà năm mới cho cô", say: "送给谁？" }, 2: { zh: "多一笔！", title: "Thiếu một nét rồi!", say: "多一笔！" }, 3: { zh: "贵一点儿！", title: "Quyển vở gấu trúc", say: "贵一点儿！" }, 4: { zh: "过个新年", title: "Nhật ký cuối năm", say: "过个新年" }, big: { zh: "新年快乐！", title: "Năm mới, ôn cả bài", sub: "Ôn cả bài 13", say: "新年快乐！" } },
  plan: { 1: [["送给谁？", "Nói tặng ai cái gì"], ["多一笔！", "Nói hơn đúng bao nhiêu"], ["贵一点儿！", "Nói hơn một chút"], ["过个新年", "Đọc nhật ký cuối năm"]] },
  warm: { 1: [["assets/img/w-hua.webp", "花", "hoa"], ["assets/img/w-xinnian.webp", "新年", "năm mới"], ["assets/img/w-xiwang.webp", "希望", "mong"], ["assets/img/w-xishoujian.webp", "洗手间", "nhà vệ sinh"]] },
  kinds: {
    give(_, { add, K }) { const U = PCA_UNIT, T = [[0, 0], [1, 2], [2, 0], [2, 3]]; add("Tặng ai cái gì?", T.length * 2, (f) => { const [p, g] = T[f >> 1], s = U.give(p, g); return `<article class="s-give">${U.chalk}<div><p class="z">${K.rich(f % 2 ? s[0] : "你送给谁什么？")}</p><p class="v">${f % 2 ? s[1] : "Nhìn bảng, nói cả câu"}</p></div><div class="ps">${U.people.map((x, i) => `<div class="${i === p ? "is-on" : ""}"><b>${K.rich(x[0])}</b>${U.person(i)}${i === p ? U.gift(g) : ""}</div>`).join("")}</div></article>`; }, (f) => (f % 2 ? U.give(...T[f >> 1])[0] : "你送给谁什么？")); },
    pens(_, { add, K }) { const U = PCA_UNIT; add("Hơn nhau mấy nét?", U.pens.length * 2, (f) => { const [a, b] = U.pens[f >> 1]; return `<article class="s-pens"><div class="cs"><span lang="zh-CN">${a}</span><span lang="zh-CN">${b}</span></div><p class="z">${f % 2 ? K.rich(U.more(f >> 1)) : "Đếm nét, rồi nói cả câu"}</p></article>`; }, (f) => (f % 2 ? U.more(f >> 1) : "")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:reveal", "dialogue", "give", "structure:1"],
    2: ["cover", "dialogue", "words:act", "pens", "structure:1", "build:1"],
    3: ["cover", "words:listen", "dialogue", "structure:1", "chain:1", "write"],
    4: ["cover", "passage", "fill", "look", "pair"],
    big: ["flash", "spin", "day:2-5", "cando", "end"],
  },
  end: "Hôm nay cả lớp đã tặng quà, đếm nét chữ và đón năm mới. Hẹn gặp ở bài 14!",
});
