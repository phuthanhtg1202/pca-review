/* YCT 6 Lesson 2, games of this unit: the frog pond (the landing and book page 18), the numbers on the paw prints (page 16),
   the sums (pages 14 and 16), the timetable (page 17). The test exercises are in _kit/yct-test.js. */
(() => {
  PcaYct.badge = '<svg class="lotus" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M24 42C9 42 3 36 3 33c6-3 12-3 21 3 9-6 15-6 21-3 0 3-6 9-21 9z"/><path class="c" d="M24 36C12 32 8 22 9 14c5 1 8 4 10 7 0-6 2-11 5-15 3 4 5 9 5 15 2-3 5-6 10-7 1 8-3 18-15 22z"/></svg>';
  const FROG = '<svg class="frog" viewBox="0 0 100 92" aria-hidden="true"><ellipse class="pad" cx="50" cy="76" rx="48" ry="14"/><path class="pad2" d="M50 76 88 67l5 7z"/><path class="fb1" d="M20 72C4 74 2 56 16 54c4-16 18-22 34-22s30 6 34 22c14 2 12 20-4 18-8 4-52 4-60 0z"/><circle class="fb1" cx="32" cy="24" r="13"/><circle class="fb1" cx="68" cy="24" r="13"/><circle fill="#fff" cx="32" cy="23" r="8"/><circle fill="#fff" cx="68" cy="23" r="8"/><circle class="eye" cx="33" cy="24" r="4"/><circle class="eye" cx="67" cy="24" r="4"/><path class="smile" d="M30 46c10 9 30 9 40 0"/><path class="leg" d="M18 74c4-8 12-8 14 0M68 74c2-8 10-8 14 0"/></svg>';

  /* the pond: the number of frogs changes, the chant changes with it */
  PcaYct.widget("frogs", { zh: "数青蛙", vi: "Thêm ếch, đọc tiếp", cls: "on-main", note: "Trò của sách: mỗi bạn đọc một câu, đọc xong thì thêm một con ếch. Đọc sai thì cả nhóm về một con. Nhóm nào có nhiều ếch nhất sau 3 phút thì thắng.",
    mount(el, { K, U, rich, vi, $ }) { const V = U.verses; let n = el.closest(".landing") ? 3 : 1, hide = false, left = 0, clock = 0;
      const time = () => `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
      const draw = () => { el.innerHTML = `<div class="fg"><div class="fg-p" role="img" aria-label="${n} con ếch">${Array.from({ length: 10 }, (_, i) => `<span class="${i < n ? "is-on" : ""}">${FROG}</span>`).join("")}</div>
        <div class="fg-c"><p class="fg-n"><button type="button" data-d="-1" aria-label="Bớt một con ếch"${n > 1 ? "" : " disabled"}>−</button><b>${n} con ếch</b><button type="button" data-d="1" aria-label="Thêm một con ếch"${n < 10 ? "" : " disabled"}>+</button></p>
          <p class="fg-v" aria-live="polite">${hide ? "<span>? miệng</span><span>? mắt, ? chân</span><span>扑通……</span>" : V[n - 1].map((l) => `<span>${rich(l)}</span>`).join("")}</p>${hide ? "" : vi(`${n} miệng, ${2 * n} mắt, ${4 * n} chân`)}
          <p class="fg-b"><button type="button" class="yk" data-hear>Nghe cả bài</button><button type="button" class="yk" data-hide>${hide ? "Xem lời" : "Che lời"}</button><button type="button" class="yk" data-time>${clock ? `Còn <span data-left>${time()}</span>` : left ? `Hết giờ: ${n} con!` : "Bấm giờ 3 phút"}</button></p></div></div>`; };
      const stop = () => { clearInterval(clock); clock = 0; };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset; let f = "";
        if (d.d) { n = Math.max(1, Math.min(10, n + +d.d)); f = `[data-d="${d.d}"]`; if (!hide && !clock) K.say(V[n - 1].map((l) => [l])); }
        else if ("hear" in d) return K.say(V[n - 1].map((l) => [l]));
        else if ("hide" in d) { hide = !hide; f = "[data-hide]"; }
        else if (clock) { stop(); left = 0; f = "[data-time]"; }
        else { left = 180; n = 1; f = "[data-time]"; clock = setInterval(() => { if (!el.isConnected) return stop(); left--; const t = $("[data-left]", el); if (left > 0) { if (t) t.textContent = time(); } else { stop(); left = 1; draw(); left = 0; } }, 1000); }
        draw(); const g = $(f, el); if (g && !g.disabled) g.focus({ preventScroll: true }); });
      draw(); } });

  /* Let's say: the paw prints; big numbers are cut into groups of four */
  PcaYct.widget("paws", { zh: "说一说", vi: "Dấu chân số", cls: "on-pale", note: "Đọc to từng số trước, rồi chạm vào dấu chân để xem và nghe. Mẹo: đếm từ phải sang, cứ bốn chữ số thì cắt một vạch; bên trái vạch là 万.",
    mount(el, { K, x, zh, vi, $ }) { const open = new Set();
      const cut = (n) => { const s = String(n); return s.length > 4 ? `${s.slice(0, -4)}<i>${s.slice(-4)}</i>` : s; };
      const draw = () => { el.innerHTML = `<div class="pw"><ol>${x.paws.map(([n, z, m], i) => `<li><button type="button" data-p="${i}" aria-expanded="${open.has(i)}"><span class="pw-t" aria-hidden="true"></span><b>${cut(n)}</b><span class="pw-z">${open.has(i) ? zh(z) + vi(m) : "<em>đọc thử</em>"}</span></button></li>`).join("")}</ol><p><button type="button" class="yk" data-all>${open.size === 12 ? "Úp lại hết" : "Mở hết"}</button></p></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if ("all" in b.dataset) { if (open.size === 12) open.clear(); else x.paws.forEach((_, i) => open.add(i)); draw(); $("[data-all]", el).focus({ preventScroll: true }); return; } const i = +b.dataset.p; open.add(i); draw(); K.say(x.paws[i][1]); $(`[data-p="${i}"]`, el).focus({ preventScroll: true }); });
      draw(); } });

  /* Let's calculate: one sum at a time; the long ones are worked out step by step */
  PcaYct.widget("sums", { zh: "算一算", vi: "Hỏi và đáp phép tính", cls: "on-main", note: "Bạn A đọc câu hỏi, bạn B tính rồi trả lời cả câu bằng tiếng Trung. Chọn đáp án để kiểm tra.",
    mount(el, { K, x, rich, shuffle, $ }) { const S = x.sums, st = S.map((s) => ({ o: shuffle([s.r, ...s.o]), bad: [], ok: false })); let at = 0;
      const draw = () => { const s = S[at], t = st[at], hole = t.ok ? s.r : "?";
        el.innerHTML = `<div class="sm${S.length > 1 ? "" : " is-one"}">${S.length > 1 ? `<ol class="sm-n">${S.map((_, i) => `<li><button type="button" data-at="${i}" aria-pressed="${i === at}" class="${st[i].ok ? "is-ok" : ""}">${i + 1}</button></li>`).join("")}</ol>` : ""}
          <div class="sm-d">${s.chain ? `<p class="sm-ch">${s.chain} = <b>${hole}</b></p>` : `<div class="sm-tree"><p>${s.parts.map((p) => `<span class="${p == null ? "is-hole" : ""}">${p ?? hole}</span>`).join("<i>+</i>")}</p><p><span class="is-sum${s.parts.includes(null) ? "" : " is-hole"}">${s.parts.includes(null) ? s.sum : hole}</span></p></div>`}</div>
          <div class="sm-t"><button type="button" class="sm-q" data-say2="q"><i>A</i>${rich(s.q)}</button>${t.ok ? `<button type="button" class="sm-q is-a" data-say2="a"><i>B</i>${s.steps ? s.steps.map((z) => `<span>${rich(z)}</span>`).join("") : rich(s.a)}</button>` : `<p class="sm-o">${t.o.map((o) => `<button type="button" class="yk${t.bad.includes(o) ? " is-wrong" : ""}" data-o="${o}"${t.bad.includes(o) ? " disabled" : ""}>${o}</button>`).join("")}</p>`}<p class="fb${t.ok ? " is-ok" : ""}" aria-live="polite">${t.ok ? "Đúng rồi!" : t.bad.length ? (s.steps ? "Chưa đúng. Tính bước đầu trước nhé." : "Chưa đúng. Tính lại nhé.") : ""}</p></div></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset, s = S[at], t = st[at]; let f = "[data-say2]";
        if (d.at) { at = +d.at; f = `[data-at="${at}"]`; } else if (d.say2) return K.say(d.say2 === "q" ? s.q : s.a); else if (+d.o === s.r) { t.ok = true; f = '[data-say2="a"]'; K.say(s.a); } else { t.bad.push(+d.o); f = "[data-o]:not([disabled])"; }
        draw(); const g = $(f, el); if (g) g.focus({ preventScroll: true }); });
      draw(); } });

  /* Let's plan: the timetable with your favourite subjects */
  PcaYct.widget("week", { zh: "排一排", vi: "Thời khóa biểu của em", cls: "on-pale", note: "Mỗi buổi chọn một môn em thích, rồi giới thiệu với bạn bên cạnh. Chạm vào ô để đổi môn. Thời khóa biểu được lưu trên máy này.",
    mount(el, { K, x, rich, zh, vi, $ }) { const { days, half, subjects } = x.week, v = K.store.get("week", Array(10).fill(-1)); let at = -1;
      const parts = (i) => [`${days[i % 5][0]}${half[i < 5 ? 0 : 1][0]}，`, `我想上${subjects[v[i]][0]}课。`];
      const draw = () => { const n = v.filter((s) => s >= 0).length; el.innerHTML = `<div class="wk"><table><thead><tr><td></td>${days.map(([z, m]) => `<th scope="col">${zh(z)}${vi(m)}</th>`).join("")}</tr></thead><tbody>${half.map(([z, m], h) => `<tr><th scope="row">${zh(z)}${vi(m)}</th>${days.map((_, d) => { const i = h * 5 + d; return `<td><button type="button" data-i="${i}" class="${v[i] < 0 ? "" : `is-s${v[i]}`}${i === at ? " is-at" : ""}" aria-label="${days[d][1]}, buổi ${m}">${v[i] < 0 ? "<em>chọn môn</em>" : zh(subjects[v[i]][0]) + vi(subjects[v[i]][1])}</button></td>`; }).join("")}</tr>`).join("")}</tbody></table>
        <p class="wk-s" aria-live="polite">${at >= 0 ? parts(at).map((p) => rich(p)).join("") : "Chạm vào một ô để bắt đầu."}</p><p class="wk-b"><button type="button" class="yk" data-hear${n ? "" : " disabled"}>Nghe cả tuần</button><button type="button" class="yk" data-clear${n ? "" : " disabled"}>Xếp lại từ đầu</button></p></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if ("hear" in b.dataset) return K.say(v.map((s, i) => [s, i]).filter(([s]) => s >= 0).flatMap(([, i]) => parts(i).map((p) => [p])));
        if ("clear" in b.dataset) { v.fill(-1); at = -1; K.store.set("week", v); draw(); return $("[data-i]", el).focus({ preventScroll: true }); }
        at = +b.dataset.i; v[at] = (v[at] + 1) % subjects.length; K.store.set("week", v); draw(); K.say(parts(at).map((p) => [p])); $(`[data-i="${at}"]`, el).focus({ preventScroll: true }); });
      draw(); } });
})();
