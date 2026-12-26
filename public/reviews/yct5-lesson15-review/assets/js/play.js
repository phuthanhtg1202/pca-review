/* YCT 5 Lesson 15, games of this unit: the four tents (book page 115, activity 1), the word basket (page 115, activity 2), the merry-go-round circle game (page 117, activity 5), the look back at fourteen lessons, and the certificate */
(() => {
  PcaYct.badge = '<svg class="tkt" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M6 12h36v8a4 4 0 0 0 0 8v8H6v-8a4 4 0 0 0 0-8z"/><circle class="c" cx="24" cy="24" r="6"/></svg>';
  /* page 115, activity 1: one ticket at a time, carry it into the right tent */
  PcaYct.widget("tents", { zh: "分一分", vi: "Mang từ vào đúng lều", cls: "on-pale", note: "Nhìn hình trên tấm vé, đọc to từ đó, rồi chạm vào chiếc lều đúng.",
    mount(el, { K, U, rich, src, shuffle, esc }) { const T = U.tents, all = U.pics.length;
      let deck, got, msg, hint;
      const start = () => { deck = shuffle(U.pics.slice()); got = Object.fromEntries(T.map((t) => [t[0], []])); hint = false; msg = "Từ này là gì? Đọc to rồi chọn lều."; draw(); };
      const draw = () => { const p = deck[0], done = all - deck.length;
        el.innerHTML = `<div class="tn"><div class="tn-card">${p ? `<img src="${src(p[2])}" alt="${esc(p[1])}"><p class="tn-w">${hint ? `${rich(p[0])}<span class="vi">${esc(p[1])}</span>` : "?"}</p>${hint ? "" : '<button type="button" class="yk" data-hint>Gợi ý</button>'}` : `<p class="tn-end">Xong! Cả ${all} từ đã vào đúng lều.</p><button type="button" class="btn btn-a yk" data-new>Chơi lại</button>`}<p class="tn-n">${done} / ${all}</p></div>
          <ol class="tn-t">${T.map(([k, z, v], i) => `<li style="--i:${i}"><button type="button" data-t="${k}"><span class="tn-roof" aria-hidden="true"></span><span class="tn-name">${rich(z)}<small>${esc(v)}</small></span><span class="tn-in">${got[k].map((w) => `<i lang="zh-CN">${esc(w)}</i>`).join("")}</span></button></li>`).join("")}</ol><p class="tn-msg" aria-live="polite">${msg}</p></div>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-new]")) { start(); return; } const p = deck[0];
        if (e.target.closest("[data-hint]")) { hint = true; draw(); K.say(p[0]); return; }
        const b = e.target.closest("[data-t]"); if (!b || !p) return; const k = b.dataset.t, t = T.find((x) => x[0] === k);
        if (k !== p[3]) { msg = `Lều “${esc(t[2])}”? Chưa đúng. Thử lều khác nhé!`; draw(); return; }
        got[k].push(p[0]); deck.shift(); hint = false; msg = `${rich(p[0])} ${esc(p[1])}: lều ${rich(t[1])}. Đúng rồi!`; draw(); K.say(p[0]); const g = el.querySelector(`[data-t="${k}"]`); if (g) g.focus({ preventScroll: true }); });
      start();
    } });
  /* page 115, activity 2: choose a sentence, then take the right word out of the basket; each word is used once */
  PcaYct.widget("basket", { zh: "词语篮", vi: "Lấy từ trong giỏ điền vào câu", cls: "on-main", note: "Chạm một câu, rồi lấy từ đúng trong giỏ. Mỗi từ dùng một lần.",
    mount(el, { K, U, rich, esc }) { const B = U.basket, word = (l) => B.words.find((x) => x[0] === l)[1]; let done, cur, msg, bad;
      const start = () => { done = new Set(); cur = 0; bad = ""; msg = "Câu 1 cần từ nào?"; draw(); };
      const draw = () => { el.innerHTML = `<div class="bk"><ol class="bk-s">${B.lines.map(([s, a, v], i) => { const ok = done.has(i), g = rich(s.replace("___", ok ? `⟦${word(a)}⟧` : "⟦⟧")).replace(/⟦(.*?)⟧/, (_, y) => `<span class="bk-gap${ok ? " is-in" : ""}">${y || "?"}</span>`);
          return `<li><button type="button" data-s="${i}" class="${ok ? "is-done" : ""}${i === cur ? " is-now" : ""}" aria-pressed="${i === cur}"><b>${i + 1}</b><span>${g}${ok ? `<small class="vi">${esc(v)}</small>` : ""}</span></button></li>`; }).join("")}</ol>
        <div class="bk-b"><div class="bk-bow" aria-hidden="true"></div><ul class="bk-w">${B.words.map(([l, z]) => { const used = B.lines.some(([, a], i) => a === l && done.has(i)); return `<li><button type="button" data-w="${l}" class="${used ? "is-used" : ""}${bad === l ? " is-bad" : ""}"${used ? " disabled" : ""}><b>${l}</b>${rich(z)}</button></li>`; }).join("")}</ul><div class="bk-body" aria-hidden="true"></div>
        <p class="bk-msg" aria-live="polite">${msg}</p>${done.size === B.lines.length ? '<button type="button" class="btn btn-a yk" data-new>Làm lại</button>' : ""}</div></div>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-new]")) { start(); return; }
        const s = e.target.closest("[data-s]"); if (s) { const i = +s.dataset.s; if (done.has(i)) { K.say(B.lines[i][0].replace("___", word(B.lines[i][1]))); return; } cur = i; bad = ""; msg = `Câu ${i + 1} cần từ nào?`; draw(); return; }
        const b = e.target.closest("[data-w]"); if (!b || cur < 0) return; const l = b.dataset.w, [t, a] = B.lines[cur];
        if (l !== a) { bad = l; msg = `${rich(word(l))} chưa hợp với câu ${cur + 1}. Đọc lại câu rồi thử từ khác nhé!`; draw(); return; }
        done.add(cur); bad = ""; const full = t.replace("___", word(a)), was = cur; cur = B.lines.findIndex((_, i) => !done.has(i));
        msg = `Đúng rồi! Câu ${was + 1} dùng ${rich(word(a))}.${cur < 0 ? " Giỏ đã hết từ!" : ""}`; draw(); K.say(full); });
      start();
    } });
  /* page 117, activity 5: four seats of a merry-go-round; A says a name, B 去 + a place, C what to do, D the whole sentence */
  PcaYct.widget("circle", { zh: "玩一玩", vi: "Vòng đu quay ghép câu", cls: "on-deep", note: "Bạn A nói tên, bạn B nói 去 + nơi chốn, bạn C nói việc làm, bạn D nói cả câu. Bấm Quay để đu quay chọn giúp, rồi cả lớp đọc to.",
    mount(el, { K, U, rich, esc, slide }) { const C = U.circle, pick = (L, not) => { let i; do i = Math.floor(Math.random() * L.length); while (L.length > 1 && i === not); return i; };
      let v, step, ex = 0, turn = 0;
      const sentence = () => `${C.who[v[0]][0]}去${C.where[v[1]][0]}${C.what[v[2]][0]}。`, vi = () => `${C.who[v[0]][1]} đi ${C.where[v[1]][1]} ${C.what[v[2]][1]}.`;
      const part = (k) => (k === 0 ? C.who[v[0]][0] : k === 1 ? `去${C.where[v[1]][0]}` : k === 2 ? C.what[v[2]][0] : sentence());
      const book = () => { v = C.ex[ex % C.ex.length].slice(); ex++; step = 4; draw(); K.say([[part(0)], [part(1)], [part(2)], [sentence()]]); };
      const draw = () => { el.innerHTML = `<div class="cr"><div class="cr-ring" style="--turn:${turn}"><div class="cr-top" aria-hidden="true"></div><ol class="cr-seats">${["A", "B", "C", "D"].map((s, k) => `<li class="cr-s${k < step ? " is-said" : ""}${k === step ? " is-now" : ""}" style="--k:${k}"><span class="cr-who">${s}</span><span class="cr-b">${k < step ? rich(part(k)) : k === step ? "…" : ""}</span></li>`).join("")}</ol></div>
        <div class="cr-p"><p class="cr-say">${step > 3 ? rich(sentence()) : step ? rich(Array.from({ length: step }, (_, k) => part(k)).join("")) : "…"}</p><p class="cr-vi">${step > 3 ? esc(vi()) : `Đến lượt bạn ${"ABCD"[step]}.`}</p>
          <div class="cr-go">${step > 3 ? '<button type="button" class="btn btn-a yk" data-again>Vòng mới</button>' : `<button type="button" class="btn btn-a yk" data-spin>Quay! Bạn ${"ABCD"[step]}</button>`}<button type="button" class="yk" data-book>Câu mẫu của sách</button>${step > 3 ? '<button type="button" class="yk" data-hear>Nghe cả câu</button>' : ""}</div></div></div>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-book]")) { book(); return; }
        if (e.target.closest("[data-again]")) { v = [0, 0, 0]; step = 0; draw(); return; }
        if (e.target.closest("[data-hear]")) { K.say(sentence()); return; }
        if (!e.target.closest("[data-spin]")) return;
        if (step < 3) v[step] = pick(step === 0 ? C.who : step === 1 ? C.where : C.what, step ? -1 : v[0]);
        const k = step; step++; turn++; draw(); K.say(part(k)); const n = el.querySelector("[data-spin], [data-again]"); if (n) n.focus({ preventScroll: true }); });
      v = [0, 0, 0]; step = 0; if (slide) book(); else draw();
    } });
  PcaYct.widget("lookback", { zh: "十四课", vi: "Mười bốn bài đã học", cls: "on-pale", note: "Chạm một câu để nghe. Nhớ được thì đánh dấu, quên thì mở lại bài đó.",
    mount(el, { K, U, rich, slide }) { const L = U.lookback, ok = new Set(slide ? [] : K.store.get("lookback", []));
      const draw = () => { el.innerHTML = `<div class="lk"><ol>${L.map(([z, v, u], i) => `<li class="${ok.has(i) ? "is-ok" : ""}"><button type="button" class="lk-z" data-say="${z}">${rich(z)}</button><span>${v}</span><div><button type="button" class="yk" data-k="${i}" aria-pressed="${ok.has(i)}">${ok.has(i) ? "Nhớ rồi ✓" : "Tớ nhớ!"}</button>${slide ? "" : `<a href="${u ? `../${u}/index.html` : "../../index.html#yct5"}">Mở lại</a>`}</div></li>`).join("")}</ol><p aria-live="polite">${ok.size === L.length ? "Bạn nhớ cả mười bốn bài!" : `Bạn nhớ ${ok.size} trên ${L.length} bài.`}</p></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (!b) return; const i = +b.dataset.k; ok.has(i) ? ok.delete(i) : ok.add(i); if (!slide) K.store.set("lookback", [...ok]); draw(); el.querySelector(`[data-k="${i}"]`).focus({ preventScroll: true }); });
      draw();
    } });
  PcaYct.widget("award", { zh: "你真棒！", vi: "Giấy khen YCT 5", cls: "on-white", note: "Điền tên rồi bấm In. Nhờ thầy cô ký vào giấy khen.",
    mount(el, { K, slide, rich, src, esc }) { const v = slide ? "" : K.store.get("award", ""); el.innerHTML = `<div class="aw"><div class="aw-c"><img src="${src("award")}" alt=""><div>${rich("你真棒！")}<h4>Giấy khen</h4><p>Khen bạn</p><input type="text" maxlength="40" value="${esc(v)}" aria-label="Tên của bạn" placeholder="Tên của bạn"><p>đã học xong 15 bài của sách YCT 5.</p><p class="aw-s"><span>Ngày</span><span>Thầy cô ký tên</span></p></div></div>${slide ? "" : '<button type="button" class="btn btn-a yk" data-print>In giấy khen</button>'}</div>`;
      el.addEventListener("input", (e) => { if (!slide) K.store.set("award", e.target.value); });
      el.addEventListener("click", (e) => { if (!e.target.closest("[data-print]")) return; document.body.classList.add("print-award"); addEventListener("afterprint", () => document.body.classList.remove("print-award"), { once: true }); print(); });
    } });
})();
