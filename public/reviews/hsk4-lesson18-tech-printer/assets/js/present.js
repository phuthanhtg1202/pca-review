/* HSK 4B Lesson 18 on the class screen, one class session. Each text runs its own way:
   课文 1  the talk first, words by picture, a board, 一大碗, make it bigger
   课文 2  words by ear, a board, the talk, 让 / 叫, turn the sentence round
   课文 3  words acted out, a board, the reading, 到底, ask again harder, the printer
   课文 4  words by picture, a board, the reading, 然而, pick the ending, blanks, pictures, then and now
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => '<i class="fil"></i>', me: "anni", endImage: "assets/img/hero.webp", endSay: "科技让生活更方便！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
  covers: { 1: { zh: "你们猜！", title: "Quét mã là đi", say: "你们猜！" }, 2: { zh: "快来点赞！", title: "Bài tập quay phim ngắn", say: "快来点赞！" }, 3: { zh: "到底怎么用？", title: "Công nghệ đổi khác ra sao?", say: "到底怎么用？" }, 4: { zh: "方便多了！", title: "Dịch vụ đến tận nhà", say: "方便多了！" }, big: { zh: "科技改变生活！", title: "Ôn cả bài", sub: "Ôn cả bài 18", say: "科技改变生活！" } },
  plan: { 1: [["一大碗面条儿", "hẳn một tô mì to"], ["让我吃了", "bị tôi ăn mất rồi"], ["你到底去不去？", "rốt cuộc có đi không?"], ["很努力，然而……", "rất cố gắng, thế nhưng …"]] },
  warm: { 1: [["assets/img/w-chushi.webp", "厨师", "đầu bếp"], ["assets/img/w-tui.webp", "推", "đẩy"], ["assets/img/w-xiaochi.webp", "小吃", "món ăn vặt"], ["assets/img/w-pai.webp", "拍", "quay, chụp"], ["assets/img/w-qu.webp", "取", "lấy"], ["assets/img/w-erweima.webp", "二维码", "mã QR"]] },
  kinds: {
    size(_, { add, K }) { const T = PCA_UNIT.size; add("To lên, nhỏ lại", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-lay"><p class="q">${K.rich(t[0])}</p><p class="a ${on ? "is-new" : ""}">${on ? K.rich(t[1]) : K.rich("一大…… / 一小……")}</p><p class="vi">${on ? t[2] : "Thêm 大 hoặc 小."}</p></article>`; }, (f) => T[f >> 1][f % 2]); },
    passive(_, { add, K }) { const T = PCA_UNIT.passive; add("Ai làm thế?", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-lay"><p class="q">${K.rich(t[0])}</p><p class="a ${on ? "is-new" : ""}">${on ? K.rich(t[1]) : K.rich("……让 / 叫……")}</p><p class="vi">${on ? t[2] : "Đưa đồ vật lên đầu câu."}</p></article>`; }, (f) => T[f >> 1][f % 2]); },
    dig(_, { add, K }) { const T = PCA_UNIT.ask; add("Hỏi cho ra lẽ", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-lay"><p class="q">${K.rich(t[0])}</p><p class="a ${on ? "is-new" : ""}">${on ? K.rich(t[1]) : K.rich("到底……？")}</p><p class="vi">${on ? t[2] : "Hỏi lại với 到底."}</p></article>`; }, (f) => T[f >> 1][f % 2]); },
    lab(_, { add, K }) { const U = PCA_UNIT, T = U.print; add("Máy in 3D", T.length + 1, (f) => `<article class="s-lab"><div>${U.printer(f ? f - 1 : null)}</div><div><p class="q">${K.rich(f ? T[f - 1][1] : "你想打印什么？")}</p><p class="vi">${f ? T[f - 1][2] : "Đoán xem máy sắp in gì."}</p></div></article>`, (f) => (f ? T[f - 1][1] : "你想打印什么？")); },
    yet(_, { choose, K }) { PCA_UNIT.but.forEach(([q, a, b], i) => choose("Thế nhưng …", K.rich(q), i % 2 ? [b, a] : [a, b], a, { cls: "is-yet", say: q.replace("，……", "，") })); },
    then(_, { add, K }) { const T = PCA_UNIT.talk; add("Trước đây và bây giờ", T.length, (f) => `<article class="s-then">${T.map((t, i) => `<p class="${i <= f ? "is-open" : ""}">${i <= f ? K.rich(t[0]) : "？"}<span>${i <= f ? t[1] : ""}</span></p>`).join("")}<p class="vi">Mỗi nhóm kể thêm một cặp như thế.</p></article>`, (f) => T[f][0]); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "words:reveal:1-4", "wall::5-10", "structure:1", "chain:1", "size"],
    2: ["cover", "words:listen:1-3", "wall::4-12", "dialogue", "structure:1", "passive"],
    3: ["cover", "words:act:1-3", "wall::4-7", "passage", "structure:1", "dig", "lab"],
    4: ["cover", "words:reveal:1-3", "wall::4-10", "passage", "structure:1", "yet", "fill", "look", "then", "pair"],
    big: ["flash", "day:2-6", "cando", "end"],
  },
  end: "Về nhà viết: “Mình cũng muốn quay một phim ngắn”, ít nhất 140 chữ",
});
