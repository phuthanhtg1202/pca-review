/* Kick or hit: a sentence without its verb; the right verb sends the ball into the goal. */
window.PCA_GAME = (K, U) => {
  const V = ["打", "踢", "游泳"]; let Q = K.shuffle(U.kick), at = 0, goals = 0, miss = [], open = false;
  return {
    html() {
      const dots = `<p class="kk-score"><b>${goals}</b><span>${Q.map((_, i) => `<i class="${i < goals ? "is-in" : ""}"></i>`).join("")}</span></p>`;
      if (at >= Q.length) return `<div class="kk is-end">${dots}<p class="kk-q">${K.rich("太好了！")}</p><p>${goals} bàn thắng trong ${Q.length} lượt.</p><button type="button" class="kk-go" data-gm="again:">Đá trận nữa</button></div>`;
      const [t, a, v, im] = Q[at], [x, y] = t.split("___");
      return `<div class="kk">${dots}<div class="kk-goal${open ? " is-goal" : ""}"><img src="assets/img/${im}.webp" alt=""><i class="kk-ball" aria-hidden="true"></i></div><div class="kk-side"><p class="kk-q">${K.rich(x)}<span class="kk-gap">${open ? K.rich(a) : "？"}</span>${K.rich(y)}</p><p class="vi">${K.esc(v)}</p>
        <div class="kk-v">${V.map((w) => `<button type="button" data-gm="v:${w}"${open || miss.includes(w) ? " disabled" : ""} class="${open && w === a ? "is-right" : ""}">${K.rich(w)}</button>`).join("")}</div><p class="kk-fb">${open ? (miss.length ? "Vào rồi! Nhớ từ này nhé." : "Vào! Thêm một bàn thắng!") : miss.length ? "Bóng ra ngoài. Chơi bằng tay hay bằng chân nhỉ?" : ""}</p>${open ? '<button type="button" class="kk-go" data-gm="next:">Lượt tiếp</button>' : ""}</div></div>`;
    },
    tap(v, a) { if (v === "again") { Q = K.shuffle(U.kick); at = goals = 0; miss = []; open = false; } else if (v === "next") { at++; miss = []; open = false; } else if (a === Q[at][1]) { if (!miss.length) goals++; open = true; K.say(Q[at][0].replace("___", a)); } else miss.push(a); },
  };
};
