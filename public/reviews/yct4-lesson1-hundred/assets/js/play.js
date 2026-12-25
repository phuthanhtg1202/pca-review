/* YCT 4 Lesson 1, games of this unit: the student counter with four number wheels, the sixteen Warm-up pictures (book page 1),
   the word search (book page 2) and Let's count and say (book page 5). The price tag maker is the kit's maker, with its own stage. */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M20 6h20v20L22 44 4 26z"/><circle class="c" cx="31" cy="15" r="4"/></svg>';
  const D = "零一二三四五六七八九";
  /* a number to Chinese, in the pieces that are recorded: 1008 → 一千 零 八, 1800 → 一千 八百, 112 → 一百 一十 二, 15 → 十 五 */
  const pieces = (n) => { if (!n) return ["零"]; const d = [Math.floor(n / 1000), Math.floor(n / 100) % 10, Math.floor(n / 10) % 10, n % 10], out = []; let gap = false;
    d.forEach((x, i) => { if (!x) { if (out.length) gap = true; return; } if (gap) { out.push("零"); gap = false; }
      out.push(i === 0 ? (x === 2 ? "两千" : `${D[x]}千`) : i === 1 ? `${D[x]}百` : i === 2 ? (x === 1 && !out.length ? "十" : `${D[x]}十`) : D[x]); }); return out; };
  const cn = (n) => pieces(n).join("");
  const read = (K, n) => { const t = cn(n); K.say(K.clip(t) || !K.clip(pieces(n)[0]) ? t : pieces(n).map((p) => [p])); }; /* pieces only when they are recorded and the whole number is not */
  PcaYct.cn = cn;

  PcaYct.widget("counter", { zh: "数一数", vi: "Bảng đếm học sinh", cls: "on-pale", note: "Bấm ▲ ▼ để lăn bốn bánh số: nghìn, trăm, chục, đơn vị. Chọn một thẻ của bài, rồi lăn cho đúng số.",
    mount(el, { K, U, rich, vi, $, $$ }) { const T = U.counter, ok = new Set(); let v = [0, 0, 0, 1], task = -1;
      const n = () => v[0] * 1000 + v[1] * 100 + v[2] * 10 + v[3], NAME = ["nghìn", "trăm", "chục", "đơn vị"];
      el.innerHTML = `<div class="ct"><div class="ct-board"><div class="ct-wheels">${NAME.map((u, i) => `<div class="ct-w"><button type="button" data-d="${i}:1" aria-label="Tăng hàng ${u}">▲</button><output data-o="${i}">0</output><button type="button" data-d="${i}:-1" aria-label="Giảm hàng ${u}">▼</button><small>${["千", "百", "十", "个"][i]}</small></div>`).join("")}</div><div class="ct-say" aria-live="polite"></div></div>
        <div class="ct-side"><b>Lăn cho đúng số</b><div class="ct-t">${T.map(([x, , l], i) => `<button type="button" class="yk" data-task="${i}" aria-pressed="false"><b>${x}</b><small>${l}</small></button>`).join("")}</div><p class="ct-f" aria-live="polite"></p></div></div>`;
      const show = (spoke) => { v.forEach((x, i) => { $(`[data-o="${i}"]`, el).textContent = x; }); const N = n(); $(".ct-say", el).innerHTML = `<button type="button" data-tell><output>${N}</output>${rich(cn(N))}</button>`;
        let msg = task < 0 ? "Chọn một thẻ số để bắt đầu." : `Lăn bánh số cho ra ${T[task][0]}.`;
        if (task >= 0 && T[task][0] === N) { msg = `Đúng rồi! ${T[task][2]}: `; if (!ok.has(task)) { ok.add(task); K.say([[cn(N)], [T[task][1]]]); spoke = true; } msg = ok.size === T.length ? "Đúng hết các số rồi!" : "Đúng rồi! Chọn thẻ tiếp theo."; }
        $(".ct-f", el).innerHTML = `${msg}${task >= 0 && T[task][0] === N ? ` ${rich(T[task][1])}` : ""}`; $$("[data-task]", el).forEach((b, i) => { b.setAttribute("aria-pressed", String(i === task)); b.classList.toggle("is-ok", ok.has(i)); }); return spoke; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-tell]")) return read(K, n()); const b = e.target.closest("[data-d],[data-task]"); if (!b) return;
        if (b.dataset.task) { task = +b.dataset.task; show(); return; } const [i, s] = b.dataset.d.split(":").map(Number); v[i] = (v[i] + s + 10) % 10; if (!show()) read(K, n()); });
      show(true);
    } });

  PcaYct.widget("pics", { zh: "听一听", vi: "Nghe và đánh số", cls: "on-main", note: "Chạm từng hình để nghe tên. Bấm “Nghe và đánh số”: nghe một từ, chạm đúng hình thì hình được đánh số, giống bài 1 trong sách.",
    mount(el, { K, U, zh, vi, src, shuffle, $, $$ }) { const P = U.warm; let left = [], q = -1, got = {}, end = false, miss = false;
      const draw = (msg) => { el.innerHTML = `<div class="wp"><ol class="wp-g">${P.map(([z, m, p], i) => `<li><button type="button" data-p="${i}" class="${got[i] ? "is-got" : end && !(i in got) ? "is-left" : ""}"><img src="${src(p)}" alt="${m}">${got[i] ? `<b class="wp-n">${got[i]}</b>` : ""}<span class="wp-w"${got[i] || end || q < 0 ? "" : " hidden"}>${zh(z)}${vi(m)}</span></button></li>`).join("")}</ol>
        <div class="wp-bar"><button type="button" class="btn btn-a" data-go>${q >= 0 ? "Nghe lại" : "Nghe và đánh số"}</button><p aria-live="polite">${msg || ""}</p></div></div>`; };
      const ask = () => { q = left.pop() ?? -1; miss = false; if (q < 0) { end = true; return draw("Xong 12 hình! Bốn hình chưa có số đang sáng lên: nói to tên của chúng nhé."); } draw(`Từ thứ ${Object.keys(got).length + 1}: hình nào nhỉ?`); K.say(P[q][0]); };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-go]")) { if (q >= 0) return K.say(P[q][0]); got = {}; end = false; left = shuffle(P.map((_, i) => i)).slice(0, 12); ask(); return; }
        const b = e.target.closest("[data-p]"); if (!b) return; const i = +b.dataset.p; if (q < 0) { if (!end) b.querySelector(".wp-w").hidden = false; return K.say(P[i][0]); }
        if (i === q) { got[i] = Object.keys(got).length + 1; K.say(P[i][0]); setTimeout(() => el.isConnected && ask(), 900); draw(miss ? "Đúng rồi, lần sau nhanh hơn nhé!" : "Đúng rồi!"); }
        else if (!got[i]) { miss = true; $(".wp-bar p", el).textContent = "Chưa đúng. Nghe lại nhé."; K.say(P[q][0]); } });
      draw("");
    } });

  PcaYct.widget("search", { zh: "找一找", vi: "Ô chữ tìm từ", cls: "on-pale", note: "Chạm chữ đầu, rồi chạm chữ cuối của một từ. Từ nằm ngang (trái sang phải) hoặc dọc (trên xuống dưới). Tìm đủ 22 từ trong danh sách.",
    mount(el, { K, U, zh, rich, vi, $, $$ }) { const S = U.search, C = S.cols, G = S.grid, R = G.length / C, found = new Map(); let a = -1, msg = "";
      const run = (i, j) => { const [r1, c1, r2, c2] = [Math.floor(i / C), i % C, Math.floor(j / C), j % C]; if (r1 === r2 && c2 >= c1) return Array.from({ length: c2 - c1 + 1 }, (_, k) => i + k); if (c1 === c2 && r2 >= r1) return Array.from({ length: r2 - r1 + 1 }, (_, k) => i + k * C); return null; };
      const lit = () => new Set([...found.values()].flat());
      const draw = () => { const L = lit(); el.innerHTML = `<div class="sw"><div class="sw-g" style="grid-template-columns:repeat(${C},1fr)" role="grid" aria-label="Ô chữ">${G.map(([c, p], i) => `<button type="button" data-c="${i}" class="${L.has(i) ? "is-got" : ""}${i === a ? " is-a" : ""}" aria-label="${c}, hàng ${Math.floor(i / C) + 1}, cột ${(i % C) + 1}"><small>${p}</small><span lang="zh-CN">${c}</span></button>`).join("")}</div>
        <div class="sw-side"><p class="sw-n"><b>${found.size}</b> / ${S.words.length} từ</p><p class="sw-f" aria-live="polite">${msg}</p><ul class="sw-l">${S.words.map(([z, m]) => `<li class="${found.has(z) ? "is-got" : ""}">${found.has(z) ? `<button type="button" data-say="${z}">${rich(z)}</button>` : "<i>？</i>"}${vi(m)}</li>`).join("")}</ul><button type="button" class="yk" data-hint>Gợi ý một từ</button></div></div>`; };
      el.addEventListener("click", (e) => { const h = e.target.closest("[data-hint]"); if (h) { const w = S.words.find(([z]) => !found.has(z)); if (!w) return; const starts = G.map((g, i) => i).filter((i) => G[i][0] === w[0][0]); msg = `Từ “${w[1]}” bắt đầu bằng chữ ${w[0][0]}.`; a = -1; draw(); starts.forEach((i) => $(`[data-c="${i}"]`, el).classList.add("is-hint")); return; }
        const b = e.target.closest("[data-c]"); if (!b) return; const i = +b.dataset.c;
        if (a < 0) { a = i; msg = `Chữ đầu: ${G[i][0]}. Giờ chạm chữ cuối.`; draw(); $(`[data-c="${i}"]`, el).focus({ preventScroll: true }); return; }
        const cells = run(a, i), word = cells ? cells.map((k) => G[k][0]).join("") : "", hit = S.words.find(([z]) => z === word); a = -1;
        if (hit && !found.has(word)) { found.set(word, cells); msg = found.size === S.words.length ? "Tìm đủ cả 22 từ rồi, giỏi quá!" : `Tìm được ${word}: ${hit[1]}.`; K.say(found.size === S.words.length ? [[word], ["太好了，都找到了！"]] : word); }
        else if (hit) msg = `${word} tìm rồi. Tìm từ khác nhé.`; else msg = cells ? "Không phải từ trong danh sách. Chạm lại chữ đầu nhé." : "Từ chỉ nằm ngang hoặc dọc. Chạm lại chữ đầu nhé.";
        draw(); $(`[data-c="${i}"]`, el).focus({ preventScroll: true }); });
      draw();
    } });

  PcaYct.widget("count", { zh: "数一数，说一说", vi: "Đếm rồi nói", cls: "on-main", note: "Điện thoại đếm theo chục, máy tính đếm theo trăm. Đoán số ở ô trống, đọc to, rồi chạm để kiểm tra.",
    mount(el, { K, U, zh, src, $, $$ }) { const open = new Set();
      const draw = () => { el.innerHTML = `<div class="cs">${U.count.map((r, k) => `<div class="cs-r"><figure><img src="${src(r.pic)}" alt=""><figcaption>${zh(r.zh)}</figcaption></figure><ol>${Array.from({ length: 10 }, (_, i) => { const x = r.step * (i + 1), on = r.show.includes(x) || open.has(`${k}:${i}`); return `<li><button type="button" data-n="${k}:${i}" class="${on ? (r.show.includes(x) ? "is-given" : "is-open") : ""}">${on ? `<b>${x}</b>${zh(cn(x))}` : "<b>?</b>"}</button></li>`; }).join("")}</ol><button type="button" class="yk" data-row="${k}">Đọc cả dãy</button></div>`).join("")}</div>`; };
      el.addEventListener("click", (e) => { const r = e.target.closest("[data-row]"); if (r) { const R = U.count[+r.dataset.row]; Array.from({ length: 10 }, (_, i) => open.add(`${r.dataset.row}:${i}`)); draw(); return K.say(Array.from({ length: 10 }, (_, i) => [cn(R.step * (i + 1))])); }
        const b = e.target.closest("[data-n]"); if (!b) return; const [k, i] = b.dataset.n.split(":").map(Number); open.add(b.dataset.n); draw(); K.say(cn(U.count[k].step * (i + 1))); $(`[data-n="${b.dataset.n}"]`, el).focus({ preventScroll: true }); });
      draw();
    } });
})();
