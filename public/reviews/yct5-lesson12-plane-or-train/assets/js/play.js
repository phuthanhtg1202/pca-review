/* YCT 5 Lesson 12, games of this unit: the departures board Beijing to Shanghai (book page 95, Let's compare), the six pictures to answer
   with 或者 (page 94, Let's say), and the writing half of the book's test (page 98): put the words in order */
(() => {
  PcaYct.badge = '<svg class="tk" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M6 14h36v7a4 4 0 0 0 0 6v7H6v-7a4 4 0 0 0 0-6z"/><path class="l" d="M18 15v18" stroke-dasharray="3 3"/></svg>';
  const VI = { 汽车: "ô tô khách", 火车: "tàu hỏa", 飞机: "máy bay" };
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /* the departures board: tap a row to hear how long and how much, tap a wish to hear which one to take */
  PcaYct.widget("board", { zh: "北京—上海", vi: "Bảng giờ tàu: Bắc Kinh đi Thượng Hải", cls: "on-main", note: "Chạm vào một dòng để nghe đi mất bao lâu, bao nhiêu tiền. Rồi chọn điều bạn muốn: nhanh, rẻ hay an toàn, đúng giờ.",
    mount(el, { K, x, rich, vi, zh, src, $ }) {
      const T = x.trip; let row = -1, want = -1;
      const rowSay = (i) => { const [z, , h, y] = T.rows[i]; return [`坐${z}要${h}个小时，${y}元。`, `Đi ${VI[z]} mất ${h} tiếng, ${y} tệ.`]; };
      const wantSay = (k) => { const [z, v, i] = T.why[k], t = T.rows[i][0]; return [`如果${z}，那么就坐${t}吧。`, `Nếu ${v} thì đi ${VI[t]} nhé.`]; };
      const draw = () => { const said = want >= 0 ? wantSay(want) : row >= 0 ? rowSay(row) : ["从北京到上海，坐飞机或者坐火车都可以。", "Từ Bắc Kinh đến Thượng Hải, đi máy bay hoặc tàu hỏa đều được."], lit = want >= 0 ? T.why[want][2] : row;
        el.innerHTML = `<div class="bd"><div class="bd-board" role="group" aria-label="Bảng giờ tàu"><p class="bd-h"><b>${rich(T.from)}</b><span>${zh("时间")}</span><span>${zh("价格")}</span></p>
          ${T.rows.map(([z, v, h, y, p], i) => `<button type="button" class="bd-row${lit === i ? " is-on" : ""}" data-row="${i}" aria-pressed="${lit === i}"><img src="${src(p)}" alt=""><b>${zh(z)}<small>${v}</small></b><span class="bd-led">${h}${zh("个小时")}</span><span class="bd-led">${y}${zh("元")}</span></button>`).join("")}</div>
          <div class="bd-why" role="group" aria-label="Bạn muốn gì?"><span>Bạn muốn gì?</span>${T.why.map(([z, v], k) => `<button type="button" class="yk" data-want="${k}" aria-pressed="${want === k}">${zh(z)}<small>${v}</small></button>`).join("")}</div>
          <p class="bd-say" aria-live="polite"><button type="button" data-say="${said[0]}">${rich(said[0])}</button>${vi(said[1])}</p></div>`; };
      el.addEventListener("click", (e) => { const r = e.target.closest("[data-row]"), w = e.target.closest("[data-want]"); if (!r && !w) return;
        if (r) { row = +r.dataset.row; want = -1; K.say(rowSay(row)[0]); } else { want = +w.dataset.want; row = -1; K.say(wantSay(want)[0]); }
        draw(); const f = $(r ? `[data-row="${r.dataset.row}"]` : `[data-want="${w.dataset.want}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* Let's say: six pictures; pick two things and answer with 或者 */
  PcaYct.widget("either", { zh: "说一说", vi: "Trả lời bằng 或者", cls: "on-pale", note: "Chọn một tranh, nghe câu hỏi, rồi chạm vào hai thứ bạn thích. Câu trả lời có 或者 hiện ra, đọc to cho bạn nghe nhé.",
    mount(el, { K, x, rich, vi, zh, src, $ }) {
      const S = x.sets; let n = 0, got = [];
      const answer = () => { const s = S[n], [a, b] = [...got].sort((p, q) => p - q).map((i) => s.items[i]); return [`${a[0]}或者${b[0]}都可以。`, `${cap(a[1])} hoặc ${b[1]} đều được.`]; };
      const draw = () => { const s = S[n], o = got.length === 2 ? answer() : null;
        el.innerHTML = `<div class="ei"><div class="ei-tabs" role="group" aria-label="Sáu tranh">${S.map((t, i) => `<button type="button" data-set="${i}" aria-pressed="${i === n}"><img src="${src(t.pic)}" alt=""><b>${i + 1}</b></button>`).join("")}</div>
          <div class="ei-main"><img class="ei-pic" src="${src(s.pic)}" alt=""><div class="ei-talk"><p class="ei-q"><i>A</i><button type="button" data-say="${s.q}">${rich(s.q)}</button>${vi(s.vi)}</p>
          <div class="ei-items" role="group" aria-label="Chọn hai thứ">${s.items.map(([z, v], i) => `<button type="button" class="yk" data-it="${i}" aria-pressed="${got.includes(i)}">${zh(z)}<small>${v}</small></button>`).join("")}</div>
          <p class="ei-a" aria-live="polite"><i>B</i>${o ? `<button type="button" data-say="${o[0]}">${rich(o[0])}</button>${vi(o[1])}` : `<span class="ei-wait">${got.length ? "Chọn thêm một thứ nữa." : "Chọn hai thứ nhé."}</span>`}</p></div></div></div>`; };
      el.addEventListener("click", (e) => { const t = e.target.closest("[data-set]"), it = e.target.closest("[data-it]"); if (!t && !it) return;
        if (t) { n = +t.dataset.set; got = []; draw(); K.say(S[n].q); const f = $(`[data-set="${n}"]`, el); if (f) f.focus({ preventScroll: true }); return; }
        const i = +it.dataset.it; got = got.includes(i) ? got.filter((g) => g !== i) : [...got, i].slice(-2); draw(); if (got.length === 2) K.say(answer()[0]); const f = $(`[data-it="${i}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* Reading (test part 2): each question has its own three words */
  PcaYct.widget("gaps", { zh: "读一读，选一选", vi: "Đọc rồi chọn từ (phần Đọc)", cls: "on-pale", note: "Đọc hai câu, chọn từ đúng cho chỗ trống. Chọn đúng thì nghe cả hai câu.",
    mount(el, { K, x, rich, vi, talk }) {
      const G = x.gaps, done = {}, full = (g) => g.lines.map(([w, t]) => [w, t.replace("___", g.a)]);
      const gap = (t, g, i) => rich(t.replace("___", `⟦${done[i] ? g.a : ""}⟧`)).replace(/⟦(.*?)⟧/, (_, y) => `<span class="yt-gap${y ? " is-in" : ""}">${y}</span>`);
      const draw = () => { el.innerHTML = `<ol class="gp">${G.map((g, i) => `<li data-i="${i}"><b class="gp-n">${i + 1}</b><p class="gp-t">${g.lines.map(([, t], j) => `<span><i>${"AB"[j]}</i>${t.includes("___") ? gap(t, g, i) : rich(t)}</span>`).join("")}</p><div class="gp-o">${g.o.map((o, k) => `<button type="button" data-o="${o}"${done[i] ? " disabled" : ""} class="${done[i] && o === g.a ? "is-right" : ""}"><i>${"ABC"[k]}</i>${rich(o)}</button>`).join("")}</div><p class="fb${done[i] ? " is-ok" : ""}" aria-live="polite">${done[i] ? `Đúng rồi! ${vi(g.vi)} ${rich(g.why)}` : ""}</p></li>`).join("")}</ol>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-o]"); if (!b) return; const li = b.closest("li"), i = +li.dataset.i, g = G[i];
        if (b.dataset.o !== g.a) { b.disabled = true; b.classList.add("is-wrong"); li.querySelector(".fb").textContent = "Chưa đúng. Đọc lại rồi thử nhé!"; return; }
        done[i] = true; draw(); K.say(talk(full(g))); });
      draw();
    } });

  /* Writing (test part 3): tap the words in order; a sentence that is right is read aloud */
  PcaYct.widget("compose", { zh: "写一写", vi: "Xếp từ thành câu (phần Viết)", cls: "on-pale", note: "Chạm vào các từ theo thứ tự để thành câu. Chạm vào từ đã xếp để bỏ ra. Xếp xong thì bấm Kiểm tra.",
    mount(el, { K, x, rich, vi, zh, slide, $ }) {
      const C = x.compose, bare = (s) => s.replace(/[，。！？、\s]/g, ""), st = C.map(() => ({ put: [], ok: null }));
      let one = 0; /* on the class screen: one sentence at a time */
      const card = (c, i) => { const s = st[i], left = c.tiles.map((_, k) => k).filter((k) => !s.put.includes(k)), hit = s.ok ? c.a.find((a) => bare(a) === bare(s.put.map((k) => c.tiles[k]).join(""))) : "";
        return `<li data-i="${i}" class="${s.ok ? "is-ok" : s.ok === false ? "is-no" : ""}"><b class="cp-n">${i + 1}</b><div class="cp-body"><p class="cp-line" aria-label="Câu đã xếp">${s.put.length ? s.put.map((k) => `<button type="button" class="cp-t is-put" data-out="${k}"${s.ok ? " disabled" : ""}>${zh(c.tiles[k])}</button>`).join("") : '<span class="cp-empty">Chạm vào từ bên dưới…</span>'}</p>
          <p class="cp-pool">${left.map((k) => `<button type="button" class="cp-t" data-in="${k}">${zh(c.tiles[k])}</button>`).join("")}</p>
          <p class="cp-act">${s.ok ? `<button type="button" class="cp-say" data-say="${hit}">${rich(hit)}</button>${vi(c.vi)}` : `<button type="button" class="btn btn-m" data-check${left.length ? " disabled" : ""}>Kiểm tra</button><button type="button" class="btn btn-line" data-clear${s.put.length ? "" : " disabled"}>Xếp lại</button><span class="fb" aria-live="polite">${s.ok === false ? "Chưa đúng. Xếp lại thử nhé!" : ""}</span>`}</p></div></li>`; };
      const draw = () => { el.innerHTML = slide ? `<div class="cp is-one"><ol class="cp-list" start="${one + 1}">${card(C[one], one)}</ol><p class="cp-nav"><button type="button" class="btn btn-line" data-go="-1"${one ? "" : " disabled"}>‹ Câu trước</button><span>${one + 1} / ${C.length}</span><button type="button" class="btn btn-line" data-go="1"${one < C.length - 1 ? "" : " disabled"}>Câu sau ›</button></p></div>` : `<div class="cp"><ol class="cp-list">${C.map(card).join("")}</ol></div>`; };
      el.addEventListener("click", (e) => { const li = e.target.closest("[data-i]"), g = e.target.closest("[data-go]");
        if (g) { one = Math.max(0, Math.min(C.length - 1, one + +g.dataset.go)); draw(); return; }
        if (!li) return; const i = +li.dataset.i, s = st[i], c = C[i], b = e.target.closest("[data-in], [data-out], [data-check], [data-clear]"); if (!b || s.ok) return;
        if (b.hasAttribute("data-in")) { s.put.push(+b.dataset.in); s.ok = null; } else if (b.hasAttribute("data-out")) { s.put = s.put.filter((k) => k !== +b.dataset.out); s.ok = null; } else if (b.hasAttribute("data-clear")) { s.put = []; s.ok = null; }
        else { const t = bare(s.put.map((k) => c.tiles[k]).join("")); s.ok = c.a.some((a) => bare(a) === t); if (s.ok) K.say(c.a.find((a) => bare(a) === t)); }
        draw(); const f = $(`[data-i="${i}"] .cp-pool button, [data-i="${i}"] [data-check]:not([disabled]), [data-i="${i}"] .cp-say`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });
})();
