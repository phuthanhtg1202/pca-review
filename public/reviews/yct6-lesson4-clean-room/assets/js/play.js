/* YCT 6 Lesson 4, games of this unit: wipe the foam off four chores (the text on page 31), which chore do you choose
   (Let's ask, page 32), where does 一下 go (Let's add, page 32) and catch bubbles to make sentences (Let's arrange, page 33).
   The test on pages 35 and 36 is in ../_kit/yct-test.js. */
(() => {
  PcaYct.badge = '<svg class="soap" viewBox="0 0 48 48" aria-hidden="true"><circle class="o" cx="24" cy="24" r="19"/><path class="g" d="M12 20a13 13 0 0 1 9-9"/></svg>';
  /* before, after: [Chinese, Vietnamese, picture] */
  const JOBS = [
    ["姐姐", "chị", ["姐姐洗盘子。", "Chị rửa đĩa.", "job-panzi"], ["盘子洗干净了！", "Đĩa rửa sạch rồi!", "done-panzi"]],
    ["妈妈", "mẹ", ["妈妈打扫房间。", "Mẹ dọn phòng.", "job-fangjian"], ["房间打扫干净了！", "Phòng dọn sạch rồi!", "done-fangjian"]],
    ["爸爸", "bố", ["爸爸修剪草地。", "Bố cắt cỏ.", "job-caodi"], ["草地修剪好了！", "Cỏ cắt xong rồi!", "done-caodi"]],
    ["我", "tớ", ["我照顾小弟弟。", "Tớ trông em trai.", "job-didi"], ["小弟弟睡着了！", "Em trai ngủ rồi!", "done-didi"]],
  ];
  PcaYct.widget("wipe", { zh: "擦一擦", vi: "Lau sạch bọt xà phòng", cls: "on-pale", note: "Chạm một lần để lau bọt: ai đang làm gì? Chạm lần nữa: việc đã xong thế nào?",
    mount(el, { K, rich, vi, zh, src, $ }) {
      const S = JOBS.map(() => 0); let at = -1;   /* 0 foam, 1 at work, 2 done */
      const draw = () => { const all = S.every((s) => s === 2), now = at < 0 ? null : JOBS[at][S[at] + 1];
        el.innerHTML = `<div class="wp"><div class="wp-row" role="group" aria-label="Bốn tấm hình">${JOBS.map(([z, v, a, b], i) => `<button type="button" class="wp-b is-${S[i]}${i === at ? " is-at" : ""}" data-i="${i}" aria-label="${v}: ${["còn đầy bọt, chạm để lau", a[1], b[1]][S[i]]}"><span class="wp-pic"><img src="${src((S[i] === 2 ? b : a)[2])}" alt=""><i aria-hidden="true"></i></span><b>${zh(z)}</b><small>${["Lau đi!", "Đang làm…", "Xong rồi!"][S[i]]}</small></button>`).join("")}</div>
          <p class="wp-say" aria-live="polite">${now ? `<button type="button" data-say="${now[0]}" data-who="xiaoming">${rich(now[0])}</button>${vi(now[1])}` : "Hình nào cũng đầy bọt. Chạm vào một hình nhé!"}</p>${all ? `<p class="wp-end">${rich("我们一家人互相帮助，生活真快乐！")} <button type="button" class="btn btn-m" data-again>Lau lại</button></p>` : ""}</div>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-again]")) { S.fill(0); at = -1; draw(); return; }
        const b = e.target.closest("[data-i]"); if (!b) return; at = +b.dataset.i; if (S[at] < 2) S[at]++; draw(); K.say([[JOBS[at][S[at] + 1][0]]]); const f = $(`[data-i="${at}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  PcaYct.widget("either", { zh: "问一问", vi: "Bạn muốn làm việc nào?", cls: "on-main", note: "Hai bạn một cặp. Bạn A chọn hai việc nhà để hỏi, bạn B chọn một việc và đáp bằng 还是……吧.",
    mount(el, { K, U, rich, vi, zh, src, line, $ }) {
      const A = U.ask; let two = [], pick = -1; const q = () => { const [a, b] = [...two].sort(); return [`你想${A[a][0]}还是${A[b][0]}？`, `Bạn muốn ${A[a][1]} hay ${A[b][1]}?`]; }, an = () => [`我还是${A[pick][0]}吧。`, `Thôi tớ ${A[pick][1]} vậy.`];
      const draw = () => { el.innerHTML = `<div class="ei"><div class="ei-grid" role="group" aria-label="Sáu việc nhà">${A.map(([z, v, p], i) => `<button type="button" data-i="${i}" class="${two.includes(i) ? "is-on" : ""}${pick === i ? " is-pick" : ""}" aria-pressed="${two.includes(i)}"${two.length === 2 && !two.includes(i) ? " disabled" : ""}><img src="${src(p)}" alt=""><span>${zh(z)}<small>${v}</small></span></button>`).join("")}</div>
          <div class="ei-talk" aria-live="polite">${two.length < 2 ? `<p>${two.length ? "Chọn thêm một việc nữa." : "Bạn A: chọn hai việc."}</p>` : `<ol class="yb">${line(["yueyue", ...q()], 0)}${pick < 0 ? "" : line(["xingxing", ...an()], 1)}</ol><p>${pick < 0 ? "Bạn B: chạm vào việc mình chọn." : `<button type="button" class="btn btn-a" data-again>Hỏi câu khác</button>`}</p>`}</div></div>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-again]")) { two = []; pick = -1; draw(); $("[data-i]", el).focus({ preventScroll: true }); return; }
        const b = e.target.closest("[data-i]"); if (!b) return; const i = +b.dataset.i;
        if (two.length < 2) { two = two.includes(i) ? [] : [...two, i]; draw(); if (two.length === 2) K.say(q()[0]); } else { pick = i; draw(); K.say(an()[0]); }
        const f = $(`[data-i="${i}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* parts of each sentence; at: every place where 一下 may stand (after part number n) */
  const YX = [
    { p: ["你", "能", "帮我", "打扫", "房间", "吗？"], at: [4], vi: "Bạn giúp tớ dọn phòng một chút được không?" }, { p: ["帮我", "拿", "这些", "东西。"], at: [2], vi: "Giúp tớ cầm mấy thứ này một chút." }, { p: ["你", "洗", "这些", "水果。"], at: [2], vi: "Bạn rửa chỗ hoa quả này một chút nhé." },
    { p: ["让我", "看", "你的牙。"], at: [2], vi: "Để tôi xem răng của cháu một chút." }, { p: ["你走得", "太快了，", "等", "我们。"], at: [4, 3], vi: "Bạn đi nhanh quá, đợi bọn tớ một chút.", end: "Cả hai chỗ đều được. Người Trung Quốc hay nói 等我们一下." },
  ];
  const whole = (t, k) => { const a = [...t.p]; if (k === a.length) { const x = a.pop(), e = x.slice(-1); return [...a, x.slice(0, -1), "一下" + e].join(""); } a.splice(k, 0, "一下"); return a.join(""); };
  PcaYct.widget("yixia", { zh: "加一加：“一下”", vi: "Miếng bọt biển 一下 để ở đâu?", cls: "on-pale", note: "Chạm vào dấu + ở đúng chỗ để thêm 一下, rồi đọc cả câu. Câu nghe khác đi thế nào?",
    mount(el, { K, rich, vi, zh, $ }) {
      let i = 0; const done = {}, miss = {};
      const draw = () => { const t = YX[i], d = done[i];
        el.innerHTML = `<div class="yx"><ol class="dots" aria-label="Các câu">${YX.map((_, k) => `<li><button type="button" data-step="${k}" aria-current="${k === i}" class="${done[k] ? "is-got" : ""}">${k + 1}</button></li>`).join("")}</ol>
          <p class="yx-line">${d ? `<button type="button" data-say="${whole(t, d)}">${rich(whole(t, d))}</button>` : t.p.map((x, k) => `${zh(x)}<button type="button" class="yx-gap" data-k="${k + 1}" aria-label="Thêm 一下 sau ${x}"${(miss[i] || []).includes(k + 1) ? " disabled" : ""}>+</button>`).join("")}</p>
          <p class="fb${d ? " is-ok" : ""}" aria-live="polite">${d ? `Đúng rồi! Giờ câu nghe nhẹ nhàng, lịch sự hơn. ${vi(t.vi)} ${rich(t.end || "")}` : (miss[i] || []).length ? "Chưa đúng. 一下 đứng ngay sau việc làm." : `<span class="yx-sponge">${zh("一下")}</span>`}</p>
          ${d && i < YX.length - 1 ? `<button type="button" class="btn btn-a" data-step="${i + 1}">Câu tiếp</button>` : ""}</div>`; };
      el.addEventListener("click", (e) => { const g = e.target.closest("[data-step]"), k = e.target.closest("[data-k]");
        if (g) { i = +g.dataset.step; draw(); } else if (k) { const n = +k.dataset.k; if (YX[i].at.includes(n)) { done[i] = n; draw(); K.say(whole(YX[i], n)); } else { (miss[i] ||= []).push(n); draw(); } } else return;
        const f = $(".yx-gap:not([disabled]), .yx > .btn", el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  const POP = ["菜", "做", "房间", "好", "打扫", "完", "干净", "没", "作业", "写", "没", "了"];
  const RIGHT = {}; for (const [n, v, N, V] of [["菜", "做", "Món ăn", "nấu"], ["房间", "打扫", "Phòng", "dọn"], ["作业", "写", "Bài tập", "làm"]]) for (const [r, R] of [["好", "xong"], ["完", "xong"], ...(n === "房间" ? [["干净", "sạch"]] : [])]) { RIGHT[`${n}${v}${r}了`] = `${N} ${V} ${R} rồi.`; RIGHT[`${n}没${v}${r}`] = `${N} chưa ${V} ${R}.`; }
  PcaYct.widget("bubbles", { zh: "连词成句", vi: "Bắt bong bóng, ghép câu", cls: "on-main", note: "Chạm các bong bóng theo thứ tự để ghép thành câu. Tìm ít nhất ba câu. Mỗi bong bóng dùng lại được cho câu sau.",
    mount(el, { K, rich, vi, zh, $, fit }) {
      let used = [], bad = false; const got = [], text = () => used.map((i) => POP[i]).join("");
      const draw = () => { el.innerHTML = `<div class="bb"><div class="bb-sky" role="group" aria-label="Các bong bóng">${POP.map((p, i) => `<button type="button" data-i="${i}"${used.includes(i) ? " disabled" : ""}>${zh(p)}</button>`).join("")}</div>
          <div class="bb-side"><p class="bb-line${bad ? " is-no" : ""}">${used.length ? used.map((i) => zh(POP[i])).join("") : "…"}</p><p class="bb-row"><button type="button" class="btn btn-a" data-undo${used.length ? "" : " disabled"}>Bỏ một chữ</button><button type="button" class="btn btn-line" data-clear${used.length ? "" : " disabled"}>Xóa hết</button></p>
          <p class="fb" aria-live="polite">${bad ? "Chưa thành câu đúng. Xóa bớt rồi thử lại nhé!" : got.length >= 3 ? `Giỏi quá, ${got.length} câu rồi! Còn tìm được nữa không?` : `Đã có ${got.length}/3 câu.`}</p><ol class="bb-got">${got.map((g) => `<li><button type="button" data-say="${g}。">${rich(g + "。")}</button>${vi(RIGHT[g])}</li>`).join("")}</ol></div></div>`; fit(); };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-i]");
        if (e.target.closest("[data-undo]")) { used.pop(); bad = false; } else if (e.target.closest("[data-clear]")) { used = []; bad = false; }
        else if (b) { used.push(+b.dataset.i); const t = text(); if (RIGHT[t]) { if (!got.includes(t)) got.unshift(t); used = []; bad = false; draw(); K.say(`${t}。`); return; } bad = !Object.keys(RIGHT).some((r) => r.startsWith(t)); }
        else return; draw(); const f = $("[data-i]:not([disabled])", el); if (f && b) f.focus({ preventScroll: true }); });
      draw();
    } });
})();
