/* HSK 1 Lesson 7 on the class screen, one class session. Each part runs its own way:
   warm-up  the book's six clocks: say the time, then check
   课文 1   words on a wall, the talk, how to say the time, 吧, agree on a time
   课文 2   a few words by listening, the talk with gaps, time before the verb, change the hour, 呢
   课文 3   words from pictures, the talk, 上 and 下, 十分钟后, roles
   练习     look at the clocks, blanks, the class activity: fill in three times and tell the group
   复习     match, six moments of a day, can-do */
PcaPresent.start({
  coverArt: ({ L, big }) => `<span class="c-clock">${PCA_UNIT.clock(...(big ? [20, 0] : L.clock))}</span>`, me: "liuming", endImage: "assets/img/hero.webp",
  badge: '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><circle class="o" cx="24" cy="24" r="21"/><path class="p" d="M14 25l7 7 13-14" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  covers: { 1: { zh: "现在几点？", title: "Hẹn giờ gặp Annie", say: "现在几点？" }, 2: { zh: "看电影吧！", title: "Chiều nay đi xem phim không?", say: "看电影吧！" }, 3: { zh: "六点半下班", title: "Tối nay mấy giờ về?", say: "六点半下班" }, 4: { zh: "我的一天", title: "Một ngày của mình", say: "我的一天" }, big: { zh: "晚上见！", title: "Sáu lúc trong một ngày", sub: "Ôn cả bài 7", say: "晚上见！" } },
  plan: { 1: [["几点？", "Xem giờ và hẹn gặp"], ["看电影", "Rủ đi xem phim, nói mình bận"], ["下班", "Mấy giờ tan làm, mấy phút nữa đi"], ["我的一天", "Kể một ngày của mình"]] },
  replies: [["你几点下课？", "我四点下课。"]],
  kinds: {
    /* the book's warm-up clocks: the class says the time, then it appears */
    clocks(_, { add, K, U }) { const C = PCA_UNIT.readClocks; C.forEach(([h, m, x]) => { const t = PCA_UNIT.pieces(h, m).join(""); add("Đọc đồng hồ", 2, (f) => `<article class="s-clocks">${PCA_UNIT.clock(h, m)}<div><h2>${f ? "Đọc lại cả lớp!" : "Mấy giờ rồi?"}</h2>${f ? `<p class="big">${K.rich(t)}</p><p class="dg-t">${h}:${String(m).padStart(2, "0")}</p>` : ""}</div></article>`, (f) => (f ? t : "")); }); },
    /* the activity table: students fill theirs on paper, the example opens on tap */
    day3(_, { add, K }) { const H = [["午饭", "ăn trưa"], ["休息", "nghỉ"], ["下课", "tan học"]], R = [["12:00", "我十二点吃午饭。"], ["13:00", "我下午一点休息。"], ["16:00", "我下午四点下课。"]];
      add("Lịch của mình", 4, (f) => `<article class="s-day3"><h2>Ghi giờ của mình ra giấy, rồi kể cho hai bạn trong nhóm</h2><table><tr>${H.map(([z, v]) => `<th>${K.rich(z)}${v}</th>`).join("")}</tr><tr>${R.map(([t]) => `<td>${t}</td>`).join("")}</tr><tr>${R.map(([, z], i) => `<td>${i < f ? K.rich(z) : ""}</td>`).join("")}</tr></table></article>`, (f) => (f ? R[f - 1][1] : "")); },
  },
  flow: {
    1: ["cover", "plan", "clocks", "wall", "dialogue", "structure:1", "structure:2", "build:2"],
    2: ["cover", "words:listen", "cloze", "structure:1", "chain", "structure:2"],
    3: ["cover", "wall", "dialogue", "structure:1", "structure:2", "roles", "write"],
    4: ["cover", "look", "fill", "day3"],
    big: ["match", "day:4-6", "cando", "end"],
  },
  end: "Ngày mai mấy giờ mình gặp nhỉ? Hẹn gặp lại ở bài 8!",
});
