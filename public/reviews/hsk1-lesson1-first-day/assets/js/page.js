/* HSK 1 Lesson 1: one school day on a timetable. The landing's red field takes its top edge from the pitch of nǐ hǎo. */
window.PCA_PAGE = ({ K, U, esc, rich, toneField }) => {
  const M = U.meta;
  return {
    names: {
      review: { time: "14:00", zh: "复习", vi: "Ôn cả bài", head: ["fù xí", "Ôn cả bài", "Xem lại từ, câu mẫu, rồi đi hết một ngày ở trường."] },
      games: { time: "16:00", zh: "课间", vi: "Trò chơi giờ ra chơi", head: ["kè jiān", "Trò chơi giờ ra chơi", "Bốn trò, mỗi trò vài phút."] },
      bank: { time: "Ở nhà", zh: "作业", vi: "Tất cả câu hỏi", head: ["zuò yè", "Bài tập về nhà", "{n} câu của cả bài. Ô xanh là câu đã làm đúng."] },
    },
    walk: { zh: "小红花", vi: "Đi hết một ngày" }, guide: "assets/img/xiaoyu.webp",
    landing: () => `<img class="land-pic" src="${U.hero.image}" alt="" style="object-position:${U.hero.focus}">
      <div class="land-red">${toneField(M.heroPy, { h: 240, left: .44, right: .02 }).replace("tonefield", "tonefield wide")}${toneField(M.heroPy, { w: 400, h: 90 }).replace("tonefield", "tonefield narrow")}
        <div class="land-in">
          <div class="land-text"><h1>${rich(M.title)}</h1><p>${esc(M.line)}</p>
            <div class="row"><a class="btn btn-a" href="#lesson-1">Vào học lúc 8:00</a><a class="btn btn-line" href="present.html">Trình chiếu trên lớp</a></div></div>
          <button class="land-hanzi" type="button" data-say="${M.hero}" aria-label="Nghe 你好">${[...M.hero].map((c, i) => `<span><b lang="zh-CN">${c}</b><i>${K.syllables(M.heroPy)[i]}</i></span>`).join("")}</button>
        </div></div>`,
    head: ({ img, tone, title, text }) => `<header class="l-head"><img src="${img}" alt="">${toneField(tone, { h: 150 })}<div class="wrap"><h2>${esc(title)}</h2><p>${rich(text)}</p></div></header>`,
  };
};
