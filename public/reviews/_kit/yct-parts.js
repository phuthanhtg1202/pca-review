/* Parts that every lesson of the children's books shares, for the review page and for the class screen.
   A lesson asks for this file with kit: ["yct-parts"] in its meta; tools/pages.mjs then links it on both pages.
   What a lesson may hold (all optional):
     match   { vi, lead, pairs: [{ l | img, r, say, vi }] }            join the two halves
     chant   { zh, vi, how, lines: [{ zh, vi, image }] }               the rhyme or song of the book
     story   { zh, vi, panels: [{ image, lines: [[who, zh, vi]] }] }   picture story; who "" is the storyteller
     say2    { zh, vi, lead, frames: [[label, "我最爱吃___。", "Tớ thích ăn ___ nhất."]], items: [{ w, vi, image, f }] }
     game    { zh, vi, lead }                                          the lesson's own game, assets/js/game.js
     listen, read   the test of the book: { how, lead, pics, items }
                    how "tf"     { talk, image, a: "Đúng" | "Sai", why }
                        "pics"   { talk, a: "A", why }  with pics [[letter, image, vi]]
                        "mc"     { talk, ask, askVi, o, a, why }       (also with image)
                        "sent"   { image, o, a, vi, why }              which sentence fits the picture
                        "cloze"  { talk with ___, o, a, why }
                    talk is [[who, zh, vi], …]; who m, w, b, g: a man, a woman, a boy, a girl
   assets/js/game.js sets window.PCA_GAME = (K, U, slide) => ({ html(), tap(verb, arg, redraw), input(name, value) }); its buttons carry data-gm="verb:arg". */
