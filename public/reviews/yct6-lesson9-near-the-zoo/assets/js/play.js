/* YCT 6 Lesson 9, games of this unit: the moving van (landing and part 1: 小力家搬到……附近了，找得到吗？), the untidy room
   (part 3: 你找得到……吗？) and the mask workshop (part 3: colours of opera faces). The test exercises come from _kit/yct-test.js. */
(() => {
  PcaYct.badge = '<svg class="mapin" viewBox="0 0 48 48" aria-hidden="true"><path class="c" d="M24 4c-9 0-15 6.500-15 14.500C9 30 24 44 24 44s15-14 15-25.500C39 10.500 33 4 24 4z"/><circle class="o" cx="24" cy="18.500" r="6"/></svg>';
  const L = window.PCA_UNIT.lessons, SAY = window.PCA_UNIT.extraSay;
  const focusIn = ($, el) => (q) => { const f = $(q, el); if (f) f.focus({ preventScroll: true }); };

  /* the town map: tap a place, the van drives there; then say whether you can find it */
  const PLACE = [["动物园", "sở thú"], ["图书馆", "thư viện"], ["公园", "công viên"], ["地铁站", "ga tàu điện ngầm"]];
  const moved = (p) => `小力家搬到${p[0]}附近了。`, OK = ["我找得到。", "Tớ tìm được."], NO = ["我找不到，我们给他打电话吧。", "Tớ không tìm được, mình gọi cho bạn ấy đi."];
  PcaYct.widget("move", { zh: "他家搬到哪儿了？", vi: "Xe chuyển nhà đi đâu?", cls: "on-pale", note: "Chạm một nơi trên bản đồ để xe chạy đến gần đó. Rồi trả lời: bạn tìm được nhà không?",
    mount(el, { K, rich, vi, zh, hear, $ }) {
      let at = -1, ans = null; const focus = focusIn($, el);
      const draw = () => { el.innerHTML = `<div class="mv"><div class="mv-map" role="group" aria-label="Bản đồ thị trấn">${PLACE.map((p, i) => `<button type="button" data-mv="${i}" aria-pressed="${i === at}">${i === at ? '<svg class="van" viewBox="0 0 64 36" aria-hidden="true"><path d="M2 4h38v24H2z"/><path d="M42 11h11l9 9v8H42z"/><circle cx="14" cy="29" r="6"/><circle cx="50" cy="29" r="6"/></svg>' : ""}${zh(p[0])}<small>${p[1]}</small></button>`).join("")}</div>
        <div class="mv-r" aria-live="polite">${at < 0 ? "<p>Nhà mới của Tiểu Lực ở gần đâu? Chạm vào bản đồ nhé.</p>" : `<div class="mv-l">${hear(moved(PLACE[at]))}<span>${rich(moved(PLACE[at]))}${vi(`Nhà Tiểu Lực chuyển đến gần ${PLACE[at][1]} rồi.`)}</span></div>
          <div class="mv-b"><b>${zh("你找得到吗？")}</b><button type="button" class="yk" data-an="1" aria-pressed="${ans === OK}">${zh("找得到")}</button><button type="button" class="yk" data-an="0" aria-pressed="${ans === NO}">${zh("找不到")}</button></div>${ans ? `<div class="mv-l">${hear(ans[0])}<span>${rich(ans[0])}${vi(ans[1])}</span></div>` : ""}`}</div></div>`; };
      el.addEventListener("click", (e) => { const m = e.target.closest("[data-mv]"), a = e.target.closest("[data-an]");
        if (m) { at = +m.dataset.mv; ans = null; draw(); K.say(moved(PLACE[at])); focus(`[data-mv="${at}"]`); } else if (a) { ans = a.dataset.an === "1" ? OK : NO; draw(); K.say(ans[0]); focus(`[data-an="${ans === OK ? 1 : 0}"]`); } });
      draw();
    } });

  /* the untidy room: is the thing in the picture? */
  const ask = (t) => `你找得到${t[0]}吗？`, YES = "找得到，在这儿！", NOPE = "我找不到。";
  PcaYct.widget("find", { zh: "你找得到吗？", vi: "Tìm trong phòng bừa bộn", cls: "on-main", note: "Sách trang 72. Nhìn kỹ căn phòng. Thấy đồ vật thì nói 找得到, không có thì nói 找不到. Cẩn thận: ba thứ không có trong phòng!",
    mount(el, { K, x, rich, vi, zh, hear, $ }) {
      const { image, things: T } = x.room, got = T.map(() => ""), focus = focusIn($, el); let at = 0, bad = false;
      const draw = () => { const t = T[at], g = got[at];
        el.innerHTML = `<div class="fi"><img src="${image}" alt=""><div class="fi-r"><div class="fi-t" role="group" aria-label="Đồ cần tìm">${T.map((q, i) => `<button type="button" data-f="${i}" aria-pressed="${i === at}">${zh(q[0])}${got[i] ? " ✓" : ""}</button>`).join("")}</div>
          <div class="fi-q">${hear(ask(t))}<span>${rich(ask(t))}${vi(`Bạn tìm được ${t[1]} không?`)}</span></div><div class="fi-b"><button type="button" class="yk" data-y="1"${g ? " disabled" : ""}>${zh("找得到")}</button><button type="button" class="yk" data-y="0"${g ? " disabled" : ""}>${zh("找不到")}</button></div>
          <div class="fi-say" aria-live="polite">${g ? `${hear(g)}<span>${rich(g)}${vi(t[2] ? `Tìm được, ở ${t[2]}!` : `Đúng rồi, trong phòng không có ${t[1]}.`)}</span>` : bad ? "<p>Nhìn lại kỹ hơn nhé!</p>" : ""}</div></div></div>`; };
      el.addEventListener("click", (e) => { const f = e.target.closest("[data-f]"), b = e.target.closest("[data-y]");
        if (f) { at = +f.dataset.f; bad = false; draw(); K.say(ask(T[at])); return focus(`[data-f="${at}"]`); }
        if (!b || got[at]) return; if ((b.dataset.y === "1") === !!T[at][2]) { got[at] = T[at][2] ? YES : NOPE; bad = false; draw(); K.say(got[at]); focus(`[data-f="${(at + 1) % T.length}"]`); } else { bad = true; draw(); focus("[data-y]"); } });
      draw();
    } });

  /* the mask workshop: a role, a colour, and what the colour says */
  const mask = (w, c) => `${w[0]}的脸谱是${c[0]}的，${w[2]}${c[3]}。`;
  PcaYct.widget("masks", { zh: "画脸谱", vi: "Xưởng mặt nạ kinh kịch", cls: "on-pale", note: "Sách trang 73. Trong kinh kịch, màu mặt nạ cho biết tính cách. Chọn nhân vật, chọn màu, rồi nói vì sao bạn chọn màu đó.",
    mount(el, { K, x, rich, vi, zh, hear, $ }) {
      const { who: W, colours: C } = x.masks, focus = focusIn($, el); let a = 0, c = -1;
      const draw = () => { const k = C[c], pale = !k || k[0] === "白色" || k[0] === "黄色" || k[0] === "金色", line = pale ? "#1e2a44" : "#fff";
        el.innerHTML = `<div class="ma"><svg class="ma-f" viewBox="0 0 200 230" role="img" aria-label="Mặt nạ${k ? ` màu ${k[1]}` : " chưa tô màu"}"><path d="M100 8c56 0 86 34 86 88 0 66-42 126-86 126S14 162 14 96C14 42 44 8 100 8z" fill="${k ? k[2] : "#fff"}" stroke="#1e2a44" stroke-width="5"/><g fill="none" stroke="${line}" stroke-width="7" stroke-linecap="round"><path d="M100 24v44M84 30c4 14 4 26 0 38M116 30c-4 14-4 26 0 38"/><path d="M34 84c14-20 36-20 50-4M166 84c-14-20-36-20-50-4"/><path d="M40 134c10 26 24 30 34 22M160 134c-10 26-24 30-34 22"/></g><g fill="#fff" stroke="#1e2a44" stroke-width="4"><path d="M40 106c12-14 32-14 44 0-12 12-32 12-44 0zM116 106c12-14 32-14 44 0-12 12-32 12-44 0z"/></g><g fill="#1e2a44"><circle cx="62" cy="106" r="7"/><circle cx="138" cy="106" r="7"/></g><path d="M74 182c16 12 36 12 52 0-14-10-38-10-52 0z" fill="#b91c1c" stroke="#1e2a44" stroke-width="4"/></svg>
          <div class="ma-r"><div class="ma-w" role="group" aria-label="Nhân vật">${W.map((w, i) => `<button type="button" class="yk" data-a="${i}" aria-pressed="${i === a}">${zh(w[0])}<small>${w[1]}</small></button>`).join("")}</div>
          <div class="ma-c" role="group" aria-label="Màu">${C.map((q, i) => `<button type="button" data-h="${i}" aria-pressed="${i === c}"><i style="background:${q[2]}"></i>${zh(q[0])}<small>${q[4]}</small></button>`).join("")}</div>
          <div class="ma-say" aria-live="polite">${k ? `${hear(mask(W[a], k))}<span>${rich(mask(W[a], k))}${vi(`Mặt nạ màu ${k[1]}: ${k[4]}.`)}</span>` : "<p>Bạn chọn màu nào cho nhân vật này?</p>"}</div></div></div>`; };
      el.addEventListener("click", (e) => { const p = e.target.closest("[data-a]"), h = e.target.closest("[data-h]");
        if (p) { a = +p.dataset.a; c = -1; draw(); focus(`[data-a="${a}"]`); } else if (h) { c = +h.dataset.h; draw(); K.say(mask(W[a], C[c])); focus(`[data-h="${c}"]`); } });
      draw();
    } });

  /* everything these games say is recorded */
  const { room, masks } = L[2];
  SAY.push(...PLACE.map(moved), OK[0], NO[0], ...room.things.map(ask), YES, NOPE, ...masks.who.flatMap((w) => masks.colours.map((c) => mask(w, c))));
})();
