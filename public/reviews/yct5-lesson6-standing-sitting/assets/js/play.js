/* YCT 5 Lesson 6, games of this unit: the class photo where you find David (book page 44), the teacher to say 对 or 不对 about (page 46),
   the six boxes of Let's write (page 46), the nine differences between the two rooms (page 47) and the sentences of the test to put in order (page 50) */
(() => {
  PcaYct.badge = '<svg class="snap" viewBox="0 0 48 48" aria-hidden="true"><rect class="o" x="5" y="13" width="38" height="27" rx="6"/><path class="o" d="M17 13l3-5h8l3 5"/><circle class="i" cx="24" cy="26" r="7"/></svg>';

  /* the class photo: six classmates; David is the one standing, with glasses and a book */
  const KIDS = [["站着", 1, "书"], ["站着", 1, "篮球"], ["站着", 0, "书"], ["坐着", 1, "书"], ["坐着", 0, "牛奶"], ["坐着", 1, "篮球"]], ORDER = [0, 4, 2, 5, 1, 3];
  const HV = { 书: "sách", 篮球: "bóng rổ", 牛奶: "sữa" }, G = (k) => (k[1] ? "戴着眼镜" : "没戴眼镜");
  const clue = (k) => [`我是${k[0]}的，${G(k)}，拿着${k[2]}。`, `Tớ là người ${k[0] === "站着" ? "đứng" : "ngồi"}, ${k[1] ? "đeo kính" : "không đeo kính"}, cầm ${HV[k[2]]}.`];
  PcaYct.widget("photo", { zh: "哪个是你？", vi: "Tìm bạn trong ảnh cả lớp", cls: "on-pale", note: "David tả mình trong ảnh. Nghe rồi chạm vào đúng bạn ấy. Xong thì bấm “Ảnh khác” để David tả một người khác.",
    mount(el, { K, rich, vi, src, line, $ }) {
      let r = 0, got = false, miss = [];
      const want = () => ORDER[r % KIDS.length];
      const draw = () => { const k = KIDS[want()], [c, cv] = clue(k);
        el.innerHTML = `<div class="ph"><ol class="yb ph-ask">${[["mingming", "哪个是你？", "Bạn nào là cậu?"], ["david", "你找找。", "Cậu tìm thử xem."], ["david", c, cv]].map((l, j) => line(l, j)).join("")}</ol>
          <div class="ph-frame" role="group" aria-label="Ảnh cả lớp">${KIDS.map((_, i) => `<button type="button" class="ph-kid${got && i === want() ? " is-on" : miss.includes(i) ? " is-miss" : ""}" data-k="${i}" aria-label="Bạn số ${i + 1}"><img src="${src(`p-kid-${i + 1}`)}" alt=""><b>${i + 1}</b></button>`).join("")}</div>
          <div class="ph-say" aria-live="polite">${got ? `<p>${rich(`这个${G(k)}、拿着${k[2]}的！对不对？`)} ${rich("没错！")}</p><button type="button" class="btn btn-a" data-next>Ảnh khác ›</button>` : miss.length ? `<p>${rich("不对，你再找找。")} ${vi("Không phải, cậu tìm lại đi.")}</p>` : `<p>${vi("Chạm vào một bạn trong ảnh.")}</p>`}</div></div>`; };
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-next]")) { r++; got = false; miss = []; draw(); const k = KIDS[want()]; K.say([[clue(k)[0], "david"]]); return; }
        const b = e.target.closest("[data-k]"); if (!b || got) return; const i = +b.dataset.k, k = KIDS[want()];
        if (i === want()) { got = true; draw(); K.say([[`这个${G(k)}、拿着${k[2]}的！对不对？`, "mingming"], ["没错！", "david"]]); }
        else { if (!miss.includes(i)) miss.push(i); draw(); K.say([["不对，你再找找。", "david"]]); }
        const f = $(`[data-k="${i}"]`, el); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* Let's play: what the class says about the teacher in the picture */
  const D = [["今天老师穿着黄色的衣服。", 1, "Hôm nay cô giáo mặc áo màu vàng."], ["老师戴着眼镜。", 1, "Cô giáo đeo kính."], ["老师坐着。", 0, "Cô giáo đang ngồi.", "老师站着。"], ["老师拿着书。", 1, "Cô giáo cầm sách."], ["老师拿着篮球。", 0, "Cô giáo cầm quả bóng rổ.", "老师拿着书。"], ["老师戴着项圈。", 0, "Cô giáo đeo vòng cổ.", "老师没戴项圈。"]];
  PcaYct.widget("dui", { zh: "对不对？", vi: "Nói về cô giáo: đúng hay sai?", cls: "on-main", note: "Nhìn cô giáo trong tranh. Nghe từng câu rồi bấm 对 (đúng) hay 不对 (sai).",
    mount(el, { K, rich, vi, src, $ }) {
      const done = {};
      const draw = () => { el.innerHTML = `<div class="du"><img class="du-pic" src="${src("scene-3")}" alt="Cô giáo đứng trước lớp"><ol class="du-list">${D.map(([t, ok, v, fix], i) => `<li data-i="${i}"${i in done ? ` class="${done[i] ? "is-ok" : "is-no"}"` : ""}><button type="button" class="du-t" data-say="${t}" data-who="mingming">${rich(t)}</button>${vi(v)}
        <div class="du-b">${[["对", 1], ["不对", 0]].map(([z, y]) => `<button type="button" data-a="${y}"${i in done ? " disabled" : ""} class="${i in done && y === ok ? "is-right" : ""}">${rich(`${z}！`)}</button>`).join("")}</div>
        ${i in done ? `<p class="fb${done[i] ? " is-ok" : ""}">${done[i] ? "Đúng rồi!" : `Chưa đúng: câu này ${ok ? "đúng" : "sai"}.`} ${ok ? "" : rich(fix)}</p>` : ""}</li>`).join("")}</ol></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-a]"); if (!b) return; const i = +b.closest("li").dataset.i, [t, ok, , fix] = D[i];
        done[i] = +b.dataset.a === ok; draw(); K.say([[ok ? "对！" : "不对！", "david"], ...(ok ? [] : [[fix, "david"]])]); });
      draw();
    } });

  /* Let's write: the character for the pinyin in the box */
  const B = [["他的书上", "写", "xiě", "着名字。", "Trên sách của bạn ấy có viết tên."], ["我的汉语书在桌子上", "放", "fàng", "着。", "Sách tiếng Trung của tớ để trên bàn."], ["老师今天", "穿", "chuān", "着蓝色的裙子。", "Hôm nay cô giáo mặc váy màu xanh lam."], ["妈妈手里", "拿", "ná", "着牛奶。", "Mẹ cầm sữa trong tay."], ["他", "戴", "dài", "着眼镜。", "Bạn ấy đeo kính."], ["老师站着，我们都", "坐", "zuò", "着。", "Cô giáo đứng, chúng tớ đều ngồi."]], TILES = ["坐", "拿", "写", "戴", "放", "穿"];
  PcaYct.widget("boxes", { zh: "写一写", vi: "Viết chữ theo pinyin", cls: "on-pale", note: "Đọc pinyin trong ô vuông, chọn chữ đúng ở hàng chữ bên dưới, rồi đọc to cả câu.",
    mount(el, { K, rich, vi, zh, slide }) {
      const done = B.map(() => false); let cur = 0, bad = "";
      const row = ([a, c, p, b, v], i) => `<li class="${i === cur ? "is-now" : ""}${done[i] ? " is-done" : ""}"><b class="bx-n">${i + 1}</b><p class="bx-t">${rich(a)}<span class="bx-box"><small>${p}</small>${done[i] ? zh(c) : ""}</span>${rich(b)}</p>${done[i] ? vi(v) : ""}</li>`;
      const draw = () => { const all = done.every(Boolean);
        el.innerHTML = `<div class="bx"><ol class="bx-list">${(slide ? [cur] : B.map((_, i) => i)).map((i) => row(B[i], i)).join("")}</ol>
          <div class="bx-tray" role="group" aria-label="Chọn chữ">${TILES.map((c) => `<button type="button" data-c="${c}"${all || bad === c ? " disabled" : ""}>${zh(c)}</button>`).join("")}</div>
          <p class="fb${bad ? "" : " is-ok"}" aria-live="polite">${all ? "Viết đúng cả sáu câu rồi!" : bad ? "Chưa đúng. Đọc lại pinyin rồi thử nhé!" : `Câu ${cur + 1}: chữ nào đọc là <b>${B[cur][2]}</b>?`}</p></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-c]"); if (!b) return; const [a, c, , t] = B[cur];
        if (b.dataset.c !== c) { bad = b.dataset.c; draw(); return; }
        done[cur] = true; bad = ""; K.say(a + c + t); const n = done.findIndex((d) => !d); if (n >= 0) cur = n; draw(); });
      draw();
    } });

  /* Let's compare: nine differences between the two pictures of the room */
  const S = [["cửa sổ", "窗户开着。", "窗户关着。", "Cửa sổ đang mở.", "Cửa sổ đang đóng."], ["ngoài trời", "外面没下雨。", "外面下着雨。", "Ngoài trời không mưa.", "Ngoài trời đang mưa."], ["đèn bàn", "台灯开着。", "台灯关着。", "Đèn bàn đang bật.", "Đèn bàn đang tắt."],
    ["máy tính", "电脑关着。", "电脑开着。", "Máy tính đang tắt.", "Máy tính đang bật."], ["trên bàn", "桌子上没放书。", "桌子上放着书。", "Trên bàn không để sách.", "Trên bàn có để sách."], ["ngồi hay đứng", "他坐着。", "他站着。", "Bạn ấy đang ngồi.", "Bạn ấy đang đứng."],
    ["kính", "他戴着眼镜。", "他没戴眼镜。", "Bạn ấy đeo kính.", "Bạn ấy không đeo kính."], ["trong tay", "他手里拿着书。", "他手里拿着照片。", "Bạn ấy cầm sách.", "Bạn ấy cầm ảnh."], ["giày", "他穿着鞋。", "他没穿鞋。", "Bạn ấy đi giày.", "Bạn ấy không đi giày."]];
  PcaYct.widget("spot", { zh: "比一比", vi: "Tìm 9 điểm khác nhau", cls: "on-main", note: "Nhìn hai bức tranh, tìm chỗ khác nhau, rồi bấm vào ô số để xem và nghe câu tả bằng tiếng Trung.",
    mount(el, { K, rich, vi, src }) {
      const open = new Set();
      const draw = () => { el.innerHTML = `<div class="sp"><div class="sp-pics"><figure><img src="${src("compare-1")}" alt="Tranh 1"><figcaption>1</figcaption></figure><figure><img src="${src("compare-2")}" alt="Tranh 2"><figcaption>2</figcaption></figure></div>
        <p class="sp-n">Đã tìm: <b>${open.size}</b>/9</p><ol class="sp-list">${S.map(([h, a, b, va, vb], i) => `<li class="${open.has(i) ? "is-open" : ""}"><button type="button" data-i="${i}" aria-expanded="${open.has(i)}"><b>${i + 1}</b>${h}</button>${open.has(i) ? `<p><i>1</i>${rich(a)}${vi(va)}</p><p><i>2</i>${rich(b)}${vi(vb)}</p>` : ""}</li>`).join("")}</ol></div>`; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (!b) return; const i = +b.dataset.i; open.add(i); draw(); K.say([[S[i][1]], [S[i][2]]]); const f = el.querySelector(`[data-i="${i}"]`); if (f) f.focus({ preventScroll: true }); });
      draw();
    } });

  /* the test's writing part: put the words in order */
  const C = [[["把", "你", "爷爷的眼镜", "哪儿", "放在", "了"], "你把爷爷的眼镜放在哪儿了？", "Cậu để kính của ông ở đâu rồi?"], [["你", "打电话", "可以", "联系", "我"], "你可以打电话联系我。", "Cậu có thể gọi điện liên lạc với tớ."], [["在外面", "你们", "别", "着", "站"], "你们别在外面站着。", "Các cậu đừng đứng ở bên ngoài."],
    [["戴", "眼镜", "她", "很好看", "黑色的"], "她戴黑色的眼镜很好看。", "Bạn ấy đeo kính màu đen rất đẹp."], [["电话号码", "了", "把", "弟弟", "写在", "手上"], "弟弟把电话号码写在手上了。", "Em trai viết số điện thoại lên tay rồi."]];
  const bare = (t) => t.replace(/[，。！？]/g, "");
  PcaYct.widget("compose", { zh: "写一写：连词成句", vi: "Xếp từ thành câu (bài kiểm tra, phần 3)", cls: "on-pale", note: "Chạm vào các từ theo đúng thứ tự để thành một câu. Chạm sai thì từ đó lắc đầu.",
    mount(el, { K, rich, vi, slide }) {
      const got = C.map(() => []); let cur = 0, wrong = null;
      const item = (i) => { const [T, a, v] = C[i], full = got[i].length === T.length;
        return `<li data-i="${i}" class="${full ? "is-done" : ""}"><b class="cp-n">${i + 1}</b><p class="cp-line">${got[i].length ? rich(got[i].map((k) => T[k]).join("") + (full ? a.slice(-1) : "")) : "<span class=\"cp-empty\">…</span>"}</p>${full ? vi(v) : ""}
          <div class="cp-tiles">${T.map((t, k) => `<button type="button" data-k="${k}"${got[i].includes(k) || full ? " disabled" : ""} class="${wrong && wrong[0] === i && wrong[1] === k ? "is-wrong" : ""}">${rich(t)}</button>`).join("")}<button type="button" class="cp-undo" data-undo${got[i].length && !full ? "" : " disabled"}>Làm lại</button></div></li>`; };
      const draw = () => { el.innerHTML = `<div class="cp"><ol class="cp-list">${(slide ? [cur] : C.map((_, i) => i)).map(item).join("")}</ol>${slide ? `<p class="cp-go"><button type="button" class="btn btn-m" data-go="-1"${cur ? "" : " disabled"}>‹ Câu trước</button><button type="button" class="btn btn-m" data-go="1"${cur < C.length - 1 ? "" : " disabled"}>Câu sau ›</button></p>` : ""}</div>`; };
      el.addEventListener("click", (e) => { const go = e.target.closest("[data-go]"); if (go) { cur = Math.max(0, Math.min(C.length - 1, cur + +go.dataset.go)); wrong = null; draw(); return; }
        const li = e.target.closest("li[data-i]"); if (!li) return; const i = +li.dataset.i, [T, a] = C[i];
        if (e.target.closest("[data-undo]")) { got[i] = []; wrong = null; draw(); return; }
        const b = e.target.closest("[data-k]"); if (!b) return; const k = +b.dataset.k, next = got[i].map((x) => T[x]).join("") + T[k];
        if (!bare(a).startsWith(next)) { wrong = [i, k]; draw(); return; }
        got[i].push(k); wrong = null; draw(); if (got[i].length === T.length) K.say(a); });
      draw();
    } });
})();
