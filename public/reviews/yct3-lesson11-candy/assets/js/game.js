/* The flower relay: the flower sits with one animal, tap a team mate to pass it on; four animals, three passes. */
window.PCA_GAME = (K, U) => {
  let team = 0, seen, at, line, score; const T = () => U.teams[team][2];
  const start = () => { at = K.shuffle(T())[0]; seen = [at]; line = ""; }; score = [0, 0]; start();
  const FLOWER = '<svg class="fr-f" viewBox="0 0 60 80" aria-hidden="true"><path d="M30 34v42M30 60q-14-2-16-14 14 0 16 14z" fill="#2f8f5b" stroke="#2f8f5b" stroke-width="4"/><g fill="#e83e6b">' + [0, 72, 144, 216, 288].map((a) => `<ellipse cx="30" cy="12" rx="9" ry="12" transform="rotate(${a} 30 24)"/>`).join("") + '</g><circle cx="30" cy="24" r="8" fill="#ffd23f"/></svg>';
  return {
    html() {
      const done = seen.length === T().length;
      return `<div class="fr"><div class="fr-h">${U.teams.map(([z, v], i) => `<p class="${i === team ? "is-on" : ""}">${K.rich(z)}<small class="vi">${K.esc(v)}</small><b>${score[i]}</b></p>`).join("")}</div>
        <ul class="fr-l">${T().map((a) => { const [v, im] = U.animals[a]; return `<li class="${a === at ? "is-at" : seen.includes(a) ? "is-seen" : ""}"><button type="button" data-gm="to:${a}"${seen.includes(a) ? " disabled" : ""}><img src="assets/img/${im}.webp" alt=""><b>${K.rich(a)}</b><small class="vi">${K.esc(v)}</small></button>${a === at ? FLOWER : ""}</li>`; }).join("")}</ul>
        <p class="fr-s">${line ? K.rich(line) : `${K.rich(at)} cầm hoa trước. Chạm bạn nhận hoa!`}</p>${done ? `<p>Về đích! Cả đội hô đủ ba câu thì cô cộng một điểm.</p><div class="fr-b"><button type="button" class="fr-go" data-gm="win:">Hô đúng cả ba câu</button><button type="button" class="fr-alt" data-gm="swap:">Chưa đúng, đổi đội</button></div>` : `<p>Còn ${T().length - seen.length} bạn chưa được chuyền hoa.</p>`}</div>`;
    },
    tap(v, a) { if (v === "to") { line = `${at}把花给${a}。`; at = a; seen.push(a); K.say(line); } else { if (v === "win") score[team]++; team = 1 - team; start(); } },
  };
};
/* The Monkey King mask: pick a colour, tap a part. Shared by the page and the class screen. */
window.PCA_MASK = (K, M) => {
  const COL = [["#e23b2e", "đỏ"], ["#ffc93c", "vàng"], ["#ffffff", "trắng"], ["#f6b48f", "hồng da"], ["#2f8f5b", "xanh lá"], ["#5f2a91", "tím"]];
  const PART = [["tai trái", "M46 150c-28-8-34 26-28 52 5 20 22 24 34 14z"], ["tai phải", "M254 150c28-8 34 26 28 52-5 20-22 24-34 14z"], ["mặt", "M150 60c66 0 108 46 108 116 0 74-48 128-108 128S42 250 42 176C42 106 84 60 150 60z"], ["vành mũ", "M50 118c20-54 60-76 100-76s80 22 100 76c-30-22-66-32-100-32s-70 10-100 32z"], ["đỉnh mũ", "M150 6l18 38h-36z"], ["mặt trái tim", "M150 128c18-32 78-28 78 26 0 52-46 92-78 122-32-30-78-70-78-122 0-54 60-58 78-26z"], ["mắt trái", "M88 160c14-14 38-12 48 6-14 12-38 10-48-6z"], ["mắt phải", "M212 160c-14-14-38-12-48 6 14 12 38 10 48-6z"], ["miệng", "M116 232c20 12 48 12 68 0-6 26-62 26-68 0z"]];
  const fill = PART.map(() => "#fff"); let c = 0;
  return {
    html: () => `<div class="mk"><svg viewBox="0 0 300 312" role="group" aria-label="${K.esc(M.vi)}">${PART.map(([n, d], i) => `<path class="mk-p" data-mk="fill:${i}" d="${d}" fill="${fill[i]}"><title>${n}</title></path>`).join("")}<circle cx="114" cy="163" r="6" fill="#2a0f45" pointer-events="none"/><circle cx="186" cy="163" r="6" fill="#2a0f45" pointer-events="none"/><path d="M143 196q7 8 14 0" fill="none" stroke="#2a0f45" stroke-width="4" pointer-events="none"/></svg><div class="mk-t"><p class="mk-n">${K.rich(M.zh)}</p><p>${K.rich(M.text)}</p><div class="mk-c">${COL.map(([x, n], i) => `<button type="button" data-mk="col:${i}" aria-pressed="${i === c}" aria-label="Màu ${n}" style="background:${x}"></button>`).join("")}</div></div></div>`,
    tap(v, a) { if (v === "col") c = +a; else fill[+a] = COL[c][0]; },
  };
};
