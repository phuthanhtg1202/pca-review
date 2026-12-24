/* HSK 3 Lesson 16 on the class screen, one class session. Each part runs its own way:
   课文 1  name the parts of the panda, the talk, a wall, now this now that, the panda acts, build
   课文 2  the talk, words by ear, 关于, change the topic
   课文 3  words by picture, the talk, 一般来说, writing
   课文 4  the diary, earlier or later by how much, tell the difference, blanks, pictures, talk in pairs
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "yixue", endImage: "assets/img/hero.webp", endSay: "周末去看大熊猫吧！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" d="M13 3h14v34H13z"/><path class="l" d="M10 13h20M10 26h20" stroke-width="3"/><path class="t" d="M27 12q3-9 11-9 0 9-11 9z"/></svg>',
  covers: { 1: { zh: "小猫真可爱！", title: "Chú mèo ở tiệm", say: "小猫真可爱！" }, 2: { zh: "为什么呢？", title: "Mười vạn câu hỏi vì sao", say: "为什么呢？" }, 3: { zh: "熊猫真舒服啊！", title: "Một ngày của gấu trúc", say: "熊猫真舒服啊！" }, 4: { zh: "动物园关门了", title: "Một ngày ở vườn thú", say: "动物园关门了" }, big: { zh: "去看大熊猫吧！", title: "Ôn cả bài", sub: "Ôn cả bài 16", say: "周末去看大熊猫吧！" } },
  plan: { 1: [["一会儿……一会儿……", "Lúc thì … lúc thì …"], ["关于大熊猫", "Nói về một đề tài"], ["一般来说", "Thường thì"], ["早关门一个小时", "Sớm hơn, muộn hơn bao nhiêu"]] },
  kinds: {
    parts(_, { add, K }) { const U = PCA_UNIT, T = U.body; add("Đây là gì?", T.length * 2, (f) => { const i = f >> 1, on = f % 2, b = T[i]; return `<article class="s-part"><div class="p">${U.panda("open")}<i style="left:${b[2] / 4.2}%;top:${(b[3] + 40) / 4.8}%"></i></div><div class="t"><p class="z">${on ? K.rich(b[0]) : "……"}</p><p class="vi">${on ? b[1] : "Vòng hồng chỉ vào đâu?"}</p></div></article>`; }, (f) => (f % 2 ? U.body[f >> 1][0] : "")); },
    turns(_, { add, K }) { const U = PCA_UNIT, T = U.turns; add("Lúc này lúc kia", T.length * 3, (f) => { const t = T[Math.floor(f / 3)], n = f % 3; return `<article class="s-turn"><div class="p">${U.panda(n ? t[2 + n] : "look")}</div><div class="t"><p class="z">${K.rich("大熊猫")}</p><p class="z ${n === 1 ? "is-now" : ""}">${K.rich("一会儿")}<b>${n ? K.rich(t[0]) : "……"}</b></p><p class="z ${n === 2 ? "is-now" : ""}">${K.rich("一会儿")}<b>${n > 1 ? K.rich(t[1]) : "……"}</b></p><p class="vi">${n > 1 ? t[2] : "Nhìn gấu trúc, nói tiếp câu"}</p></div></article>`; }, (f) => (f % 3 > 1 ? U.turnSay(T[Math.floor(f / 3)]) : f ? "" : "大熊猫在做什么？")); },
    diffs(_, { add, K }) { const U = PCA_UNIT, T = U.diffs; add("Hơn bao nhiêu?", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-dif"><p class="a">${K.rich(t[0])}</p><p class="z ${on ? "is-on" : ""}">${on ? K.rich(t[1]) : K.rich("……比……")}</p><p class="vi">${on ? t[2] : "Nói gọn thành một câu có 比"}</p></article>`; }, (f) => T[f >> 1][f % 2]); },
  },
  flow: {
    1: ["cover", "plan", "parts", "dialogue", "wall", "structure:1", "turns", "build:1"],
    2: ["cover", "dialogue", "words:listen", "structure:1", "chain:1"],
    3: ["cover", "words:reveal", "dialogue", "structure:1", "write"],
    4: ["cover", "passage", "structure:1", "diffs", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Về nhà kể con vật mình thích: một lát nó làm gì, một lát làm gì",
});
