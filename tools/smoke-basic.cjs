/* every slide and step of a Basic deck in a real browser: node tools/smoke-basic.cjs <slug> [folder for contact sheets] */
const { chromium } = require("playwright"), path = require("path"), fs = require("fs");
const [slug, shots] = process.argv.slice(2), url = `file://${path.resolve(__dirname, "../public/reviews/basic")}/${slug}.html`, bad = new Set();
(async () => { const b = await chromium.launch();
  for (const [w, h] of [[1366, 768], [1920, 1080], [1280, 640]]) { const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
    p.on("pageerror", (e) => bad.add(`script: ${e.message}`)); p.on("requestfailed", (r) => { if (!/mp3/.test(r.url())) bad.add(`not loaded: ${r.url().slice(-70)}`); });
    await p.addInitScript(() => { HTMLMediaElement.prototype.play = function () { return Promise.resolve(); }; }); await p.goto(url); await p.click("[data-go='0']"); await p.evaluate(() => document.fonts.ready);
    const N = await p.evaluate(() => PcaShow.S.length), pics = [];
    for (let i = 0; i < N; i++) { await p.evaluate((n) => PcaShow.jump(n), i); const k = await p.evaluate((n) => PcaShow.S[n].steps, i);
      for (let f = 0; f < k; f++) { if (f) await p.evaluate(() => PcaShow.go(1));
        const out = await p.evaluate(async () => { const st = document.querySelector("#pvStage"); await Promise.all([...st.querySelectorAll("img")].map((x) => x.decode().catch(() => {}))); const a = st.firstElementChild, S = st.getBoundingClientRect(), o = [], z = +a.style.zoom || 1; if (/undefined|NaN|\[object/.test(a.innerText)) o.push("bad text"); if (z < .72) o.push(`shrunk to ${z.toFixed(2)}, too much on it`);
          for (const e of a.querySelectorAll("button, p, h2, li, b, .to, .from")) { const q = e.getBoundingClientRect(); if (q.width && (q.right > S.right + 3 || q.bottom > S.bottom + 3 || q.left < S.left - 3 || q.top < S.top - 3)) { o.push(`outside: "${e.innerText.slice(0, 24)}"`); break; } }
          for (const e of a.querySelectorAll("button")) if (e.scrollWidth > e.clientWidth + 3) { o.push(`cut off: "${e.innerText.slice(0, 24)}"`); break; }
          for (const e of a.querySelectorAll("img")) if (!e.naturalWidth) o.push(`no picture ${e.src.slice(-40)}`); for (const e of a.querySelectorAll("[data-say]")) if (!PcaKit.clip(e.dataset.say)) o.push(`no recording ${e.dataset.say}`);
          const x = PcaShow.pos(), t = PcaShow.S[x.s].say(x.f); for (const y of [].concat(t || [])) { const v = Array.isArray(y) ? y[0] : y; if (!PcaKit.clip(v)) o.push(`no recording ${v}`); } return o.map((m) => `slide ${x.s + 1}.${x.f} ${PcaShow.S[x.s].name}: ${m}`); });
        out.forEach((m) => bad.add(`${w}x${h} ${m}`)); }
      if (shots && w === 1366) pics.push((await p.screenshot({ type: "jpeg", quality: 80 })).toString("base64")); }
    console.log(`${slug} ${w}x${h}: ${N} slides`);
    if (shots && pics.length) { fs.mkdirSync(shots, { recursive: true }); const q = await b.newPage({ viewport: { width: 1640, height: 960 } }); for (let i = 0; i < pics.length; i += 6) { await q.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(2,1fr);gap:6px;font:16px sans-serif;width:1640px">${pics.slice(i, i + 6).map((x, j) => `<div>${i + j + 1}<br><img width="810" src="data:image/jpeg;base64,${x}"></div>`).join("")}`); await q.screenshot({ path: `${shots}/${slug}-${1 + i / 6}.png`, fullPage: true }); } await q.close(); }
    await p.close(); }
  await b.close(); console.log(bad.size ? [...bad].slice(0, 50).join("\n") : "smoke ok"); process.exit(bad.size ? 1 : 0); })();
