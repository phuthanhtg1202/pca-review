/* YCT 4 Lesson 5, games of this unit: the doll's house where each room has one job, and the family survey of page 25 */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="r" d="M24 4l20 17H4z"/><path class="o" d="M8 21h32v22H8z"/><rect class="c" x="18" y="27" width="12" height="16" rx="2"/></svg>';
  PcaYct.widget("house", { zh: "做家务", vi: "Ngôi nhà búp bê", cls: "on-pale", note: "Bấm “Nghe việc”, rồi bấm vào căn phòng cần làm việc đó.",
    mount(el, { K, U, rich, src, shuffle, $, $$ }) { const R = U.rooms; let q = shuffle(R.map((_, i) => i)), at = -1, done = new Set();
      el.innerHTML = `<div class="hs"><div class="hs-roof"><button type="button" class="btn btn-a" data-job>Nghe việc</button></div><ul>${R.map((r, i) => `<li><button type="button" data-room="${i}" aria-label="Căn phòng ${i + 1}"><img src="${src(r[4] + "-1")}" alt=""></button></li>`).join("")}</ul><p class="hs-m" aria-live="polite">Sáu căn phòng, sáu việc nhà.</p></div>`;
      const B = $$("[data-room]", el), job = $("[data-job]", el), msg = (t) => { $(".hs-m", el).innerHTML = t; };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return;
        if (b === job) { if (at < 0) { if (done.size === R.length) { done = new Set(); q = shuffle(q); B.forEach((x, i) => { x.classList.remove("is-ok"); $("img", x).src = src(R[i][4] + "-1"); }); } at = q.find((i) => !done.has(i)); job.textContent = "Nghe lại"; } msg(`${rich(R[at][0])}`); K.say(R[at][0]); return; }
        const i = +b.dataset.room; if (at < 0) { K.say(done.has(i) ? R[i][2] : R[i][0]); msg(`${rich(done.has(i) ? R[i][2] : R[i][0])} ${done.has(i) ? R[i][3] : R[i][1]}`); return; }
        if (i !== at) { msg(`${rich(R[at][0])} Không phải phòng này. Nhìn lại nhé.`); return; }
        done.add(i); at = -1; b.classList.add("is-ok"); $("img", b).src = src(R[i][4] + "-2"); job.textContent = done.size === R.length ? "Chơi lại" : "Việc tiếp theo"; msg(`${rich(R[i][2])} ${R[i][3]} ${done.size === R.length ? "Xong hết việc nhà!" : ""}`); K.say(R[i][2]); }); } });
  PcaYct.widget("survey", { zh: "做调查", vi: "Bảng hỏi cả nhà", cls: "on-pale", note: "Chọn một người, rồi chọn món người ấy thích ăn, thích uống, thích làm nhất. Hỏi thật ở nhà rồi điền nhé.",
    mount(el, { K, U, rich, zh, $, $$ }) { const { who, cols } = U.survey, A = {}; let w = 0, c = 0;
      el.innerHTML = '<div class="sv"><div class="sv-w"></div><div class="sv-b"><div class="sv-t"></div><div class="sv-o"></div></div><div class="sv-s" aria-live="polite"></div></div>';
      const draw = () => { const a = A[w] || []; $(".sv-w", el).innerHTML = who.map(([z, v], i) => `<button type="button" data-wh="${i}" aria-pressed="${i === w}" class="${(A[i] || []).filter((x) => x !== undefined).length === 3 ? "is-full" : ""}">${zh(z)}<small>${v}</small></button>`).join("");
        $(".sv-t", el).innerHTML = cols.map(([z, v], i) => `<button type="button" data-col="${i}" aria-pressed="${i === c}">${i === 2 ? zh("最爱做") : zh(z)}<small>${v}</small></button>`).join(""); $(".sv-o", el).innerHTML = cols[c][2].map(([z, v], i) => `<button type="button" data-op="${i}" aria-pressed="${a[c] === i}">${zh(z)}<small>${v}</small></button>`).join("");
        $(".sv-s", el).innerHTML = `<p>${rich(who[w][0])}${cols.map(([z], i) => `<span class="${a[i] === undefined ? "is-gap" : ""}">${a[i] === undefined ? `${rich(i === 2 ? "最爱" : z)}…` : rich(z + cols[i][2][a[i]][0])}</span>`).join("，")}。</p><button type="button" class="btn btn-m" data-read>Đọc cả câu</button>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset; let key = "";
        if (d.wh) { w = +d.wh; c = 0; key = `[data-wh="${w}"]`; K.say(who[w][0]); } else if (d.col) { c = +d.col; key = `[data-col="${c}"]`; } else if (d.op) { (A[w] ||= [])[c] = +d.op; key = `[data-op="${d.op}"]`; K.say(cols[c][0] + cols[c][2][+d.op][0]); } else { const a = A[w] || []; K.say([[who[w][0]], ...cols.flatMap(([z, , o], i) => (a[i] === undefined ? [] : [[z + o[a[i]][0]]]))]); return; }
        draw(); const f = $(key, el); if (f) f.focus({ preventScroll: true }); }); draw(); } });
})();
