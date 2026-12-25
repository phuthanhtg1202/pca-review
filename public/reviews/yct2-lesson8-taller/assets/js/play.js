/* YCT 2 Lesson 8, games of this unit: put the family in order of height, compare two ages with candles, and the table with your desk mate (book page 40) */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M4 42V32h10V22h10V12h20v30z"/><circle class="c" cx="35" cy="7" r="5"/></svg>';
  const F = [["哥哥", "Anh", "f-ge", 100], ["姐姐", "Chị", "f-jie", 88], ["明明", "Minh Minh", "f-ming", 74], ["弟弟", "Em trai", "f-di", 60], ["妹妹", "Em gái", "f-mei", 48], ["大黄", "Đại Hoàng", "f-dog", 32]];
  PcaYct.widget("family", { zh: "排一排", vi: "Ai cao nhất?", cls: "on-pale", note: "Cả nhà đứng lộn xộn. Chạm lần lượt từ người cao nhất đến thấp nhất, theo bài Minh Minh viết.",
    mount(el, { K, zh, rich, src, shuffle, $, $$ }) { let at, seq;
      const start = () => { at = 0; seq = shuffle(F.map((_, i) => i)); if (seq.every((v, i) => v === i)) seq.reverse(); el.innerHTML = `<div class="fam"><div class="fam-row">${seq.map((i) => `<button type="button" data-f="${i}" style="--h:${F[i][3]}"><img src="${src(F[i][2])}" alt=""><span>${zh(F[i][0])}<small>${F[i][1]}</small></span></button>`).join("")}</div><p class="fam-say" aria-live="polite">Ai cao nhất? Chạm vào người đó.</p></div>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-again]")) { start(); $("[data-f]", el).focus({ preventScroll: true }); return; } const b = e.target.closest("[data-f]"); if (!b || b.disabled) return; const i = +b.dataset.f, out = $(".fam-say", el);
        if (i !== at) { b.classList.remove("is-no"); void b.offsetWidth; b.classList.add("is-no"); out.textContent = "Chưa phải. Đọc lại bài rồi thử nhé!"; return; }
        b.disabled = true; b.classList.add("is-in"); b.dataset.n = i + 1; at++; if (i) { const s = `${F[i - 1][0]}比${F[i][0]}高。`; out.innerHTML = `${rich(s)}${at === F.length ? ' <button type="button" class="yk" data-again>Xếp lại</button>' : ""}`; K.say(s); } else { out.innerHTML = `${rich(F[0][0])} cao nhất. Tiếp theo là ai?`; K.say(F[0][0]); }
        if (at === F.length) { $$("[data-f]", el).sort((x, y) => x.dataset.f - y.dataset.f).forEach((x) => x.parentNode.append(x)); $("[data-again]", el).focus({ preventScroll: true }); } });
      start();
    } });
  PcaYct.widget("cakes", { zh: "谁大？", vi: "Bánh sinh nhật", cls: "on-main", note: "Bấm + và − để cắm nến cho “tớ” và “bạn”. Ai lớn hơn, hơn mấy tuổi?",
    mount(el, { K, rich, zh, $ }) { const N = [8, 11], C = "一两三四五六七八九十", num = (n) => (n > 10 ? `十${n === 11 ? "一" : "二"}` : C[n - 1]);
      const say = () => { const d = N[0] - N[1]; return d ? `我比你${d > 0 ? "大" : "小"}${num(Math.abs(d))}岁。` : "我们一样大。"; };
      const draw = () => { const d = N[0] - N[1]; el.innerHTML = `<div class="ck"><div class="ck-2">${N.map((n, i) => `<div class="ck-c"><b>${zh(i ? "你" : "我")} <small>${i ? "bạn" : "tớ"}</small></b><div class="ck-k" aria-hidden="true">${"<i></i>".repeat(n)}</div><div class="ck-b"><button type="button" data-n="${i}:-1" aria-label="Bớt một nến">−</button><output>${n} tuổi</output><button type="button" data-n="${i}:1" aria-label="Thêm một nến">+</button></div></div>`).join("")}</div><button type="button" class="ck-say" data-say="${say()}">${rich(say())}<small>${d ? `Tớ ${d > 0 ? "lớn" : "kém"} ${d > 0 ? "hơn " : ""}bạn ${Math.abs(d)} tuổi.` : "Hai đứa mình bằng tuổi."}</small></button></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-n]"); if (!b) return; const [i, d] = b.dataset.n.split(":").map(Number); N[i] = Math.max(1, Math.min(12, N[i] + d)); draw(); $(`[data-n="${b.dataset.n}"]`, el).focus({ preventScroll: true }); K.say(say()); });
      draw();
    } });
  PcaYct.widget("mate", { zh: "我和同桌", vi: "Bảng so với bạn cùng bàn", cls: "on-white", note: "Đo thật rồi điền số vào bảng. Sau đó tự viết câu so sánh vào vở, ví dụ: 我比同桌大一岁。",
    mount(el, { K, slide }) { const R = [["年龄", "Tuổi"], ["身高", "Chiều cao (cm)"], ["体重", "Cân nặng (kg)"], ["鞋的大小", "Cỡ giày"]], P = ["nián líng", "shēn gāo", "tǐ zhòng", "xié de dà xiǎo"], T = slide ? {} : K.store.get("mate", {});
      el.innerHTML = `<table class="mt"><thead><tr><td></td><th>Tớ</th><th>Bạn cùng bàn</th><th>So sánh</th></tr></thead><tbody>${R.map(([z, v], i) => `<tr><th><ruby lang="zh-CN">${z}<rt>${P[i]}</rt></ruby><small>${v}</small></th>${[0, 1].map((j) => `<td><input type="number" inputmode="decimal" min="0" max="250" data-m="${i}${j}" value="${T[`${i}${j}`] || ""}" aria-label="${v}, ${j ? "bạn cùng bàn" : "tớ"}"></td>`).join("")}<td data-out="${i}"></td></tr>`).join("")}</tbody></table>`;
      const W = [["lớn", "kém"], ["cao", "thấp"], ["nặng", "nhẹ"], ["cỡ giày to", "cỡ giày nhỏ"]], U = ["tuổi", "cm", "kg", "cỡ"];
      const show = () => R.forEach((_, i) => { const a = parseFloat(T[`${i}0`]), b = parseFloat(T[`${i}1`]), o = el.querySelector(`[data-out="${i}"]`), d = Math.round((a - b) * 10) / 10; o.textContent = isNaN(d) ? "…" : d ? `Tớ ${W[i][d > 0 ? 0 : 1]} hơn ${Math.abs(d)} ${U[i]}.`.replace("kém hơn", "kém") : "Bằng nhau!"; });
      el.addEventListener("input", (e) => { const m = e.target.dataset.m; if (!m) return; T[m] = e.target.value; if (!slide) K.store.set("mate", T); show(); }); show();
    } });
})();
