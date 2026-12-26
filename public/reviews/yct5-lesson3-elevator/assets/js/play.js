/* YCT 5 Lesson 3, games of this unit: the broken lift's panel (book page 20), the six pairs to ask about with 还是 (page 22),
   the first floor and the top floor sorted into good and bad points (page 24), and the reading and writing halves of the book's test (page 26) */
(() => {
  PcaYct.badge = '<svg class="lamp" viewBox="0 0 48 48" aria-hidden="true"><circle class="o" cx="24" cy="24" r="17"/><path class="a" d="M24 15l8 10h-16z"/></svg>';
  /* the lift: ask 3 or 4, Xiaohong says neither, it is 34, and the lift is broken; then say your own floor */
  const ASK = ["mali", "你住3层还是4层？", "Cậu ở tầng 3 hay tầng 4?"];
  const NO = (T) => { const n = [3, 4].filter((f) => T.includes(f)); return [...n.map((f, k) => ["xiaohong", `${k ? "也" : ""}不是${f}层。`, `${k ? "Cũng không" : "Không"} phải tầng ${f}.`]), ...(T.includes(34) ? [["xiaohong", "是34层。", "Là tầng 34."]] : [])]; };
  PcaYct.widget("lift", { zh: "电梯坏了", vi: "Bảng nút thang máy", cls: "on-pale", note: "Mary hỏi Tiểu Hồng ở tầng mấy. Bấm nút 3, 4 hay 34 trên bảng thang máy. Rồi bấm tầng nhà bạn!",
    mount(el, { K, rich, vi, src, line, talk, $ }) {
      let tried = [], mine = 0;
      const said = () => NO(tried);
      const draw = () => { const up = tried.includes(34); el.innerHTML = `<div class="lf"><div class="lf-box"><div class="lf-doors${up ? " is-shut" : ""}" aria-hidden="true"><i></i><i></i><b class="lf-sign" lang="zh-CN">${rich("电梯坏了")}</b></div>
        <div class="lf-panel" role="group" aria-label="Nút thang máy"><p class="lf-led" aria-live="polite">${tried.length ? tried[tried.length - 1] : "—"}</p>${[34, 4, 3].map((n) => `<button type="button" class="lf-b${tried.includes(n) ? " is-lit" : ""}" data-f="${n}" aria-pressed="${tried.includes(n)}">${n}</button>`).join("")}</div></div>
        <div class="lf-talk"><ol class="yb">${line(ASK, 0)}${said().map((l, j) => line(l, j + 1)).join("")}${up ? line(["mali", "啊？", "Hả?"], tried.length + 1) : ""}</ol>
        ${up ? `<figure class="lf-up"><img src="${src("p-stairs")}" alt="Mary leo cầu thang"><figcaption>${rich("电梯坏了。")} ${vi("Thang máy hỏng rồi, leo bộ 34 tầng thôi!")}</figcaption></figure>` : `<p class="lf-hint">${tried.length ? "Bấm nút khác xem sao!" : "Bấm một nút trên bảng thang máy."}</p>`}</div>
        <div class="lf-me"><p>${rich("你住几层？")} ${vi("Còn bạn, bạn ở tầng mấy?")}</p><div class="lf-row">${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<button type="button" class="lf-b is-small${mine === n ? " is-lit" : ""}" data-me="${n}" aria-pressed="${mine === n}">${n}</button>`).join("")}</div>
        ${mine ? `<p class="lf-say">${rich(`我住${mine}层。`)} ${vi(`Tớ ở tầng ${mine}.`)}</p>` : ""}</div></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-f]"), m = e.target.closest("[data-me]");
        if (b) { const n = +b.dataset.f; if (!tried.includes(n)) tried.push(n); draw(); const L = said(), me = L.find((l) => l[1].endsWith(`${n}层。`)); K.say(talk(n === 34 ? [me, ["mali", "啊？"]] : [me])); }
        else if (m) { mine = +m.dataset.me; draw(); K.say(`我住${mine}层。`); } else return;
        const f = $(`[data-${b ? "f" : "me"}="${(b || m).dataset[b ? "f" : "me"]}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* the six pairs of page 22: the asker picks nothing, the answer picks one half of the picture */
  PcaYct.widget("either", { zh: "说一说", vi: "Cái này hay cái kia?", cls: "on-main", note: "Hai bạn một cặp. Bạn A đọc câu hỏi có 还是, bạn B chạm vào một nửa bức tranh để trả lời.",
    mount(el, { K, x, rich, vi, $ }) {
      const E = x.either; let at = 0, pick = -1;
      const q = (e) => `${e.ask}${e.pair[0]}还是${e.pair[1]}？`, a = (e, i) => `${e.we ? "我们" : "我"}${e.ask.replace(/^你们?/, "")}${e.pair[i]}。`;
      const draw = () => { const e = E[at]; el.innerHTML = `<div class="ei"><div class="ei-dots" role="group" aria-label="Chọn cặp tranh">${E.map((_, i) => `<button type="button" data-go="${i}" aria-pressed="${i === at}">${i + 1}</button>`).join("")}</div>
        <div class="ei-pic"><img src="${e.image}" alt="">${e.pair.map((p, i) => `<button type="button" class="ei-half${pick === i ? " is-on" : ""}" data-pick="${i}" aria-pressed="${pick === i}"><span>${rich(p)}</span></button>`).join("")}</div>
        <ol class="ei-talk"><li><b>A</b><button type="button" data-say="${q(e)}">${rich(q(e))}</button>${vi(`Bạn ${e.verb} ${e.vi[0]} hay ${e.vi[1]}?`)}</li>
        <li><b>B</b>${pick < 0 ? `<span class="ei-wait">Chạm vào một nửa bức tranh…</span>` : `<button type="button" data-say="${a(e, pick)}">${rich(a(e, pick))}</button>${vi(`${e.we ? "Chúng tớ" : "Tớ"} ${e.verb} ${e.vi[pick]}.`)}`}</li></ol></div>`; };
      el.addEventListener("click", (e) => { const g = e.target.closest("[data-go]"), p = e.target.closest("[data-pick]");
        if (g) { at = +g.dataset.go; pick = -1; draw(); K.say(q(E[at])); } else if (p) { pick = +p.dataset.pick; draw(); K.say(a(E[at], pick)); } else return;
        const f = $(g ? `[data-go="${at}"]` : `[data-pick="${pick}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* page 24: sort what people say about the first floor and the top floor into good points and bad points */
  const BIN = [["1+", "一层", "优点"], ["T+", "顶层", "优点"], ["1-", "一层", "缺点"], ["T-", "顶层", "缺点"]];
  PcaYct.widget("floors", { zh: "一层还是顶层？", vi: "Ưu điểm và nhược điểm", cls: "on-pale", note: "Đọc từng câu rồi chạm vào ô đúng: tầng một hay tầng trên cùng, ưu điểm hay nhược điểm? Xong rồi kể cho cả lớp.",
    mount(el, { K, x, rich, vi, src, $ }) {
      const F = x.floors, done = []; let at = 0, bad = "";
      const draw = () => { const c = F[at]; el.innerHTML = `<div class="fl"><div class="fl-card" aria-live="polite">${c ? `<button type="button" data-say="${c[0]}">${rich(c[0])}</button>${vi(c[1])}<p class="fl-n">${at + 1} / ${F.length}</p>` : `<p class="fl-end">${rich("一层还是顶层？")} ${vi("Xong cả sáu câu! Bạn thích ở tầng nào? Nói: 我喜欢住一层。 hay 我喜欢住顶层。")}</p>`}</div>
        <div class="fl-grid"><span></span><b><img src="${src("w-yiceng")}" alt="">${rich("一层")}</b><b><img src="${src("w-dingceng")}" alt="">${rich("顶层")}</b>${["优点", "缺点"].map((r, k) => `<b class="fl-r">${rich(r)}</b>${BIN.slice(k * 2, k * 2 + 2).map(([id]) => `<button type="button" class="fl-bin${bad === id ? " is-bad" : ""}" data-bin="${id}"${c ? "" : " disabled"}><ul>${done.filter((d) => d[2] === id).map((d) => `<li>${rich(d[0])}</li>`).join("")}</ul></button>`).join("")}`).join("")}</div></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-bin]"); if (!b || !F[at]) return; const c = F[at];
        if (b.dataset.bin !== c[2]) { bad = b.dataset.bin; draw(); bad = ""; return; }
        done.push(c); at++; draw(); const [, f, r] = BIN.find((y) => y[0] === c[2]); K.say([[c[0]], [`${f}的${r}`]]); });
      draw();
    } });

  /* page 26, part 2: five short texts, each with its question and three answers */
  PcaYct.widget("readq", { zh: "读一读，选一选", vi: "Đọc rồi chọn câu trả lời", cls: "on-pale", note: "Đọc đoạn văn và câu hỏi có dấu ★, rồi chọn A, B hay C.",
    mount(el, { K, x, rich, vi }) {
      const R = x.reading, done = {}, miss = {};
      const draw = () => { el.innerHTML = `<ol class="rq">${R.map((r, i) => `<li data-i="${i}"><b class="rq-n">${i + 1}</b><div><button type="button" class="rq-t" data-say="${r.text}">${rich(r.text)}</button><p class="rq-q">★ ${rich(r.q)}</p>
        <div class="rq-o">${r.o.map((o, k) => `<button type="button" data-o="${k}" class="${done[i] && k === r.a ? "is-right" : miss[i] === k ? "is-wrong" : ""}"${done[i] || miss[i] === k ? " disabled" : ""}><i>${"ABC"[k]}</i>${rich(o)}</button>`).join("")}</div>
        <p class="fb${done[i] ? " is-ok" : ""}" aria-live="polite">${done[i] ? `Đúng rồi! ${vi(r.vi)}` : miss[i] !== undefined ? "Chưa đúng. Đọc lại rồi thử nhé!" : ""}</p></div></li>`).join("")}</ol>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-o]"); if (!b) return; const i = +b.closest("li").dataset.i, k = +b.dataset.o;
        if (k !== R[i].a) { miss[i] = k; draw(); return; } done[i] = true; draw(); K.say(R[i].text); });
      draw();
    } });

  /* page 26, part 3: tap the words in order to make the sentence */
  PcaYct.widget("compose", { zh: "连词成句", vi: "Ghép từ thành câu", cls: "on-main", note: "Chạm vào các từ theo đúng thứ tự để thành câu. Chạm vào từ đã chọn để bỏ ra.",
    mount(el, { K, x, rich, vi, shuffle }) {
      const C = x.compose, S = C.map((c) => ({ order: shuffle([...c.w.keys()]), got: [], ok: false }));
      const flat = (t) => t.replace(/[，。？！]/g, "");
      const draw = () => { el.innerHTML = `<ol class="cp">${C.map((c, i) => { const s = S[i], full = s.got.length === c.w.length; return `<li data-i="${i}" class="${s.ok ? "is-ok" : full ? "is-no" : ""}"><b class="cp-n">${i + 1}</b><div>
        <p class="cp-line">${s.got.length ? s.got.map((k) => `<button type="button" data-back="${k}"${s.ok ? " disabled" : ""}>${rich(c.w[k])}</button>`).join("") : '<span class="cp-wait">…</span>'}${s.ok ? rich(s.hit.slice(-1)) : ""}</p>
        <p class="cp-bank">${s.order.map((k) => `<button type="button" data-w="${k}"${s.got.includes(k) || s.ok ? " disabled" : ""}>${rich(c.w[k])}</button>`).join("")}</p>
        <p class="fb${s.ok ? " is-ok" : ""}" aria-live="polite">${s.ok ? `Đúng rồi! ${vi(c.vi)}` : full ? "Chưa đúng thứ tự. Chạm vào từ để bỏ ra rồi xếp lại." : ""}</p></div></li>`; }).join("")}</ol>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-w],[data-back]"); if (!b) return; const i = +b.closest("li").dataset.i, s = S[i], c = C[i];
        if (b.dataset.w !== undefined) s.got.push(+b.dataset.w); else s.got = s.got.filter((k) => k !== +b.dataset.back);
        if (s.got.length === c.w.length) { const t = s.got.map((k) => c.w[k]).join(""), hit = c.a.find((a) => flat(a) === t); if (hit) { s.ok = true; s.hit = hit; draw(); K.say(hit); return; } }
        draw(); });
      draw();
    } });
})();
