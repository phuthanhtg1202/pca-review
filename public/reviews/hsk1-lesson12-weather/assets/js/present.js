/* HSK 1 Lesson 12 on the class screen, one class session. Each part runs its own way:
   warm-up  the book's six pictures
   课文 1   the sky changes, words one by one, the talk, 了, change the weather
   课文 2   all words on a wall, the talk with gaps, 太…了, build it, write
   课文 3   words by listening, the talk, 有点儿 or 一点儿, doctor and patient (roles)
   练习     blanks, describe the pictures, pairs
   复习     match, a week of weather, can-do */
PcaPresent.start({
  coverArt: () => "", me: "tongle", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M3 25C5 1 43 1 45 25q-5-5-10.500 0-5-5-10.500 0-5-5-10.500 0Q8 20 3 25z"/><path class="p" d="M24 22v17c0 6-9 6-9 0" fill="none" stroke-width="4" stroke-linecap="round"/></svg>',
  covers: { 1: { zh: "下雨了", title: "Bên đó trời thế nào?", say: "下雨了" }, 2: { zh: "太冷了！", title: "Hôm qua tuyết rơi", say: "太冷了！" }, 3: { zh: "我病了", title: "Đi khám bác sĩ", say: "我病了" }, 4: { zh: "你觉得怎么样？", title: "Bác sĩ và bệnh nhân", say: "你觉得怎么样？" }, big: { zh: "天气很好！", title: "Một tuần đủ kiểu trời", sub: "Ôn cả bài 12", say: "天气很好！" } },
  plan: { 1: [["下雨了", "Hỏi và tả thời tiết"], ["太冷了", "Than lạnh quá, nóng quá"], ["我病了", "Nói mình ốm, nghe bác sĩ dặn"], ["怎么样？", "Đóng vai bác sĩ và bệnh nhân"]] },
  warm: { 1: [["assets/img/w-shui.webp", "水", "nước"], ["assets/img/w-kanbing.webp", "看病", "khám bệnh"], ["assets/img/w-leng.webp", "冷", "lạnh"], ["assets/img/w-xue.webp", "雪", "tuyết"], ["assets/img/w-shengbing.webp", "生病", "bị ốm"], ["assets/img/w-xiayu.webp", "下雨", "trời mưa"]] },
  kinds: {
    /* the whole screen is the weather: ask, answer, change */
    sky(_, { add, K }) { const U = PCA_UNIT, Q = ["good", "rain", "snow", "cold", "hot"]; add("Thời tiết", Q.length * 2, (f) => `<article class="s-sky">${U.weather(Q[f >> 1])}<p class="big">${K.rich(f % 2 ? `今天${U.sky[Q[f >> 1]][0]}` : "今天天气怎么样？")}</p></article>`, (f) => (f % 2 ? `今天${U.sky[Q[f >> 1]][0]}` : "今天天气怎么样？")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:reveal", "sky", "dialogue", "structure:1", "build:1"],
    2: ["cover", "wall", "cloze", "structure:1", "build:1", "write"],
    3: ["cover", "words:listen", "dialogue", "structure:1", "build:1", "roles"],
    4: ["cover", "fill", "look", "pair"],
    big: ["match", "day:4-6", "cando", "end"],
  },
  end: "Nhìn ra ngoài xem, hôm nay trời thế nào? Nói một câu nhé. Hẹn gặp lại ở bài 13!",
});
