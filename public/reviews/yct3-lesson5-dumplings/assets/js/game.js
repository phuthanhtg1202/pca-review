/* The food board: two teams, one die, sixteen squares round the table; most food cards win. */
window.PCA_GAME = (K, U) => {
  const B = U.board, F = ["饺子", "面条儿", "米饭"], PIC = { 饺子: "w-jiaozi", 面条儿: "w-miantiao", 米饭: "i-rice" }, NAME = ["Đội Đũa", "Đội Thìa"];
  const SAY = { "想吃饺子": "我想吃饺子。", "想吃面条儿": "我想吃面条儿。", "想吃米饭": "我想吃米饭。", "吃饱了": "我吃饱了。", "饿了": "我饿了。", "走三步": "走三步。", "走四步": "走四步。", "不吃米饭": "我不吃米饭。", "一起吃": "我们一起吃。", "太饱了": "太饱了！" };
  let T, turn, die, note, pick; const E = B.length - 1;
  const fresh = () => { T = [0, 1].map(() => ({ at: 0, cards: [], rest: 0, home: false })); turn = 0; die = 0; note = "Đội Đũa đi trước. Lắc xúc xắc nào!"; pick = false; }; fresh();
  const over = () => T.every((t) => t.home), pass = () => { const o = 1 - turn; if (!T[o].home) { if (T[o].rest && !T[turn].home) { T[o].rest = 0; note += ` ${NAME[o]} mất lượt này.`; } else { T[o].rest = 0; turn = o; } } };
  const land = (t, jump) => {
    const [zh, vi, act] = B[t.at], [k, v] = act.split(":"), me = NAME[turn], o = T[1 - turn]; if (SAY[zh] && !jump) K.say(SAY[zh]);
    if (jump && (k === "go" || k === "skip")) { note += ` Dừng ở ô “${vi}” nhưng không cần làm theo.`; return pass(); }
    note = jump ? `${note} Rồi: ${vi.toLowerCase()}.` : `${me}: ${vi}.`;
    if (k === "end") { t.home = true; note = `${me} về đích!`; } else if (k === "go") { t.at = Math.max(0, Math.min(E, t.at + +v)); return land(t, true); }
    else if (k === "skip") t.rest = 1; else if (k === "card") t.cards.push(v); else if (k === "give") o.cards.push(v); else if (k === "back") t.cards.pop(); else if (k === "all") T.forEach((x) => x.cards.push(K.shuffle(F)[0])); else if (k === "any") { pick = true; return; }
    pass();
  };
  return {
    html() {
      const w = T[0].cards.length - T[1].cards.length;
      return `<div class="fb"><ol class="fb-b">${B.map(([zh, vi, , im], i) => `<li class="q${i}${i % 15 === 0 ? " is-end" : ""}">${im ? `<img src="assets/img/${im}.webp" alt="">` : ""}<b>${K.rich(zh)}</b><small>${K.esc(vi)}</small>${T.map((t, j) => t.at === i ? `<i class="fb-p p${j}" aria-label="${NAME[j]}"></i>` : "").join("")}</li>`).join("")}
        <li class="fb-mid"><div class="fb-teams">${T.map((t, j) => `<div class="fb-t t${j}${j === turn && !over() ? " is-on" : ""}"><b>${NAME[j]}</b><span>${F.map((f) => `<em><img src="assets/img/${PIC[f]}.webp" alt="${f}">${t.cards.filter((c) => c === f).length}</em>`).join("")}</span></div>`).join("")}</div>
          <p>${K.esc(note)}${over() ? ` <strong>${w ? `${NAME[w > 0 ? 0 : 1]} thắng!` : "Hai đội hòa nhau!"}</strong>` : ""}</p>
          ${pick ? `<div class="fb-pick">${F.map((f) => `<button type="button" data-gm="pick:${f}">${K.rich(f)}</button>`).join("")}</div>` : over() ? '<button type="button" class="fb-roll" data-gm="again:">Chơi ván mới</button>' : `<button type="button" class="fb-roll" data-gm="roll:"><i class="die d${die || 1}" aria-hidden="true">${"<u></u>".repeat(die || 1)}</i>Lắc xúc xắc</button>`}</li></ol></div>`;
    },
    tap(v, a) {
      const t = T[turn];
      if (v === "again") fresh(); else if (v === "pick") { t.cards.push(a); pick = false; K.say(`我最喜欢吃${a}。`); note = `${NAME[turn]} lấy một thẻ.`; pass(); }
      else if (!pick && !over()) { die = 1 + Math.floor(Math.random() * 6); t.at = Math.min(E, t.at + die); land(t); }
    },
  };
};
