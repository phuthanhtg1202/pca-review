/* screenshots: node tools/shots.cjs <out> <w>x<h> <url#view> … ; reports script errors and sideways scroll */
const { chromium } = require("playwright"); const path = require("path");
(async () => { const [out, size, ...urls] = process.argv.slice(2), [width, height] = size.split("x").map(Number); const b = await chromium.launch();
  await Promise.all(urls.map(async (u, i) => { const p = await b.newPage({ viewport: { width, height } }); p.on("pageerror", (e) => console.log("ERR", u, e.message)); p.on("requestfailed", (r) => r.url().endsWith("mp3") || console.log("FAIL", r.url()));
    const full = u.startsWith("+"); await p.goto("file://" + path.resolve(u.replace(/^\+/, "").split("#")[0]) + (u.includes("#") ? "#" + u.split("#")[1] : "")); await p.waitForTimeout(1900);
    const o = await p.evaluate(() => { const w = document.documentElement.clientWidth; return document.documentElement.scrollWidth > w ? [...document.querySelectorAll("main *, .landing *")].filter((e) => e.getBoundingClientRect().right > w + 2 && !e.closest("svg, .table")).slice(0, 4).map((e) => e.className || e.tagName) : 0; }); if (o) console.log("WIDE", u, o);
    await p.screenshot({ path: `${out}-${i}.png`, fullPage: full }); await p.close(); })); await b.close(); })();
