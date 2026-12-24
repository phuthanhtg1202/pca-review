/* YCT 1 Lesson 6 on the class screen, one class session for children. Each part runs its own way:
   学一学    hear each word first, the drawn child lights up each part, "what is lit up?", the mirror talk, 我的
   读一读 1  the big brother's talk, words out of a blur, 很 / 不 / 吗 step by step
   读一读 2  the elephant and the giraffe, 真 and 谁的, describe a friend clause by clause, praise your neighbour
   唱一唱    the song line by line with the parts lighting up (everyone stands and touches), then the tadpole story picture by picture
   练一练    the book's test: four true-or-false pictures, four sentences to match with a picture
   复习      match, three zoo situations, can-do spots */
(() => {
  const KID = window.PCA_KID, U = window.PCA_UNIT, CORE = U.body.filter((b) => b[3]);
  const SPOT = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="st" d="M24 4c8 0 11 6 16 8s6 9 2 14-3 12-10 15-14 1-19-3S3 30 4 23s6-10 9-14 6-5 11-5z"/></svg>';
  const partOf = (w) => (U.body.find((b) => b[0] === w) || [])[1];
  const kid = (o, t) => (t ? KID(o).replace(/data-part="(\w+)"/g, (m, k) => `${m}${t(k)}`) : KID(o));
  PcaPresent.start({
    me: "yueyue", endSay: "长颈鹿，再见！", endImage: "assets/img/hero.webp", badge: SPOT,
    covers: { 1: { title: "Đâu là mắt, đâu là tai?" }, 2: { title: "Em gái mới sinh trông thế nào?" }, 3: { title: "Ai cao nhất sở thú?" }, 4: { title: "Đứng dậy hát và nghe truyện nào!" }, 5: { title: "Làm bài trong sách nào!" },
      big: { zh: "你的个子真高！", tone: "nǐ de gè zi zhēn gāo", title: "Cả lớp đã tả được bạn mình chưa?", sub: "Ôn cả bài 6", say: "你的个子真高！" } },
    plan: { 1: [["这是我的眼睛", "Tóc, mắt, mũi, tai, tay"], ["妹妹的眼睛很小", "To, nhỏ, dài với 很 và 不"], ["你的个子真高", "Khen bạn với 真"], ["身体部位", "Hát, chạm và nghe truyện"], ["对不对", "Bài kiểm tra trong sách"]] },
    kinds: {
      /* Let's learn: the drawn child, each part lights up in turn; a tap on the child names any part */
      point(_, { add, tap, choose, K }) {
        let tapped = null, at = -1; const t = tap((k) => { tapped = k; at = PcaShow.pos().f; PcaShow.redraw(); const b = U.body.find((x) => x[1] === k); if (b) K.say(b[0]); });
        add("Chỉ đúng chỗ", CORE.length + 1, (f) => { const b = tapped && at === f ? U.body.find((x) => x[1] === tapped) : f ? CORE[f - 1] : null;
          return `<article class="duo s-kid"><figure class="pic is-kid">${kid({ hair: "duan", hl: b ? [b[1]] : [] }, t)}</figure><div class="txt">${b ? `<p class="w-zh">${K.zh(b[0], { bare: false })}</p><p class="w-vi">${K.esc(b[2])}</p>` : '<p class="ask">Cô nói tên, cả lớp chỉ lên người mình. Chạm hình bạn nhỏ để nghe.</p>'}</div></article>`; },
        (f) => (f ? CORE[f - 1][0] : ""));
        K.shuffle(CORE).slice(0, 1).forEach((b) => choose("Chỗ nào sáng?", `<span class="pt-kid">${KID({ hair: "duan", hl: [b[1]] })}</span>Chỗ sáng lên tên là gì?`, K.shuffle([b[0], ...K.shuffle(CORE.filter((x) => x !== b)).slice(0, 2).map((x) => x[0])]), b[0], { after: `${K.rich(b[0])} ${K.esc(b[2])}`, say: b[0], cls: "is-pt" }));
      },
      /* Let's sing: 身体部位 line by line; the words of the line light up on the child */
      song(_, { add, ch, K }) { const S = ch.L.song;
        add("Bài hát", S.lines.length + 1, (f) => { const L = S.lines[f - 1]; return `<article class="duo s-song"><figure class="pic is-kid">${KID({ hair: "duan", shirt: "#4caf6a", hl: L ? [...new Set(L[0].split(/[、，。和]/).map(partOf).filter(Boolean))] : [] })}</figure><div class="txt"><h2>${K.rich(S.zh)}</h2>
          <ol class="song">${S.lines.map(([l, v], i) => `<li class="${i === f - 1 ? "is-now is-new" : i < f ? "" : "is-dim"}"><p>${K.rich(l)}</p>${i === f - 1 ? `<p class="vi">${K.esc(v)}</p>` : ""}</li>`).join("")}</ol>${f ? "" : '<p class="ask">Cả lớp đứng dậy! Đọc đến đâu, chạm tay đến đó.</p>'}</div></article>`; },
        (f) => (f ? S.lines[f - 1][0] : S.zh)); },
      /* Mini story: one slide per picture, the lines come one by one */
      story(_, { add, ch, K }) { const L = ch.L; let k = 0;
        L.story.forEach((s, i) => { const D = L.dialogue.slice(k, (k += s.n));
          add(`Truyện ${i + 1}`, D.length + 1, (f) => `<article class="duo s-talk s-story"><figure class="pic"><img src="${s.image}" alt=""></figure><div class="txt">${i ? "" : `<h2>${K.rich(L.storyTitle)}</h2>`}${f ? "" : `<p class="ask">${i + 1}. ${K.esc(s.vi)}. Đoán xem các bạn nói gì?</p>`}
            <ol class="bubs">${D.map(([w, t, v], j) => (j < f ? `<li class="by-${w}${w === "kedou" ? "" : " is-b"}${j === f - 1 ? " is-now is-new" : ""}"><img src="${U.cast[w].image}" alt=""><div><button type="button" class="bub" data-say="${K.esc(t)}" data-who="${w}">${K.rich(t)}</button><p class="vi">${K.esc(v)}</p></div></li>` : "")).join("")}</ol></div></article>`,
          (f) => (f ? [[D[f - 1][1], D[f - 1][0]]] : "")); }); },
      /* Let's draw: a friend appears, the class describes them, then each part of the description opens */
      describe(_, { add, K }) { const P = { who: "她", h: "gao", eye: "da", ear: "xiao", hair: "chang", nose: "xiao" };
        const parts = U.draw.map(([k], i) => { const c = U.draw[i][2].find((x) => x[0] === P[k]); return i ? c[1] : `${P.who}的${c[1]}`; });
        add("Tả bạn", parts.length + 1, (f) => `<article class="duo s-kid"><figure class="pic is-kid">${KID(P)}</figure><div class="txt"><h2>Bạn ấy trông thế nào?</h2>${f ? "" : '<p class="ask">Nhìn hình, tả bạn ấy bằng 很 và 不.</p>'}
          <ol class="desc">${parts.map((p, i) => (i < f ? `<li class="${i === f - 1 ? "is-new is-now" : ""}">${K.rich(p)}</li>` : "")).join("")}</ol></div></article>`, (f) => (f ? parts[f - 1] : "")); },
      /* the book's test: listen and look (true or false), read and pick a picture */
      booktest(_, { choose, ch, K }) { const P = ch.L.pics;
        ch.L.test.forEach((t, i) => (t.kind === "listen"
          ? choose("Nghe: đúng hay sai?", `<span class="bm-n">${i + 1}</span>Nghe, rồi nhìn hình. Đúng hay sai?`, ["Đúng", "Sai"], t.a, { img: t.image, first: t.say, html: (x) => (x === "Đúng" ? "✓ Đúng" : "✗ Sai"), after: `${K.rich(t.say)} ${K.esc(t.why)}`, say: t.say, cls: "is-tf" })
          : choose("Đọc: chọn hình", `<span class="bm-n">${i + 1}</span>${K.rich(t.say)}<small>Câu này hợp với hình nào?</small>`, P.map((p) => p[0]), t.a, { html: (l) => `<img src="${P.find((p) => p[0] === l)[1]}" alt=""><b>${l}</b>`, after: `${K.rich(t.say)} ${K.esc(t.why)}`, say: t.say, cls: "is-pk" }))); },
    },
    flow: {
      1: ["cover", "plan", "words:listen", "point", "dialogue", "structure:1", "write"],
      2: ["cover", "dialogue", "words:reveal", "structure:1", "structure:2", "structure:3", "write"],
      3: ["cover", "dialogue", "words:listen", "structure:1", "structure:2", "describe", "pair", "write"],
      4: ["cover", "song", "story", "structure:1"],
      5: ["cover", "booktest"],
      big: ["match", "day:0-2", "cando", "end"],
    },
    end: "Hươu cao cổ vẫy tạm biệt. Hẹn gặp lại ở bài 7!",
  });
})();
