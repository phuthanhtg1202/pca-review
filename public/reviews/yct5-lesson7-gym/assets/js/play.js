/* YCT 5 Lesson 7, games of this unit: the ball rack at the gym door (book page 52), the sweat meter (how often you work out, page 53),
   and two parts of the book's test (pages 57 and 58) that the kit's sheets cannot do: listen and judge a printed sentence, and put words in order */
(() => {
  PcaYct.badge = '<svg class="ball" viewBox="0 0 48 48" aria-hidden="true"><circle class="o" cx="24" cy="24" r="18"/><path class="l" d="M10 14c8 4 20 4 28 0M10 34c8-4 20-4 28 0"/></svg>';
  const B = [["网球", "quần vợt", "ball-wangqiu"], ["排球", "bóng chuyền", "ball-paiqiu"], ["乒乓球", "bóng bàn", "ball-pingpang"]];
  const ASK = "今年的体育课，你选网球、排球还是乒乓球？";
  const R = [[["mingming", "我打网球打得很好！", "Tớ chơi quần vợt giỏi lắm!"]], [["mingming", "我打排球打得不太好，我想学。", "Tớ chơi bóng chuyền không giỏi lắm, tớ muốn học."]],
    [["mingming", "我不会打乒乓球。", "Tớ không biết chơi bóng bàn."], ["tongxue", "不会？中国人不是都会打乒乓球吗？", "Không biết à? Chẳng phải người Trung Quốc ai cũng biết chơi bóng bàn sao?"]]];
  PcaYct.widget("rack", { zh: "你选什么？", vi: "Giá bóng ở cửa nhà thi đấu", cls: "on-pale", note: "Bạn cùng lớp hỏi Minh Minh chọn môn gì. Chạm vào một quả bóng trên giá để chọn giúp Minh Minh.",
    mount(el, { K, rich, zh, src, line, talk, $ }) {
      let pick = -1;
      const said = (i) => [["mingming", `我选${B[i][0]}。`, `Tớ chọn ${B[i][1]}.`], ["tongxue", `你打${B[i][0]}打得很好吧？`, `Cậu chơi ${B[i][1]} giỏi lắm phải không?`], ...R[i]];
      const draw = () => { el.innerHTML = `<div class="rk"><button type="button" class="rk-ask" data-say="${ASK}" data-who="tongxue">${rich(ASK)}<small>Giờ thể dục năm nay, cậu chọn quần vợt, bóng chuyền hay bóng bàn?</small></button>
        <div class="rk-rack" role="group" aria-label="Giá bóng">${B.map(([z, v, p], i) => `<button type="button" class="rk-b${pick === i ? " is-on" : ""}" data-b="${i}" aria-pressed="${pick === i}"><img src="${src(p)}" alt="${v}">${zh(z)}<small>${v}</small></button>`).join("")}</div>
        <div class="rk-say" aria-live="polite">${pick < 0 ? "<p>Chưa chọn môn nào. Chạm vào một quả bóng nhé!</p>" : `<ol class="yb">${said(pick).map((l, j) => line(l, j)).join("")}</ol>`}</div></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-b]"); if (!b) return; pick = +b.dataset.b; draw(); K.say(talk(said(pick))); const f = $(`[data-b="${pick}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  const S = [["我不运动，心情不太好。", "Tớ không tập thể thao, tâm trạng không tốt lắm.", "mood-1"], ["我有时候去体育馆锻炼身体。", "Thỉnh thoảng tớ đến nhà thi đấu rèn luyện thân thể.", "mood-2"], ["我经常去体育馆锻炼身体。", "Tớ thường đến nhà thi đấu rèn luyện thân thể.", "mood-3"], ["我每天都去体育馆锻炼身体，流了很多汗！", "Ngày nào tớ cũng đến nhà thi đấu tập, đổ rất nhiều mồ hôi!", "mood-3"]];
  const GOOD = ["运动不但让我有健康的身体，而且让我有快乐的心情。", "Thể thao không những giúp tớ khỏe mạnh mà còn giúp tớ vui vẻ."], DAYS = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
  PcaYct.widget("sweat", { zh: "经常锻炼", vi: "Đồng hồ mồ hôi", cls: "on-main", note: "Mỗi tuần Minh Minh đến nhà thi đấu mấy ngày? Kéo thanh trượt hoặc bấm + và −. Xem 健康 và 心情 thay đổi thế nào.",
    mount(el, { K, rich, vi, src, $ }) {
      let v = 0; const band = () => (v === 0 ? 0 : v <= 2 ? 1 : v <= 5 ? 2 : 3);
      el.innerHTML = `<div class="sw"><img class="sw-pic" src="${src("mood-1")}" alt=""><div class="sw-in"><ol class="sw-days" aria-hidden="true">${DAYS.map((d) => `<li>${d}</li>`).join("")}</ol>
        <div class="sw-r"><button type="button" data-d="-1" aria-label="Ít hơn">−</button><input type="range" min="0" max="7" value="0" aria-label="Số ngày tập mỗi tuần"><button type="button" data-d="1" aria-label="Nhiều hơn">+</button></div>
        <div class="sw-bars"><p><span>${rich("健康")}</span><i><b class="sw-h"></b></i></p><p><span>${rich("心情")}</span><i><b class="sw-m"></b></i></p></div><div class="sw-say" aria-live="polite"></div></div></div>`;
      const show = () => { const [t, m, p] = S[band()]; el.style.setProperty("--fill", `${Math.round((v / 7) * 100)}%`); el.dataset.band = band(); $("input", el).value = v; $(".sw-pic", el).src = src(p);
        [...el.querySelectorAll(".sw-days li")].forEach((d, i) => d.classList.toggle("is-on", i < v));
        $(".sw-say", el).innerHTML = `<p class="sw-n">Mỗi tuần: <b>${v}</b> ngày</p><button type="button" data-say="${t}" data-who="mingming">${rich(t)}<small>${m}</small></button>${v >= 3 ? `<button type="button" class="sw-good" data-say="${GOOD[0]}" data-who="mingming">${rich(GOOD[0])}<small>${GOOD[1]}</small></button>` : ""}`; };
      const go = (n) => { const b = band(); v = Math.max(0, Math.min(7, n)); show(); if (band() !== b) K.say([[S[band()][0], "mingming"]]); };
      el.addEventListener("input", (e) => { if (e.target.matches("input")) go(+e.target.value); });
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-d]"); if (b) go(v + +b.dataset.d); });
      show();
    } });

  PcaYct.widget("hearing", { zh: "听一听，对不对", vi: "Phần 1: Nghe rồi chọn đúng hay sai", cls: "on-pale", note: "Đọc câu có ngôi sao. Bấm Nghe, nghe một đoạn dài hơn, rồi chọn câu có ngôi sao đúng hay sai.",
    mount(el, { K, x, rich, vi, esc }) {
      const H = x.hearing, done = {};
      const draw = () => { el.innerHTML = `<ol class="ht">${H.map((h, i) => `<li data-i="${i}" class="${done[i] ? (done[i] === h.a ? "is-ok" : "is-no") : ""}"><b class="ht-n">${i + 1}</b><div><p class="ht-s"><i aria-hidden="true">★</i>${rich(h.s)}</p>
        <div class="ht-o"><button type="button" class="btn btn-m" data-hear>Nghe</button>${["Đúng", "Sai"].map((c) => `<button type="button" data-c="${c}"${done[i] ? " disabled" : ""} class="${done[i] && c === h.a ? "is-right" : done[i] === c ? "is-wrong" : ""}">${c === "Đúng" ? "✓" : "✗"} ${c}</button>`).join("")}</div>
        ${done[i] ? `<p class="fb${done[i] === h.a ? " is-ok" : ""}">${done[i] === h.a ? "Đúng rồi!" : `Đáp án: ${h.a}.`} ${rich(h.why)}</p><p class="ht-say">${rich(h.say)}${vi(h.vi)}</p>` : ""}</div></li>`).join("")}</ol>`; };
      el.addEventListener("click", (e) => { const li = e.target.closest(".ht > li"); if (!li) return; const i = +li.dataset.i, h = H[i];
        if (e.target.closest("[data-hear]")) return K.say(h.say);
        const b = e.target.closest("[data-c]"); if (!b || done[i]) return; done[i] = b.dataset.c; draw(); K.say(h.say); });
      draw();
    } });

  const bare = (s) => s.replace(/[，。？！、\s]/g, "");
  PcaYct.widget("compose", { zh: "写一写", vi: "Phần 3: Xếp từ thành câu", cls: "on-main", note: "Chạm vào các từ theo đúng thứ tự để làm thành câu. Chạm vào từ đã chọn để bỏ ra. Có câu xếp được hai cách.",
    mount(el, { K, x, rich, vi }) {
      const C = x.compose, put = C.map(() => []), ok = {};
      const draw = () => { el.innerHTML = `<ol class="cp">${C.map((c, i) => { const used = put[i], full = used.length === c.t.length, sent = used.map((k) => c.t[k]).join("");
        return `<li data-i="${i}" class="${ok[i] ? "is-ok" : full ? "is-no" : ""}"><b class="cp-n">${i + 1}</b><div><p class="cp-line">${used.length ? used.map((k) => `<button type="button" data-back="${k}"${ok[i] ? " disabled" : ""}>${rich(c.t[k])}</button>`).join("") : "<span>Chạm vào các từ bên dưới…</span>"}</p>
          <p class="cp-tiles">${c.t.map((t, k) => `<button type="button" data-k="${k}"${used.includes(k) || ok[i] ? " disabled" : ""}>${rich(t)}</button>`).join("")}${used.length && !ok[i] ? '<button type="button" class="cp-reset" data-reset>Làm lại</button>' : ""}</p>
          <p class="fb${ok[i] ? " is-ok" : ""}" aria-live="polite">${ok[i] ? `Đúng rồi! ${vi(c.vi)}${c.a.length > 1 ? ` <span class="cp-also">Cũng đúng: ${c.a.filter((a) => bare(a) !== bare(sent)).map((a) => rich(a)).join(" ")}</span>` : ""}` : full ? "Chưa đúng. Bấm Làm lại rồi thử nhé!" : ""}</p></div></li>`; }).join("")}</ol>`; };
      el.addEventListener("click", (e) => { const li = e.target.closest(".cp > li"); if (!li) return; const i = +li.dataset.i, c = C[i], b = e.target.closest("button"); if (!b || ok[i]) return;
        if (b.dataset.reset !== undefined) put[i] = []; else if (b.dataset.back !== undefined) put[i] = put[i].filter((k) => k !== +b.dataset.back); else if (b.dataset.k !== undefined) put[i].push(+b.dataset.k);
        if (put[i].length === c.t.length) { const s = bare(put[i].map((k) => c.t[k]).join("")), hit = c.a.find((a) => bare(a) === s); if (hit) { ok[i] = true; K.say(hit); } }
        draw(); });
      draw();
    } });
})();
