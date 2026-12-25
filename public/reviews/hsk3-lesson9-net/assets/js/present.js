/* HSK 3 Lesson 9 on the class screen, one class session. Each part runs its own way:
   课文 1  six sports pictures, the talk, a wall of words, in order to, build
   课文 2  the talk, three words by ear, can and cannot, the ball at the net, change the word
   课文 3  a wall, the talk, the more ... the more, growing words, writing
   课文 4  the story, a wall, blanks, pictures, talk in pairs
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "liwen", endImage: "assets/img/hero.webp", endSay: "打不好没关系！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
  covers: { 1: { zh: "一起练球吧！", title: "Trả thẻ cho bạn", say: "一起练球吧！" }, 2: { zh: "打不好没关系！", title: "Rủ bạn đánh cầu lông", say: "打不好没关系！" }, 3: { zh: "越看越着急！", title: "Xem bóng đá", say: "越看越着急！" }, 4: { zh: "我最爱看奥运会！", title: "Kể về Olympic", say: "我最爱看奥运会！" }, big: { zh: "我们得分了！", title: "Ôn cả bài", sub: "Ôn cả bài 9", say: "我们得分了！" } },
  plan: { 1: [["为了运动会", "Để … thì …"], ["接得住，接不住", "Làm được hay không được"], ["越看越着急", "Càng … càng …"], ["奥运会", "Nghe kể về Thế vận hội"]] },
  warm: { 1: [["assets/img/w-qiuchang.webp", "球场", "sân bóng"], ["assets/img/w-wangqiu.webp", "网球", "quần vợt"], ["assets/img/w-defen.webp", "得分", "ghi điểm"], ["assets/img/w-yundonghui.webp", "运动会", "hội thao"], ["assets/img/w-bisai.webp", "比赛", "trận đấu"], ["assets/img/w-yundongyuan.webp", "运动员", "vận động viên"]] },
  kinds: {
    net(_, { add, K }) { const U = PCA_UNIT, S = [[0, 1], [0, 0], [1, 0], [3, 1], [4, 0], [5, 1]];
      add("Bóng qua lưới không?", S.length * 2, (f) => { const [i, ok] = S[f >> 1], on = f % 2, s = U.shots[i], m = U.shot(i, ok); return `<article class="s-net"><div class="c ${on ? (ok ? "is-over is-go" : "is-net is-go") : ""}">${U.court()}<div class="w"><span>${K.rich(s[0])}</span><b class="${on && ok ? "is-ok" : ""}">${on ? (ok ? "得" : "不") : "?"}</b><span>${K.rich(s[1])}</span></div></div><p class="z">${K.rich(on ? m[0] : "过得去吗？")}</p><p class="vi">${on ? m[1] : "Bóng qua lưới không?"}</p></article>`; }, (f) => (f % 2 ? U.shot(...S[f >> 1])[0] : f ? "" : "过得去吗？")); },
    more(_, { add, K }) { const T = [["练", "好", "越练越好。", "Càng tập càng giỏi."], ["走", "累", "越走越累。", "Càng đi càng mệt."], ["吃", "胖", "越吃越胖。", "Càng ăn càng béo."], ["下", "大", "雨越下越大。", "Mưa càng lúc càng to."]];
      add("Càng … càng …", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2, big = (x) => [1, 1.5, 2.1].map((k) => `<span style="font-size:${k}em">${x}</span>`).join(""); return `<article class="s-more"><div class="r"><div>${big(t[0])}</div><div class="${on ? "is-on" : ""}">${big(t[1])}</div></div><p class="z">${on ? K.rich(t[2]) : "越……越……"}</p><p class="vi">${on ? t[3] : "Ghép hai hàng thành một câu"}</p></article>`; }, (f) => (f % 2 ? T[f >> 1][2] : "")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "wall", "structure:1", "build:1"],
    2: ["cover", "dialogue", "words:listen", "structure:1", "net", "chain:1"],
    3: ["cover", "wall", "dialogue", "structure:1", "more", "write"],
    4: ["cover", "passage", "wall", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Về nhà nói ba việc mình làm được và ba việc làm không được",
});
