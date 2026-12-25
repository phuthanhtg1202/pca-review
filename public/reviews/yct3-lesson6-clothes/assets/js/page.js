/* YCT 3 Lesson 6: a washing line. The parts are pieces of clothing pegged on it; the open one swings.
   Signature: a hundred shoes (assets/js/game.js). */
window.PCA_PAGE = (h) => {
  const { U, rich, esc, btn } = h, M = U.meta, Y = window.YCT.page(h);
  const WEAR = ["M12 14l12-6c4 5 12 5 16 0l12 6 4 14-9 3-2-5v28H19V26l-2 5-9-3z", "M22 8h20v26c0 6 12 7 12 15 0 6-24 7-32 3-5-3 0-10 0-18z", "M16 8h32l4 46H37l-5-26-5 26H12z", "M20 8h24l2 14 10 32H8l10-32z", "M8 24c2-10 12-16 24-16s22 6 24 16v6H8zM4 34h56v8H4z", "M12 8h16v24l-4 10c10 2 12 12 2 12H12zM36 8h16v46H38c-10 0-8-10 2-12l-4-10z", "M14 8h36v14H14zM16 22h32l6 32H34l-2-14-2 14H10z", "M10 14l14-6 8 10 8-10 14 6v40H36V26l-4 6-4-6v28H10z"];
  const PEG = (i) => `<svg class="flower" viewBox="0 0 64 60" aria-hidden="true"><path class="st" d="${WEAR[i % 8]}"/><path class="peg" d="M18 0h5v15h-5zM41 0h5v15h-5z"/></svg>`;
  return {
    names: Y.names("Lật các thẻ từ, rồi phơi sáu món đồ lên dây."), badge: PEG(0), walk: { zh: "早上七点", vi: "Bảy giờ sáng, tự lo được hết!" },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}">
      <div class="wline"><i class="rope" aria-hidden="true"></i><h1 class="land-h"><button type="button" data-say="${M.hero}" aria-label="Nghe ${M.hero}">${[...M.hero].map((c, i) => /[！]/.test(c) ? "" : `<span class="shirt s${i}">${rich(c)}</span>`).join("")}</button></h1><div class="wtag"><b>YCT 3, Bài 6</b><p>${esc(M.line)}</p><div class="row"><a class="${btn.m}" href="#lesson-1">${esc(M.startLabel)}</a><a class="btn btn-plain" href="present.html">Trình chiếu trên lớp</a></div></div></div>`,
    nav: (p, on, i) => `${PEG(i)}<time lang="zh-CN">${p.time}</time><span>${esc(p.vi)}</span>`,
    head: ({ img, title, text }) => `<header class="l-head"><img src="${img}" alt=""><div class="l-sign tee"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "pair", "strokes", "practice"], 3: ["match", "game", "strokes", "practice"], 4: ["story", "strokes", "practice"], 5: ["listen", "read", "tricky", "practice"] },
    parts: Y.parts, wire: Y.wire,
  };
};
