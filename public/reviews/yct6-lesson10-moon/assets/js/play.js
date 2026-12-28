/* YCT 6 Lesson 10, games of this unit: the sky map that measures how far the Sun, the Moon and Mars are (book page 81, also on the landing),
   who lives on the moon (the text, page 78), and which festival has which food (page 80). The test exercises come from ../_kit/yct-test.js. */
(() => {
  PcaYct.badge = '<svg class="lamp" viewBox="0 0 48 48" aria-hidden="true"><path class="s" d="M24 3v7M24 38v7M20 45h8"/><ellipse class="o" cx="24" cy="24" rx="17" ry="14"/><path class="f" d="M24 10v28M15 12c-4 8-4 16 0 24M33 12c4 8 4 16 0 24"/></svg>';

  /* the sky map: tap one in the sky, the line grows from the Earth, Dad answers */
  PcaYct.widget("sky", { zh: "离我们多远？", vi: "Bản đồ bầu trời", cls: "on-main", note: "Chạm Mặt Trời, Mặt Trăng hoặc Sao Hoả để hỏi 离我们多远？ rồi nghe trả lời. Các con số lấy từ trang 81 của sách; hình không vẽ đúng tỉ lệ.",
    mount(el, { K, U, rich, zh, vi, src, $ }) {
      const S = U.sky, LEN = { yueliang: 24, huoxing: 58, taiyang: 100 }; let at = 1, asked = false;
      const talk = () => [[`${S[at][1]}离我们多远？`, "mingming"], [`大概${S[at][4]}。`, "baba"]];
      const draw = () => { const [k, z, v, fig, , far, p] = S[at], [q, a] = talk();
        el.innerHTML = `<div class="sk"><div class="sk-map" style="--len:${LEN[k]}%"><figure class="sk-earth"><img src="${src("sky-earth")}" alt="Trái Đất"><figcaption>${zh("地球")}<small>Trái Đất</small></figcaption></figure>
          <div class="sk-way"><div class="sk-line${asked ? " is-on" : ""}"><b>${asked ? rich(fig) : "?"}</b></div><figure class="sk-far"><img src="${src(p)}" alt="${v}"><figcaption>${zh(z)}<small>${v}</small></figcaption></figure></div></div>
          <div class="sk-pick" role="group" aria-label="Chọn trên bầu trời">${S.map(([, z2, v2, , , , p2], i) => `<button type="button" data-k="${i}" aria-pressed="${asked && i === at}"><img src="${src(p2)}" alt="">${zh(z2)}<small>${v2}</small></button>`).join("")}</div>
          <div class="sk-say" aria-live="polite">${asked ? `<button type="button" data-say="${q[0]}" data-who="mingming">${rich(q[0])}</button><button type="button" data-say="${a[0]}" data-who="baba">${rich(a[0])}</button>${vi(`Khoảng ${far}.`)}` : "<p>Cái nào xa nhất, cái nào gần nhất? Đoán trước, rồi chạm để đo.</p>"}</div></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (!b) return; at = +b.dataset.k; asked = true; draw(); K.say(talk()); const f = $(`[data-k="${at}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* who is on the moon: open the craters one by one, there is never anybody */
  PcaYct.widget("craters", { zh: "月亮上有什么？", vi: "Trên Mặt Trăng có gì?", cls: "on-pale", note: "Soi kính viễn vọng vào từng hố trên Mặt Trăng. Đọc câu hỏi, đoán 有 hay 没有, rồi chạm để xem.",
    mount(el, { K, U, rich, zh, vi, src, $ }) {
      const P = U.peek, open = [];
      const draw = () => { const all = open.length === P.length, last = open[open.length - 1];
        el.innerHTML = `<div class="cr"><div class="cr-moon"><img src="${src("moon-big")}" alt="Mặt Trăng tròn">${P.map(([z, v], i) => `<button type="button" class="cr-h h${i + 1}${open.includes(i) ? " is-open" : ""}" data-h="${i}" aria-label="Soi hố ${i + 1}: ${v}">${open.includes(i) ? `<s>${zh(z)}</s>` : zh(z)}</button>`).join("")}</div>
          <div class="cr-say" aria-live="polite">${last === undefined ? "<p>Chọn một hố để soi nhé!</p>" : `<p class="cr-q">${rich(`月亮上有${P[last][0]}吗？`)}</p><p class="cr-a">${rich("当然没有。")}</p>${vi(`Trên Mặt Trăng có ${P[last][1]} không? Tất nhiên là không có.`)}`}
          ${all ? `<p class="cr-end"><button type="button" data-end>${rich("上边什么都没有。")} ${rich("可能他们藏起来了！")}</button>${vi("Trên đó chẳng có gì cả. Có thể họ trốn đi rồi!")}</p><p><button type="button" class="btn btn-m" data-again>Soi lại</button></p>` : `<p class="cr-n">Đã soi ${open.length} trên ${P.length} hố.</p>`}</div></div>`; };
      const END = [["上边什么都没有。", "mingming"], ["可能他们藏起来了！", "yueyue"]];
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if ("end" in b.dataset) return K.say(END); if ("again" in b.dataset) { open.length = 0; draw(); return; }
        if (!b.dataset.h) return; const i = +b.dataset.h; if (open.includes(i)) open.splice(open.indexOf(i), 1); open.push(i); draw();
        K.say([[`月亮上有${P[i][0]}吗？`], ["当然没有。"], ...(open.length === P.length ? END : [])]); const f = $(`[data-h="${i}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* a food, then its festival */
  PcaYct.widget("festival", { zh: "连一连", vi: "Ngày lễ nào ăn món gì?", cls: "on-pale", note: "Chạm một món ăn, rồi chạm ngày lễ ăn món đó.",
    mount(el, { K, U, rich, zh, vi, src, shuffle, $ }) {
      const F = U.fest, R = shuffle([0, 1, 2, 3]), done = []; let a = 0, bad = -1;
      const draw = () => { el.innerHTML = `<div class="fe"><ul class="fe-food">${F.map(([, z, v, p], i) => `<li><button type="button" data-a="${i}" aria-pressed="${a === i}"${done.includes(i) ? " disabled" : ""} class="${done.includes(i) ? "is-got" : ""}"><img src="${src(p)}" alt="">${zh(z)}<small>${v}</small>${done.includes(i) ? `<span>${zh(F[i][4])}</span>` : ""}</button></li>`).join("")}</ul>
          <ul class="fe-day">${R.map((i) => `<li><button type="button" data-b="${i}"${done.includes(i) ? " disabled" : ""} class="${bad === i ? "is-wrong" : ""}">${zh(F[i][4])}<small>${F[i][5]}</small></button></li>`).join("")}</ul>
          <p class="fb${done.length ? " is-ok" : ""}" aria-live="polite">${bad >= 0 ? "Chưa đúng. Nghĩ lại xem ngày đó ăn món gì nhé!" : done.length === F.length ? `${rich(`${F[done[3]][4]}吃${F[done[3]][1]}。`)} Nối xong cả bốn ngày lễ rồi!` : done.length ? rich(`${F[done[done.length - 1]][4]}吃${F[done[done.length - 1]][1]}。`) : ""}</p></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return;
        if (b.dataset.a) { a = +b.dataset.a; bad = -1; draw(); K.say(F[a][1]); } else if (b.dataset.b) { const i = +b.dataset.b; if (i === a) { done.push(i); bad = -1; a = F.findIndex((_, k) => !done.includes(k)); draw(); K.say(`${F[i][4]}吃${F[i][1]}。`); } else { bad = i; draw(); } }
        const f = $(`[data-a="${a}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });
})();
