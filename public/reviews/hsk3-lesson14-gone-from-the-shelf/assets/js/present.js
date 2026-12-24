/* HSK 3 Lesson 14 on the class screen, one class session. Each part runs its own way:
   课文 1  school pictures, the talk, words by picture, 被, who took it from the shelf, build
   课文 2  words by ear, the talk, first ... then, order two cards, change the word
   课文 3  the talk, 紧张什么啊, calm your friend down, a wall, writing
   课文 4  the diary, a wall, blanks, pictures, talk in pairs
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => '<i class="sp"></i><i class="sp"></i><i class="sp"></i>', me: "jiayue", endImage: "assets/img/hero.webp", endSay: "我相信你！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><rect class="o" x="4" y="2" width="32" height="36" rx="3"/><path class="l" d="M9 10h22M9 17h22" stroke-width="3"/><circle class="t" cx="25" cy="28" r="7"/></svg>',
  covers: { 1: { zh: "书呢？", title: "Nhờ trả sách hộ", say: "书呢？" }, 2: { zh: "我的卡不见了！", title: "Thẻ thư viện đâu rồi?", say: "我的卡不见了！" }, 3: { zh: "我有些紧张……", title: "Dạ hội của trường", say: "我有些紧张……" }, 4: { zh: "新年快乐！", title: "Dạ hội năm mới", say: "新年快乐！" }, big: { zh: "我相信你！", title: "Ôn cả bài", sub: "Ôn cả bài 14", say: "我相信你！" } },
  plan: { 1: [["书被别人借走了", "Đồ vật bị ai làm gì"], ["先……，然后……", "Trước tiên … rồi …"], ["紧张什么啊", "An ủi bạn"], ["新年晚会", "Đọc nhật ký"]] },
  warm: { 1: [["assets/img/w-xiaozhang.webp", "校长", "hiệu trưởng"], ["assets/img/w-cidian.webp", "词典", "từ điển"], ["assets/img/w-tushuguan.webp", "图书馆", "thư viện"], ["assets/img/w-dianzishu.webp", "电子书", "sách điện tử"], ["assets/img/w-baozhi.webp", "报纸", "báo giấy"], ["assets/img/w-banji.webp", "班级", "lớp học"]] },
  kinds: {
    gone(_, { add, K }) { const U = PCA_UNIT, T = U.gone; add("Ai lấy mất rồi?", T.length * 2, (f) => { const i = f >> 1, on = f % 2, g = T[i]; return `<article class="s-gone"><p class="z">${on ? `${K.rich(g[0])}<b>${K.rich("被" + g[1])}</b>${K.rich(g[2])}。` : K.rich(g[0] + "呢？")}</p><p class="vi">${on ? g[3] : "Đoán xem ai lấy!"}</p><div class="r">${T.map((x, n) => `<span class="${n < i || (n === i && on) ? "is-gone" : ""} ${n === i ? "is-now" : ""}">${U.thing(x[4])}</span>`).join("")}</div></article>`; }, (f) => (f % 2 ? U.goneSay(T[f >> 1]) : `${T[f >> 1][0]}呢？`)); },
    steps(_, { add, K }) { const U = PCA_UNIT, T = U.steps; add("Việc nào trước?", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2, o = (f >> 1) % 2 ? [1, 0] : [0, 1]; return `<article class="s-step"><div class="o">${(on ? [0, 1] : o).map((n) => `<div class="${on ? "is-on" : ""}">${on ? `<b>${K.rich(n ? "然后" : "先")}</b>` : ""}<span>${K.rich(t[n])}</span></div>`).join("")}</div><p class="vi">${on ? t[2] : "Xếp hai việc cho đúng thứ tự"}</p></article>`; }, (f) => (f % 2 ? U.stepSay(T[f >> 1]) : "")); },
    calm(_, { add, K }) { const U = PCA_UNIT, T = U.calm; add("An ủi bạn", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-calm"><p class="a">${K.rich(t[0])}</p><div class="b ${on ? "is-on" : ""}"><p class="z">${on ? K.rich(U.calmSay(t)) : K.rich("……什么啊！")}</p><p class="vi">${on ? t[3] : "Nói gì cho bạn đỡ lo?"}</p></div></article>`; }, (f) => (f % 2 ? U.calmSay(T[f >> 1]) : T[f >> 1][0])); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "words:reveal", "structure:1", "gone", "build:1"],
    2: ["cover", "words:listen", "dialogue", "structure:1", "steps", "chain:1"],
    3: ["cover", "dialogue", "structure:1", "calm", "wall", "write"],
    4: ["cover", "passage", "wall", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Về nhà kể ba món đồ bị ai đó lấy mất",
});
