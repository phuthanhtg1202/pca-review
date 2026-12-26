/* YCT 5 Lesson 4, games of this unit: four windows on the street, each with a habit (book pages 28 and 29), whose habit is it
   (the question on page 29), the two circles of habits in two countries (Let's list, page 31) and the three parts of the book's
   test (pages 33 and 34): listen true or false, pick the sentence for the picture, choose the character for the pinyin */
(() => {
  PcaYct.badge = '<svg class="note" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M19 8l20-4v26.5a6.5 5.5 0 1 1-4-5V12.5L23 15v19.5a6.5 5.5 0 1 1-4-5z"/></svg>';
  const H = [
    ["邻居", "cô hàng xóm", "w-gangqin", "她每天早上弹一会儿钢琴。", "Sáng nào cô ấy cũng chơi đàn piano một lúc."],
    ["爷爷", "ông", "w-sanbu", "我爷爷每天吃完晚饭都去公园散步。", "Ngày nào ăn tối xong ông tớ cũng ra công viên đi dạo."],
    ["爸爸", "bố", "w-pashan", "我爸爸每个周末都带我们去爬山。", "Cuối tuần nào bố tớ cũng đưa chúng tớ đi leo núi."],
    ["妈妈", "mẹ", "w-kafei", "我妈妈的习惯有点儿奇怪，她每天睡觉以前都喝一杯咖啡。", "Thói quen của mẹ tớ hơi lạ: tối nào trước khi ngủ mẹ cũng uống một cốc cà phê."],
  ];
  PcaYct.widget("windows", { zh: "谁有什么习惯？", vi: "Bốn ô cửa sổ trên phố", cls: "on-pale", note: "Chạm vào một ô cửa sổ. Cửa mở ra, bạn gái sẽ kể thói quen của người trong nhà.",
    mount(el, { K, rich, vi, zh, src, line, $ }) {
      const open = new Set(); let at = -1;
      const draw = () => { el.innerHTML = `<div class="hw"><button type="button" class="hw-ask" data-say="每个人都有自己的习惯。" data-who="nvhai">${rich("每个人都有自己的习惯。")}<small>Mỗi người đều có thói quen của riêng mình.</small></button>
        <div class="hw-street" role="group" aria-label="Các ô cửa sổ">${H.map(([z, v, p], i) => `<button type="button" class="hw-win${open.has(i) ? " is-open" : ""}${at === i ? " is-at" : ""}" data-w="${i}" aria-pressed="${at === i}"><span class="hw-glass"><img src="${src(p)}" alt="${open.has(i) ? `Thói quen của ${v}` : ""}"><i class="l" aria-hidden="true"></i><i class="r" aria-hidden="true"></i></span>${zh(z)}<small>${v}</small></button>`).join("")}</div>
        <div class="hw-say" aria-live="polite">${at < 0 ? "<p>Các ô cửa còn đóng. Mở một ô nhé!</p>" : `<ol class="yb">${line(["nvhai", H[at][3], H[at][4]], 0)}</ol>`}${open.size === H.length ? `<p class="hw-you">${rich("你有什么习惯？")} ${vi("Mở hết bốn ô cửa rồi! Còn bạn, bạn có thói quen gì? Nói thử: 我每天……都……")}</p>` : ""}</div></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-w]"); if (!b) return; at = +b.dataset.w; open.add(at); draw(); K.say([[H[at][3], "nvhai"]]); const f = $(`[data-w="${at}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  const WHO = [["w-sanbu", "每天吃完晚饭，去公园散步。", "Ăn tối xong, ra công viên đi dạo.", "yeye", 1], ["w-pashan", "每个周末，带我们去爬山。", "Cuối tuần, đưa cả nhà đi leo núi.", "baba", 2], ["w-kafei", "每天睡觉以前，喝一杯咖啡。", "Trước khi ngủ, uống một cốc cà phê.", "mama", 3]];
  PcaYct.widget("whose", { zh: "这是谁的习惯？", vi: "Thói quen này của ai?", cls: "on-main", note: "Nhìn tấm thẻ, chạm vào người có thói quen đó: ông, bố hay mẹ?",
    mount(el, { K, U, rich, vi, zh, src, line, $ }) {
      let i = 0, miss = null; const done = [];
      const faces = () => ["yeye", "baba", "mama"].map((k) => `<button type="button" class="wh-face${miss === k ? " is-wrong" : ""}" data-p="${k}"${miss === k ? " disabled" : ""}><img src="${U.cast[k].image}" alt="">${zh(U.cast[k].zh)}<small>${U.cast[k].vi}</small></button>`).join("");
      const draw = () => { const c = WHO[i];
        el.innerHTML = `<div class="wh">${c ? `<figure class="wh-card"><img src="${src(c[0])}" alt=""><figcaption><b>${i + 1}/3</b>${rich(c[1])}${vi(c[2])}</figcaption></figure><div class="wh-faces" role="group" aria-label="Ông, bố hay mẹ?">${faces()}</div><p class="fb" aria-live="polite">${miss ? "Chưa đúng. Thử người khác nhé!" : ""}</p>`
          : `<p class="wh-q"><button type="button" data-say="爷爷、爸爸、妈妈的习惯是什么？" data-who="nanhai">${rich("爷爷、爸爸、妈妈的习惯是什么？")}</button>${vi("Đúng cả ba! Câu hỏi trong sách, trả lời thế này:")}</p>`}
          ${done.length ? `<ol class="yb">${done.map((j, n) => line(["nvhai", H[WHO[j][4]][3], H[WHO[j][4]][4]], n)).join("")}</ol>` : ""}${c ? "" : `<button type="button" class="btn btn-m" data-again>Chơi lại</button>`}</div>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-again]")) { i = 0; miss = null; done.length = 0; draw(); return; }
        const b = e.target.closest("[data-p]"); if (!b || !WHO[i]) return; const c = WHO[i];
        if (b.dataset.p !== c[3]) { miss = b.dataset.p; draw(); return; }
        miss = null; done.push(i); i++; draw(); K.say([[H[c[4]][3], "nvhai"]]); });
      draw();
    } });

  const SAY = { left: (z) => `中国人习惯${z}。`, right: (z) => `越南人习惯${z}。`, both: (z) => `中国人和越南人都习惯${z}。` };
  PcaYct.widget("venn", { zh: "列一列", vi: "Hai vòng tròn thói quen", cls: "on-pale", note: "Làm theo nhóm: chọn một thẻ, rồi chạm vào vòng tròn: chỉ người Trung Quốc, chỉ người Việt Nam, hay cả hai (ở giữa). Xếp xong thì xem gợi ý và báo cáo bằng tiếng Trung.",
    mount(el, { K, x, rich, vi, zh, $ }) {
      const V = x.venn, C = V.chips, at = {}; let sel = null, check = false;
      const chip = (c, i) => `<button type="button" class="vn-chip${sel === i ? " is-sel" : ""}${check ? (at[i] === c[2] ? " is-ok" : " is-off") : ""}" data-c="${i}" aria-pressed="${sel === i}">${zh(c[0])}<small>${c[1]}</small></button>`;
      const zone = (k, title, t) => `<div class="vn-zone is-${k}"><button type="button" class="vn-drop" data-z="${k}"${sel === null ? " disabled" : ""}>${rich(title)}<small>${t}</small></button><div class="vn-in">${C.map((c, i) => (at[i] === k ? chip(c, i) : "")).join("")}</div></div>`;
      const draw = () => { const left = C.map((c, i) => (at[i] ? "" : chip(c, i))).join(""), all = Object.keys(at).length === C.length;
        el.innerHTML = `<div class="vn"><div class="vn-board">${zone("left", V.left[0], `chỉ ${V.left[1]}`)}${zone("both", "都", "cả hai")}${zone("right", V.right[0], `chỉ ${V.right[1]}`)}</div>
          <div class="vn-tray">${left || `<p>${all && !check ? "Xếp xong rồi! Bấm Xem gợi ý." : ""}</p>`}</div>
          <p class="vn-row">${all ? `<button type="button" class="btn btn-a" data-check>${check ? "Ẩn gợi ý" : "Xem gợi ý"}</button>` : ""}<button type="button" class="btn btn-line" data-reset>Xếp lại</button></p>
          ${check ? `<ul class="vn-tips">${C.map((c, i) => `<li class="${at[i] === c[2] ? "is-ok" : ""}"><button type="button" class="yb-say" data-say="${SAY[c[2]](c[0])}">${rich(SAY[c[2]](c[0]))}</button>${vi(c[3] || "")}</li>`).join("")}</ul><p class="vn-note">${vi("Đây là gợi ý của cô. Nhóm bạn xếp khác cũng được, miễn là nói được lý do!")}</p>` : ""}</div>`; };
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-reset]")) { for (const k in at) delete at[k]; sel = null; check = false; draw(); return; }
        if (e.target.closest("[data-check]")) { check = !check; draw(); return; }
        const c = e.target.closest("[data-c]"); if (c && !check) { sel = sel === +c.dataset.c ? null : +c.dataset.c; draw(); return; }
        const z = e.target.closest("[data-z]"); if (z && sel !== null) { at[sel] = z.dataset.z; K.say(SAY[z.dataset.z](C[sel][0])); sel = null; check = false; draw(); }
      });
      draw();
    } });

  PcaYct.widget("hear", { zh: "听一听，判断对错", vi: "Nghe rồi chọn đúng hay sai (câu 1 đến 5)", cls: "on-pale", note: "Đọc câu trong sách, bấm Nghe, rồi chọn ✓ Đúng hay ✗ Sai.",
    mount(el, { K, x, esc, rich, vi }) {
      const L = x.listen, done = {};
      const draw = () => { el.innerHTML = `<ol class="ht">${L.map((t, i) => { const d = done[i]; return `<li data-i="${i}"><b class="ht-n">${i + 1}</b><div><p class="ht-s">${rich(t.s)}${vi(t.sv)}</p><p class="ht-r"><button type="button" class="btn btn-m ht-play" data-say="${esc(t.script)}">Nghe</button><button type="button" data-tf="1"${d ? " disabled" : ""} class="${d && t.a ? "is-right" : ""}${d === "1" && !t.a ? " is-wrong" : ""}">✓ Đúng</button><button type="button" data-tf="0"${d ? " disabled" : ""} class="${d && !t.a ? "is-right" : ""}${d === "0" && t.a ? " is-wrong" : ""}">✗ Sai</button></p>${d ? `<p class="fb${(d === "1") === t.a ? " is-ok" : ""}">${(d === "1") === t.a ? "Đúng rồi!" : `Đáp án: ${t.a ? "Đúng" : "Sai"}.`} ${rich(t.why)}</p><p class="ht-script"><i>Bài nghe:</i> ${rich(t.script)}${vi(t.vi)}</p>` : ""}</div></li>`; }).join("")}</ol>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-tf]"); if (!b) return; const i = +b.closest("li").dataset.i; done[i] = b.dataset.tf; draw(); K.say(L[i].script); });
      draw();
    } });

  PcaYct.widget("pick", { zh: "读一读，选一选", vi: "Chọn câu hợp với hình (câu 1 đến 5)", cls: "on-main", note: "Nhìn hình, đọc ba câu, chọn câu hợp với hình.",
    mount(el, { K, x, rich, vi }) {
      const R = x.read, done = {}, miss = {};
      const draw = () => { el.innerHTML = `<ol class="pk">${R.map((t, i) => `<li data-i="${i}"><img src="${t.image}" alt=""><div><b class="pk-n">${i + 1}</b><div class="pk-o">${t.o.map((o, k) => `<button type="button" data-o="${k}"${done[i] || miss[i] === k ? " disabled" : ""} class="${done[i] && k === t.a ? "is-right" : miss[i] === k ? "is-wrong" : ""}"><i>${"ABC"[k]}</i>${rich(o)}</button>`).join("")}</div><p class="fb${done[i] ? " is-ok" : ""}" aria-live="polite">${done[i] ? `Đúng rồi! ${vi(t.vi)}` : miss[i] !== undefined ? "Chưa đúng. Nhìn hình rồi thử lại nhé!" : ""}</p></div></li>`).join("")}</ol>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-o]"); if (!b) return; const i = +b.closest("li").dataset.i, k = +b.dataset.o, t = R[i];
        if (k !== t.a) { miss[i] = k; draw(); return; } done[i] = true; draw(); K.say(t.o[t.a]); });
      draw();
    } });

  PcaYct.widget("pinyin", { zh: "看拼音，写汉字", vi: "Nhìn pinyin, chọn chữ Hán (câu 1 đến 5)", cls: "on-pale", note: "Đọc pinyin trên chỗ trống, chọn chữ đúng, rồi tập viết chữ đó vào vở.",
    mount(el, { K, x, rich, vi }) {
      const G = x.write, done = {}, full = (g) => g.t.replace("___", g.a);
      const gap = (g, i) => rich(g.t.replace("___", "⟦⟧")).replace("⟦⟧", `<span class="yt-gap py-gap${done[i] ? " is-in" : ""}"><small>${g.py}</small>${done[i] ? g.a : ""}</span>`);
      const draw = () => { el.innerHTML = `<ol class="gp">${G.map((g, i) => `<li data-i="${i}"><b class="gp-n">${i + 1}</b><p class="gp-t"><span>${gap(g, i)}</span></p><div class="gp-o">${g.o.map((o, k) => `<button type="button" data-o="${o}"${done[i] ? " disabled" : ""} class="${done[i] && o === g.a ? "is-right" : ""}"><i>${"ABC"[k]}</i>${rich(o)}</button>`).join("")}</div><p class="fb${done[i] ? " is-ok" : ""}" aria-live="polite">${done[i] ? `Đúng rồi! ${vi(g.vi)}` : ""}</p></li>`).join("")}</ol>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-o]"); if (!b) return; const li = b.closest("li"), i = +li.dataset.i, g = G[i];
        if (b.dataset.o !== g.a) { b.disabled = true; b.classList.add("is-wrong"); li.querySelector(".fb").textContent = "Chưa đúng. Đọc lại pinyin rồi thử nhé!"; return; }
        done[i] = true; draw(); K.say(full(g)); });
      draw();
    } });
})();
