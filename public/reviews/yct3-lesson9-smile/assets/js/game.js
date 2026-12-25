/* Lost and found: a crying child names a thing, six boxes on the shelf hide six things. */
window.PCA_GAME = (K, U) => {
  const N = U.lost.length; let order = K.shuffle([...Array(N).keys()]), box = K.shuffle([...Array(N).keys()]), at = 0, peek = -1, ok = false, tries = 0; const gone = new Set();
  const kid = (sad) => `<svg class="lk-f" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="88" fill="#ffd426" stroke="#33240a" stroke-width="7"/>${sad ? '<path d="M50 82l28-10M150 82l-28-10M66 146q34-34 68 0" fill="none" stroke="#33240a" stroke-width="8" stroke-linecap="round"/><circle cx="70" cy="94" r="8" fill="#33240a"/><circle cx="130" cy="94" r="8" fill="#33240a"/><path d="M58 110c10 16 14 22 14 30a14 14 0 0 1-28 0c0-8 4-14 14-30z" fill="#5bb8f0"/>' : '<path d="M52 88q16-20 32 0M116 88q16-20 32 0" fill="none" stroke="#33240a" stroke-width="8" stroke-linecap="round"/><path d="M52 112h96q-6 48-48 48t-48-48z" fill="#33240a"/><path d="M74 146q26-16 52 0-10 14-26 14t-26-14z" fill="#ff6b57"/>'}</svg>`;
  const ask = () => { if (at < N) K.say(`我的${U.lost[order[at]][0]}丢了。`); };
  return {
    html() {
      if (at >= N) return `<div class="lk is-end">${kid(false)}<div><p class="lk-q">${K.rich("找到了！")}</p><p>Sáu món đồ về với chủ. Mở ${tries} chiếc hộp tất cả.</p><button type="button" class="lk-go" data-gm="again:">Xếp lại kệ, tìm tiếp</button></div></div>`;
      const [z, v] = U.lost[order[at]];
      return `<div class="lk"><div class="lk-k">${kid(!ok)}<p class="lk-q">${K.rich(ok ? "找到了！" : `我的${z}丢了。`)}</p><p class="vi">${ok ? "Tìm thấy rồi! Cả lớp hô lên nào." : `Hu hu, ${K.esc(v)} của tớ mất rồi.`}</p>${ok ? '<button type="button" class="lk-go" data-gm="next:">Bạn tiếp theo</button>' : `<button type="button" class="lk-hear" data-gm="hear:">Nghe lại</button>`}</div>
        <ul class="lk-s">${box.map((t, i) => `<li><button type="button" data-gm="open:${i}"${ok || gone.has(i) ? " disabled" : ""} class="${gone.has(i) ? "is-gone" : i === peek ? "is-open" : ""}" aria-label="Hộp ${i + 1}">${gone.has(i) && i !== peek ? "" : i === peek ? `<img src="assets/img/${U.lost[t][2]}.webp" alt=""><b>${K.rich(U.lost[t][0])}</b>` : `<i>${i + 1}</i>`}</button></li>`).join("")}</ul></div>`;
    },
    tap(v, a) {
      if (v === "again") { order = K.shuffle(order); box = K.shuffle(box); at = tries = 0; peek = -1; ok = false; gone.clear(); ask(); } else if (v === "hear") ask(); else if (v === "next") { gone.add(peek); peek = -1; ok = false; at++; if (at < N) ask(); }
      else { tries++; peek = +a; ok = box[peek] === order[at]; K.say(ok ? "找到了！" : "不是。"); }
    },
  };
};
