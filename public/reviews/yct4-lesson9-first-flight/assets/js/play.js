/* YCT 4 Lesson 9, the game of this unit: thirteen hours of flight from home to Beijing (book page 44), one press per hour */
(() => {
  PcaYct.badge = '<svg class="plane-b" viewBox="0 0 48 48" aria-hidden="true"><circle class="o" cx="24" cy="24" r="21"/><path class="c" d="M38 22.5 27 21l-6-10h-3l3 10-7 .8-2.6-3.4H9l1.8 5.6L9 29.6h2.4L14 26.2l7 .8-3 10h3l6-10 11-1.5c1.2-.2 1.2-2.8 0-3z"/></svg>';
  const N = ["一", "两", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二", "十三"];
  const PLANE = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M44 22 30 20.4 22 7h-4l4.2 13.4-9.4 1-3.4-4.6H6l2.4 7.2L6 31.2h3.4l3.4-4.6 9.4 1L18 41h4l8-13.4L44 26c1.6-.3 1.6-3.7 0-4z"/></svg>';
  PcaYct.widget("flight", { zh: "飞了几个小时？", vi: "Chuyến bay mười ba tiếng", cls: "on-main", note: "Mỗi lần bấm “Bay một tiếng”, máy bay bay thêm một tiếng và đọc to số giờ. Bay đủ mười ba tiếng là đến Bắc Kinh.",
    mount(el, { K, U, rich, vi, $, $$ }) { const F = U.flight; let h = 0;
      el.innerHTML = `<div class="fl"><div class="fl-sky"><span class="fl-end is-from">${rich(F.from)}</span><ol class="fl-hours" aria-hidden="true">${N.map((_, i) => `<li><b>${i + 1}</b></li>`).join("")}</ol><span class="fl-end is-to">${rich(F.to)}</span><span class="fl-plane">${PLANE}</span></div>
        <div class="fl-side"><p class="fl-say" aria-live="polite"></p><div class="fl-b"><button type="button" class="btn btn-a" data-fly>Bay một tiếng</button><button type="button" class="btn btn-line" data-again>Bay lại từ đầu</button></div></div></div>`;
      const show = (talk) => { el.style.setProperty("--h", h / F.hours); $$(".fl-hours li", el).forEach((li, i) => li.classList.toggle("is-on", i < h)); $(".fl-plane", el).classList.toggle("is-down", h === F.hours);
        $(".fl-say", el).innerHTML = !h ? `${rich("我们是坐飞机去的。")}${vi("Chúng tớ đi bằng máy bay. Bấm để cất cánh!")}` : h < F.hours ? `<output>${h} / ${F.hours}</output>${rich(`飞了${N[h - 1]}个小时。`)}${vi(`Đã bay ${h} tiếng.`)}` : `<output>${F.hours} / ${F.hours}</output>${rich(F.done)}${vi(F.doneVi)}`;
        $("[data-fly]", el).disabled = h === F.hours; if (talk) K.say(h === F.hours ? F.done : `飞了${N[h - 1]}个小时。`); };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-fly]") && h < F.hours) { h++; show(true); } else if (e.target.closest("[data-again]")) { h = 0; show(false); } });
      show(false);
    } });
})();
