/* YCT 4 Lesson 10, the game of this unit: six frames of film that lost their reason (book page 50) */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M6 14h36v7a4 4 0 0 0 0 8v7H6v-7a4 4 0 0 0 0-8z"/><path class="c" d="M20 18l11 7-11 7z"/></svg>';
  PcaYct.widget("film", { zh: "因为……，所以……", vi: "Tìm lý do cho cảnh phim", cls: "on-main", note: "Đọc kết quả sau 所以, rồi chọn tấm vé có lý do hợp nhất. Đủ sáu cảnh là phim chạy.",
    mount(el, { K, U, rich, src, shuffle }) { const F = U.film, order = shuffle(F.map((_, i) => i)), done = new Set(); let at = 0, bad = "";
      const draw = () => { const [r, s, p, v] = F[at], ok = done.has(at); el.innerHTML = `<div class="fs"><ol class="fs-r">${F.map((f, i) => `<li><button type="button" data-fr="${i}" aria-label="Cảnh ${i + 1}" aria-pressed="${i === at}" class="${done.has(i) ? "is-lit" : ""}"><img src="${src(f[2])}" alt=""></button></li>`).join("")}</ol><div class="fs-m"><img src="${src(p)}" alt=""><p class="fs-t" aria-live="polite">${ok ? rich(`因为${r}，所以${s}。`) : `${rich("因为")} <i>?</i> ${rich(`所以${s}。`)}`}<small>${ok ? `${v}${done.size === F.length ? " Đủ sáu cảnh, phim chạy rồi!" : ""}` : bad || "Lý do là gì?"}</small></p></div><ul class="fs-k">${order.map((i) => `<li><button type="button" data-rs="${i}"${done.has(i) ? " disabled" : ""}>${rich(F[i][0])}</button></li>`).join("")}</ul>${done.size === F.length ? '<button type="button" class="btn btn-a yk" data-again>Chiếu lại từ đầu</button>' : ""}</div>`; };
      const line = (i) => `因为${F[i][0]}，所以${F[i][1]}。`;
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; bad = "";
        if (b.hasAttribute("data-again")) { done.clear(); at = 0; draw(); return; }
        if (b.dataset.fr) { at = +b.dataset.fr; draw(); if (done.has(at)) K.say(line(at)); return; }
        const i = +b.dataset.rs; if (done.has(at)) { const n = F.findIndex((_, j) => !done.has(j)); if (n < 0) return; at = n; }
        if (i === at) { done.add(i); draw(); K.say(line(i)); } else { bad = "Lý do này chưa hợp với cảnh phim. Thử vé khác nhé."; draw(); K.say(F[i][0]); } });
      draw(); } });
})();
