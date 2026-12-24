/* YCT 1 Lesson 1 on the class screen, one class session for children. Each part runs its own way:
   1 数一数  balloons appear, the class counts them aloud; the ten number cards; the table; one hand counts to ten; write 一二三十
   2 你好    hear each word first, the two greetings, who goes before 好, 3+3 tone change, roles, write
   3 再见    the goodbyes, act the words, hear and answer, coming and going, roles, write
   4 唱一唱  the song line by line, the two new phrases, 吗 makes a question, 我很好
   复习      match, the balloon day, can-do */
PcaPresent.start({
  covers: { 1: { zh: "一二三", title: "Có bao nhiêu quả bóng bay?", say: "一二三四五六七八九十" }, 2: { title: "Gặp bạn, gặp cô thì nói gì?" }, 3: { title: "Tan học rồi, nói gì nhỉ?" }, 4: { zh: "你好吗？", title: "Cả lớp cùng hát nào!", say: "你好吗？" },
    big: { zh: "你好！再见！", tone: "nǐ hǎo zài jiàn", title: "Một ngày với chùm bóng bay", sub: "Ôn cả bài 1", say: "你好！" } },
  plan: { 1: [["数一数", "Đếm từ 1 đến 10, bằng lời và bằng một bàn tay"], ["你好", "Chào bạn, chào cô"], ["再见", "Tạm biệt"], ["唱一唱", "Bài hát 你好 với 你好吗 và 我很好"]] },
  replies: [["你好！", "你好！", "Chào bạn!"], ["老师好！", "你好！", "Chào em!"], ["再见！", "再见！", "Tạm biệt!"], ["你好吗？", "我很好。", "Tớ khỏe lắm."]],
  me: "yueyue", mapTitle: "Chùm bóng bay", endImage: "assets/img/hero.webp",
  teams: ["Đội Bóng Đỏ", "Đội Bóng Xanh"],
  kinds: {
    /* a bunch of balloons floats in; the class counts aloud, then the number appears in Chinese */
    balloons(_, { add, K }) {
      const C = ["#e2483f", "#ffb31a", "#3b8fd9", "#3fae6a", "#9b59d0", "#f0712c", "#e9579a", "#1fa3a3", "#c9a10c", "#5d6fd8"], N = K.U.lessons[0].words;
      [3, 7, 5, 10, 8].forEach((n) => add("Đếm bóng bay", 2, (f) => `<article class="s-balloons"><ul class="bunch">${Array.from({ length: n }, (_, i) => `<li style="--c:${C[i]};--d:${i * .12}s"></li>`).join("")}</ul>
        <p class="count-ask">${f ? `<b>${n}</b> <span class="zh-big">${K.zh(N[n - 1].zh)}</span>` : "Có mấy quả? Đếm to lên nào!"}</p></article>`, (f) => (f ? N[n - 1].zh : "")));
    },
    /* one hand, a number: the class shows it with their own hands and says it */
    hands(_, { add, K }) {
      const H = K.U.hands;
      [5, 0, 7, 2, 9, 4, 6, 8, 3, 1].forEach((i) => { const h = H[i]; add("Bàn tay số mấy?", 2, (f) => `<article class="duo s-hand"><figure class="pic"><img src="${h.image}" alt=""></figure><div class="txt">
        ${f ? `<p class="hand-n">${h.n}</p><p class="zh-big">${K.zh(h.zh)}</p><p class="w-vi">${K.esc(h.how)}</p>` : `<p class="count-ask">Bàn tay này là số mấy? Giơ tay làm theo rồi nói to!</p>`}</div></article>`, (f) => (f ? h.zh : "")); });
    },
  },
  flow: {
    1: ["cover", "plan", "balloons", "words:reveal", "table:1", "hands", "write"],
    2: ["cover", "words:listen", "dialogue", "structure:1", "structure:2", "roles", "write"],
    3: ["cover", "dialogue", "words:act", "reply", "structure:1", "structure:2", "roles", "write"],
    4: ["cover", "twister", "words:listen", "structure:1", "structure:2", "write"],
    big: ["match", "day:0-6", "cando", "end"],
  },
  end: "Chùm bóng bay đã đủ. Hẹn gặp lại ở bài 2!",
});
