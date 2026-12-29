/* YCT 6 Lesson 7, games of this unit: the photo strip (landing and part 1: who is it, 大力, 小力 or both?)
   and the empty signs (part 2: 为了……，……挂了一个牌子。). The test exercises come from _kit/yct-test.js. */
(() => {
  PcaYct.badge = '<svg class="snap" viewBox="0 0 48 48" aria-hidden="true"><rect class="o" x="6" y="8" width="36" height="32" rx="4"/><circle class="c" cx="18" cy="24" r="6"/><circle class="c" cx="31" cy="24" r="6"/></svg>';

  /* the strip: four photos, three buttons; a right answer prints the sentence under the photo */
  const SHOT = [["booth-1", "大力", "这是大力，他的脸很圆。", "Đây là Đại Lực, mặt bạn ấy rất tròn."], ["booth-2", "小力", "这是小力，哥哥的脸比他圆。", "Đây là Tiểu Lực, mặt anh trai tròn hơn bạn ấy."],
    ["booth-3", "大力", "这是大力，我以为他是小力！", "Đây là Đại Lực, tớ cứ tưởng là Tiểu Lực!"], ["booth-4", "他们俩", "他们俩虽然不是双胞胎，但是很像。", "Hai bạn tuy không phải sinh đôi nhưng rất giống nhau."]];
  const WHO = [["大力", "Đại Lực"], ["小力", "Tiểu Lực"], ["他们俩", "Cả hai"]];
  PcaYct.widget("booth", { zh: "他是谁？", vi: "Buồng chụp ảnh: ai đây?", cls: "on-pale", note: "Chạm một tấm ảnh, nhìn kỹ khuôn mặt, rồi chọn tên. Mặt anh Đại Lực tròn hơn mặt Tiểu Lực đấy!",
    mount(el, { K, rich, vi, zh, src, hear, $ }) {
      let at = 0, bad = ""; const done = new Set();
      const draw = () => { const [, , t, v] = SHOT[at], ok = done.has(at);
        el.innerHTML = `<div class="bo"><div class="bo-strip" role="group" aria-label="Dải ảnh">${SHOT.map(([p], i) => `<button type="button" data-p="${i}" aria-pressed="${i === at}" aria-label="Ảnh ${i + 1}"><img src="${src(p)}" alt=""><b>${done.has(i) ? "✓" : i + 1}</b></button>`).join("")}</div>
          <div class="bo-ask"><p class="bo-q">${zh(at === 3 ? "他们是谁？" : "他是谁？")}</p><div class="bo-w">${WHO.map(([z, w]) => `<button type="button" class="yk" data-w="${z}"${ok || bad === z ? " disabled" : ""} aria-pressed="${ok && z === SHOT[at][1]}">${zh(z)}<small>${w}</small></button>`).join("")}</div>
          <div class="bo-say" aria-live="polite">${ok ? `${hear(t)}<span>${rich(t)}${vi(v)}</span>` : bad ? "<p>Chưa đúng. Nhìn lại khuôn mặt nhé!</p>" : ""}</div></div></div>`; };
      const focus = (q) => { const f = $(q, el); if (f) f.focus({ preventScroll: true }); };
      el.addEventListener("click", (e) => { const p = e.target.closest("[data-p]"), b = e.target.closest("[data-w]");
        if (p) { at = +p.dataset.p; bad = ""; draw(); return focus(`[data-p="${at}"]`); }
        if (!b) return; if (b.dataset.w === SHOT[at][1]) { done.add(at); bad = ""; draw(); K.say(SHOT[at][2]); } else { bad = b.dataset.w; draw(); } focus(done.has(at) ? `[data-p="${(at + 1) % SHOT.length}"]` : "[data-w]:not([disabled])"); });
      draw();
    } });

  /* the signs: read what somebody wants, choose the words for the board */
  PcaYct.widget("sign", { zh: "挂牌子", vi: "Treo bảng nào?", cls: "on-main", note: "Mỗi người muốn treo một tấm bảng. Đọc xem họ treo để làm gì, rồi chọn chữ viết lên bảng.",
    mount(el, { K, x, rich, vi, zh, hear, $ }) {
      const S = x.signs, done = new Set(); let at = 0, bad = -1;
      const said = (s) => `为了${s.goal}，${s.who}挂了一个牌子：${s.put}。`;
      const draw = () => { const s = S[at], ok = done.has(at);
        el.innerHTML = `<div class="sg-w"><div class="sg-tabs" role="group" aria-label="Các tấm bảng">${S.map((t, i) => `<button type="button" data-t="${i}" aria-pressed="${i === at}">${zh(t.who)}${done.has(i) ? " ✓" : ""}</button>`).join("")}</div>
          <div class="sg-duo"><figure><img src="${s.image}" alt=""><figcaption class="${ok ? "is-on" : ""}">${ok ? zh(s.put) : "？"}</figcaption></figure>
          <div class="sg-r"><p class="sg-goal">${rich(`为了${s.goal}，……`)}${vi(s.vi)}</p><div class="sg-o">${S.map((t, i) => `<button type="button" class="yk" data-o="${i}"${ok || bad === i ? " disabled" : ""}>${zh(t.put)}<small>${t.putVi}</small></button>`).join("")}</div>
          <div class="sg-say" aria-live="polite">${ok ? `${hear(said(s))}<span>${rich(said(s))}</span>` : bad >= 0 ? "<p>Bảng này chưa hợp. Đọc lại mục đích nhé!</p>" : ""}</div></div></div></div>`; };
      const focus = (q) => { const f = $(q, el); if (f) f.focus({ preventScroll: true }); };
      el.addEventListener("click", (e) => { const t = e.target.closest("[data-t]"), o = e.target.closest("[data-o]");
        if (t) { at = +t.dataset.t; bad = -1; draw(); return focus(`[data-t="${at}"]`); }
        if (!o) return; if (+o.dataset.o === at) { done.add(at); bad = -1; draw(); K.say(said(S[at])); focus(`[data-t="${(at + 1) % S.length}"]`); } else { bad = +o.dataset.o; draw(); focus("[data-o]:not([disabled])"); } });
      draw();
    } });

  /* everything these two games say is recorded */
  const L = window.PCA_UNIT.lessons; window.PCA_UNIT.extraSay.push(...SHOT.map((s) => s[2]), ...L[1].signs.map((s) => `为了${s.goal}，${s.who}挂了一个牌子：${s.put}。`));
})();
