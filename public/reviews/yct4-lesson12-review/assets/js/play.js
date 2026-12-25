/* YCT 4 Lesson 12, games of this unit: the four folders (book page 58), the drawers with clapped words and the lanterns of opposites (page 59), the look back at eleven lessons, and the certificate */
(() => {
  PcaYct.badge = '<svg class="knob" viewBox="0 0 48 48" aria-hidden="true"><circle class="o" cx="24" cy="24" r="19"/><circle class="c" cx="24" cy="24" r="8"/></svg>';
  const CLAP = '<span class="clap" aria-label="vỗ tay">👏</span>';
  /* page 58: one picture at a time, put it in the right folder; x.sort says which folders this part uses */
  PcaYct.widget("folders", { zh: "分一分", vi: "Bỏ hình vào ngăn hồ sơ", cls: "on-pale", note: "Nhìn hình, nói to từ đó, rồi chạm vào ngăn hồ sơ đúng.",
    mount(el, { K, U, x, rich, src, shuffle, esc }) { const F = U.folders.filter((f) => (x.sort || U.folders.map((g) => g[0])).includes(f[0])), keys = F.map((f) => f[0]);
      let deck, got, msg, hint;
      const start = () => { deck = shuffle(U.pics.filter((p) => keys.includes(p[3]))); got = Object.fromEntries(keys.map((k) => [k, []])); hint = false; msg = "Từ này là gì? Nói to rồi chọn ngăn."; draw(); };
      const draw = () => { const p = deck[0], n = U.pics.filter((q) => keys.includes(q[3])).length, done = n - deck.length;
        el.innerHTML = `<div class="fo"><div class="fo-card">${p ? `<img src="${src(p[2])}" alt="${esc(p[1])}"><p class="fo-w">${hint ? `${rich(p[0])}<span class="vi">${esc(p[1])}</span>` : "?"}</p>${hint ? "" : '<button type="button" class="yk" data-hint>Gợi ý</button>'}` : `<p class="fo-end">Xong! Cả ${n} hình đã vào đúng ngăn.</p><button type="button" class="btn btn-a yk" data-new>Chơi lại</button>`}<p class="fo-n">${done} / ${n}</p></div>
          <ol class="fo-f n${F.length}">${F.map(([k, z, v]) => `<li><button type="button" data-f="${k}"><span class="fo-tab">${rich(z)}<small>${esc(v)}</small></span><span class="fo-in">${got[k].map((w) => `<i lang="zh-CN">${esc(w)}</i>`).join("")}</span></button></li>`).join("")}</ol><p class="fo-msg" aria-live="polite">${msg}</p></div>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-new]")) { start(); return; } const p = deck[0];
        if (e.target.closest("[data-hint]")) { hint = true; draw(); K.say(p[0]); return; }
        const b = e.target.closest("[data-f]"); if (!b || !p) return; const k = b.dataset.f, f = U.folders.find((g) => g[0] === k);
        if (k !== p[3]) { msg = `${f[2]}? Chưa đúng. Thử ngăn khác nhé!`; draw(); return; }
        got[k].push(p[0]); deck.shift(); hint = false; msg = `${rich(p[0])} ${esc(p[1])}: ngăn ${esc(f[2])}. Đúng rồi!`; draw(); K.say(p[0]); const g = el.querySelector(`[data-f="${k}"]`); if (g) g.focus({ preventScroll: true }); });
      start();
    } });
  /* page 59: open a drawer, read the sentences with a clap where the word goes, guess the word */
  PcaYct.widget("drawers", { zh: "拍手猜词", vi: "Vỗ tay đoán từ", cls: "on-main", note: "Chạm một ngăn kéo. Đọc câu, chỗ vỗ tay là từ bị giấu. Cần thì mở thêm gợi ý.",
    mount(el, { K, U, rich, esc, shuffle, slide }) { const D = U.drawers, open = new Set(slide ? [] : K.store.get("drawers", [])); let cur = -1, shown = 1, opts = [], miss = new Set(), msg = "";
      const gap = (s, a) => (a ? rich(s.replace("___", a)) : rich(s.replace("___", "⟦⟧")).replace("⟦⟧", CLAP));
      const pick = (i) => { cur = i; shown = 1; miss = new Set(); msg = ""; opts = shuffle([D[i].zh, ...D[i].o]); draw(); };
      const draw = () => { const d = D[cur];
        el.innerHTML = `<div class="dr"><div class="dr-box"><div class="dr-top"><i></i><i></i><i></i></div><ol class="dr-g">${D.map((x, i) => `<li>${x ? `<button type="button" data-d="${i}" class="${open.has(i) ? "is-open" : ""}${i === cur ? " is-now" : ""}" aria-label="${open.has(i) ? esc(x.zh) : `Ngăn kéo ${i + 1}`}">${open.has(i) ? rich(x.zh) : "<b></b>"}</button>` : '<span class="dr-empty"><b></b></span>'}</li>`).join("")}</ol></div>
          <div class="dr-p">${!d ? `<p class="dr-hi">Mở được ${open.size} trên 14 ngăn.</p><p>Chọn một ngăn kéo để bắt đầu.</p>` : `<ol class="dr-c">${d.clues.slice(0, shown).map(([s, v]) => `<li><p>${gap(s, open.has(cur) && msg.startsWith("Đúng") ? d.zh : "")}</p>${open.has(cur) && msg.startsWith("Đúng") ? `<span class="vi">${esc(v)}</span>` : ""}</li>`).join("")}${shown > 2 ? `<li class="dr-m">Nghĩa của từ: <b>${esc(d.vi)}</b></li>` : ""}</ol>
            ${msg.startsWith("Đúng") ? "" : `${shown < 3 ? `<button type="button" class="yk" data-more>${shown < 2 ? "Câu thứ hai" : "Xem nghĩa"}</button>` : ""}<div class="dr-o">${opts.map((o) => `<button type="button" class="yk${miss.has(o) ? " is-wrong" : ""}" data-o="${esc(o)}"${miss.has(o) ? " disabled" : ""}>${rich(o)}</button>`).join("")}</div>`}<p class="dr-msg" aria-live="polite">${msg}</p>`}</div></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-d]"); if (b) { pick(+b.dataset.d); return; }
        if (e.target.closest("[data-more]")) { shown++; draw(); return; }
        const o = e.target.closest("[data-o]"); if (!o || cur < 0) return; const d = D[cur];
        if (o.dataset.o !== d.zh) { miss.add(o.dataset.o); msg = "Chưa đúng. Đọc lại câu, hoặc mở thêm gợi ý nhé!"; if (shown < 2) shown = 2; draw(); return; }
        open.add(cur); if (!slide) K.store.set("drawers", [...open]); shown = Math.max(shown, 2); msg = `Đúng rồi! Từ bị giấu là ${rich(d.zh)}: ${esc(d.vi)}.${open.size === 14 ? " Bạn mở được cả mười bốn ngăn!" : ""}`; draw();
        K.say([[d.zh], ...d.clues.map(([s]) => [s.replace("___", d.zh)])]); const n = el.querySelector(`[data-d="${cur}"]`); if (n) n.focus({ preventScroll: true }); });
      draw();
    } });
  /* page 59: tap a word on top, then the lantern with the opposite word; 远 and 近 are joined already, as in the book */
  PcaYct.widget("lanterns", { zh: "反义词", vi: "Nối đèn lồng trái nghĩa", cls: "on-deep", note: "Chạm một chữ ở trên, rồi chạm chiếc đèn lồng có chữ ngược nghĩa. 远 và 近 đã nối sẵn làm mẫu.",
    mount(el, { K, U, rich, esc, shuffle }) { const T = U.tops; let L, done, sel, msg, bad;
      const start = (mix) => { L = mix ? shuffle(U.lanterns) : U.lanterns.slice(); done = new Set(["远"]); sel = null; bad = null; msg = "Chọn một chữ ở trên."; draw(); };
      const draw = () => { el.innerHTML = `<div class="ln"><ol class="ln-t">${T.map(([z, v]) => `<li><button type="button" data-t="${z}" class="${done.has(z) ? "is-done" : ""}${sel === z ? " is-sel" : ""}" aria-pressed="${sel === z}">${rich(z)}<small>${esc(v)}</small></button></li>`).join("")}</ol>
        <ol class="ln-l">${L.map(([z, v, p]) => `<li><button type="button" data-l="${z}" class="${done.has(p) ? "is-lit" : ""}${bad === z ? " is-bad" : ""}"><span class="ln-b">${rich(z)}</span><small>${done.has(p) ? esc(v) : ""}</small></button></li>`).join("")}</ol>
        <p class="ln-msg" aria-live="polite">${msg}</p>${done.size === T.length ? '<button type="button" class="btn btn-a yk" data-new>Chơi lại, đèn lồng đổi chỗ</button>' : ""}</div>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-new]")) { start(true); return; }
        const t = e.target.closest("[data-t]"); if (t) { const z = t.dataset.t; if (done.has(z)) { const p = U.lanterns.find((x) => x[2] === z); K.say(`${z}，${p[0]}`); return; } sel = z; bad = null; msg = `${rich(z)}: ${esc(T.find((x) => x[0] === z)[1])}. Chữ ngược nghĩa ở chiếc đèn lồng nào?`; draw(); K.say(z); return; }
        const l = e.target.closest("[data-l]"); if (!l) return; const p = U.lanterns.find((x) => x[0] === l.dataset.l);
        if (done.has(p[2])) { K.say(`${p[2]}，${p[0]}`); return; }
        if (!sel) { msg = "Chọn một chữ ở trên trước đã."; draw(); return; }
        if (p[2] !== sel) { bad = p[0]; msg = `${rich(p[0])} không ngược nghĩa với ${rich(sel)}. Thử đèn khác nhé!`; draw(); return; }
        done.add(sel); const top = T.find((x) => x[0] === sel); msg = `${rich(sel)} ${esc(top[1])}, ${rich(p[0])} ${esc(p[1])}. Đúng rồi!${done.size === T.length ? " Cả mười chiếc đèn lồng đã sáng!" : ""}`; sel = null; bad = null; draw(); K.say(`${top[0]}，${p[0]}`); });
      start(false);
    } });
  PcaYct.widget("lookback", { zh: "十一课", vi: "Mười một bài đã học", cls: "on-pale", note: "Chạm một câu để nghe. Nhớ được thì đánh dấu, quên thì mở lại bài đó.",
    mount(el, { K, U, rich, slide }) { const L = U.lookback, ok = new Set(slide ? [] : K.store.get("lookback", []));
      const draw = () => { el.innerHTML = `<div class="lk"><ol>${L.map(([z, v, u], i) => `<li class="${ok.has(i) ? "is-ok" : ""}"><button type="button" class="lk-z" data-say="${z}">${rich(z)}</button><span>${v}</span><div><button type="button" class="yk" data-k="${i}" aria-pressed="${ok.has(i)}">${ok.has(i) ? "Nhớ rồi ✓" : "Tớ nhớ!"}</button>${slide ? "" : `<a href="${u ? `../${u}/index.html` : "../../index.html#yct4"}">Mở lại</a>`}</div></li>`).join("")}</ol><p aria-live="polite">${ok.size === L.length ? "Bạn nhớ cả mười một bài!" : `Bạn nhớ ${ok.size} trên ${L.length} bài.`}</p></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (!b) return; const i = +b.dataset.k; ok.has(i) ? ok.delete(i) : ok.add(i); if (!slide) K.store.set("lookback", [...ok]); draw(); el.querySelector(`[data-k="${i}"]`).focus({ preventScroll: true }); });
      draw();
    } });
  PcaYct.widget("award", { zh: "你真棒！", vi: "Giấy khen YCT 4", cls: "on-white", note: "Điền tên rồi bấm In. Nhờ thầy cô ký vào giấy khen.",
    mount(el, { K, slide, rich, src, esc }) { const v = slide ? "" : K.store.get("award", ""); el.innerHTML = `<div class="aw"><div class="aw-c"><img src="${src("award")}" alt=""><div>${rich("你真棒！")}<h4>Giấy khen</h4><p>Khen bạn</p><input type="text" maxlength="40" value="${esc(v)}" aria-label="Tên của bạn" placeholder="Tên của bạn"><p>đã học xong 12 bài của sách YCT 4.</p><p class="aw-s"><span>Ngày</span><span>Thầy cô ký tên</span></p></div></div>${slide ? "" : '<button type="button" class="btn btn-a yk" data-print>In giấy khen</button>'}</div>`;
      el.addEventListener("input", (e) => { if (!slide) K.store.set("award", e.target.value); });
      el.addEventListener("click", (e) => { if (!e.target.closest("[data-print]")) return; document.body.classList.add("print-award"); addEventListener("afterprint", () => document.body.classList.remove("print-award"), { once: true }); print(); });
    } });
})();
