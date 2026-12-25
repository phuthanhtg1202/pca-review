/* A hundred shoes: every "I can / I can't yet" sentence puts one shoe on the centipede. */
window.PCA_GAME = (K, U) => {
  const N = U.shoes.length, COL = ["#ff8f4c", "#ffd84d", "#d9447a", "#7bc6e8"]; let said = Array(N).fill(null), at = 0;
  const bug = (n) => `<svg class="cp" viewBox="0 0 560 150" aria-hidden="true">${Array.from({ length: N }, (_, i) => { const x = 40 + i * 56, y = 74 + (i % 2) * 8, on = said[i] !== null; return `<path class="cp-l" d="M${x} ${y + 20}v24"/>${on ? `<path d="M${x - 9} ${y + 38}h17c1 4 13 5 15 12v6h-32z" fill="${COL[i % 4]}" stroke="#06343c" stroke-width="2.5"/>` : `<circle cx="${x}" cy="${y + 46}" r="5" fill="#c98f5a"/>`}<circle cx="${x}" cy="${y}" r="29" fill="${i % 2 ? "#8ccf5e" : "#a5dc78"}" stroke="#06343c" stroke-width="2.5"/>`; }).join("")}<circle cx="498" cy="58" r="40" fill="#a5dc78" stroke="#06343c" stroke-width="2.5"/><path class="cp-l" d="M484 22l-9-17M512 22l11-16"/><circle cx="486" cy="54" r="6" fill="#06343c"/><circle cx="514" cy="54" r="6" fill="#06343c"/><path class="cp-l" d="${n === N ? "M480 72q20 20 40 0" : "M488 76h22"}"/></svg>`;
  return {
    html() {
      const n = said.filter((x) => x !== null).length, [w, vi, im] = U.shoes[at] || [], s = said[at];
      if (n === N && at >= N) return `<div class="hs is-end">${bug(n)}<p class="hs-s">${K.rich("我穿好鞋了！")}</p><p>Rết xỏ xong giày rồi! Em tự làm được ${said.filter(Boolean).length} việc. ${said.every(Boolean) ? "Giỏi quá!" : "Việc còn lại, tuần này tập thử nhé."}</p><button type="button" class="hs-go" data-gm="again:">Cởi giày, chơi lại</button></div>`;
      return `<div class="hs">${bug(n)}<img class="hs-i" src="assets/img/${im}.webp" alt=""><div class="hs-t"><p class="hs-w">${K.rich(w)} <em class="vi">${K.esc(vi)}</em></p>${s === null ? `<div class="hs-b"><button type="button" class="is-yes" data-gm="can:1">${K.rich("我能自己")}…<small>Tự làm được</small></button><button type="button" class="is-no" data-gm="can:0">${K.rich("我不能自己")}…<small>Chưa tự làm được</small></button></div>` : `<p class="hs-s">${K.rich(`我${s ? "" : "不"}能自己${w}。`)}</p><button type="button" class="hs-go" data-gm="next:">Đọc to rồi, việc tiếp theo</button>`}</div></div>`;
    },
    tap(v, a) { if (v === "again") { said = Array(N).fill(null); at = 0; } else if (v === "next") { at++; if (at >= N) K.say("我穿好鞋了！"); } else { said[at] = !!+a; K.say(`我${+a ? "" : "不"}能自己${U.shoes[at][0]}。`); } },
  };
};
