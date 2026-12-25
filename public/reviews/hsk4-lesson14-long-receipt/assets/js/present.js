/* HSK 4B Lesson 14 on the class screen, one class session. Each text runs its own way:
   课文 1  words by picture, a board, the talk, 究竟, press for an answer
   课文 2  a few pictures, the board, the talk, 首先……然后, two steps
   课文 3  words acted out, a board, the reading, 加上, one plus one
   课文 4  the reading first, words by ear, 对于, blanks, pictures, calm or not, sell a phone
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => '<i class="slip" aria-hidden="true"></i>', me: "anni", endImage: "assets/img/hero.webp", endSay: "合适的才是最好的！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
  covers: { 1: { zh: "您要什么茶？", title: "Rốt cuộc nên mua trà nào?", say: "您要什么茶？" }, 2: { zh: "全场五折！", title: "Giày giảm giá một nửa", say: "全场五折！" }, 3: { zh: "真会做生意！", title: "Cửa tiệm của Từ Tiền", say: "真会做生意！" }, 4: { zh: "买不买？", title: "Bạn mua sắm có tỉnh táo?", say: "买不买？" }, big: { zh: "合适才买！", title: "Ôn cả bài", sub: "Ôn cả bài 14", say: "合适才买！" } },
  plan: { 1: [["究竟买哪种？", "Rốt cuộc mua loại nào?"], ["首先……，然后……", "Trước hết …, sau đó …"], ["东西好，加上便宜", "đồ tốt, cộng thêm rẻ"], ["对于这个建议，……", "Với đề nghị này, …"]] },
  warm: { 1: [["assets/img/w-hezi.webp", "盒子", "hộp"], ["assets/img/w-chaye.webp", "茶叶", "trà"], ["assets/img/w-jiangjia.webp", "降价", "hạ giá"], ["assets/img/w-waitao.webp", "外套", "áo khoác"], ["assets/img/w-zhuang.webp", "装", "đựng, xếp vào"], ["assets/img/w-baoqian.webp", "抱歉", "xin lỗi"]] },
  kinds: {
    push(_, { add, K }) { const T = PCA_UNIT.push; add("Hỏi cho ra", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-push"><p class="a">${K.rich(t[0])}</p><p class="b ${on ? "is-new" : ""}">${on ? K.rich(t[1]) : "究竟？"}</p><p class="vi">${on ? t[2] : "Hỏi lại cho gấp hơn, thêm 究竟."}</p></article>`; }, (f) => T[f >> 1][f % 2]); },
    steps(_, { add, K }) { const T = PCA_UNIT.steps; add("Việc nào trước?", T.length * 3, (f) => { const t = T[Math.floor(f / 3)], on = f % 3; return `<article class="s-steps"><p class="h">${K.rich(t[0])}</p><div><p class="${on ? "is-new" : ""}">${on ? K.rich(t[1]) : K.rich("首先……")}</p><p class="${on > 1 ? "is-new" : ""}">${on > 1 ? K.rich(t[2]) : K.rich("然后……")}</p></div><p class="vi">${on > 1 ? t[3] : "Cả lớp đoán hai bước."}</p></article>`; }, (f) => (f % 3 === 2 ? T[Math.floor(f / 3)][1] + T[Math.floor(f / 3)][2] : "")); },
    plus(_, { add, K }) { const U = PCA_UNIT, T = U.plus; add("Cộng thêm một lý do", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-plus"><ul><li>${K.rich(t[0])}</li><li><em>+</em>${K.rich(t[1])}</li><li class="${on ? "is-new" : ""}">${on ? K.rich(t[2]) : "？"}</li></ul><p class="vi">${on ? t[3] : "Kết quả là gì? Nói trọn câu có 加上."}</p></article>`; }, (f) => (f % 2 ? U.plusSay(T[f >> 1]) : "")); },
    calm(_, { choose, K }) { PCA_UNIT.calm.forEach(([q, ok]) => choose("Có tỉnh táo không?", K.rich(q), ["冷静购物者", "不冷静购物者"], ok ? "冷静购物者" : "不冷静购物者", { cls: "is-calm", say: q })); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:reveal:1-4", "wall::5-10", "dialogue", "structure:1", "chain:1", "push"],
    2: ["cover", "words:reveal:1-3", "wall::4-14", "dialogue", "structure:1", "steps"],
    3: ["cover", "words:act:1-3", "wall::4-11", "passage", "structure:1", "plus"],
    4: ["cover", "passage", "words:listen:1-6", "structure:1", "fill", "look", "calm", "pair"],
    big: ["flash", "day:2-6", "cando", "end"],
  },
  end: "Về nhà viết về một lần bạn đi mua sắm, ít nhất 140 chữ",
});
