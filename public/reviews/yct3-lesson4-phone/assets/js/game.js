/* The call: contacts, a ringing phone, three turns of talk on the phone's screen. */
window.PCA_GAME = (K, U) => {
  let who = -1, at = 0, bad = [], opts = []; const done = new Set();
  const deal = () => { const t = U.calls[who][3][at]; bad = []; if (t) { opts = K.shuffle([t[2], ...t[3]]); K.say(t[0]); } };
  return {
    html() {
      if (who < 0) return `<div class="cl"><p class="cl-h">${done.size === U.calls.length ? "Gọi đủ cả ba người rồi. Gọi lại ai nữa không?" : "Danh bạ"}</p><ul class="cl-list">${U.calls.map(([n, im, p], i) => `<li><button type="button" data-gm="call:${i}"><img src="assets/img/${im}.webp" alt=""><span>${K.rich(n)}<small>${K.esc(p)}</small></span><i class="cl-dial" aria-hidden="true">${done.has(i) ? "✓" : "☎"}</i></button></li>`).join("")}</ul></div>`;
      const [n, im, p, T] = U.calls[who], t = T[at];
      return `<div class="cl is-on"><div class="cl-who"><img src="assets/img/${im}.webp" alt=""><b>${K.rich(n)}</b><small>${K.esc(p)}</small></div><div class="cl-talk">${t ? `<p class="cl-b">${K.rich(t[0])}<em class="vi">${K.esc(t[1])}</em></p><div class="cl-o">${opts.map((o, i) => `<button type="button" data-gm="say:${i}"${bad.includes(i) ? " disabled" : ""}>${K.rich(o)}</button>`).join("")}</div><p>${bad.length ? "Đầu dây bên kia không hiểu. Thử câu khác nhé." : `Lượt ${at + 1} trên ${T.length}`}</p>` : `<p class="cl-b">Cuộc gọi thành công!</p>`}<button type="button" class="cl-end" data-gm="end:">Gác máy</button></div></div>`;
    },
    tap(v, a) { if (v === "call") { who = +a; at = 0; deal(); } else if (v === "end") who = -1; else { const t = U.calls[who][3][at]; if (opts[a] !== t[2]) return bad.push(+a); at++; const next = U.calls[who][3][at]; K.say(next ? next[0] : t[2]); bad = []; if (next) opts = K.shuffle([next[2], ...next[3]]); else done.add(who); } },
  };
};
