/* write a unit's three HTML pages from its unit.js: node tools/pages.mjs public/reviews/<unit>
   meta used: lesson, title, hero, about (one sentence for search), theme (browser bar colour), navLabel */
import fs from "node:fs"; import path from "node:path"; import { load } from "./unit.mjs";
const dir = process.argv[2], CAST = path.basename(dir) === "_cast", { U } = CAST ? { U: { meta: { lesson: "nhân vật chung", theme: "#d23b41", hero: "", title: "", about: "" } } } : load(dir), M = U.meta, esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const book = M.course || "HSK 1", back = book === "HSK 1" ? "" : `#${book.toLowerCase().replace(/\s+/g, "")}`, base = `${book}, ${M.lesson}`, art = JSON.parse(fs.readFileSync(path.join("tools/art", `${path.basename(dir)}.json`), "utf8"));
const scripts = (l) => l.map((x) => `  <script src="${x}"></script>`).join("\n"), data = ["assets/js/unit.js", "assets/js/audio.js", "assets/js/strokes.js", "../_kit/hanzi-writer.min.js", "../_kit/pca-kit.js"];
/* meta.kit "yct": the children's kit (songs, stories, book test, class games) and the unit's own games in assets/js/play.js, for both pages; meta.tests: the shared test exercises of YCT 6 */
const YCT = M.kit === "yct", more = YCT ? ["../_kit/yct-kit.js", ...(M.tests ? ["../_kit/yct-test.js"] : []), "assets/js/play.js"] : [], play = YCT ? ["../_kit/yct.css", ...(M.tests ? ["../_kit/yct-test.css"] : []), "assets/css/play.css"] : [];
const top = (title, about, css) => `<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="${M.theme}">
  <title>${esc(title)}</title>
  <meta name="claude:search" content="${esc(about)}">
  <link rel="stylesheet" href="assets/fonts/fonts.css">
${css.map((c) => `  <link rel="stylesheet" href="${c}">`).join("\n")}
</head>
`;
if (!CAST) fs.writeFileSync(path.join(dir, "index.html"), `${top(`${M.hero} Ôn tập ${base}`, `Trang ôn tập ${base} (${M.title}) cho người Việt học tiếng Trung. ${M.about}`, ["../_kit/review-base.css", ...play, "assets/css/page.css"])}<body>
  <!-- Content: assets/js/unit.js. This unit's own look: assets/js/page.js and assets/css/page.css. Everything shared: ../_kit/.
       Pictures in assets/img/ are blank placeholders until replaced; ART-PROMPTS.md has a prompt for each. Written by tools/pages.mjs. -->
  <a class="skip" href="#page">Đến bài học</a>
  <header class="topbar">
    <a class="tb" href="../../index.html${back}"><span aria-hidden="true">‹</span> ${book}</a>
    <span class="gap"></span>
    <button class="tb" id="pyToggle" type="button" aria-pressed="true">Pinyin</button>
    <button class="tb" id="viToggle" type="button" aria-pressed="true">Nghĩa</button>
    <a class="tb tb-main" href="present.html">Trình chiếu</a>
  </header>
  <section class="landing" id="landing" data-pea="landing"></section>
  <nav class="table" id="nav" aria-label="${esc(M.navLabel)}"></nav>
  <main id="page" tabindex="-1"></main>
  <footer class="foot"><p>${base}: <span lang="zh-CN">${esc(M.title)}</span></p><p><a href="../../index.html${back}">Thư viện ôn tập PCA</a></p></footer>
  <dialog id="deck" aria-label="Ngữ pháp từng bước"></dialog>
${scripts([...data, ...more, "assets/js/page.js", "../_kit/review-kit.js"])}
</body>
</html>
`);
const css2 = fs.existsSync(path.join(dir, "assets/css/present.css")) ? ["assets/css/present.css"] : [];
if (!CAST) fs.writeFileSync(path.join(dir, "present.html"), `${top(`${M.hero} Trình chiếu ${base}`, `Bản trình chiếu trên lớp cho ${base} (${M.title}): từ mới, bài khóa, cấu trúc, viết chữ và trò chơi, giáo viên điều khiển bằng phím mũi tên hoặc chạm.`, ["../_kit/present-base.css", ...play, ...css2])}<body>
  <!-- The slideshow is ../_kit/present-kit.js with ../_kit/present-base.css; the running order is assets/js/present.js. Written by tools/pages.mjs. -->
  <section class="p-start" id="pvStart">
    <img class="p-bg" src="assets/img/hero.webp" alt="">
    <a class="p-btn is-plain p-home" href="index.html"><span aria-hidden="true">‹</span> Trang ôn tập</a>
    <div class="p-card">
      <div class="p-title"><h1 lang="zh-CN">${esc(M.title)}</h1><p>${base}. Chọn một phần để bắt đầu.</p>
        <div class="row"><button class="p-btn" type="button" data-go="0">${esc(M.startLabel || "Bắt đầu")}</button><button class="p-btn is-plain" type="button" id="pvResume" hidden></button></div></div>
      <ol id="pvChapters" aria-label="Các phần"></ol>
      <details><summary>Phím tắt</summary><p><kbd>→</kbd> hoặc <kbd>Space</kbd> tiếp, <kbd>←</kbd> lùi, <kbd>1</kbd>–<kbd>5</kbd> chọn phần, <kbd>F</kbd> toàn màn hình, <kbd>P</kbd> pinyin, <kbd>V</kbd> nghĩa, <kbd>A</kbd> tự đọc, <kbd>S</kbd> đọc lại, <kbd>M</kbd> sơ đồ slide, <kbd>H</kbd> ẩn thanh dưới.</p></details>
    </div>
  </section>
  <div class="p-show" id="pvShow" hidden>
    <header class="p-top"><p id="pvWhere"></p><div class="tools">
      <button type="button" data-act="say">Đọc lại</button><button type="button" id="pv-py" data-act="py" aria-pressed="true">Pinyin</button><button type="button" id="pv-vi" data-act="vi" aria-pressed="true">Nghĩa</button><button type="button" id="pv-auto" data-act="auto" aria-pressed="false">Tự đọc</button>
      <button type="button" data-act="map">Sơ đồ</button><button type="button" data-act="full">Toàn màn hình</button><button type="button" data-act="close">Đóng</button></div></header>
    <main id="pvStage" aria-live="polite"></main>
    <footer class="p-foot"><button type="button" class="round" data-act="back" aria-label="Lùi lại">‹</button>
      <div class="trail"><ol id="pvTrail" aria-label="Các phần"></ol><input type="range" id="pvScrub" min="0" value="0" aria-label="Kéo để chuyển slide"></div>
      <p id="pvCount"></p><button type="button" class="round is-next" data-act="next" aria-label="Tiếp">›</button></footer>
    <button type="button" id="pvBarShow" data-act="bar" hidden>Hiện thanh dưới</button>
    <div class="p-map" id="pvMap" role="dialog" aria-label="Sơ đồ slide" hidden><div class="p-map-in"><div class="p-map-h"><h2>Sơ đồ slide</h2><button type="button" class="p-btn is-plain" data-act="mapx">Đóng</button></div><div id="pvMapBody"></div></div></div>
  </div>
${scripts([...data, "../_kit/present-kit.js", ...more, "assets/js/present.js"])}
</body>
</html>
`);
const n = art.art.length;
fs.writeFileSync(path.join(dir, "art-prompts.html"), `${top(`Prompt ảnh, ${base}`, `${n} prompt tạo ảnh cho trang ôn tập ${base}, kèm tên tệp, kích thước và nút chép.`, ["../../assets/library.css"])}<body>
  <header class="top"><div class="wrap"><h1>${n} prompt ảnh</h1><p>${base}. Mỗi prompt đã đủ nhân vật và phong cách, chép là dùng được.</p></div></header>
  <section class="how"><div class="wrap"><ul style="margin:0;padding:0">
${art.tips.map((t) => `    <li>${esc(t)}</li>`).join("\n")}
    <li>Lưu ảnh dạng WebP, đúng tên tệp và kích thước, rồi chép đè vào thư mục assets/img/. Trang ôn tập và bản trình chiếu tự nhận ảnh mới.</li>
    <li>Không để chữ trong ảnh. Trang đã có chữ Hán thật.</li></ul></div></section>
  <main class="wrap"><ol class="pr" id="list"></ol></main>
  <footer class="foot"><div class="wrap"><a href="${CAST ? "../../index.html" : "index.html"}">${CAST ? "Về thư viện" : "Về trang ôn tập"}</a></div></footer>
${scripts(["assets/js/art-prompts.js", "../_kit/art-page.js"])}
</body>
</html>
`);
console.log("pages written");
