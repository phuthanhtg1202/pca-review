/* HSK 2 Lesson 6 on the class screen, one class session. Each part runs its own way:
   课文 1  words first, the cake grows from doubled adjectives, the talk, ask round
   课文 2  the talk first, two words, name three things and say 什么的, build
   课文 3  words by ear, the talk, 的 or 地, a word goes missing
   课文 4  the diary as one page, blanks, pictures, role play, writing
   复习    match, wheel, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "xiaoxue", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
  covers: { 1: { zh: "大大的蛋糕", title: "Mua quà gì đây?", say: "大大的蛋糕" }, 2: { zh: "生日快乐！", title: "Mở quà nào", say: "生日快乐！" }, 3: { zh: "长长的面条儿", title: "Bữa tiệc của Tiểu Tuyết", say: "长长的面条儿" }, 4: { zh: "快乐的一天", title: "Nhật ký của mẹ", say: "快乐的一天" }, big: { zh: "过生日真好啊！", title: "Thổi nến, ôn cả bài", sub: "Ôn cả bài 6", say: "过生日真好啊！" } },
  plan: { 1: [["大大的蛋糕", "Nói đôi tính từ cho hấp dẫn"], ["生日快乐！", "Chúc mừng, tặng quà, kể 什么的"], ["高高兴兴地玩", "Làm việc gì một cách thế nào"], ["快乐的一天", "Đọc nhật ký ngày sinh nhật"]] },
  warm: { 1: [["assets/img/w-yu.webp", "鱼", "cá"], ["assets/img/w-huabi.webp", "画笔", "bút vẽ"], ["assets/img/w-chuang.webp", "床", "giường"], ["assets/img/w-kuaile.webp", "快乐", "vui vẻ"]] },
  kinds: {
    cake(_, { add, K }) { const U = PCA_UNIT, T = [[0, 0], [1, 1], [2, 2], [0, 3]]; add("Cái bánh thế nào?", T.length * 2, (f) => { const [s, c] = T[f >> 1]; return `<article class="s-cake">${U.cake(s, c)}<div><p class="z">${f % 2 ? K.rich(U.say(s, c)) : K.rich("一个……蛋糕！")}</p><p class="v">${f % 2 ? U.vi(s, c) : "Nói cỡ và màu, nói đôi cho hay!"}</p></div></article>`; }, (f) => (f % 2 ? U.say(...T[f >> 1]) : "")); },
    more(_, { add, K }) { const T = [[["yu", "rou", "dangao"], "我爱吃鱼、肉、蛋糕什么的。", "Mình thích ăn cá, thịt, bánh các thứ."], [["huabi", "hua", "dakai"], "她喜欢画笔啊画啊礼物啊什么的。", "Cô bé thích bút vẽ, tranh, quà các thứ."]]; add("Kể ba thứ, thêm 什么的", T.length * 2, (f) => { const t = T[f >> 1]; return `<article class="s-more"><div class="ps">${t[0].map((n) => `<img src="assets/img/w-${n}.webp" alt="">`).join("")}</div><p class="z">${f % 2 ? K.rich(t[1]) : K.rich("……什么的。")}</p><p class="v">${f % 2 ? t[2] : "Kể ba thứ rồi nói 什么的"}</p></article>`; }, (f) => (f % 2 ? T[f >> 1][1] : "")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:reveal", "cake", "structure:1", "dialogue", "chain:1"],
    2: ["cover", "dialogue", "words:act", "more", "structure:1"],
    3: ["cover", "words:listen", "dialogue", "structure:1", "missing"],
    4: ["cover", "passage", "fill", "look", "pair", "write"],
    big: ["match", "day:2-6", "cando", "end"],
  },
  end: "Hôm nay cả lớp đã đặt bánh, mở quà và thổi nến. Hẹn gặp ở bài 7!",
});
