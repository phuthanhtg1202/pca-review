/* HSK 1 Lesson 8 on the class screen, one class session. Each part runs its own way:
   warm-up  the book's six pictures
   课文 1   words one by one, the talk, where things are, the cat hides in six places
   课文 2   all words on a wall, the talk, 在 + place + action, build it, 能
   课文 3   words by listening, the talk with gaps, 也, 还没…呢, roles
   练习     describe the pictures, blanks, ask where things are
   复习     match, the cat's walk, can-do */
PcaPresent.start({
  coverArt: () => `<span class="c-cat"><svg viewBox="-60 -132 124 134">${PCA_UNIT.cat(0, 0)}</svg></span>`, me: "hu", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M24 24c-7 0-13 7-13 12s5 6 13 6 13-1 13-6-6-12-13-12z"/><ellipse class="o" cx="9" cy="21" rx="4.500" ry="6"/><ellipse class="o" cx="39" cy="21" rx="4.500" ry="6"/><ellipse class="o" cx="18" cy="11" rx="4.500" ry="6.500"/><ellipse class="o" cx="30" cy="11" rx="4.500" ry="6.500"/></svg>',
  covers: { 1: { zh: "小猫", title: "Con mèo trốn ở đâu?", say: "小猫在哪儿？" }, 2: { zh: "书店前见！", title: "Mình gặp nhau ở đâu?", say: "书店前见！" }, 3: { zh: "在医院", title: "Nhà có hai bác sĩ", say: "在医院" }, 4: { zh: "在哪儿？", title: "Đồ của bạn ở đâu?", say: "在哪儿？" }, big: { zh: "小猫，再见！", title: "Dẫn mèo đi sáu nơi", sub: "Ôn cả bài 8", say: "小猫，再见！" } },
  plan: { 1: [["小猫", "Nói đồ vật ở trên, dưới, trong, ngoài"], ["书店", "Hẹn gặp ở đâu, có đến được không"], ["医院", "Ai làm việc ở đâu"], ["在哪儿？", "Hỏi đồ của nhau ở đâu"]] },
  warm: { 1: [["assets/img/w-shudian.webp", "书店", "hiệu sách"], ["assets/img/w-fangjian.webp", "房间", "căn phòng"], ["assets/img/w-xuexiao.webp", "学校", "trường học"], ["assets/img/w-mao.webp", "小猫", "con mèo nhỏ"], ["assets/img/w-yisheng.webp", "医生", "bác sĩ"], ["assets/img/w-zhuozi.webp", "桌子", "cái bàn"]] },
  kinds: {
    /* the cat hides: the class says where, then the sentence appears */
    seek(_, { add, K }) { const S = PCA_UNIT.SPOTS, Q = ["xiazi", "waibian", "shangzi", "li", "fangjian", "qian"]; add("Mèo ở đâu?", Q.length * 2, (f) => { const s = S[Q[f >> 1]]; return `<article class="s-seek">${PCA_UNIT.scene(Q[f >> 1])}<p class="big">${K.rich(f % 2 ? `小猫在${s[0]}。` : "小猫在哪儿呢？")}</p></article>`; }, (f) => (f % 2 ? `小猫在${S[Q[f >> 1]][0]}。` : "小猫在哪儿呢？")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:reveal", "dialogue", "structure:1", "seek"],
    2: ["cover", "wall", "dialogue", "structure:1", "build:1", "structure:2", "write"],
    3: ["cover", "words:listen", "cloze", "structure:1", "structure:2", "roles"],
    4: ["cover", "look", "fill", "pair"],
    big: ["match", "day:4-6", "cando", "end"],
  },
  end: "Về nhà tìm xem điện thoại của mình ở đâu, nói một câu nhé. Hẹn gặp lại ở bài 9!",
});
