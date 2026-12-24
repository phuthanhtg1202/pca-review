/* HSK 2 Lesson 8 on the class screen, one class session. Each part runs its own way:
   课文 1  the talk first, words, 比, the class votes on the scale, ask round
   课文 2  words with actions, the talk, 更 and 还, build, writing
   课文 3  the talk first, two halves of a sentence, 虽然……但是……, words by ear
   课文 4  the story as one page, words, blanks, pictures, order food in pairs
   复习    match, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "liuming", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M22 6h4v32h10v4H12v-4h10zM4 10l20-4 20 4v3L24 11 4 13z"/><path class="p" d="M1 26h16q-1 8-8 8t-8-8zM31 26h16q-1 8-8 8t-8-8z"/></svg>',
  covers: { 1: { zh: "哪个好看？", title: "So sánh bằng 比", say: "哪个好看？" }, 2: { zh: "更有意思！", title: "Xem phim nào?", say: "更有意思！" }, 3: { zh: "虽然……但是……", title: "Tuy … nhưng …", say: "虽然你忘了，但是我记得。" }, 4: { zh: "妻子和丈夫", title: "Tiểu Ngữ kể chuyện", say: "妻子和丈夫" }, big: { zh: "我记得！", title: "Mình nhớ hết", sub: "Ôn cả bài 8", say: "我记得！" } },
  plan: { 1: [["哪个好看？", "So sánh hai thứ bằng 比"], ["更有意思！", "Nói còn hơn nữa với 更, 还"], ["虽然……但是……", "Nối hai điều trái nhau"], ["妻子和丈夫", "Nghe kể lại một ngày"]] },
  warm: { 1: [["assets/img/w-zuobian.webp", "左边", "bên trái"], ["assets/img/w-youbian.webp", "右边", "bên phải"], ["assets/img/w-qizi.webp", "妻子", "vợ"], ["assets/img/w-zhangfu.webp", "丈夫", "chồng"]] },
  kinds: {
    scale(_, { add, tap, K }) { const U = PCA_UNIT; U.pairs.slice(0, 4).forEach((p, t) => { if (t === 2) return; let side = 0, seen = false; const T = tap((x) => { side = +x; seen = true; PcaShow.redraw(); K.say(U.cmp(t, side, t % 2)); }); const s = add("Cả lớp chọn bên nào?", 2, (f) => { const on = seen || f; return `<article class="s-scale"><button type="button" class="${on && !side ? "is-on" : ""}"${T(0)}>${K.rich(p[1])}</button>${U.scale(t, on ? U.tip(side, t % 2) : 0)}<button type="button" class="${on && side ? "is-on" : ""}"${T(1)}>${K.rich(p[2])}</button><div><p class="z">${K.rich(on ? U.cmp(t, side, t % 2) : `哪个更${p[3]}？`)}</p><p class="v">${on ? U.cmpVi(t, side, t % 2) : "Giơ tay chọn, rồi chạm bên đông hơn"}</p></div></article>`; }, (f) => (f ? U.cmp(t, side, t % 2) : `哪个更${p[3]}？`)); if (s) s.reset = () => { side = 0; seen = false; }; }); },
    half(_, { add, K }) { const T = [["虽然下雪了，", "Tuy có tuyết rơi,", "但是不太冷。", "nhưng không lạnh lắm."], ["虽然很贵，", "Tuy rất đắt,", "但是很好看。", "nhưng rất đẹp."], ["虽然我很累，", "Tuy mình rất mệt,", "但是很快乐。", "nhưng rất vui."]]; add("Nói nốt nửa kia", T.length * 2, (f) => { const t = T[f >> 1]; return `<article class="s-half"><div><p class="z">${K.rich(t[0])}</p><p class="v">${t[1]}</p></div><div><p class="z">${K.rich(f % 2 ? t[2] : "但是……")}</p><p class="v">${f % 2 ? t[3] : "Nói tiếp đi!"}</p></div></article>`; }, (f) => (f % 2 ? T[f >> 1][0] + T[f >> 1][2] : T[f >> 1][0])); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "words:reveal", "structure:1", "scale", "chain:1"],
    2: ["cover", "words:act", "dialogue", "structure:1", "write"],
    3: ["cover", "dialogue", "half", "structure:1", "words:listen"],
    4: ["cover", "passage", "wall", "fill", "look", "pair"],
    big: ["match", "day:1-5", "cando", "end"],
  },
  end: "Hôm nay cả lớp đã so sánh, chọn phim và nói tuy … nhưng …. Hẹn gặp ở bài 9!",
});
