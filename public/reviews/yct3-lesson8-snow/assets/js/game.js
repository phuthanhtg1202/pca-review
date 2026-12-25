/* The snowman: six good pieces of advice are six parts, from the first ball of snow to the red hat. */
window.PCA_GAME = (K, U) => {
  let Q = K.shuffle(U.advice), at = 0, ok = false, bad = [], opts = [];
  const deal = () => { ok = false; bad = []; if (Q[at]) opts = K.shuffle([Q[at][2], ...Q[at][3]]); }; deal();
  const PART = [
    '<ellipse cx="150" cy="292" rx="92" ry="70" fill="#fff" stroke="#9fbede" stroke-width="4"/>', '<circle cx="150" cy="190" r="62" fill="#fff" stroke="#9fbede" stroke-width="4"/>', '<circle cx="150" cy="104" r="46" fill="#fff" stroke="#9fbede" stroke-width="4"/>',
    '<circle cx="134" cy="96" r="6" fill="#122c52"/><circle cx="166" cy="96" r="6" fill="#122c52"/><path d="M150 106l44 10-43 8z" fill="#f7a23b"/><path d="M130 126q20 16 36 2" fill="none" stroke="#122c52" stroke-width="4" stroke-linecap="round"/>',
    '<path d="M92 176l-54-34M52 151l-6-20M50 150l-22 2M208 176l54-34M248 151l6-20M250 150l22 2" fill="none" stroke="#7a4a22" stroke-width="7" stroke-linecap="round"/><circle cx="150" cy="180" r="5" fill="#122c52"/><circle cx="150" cy="204" r="5" fill="#122c52"/>',
    '<path d="M108 76q42-22 84 0l-8-34q-34-26-68 0z" fill="#d8343f"/><rect x="102" y="66" width="96" height="18" rx="9" fill="#fff" stroke="#d8343f" stroke-width="3"/><circle cx="150" cy="22" r="13" fill="#fff" stroke="#d8343f" stroke-width="3"/><path d="M106 146q44 24 88 0l4 16q-50 26-96 0zM176 158l24 48-18 8-20-50z" fill="#d8343f"/>'];
  return {
    html() {
      const n = at + (ok ? 1 : 0), man = `<svg class="sm" viewBox="0 0 300 370" aria-hidden="true"><path d="M-60 344q210-52 1400 10v40H-60z" fill="#fff"/>${PART.map((p, i) => `<g class="${i < n ? "is-on" : ""}">${p}</g>`).join("")}</svg>`;
      if (at >= Q.length) return `<div class="sw">${man}<div class="sw-t"><p class="sw-q">${K.rich("雪人，你好！")}</p><p>Sáu lời khuyên, một người tuyết đội mũ đỏ!</p><button type="button" class="sw-go" data-gm="again:">Nặn người tuyết khác</button></div></div>`;
      const [z, v, a] = Q[at];
      return `<div class="sw">${man}<div class="sw-t"><p>Phần ${at + 1} trên ${Q.length}</p><p class="sw-q">${K.rich(z)}<em class="vi">${K.esc(v)}</em></p><div class="sw-o">${opts.map((o, i) => `<button type="button" data-gm="pick:${i}"${ok || bad.includes(i) ? " disabled" : ""} class="${ok && o === a ? "is-right" : ""}">${K.rich(o)}</button>`).join("")}</div>${ok ? '<button type="button" class="sw-go" data-gm="next:">Nặn tiếp</button>' : `<p>${bad.length ? "Khuyên thế thì chưa hợp. Thử lại nhé." : "Em khuyên bạn thế nào?"}</p>`}</div></div>`;
    },
    tap(v, a) { if (v === "again") { Q = K.shuffle(U.advice); at = 0; deal(); } else if (v === "next") { at++; deal(); if (at >= Q.length) K.say("雪人，你好！"); } else if (opts[a] === Q[at][2]) { ok = true; K.say([Q[at][0], Q[at][2]]); } else bad.push(+a); },
  };
};
