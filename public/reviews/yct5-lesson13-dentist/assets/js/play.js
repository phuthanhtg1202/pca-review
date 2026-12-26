/* YCT 5 Lesson 13, games of this unit: the open mouth on the dental chair (book page 100), the night Mingming fell ill in the right order (page 101),
   先 in the right place (page 102), the doctor's and the patient's baskets (page 102), the chart of going to the doctor (page 103),
   the riddle of the chant (page 104), and the listening and writing parts of the book's test (pages 105 and 106) */
(() => {
  PcaYct.badge = '<svg class="tth" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M15 7c-6 0-9 5-8 11 1 5 3 9 4 15 1 6 2 9 5 9 3 0 3-8 8-8s5 8 8 8c3 0 4-3 5-9 1-6 3-10 4-15 1-6-2-11-8-11-4 0-6 2-9 2s-5-2-9-2z"/></svg>';
  const say1 = (K, t, w) => K.say(w ? [[t, w]] : [[t]]);

  /* the dental chair: six teeth from the front to the very back; the last one is bad */
  const TEETH = 6, BAD = TEETH - 1;
  PcaYct.widget("chair", { zh: "这儿疼吗？", vi: "Răng nào bị sâu?", cls: "on-pale", note: "Há miệng thật to! Chạm vào từng chiếc răng, bác sĩ sẽ hỏi 这儿疼吗？. Tìm chiếc răng bị sâu rồi hàn lại nhé.",
    mount(el, { K, rich, vi, zh, src, line, talk, $ }) {
      let seen = new Set(), state = "ask", said = [["yayi", "小朋友，你哪儿不舒服？", "Cháu ơi, cháu thấy khó chịu ở đâu?"], ["mingming", "我牙疼。", "Cháu bị đau răng ạ."]];
      const pic = (i) => (i === BAD && state === "fixed" ? "t-fixed" : i === BAD && state !== "ask" ? "t-bad" : "t-good");
      const draw = () => { el.innerHTML = `<div class="ch"><ol class="yb ch-say" aria-live="polite">${said.map((l, j) => line(l, j)).join("")}</ol>
        <div class="ch-jaw"><span class="ch-end">${zh("前面")}<small>phía trước</small></span><div class="ch-row" role="group" aria-label="Hàm răng, từ phía trước vào trong cùng">${Array.from({ length: TEETH }, (_, i) => `<button type="button" class="ch-t${seen.has(i) ? " is-seen" : ""}${i === BAD && state !== "ask" ? (state === "fixed" ? " is-fixed" : " is-bad") : ""}" data-t="${i}" style="--i:${i}" aria-label="Răng số ${i + 1}${i === BAD ? ", trong cùng" : ""}"><img src="${src(pic(i))}" alt=""></button>`).join("")}</div><span class="ch-end">${zh("最里面")}<small>trong cùng</small></span></div>
        <div class="ch-go">${state === "bad" ? `<button type="button" class="btn btn-a yk" data-fix>${rich("补牙")} <small>Hàn răng</small></button>` : state === "fixed" ? `<p>${rich("你真棒！")} ${vi("Răng hàn xong rồi. Nhớ đánh răng thật kỹ nhé!")}</p><button type="button" class="btn btn-m yk" data-new>Khám lại từ đầu</button>` : `<p>${vi(seen.size ? `Đã khám ${seen.size} chiếc răng. Thử chiếc ở sâu hơn xem!` : "Bắt đầu từ chiếc răng phía trước.")}</p>`}</div></div>`; };
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-new]")) { seen = new Set(); state = "ask"; said = ([["yayi", "小朋友，你哪儿不舒服？", "Cháu ơi, cháu thấy khó chịu ở đâu?"], ["mingming", "我牙疼。", "Cháu bị đau răng ạ."]]); draw(); K.say(talk(said)); return; }
        if (e.target.closest("[data-fix]")) { state = "fixed"; said = [["yayi", "我先帮你补牙，一会儿护士教你怎么刷牙。", "Bác hàn răng cho cháu trước, lát nữa cô y tá dạy cháu cách đánh răng."], ["mingming", "好了！牙不疼了。", "Xong rồi! Răng hết đau rồi."]]; draw(); K.say(talk(said)); return; }
        const b = e.target.closest("[data-t]"); if (!b || state === "fixed") return; const i = +b.dataset.t; seen.add(i);
        said = i === BAD ? [["yayi", "这儿疼吗？", "Chỗ này có đau không?"], ["mingming", "疼！", "Đau ạ!"], ["yayi", "你最里面的牙坏了。", "Chiếc răng trong cùng của cháu bị sâu rồi."]] : [["yayi", "这儿疼吗？", "Chỗ này có đau không?"], ["mingming", "不疼。", "Không đau ạ."]];
        if (i === BAD) state = "bad"; draw(); K.say(talk(said)); const f = $(`[data-t="${i}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* the night Mingming fell ill: tap the six pictures in the order of the speech */
  PcaYct.widget("night", { zh: "排一排", vi: "Xếp lại đêm bị ốm", cls: "on-main", note: "",
    mount(el, { K, x, rich, vi, src, shuffle, talk }) {
      const S = x.night.steps; let order, got, msg;
      const start = () => { order = shuffle(S.map((_, i) => i)); got = 0; msg = "Chuyện gì xảy ra trước tiên?"; draw(); };
      const draw = () => { el.innerHTML = `<div class="nt"><p class="nt-lead">${K.esc(x.night.note)}</p><ol class="nt-done">${S.map((s, i) => `<li class="${i < got ? "is-in" : ""}"><b>${i + 1}</b>${i < got ? rich(s[0]) : ""}</li>`).join("")}</ol>
        <ul class="nt-cards">${order.map((i) => `<li><button type="button" class="nt-c${i < got ? " is-used" : ""}" data-s="${i}"${i < got ? " disabled" : ""}><img src="${src(S[i][2])}" alt="${K.esc(S[i][1])}">${rich(S[i][0])}<small>${K.esc(S[i][1])}</small></button></li>`).join("")}</ul>
        <p class="nt-msg" aria-live="polite">${msg}</p>${got === S.length ? '<button type="button" class="btn btn-m yk" data-new>Xếp lại</button>' : ""}</div>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-new]")) return start(); const b = e.target.closest("[data-s]"); if (!b) return; const i = +b.dataset.s;
        if (i !== got) { b.classList.add("is-no"); msg = "Chưa phải đâu. Nghe lại bài kể rồi thử nhé!"; el.querySelector(".nt-msg").textContent = msg; K.say(S[i][0]); return; }
        got++; msg = got === S.length ? `Xếp đúng cả sáu bức tranh! ${vi("Nghe lại cả bài Minh Minh kể nào.")}` : `Đúng rồi! ${vi(`Bước ${got}: ${S[i][1]}. Tiếp theo là gì?`)}`; draw();
        if (got === S.length) K.say(talk(x.dialogue)); else K.say(S[i][0]); });
      start();
    } });

  /* Let's choose: where does 先 go? */
  PcaYct.widget("xian", { zh: "先在哪儿？", vi: "Đặt 先 vào đúng chỗ", cls: "on-pale", note: "",
    mount(el, { K, x, rich, vi, zh, $ }) {
      const X = x.xian, done = {};
      const draw = () => { el.innerHTML = `<p class="xn-lead">${K.esc(X.note)}</p><ol class="xn">${X.items.map((t, n) => `<li data-n="${n}"><b class="xn-n">${n + 1}</b><p class="xn-s">${done[n] ? rich(t.full).replace("<ruby>先<rt", '<ruby class="xn-x">先<rt') : `${t.lead ? `<span>${rich(t.lead)}</span>` : ""}${t.parts.map((p, i) => `<button type="button" class="xn-slot" data-s="${"ABCD"[i]}" aria-label="Chỗ ${"ABCD"[i]}">${"ABCD"[i]}</button><span>${rich(p)}</span>`).join("")}`}</p><p class="fb${done[n] ? " is-ok" : ""}" aria-live="polite">${done[n] ? `Đúng rồi, chỗ ${t.a}! ${vi(t.vi)}` : ""}</p></li>`).join("")}</ol>`;};
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-s]"); if (!b) return; const li = b.closest("li"), n = +li.dataset.n, t = X.items[n];
        if (b.dataset.s !== t.a) { b.disabled = true; b.classList.add("is-wrong"); $(".fb", li).textContent = `Chỗ ${b.dataset.s} chưa đúng. Đọc thử câu rồi chọn lại nhé!`; return; }
        done[n] = true; draw(); K.say(t.full); });
      draw();
    } });

  /* Let's categorize: the doctor's basket and the patient's basket */
  PcaYct.widget("sort", { zh: "放一放", vi: "Giỏ của bác sĩ, giỏ của người bệnh", cls: "on-main", note: "",
    mount(el, { K, U, x, rich, vi, zh, shuffle, hear }) {
      const S = x.sort; let order, got, msg, bad;
      const start = () => { order = shuffle(S.items.map((_, i) => i)); got = []; bad = false; msg = "Câu này ai nói? Thả vào giỏ nào?"; draw(); };
      const draw = () => { const cur = S.items[order[0]], done = !order.length;
        el.innerHTML = `<div class="so"><p class="so-lead">${K.esc(S.note)}</p><div class="so-card${bad ? " is-bad" : ""}">${done ? `<p class="so-done">${rich("你真棒！")} ${vi("Xếp xong cả mười câu. Giờ dùng các câu này đóng vai đi khám bệnh nhé!")}</p><button type="button" class="btn btn-m yk" data-new>Xếp lại</button>` : `<p class="so-s">${hear(cur[0])}${rich(cur[0])}</p><p class="so-msg" aria-live="polite">${msg}</p><p class="so-n">${got.length} / ${S.items.length}</p>`}</div>
          <ol class="so-b">${S.baskets.map(([k, z, v]) => `<li><button type="button" class="so-go" data-b="${k}"${done ? " disabled" : ""}><img src="${U.cast[k].image}" alt="">${zh(z)}<small>${K.esc(v)}</small></button><ul>${got.filter((i) => S.items[i][1] === k).map((i) => `<li>${rich(S.items[i][0])}</li>`).join("")}</ul></li>`).join("")}</ol></div>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-new]")) return start(); if (e.target.closest("[data-say]")) return;
        const b = e.target.closest("[data-b]"); if (!b || !order.length) return; const cur = S.items[order[0]], who = S.baskets.find((y) => y[0] === cur[1]);
        if (b.dataset.b !== cur[1]) { bad = true; msg = `Chưa đúng. Câu này là của ${who[2]}: ${K.esc(cur[2])}`; draw(); say1(K, cur[0], cur[1]); return; }
        got.push(order.shift()); bad = false; msg = `Đúng rồi! Câu của ${who[2]}: ${K.esc(cur[2])}`; draw(); say1(K, cur[0], cur[1]); });
      start();
    } });

  /* Let's summarize: why you fall ill, what hurts, the doctor, what the doctor does */
  const CURE = { 补牙: "医生帮我补牙", 开药: "医生给我开药", 打针: "医生给我打针", 在家休息: "医生让我在家休息" };
  const chartSay = (r, cure) => `我${r[0]}，${r[2]}，去医院看医生，${CURE[cure]}。`;
  PcaYct.widget("chart", { zh: "说一说", vi: "Sơ đồ đi khám bệnh", cls: "on-pale", note: "",
    mount(el, { K, x, rich, vi, zh, hear }) {
      const C = x.chart, R = C.rows; let pick, at, msg;
      const start = () => { pick = R.map((r, i) => (i ? [null, null] : [r[2], r[3][0]])); at = 1; msg = "Hàng 1: ăn nhiều kem quá thì bị làm sao?"; draw(); };
      const box = (t, cls = "") => `<span class="cs-box ${cls}">${t ? rich(t) : "?"}</span>`;
      const draw = () => { const r = R[at], done = at >= R.length, need = done ? null : pick[at][0] ? "cure" : "ill";
        el.innerHTML = `<div class="cs"><p class="cs-lead">${K.esc(C.note)}</p><ol class="cs-rows">${R.map((y, i) => `<li class="${i === at ? "is-now" : ""}${pick[i][1] ? " is-done" : ""}"><b>${i ? i : "Mẫu"}</b>${box(y[0], "is-why")}<i aria-hidden="true">→</i>${box(pick[i][0])}<i aria-hidden="true">→</i>${box("去医院看医生", "is-mid")}<i aria-hidden="true">→</i>${box(pick[i][1])}${pick[i][1] ? hear(chartSay(y, pick[i][1])) : ""}</li>`).join("")}</ol>
          ${done ? `<p class="cs-msg">${rich("你真棒！")} ${vi("Sơ đồ xong rồi. Nói cả hàng cho bạn nghe nhé!")}</p><button type="button" class="btn btn-m yk" data-new>Làm lại</button>` : `<p class="cs-msg" aria-live="polite">${msg}</p><div class="cs-opts">${(need === "ill" ? C.ills : C.cures).map(([z, v]) => `<button type="button" class="yk" data-o="${need}:${z}">${zh(z)}<small>${K.esc(v)}</small></button>`).join("")}</div>`}</div>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-new]")) return start(); const b = e.target.closest("[data-o]"); if (!b) return; const [k, z] = b.dataset.o.split(":"), r = R[at];
        if (k === "ill") { if (z !== r[2]) { b.disabled = true; msg = `Chưa đúng. ${K.esc(r[1])} thì thường bị gì nhỉ? Thử lại nhé!`; el.querySelector(".cs-msg").textContent = msg; return; } pick[at][0] = z; msg = `Đúng rồi! Đến bệnh viện, bác sĩ sẽ làm gì?`; draw(); K.say(`${r[0]}，${z}。`); return; }
        if (!r[3].includes(z)) { b.disabled = true; msg = "Bác sĩ thường không làm thế đâu. Chọn cách khác nhé!"; el.querySelector(".cs-msg").textContent = msg; return; }
        pick[at][1] = z; const t = chartSay(r, z); at++; msg = at < R.length ? `Tốt lắm! Hàng ${at}: ${K.esc(R[at][1])} thì bị làm sao?` : ""; draw(); K.say(t); });
      start();
    } });

  /* the chant is a riddle: open the clues one by one, then guess */
  PcaYct.widget("riddle", { zh: "猜一猜", vi: "Đố vui: là cái gì?", cls: "on-main", note: "",
    mount(el, { K, x, rich, vi, src }) {
      const R = x.riddle; let n, won, msg;
      const start = () => { n = 1; won = false; msg = "Đoán được chưa? Chưa thì mở thêm gợi ý."; draw(); };
      const draw = () => { el.innerHTML = `<div class="rd"><p class="rd-lead">${K.esc(R.note)}</p><ol class="rd-clues">${R.clues.map(([t, v], i) => `<li class="${i < n || won ? "is-open" : ""}">${i < n || won ? `<button type="button" data-say="${K.esc(t)}">${rich(t)}</button>${vi(v)}` : `<span>Gợi ý ${i + 1}</span>`}</li>`).join("")}</ol>
        ${won || n >= R.clues.length ? "" : '<button type="button" class="btn btn-m yk" data-more>Gợi ý tiếp</button>'}
        <ul class="rd-opts">${R.opts.map(([z, v, p]) => `<li><button type="button" class="rd-o${won && z === R.a ? " is-right" : ""}" data-o="${z}"${won ? " disabled" : ""}><img src="${src(p)}" alt="">${rich(z)}<small>${K.esc(v)}</small></button></li>`).join("")}</ul>
        <p class="rd-msg${won ? " is-ok" : ""}" aria-live="polite">${msg}</p>${won ? '<button type="button" class="btn btn-m yk" data-new>Đố lại</button>' : ""}</div>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-new]")) return start();
        if (e.target.closest("[data-more]")) { n++; draw(); K.say(R.clues[n - 1][0]); return; }
        const b = e.target.closest("[data-o]"); if (!b) return; const z = b.dataset.o;
        if (z !== R.a) { b.disabled = true; b.classList.add("is-wrong"); const t = `不对，不是${z}。`; msg = `${rich(t)} ${vi(`Không phải ${R.opts.find((o) => o[0] === z)[1]} đâu.`)}`; el.querySelector(".rd-msg").innerHTML = msg; K.say(t); return; }
        won = true; msg = `${rich("猜对了，是药片。")} ${vi("Đoán đúng rồi, là viên thuốc!")}`; draw(); K.say("猜对了，是药片。"); });
      start();
    } });

  /* the book's test, part 1: read the starred sentence, hear the recording, true or false */
  PcaYct.widget("listen", { zh: "听一听", vi: "Nghe rồi chọn đúng hay sai", cls: "on-pale", note: "",
    mount(el, { K, x, rich, vi, hear }) {
      const L = x.listen, done = {};
      const draw = () => { el.innerHTML = `<p class="ls-lead">${K.esc(L.note)}</p><ol class="ls">${L.items.map((t, i) => `<li data-i="${i}"><b class="ls-n">${i + 1}</b><p class="ls-star"><span aria-hidden="true">★</span>${rich(t.star)}</p>
        <div class="ls-do"><button type="button" class="btn btn-m" data-hear>Nghe</button>${[true, false].map((v) => `<button type="button" class="ls-tf${done[i] && v === t.a ? " is-right" : ""}" data-v="${v}"${done[i] ? " disabled" : ""}>${v ? "✓ Đúng" : "✗ Sai"}</button>`).join("")}</div>
        <div class="ls-fb fb${done[i] ? " is-ok" : ""}" aria-live="polite">${done[i] ? `<p>${done[i] === 1 ? "Đúng rồi!" : `Đáp án: ${t.a ? "✓ Đúng" : "✗ Sai"}.`}</p><p class="ls-script">${hear(t.say)}${rich(t.say)}</p>${vi(t.vi)}` : ""}</div></li>`).join("")}</ol>`; };
      el.addEventListener("click", (e) => { const li = e.target.closest(".ls > li"); if (!li || e.target.closest(".ls-script")) return; const i = +li.dataset.i, t = L.items[i];
        if (e.target.closest("[data-hear]")) return K.say(t.say);
        const b = e.target.closest("[data-v]"); if (!b) return; done[i] = (b.dataset.v === String(t.a)) ? 1 : 2; draw(); K.say(t.say); });
      draw();
    } });

  /* the book's test, part 3: the pinyin over the gap, choose the character */
  PcaYct.widget("pinyin", { zh: "写一写", vi: "Nhìn pinyin, chọn chữ đúng", cls: "on-pale", note: "",
    mount(el, { K, x, rich, vi, zh, $ }) {
      const P = x.pinyin, done = {};
      const gap = (t, i) => rich(t.replace("___", `⟦${done[i] ? P.items[i].a : ""}⟧`)).replace(/⟦(.*?)⟧/, (_, y) => `<span class="py-gap${y ? " is-in" : ""}"><small>${P.items[i].py}</small>${y || "&nbsp;"}</span>`);
      const draw = () => { el.innerHTML = `<p class="py-lead">${K.esc(P.note)}</p><ol class="pg">${P.items.map((t, i) => `<li data-i="${i}"><b class="pg-n">${i + 1}</b><p class="pg-t">${gap(t.t, i)}</p><div class="pg-o">${t.o.map((o) => `<button type="button" data-o="${o}"${done[i] ? " disabled" : ""} class="${done[i] && o === t.a ? "is-right" : ""}">${zh(o, { bare: true })}</button>`).join("")}</div><p class="fb${done[i] ? " is-ok" : ""}" aria-live="polite">${done[i] ? `Đúng rồi! ${vi(t.vi)}` : ""}</p></li>`).join("")}</ol>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-o]"); if (!b) return; const li = b.closest("li"), i = +li.dataset.i, t = P.items[i];
        if (b.dataset.o !== t.a) { b.disabled = true; b.classList.add("is-wrong"); $(".fb", li).textContent = `Chữ này không đọc là ${t.py}. Thử chữ khác nhé!`; return; }
        done[i] = true; draw(); K.say(t.t.replace("___", t.a)); });
      draw();
    } });
})();