(() => {
  const VOICES = { m: "zh-CN-YunxiNeural", w: "zh-CN-XiaoxiaoNeural", b: "zh-CN-YunxiaNeural", g: "zh-CN-XiaoyiNeural" };
  const full = (t, a) => t.replace("___", a);
  /* the lines of a test item as they are read out */
  const lines = (q, how) => (q.talk || []).map(([w, t]) => [how === "cloze" ? full(t, q.a) : t, w]);
  const START = { listen: 1, read: 5 };
  const HOW = {
    listen: { tf: "Bấm nghe, nhìn hình, rồi chọn đúng hay sai.", pics: "Bấm nghe, rồi chạm chữ cái của hình hợp với câu vừa nghe.", mc: "Bấm nghe, đọc câu hỏi, rồi chọn câu trả lời.", reply: "Bấm nghe câu hỏi, rồi chọn câu đáp hợp nhất." },
    read: { pics: "Đọc đoạn hội thoại, rồi chạm chữ cái của hình hợp với nó.", sent: "Nhìn hình, rồi chọn câu hợp với hình.", cloze: "Đọc câu, rồi chọn từ điền vào chỗ trống." },
  };
  const NAME = { listen: ["听力", "Bài nghe trong sách"], read: ["阅读", "Bài đọc trong sách"] };

  /* every string these parts can play, for tools/unit.mjs */
  function spoken(U, add) {
    for (const x of U.lessons) {
      ((x.match || {}).pairs || []).forEach((p) => add(p.say));
      ((x.chant || {}).lines || []).forEach((l) => add(l.zh));
      ((x.story || {}).panels || []).forEach((p) => p.lines.forEach(([w, t]) => add(t, w)));
      if (x.say2) x.say2.items.forEach((i) => x.say2.frames.forEach((f, k) => { if (!i.f || i.f.includes(k)) add(full(f[1], i.w)); }));
      for (const k of ["listen", "read"]) if (x[k]) x[k].items.forEach((q) => { lines(q, x[k].how).forEach(([t, w]) => add(t, w)); if (x[k].how === "sent") add(q.a); if (x[k].how === "reply") add(q.a, "g"); if (q.ask) add(q.ask); });
    }
  }

  /* ---------- the review page ---------- */
  function page({ K, U, esc, rich, zh, vi, hear, toneLine, btn, $, $$ }) {
    const h3 = (z, v, extra = "") => `<div class="h3"><h3><span lang="zh-CN">${z}</span> ${esc(v)}</h3>${extra}</div>`;
    const sec = (name, cls, body) => `<section class="field ${cls}" data-part="${name}"><div class="wrap">${body}</div></section>`;
    const face = (w) => (w && U.cast[w] ? `<img src="${U.cast[w].image}" alt="${esc(U.cast[w].vi)}">` : "");
    const line = (w, t, v) => `<li>${`<button class="hear" type="button" data-say="${esc(t)}"${w ? ` data-who="${w}"` : ""} aria-label="Nghe: ${esc(t)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.6L12 18.5V5.5L7.6 9.5z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>`}<div>${rich(t)}${vi(v)}</div></li>`;
    function test(k, x) {
      const T = x[k], P = T.pics;
      const strip = P ? `<ul class="yp-pics">${P.map(([a, src, v]) => `<li><img src="${src}" alt="${esc(v || "")}"><b>${a}</b></li>`).join("")}</ul>` : "";
      const opts = (q) => (T.how === "tf" ? ["Đúng", "Sai"] : T.how === "pics" ? P.map((p) => p[0]) : q.o);
      const show = (o) => (T.how === "tf" ? (o === "Đúng" ? "✓ Đúng" : "✗ Sai") : K.HAN.test(o) ? rich(o) : esc(o));
      const text = (q) => q.talk.map(([, t, v]) => `<p>${T.how === "cloze" ? rich(t.split("___")[0]) + (t.includes("___") ? `<span class="gap-w"></span>${rich(t.split("___")[1])}` : "") : rich(t)}${vi(v)}</p>`).join("");
      return sec(k, k === "read" ? "on-pale" : "", `${h3(NAME[k][0], NAME[k][1])}<p class="lead">${esc(T.lead || HOW[k][T.how])}</p>${strip}
        <ol class="yp-test is-${T.how}${T.items[0].image ? " has-pic" : ""}">${T.items.map((q, i) => `<li data-i="${i}">${q.image ? `<img src="${q.image}" alt="">` : ""}<div class="yp-q"><p class="yp-n"><b>${START[k] + i}</b>${k === "listen" ? `<button class="btn btn-m" type="button" data-ytalk>Nghe câu ${START[k] + i}</button>` : ""}</p>
          ${k === "read" && q.talk ? `<div class="yp-talk">${text(q)}</div>` : ""}${q.ask ? `<p class="yp-ask">${rich(q.ask)}${vi(q.askVi)}</p>` : ""}
          <div class="yp-o">${opts(q).map((o) => `<button type="button" data-yo="${esc(o)}">${show(o)}</button>`).join("")}</div><div class="yp-after" aria-live="polite"></div></div></li>`).join("")}</ol>`);
    }
    function wireTest(k) { return (el, x) => { const T = x[k];
      el.addEventListener("click", (e) => { const li = e.target.closest("[data-i]"); if (!li) return; const q = T.items[+li.dataset.i], b = e.target.closest("[data-yo]"), all = lines(q, T.how), after = $(".yp-after", li);
        if (e.target.closest("[data-ytalk]")) { K.say(all); return; } if (!b) return;
        const ok = b.dataset.yo === q.a;
        if (!ok && T.how !== "tf") { b.disabled = true; b.classList.add("is-wrong"); after.innerHTML = `<p class="fb">${k === "listen" ? "Chưa đúng. Nghe lại rồi chọn nhé." : "Chưa đúng. Đọc lại rồi chọn nhé."}</p>`; return; }
        $$("[data-yo]", li).forEach((y) => { y.disabled = true; y.classList.toggle("is-right", y.dataset.yo === q.a); if (y === b && !ok) y.classList.add("is-wrong"); });
        const g = $(".gap-w", li); if (g) { g.innerHTML = rich(q.a); g.classList.add("is-in"); }
        after.innerHTML = `<p class="fb${ok ? " is-ok" : ""}">${ok ? "Đúng rồi!" : `Đáp án: ${esc(q.a)}.`} <span>${rich(q.why || "")}</span></p><ul class="yp-lines">${T.how === "sent" ? line("", q.a, q.vi) : all.map(([t, w], i) => line(w, t, q.talk[i][2])).join("")}${T.how === "reply" ? line("g", q.a, q.vi) : ""}</ul>`;
        K.say(T.how === "sent" ? q.a : T.how === "reply" ? [...all, [q.a, "g"]] : all); }); }; }
    return {
      names: (walk) => ({
        review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["fù xí", "Ôn cả bài", walk] },
        games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["yóu xì", "Trò chơi", "Bốn trò nhỏ, mỗi trò vài phút."] },
        bank: { time: "作业", zh: "作业", vi: "Tất cả câu hỏi", head: ["zuò yè", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
      }),
      parts: {
        match: (x) => sec("match", "on-pale", `${h3("连一连", x.match.vi || "Nối cho thành đôi")}<p class="lead">${rich(x.match.lead || "Chạm một ô bên trái, rồi chạm ô hợp với nó ở bên phải.")}</p><div class="yp-match"></div>`),
        chant: (x) => sec("chant", "on-main yp-chant", `${h3(x.chant.zh, x.chant.vi, `<div class="row"><button class="${btn.a}" type="button" data-ychant="">Đọc mẫu</button><button class="${btn.line}" type="button" data-ychant="slow">Đọc chậm</button></div>`)}
          <p class="lead">${rich(x.chant.how, { bare: true })}</p><ol>${x.chant.lines.map((l) => `<li>${l.image ? `<img src="${l.image}" alt="">` : ""}<div><button type="button" data-say="${esc(l.zh)}">${rich(l.zh)}</button>${vi(l.vi)}</div></li>`).join("")}</ol>`),
        story: (x) => sec("story", "", `${h3(x.story.zh, x.story.vi, `<button class="${btn.m}" type="button" data-ystory>Nghe cả truyện</button>`)}
          <ol class="yp-story n${x.story.panels.length}">${x.story.panels.map((p, i) => `<li><figure><img src="${p.image}" alt=""><b>${i + 1}</b></figure><div>${p.lines.map(([w, t, v]) => `<p class="${w ? "" : "is-tell"}">${face(w)}<span><button type="button" data-line data-say="${esc(t)}"${w ? ` data-who="${w}"` : ""}>${rich(t)}</button>${vi(v)}</span></p>`).join("")}</div></li>`).join("")}</ol>${x.story.after ? `<p class="yp-after-story">${rich(x.story.after)}</p>` : ""}`),
        say: (x) => sec("say", x.say2.cls || "on-pale", `${h3(x.say2.zh, x.say2.vi)}<p class="lead">${rich(x.say2.lead)}</p><div class="yp-say"></div>`),
        game: (x) => sec("game", `yp-game ${x.game.cls || ""}`, `${h3(x.game.zh, x.game.vi)}<p class="lead">${rich(x.game.lead)}</p><div class="gm"></div>`),
        listen: (x) => test("listen", x), read: (x) => test("read", x),
      },
      wire: {
        listen: wireTest("listen"), read: wireTest("read"),
        match(el, x) { const M = x.match.pairs, R = K.shuffle(M.map((_, i) => i)), host = $(".yp-match", el); let a = -1, bad = -1, got = [];
          const draw = () => { host.innerHTML = `<div class="ym-cols"><ul>${M.map((p, i) => `<li><button type="button" data-l="${i}" class="${got.includes(i) ? "is-got" : a === i ? "is-on" : ""}"${got.includes(i) ? " disabled" : ""}>${p.img ? `<img src="${p.img}" alt="${esc(p.lvi || "")}">` : rich(p.l)}</button></li>`).join("")}</ul>
              <ul>${R.map((i) => `<li><button type="button" data-r="${i}" class="${got.includes(i) ? "is-got" : bad === i ? "is-wrong" : ""}"${got.includes(i) ? " disabled" : ""}>${rich(M[i].r)}</button></li>`).join("")}</ul></div>
              <p class="ym-say" aria-live="polite">${got.length ? `${rich(M[got[got.length - 1]].say)} ${vi(M[got[got.length - 1]].vi)}` : ""}</p>
              <p class="fb">${got.length === M.length ? "Nối xong rồi! Đọc to lại từng đôi nhé." : bad >= 0 ? "Chưa hợp. Thử ô khác nhé." : a < 0 ? "Chạm một ô bên trái trước." : "Giờ chạm ô bên phải."}</p>${got.length === M.length ? `<button class="${btn.m}" type="button" data-again>Nối lại</button>` : ""}`; };
          host.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset; if ("again" in d) { got = []; a = bad = -1; } else if ("l" in d) { a = +d.l; bad = -1; } else if ("r" in d && a >= 0) { if (+d.r === a) { got.push(a); K.say(M[a].say); a = bad = -1; } else bad = +d.r; }
            draw(); const f = $(".is-on, [data-l]:not([disabled]), [data-again]", host); if (f) f.focus({ preventScroll: true }); }); draw(); },
        chant(el, x) { el.addEventListener("click", (e) => { const b = e.target.closest("[data-ychant]"); if (!b) return; const li = $$("li", el), lit = (i) => li.forEach((l, j) => l.classList.toggle("is-on", i === j)); K.say(x.chant.lines.map((l) => [l.zh]), { slow: b.dataset.ychant === "slow", each: lit, onEnd: () => lit(-1) }); }); },
        story(el, x) { el.addEventListener("click", (e) => { if (!e.target.closest("[data-ystory]")) return; const b = $$("[data-line]", el), lit = (i) => b.forEach((l, j) => l.classList.toggle("is-on", i === j)); K.say(x.story.panels.flatMap((p) => p.lines.map(([w, t]) => [t, w])), { each: lit, onEnd: () => lit(-1) }); }); },
        say(el, x) { const S = x.say2, host = $(".yp-say", el); let f = 0, at = -1; const seen = new Set(), bare = S.frames[0][1] === "___", ok = (i, k) => !i.f || i.f.includes(k);
          const draw = () => { const it = S.items[at]; host.innerHTML = `${S.frames.length > 1 ? `<div class="row yp-frames" role="group" aria-label="Chọn mẫu câu">${S.frames.map((q, k) => `<button type="button" class="pill" data-f="${k}" aria-pressed="${k === f}">${rich(q[0])}</button>`).join("")}</div>` : ""}
              <p class="yp-sent" aria-live="polite">${it ? `${rich(full(S.frames[f][1], it.w))}${vi(full(S.frames[f][2], it.vi))}` : bare ? "Chạm một hình nhé!" : `${rich(S.frames[f][1].replace("___", "……"))}${vi(S.frames[f][2].replace("___", "……"))}`}</p>
              <ul class="yp-items">${S.items.map((i, k) => `<li><button type="button" data-k="${k}" class="${k === at ? "is-on" : ""}"${ok(i, f) ? "" : " disabled"}><img src="${i.image}" alt="">${bare && !seen.has(k) ? "<b>?</b>" : `${rich(i.w)}<em class="vi">${esc(i.vi)}</em>`}</button></li>`).join("")}</ul>`; };
          host.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.f) { f = +b.dataset.f; if (at >= 0 && !ok(S.items[at], f)) at = -1; } else { at = +b.dataset.k; seen.add(at); } draw(); if (at >= 0) K.say(full(S.frames[f][1], S.items[at].w)); const g = $(b.dataset.f ? `[data-f="${f}"]` : `[data-k="${at}"]`, host); if (g) g.focus({ preventScroll: true }); }); draw(); },
        game(el) { const host = $(".gm", el), G = window.PCA_GAME(K, U, false); let last = "";
          const draw = () => { if (!host.isConnected) return; host.innerHTML = G.html(); if (last) { const f = $$("[data-gm]", host).find((b) => b.dataset.gm === last && !b.disabled); if (f) f.focus({ preventScroll: true }); } };
          host.addEventListener("click", (e) => { const b = e.target.closest("[data-gm]"); if (!b || b.disabled) return; last = b.dataset.gm; const [v, ...r] = last.split(":"); G.tap(v, r.join(":"), draw); draw(); });
          host.addEventListener("input", (e) => { const n = e.target.dataset.gmIn; if (n && G.input) G.input(n, e.target.value); }); draw(); },
      },
    };
  }

  /* ---------- the class screen ---------- */
  const go = () => window.PcaShow.go(1), redraw = () => window.PcaShow.redraw();
  /* one question of the book's test: wrong taps go grey, the right one (or Next) opens the answer */
  function test(k) { return (_, { add, tap, ch, K }) => { const T = ch.L[k], P = T.pics;
    T.items.forEach((q, i) => { const n = START[k] + i, all = lines(q, T.how), miss = new Set(), O = T.how === "tf" ? ["Đúng", "Sai"] : T.how === "pics" ? P.map((p) => p[0]) : q.o;
      const t = tap((j) => { if (O[j] === q.a) { miss.clear(); go(); } else { miss.add(+j); redraw(); } }), play = tap(() => K.say(all));
      const show = (o) => (T.how === "tf" ? (o === "Đúng" ? "✓ Đúng" : "✗ Sai") : T.how === "pics" ? `<img src="${P.find((p) => p[0] === o)[1]}" alt=""><b>${o}</b>` : K.HAN.test(o) ? K.rich(o) : K.esc(o));
      const talk = (open) => (q.talk || []).map(([, x, v]) => { if (T.how !== "cloze") return `<p>${K.rich(x)}</p>${open ? `<p class="vi">${K.esc(v)}</p>` : ""}`; const [a, b] = x.split("___"); return `<p>${K.rich(a)}${b === undefined ? "" : `<span class="hole${open ? " is-in" : ""}">${open ? K.rich(q.a) : "？"}</span>${K.rich(b)}`}</p>${open ? `<p class="vi">${K.esc(v)}</p>` : ""}`; }).join("");
      const s = add(k === "listen" ? `Nghe câu ${n}` : `Đọc câu ${n}`, 2, (f) => `<article class="ys-test is-${T.how} ${q.image ? "duo" : ""}">${q.image ? `<figure class="pic"><img src="${q.image}" alt=""></figure>` : ""}<div class="txt">
          <p class="ask"><b class="ys-n">${n}</b>${k === "listen" ? (T.how === "tf" ? "Nghe rồi nhìn hình" : T.how === "pics" ? "Nghe. Hình nào hợp?" : T.how === "reply" ? "Nghe. Đáp thế nào?" : "Nghe rồi trả lời") : T.how === "pics" ? "Đọc. Hình nào hợp?" : T.how === "sent" ? "Câu nào hợp với hình?" : "Chọn từ điền vào chỗ trống"}</p>
          ${k === "listen" ? `<button type="button" class="p-hear"${play("")}><span>${f ? "Nghe lại" : "Nghe"}</span></button>` : ""}${(k === "read" || f) && q.talk ? `<div class="ys-talk n${q.talk.length}">${talk(!!f)}</div>` : ""}${q.ask ? `<p class="ys-ask">${K.rich(q.ask)}</p>` : ""}
          <ul class="opts n${O.length}">${O.map((o, j) => `<li><button type="button" class="${f && o === q.a ? "is-right" : f || miss.has(j) ? "is-out" : ""}"${f || miss.has(j) ? " disabled" : t(j)}>${show(o)}</button></li>`).join("")}</ul>
          <p class="after">${f ? K.rich(q.why || "Đúng rồi!") : miss.size ? "Chưa đúng. Thử lại nhé!" : ""}</p></div></article>`,
        (f) => (f ? (T.how === "sent" ? q.a : T.how === "reply" ? [[q.a, "g"]] : all) : k === "listen" ? all : "")); s.hear = k === "listen"; }); }; }
  const kinds = {
    listen: test("listen"), read: test("read"),
    join(_, { add, tap, ch, K }) { const M = ch.L.match.pairs, R = K.shuffle(M.map((_, i) => i)), got = []; let a = -1, bad = false; const t = tap((x) => { const [s, i] = x.split(":"); if (s === "l") { a = +i; bad = false; } else if (a >= 0) { if (+i === a) { got.push(a); K.say(M[a].say); a = -1; bad = false; } else bad = true; } redraw(); });
      const s = add("Nối đôi", M.length + 1, () => `<article class="ys-match"><h2>${got.length === M.length ? "Nối xong rồi! Đọc to từng đôi." : bad ? "Chưa hợp. Thử lại nhé!" : K.esc(ch.L.match.vi || "Nối cho thành đôi")}</h2><div class="cols"><ul>${M.map((p, i) => `<li><button type="button" class="${got.includes(i) ? "is-right" : a === i ? "is-on" : ""}"${got.includes(i) ? " disabled" : t(`l:${i}`)}>${p.img ? `<img src="${p.img}" alt="">` : K.rich(p.l)}</button></li>`).join("")}</ul><ul>${R.map((i) => `<li><button type="button" class="${got.includes(i) ? "is-right" : ""}"${got.includes(i) ? " disabled" : t(`r:${i}`)}>${K.rich(M[i].r)}</button></li>`).join("")}</ul></div><p class="mean">${got.length ? `${K.rich(M[got[got.length - 1]].say)} <span class="vi">${K.esc(M[got[got.length - 1]].vi)}</span>` : ""}</p></article>`);
      s.step = () => { const i = M.findIndex((_, j) => !got.includes(j)); if (i < 0) return false; got.push(i); a = -1; bad = false; K.say(M[i].say); return true; }; s.reset = () => { got.length = 0; a = -1; bad = false; }; },
    /* the rhyme: one line more at every step, then the whole of it, slow or in rhythm */
    chant(_, { add, tap, ch, K }) { const C = ch.L.chant, T = C.lines, long = T.length > 6;
      add(C.vi, T.length + 1, (f) => `<article class="duo ys-chant"><figure class="pic"><img src="${(T[Math.max(0, f - 1)].image || ch.L.image)}" alt=""></figure><div class="txt"><h2>${K.rich(C.zh)}</h2>${f ? `<ol>${T.slice(Math.max(0, f - 3), f).map((l, i, A) => `<li class="${i === A.length - 1 ? "is-now is-new" : ""}">${K.rich(l.zh)}</li>`).join("")}</ol><p class="vi">${K.esc(T[f - 1].vi)}</p>` : `<p class="lead">${K.rich(C.how, { bare: true })}</p>`}</div></article>`, (f) => (f ? T[f - 1].zh : ""));
      const sing = tap((m) => K.say(T.map((l) => [l.zh]), { slow: m === "slow", each: (i) => document.querySelectorAll(".ys-all li").forEach((l, j) => l.classList.toggle("is-on", i === j)) }));
      add(`${C.vi}: cả lớp`, 1, () => `<article class="ys-all${long ? " is-two" : ""}"><h2>${K.rich(C.zh)}</h2><ol>${T.map((l) => `<li>${K.rich(l.zh)}</li>`).join("")}</ol><div class="row"><button type="button" class="p-btn is-plain"${sing("slow")}>Đọc chậm</button><button type="button" class="p-btn"${sing("")}>Đọc cả bài</button></div></article>`); },
    /* the picture story: one picture to a slide, its lines one by one; then all the pictures to tell it again */
    story(_, { add, tap, ch, K }) { const S = ch.L.story, P = S.panels, C = K.U.cast;
      P.forEach((p, i) => add(`${S.vi} ${i + 1}`, p.lines.length + 1, (f) => `<article class="duo ys-story"><figure class="pic"><img src="${p.image}" alt=""></figure><div class="txt"><p class="n">${i + 1}/${P.length}</p>${f ? "" : `<p class="ask">${i ? "Chuyện gì xảy ra tiếp theo?" : "Trong hình có gì?"}</p>`}<ol class="bubs">${p.lines.slice(0, f).map(([w, t, v], j) => `<li class="${j === f - 1 ? "is-now is-new" : ""}${w ? "" : " is-tell"}">${w ? `<img src="${C[w].image}" alt="">` : ""}<div><button type="button" class="bub" data-say="${K.esc(t)}"${w ? ` data-who="${w}"` : ""}>${K.rich(t)}</button><p class="vi">${K.esc(v)}</p></div></li>`).join("")}</ol></div></article>`, (f) => (f ? [[p.lines[f - 1][1], p.lines[f - 1][0]]] : "")));
      const t = tap((i) => K.say(P[i].lines.map(([w, x]) => [x, w])));
      add("Kể lại truyện", 1, () => `<article class="ys-tell"><h2>Nhìn hình, kể lại câu chuyện</h2><ul class="n${P.length}">${P.map((p, i) => `<li><button type="button"${t(i)}><img src="${p.image}" alt=""><b>${i + 1}</b></button></li>`).join("")}</ul><p class="tip">Chạm một hình để nghe lại.</p></article>`); },
    say(_, { add, tap, ch, K }) { const S = ch.L.say2, seen = new Set(), bare = S.frames[0][1] === "___"; let f = 0, at = -1; const ok = (i, k) => !i.f || i.f.includes(k), read = () => K.say(full(S.frames[f][1], S.items[at].w)), tf = tap((k) => { f = +k; if (at >= 0 && !ok(S.items[at], f)) at = -1; redraw(); if (at >= 0) read(); }), ti = tap((k) => { at = +k; seen.add(at); redraw(); read(); });
      const s = add(S.vi, 1, () => { const it = S.items[at]; return `<article class="ys-say n${S.items.length}"><h2>${K.esc(S.vi)}</h2>${S.frames.length > 1 ? `<div class="pick">${S.frames.map((q, k) => `<button type="button" class="${k === f ? "is-on" : ""}"${tf(k)}>${K.rich(q[0])}</button>`).join("")}</div>` : ""}<p class="ys-sent">${bare && !it ? "Nói bằng tiếng Trung, rồi chạm hình" : K.rich(it ? full(S.frames[f][1], it.w) : S.frames[f][1].replace("___", "……"))}</p>
        <ul>${S.items.map((i, k) => `<li><button type="button" class="${k === at ? "is-on" : ""}"${ok(i, f) ? ti(k) : " disabled"}><img src="${i.image}" alt=""><b>${bare && !seen.has(k) ? "?" : K.rich(i.w)}</b></button></li>`).join("")}</ul></article>`; }); s.reset = () => { seen.clear(); at = -1; }; },
    game(_, { add, ch, K }) { const g = ch.L.game; let G = window.PCA_GAME(K, K.U, true);
      const s = add(g.vi, 1, () => `<article class="ys-game"><h2>${K.esc(g.vi)}</h2><div class="gm">${G.html()}</div></article>`);
      s.after = () => { const host = document.querySelector("#pvStage .gm"); if (host) host.onclick = (e) => { const b = e.target.closest("[data-gm]"); if (!b || b.disabled) return; const [v, ...r] = b.dataset.gm.split(":"); const again = () => { if (document.querySelector("#pvStage .gm")) redraw(); }; G.tap(v, r.join(":"), again); again(); }; };
      s.reset = () => { G = window.PCA_GAME(K, K.U, true); }; },
  };
  window.YCT = { voices: VOICES, spoken, page, kinds };
})();
