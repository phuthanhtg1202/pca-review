/* the picture-prompt page: draws PCA_ART (assets/js/art-prompts.js) with a copy button each */
(() => {
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const list = document.getElementById("list");
  list.innerHTML = PCA_ART.map((a, i) => `<li><img src="${(window.PCA_PICS || {})[a.n] || `assets/img/${a.n}.webp`}" alt="" loading="lazy" width="${a.s[0]}" height="${a.s[1]}" style="height:auto"><div class="txt"><h2>${a.n}.webp</h2><p>${esc(a.vi)}</p><p class="soft">${a.s[0]} × ${a.s[1]} px. Dùng cho: ${esc(a.use)}.</p><p class="prompt" lang="en">${esc(a.t)}</p><button class="btn" type="button" data-i="${i}">Chép prompt</button></div></li>`).join("");
  list.addEventListener("click", async (e) => { const b = e.target.closest("[data-i]"); if (!b) return; const p = b.previousElementSibling; let ok = false;
    try { await navigator.clipboard.writeText(PCA_ART[b.dataset.i].t); ok = true; } catch { const r = document.createRange(); r.selectNodeContents(p); const s = getSelection(); s.removeAllRanges(); s.addRange(r); try { ok = document.execCommand("copy"); } catch { /* stays selected */ } }
    b.textContent = ok ? "Đã chép" : "Đã chọn, bấm Ctrl+C"; setTimeout(() => { b.textContent = "Chép prompt"; }, 1800); });
})();
