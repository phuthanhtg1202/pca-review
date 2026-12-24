/* HSK 2 Lesson 7 on the class screen, one class session. Each part runs its own way:
   课文 1  the talk first, words, 一……就……, ask round what comes right after
   课文 2  words by ear, the talk, 得, the court with ball games, build
   课文 3  words with actions, the talk, two ways to say it, the race, writing
   课文 4  the diary as one page, blanks, pictures, ask the class
   复习    two teams, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "tian", endImage: "assets/img/hero.webp", teams: ["Đội Xanh", "Đội Cam"],
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><circle class="o" cx="24" cy="24" r="21"/><path class="p" d="M3 22.500h42v3H3zM22.500 3h3v42h-3zM9 9q13 15 0 30l2 2q15-17 0-34zM39 9q-13 15 0 30l-2 2q-15-17 0-34z"/></svg>',
  covers: { 1: { zh: "一下课就跑", title: "Vừa tan học là ra sân", say: "一下课就跑" }, 2: { zh: "踢得怎么样？", title: "Bạn chơi thế nào?", say: "踢得怎么样？" }, 3: { zh: "游得不快", title: "Chạy và bơi", say: "游得不快" }, 4: { zh: "我的爱好", title: "Nhật ký của Thiên Trung", say: "我的爱好" }, big: { zh: "打得很好！", title: "Hiệp cuối, ôn cả bài", sub: "Ôn cả bài 7", say: "打得很好！" } },
  plan: { 1: [["一下课就跑", "Nối hai việc bằng 一……就……"], ["踢得怎么样？", "Hỏi và nói chơi thế nào với 得"], ["游得不快", "Đặt tên môn cho đúng chỗ"], ["我的爱好", "Đọc nhật ký về sở thích"]] },
  warm: { 1: [["assets/img/w-paobu.webp", "跑步", "chạy bộ"], ["assets/img/w-lanqiu.webp", "篮球", "bóng rổ"], ["assets/img/w-youyong.webp", "游泳", "bơi lội"], ["assets/img/w-zuqiu.webp", "足球", "bóng đá"]] },
  kinds: {
    court(a, { add, K }) { const U = PCA_UNIT, T = a === "race" ? [[2, 0], [3, 2], [2, 2], [3, 1]] : [[0, 0], [1, 1], [0, 2], [1, 0]]; add(a === "race" ? "Chạy và bơi thế nào?" : "Chơi bóng thế nào?", T.length * 2, (f) => { const [s, l] = T[f >> 1]; if (!(f % 2)) setTimeout(() => { const el = document.querySelector(".s-court"); if (el) U.play(el, s, l); }, 60); return `<article class="s-court">${U.court(s, l)}<div><p class="z">${K.rich(f % 2 ? U.sp(s, l) : `${U.sports[s][1]}怎么样？`)}</p><p class="v">${f % 2 ? U.spVi(s, l) : "Nhìn kết quả rồi trả lời"}</p></div></article>`; }, (f) => (f % 2 ? U.sp(...T[f >> 1]) : `${U.sports[T[f >> 1][0]][1]}怎么样？`)); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "words:reveal", "structure:1", "chain:1"],
    2: ["cover", "words:listen", "dialogue", "structure:1", "court:ball"],
    3: ["cover", "words:act", "dialogue", "structure:1", "court:race", "write"],
    4: ["cover", "passage", "fill", "look", "pair"],
    big: ["teams", "day:1-5", "cando", "end"],
  },
  end: "Hôm nay cả lớp đã ném bóng, chạy, bơi và khoe sở thích. Hẹn gặp ở bài 8!",
});
