/* HSK 2 Lesson 9 on the class screen, one class session. Each part runs its own way:
   课文 1  words on the wall, the talk, turn 比 into 没有, build
   课文 2  the talk first, three words, the straw road with 离, the rule
   课文 3  words with actions, the talk, how long, ask round, writing
   课文 4  the diary as one page, blanks, pictures, ask the way in pairs
   复习    spin the wheel, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "yixue", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="p" d="M25 1h5l-3 12h-5z"/><path class="o" d="M8 11h32v5h-3l-4 30H15l-4-30H8z"/><g fill="#3a1a08"><circle cx="19" cy="40" r="3"/><circle cx="26" cy="41" r="3"/><circle cx="23" cy="34" r="3"/><circle cx="30" cy="35" r="3"/></g></svg>',
  covers: { 1: { zh: "没有他那么高", title: "Mua quần cho con", say: "没有他那么高" }, 2: { zh: "离这儿远吗？", title: "Trà sữa hay cà phê?", say: "离这儿远吗？" }, 3: { zh: "走多长时间？", title: "Đi bộ về nhà", say: "走多长时间？" }, 4: { zh: "这周休息", title: "Nhật ký tan làm", say: "这周休息" }, big: { zh: "喝杯奶茶吧！", title: "Uống trà sữa, ôn cả bài", sub: "Ôn cả bài 9", say: "喝杯奶茶吧！" } },
  plan: { 1: [["没有他那么高", "Nói thứ này không bằng thứ kia"], ["离这儿远吗？", "Hỏi nơi này cách nơi kia bao xa"], ["走多长时间？", "Nói làm việc gì trong bao lâu"], ["这周休息", "Đọc nhật ký một buổi đi phố"]] },
  warm: { 1: [["assets/img/w-gezi.webp", "个子", "vóc người, chiều cao"], ["assets/img/w-zoulu.webp", "走路", "đi bộ"], ["assets/img/w-kafei.webp", "咖啡", "cà phê"], ["assets/img/w-menkou.webp", "门口", "cửa ra vào"]] },
  kinds: {
    straw(_, { add, K }) { const U = PCA_UNIT, T = [0, 2, 3, 4]; add("Gần hay xa?", T.length * 2, (f) => { const i = T[f >> 1]; if (f % 2) setTimeout(() => { const el = document.querySelector(".s-straw"); if (el) U.stroll(el, i); }, 60); return `<article class="s-straw">${U.town(f % 2 ? i : -1)}<div class="tx"><p class="z">${K.rich(f % 2 ? U.places[i][2] : U.ask(i))}</p><p class="v">${f % 2 ? U.places[i][3] : "Mỗi hạt trân châu là năm phút đi bộ"}</p></div></article>`; }, (f) => (f % 2 ? U.places[T[f >> 1]][2] : U.ask(T[f >> 1]))); },
    flip(_, { add, K }) { const F = PCA_UNIT.flips; add("Đổi 比 thành 没有", F.length * 2, (f) => { const t = F[f >> 1]; return `<article class="s-flip"><p class="z">${K.rich(t[0])}</p><p class="v">${t[1]}</p><p class="z b">${K.rich(f % 2 ? t[2] : "……没有……")}</p><p class="v">${f % 2 ? t[3] : "Đổi bên, nói bằng 没有"}</p></article>`; }, (f) => F[f >> 1][f % 2 ? 2 : 0]); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:reveal", "dialogue", "structure:1", "flip"],
    2: ["cover", "dialogue", "words:act", "straw", "structure:1", "build:1"],
    3: ["cover", "words:listen", "dialogue", "structure:1", "chain:1", "write"],
    4: ["cover", "passage", "fill", "look", "pair"],
    big: ["spin", "day:1-5", "cando", "end"],
  },
  end: "Hôm nay cả lớp đã so chiều cao, hỏi đường và uống trà sữa. Hẹn gặp ở bài 10!",
});
