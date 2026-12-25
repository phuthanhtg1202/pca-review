/* YCT 4 Lesson 11, the game of this unit: the growth chart on the bamboo post. Pangpang grows from a pink baby to a panda taller than us (book page 54). */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M20 4h8v40h-8z"/><path class="c" d="M20 15h8v3h-8zM20 30h8v3h-8z"/><path class="o" d="M28 12c8-6 14-5 16-3-6 1-10 4-16 7z"/></svg>';
  PcaYct.widget("grow", { zh: "它长得很快", vi: "Thước đo của Bàn Bàn", cls: "on-pale", note: "Bấm từng nấc trên thước: Bàn Bàn lớn dần. Cột xanh đậm là Bàn Bàn, cột hồng là chúng mình.",
    mount(el, { K, U, rich, vi, src, $, $$ }) { let at = 0;
      el.innerHTML = `<div class="gr"><figure class="gr-pic"><img alt=""></figure><div class="gr-side"><div class="gr-chart" aria-hidden="true"><div class="gr-bar is-panda"><i></i><b lang="zh-CN">胖胖</b></div><div class="gr-bar is-us"><i></i><b lang="zh-CN">我们</b></div></div>
        <ol class="gr-steps">${U.grow.map((_, i) => `<li><button type="button" class="yk" data-at="${i}" aria-pressed="false" aria-label="Nấc ${i + 1}">${i + 1}</button></li>`).join("")}</ol><div class="gr-say" aria-live="polite"></div></div></div>`;
      const show = (talk) => { const [t, v, p, pan, us] = U.grow[at]; $(".gr-pic img", el).src = src(p); $(".is-panda i", el).style.height = `${pan}%`; $(".is-us i", el).style.height = `${us}%`;
        $(".gr-say", el).innerHTML = `<button type="button" data-say="${t}">${rich(t)}</button>${vi(v)}`; $$("[data-at]", el).forEach((b, i) => b.setAttribute("aria-pressed", String(i === at))); if (talk) K.say(t); };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-at]"); if (!b) return; at = +b.dataset.at; show(true); });
      show(false);
    } });
})();
