/* HSK 3 Lesson 7 on the class screen, one class session. Each part runs its own way:
   课文 1  the talk, words one by one, V着V, the flip book, build
   课文 2  a wall of words, the talk, not much dearer, two price cards, change the word
   课文 3  words by ear, the talk, extremely, writing
   课文 4  the story, a wall, not only ... but also, blanks, pictures, talk in pairs
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => '<i class="rings" aria-hidden="true"></i>', me: "liuming", endImage: "assets/img/hero.webp", endSay: "甜极了！",
  badge: '<svg class="flower" viewBox="0 0 48 40" aria-hidden="true"><path class="o" d="M2 8a22 22 0 0044 0z"/><path class="l" d="M6 8a18 18 0 0036 0z"/><path class="p" d="M9 8a15 15 0 0030 0z"/><path class="c" d="M17 12h3v5h-3zM28 12h3v5h-3zM23 16h3v5h-3z"/></svg>',
  covers: { 1: { zh: "走着去吧！", title: "Mua xe đạp mới", say: "走着去吧！" }, 2: { zh: "哪个更好看？", title: "Váy hay quần soóc?", say: "哪个更好看？" }, 3: { zh: "甜极了！", title: "Mua dưa hấu", say: "甜极了！" }, 4: { zh: "又便宜又方便！", title: "Chọn tivi mới", say: "又便宜又方便！" }, big: { zh: "买二送一！", title: "Ôn cả bài", sub: "Ôn cả bài 7", say: "买二送一！" } },
  plan: { 1: [["走着去", "Vừa ở dáng này vừa làm việc kia"], ["不比短裤贵多少", "Chẳng hơn bao nhiêu"], ["甜极了", "Khen hết mức"], ["不但……而且……", "Không những … mà còn …"]] },
  kinds: {
    flip(_, { add, K }) { const U = PCA_UNIT, S = [[1, 1], [0, 0], [3, 2], [2, 1], [4, 2], [4, 0]];
      add("Lật sách", S.length * 2, (f) => { const [a, w] = S[f >> 1], m = U.mix(a, w), on = f % 2; return `<article class="s-flip"><div class="k"><div class="t">${U.strip(1, a)}</div><div class="l">${U.strip(0, w)}</div></div><div class="x"><p class="z">${K.rich(on ? m[0] : "她在做什么？")}</p><p class="vi">${on ? m[1] : "Nói cả dáng và việc"}</p></div></article>`; }, (f) => (f % 2 ? U.mix(...S[f >> 1])[0] : f ? "" : "她在做什么？")); },
    price(_, { add, K }) { const G = PCA_UNIT.goods, S = [["裙子", G.skirt, "480", "短裤", G.shorts, "400", "裙子比短裤贵一点儿。", "裙子不比短裤贵多少。", "Váy đắt hơn một chút.", "Có đắt hơn mấy đâu."], ["西瓜", G.melon, "5", "香蕉", G.banana, "6", "西瓜比香蕉便宜一点儿。", "西瓜不比香蕉便宜多少。", "Dưa hấu rẻ hơn một chút.", "Có rẻ hơn mấy đâu."], ["这辆", G.bike("#d4243d"), "620", "那辆", G.bike("#8fd3b0"), "600", "这辆车比那辆贵一点儿。", "这辆车不比那辆贵多少。", "Xe này đắt hơn một chút.", "Có đắt hơn mấy đâu."]];
      add("So giá", S.length * 3, (f) => { const s = S[Math.floor(f / 3)], k = f % 3; return `<article class="s-price"><div class="g">${[0, 3].map((i) => `<figure>${s[i + 1]}<figcaption>${K.rich(s[i])}<b>${s[i + 2]} 元</b></figcaption></figure>`).join("")}</div><p class="z${k === 2 ? " is-no" : ""}">${k ? K.rich(s[5 + k]) : "……比……"}</p><p class="vi">${k ? s[7 + k] : "Nhìn giá rồi so sánh"}</p></article>`; }, (f) => (f % 3 ? S[Math.floor(f / 3)][5 + (f % 3)] : "")); },
  },
  flow: {
    1: ["cover", "plan", "dialogue", "words:reveal", "structure:1", "flip", "build:1"],
    2: ["cover", "wall", "dialogue", "structure:1", "price"],
    3: ["cover", "words:listen", "dialogue", "structure:1", "write"],
    4: ["cover", "passage", "wall", "structure:1", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Về nhà kể một người trong nhà đang ngồi hay đứng làm gì",
});
