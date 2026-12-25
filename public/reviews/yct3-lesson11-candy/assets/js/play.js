/* YCT 3 Lesson 11, games of this unit: pass it on (a thing, then a person: 把……给……吧, then 我把……给……了), the flower relay (book page 55)
   and the Sun Wukong mask to colour, asking for each crayon with 把……给我吧 (book page 55) */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="c" d="M4 18l8 6-8 6zM44 18l-8 6 8 6z"/><rect class="o" x="11" y="14" width="26" height="20" rx="10"/></svg>';
  PcaYct.widget("pass", { zh: "传一传", vi: "Chuyền tay nhau", cls: "on-pale", note: "Chạm một món đồ, rồi chạm một người: nghe câu nhờ đưa. Bấm Đưa đi! để chuyền, rồi nghe câu kể lại.",
    mount(el, { K, U, rich, vi, src, zh }) { const T = U.pass.things, P = U.pass.people, got = P.map(() => []); let t = 0, p = 2, msg = null;
      const ask = () => [`把${T[t][0]}给${P[p][1]}吧。`, `Đưa ${T[t][1]} cho ${P[p][2]} nhé.`], done = () => [`我把${T[t][0]}给${P[p][1]}了。`, `Tớ đưa ${T[t][1]} cho ${P[p][2]} rồi.`];
      const draw = () => { const s = msg || ask(); el.innerHTML = `<div class="ps"><ul class="ps-things">${T.map(([z, v, pic], i) => `<li><button type="button" data-t="${i}" aria-pressed="${i === t}" aria-label="${v}"><img src="${src(pic)}" alt="">${zh(z)}</button></li>`).join("")}</ul>
        <div class="ps-say"><p class="ps-zh">${rich(s[0])}</p>${vi(s[1])}<button type="button" class="yk ps-go" data-go>Đưa đi!</button></div>
        <ul class="ps-people">${P.map(([k, z, v], i) => { const c = U.cast[k]; return `<li><button type="button" data-p="${i}" aria-pressed="${i === p}" aria-label="${v}">${c && c.image ? `<img src="${c.image}" alt="">` : ""}${zh(z)}<span class="ps-bag">${got[i].map((j) => `<img src="${src(T[j][2])}" alt="${T[j][1]}">`).join("")}</span></button></li>`; }).join("")}</ul></div>`; };
      el.addEventListener("click", (e) => { const a = e.target.closest("[data-t]"), b = e.target.closest("[data-p]"), g = e.target.closest("[data-go]");
        if (a) t = +a.dataset.t; if (b) p = +b.dataset.p; if (a || b) { msg = null; draw(); el.querySelector(a ? `[data-t="${t}"]` : `[data-p="${p}"]`).focus({ preventScroll: true }); K.say(ask()[0]); return; }
        if (g) { if (!got[p].includes(t)) got[p].push(t); msg = done(); draw(); el.querySelector("[data-go]").focus({ preventScroll: true }); K.say(msg[0]); } });
      draw();
    } });
  PcaYct.widget("relay", { zh: "接力赛", vi: "Chạy tiếp sức chuyền hoa", cls: "on-main", note: "Chọn một đội. Chạm từng con vật theo thứ tự bạn muốn: bông hoa chạy từ bạn này sang bạn kia.",
    mount(el, { K, U, rich, vi, src, zh }) { const R = U.relay; let team = 0, order = [];
      const said = () => order.slice(1).map((j, k) => { const A = R[team].run[order[k]], B = R[team].run[j]; return [`${A[0]}把花给${B[0]}。`, `${A[1][0].toUpperCase()}${A[1].slice(1)} đưa hoa cho ${B[1]}.`]; });
      const draw = () => { const T = R[team], S = said(), end = order.length === T.run.length; el.innerHTML = `<div class="rl"><div class="rl-tabs">${R.map((x, i) => `<button type="button" class="yk" data-team="${i}" aria-pressed="${i === team}">${zh(x.zh)}<small>${x.vi}</small></button>`).join("")}</div>
        <ol class="rl-track">${T.run.map(([z, v, pic], i) => { const n = order.indexOf(i); return `<li><button type="button" data-r="${i}" aria-label="${v}"${n >= 0 ? " disabled" : ""}><img src="${src(pic)}" alt="">${zh(z)}${n >= 0 ? `<b>${n + 1}</b>` : ""}${order[order.length - 1] === i ? '<i class="rl-flower" aria-hidden="true"></i>' : ""}</button></li>`; }).join("")}</ol>
        <div class="rl-say" aria-live="polite">${S.length ? `<ol>${S.map(([z, v]) => `<li><button type="button" data-say="${z}">${rich(z)}</button>${vi(v)}</li>`).join("")}</ol>` : `<p>${order.length ? "Chạm bạn chạy tiếp theo." : "Chạm bạn chạy đầu tiên. Bạn ấy cầm bông hoa."}</p>`}${end ? '<p class="rl-end">Về đích! <button type="button" class="yk" data-all>Đọc cả chặng</button> <button type="button" class="yk" data-again>Chạy lại</button></p>' : ""}</div></div>`; };
      el.addEventListener("click", (e) => { const tb = e.target.closest("[data-team]"), r = e.target.closest("[data-r]");
        if (tb) { team = +tb.dataset.team; order = []; draw(); K.say(R[team].zh); return; }
        if (e.target.closest("[data-again]")) { order = []; draw(); return; }
        if (e.target.closest("[data-all]")) { K.say(said().map((s) => [s[0]])); return; }
        if (r) { order.push(+r.dataset.r); draw(); const S = said(); if (S.length) K.say(S[S.length - 1][0]); else K.say(R[team].run[order[0]][0]); } });
      draw();
    } });
  PcaYct.widget("mask", { zh: "孙悟空", vi: "Tô mặt nạ Tôn Ngộ Không", cls: "on-pale", note: "Muốn màu nào thì xin bút màu đó: chạm màu và nghe câu 把……给我吧。 Mặt nạ đổi màu theo bút bạn xin.",
    mount(el, { K, U, rich, vi, src, zh }) { const C = U.mask; let at = -1;
      const draw = () => { el.innerHTML = `<div class="mz"><figure><img src="${src("p-mask")}" alt="Mặt nạ Tôn Ngộ Không"${at < 0 ? "" : ` style="filter:${C[at][3]}"`}><figcaption>${zh("孙悟空")}</figcaption></figure>
        <div class="mz-c"><p class="mz-say" aria-live="polite">${at < 0 ? "Bạn muốn tô màu gì?" : `${rich(`把${C[at][0]}给我吧。`)}${vi(`Đưa màu ${C[at][1]} cho tớ nhé.`)}`}</p><div class="mz-pens">${C.map(([z, v, x], i) => `<button type="button" data-c="${i}" style="--c:${x}" aria-pressed="${i === at}" aria-label="${v}"><i></i>${zh(z)}</button>`).join("")}</div></div></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-c]"); if (!b) return; at = +b.dataset.c; draw(); el.querySelector(`[data-c="${at}"]`).focus({ preventScroll: true }); K.say([[`把${C[at][0]}给我吧。`], ["孙悟空真漂亮！"]]); });
      draw();
    } });
})();
