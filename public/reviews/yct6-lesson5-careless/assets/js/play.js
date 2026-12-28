/* YCT 6 Lesson 5, games of this unit: the red pen (Let's find, page 40), the ten floors (the text on page 39, put in order),
   才 or 就 (Let's compare, page 41) and the reading test with a question after each text (page 44).
   The other test exercises are in ../_kit/yct-test.js. */
(() => {
  const KEY = '<svg class="key" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4a10 10 0 0 0-4 19.2V42l4 3 4-3v-3l-3-2.5 3-2.5v-3l-3-2.5 3-2.4v-3A10 10 0 0 0 24 4zm0 5a3.4 3.4 0 1 1 0 6.8A3.4 3.4 0 0 1 24 9z"/></svg>';
  PcaYct.badge = KEY;
  /* s: the line as the book prints it; at: the wrong character; a: the right one; o: what to choose from */
  const PEN = [
    { s: "我的名子叫小明。", at: 3, a: "字", o: ["自", "字", "学"], vi: "Tên tớ là Tiểu Minh.", why: "子 là con, 字 là chữ. Tên là chữ để gọi mình." },
    { s: "小鸟正在唱哥。", at: 5, a: "歌", o: ["歌", "可", "个"], vi: "Chú chim nhỏ đang hót.", why: "哥 là anh trai, 歌 là bài hát." },
    { s: "妹妹穿着百裙子。", at: 4, a: "白", o: ["日", "自", "白"], vi: "Em gái mặc váy trắng.", why: "百 là một trăm, 白 là màu trắng." },
    { s: "我骑自行车骑得好及了。", at: 8, a: "极", o: ["机", "极", "几"], vi: "Tớ đi xe đạp giỏi cực kỳ.", why: "好极了 có bộ 木 ở bên trái: 极." },
    { s: "你打扫一下方间好吗？", at: 5, a: "房", o: ["房", "放", "旁"], vi: "Bạn dọn phòng một chút nhé?", why: "方 là vuông, 房 là nhà, phòng." },
    { s: "你真是太妈虎了。", at: 4, a: "马", o: ["吗", "妈", "马"], vi: "Bạn đúng là cẩu thả quá.", why: "妈 là mẹ. Cẩu thả là ngựa và hổ: 马虎." },
  ];
  const fixed = (t) => [...t.s].map((c, i) => (i === t.at ? t.a : c)).join(""), HAN = /\p{Script=Han}/u;
  PcaYct.widget("redpen", { zh: "找一找", vi: "Bút đỏ bắt chữ sai", cls: "on-pale", note: "Mỗi dòng có một chữ viết sai. Đọc to cả câu, chạm vào chữ sai, rồi chọn chữ đúng. Sửa xong thì một chiếc chìa khóa về lại móc.",
    mount(el, { K, rich, vi, zh, esc, $, fit }) {
      let i = 0; const S = PEN.map(() => ({ hit: false, done: false, miss: [], bad: -1 }));
      const draw = () => { const t = PEN[i], s = S[i], n = S.filter((x) => x.done).length;
        el.innerHTML = `<div class="rp"><ol class="rp-hooks" aria-label="Sáu móc chìa khóa">${PEN.map((_, k) => `<li><button type="button" data-hook="${k}" aria-current="${k === i}" aria-label="Câu ${k + 1}${S[k].done ? ", đã sửa" : ""}" class="${S[k].done ? "is-got" : ""}">${S[k].done ? KEY : `<b>${k + 1}</b>`}</button></li>`).join("")}</ol>
          <div class="rp-page"><p class="rp-line">${s.done ? `<button type="button" class="rp-all" data-say="${fixed(t)}">${rich(fixed(t))}</button>` : [...t.s].map((c, k) => (HAN.test(c) ? `<button type="button" class="rp-c${s.hit && k === t.at ? " is-hit" : ""}${s.bad === k ? " is-bad" : ""}" data-pen="${k}" lang="zh-CN"${s.hit ? " disabled" : ""}>${c}</button>` : `<span lang="zh-CN">${c}</span>`)).join("")}</p>
          <div class="rp-note" aria-live="polite">${s.done ? `<p class="fb is-ok"><del lang="zh-CN">${t.s[t.at]}</del> → <b lang="zh-CN">${t.a}</b> ${vi(t.vi)} ${rich(t.why)}</p>` : s.hit ? `<p>Đúng chữ này sai! Viết lại chữ nào?</p><p class="rp-o">${t.o.map((c) => `<button type="button" data-fix="${c}" lang="zh-CN"${s.miss.includes(c) ? " disabled" : ""}>${c}</button>`).join("")}</p>` : `<p>${s.bad >= 0 ? "Chữ này viết đúng rồi. Đọc lại cả câu nhé!" : "Chữ nào viết sai? Chạm vào chữ đó."}</p>`}</div></div>
          ${s.done ? `<p class="rp-end">${n === PEN.length ? "Đủ sáu chiếc chìa khóa trên móc!" : `<button type="button" class="btn btn-a" data-hook="${S.findIndex((x) => !x.done)}">Câu tiếp</button>`}</p>` : ""}</div>`; fit(); };
      el.addEventListener("click", (e) => { const g = e.target.closest("[data-hook]"), c = e.target.closest("[data-pen]"), o = e.target.closest("[data-fix]"); let f = "";
        if (g) { i = +g.dataset.hook; f = ".rp-c, .rp-all"; }
        else if (c) { const k = +c.dataset.pen; if (k === PEN[i].at) { S[i].hit = true; f = ".rp-o button"; } else { S[i].bad = k; f = `[data-pen="${k}"]`; } }
        else if (o) { if (o.dataset.fix === PEN[i].a) { S[i].done = true; K.say(fixed(PEN[i])); f = ".rp-end .btn, .rp-all"; } else { S[i].miss.push(o.dataset.fix); f = ".rp-o button:not([disabled])"; } }
        else return; draw(); const x = $(f, el); if (x) x.focus({ preventScroll: true }); });
      draw();
    } });

  const UP = [["昨天，我们去爬山了。", "Hôm qua đi leo núi."], ["我们又累又饿又渴。", "Vừa mệt vừa đói vừa khát."], ["电梯停了。", "Thang máy ngừng chạy."], ["我们爬了10分钟才到。", "Leo mười phút mới tới."], ["钥匙忘在汽车里了。", "Chìa khóa quên trong ô tô."], ["妈妈生气了。", "Mẹ bực mình."]], MIX = [3, 0, 5, 2, 4, 1];
  PcaYct.widget("stairs", { zh: "排一排", vi: "Leo lên tầng 10", cls: "on-main", note: "Việc nào xảy ra trước? Chạm các câu theo đúng thứ tự để cả nhà leo từ tầng dưới lên tới cửa nhà.",
    mount(el, { K, rich, vi, zh, $, fit }) {
      let n = 0, bad = -1;
      const draw = () => { el.innerHTML = `<div class="su"><ol class="su-house" aria-label="Câu chuyện theo thứ tự">${UP.map((u, k) => `<li class="${k < n ? "is-in" : k === n ? "is-next" : ""}"><b>${[1, 3, 5, 7, 9, 10][k]}</b>${k < n ? `<button type="button" data-say="${u[0]}">${rich(u[0])}</button>` : "<span>…</span>"}</li>`).reverse().join("")}</ol>
          <div class="su-side">${n < UP.length ? `<div class="su-mix">${MIX.filter((k) => k >= n).map((k) => `<button type="button" data-u="${k}" class="${bad === k ? "is-bad" : ""}">${rich(UP[k][0])}<small>${UP[k][1]}</small></button>`).join("")}</div>` : `<p class="su-end">Tới cửa nhà rồi, mà không có chìa khóa! Nhìn tòa nhà và kể lại cả chuyện bằng lời của bạn nhé.</p><button type="button" class="btn btn-a" data-again>Xếp lại</button>`}<p class="fb" aria-live="polite">${bad >= 0 ? "Chưa tới chuyện này. Trước đó còn chuyện khác!" : ""}</p></div></div>`; fit(); };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-again]")) { n = 0; bad = -1; draw(); $("[data-u]", el).focus({ preventScroll: true }); return; }
        const b = e.target.closest("[data-u]"); if (!b) return; const k = +b.dataset.u; if (k === n) { n++; bad = -1; K.say(UP[k][0]); } else bad = k; draw(); const f = $("[data-u], [data-again]", el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* two people, two times, one thing to do: who gets 就 and who gets 才 */
  const CL = [
    { do: "起床", who: [["爸爸", "Bố", "6:00", "6点", "baba"], ["儿子", "Con trai", "7:30", "7点半", "mingming"]], vi: "Bố 6 giờ đã dậy, con trai 7 rưỡi mới dậy.", ask: "Ai dậy sớm?" }, { do: "回家", who: [["儿子", "Con trai", "4:00", "4点", "mingming"], ["爸爸", "Bố", "9:00", "9点", "baba"]], vi: "Con trai 4 giờ đã về nhà, bố 9 giờ mới về.", ask: "Ai về nhà sớm?" }, { do: "睡觉", who: [["儿子", "Con trai", "9:00", "9点", "mingming"], ["爸爸", "Bố", "12:00", "12点", "baba"]], vi: "Con trai 9 giờ đã ngủ, bố 12 giờ mới ngủ.", ask: "Ai ngủ sớm?" },
  ];
  const half = (t, k) => `${t.who[k][0]}${t.who[k][3]}${k ? "才" : "就"}${t.do}${k ? "。" : "了，"}`, both = (t) => half(t, 0) + half(t, 1);
  PcaYct.widget("clocks", { zh: "比一比", vi: "才 hay 就?", cls: "on-pale", note: "Xem đồng hồ của hai bố con. Ai làm sớm thì chọn 就, ai làm muộn thì chọn 才.",
    mount(el, { K, U, rich, vi, zh, $, fit }) {
      let i = 0; const got = CL.map(() => [false, false]), bad = {};
      const draw = () => { const t = CL[i], g = got[i], ok = g[0] && g[1];
        el.innerHTML = `<div class="ck"><p class="ck-tabs">${CL.map((x, k) => `<button type="button" data-step="${k}" aria-pressed="${k === i}">${zh(x.do)}</button>`).join("")}</p><div class="ck-two">${t.who.map(([z, v, time, say, id], k) => `<div class="ck-p${g[k] ? " is-ok" : ""}"><img src="${U.cast[id].image}" alt="${v}"><time>${time}</time><p class="ck-s">${zh(z)}${rich(say)}${g[k] ? `<span class="ck-w">${zh(k ? "才" : "就")}</span>` : `<span class="ck-w is-empty">？</span>`}${zh(t.do)}${k ? "" : zh("了")}</p>
            ${g[k] ? `<p class="fb is-ok">${k ? "Muộn: 才" : "Sớm: 就"}</p>` : `<p class="ck-o">${["就", "才"].map((c) => `<button type="button" data-p="${k}" data-c="${c}"${bad[`${i}${k}${c}`] ? " disabled" : ""}>${zh(c)}</button>`).join("")}</p>`}</div>`).join("")}</div>
          <p class="ck-say" aria-live="polite">${ok ? `<button type="button" data-say="${both(t)}">${rich(both(t))}</button>${vi(t.vi)}` : t.ask}</p></div>`; fit(); };
      el.addEventListener("click", (e) => { const g = e.target.closest("[data-step]"), b = e.target.closest("[data-c]");
        if (g) { i = +g.dataset.step; draw(); $(`[data-step="${i}"]`, el).focus({ preventScroll: true }); return; } if (!b) return;
        const k = +b.dataset.p; if (b.dataset.c === "就才"[k]) { got[i][k] = true; if (got[i][0] && got[i][1]) K.say(both(CL[i])); } else bad[`${i}${k}${b.dataset.c}`] = true; draw(); const f = $("[data-c]:not([disabled]), .ck-say button", el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* page 44: a short text, a question and three answers; one text at a time on the class screen */
  PcaYct.widget("readq", { zh: "读一读，选一选", vi: "Đọc rồi trả lời (phần Đọc)", cls: "on-pale", note: "Đọc đoạn văn và câu hỏi có dấu ★, rồi chọn A, B hay C.",
    mount(el, { K, x, rich, vi, slide, fit, $ }) {
      const R = x.reading, S = R.map(() => ({ miss: [], done: false })); let at = 0;
      const card = (r, i) => { const s = S[i]; return `<li class="tk${s.done ? " is-done" : ""}" data-i="${i}"><b class="tk-n">${i + 1}</b><div class="tk-r"><button type="button" class="rq-t" ${s.done ? `data-say="${r.text}"` : "data-none"}>${rich(r.text)}</button><p class="rq-q">★ ${rich(r.q)}</p>
        <p class="tk-o">${r.o.map((o, k) => `<button type="button" data-o="${k}"${s.done || s.miss.includes(k) ? " disabled" : ""} class="${s.done && k === r.a ? "is-right" : s.miss.includes(k) ? "is-wrong" : ""}"><i>${"ABC"[k]}</i>${rich(o)}</button>`).join("")}</p><p class="fb${s.done ? " is-ok" : ""}" aria-live="polite">${s.done ? `Đúng rồi! ${vi(r.vi)}` : s.miss.length ? "Chưa đúng. Đọc lại rồi thử nhé!" : ""}</p></div></li>`; };
      const draw = (f) => { el.innerHTML = slide ? `<div class="tk-one"><ol class="tks">${card(R[at], at)}</ol><p class="tk-nav"><button type="button" class="btn btn-m" data-turn="-1"${at ? "" : " disabled"}>‹ Câu trước</button><span>${at + 1} / ${R.length}</span><button type="button" class="btn btn-m" data-turn="1"${at < R.length - 1 ? "" : " disabled"}>Câu sau ›</button></p></div>` : `<ol class="tks">${R.map(card).join("")}</ol>`; fit(); const q = f && $(f, el); if (q) q.focus({ preventScroll: true }); };
      el.addEventListener("click", (e) => { const t = e.target.closest("[data-turn]"), b = e.target.closest("[data-o]"); if (t) { at += +t.dataset.turn; return draw(`[data-turn="${t.dataset.turn}"]:not([disabled])`); } if (!b) return;
        const i = +b.closest("li").dataset.i, k = +b.dataset.o; if (k === R[i].a) { S[i].done = true; K.say(R[i].text); } else S[i].miss.push(k); draw(`[data-i="${i}"] button:not([disabled])`); });
      draw();
    } });
})();
