/* YCT 6 Lesson 1, games of this unit: the zodiac ring (the landing), the word chain (book page 1), the characters with two readings (book page 2),
   the twelve animals to hear and touch (book pages 8 and 10), the card about yourself (book page 8). The test exercises are in _kit/yct-test.js. */
(() => {
  PcaYct.badge = '<svg class="lamp" viewBox="0 0 48 48" aria-hidden="true"><path class="s" d="M24 3v6M24 39v7M20 46h8"/><ellipse class="o" cx="24" cy="24" rx="19" ry="15"/><path class="r" d="M24 9c-6 6-6 24 0 30M24 9c6 6 6 24 0 30"/><rect class="c" x="15" y="7" width="18" height="5" rx="2"/><rect class="c" x="15" y="36" width="18" height="5" rx="2"/></svg>';
  const Z = PCA_UNIT.zodiac, animal = (y) => (((y - 2020) % 12) + 12) % 12; /* 2020 is a year of the rat */

  /* the landing: twelve lanterns in a ring, the year of birth in the middle */
  PcaYct.widget("ring", { zh: "你属什么？", vi: "Bạn tuổi con gì?", cls: "on-main", note: "Chỉnh năm sinh, hoặc chạm vào một chiếc đèn lồng. Đèn sáng thì đọc to câu ở giữa.",
    mount(el, { K, rich, zh, vi, src, $ }) { let year = 2016;
      const draw = () => { const a = animal(year), [z, m] = Z[a];
        el.innerHTML = `<div class="rg"><ol class="rg-l">${Z.map(([c, v, p], i) => `<li style="--i:${i}"><button type="button" data-z="${i}" aria-pressed="${i === a}" aria-label="${v}"><img src="${src(p)}" alt=""><b lang="zh-CN">${c}</b></button></li>`).join("")}</ol>
          <div class="rg-c"><p class="rg-y"><button type="button" data-d="-1" aria-label="Lùi một năm">−</button><span>${year}</span><button type="button" data-d="1" aria-label="Thêm một năm">+</button></p><p class="rg-s" aria-live="polite">${rich(`我属${z}。`)}</p>${vi(`Tuổi ${m}`)}</div></div>
          <p class="rg-n">Sinh trong tháng 1 hoặc trước Tết thì chọn năm liền trước.</p>`; };
      const say = () => K.say(`我属${Z[animal(year)][0]}。`);
      el.addEventListener("click", (e) => { const d = e.target.closest("[data-d]"), z = e.target.closest("[data-z]"); let f = "";
        if (d) { year = Math.max(1930, Math.min(2030, year + +d.dataset.d)); f = `[data-d="${d.dataset.d}"]`; } else if (z) { const want = +z.dataset.z; let y = 2020 + want; while (y > 2020) y -= 12; year = y; f = `[data-z="${want}"]`; } else return;
        draw(); say(); const b = $(f, el); if (b) b.focus({ preventScroll: true }); });
      draw(); } });

  /* Let's say: a chain of ten words, each starts with the sound the last one ends with */
  PcaYct.widget("link", { zh: "说一说", vi: "Nối đuôi mười từ", cls: "on-pale", note: "Từ sau bắt đầu bằng âm cuối của từ trước, khác thanh cũng được: 同学 rồi đến 学习. Chọn từ nối được, đi cho đủ mười từ. Xong thì chia nhóm tự nghĩ một chuỗi mới.",
    mount(el, { K, x, zh, vi, shuffle, $ }) { const L = x.link; let n = 1, bad = ""; let opts = [];
      const deal = () => { opts = n < L.length ? shuffle([L[n][0], ...L[n][3]]) : []; };
      const draw = () => { el.innerHTML = `<div class="lk"><ol class="lk-c">${L.map(([z, m], i) => `<li class="${i < n ? "is-on" : i === n ? "is-at" : ""}"><b>${i + 1}</b>${i < n ? `<button type="button" data-w="${i}">${zh(z)}${vi(m)}</button>` : "<span>?</span>"}</li>`).join("")}</ol>
        ${n < L.length ? `<p class="lk-q">Từ nào bắt đầu bằng âm <b>${L[n - 1][2]}</b> (thanh nào cũng được)?</p><p class="lk-o">${opts.map((o) => `<button type="button" class="yk${bad === o ? " is-wrong" : ""}" data-o="${o}">${zh(o, { bare: true })}</button>`).join("")}</p><p class="fb" aria-live="polite">${bad ? "Chưa nối được. Đọc to từng từ xem âm đầu là gì nhé." : ""}</p>` : `<p class="fb is-ok" aria-live="polite">Đủ mười từ rồi! Đọc cả chuỗi thật nhanh nhé.</p><p class="lk-o"><button type="button" class="yk" data-all>Nghe cả chuỗi</button><button type="button" class="yk" data-again>Chơi lại</button></p>`}</div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset; if (d.w) return K.say(L[+d.w][0]); if ("all" in d) return K.say(L.map((l) => [l[0]])); if ("again" in d) { n = 1; bad = ""; deal(); }
        else if (d.o === L[n][0]) { K.say([[L[n - 1][0]], [L[n][0]]]); n++; bad = ""; deal(); } else bad = d.o; draw(); const f = $("[data-o], [data-all]", el); if (f) f.focus({ preventScroll: true }); });
      deal(); draw(); } });

  /* Let's write Pinyin: one character, two readings */
  PcaYct.widget("poly", { zh: "写拼音", vi: "Một chữ, hai cách đọc", cls: "on-main", note: "Chữ tô màu đọc thế nào trong từ này? Mỗi chữ có hai cách đọc, chọn cho đúng cả hai từ.",
    mount(el, { K, x, vi, $ }) { const P = x.poly, ok = {}, no = {}, clean = (t) => t.replace(/[⟦⟧]/g, "");
      const word = ([t, m, a], i, j) => { const k = `${i}${j}`, [p, c, s] = t.split(/[⟦⟧]/); return `<div class="py2-w"><button type="button" class="py2-z" data-hear="${k}" lang="zh-CN" aria-label="Nghe: ${clean(t)}">${p}<mark>${c}</mark>${s}</button>${vi(m)}<p>${P[i][2].map((o) => `<button type="button" data-k="${k}" data-o="${o}" class="${ok[k] && o === a ? "is-right" : (no[k] || []).includes(o) ? "is-wrong" : ""}"${ok[k] || (no[k] || []).includes(o) ? " disabled" : ""}>${o}</button>`).join("")}</p></div>`; };
      const draw = () => { const n = Object.keys(ok).length; el.innerHTML = `<ol class="py2">${P.map((p, i) => `<li>${word(p[0], i, 0)}${word(p[1], i, 1)}</li>`).join("")}</ol><p class="py2-f" aria-live="polite">${n === 12 ? "Đúng cả mười hai từ! Che pinyin rồi đọc lại nhé." : `Đúng ${n} trên 12.`}</p>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset, k = d.k || d.hear, t = P[+k[0]][+k[1]]; if (d.hear) return ok[k] ? K.say(clean(t[0])) : undefined;
        if (d.o === t[2]) { ok[k] = true; K.say(clean(t[0])); } else (no[k] ??= []).push(d.o); draw(); const f = $(`[data-k="${k}"]:not([disabled]), [data-hear="${k}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw(); } });

  /* Let's recognize: hear an animal, touch it */
  PcaYct.widget("animals", { zh: "认一认", vi: "Mười hai con giáp", cls: "on-pale", note: "Chạm từng con để nghe tên và xem động tác. Rồi bấm “Bắt đầu”: nghe tên, chạm đúng con vật.",
    mount(el, { K, zh, vi, src, shuffle, $ }) { let left = [], q = -1, ok = -1, at = -1, miss = -1;
      const draw = () => { el.innerHTML = `<div class="am"><ol>${Z.map(([z, m, p], i) => `<li><button type="button" data-z="${i}" class="${i === at ? "is-on" : i === miss ? "is-no" : ""}"><img src="${src(p)}" alt="${m}">${q < 0 ? zh(z) : ""}${q < 0 ? vi(m) : ""}</button></li>`).join("")}</ol>
        <div class="am-b"><button type="button" class="btn btn-a" data-start>${q >= 0 ? "Nghe lại" : "Bắt đầu"}</button><p aria-live="polite">${q >= 0 ? `Con số ${12 - left.length} trên 12${miss >= 0 ? `. Chưa đúng, đó là ${Z[miss][1]}.` : ""}` : at >= 0 ? `Làm động tác: ${Z[at][3]}.` : ok >= 0 ? `Xong! Đúng ngay ${ok} trên 12 con.` : "Con nào đứng đầu? Con nào đứng cuối?"}</p></div></div>`; };
      const next = () => { q = left.pop() ?? -1; miss = at = -1; draw(); if (q >= 0) K.say(Z[q][0]); };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-start]")) { if (q >= 0) return K.say(Z[q][0]); left = shuffle(Z.map((_, i) => i)); ok = 0; return next(); }
        const b = e.target.closest("[data-z]"); if (!b) return; const i = +b.dataset.z; if (q < 0) { at = i; draw(); K.say(Z[i][0]); } else if (i === q) { if (miss < 0) ok++; next(); } else { miss = i; draw(); K.say(Z[q][0]); }
        const f = $(`[data-z="${i}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw(); } });

  /* Let's write: the card about yourself; the answers become sentences to say */
  PcaYct.widget("card", { zh: "写一写", vi: "Thẻ giới thiệu bản thân", cls: "on-main", note: "Điền thẻ giống trong sách, rồi đọc to phần giới thiệu bên cạnh. Thẻ được lưu trên máy này. Trên lớp: mời một bạn lên điền.",
    mount(el, { K, rich, zh, vi, esc, $ }) {
      const G = ["一", "二", "三", "四", "五", "六", "七", "八", "九"], H = [["画画儿", "vẽ"], ["唱歌", "hát"], ["跳舞", "nhảy múa"], ["游泳", "bơi"], ["踢足球", "đá bóng"], ["打篮球", "bóng rổ"], ["看书", "đọc sách"], ["旅游", "du lịch"]], S = [["很高兴认识你！", "Rất vui được làm quen với bạn!"], ["春节快乐！", "Chúc mừng năm mới!"], ["你真聪明！", "Bạn thông minh thật!"]];
      const v = { name: "", age: 10, z: 8, g: 4, h: 0, s: 0, ...K.store.get("card", {}) }, sel = (k, list) => `<select data-f="${k}" aria-label="${{ age: "Tuổi", z: "Con giáp", g: "Lớp", h: "Sở thích", s: "Câu tiếng Trung thích nhất" }[k]}">${list.map(([i, t]) => `<option value="${i}"${+v[k] === i ? " selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
      const lines = () => [v.name && [`我叫${v.name}。`, `Mình tên là ${v.name}.`], [`我${v.age}岁。`, `Mình ${v.age} tuổi.`], [`我属${Z[v.z][0]}。`, `Mình tuổi ${Z[v.z][1]}.`], [`我上${G[v.g]}年级。`, `Mình học lớp ${+v.g + 1}.`], [`我对${H[v.h][0]}很感兴趣。`, `Mình rất thích ${H[v.h][1]}.`], [`我最喜欢的一句汉语是：“${S[v.s][0]}”`, `Câu tiếng Trung mình thích nhất: “${S[v.s][1]}”`]].filter(Boolean);
      const out = () => { $(".cd-out", el).innerHTML = lines().map(([z, m], i) => `<li><button type="button" data-l="${i}">${rich(z)}</button>${vi(m)}</li>`).join(""); };
      el.innerHTML = `<div class="cd"><div class="cd-f"><label><b>${zh("姓名")}</b><input data-f="name" maxlength="24" value="${esc(v.name)}" placeholder="Tên của bạn" aria-label="Tên"></label><label><b>${zh("年龄")}</b>${sel("age", Array.from({ length: 13 }, (_, i) => [i + 6, `${i + 6} tuổi`]))}</label><label><b>${zh("属相")}</b>${sel("z", Z.map((z, i) => [i, `${z[0]} ${z[1]}`]))}</label><label><b>${zh("年级")}</b>${sel("g", G.map((_, i) => [i, `Lớp ${i + 1}`]))}</label><label><b>${zh("爱好")}</b>${sel("h", H.map((h, i) => [i, h[1]]))}</label><label class="is-wide"><b>${zh("最喜欢的一句汉语")}</b>${sel("s", S.map((s, i) => [i, s[0]]))}</label></div>
        <div><ol class="cd-out" aria-live="polite"></ol><button type="button" class="btn btn-a" data-all>Nghe cả bài giới thiệu</button></div></div>`;
      const keep = (e) => { const k = e.target.dataset.f; if (!k) return; v[k] = k === "name" ? e.target.value.trim() : +e.target.value; K.store.set("card", v); out(); };
      el.addEventListener("input", keep); el.addEventListener("click", (e) => { const b = e.target.closest("[data-l]"); if (b) K.say(lines()[+b.dataset.l][0]); if (e.target.closest("[data-all]")) K.say(lines().map((l) => [l[0]])); });
      out(); } });
})();
