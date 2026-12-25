/* The desk sign from the book: choose, see the folded card fill in, hear it read aloud. On the class screen the teacher taps for one child. */
window.PCA_GAME = (K, U, slide) => {
  const G = [["男", "男同学", "con trai", "我是男同学。"], ["女", "女同学", "con gái", "我是女同学。"]], N = ["一", "二", "三", "四", "五", "六"], C = [["汉语课", "tiếng Trung"], ["音乐课", "âm nhạc"], ["体育课", "thể dục"], ["美术课", "mĩ thuật"]];
  const S = K.store.get("sign", { name: "", g: 1, n: 2, c: 0 }), save = () => K.store.set("sign", S);
  const row = (t, l) => `<div class="sg-row"><b>${t}</b><div>${l}</div></div>`, one = (k, i, h) => `<button type="button" data-gm="${k}:${i}" aria-pressed="${S[k] === i}">${h}</button>`;
  return {
    html: () => `<div class="sg"><div class="sg-pick">${row("Mình là", G.map((g, i) => one("g", i, `${K.rich(g[1])}`)).join(""))}${row("Lớp", N.map((n, i) => one("n", i, K.rich(`${n}年级`))).join(""))}${row("Thích môn", C.map((c, i) => one("c", i, `${K.rich(c[0])}<small>${c[1]}</small>`)).join(""))}</div>
      <div class="sg-card"><div class="sg-fold" aria-hidden="true"></div><div class="sg-face">${slide ? '<p class="sg-name">Tên của bạn</p>' : `<input class="sg-name" data-gm-in="name" maxlength="18" placeholder="Tên của mình" aria-label="Tên của mình" value="${K.esc(S.name)}">`}
        <p class="sg-zh">${K.rich(`${N[S.n]}年级`)}<i class="${S.g ? "is-g" : "is-b"}">${K.rich(G[S.g][0])}</i></p><p class="sg-c">${K.rich(`我喜欢${C[S.c][0]}。`)}</p><button class="sg-say" type="button" data-gm="say:">Đọc biển tên</button></div></div></div>`,
    tap(v, a) { if (v === "say") K.say([[`我${N[S.n]}年级。`], [G[S.g][3]], [`我喜欢${C[S.c][0]}。`]]); else { S[v] = +a; save(); K.say(v === "g" ? G[a][3] : v === "n" ? `我${N[a]}年级。` : `我喜欢${C[a][0]}。`); } },
    input(n, v) { S[n] = v; save(); },
  };
};
