/* YCT 4 Lesson 4, the game of this unit: Doctor Rooster's waiting room. Call each forest patient in, choose the right line; the last one is the fox. */
(() => {
  PcaYct.badge = '<svg class="therm" viewBox="0 0 48 48" aria-hidden="true"><rect class="o" x="19" y="4" width="10" height="30" rx="5"/><circle class="o" cx="24" cy="37" r="8"/><rect class="c" x="22" y="14" width="4" height="22" rx="2"/><circle class="c" cx="24" cy="37" r="5"/></svg>';
  PcaYct.widget("rooster", { zh: "你哪儿不舒服？", vi: "Phòng chờ của Bác sĩ Gà Trống", cls: "on-pale", note: "Chạm một bạn đang xếp hàng để mời vào khám, rồi chọn câu đúng. Bạn cuối cùng là ai nhỉ?",
    mount(el, { K, U, esc, rich, vi, src, shuffle, line, talk, fit }) { const P = U.clinic, done = P.map(() => false); let at = -1, opts = [], miss = false, run = false;
      const said = (L) => `<ol class="yb rq-talk">${L.map((l, j) => line(l, j)).join("")}</ol>`;
      const draw = () => { const p = P[at], n = done.filter(Boolean).length;
        el.innerHTML = `<div class="rq${run ? " is-run" : ""}"><div class="rq-room"><figure class="rq-doc"><img src="${src("p-rooster")}" alt="Bác sĩ Gà Trống ngồi ở bàn khám"></figure>
          <div class="rq-desk" aria-live="polite">${!p ? `<p class="rq-hi">${n === P.length ? `Hết giờ khám rồi! <button type="button" class="yk" data-again>Mở cửa lại</button>` : "Mời bạn tiếp theo vào khám!"}</p>` : `<p class="rq-who"><img src="${src(p.pic)}" alt="">${esc(p.vi)}</p>${said([...p.first, ...(done[at] ? [p.a, ...(p.after || [])] : [])])}${done[at] ? "" : `<p class="rq-q">${esc(p.q)}</p><div class="rq-opts">${opts.map((t) => `<button type="button" class="yk" data-o="${esc(t)}">${rich(t)}</button>`).join("")}</div><p class="fb">${miss ? "Chưa đúng. Nhớ lại truyện rồi thử nhé!" : ""}</p>`}`}</div></div>
          <ol class="rq-line" aria-label="Hàng chờ khám">${P.map((q, i) => `<li><button type="button" data-p="${i}" aria-pressed="${i === at}"${done[i] ? ' class="is-done"' : ""}><img src="${src(q.pic)}" alt=""><span>${esc(q.vi)}</span>${done[i] ? PcaYct.badge : ""}</button></li>`).join("")}</ol><p class="rq-count">Đã khám ${n}/${P.length} bạn</p></div>`; fit(); };
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-again]")) { done.fill(false); at = -1; run = false; draw(); return; }
        const q = e.target.closest("[data-p]"); if (q) { at = +q.dataset.p; miss = false; run = false; const p = P[at]; opts = shuffle([p.a[1], ...p.o]); draw(); if (done[at]) K.say(talk([...p.first, p.a, ...(p.after || [])])); else if (p.first.length) K.say(talk(p.first)); return; }
        const b = e.target.closest("[data-o]"); if (!b || at < 0) return; const p = P[at];
        if (b.dataset.o !== p.a[1]) { miss = true; b.disabled = true; b.classList.add("is-wrong"); el.querySelector(".fb").textContent = "Chưa đúng. Nhớ lại truyện rồi thử nhé!"; return; }
        done[at] = true; run = p.who === "huli"; draw(); K.say(talk([p.a, ...(p.after || [])]));
      });
      draw();
    } });
})();
