/* The cake case: hear every alibi, look closely, then point at the one who is fibbing. */
window.PCA_GAME = (K, U) => {
  let S = K.shuffle(U.suspects), heard = new Set(), now = -1, out = new Set(), found = false;
  return {
    html: () => `<div class="ck"><ul>${S.map(([n, , , im], i) => `<li><button type="button" data-gm="hear:${i}" class="${i === now ? "is-on" : ""}${found && S[i][4] ? " is-him" : out.has(i) ? " is-out" : ""}"><img src="assets/img/${im}.webp" alt=""><b>${K.rich(n)}</b>${heard.has(i) ? '<i aria-hidden="true">✓</i>' : ""}</button></li>`).join("")}</ul>
      <div class="ck-note">${found ? `<p class="ck-q">${K.rich("弟弟吃了蛋糕！")}</p><p>Phá án thành công! Em trai bảo đang ngủ, nhưng trong hình em ngồi trên giường, mép dính đầy kem.</p><button type="button" class="ck-go" data-gm="again:">Phá án lại</button>`
        : now < 0 ? `<p class="ck-q">${K.rich("昨天八点，你在做什么呢？")}</p><p>Chạm từng người để hỏi. Đã hỏi ${heard.size} trên ${S.length} người.</p>`
        : `<p class="ck-q">${K.rich(S[now][1])}</p><p class="vi">${K.esc(S[now][2])}</p><p>${out.has(now) ? "Không phải người này: lời nói khớp với hình." : `Đã hỏi ${heard.size} trên ${S.length} người. Hình có khớp với lời nói không?`}</p>${out.has(now) ? "" : `<button type="button" class="ck-go" data-gm="this:">Chính là người này!</button>`}`}</div></div>`,
    tap(v, a) { if (v === "again") { S = K.shuffle(U.suspects); heard = new Set(); out = new Set(); now = -1; found = false; } else if (v === "hear") { if (found) return; now = +a; heard.add(now); K.say(S[now][1]); } else if (S[now][4]) { found = true; K.say("弟弟吃了蛋糕！"); } else out.add(now); },
  };
};
