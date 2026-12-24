/* HSK 1 Lesson 6 on the class screen, one class session. Each part runs its own way:
   warm-up  the book's six pictures
   课文 1   three words, the talk, read real phone numbers digit by digit, ask a neighbour for the number
   课文 2   all words on one wall, the talk, 想, 去 + place + action, change the shopping list
   课文 3   words from pictures, the talk in the family, 怎么, build the long sentence, roles
   练习     describe the pictures, blanks, what do you want to eat
   复习     match, messages, can-do */
PcaPresent.start({
  coverArt: ({ L, big }) => `<span class="app" lang="zh-CN">${big ? "信" : L.icon}</span>`, me: "jiayue", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M6 22C6 12 14 6 24 6s18 6 18 15-8 15-18 15c-2 0-5 0-7-1l-9 6 2-9c-3-3-4-6-4-10z"/><path class="p" d="M15 21l6 6 12-12" fill="none" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  covers: { 1: { zh: "手机号", title: "Lý Văn xin số của Gia Nguyệt", say: "手机号" }, 2: { zh: "去哪儿？", title: "Mai đi đâu, mua gì?", say: "你去哪儿？" }, 3: { zh: "吃什么？", title: "Cả nhà bàn chuyện ăn tối", say: "你想吃什么？" }, 4: { zh: "想吃什么？", title: "Thứ Hai, thứ Ba, thứ Bảy ăn gì?", say: "你想吃什么？" }, big: { zh: "好的！", title: "Sáu tin nhắn đang chờ cả lớp", sub: "Ôn cả bài 6", say: "好的。" } },
  plan: { 1: [["手机号", "Đọc và hỏi số điện thoại"], ["超市", "Muốn đi đâu, để làm gì"], ["吃晚饭", "Ăn gì, đi bằng gì"], ["说一说", "Lên kế hoạch cùng bạn"]] },
  warm: { 1: [["assets/img/w-chaoshi.webp", "超市", "siêu thị"], ["assets/img/w-shouji.webp", "手机", "điện thoại"], ["assets/img/w-niunai.webp", "牛奶", "sữa"], ["assets/img/w-mifan.webp", "米饭", "cơm"], ["assets/img/w-chuzuche.webp", "出租车", "taxi"], ["assets/img/w-wanfan.webp", "晚饭", "bữa tối"]] },
  names: { 1: [["", "你的手机号是多少？", "Số điện thoại của bạn là bao nhiêu?"], ["", "我的手机号是…", "đọc số của mình, hoặc một số tự nghĩ ra"], ["", "好的，谢谢！", "Được rồi, cảm ơn!"]] }, namesTitle: "Hỏi số của hai bạn ngồi gần và ghi lại",
  kinds: {
    /* a phone number: the class reads it digit by digit, then the pinyin appears */
    dial(_, { add, K }) { const N = ["13552721160", "601493190", "13126975002"]; add("Đọc số điện thoại", N.length * 2, (f) => `<article class="s-dial"><h2>${f % 2 ? "Nghe rồi đọc lại" : "Đọc từng số, số 1 là yāo"}</h2><p class="nums">${[...N[f >> 1]].map((c) => `<span><i>${f % 2 ? K.pinyinOf("零幺二三四五六七八九"[c]) : ""}</i>${c}</span>`).join("")}</p></article>`, (f) => (f % 2 ? N[f >> 1] : "")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words", "dialogue", "structure:1", "dial", "names"],
    2: ["cover", "wall", "dialogue", "structure:1", "structure:2", "chain", "write"],
    3: ["cover", "words:reveal", "dialogue", "structure:1", "build:1", "roles"],
    4: ["cover", "look", "fill", "pair"],
    big: ["match", "day:4-6", "cando", "end"],
  },
  end: "Tối nay nhắn cho bạn một tin bằng tiếng Trung nhé. Hẹn gặp lại ở bài 7!",
});
