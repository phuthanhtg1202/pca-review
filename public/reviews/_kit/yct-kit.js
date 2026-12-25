/* PCA YCT kit: what every lesson of the children's books needs on top of the shared kits, for the review page and the class screen:
     song    a song or chant, line by line                 story   the mini story, picture by picture, acted out
     test    the book's test page (and "match", any other exercise of the same shape)
     cards   pictures to act out in pairs                  game    a class game: rules and the sentences to say
     maker   a few choices that make one sentence          widgets the unit's own games, assets/js/play.js, one mount for both screens
   It has no colours of its own: yct.css reads the unit's variables. A unit sets meta.kit "yct".
     PcaYct.widget(name, { zh, vi, note, cls, mount(el, y) })     y: helpers below, y.x the lesson, y.slide true on the class screen
     PcaYct.page(h, { landing, start, nav, head, badge, walk, order, … })   what page.js returns
     PcaYct.show({ flow, covers, plan, … })                                 what present.js calls */
window.PcaYct = (() => {
  const K = window.PcaKit, U = window.PCA_UNIT || {}, W = {}, AB = { a: "yueyue", b: "xingxing" };
  const { esc, rich, zh, shuffle } = K, src = (n) => window.PCA_SRC(n);
  const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.6L12 18.5v-13L7.6 9.5z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const vi = (t, c = "") => (t ? `<span class="vi ${c}">${esc(t)}</span>` : "");
  const who = (w) => (U.cast[AB[w] || w] ? AB[w] || w : ""), person = (w) => U.cast[who(w)] || null;
  const mute = (t) => !/[\p{L}\d]/u.test(t); /* "……": somebody says nothing */
  const talk = (L, put = (t) => t) => L.filter(([, t]) => !mute(t)).map(([w, t]) => (who(w) ? [put(t), who(w)] : [put(t)]));
  const sung = (t) => rich(t).replace(/([，。！？、])(?=<ruby)/g, "$1<wbr>"); /* Chrome finds no line break between a comma and a ruby */
  const PLAY = (t, w = "", cls = "yk-hear") => `<button type="button" class="${cls}" data-say="${esc(t)}"${who(w) ? ` data-who="${who(w)}"` : ""} aria-label="Nghe: ${esc(t)}">${SPK}</button>`;
  /* one line of a story or a little talk: who says it, then the sentence */
  const line = ([w, t, v], i, cls = "") => { const p = person(w); return `<li class="${cls}${i % 2 ? " is-odd" : ""}" data-by="${esc(w)}">${p && !AB[w] ? `<span class="yb-who">${p.image ? `<img src="${p.image}" alt="">` : ""}${esc(p.vi)}</span>` : ""}${mute(t) ? `<span class="yb-say">${esc(t)}</span>` : `<button type="button" class="yb-say" data-say="${esc(t)}"${who(w) ? ` data-who="${who(w)}"` : ""}>${rich(t)}</button>`}${vi(v)}</li>`; };

  /* ---------- sheets: the book's test and every exercise of the same shape ----------
     { zh, vi, note, bank: [[letter, picture | null, word | null, vi]], items: [{ kind, lines: [[who, zh]], image, pics, opts, a, vi, why, read }] }
     see: a picture and three sentences, no words of its own (abc); the right sentence is read out afterwards. A third line of a talk is the question about it.
     kind tf: true or false (read: the words are shown)   abc: three pictures or three answers   pick: a letter of the bank (listen: heard, not shown) */
  for (const x of U.lessons || []) for (const S of [x.match, x.test]) for (const t of (S && S.items) || []) if (t.see) { t.read = true; t.lines = [["", t.opts["ABC".indexOf(t.a)]]]; }
  const wordOf = (S, t) => (t.opts ? t.opts["ABC".indexOf(t.a)] : ((S.bank || []).find((b) => b[0] === t.a) || [])[2]);
  const put = (S, t) => (x) => (x.includes("___") ? x.replace("___", wordOf(S, t)) : x);
  const heard = (t) => (t.kind === "pick" ? t.listen : !t.read);
  const gapped = (x, a) => rich(x.replace("___", a ? `⟦${a}⟧` : "⟦⟧")).replace(/⟦(.*?)⟧/, (_, y) => `<span class="yt-gap${a ? " is-in" : ""}">${y}</span>`);
  const text = (S, t, done) => (t.see && !done ? [] : t.lines).map(([, x], i) => `<span class="yt-line">${t.lines.length > 1 ? `<i>${"AB?"[i] || ""}</i>` : ""}${gapped(x, x.includes("___") && done ? wordOf(S, t) : "")}</span>`).join("");
  const bankFor = (S, t) => (S.bank2 && !heard(t) ? S.bank2 : S.bank); /* bank2: a second set of pictures, for the questions that are read */
  const choices = (S, t) => (t.kind === "tf" ? ["Đúng", "Sai"] : t.kind === "abc" ? (t.pics || t.opts).map((_, i) => "ABC"[i]) : bankFor(S, t).map((b) => b[0]));
  const face = (S, t, c) => (t.kind === "tf" ? (c === "Đúng" ? "✓ Đúng" : "✗ Sai") : t.kind === "abc" ? (t.pics ? `<img src="${t.pics["ABC".indexOf(c)]}" alt=""><b>${c}</b>` : `<b>${c}</b>${rich(t.opts["ABC".indexOf(c)])}`) : c);
  const ASK = { tf: "Đúng hay sai?", abc: "Chọn A, B hay C", pick: "Chọn chữ cái đúng" }, SEE = "Câu nào đúng với hình?";

  const field = (name, cls, zhT, viT, note, body, extra = "") => `<section class="field ${cls}" data-part="${name}"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">${zhT}</span> ${esc(viT)}</h3>${extra}</div>${note ? `<p class="lead">${rich(note)}</p>` : ""}${body}</div></section>`;
  const all = (label, attr) => `<button class="btn btn-a" type="button" ${attr}>${label}</button>`;
  /* a bank entry with a picture and a word serves two tasks of the book's test: the pictures for what is heard, the words for what is read; its Vietnamese is then "picture · word" */
  const both = (S) => !!S.bank && S.bank.some((x) => x[1] && x[2]), usesPic = (S, t) => t.kind === "pick" && !!bankFor(S, t)[0][1] && !(both(S) && !heard(t));
  const bankOf = (S, pic, bank) => `<ul class="yt-bank${pic ? " is-pic" : ""}">${bank.map(([l, p, w, v]) => { const [pv, wv] = both(S) ? v.split(" · ") : [v, v]; return `<li>${pic ? `<img src="${p}" alt="${esc(pv || "")}">` : ""}<b>${l}</b>${pic ? "" : `<span>${rich(w)}${vi(wv)}</span>`}</li>`; }).join("")}</ul>`;
  const item = (S, t, i) => `<li class="is-${t.kind}${t.image ? " has-pic" : ""}" data-i="${i}">${t.image ? `<img class="yt-pic" src="${t.image}" alt="">` : ""}<div class="yt-q"><p class="yt-n"><b>${i + 1}</b>${heard(t) ? `<button type="button" class="btn btn-m" data-hear>${SPK} Nghe</button>` : `<span>${t.see ? SEE : ASK[t.kind]}</span>`}</p>
      <p class="yt-text"${heard(t) || t.see ? " hidden" : ""}>${text(S, t)}</p><div class="yt-opts is-${t.kind}${t.pics ? " is-pic" : ""}">${choices(S, t).map((c) => `<button type="button" data-c="${c}">${face(S, t, c)}</button>`).join("")}</div><p class="fb" aria-live="polite"></p></div></li>`;
  const sheet = (name, S, zhT, viT) => { if (!S) return ""; const G = []; /* each run of questions stands under the bank it uses */
    S.items.forEach((t, i) => { const bank = bankFor(S, t), k = t.kind !== "pick" ? "" : `${usesPic(S, t) ? "pic" : "word"}${bank === S.bank2 ? 2 : ""}`, g = G[G.length - 1]; if (g && g.k === k) g.li += item(S, t, i); else G.push({ k, bank, li: item(S, t, i) }); });
    return field(name, "on-pale ysheet", S.zh || zhT, S.vi || viT, S.note, G.map((g) => `${g.k ? bankOf(S, g.k.startsWith("pic"), g.bank) : ""}<ol class="yt">${g.li}</ol>`).join("")); };
  const wireSheet = (key) => (sec, x) => { const S = x[key]; sec.addEventListener("click", (e) => { const li = e.target.closest(".yt > li"); if (!li) return; const t = S.items[+li.dataset.i], b = e.target.closest("[data-c]");
    if (e.target.closest("[data-hear]")) return K.say(talk(t.lines, put(S, t)));
    if (!b) return; const ok = b.dataset.c === t.a; if (!ok && !li.dataset.miss && choices(S, t).length > 2) { li.dataset.miss = 1; b.disabled = true; b.classList.add("is-wrong"); $(".fb", li).textContent = heard(t) ? "Chưa đúng. Nghe lại rồi thử nhé!" : "Chưa đúng. Đọc lại rồi thử nhé!"; if (heard(t)) K.say(talk(t.lines, put(S, t))); return; }
    $$("[data-c]", li).forEach((y) => { y.disabled = true; y.classList.toggle("is-right", y.dataset.c === t.a); if (y === b && !ok) y.classList.add("is-wrong"); });
    const p = $(".yt-text", li); p.hidden = false; p.innerHTML = text(S, t, true); const f = $(".fb", li); f.className = `fb${ok ? " is-ok" : ""}`; f.innerHTML = `${ok ? "Đúng rồi!" : `Đáp án: ${t.a}.`} <span>${t.vi ? `“${esc(t.vi)}” ` : ""}${rich(t.why || "")}</span>`; K.say(talk(t.lines, put(S, t))); }); };

  /* ---------- the sentence maker, a widget every unit can fill ---------- */
  const widget = (name, o) => { W[name] = o; };
  widget("maker", { zh: "拼一拼", vi: "Chọn rồi nói", mount(el, y) { const M = y.x.maker, v = M.rows.map((r) => r.opts[0][0]);
    const draw = () => { const o = M.out(v), pic = M.rows.map((r, i) => r.opts.find((c) => c[0] === v[i])[3]).filter(Boolean);
      el.innerHTML = `<div class="mk"><div class="mk-show">${M.stage ? M.stage(v, y) : pic.length ? `<div class="mk-pics">${pic.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}<p class="mk-say">${o ? rich(o[0]) : "…"}</p><p class="mk-vi">${o ? `${PLAY(o[0])} ${vi(o[1])}` : esc(M.no || "Chọn hai thứ khác nhau nhé.")}</p></div>
        <div class="mk-rows">${M.rows.map((r, i) => `<div class="mk-row"><b>${esc(r.vi)}</b><div>${r.opts.map(([k, z, t]) => `<button type="button" class="yk" data-set="${i}:${esc(String(k))}" aria-pressed="${v[i] === k}">${z ? zh(z) : ""}${t ? `<small>${esc(t)}</small>` : ""}</button>`).join("")}</div></div>`).join("")}</div></div>`; y.fit(); };
    el.addEventListener("click", (e) => { const b = e.target.closest("[data-set]"); if (!b) return; const [i, k] = b.dataset.set.split(":"), r = M.rows[i]; v[i] = r.opts.find((c) => String(c[0]) === k)[0]; draw(); const o = M.out(v); if (o) K.say(o[0]); const f = $(`[data-set="${b.dataset.set}"]`, el); if (f) f.focus({ preventScroll: true }); });
    draw(); } });

  const helpers = (x, slide, el) => ({ K, U, W, x, slide, esc, rich, zh, vi, src, shuffle, $, $$, hear: PLAY, say: K.say, line, talk, who, fit: () => { if (slide) el.dispatchEvent(new Event("load")); } });
  const mount = (name, el, x, slide) => { const y = helpers(x, slide, el); W[name].mount(el, y); y.fit(); }; /* mount(name, el, lesson, false) also puts a game on the landing */
  const titleOf = (name, x) => { const o = W[name], m = name === "maker" ? x.maker : {}; return { zh: m.zh || o.zh, vi: m.vi || o.vi, note: m.note || o.note, cls: o.cls || "" }; };

  /* ---------- the review page ---------- */
  function page(h, o) {
    const parts = {
      song: (x) => (!x.song ? "" : field("song", "on-main ysong", x.song.zh, x.song.vi, x.song.note, `<div class="ys${x.song.image ? "" : " no-pic"}">${x.song.image ? `<img src="${x.song.image}" alt="">` : ""}<ol>${x.song.lines.map(([t, v, act], i) => `<li><button type="button" data-line="${i}">${sung(t)}</button><p>${vi(v)}${act ? ` <em>${esc(act)}</em>` : ""}</p></li>`).join("")}</ol></div>`, all("Đọc cả bài", "data-sing"))),
      story: (x) => (!x.story ? "" : field("story", "on-pale ystory", x.story.zh, x.story.vi, x.story.note, `<ol class="yst n${x.story.pics.length}">${x.story.pics.map((p, i) => `<li><figure><img src="${p.image}" alt=""><figcaption><b>${i + 1}</b>${esc(p.vi)}</figcaption></figure><ol class="yb">${p.lines.map((l, j) => line(l, j)).join("")}</ol></li>`).join("")}</ol>${x.story.ask ? `<p class="yst-ask">${rich(x.story.ask)}</p>` : ""}`, all("Nghe cả truyện", "data-tell"))),
      cards: (x) => (!x.cards ? "" : field("cards", "ycards", x.cards.zh, x.cards.vi, x.cards.note, `<ol class="yc">${x.cards.items.map((c, i) => `<li data-i="${i}"><img src="${c.image}" alt=""><p class="yc-q">${rich(c.q)}</p><button type="button" class="btn btn-m" data-open>Xem lời nói</button><ol class="yb" hidden>${c.lines.map((l, j) => line(l, j)).join("")}</ol></li>`).join("")}</ol>`)),
      game: (x) => (!x.game ? "" : field("game", "ygame", x.game.zh, x.game.vi, "", `<div class="yg">${x.game.image ? `<img src="${x.game.image}" alt="">` : ""}<ol class="yg-how">${x.game.how.map((s) => `<li>${rich(s)}</li>`).join("")}</ol><ul class="yg-say">${x.game.say.map(([t, v]) => `<li>${PLAY(t)}<span>${rich(t)}${vi(v)}</span></li>`).join("")}</ul></div>`)),
      match: (x) => sheet("match", x.match, "连一连", "Nối câu với hình"), test: (x) => sheet("test", x.test, "练一练", "Bài kiểm tra trong sách"),
      ...Object.fromEntries(Object.keys(W).map((n) => [n, (x) => { if (n === "maker" && !x.maker) return ""; const t = titleOf(n, x); return field(n, `ywidget ${t.cls}`, t.zh, t.vi, t.note, '<div class="yw"></div>'); }])),
      ...(o.parts || {}),
    };
    const wire = {
      song(sec, x) { const L = $$(".ys li", sec), lit = (i) => L.forEach((li, j) => li.classList.toggle("is-on", i === j)); sec.addEventListener("click", (e) => { const b = e.target.closest("[data-line]"); if (b) { lit(+b.dataset.line); K.say([[x.song.lines[b.dataset.line][0]]], { onEnd: () => lit(-1) }); } if (e.target.closest("[data-sing]")) K.say(x.song.lines.map((l) => [l[0]]), { each: lit, onEnd: () => lit(-1) }); }); },
      story(sec, x) { sec.addEventListener("click", (e) => { if (!e.target.closest("[data-tell]")) return; const B = $$(".yb-say", sec), lit = (i) => B.forEach((b, j) => b.classList.toggle("is-on", i === j)); K.say(x.story.pics.flatMap((p) => talk(p.lines)), { each: lit, onEnd: () => lit(-1) }); }); },
      cards(sec, x) { sec.addEventListener("click", (e) => { const b = e.target.closest("[data-open]"); if (!b) return; const li = b.closest("li"); $(".yb", li).hidden = false; b.textContent = "Nghe lại"; K.say(talk(x.cards.items[+li.dataset.i].lines)); }); },
      match: wireSheet("match"), test: wireSheet("test"),
      ...Object.fromEntries(Object.keys(W).map((n) => [n, (sec, x) => mount(n, $(".yw", sec), x, false)])),
      ...(o.wire || {}),
    };
    const N = { review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["fù xí", "Ôn cả bài", "Lật các thẻ từ, rồi đi một vòng ôn lại."] }, games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["yóu xì", "Trò chơi", "Bốn trò nhỏ, mỗi trò vài phút."] }, bank: { time: "作业", zh: "作业", vi: "Tất cả câu hỏi", head: ["zuò yè", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] } };
    for (const k in o.heads || {}) N[k].head[2] = o.heads[k];
    const nav = (p) => `<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`;
    const head = ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-sign"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`;
    return { names: N, nav, head, badge: api.badge, ...o, parts, wire };
  }

  /* ---------- the class screen ---------- */
  const kinds = {
    song(_, { add, ch }) { const S = ch.L.song, two = S.lines.length > 9, pic = S.image && !two; add("Bài hát", S.lines.length + 1, (f) => `<article class="${pic ? "duo " : ""}s-song">${pic ? `<figure class="pic"><img src="${S.image}" alt=""></figure>` : ""}<div class="txt"><h2>${rich(S.zh)}</h2>${f || !S.act ? "" : `<p class="ask">${esc(S.act)}</p>`}<ol${two ? ` style="--rows:${Math.ceil(S.lines.length / 2)}"` : ""} class="sg${S.lines.length > 6 || S.lines.some((l) => l[0].length > 15) ? " is-long" : ""}${two ? " is-two" : ""}">${S.lines.map(([t, v, act], i) => `<li class="${i === f - 1 ? "is-now" : i >= f ? "is-dim" : ""}"><p>${rich(t)}</p>${i === f - 1 ? `<p class="vi">${esc(v)}${act ? ` · ${esc(act)}` : ""}</p>` : ""}</li>`).join("")}</ol></div></article>`, (f) => (f ? S.lines[f - 1][0] : "")); },
    story(_, { add, ch }) { const S = ch.L.story; S.pics.forEach((p, i) => add(`Truyện ${i + 1}`, p.lines.length + 1, (f) => `<article class="duo s-story"><figure class="pic"><img src="${p.image}" alt=""></figure><div class="txt">${i ? "" : `<h2>${rich(S.zh)}</h2>`}<p class="ask">${f ? "" : `${i + 1}. ${esc(p.vi)}. Các bạn ấy nói gì?`}</p><ol class="yb">${p.lines.slice(0, f).map((l, j) => line(l, j, j === f - 1 ? "is-now is-new" : "")).join("")}</ol>${f === p.lines.length && i === S.pics.length - 1 && S.ask ? `<p class="ask is-new">${rich(S.ask)}</p>` : ""}</div></article>`, (f) => (f ? talk([p.lines[f - 1]]) : ""))); },
    cards(_, { add, ch }) { ch.L.cards.items.forEach((c, i) => add(`Đóng vai ${i + 1}`, c.lines.length + 1, (f) => `<article class="duo s-story"><figure class="pic"><img src="${c.image}" alt=""></figure><div class="txt"><p class="ask">${rich(c.q)}</p><ol class="yb">${c.lines.slice(0, f).map((l, j) => line(l, j, j === f - 1 ? "is-now is-new" : "")).join("")}</ol></div></article>`, (f) => (f ? talk([c.lines[f - 1]]) : ""))); },
    game(_, { add, ch }) { const G = ch.L.game; add("Trò chơi cả lớp", 1, () => `<article class="${G.image ? "duo " : ""}s-game">${G.image ? `<figure class="pic"><img src="${G.image}" alt=""></figure>` : ""}<div class="txt"><h2><span lang="zh-CN">${G.zh}</span> ${esc(G.vi)}</h2><ol class="yg-how">${G.how.map((s) => `<li>${rich(s)}</li>`).join("")}</ol><ul class="yg-say">${G.say.map(([t]) => `<li>${PLAY(t)}<span>${rich(t)}</span></li>`).join("")}</ul></div></article>`); },
    matchup: (a, c) => slides("match", a, c), test: (a, c) => slides("test", a, c),
  };
  function slides(key, arg, { choose, ch }) { const S = ch.L[key], [a, b] = (arg || "1-99").split("-").map(Number);
    S.items.slice(a - 1, b || a).forEach((t, k) => { const i = a - 1 + k, L = talk(t.lines, put(S, t)), h = heard(t), pics = t.pics || usesPic(S, t), wide = t.kind === "abc" && !t.pics;
      const show = (c) => (t.kind === "pick" ? ((x) => (pics ? `<img src="${x[1]}" alt=""><b>${c}</b>` : `<b>${c}</b>${rich(x[2])}`))(bankFor(S, t).find((x) => x[0] === c)) : face(S, t, c));
      choose(key === "test" ? `Bài kiểm tra ${i + 1}` : `Câu ${i + 1}`, `<span class="st-n">${i + 1}</span>${h ? `<span>${ASK[t.kind]}</span>` : t.see ? `<span>${SEE}</span>` : `<span class="st-text">${text(S, t)}</span>`}`, choices(S, t), t.a, { img: t.image, first: h ? (L.length > 1 || L[0][1] ? L : L[0][0]) : null, html: show, cls: `is-sheet is-${t.kind}${pics ? " is-pics" : ""}${wide ? " is-wide" : ""}`, after: `${text(S, t, true)}${t.vi ? ` <span class="vi">${esc(t.vi)}</span>` : ""}`, say: L }); }); }
  function show(o) {
    const own = Object.fromEntries(Object.keys(W).map((n) => [n, (arg, { add, ch }) => { const t = titleOf(n, ch.L), s = add(t.vi, 1, () => `<article class="s-w s-w-${n}"><h2><span lang="zh-CN">${t.zh}</span> ${esc(t.vi)}</h2><div class="yw"></div></article>`); s.after = () => { const el = $("#pvStage .yw"); if (el) mount(n, el, ch.L, true); }; }]));
    window.PcaPresent.start({ me: "yueyue", badge: api.badge, endImage: "assets/img/hero.webp", teams: ["Đội Mặt Trời", "Đội Mặt Trăng"], ...o, kinds: { ...kinds, ...own, ...(o.kinds || {}) } });
  }
  const api = { widget, page, show, mount, W, src, line, hear: PLAY, talk }; /* api.badge: the unit's mark for a right answer, set in play.js */
  return api;
})();
