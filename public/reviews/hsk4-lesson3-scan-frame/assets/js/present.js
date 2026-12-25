/* HSK 4 Lesson 3 on the class screen, one class session. Each text runs its own way:
   课文 1  warm-up, words acted out, asking the way, ×是×, yes-but
   课文 2  words by picture, the talk, the talk with gaps, 不仅……还……, build
   课文 3  words by ear, the reading, 甚至, the third step surprises
   课文 4  all the words on boards, the reading, 于是, what next, blanks, pictures, a small debate
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "tian", endImage: "assets/img/hero.webp", endSay: "我会用手机了！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><rect class="o" x="10" y="2" width="20" height="36" rx="4"/><rect class="l" x="13" y="6" width="14" height="25"/><path class="t" d="M16 18l3 4 6-8" fill="none"/></svg>',
  covers: { 1: { zh: "请问，怎么走？", title: "Hỏi đường", say: "请问，怎么走？" }, 2: { zh: "扫码结账！", title: "Dùng điện thoại ở Trung Quốc", say: "扫码结账！" }, 3: { zh: "动动手指！", title: "Trải nghiệm mới", say: "动动手指！" }, 4: { zh: "保护好密码！", title: "Bảo vệ thông tin cá nhân", say: "保护好密码！" }, big: { zh: "我会用手机了！", title: "Ôn cả bài", sub: "Ôn cả bài 3", say: "我会用手机了！" } },
  plan: { 1: [["大是大，不过……", "To thì to thật, có điều …"], ["不仅……，还……", "Không những … mà còn …"], ["甚至还有……", "Thậm chí …"], ["……，于是……", "…, thế là …"]] },
  warm: { 1: [["assets/img/w-falv.webp", "法律", "pháp luật"], ["assets/img/w-saoma.webp", "扫码", "quét mã"], ["assets/img/w-wanggou.webp", "网购", "mua hàng trên mạng"], ["assets/img/w-kuaidi.webp", "快递", "chuyển phát nhanh"], ["assets/img/w-guan.webp", "管", "quản, trông"], ["assets/img/w-baohu.webp", "保护", "bảo vệ"]] },
  kinds: {
    shi(_, { add, K }) { const U = PCA_UNIT, T = U.shis; add("Đúng là thế, có điều …", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-shi"><p class="q">${K.rich(`${t[0]}。`)}</p><p class="z ${on ? "is-on" : ""}">${on ? K.rich(U.shiSay(t)) : K.rich("×是×，不过……")}</p><p class="vi">${on ? t[3] : "Nhận là đúng, rồi nói thêm một điều"}</p></article>`; }, (f) => (f % 2 ? U.shiSay(T[f >> 1]) : `${T[f >> 1][0]}。`)); },
    steps(_, { add, K }) { const U = PCA_UNIT, T = U.evens; add("Thậm chí …", T.length * 3, (f) => { const t = T[(f / 3) | 0], k = f % 3; return `<article class="s-even"><ol>${[0, 1, 2].map((i) => `<li class="${i <= k ? "is-on" : ""}">${i <= k ? K.rich(t[i]) : "？"}</li>`).join("")}</ol><p class="vi">${k > 1 ? t[3] : "Điều cuối phải bất ngờ nhất. Bạn đoán xem?"}</p></article>`; }, (f) => (f % 3 === 2 ? U.evenSay(T[(f / 3) | 0]) : "")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:act:1-4", "wall::5-7", "dialogue", "structure:1", "shi"],
    2: ["cover", "dialogue", "words:reveal:1-4", "wall::5-10", "structure:1", "build:1"],
    3: ["cover", "words:listen:1-4", "wall::5-10", "passage", "structure:1", "steps"],
    4: ["cover", "wall::6-13", "words:reveal:1-5", "passage", "structure:1", "chain:1", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Về nhà nói năm việc bạn làm bằng điện thoại",
});
