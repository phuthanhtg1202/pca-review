/* YCT 1 Lesson 3: a visit to a wax museum. Red velvet curtains open on the landing, every part is a room with a gold-framed
   picture and a plaque, the song has its own corner, and a tap on 茄子 flashes the page like a camera. A right answer is an instant photo. */
window.PCA_PAGE = ({ K, U, esc, rich, zh, py, vi, hear, toneLine, btn, $$ }) => {
  const M = U.meta;
  const CAM = '<svg class="cam" viewBox="0 0 64 48" aria-hidden="true"><rect x="2" y="10" width="60" height="36" rx="7"/><rect x="20" y="3" width="20" height="10" rx="3"/><circle cx="32" cy="28" r="12" class="lens"/><circle cx="32" cy="28" r="6" class="glass"/><circle cx="52" cy="18" r="3" class="dot"/></svg>';
  const PHOTO = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><rect class="o" x="7" y="3" width="34" height="42" rx="2.5"/><rect class="i" x="11" y="7" width="26" height="26"/><circle class="p" cx="24" cy="17" r="5"/><path class="p" d="M14 33c1-6 5-9 10-9s9 3 10 9z"/></svg>';
  const flash = () => { document.body.classList.remove("is-flash"); void document.body.offsetWidth; document.body.classList.add("is-flash"); };
  const song = (x) => `<section class="field on-main twist song" data-twist><div class="wrap">
      <div class="h3"><h3><span lang="zh-CN">唱歌</span> Hát bài Tìm bạn</h3><div class="row"><button class="${btn.a}" type="button" data-twist-play>Hát mẫu</button><button class="${btn.line}" type="button" data-twist-play="slow">Hát chậm</button></div></div>
      <p class="lead">Vừa vỗ tay vừa hát. Hát xong, thay <span lang="zh-CN">成龙</span> và <span lang="zh-CN">中国人</span> bằng tên và nước của bạn bên cạnh. Về nhà hát cho bố mẹ nghe nhé!</p>
      <ol>${x.twister.map((t, i) => `<li data-i="${i}"><button type="button" data-say="${t.zh}">${toneLine(K.pinyinOf(t.zh), { w: 90, h: 64, cls: "light" })}<span class="tw-zh">${zh(t.zh)}</span></button>${vi(t.vi)}</li>`).join("")}</ol></div></section>`;
  return {
    names: {
      review: { time: "Ôn tập", zh: "复习", vi: "Ôn cả bài", head: ["", "Ôn cả bài", "Lật lại từ mới, rồi đi một vòng bảo tàng và chụp sáu tấm ảnh."] },
      games: { time: "Chơi", zh: "游戏", vi: "Trò chơi", head: ["", "Trò chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "Ở nhà", zh: "作业", vi: "Tất cả câu hỏi", head: ["", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    badge: PHOTO, guide: "assets/img/guide.webp", walk: { zh: "照相", vi: "Đi một vòng, chụp sáu tấm ảnh" },
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}">
      <span class="curtain is-l" aria-hidden="true"></span><span class="curtain is-r" aria-hidden="true"></span>
      <div class="land-in">
        <div class="ticket"><p class="tk-top">${zh("蜡像馆")} Vé vào bảo tàng tượng sáp</p>
          <h1>${rich(M.title)}</h1><p class="tk-vi">${esc(M.titleVi)}</p><p>${esc(M.line)}</p>
          <div class="row"><a class="${btn.a}" href="#lesson-1">Vào phòng 1</a><a class="${btn.line}" href="present.html">Trình chiếu trên lớp</a></div></div>
        <button class="snap" type="button" data-snap data-say="一、二、三，茄子！" aria-label="Chụp ảnh: 一、二、三，茄子！">${CAM}<b lang="zh-CN">茄子</b>${py("qiézi")}<small>Chạm để chụp ảnh</small></button>
      </div>`,
    start() { document.addEventListener("click", (e) => { if (e.target.closest("[data-snap]")) setTimeout(flash, 1300); }); },
    nav: (p) => `<time>${esc(p.time)}</time><b lang="zh-CN">${p.zh}</b><span>${esc(p.vi)}</span>`,
    head: ({ img, title, text, stop }) => `<header class="l-head"><div class="wrap hd"><figure class="frame"><img src="${img}" alt=""></figure>
      <div class="plaque"><p class="pl-room">${esc(stop.time)} · <b lang="zh-CN">${stop.zh}</b></p><h2>${esc(title)}</h2><p>${rich(text)}</p></div></div><div class="rope" aria-hidden="true"></div></header>`,
    order: { 1: ["talk", "words", "grammar", "strokes", "practice"], 2: ["talk", "words", "grammar", "strokes", "practice"], 3: ["sounds", "words", "grammar", "look", "pair", "strokes", "practice"], 4: ["talk", "words", "grammar", "strokes", "practice"] },
    parts: { sounds: (x) => (x.twister ? song(x) : "") },
  };
};
