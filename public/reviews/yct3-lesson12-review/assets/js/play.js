/* YCT 3 Lesson 12, games of this unit: the four folders (book page 58), the drawer chest of twelve words (page 59), the eight differences in the picnic diary (page 60),
   the look back at eleven lessons and the certificate. One mount for the review page and the class screen. */
(() => {
  PcaYct.badge = '<svg class="leaf" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M24 4l5.6 12.4 13.4 1.5-10 9.1 2.8 13.2L24 33.4 12.2 40.2 15 27 5 17.9l13.4-1.5z"/><circle class="c" cx="24" cy="24" r="4.5"/></svg>';

  /* page 58: one picture at a time, put it in the right folder */
  PcaYct.widget("sort", { zh: "分一分", vi: "Xếp hình vào bốn ngăn", cls: "on-pale", note: "Chạm hình để nghe từ, rồi chạm đúng ngăn. Xếp đủ 18 hình nhé!",
    mount(el, { K, U, rich, src, shuffle }) { const S = U.sort, F = S.folders; let order, got, msg, bad;
      const start = () => { order = shuffle(S.items.map((_, i) => i)); got = []; bad = ""; msg = "Hình này là gì? Xếp vào ngăn nào?"; draw(); };
      const draw = () => { const cur = S.items[order[0]], done = !order.length;
        el.innerHTML = `<div class="so"><div class="so-card">${done ? `<p class="so-done">Xếp xong cả 18 hình! ${rich("你真棒！")}</p><button type="button" class="btn btn-a yk" data-new>Xếp lại</button>` : `<button type="button" class="so-pic${bad ? " is-bad" : ""}" data-hear aria-label="Nghe: ${cur[1]}"><img src="${src(cur[2])}" alt=""><span>${rich(cur[0])}</span></button><p aria-live="polite">${msg}</p><p class="so-n">${got.length} / ${S.items.length}</p>`}</div>
          <ol class="so-f">${F.map(([k, v, z]) => { const mine = got.filter((i) => S.items[i][3] === k); return `<li><button type="button" class="so-dir" data-f="${k}"${done ? " disabled" : ""}><b>${K.esc(v)}</b><span lang="zh-CN">${z}</span></button><ul>${mine.map((i) => `<li><img src="${src(S.items[i][2])}" alt="${S.items[i][1]}"></li>`).join("")}</ul></li>`; }).join("")}</ol></div>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-new]")) { start(); return; }
        if (e.target.closest("[data-hear]")) { K.say(S.items[order[0]][0]); return; }
        const b = e.target.closest("[data-f]"); if (!b || !order.length) return; const cur = S.items[order[0]], f = F.find((x) => x[0] === cur[3]);
        if (b.dataset.f !== cur[3]) { bad = "1"; msg = `Chưa đúng. ${rich(cur[0])} là ${cur[1]}. Thử ngăn khác nhé!`; draw(); K.say(cur[0]); return; }
        got.push(order.shift()); bad = ""; msg = `Đúng rồi! ${rich(cur[0])} vào ngăn ${f[1]}.`; draw(); K.say(cur[0]); });
      start();
    } });

  /* page 59: twelve drawers, a sentence of the book with a clap where the word was */
  const CLAP = "👏";
  PcaYct.widget("drawers", { zh: "十二个抽屉", vi: "Tủ mười hai ngăn kéo", cls: "on-main", note: "Mở một ngăn kéo. Câu trong sách vỗ tay ở chỗ thiếu từ. Từ nào nằm trong ngăn kéo?",
    mount(el, { K, U, rich, shuffle }) { const D = U.drawers, open = new Set(); let cur = -1, opts = [], msg = "Chạm một ngăn kéo để mở.", miss = false;
      const pick = (i) => { cur = i; miss = false; opts = shuffle([i, ...shuffle(D.map((_, j) => j).filter((j) => j !== i)).slice(0, 2)]); msg = "Nghe câu có tiếng vỗ tay. Từ nào đây?"; draw(); };
      const said = (i) => D[i][1].replace("___", D[i][0]);
      const draw = () => { const d = D[cur];
        el.innerHTML = `<div class="dr"><ol class="dr-chest">${D.map(([z], i) => `<li><button type="button" data-d="${i}" class="${open.has(i) ? "is-open" : ""}${i === cur ? " is-now" : ""}" aria-label="Ngăn kéo ${i + 1}${open.has(i) ? `: ${z}` : ""}"><i class="ring" aria-hidden="true"></i><span class="dr-label">${open.has(i) ? rich(z) : i + 1}</span></button></li>`).join("")}</ol>
          <div class="dr-s">${cur < 0 ? `<p aria-live="polite">${msg}</p>` : `<p class="dr-line">${open.has(cur) ? rich(said(cur)) : rich(d[1].replace("___", "⟦⟧")).replace("⟦⟧", `<span class="clap" aria-label="vỗ tay">${CLAP}</span>`)}</p><p class="dr-vi">${open.has(cur) ? `${d[2]} <small>(Bài ${d[3]})</small>` : ""}</p>
            <div class="dr-o">${opts.map((j) => `<button type="button" class="yk" data-o="${j}"${open.has(cur) ? " disabled" : ""}>${rich(D[j][0])}</button>`).join("")}</div><p aria-live="polite">${msg}</p>`}
            <p class="dr-n">Đã mở ${open.size} / ${D.length} ngăn kéo</p></div></div>`; };
      el.addEventListener("click", (e) => { const d = e.target.closest("[data-d]"); if (d) { pick(+d.dataset.d); if (open.has(cur)) { msg = "Ngăn này mở rồi. Nghe lại câu nhé!"; draw(); K.say(said(cur)); } return; }
        const o = e.target.closest("[data-o]"); if (!o || cur < 0 || open.has(cur)) return; const j = +o.dataset.o;
        if (j !== cur) { msg = miss ? `Từ đó là ${rich(D[cur][0])}.` : "Chưa đúng. Đọc lại câu rồi thử nhé!"; if (miss) open.add(cur); miss = true; draw(); if (open.has(cur)) K.say(said(cur)); return; }
        open.add(cur); msg = open.size === D.length ? "Mở hết mười hai ngăn kéo rồi! <b>你真棒！</b>" : "Đúng rồi! Mở ngăn khác nhé."; draw(); K.say(said(cur)); });
      draw();
    } });

  /* page 60: two diary pages of the same picnic; which page does the sentence tell? */
  PcaYct.widget("diff", { zh: "找不同", vi: "Tìm tám chỗ khác nhau", cls: "on-pale", note: "Nhìn hai trang nhật ký. Nghe câu, rồi chọn tranh 一 hay tranh 二.",
    mount(el, { K, U, rich, src, shuffle }) { const P = U.diff; let order, side, found, msg, last;
      const start = () => { order = shuffle(P.map((_, i) => i)); side = order.map(() => Math.round(Math.random())); found = []; last = null; msg = "Bấm Nghe câu để bắt đầu."; draw(); };
      const now = () => [order[found.length], side[found.length]];
      const draw = () => { const done = found.length === P.length, [i, s] = done ? [] : now();
        el.innerHTML = `<div class="df"><div class="df-pics">${["diary-1", "diary-2"].map((p, k) => `<figure><img src="${src(p)}" alt="Trang nhật ký ${k + 1}"><figcaption lang="zh-CN">${"一二"[k]}</figcaption></figure>`).join("")}</div>
          <div class="df-s">${done ? `<p class="df-q">Tìm đủ tám chỗ khác nhau! ${rich("你真棒！")}</p><button type="button" class="btn btn-a yk" data-new>Chơi lại</button>` : `<p class="df-q">${rich(P[i][s])}</p><div class="df-o"><button type="button" class="yk" data-hear>Nghe câu</button><button type="button" class="yk" data-s="0">Tranh 一</button><button type="button" class="yk" data-s="1">Tranh 二</button></div>`}
            <p aria-live="polite">${msg}</p>${last != null ? `<p class="df-both"><span>一 ${rich(P[last][0])}</span><span>二 ${rich(P[last][1])}</span></p>` : ""}<ol class="df-n">${P.map((_, k) => `<li class="${k < found.length ? "is-got" : ""}">${k + 1}</li>`).join("")}</ol></div></div>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-new]")) { start(); return; } if (found.length === P.length) return; const [i, s] = now();
        if (e.target.closest("[data-hear]")) { K.say(P[i][s]); return; }
        const b = e.target.closest("[data-s]"); if (!b) return;
        if (+b.dataset.s !== s) { msg = `Chưa đúng. Nhìn lại tranh ${"一二"[+b.dataset.s]} nhé!`; draw(); K.say(P[i][s]); return; }
        found.push(i); last = i; msg = `Đúng rồi! ${P[i][2 + s]}`; draw(); K.say([[P[i][0]], [P[i][1]]]); });
      start();
    } });

  PcaYct.widget("lookback", { zh: "十一课", vi: "Mười một bài đã học", cls: "on-pale", note: "Chạm một câu để nghe. Nhớ được thì đánh dấu, quên thì mở lại bài đó.",
    mount(el, { K, U, rich, slide }) { const L = U.lookback, ok = new Set(slide ? [] : K.store.get("lookback", []));
      const draw = () => { el.innerHTML = `<div class="lk"><ol>${L.map(([z, v, u], i) => `<li class="${ok.has(i) ? "is-ok" : ""}"><button type="button" class="lk-z" data-say="${z}">${rich(z)}</button><span>${v}</span><div><button type="button" class="yk" data-k="${i}" aria-pressed="${ok.has(i)}">${ok.has(i) ? "Nhớ rồi ✓" : "Tớ nhớ!"}</button>${slide ? "" : `<a href="../${u}/index.html">Mở lại</a>`}</div></li>`).join("")}</ol><p aria-live="polite">${ok.size === L.length ? "Bạn nhớ cả mười một bài!" : `Bạn nhớ ${ok.size} trên ${L.length} bài.`}</p></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (!b) return; const i = +b.dataset.k; ok.has(i) ? ok.delete(i) : ok.add(i); if (!slide) K.store.set("lookback", [...ok]); draw(); el.querySelector(`[data-k="${i}"]`).focus({ preventScroll: true }); });
      draw();
    } });

  PcaYct.widget("award", { zh: "你真棒！", vi: "Giấy khen YCT 3", cls: "on-white", note: "Điền tên rồi bấm In. Nhờ thầy cô ký vào giấy khen.",
    mount(el, { K, slide, rich, src, esc }) { const v = slide ? "" : K.store.get("award", ""); el.innerHTML = `<div class="aw"><div class="aw-c"><img src="${src("award")}" alt=""><div>${rich("你真棒！")}<h4>Giấy khen</h4><p>Khen bạn</p><input type="text" maxlength="40" value="${esc(v)}" aria-label="Tên của bạn" placeholder="Tên của bạn"><p>đã học xong 12 bài của sách YCT 3.</p><p class="aw-s"><span>Ngày</span><span>Thầy cô ký tên</span></p></div></div>${slide ? "" : '<button type="button" class="btn btn-a yk" data-print>In giấy khen</button>'}</div>`;
      el.addEventListener("input", (e) => { if (!slide) K.store.set("award", e.target.value); });
      el.addEventListener("click", (e) => { if (!e.target.closest("[data-print]")) return; document.body.classList.add("print-award"); addEventListener("afterprint", () => document.body.classList.remove("print-award"), { once: true }); print(); });
    } });
})();
