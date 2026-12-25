/* YCT 3 Lesson 11 on the class screen, one class session for children (about 46 slides).
   读一读 1    four words out of a blur, breakfast, 把…给, build, hand it over, write
   读一读 2    three words acted, the candy trail, 把…给…了, 都, pairs, write
   传一传      vote for a food, the flower relay, the Monkey King mask
   小故事      the picnic in four pictures, tell it again
   练一练      the book's test
   复习        match, two stops, two questions, can-do sweets */
(() => {
  const mask = (_, { ch, add, K }) => { const P = window.PCA_MASK(K, ch.L.mask); add(ch.L.mask.vi, 1, () => `<article class="s-mask"><div class="gm">${P.html()}</div></article>`, () => ch.L.mask.zh); document.addEventListener("click", (e) => { const b = e.target.closest("[data-mk]"); if (!b) return; e.stopPropagation(); P.tap(...b.dataset.mk.split(":")); b.closest(".gm").innerHTML = P.html(); }, true); };
  PcaPresent.start({
    me: "jiejie", endSay: "把书给老师吧！再见！", endImage: "assets/img/hero.webp", mapTitle: "Tám viên kẹo", coverArt: () => "",
    badge: '<svg class="flower" viewBox="0 0 84 48" aria-hidden="true"><path class="wr" d="M22 24L4 8l3 16-3 16zM62 24L80 8l-3 16 3 16z"/><circle class="st" cx="42" cy="24" r="21"/></svg>',
    covers: { 1: { zh: "把西瓜给我吧", title: "Đưa dưa hấu cho anh nhé" }, 2: { zh: "糖呢？", title: "Kẹo đâu hết rồi?", say: "爸爸，把糖给我吧。" }, 3: { zh: "把花给……", title: "Tiếp sức chuyền hoa" }, 4: { zh: "野餐", title: "Truyện: Buổi dã ngoại" }, 5: { zh: "练一练", title: "Làm bài trong sách nào!" }, big: { zh: "把糖给我吧！", title: "Chia kẹo cuối buổi", sub: "Ôn cả bài 11", say: "爸爸，把糖给我吧。" } },
    plan: { 1: [["把…给我", "Nhờ đưa đồ cho mình"], ["给弟弟了", "Kể đồ đã đưa cho ai"], ["水果、鸡蛋", "Đồ ăn trên bàn"], ["传花", "Tiếp sức chuyền hoa"], ["野餐", "Truyện buổi dã ngoại"]] },
    kinds: { ...YCT.kinds, mask },
    flow: { 1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "build:1", "chain", "write"], 2: ["cover", "words:act", "dialogue", "structure:1", "structure:2", "build:1", "pair", "write"], 3: ["cover", "say", "game", "mask"], 4: ["cover", "story"], 5: ["cover", "listen", "read"], big: ["match", "day:3-5", "quiz:2", "cando", "end"] },
    end: "Tối nay ở bàn ăn, nhờ bố mẹ đưa đồ bằng câu 把…给我吧 nhé!",
  });
})();
