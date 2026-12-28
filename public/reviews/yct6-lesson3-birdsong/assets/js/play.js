/* YCT 6 Lesson 3, games of this unit: the clock tower (the landing), the eight clocks and the silly sentences (book pages 24 and 25),
   the classroom picture (page 25), a story with three new words (page 21). The test exercises are in _kit/yct-test.js. */
(() => {
  PcaYct.badge = '<svg class="bell" viewBox="0 0 48 48" aria-hidden="true"><circle class="s" cx="12" cy="12" r="7"/><circle class="s" cx="36" cy="12" r="7"/><path class="s" d="M12 40l-4 5M36 40l4 5"/><circle class="o" cx="24" cy="26" r="18"/><circle class="c" cx="24" cy="26" r="13"/><path class="h" d="M24 17v9l6 4"/></svg>';
  const face = (h, m, big) => { const t = Array.from({ length: 12 }, (_, i) => { const a = ((i + 1) * Math.PI) / 6; return big || (i + 1) % 3 === 0 ? `<text x="${(100 + 72 * Math.sin(a)).toFixed(1)}" y="${(107 - 72 * Math.cos(a)).toFixed(1)}">${i + 1}</text>` : `<circle cx="${(100 + 76 * Math.sin(a)).toFixed(1)}" cy="${(100 - 76 * Math.cos(a)).toFixed(1)}" r="3.5"/>`; }).join("");
    return `<svg class="ck" viewBox="0 0 200 200" aria-hidden="true"><circle class="ck-r" cx="100" cy="100" r="96"/><circle class="ck-f" cx="100" cy="100" r="86"/><g class="ck-n">${t}</g><path class="ck-h" d="M100 108V58" transform="rotate(${(h % 12) * 30 + m / 2} 100 100)"/><path class="ck-m" d="M100 112V30" transform="rotate(${m * 6} 100 100)"/><circle class="ck-c" cx="100" cy="100" r="7"/></svg>`; };

  /* the tower: turn the clock through the day */
  PcaYct.widget("tower", { zh: "几点了？", vi: "Vặn đồng hồ, xem ai đang làm gì", cls: "on-main", note: "Vặn đồng hồ tới hoặc lui. Đọc giờ trước, đoán xem lúc ấy mọi người đang làm gì, rồi nghe câu trả lời.",
    mount(el, { K, U, rich, vi, $ }) { const T = U.tower; let i = 3;
      const draw = () => { const [h, m, z, v, z2, v2, sky] = T[i]; el.innerHTML = `<div class="tw is-${sky}"><div class="tw-t"><i class="tw-roof" aria-hidden="true"></i><div class="tw-ck" role="img" aria-label="${v}">${face(h, m, true)}</div><i class="tw-door" aria-hidden="true"></i></div>
        <div class="tw-c"><p class="tw-b"><button type="button" data-d="-1" aria-label="Lùi lại">‹</button><b>${v}</b><button type="button" data-d="1" aria-label="Tới giờ sau">›</button></p><button type="button" class="tw-s" data-hear aria-live="polite"><span>${rich(z)}</span><span>${rich(z2)}</span></button>${vi(v2)}</div></div>`; };
      const say = () => K.say([[T[i][2]], [T[i][4]]]);
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.d) { i = (i + +b.dataset.d + T.length) % T.length; draw(); $(`[data-d="${b.dataset.d}"]`, el).focus({ preventScroll: true }); } say(); });
      draw(); } });

  /* Let's recognize: hear a time, touch the clock */
  PcaYct.widget("clocks", { zh: "认一认", vi: "Nghe giờ, chỉ đồng hồ", cls: "on-pale", note: "Một bạn nói giờ, bạn kia chỉ thật nhanh vào đồng hồ đúng. Chơi với máy: bấm “Bắt đầu”, nghe rồi chạm. Chưa bấm thì chạm vào đồng hồ để nghe giờ.",
    mount(el, { K, x, rich, vi, shuffle, $ }) { const C = x.clocks; let left = [], q = -1, at = -1, miss = -1, ok = -1;
      const draw = () => { el.innerHTML = `<div class="cx"><ol>${C.map(([h, m, z, v], i) => `<li><button type="button" data-c="${i}" class="${i === at ? "is-on" : i === miss ? "is-no" : ""}" aria-label="Đồng hồ ${i + 1}">${face(h, m)}<span>${i === at || i === miss ? rich(z) + vi(v) : ""}</span></button></li>`).join("")}</ol><div class="cx-b"><button type="button" class="btn btn-a" data-start>${q >= 0 ? "Nghe lại" : "Bắt đầu"}</button><p aria-live="polite">${q >= 0 ? `Câu ${C.length - left.length} trên ${C.length}${miss >= 0 ? ". Chưa đúng, nghe lại nhé." : ""}` : ok >= 0 ? `Xong! Đúng ngay ${ok} trên ${C.length} lần.` : "Mẹo: 1刻 là 15 phút, 3刻 là 45 phút, 半 là rưỡi."}</p></div></div>`; };
      const next = () => { q = left.pop() ?? -1; at = miss = -1; draw(); if (q >= 0) K.say(C[q][2]); };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-start]")) { if (q >= 0) return K.say(C[q][2]); left = shuffle(C.map((_, i) => i)); ok = 0; return next(); }
        const b = e.target.closest("[data-c]"); if (!b) return; const i = +b.dataset.c; if (q < 0) { at = i; draw(); K.say(C[i][2]); } else if (i === q) { if (miss < 0) ok++; next(); } else { miss = i; draw(); K.say(C[q][2]); }
        const f = $(`[data-c="${i}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw(); } });

  /* the silly sentences */
  PcaYct.widget("silly", { zh: "找一找", vi: "Tìm câu ngớ ngẩn", cls: "on-main", note: "Đọc từng câu, diễn thử cho cả lớp xem. Câu nào làm được, câu nào ngớ ngẩn? Nói vì sao. Có câu các bạn sẽ cãi nhau, cứ cãi!",
    mount(el, { K, x, rich, vi, $ }) { const S = x.silly, st = S.map(() => null);
      const draw = () => { const n = st.filter((s) => s !== null).length; el.innerHTML = `<div class="sy"><ol>${S.map(([z, v, ok, why], i) => `<li class="${st[i] === null ? "" : ok ? "is-fine" : "is-silly"}"><button type="button" class="sy-z" data-hear="${i}"><b>${i + 1}</b><span>${rich(z)}</span></button>${st[i] === null ? `<p><button type="button" class="yk" data-i="${i}" data-a="1">Làm được</button><button type="button" class="yk" data-i="${i}" data-a="0">Ngớ ngẩn</button></p>` : `${vi(v)}<p class="sy-w" aria-live="polite"><b>${(st[i] === 1) === ok ? "✓" : "✗"} ${ok ? "Làm được" : "Ngớ ngẩn"}.</b> ${why}</p>`}</li>`).join("")}</ol>${n === S.length ? '<p class="sy-e">Giờ tự nghĩ một câu ngớ ngẩn với 一边……一边…… để đố bạn nhé!</p>'.replace("一边……一边……", rich("一边……一边……")) : ""}</div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset; if (d.hear) return K.say(S[+d.hear][0]); st[+d.i] = +d.a; draw(); K.say(S[+d.i][0]); $(`[data-hear="${d.i}"]`, el).focus({ preventScroll: true }); });
      draw(); } });

  /* Let's describe: who is doing what in the classroom */
  PcaYct.widget("room", { zh: "说一说", vi: "Trong lớp ai đang làm gì?", cls: "on-pale", note: "Một bạn hỏi, một bạn nhìn tranh trả lời bằng 正在. Chạm vào câu hỏi để xem câu trả lời.",
    mount(el, { K, x, rich, vi, $ }) { const open = new Set();
      const draw = () => { el.innerHTML = `<div class="rm"><img src="${x.roomPic}" alt="Lớp học giờ ra chơi"><ol>${x.room.map(([q, qv, a, av], i) => `<li><button type="button" data-i="${i}" aria-expanded="${open.has(i)}">${open.has(i) ? rich(a) + vi(av) : rich(q) + vi(qv)}</button></li>`).join("")}</ol></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (!b) return; const i = +b.dataset.i; if (open.has(i)) K.say(x.room[i][2]); else { open.add(i); draw(); K.say([[x.room[i][0]], [x.room[i][2]]]); $(`[data-i="${i}"]`, el).focus({ preventScroll: true }); } });
      draw(); } });

  /* Let's learn, pair work: draw three new words, tell a story with them */
  PcaYct.widget("tale", { zh: "讲故事", vi: "Ba từ, một câu chuyện", cls: "on-main", note: "Trò của sách: kể một câu chuyện dùng thật nhiều từ mới. Rút ba từ, hai bạn nghĩ trong một phút rồi kể. Nói được từ nào thì chạm vào từ đó.",
    mount(el, { K, U, zh, vi, shuffle, $ }) { const W = U.lessons.flatMap((l) => l.words); let three = [], used = new Set(), n = 3;
      const deal = () => { three = shuffle(W.map((_, i) => i)).slice(0, n); used = new Set(); };
      const draw = () => { el.innerHTML = `<div class="tl"><ul>${three.map((i) => `<li><button type="button" data-i="${i}" aria-pressed="${used.has(i)}"><img src="${W[i].image}" alt="">${zh(W[i].zh)}${vi(W[i].vi)}</button></li>`).join("")}</ul><p class="tl-b"><button type="button" class="btn btn-a" data-deal="3">Rút ba từ</button><button type="button" class="btn btn-a" data-deal="5">Khó hơn: năm từ</button><span aria-live="polite">${used.size === n ? "Dùng hết rồi, kể hay quá!" : `Đã dùng ${used.size} trên ${n} từ`}</span></p></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.deal) { n = +b.dataset.deal; deal(); draw(); return $(`[data-deal="${n}"]`, el).focus({ preventScroll: true }); } const i = +b.dataset.i; if (used.has(i)) used.delete(i); else { used.add(i); K.say(W[i].zh); } draw(); $(`[data-i="${i}"]`, el).focus({ preventScroll: true }); });
      deal(); draw(); } });
})();
