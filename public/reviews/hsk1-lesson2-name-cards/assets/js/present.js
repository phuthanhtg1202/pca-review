/* HSK 1 Lesson 2 on the class screen, one class session. Each part runs its own way:
   课文 1  hear each word first, read the talk, sentence order, be four different people, ask a real neighbour
   课文 2  the talk comes first, words out of a blur, 不是, two situations, words missing from the talk
   课文 3  act the words out, how Chinese names work, find your own family name in Chinese, 也
   绕口令  hold a sheet of paper in front of your mouth, then the counting rhyme
   复习    the wheel, the rest of the walk, can-do badges */
PcaPresent.start({
  coverArt: () => "", me: "jiayue", endSay: "很高兴认识你们！", endImage: "assets/img/scene-3.webp",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="cord" d="M16 2l8 12L32 2" fill="none" stroke-width="4"/><rect class="tg" x="6" y="13" width="36" height="31" rx="5"/><circle class="hd" cx="24" cy="25" r="5.5"/><path class="hd" d="M14 40a10 9 0 0 1 20 0z"/></svg>',
  covers: { 1: { title: "Cô Vương muốn biết tên từng bạn" }, 2: { title: "Gọi nhầm tên thì nói gì?" }, 3: { zh: "认识你", title: "Lý Văn gặp bạn mới", say: "很高兴认识你！" }, 4: { title: "Cộng một, trừ một, còn mấy?" }, big: { zh: "你叫什么？", title: "Cả lớp mình đã quen nhau chưa?", sub: "Ôn cả bài 2", say: "你叫什么名字？" } },
  plan: { 1: [["名字", "Hỏi tên và nói tên mình"], ["对不起", "Xin lỗi, không sao"], ["认识", "Tên người Trung Quốc, rất vui được quen bạn"], ["绕口令", "Âm j, q, x và bài vè đếm số"]] },
  names: { 1: [["", "请问，你叫什么名字？", "Cho hỏi, bạn tên là gì?"], ["", "我叫…", "nói tên của mình"], ["", "你好，…！", "gọi tên bạn"], ["", "你好！", "Chào bạn!"]],
    3: [["", "你好！我叫…", "Chào bạn! Mình tên là …"], ["", "你好！我叫…", "Chào bạn! Mình tên là …"], ["", "很高兴认识你。", "Rất vui được quen bạn."], ["", "认识你我也很高兴。", "Quen bạn mình cũng rất vui."]] },
  kinds: {
    surnames(_, { add, tap, K }) { const N = K.U.surnames, open = new Set(), t = tap((i) => { open.add(+i); PcaShow.redraw(); K.say(N[i][0]); });
      const s = add("Họ của mình", N.length + 1, () => `<article class="s-sur"><h2>Họ của bạn viết chữ Hán thế nào?</h2><ul>${N.map(([c, v], i) => `<li><button type="button" class="${open.has(i) ? "is-open" : ""}"${t(i)}>${open.has(i) ? K.zh(c) : ""}<span>${v}</span></button></li>`).join("")}</ul></article>`);
      s.step = () => { const i = N.findIndex((_, k) => !open.has(k)); if (i < 0) return false; open.add(i); K.say(N[i][0]); return true; }; s.reset = () => open.clear(); },
  },
  flow: {
    1: ["cover", "plan", "words:listen", "dialogue", "structure:1", "chain", "names", "write"],
    2: ["cover", "dialogue", "words:reveal", "structure:1", "structure:2", "day:2-4", "cloze", "roles"],
    3: ["cover", "words:act", "dialogue", "structure:1", "surnames", "structure:2", "build:2", "names"],
    4: ["cover", "structure:1", "twister"],
    big: ["match", "day:4-6", "quiz:2", "cando", "end"],
  },
  end: "Giờ mình đã biết tên nhau rồi. Hẹn gặp lại ở bài 3!",
});
