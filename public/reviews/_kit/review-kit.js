/* PCA review page kit: everything a review page does (dialogue with roles, words, grammar steps, writing, questions, games, saving).
   What makes a unit look like itself comes from the unit: assets/js/page.js sets window.PCA_PAGE (a function of the helpers below) and
   assets/css/page.css restyles review-base.css. PCA_PAGE(h) returns
     names    { review, games, bank }: { time, zh, vi, head: [tone, title, text] }   the last three stops of the navigation
     landing  () => html                      nav  (stop, current, index) => inner html of one link
     head     ({ img, tone, title, text, stop }) => html     next (stop) => html     (both have a default)
     order    parts of a lesson, in order     parts { name: (lesson) => html }        wire { name: (section, lesson) => … }
     badge    svg given for a right answer in the review walk        guide  picture beside the walk
     walk     { zh, vi }                      start (root) => …   after the landing is drawn */
(() => {
  const K = window.PcaKit, U = K.U, { esc, rich, zh, py, toneLine, toneField, store } = K;
  const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const I = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.6L12 18.5V5.5L7.6 9.5z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    ok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    flower: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
  };
  const vi = (t, c = "") => (t ? `<span class="vi ${c}">${esc(t)}</span>` : "");
  const hear = (t, who, label = "Nghe") => `<button class="hear" type="button" data-say="${esc(t)}"${who ? ` data-who="${who}"` : ""} aria-label="${label}: ${esc(t)}">${I.play}</button>`;
  /* Chinese shows with pinyin; plain pinyin in tone colours */
  const either = (t) => (K.HAN.test(t) ? rich(t) : py(t));
  const L = U.lessons;
  const btn = { a: "btn btn-a", m: "btn btn-m", line: "btn btn-line", plain: "btn btn-plain" };
  const P = window.PCA_PAGE({ K, U, I, esc, rich, zh, py, vi, hear, either, toneLine, toneField, store, $, $$, btn });
  const N = P.names, PERIODS = [...L.map((x) => ({ id: `lesson-${x.id}`, time: x.time, zh: x.zh, vi: x.title, x })), ...["review", "games", "bank"].map((id) => ({ id, ...N[id] }))];
  const BADGE = P.badge || I.flower, stop = (id) => PERIODS.find((p) => p.id === id);
  const landing = () => P.landing();
  const nav = (at) => PERIODS.map((p, i) => `<a href="#${p.id}"${p.id === at ? ' aria-current="page"' : ""}>${P.nav ? P.nav(p, p.id === at, i) : `<time>${p.time}</time><b lang="zh-CN">${p.zh}</b><span>${esc(p.vi)}</span>`}</a>`).join("");

  /* ---------- a lesson ---------- */
  const head = (img, tone, title, text, id) => (P.head ? P.head({ img, tone, title, text, stop: stop(id) }) : `<header class="l-head"><img src="${img}" alt=""><div class="wrap"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`);
  const next = (p) => (P.next ? P.next(p) : `<a class="next" href="#${p.id}"><span class="wrap"><time>${p.time}</time> <b lang="zh-CN">${p.zh}</b> ${esc(p.vi)}</span></a>`);
  const h3 = (zhT, viT, extra = "") => `<div class="h3"><h3><span lang="zh-CN">${zhT}</span> ${esc(viT)}</h3>${extra}</div>`;

  function dialogue(x) {
    const roles = [...new Set(x.dialogue.map((d) => d[0]))];
    return `<section class="field on-pale talk${x.letter ? " is-letter" : ""}" data-talk="${x.id}"><div class="wrap">
      ${h3("课文", "Bài khóa", `<button class="btn btn-m" type="button" data-talk-all>Nghe cả bài</button>`)}
      ${x.letter ? `<p class="lead">${rich(x.letter)}</p>` : ""}<div class="roles" role="group" aria-label="Phân vai"><span>Phân vai, mình đóng:</span>${roles.map((r) => `<button type="button" class="pill" data-role="${r}" aria-pressed="false">${zh(U.cast[r].zh)}</button>`).join("")}</div>
      <div class="talk-in"><img class="talk-pic" src="${x.image}" alt=""><ol class="bubbles">${x.dialogue.map(([w, t, v], i) => `<li data-i="${i}" data-by="${w}"><img src="${U.cast[w].image}" alt=""><div><span class="who">${zh(U.cast[w].zh)} ${vi(U.cast[w].vi)}</span>
        <button class="bubble" type="button" data-say="${esc(t)}" data-who="${w}">${rich(t)}<em class="mine">Đến lượt mình. Đọc to câu này, rồi chạm để kiểm tra.</em></button>${vi(v)}</div></li>`).join("")}</ol></div>
      <p class="talk-note" aria-live="polite"></p></div></section>`;
  }

  function wordStage(w) {
    return `<div class="ws-pic"><img src="${w.image}" alt="${esc(w.vi)}"></div>
      <div class="ws-main"><p class="ws-hanzi">${zh(w.zh, { bare: true })}</p>${toneLine(w.py, { cls: "big" })}
        <p class="ws-py">${py(w.py)} ${hear(w.say || w.zh)}<button class="pill" type="button" data-say="${esc(w.say || w.zh)}" data-slow>Chậm</button></p>
        <p class="ws-vi">${vi(w.vi)} <small>${esc(w.pos)}</small></p>
        ${w.hv ? `<p class="ws-hv">Hán Việt: <b>${esc(w.hv)}</b></p>` : ""}${w.note ? `<p class="ws-note">${rich(w.note)}</p>` : ""}
        <ul class="ex">${w.ex.map(([a, b]) => `<li>${hear(a)}<div>${rich(a)}${vi(b)}</div></li>`).join("")}</ul></div>`;
  }
  const words = (x) => `<section class="field words" data-pea="vocab" data-words="${x.id}"><div class="wrap">
      ${h3("生词", "Từ mới", `<p class="count" data-count></p>`)}${x.wordsNote ? `<p class="lead">${esc(x.wordsNote)}</p>` : ""}
      <div class="ws"><div class="ws-list" role="group" aria-label="Danh sách từ">${x.words.map((w, i) => `<button type="button" data-word="${i}" aria-pressed="${!i}"><img src="${w.image}" alt=""><b>${zh(w.zh)}</b>${vi(w.vi)}<i class="tick">${I.ok}</i></button>`).join("")}</div>
      <div class="ws-stage" aria-live="polite">${wordStage(x.words[0])}</div></div></div></section>`;

  const formula = (g) => `<p class="formula" aria-label="Cấu trúc chung">${g.formula.map((f, i) => `${i ? `<i>${g.join || "+"}</i>` : ""}<span class="${K.HAN.test(f) ? "is-zh" : "is-slot"}">${rich(f)}</span>`).join("")}</p>`;
  const arrows = (g) => `<ol class="arrows">${g.arrows.map((a) => `<li class="${a.fix ? "is-fix" : ""}${[...a.from + a.to].length > 15 ? " is-wide" : ""}"><span class="from">${a.fix ? '<b class="x" aria-label="Sai">✗</b>' : ""}${either(a.from)}</span><span class="ar" aria-hidden="true">→</span><span class="to">${a.fix ? '<b class="v" aria-label="Đúng">✓</b>' : ""}${either(a.to)}${K.HAN.test(a.to) ? hear(a.to) : ""}</span><span class="why">${rich(a.why)}</span></li>`).join("")}</ol>`;
  const sound = (g) => (g.sound ? `<div class="sound">${g.sound.map((s, i) => `<figure>${toneLine(s)}<figcaption>${py(s.replace(',', ''))}${g.soundLabel ? ` (${g.soundLabel[i]})` : ""}</figcaption></figure>`).join("")}</div>` : "");
  /* a table of things to read aloud: numbers, times, dates … ; every Chinese cell can be heard */
  const table = (g) => (g.table ? `<div class="say-table"><table>${g.table.map((row, i) => `<tr>${row.map((c) => (K.HAN.test(c) ? `<td><button type="button" data-say="${esc(c)}">${rich(c)}</button></td>` : ((h) => `<${h}>${rich(c)}</${h}>`)(i || row.some((x) => K.HAN.test(x)) ? "td" : "th"))).join("")}</tr>`).join("")}</table></div>` : "");
  const grammar = (x) => (!x.grammar.length ? "" : `<section class="field on-pale" data-pea="grammar"><div class="wrap">${h3(x.kind === "sound" ? "拼音" : "语法", x.kind === "sound" ? "Cách ghép pinyin" : "Ngữ pháp")}
      <ol class="steps">${x.grammar.map((g, k) => `<li class="step"><div class="step-main"><h4>${rich(g.title)}</h4>${formula(g)}<p>${rich(g.vi)}</p>${sound(g)}${table(g)}${g.arrows.length ? arrows(g) : ""}
        ${g.ex.length ? `<ul class="ex">${g.ex.map(([a, b]) => `<li>${hear(a)}<div>${rich(a)}${vi(b)}</div></li>`).join("")}</ul>` : ""}
        ${g.build ? `<button class="btn btn-m" type="button" data-deck="${x.id}:${k}">Ghép câu từng bước</button>` : ""}</div>${g.image ? `<img class="step-pic" src="${g.image}" alt="">` : ""}</li>`).join("")}</ol></div></section>`);

  const inked = (x) => x.strokes.filter((c) => K.STROKES[c]); /* characters without stroke data are left out */
  const strokes = (x) => (!inked(x).length ? "" : `<section class="field on-main" data-pea="strokes"><div class="wrap">${h3("写字", "Viết chữ")}
      <p class="lead">Chạm vào một chữ để xem thứ tự nét, rồi tự viết bằng ngón tay hoặc chuột.</p>
      <div class="write"><div class="write-pad"><div class="grid" id="pad-${x.id}"></div><div class="row"><button class="btn btn-a" type="button" data-pad="show">Xem lại nét</button><button class="btn btn-line" type="button" data-pad="quiz">Tự viết</button></div><p class="pad-note" aria-live="polite"></p></div>
      <div class="write-list" role="group" aria-label="Chọn chữ">${inked(x).map((c, i) => `<button type="button" class="grid" data-char="${c}" aria-pressed="${!i}">${zh(c)}</button>`).join("")}</div></div></div></section>`);

  function sounds(x) {
    const tones = !x.tones ? "" : `<section class="field on-pale" data-pea="tones"><div class="wrap">${h3("声调", "Bốn thanh của âm ma")}
        <ol class="four">${x.tones.map((t, i) => `<li><button type="button" data-say="${t.zh}"><img src="${t.image}" alt="${esc(t.vi)}">${toneLine(t.py, { w: 160, h: 90, cls: "big" })}<span class="four-w"><b lang="zh-CN">${t.zh}</b>${py(t.py)}</span></button>
          <p><b>Thanh ${i + 1}</b> ${vi(`${t.vi} (Hán Việt: ${t.hv})`)}</p><p>${esc(t.how)} ${esc(t.like)}</p></li>`).join("")}</ol></div></section>`;
    return `${tones}<section class="field on-main twist" data-twist><div class="wrap">${h3("绕口令", "Vè líu lưỡi", `<div class="row"><button class="btn btn-a" type="button" data-twist-play>Đọc mẫu</button><button class="btn btn-line" type="button" data-twist-play="slow">Đọc chậm</button></div>`)}
        <ol>${x.twister.map((t, i) => `<li data-i="${i}"><button type="button" data-say="${t.zh}">${toneLine(K.pinyinOf(t.zh), { w: 90, h: 64, cls: "light" })}<span class="tw-zh">${zh(t.zh)}</span></button>${vi(t.vi)}</li>`).join("")}</ol></div></section>`;
  }
  const tricky = (x) => `<section class="field" ><div class="wrap">${h3("发音", "Âm dễ nhầm với tiếng Việt")}<ul class="tricky">${x.tricky.map(([s, e, how, say]) => `<li><b>${s}</b><div><span class="py-ex">${py(e)}</span> ${hear(say)}<p>${esc(how)}</p></div></li>`).join("")}</ul></div></section>`;

  /* 综合练习: words into blanks, pictures to describe, a talk in pairs */
  const gap = (t, a) => rich(t.replace("___", a ? `⟦${a}⟧` : "⟦⟧")).replace(/⟦(.*?)⟧/, (_, x) => `<span class="gap-w${x ? " is-in" : ""}">${x}</span>`);
  const full = (t, a) => t.replace("___", a);
  const fill = (x) => (!x.fill ? "" : `<section class="field on-pale fill" data-fill="${x.id}"><div class="wrap">${h3("选词填空", "Chọn từ điền vào chỗ trống")}<div class="fill-in"></div></div></section>`);
  const look = (x) => (!x.look ? "" : `<section class="field look"><div class="wrap">${h3("看图说话", "Nhìn hình, nói thành câu")}<ul class="looks">${x.look.map((l, i) => `<li><img src="${l.image}" alt=""><button type="button" data-look="${x.id}:${i}" data-say="${esc(full(l.zh, l.a))}" aria-expanded="false"><span class="lk-q">${gap(l.zh)}</span><span class="lk-a">${gap(l.zh, l.a)}</span></button>${vi(l.vi)}</li>`).join("")}</ul></div></section>`);
  const pair = (x) => (!x.pair ? "" : `<section class="field on-pale"><div class="wrap">${h3("两人一组", x.pairTitle || "Hỏi đáp theo cặp")}${x.pairNote ? `<p class="lead">${rich(x.pairNote)}</p>` : ""}<ol class="bubbles pairs-talk">${x.pair.map(([t, v], i) => `<li class="${i % 2 ? "is-b" : ""}"><div><button class="bubble" type="button" data-say="${esc(t.replace(/…+/g, ""))}">${rich(t)}</button>${vi(v)}</div></li>`).join("")}</ol></div></section>`);
  const practice = (x) => `<section class="field" data-pea="practice"><div class="wrap">${h3("练习", "Luyện tập")}<div data-quiz="lesson-${x.id}"></div></div></section>`;

  const PART = { talk: (x) => (x.dialogue ? dialogue(x) : ""), sounds: (x) => (x.twister ? sounds(x) : ""), words: (x) => (x.words.length ? words(x) : ""), fill, look, pair, grammar, tricky: (x) => (x.tricky ? tricky(x) : ""), strokes, practice, ...(P.parts || {}) };
  const ORDER = ["talk", "sounds", "words", "fill", "look", "grammar", "tricky", "strokes", "pair", "practice"];
  function lessonView(x) {
    const id = `lesson-${x.id}`, order = (Array.isArray(P.order) ? P.order : P.order && P.order[x.id]) || ORDER;
    return `<article data-pea="lesson" data-lesson="${x.id}">${head(x.image, x.tone, x.title, x.place, id)}${order.map((p) => PART[p](x)).join("")}${next(PERIODS[PERIODS.indexOf(stop(id)) + 1])}</article>`;
  }
  function wireFill(sec) {
    const x = K.lesson(sec.dataset.fill), host = $(".fill-in", sec), F = x.fill; let got = [], bad = -1, bank = K.shuffle(F.map((f) => f[1]));
    const draw = () => { const at = F.findIndex((_, i) => !got.includes(i));
      host.innerHTML = `<p class="tiles">${bank.map((w, j) => `<button type="button" data-w="${j}"${got.some((i) => F[i][1] === w) && bank.filter((b) => b === w).length === 1 || at < 0 ? " disabled" : ""} class="${bad === j ? "is-wrong" : ""}">${rich(w)}</button>`).join("")}</p>
        <ol class="fills">${F.map((f, i) => `<li class="${i === at ? "is-at" : got.includes(i) ? "is-got" : ""}">${gap(f[0], got.includes(i) ? f[1] : "")}${got.includes(i) ? `${hear(full(f[0], f[1]))}${vi(f[2])}` : ""}</li>`).join("")}</ol><p class="fb" aria-live="polite">${at < 0 ? "Điền xong rồi! Đọc to lại cả bài nhé." : bad >= 0 ? "Chưa hợp với câu này. Thử từ khác." : ""}</p>${at < 0 ? '<button class="btn btn-m" type="button" data-again>Làm lại</button>' : ""}`; };
    host.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if ("again" in b.dataset) { got = []; bad = -1; bank = K.shuffle(bank); draw(); return; } if (!b.dataset.w) return;
      const at = F.findIndex((_, i) => !got.includes(i)), w = bank[b.dataset.w]; if (w === F[at][1]) { got.push(at); bad = -1; K.say(full(F[at][0], w)); } else bad = +b.dataset.w; draw(); const f = $("[data-w]:not([disabled]), [data-again]", host); if (f) f.focus({ preventScroll: true }); });
    draw();
  }

  /* ---------- questions: one at a time, a second try, then the answer ---------- */
  function drawQ(q, st) {
    const done = st.done, tile = (j) => esc(j);
    const body = q.mode === "order"
      ? `<p class="line" aria-label="Câu của mình">${st.used.map((j) => `<button type="button" data-unuse="${j}">${rich(q.tiles[j])}</button>`).join("") || '<span class="ghost">Chạm các thẻ theo thứ tự</span>'}</p><p class="tiles">${q.tiles.map((t, j) => `<button type="button" data-use="${tile(j)}"${st.used.includes(j) || done ? " disabled" : ""}>${rich(t)}</button>`).join("")}</p>`
      : `<ul class="opts">${q.choices.map((t, j) => `<li><button type="button" data-pick="${j}" class="${done && t === q.a ? "is-right" : st.miss.includes(j) ? "is-wrong" : ""}"${done || st.miss.includes(j) ? " disabled" : ""}>${K.optHtml(q, t)}${q.mode === "tone" ? toneLine(t, { w: 60, h: 40, cls: "small" }) : ""}</button></li>`).join("")}</ul>`;
    const ans = q.mode === "order" ? q.a.join("") : q.a;
    return `<div class="q" data-mode="${q.mode}"><p class="q-text">${rich(q.q, { bare: q.bare })}</p>
      ${q.say ? `<p class="row"><button class="btn btn-m" type="button" data-say="${esc(q.say)}">${I.play} Nghe</button><button class="btn btn-plain" type="button" data-say="${esc(q.say)}" data-slow>Nghe chậm</button></p>` : ""}${body}
      <p class="fb ${done === "ok" ? "is-ok" : ""}" aria-live="polite">${done ? `${done === "ok" ? "Đúng rồi!" : `Đáp án: ${q.mode === "tone" || q.bare ? py(ans) : rich(ans)}`}${q.say && q.mode !== "order" && K.HAN.test(q.say) ? ` ${rich(q.say)}` : ""}${q.why ? ` <span>${rich(q.why)}</span>` : ""}` : st.tries ? `Chưa đúng. ${q.say ? "Nghe chậm một lần nữa rồi thử lại." : "Thử lại một lần nữa."}` : ""}</p></div>`;
  }
  /* host: the box; list: question objects; opts.onDone(score), opts.onAnswer(q, ok), opts.jump: number grid */
  function quiz(host, list, opts = {}) {
    let at = 0, score = 0; const S = list.map((q) => ({ q: K.prepare(q), used: [], miss: [], tries: 0, done: null }));
    const draw = (focus) => {
      const st = S[at], end = at === S.length - 1;
      host.innerHTML = `${opts.jump ? `<ol class="jump">${S.map((x, i) => `<li><button type="button" data-jump="${i}" class="${x.done === "ok" || (!x.done && store.has("right", x.q.id)) ? "is-ok" : x.done ? "is-no" : ""}"${i === at ? ' aria-current="true"' : ""}>${i + 1}</button></li>`).join("")}</ol>` : `<div class="bar" role="img" aria-label="Câu ${at + 1} trên ${S.length}">${S.map((x, i) => `<i class="${x.done === "ok" ? "is-ok" : x.done ? "is-no" : i === at ? "is-at" : ""}"></i>`).join("")}</div>`}
        ${drawQ(st.q, st)}<div class="row">${st.done ? `<button class="btn btn-a" type="button" data-next>${end ? (opts.jump ? "Về câu 1" : "Xem kết quả") : "Câu tiếp"}</button>` : ""}</div>`;
      if (focus) { const f = $(focus, host); if (f) f.focus({ preventScroll: true }); }
    };
    const finish = (st, ok) => { st.done = ok ? "ok" : "no"; if (ok) { score++; store.tick("right", st.q.id); } if (opts.onAnswer) opts.onAnswer(st.q, ok); const a = st.q.mode === "order" ? st.q.a.join("") : st.q.say || st.q.a; if (K.HAN.test(a)) K.say(a); draw("[data-next]"); };
    host.onclick = (e) => {
      const b = e.target.closest("button"); if (!b) return; const st = S[at], d = b.dataset;
      if ("jump" in d) { at = +d.jump; draw(`[data-jump="${at}"]`); }
      else if ("pick" in d) { const g = st.q.choices[d.pick]; if (K.judge(st.q, g)) finish(st, true); else { st.miss.push(+d.pick); st.tries++; if (st.tries > 1 || st.q.choices.length < 3) finish(st, false); else draw("[data-pick]:not([disabled])"); } }
      else if ("use" in d) { st.used.push(+d.use); if (st.used.length === st.q.tiles.length) { if (K.judge(st.q, st.used.map((j) => st.q.tiles[j]))) finish(st, true); else { st.tries++; if (st.tries > 1) finish(st, false); else { st.used = []; draw("[data-use]"); } } } else draw("[data-use]:not([disabled])"); }
      else if ("unuse" in d && !st.done) { st.used = st.used.filter((j) => j !== +d.unuse); draw("[data-use]:not([disabled])"); }
      else if ("next" in d) { if (at < S.length - 1) { at++; draw(".q button"); if (S[at].q.say && !S[at].done) K.say(S[at].q.say); } else if (opts.jump) { at = 0; draw(".q button"); }
        else { if (opts.onDone) opts.onDone(score, S.length); host.innerHTML = `<div class="result"><p class="result-n">${score}/${S.length}</p><p>${score === S.length ? "Đúng hết! Sang phần tiếp theo thôi." : score >= S.length / 2 ? "Khá lắm. Làm lại để đúng hết nhé." : "Nghe lại bài khóa và từ mới, rồi làm lại nhé."}</p><button class="btn btn-m" type="button" data-again>Làm lại</button></div>`; } }
      else if ("again" in d) quiz(host, opts.pool ? opts.pool() : K.shuffle(list), opts);
    };
    draw();
  }

  /* ---------- review ---------- */
  const topHead = (id) => { const [tone, title, text] = N[id].head; return head(N[id].img || U.hero.image, tone, title, text.replace("{n}", K.questions.length), id); };
  const CORE = () => K.words().filter((w) => !w.skip);
  const W0 = { zh: "复习", vi: "Đi lại một vòng", ...P.walk };
  const reviewView = () => `<article data-pea="review">${topHead("review")}
      <section class="field on-pale"><div class="wrap">${h3("生词", "Lật từng thẻ, nói nghĩa trước rồi hãy lật")}<ul class="wall">${K.words().map((w) => `<li><button type="button" class="flip" aria-expanded="false" data-flip data-say="${esc(w.say || w.zh)}"><b lang="zh-CN">${w.zh}</b><span class="back">${py(w.py)}<em>${esc(w.vi)}</em></span></button></li>`).join("")}</ul></div></section>
      <section class="field"><div class="wrap">${h3("会用", "Mình đã làm được gì")}<ul class="can">${U.cando.map(([t, z], i) => `<li><label><input type="checkbox" data-can="${i}"${store.has("can", i) ? " checked" : ""}><span>${esc(t)}</span></label><span class="can-zh">${rich(z)} ${hear(z)}</span></li>`).join("")}</ul></div></section>
      <section class="field on-main walk" data-walk><div class="wrap">${h3(W0.zh, W0.vi)}<p class="lead">${rich(U.walk.intro, { bare: true })}</p><div class="walk-in">${P.guide ? `<img class="guide" src="${P.guide}" alt="">` : ""}<div class="walk-box"></div></div></div></section>
      ${next(stop("games"))}</article>`;
  function walk(host) {
    const W = U.walk.stops; let at = 0, got = [], miss = [], opts = null, open = false;
    const draw = (focus) => {
      const row = `<ol class="flowers" style="--n:${W.length}" aria-label="Được ${got.length} trên ${W.length}">${W.map((s, i) => `<li class="${got.includes(i) ? "is-got" : i === at ? "is-at" : ""}">${BADGE}<time>${s.time}</time></li>`).join("")}</ol>`;
      if (at >= W.length) { host.innerHTML = `${row}<p class="walk-end">${got.length === W.length ? esc(U.walk.all) : esc(U.walk.some.replace("{n}", got.length))}</p><button class="btn btn-a" type="button" data-w="again">Đi lại từ đầu</button>`; store.set("flowers", Math.max(got.length, store.get("flowers", 0))); return; }
      const s = W[at]; if (!opts) opts = K.shuffle([s.a, ...s.o]);
      host.innerHTML = `${row}<p class="walk-q"><time>${s.time}</time> ${rich(s.vi)}</p><ul class="opts">${opts.map((t) => `<li><button type="button" data-w="${esc(t)}" class="${open && t === s.a ? "is-right" : miss.includes(t) ? "is-wrong" : ""}"${open || miss.includes(t) ? " disabled" : ""}>${rich(t)}</button></li>`).join("")}</ul>
        <p class="fb" aria-live="polite">${open ? (got.includes(at) ? esc(U.walk.got || "Đúng rồi!") : "Nhớ câu này cho lần sau nhé.") : miss.length ? "Chưa hợp với tình huống này. Thử lại nhé." : ""}</p>${open ? `<button class="btn btn-a" type="button" data-w="next">Đi tiếp</button>` : ""}`;
      if (focus) { const f = $('[data-w="next"], [data-w]:not([disabled])', host); if (f) f.focus({ preventScroll: true }); }
    };
    host.onclick = (e) => { const b = e.target.closest("[data-w]"); if (!b) return; const v = b.dataset.w, s = W[at];
      if (v === "again") { at = 0; got = []; miss = []; opts = null; open = false; }
      else if (v === "next") { at++; miss = []; opts = null; open = false; }
      else if (v === s.a) { if (!miss.length) got.push(at); open = true; K.say(s.a); }
      else { miss.push(v); if (miss.length > 1) { open = true; K.say(s.a); } }
      draw(true); };
    draw();
  }

  /* ---------- break-time games ---------- */
  const GAMES = [
    { id: "ear", zh: "听一听", vi: "Nghe rồi chọn chữ", how: "Nghe một từ, chọn chữ Hán đúng. Tám lượt." },
    { id: "tone", zh: "抓声调", vi: "Bắt thanh điệu", how: "Nghe một âm, chạm vào đường giọng đúng. Tám lượt." },
    { id: "pair", zh: "配对", vi: "Ghép đôi", how: "Lật hai thẻ: chữ Hán và nghĩa phải khớp nhau." },
    { id: "row", zh: "排一排", vi: "Xếp câu", how: "Xếp các thẻ thành câu đúng." },
  ];
  const gamesView = () => `<article data-pea="games">${topHead("games")}
      <section class="field on-pale"><div class="wrap"><ul class="games">${GAMES.map((g) => `<li><button type="button" data-game="${g.id}" aria-pressed="false"><b lang="zh-CN">${g.zh}</b><span>${g.vi}</span><small>${g.how}</small></button></li>`).join("")}</ul><div class="arena" aria-live="polite"></div></div></section></article>`;
  function play(id, host) {
    K.quiet(); const again = `<button class="btn btn-m" type="button" data-again>Chơi lại</button>`;
    if (id === "ear") {
      const W = CORE(), pool = () => K.shuffle(W).slice(0, 8).map((w, i) => ({ id: `g${i}`, mode: "listen", say: w.zh, q: "Nghe và chọn chữ đúng.", a: w.zh, o: K.shuffle(W.filter((x) => x.zh !== w.zh)).slice(0, 3).map((x) => x.zh) }));
      const l = pool(); quiz(host, l, { pool }); K.say(l[0].say); return;
    }
    if (id === "row") { const pool = () => K.shuffle(K.questions.filter((q) => q.mode === "order")).slice(0, 8); quiz(host, pool(), { pool }); return; }
    if (id === "tone") {
      const base = (U.toneGame || [...new Set(L.flatMap((x) => [...x.strokes, ...x.words.map((w) => w.zh)]).filter((c) => c.length === 1))]).filter((c) => K.clip(c) && K.toneOf(K.read(c)[0][1]) < 5); let n = 0, ok = 0, miss = [], open = false, list = [];
      const fresh = () => { list = []; while (list.length < 8) list.push(...K.shuffle(base)); list = list.slice(0, 8); n = ok = 0; miss = []; open = false; };
      const draw = () => {
        if (n >= list.length) { host.innerHTML = `<div class="result"><p class="result-n">${ok}/${list.length}</p><p>${ok > 6 ? "Tai rất thính!" : "Bấm Nghe chậm để nghe rõ đường giọng, rồi chơi tiếp nhé."}</p>${again}</div>`; return; }
        const c = list[n], t = K.toneOf(K.read(c)[0][1]);
        host.innerHTML = `<p class="q-text">Âm này mang thanh mấy? <small>${n + 1}/${list.length}</small></p><p class="row"><button class="btn btn-m" type="button" data-say="${c}">${I.play} Nghe</button><button class="btn btn-plain" type="button" data-say="${c}" data-slow>Nghe chậm</button></p>
          <ul class="tonepick">${["mā", "má", "mǎ", "mà"].map((p, i) => `<li><button type="button" data-t="${i + 1}" class="${open && i + 1 === t ? "is-right" : miss.includes(i + 1) ? "is-wrong" : ""}"${open || miss.includes(i + 1) ? " disabled" : ""}>${toneLine(p, { w: 150, h: 90, label: false })}<span>Thanh ${i + 1}</span></button></li>`).join("")}</ul>
          <p class="fb">${open ? `${zh(c)} là thanh ${t}.` : miss.length ? "Chưa đúng. Nghe chậm rồi thử lại." : ""}</p>${open ? `<button class="btn btn-a" type="button" data-go>Âm tiếp</button>` : ""}`;
      };
      host.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
        if ("again" in d) { fresh(); draw(); K.say(list[0]); } else if ("go" in d) { n++; miss = []; open = false; draw(); if (list[n]) K.say(list[n]); const f = $("[data-t]", host); if (f) f.focus({ preventScroll: true }); }
        else if (d.t) { const t = K.toneOf(K.read(list[n])[0][1]); if (+d.t === t) { if (!miss.length) ok++; open = true; } else { miss.push(+d.t); if (miss.length > 1) open = true; } K.say(list[n]); draw(); const f = $("[data-go], [data-t]:not([disabled])", host); if (f) f.focus({ preventScroll: true }); } };
      fresh(); draw(); K.say(list[0]); return;
    }
    let cards, up, got, moves;
    const fresh = () => { cards = K.shuffle(K.shuffle(CORE()).slice(0, 6).flatMap((w) => [{ k: w.zh, w, side: 0 }, { k: w.zh, w, side: 1 }])); up = []; got = []; moves = 0; };
    const draw = () => { host.innerHTML = `<p class="q-text">Lật hai thẻ khớp nhau. <small>${moves} lượt</small></p><ul class="pairs">${cards.map((c, i) => { const o = up.includes(i) || got.includes(c.k); return `<li><button type="button" data-c="${i}" class="${got.includes(c.k) ? "is-right" : o ? "is-up" : ""}" aria-label="${o ? esc(c.side ? c.w.vi : c.w.zh) : `Thẻ ${i + 1}`}">${o ? (c.side ? `<em>${esc(c.w.vi)}</em>` : zh(c.w.zh)) : ""}</button></li>`; }).join("")}</ul>${got.length === 6 ? `<p class="fb is-ok">Xong sau ${moves} lượt!</p>${again}` : ""}`; };
    let wait = 0;
    host.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; if ("again" in b.dataset) { fresh(); draw(); return; } const i = +b.dataset.c; if (Number.isNaN(i) || up.includes(i) || got.includes(cards[i].k)) return;
      clearTimeout(wait); if (up.length === 2) up = []; up.push(i); if (!cards[i].side) K.say(cards[i].w.zh);
      if (up.length === 2) { moves++; const [a, z] = up.map((j) => cards[j]); if (a.k === z.k) { got.push(a.k); up = []; K.say(a.w.zh); } else wait = setTimeout(() => { up = []; if (host.isConnected && $(".pairs", host)) draw(); }, 1400); }
      draw(); const f = $(`[data-c="${i}"]`, host); if (f) f.focus({ preventScroll: true }); };
    fresh(); draw();
  }

  /* ---------- homework: every question ---------- */
  const TYPES = [["all", "Tất cả"], ["listen", "Nghe"], ["tone", "Thanh điệu"], ["mc", "Chọn đáp án"], ["tf", "Đúng / Sai"], ["order", "Xếp câu"]];
  const bankView = () => `<article data-pea="bank">${topHead("bank")}
      <section class="field on-pale"><div class="wrap"><div class="filters"><label>Phần <select id="fL"><option value="all">Cả bài</option>${L.map((x) => `<option value="${x.id}">${x.zh}: ${esc(x.title)}</option>`).join("")}</select></label>
      <label>Dạng <select id="fT">${TYPES.map(([v, t]) => `<option value="${v}">${t}</option>`).join("")}</select></label></div><div class="bank"></div></div></section></article>`;
  function bank(root) {
    const go = () => { const l = $("#fL", root).value, t = $("#fT", root).value, list = K.questions.filter((q) => (l === "all" || q.l === l) && (t === "all" || q.mode === t)), host = $(".bank", root);
      if (list.length) quiz(host, list, { jump: true }); else { host.onclick = null; host.innerHTML = "<p>Phần này không có dạng câu đó. Chọn dạng khác nhé.</p>"; } };
    $("#fL", root).onchange = $("#fT", root).onchange = go; go();
  }

  /* ---------- grammar slides: the sentence grows one piece at a time ---------- */
  const deck = { el: $("#deck"), x: null, g: null, at: 0,
    open(id, k) { this.x = K.lesson(id); this.g = this.x.grammar[k]; this.at = 0; this.draw(); if (this.el.showModal) this.el.showModal(); else this.el.setAttribute("open", ""); this.read(); },
    read() { const b = this.g.build; K.say(this.at < b.length ? b[this.at][0] : b.map((p) => p[0]).join("")); },
    move(d) { const n = this.g.build.length; this.at = Math.max(0, this.at + d); if (this.at > n) { this.close(); return; } this.draw(); this.read(); },
    close() { K.quiet(); if (this.el.close) this.el.close(); else this.el.removeAttribute("open"); },
    draw() { const b = this.g.build, n = b.length, whole = this.at === n, text = b.map((p) => p[0]).join("");
      this.el.innerHTML = `<div class="dk"><button class="dk-x" type="button" data-dk="close" aria-label="Đóng">✕</button><h3>${rich(this.g.title)}</h3>
        <p class="dk-line">${b.slice(0, whole ? n : this.at + 1).map((p, i) => `<span class="${whole || i === this.at ? "is-hot" : ""}">${rich(p[0])}</span>`).join("")}</p>
        ${whole ? toneLine(K.pinyinOf(text), { w: 64, h: 50 }) : ""}<p class="dk-vi">${whole ? esc(this.g.buildVi) : esc(b[this.at][1])}</p>
        <div class="row"><button class="btn btn-plain" type="button" data-dk="back"${this.at ? "" : " disabled"}>Lùi lại</button><button class="btn btn-plain" type="button" data-dk="say">Nghe</button><button class="btn btn-a" type="button" data-dk="next">${whole ? "Xong" : "Tiếp"}</button></div></div>`;
      const f = $('[data-dk="next"]', this.el); if (f && f.focus) f.focus(); } };
  deck.el.addEventListener("click", (e) => { if (e.target === deck.el) return deck.close(); const b = e.target.closest("[data-dk]"); if (!b) return; const a = b.dataset.dk; if (a === "next") deck.move(1); else if (a === "back") deck.move(-1); else if (a === "say") deck.read(); else deck.close(); });
  deck.el.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") deck.move(1); if (e.key === "ArrowLeft") deck.move(-1); });
  deck.el.addEventListener("cancel", () => K.quiet());

  /* ---------- wiring a view ---------- */
  function wireTalk(sec) {
    const x = K.lesson(sec.dataset.talk), D = x.dialogue, rows = $$(".bubbles li", sec), note = $(".talk-note", sec); let role = null;
    const lit = (i) => rows.forEach((r, j) => r.classList.toggle("is-on", j === i));
    /* others speak by themselves; the walk stops at a line that is ours and goes on after it is tapped */
    const from = (i) => { if (i >= D.length) { lit(-1); note.textContent = "Hết bài. Đổi vai rồi đọc lại lần nữa nhé."; return; }
      lit(i); if (D[i][0] === role) { note.textContent = `Đến lượt mình: ${U.cast[role].vi}.`; rows[i].classList.add("is-wait"); return; }
      note.textContent = ""; K.say(D[i][1], { who: D[i][0], onEnd: () => from(i + 1) }); };
    sec.addEventListener("click", (e) => {
      const r = e.target.closest("[data-role]"), b = e.target.closest(".bubble");
      if (e.target.closest("[data-talk-all]")) { role = null; sync(); K.say(D.map((d) => [d[1], d[0]]), { each: lit, onEnd: () => lit(-1) }); }
      else if (r) { role = role === r.dataset.role ? null : r.dataset.role; sync(); K.quiet(); if (role) from(0); else { lit(-1); note.textContent = ""; } }
      else if (b && role) { const li = b.closest("li"), i = +li.dataset.i; if (li.classList.contains("is-wait")) { e.stopPropagation(); li.classList.remove("is-wait", "is-hid"); K.say(D[i][1], { who: D[i][0], onEnd: () => from(i + 1) }); } }
    });
    function sync() { $$("[data-role]", sec).forEach((p) => p.setAttribute("aria-pressed", p.dataset.role === role)); rows.forEach((li) => { li.classList.remove("is-wait", "is-on"); li.classList.toggle("is-hid", li.dataset.by === role); }); }
  }
  function wireWords(sec) {
    const x = K.lesson(sec.dataset.words), stage = $(".ws-stage", sec), keys = $$("[data-word]", sec), n = x.words.length;
    const sync = () => { keys.forEach((b, i) => b.classList.toggle("is-heard", store.has("heard", x.words[i].zh))); $("[data-count]", sec).textContent = `Đã nghe ${x.words.filter((w) => store.has("heard", w.zh)).length} trên ${n} từ`; };
    sec.addEventListener("click", (e) => { const b = e.target.closest("[data-word]"); if (!b) return; const w = x.words[b.dataset.word]; keys.forEach((k) => k.setAttribute("aria-pressed", k === b)); stage.innerHTML = wordStage(w); store.tick("heard", w.zh); sync(); K.say(w.say || w.zh);
      if (matchMedia("(max-width:860px)").matches) stage.scrollIntoView({ block: "nearest", behavior: K.still() ? "auto" : "smooth" }); });
    stage.addEventListener("click", (e) => { if (e.target.closest(".ws-py [data-say]")) { store.tick("heard", x.words[keys.findIndex((k) => k.getAttribute("aria-pressed") === "true")].zh); sync(); } });
    sync();
  }
  function wireStrokes(x, root) {
    const pad = $(`#pad-${x.id}`, root), sec = pad.closest("section"), note = $(".pad-note", sec); let W = null, ch = inked(x)[0];
    const load = (c, anim) => { ch = c; pad.innerHTML = ""; note.textContent = ""; W = K.writer(pad, c, Math.min(300, pad.clientWidth || 280)); if (W && anim) W.animateCharacter(); };
    sec.addEventListener("click", (e) => { const c = e.target.closest("[data-char]"), p = e.target.closest("[data-pad]");
      if (c) { $$("[data-char]", sec).forEach((b) => b.setAttribute("aria-pressed", b === c)); load(c.dataset.char, true); K.say(c.dataset.char); }
      if (p && W) { if (p.dataset.pad === "show") load(ch, true); else { load(ch); const total = K.STROKES[ch].strokes.length; note.textContent = `${total} nét. Viết nét 1.`; W.quiz({ showHintAfterMisses: 2, onCorrectStroke: (d) => { if (d.strokesRemaining) note.textContent = `Đúng. Viết nét ${d.strokeNum + 2} trên ${total}.`; }, onMistake: () => { note.textContent = "Chưa đúng nét này. Thử lại, bắt đầu từ đúng đầu nét."; }, onComplete: (d) => { note.textContent = d.totalMistakes ? `Xong, nhầm ${d.totalMistakes} lần. Viết lại cho thật đúng nhé.` : "Viết đúng hết các nét!"; K.say(ch); } }); } } });
    load(ch);
  }

  const VIEWS = { review: reviewView, games: gamesView, bank: bankView };
  const views = () => ["landing", ...PERIODS.map((p) => p.id)];
  const render = (v) => (v === "landing" ? landing() : VIEWS[v] ? VIEWS[v]() : lessonView(K.lesson(v.slice(7))));
  function show(v, { scroll = true } = {}) {
    K.quiet(); const page = $("#page"), at = views().includes(v) && v !== "landing" ? v : "lesson-1";
    page.innerHTML = render(at); $("#nav").innerHTML = nav(at);
    $$("[data-talk]", page).forEach(wireTalk); $$("[data-words]", page).forEach(wireWords); $$("[data-fill]", page).forEach(wireFill);
    const x = at.startsWith("lesson-") && K.lesson(at.slice(7));
    if (x) { if (inked(x).length) wireStrokes(x, page); Object.entries(P.wire || {}).forEach(([k, f]) => $$(`[data-part="${k}"]`, page).forEach((el) => f(el, x))); const pool = () => K.shuffle(K.questions.filter((q) => q.l === x.id)).slice(0, 4); quiz($("[data-quiz]", page), pool(), { pool, onDone: () => store.tick("done", x.id) }); }
    if (at === "review") walk($(".walk-box", page));
    if (at === "bank") bank(page);
    const cur = $('#nav [aria-current]'); if (cur) $("#nav").scrollLeft = cur.offsetLeft - 16;
    if (scroll) { const y = $("#nav").offsetTop; window.scrollTo({ top: y, behavior: "auto" }); page.focus({ preventScroll: true }); }
  }

  /* ---------- the page ---------- */
  $("#landing").innerHTML = landing(); if (P.start) P.start($("#landing"));
  K.wire(document);
  document.addEventListener("click", (e) => {
    const t = e.target, d = t.closest("[data-deck]"), f = t.closest("[data-flip]"), g = t.closest("[data-game]"), c = t.closest("[data-can]"), tw = t.closest("[data-twist-play]");
    if (d) { const [id, k] = d.dataset.deck.split(":"); deck.open(id, +k); }
    const lk = t.closest("[data-look]"); if (lk) lk.setAttribute("aria-expanded", "true");
    if (f) { const o = f.getAttribute("aria-expanded") !== "true"; f.setAttribute("aria-expanded", o); }
    if (g) { $$("[data-game]").forEach((b) => b.setAttribute("aria-pressed", b === g)); const a = $(".arena"); a.classList.add("is-open"); play(g.dataset.game, a); a.scrollIntoView({ block: "nearest", behavior: K.still() ? "auto" : "smooth" }); }
    if (c) { const s = new Set(store.get("can", [])); if (c.checked) s.add(c.dataset.can); else s.delete(c.dataset.can); store.set("can", [...s]); }
    if (tw) { const rows = $$("[data-twist] li"); K.say(L.find((x) => x.twister).twister.map((l) => [l.zh]), { slow: tw.dataset.twistPlay === "slow", each: (i) => rows.forEach((r, j) => r.classList.toggle("is-on", j === i)), onEnd: () => rows.forEach((r) => r.classList.remove("is-on")) }); }
  });
  const toggle = (id, cls, key) => { const b = $(id), set = (on) => { b.setAttribute("aria-pressed", on); document.body.classList.toggle(cls, !on); }; set(store.get(key, true)); b.onclick = () => { const on = b.getAttribute("aria-pressed") !== "true"; store.set(key, on); set(on); }; };
  toggle("#pyToggle", "no-py", "py"); toggle("#viToggle", "no-vi", "vi");
  const route = (first) => { const h = location.hash.slice(1); if (h === "page" || h === "landing") return; show(h || "lesson-1", { scroll: !!h || !first }); };
  addEventListener("hashchange", () => route()); route(true);

  window.PcaPage = { views, render, show, drawQ, deck };
})();
