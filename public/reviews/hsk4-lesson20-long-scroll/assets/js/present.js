/* HSK 4B Lesson 20 on the class screen, one class session. Each text runs its own way:
   课文 1  the talk first, words by picture, a board, 难道, make it a question
   课文 2  words by ear, a board, the talk, questions that need no answer, what do they mean
   课文 3  words acted out, a board, the reading, 累就累点儿吧, take it easy
   课文 4  words by picture, a board, the reading, 要是……否则, or else, blanks, pictures, the scroll, tips
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => '<i class="rod a"></i><i class="rod b"></i>', me: "anni", endImage: "assets/img/hero.webp", endSay: "读万卷书，行万里路！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" d="M1 36C9 32 11 10 17 10s7 10 10 14 6 10 12 12z"/><circle class="t" cx="31" cy="10" r="5"/></svg>',
  covers: { 1: { zh: "中国太大了！", title: "Suýt lỡ tàu", say: "中国太大了！" }, 2: { zh: "谁说不是呢？", title: "Chờ lên máy bay", say: "谁说不是呢？" }, 3: { zh: "累就累点儿吧！", title: "Ba kinh nghiệm đi chơi", say: "累就累点儿吧！" }, 4: { zh: "更是在脚下！", title: "Đọc vạn cuốn sách, đi vạn dặm đường", say: "更是在脚下！" }, big: { zh: "看不完也读不完", title: "Ôn cả bài", sub: "Ôn cả bài 20", say: "看不完也读不完" } },
  plan: { 1: [["难道你不知道吗？", "chẳng lẽ bạn không biết à?"], ["谁说不是呢？", "ai bảo không phải nào?"], ["累就累点儿吧", "mệt thì mệt một chút vậy"], ["要是……，就……，否则……", "nếu … thì …, không thì …"]] },
  warm: { 1: [["assets/img/w-daolu.webp", "道路", "đường sá"], ["assets/img/w-duche.webp", "堵车", "tắc đường"], ["assets/img/w-daoyou.webp", "导游", "hướng dẫn viên"], ["assets/img/w-anjian.webp", "安检", "kiểm tra an ninh"], ["assets/img/w-hangban.webp", "航班", "chuyến bay"], ["assets/img/w-chuanghu.webp", "窗户", "cửa sổ"]] },
  kinds: {
    lest(_, { add, K }) { const T = PCA_UNIT.lest; add("Chẳng lẽ …?", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-silk"><p class="q">${K.rich(t[0])}</p><p class="a ${on ? "is-new" : ""}">${K.rich(on ? t[1] : "难道……？")}</p><p class="vi">${on ? t[2] : "Hỏi lại với 难道."}</p></article>`; }, (f) => T[f >> 1][f % 2]); },
    mean(_, { choose, K }) { PCA_UNIT.mean.forEach(([q, a, b], i) => choose("Ý người nói là gì?", K.rich(q), i % 2 ? [b, a] : [a, b], a, { cls: "is-mean", say: q })); },
    fine(_, { add, K }) { const T = PCA_UNIT.fine; add("Thế thì thôi vậy", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-silk"><p class="q">${K.rich(t[0])}</p><p class="a ${on ? "is-new" : ""}">${K.rich(on ? t[1] : "……就……吧，……")}</p><p class="vi">${on ? t[2] : "Đáp lại: chấp nhận, rồi nói điều bù lại."}</p></article>`; }, (f) => T[f >> 1][f % 2]); },
    lose(_, { choose, K }) { PCA_UNIT.lose.forEach(([q, a, b], i) => choose("Không thì sao?", K.rich(q), i % 2 ? [b, a] : [a, b], a, { cls: "is-mean", say: q.replace("，……", "，") })); },
    roll(_, { add, K }) { const U = PCA_UNIT, T = U.places; add("Đi vạn dặm đường", T.length, (f) => `<article class="s-pan"><div class="sc-w is-on" style="--i:${f};--j:${Math.max(0, f - 1)}">${U.scroll()}${U.walker}</div><p class="q">${K.rich(T[f][1])}</p><p class="vi">${T[f][2]}</p></article>`, (f) => T[f][1]); },
    tips(_, { add, K }) { const T = PCA_UNIT.tips; add("Mẹo đi xa", T.length, (f) => `<article class="s-tips">${T.map((t, i) => `<p class="${i <= f ? "is-open" : ""}">${i <= f ? K.rich(t[0]) : "？"}<span>${i <= f ? t[1] : ""}</span></p>`).join("")}<p class="vi">Mỗi nhóm nói thêm một mẹo nữa.</p></article>`, (f) => T[f][0]); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "words:reveal:1-3", "wall::4-10", "structure:1", "chain:1", "lest"],
    2: ["cover", "words:listen:1-3", "wall::4-10", "dialogue", "structure:1", "mean"],
    3: ["cover", "words:act:1-3", "wall::4-12", "passage", "structure:1", "fine"],
    4: ["cover", "words:reveal:1-3", "wall::4-9", "passage", "structure:1", "lose", "fill", "look", "roll", "tips", "pair"],
    big: ["flash", "day:2-6", "cando", "end"],
  },
  end: "Về nhà viết: những điều cần nhớ khi đi chơi xa, ít nhất 140 chữ",
});
