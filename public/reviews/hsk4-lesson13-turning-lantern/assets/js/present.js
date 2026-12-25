/* HSK 4B Lesson 13 on the class screen, one class session. Each text runs its own way:
   课文 1  words acted out, a board, the talk, 怎么都, pick the ending
   课文 2  the lantern asks the festival, words by picture, a board, the talk, 一X比一X
   课文 3  the board, the reading, about what time, clock times to round
   课文 4  words by ear, a board, the reading, 作为, blanks, pictures, your festival, a talk in pairs
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "yixue", endImage: "assets/img/hero.webp", endSay: "地点变了，但爱没变。",
  badge: '<svg class="flower" viewBox="0 0 40 40" aria-hidden="true"><path class="o" fill-rule="evenodd" d="M20 2a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM9.4 20.6l3.2-3.2 4.4 4.4L27.4 11.4l3.2 3.2L17 28.2z"/></svg>',
  covers: { 1: { zh: "快看，老虎！", title: "Tết thiếu nhi ở vườn thú", say: "快看，老虎！" }, 2: { zh: "中秋节快乐！", title: "Ăn bánh trung thu ở nhà bạn", say: "中秋节快乐！" }, 3: { zh: "爸、妈！", title: "Bố mẹ lên thăm con", say: "爸、妈！" }, 4: { zh: "新年快乐！", title: "Ký ức đẹp ngày Tết", say: "新年快乐！" }, big: { zh: "祝大家节日快乐！", title: "Ôn cả bài", sub: "Ôn cả bài 13", say: "祝大家节日快乐！" } },
  plan: { 1: [["怎么都没找到", "tìm thế nào cũng không thấy"], ["一天比一天热", "ngày một nóng hơn"], ["大约七点，七点左右", "khoảng bảy giờ"], ["作为好朋友，……", "Là bạn tốt, …"]] },
  warm: { 1: [["assets/img/w-xiongdi.webp", "兄弟", "anh em trai"], ["assets/img/w-laohu.webp", "老虎", "hổ"], ["assets/img/w-shulin.webp", "树林", "rừng cây"], ["assets/img/w-putao.webp", "葡萄", "nho"], ["assets/img/w-yuebing.webp", "月饼", "bánh trung thu"], ["assets/img/w-han.webp", "喊", "hét, gọi to"]] },
  kinds: {
    how(_, { choose, K }) { PCA_UNIT.how.forEach(([q, a, b], i) => choose("Thế nào cũng không …", K.rich(q), i % 2 ? [b, a] : [a, b], a, { cls: "is-how", say: q.replace("……", "") })); },
    lamp(_, { add, K }) { const T = PCA_UNIT.sides; add("Đèn kéo quân", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-lamp"><div class="big">${PCA_UNIT.side(f >> 1)}</div><div><p class="q">${K.rich(on ? t[0] : "今天是什么节日？")}</p>${on ? `<p class="a">${K.rich(t[1])}</p><p class="vi">${t[2]}</p>` : '<p class="vi">Nhìn hình trên đèn, đoán ngày lễ.</p>'}</div></article>`; }, (f) => (f % 2 ? T[f >> 1][1] : "今天是什么节日？")); },
    grow(_, { add, K }) { const U = PCA_UNIT, T = U.grow; add("Cái sau hơn cái trước", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-grow"><p class="h">${K.rich(t[0])}</p><div>${[1, 2, 3].map((n) => `<span class="g${n}">${K.rich(t[2])}</span>`).join("")}</div><p class="a ${on ? "is-new" : ""}">${on ? K.rich(`${t[1]}比${t[1]}${t[2]}。`) : "？"}</p><p class="vi">${on ? t[3] : "Nói trọn câu bằng 一……比一……"}</p></article>`; }, (f) => (f % 2 ? U.growSay(T[f >> 1]) : "")); },
    clock(_, { add, K }) { const T = PCA_UNIT.clock; add("Khoảng mấy giờ?", T.length * 3, (f) => { const [h, m, a, b, vi] = T[Math.floor(f / 3)], on = f % 3; return `<article class="s-clock"><p class="dig">${h}:${String(m).padStart(2, "0")}</p><div><p class="${on ? "is-new" : ""}">${on ? K.rich(a) : "左右？"}</p><p class="${on > 1 ? "is-new" : ""}">${on > 1 ? K.rich(b) : "大约？"}</p><p class="vi">${on ? vi : "Nhìn đồng hồ, nói giờ khoảng chừng."}</p></div></article>`; }, (f) => (f % 3 ? T[Math.floor(f / 3)][1 + (f % 3)] : "")); },
    fest(_, { add, K }) { const T = PCA_UNIT.fest; add("Ngày lễ của bạn", T.length, (f) => `<article class="s-fest"><p class="vi">Nhóm ba bốn bạn, mỗi bạn kể một ngày lễ. Rồi kể lại ngày lễ của bạn mình.</p>${T.map((t, i) => `<div class="${i <= f ? "is-open" : ""}"><p>${i <= f ? K.rich(t[0]) : "？"}</p><i>${i <= f ? t[1] : ""}</i></div>`).join("")}</article>`, (f) => T[f][0]); },
  },
  flow: {
    1: ["cover", "plan", "warm", "words:act:1-3", "wall::4-11", "dialogue", "structure:1", "chain:1", "how"],
    2: ["cover", "words:reveal:1-3", "wall::4-8", "dialogue", "structure:1", "grow", "lamp"],
    3: ["cover", "wall::1-10", "passage", "structure:1", "clock"],
    4: ["cover", "words:listen:1-4", "wall::5-13", "passage", "structure:1", "fill", "look", "fest", "pair"],
    big: ["flash", "day:2-6", "cando", "end"],
  },
  end: "Về nhà viết về ngày lễ bạn thích nhất, ít nhất 140 chữ",
});
