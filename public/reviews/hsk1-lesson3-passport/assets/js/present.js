/* HSK 1 Lesson 3 on the class screen, one class session. Each part runs its own way:
   课文 1  words from pictures, the talk, 是 and 的, change the country, write 中国人
   课文 2  a mystery photo first: the talk, all words on one wall, 谁 / 哪, words missing
   课文 3  act the words out by phone, 吗, busy or not, roles
   练习    s and sh, the 四十 rhyme, blanks and pictures from the book, introduce a friend
   复习    pairs, passport gates, can-do stamps */
PcaPresent.start({
  coverArt: ({ L, big }) => `<span class="p-stamp" lang="zh-CN"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="38" stroke-dasharray="3 4"/></svg>${big ? "护照" : L.zh}</span>`, me: "jiayue", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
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
