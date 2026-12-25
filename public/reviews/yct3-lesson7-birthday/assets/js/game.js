/* The present table: a person and a present make one sentence and one wrapped box. */
window.PCA_GAME = (K, U) => {
  let p = null, g = null; const given = new Map();
  const go = () => { if (p !== null && g !== null) { given.set(p, g); K.say(`我送${U.people[p][0]}${U.gifts[g][0]}。`); } };
  const card = (kind, on) => ([zh, vi, im], i) => `<li><button type="button" data-gm="${kind}:${i}" aria-pressed="${on === i}"><img src="assets/img/${im}.webp" alt=""><b>${K.rich(zh)}</b><small class="vi">${K.esc(vi)}</small>${kind === "p" && given.has(i) ? '<i aria-hidden="true">♥</i>' : ""}</button></li>`;
  return {
    html() {
      const full = p !== null && g !== null, all = given.size === U.people.length;
      return `<div class="pr"><ul class="pr-p">${U.people.map(card("p", p)).join("")}</ul><div class="pr-box${full ? " is-tied" : ""}"><span class="bx">${g === null ? "" : `<img src="assets/img/${U.gifts[g][2]}.webp" alt="">`}<u></u><s></s></span><div><p class="pr-s">${K.rich(`我送${p === null ? "……" : U.people[p][0]}${g === null ? "……" : U.gifts[g][0]}。`)}</p><p>${full ? `Tớ tặng ${K.esc(U.people[p][1])} ${K.esc(U.gifts[g][1])}. ${all ? "Tặng đủ cả sáu người rồi, ai cũng vui!" : `Đã tặng ${given.size} trên ${U.people.length} người.`}` : p === null ? "Chọn người nhận ở hàng trên." : "Chọn món quà ở hàng dưới."}</p>${full ? `<button type="button" class="pr-go" data-gm="next:">${all ? "Gói lại từ đầu" : "Gói quà tiếp"}</button>` : ""}</div></div><ul class="pr-g">${U.gifts.map(card("g", g)).join("")}</ul></div>`;
    },
    tap(v, a) { if (v === "next") { if (given.size === U.people.length) given.clear(); p = g = null; } else { if (v === "p") p = +a; else g = +a; go(); } },
  };
};
