/* HSK 4B Lesson 19 on the class screen, one class session. Each text runs its own way:
   课文 1  words by picture, a board, the talk, 不是……就是, one of two
   课文 2  the talk first, words by ear, a board, 一点儿是一点儿, pick the ending
   课文 3  words acted out, a board, the reading, 把……了一遍, turn it round, open the face
   课文 4  words by picture, a board, the reading, 把……了两天, how long, blanks, pictures, dreams
   复习    a quick look, situations, can-do; group task: a five-minute play */
PcaPresent.start({
  coverArt: () => "", me: "xiaoxue", endImage: "assets/img/hero.webp", endSay: "他们都很棒！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
  covers: { 1: { zh: "做最好的自己！", title: "Tối trước ngày diễn", say: "做最好的自己！" }, 2: { zh: "能懂一点儿是一点儿！", title: "Rủ nhau xem kinh kịch", say: "能懂一点儿是一点儿！" }, 3: { zh: "观众都在鼓掌！", title: "Đêm diễn tuyệt vời", say: "观众都在鼓掌！" }, 4: { zh: "我想成为作家！", title: "Từ người đọc thành người viết", say: "我想成为作家！" }, big: { zh: "他们都很棒！", title: "Ôn cả bài", sub: "Ôn cả bài 19", say: "他们都很棒！" } },
  plan: { 1: [["不是忘词，就是忘记做动作", "không quên lời thì cũng quên động tác"], ["能懂一点儿是一点儿", "hiểu được chút nào hay chút ấy"], ["把故事了解了一遍", "tìm hiểu câu chuyện một lượt"], ["把这本书看了两天", "đọc cuốn sách suốt hai ngày"]] },
  warm: { 1: [["assets/img/w-huojiang.webp", "获奖", "đoạt giải"], ["assets/img/w-qingzhu.webp", "庆祝", "ăn mừng"], ["assets/img/w-shaonian.webp", "少年", "thiếu niên"], ["assets/img/w-rukou.webp", "入口", "lối vào"], ["assets/img/w-geshou.webp", "歌手", "ca sĩ"], ["assets/img/w-tupian.webp", "图片", "hình ảnh"]] },
  kinds: {
    either(_, { add, K }) { const T = PCA_UNIT.either; add("Một trong hai", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-turny"><p class="q">${K.rich(t[0])}</p><p class="a ${on ? "is-new" : ""}">${K.rich(on ? t[1] : "不是……，就是……。")}</p><p class="vi">${on ? t[2] : "Nói lại với cặp này."}</p></article>`; }, (f) => T[f >> 1][f % 2]); },
    times(_, { add, K }) { const T = PCA_UNIT.times; add("Mấy lượt?", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-turny"><p class="q">${K.rich(t[0])}</p><p class="a ${on ? "is-new" : ""}">${K.rich(on ? t[1] : "……把……。")}</p><p class="vi">${on ? t[2] : "Nói lại với 把."}</p></article>`; }, (f) => T[f >> 1][f % 2]); },
    long(_, { add, K }) { const T = PCA_UNIT.long; add("Bao lâu?", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-turny"><p class="q">${K.rich(t[0])}</p><p class="a ${on ? "is-new" : ""}">${K.rich(on ? t[1] : "……把……。")}</p><p class="vi">${on ? t[2] : "Nói lại với 把."}</p></article>`; }, (f) => T[f >> 1][f % 2]); },
    bit(_, { choose, K }) { PCA_UNIT.bit.forEach(([q, a, b], i) => choose("Chút nào hay chút ấy", K.rich(q), i % 2 ? [b, a] : [a, b], a, { cls: "is-bit", say: q.replace("，……", "，") })); },
    paint(_, { add, K }) { const U = PCA_UNIT, T = U.stars; add("Mở mặt nạ", T.length + 1, (f) => `<article class="s-face"><div><p class="q">${K.rich(f ? T[f - 1][1] : "你想请谁来？")}</p><p class="vi">${f ? T[f - 1][2] : "Mỗi người mở một mảnh mặt nạ."}</p></div><div>${U.face([...Array(f).keys()], f - 1)}</div></article>`, (f) => (f ? T[f - 1][1] : "你想请谁来？")); },
    dream(_, { add, K }) { const T = PCA_UNIT.dream; add("Bạn muốn thành ai?", T.length, (f) => `<article class="s-hope">${T.map((t, i) => `<p class="${i <= f ? "is-open" : ""}">${i <= f ? K.rich(t[0]) : "？"}<span>${i <= f ? t[1] : ""}</span></p>`).join("")}<p class="vi">Mỗi nhóm chọn một nghề và dựng một vở kịch năm phút.</p></article>`, (f) => T[f][0]); },
  },
  whole: true,
  flow: {
    1: ["cover", "plan", "warm", "words:reveal:1-3", "wall::4-8", "dialogue", "structure:1", "chain:1", "either"],
    2: ["cover", "dialogue", "words:listen:1-3", "wall::4-9", "structure:1", "bit"],
    3: ["cover", "words:act:1-3", "wall::4-10", "passage", "structure:1", "times", "paint"],
    4: ["cover", "words:reveal:1-3", "wall::4-13", "passage", "structure:1", "long", "fill", "look", "dream", "pair"],
    big: ["flash", "day:2-6", "cando", "end"],
  },
  end: "Về nhà viết: giới thiệu một cuốn tiểu thuyết bạn thích và kể nội dung chính, ít nhất 140 chữ",
});
