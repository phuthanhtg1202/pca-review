/* YCT 5 Lesson 10, games of this unit: the study sprout that grows each time you learn (group work, book page 77, with the phrases of page 78),
   the blackboard of what the Chinese teacher often says (pair work, page 76), the 学习 mind map with a 3-minute timer (page 79)
   and the writing half of the book's test (page 82): put the words in order */
(() => {
  PcaYct.badge = '<svg class="leaf" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M8 40C8 20 22 8 42 6c0 22-12 34-34 34z"/><path class="c" d="M10 38 32 16"/></svg>';
  const SAY = "只要努力，你的汉语就会越来越好！";
  const H = [["认真听课", "我每天认真听课。", "Mỗi ngày mình chăm chú nghe giảng.", "say-1"], ["说汉语", "我每天说汉语。", "Mỗi ngày mình nói tiếng Trung.", "say-2"], ["做练习题", "我每天做汉语练习题。", "Mỗi ngày mình làm bài luyện tiếng Trung.", "say-3"],
    ["看汉语电影", "我每天看汉语电影。", "Mỗi ngày mình xem phim tiếng Trung.", "say-4"], ["聊天儿", "我经常和中国朋友聊天儿。", "Mình hay trò chuyện với bạn Trung Quốc.", "say-5"], ["去中国", "我想去中国生活。", "Mình muốn sang Trung Quốc sống.", "say-6"]];
  PcaYct.widget("sprout", { zh: "每天学一点儿", vi: "Chậu cây học tập", cls: "on-pale", note: "Mỗi ngày bạn học tiếng Trung thế nào? Chạm vào việc bạn làm. Mỗi việc là một lần tưới cây, cây lớn dần lên. Đủ sáu việc thì cây ra hoa!",
    mount(el, { K, rich, zh, vi, src, $ }) {
      const on = new Set(); let last = -1;
      const stage = () => (on.size >= H.length ? 3 : on.size >= 3 ? 2 : 1);
      const draw = () => { const n = on.size, full = n === H.length, t = full ? [SAY, "Chỉ cần chăm chỉ, tiếng Trung của bạn sẽ ngày càng giỏi!"] : last >= 0 ? [H[last][1], H[last][2]] : null;
        el.innerHTML = `<div class="gr${full ? " is-full" : ""}" style="--n:${n}"><div class="gr-pot"><img src="${src(`sprout-${stage()}`)}" alt="Chậu cây, ${n} trên ${H.length} lần tưới"><p class="gr-count"><b>${n}</b> / ${H.length}</p></div>
          <div class="gr-side"><div class="gr-say" aria-live="polite">${t ? `<button type="button" data-say="${t[0]}">${rich(t[0])}<small>${t[1]}</small></button>` : "<p>Cây còn nhỏ xíu. Chọn một việc để tưới cây nhé!</p>"}</div>
          <div class="gr-list" role="group" aria-label="Việc học mỗi ngày">${H.map(([z, , v, p], i) => `<button type="button" data-h="${i}" aria-pressed="${on.has(i)}"><img src="${src(p)}" alt="">${zh(z)}</button>`).join("")}</div>
          ${n ? '<button type="button" class="btn btn-m" data-again>Trồng lại</button>' : ""}</div></div>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-again]")) { on.clear(); last = -1; draw(); return; } const b = e.target.closest("[data-h]"); if (!b) return; const i = +b.dataset.h; last = i; on.add(i); draw();
        K.say(on.size === H.length ? [[H[i][1]], [SAY]] : [[H[i][1]]]); const f = $(`[data-h="${i}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  PcaYct.widget("board", { zh: "老师经常说……", vi: "Thầy cô hay nói gì?", cls: "on-main", note: "Sách: hai bạn cùng kể những câu thầy cô tiếng Trung hay nói trên lớp. Lật từng tấm thẻ trên bảng để nghe vài câu gợi ý, rồi nói thêm câu của lớp bạn.",
    mount(el, { K, x, rich, vi, $ }) {
      const B = x.board, open = new Set();
      const draw = () => { el.innerHTML = `<div class="bd"><ol class="bd-board">${B.map(([t, v], i) => `<li><button type="button" data-b="${i}" aria-expanded="${open.has(i)}">${open.has(i) ? `<span class="bd-t">${rich(t)}</span>${vi(v)}` : `<b>${i + 1}</b>`}</button></li>`).join("")}</ol>
        <p class="bd-foot">${open.size === B.length ? "Còn câu nào nữa? Nói với bạn ngồi cạnh nhé!" : `Đã lật ${open.size} / ${B.length} thẻ.`} <button type="button" class="btn btn-m" data-all>${open.size === B.length ? "Úp lại" : "Lật hết"}</button></p></div>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-all]")) { if (open.size === B.length) open.clear(); else B.forEach((_, i) => open.add(i)); draw(); return; }
        const b = e.target.closest("[data-b]"); if (!b) return; const i = +b.dataset.b; open.add(i); draw(); K.say(B[i][0]); const f = $(`[data-b="${i}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  PcaYct.widget("storm", { zh: "说一说“学习”", vi: "Sơ đồ tư duy: 学习", cls: "on-pale",
    mount(el, { K, x, rich, zh, vi, $, $$ }) {
      const S = x.storm, open = new Set(); let left = 0, timer = null, run = false, over = false;
      const clock = () => `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
      const draw = () => { el.innerHTML = `<div class="mm"><p class="lead mm-note">${rich(S.note)}</p><div class="mm-map"><button type="button" class="mm-mid" data-say="${S.center[0]}">${zh(S.center[0])}${vi(S.center[1])}</button>
        <ol class="mm-arms">${S.branches.map(([z, v, L], i) => `<li style="--i:${i}" class="${open.has(i) ? "is-open" : ""}"><button type="button" data-arm="${i}" aria-expanded="${open.has(i)}">${zh(z)}${vi(v)}</button>${open.has(i) ? `<ul>${L.map(([a, b]) => `<li><button type="button" data-say="${a}">${zh(a)}</button>${vi(b)}</li>`).join("")}</ul>` : ""}</li>`).join("")}</ol></div>
        <p class="mm-time"><span class="mm-clock" aria-live="polite">${run ? clock() : over ? "Hết giờ! Cặp nào kể được nhiều từ nhất?" : "3:00"}</span> <button type="button" class="btn btn-a" data-go>${run ? "Dừng" : "Bắt đầu 3 phút"}</button></p></div>`; };
      const end = () => { clearInterval(timer); timer = null; run = false; };
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-go]")) { over = false; if (run) { end(); draw(); return; } left = 180; run = true;
          timer = setInterval(() => { if (!el.isConnected) return end(); left--; if (left <= 0) { end(); over = true; draw(); K.say("时间到了！"); return; } const c = $(".mm-clock", el); if (c) c.textContent = clock(); }, 1000); draw(); return; }
        const a = e.target.closest("[data-arm]"); if (!a) return; const i = +a.dataset.arm; open.add(i); draw(); K.say([[S.branches[i][0]], ...S.branches[i][2].map((l) => [l[0]])]); const f = $(`[data-arm="${i}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  PcaYct.widget("compose", { zh: "连词成句", vi: "Xếp từ thành câu (bài viết)", cls: "on-main", note: "Bài viết trong sách: chạm vào các từ theo đúng thứ tự để thành câu. Chạm vào từ đã xếp để bỏ ra. Xếp xong thì bấm Kiểm tra.",
    mount(el, { K, x, rich, zh, vi, $ }) {
      const C = x.compose, bare = (s) => s.replace(/[，。！？]/g, ""); let r = 0, put = [], state = "", miss = 0;
      const draw = () => { const c = C[r], got = state === "ok" || state === "show", said = got ? (state === "ok" ? `${put.map((i) => c.words[i]).join("")}。` : c.a[0]) : "";
        el.innerHTML = `<div class="cp"><p class="cp-n">Câu ${r + 1} / ${C.length}</p><div class="cp-line${state === "ok" ? " is-ok" : state === "bad" ? " is-bad" : ""}" aria-live="polite">${got ? rich(said) : put.length ? put.map((i, k) => `<button type="button" data-out="${k}">${zh(c.words[i])}</button>`).join("") : '<span class="cp-hint">Chạm vào các từ bên dưới…</span>'}</div>
          <div class="cp-bank">${c.words.map((t, i) => `<button type="button" data-in="${i}"${put.includes(i) || got ? " disabled" : ""}>${zh(t)}</button>`).join("")}</div>
          <p class="fb${got ? " is-ok" : ""}">${got ? `${state === "ok" ? "Đúng rồi!" : "Đáp án:"} ${vi(c.vi)}${c.a.length > 1 ? ` <span class="cp-also">Cũng đúng: ${c.a.filter((s) => bare(s) !== bare(said)).map((s) => rich(s)).join(" ")}</span>` : ""}` : state === "bad" ? "Chưa đúng. Đổi chỗ vài từ rồi thử lại nhé!" : ""}</p>
          <div class="cp-go">${got ? "" : `<button type="button" class="btn btn-a" data-check${put.length === c.words.length ? "" : " disabled"}>Kiểm tra</button>${miss ? '<button type="button" class="btn btn-m" data-show>Xem đáp án</button>' : ""}`}<button type="button" class="btn btn-m" data-next>${r < C.length - 1 ? "Câu tiếp" : "Làm lại từ câu 1"}</button></div></div>`; };
      const go = (n) => { r = n; put = []; state = ""; miss = 0; draw(); };
      el.addEventListener("click", (e) => { const c = C[r], t = e.target;
        if (t.closest("[data-next]")) return go((r + 1) % C.length);
        if (t.closest("[data-show]")) { state = "show"; draw(); K.say(c.a[0]); return; }
        if (t.closest("[data-check]")) { const s = put.map((i) => c.words[i]).join(""); if (c.a.some((a) => bare(a) === s)) { state = "ok"; draw(); K.say(`${s}。`); } else { state = "bad"; miss++; draw(); } return; }
        const a = t.closest("[data-in]"); if (a) { put.push(+a.dataset.in); state = ""; draw(); K.say(c.words[+a.dataset.in]); const f = $("[data-in]:not([disabled])", el) || $("[data-check]", el); if (f) f.focus({ preventScroll: true }); return; }
        const o = t.closest("[data-out]"); if (o) { put.splice(+o.dataset.out, 1); state = ""; draw(); } });
      draw();
    } });
})();
