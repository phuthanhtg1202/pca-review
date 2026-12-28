/* YCT 6 Lesson 6, games of this unit: guess the role (the text on page 46), eight jobs (Let's say, page 48), words with 员 and 电
   (Let's make, page 48) and the reading test with a picture and three sentences (page 51). The character test is in ../_kit/yct-test.js. */
(() => {
  PcaYct.badge = '<svg class="lampi" viewBox="0 0 48 48" aria-hidden="true"><path class="p" d="M22 24h4v18h5v3H17v-3h5z"/><path class="g" d="M15 21l3-13h12l3 13z"/><path class="p" d="M14 21h20v3H14zM21 4h6v4h-6z"/></svg>';
  /* which role? three wrong guesses keep the street dark, the lamp lights it */
  const ROLE = [["警察", "cảnh sát", "w-jingcha"], ["售票员", "người bán vé", "w-shoupiaoyuan"], ["记者", "phóng viên", "w-jizhe"], ["电灯", "đèn điện", "w-diandeng"]];
  PcaYct.widget("guess", { zh: "猜一猜", vi: "Nguyệt Nguyệt diễn vai gì?", cls: "on-main", note: "Chạm vào một tấm vé để đoán vai. Đoán đúng thì đèn sáng cả phố.",
    mount(el, { K, vi, zh, src, line, talk, $, fit }) {
      const tried = []; let lit = false;
      const said = (i, n) => { const [z, v] = ROLE[i]; return [["mama", `${z}？`, `${v[0].toUpperCase()}${v.slice(1)} à?`], i === 3 ? ["yueyue", "对了！我表演车站的电灯。", "Đúng rồi! Con diễn cái đèn ở bến xe."] : ["yueyue", n ? "也不是。" : "不是。", n ? "Cũng không phải." : "Không phải ạ."]]; };
      const draw = () => { const k = tried.length - 1; el.innerHTML = `<div class="gs${lit ? " is-lit" : ""}"><div class="gs-lamp" aria-hidden="true"><b></b><i></i></div><div class="gs-in"><ol class="yb" aria-live="polite">${k < 0 ? line(["yueyue", "你猜，我表演什么？", "Mẹ đoán xem con diễn vai gì?"], 0) : said(tried[k], k).map((l, j) => line(l, j)).join("")}</ol>
          <div class="gs-row" role="group" aria-label="Bốn vai">${ROLE.map(([z, v, p], i) => `<button type="button" class="gs-t${tried.includes(i) ? (i === 3 ? " is-yes" : " is-no") : ""}" data-role-i="${i}"${lit || tried.includes(i) ? " disabled" : ""}><img src="${src(p)}" alt=""><span>${zh(z)}<small>${v}</small></span></button>`).join("")}</div>
          <p class="gs-end">${lit ? `<button type="button" class="btn btn-m" data-dark>Tắt đèn, đoán lại</button>` : ""}</p></div></div>`; const h = el.closest(".landing"); if (h) h.classList.toggle("is-lit", lit); fit(); };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-dark]")) { tried.length = 0; lit = false; draw(); $("[data-role-i]", el).focus({ preventScroll: true }); return; }
        const b = e.target.closest("[data-role-i]"); if (!b) return; const i = +b.dataset.roleI, n = tried.length; tried.push(i); lit = i === 3; draw(); K.say(talk(said(i, n))); const f = $("[data-role-i]:not([disabled]), [data-dark]", el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  const JOB = [["警察", "cảnh sát", "他"], ["老师", "giáo viên", "她"], ["演员", "diễn viên", "她"], ["售票员", "người bán vé", "她"], ["医生", "bác sĩ", "他"], ["服务员", "người phục vụ", "他"], ["护士", "y tá", "她"], ["运动员", "vận động viên", "他"]], TAGS = [4, 7, 0, 3, 6, 1, 5, 2];
  PcaYct.widget("jobs", { zh: "他是做什么的？", vi: "Tám người, tám nghề", cls: "on-pale", note: "Chọn một người, hỏi bạn: 他是做什么的？ Rồi chạm vào tấm vé có tên nghề của người đó.",
    mount(el, { K, zh, rich, vi, src, $, fit }) {
      const ok = []; let at = 0, bad = -1; const one = (i) => `${JOB[i][2]}是${JOB[i][0]}。`;
      const draw = () => { const all = ok.length === JOB.length; el.innerHTML = `<div class="jb"><div class="jb-pics" role="group" aria-label="Tám người">${JOB.map(([z, v], i) => `<button type="button" class="${ok.includes(i) ? "is-ok" : ""}" data-j="${i}" aria-pressed="${i === at}"><img src="${src(`job-${i + 1}`)}" alt="Người số ${i + 1}">${ok.includes(i) ? `<span>${zh(z)}</span>` : `<b>${i + 1}</b>`}</button>`).join("")}</div>
          <p class="jb-say" aria-live="polite">${ok.includes(at) ? `<button type="button" data-say="${one(at)}">${rich(one(at))}</button> ${vi(`Đó là ${JOB[at][1]}.`)}` : bad >= 0 ? "Chưa đúng. Nhìn quần áo và đồ vật trong tay nhé!" : `Người số ${at + 1} làm nghề gì?`}</p>
          <div class="jb-tags">${all ? `<button type="button" class="btn btn-a" data-again>Chơi lại</button>` : TAGS.filter((i) => !ok.includes(i)).map((i) => `<button type="button" class="yk" data-tag="${i}"${bad === i ? " disabled" : ""}>${zh(JOB[i][0])}</button>`).join("")}</div></div>`; fit(); };
      el.addEventListener("click", (e) => { const j = e.target.closest("[data-j]"), t = e.target.closest("[data-tag]"); let f = "";
        if (e.target.closest("[data-again]")) { ok.length = 0; at = 0; bad = -1; f = "[data-tag]"; } else if (j) { at = +j.dataset.j; bad = -1; if (ok.includes(at)) K.say(one(at)); f = `[data-j="${at}"]`; }
        else if (t) { const i = +t.dataset.tag; if (ok.includes(at)) at = JOB.findIndex((_, k) => !ok.includes(k)); if (i === at) { ok.push(i); bad = -1; K.say(one(i)); } else bad = i; f = "[data-tag]:not([disabled]), [data-again]"; } else return;
        draw(); const x = $(f, el); if (x) x.focus({ preventScroll: true }); });
      draw();
    } });

  /* half words: which lamp do they hang on, …员 (a person) or 电… (something electric)? */
  const HALF = [["售票", 0, "người bán vé"], ["话", 1, "điện thoại"], ["服务", 0, "người phục vụ"], ["脑", 1, "máy tính"], ["演", 0, "diễn viên"], ["灯", 1, "đèn điện"], ["视", 1, "ti vi"], ["运动", 0, "vận động viên"], ["梯", 1, "thang máy"], ["售货", 0, "người bán hàng"], ["影", 1, "phim"]];
  const full = ([h, k]) => (k ? `电${h}` : `${h}员`);
  PcaYct.widget("halves", { zh: "组词", vi: "Ghép với 员 hay 电?", cls: "on-main", note: "Đọc mảnh từ ở giữa, rồi chạm vào ô đúng: ……员 là người làm việc, 电…… là đồ dùng điện.",
    mount(el, { K, zh, rich, vi, $, fit }) {
      let n = 0, bad = false; const bin = (k) => `<div class="wd-bin"><button type="button" data-bin="${k}"${n < HALF.length ? "" : " disabled"}>${k ? `${zh("电")}<i>……</i>` : `<i>……</i>${zh("员")}`}<small>${k ? "đồ dùng điện" : "người làm việc"}</small></button><ul>${HALF.slice(0, n).filter((h) => h[1] === k).map((h) => `<li><button type="button" data-say="${full(h)}">${zh(full(h))}</button><small>${h[2]}</small></li>`).join("")}</ul></div>`;
      const draw = () => { el.innerHTML = `<div class="wd">${bin(0)}<div class="wd-mid" aria-live="polite">${n < HALF.length ? `<p class="wd-now">${zh(HALF[n][0])}</p><p>${bad ? "Chưa thành từ. Thử ô kia nhé!" : `${n + 1} / ${HALF.length}`}</p>` : `<p>Đủ 11 từ! Gập máy lại, nhóm nào nhớ được nhiều từ nhất?</p><button type="button" class="btn btn-a" data-again>Chơi lại</button>`}</div>${bin(1)}</div>`; fit(); };
      el.addEventListener("click", (e) => { if (e.target.closest("[data-again]")) { n = 0; bad = false; draw(); return; } const b = e.target.closest("[data-bin]"); if (!b || n >= HALF.length) return; const k = +b.dataset.bin; if (k === HALF[n][1]) { K.say(full(HALF[n])); n++; bad = false; } else bad = true; draw(); const f = $(`[data-bin="${k}"]:not([disabled]), [data-again]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* page 51: a picture and three sentences to read; one picture at a time on the class screen */
  PcaYct.widget("pick", { zh: "读一读，选一选", vi: "Chọn câu hợp với hình (phần Đọc)", cls: "on-pale", note: "Nhìn hình, đọc ba câu, chọn câu hợp với hình.",
    mount(el, { K, x, rich, vi, slide, fit, $ }) {
      const R = x.read, S = R.map(() => ({ miss: [], done: false })); let at = 0;
      const card = (r, i) => { const s = S[i]; return `<li class="tk" data-i="${i}"><b class="tk-n">${i + 1}</b><img class="tk-pic" src="${r.image}" alt=""><div class="tk-r"><p class="tk-o">${r.o.map((o, k) => `<button type="button" data-o="${k}"${s.done || s.miss.includes(k) ? " disabled" : ""} class="${s.done && k === r.a ? "is-right" : s.miss.includes(k) ? "is-wrong" : ""}"><i>${"ABC"[k]}</i>${rich(o)}</button>`).join("")}</p><p class="fb${s.done ? " is-ok" : ""}" aria-live="polite">${s.done ? `Đúng rồi! ${vi(r.vi)}` : s.miss.length ? "Chưa đúng. Nhìn hình rồi thử lại nhé!" : ""}</p></div></li>`; };
      const draw = (f) => { el.innerHTML = slide ? `<div class="tk-one"><ol class="tks is-pk">${card(R[at], at)}</ol><p class="tk-nav"><button type="button" class="btn btn-m" data-turn="-1"${at ? "" : " disabled"}>‹ Câu trước</button><span>${at + 1} / ${R.length}</span><button type="button" class="btn btn-m" data-turn="1"${at < R.length - 1 ? "" : " disabled"}>Câu sau ›</button></p></div>` : `<ol class="tks is-pk">${R.map(card).join("")}</ol>`; fit(); const q = f && $(f, el); if (q) q.focus({ preventScroll: true }); };
      el.addEventListener("click", (e) => { const t = e.target.closest("[data-turn]"), b = e.target.closest("[data-o]"); if (t) { at += +t.dataset.turn; return draw(`[data-turn="${t.dataset.turn}"]:not([disabled])`); } if (!b) return;
        const i = +b.closest("li").dataset.i, k = +b.dataset.o; if (k === R[i].a) { S[i].done = true; K.say(R[i].o[k]); } else S[i].miss.push(k); draw(`[data-i="${i}"] button:not([disabled])`); });
      draw();
    } });
})();
