/* HSK 3 Lesson 3 on the class screen, one class session. Each part runs its own way:
   课文 1  a wall of words, the talk, 挺 ... 的, change the word, writing
   课文 2  the talk first, words by ear, dead tired, say it stronger
   课文 3  words with pictures, the talk, 就 or 才, the truck on the road, build
   课文 4  two plans as one page, a wall, blanks, pictures, ask about a home
   复习    a quick look, situations, can-do */
PcaPresent.start({
  coverArt: () => "<i></i><i></i>", me: "liuming", endImage: "assets/img/hero.webp", endSay: "搬家了！",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><path class="o" d="M4 16h32v28H4z"/><path class="l" d="M4 16l8-10h32l-8 10z"/><path class="d" d="M36 16l8-10v28l-8 10z"/><path class="p" d="M16 16h8v11h-8z"/></svg>',
  covers: { 1: { zh: "环境挺好的！", title: "Tìm nhà mới", say: "环境挺好的！" }, 2: { zh: "忙坏了！", title: "Nhà mới chưa xong", say: "忙坏了！" }, 3: { zh: "几分钟就到！", title: "Đi làm thẻ", say: "几分钟就到！" }, 4: { zh: "什么时候搬家？", title: "Tuần này hay tháng sau?", say: "什么时候搬家？" }, big: { zh: "搬家了！", title: "Ôn cả bài", sub: "Ôn cả bài 3", say: "搬家了！" } },
  plan: { 1: [["环境挺好的", "Khen một nơi khá tốt"], ["忙坏了", "Nói bận, mệt muốn chết"], ["几分钟就到", "Nói sớm với 就, muộn với 才"], ["什么时候搬家？", "Nghe hai kế hoạch khác nhau"]] },
  warm: { 1: [["assets/img/w-weishengjian.webp", "卫生间", "nhà vệ sinh"], ["assets/img/w-kongtiao.webp", "空调", "điều hòa"], ["assets/img/w-bingxiang.webp", "冰箱", "tủ lạnh"], ["assets/img/w-xiyiji.webp", "洗衣机", "máy giặt"], ["assets/img/w-deng.webp", "灯", "đèn"], ["assets/img/w-huayuan.webp", "花园", "vườn hoa"]] },
  kinds: {
    very(_, { add, K }) { const T = [["我很忙。", "我忙坏了！", "w-guan", "Tôi bận muốn chết!"], ["我很渴。", "我渴坏了！", "w-kongtiao", "Tôi khát muốn chết!"], ["大家很累。", "大家累坏了！", "w-ban2", "Mọi người mệt lử!"]]; add("Nói mạnh hơn", T.length * 2, (f) => { const t = T[f >> 1], on = f % 2; return `<article class="s-very${on ? " is-on" : ""}"><p class="a">${K.rich(t[0])}</p><p class="b">${on ? K.rich(t[1]) : "？"}</p><p class="v">${on ? t[3] : "Đổi câu này sang ……坏了"}</p></article>`; }, (f) => T[f >> 1][f % 2]); },
    road(_, { add, tap, K }) { const U = PCA_UNIT; let at = 2; const put = () => { const w = U.when(at), q = (s) => document.querySelector(".s-road " + s); if (!q(".z")) return; q(".z").innerHTML = K.rich(w.zh); q(".v").textContent = w.vi; q(".t").innerHTML = U.truck(at); q(".t").style.setProperty("--i", at); q(".t").classList.add("is-go"); document.querySelectorAll(".s-road .d button").forEach((b, i) => b.setAttribute("aria-pressed", i === at)); };
      const t = tap((i) => { at = +i; K.say(U.when(at).zh); put(); });
      add("Bao giờ chuyển nhà?", 1, () => `<article class="s-road"><div class="top"><p class="q">${K.rich("你们什么时候搬家？")}</p><p class="z">${K.rich(U.when(at).zh)}</p><p class="v">${U.when(at).vi}</p></div><div class="r"><div class="h">${U.home}</div><div class="t" style="--i:${at}">${U.truck(at)}</div></div><div class="d">${U.days.map((d, i) => `<button type="button" aria-pressed="${i === at}"${t(i)}><b>${K.zh(d[0])}</b></button>`).join("")}</div></article>`, () => "你们什么时候搬家？"); },
  },
  flow: {
    1: ["cover", "plan", "warm", "wall", "dialogue", "structure:1", "chain:1"],
    2: ["cover", "dialogue", "words:listen", "structure:1", "very"],
    3: ["cover", "words:reveal", "dialogue", "structure:1", "road", "build:1", "write"],
    4: ["cover", "passage", "wall", "fill", "look", "pair"],
    big: ["flash", "day:3-6", "cando", "end"],
  },
  end: "Về nhà kể xem mỗi phòng có gì: 灯、空调、冰箱……",
});
