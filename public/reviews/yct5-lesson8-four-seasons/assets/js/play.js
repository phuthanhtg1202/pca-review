/* YCT 5 Lesson 8, games of this unit: the year dial of Beijing's four seasons (book page 61), the mountain sky that keeps changing (page 60),
   adding things up with 一共 (page 62), sorting words into the seasons (page 62), a city for the winter-clothes company (page 63)
   and the writing task of the book's test, word cards put in order (page 66) */
(() => {
  PcaYct.badge = '<svg class="kite" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M24 3 40 20 24 37 8 20z"/><path class="c" d="M24 3v34M8 20h32M24 37c-3 3 3 5 0 8"/></svg>';
  const S = [
    { k: "chun", zh: "春天", vi: "mùa xuân", pic: "w-chuntian", say: ["春天很暖和，到处都是花，但是经常刮大风。", "Mùa xuân rất ấm áp, khắp nơi đều là hoa, nhưng thường có gió to."] },
    { k: "xia", zh: "夏天", vi: "mùa hè", pic: "w-xiatian", say: ["夏天有点儿热。", "Mùa hè hơi nóng."] },
    { k: "qiu", zh: "秋天", vi: "mùa thu", pic: "w-qiutian", say: ["秋天很凉快，有很多好吃的水果。", "Mùa thu rất mát mẻ, có nhiều hoa quả ngon."] },
    { k: "dong", zh: "冬天", vi: "mùa đông", pic: "w-dongtian", say: ["冬天特别冷，经常下雪。", "Mùa đông rất lạnh, thường có tuyết rơi."] },
  ];
  const ALL = ["北京一共有四个季节。", "Bắc Kinh có tất cả bốn mùa."];

  /* the year dial: four quarters round one middle */
  PcaYct.widget("seasons", { zh: "北京的四个季节", vi: "Vòng năm Bắc Kinh", cls: "on-pale", note: "Chạm vào một mùa trên vòng năm để nghe Bắc Kinh mùa đó thế nào. Chạm vào giữa vòng để nghe cả bốn mùa.",
    mount(el, { K, rich, zh, vi, src, $$ }) {
      let at = -1;
      const draw = () => { const s = S[at];
        el.innerHTML = `<div class="yr" data-at="${s ? s.k : "all"}"><div class="yr-dial" role="group" aria-label="Vòng năm">${S.map((q, i) => `<button type="button" class="yr-q is-${q.k}" data-q="${i}" aria-pressed="${at === i}">${zh(q.zh)}<small>${q.vi}</small></button>`).join("")}<button type="button" class="yr-mid" data-q="-1" aria-pressed="${at < 0}">${zh("一共")}<small>4</small></button></div>
          <figure class="yr-show"><img src="${src(s ? s.pic : "hero")}" alt=""><figcaption aria-live="polite"><button type="button" data-say="${(s ? s.say : ALL)[0]}" data-who="boy">${rich((s ? s.say : ALL)[0])}</button>${vi((s ? s.say : ALL)[1])}${at === 3 ? `<button type="button" class="yr-best" data-say="我最喜欢冬天，因为我喜欢堆雪人。" data-who="boy">${rich("我最喜欢冬天，因为我喜欢堆雪人。")}</button>` : ""}</figcaption></figure></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-q]"); if (!b) return; at = +b.dataset.q; draw(); K.say([[(S[at] ? S[at].say : ALL)[0], "boy"]]); const f = el.querySelector(`[data-q="${at}"]`); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* the mountain sky: every tap adds one more 一会儿 */
  const W = [["晴", "nắng", "w-qing"], ["阴", "âm u", "w-yin"], ["刮风", "gió thổi", "w-guafeng"], ["下雨", "mưa", "sky-yu"]];
  PcaYct.widget("sky", { zh: "一会儿……，一会儿……", vi: "Trời trên núi", cls: "on-main", note: "Chạm vào bốn kiểu trời theo thứ tự bạn thích. Mỗi lần chạm, câu dài thêm một 一会儿.",
    mount(el, { K, rich, zh, src, $ }) {
      let got = [];
      const text = () => `山里的天气变化很大，${got.map((i) => `一会儿${W[i][0]}`).join("，")}${got.length ? "。" : "……"}`;
      const draw = () => { const last = got[got.length - 1];
        el.innerHTML = `<div class="sk"><div class="sk-sky${last === undefined ? "" : ` is-${last}`}"><img src="${src(last === undefined ? "scene-1" : W[last][2])}" alt=""></div><div class="sk-side"><div class="sk-w" role="group" aria-label="Kiểu trời">${W.map(([z, v, p], i) => `<button type="button" data-w="${i}"${got.includes(i) ? " disabled" : ""}><img src="${src(p)}" alt="">${zh(z)}<small>${v}</small></button>`).join("")}</div>
          <p class="sk-say" aria-live="polite">${rich(text())}</p><p class="sk-row"><button type="button" class="btn btn-m" data-again>Làm lại</button>${got.length === 4 ? `<span class="sk-done">${rich("多有意思啊！")} ${rich("有意思？！")}</span>` : ""}</p></div></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-w]"); if (e.target.closest("[data-again]")) { got = []; draw(); return; } if (!b) return; got.push(+b.dataset.w); draw(); K.say(got.length === 4 ? [[text(), "boy"]] : [[`一会儿${W[+b.dataset.w][0]}`, "boy"]]); const n = $("[data-w]:not([disabled])", el); if (n) n.focus({ preventScroll: true }); });
      draw();
    } });

  /* 一共: the four sums of the book, a number to pick, then the sentence */
  const Y = [
    { pic: "say-1", sum: "男生 + 女生 = __个学生", o: [6, 7, 8], a: 7, say: ["男生三个，女生四个，一共有七个学生。", "Ba bạn nam, bốn bạn nữ, có tất cả bảy học sinh."] },
    { pic: "say-2", sum: "黑裤子 + 红裤子 + 白裤子 = __条裤子", o: [5, 6, 7], a: 6, say: ["黑裤子三条，红裤子两条，白裤子一条，一共有六条裤子。", "Ba quần đen, hai quần đỏ, một quần trắng, có tất cả sáu cái quần."] },
    { pic: "say-3", sum: "白猫 + 黄猫 = __只猫", o: [2, 3, 4], a: 3, say: ["白猫两只，黄猫一只，一共有三只猫。", "Hai mèo trắng, một mèo vàng, có tất cả ba con mèo."] },
    { pic: "say-4", sum: "1个书包 + 2个本子 = __块钱", o: [80, 90, 100], a: 90, say: ["一个书包七十块，两个本子二十块，一共九十块钱。", "Một cặp sách 70 đồng, hai quyển vở 20 đồng, tất cả 90 đồng."] },
  ];
  PcaYct.widget("yigong", { zh: "一共", vi: "Đếm tất cả", cls: "on-pale", note: "Nhìn tranh, đếm rồi chọn số. Chọn đúng thì nghe câu có 一共 và đọc to cho cả lớp.",
    mount(el, { K, rich, vi, src }) {
      const done = {};
      const draw = () => { el.innerHTML = `<ol class="yg2">${Y.map((y, i) => `<li data-i="${i}"><img src="${src(y.pic)}" alt=""><p class="yg2-sum">${rich(y.sum.replace("__", done[i] ? String(y.a) : "__"))}</p><div class="yg2-o">${y.o.map((n) => `<button type="button" data-n="${n}"${done[i] ? " disabled" : ""} class="${done[i] && n === y.a ? "is-right" : ""}">${n}</button>`).join("")}</div><p class="fb${done[i] ? " is-ok" : ""}" aria-live="polite">${done[i] ? `<button type="button" class="yg2-say" data-say="${y.say[0]}">${rich(y.say[0])}</button>${vi(y.say[1])}` : ""}</p></li>`).join("")}</ol>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-n]"); if (!b) return; const li = b.closest("li"), i = +li.dataset.i, y = Y[i];
        if (+b.dataset.n !== y.a) { b.disabled = true; b.classList.add("is-wrong"); li.querySelector(".fb").textContent = "Chưa đúng. Đếm lại nhé!"; return; }
        done[i] = true; draw(); K.say(y.say[0]); });
      draw();
    } });

  /* the word bank of the book: one word at a time into its season */
  const B = [["暖和", "ấm áp", 0], ["花", "hoa", 0], ["刮大风", "gió to", 0], ["热", "nóng", 1], ["游泳", "bơi", 1], ["出汗", "đổ mồ hôi", 1], ["凉快", "mát mẻ", 2], ["水果", "hoa quả", 2], ["热茶", "trà nóng", 2], ["冷", "lạnh", 3], ["下雪", "tuyết rơi", 3], ["堆雪人", "đắp người tuyết", 3], ["饺子", "sủi cảo", 3]];
  PcaYct.widget("sort", { zh: "说一说", vi: "Từ nào của mùa nào?", cls: "on-main", note: "Đọc từ trên thẻ, rồi chạm vào mùa hợp với nó. Xếp xong, chạm vào từng mùa để tả mùa đó.",
    mount(el, { K, rich, zh, vi }) {
      let n = 0, miss = false;
      const box = (s, i) => `<li class="so-box is-${s.k}"><button type="button" data-s="${i}">${zh(s.zh)}<small>${s.vi}</small></button><p>${B.slice(0, n).filter((b) => b[2] === i).map((b) => `<span>${rich(b[0])}</span>`).join("")}</p></li>`;
      const draw = () => { const b = B[n];
        el.innerHTML = `<div class="so"><div class="so-card" aria-live="polite">${b ? `<p class="so-n">${n + 1} / ${B.length}</p><button type="button" data-say="${b[0]}">${rich(b[0])}</button>${vi(b[1])}${miss ? '<p class="fb">Chưa đúng. Thử mùa khác nhé!</p>' : ""}` : `<p class="fb is-ok">Xếp xong rồi! Chạm vào một mùa để nghe tả mùa đó.</p>`}</div><ol class="so-row">${S.map(box).join("")}</ol></div>`; };
      el.addEventListener("click", (e) => { const s = e.target.closest("[data-s]"); if (!s) return; const i = +s.dataset.s, b = B[n];
        if (!b) { K.say([[S[i].say[0], "boy"]]); return; }
        if (b[2] !== i) { miss = true; draw(); return; }
        miss = false; n++; draw(); K.say(b[0]); });
      draw();
    } });

  /* the company's new shop: three cities, one winter each */
  const C = [
    { zh: "悉尼", vi: "Sydney", pic: "city-xini", len: ["三个月", "3 tháng, tháng 6 đến tháng 8"], wx: ["悉尼的冬天不太冷，很少下雪。", "Mùa đông ở Sydney không lạnh lắm, ít khi có tuyết."] },
    { zh: "纽约", vi: "New York", pic: "city-niuyue", len: ["四个月", "4 tháng, tháng 12 đến tháng 3"], wx: ["纽约的冬天特别冷，经常下雪。", "Mùa đông ở New York rất lạnh, thường có tuyết."] },
    { zh: "伦敦", vi: "London", pic: "city-lundun", len: ["三个月", "3 tháng, tháng 12 đến tháng 2"], wx: ["伦敦的冬天很冷，经常下雨。", "Mùa đông ở London lạnh, thường có mưa."] },
  ];
  PcaYct.widget("branch", { zh: "玩一玩", vi: "Cửa hàng áo ấm mới", cls: "on-pale", note: "Các bạn làm cho một công ty bán áo mùa đông. Chạm vào từng thành phố để xem mùa đông ở đó, rồi chọn nơi mở cửa hàng mới và nói vì sao.",
    mount(el, { K, rich, zh, vi, src }) {
      const seen = new Set(); let pick = -1;
      const draw = () => { el.innerHTML = `<div class="br"><table class="br-t"><thead><tr><th>Thành phố</th><th>季节</th><th>Mùa đông dài</th><th>Mùa đông thế nào?</th></tr></thead><tbody>${C.map((c, i) => `<tr class="${pick === i ? (i === 1 ? "is-win" : "is-no") : ""}"><th><button type="button" data-c="${i}"><img src="${src(c.pic)}" alt="">${zh(c.zh)}<small>${c.vi}</small></button></th>${seen.has(i) ? `<td>${rich("四个季节")}</td><td>${rich(c.len[0])}${vi(c.len[1])}</td><td>${rich(c.wx[0])}${vi(c.wx[1])}</td>` : '<td colspan="3" class="br-q">?</td>'}</tr>`).join("")}</tbody></table>
        <div class="br-pick"${seen.size < 3 ? " hidden" : ""}><p>Chọn thành phố cho cửa hàng mới:</p>${C.map((c, i) => `<button type="button" class="yk" data-pick="${i}" aria-pressed="${pick === i}">${zh(c.zh)}</button>`).join("")}<p class="fb${pick === 1 ? " is-ok" : ""}" aria-live="polite">${pick < 0 ? "" : pick === 1 ? `Đúng rồi! ${rich("我们去纽约吧！很多人要买冬天的衣服。")} ${vi("Mình đến New York thôi! Nhiều người cần mua áo mùa đông.")}` : "Ở đó mùa đông không lạnh lắm, ít người mua áo ấm. Chọn lại nhé!"}</p></div></div>`; };
      el.addEventListener("click", (e) => { const c = e.target.closest("[data-c]"), p = e.target.closest("[data-pick]");
        if (c) { const i = +c.dataset.c; seen.add(i); draw(); K.say(C[i].wx[0]); }
        if (p) { pick = +p.dataset.pick; draw(); K.say(pick === 1 ? "我们去纽约吧！很多人要买冬天的衣服。" : C[pick].wx[0]); } });
      draw();
    } });

  /* the writing task: word cards to tap in order */
  PcaYct.widget("compose", { zh: "写一写", vi: "Ghép từ thành câu (bài viết trong sách)", cls: "on-main", note: "Chạm vào các thẻ từ theo đúng thứ tự để thành câu. Sai thì bấm Xóa và làm lại.",
    mount(el, { K, x, rich, vi }) {
      const Q = x.compose, st = Q.map(() => ({ used: [], ok: false }));
      const draw = () => { el.innerHTML = `<ol class="cp">${Q.map((q, i) => { const s = st[i], made = s.used.map((k) => q.tiles[k]).join(""); return `<li data-i="${i}"><b class="cp-n">${i + 1}</b><div><p class="cp-made">${s.ok ? rich(q.a.find((a) => a.replace(/[。！？]/g, "") === made)) : made ? rich(made) : "…"}</p>${s.ok ? vi(q.vi) : `<p class="cp-tiles">${q.tiles.map((t, k) => `<button type="button" data-k="${k}"${s.used.includes(k) ? " disabled" : ""}>${rich(t)}</button>`).join("")}<button type="button" class="cp-x" data-x>Xóa</button></p>`}<p class="fb${s.ok ? " is-ok" : ""}" aria-live="polite">${s.ok ? "Đúng rồi!" : s.used.length === q.tiles.length ? "Chưa đúng. Bấm Xóa rồi thử lại nhé!" : ""}</p></div></li>`; }).join("")}</ol>`; };
      el.addEventListener("click", (e) => { const li = e.target.closest(".cp > li"); if (!li) return; const i = +li.dataset.i, q = Q[i], s = st[i], k = e.target.closest("[data-k]");
        if (e.target.closest("[data-x]")) s.used = []; else if (k) { s.used.push(+k.dataset.k); const made = s.used.map((j) => q.tiles[j]).join(""), hit = q.a.find((a) => a.replace(/[。！？]/g, "") === made); if (hit) { s.ok = true; K.say(hit); } } else return;
        draw(); });
      draw();
    } });
})();
