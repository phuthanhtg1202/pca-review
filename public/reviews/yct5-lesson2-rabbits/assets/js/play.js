/* YCT 5 Lesson 2, games of this unit: the costume rail on the stage (book page 12), the butterfly growing up (page 13), the ring of opposites
   and the dog to guess (page 14), the three basketball players to compare (page 15), and the book's test (pages 17 and 18): six pictures
   with three sentences each, and characters to choose from their pinyin */
(() => {
  PcaYct.badge = '<svg class="star" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M24 4l5.9 12.6 13.8 1.7-10.2 9.5 2.7 13.7L24 34.7l-12.2 6.8 2.7-13.7L4.3 18.3l13.8-1.7z"/></svg>';
  const say1 = (K, t, who) => K.say(who ? [[t, who]] : [[t]]);

  /* the costume rail: pick a costume, the curtain opens, the two actors say their lines */
  const COST = [
    ["大象", "voi", "w-daxiang", [["xingxing", "我喜欢大象。", "Tớ thích con voi."], ["xingxing", "大象的鼻子长长的，很可爱。", "Vòi của voi dài dài, đáng yêu lắm."], ["yueyue", "大象太胖了！", "Voi béo quá!"]]],
    ["兔子", "thỏ", "w-tuzi", [["yueyue", "我喜欢兔子。", "Tớ thích con thỏ."], ["yueyue", "兔子的尾巴短短的，更可爱。", "Đuôi thỏ ngắn ngắn, còn đáng yêu hơn."], ["xingxing", "兔子太矮了！", "Thỏ thấp quá!"]]],
    ["蝴蝶", "bướm", "w-hudie", [["yueyue", "我喜欢蝴蝶。", "Tớ thích con bướm."], ["yueyue", "蝴蝶很漂亮。", "Bướm rất đẹp."], ["xingxing", "蝴蝶小时候和虫子一样！", "Lúc nhỏ bướm giống con sâu đấy!"]]],
    ["虫子", "sâu", "w-chongzi", [["xingxing", "我讨厌虫子。", "Tớ ghét sâu bọ."], ["xingxing", "虫子不好看。", "Sâu không đẹp."], ["yueyue", "虫子的腿短短的，很可爱！", "Chân sâu ngắn ngắn, đáng yêu mà!"]]],
  ];
  PcaYct.widget("stage", { zh: "你喜欢什么动物？", vi: "Bạn thích con vật nào?", cls: "on-deep", note: "Chạm vào một bộ đồ trên giá. Màn kéo lên, hai bạn diễn sẽ nói về con vật đó.",
    mount(el, { K, rich, zh, src, line, talk, $, fit }) {
      let pick = -1;
      const draw = () => { el.innerHTML = `<div class="stg"><div class="stg-rail" role="group" aria-label="Giá treo bộ đồ">${COST.map(([z, v, p], i) => `<button type="button" class="stg-c${pick === i ? " is-on" : ""}" data-c="${i}" aria-pressed="${pick === i}"><img src="${src(p)}" alt="Bộ đồ ${v}">${zh(z)}<small>${v}</small></button>`).join("")}</div>
        <div class="stg-show${pick < 0 ? "" : " is-open"}" aria-live="polite"><i class="stg-l" aria-hidden="true"></i><i class="stg-r" aria-hidden="true"></i>${pick < 0 ? `<p class="stg-wait">Màn còn đóng. Chọn một bộ đồ nhé!</p>` : `<ol class="yb">${COST[pick][3].map((l, j) => line(l, j)).join("")}</ol><p class="stg-ask">${rich("你喜欢什么动物？为什么？")} <small>Còn bạn, bạn thích con vật nào? Vì sao?</small></p>`}</div></div>`; fit(); };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-c]"); if (!b) return; pick = +b.dataset.c; draw(); K.say(talk(COST[pick][3])); const f = $(`[data-c="${pick}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* the butterfly grows up: four steps on one branch */
  PcaYct.widget("grow", { zh: "蝴蝶小时候", vi: "Bướm lớn lên thế nào?", cls: "on-pale", note: "Bấm từng bước, hoặc nút Tiếp, để xem con bướm lớn lên. Nghe câu ở mỗi bước rồi nói theo.",
    mount(el, { K, x, rich, src, esc, $, fit }) {
      const G = x.grow; let at = 0;
      const draw = () => { const [p, t, v] = G.stages[at]; el.innerHTML = `<div class="gr"><button type="button" class="gr-q" data-say="${esc(G.zh)}">${rich(G.zh)}<small>${esc(G.vi)}</small></button>
        <ol class="gr-steps">${G.stages.map(([q], i) => `<li><button type="button" data-g="${i}" aria-pressed="${i === at}" class="${i < at ? "is-past" : ""}"><img src="${src(q)}" alt="Bước ${i + 1}"><b>${i + 1}</b></button></li>`).join("")}</ol>
        <div class="gr-now"><img src="${src(p)}" alt=""><div><button type="button" class="gr-say" data-say="${esc(t)}">${rich(t)}<small>${esc(v)}</small></button>
        <div class="gr-nav"><button type="button" class="btn btn-m" data-d="-1"${at ? "" : " disabled"}>‹ Trước</button><button type="button" class="btn btn-a" data-d="1"${at < G.stages.length - 1 ? "" : " disabled"}>Tiếp ›</button></div></div></div></div>`; fit(); };
      const go = (i) => { at = Math.max(0, Math.min(G.stages.length - 1, i)); draw(); say1(K, G.stages[at][1]); };
      el.addEventListener("click", (e) => { const g = e.target.closest("[data-g]"), d = e.target.closest("[data-d]"); if (g) go(+g.dataset.g); else if (d) { go(at + +d.dataset.d); const f = $(`[data-d="${d.dataset.d}"]:not([disabled])`, el) || $("[data-d]:not([disabled])", el); if (f) f.focus({ preventScroll: true }); } });
      draw();
    } });

  /* the ring of opposites: tap one card, then its opposite */
  PcaYct.widget("opposites", { zh: "找一找", vi: "Ghép cặp trái nghĩa", cls: "on-pale", note: "Sách bảo: nối các cặp trái nghĩa rồi đọc to. Chạm một thẻ, rồi chạm thẻ có nghĩa ngược lại.",
    mount(el, { K, x, rich, zh, vi, esc, $, fit }) {
      const O = x.opposites, mate = {}, mean = {}; O.pairs.forEach(([a, b, va, vb], i) => { mate[a] = [b, i]; mate[b] = [a, i]; mean[a] = va; mean[b] = vb; });
      const found = new Set(), HINT = "Chạm một thẻ để bắt đầu."; let first = null, msg = HINT;
      const draw = () => { el.innerHTML = `<div class="op"><ul class="op-ring">${O.ring.map((c, i) => { const k = mate[c][1]; return `<li><button type="button" class="op-c s${i % 4}${found.has(k) ? ` is-done p${k}` : ""}${first === c ? " is-pick" : ""}" data-o="${esc(c)}"${found.has(k) ? " disabled" : ""}>${zh(c)}</button></li>`; }).join("")}</ul>
        <p class="op-msg" aria-live="polite">${rich(msg)}</p><ol class="op-got">${O.pairs.map(([a, b, va, vb], k) => (found.has(k) ? `<li class="p${k}"><button type="button" data-say="${esc(`${a}，${b}。`)}">${rich(a)} <i>↔</i> ${rich(b)}</button>${vi(`${va} ↔ ${vb}`)}</li>` : "")).join("")}</ol>
        ${found.size === O.pairs.length ? `<p class="op-end">Tìm đủ ${O.pairs.length} cặp rồi! Đọc to cả tám cặp nhé. <button type="button" class="btn btn-a" data-all>Nghe cả tám cặp</button></p>` : ""}</div>`; fit(); };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-all]")) return K.say(O.pairs.map(([a, b]) => [`${a}，${b}。`]));
        const b = e.target.closest("[data-o]"); if (!b) return; const c = b.dataset.o;
        if (!first || first === c) { first = first === c ? null : c; msg = first ? `${first}: ${mean[first]}. Từ nào có nghĩa ngược lại?` : HINT; say1(K, c); }
        else if (mate[first][0] === c) { found.add(mate[c][1]); msg = `Đúng rồi! ${first} ↔ ${c}: ${mean[first]} ↔ ${mean[c]}.`; say1(K, `${first}，${c}。`); first = null; }
        else { msg = `Chưa phải. ${first} (${mean[first]}) không ngược với ${c} (${mean[c]}). Thử lại nhé!`; first = null; }
        draw(); const f = $(`[data-o="${c}"]:not([disabled])`, el) || $("[data-o]:not([disabled])", el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* the dog to guess: listen line by line, then tap the dog */
  PcaYct.widget("dogs", { zh: "听一听", vi: "Chó của bạn ấy là con nào?", cls: "on-main", note: "Sách bảo: nghe rồi đoán con chó nào là của bạn ấy. Nghe từng câu, rồi chạm vào chú chó đúng.",
    mount(el, { K, x, rich, vi, esc, src, $, $$, fit }) {
      const D = x.dogs, out = new Set(); let done = false, msg = "Nghe rồi chạm vào chú chó đúng.";
      const draw = () => { el.innerHTML = `<div class="dg-w"><ul class="dg-dogs">${D.bank.map(([l, p, v]) => `<li><button type="button" data-dog="${l}" class="${done && l === D.a ? "is-right" : out.has(l) ? "is-out" : ""}"${done || out.has(l) ? " disabled" : ""}><img src="${src(p)}" alt="${esc(v)}"><b>${l}</b></button></li>`).join("")}</ul>
        <div class="dg-hear"><button type="button" class="btn btn-a" data-all>Nghe cả đoạn</button><ol class="dg-lines">${D.lines.map(([t, v], i) => `<li><button type="button" data-l="${i}" aria-label="Nghe câu ${i + 1}">${i + 1}</button><span${done ? "" : " hidden"}>${rich(t)}${vi(v)}</span></li>`).join("")}</ol>
        <p class="dg-msg${done ? " is-ok" : ""}" aria-live="polite">${esc(msg)}</p></div></div>`; fit(); };
      const lit = (i) => $$(".dg-lines li", el).forEach((li, j) => li.classList.toggle("is-on", i === j));
      el.addEventListener("click", (e) => { if (e.target.closest("[data-all]")) return K.say(D.lines.map(([t]) => [t]), { each: lit, onEnd: () => lit(-1) });
        const l = e.target.closest("[data-l]"); if (l) { lit(+l.dataset.l); return K.say([[D.lines[+l.dataset.l][0]]], { onEnd: () => lit(-1) }); }
        const b = e.target.closest("[data-dog]"); if (!b) return; const c = b.dataset.dog;
        if (c === D.a) { done = true; msg = `Đúng rồi! 点点 là chú chó ${c}: chân ngắn, đuôi ngắn, tai dài, béo béo.`; } else { out.add(c); msg = `Chưa đúng: chú chó ${c} là ${D.bank.find((d) => d[0] === c)[2]}. Nghe lại nhé!`; }
        draw(); const f = $("[data-dog]:not([disabled])", el) || $("[data-all]", el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* three basketball players: bars for height or rings; tap two to compare */
  PcaYct.widget("compare", { zh: "比一比", vi: "Ba cầu thủ bóng rổ", cls: "on-pale", note: "Sách bảo: tìm hiểu ba ngôi sao bóng rổ, rồi nói sự khác nhau bằng 比, 更 và 最. Chạm hai cầu thủ để so, hoặc đổi sang số chức vô địch.",
    mount(el, { K, x, rich, zh, vi, esc, $, fit }) {
      const C = x.compare, S = C.stars; let mode = "h", sel = [];
      const top = (k) => Math.max(...S.map((s) => s[k])), bar = (s) => (mode === "h" ? Math.round(((s.h - 150) / (top("h") - 150)) * 100) : Math.round((s.rings / top("rings")) * 100));
      const pairLine = () => { if (sel.length < 2) return null; const [a, b] = sel.map((i) => S[i]);
        if (mode === "h") return a.h > b.h ? [`${a.zh}比${b.zh}高。`, `${a.vi} cao hơn ${b.vi}.`] : [`${a.zh}比${b.zh}矮。`, `${a.vi} thấp hơn ${b.vi}.`];
        return a.rings > b.rings ? [`${a.zh}的冠军比${b.zh}多。`, `${a.vi} có nhiều chức vô địch hơn ${b.vi}.`] : [`${a.zh}的冠军比${b.zh}少。`, `${a.vi} có ít chức vô địch hơn ${b.vi}.`]; };
      const big = () => (mode === "h" ? [C.lines.tall] : [C.lines.rings, C.lines.none]);
      const draw = () => { const p = pairLine(); el.innerHTML = `<div class="cp"><div class="cp-tabs" role="group" aria-label="So gì?"><button type="button" data-m="h" aria-pressed="${mode === "h"}">${zh("身高")} Chiều cao</button><button type="button" data-m="r" aria-pressed="${mode === "r"}">${zh("冠军")} Chức vô địch</button></div>
        <ol class="cp-bars">${S.map((s, i) => `<li><button type="button" data-s="${i}" aria-pressed="${sel.includes(i)}"><span class="cp-v">${mode === "h" ? esc(s.hText) : `${s.rings}`}</span><span class="cp-bar" style="--v:${bar(s)}%"></span><span class="cp-n">${zh(s.zh)}<small>${esc(s.vi)}</small></span>${sel.includes(i) ? `<b class="cp-k">${sel.indexOf(i) + 1}</b>` : ""}</button></li>`).join("")}</ol>
        <div class="cp-say" aria-live="polite">${p ? `<button type="button" class="cp-pair" data-say="${esc(p[0])}">${rich(p[0])}<small>${esc(p[1])}</small></button>` : `<p>${sel.length ? "Chạm thêm một cầu thủ nữa để so." : "Chạm hai cầu thủ để so với nhau."}</p>`}
        ${big().map(([t, v]) => `<button type="button" class="cp-big" data-say="${esc(t)}">${rich(t)}<small>${esc(v)}</small></button>`).join("")}</div></div>`; fit(); };
      el.addEventListener("click", (e) => { const m = e.target.closest("[data-m]"), s = e.target.closest("[data-s]");
        if (m) { mode = m.dataset.m; sel = []; draw(); say1(K, big()[0][0]); const f = $(`[data-m="${mode}"]`, el); if (f) f.focus({ preventScroll: true }); return; }
        if (!s) return; const i = +s.dataset.s; sel = sel.includes(i) ? sel.filter((y) => y !== i) : [...sel.slice(-1), i]; if (sel.length > 2) sel = sel.slice(-2); draw(); const p = pairLine(); if (p) say1(K, p[0]); const f = $(`[data-s="${i}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* the book's listening test: a picture, three sentences A B C, choose the one about the picture */
  PcaYct.widget("hear", { zh: "听一听", vi: "Nghe rồi chọn câu hợp với tranh (câu 1 đến 6)", cls: "on-pale", note: "Mỗi tranh có ba câu A, B, C. Bấm Nghe, nghe cả ba câu, rồi chọn câu nói về tranh.",
    mount(el, { K, x, rich, vi, esc, $, $$, fit }) {
      const H = x.hear, got = {}, miss = {}; let at = 0;
      const draw = () => { const t = H.items[at], g = got[at]; el.innerHTML = `<div class="hr"><ol class="hr-tabs" aria-label="Các câu">${H.items.map((q, i) => `<li><button type="button" data-t="${i}" aria-pressed="${i === at}" class="${got[i] ? "is-got" : ""}"><img src="${q.image}" alt=""><b>${i + 1}</b></button></li>`).join("")}</ol>
        <div class="hr-now"><figure><img src="${t.image}" alt="${esc(t.vi)}"><figcaption><b>${at + 1}</b></figcaption></figure><div class="hr-q"><button type="button" class="btn btn-a" data-hear>Nghe ba câu</button>
        <div class="hr-abc">${t.o.map(([s, v], k) => { const L = "ABC"[k]; return `<div class="hr-o${g ? (L === t.a ? " is-right" : "") : (miss[at] || []).includes(L) ? " is-wrong" : ""}"><button type="button" data-c="${L}"${g || (miss[at] || []).includes(L) ? " disabled" : ""}><b>${L}</b></button>${g ? `<span>${rich(s)}${vi(v)}</span>` : ""}</div>`; }).join("")}</div>
        <p class="fb${g ? " is-ok" : ""}" aria-live="polite">${g ? `Đúng rồi! Tranh: ${esc(t.vi)}.` : (miss[at] || []).length ? "Chưa đúng. Nghe lại rồi thử nhé!" : "Nghe xong, chọn A, B hay C."}</p>
        ${g && at < H.items.length - 1 ? `<button type="button" class="btn btn-m" data-t="${at + 1}">Câu ${at + 2} ›</button>` : ""}</div></div></div>`; fit(); };
      const play = () => { const lit = (i) => $$(".hr-o", el).forEach((o, j) => o.classList.toggle("is-now", i === j)); K.say(H.items[at].o.map(([s]) => [s]), { each: lit, onEnd: () => lit(-1) }); };
      el.addEventListener("click", (e) => { const tb = e.target.closest("[data-t]"); if (tb) { at = +tb.dataset.t; draw(); const f = $("[data-hear]", el); if (f) f.focus({ preventScroll: true }); return; }
        if (e.target.closest("[data-hear]")) return play();
        const b = e.target.closest("[data-c]"); if (!b) return; const t = H.items[at];
        if (b.dataset.c === t.a) { got[at] = true; draw(); say1(K, t.o["ABC".indexOf(t.a)][0]); const f = $("[data-t]:not([aria-pressed='true']).btn", el) || $("[data-hear]", el); if (f) f.focus({ preventScroll: true }); }
        else { (miss[at] ||= []).push(b.dataset.c); draw(); const f = $("[data-c]:not([disabled])", el); if (f) f.focus({ preventScroll: true }); } });
      draw();
    } });

  /* the book's writing task: the pinyin stands over the gap, choose the character */
  PcaYct.widget("pinyin", { zh: "写一写", vi: "Viết chữ theo pinyin (câu 1 đến 5)", cls: "on-pale", note: "Nhìn pinyin trên chỗ trống, chọn chữ Hán đúng. Ba chữ đọc gần giống nhau, nên đọc cả câu để chọn cho đúng nghĩa.",
    mount(el, { K, x, rich, zh, vi, esc, $, fit }) {
      const P = x.pinyin, done = {}, full = (t) => t.t.replace("___", t.a);
      const gap = (t, i) => rich(t.t.replace("___", "⟦⟧")).replace("⟦⟧", `<span class="pg"><small class="py" lang="zh-Latn">${esc(t.py)}</small><span class="yt-gap${done[i] ? " is-in" : ""}">${done[i] ? zh(t.a, { bare: true }) : ""}</span></span>`);
      const draw = () => { el.innerHTML = `<ol class="pw">${P.items.map((t, i) => `<li data-i="${i}"><b class="pw-n">${i + 1}</b><p class="pw-t">${gap(t, i)}</p><div class="pw-o">${t.o.map((o) => `<button type="button" data-o="${esc(o)}"${done[i] ? " disabled" : ""} class="${done[i] && o === t.a ? "is-right" : ""}">${zh(o, { bare: true })}</button>`).join("")}</div><p class="fb${done[i] ? " is-ok" : ""}" aria-live="polite">${done[i] ? `Đúng rồi! ${vi(t.vi)}` : ""}</p></li>`).join("")}</ol>`; fit(); };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-o]"); if (!b) return; const li = b.closest("li"), i = +li.dataset.i, t = P.items[i];
        if (b.dataset.o !== t.a) { b.disabled = true; b.classList.add("is-wrong"); li.querySelector(".fb").textContent = "Chưa đúng. Đọc cả câu rồi thử lại nhé!"; return; }
        done[i] = true; draw(); say1(K, full(t)); const f = $(`[data-i="${i + 1}"] [data-o]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });
})();
