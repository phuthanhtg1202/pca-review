/* HSK 1 Lesson 3 on the class screen, one class session. Each part runs its own way:
   课文 1  words from pictures, the talk, 是 and 的, change the country, write 中国人
   课文 2  a mystery photo first: the talk, all words on one wall, 谁 / 哪, words missing
   课文 3  act the words out by phone, 吗, busy or not, roles
   练习    s and sh, the 四十 rhyme, blanks and pictures from the book, introduce a friend
   复习    pairs, passport gates, can-do stamps */
PcaPresent.start({
  coverArt: ({ L, big }) => `<span class="p-stamp" lang="zh-CN"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="38" stroke-dasharray="3 4"/></svg>${big ? "护照" : L.zh}</span>`, me: "jiayue", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><circle class="o" cx="24" cy="24" r="20"/><circle class="i" cx="24" cy="24" r="15"/><path class="p" d="M10 27l13-4 6-10 3 1-3 8 8-2 1 3-9 4-1 7-3 1-3-7-11 2z"/></svg>',
  covers: { 1: { zh: "我是…人", title: "Hai người bạn mới, hai đất nước", say: "我是中国人。" }, 2: { title: "Annie tò mò: ai trong ảnh vậy?" }, 3: { zh: "你忙吗？", title: "Chị gọi video hỏi thăm em", say: "你忙吗？" }, 4: { zh: "四是四", title: "Ai đọc bốn và mười mà không vấp?", say: "四是四，十是十。" }, big: { zh: "你是哪国人？", title: "Mở lại cả cuốn hộ chiếu", sub: "Ôn cả bài 3", say: "你是哪国人？" } },
  plan: { 1: [["国人", "Mình là người nước nào, thầy cô của mình là ai"], ["照片", "Hỏi về người trong ảnh: 谁, 哪国人"], ["打电话", "Gọi điện hỏi thăm: 吗"], ["练习", "Bài vè bốn và mười, luyện cả bài"]] },
  flow: {
    1: ["cover", "plan", "words", "dialogue", "structure:1", "chain", "structure:2", "write"],
    2: ["cover", "dialogue", "wall", "structure:1", "day:2-4", "cloze", "roles"],
    3: ["cover", "words:act", "dialogue", "structure:1", "structure:2", "roles"],
    4: ["cover", "structure:1", "twister", "fill", "look", "pair"],
    big: ["match", "day:4-6", "cando", "end"],
  },
  end: "Hộ chiếu đã đủ dấu. Hẹn gặp lại ở bài 4!",
});
