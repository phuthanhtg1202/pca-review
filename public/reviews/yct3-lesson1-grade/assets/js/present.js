/* YCT 3 Lesson 1 on the class screen, one class session for children (about 50 slides).
   热身        the book's warm-up: twelve pictures to name, a missing character in eight words, five sentences about pictures, five questions for a friend, sentences to order
   读一读 1    three words out of a blur, the talk, 几年级, 都, build, the grades one by one, write
   读一读 2    the school web page, six words (sound first), 还有一个, 两, 都是, write
   说一说      the short talk, the desk sign, the rhyme
   练一练      the book's test: four pictures to hear, four talks to read
   复习        match, two stops of the walk, can-do pencils */
PcaPresent.start({
  me: "yueyue", endSay: "同学们，明天见！", endImage: "assets/img/hero.webp", mapTitle: "Ngày đầu năm học", coverArt: () => "",
  badge: '<svg class="flower" viewBox="0 0 24 60" aria-hidden="true"><path class="tip" d="M12 1 21 18H3z"/><path class="st" d="M3 18h18v34H3z"/><path class="rub" d="M3 52h18v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/></svg>',
  covers: { 1: { title: "Còn nhớ những gì ở YCT 2?" }, 3: { zh: "两个张老师", say: "我们班有两个张老师。" }, 4: { zh: "我的名片", title: "Làm biển tên và đọc vè", say: "我们都来学汉语。" }, 5: { zh: "练一练", title: "Làm bài trong sách nào!", say: "我三年级了，你呢？" }, big: { zh: "我三年级。", title: "Một vòng quanh trường", sub: "Ôn cả bài 1", say: "我三年级。" } },
  plan: { 2: [["几年级", "Hỏi bạn học lớp mấy"], ["汉语课", "Lớp nào có tiết tiếng Trung"], ["张老师", "Giới thiệu thầy cô mới"], ["名片", "Làm biển tên để bàn"], ["儿歌", "Đọc bài vè lớp học"]] },
  kinds: YCT.kinds,
  flow: {
    1: ["cover", "say", "fill", "look", "pair", "order:3"],
    2: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "chain", "structure:2", "build:2", "write"],
    3: ["cover", "words:listen", "passage", "structure:1", "structure:2", "structure:3"],
    4: ["cover", "game", "chant"],
    5: ["cover", "listen", "read"],
    big: ["match", "day:4-5", "cando", "end"],
  },
  end: "Hết ngày đầu tiên rồi. Cất bút chì vào hộp, hẹn gặp lại ở bài 2!",
});
