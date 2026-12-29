/* YCT 6 Lesson 14, games of this unit: the park map (landing and book page 110), the compass (page 110: point to the east, south, west and north), the panda enclosure with 有的……有的…… (page 111),
   the jobs of the class (page 112), the four-directions dice and the panda's letter (page 113), true or false of the book's test (page 115) */
(() => {
  PcaYct.badge = '<svg class="paw" viewBox="0 0 48 48" aria-hidden="true"><g class="o"><ellipse cx="24" cy="31" rx="12" ry="10"/><circle cx="9" cy="21" r="5"/><circle cx="18" cy="11" r="5"/><circle cx="30" cy="11" r="5"/><circle cx="39" cy="21" r="5"/></g></svg>';
  const D = { 北: [0, -1, 0, "bắc"], 东: [1, 0, 90, "đông"], 南: [0, 1, 180, "nam"], 西: [-1, 0, 270, "tây"] }, RING = ["北", "东", "南", "西"], pick = (a) => a[Math.floor(Math.random() * a.length)];

  /* the park map. t tree, w pond, f flowers, . path, k ticket window, h panda house */
  const MAP = ["twftwt", "......", "tfwkft", "wtthtw"], SEEN = { t: ["m-tree", "cây"], w: ["m-pond", "hồ nước"], f: ["m-flower", "vườn hoa"], k: ["m-ticket", "quầy vé"], h: ["m-house", "nhà gấu trúc"] };
  const TRIP = [{ at: [0, 1], face: "东", say: "从这儿往东走，然后向右转。", vi: "Từ đây đi về phía đông, sau đó rẽ phải." }, { at: [5, 1], face: "西", say: "从这儿往西走，然后向左转。", vi: "Từ đây đi về phía tây, sau đó rẽ trái." }];
  PcaYct.widget("way", { zh: "熊猫馆在哪儿？", vi: "Chỉ đường đến nhà gấu trúc", cls: "on-pale", note: "Đọc lời chỉ đường, rồi bấm các nút để Jack và mẹ đi qua quầy vé đến nhà gấu trúc.",
    mount(el, { K, rich, vi, zh, src, hear, fit, $ }) {
      let trip = 0, at, face, ticket, msg, done;
      const start = () => { at = [...TRIP[trip].at]; face = TRIP[trip].face; ticket = done = false; msg = "Đi thôi! Mũi tên đỏ là hướng hai mẹ con đang nhìn."; draw(); };
      const btn = (act, z, cls = "") => `<button type="button" class="yk ${cls}" data-mv="${act}"${done ? " disabled" : ""}>${zh(z)}</button>`;
      const draw = () => { const T = TRIP[trip];
        el.innerHTML = `<div class="wy"><div class="wy-map" role="img" aria-label="Bản đồ công viên: hai mẹ con ở ô ${at[0] + 1}, hàng ${at[1] + 1}, nhìn về hướng ${D[face][3]}">${MAP.flatMap((row, y) => [...row].map((c, x) => `<span class="is-${c === "." ? "p" : c}">${SEEN[c] ? `<img src="${src(SEEN[c][0])}" alt="">` : ""}</span>`)).join("")}
          <b class="wy-me" style="--x:${at[0]};--y:${at[1]}"><i style="rotate:${D[face][2]}deg"></i><img src="${src("m-walk")}" alt=""></b>${RING.map((d) => `<em class="wy-${D[d][3]}" lang="zh-CN">${d}</em>`).join("")}</div>
          <div class="wy-r"><p class="wy-say">${hear(T.say)} <span>${rich(T.say)}${vi(T.vi)}</span></p><div class="wy-b"><div class="wy-c">${["北", "西", "东", "南"].map((d) => btn(d, `往${d}走`, `c-${D[d][3]}`)).join("")}</div><div class="wy-t">${btn("L", "向左转")}${btn("F", "往前走")}${btn("R", "向右转")}</div></div>
          <p class="wy-msg" aria-live="polite">${msg}</p>${done ? `<button type="button" class="btn btn-m yk" data-new>${trip ? "Chơi lại từ đầu" : "Chuyến thứ hai: đi từ cổng bên kia"}</button>` : ""}</div></div>`; fit(); };
      const step = (d) => { const [dx, dy] = D[d], x = at[0] + dx, y = at[1] + dy, c = (MAP[y] || "")[x], line = [[`往${d}走。`]]; face = d;
        if (!c || "twf".includes(c)) { msg = c ? `Ối, phía trước là ${SEEN[c][1]}! Thử hướng khác nhé.` : "Hết bản đồ rồi! Thử hướng khác nhé."; return line; }
        at = [x, y]; msg = `${rich(`往${d}走。`)} ${vi(`Đi về phía ${D[d][3]}.`)}`;
        if (c === "k" && !ticket) { ticket = true; msg = `${rich("我想买两张票。")} ${vi("Đến quầy vé rồi! Mua hai vé rồi đi tiếp.")}`; line.push(["我想买两张票。"]); }
        if (c === "h") { done = true; msg = `${rich("到了！这儿是熊猫馆。")} ${vi("Đến nơi rồi! Đây là nhà gấu trúc.")}`; line.push(["到了！这儿是熊猫馆。"]); } return line; };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b || b.dataset.say) return; if ("new" in b.dataset) { trip = 1 - trip; start(); return; }
        const g = b.dataset.mv; if (!g) return; let line;
        if (D[g]) line = step(g); else if (g === "F") { line = step(face); line[0] = ["往前走。"]; } else { face = RING[(RING.indexOf(face) + (g === "R" ? 1 : 3)) % 4]; const t = g === "R" ? "向右转。" : "向左转。"; line = [[t]]; msg = `${rich(t)} ${vi(`Rẽ ${g === "R" ? "phải" : "trái"}, giờ nhìn về phía ${D[face][3]}.`)}`; }
        draw(); K.say(line); const f = $(`[data-mv="${g}"]:not([disabled]), [data-new]`, el); if (f) f.focus({ preventScroll: true }); });
      start();
    } });

  /* the compass: find the direction; after four right answers it turns */
  PcaYct.widget("compass", { zh: "东在哪儿？", vi: "La bàn bốn hướng", cls: "on-main", note: "Sách trang 110: chỉ hướng đông, nam, tây, bắc trong lớp học. Trên bản đồ: 上北、下南、左西、右东.",
    mount(el, { K, rich, vi, zh, fit, shuffle }) {
      let turn = 0, list, got, msg;
      const start = () => { list = shuffle(RING); got = []; msg = turn ? "La bàn đã xoay! Kim đỏ vẫn chỉ hướng bắc." : "Kim đỏ chỉ hướng bắc. Tìm hướng nhé!"; draw(); };
      const draw = () => { const ask = list[got.length];
        el.innerHTML = `<div class="cm"><div class="cm-d" style="--turn:${turn}deg"><i class="cm-n" aria-hidden="true"></i>${RING.map((d, i) => { const a = (i * 90 + turn) * Math.PI / 180; return `<button type="button" data-d="${d}" style="left:${50 + 38 * Math.sin(a)}%;top:${50 - 38 * Math.cos(a)}%" class="${got.includes(d) ? "is-got" : ""}" aria-label="${got.includes(d) ? D[d][3] : `Hướng thứ ${i + 1} tính từ kim đỏ`}">${got.includes(d) || d === "北" ? zh(d) : "?"}</button>`; }).join("")}</div>
          <div class="cm-r">${ask ? `<p class="cm-q">${rich(`${ask}在哪儿？`)}</p>${vi(`Hướng ${D[ask][3]} ở đâu?`)}` : `<p class="cm-q">${rich("你真棒！")}</p><button type="button" class="btn btn-m yk" data-new>Xoay la bàn, chơi tiếp</button>`}<p class="cm-m" aria-live="polite">${msg}</p>${turn ? "" : `<p class="cm-k">${rich("上北、下南、左西、右东。")}${vi("Trên bắc, dưới nam, trái tây, phải đông.")}</p>`}</div></div>`; fit(); };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if ("new" in b.dataset) { turn = (turn + 90) % 360; start(); K.say(`${list[0]}在哪儿？`); return; }
        const d = b.dataset.d, ask = list[got.length]; if (!d || !ask) return;
        if (d !== ask) { msg = "Chưa đúng. Nhìn kim đỏ: đó là hướng bắc."; draw(); return; }
        got.push(d); msg = `Đúng rồi, hướng ${D[d][3]}!`; const next = list[got.length]; draw(); K.say(next ? [[d], [`${next}在哪儿？`]] : [[d], ["你真棒！"]]); });
      start();
    } });

  /* the enclosure: two or three pandas make one sentence */
  const some = (P, head) => P.map((z, i) => (i === 0 ? `${head}${z}，` : i === P.length - 1 ? `${P.length > 2 ? "还" : ""}有的${z.replace(/^有的/, "")}。` : `有的${z}，`));
  PcaYct.widget("pandas", { zh: "熊猫们在做什么？", vi: "Khu gấu trúc", cls: "on-main", note: "",
    mount(el, { K, x, rich, zh, src, slide, esc, fit, $ }) {
      const P = x.pandas.items; let on = [];
      const parts = () => some(on.map((i) => P[i][0]), "有的熊猫"), vn = () => `${on.map((i, n) => `${n === 0 ? "Có con gấu trúc" : n === 2 ? "còn có con" : "có con"} ${P[i][1]}`).join(", ")}.`;
      const draw = () => { el.innerHTML = `<div class="pd">${slide ? "" : `<p class="pd-note">${esc(x.pandas.note)}</p>`}<ul>${P.map(([z, v, p], i) => `<li><button type="button" data-p="${i}" aria-pressed="${on.includes(i)}"><img src="${src(p)}" alt="${esc(v)}">${on.includes(i) ? `<b>${on.indexOf(i) + 1}</b>` : ""}${zh(z)}<small>${esc(v)}</small></button></li>`).join("")}</ul>
        <div class="pd-say" aria-live="polite">${on.length > 1 ? `<p>${rich(parts().join(""))}</p><p class="vi">${esc(vn())}</p><button type="button" class="btn btn-m yk" data-hear>Nghe lại</button>` : `<p>${on.length ? "Chạm thêm một con nữa." : "Chạm con gấu trúc đầu tiên."}</p>`}</div></div>`; fit(); };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const all = () => K.say(parts().map((t) => [t])); if ("hear" in b.dataset) return all();
        const i = +b.dataset.p, n = on.indexOf(i); if (n >= 0) on.splice(n, 1); else { if (on.length === 3) on = []; on.push(i); } draw(); if (on.length > 1) all(); $(`[data-p="${i}"]`, el).focus({ preventScroll: true }); });
      draw();
    } });

  /* what the class wants to be: one tap is one child; then the summary */
  PcaYct.widget("jobs", { zh: "你将来想当什么？", vi: "Lớp mình muốn làm nghề gì?", cls: "on-pale", note: "",
    mount(el, { K, x, rich, zh, src, slide, esc, fit, $ }) {
      const J = x.jobs.items; let n = {}, sum = false;
      const top = () => Object.keys(n).sort((a, b) => n[b] - n[a]).slice(0, 3).map(Number), parts = () => { const T = top().map((i) => J[i][0]); return T.map((z, i) => `${i === 0 ? "我们班" : i === 2 ? "还" : ""}有的想当${z}${i === T.length - 1 ? "。" : "，"}`); };
      const draw = () => { const k = Object.keys(n).length;
        el.innerHTML = `<div class="jb">${slide ? "" : `<p class="jb-note">${esc(x.jobs.note)}</p>`}<ul>${J.map(([z, v, p], i) => `<li><button type="button" data-j="${i}"><img src="${src(p)}" alt="${esc(v)}">${n[i] ? `<b>${n[i]}</b>` : ""}${zh(z)}<small>${esc(v)}</small></button></li>`).join("")}</ul>
        <div class="jb-say" aria-live="polite">${sum && k > 1 ? `<p>${rich(parts().join(""))}</p>` : `<p>${k > 1 ? "Đủ rồi! Bạn nào nói câu tổng kết?" : "Chạm nghề mỗi bạn vừa nói."}</p>`}<p class="jb-go"><button type="button" class="btn btn-a yk" data-sum${k > 1 ? "" : " disabled"}>Câu tổng kết</button>${k ? '<button type="button" class="yk" data-new>Hỏi lại từ đầu</button>' : ""}</p></div></div>`; fit(); };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if ("new" in b.dataset) { n = {}; sum = false; return draw(); } if ("sum" in b.dataset) { sum = true; draw(); K.say(parts().map((t) => [t])); return; }
        const i = +b.dataset.j; n[i] = (n[i] || 0) + 1; sum = false; draw(); K.say(J[i][0]); $(`[data-j="${i}"]`, el).focus({ preventScroll: true }); });
      draw();
    } });

  /* the dice on the four-directions board */
  const N = ["一", "两", "三", "四", "五", "六"], VN = ["một", "hai", "ba", "bốn", "năm", "sáu"], DOTS = [[4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
  PcaYct.widget("dice", { zh: "东南西北", vi: "Tung xúc xắc, đi theo hướng", cls: "on-pale", note: "",
    mount(el, { K, x, rich, vi, zh, slide, esc, fit }) {
      let d = "", n = 0, open = false; const B = ["东", "南", "西", "北"], say = () => `往${d}走${N[n]}步。`;
      const draw = () => { el.innerHTML = `<div class="dc"><ul class="dc-b">${B.map((c, i) => `<li class="q${i}${d === c ? " is-on" : ""}">${zh(c)}${d === c ? `<span class="die" role="img" aria-label="${VN[n]} chấm">${Array.from({ length: 9 }, (_, k) => `<i${DOTS[n].includes(k) ? ' class="is-dot"' : ""}></i>`).join("")}</span>` : ""}</li>`).join("")}</ul>
        <div class="dc-r">${slide ? "" : `<p>${esc(x.dice.note)}</p>`}<button type="button" class="btn btn-a yk" data-roll>Tung xúc xắc</button><div class="dc-say" aria-live="polite">${d ? (open ? `<p>${rich(say())}</p>${vi(`Đi về phía ${D[d][3]} ${VN[n]} bước.`)}` : '<p>Nói câu này bằng tiếng Trung, rồi đi!</p><button type="button" class="btn btn-m yk" data-open>Kiểm tra câu</button>') : "<p>Hai bạn một cặp, thay nhau tung.</p>"}</div></div></div>`; fit(); };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if ("roll" in b.dataset) { d = pick(B); n = Math.floor(Math.random() * 6); open = false; draw(); el.querySelector("[data-roll]").focus({ preventScroll: true }); } else if ("open" in b.dataset) { open = true; draw(); K.say(say()); } });
      draw();
    } });

  /* the panda's letter: five gaps, one after another */
  PcaYct.widget("letter", { zh: "写一写", vi: "Lá thư của gấu trúc", cls: "on-main", note: "",
    mount(el, { K, x, rich, vi, zh, src, slide, esc, fit }) {
      const L = x.letter; let at = 0, miss = [];
      const full = () => { let k = 0; return L.text.map((t) => [t.replace(/___/g, () => L.gaps[k++][0])]); };
      const draw = () => { let k = 0; const end = at === L.gaps.length;
        el.innerHTML = `<div class="lt">${slide ? "" : `<p class="lt-note">${esc(L.note)}</p>`}<div class="lt-p"><img src="${src("letter-panda")}" alt=""><div>${L.text.map((t) => `<p>${t.split("___").map((s, i, A) => `${rich(s)}${i < A.length - 1 ? ((j) => `<span class="lt-g${j < at ? " is-in" : j === at ? " is-now" : ""}">${j < at ? zh(L.gaps[j][0]) : `<small>${L.gaps[j][1]}</small>`}</span>`)(k++) : ""}`).join("")}</p>`).join("")}<p class="lt-s">${L.sign.map((s) => rich(s)).join("<br>")}</p></div></div>
        <div class="lt-t">${end ? `<p>${vi(L.vi)}</p><button type="button" class="btn btn-m yk" data-hear>Nghe cả lá thư</button>` : L.tiles.map((c) => `<button type="button" class="yk" data-c="${c}" lang="zh-CN"${miss.includes(c) || L.gaps.slice(0, at).some((g) => g[0] === c) ? " disabled" : ""}>${c}</button>`).join("")}<span class="lt-m" aria-live="polite">${end ? "" : miss.length ? `Chữ này không đọc là ${L.gaps[at][1]}. Thử chữ khác nhé!` : `Chữ nào đọc là ${L.gaps[at][1]}?`}</span></div></div>`; fit(); };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b || b.dataset.say) return; if ("hear" in b.dataset) return K.say([...full(), ...L.sign.map((s) => [s])]); const c = b.dataset.c; if (!c) return;
        if (c === L.gaps[at][0]) { at++; miss = []; K.say(at === L.gaps.length ? [...full(), ...L.sign.map((s) => [s])] : c); } else miss.push(c); draw(); });
      draw();
    } });

  /* the book's test, part 1: read the starred sentence, hear the recording, true or false */
  PcaYct.widget("listen", { zh: "听一听", vi: "Nghe rồi chọn đúng hay sai (phần Nghe)", cls: "on-pale", note: "",
    mount(el, { K, x, rich, vi, hear, slide, esc, fit }) {
      const L = x.listen, T = L.items, done = {}; let at = 0;
      const one = (t, i) => `<li data-i="${i}"><b class="ls-n">${i + 1}</b><div><p class="ls-star"><span aria-hidden="true">★</span>${rich(t.star)}</p>
        <div class="ls-do"><button type="button" class="ls-tf is-hear" data-hear>Nghe</button>${[true, false].map((v) => `<button type="button" class="ls-tf${done[i] && v === t.a ? " is-right" : ""}" data-v="${v}"${done[i] ? " disabled" : ""}>${v ? "✓ Đúng" : "✗ Sai"}</button>`).join("")}</div>
        <div class="fb${done[i] ? " is-ok" : ""}" aria-live="polite">${done[i] ? `<p>${done[i] === 1 ? "Đúng rồi!" : `Đáp án: ${t.a ? "✓ Đúng" : "✗ Sai"}.`}</p><p class="ls-script">${hear(t.say)}<span>${rich(t.say)}</span></p>${vi(t.vi)}` : ""}</div></div></li>`;
      const draw = () => { el.innerHTML = `${slide ? "" : `<p class="ls-lead">${esc(L.note)}</p>`}<ol class="ls">${slide ? one(T[at], at) : T.map(one).join("")}</ol>${slide ? `<p class="tk-nav"><button type="button" class="btn btn-m" data-turn="-1"${at ? "" : " disabled"}>‹ Câu trước</button><span>${at + 1} / ${T.length}</span><button type="button" class="btn btn-m" data-turn="1"${at < T.length - 1 ? "" : " disabled"}>Câu sau ›</button></p>` : ""}`; fit(); };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b || b.dataset.say) return; if (b.dataset.turn) { at += +b.dataset.turn; return draw(); }
        const i = +b.closest("[data-i]").dataset.i, t = T[i]; if ("hear" in b.dataset) return K.say(t.say); if (b.dataset.v) { done[i] = b.dataset.v === String(t.a) ? 1 : 2; draw(); K.say(t.say); } });
      draw();
    } });
})();
