/* HSK 3 Lesson 5 on the class screen, one class session. Each part runs its own way:
   课文 1  a wall of words, the talk, very very, change the word
   课文 2  words with pictures, the talk, every single one, build
   课文 3  the talk, a wall of words, five photos to describe, the rule, writing
   课文 4  the message as one page, a wall, one thing after another, blanks, pictures, hobbies
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "jiayue", endImage: "assets/img/hero.webp", endSay: "张张都好看！",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M5 5h38v38H5z"/><path class="p" d="M9 9h30v24H9z"/><path class="l" d="M9 33l10-14 8 9 5-5 7 10z"/><circle class="c" cx="31" cy="16" r="4"/></svg>',
  covers: { 1: { zh: "好得很！", title: "Đi leo núi thôi!", say: "好得很！" }, 2: { zh: "张张都好看！", title: "Xem ảnh trên xe", say: "张张都好看！" }, 3: { zh: "等一下！", title: "Đứng ở đâu cho đẹp?", say: "等一下！" }, 4: { zh: "尝尝我做的菜！", title: "Tin nhắn cảm ơn", say: "尝尝我做的菜！" }, big: { zh: "张张都好看！", title: "Ôn cả bài", sub: "Ôn cả bài 5", say: "张张都好看！" } },
  plan: { 1: [["天气好得很", "Nhấn mạnh: … lắm"], ["张张都好看", "Tấm nào cũng đẹp"], ["树上飞来了几只鸟", "Kể có gì vừa hiện ra"], ["听完了就来", "Xong việc này là làm việc kia"]] },
  warm: { 1: [["assets/img/w-taiyang.webp", "太阳", "mặt trời"], ["assets/img/w-shan.webp", "山", "núi"], ["assets/img/w-xie.webp", "鞋", "giày"], ["assets/img/w-paizhao.webp", "拍照", "chụp ảnh"], ["assets/img/w-yinyue.webp", "音乐", "âm nhạc"], ["assets/img/w-shu.webp", "树", "cây"]] },
  kinds: {
    shots(_, { add, K }) { const U = PCA_UNIT, T = [2, 1, 4, 3, 0]; add("Chụp được gì?", T.length * 2, (f) => { const i = T[f >> 1], s = U.spots[i], on = f % 2; return `<article class="s-shot"><div class="pp">${U.shot(i)}</div><div><p class="z">${K.rich(on ? s[1] : s[0] + "……")}</p><p class="v">${on ? s[2] : "Nói chỗ trước, người hoặc vật để cuối câu"}</p></div></article>`; }, (f) => (f % 2 ? U.spots[T[f >> 1]][1] : "你看到了什么？")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "wall", "dialogue", "structure:1", "chain:1"],
    2: ["cover", "words:reveal", "dialogue", "structure:1", "build:1"],
    3: ["cover", "dialogue", "wall", "shots", "structure:1", "write"],
    4: ["cover", "passage", "wall", "structure:1", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Chọn một tấm ảnh trong điện thoại và tả: 后边……，前面……",
});
