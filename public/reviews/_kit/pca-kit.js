/* PCA review kit: the shared logic behind every Chinese review page. It has no look of its own.
   The PEA / Cali kits read letters, spaces and English voices; this one is made for Chinese:
     pinyin   every Chinese string gets its pinyin from the unit's lexicon, coloured by tone
     tones    the pitch of any pinyin (with tone changes) as an SVG line
     sound    recorded Mandarin (assets/js/audio.js names each clip, assets/audio/pack.js holds them), the browser's Chinese voice when a clip is missing
     strokes  stroke order and writing practice (hanzi-writer, data in assets/js/strokes.js)
     store    saved progress; questions, prepare, judge
   Load order: unit.js, audio.js, strokes.js, ../_kit/hanzi-writer.min.js, ../_kit/pca-kit.js, then the design. */
/* pictures: every illustration is a file in assets/img made from its prompt; nothing is drawn in code.
   PCA_PIC(name, w, h, { cls, n, i, fit })   one picture in a w × h frame; n, i: the picture holds n equal panels side by side, show panel i
   PCA_PICS([names], w, h, { cls, gap })     several pictures next to each other in one frame */
window.PCA_SRC = (n) => (/\//.test(n) ? n : `assets/img/${n}.webp`);
window.PCA_PIC = (name, w, h, { cls = "", n = 1, i = 0, fit = "slice", attr = "" } = {}) => `<svg class="pic ${cls}" viewBox="0 0 ${w} ${h}" aria-hidden="true" ${attr}><svg width="${w}" height="${h}" viewBox="${i * w} 0 ${w} ${h}"><image href="${PCA_SRC(name)}" width="${w * n}" height="${h}" preserveAspectRatio="xMidYMid ${fit}"/></svg></svg>`;
/* one picture placed inside a bigger svg: x, y, w, h and corner radius r (a number, or "50%" for a disc) */
window.PCA_AT = (name, x, y, w, h, r = 14, attr = "") => `<image href="${PCA_SRC(name)}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" style="clip-path:inset(0 round ${typeof r === "number" ? `${r}px` : r})" ${attr}/>`;
window.PCA_PICS = (names, w, h, { cls = "", gap = 20 } = {}) => { const k = names.length, c = (w - gap * (k - 1)) / k; return `<svg class="pics ${cls}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${names.map((x, j) => `<svg x="${j * (c + gap)}" width="${c}" height="${h}" viewBox="0 0 ${c} ${h}"><image href="${PCA_SRC(x)}" width="${c}" height="${h}" preserveAspectRatio="xMidYMid slice"/></svg>`).join("")}</svg>`; };
(() => {
  const U = window.PCA_UNIT || {}, META = U.meta || {};
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const HAN = /[\u3007\u3400-\u9fff]/, RUN = META.digits ? /(?:[\u3007\u3400-\u9fff，。！？：；、]|\d+)+/g : /(?:[\u3007\u3400-\u9fff，。！？：；、]|\d{7,})+/g, PHONE = ["líng", "yāo", "èr", "sān", "sì", "wǔ", "liù", "qī", "bā", "jiǔ"]; // phone numbers are read digit by digit, 1 as yāo

  /* ---------- pinyin ---------- */
  const MARK = { "\u0304": 1, "\u0301": 2, "\u030c": 3, "\u0300": 4 };
  const toneOf = (syl) => { for (const c of String(syl).normalize("NFD")) if (MARK[c]) return MARK[c]; return 5; };
  const V = "aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ";
  const SYL = new RegExp(`(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?[${V}]+(?:ng(?![${V}])|n(?![${V}])|r(?![${V}]))?`, "gi");
  const syllables = (py) => String(py).match(SYL) || [];
  /* pinyin text, each syllable in its tone's colour */
  const py = (text) => `<span class="py" lang="zh-Latn">${esc(text).replace(SYL, (s) => `<i class="t${toneOf(s)}">${s}</i>`)}</span>`;

  const LEX = Object.entries(U.lexicon || {}).sort((a, b) => b[0].length - a[0].length);
  const missing = new Set();
  /* meta.digits: numbers inside a Chinese sentence get pinyin too, as the children's books print them (7点: qī diǎn; 2点: liǎng diǎn) */
  const number = (d, next) => { const n = +d, D = PHONE.map((x, i) => (i === 1 ? "yī" : x)), t = Math.floor(n / 10), u = n % 10; if (n > 100) return ""; if (n === 100) return "yì bǎi"; if (n === 2 && /[点个块岁只杯本]/.test(next || "")) return "liǎng"; return n < 10 ? D[n] : `${t > 1 ? `${D[t]} ` : ""}shí${u ? ` ${D[u]}` : ""}`; };
  /* a run of Chinese as [character, syllable] pairs */
  function read(run) {
    const out = [];
    for (let i = 0; i < run.length;) {
      const num = META.digits && run.slice(i).match(/^\d+/); if (num && num[0].length < 7) { out.push([num[0], number(num[0], run[i + num[0].length])]); i += num[0].length; continue; }
      const hit = LEX.find(([k]) => run.startsWith(k, i));
      if (hit) { const s = hit[1].split(" "); [...hit[0]].forEach((c, j) => out.push([c, s[j] || ""])); i += hit[0].length; }
      else { if (HAN.test(run[i])) missing.add(run[i]); out.push([run[i], PHONE[run[i]] || ""]); i++; }
    }
    return out;
  }
  /* a phone number shows in groups of four that stay on one line */
  const group = (list, one) => { let out = "", n = 0; for (let i = 0; i < list.length; i++) { const d = /\d/.test(list[i][0]), next = (list[i + 1] || [""])[0], last = !/\d/.test(next); if (d && n % 4 === 0) out += '<span class="dg">'; out += one(list[i]); if (d) { n++; if (last && /[，。！？]/.test(next)) out += one(list[++i]); if (n % 4 === 0 || last) out += "</span>"; if (last) n = 0; } } return out; };
  const zh = (run, { bare } = {}) => `<span class="zh" lang="zh-CN">${group(read(run), ([c, s]) => (s && !bare ? `<ruby>${c}<rt${s.includes(" ") ? "" : ` class="t${toneOf(s)}"`}>${/^ā/.test(s) ? `<span style="display:inline-block">${s}</span>` : esc(s)}</rt></ruby>` : esc(c)))}</span>`;
  /* any text: the Chinese in it gets pinyin, the rest stays as it is */
  function rich(text, o) {
    const s = String(text ?? ""); let out = "", at = 0;
    for (const m of s.matchAll(RUN)) { if (!HAN.test(m[0]) && !/\d{7}/.test(m[0])) continue; out += esc(s.slice(at, m.index)) + zh(m[0], o); at = m.index + m[0].length; }
    return out + esc(s.slice(at));
  }
  /* the pinyin of a Chinese string, phrases kept apart by commas */
  const pinyinOf = (text) => String(text).split(/[，。！？,!?]/).map((p) => read(p.replace(META.digits ? /[^\u3007\u3400-\u9fff\d]/g : /[^\u3007\u3400-\u9fff]/g, "")).map((x) => x[1]).join(" ").trim()).filter(Boolean).join(", ");

  /* ---------- tones as pitch (levels 1 low to 5 high) ---------- */
  function voiced(text) {
    const out = [];
    String(text).split(/[,.;，。！？]/).forEach((phrase, p) => {
      const list = syllables(phrase).map((s) => ({ s, tone: toneOf(s), p }));
      list.forEach((x, i) => {
        const nx = list[i + 1], pv = list[i - 1];
        x.said = x.tone === 3 && nx && nx.tone === 3 ? 2 : x.tone;               /* 3 + 3: the first one rises */
        if (x.said === 1) x.pts = [[0, 5], [0.5, 5], [1, 5]];
        else if (x.said === 2) x.pts = [[0, 3], [0.35, 3.3], [1, 5]];
        else if (x.said === 3) x.pts = nx ? [[0, 2.2], [0.45, 1.1], [1, 1]] : [[0, 2.2], [0.35, 1.05], [0.6, 1.1], [1, 3.8]];
        else if (x.said === 4) x.pts = [[0, 5], [0.35, 4.3], [1, nx && nx.tone === 4 ? 2.4 : 1]];
        else { const h = { 1: 2, 2: 3, 3: 4, 4: 1 }[pv ? pv.tone : 1] || 3; x.pts = [[0.3, h], [0.62, h]]; }
      });
      out.push(...list);
    });
    return out;
  }
  const spline = (P) => P.reduce((d, p, i) => {
    if (!i) return `M${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
    const a = P[i - 2] || P[i - 1], b = P[i - 1], c = P[i + 1] || p, k = 6;
    return `${d}C${(b[0] + (p[0] - a[0]) / k).toFixed(1)} ${(b[1] + (p[1] - a[1]) / k).toFixed(1)} ${(p[0] - (c[0] - b[0]) / k).toFixed(1)} ${(p[1] - (c[1] - b[1]) / k).toFixed(1)} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
  }, "");
  /* the tone line of a pinyin string: one stroke per syllable on five pitch levels */
  function toneLine(text, { w = 74, h = 56, cls = "", staff = true, label = true } = {}) {
    const S = voiced(text); if (!S.length) return "";
    const W = S.length * w, y = (l) => 6 + (5 - l) / 4 * (h - 12);
    return `<svg class="toneline ${cls}" viewBox="0 0 ${W} ${h}"${label ? ` role="img" aria-label="Đường thanh điệu của ${esc(text)}"` : ` aria-hidden="true"`}>${staff ? [1, 2, 3, 4, 5].map((l) => `<path class="staff" d="M0 ${y(l)}H${W}"/>`).join("") : ""}${S.map((x, i) => `<path class="tone s${x.tone}" style="--i:${i}" pathLength="1" d="${spline(x.pts.map(([a, l]) => [i * w + 9 + a * (w - 18), y(l)]))}"/>`).join("")}</svg>`;
  }
  /* a filled field whose top edge is the pitch of a phrase; stretches to any width */
  function toneField(text, { w = 1200, h = 200, left = 0.04, right = 0.04 } = {}) {
    const S = voiced(text), n = S.length, span = w * (1 - left - right) / n, y = (l) => 8 + (5 - l) / 4 * (h - 26);
    const P = S.flatMap((x, i) => x.pts.map(([a, l]) => [w * left + (i + 0.08 + a * 0.84) * span, y(l)]));
    const edge = spline([[-20, P[0][1]], ...P, [w + 20, P[P.length - 1][1]]]);
    return `<svg class="tonefield" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><path class="fill" d="${edge}L${w + 20} ${h + 2}L-20 ${h + 2}Z"/><path class="edge" pathLength="1" vector-effect="non-scaling-stroke" d="${edge}"/></svg>`;
  }

  /* ---------- sound ---------- */
  const CLIPS = window.PCA_AUDIO || {};
  const keyOf = (t, who) => (who && CLIPS[`${who}|${t}`] ? `${who}|${t}` : t);
  const clip = (t, who) => CLIPS[keyOf(String(t).trim(), who)] || null;
  let now = null, run = 0;
  const player = typeof Audio === "function" ? new Audio() : null;
  function quiet() { run++; if (player) { player.onended = player.onerror = null; player.pause(); } if (window.speechSynthesis) window.speechSynthesis.cancel(); mark(null); }
  function mark(el) { if (now) now.classList.remove("is-saying"); now = el || null; if (now) now.classList.add("is-saying"); }
  /* a lesson's recordings come in one file, assets/audio/pack.js; it is fetched once the page is up, and a tap before then waits for it.
     meta.loose (the Basic decks): no pack, one file per clip. A clip that is not in the pack is also played from its own file. */
  let packing = null;
  const pack = () => (window.PCA_PACK ? Promise.resolve() : (packing ||= new Promise((done) => {
    const s = document.createElement("script"); s.src = "assets/audio/pack.js"; s.onload = done; s.onerror = () => { packing = null; s.remove(); done(); }; document.head.appendChild(s);
  })));
  if (typeof document === "object" && !META.loose && Object.keys(CLIPS).length) { if (document.readyState === "complete") pack(); else window.addEventListener("load", pack); }
  /* say(text | [[text, who], …], { slow, el, each, onEnd }) */
  function say(what, { who, slow, el, each, onEnd } = {}) {
    quiet(); const me = run;
    const list = (Array.isArray(what) ? what : [[what, who]]).map((x) => (Array.isArray(x) ? x : [x, who]));
    let i = -1;
    const next = () => {
      if (me !== run) return;
      if (++i >= list.length) { mark(null); if (onEnd) onEnd(); return; }
      const [t, w] = list[i], src = clip(t, w);
      if (each) each(i); else mark(el);
      if (!src || !player) return speak(t, slow, next);
      const play = () => {
        if (me !== run) return;
        const data = (window.PCA_PACK || {})[src];
        player.src = data ? `data:audio/mpeg;base64,${data}` : src; player.preservesPitch = true; player.playbackRate = slow ? 0.65 : 1; player.defaultPlaybackRate = player.playbackRate;
        player.onended = () => setTimeout(next, list.length > 1 ? 260 : 0); player.onerror = () => speak(t, slow, next);
        const p = player.play(); if (p && p.catch) p.catch((e) => { if (e.name !== "AbortError" && me === run) { mark(null); if (onEnd) onEnd(); } });
      };
      /* already there: play inside the tap itself, which phones ask for */
      if (window.PCA_PACK || META.loose) play(); else pack().then(play);
    };
    next();
  }
  function speak(t, slow, done) {
    const S = window.speechSynthesis; if (!S || !window.SpeechSynthesisUtterance) return done();
    const u = new SpeechSynthesisUtterance(t), v = S.getVoices().find((x) => /^zh[-_](CN|Hans)/i.test(x.lang)) || S.getVoices().find((x) => /^zh/i.test(x.lang));
    if (v) u.voice = v; u.lang = "zh-CN"; u.rate = slow ? 0.55 : 0.85; u.onend = done; u.onerror = done; S.speak(u);
  }
  /* one listener for every [data-say]; data-who picks the speaker, data-slow the slow reading */
  const wire = (root) => root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-say]"); if (!b) return;
    say(b.dataset.say, { who: b.dataset.who, slow: "slow" in b.dataset, el: b });
  });

  /* ---------- saving ---------- */
  const KEY = `pca.${META.id}.v1`; let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch { saved = {}; }
  const store = {
    get: (k, d) => (k in saved ? saved[k] : d),
    set: (k, v) => { saved[k] = v; try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* private mode */ } },
    tick: (n, k) => { const s = new Set(store.get(n, [])); s.add(String(k)); store.set(n, [...s]); return s.size; },
    has: (n, k) => (store.get(n, [])).includes(String(k)),
  };

  /* ---------- questions ---------- */
  const shuffle = (l, rnd = Math.random) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const QUESTIONS = (U.questions || []).map((q, i) => ({ ...q, id: q.id || `q${i + 1}`, l: String(q.l) }));
  function prepare(q, rnd) {
    if (q.mode === "tf") return { ...q, choices: ["Đúng", "Sai"] };
    if (q.mode === "order") { let t = shuffle(q.a, rnd), g = 0; while (t.join() === q.a.join() && g++ < 9) t = shuffle(q.a, rnd); return { ...q, tiles: t }; }
    return { ...q, choices: shuffle([q.a, ...q.o], rnd) };
  }
  const judge = (q, given) => (q.mode === "order" ? given.join("") === q.a.join("") : given === q.a);
  const optHtml = (q, t) => (q.mode === "tone" || q.bare ? py(t) : HAN.test(t) ? rich(t, { bare: q.mode === "listen" }) : esc(t));

  /* ---------- strokes ---------- */
  const STROKES = window.PCA_STROKES || {};
  function writer(el, char, size, colors = {}) {
    if (!window.HanziWriter || !STROKES[char]) { el.textContent = char; return null; }
    const css = getComputedStyle(el), v = (n, d) => css.getPropertyValue(n).trim() || d;
    return window.HanziWriter.create(el, char, { width: size, height: size, padding: size * 0.06, showOutline: true, strokeAnimationSpeed: 1.1, delayBetweenStrokes: 160,
      strokeColor: colors.ink || v("--ink", "#2a1216"), outlineColor: colors.outline || v("--pale-d", "#ecd5d1"), drawingColor: colors.ink || v("--ink", "#2a1216"), highlightColor: colors.hot || v("--main", "#d23b41"), drawingWidth: size / 14,
      charDataLoader: (c, ok) => ok(STROKES[c]) });
  }

  window.PcaKit = { U, META, esc, HAN, rich, zh, py, pinyinOf, syllables, toneOf, voiced, toneLine, toneField, read, missing, say, quiet, wire, clip, store, shuffle, questions: QUESTIONS, prepare, judge, optHtml, writer, STROKES,
    still: () => !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches),
    lesson: (id) => (U.lessons || []).find((L) => L.id === String(id)), words: () => (U.lessons || []).flatMap((L) => L.words.map((w) => ({ ...w, l: L.id }))) };
})();
