/* YCT 3 Lesson 9, games of this unit: the messy room where something is lost (book page 44), and the opposites cards (the book's antonyms game, page 43) */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><circle class="o" cx="24" cy="24" r="20"/><circle class="c" cx="17" cy="20" r="2.6"/><circle class="c" cx="31" cy="20" r="2.6"/><path class="m" d="M15 28c4 6 14 6 18 0"/></svg>';

  /* the room: something is lost; tap the places, the crying face turns into a smile when it is found */
  PcaYct.widget("search", { zh: "找一找", vi: "Tìm đồ trong phòng", cls: "on-pale", note: "Nghe xem mất gì, rồi chạm từng chỗ trong phòng để tìm. Tìm thấy thì bạn nhỏ cười!",
    mount(el, { K, U, rich, vi, src, shuffle }) { const R = U.room; let it = -1, at = -1, tried, found, talk;
      const start = () => { const was = at; it = (it + 1 + Math.floor(Math.random() * (R.lost.length - 1))) % R.lost.length; do { at = Math.floor(Math.random() * R.spots.length); } while (at === was); tried = new Set(); found = false;
        talk = [["yueyue", "什么东西丢了？", "Mất cái gì thế?"], ["xingxing", `我的${R.lost[it][0]}丢了。`, `${R.lost[it][1][0].toUpperCase()}${R.lost[it][1].slice(1)} của tớ mất rồi.`]]; draw(); };
      const draw = () => { const [z, v, p] = R.lost[it];
        el.innerHTML = `<div class="sr"><div class="sr-room"><img src="${src("p-room")}" alt="Căn phòng đồ chơi bừa bộn">${R.spots.map(([s, sv, x, y], i) => `<button type="button" data-s="${i}" style="left:${x}%;top:${y}%" class="${found && i === at ? "is-found" : tried.has(i) ? "is-empty" : ""}" aria-label="${sv}"${tried.has(i) || found ? " disabled" : ""}>${found && i === at ? `<img src="${src(p)}" alt="${v}">` : tried.has(i) ? "✗" : "?"}</button>`).join("")}</div>
          <div class="sr-side"><div class="sr-top"><img class="sr-face" src="${src(found ? "f-smile" : "f-cry")}" alt="${found ? "Mặt cười" : "Mặt khóc"}"><div class="sr-lost"><img src="${src(p)}" alt=""><span>${rich(z)}${vi(v)}</span></div></div>
          <ol class="sr-talk" aria-live="polite">${talk.map(([w, t, tv], j) => `<li class="by-${w}"><button type="button" data-say="${t}" data-who="${w}">${rich(t)}</button>${vi(tv)}</li>`).join("")}</ol>
          <p class="sr-n">${found ? `Tìm thấy sau ${tried.size + 1} lần chạm! <button type="button" class="yk" data-again>Tìm đồ khác</button>` : `Đã tìm ${tried.size}/${R.spots.length} chỗ`}</p></div></div>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-again]")) { start(); K.say(talk.map(([w, t]) => [t, w])); return; } const b = e.target.closest("[data-s]"); if (!b || found) return; const i = +b.dataset.s, [s, sv] = R.spots[i], [z, v] = R.lost[it];
        if (i === at) { found = true; talk = [["xingxing", `看，我的${z}在那儿！`, `Nhìn kìa, ${v} của tớ ở đằng kia!`], ["yueyue", "太好了！找到了，笑一笑吧！", "Tuyệt quá! Tìm thấy rồi, cười lên nào!"]]; }
        else { tried.add(i); talk = [["yueyue", `在${s}吗？`, `Có ở ${sv} không?`], ["xingxing", "不在这儿。", "Không có ở đây."]]; }
        draw(); const f = el.querySelector(found ? "[data-again]" : `[data-s]:not([disabled])`); if (f) f.focus({ preventScroll: true }); K.say(talk.map(([w, t]) => [t, w])); });
      start();
    } });

  /* opposites: hear one word, tap the card with the opposite (the book's three pairs and two more) */
  PcaYct.widget("opposite", { zh: "反义词", vi: "Thẻ từ ngược nghĩa", cls: "on-main", note: "Nghe một từ, chạm vào thẻ có nghĩa ngược lại. Đúng năm thẻ là thắng!",
    mount(el, { K, U, rich, vi, shuffle }) { const P = U.opposites; let order, n, side, opts, got, done, msg, miss;
      const word = (i, s) => [P[i][s * 2], P[i][s * 2 + 1]];
      const start = () => { order = shuffle(P.map((_, i) => i)); n = 0; got = 0; next(); };
      const next = () => { done = false; miss = false; msg = "Từ ngược nghĩa là thẻ nào?"; side = Math.random() < 0.5 ? 0 : 1; const i = order[n], others = shuffle(order.filter((j) => j !== i)).slice(0, 2).map((j) => word(j, Math.random() < 0.5 ? 0 : 1)); opts = shuffle([word(i, 1 - side), ...others]); draw(); };
      const draw = () => { const i = order[n], [z, v] = word(i, side);
        el.innerHTML = `<div class="op"><p class="op-n">${P.map((_, j) => `<i class="${j < n || (j === n && done) ? "is-got" : j === n ? "is-now" : ""}"></i>`).join("")}</p><button type="button" class="op-word" data-say="${z}">${rich(z)}${vi(v)}</button>
          <div class="op-opts">${opts.map(([oz, ov]) => `<button type="button" data-o="${oz}"${done ? " disabled" : ""} class="${done && oz === word(i, 1 - side)[0] ? "is-right" : ""}">${rich(oz)}${vi(ov)}</button>`).join("")}</div>
          <p class="op-say" aria-live="polite">${msg}</p>${done ? `<button type="button" class="yk" data-next>${n + 1 < P.length ? "Thẻ tiếp" : "Chơi lại"}</button>` : ""}</div>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-next]")) { if (++n >= P.length) start(); else next(); K.say(word(order[n], side)[0]); el.querySelector(".op-word").focus({ preventScroll: true }); return; }
        const b = e.target.closest("[data-o]"); if (!b || done) return; const i = order[n], a = word(i, 1 - side), q = word(i, side);
        if (b.dataset.o !== a[0]) { miss = true; b.classList.add("is-wrong"); b.disabled = true; el.querySelector(".op-say").textContent = "Chưa đúng. Nghe lại rồi thử nhé!"; K.say(q[0]); return; }
        done = true; if (!miss) got++; msg = n + 1 < P.length ? `${rich(q[0])} — ${rich(a[0])}` : `${rich(q[0])} — ${rich(a[0])} Xong rồi! Đúng ngay lần đầu ${got}/${P.length} thẻ.`; draw(); el.querySelector("[data-next]").focus({ preventScroll: true }); K.say([[q[0]], [a[0]]]); });
      start();
    } });
})();
