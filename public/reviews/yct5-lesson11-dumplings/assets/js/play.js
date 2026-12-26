/* YCT 5 Lesson 11, games of this unit: the menu of the dumpling restaurant (book pages 84 and 86), the table comparing meals in China
   and at home (page 87), the four steps of making dumplings (page 88), and the book's test (pages 89 and 90): three sentences to hear for
   each picture, and a character to choose for each pinyin */
(() => {
  PcaYct.badge = '<svg class="dumpling" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M5 30c0-11 9-19 19-19s19 8 19 19c0 3-3 5-6 5H11c-3 0-6-2-6-5z"/><path class="f" d="M14 17c1 3 3 4 4 4M21 13c0 3 1 5 3 6M28 13c0 3-1 5-3 6M35 17c-1 3-3 4-4 4"/></svg>';
  const MW = { 一盘: "một đĩa", 一碗: "một bát", 一杯: "một cốc", 一个: "một cái", 一块: "một miếng", 一双: "một đôi" };

  /* the menu board: tap a dish and the boy orders it, the waitress answers as in the book */
  PcaYct.widget("menu", { zh: "菜单", vi: "Thực đơn quán sủi cảo", cls: "on-pale", note: "Cô phục vụ hỏi: 你好，你要什么？ Chạm vào một món để gọi. Gọi đủ rồi thì bấm 不要了。",
    mount(el, { K, U, rich, vi, zh, src, line, talk, $ }) {
      const M = U.menu; let tray = [], said = [], end = false;
      const ask = ["fuwuyuan", "你好，你要什么？", "Chào em, em muốn ăn gì?"];
      const order = (i) => { const [k, z, m, v] = M[i], me = ["nanhai", `来${m}${z}。`, `Cho em ${MW[m]} ${v}.`];
        return k === "kaoya" ? [me, ["fuwuyuan", "对不起，没有。", "Xin lỗi, hôm nay không có vịt quay."]] : [me, ["fuwuyuan", "好，还要别的吗？", "Vâng, em còn cần gì nữa không?"]]; };
      const draw = () => { el.innerHTML = `<div class="mn"><div class="mn-board"><p class="mn-h">${zh("菜单")}<small>Thực đơn</small></p><div class="mn-list" role="group" aria-label="Thực đơn">${M.map(([k, z, m, v, p], i) => `<button type="button" class="mn-d${k === "kaoya" ? " is-out" : ""}" data-d="${i}"${end ? " disabled" : ""}><img src="${src(p)}" alt="">${zh(m + z)}<small>${v}</small></button>`).join("")}</div></div>
        <div class="mn-side"><ol class="yb">${[ask, ...said].map((l, j) => line(l, j)).join("")}</ol>
          <div class="mn-tray" aria-label="Bàn số 2"><b aria-hidden="true">2</b>${tray.length ? tray.map((i) => `<img src="${src(M[i][4])}" alt="${M[i][3]}">`).join("") : "<span>Bàn số 2 chưa có món nào.</span>"}</div>
          <p class="mn-act">${end ? `<button type="button" class="btn btn-a" data-again>Gọi lại từ đầu</button>` : `<button type="button" class="btn btn-a" data-end${tray.length ? "" : " disabled"}>${rich("不要了。")}</button>`}</p></div></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return;
        if ("again" in b.dataset) { tray = []; said = []; end = false; draw(); K.say(talk([ask])); return; }
        if ("end" in b.dataset) { said = [["nanhai", "不要了。", "Không cần nữa ạ."], ["fuwuyuan", "请等一会儿。", "Em đợi một lát nhé."]]; end = true; draw(); K.say(talk(said)); return; }
        if (!b.dataset.d) return; const i = +b.dataset.d; said = order(i); if (M[i][0] !== "kaoya" && !tray.includes(i)) tray.push(i); draw(); K.say(talk(said)); const f = $(`[data-d="${i}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* the book's table: China as the book prints it, and your own column, chosen */
  PcaYct.widget("compare", { zh: "比一比", vi: "Bữa ăn Trung Quốc và bữa ăn Việt Nam", cls: "on-main", note: "Cột 中国菜 là bảng trong sách. Cột 越南菜 là của bạn: ở nhà bạn ăn thế nào? Chọn rồi kể cho cả nhóm nghe.",
    mount(el, { K, x, rich, vi, esc, fit }) {
      const C = x.compare, pick = {};
      const draw = () => { const n = Object.keys(pick).length, same = Object.entries(pick).filter(([i, j]) => C.rows[i].o[j][0] === C.rows[i].cn).length;
        el.innerHTML = `<div class="cp"><table><thead><tr><th></th><th>${rich("中国菜")}</th><th>${rich("越南菜")}</th></tr></thead><tbody>${C.rows.map((r, i) => `<tr><th>${esc(r.vi)}<small>${esc(r.en)}</small></th><td><button type="button" class="cp-cn" data-cn="${i}">${rich(r.cn)}</button>${r.cnVi ? vi(r.cnVi) : ""}</td>
          <td><div class="cp-o">${r.o.map(([t, v], j) => `<button type="button" data-p="${i}:${j}" aria-pressed="${pick[i] === j}">${rich(t)}<small>${esc(v)}</small></button>`).join("")}</div></td></tr>`).join("")}</tbody></table>
          <p class="cp-sum" aria-live="polite">${n < C.rows.length ? `Đã chọn ${n} trên ${C.rows.length} hàng.` : `Xong rồi! Bữa ăn nhà bạn giống bữa ăn Trung Quốc ở ${same} điều, khác ở ${C.rows.length - same} điều.`}</p></div>`; fit(); };
      el.addEventListener("click", (e) => { const c = e.target.closest("[data-cn]"); if (c) return K.say(C.rows[+c.dataset.cn].cn);
        const b = e.target.closest("[data-p]"); if (!b) return; const [i, j] = b.dataset.p.split(":").map(Number); pick[i] = j; draw(); K.say(C.rows[i].o[j][0]); const f = el.querySelector(`[data-p="${i}:${j}"]`); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* how to make dumplings: tap the four pictures of the chant in order */
  PcaYct.widget("steps", { zh: "怎么包饺子？", vi: "Gói sủi cảo thế nào?", cls: "on-pale", note: "Sách hỏi: How do you make dumplings? Chạm bốn bức tranh theo đúng thứ tự gói sủi cảo.",
    mount(el, { K, x, rich, vi, shuffle }) {
      const S = x.steps, N = S.items.length; let mix, got, bad;
      const reset = () => { do mix = shuffle([...Array(N).keys()]); while (mix.every((v, i) => v === i)); got = []; bad = -1; };
      const draw = () => { const done = got.length === N;
        el.innerHTML = `<div class="st"><ol class="st-row">${S.items.map((s, i) => `<li class="${i < got.length ? "is-in" : ""}"><b>${i + 1}</b>${i < got.length ? `<img src="${s.image}" alt=""><span>${vi(s.vi)}</span>` : "<span class=\"st-q\">?</span>"}</li>`).join("")}</ol>
          ${done ? `<p class="st-end"><button type="button" data-end>${rich(S.end)}</button>${vi(S.endVi)}</p><p><button type="button" class="btn btn-m" data-again>Chơi lại</button></p>`
            : `<div class="st-pile" role="group" aria-label="Các bức tranh">${mix.filter((i) => !got.includes(i)).map((i) => `<button type="button" data-s="${i}" class="${bad === i ? "is-wrong" : ""}"><img src="${S.items[i].image}" alt="${S.items[i].vi}"><span>${vi(S.items[i].vi)}</span></button>`).join("")}</div>
            <p class="fb" aria-live="polite">${bad >= 0 ? "Chưa phải bước này. Bước tiếp theo là gì nhỉ?" : got.length ? rich(S.items[got.length - 1].zh) : "Bước 1 là gì?"}</p>`}</div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return;
        if ("again" in b.dataset) { reset(); draw(); return; } if ("end" in b.dataset) return K.say(S.end);
        if (!b.dataset.s) return; const i = +b.dataset.s; if (i !== got.length) { bad = i; draw(); return; }
        got.push(i); bad = -1; draw(); K.say(got.length === N ? [[S.items[i].zh], [S.end]] : S.items[i].zh); });
      reset(); draw();
    } });

  /* test part 1: for each picture three sentences are heard; the one that fits the picture is chosen */
  PcaYct.widget("hear3", { zh: "听一听，选一选", vi: "Nghe rồi chọn câu đúng (câu 1 đến 6)", cls: "on-pale", note: "Nhìn tranh, bấm nghe ba câu A, B, C. Câu nào hợp với tranh thì chọn câu đó.",
    mount(el, { K, x, rich, vi, esc, slide, fit }) {
      const L = x.listen.items, st = L.map(() => ({ miss: [], done: false })), AB = ["A", "B", "C"]; let at = 0;
      const one = (t, i) => { const s = st[i];
        return `<li class="hr${s.done ? " is-done" : ""}" data-i="${i}"><figure><img src="${t.image}" alt=""><b>${i + 1}</b></figure><div class="hr-r">
          <p class="hr-hear">${AB.map((c, k) => `<button type="button" data-h="${k}">▶ ${c}</button>`).join("")}<button type="button" data-all>Nghe cả ba</button></p>
          <p class="hr-pick">${AB.map((c) => `<button type="button" data-c="${c}"${s.done || s.miss.includes(c) ? " disabled" : ""} class="${s.done && c === t.a ? "is-right" : s.miss.includes(c) ? "is-wrong" : ""}">${c}</button>`).join("")}</p>
          ${s.done ? `<ol class="hr-txt">${t.o.map((o, k) => `<li class="${AB[k] === t.a ? "is-right" : ""}"><i>${AB[k]}</i><button type="button" data-h="${k}">${rich(o)}</button>${vi(t.vi[k])}</li>`).join("")}</ol>` : ""}
          <p class="fb${s.done ? " is-ok" : ""}" aria-live="polite">${s.done ? `${s.miss.length ? `Đáp án: ${t.a}.` : "Đúng rồi!"} ${esc(t.why)}` : s.miss.length ? "Chưa đúng. Nghe lại rồi thử nhé!" : ""}</p></div></li>`; };
      const draw = () => { el.innerHTML = slide
        ? `<div class="hr-one"><ol class="hrs">${one(L[at], at)}</ol><p class="hr-nav"><button type="button" class="btn btn-m" data-go="-1"${at ? "" : " disabled"}>‹ Câu trước</button><span>${at + 1} / ${L.length}</span><button type="button" class="btn btn-m" data-go="1"${at < L.length - 1 ? "" : " disabled"}>Câu sau ›</button></p></div>`
        : `<ol class="hrs">${L.map(one).join("")}</ol>`; fit(); };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return;
        if (b.dataset.go) { at = Math.max(0, Math.min(L.length - 1, at + +b.dataset.go)); draw(); return; }
        const li = b.closest(".hr"); if (!li) return; const i = +li.dataset.i, t = L[i], s = st[i];
        if (b.dataset.h) return K.say(t.o[+b.dataset.h]); if ("all" in b.dataset) return K.say(t.o.map((o) => [o]));
        const c = b.dataset.c; if (!c) return;
        if (c !== t.a && !s.miss.length) { s.miss.push(c); draw(); return; }
        if (c !== t.a) s.miss.push(c); s.done = true; draw(); K.say(t.o[AB.indexOf(t.a)]); });
      draw();
    } });

  /* test part 3: the pinyin over each blank, five characters to choose from */
  PcaYct.widget("chars", { zh: "写一写", vi: "Nhìn pinyin, chọn chữ Hán", cls: "on-main", note: "Nhìn pinyin trên chỗ trống rồi chọn chữ đúng. Chọn đúng thì nghe cả câu.",
    mount(el, { K, x, rich, vi, zh, fit }) {
      const C = x.chars, done = {}, miss = {};
      const gap = (t, i) => { const [a, b] = C.items[i].t.split("___"); return `${rich(a)}<span class="ch-gap${done[i] ? " is-in" : ""}"><small>${C.items[i].py}</small>${done[i] ? zh(C.items[i].a) : "&nbsp;"}</span>${rich(b)}`; };
      const draw = () => { el.innerHTML = `<ol class="chs">${C.items.map((t, i) => `<li data-i="${i}"><b class="ch-n">${i + 1}</b><p class="ch-t">${gap(t, i)}</p><div class="ch-o">${C.tiles.map((c) => `<button type="button" data-o="${c}"${done[i] || (miss[i] || []).includes(c) ? " disabled" : ""} class="${done[i] && c === t.a ? "is-right" : (miss[i] || []).includes(c) ? "is-wrong" : ""}">${zh(c)}</button>`).join("")}</div><p class="fb${done[i] ? " is-ok" : ""}" aria-live="polite">${done[i] ? `Đúng rồi! ${vi(t.vi)}` : (miss[i] || []).length ? "Chưa đúng. Đọc pinyin lại rồi thử nhé!" : ""}</p></li>`).join("")}</ol>`; fit(); };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-o]"); if (!b) return; const i = +b.closest("li").dataset.i, t = C.items[i];
        if (b.dataset.o !== t.a) { (miss[i] ??= []).push(b.dataset.o); draw(); return; }
        done[i] = true; draw(); K.say(t.t.replace("___", t.a)); });
      draw();
    } });
})();
