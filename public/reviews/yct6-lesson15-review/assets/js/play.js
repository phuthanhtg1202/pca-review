/* YCT 6 Lesson 15, games of this unit: three felt-tip pens colour sixteen characters by their radical (book page 117, activity 1), the look back at fourteen lessons, and the certificate (the award page of the book) */
(() => {
  PcaYct.badge = '<svg class="pho" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M7 8h34v32H7z"/><path class="c" d="M12 13h24v18H12z"/><circle class="s" cx="24" cy="20" r="4.5"/><path class="s" d="M15 31c1-6 5-8 9-8s8 2 9 8z"/></svg>';

  /* choose a pen, then colour the characters that carry its radical */
  PcaYct.widget("pens", { zh: "涂一涂", vi: "Tô màu chữ có cùng bộ", cls: "on-pale", note: "Sách trang 117: chọn một cây bút, rồi chạm các chữ có bộ đó. Tô xong màu nào thì đọc to cả nhóm.",
    mount(el, { K, U, rich, zh, esc, fit, shuffle, $ }) {
      const P = U.pens, C = U.chars16, size = (p) => C.filter((c) => c[1] === p).length; let pen, got, bad, msg;
      const start = () => { pen = 0; got = {}; bad = -1; msg = "Đang cầm bút băng. Chữ nào có hai chấm?"; draw(); };
      const count = (p) => C.filter((c, i) => c[1] === p && got[i]).length;
      const draw = () => { const end = Object.keys(got).length === C.length;
        el.innerHTML = `<div class="pn"><ul class="pn-p">${P.map(([r, z, v, k], i) => `<li class="is-${k}"><button type="button" data-p="${i}" aria-pressed="${pen === i}"><b lang="zh-CN">${r}</b><span>${zh(z)}<small>bút ${v}</small></span><em>${count(i)}/${size(i)}</em></button></li>`).join("")}</ul>
          <ol class="pn-c">${C.map(([c, r, word, v], i) => `<li><button type="button" data-ch="${i}" class="${got[i] ? `is-got is-${P[r][3]}` : bad === i ? "is-bad" : ""}" aria-label="${c}${got[i] ? `, ${esc(v)}, bộ ${P[r][2]}` : ""}"><b lang="zh-CN">${c}</b></button></li>`).join("")}</ol>
          <div class="pn-m"><p aria-live="polite">${msg}</p>${end ? '<button type="button" class="yk" data-new>Tô lại từ đầu</button>' : ""}</div></div>`; fit(); };
      const group = (p) => C.filter((c) => c[1] === p).map((c) => [c[0]]);
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if ("new" in b.dataset) return start();
        if (b.dataset.p) { pen = +b.dataset.p; bad = -1; const [, z, v] = P[pen], full = count(pen) === size(pen); msg = full ? `Nhóm ${v}: đọc to cả ${size(pen)} chữ nào!` : `Đang cầm bút ${v}. Chữ nào có ${["hai chấm", "ba chấm", "bốn chấm ở dưới"][pen]}?`; draw(); K.say(full ? group(pen) : z); $(`[data-p="${pen}"]`, el).focus({ preventScroll: true }); return; }
        const i = +b.dataset.ch, [c, r, word, v] = C[i]; if (got[i]) { bad = -1; msg = `${rich(word)} ${esc(v)}`; draw(); K.say(word); $(`[data-ch="${i}"]`, el).focus({ preventScroll: true }); return; }
        if (r !== pen) { bad = i; msg = `Chưa đúng. Nhìn kỹ chữ ${c}: có ${["hai chấm", "ba chấm", "bốn chấm ở dưới"][pen]} không nhỉ?`; draw(); $(`[data-ch="${i}"]`, el).focus({ preventScroll: true }); return; }
        got[i] = true; bad = -1; const full = count(pen) === size(pen), end = Object.keys(got).length === C.length;
        msg = `${rich(word)} ${esc(v)}. ${end ? "Tô xong cả trang! Bạn giỏi quá!" : full ? `Đủ ${size(pen)} chữ có bộ ${P[pen][2]}! Đổi bút nhé.` : "Đúng rồi!"}`; draw(); K.say(full ? [[word], ...group(pen), ...(end ? [["你真棒！"]] : [])] : word); $(`[data-ch="${i}"]`, el).focus({ preventScroll: true }); });
      start();
    } });

  PcaYct.widget("lookback", { zh: "十四课", vi: "Mười bốn trang đã qua", cls: "on-pale", note: "Chạm một câu để nghe. Nhớ được thì đánh dấu, quên thì mở lại bài đó.",
    mount(el, { K, U, rich, slide, fit }) { const L = U.lookback, ok = new Set(slide ? [] : K.store.get("lookback", []));
      const draw = () => { el.innerHTML = `<div class="lk"><ol>${L.map(([z, v, u], i) => `<li class="${ok.has(i) ? "is-ok" : ""}"><button type="button" class="lk-z" data-say="${z}">${rich(z)}</button><span>${v}</span><div><button type="button" class="yk" data-k="${i}" aria-pressed="${ok.has(i)}">${ok.has(i) ? "Nhớ rồi ✓" : "Tớ nhớ!"}</button>${slide ? "" : `<a href="../${u}/index.html">Mở lại</a>`}</div></li>`).join("")}</ol><p aria-live="polite">${ok.size === L.length ? "Bạn nhớ cả mười bốn bài!" : `Bạn nhớ ${ok.size} trên ${L.length} bài.`}</p></div>`; fit(); };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (!b) return; const i = +b.dataset.k; ok.has(i) ? ok.delete(i) : ok.add(i); if (!slide) K.store.set("lookback", [...ok]); draw(); el.querySelector(`[data-k="${i}"]`).focus({ preventScroll: true }); });
      draw();
    } });

  /* the words of the book's own award page, with their meaning */
  PcaYct.widget("award", { zh: "奖状", vi: "Giấy khen YCT 6", cls: "on-white", note: "Điền tên rồi bấm In. Nhờ thầy cô ký vào giấy khen.",
    mount(el, { K, slide, src, esc }) { const v = slide ? "" : K.store.get("award", "");
      el.innerHTML = `<div class="aw"><div class="aw-c"><img src="${src("award")}" alt=""><div><h4><span lang="zh-CN">奖状</span> Giấy khen</h4><p class="aw-n"><input type="text" maxlength="40" value="${esc(v)}" aria-label="Tên của bạn" placeholder="Tên của bạn"><span lang="zh-CN">同学：</span></p><p class="aw-z" lang="zh-CN">恭喜你学完《YCT标准教程6》，表现优秀，特颁此奖状表示鼓励。</p><p>Chúc mừng em đã học xong sách YCT 6 với kết quả xuất sắc. Tặng em tấm giấy khen này để động viên.</p><p class="aw-s"><span><span lang="zh-CN">教师签名</span> Thầy cô ký tên</span><span><span lang="zh-CN">日期</span> Ngày</span></p></div></div>${slide ? '<button type="button" class="yk" data-yay>Cả lớp vỗ tay</button>' : '<button type="button" class="yk" data-print>In giấy khen</button>'}</div>`;
      el.addEventListener("input", (e) => { if (!slide) K.store.set("award", e.target.value); });
      el.addEventListener("click", (e) => { if (e.target.closest("[data-yay]")) return K.say([["恭喜你学完了！"], ["你真棒！"]]); if (!e.target.closest("[data-print]")) return; document.body.classList.add("print-award"); addEventListener("afterprint", () => document.body.classList.remove("print-award"), { once: true }); print(); });
    } });
})();
