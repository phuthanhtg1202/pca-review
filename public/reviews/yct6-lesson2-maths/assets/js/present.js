/* YCT 6 Lesson 2 on the class screen: the riddle in the corridor worked out step by step, the brother who is good at maths, the paw prints and the sums,
   the frog chant with the three-minute group game and the timetable, the book's test */
PcaYct.show({
  endSay: "好极了！", covers: { 1: { zh: "我考考你。", tone: "wǒ kǎo kao nǐ", say: "我考考你。", title: "Ai tính nhanh hơn cô giáo?" }, 2: { zh: "他数学好极了。", tone: "tā shù xué hǎo jí le", say: "他数学好极了。", title: "Anh trai siêu toán" }, 3: { zh: "算一算", tone: "suàn yi suàn", say: "算一算", title: "Cộng trừ trên lá sen" }, 4: { zh: "数青蛙", tone: "shǔ qīng wā", say: "数青蛙", title: "Mấy con ếch, mấy cái chân?" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "好极了！", tone: "hǎo jí le", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 2", say: "好极了！" } },
  plan: { 1: [["我考考你", "Đố nhau một phép tính lớn"], ["好极了", "Khen cực kỳ"], ["讲明白", "Giảng cho rõ"], ["数青蛙", "Đọc vè, đếm ếch"], ["练一练", "Làm bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "dialogue", "words:listen", "structure:1", "sums", "structure:2", "pair", "roles"],
    2: ["cover", "words:reveal", "passage", "structure:1", "structure:2", "structure:3", "pair", "write"],
    3: ["cover", "paws", "sums", "matchup"],
    4: ["cover", "song", "frogs", "week"],
    5: ["cover", "hear3", "gaps", "compose"],
    big: ["flash", "day:0-3", "cando", "end"],
  },
  end: "Về nhà đọc bài vè đếm ếch cho cả nhà nghe nhé. Hẹn gặp lại ở bài 3!",
});
