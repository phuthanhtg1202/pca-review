/* HSK 3 Lesson 13 on the class screen, one class session. Each part runs its own way:
   课文 1  party pictures, the talk, a wall, if ... then, match the condition with its result
   课文 2  words by ear, the talk, take it out, make it loud, build, writing
   课文 3  words by picture, the talk, two things at once, knock on the six doors, change the word
   课文 4  the diary, a wall, blanks, pictures, talk in pairs
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => '<i class="knob"></i>', me: "yixue", endImage: "assets/img/hero.webp", endSay: "欢迎来我家做客！",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><rect class="o" x="7" y="2" width="26" height="36" rx="13"/><circle class="l" cx="20" cy="20" r="8"/><circle class="t" cx="20" cy="20" r="4"/></svg>',
  covers: { 1: { zh: "今天我请客！", title: "Mời đồng nghiệp ăn cơm", say: "今天我请客！" }, 2: { zh: "客人快来了！", title: "Chuẩn bị đón hàng xóm", say: "客人快来了！" }, 3: { zh: "生日快乐！", title: "Tiệc của Tiểu Minh", say: "生日快乐！" }, 4: { zh: "我来自英国", title: "Hàng xóm từ nước Anh", say: "我来自英国。" }, big: { zh: "欢迎来我家！", title: "Ôn cả bài", sub: "Ôn cả bài 13", say: "欢迎来我家做客！" } },
  plan: { 1: [["……的话，就……", "Nếu … thì …"], ["把饮料拿出来", "Lấy ra, cất vào"], ["一边……一边……", "Vừa … vừa …"], ["来自英国的邻居", "Đọc nhật ký"]] },
  warm: { 1: [["assets/img/w-fuqi.webp", "夫妻", "vợ chồng"], ["assets/img/w-panzi.webp", "盘子", "cái đĩa"], ["assets/img/w-liwu.webp", "礼物", "món quà"], ["assets/img/w-linju.webp", "邻居", "hàng xóm"], ["assets/img/w-huajia.webp", "画家", "hoạ sĩ"], ["assets/img/w-ditu.webp", "地图", "bản đồ"]] },
  kinds: {
    doors(_, { add, K }) { const U = PCA_UNIT, T = U.doors; add("Ai ở nhà?", T.length * 2, (f) => { const i = f >> 1, d = T[i], on = f % 2; return `<article class="s-door"><div class="dr dr-${i} ${on ? "is-on" : ""}"><span class="dr-f">${U.door(d, i)}</span></div><div class="t"><p class="z">${K.rich(d[0])}<b>${K.rich("一边")}${on ? K.rich(d[1]) : "……"}</b><b>${K.rich("一边")}${on ? K.rich(d[2]) : "……"}</b></p><p class="vi">${on ? d[3] : "Đoán xem đang làm hai việc gì?"}</p></div></article>`; }, (f) => (f % 2 ? U.both(T[f >> 1]) : f ? "" : "有人在家吗？")); },
    ifs(_, { add, K }) { const U = PCA_UNIT, T = U.ifs; add("Nếu … thì …", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-if"><div><p class="z">${K.rich(t[0])}<b>${K.rich("的话")}</b></p><p class="vi">${t[2]}</p></div><div class="${on ? "is-on" : ""}"><p class="z"><b>${K.rich("就")}</b>${on ? K.rich(t[1]) : "……"}</p><p class="vi">${on ? t[3] : "thì làm gì?"}</p></div></article>`; }, (f) => (f % 2 ? U.ifSay(T[f >> 1]) : "")); },
    moves(_, { add, K }) { const U = PCA_UNIT, T = U.moves; add("Ghép câu 把", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-mv"><div class="o"><span>${K.rich(t[0])}</span><span>${K.rich(t[1])}</span></div><p class="z">${on ? K.rich(U.moveSay(t)) : K.rich("我把……")}</p><p class="vi">${on ? t[2] : "Ghép hai tấm thẻ thành một câu"}</p></article>`; }, (f) => (f % 2 ? U.moveSay(T[f >> 1]) : "")); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "wall", "structure:1", "ifs"],
    2: ["cover", "words:listen", "dialogue", "structure:1", "moves", "build:1", "write"],
    3: ["cover", "words:reveal", "dialogue", "structure:1", "doors", "chain:1"],
    4: ["cover", "passage", "wall", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Về nhà nói ba câu: ai đang vừa làm gì vừa làm gì",
});
