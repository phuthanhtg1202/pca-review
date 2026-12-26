/* YCT 5 Lesson 5, games of this unit: the two family photos on the wall (book page 37), the family tree to tap and to guess (pages 39 and 40),
   and the book's test (pages 41 and 42): listen to three sentences and pick, fill a gap with one of three words, put the words in order.
   On the class screen the three test games show one question at a time. */
(() => {
  PcaYct.badge = '<svg class="snap" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M8 15h8l3-5h10l3 5h8a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V18a3 3 0 0 1 3-3z"/><circle class="c" cx="24" cy="27" r="7"/></svg>';
  const SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.6L12 18.5v-13L7.6 9.5z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  /* one question at a time on the class screen, all of them on the review page */
  const pager = (el, y, n, one) => { let at = 0; const draw = () => { el.innerHTML = y.slide ? `<div class="pg-one">${one(at)}<p class="pg-nav"><button type="button" data-pg="-1"${at ? "" : " disabled"}>‹ Câu trước</button><b>${at + 1} / ${n}</b><button type="button" data-pg="1"${at < n - 1 ? "" : " disabled"}>Câu sau ›</button></p></div>` : Array.from({ length: n }, (_, i) => one(i)).join(""); y.fit(); };
    el.addEventListener("click", (e) => { const b = e.target.closest("[data-pg]"); if (b) { at = Math.max(0, Math.min(n - 1, at + +b.dataset.pg)); draw(); } }); return draw; };

  /* the two frames on the wall: twenty years ago and last year */
  PcaYct.widget("album", { zh: "两张照片", vi: "Hai tấm ảnh trên tường", cls: "on-pale", note: "Chạm vào một tấm ảnh. Minh Minh sẽ kể ảnh chụp từ bao giờ và trong ảnh có ai.",
    mount(el, { K, U, rich, vi, src, line, talk, $ }) {
      const D = U.lessons[1].dialogue, F = [{ p: "album-then", zh: "二十年前", v: "Hai mươi năm trước", L: [D[1], D[2]] }, { p: "album-now", zh: "去年", v: "Năm ngoái", L: [D[3], D[4]] }], seen = new Set(); let pick = -1;
      const Q = ["这两张照片是什么时候照的？", "Hai tấm ảnh này chụp lúc nào?"], A = ["一张是二十年前照的，一张是去年照的。", "Một tấm chụp từ hai mươi năm trước, một tấm chụp năm ngoái."];
      const draw = () => { el.innerHTML = `<div class="al"><div class="al-wall" role="group" aria-label="Hai tấm ảnh">${F.map((f, i) => `<button type="button" class="al-f${i ? " is-new" : " is-old"}${pick === i ? " is-on" : ""}" data-f="${i}" aria-pressed="${pick === i}"><img src="${src(f.p)}" alt="Ảnh gia đình: ${f.v}"><span class="al-tag">${rich(f.zh)}<small>${f.v}</small></span></button>`).join("")}</div>
        <div class="al-say" aria-live="polite">${pick < 0 ? "<p>Chọn một tấm ảnh nhé!</p>" : `<ol class="yb">${F[pick].L.map((l, j) => line(l, j)).join("")}</ol>`}
        <p class="al-q">${rich(Q[0])} ${vi(Q[1])}${seen.size > 1 ? `<button type="button" class="al-a" data-say="${A[0]}" data-who="mingming">${rich(A[0])}<small>${A[1]}</small></button>` : `<small class="al-hint">Mở cả hai tấm ảnh để biết câu trả lời.</small>`}</p></div></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-f]"); if (!b) return; pick = +b.dataset.f; seen.add(pick); draw(); K.say(talk(F[pick].L)); const f = $(`[data-f="${pick}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* the family tree of the chant: tap to hear, or guess who 爸爸的哥哥 is */
  PcaYct.widget("tree", { zh: "我的家", vi: "Cây gia đình", cls: "on-main", note: "Chạm vào một người để nghe gọi tên. Bấm Đố vui: nghe câu đố rồi chạm vào đúng người.",
    mount(el, { K, x, rich, zh, vi, src, shuffle, $, $$ }) {
      const T = x.tree, by = Object.fromEntries(T.map((t) => [t[0], t])), side = { dad: ["yeye", "nainai", "bobo", "baba", "shushu", "gugu"], mum: ["waigong", "waipo", "mama", "jiujiu", "ayi"] };
      let quiz = false, deck = [], at = 0, score = 0, msg = "", miss = false;
      const said = (t) => (t[3] ? `${t[3]}叫${t[1]}。` : t[1]);
      const face = (k) => { const t = by[k]; return `<button type="button" class="tr-p" data-p="${k}"><img src="${src(t[4])}" alt="">${zh(t[1])}<small>${t[2]}</small></button>`; };
      const ask = () => deck[at];
      const draw = () => { const q = quiz && at < deck.length ? ask() : null;
        el.innerHTML = `<div class="tr"><p class="tr-mode" role="group" aria-label="Chế độ"><button type="button" data-m="0" aria-pressed="${!quiz}">Nghe gọi tên</button><button type="button" data-m="1" aria-pressed="${quiz}">Đố vui</button></p>
          ${quiz ? `<div class="tr-ask" aria-live="polite">${q ? `<button type="button" data-say="${q[3]}">${rich(q[3])}</button><span>Người này là ai? Câu ${at + 1} / ${deck.length}</span>` : `<b>Xong rồi! Đúng ${score} / ${deck.length}.</b> <button type="button" data-m="1">Đố lại</button>`}${msg ? `<p class="tr-msg">${msg}</p>` : ""}</div>` : `<p class="tr-msg" aria-live="polite">${msg || "Chạm vào ông bà, cô chú để nghe gọi tên."}</p>`}
          <div class="tr-tree"><section class="tr-side"><h4>${zh("爸爸的家")}<small>Bên nội</small></h4><div class="tr-row is-old">${side.dad.slice(0, 2).map(face).join("")}</div><div class="tr-row">${side.dad.slice(2).map(face).join("")}</div></section>
          <section class="tr-side is-mum"><h4>${zh("妈妈的家")}<small>Bên ngoại</small></h4><div class="tr-row is-old">${side.mum.slice(0, 2).map(face).join("")}</div><div class="tr-row">${side.mum.slice(2).map(face).join("")}</div></section></div>
          <div class="tr-me">${face("wo")}</div></div>`; };
      const start = () => { quiz = true; deck = shuffle(T.filter((t) => t[3])); at = 0; score = 0; msg = ""; miss = false; draw(); K.say([[ask()[3]]]); };
      el.addEventListener("click", (e) => { const m = e.target.closest("[data-m]"); if (m) { if (m.dataset.m === "1") start(); else { quiz = false; msg = ""; draw(); } return; }
        const b = e.target.closest("[data-p]"); if (!b) return; const t = by[b.dataset.p];
        if (!quiz) { msg = `${rich(said(t))} ${vi(t[3] ? `${t[2][0].toUpperCase()}${t[2].slice(1)}.` : "")}`; draw(); K.say([[said(t)]]); return; }
        if (at >= deck.length) return; const q = ask();
        if (t !== q) { b.classList.add("is-no"); miss = true; msg = "Chưa đúng. Nghe lại câu đố nhé!"; $(".tr-msg", el) ? ($(".tr-msg", el).textContent = msg) : draw(); K.say([[q[3]]]); return; }
        score += miss ? 0 : 1; miss = false; msg = `${rich(said(q))}`; at++; draw(); K.say([[said(q)]], { onEnd: () => { if (quiz && at < deck.length) { msg = ""; draw(); K.say([[ask()[3]]]); } } }); });
      draw();
    } });

  /* test 1: look at the picture, hear three sentences, choose the one that fits */
  PcaYct.widget("hear3", { zh: "听一听，选一选", vi: "Nghe ba câu, chọn câu hợp với tranh", cls: "on-pale", note: "Câu 1 đến 6 trong sách: bấm A, B, C để nghe từng câu, rồi chọn câu hợp với tranh.",
    mount(el, y) { const { K, x, rich, vi } = y, H = x.hear, done = {};
      const one = (i) => { const h = H[i], d = done[i]; return `<div class="h3-q" data-i="${i}"><img src="${h.image}" alt=""><div><p class="h3-n"><b>${i + 1}</b><button type="button" class="h3-all" data-all>${SPK} Nghe cả ba</button></p>
        <ol class="h3-o">${h.o.map(([t, v], k) => { const L = "ABC"[k]; return `<li class="${d ? (L === h.a ? "is-right" : d === L ? "is-wrong" : "") : ""}"><button type="button" class="h3-play" data-play="${k}" aria-label="Nghe câu ${L}">${SPK}</button><button type="button" class="h3-pick" data-pick="${L}"${d ? " disabled" : ""}>${L}</button>${d ? `<span>${rich(t)}${vi(v)}</span>` : "<span class=\"h3-dots\">……</span>"}</li>`; }).join("")}</ol>
        <p class="fb${d === h.a ? " is-ok" : ""}" aria-live="polite">${d ? (d === h.a ? `Đúng rồi! ${h.why}` : `Đáp án: ${h.a}. ${h.why}`) : ""}</p></div></div>`; };
      const draw = pager(el, y, H.length, one);
      el.addEventListener("click", (e) => { const q = e.target.closest("[data-i]"); if (!q) return; const i = +q.dataset.i, h = H[i];
        if (e.target.closest("[data-all]")) return K.say(h.o.map((o) => [o[0]]));
        const p = e.target.closest("[data-play]"); if (p) return K.say([[h.o[+p.dataset.play][0]]]);
        const c = e.target.closest("[data-pick]"); if (!c || done[i]) return; done[i] = c.dataset.pick; draw(); K.say([[h.o["ABC".indexOf(h.a)][0]]]); });
      draw();
    } });

  /* test 2: read two lines and fill the gap with one of three words */
  PcaYct.widget("gaps", { zh: "读一读，选一选", vi: "Đọc rồi chọn từ", cls: "on-pale", note: "Câu 1 đến 5 phần Đọc trong sách: đọc hai câu, chọn từ đúng cho chỗ trống.",
    mount(el, y) { const { K, x, rich, vi, talk } = y, G = x.gaps, done = {}, miss = {};
      const full = (g) => g.lines.map(([w, t]) => [w, t.replace("___", g.a)]);
      const gap = (t, g, i) => rich(t.replace("___", `⟦${done[i] ? g.a : ""}⟧`)).replace(/⟦(.*?)⟧/, (_, s) => `<span class="yt-gap${s ? " is-in" : ""}">${s}</span>`);
      const one = (i) => { const g = G[i]; return `<div class="gp-q" data-i="${i}"><b class="gp-n">${i + 1}</b><p class="gp-t">${g.lines.map(([, t], j) => `<span><i>${"AB"[j]}</i>${t.includes("___") ? gap(t, g, i) : rich(t)}</span>`).join("")}</p>
        <div class="gp-o">${g.o.map((o, k) => `<button type="button" data-o="${o}"${done[i] || (miss[i] || []).includes(o) ? " disabled" : ""} class="${done[i] && o === g.a ? "is-right" : (miss[i] || []).includes(o) ? "is-wrong" : ""}"><i>${"ABC"[k]}</i>${rich(o)}</button>`).join("")}</div>
        <p class="fb${done[i] ? " is-ok" : ""}" aria-live="polite">${done[i] ? `Đúng rồi! ${vi(g.vi)}` : miss[i] ? "Chưa đúng. Đọc lại rồi thử nhé!" : ""}</p></div>`; };
      const draw = pager(el, y, G.length, one);
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-o]"); if (!b) return; const i = +b.closest("[data-i]").dataset.i, g = G[i];
        if (b.dataset.o !== g.a) { (miss[i] ||= []).push(b.dataset.o); draw(); return; }
        done[i] = true; draw(); K.say(talk(full(g))); });
      draw();
    } });

  /* test 3: put the words in order */
  PcaYct.widget("compose", { zh: "写一写", vi: "Xếp từ thành câu", cls: "on-main", note: "Câu 1 đến 5 phần Viết trong sách: chạm vào các từ theo thứ tự để làm thành câu. Chạm vào từ đã chọn để bỏ ra.",
    mount(el, y) { const { K, x, rich, vi, zh } = y, C = x.compose, put = C.map(() => []), ok = {};
      const one = (i) => { const c = C[i], P = put[i], full = P.length === c.tiles.length; return `<div class="cp-q${ok[i] ? " is-ok" : ""}" data-i="${i}"><b class="gp-n">${i + 1}</b><div>
        <p class="cp-line" aria-label="Câu của bạn">${P.length ? P.map((k) => `<button type="button" data-back="${k}"${ok[i] ? " disabled" : ""}>${zh(c.tiles[k])}</button>`).join("") : "<span class=\"cp-empty\">Chạm vào các từ bên dưới…</span>"}${full ? `<span class="cp-end">${c.end}</span>` : ""}</p>
        <p class="cp-tiles">${c.tiles.map((t, k) => `<button type="button" data-t="${k}"${P.includes(k) || ok[i] ? " disabled" : ""}>${zh(t)}</button>`).join("")}</p>
        <p class="fb${ok[i] ? " is-ok" : ""}" aria-live="polite">${ok[i] ? `Đúng rồi! ${rich(P.map((k) => c.tiles[k]).join("") + c.end)} ${vi(c.vi)}${c.a.length > 1 ? ` <small>Cũng đúng: ${rich(c.a.find((a) => a !== P.map((k) => c.tiles[k]).join("")) + c.end)}</small>` : ""}` : full ? "Chưa đúng. Chạm vào từ để bỏ ra rồi xếp lại nhé!" : ""}</p></div></div>`; };
      const draw = pager(el, y, C.length, one);
      el.addEventListener("click", (e) => { const q = e.target.closest("[data-i]"); if (!q) return; const i = +q.dataset.i, c = C[i], P = put[i];
        const t = e.target.closest("[data-t]"), b = e.target.closest("[data-back]");
        if (t) { P.push(+t.dataset.t); K.say([[c.tiles[+t.dataset.t]]]); } else if (b) P.splice(P.indexOf(+b.dataset.back), 1); else return;
        if (P.length === c.tiles.length) { const s = P.map((k) => c.tiles[k]).join(""); if (c.a.includes(s)) { ok[i] = true; K.say([[s + c.end]]); } }
        draw(); });
      draw();
    } });
})();
