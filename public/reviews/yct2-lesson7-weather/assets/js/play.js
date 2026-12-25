/* YCT 2 Lesson 7, games of this unit: two thermometers to compare, and the temperatures of three days (book page 35) */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><circle class="o" cx="24" cy="24" r="12"/><path class="c" d="M24 3v6M24 39v6M3 24h6M39 24h6M9 9l4 4M35 35l4 4M39 9l-4 4M13 35l-4 4"/></svg>';
  PcaYct.widget("temps", { zh: "哪儿热？", vi: "Nơi nào nóng hơn?", cls: "on-pale", note: "Kéo hai nhiệt kế, hoặc bấm + và −. Rồi nghe câu so sánh.",
    mount(el, { K, U, rich, vi, zh, src, $, $$ }) {
      const T = [12, 26], C = ["北京", "纽约"], V = ["Bắc Kinh", "New York"];
      el.innerHTML = `<div class="tmp"><div class="tmp-2">${C.map((c, i) => `<div class="tmp-c" data-city="${i}"><img src="${src(i ? "p-newyork" : "p-beijing")}" alt=""><b>${zh(c)}</b><output></output><div class="tmp-r"><button type="button" data-d="${i}:-1" aria-label="${V[i]} lạnh hơn một độ">−</button><input type="range" min="-10" max="40" value="${T[i]}" aria-label="Nhiệt độ ${V[i]}"><button type="button" data-d="${i}:1" aria-label="${V[i]} nóng hơn một độ">+</button></div></div>`).join("")}</div><div class="tmp-say" aria-live="polite"></div></div>`;
      const say = () => (T[0] === T[1] ? null : T[0] > T[1] ? ["北京比纽约热。", "纽约比北京冷。"] : ["纽约比北京热。", "北京比纽约冷。"]);
      const show = () => { $$(".tmp-c", el).forEach((b, i) => { const k = (T[i] + 10) / 50; b.style.setProperty("--k", k); b.dataset.heat = T[i] >= 27 ? "hot" : T[i] <= 12 ? "cold" : "mild"; $("output", b).textContent = `${T[i]}°`; $("input", b).value = T[i]; }); const s = say(), hot = T[0] > T[1] ? 0 : 1; $(".tmp-say", el).innerHTML = s ? s.map((t, i) => `<button type="button" data-say="${t}">${rich(t)}<small>${i ? `${V[1 - hot]} lạnh hơn ${V[hot]}.` : `${V[hot]} nóng hơn ${V[1 - hot]}.`}</small></button>`).join("") : "<p>Hai nơi bằng nhau rồi. Kéo một bên thử xem!</p>"; };
      el.addEventListener("input", (e) => { const c = e.target.closest("[data-city]"); if (c) { T[+c.dataset.city] = +e.target.value; show(); } });
      el.addEventListener("change", () => { const s = say(); if (s) K.say(s[0]); });
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-d]"); if (!b) return; const [i, d] = b.dataset.d.split(":").map(Number); T[i] = Math.max(-10, Math.min(40, T[i] + d)); show(); });
      show();
    } });
  PcaYct.widget("three", { zh: "三天的天气", vi: "Nhiệt độ ba ngày", cls: "on-main", note: "Xem dự báo ở nơi bạn sống, bấm + và − để ghi nhiệt độ cao nhất và thấp nhất. Trang sẽ so sánh giúp bạn.",
    mount(el, { K, rich, vi, zh, slide, $ }) {
      const D = [["昨天", "Hôm qua"], ["今天", "Hôm nay"], ["明天", "Ngày mai"]], first = [[30, 24], [33, 25], [29, 23]], T = slide ? first : K.store.get("three", first), R = ["Cao nhất", "Thấp nhất"];
      const line = (i) => (T[i][0] === T[i - 1][0] ? null : `${D[i][0]}比${D[i - 1][0]}${T[i][0] > T[i - 1][0] ? "热" : "冷"}。`);
      const draw = () => { el.innerHTML = `<div class="th"><div class="th-t">${D.map(([z, v], i) => `<div><h4>${zh(z)}<small>${v}</small></h4>${R.map((r, j) => `<p><span>${r}</span><button type="button" data-t="${i}:${j}:-1" aria-label="${v}, ${r}, bớt một độ">−</button><b>${T[i][j]}°</b><button type="button" data-t="${i}:${j}:1" aria-label="${v}, ${r}, thêm một độ">+</button></p>`).join("")}</div>`).join("")}</div><div class="th-say" aria-live="polite">${[1, 2].map((i) => { const s = line(i); return s ? `<button type="button" data-say="${s}">${rich(s)}<small>${D[i][1]} ${s.includes("热") ? "nóng" : "lạnh"} hơn ${D[i - 1][1].toLowerCase()}.</small></button>` : `<p>${D[i][1]} bằng ${D[i - 1][1].toLowerCase()}.</p>`; }).join("")}</div></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-t]"); if (!b) return; const [i, j, d] = b.dataset.t.split(":").map(Number); T[i][j] = Math.max(-30, Math.min(50, T[i][j] + d)); if (T[i][0] < T[i][1]) T[i][1 - j] = T[i][j]; if (!slide) K.store.set("three", T); draw(); $(`[data-t="${b.dataset.t}"]`, el).focus({ preventScroll: true }); });
      draw();
    } });
})();
