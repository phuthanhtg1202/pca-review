/* YCT 3 Lesson 12 on the class screen: the review lesson, one class session for children (about 32 slides).
   说一说      nine pictures, write
   分一分      nine more pictures, 18 pictures into four folders
   找一找      the cabinet of 12 drawers with the clapping game, write
   找不同      two diary pages, in pairs
   奖状        eleven sentences of the book
   复习        match, three stops, six questions, can-do, the award */
(() => {
  const more = (k) => (_, { ch, add, K }) => {
    const G = window.PCA_MORE[k](K, ch.L, true), L = ch.L[k];
    add(L.vi, 1, () => `<article class="s-more"><h2>${K.esc(L.vi)}</h2><div class="gm" data-more="${k}">${G.html()}</div></article>`, () => "");
    document.addEventListener("click", (e) => { const b = e.target.closest(`[data-more="${k}"] [data-mk]`); if (!b) return; e.stopPropagation(); const [, v, a] = b.dataset.mk.split(":"), box = b.closest(".gm"); G.tap(v, a); if (!G.still) box.innerHTML = G.html(); }, true);
  };
  PcaPresent.start({
    me: "yueyue", endSay: "同学们，再见！", endImage: "assets/img/hero.webp", mapTitle: "Tám nhãn đánh dấu", coverArt: () => "",
    badge: '<svg class="flower" viewBox="0 0 44 56" aria-hidden="true"><path class="st" d="M6 3h32v48L22 39 6 51z"/><path class="ck" d="M14 20l6 7 11-13"/></svg>',
    covers: { 1: { zh: "我的日记", title: "Chín tấm ảnh đầu" }, 2: { zh: "分一分", title: "Xếp vào bốn cặp hồ sơ" }, 3: { zh: "十二个词", title: "Tủ mười hai ngăn kéo" }, 4: { zh: "找不同", title: "Tám điểm khác nhau" }, 5: { zh: "我的日记", title: "Mười một câu cả sách" }, big: { zh: "复习", title: "Trang cuối quyển sổ", sub: "Ôn cả sách YCT 3", say: "生日快乐！" } },
    plan: { 1: [["说一说", "Nói tên 18 hình"], ["分一分", "Xếp vào bốn cặp hồ sơ"], ["十二个词", "Vỗ tay đoán từ"], ["找不同", "Tìm 8 điểm khác nhau"], ["奖状", "Nhận giấy khen"]] },
    kinds: { ...YCT.kinds, cabinet: more("cabinet"), diff: more("diff"), book11: more("book11"), award: more("award") },
    flow: { 1: ["cover", "plan", "say", "write"], 2: ["cover", "say", "game", "write"], 3: ["cover", "cabinet", "write"], 4: ["cover", "diff", "pair", "write"], 5: ["cover", "book11", "award"], big: ["match", "day:1-6", "quiz:6", "cando", "end"] },
    end: "Học xong cả quyển YCT 3 rồi! Kể cho bố mẹ nghe trang nhật ký em thích nhất nhé.",
  });
})();
