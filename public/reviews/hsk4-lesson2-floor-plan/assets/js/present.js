/* HSK 4 Lesson 2 on the class screen, one class session. Each text runs its own way:
   课文 1  what you need for the trip, the talk, words by picture, ……就是了, build
   课文 2  words acted out, the talk, 不过, praise then warn
   课文 3  all the words on one board, the diary, 并, furnish the flat, write 厨
   课文 4  words by ear, the reading, 由于, reasons, blanks, pictures, tenant and landlord
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "jiayue", endImage: "assets/img/hero.webp", endSay: "欢迎来我的新家！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" d="M5 22v-7a6 6 0 0 1 6-6h18a6 6 0 0 1 6 6v7z"/><path class="l" d="M2 19a5 5 0 0 1 9 3v4h18v-4a5 5 0 0 1 9 3v9H2z"/><path class="t" d="M6 34h5v4H6zM29 34h5v4h-5z"/></svg>',
  covers: { 1: { zh: "请进！", title: "Đi xem nhà", say: "请进！" }, 2: { zh: "环境真不错！", title: "Xem quanh khu nhà", say: "环境真不错！" }, 3: { zh: "我搬家了！", title: "Nhật ký dọn nhà", say: "我搬家了！" }, 4: { zh: "租房还是买房？", title: "Làm sao thuê được nhà vừa ý", say: "租房还是买房？" }, big: { zh: "欢迎来我的新家！", title: "Ôn cả bài", sub: "Ôn cả bài 2", say: "欢迎来我的新家！" } },
  plan: { 1: [["告诉我就是了", "Cứ … là được"], ["很小，不过很亮", "…, có điều …"], ["并告诉我怎么用", "Và còn …"], ["由于……，所以……", "Do … nên …"]] },
  warm: { 1: [["assets/img/w-biye.webp", "毕业", "tốt nghiệp"], ["assets/img/w-shoushi.webp", "收拾", "dọn dẹp"], ["assets/img/w-keting.webp", "客厅", "phòng khách"], ["assets/img/w-chufang.webp", "厨房", "nhà bếp"], ["assets/img/w-jiage.webp", "价格", "giá cả"], ["assets/img/w-zhong.webp", "种", "trồng"]] },
  kinds: {
    but(_, { add, K }) { const U = PCA_UNIT, T = U.buts; add("Khen, rồi dặn", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-but${on ? " is-on" : ""}"><p class="a">${K.rich(t[0])}</p><p class="m">${K.rich("不过")}</p><p class="b">${on ? K.rich(t[1]) : "？"}</p><p class="vi">${on ? t[2] : "Có điều gì nhỉ?"}</p></article>`; }, (f) => (f % 2 ? U.butSay(T[f >> 1]) : T[f >> 1][0])); },
    home(_, { add, K }) { const U = PCA_UNIT, R = U.rooms; add("Tả căn nhà", R.length + 1, (f) => `<article class="s-home"><div class="d">${U.flat(-1, R.map((_, i) => i).slice(0, f))}</div><div class="s"><p class="z">${f ? K.rich(R[f - 1][1]) : K.rich("你想租什么样的房子？")}</p><p class="vi">${f ? R[f - 1][2] : "Trong từng phòng có gì? Nói trước rồi mới mở."}</p></div></article>`, (f) => (f ? R[f - 1][1] : "")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "words:reveal:1-4", "wall::5-8", "structure:1", "build:1"],
    2: ["cover", "words:act:1-4", "wall::5-7", "dialogue", "structure:1", "but"],
    3: ["cover", "wall::5-10", "words:reveal:1-4", "passage", "structure:1", "home"],
    4: ["cover", "words:listen:1-4", "wall::5-12", "passage", "structure:1", "chain:1", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Về nhà nói năm câu tả căn nhà của mình",
});
