/* PCA YCT test kit: the four exercises that the test pages of YCT 6 repeat, shared by its lessons (meta.tests: true loads this file after yct-kit.js).
   A lesson gives the data, the unit names the part in `order` (page.js) and `flow` (present.js); assets/js/play.js may replace any of them.
     hear3     x.hear3    { items: [{ image, o: [A, B, C], vi: [a, b, c], a: "B", why }] }      a picture, three sentences heard
     gaps      x.gaps     [{ lines: [[who, zh with ___]], o: [three words], a: word, vi }]       reading: each question has its own three words
     compose   x.compose  [{ w: [words as the book prints them], a: [every right sentence, with its end mark], vi }]
     chars     x.chars    { tiles: [characters], items: [{ t: "…___…", py, a, vi }] }            the pinyin stands over the blank
   Each may also be an object { zh, vi, note, items } to change its title. The page shows the whole exercise; the class screen shows one question at a time.
   Every sentence is recorded by itself: nothing to add to extraSay (tools/unit.mjs). */
(() => {
  const AB = ["A", "B", "C"], items = (x) => (Array.isArray(x) ? x : x.items);
  /* the common part: one card per question, a pager on the class screen, focus kept after a redraw */
  const sheet = (name, o) => PcaYct.widget(name, { cls: "on-pale", ...o, mount(el, y) {
    const T = items(y.x[name]), S = T.map(() => ({ miss: [], used: [], done: false })); let at = 0;
    const card = (t, i) => `<li class="tk${S[i].done ? " is-done" : ""}" data-i="${i}"><b class="tk-n">${i + 1}</b>${o.card(t, S[i], y, i)}</li>`;
    const draw = (focus) => { el.innerHTML = y.slide ? `<div class="tk-one"><ol class="tks is-${name}">${card(T[at], at)}</ol><p class="tk-nav"><button type="button" class="btn btn-m" data-turn="-1"${at ? "" : " disabled"}>‹ Câu trước</button><span>${at + 1} / ${T.length}</span><button type="button" class="btn btn-m" data-turn="1"${at < T.length - 1 ? "" : " disabled"}>Câu sau ›</button></p></div>` : `<ol class="tks is-${name}">${T.map(card).join("")}</ol>`;
      y.fit(); const f = focus && el.querySelector(focus); if (f) f.focus({ preventScroll: true }); };
    el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.turn) { at = Math.max(0, Math.min(T.length - 1, at + +b.dataset.turn)); return draw(`[data-turn="${b.dataset.turn}"]:not([disabled])`); }
      const li = b.closest(".tk"); if (!li) return; const i = +li.dataset.i; if (o.tap(b.dataset, T[i], S[i], y)) draw(`[data-i="${i}"] button:not([disabled])`); });
    draw(); } });
  const fb = (s, ok, no) => `<p class="fb${s.done ? " is-ok" : ""}" aria-live="polite">${s.done ? ok : s.miss.length ? no : ""}</p>`;
  const mark = (s, c, right) => `${s.done || s.miss.includes(c) ? " disabled" : ""} class="${s.done && right ? "is-right" : s.miss.includes(c) ? "is-wrong" : ""}"`;

  sheet("hear3", { zh: "听一听，选一选", vi: "Nghe rồi chọn câu đúng (phần Nghe)", note: "Nhìn tranh, nghe ba câu A, B, C. Câu nào hợp với tranh thì chọn chữ cái đó.",
    card: (t, s, { rich, vi, esc }) => `<img class="tk-pic" src="${t.image}" alt=""><div class="tk-r"><p class="tk-hear"><button type="button" data-all>Nghe cả ba</button>${AB.map((c, k) => `<button type="button" data-h="${k}" aria-label="Nghe câu ${c}">▶ ${c}</button>`).join("")}</p>
      <p class="tk-abc">${AB.map((c) => `<button type="button" data-c="${c}" aria-label="Chọn ${c}"${mark(s, c, c === t.a)}>${c}</button>`).join("")}</p>
      ${s.done ? `<ol class="tk-txt">${t.o.map((o, k) => `<li class="${AB[k] === t.a ? "is-right" : ""}"><i>${AB[k]}</i><button type="button" data-h="${k}">${rich(o)}</button>${vi(t.vi[k])}</li>`).join("")}</ol>` : ""}${fb(s, `Đúng rồi! ${esc(t.why || "")}`, "Chưa đúng. Nghe lại rồi thử nhé!")}</div>`,
    tap(d, t, s, { K }) { if (d.h) { K.say(t.o[+d.h]); return false; } if ("all" in d) { K.say(t.o.map((o) => [o])); return false; } if (!d.c) return false; if (d.c === t.a) { s.done = true; K.say(t.o[AB.indexOf(t.a)]); } else s.miss.push(d.c); return true; } });

  sheet("gaps", { zh: "读一读，选一选", vi: "Đọc rồi chọn từ (phần Đọc)", note: "Đọc hai câu, chọn từ đúng cho chỗ trống. Chọn đúng thì nghe cả hai câu.",
    card: (t, s, { rich, vi }) => `<div class="tk-r"><p class="tk-t">${t.lines.map(([, z], j) => `<span><i>${AB[j]}</i>${rich(z.replace("___", `⟦${s.done ? t.a : ""}⟧`)).replace(/⟦(.*?)⟧/, (_, w) => `<span class="yt-gap${w ? " is-in" : ""}">${w}</span>`)}</span>`).join("")}</p>
      <p class="tk-o">${t.o.map((c, k) => `<button type="button" data-c="${c}"${mark(s, c, c === t.a)}><i>${AB[k]}</i>${rich(c)}</button>`).join("")}</p>${fb(s, `Đúng rồi! ${vi(t.vi)}`, "Chưa đúng. Đọc lại rồi thử nhé!")}</div>`,
    tap(d, t, s, { K, talk }) { if (!d.c) return false; if (d.c === t.a) { s.done = true; K.say(talk(t.lines, (z) => z.replace("___", t.a))); } else s.miss.push(d.c); return true; } });

  const end = (t) => t.a[0].slice(-1), said = (t, s) => s.used.map((j) => t.w[j]).join("") + end(t);
  sheet("compose", { zh: "组句", vi: "Ghép từ thành câu (phần Viết)", note: "Chạm các từ theo đúng thứ tự để ghép thành câu. Chạm vào câu để bỏ từ cuối.",
    card: (t, s, { rich, zh, vi }) => { const full = s.used.length === t.w.length, other = s.done ? t.a.filter((a) => a !== said(t, s)) : []; return `<div class="tk-r"><button type="button" class="tk-line${s.done ? " is-right" : full ? " is-no" : ""}" data-back aria-label="Câu đang ghép, chạm để bỏ từ cuối">${s.done ? rich(said(t, s)) : s.used.length ? s.used.map((j) => zh(t.w[j])).join(" ") + (full ? zh(end(t)) : "") : "<i>…</i>"}</button>
      <p class="tk-w">${t.w.map((w, j) => `<button type="button" class="yk" data-j="${j}"${s.used.includes(j) || s.done ? " disabled" : ""}>${zh(w)}</button>`).join("")}</p><p class="fb${s.done ? " is-ok" : ""}" aria-live="polite">${s.done ? `Đúng rồi! ${vi(t.vi)}${other.length ? ` Cũng đúng: ${other.map((a) => rich(a)).join(" ")}` : ""}` : full ? "Chưa đúng. Chạm vào câu để bỏ từ rồi thử lại." : ""}</p></div>`; },
    tap(d, t, s, { K }) { if (s.done) { K.say(said(t, s)); return false; } if (d.j) { s.used.push(+d.j); if (s.used.length === t.w.length && t.a.includes(said(t, s))) { s.done = true; K.say(said(t, s)); } return true; } if ("back" in d) { s.used.pop(); return true; } return false; } });

  sheet("chars", { zh: "写一写", vi: "Nhìn pinyin, chọn chữ Hán (phần Viết)", note: "Nhìn pinyin trên chỗ trống, viết chữ đó ra giấy, rồi chọn chữ đúng để kiểm tra.",
    card: (t, s, { rich, zh, vi, x }) => { const [a, b] = t.t.split("___"); return `<div class="tk-r"><p class="tk-t">${rich(a)}<span class="tk-gap${s.done ? " is-in" : ""}">${s.done ? zh(t.a) : `<small>${t.py}</small>`}</span>${rich(b)}</p>
      <p class="tk-o is-char">${x.chars.tiles.map((c) => `<button type="button" data-c="${c}" lang="zh-CN"${mark(s, c, c === t.a)}>${c}</button>`).join("")}</p>${fb(s, `Đúng rồi! ${vi(t.vi)}`, "Chưa đúng. Đọc pinyin lại rồi thử nhé!")}</div>`; },
    tap(d, t, s, { K }) { if (!d.c) return false; if (d.c === t.a) { s.done = true; K.say(t.t.replace("___", t.a)); } else s.miss.push(d.c); return true; } });
})();
