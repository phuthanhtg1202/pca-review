/* HSK 1 Lesson 13 on the class screen, one class session. Each part runs its own way:
   warm-up  the book's pictures
   课文 1   words one by one, the talk, 可以 and 一下, build it
   课文 2   words on a wall, order from the menu, the talk, 给, swap the dish, write
   课文 3   the talk first (new words inside), words, measure words table, roles waiter and guest
   练习     blanks, describe the pictures, groups of three
   复习     match, breakfast at the café, can-do */
PcaPresent.start({
  coverArt: () => "", me: "liuming", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M7 17h28v12c0 9-6 13-14 13S7 38 7 29z"/><path class="p" d="M35 20c10-1 10 13-1 13M15 12q-4-4 0-8M25 12q-4-4 0-8" fill="none" stroke-width="4" stroke-linecap="round"/></svg>',
  covers: { 1: { zh: "我可以问吗？", title: "Em hỏi thêm được không?", say: "我可以问吗？" }, 2: { zh: "请给我…", title: "Bữa sáng ở quán", say: "请给我" }, 3: { zh: "太多了！", title: "Lấy một nửa thôi", say: "太多了！" }, 4: { zh: "请坐！", title: "Quán của lớp mình", say: "请坐！" }, big: { zh: "吃早饭", title: "Vào quán ăn sáng", sub: "Ôn cả bài 13", say: "吃早饭" } },
  plan: { 1: [["可以吗？", "Xin phép và hỏi thêm"], ["请给我", "Gọi đồ uống, gọi bữa sáng"], ["太多了", "Gọi món, bớt một nửa"], ["请坐", "Mở quán trong lớp, ba người một nhóm"]] },
  warm: { 1: [["assets/img/w-gei.webp", "给", "đưa cho"], ["assets/img/w-mianbao.webp", "面包", "bánh mì"], ["assets/img/w-wenti.webp", "问题", "câu hỏi"], ["assets/img/w-cha.webp", "茶", "trà"], ["assets/img/w-yiban.webp", "一半", "một nửa"], ["assets/img/w-qing.webp", "请", "xin mời"]] },
  kinds: {
    /* the menu: the waiter asks, the class orders, the tray fills */
    menu(_, { add, K }) { const U = PCA_UNIT, P = [[0, 0], [1, 1], [2, 2], [0, 2]], M = U.menu; add("Gọi món", P.length * 2, (f) => { const [d, o] = P[f >> 1], on = f % 2; const it = (g, i, sel) => `<div class="${sel === i ? "is-on" : ""}">${U.icon(M[g][i][0])}${K.zh(M[g][i][0])}</div>`; return `<article class="s-menu"><div class="mm">${[0, 1, 2].map((i) => it("drink", i, d) + it("food", i, o)).join("")}</div><div>${on ? U.tray(d, o) : ""}</div><p class="big">${K.rich(on ? U.order(d, o) : "您要什么？")}</p></article>`; }, (f) => (f % 2 ? U.order(...P[f >> 1]) : "您要什么？")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:reveal", "dialogue", "structure:1", "build:1"],
    2: ["cover", "wall", "menu", "dialogue", "structure:1", "chain:1", "write"],
    3: ["cover", "words:listen", "cloze", "table:1", "roles", "build:1"],
    4: ["cover", "fill", "look", "pair"],
    big: ["match", "day:2-5", "cando", "end"],
  },
  end: "Lần tới vào quán Trung Quốc, bạn gọi món gì? Nói một câu nhé. Hẹn gặp lại ở bài 14!",
});
