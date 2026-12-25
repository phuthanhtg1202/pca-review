/* The race: four lanes, random speeds, then three questions about what just happened. */
window.PCA_GAME = (K, U, slide) => {
  const R = U.runners; let rank = [], t = [], state = "ready", at = 0, bad = [], hit = 0, Q = [];
  const deal = () => { rank = K.shuffle([0, 1, 2, 3]); t = []; rank.forEach((r, i) => { t[r] = 3.4 + i * 0.75; }); at = hit = 0; bad = []; Q = [["谁第一？", "Ai về nhất?", rank[0], "第一"], K.shuffle([["谁第二？", "Ai về nhì?", rank[1], "第二"], ["谁第三？", "Ai về thứ ba?", rank[2], "第三"]])[0], ["谁跑得最慢？", "Ai chạy chậm nhất?", rank[3], "跑得最慢"]]; }; deal();
  return {
    html() {
      const lanes = `<ol class="rc-t is-${state}">${R.map(([z, , im], i) => `<li style="--t:${t[i]}s"><b>${i + 1}</b><span class="rc-r"><img src="assets/img/${im}.webp" alt=""></span>${state === "ask" && (at >= 3 || Q.slice(0, at).some((q) => q[2] === i)) ? `<em>${rank.indexOf(i) + 1}</em>` : ""}</li>`).join("")}</ol>`;
      let side = "";
      if (state === "ready") side = `<p>Bạn đoán ai về nhất? Hô tên con vật thật to!</p><ul class="rc-n">${R.map(([z, v], i) => `<li><b>${i + 1}</b> ${K.rich(z)} <em class="vi">${K.esc(v)}</em></li>`).join("")}</ul><button type="button" class="rc-go" data-gm="run:">Xuất phát!</button>`;
      else if (state === "run") side = `<p class="rc-q">${K.rich("一、二、三，跑！")}</p><p>Nhìn kỹ thứ tự về đích nhé.</p><button type="button" class="rc-go" data-gm="ask:">Về đích rồi, hỏi đi!</button>`;
      else if (at < Q.length) side = `<p class="rc-q">${K.rich(Q[at][0])}<em class="vi">${K.esc(Q[at][1])}</em></p><div class="rc-o">${R.map(([z], i) => `<button type="button" data-gm="pick:${i}"${bad.includes(i) ? " disabled" : ""}>${K.rich(z)}</button>`).join("")}</div><p>${bad.length ? "Chưa đúng. Nhớ lại xem ai chạm vạch trước." : `Câu ${at + 1} trên ${Q.length}`}</p>`;
      else side = `<p class="rc-q">${K.rich(`${R[rank[0]][0]}第一。`)}</p><p>Đúng ngay ${hit} trên ${Q.length} câu. ${hit > 1 ? "Nhớ giỏi thật!" : "Lần sau nhìn kỹ hơn nhé."}</p><button type="button" class="rc-go" data-gm="new:">Chạy cuộc đua mới</button>`;
      return `<div class="rc">${lanes}<div class="rc-s">${side}</div></div>`;
    },
    tap(v, a) {
      if (v === "run") { state = "run"; K.say("一、二、三，跑！"); } else if (v === "ask") { state = "ask"; K.say(Q[0][0]); } else if (v === "new") { deal(); state = "ready"; }
      else if (+a === Q[at][2]) { if (!bad.length) hit++; const said = `${R[+a][0]}${Q[at][3]}。`; at++; bad = []; K.say(Q[at] ? [said, Q[at][0]] : said); } else bad.push(+a);
    },
  };
};
