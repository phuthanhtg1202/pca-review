/* HSK 2 Lesson 10 on the class screen, one class session. Each part runs its own way:
   课文 1  the talk first, words by ear, name the thing first, build
   课文 2  words with actions, the talk, two pictures and 还是, ask round
   课文 3  not yet, about to, done in doodles, the rule, the talk, writing
   课文 4  the diary as one page, blanks, pictures, talk about school in pairs
   复习    a quick look, two teams, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "xiaoxue", endImage: "assets/img/hero.webp", teams: ["Đội Bút", "Đội Vở"],
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
  covers: { 1: { zh: "书包你看见了吗？", title: "Mai khai giảng rồi!", say: "书包你看见了吗？" }, 2: { zh: "是您还是我？", title: "Hỏi cái này hay cái kia", say: "是您还是我？" }, 3: { zh: "快要考试了！", title: "Chưa, sắp, hay rồi?", say: "快要考试了！" }, 4: { zh: "他们都笑了", title: "Nhật ký của Tiểu Tuyết", say: "他们都笑了" }, big: { zh: "准备好了！", title: "Sẵn sàng, ôn cả bài", sub: "Ôn cả bài 10", say: "准备好了！" } },
  plan: { 1: [["书包你看见了吗？", "Nêu thứ mình muốn hỏi lên trước"], ["是您还是我？", "Hỏi A hay B bằng 还是"], ["快要考试了！", "Báo việc sắp xảy ra"], ["他们都笑了", "Đọc nhật ký trước ngày khai giảng"]] },
  warm: { 1: [["assets/img/w-men.webp", "门", "cửa"], ["assets/img/w-xiao.webp", "笑", "cười"], ["assets/img/w-benzi.webp", "本子", "quyển vở"], ["assets/img/w-kaoshi.webp", "考试", "thi"]] },
  kinds: {
    soon(_, { add, K }) { const U = PCA_UNIT, W = ["Chưa đâu", "Sắp rồi", "Xong rồi"]; add("Chưa, sắp, hay rồi?", U.events.length * 3, (f) => { const e = Math.floor(f / 3), t = f % 3, x = U.events[e][2][t]; return `<article class="s-soon">${U.doodle(e, t)}<div class="tx"><ol>${W.map((w, i) => `<li class="${i === t ? "is-on" : ""}">${w}</li>`).join("")}</ol><p class="z">${K.rich(x[0])}</p><p class="v">${x[1]}</p></div></article>`; }, (f) => U.events[Math.floor(f / 3)][2][f % 3][0]); },
    or(_, { add, K }) { const T = PCA_UNIT.either; add("Cái này hay cái kia?", T.length * 2, (f) => { const t = T[f >> 1]; return `<article class="s-or"><div class="ps"><img src="assets/img/${t[0]}.webp" alt=""><b lang="zh-CN">还是</b><img src="assets/img/${t[1]}.webp" alt=""></div><p class="z">${f % 2 ? K.rich(t[2]) : ""}</p><p class="v">${f % 2 ? t[3] : "Nhìn hai hình, đặt một câu hỏi với 还是"}</p></article>`; }, (f) => (f % 2 ? T[f >> 1][2] : "")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "words:listen", "structure:1"],
    2: ["cover", "words:act", "dialogue", "or", "structure:1", "chain:1"],
    3: ["cover", "soon", "structure:1", "dialogue", "write"],
    4: ["cover", "passage", "fill", "look", "pair"],
    big: ["flash", "teams", "day:3-6", "cando", "end"],
  },
  end: "Hôm nay cả lớp đã soạn cặp, ôn bài và đoán việc sắp xảy ra. Hẹn gặp ở bài 11!",
});
