/* YCT 2 Lesson 10, games of this unit: the teddy bear's clinic, and the before-and-now slider */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><g transform="rotate(-35 24 24)"><rect class="o" x="3" y="15" width="42" height="18" rx="9"/><rect class="c" x="16" y="15" width="16" height="18"/></g></svg>';
  PcaYct.widget("clinic", { zh: "哪儿疼？", vi: "Phòng khám gấu bông", cls: "on-pale", note: "Chạm một chấm hồng: gấu nói chỗ đau. Chạm lần nữa để dán băng: hết đau!",
    mount(el, { K, U, rich, vi, src }) { const A = U.ache, st = A.map(() => 0); let say = ["你怎么了？", "Bạn gấu bị sao thế?"];
      el.innerHTML = `<div class="cl"><div class="cl-bear"><img src="${src("p-teddy")}" alt="Gấu bông ngồi trên giường khám">${A.map(([, v, x, y], i) => `<button type="button" data-p="${i}" style="left:${x}%;top:${y}%" aria-label="${v}"></button>`).join("")}</div><div class="cl-say" aria-live="polite"></div></div>`;
      const show = () => { el.querySelectorAll("[data-p]").forEach((b, i) => { b.dataset.st = st[i]; }); const n = st.filter((x) => x === 2).length; el.querySelector(".cl-say").innerHTML = `<p>${rich(say[0])}${vi(say[1])}</p><span>${n === A.length ? 'Gấu khỏe hẳn rồi! <button type="button" class="yk" data-again>Khám lại</button>' : `Đã dán ${n}/${A.length} miếng băng`}</span>`; };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-again]")) { st.fill(0); say = ["你怎么了？", "Bạn gấu bị sao thế?"]; show(); K.say(say[0]); return; } const b = e.target.closest("[data-p]"); if (!b) return; const i = +b.dataset.p, [z, v] = A[i]; st[i] = st[i] === 1 ? 2 : 1; say = st[i] === 1 ? [`我${z}疼。`, `Tớ đau ${v}.`] : [`${z}不疼了！`, `${v[0].toUpperCase()}${v.slice(1)} hết đau rồi!`]; show(); K.say(say[0]); });
      show();
    } });
  PcaYct.widget("before", { zh: "以前和现在", vi: "Trước đây và bây giờ", cls: "on-main", note: "Kéo thanh trượt từ trái sang phải để thấy điều đã thay đổi.",
    mount(el, { K, U, rich, vi, src }) { const B = U.before; let at = 0;
      const draw = () => { const [z, v, a, b] = B[at]; el.innerHTML = `<div class="bf"><div class="bf-pic" style="--k:15%"><img src="${src(a)}" alt=""><img class="bf-now" src="${src(b)}" alt=""></div><input type="range" min="0" max="100" value="15" aria-label="Kéo từ trước đây đến bây giờ"><div class="bf-ends"><span lang="zh-CN">${rich("以前")}</span><span lang="zh-CN">${rich("现在")}</span></div><button type="button" class="bf-say" data-say="${z}">${rich(z)}${vi(v)}</button><div class="bf-tabs">${B.map((_, i) => `<button type="button" class="yk" data-t="${i}" aria-pressed="${i === at}">Tranh ${i + 1}</button>`).join("")}</div></div>`; };
      el.addEventListener("input", (e) => { if (e.target.type === "range") el.querySelector(".bf-pic").style.setProperty("--k", `${e.target.value}%`); });
      el.addEventListener("change", (e) => { if (e.target.type === "range" && +e.target.value > 80) K.say(B[at][0]); });
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-t]"); if (b) { at = +b.dataset.t; draw(); el.querySelector(`[data-t="${at}"]`).focus({ preventScroll: true }); } });
      draw();
    } });
})();
