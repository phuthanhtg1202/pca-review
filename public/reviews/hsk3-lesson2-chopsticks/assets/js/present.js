/* HSK 3 Lesson 2 on the class screen, one class session. Each part runs its own way:
   课文 1  the talk first, words by ear, both … and …, change the words
   课文 2  a wall of words, the talk, every dish is good, the rule, writing
   课文 3  the talk, words with pictures, order for each other, the rule, build
   课文 4  the diary as one page, a wall, blanks, pictures, ask a friend to eat
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "", me: "yixue", endImage: "assets/img/hero.webp", endSay: "请慢用！",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M3 16h42q0 26-21 28Q3 42 3 16z"/><path class="p" d="M24 38q-13-9 0-20 13 11 0 20z"/><path class="l" d="M10 10L44 2M12 14L46 8" stroke-width="3.500"/></svg>',
  covers: { 1: { zh: "又饿又渴！", title: "Gọi món", say: "又饿又渴！" }, 2: { zh: "哪个都好吃！", title: "Món nào cũng ngon", say: "哪个都好吃！" }, 3: { zh: "想吃什么就点什么！", title: "Gọi món trên điện thoại", say: "想吃什么就点什么！" }, 4: { zh: "妈妈做的饭！", title: "Cơm mẹ nấu", say: "妈妈做的饭！" }, big: { zh: "请慢用！", title: "Ôn cả bài", sub: "Ôn cả bài 2", say: "请慢用！" } },
  plan: { 1: [["又饿又渴！", "Nói hai điều cùng lúc"], ["哪个都好吃！", "Nói cái nào cũng vậy"], ["想吃什么就点什么", "Mời bạn chọn thoải mái"], ["妈妈做的饭", "Đọc nhật ký về bữa cơm nhà"]] },
  warm: { 1: [["assets/img/w-caidan.webp", "菜单", "thực đơn"], ["assets/img/w-yinliao.webp", "饮料", "đồ uống"], ["assets/img/w-dangao.webp", "蛋糕", "bánh ngọt"], ["assets/img/w-jii.webp", "鸡肉", "thịt gà"], ["assets/img/w-kuaizi.webp", "筷子", "đũa"], ["assets/img/w-wan.webp", "碗", "cái bát"]] },
  kinds: {
    both(_, { add, K }) { const U = PCA_UNIT, T = [1, 0, 5, 3]; add("Vừa … vừa …", T.length * 2, (f) => { const i = T[f >> 1], b = U.both(i); return `<article class="s-dish"><div class="pl">${U.plate(i)}</div><div><p class="z">${K.rich(f % 2 ? b.zh : "这个菜怎么样？")}</p><p class="v">${f % 2 ? b.vi : "Nhìn món ăn, khen hai điều cùng lúc"}</p></div></article>`; }, (f) => (f % 2 ? U.both(T[f >> 1]).zh : "这个菜怎么样？")); },
    want(_, { add, tap, K }) { const U = PCA_UNIT; let at = -1; const t = tap((i) => { at = +i; K.say(U.want(at).zh); redrawNow(); }); let redrawNow = () => { const b = document.querySelector(".s-want .bx"), z = document.querySelector(".s-want .z"), v = document.querySelector(".s-want .v"); if (!b) return; b.innerHTML = U.bowl(at); b.className = "bx is-new"; z.innerHTML = K.rich(U.want(at).zh); v.textContent = U.want(at).vi; };
      add("Gọi món cho nhau", 1, () => `<article class="s-want"><div><p class="z">${at < 0 ? K.rich("想吃什么就点什么！") : K.rich(U.want(at).zh)}</p><p class="v">${at < 0 ? "Một bạn nói món mình muốn, cả lớp gọi giúp" : U.want(at).vi}</p></div><div class="bx${at < 0 ? " is-empty" : ""}">${U.bowl(Math.max(0, at))}</div><div class="ds">${U.dishes.map((d, i) => `<button type="button"${t(i)}>${U.plate(i)}<b>${K.zh(d[0])}</b></button>`).join("")}</div></article>`, () => (at < 0 ? "想吃什么就点什么！" : U.want(at).zh)); },
  },
  flow: {
    1: ["cover", "plan", "warm", "dialogue", "words:listen", "structure:1", "both", "chain:1"],
    2: ["cover", "wall", "dialogue", "structure:1", "write"],
    3: ["cover", "dialogue", "words:reveal", "structure:1", "want", "build:1"],
    4: ["cover", "passage", "wall", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Tối nay thử hỏi cả nhà: 你们想吃什么？",
});
