/* HSK 2 Lesson 11 on the class screen, one class session. Each part runs its own way:
   课文 1  the talk first, words with actions, the rule, build
   课文 2  words on the wall, the talk, the room with 着, the rule
   课文 3  the class votes on the podium, the rule, the talk, ask round, writing
   课文 4  words by ear and the diary, blanks, pictures, doctor and patient
   复习    spin the wheel, matching, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "jiayue", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
  covers: { 1: { zh: "我头疼！", title: "Đau đầu, đi viện thôi", say: "我头疼！" }, 2: { zh: "下着雪！", title: "Lái xe trong tuyết", say: "下着雪！" }, 3: { zh: "我最喜欢！", title: "Món bạn thích nhất", say: "我最喜欢！" }, 4: { zh: "去药店吧！", title: "Nhật ký ngày ốm", say: "去药店吧！" }, big: { zh: "快请进！", title: "Khách đến, ôn cả bài", sub: "Ôn cả bài 11", say: "快请进！" } },
  plan: { 1: [["我头疼！", "Nói mình không khỏe"], ["下着雪！", "Tả thứ đang diễn ra, đang giữ nguyên"], ["我最喜欢！", "Nói thứ mình thích nhất"], ["去药店吧！", "Đọc nhật ký ngày ốm"]] },
  warm: { 1: [["assets/img/w-teng.webp", "疼", "đau"], ["assets/img/w-yao.webp", "药", "thuốc"], ["assets/img/w-yaodian.webp", "药店", "hiệu thuốc"], ["assets/img/w-lushang.webp", "路上", "trên đường"]] },
  kinds: {
    room(_, { add, K }) { const U = PCA_UNIT, S = [[0, 0, 0, 0], [1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 1, 1, 1], [0, 1, 1, 1]], A = [0, 0, 1, 2, 3, 0]; const x = (f) => { const t = U.states[A[f]]; return S[f][A[f]] ? [t[1], t[2]] : [t[3], t[4]]; }; add("Trong phòng có gì?", S.length, (f) => `<article class="s-room">${U.room(S[f])}<div class="tx"><p class="z">${K.rich(x(f)[0])}</p><p class="v">${x(f)[1]}</p></div></article>`, (f) => x(f)[0]); },
    best(_, { add, tap, K }) { const U = PCA_UNIT; U.best.slice(0, 3).forEach((b, c) => { let top = -1; const pick = tap((v) => { top = +v; PcaShow.redraw(); K.say(b[3][top][1]); }); const s = add(b[2], 1, () => `<article class="s-best"><p class="z">${K.rich(top < 0 ? b[1] : b[3][top][1])}</p><div class="st">${b[3].map((x, i) => `<button type="button" ${pick(String(i))}>${U.icon(c, i)}<i style="--h:${i === top ? 32 : 15}vh;--c:${i === top ? "#a0106a" : ["#7d0a52", "#c02486", "#7d0a52"][i]}">${K.rich(x[0])}</i></button>`).join("")}</div></article>`, () => b[1]); s.reset = () => { top = -1; }; }); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "words:act", "structure:1", "build:1"],
    2: ["cover", "words:reveal", "dialogue", "room", "structure:1"],
    3: ["cover", "words:listen", "best", "structure:1", "dialogue", "chain:1", "write"],
    4: ["cover", "passage", "fill", "look", "pair"],
    big: ["spin", "match", "day:3-6", "cando", "end"],
  },
  end: "Hôm nay cả lớp đã đi khám, ngắm tuyết và chọn món thích nhất. Hẹn gặp ở bài 12!",
});
