/* YCT 1 Lesson 5 on the class screen: count on the number board, two short talks over tea, a ball game, the class survey, the song with everyone's names, the album, the book's test */
PcaYct.show({
  endSay: "再见！", endImage: "assets/img/hero.webp", badge: `<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><rect class="o" x="18" y="18" width="12" height="26" rx="4"/><path class="f" d="M24 3c5 5 6 8 4 11a5 5 0 0 1-8 0c-2-3-1-6 4-11z"/></svg>`,
  covers: { 1: { title: "Con mấy tuổi?" }, 2: { title: "Hai anh em bằng tuổi nhau!" }, 3: { title: "Đi hỏi tuổi cả lớp nào!" }, 4: { title: "Cô giáo có một bí mật" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "我6岁。", tone: "wǒ liù suì", title: "Cả lớp đã nói được tuổi chưa?", sub: "Ôn cả bài 5", say: "我6岁。" } },
  plan: { 1: [["数一数", "Đếm từ 1 đến 100"], ["你几岁？", "Hỏi và nói tuổi"], ["他也6岁。", "Cũng bằng tuổi: 也"], ["是秘密！", "Hát và xem album"], ["你八岁吗？", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "numboard", "dialogue", "words:reveal", "structure:1", "write"],
    2: ["cover", "dialogue", "words:listen:1-2", "structure:1", "structure:2", "game", "write"],
    3: ["cover", "wall", "structure:1", "maker", "survey", "pair"],
    4: ["cover", "song", "words:act", "story", "game"],
    5: ["cover", "test"],
    big: ["match", "day:0-3", "cando", "end"],
  },
  end: "Tiệc tan rồi. Hẹn gặp lại ở bài 6!",
});
