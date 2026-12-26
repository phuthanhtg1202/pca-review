/* YCT 5 Lesson 14, games of this unit: four postcards to plan a trip with 先……然后…… (landing, part 2), the summer timetable (book page 110),
   a three-day plan and the class survey (page 112), and the two halves of the book's test that the kit sheet can't do (page 113–114):
   three sentences heard for each picture, and words put in order */
(() => {
  PcaYct.badge = '<svg class="stamp" viewBox="0 0 48 48" aria-hidden="true"><circle class="o" cx="24" cy="24" r="19"/><circle class="i" cx="24" cy="24" r="12"/></svg>';
  const pager = (n, at) => `<div class="pg"><button type="button" data-pg="-1"${at ? "" : " disabled"} aria-label="Câu trước">‹</button><span>Câu ${at + 1} / ${n}</span><button type="button" data-pg="1"${at < n - 1 ? "" : " disabled"} aria-label="Câu sau">›</button></div>`;
  const plain = (s) => s.replace(/[，。？！、\s]/g, "");

  /* the postcards: where first, where next */
  const P = [["北京", "Bắc Kinh", "爬长城", "leo Trường Thành", "pc-beijing", "北方"], ["上海", "Thượng Hải", "吃小笼包", "ăn bánh bao nhỏ", "pc-shanghai", "南方"], ["杭州", "Hàng Châu", "看风景", "ngắm cảnh", "pc-hangzhou", "南方"], ["成都", "Thành Đô", "看大熊猫", "xem gấu trúc", "pc-chengdu", "南方"]];
  PcaYct.widget("map", { zh: "先去哪儿？", vi: "Bưu thiếp: đi đâu trước?", cls: "on-pale", note: "Chạm tấm bưu thiếp nơi bạn muốn đến trước, rồi chạm nơi đến sau. Nghe câu 先……然后…….",
    mount(el, { K, rich, vi, zh, src, hear, $ }) {
      let pick = [];
      const said = () => { const [a, b] = pick.map((i) => P[i]); return [`我想先去${a[0]}${a[2]}，然后去${b[0]}${b[2]}。`, `Tớ muốn đến ${a[1]} ${a[3]} trước, sau đó đến ${b[1]} ${b[3]}.`]; };
      const draw = () => { const s = pick.length === 2 ? said() : null;
        el.innerHTML = `<div class="pc"><div class="pc-row" role="group" aria-label="Bưu thiếp">${P.map(([z, v, act, av, p, side], i) => { const n = pick.indexOf(i); return `<button type="button" class="pc-c${n >= 0 ? " is-on" : ""}" data-p="${i}" aria-pressed="${n >= 0}"><img src="${src(p)}" alt="${v}"><span class="pc-side">${zh(side)}</span>${n >= 0 ? `<b class="pc-n">${zh(n ? "然后" : "先")}</b>` : ""}<span class="pc-t">${zh(z)}<small>${v}</small></span><span class="pc-a">${zh(act)}<small>${av}</small></span></button>`; }).join("")}</div>
          <div class="pc-say" aria-live="polite">${s ? `<p class="pc-s">${hear(s[0])} ${rich(s[0])}</p><p>${vi(s[1])}</p>` : `<p>${pick.length ? `Trước tiên đến ${P[pick[0]][1]}. Giờ chọn nơi đến sau.` : "Chọn nơi muốn đến trước nhé!"}</p>`}</div></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-p]"); if (!b) return; const i = +b.dataset.p;
        if (pick.length === 2) pick = [i]; else if (pick[0] === i) pick = []; else pick.push(i);
        draw(); K.say(pick.length === 2 ? said()[0] : pick.length ? `${P[i][0]}，${P[i][2]}` : ""); const f = $(`[data-p="${i}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* the summer timetable: one stop, and the one after it */
  PcaYct.widget("timetable", { zh: "暑假时间表", vi: "Thời gian biểu ngày hè", cls: "on-main", note: "Đi theo con đường một ngày hè. Chạm một việc: nghe bạn ấy làm việc đó trước, việc nào sau.",
    mount(el, { K, x, rich, zh, $ }) {
      const T = x.day.stops, last = T.length - 1; let at = -1;
      const said = (i) => (i === last ? ["最后，她睡觉。", "Cuối cùng, bạn ấy đi ngủ."] : [`她先${T[i][1]}，然后${T[i + 1][1]}。`, `Bạn ấy ${T[i][2]} trước, sau đó ${T[i + 1][2]}.`]);
      const draw = () => { const s = at < 0 ? null : said(at);
        el.innerHTML = `<div class="tt"><ol class="tt-path">${T.map(([t, z, v], i) => `<li class="${i === at ? "is-a" : at >= 0 && at < last && i === at + 1 ? "is-b" : ""}"><button type="button" data-t="${i}"><time>${t}</time>${zh(z)}<small>${v}</small>${i === at && at < last ? `<b>${zh("先")}</b>` : at >= 0 && at < last && i === at + 1 ? `<b>${zh("然后")}</b>` : ""}</button></li>`).join("")}</ol>
          <div class="tt-say" aria-live="polite">${s ? `<button type="button" data-say="${s[0]}">${rich(s[0])}<small>${s[1]}</small></button>` : "<p>Chọn một việc trên con đường nhé!</p>"}</div></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-t]"); if (!b) return; at = +b.dataset.t; draw(); K.say(said(at)[0]); const f = $(`[data-t="${at}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* a plan for three days: where first, where next, how to get there */
  const PL = [["公园", "công viên"], ["动物园", "sở thú"], ["超市", "siêu thị"], ["饭馆", "quán ăn"], ["电影院", "rạp chiếu phim"]], GO = [["坐公共汽车", "đi xe buýt"], ["坐地铁", "đi tàu điện ngầm"], ["坐出租车", "đi taxi"], ["走路", "đi bộ"]], DAY = [["第一天", "Ngày thứ nhất"], ["第二天", "Ngày thứ hai"], ["第三天", "Ngày thứ ba"]];
  PcaYct.widget("trip3", { zh: "旅游计划", vi: "Kế hoạch ba ngày", cls: "on-pale", note: "Các bạn Trung Quốc đến thành phố mình chơi ba ngày. Chọn từng ngày: đi đâu trước, đi đâu sau, đi bằng gì.",
    mount(el, { K, rich, vi, zh, hear, $ }) {
      let d = 0; const plan = [[0, 3, 0], [1, 4, 1], [2, 3, 3]];
      const said = (i) => { const [a, b, g] = plan[i]; return [`${DAY[i][0]}，我们先去${PL[a][0]}，然后去${PL[b][0]}。我们${GO[g][0]}去。`, `${DAY[i][1]}: đến ${PL[a][1]} trước, sau đó đến ${PL[b][1]}. Chúng mình ${GO[g][1]}.`]; };
      const row = (k, label, L) => `<div class="tp-row"><b>${zh(label[0])}<small>${label[1]}</small></b><div>${L.map(([z, v], i) => `<button type="button" class="yk" data-k="${k}:${i}" aria-pressed="${plan[d][k] === i}"${k === 1 && plan[d][0] === i ? " disabled" : ""}>${zh(z)}<small>${v}</small></button>`).join("")}</div></div>`;
      const draw = () => { el.innerHTML = `<div class="tp"><div class="tp-days" role="group" aria-label="Ngày">${DAY.map(([z, v], i) => `<button type="button" data-d="${i}" aria-pressed="${i === d}">${zh(z)}<small>${v}</small></button>`).join("")}</div>
          ${row(0, ["先去", "Đi trước"], PL)}${row(1, ["然后去", "Sau đó đi"], PL)}${row(2, ["怎么去？", "Đi bằng gì?"], GO)}
          <ol class="tp-plan">${DAY.map((_, i) => { const s = said(i); return `<li class="${i === d ? "is-on" : ""}">${hear(s[0])}<span>${rich(s[0])}${vi(s[1])}</span></li>`; }).join("")}</ol></div>`; };
      el.addEventListener("click", (e) => { const t = e.target.closest("[data-d]"), b = e.target.closest("[data-k]");
        if (t) { d = +t.dataset.d; draw(); const f = $(`[data-d="${d}"]`, el); if (f) f.focus({ preventScroll: true }); return; }
        if (!b) return; const [k, i] = b.dataset.k.split(":").map(Number); plan[d][k] = i; if (k === 0 && plan[d][1] === i) plan[d][1] = (i + 1) % PL.length;
        draw(); K.say(said(d)[0]); const f = $(`[data-k="${k}:${i}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* the survey: everyone's three places, and the favourite of the class */
  const SV = [["北京", "Bắc Kinh"], ["上海", "Thượng Hải"], ["杭州", "Hàng Châu"], ["成都", "Thành Đô"], ["西安", "Tây An"], ["广州", "Quảng Châu"]];
  PcaYct.widget("survey", { zh: "你最想去的三个地方", vi: "Khảo sát: ba nơi bạn muốn đến nhất", cls: "on-main", note: "Hỏi từng bạn: 你最想去的三个地方是哪儿？ Chạm ba nơi theo thứ tự bạn ấy nói, rồi thêm vào bảng. Bảng tự tìm nơi được yêu thích nhất.",
    mount(el, { K, rich, vi, zh, hear, $ }) {
      let me = []; const rows = [];
      const list = (L) => (L.length < 2 ? L.join("") : `${L.slice(0, -1).join("、")}和${L[L.length - 1]}`);
      const mine = () => `我最想去的三个地方是${list(me.map((i) => SV[i][0]))}。`;
      const top = () => { const n = SV.map((_, i) => rows.reduce((s, r) => s + (r.includes(i) ? 1 : 0), 0)), m = Math.max(...n); return m ? SV.filter((_, i) => n[i] === m).map((s) => s[0]) : []; };
      const draw = () => { const t = top(), best = t.length ? `最受欢迎的地方是${list(t)}。` : "";
        el.innerHTML = `<div class="sv"><div class="sv-pick" role="group" aria-label="Các nơi">${SV.map(([z, v], i) => { const n = me.indexOf(i); return `<button type="button" class="yk" data-s="${i}" aria-pressed="${n >= 0}">${n >= 0 ? `<b>${n + 1}</b>` : ""}${zh(z)}<small>${v}</small></button>`; }).join("")}</div>
          <p class="sv-me">${me.length === 3 ? `${hear(mine())} ${rich(mine())}` : `Đã chọn ${me.length} / 3 nơi.`}</p>
          <div class="sv-go"><button type="button" class="btn btn-a" data-add${me.length === 3 ? "" : " disabled"}>Thêm vào bảng</button><button type="button" class="btn btn-m" data-clear${rows.length ? "" : " disabled"}>Xóa bảng</button></div>
          <table class="sv-t"><thead><tr><th>${zh("名字")}</th><th>${zh("你最想去的三个地方")}</th></tr></thead><tbody>${rows.map((r, i) => `<tr><td>${zh(`同学${i + 1}`)}</td><td>${r.map((k, j) => `${j + 1}. ${zh(SV[k][0])}`).join(" ")}</td></tr>`).join("") || `<tr><td colspan="2">Chưa có bạn nào trong bảng.</td></tr>`}</tbody>
          <tfoot><tr><th>${zh("最受欢迎的地方")}<small>nơi được yêu thích nhất</small></th><td>${best ? `${hear(best)} ${rich(best)}` : "…"}</td></tr></tfoot></table></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-s]");
        if (b) { const i = +b.dataset.s, n = me.indexOf(i); if (n >= 0) me.splice(n, 1); else if (me.length < 3) me.push(i); draw(); K.say(me.length === 3 ? mine() : SV[i][0]); const f = $(`[data-s="${i}"]`, el); if (f) f.focus({ preventScroll: true }); return; }
        if (e.target.closest("[data-add]") && me.length === 3) { rows.push(me); me = []; draw(); const t = top(); if (t.length) K.say(`最受欢迎的地方是${list(t)}。`); return; }
        if (e.target.closest("[data-clear]")) { rows.length = 0; me = []; draw(); } });
      draw();
    } });

  /* test part 1: three sentences for each picture, heard and not shown */
  PcaYct.widget("hear3", { zh: "听一听，选一选", vi: "Nghe rồi chọn câu hợp với tranh (phần 1)", cls: "on-pale", note: "Mỗi tranh có ba câu A, B, C. Bấm ▶ để nghe từng câu, rồi chọn chữ cái của câu hợp với tranh.",
    mount(el, { K, x, rich, vi, slide }) {
      const H = x.hear, done = {}, miss = {}; let at = 0;
      const item = (h, i) => `<li data-i="${i}"><b class="h3-n">${i + 1}</b><img src="${h.image}" alt=""><div class="h3-o">${[..."ABC"].map((c, k) => `<div class="h3-c${done[i] && c === h.a ? " is-right" : (miss[i] || []).includes(c) ? " is-wrong" : ""}"><button type="button" class="h3-play" data-play="${k}" aria-label="Nghe câu ${c}">▶</button><button type="button" class="h3-pick" data-c="${c}"${done[i] || (miss[i] || []).includes(c) ? " disabled" : ""}>${c}</button>${done[i] ? `<span>${rich(h.o[k])}${vi(h.vi[k])}</span>` : ""}</div>`).join("")}</div><p class="fb${done[i] === 1 ? " is-ok" : ""}" aria-live="polite">${done[i] ? `${done[i] === 1 ? "Đúng rồi!" : `Đáp án: ${h.a}.`} ${h.why}` : (miss[i] || []).length ? "Chưa đúng. Nghe lại rồi thử nhé!" : ""}</p></li>`;
      const draw = () => { el.innerHTML = `<div class="h3">${slide ? pager(H.length, at) : ""}<ol class="h3-l">${(slide ? [H[at]] : H).map((h, j) => item(h, slide ? at : j)).join("")}</ol></div>`; };
      el.addEventListener("click", (e) => { const g = e.target.closest("[data-pg]"); if (g) { at = Math.max(0, Math.min(H.length - 1, at + +g.dataset.pg)); return draw(); }
        const li = e.target.closest("[data-i]"); if (!li) return; const i = +li.dataset.i, h = H[i], p = e.target.closest("[data-play]"), b = e.target.closest("[data-c]");
        if (p) return K.say(h.o[+p.dataset.play]); if (!b) return;
        if (b.dataset.c === h.a) done[i] = (miss[i] || []).length ? 2 : 1; else { (miss[i] ??= []).push(b.dataset.c); if (miss[i].length > 1) done[i] = 2; }
        draw(); if (done[i]) K.say(h.o["ABC".indexOf(h.a)]); });
      draw();
    } });

  /* test part 3: put the words in order */
  PcaYct.widget("compose", { zh: "写一写", vi: "Xếp từ thành câu (phần 3)", cls: "on-main", note: "Chạm các từ theo đúng thứ tự để thành câu. Chạm một từ ở dòng trên để bỏ ra.",
    mount(el, { K, x, rich, vi, zh, slide }) {
      const C = x.compose, seq = C.map(() => []), st = {}, seen = {}; let at = 0;
      const item = (c, i) => { const s = seq[i], ok = st[i] && st[i] !== "no";
        return `<li data-i="${i}"><b class="cp-n">${i + 1}</b><div class="cp-b"><p class="cp-line${ok ? " is-ok" : st[i] === "no" ? " is-no" : ""}">${s.length ? s.map((k) => `<button type="button" data-back="${k}"${ok ? " disabled" : ""}>${zh(c.tiles[k])}</button>`).join("") : ok ? `<span>${rich(st[i])}</span>` : "<span>Chạm từ bên dưới…</span>"}</p>
          <p class="cp-pool">${ok ? "" : c.tiles.map((t, k) => (s.includes(k) ? "" : `<button type="button" class="yk" data-take="${k}">${zh(t)}</button>`)).join("")}</p>
          <p class="fb${ok ? " is-ok" : ""}" aria-live="polite">${ok ? `${seen[i] ? "Đáp án:" : "Đúng rồi!"} <span>${rich(st[i])}</span> ${vi(c.vi)}${c.a.length > 1 ? ` <small>Cũng đúng: ${c.a.filter((a) => a !== st[i]).map((a) => rich(a)).join(" ")}</small>` : ""}` : st[i] === "no" ? `Chưa đúng. <button type="button" class="btn btn-m" data-reset>Làm lại</button> <button type="button" class="btn btn-m" data-show>Xem đáp án</button>` : ""}</p></div></li>`; };
      const draw = () => { el.innerHTML = `<div class="cp">${slide ? pager(C.length, at) : ""}<ol class="cp-l">${(slide ? [C[at]] : C).map((c, j) => item(c, slide ? at : j)).join("")}</ol></div>`; };
      el.addEventListener("click", (e) => { const g = e.target.closest("[data-pg]"); if (g) { at = Math.max(0, Math.min(C.length - 1, at + +g.dataset.pg)); return draw(); }
        const li = e.target.closest("[data-i]"); if (!li) return; const i = +li.dataset.i, c = C[i], s = seq[i], t = e.target.closest("[data-take]"), b = e.target.closest("[data-back]");
        if (t) s.push(+t.dataset.take); else if (b) { s.splice(s.indexOf(+b.dataset.back), 1); st[i] = ""; } else if (e.target.closest("[data-reset]")) { s.length = 0; st[i] = ""; } else if (e.target.closest("[data-show]")) { s.length = 0; seen[i] = 1; st[i] = c.a[0]; draw(); return K.say(c.a[0]); } else return;
        if (s.length === c.tiles.length) { const got = plain(s.map((k) => c.tiles[k]).join("")), hit = c.a.find((a) => plain(a) === got); st[i] = hit || "no"; if (hit) K.say(hit); }
        draw(); });
      draw();
    } });
})();
