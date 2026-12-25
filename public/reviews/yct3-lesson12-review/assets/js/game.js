/* The lesson's own pieces, all as { html, tap }: four folders for 18 pictures (PCA_GAME), and in PCA_MORE the cabinet of 12 drawers,
   the two diary pages with 8 differences, the notebook of 11 sentences and the award. Shared by the page and the class screen. */
window.PCA_GAME = (K, U) => {
  const all = U.lessons.flatMap((L) => (L.say2 ? L.say2.items : [])), F = U.folders; let Q = K.shuffle(all), at = 0, bad = [], clean = 0; const inF = F.map(() => []);
  return {
    html: () => `<div class="fo">${Q[at] ? `<div class="fo-c"><img src="${Q[at].image}" alt=""><p>${bad.length ? `${K.rich(Q[at].w)} <span class="vi">${K.esc(Q[at].vi)}</span>` : `Còn ${Q.length - at} hình`}</p></div>` : `<div class="fo-c"><p class="fo-b">${K.rich("真棒！")}</p><p>Bàn gọn rồi! ${clean} trên ${Q.length} hình xếp đúng ngay lần đầu.</p><button type="button" class="fo-go" data-gm="again:">Đổ ra xếp lại</button></div>`}
      <ul class="fo-l">${F.map(([vi, zh], i) => `<li class="f${i}"><button type="button" data-gm="put:${i}"${!Q[at] || bad.includes(i) ? " disabled" : ""}><b>${K.esc(vi)}</b>${K.rich(zh)}<span class="fo-n">${inF[i].map((x) => `<img src="${x.image}" alt="">`).join("")}</span></button></li>`).join("")}</ul></div>`,
    tap(v, a) {
      if (v === "again") { Q = K.shuffle(all); at = clean = 0; bad = []; inF.forEach((x) => { x.length = 0; }); return; }
      if (F[a][2].includes(Q[at].w)) { inF[a].push(Q[at]); if (!bad.length) clean++; K.say(Q[at].w); at++; bad = []; if (!Q[at]) K.say("真棒！"); } else bad.push(+a);
    },
  };
};
window.PCA_MORE = {
  cabinet(K, L) {
    let on = -1, open = false; const seen = new Set();
    return {
      html: () => { const w = L.words[on]; return `<div class="cb"><ul class="cb-d">${L.words.map((x, i) => `<li><button type="button" data-mk="cabinet:pull:${i}" class="${i === on ? "is-on" : ""} ${seen.has(i) ? "is-seen" : ""}" aria-label="Ngăn ${i + 1}">${seen.has(i) ? K.rich(x.zh) : `<b>${i + 1}</b>`}</button></li>`).join("")}</ul>
        <div class="cb-c">${!w ? "<p class=\"cb-q\">Chọn một ngăn kéo!</p><p>Mỗi ngăn cất một từ và một câu.</p>" : `<img src="${w.image}" alt=""><p class="cb-s">${open ? K.rich(w.ex[0][0]) : K.rich(w.ex[0][0].replace(w.zh, "👏"))}</p><p class="vi">${K.esc(w.ex[0][1])}</p>${open ? `<p class="cb-w">${K.rich(w.zh)} <span>${K.esc(w.vi)}</span></p><p class="cb-n">${K.rich(w.note)}</p>` : '<button type="button" class="fo-go" data-mk="cabinet:show:">Tiếng vỗ tay là từ gì?</button>'}`}</div></div>`; },
      tap(v, a) { if (v === "pull") { on = +a; open = false; } else { open = true; seen.add(on); K.say(L.words[on].ex[0][0]); } },
    };
  },
  diff(K, L) {
    const D = L.diff, got = new Set(); let on = -1;
    return {
      html: () => `<div class="df"><div class="df-p">${D.pics.map(([im, zh, vi]) => `<figure><img src="${im}" alt="${K.esc(vi)}"><figcaption>${K.rich(zh)}</figcaption></figure>`).join("")}</div><ul class="df-l">${D.items.map(([t], i) => `<li><button type="button" data-mk="diff:see:${i}" class="${got.has(i) ? "is-got" : ""}" aria-pressed="${i === on}">${i + 1}. ${K.esc(t)}</button></li>`).join("")}</ul><p class="df-s">${on < 0 ? "Tìm được mấy chỗ rồi?" : `${K.rich(D.items[on][1])}<span class="vi">${K.esc(D.items[on][2])}</span>`}</p></div>`,
      tap(v, a) { on = +a; got.add(on); K.say(D.items[on][1]); },
    };
  },
  book11(K, L) {
    const open = new Set();
    return {
      html: () => `<ol class="bk">${L.book11.items.map(([vi, zh], i) => `<li><button type="button" data-mk="book11:turn:${i}" class="${open.has(i) ? "is-open" : ""}"><b>${i + 1}</b><span>${open.has(i) ? K.rich(zh) : ""}<em>${K.esc(vi)}</em></span></button></li>`).join("")}</ol>`,
      tap(v, a) { open.add(+a); K.say(L.book11.items[a][1]); },
    };
  },
  award(K, L, slide) {
    const A = L.award;
    return { html: () => `<div class="aw"><i aria-hidden="true"></i><h4>${K.rich(A.zh)}</h4><p class="aw-n">${slide ? "<span></span>" : '<input type="text" aria-label="Tên của em" maxlength="24" placeholder="Tên của em">'} ${K.rich("同学：")}</p><p class="aw-t">${K.rich(A.text)}</p><p class="vi">${K.esc(A.tvi)}</p><button type="button" class="fo-go" data-mk="award:hear:">Nghe giấy khen</button></div>`, tap() { K.say(A.text); }, still: true };
  },
};
