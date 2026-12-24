/* YCT 1 Lesson 6: a sunny safari zoo with a giant height chart at the gate. The sections are giraffe spots on a yellow measuring tape.
   Signature: a child drawn in code (window.PCA_KID in unit.js). Lesson 1 "body": tap a part to hear it, then point to the right place.
   Lesson 3 "draw": dress up a friend and hear the description. Lesson 4 "song": each word of the song lights up its part. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, vi, hear, store, btn, $, $$ }) => {
  const M = U.meta, KID = window.PCA_KID, B = U.body, CORE = B.filter((b) => b[3]);
  const SPOT = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="st" d="M24 4c8 0 11 6 16 8s6 9 2 14-3 12-10 15-14 1-19-3S3 30 4 23s6-10 9-14 6-5 11-5z"/></svg>';
  const partOf = (zhw) => (B.find((b) => b[0] === zhw) || [])[1];
  const light = (svgHost, keys) => $$(".kp", svgHost).forEach((g) => g.classList.toggle("is-hl", keys.includes(g.dataset.part)));
  const ruler = () => `<div class="ruler" aria-label="Thước đo chiều cao"><ol class="ticks" aria-hidden="true">${Array.from({ length: 11 }, () => "<li></li>").join("")}</ol>
      ${U.ruler.map(([w, h, s, v], i) => `<button type="button" class="mark m${i}" style="--h:${h}%" data-say="${s}" title="${esc(v)}"><span>${zh(w)}</span></button>`).join("")}
      <p class="ruler-say" aria-live="polite">Chạm một vạch để nghe ai cao, ai không cao.</p></div>`;
  /* the friend maker: saved choices, a drawing and the sentence */
  const pick = () => ({ who: "她", h: "gao", eye: "da", ear: "xiao", hair: "chang", nose: "xiao", ...store.get("friend", {}) });
  const sentence = (p) => U.draw.map(([k], i) => { const c = U.draw[i][2].find((x) => x[0] === p[k]) || U.draw[i][2][0]; return i ? c[1] : `${p.who}的${c[1]}`; });
  return {
    names: {
      review: { time: "复习", zh: "复习", vi: "Ôn cả bài", head: ["fù xí", "Ôn cả bài", "Lật các thẻ từ, rồi đi một vòng sở thú tô đủ sáu đốm vàng."] },
      games: { time: "游戏", zh: "游戏", vi: "Trò chơi", head: ["yóu xì", "Trò chơi", "Bốn trò nhỏ, mỗi trò vài phút."] },
      bank: { time: "作业", zh: "作业", vi: "Tất cả câu hỏi", head: ["zuò yè", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: SPOT, walk: { zh: "长颈鹿的斑点", vi: "Tô sáu đốm vàng cho hươu cao cổ" },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}">
      <div class="land-in"><div class="land-ask"><p class="land-kick">YCT 1 · Bài 6</p><h1><button type="button" data-say="${M.hero}" aria-label="Nghe ${M.hero}">${rich(M.title)}</button></h1><p>${esc(M.line)}</p>
        <div class="row"><a class="${btn.a}" href="#lesson-1">${esc(M.startLabel)}</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>
        ${ruler()}</div>`,
    start(root) { root.addEventListener("click", (e) => { const m = e.target.closest(".mark"); if (!m) return; $$(".mark", root).forEach((x) => x.classList.toggle("is-on", x === m)); const r = U.ruler[[...m.parentNode.querySelectorAll(".mark")].indexOf(m)]; $(".ruler-say", root).innerHTML = `${rich(r[2])} ${vi(r[3])}`; }); },
    nav: (p) => `${SPOT}<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-sign"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "body", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["talk", "words", "grammar", "draw", "pair", "strokes", "practice"], 4: ["song", "story", "grammar", "strokes", "practice"], 5: ["booktest", "tricky", "practice"] },
    parts: {
      /* Let's learn, page 24: tap the child to hear each part, then a game: hear a word, point to the right place */
      body: () => `<section class="field on-main" data-part="body"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">指一指</span> Chạm vào bạn nhỏ</h3></div>
        <p class="lead">Như trong sách: một bạn nói tên, bạn kia chỉ đúng chỗ trên người mình. Ở đây, chạm lên hình bạn nhỏ.</p>
        <div class="kid-in"><div class="kid-box">${KID({ hair: "duan" })}</div><div class="kid-side">
          <div class="row" role="group" aria-label="Chế độ"><button class="pill" type="button" data-mode="learn" aria-pressed="true">Học tên</button><button class="pill" type="button" data-mode="game" aria-pressed="false">Chỉ đúng chỗ</button></div>
          <div class="kid-play" aria-live="polite"></div></div></div></div></section>`,
      /* Let's draw, page 26: make a friend, then describe them to the class */
      draw: () => `<section class="field on-pale" data-part="draw"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">画一画</span> Vẽ một người bạn rồi tả bạn ấy</h3></div>
        <p class="lead">Sách bảo vẽ một người bạn hay một con vật rồi tả cho cả lớp. Chọn từng nét bên dưới, hình bạn nhỏ đổi theo, rồi nghe câu tả.</p>
        <div class="dr"><div class="dr-pic"></div><div class="dr-pick"></div></div></div></section>`,
      /* Let's sing, page 26: 身体部位; each word lights up its place on the child */
      song: (x) => `<section class="field on-main" data-part="song"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">${x.song.zh}</span> ${esc(x.song.vi)}</h3><button class="btn btn-a" type="button" data-sing>Đọc cả bài</button></div>
        <p class="lead">Chạm vào từng từ để nghe và xem nó ở đâu. Đứng dậy, vừa đọc vừa chạm tay lên người mình nhé.</p>
        <div class="kid-in"><div class="kid-box">${KID({ hair: "duan", shirt: "#4caf6a" })}</div><ol class="song">${x.song.lines.map(([l, v], i) => `<li data-i="${i}"><p>${l.split(/([、，。和])/).filter(Boolean).map((w) => (partOf(w) ? `<button type="button" data-w="${w}">${zh(w)}</button>` : `<span>${zh(w)}</span>`)).join("")}</p>${vi(v)}</li>`).join("")}</ol></div></div></section>`,
      /* Mini story, page 27: four pictures, the tadpoles ask everyone they meet */
      story: (x) => { let k = 0; return `<section class="field on-pale" data-part="story"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">${x.storyTitle}</span> ${esc(x.storyVi)}</h3><button class="btn btn-m" type="button" data-tell>Nghe cả truyện</button></div>
        <p class="lead">Đọc truyện rồi đóng vai, như sách gợi ý: một nhóm làm nòng nọc, mỗi bạn khác làm một con vật.</p>
        <ol class="story">${x.story.map((s, i) => `<li><figure><img src="${s.image}" alt=""><figcaption><b>${i + 1}</b>${esc(s.vi)}</figcaption></figure><ol class="bubbles">${x.dialogue.slice(k, (k += s.n)).map(([w, t, v]) => `<li data-by="${w}"><img src="${U.cast[w].image}" alt=""><div><span class="who">${zh(U.cast[w].zh)} ${vi(U.cast[w].vi)}</span><button class="bubble" type="button" data-say="${esc(t)}" data-who="${w}">${rich(t)}</button>${vi(v)}</div></li>`).join("")}</ol></li>`).join("")}</ol></div></section>`; },
      /* the book's test, page 28: 1–4 listen and look, true or false; 5–8 read and choose the picture */
      booktest: (x) => `<section class="field" data-part="booktest"><div class="wrap"><div class="h3"><h3><span lang="zh-CN">对不对</span> Bài kiểm tra trong sách</h3></div>
        <p class="lead">Câu 1 đến 4: nghe rồi nhìn hình, đúng hay sai? Câu 5 đến 8: đọc câu rồi chọn hình A, B, C hay D.</p>
        <ol class="bt">${x.test.filter((t) => t.kind === "listen").map((t, i) => `<li data-i="${i}"><img src="${t.image}" alt=""><div class="bt-q"><button class="btn btn-m" type="button" data-say="${esc(t.say)}">Nghe câu ${i + 1}</button><p class="bt-say" hidden>${rich(t.say)}</p>
          <div class="row"><button type="button" class="tf" data-tf="Đúng">✓ Đúng</button><button type="button" class="tf" data-tf="Sai">✗ Sai</button></div><p class="fb" aria-live="polite"></p></div></li>`).join("")}</ol>
        <ul class="bt-pics">${x.pics.map(([l, src, v]) => `<li><img src="${src}" alt="${esc(v)}"><b>${l}</b></li>`).join("")}</ul>
        <ol class="bt-read" start="5">${x.test.map((t, i) => (t.kind === "pick" ? `<li data-i="${i}"><p class="bt-word"><b>${i + 1}</b>${rich(t.say)} ${hear(t.say)}</p><div class="row">${x.pics.map(([l]) => `<button type="button" class="tf" data-pk="${l}">${l}</button>`).join("")}</div><p class="fb" aria-live="polite"></p></li>` : "")).join("")}</ol></div></section>`,
    },
    wire: {
      body(sec) {
        const box = $(".kid-box", sec), play = $(".kid-play", sec); let mode = "learn", list = [], n = 0, ok = 0, miss = 0;
        const learn = (k) => { const b = B.find((x) => x[1] === k) || CORE[0]; light(box, [b[1]]); play.innerHTML = `<p class="kid-word">${zh(b[0])} ${hear(b[0])}</p>${vi(b[2])}${b[3] ? "" : '<p class="kid-note">Từ này có trong bài hát ở phần 唱一唱.</p>'}
          <ul class="kid-list">${B.map((x) => `<li><button type="button" data-k="${x[1]}" class="${x[1] === b[1] ? "is-on" : ""}${x[3] ? "" : " is-song"}">${zh(x[0])}</button></li>`).join("")}</ul>`; K.say(b[0]); };
        const ask = () => { light(box, []); if (n >= list.length) { play.innerHTML = `<p class="result-n">${ok}/${list.length}</p><p>${ok === list.length ? "Chỉ đúng hết! Giỏi quá." : "Nghe lại từng từ ở chế độ Học tên, rồi chơi lại nhé."}</p><button class="btn btn-a" type="button" data-again>Chơi lại</button>`; return; }
          play.innerHTML = `<p class="kid-ask">Nghe rồi chạm đúng chỗ trên hình. <small>${n + 1}/${list.length}</small></p><p class="row"><button class="btn btn-m" type="button" data-say="${list[n][0]}">Nghe lại</button></p><p class="fb" aria-live="polite">${miss ? "Chưa đúng chỗ. Thử lại nhé!" : ""}</p>`; K.say(list[n][0]); };
        const start = () => { list = K.shuffle(CORE); n = ok = miss = 0; ask(); };
        sec.addEventListener("click", (e) => {
          const m = e.target.closest("[data-mode]"); if (m) { mode = m.dataset.mode; $$("[data-mode]", sec).forEach((b) => b.setAttribute("aria-pressed", b === m)); return mode === "game" ? start() : learn("toufa"); }
          if (e.target.closest("[data-again]")) return start();
          const k = (e.target.closest("[data-k]") || e.target.closest(".kp") || {}).dataset?.k || e.target.closest(".kp")?.dataset.part; if (!k) return;
          if (mode === "learn") return learn(k);
          const want = list[n]; if (!want) return;
          if (k === want[1]) { light(box, [k]); if (!miss) ok++; K.say(want[0]); play.innerHTML = `<p class="kid-word">${zh(want[0])}</p>${vi(want[2])}<p class="fb is-ok">Đúng rồi!</p><button class="btn btn-a" type="button" data-next>Từ tiếp</button>`; n++; miss = 0; }
          else { miss++; light(box, []); const f = $(".fb", play); if (f) f.textContent = miss > 1 ? `Ở đây này: ${want[2]}.` : "Chưa đúng chỗ. Thử lại nhé!"; if (miss > 1) light(box, [want[1]]); }
        });
        sec.addEventListener("click", (e) => { if (e.target.closest("[data-next]")) ask(); });
        learn("toufa"); K.quiet();
      },
      draw(sec) {
        const host = $(".dr-pick", sec), pic = $(".dr-pic", sec);
        const draw = (sayIt) => { const p = pick(), s = sentence(p);
          pic.innerHTML = `${KID({ ...p, hair: p.hair === "chang" ? "chang" : "duan", label: s.join("，") })}<p class="dr-say">${rich(`${s.join("，")}。`)}</p><button class="btn btn-a" type="button" data-read>Nghe câu tả</button>`;
          host.innerHTML = `<div class="dr-row"><b>Bạn ấy là</b><div class="row">${[["她", "bạn gái"], ["他", "bạn trai"]].map(([w, v]) => `<button type="button" class="pill" data-set="who:${w}" aria-pressed="${p.who === w}">${zh(w)} ${esc(v)}</button>`).join("")}</div></div>
            ${U.draw.map(([k, w, C]) => `<div class="dr-row"><b>${zh(w)}</b><div class="row">${C.map(([v, say, t]) => `<button type="button" class="pill" data-set="${k}:${v}" aria-pressed="${p[k] === v}">${esc(t)}</button>`).join("")}</div></div>`).join("")}`;
          if (sayIt) K.say(s.map((x) => [x])); };
        sec.addEventListener("click", (e) => { const b = e.target.closest("[data-set]"); if (b) { const [k, v] = b.dataset.set.split(":"); store.set("friend", { ...pick(), [k]: v }); return draw(true); } if (e.target.closest("[data-read]")) K.say(sentence(pick()).map((x) => [x])); });
        draw(false);
      },
      song(sec, x) {
        const box = $(".kid-box", sec), L = $$(".song > li", sec);
        sec.addEventListener("click", (e) => { const w = e.target.closest("[data-w]"); if (w) { light(box, [partOf(w.dataset.w)]); return K.say(w.dataset.w, { el: w }); }
          if (e.target.closest("[data-sing]")) K.say(x.song.lines.map((l) => [l[0]]), { each: (i) => { L.forEach((li, j) => li.classList.toggle("is-on", i === j)); light(box, [...new Set(x.song.lines[i][0].split(/[、，。和]/).map(partOf).filter(Boolean))]); }, onEnd: () => { L.forEach((li) => li.classList.remove("is-on")); light(box, []); } }); });
      },
      story(sec, x) { sec.addEventListener("click", (e) => { if (e.target.closest("[data-tell]")) K.say(x.dialogue.map(([w, t]) => [t, w])); }); },
      booktest(sec, x) {
        const L = x.test.filter((t) => t.kind === "listen");
        sec.addEventListener("click", (e) => {
          const b = e.target.closest("[data-tf]"), p = e.target.closest("[data-pk]"); if (!b && !p) return; const li = (b || p).closest("li"), t = b ? L[+li.dataset.i] : x.test[+li.dataset.i], got = b ? b.dataset.tf : p.dataset.pk, ok = got === t.a;
          $$(b ? "[data-tf]" : "[data-pk]", li).forEach((y) => { y.disabled = true; y.classList.toggle("is-right", (y.dataset.tf || y.dataset.pk) === t.a); y.classList.toggle("is-wrong", y === (b || p) && !ok); });
          const s = $(".bt-say", li); if (s) s.hidden = false;
          $(".fb", li).innerHTML = `${ok ? "Đúng rồi! " : `Đáp án: ${t.a}. `}${esc(`“${t.vi}”. `)}${esc(t.why)}`; K.say(t.say); });
      },
    },
  };
};
