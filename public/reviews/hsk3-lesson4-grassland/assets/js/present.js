/* HSK 3 Lesson 4 on the class screen, one class session. Each part runs its own way:
   课文 1  the talk first, a wall of words, not at all, change the word, writing
   课文 2  words by ear, the talk, the same or not, build
   课文 3  the talk, a wall of words, 除了, guess what is outside
   课文 4  the diary as one page, words with pictures, blanks, pictures, plan a holiday
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "wang", endImage: "assets/img/hero.webp", endSay: "草原，我们来了！",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M20 40v-16q-7-1-7-7 0-7 9-6 6-7 14-3 9 0 8 8 5 8-5 10v14h-5V28h-5v12z"/><path class="p" d="M8 14q-6 0-6 5 0 6 7 6 6-1 6-6-1-5-7-5z"/></svg>',
  covers: { 1: { zh: "一点儿也不冷！", title: "Đi đâu chơi?", say: "一点儿也不冷！" }, 2: { zh: "跟别的都不一样！", title: "Khách sạn đặc biệt", say: "跟别的都不一样！" }, 3: { zh: "还有别的东西吗？", title: "Gặp tài xế", say: "还有别的东西吗？" }, 4: { zh: "旅游的第一天！", title: "Nhật ký ngày đầu", say: "旅游的第一天！" }, big: { zh: "草原，我们来了！", title: "Ôn cả bài", sub: "Ôn cả bài 4", say: "草原，我们来了！" } },
  plan: { 1: [["一点儿也不冷", "Nói không … chút nào"], ["跟别的都不一样", "So sánh giống và khác"], ["除了……以外", "Trừ ra, hoặc thêm vào"], ["旅游的第一天", "Đọc nhật ký chuyến đi"]] },
  warm: { 1: [["assets/img/w-xiangji.webp", "相机", "máy ảnh"], ["assets/img/w-yang.webp", "羊", "cừu"], ["assets/img/w-yueliang.webp", "月亮", "mặt trăng"], ["assets/img/w-binguan.webp", "宾馆", "khách sạn"], ["assets/img/w-ma.webp", "马", "ngựa"], ["assets/img/w-hai.webp", "海", "biển"]] },
  kinds: {
    night(_, { add, tap, K }) { const U = PCA_UNIT, R = [[1, 1, 0, 0], [1, 1, 1, 0], [0, 0, 0, 0], [0, 1, 0, 1], [1, 0, 1, 1]];
      add("Ngoài kia có gì?", R.length * 2, (f) => { const s = R[f >> 1], w = U.see(s), on = f % 2; return `<article class="s-night"><div class="v">${U.view(s)}</div><div class="t"><p class="z">${K.rich(on ? w[0] : "外面有什么？")}</p><p class="vi">${on ? w[1] : "Nói một câu có 除了, hoặc 什么"}</p></div></article>`; }, (f) => (f % 2 ? U.see(R[f >> 1])[0] : "外面有什么？")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "wall", "structure:1", "chain:1", "write"],
    2: ["cover", "words:listen", "dialogue", "structure:1", "build:1"],
    3: ["cover", "dialogue", "wall", "structure:1", "night"],
    4: ["cover", "passage", "words:reveal", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Tối nay nhìn ra cửa sổ và nói: 除了……以外，还有……",
});
