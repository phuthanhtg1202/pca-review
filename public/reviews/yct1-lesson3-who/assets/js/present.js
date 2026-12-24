/* YCT 1 Lesson 3 on the class screen, one class session for children (about 50 slides). Each room runs its own way:
   Phòng 1   pictures come out of a blur (他, 是, 谁, 她), the talk, 谁 in place of the name, 他 or 她, write 他是谁
   Phòng 2   hear each word first, the talk, 哪国人, change the country, country + 人, two museum stops, roles
   Hát       the song 找朋友 line by line and all together, act the words out, change the name, look and say, the guessing game
   Truyện    the mini story, all its words on one wall, 呢 and 都, roles, two questions
   复习       match, three museum stops, can-do photos
   `song` is this lesson's own slide kind: the twister slides, worded as a song. */
PcaPresent.start({
  covers: {
    1: { zh: "他是谁？", title: "Ai đứng trên bục đỏ kia?" },
    2: { zh: "哪国人？", title: "Chú ấy đến từ nước nào?", say: "成龙是哪国人？" },
    3: { zh: "找朋友", title: "Vỗ tay, hát và tìm bạn!", say: "找呀找呀找朋友，" },
    4: { zh: "茄子！", title: "Chụp ảnh thì nói gì nhỉ?", say: "一、二、三，茄子！" },
    big: { zh: "他是谁？", tone: "tā shì shéi", title: "Đi lại cả bảo tàng tượng sáp", sub: "Ôn cả bài 3", say: "他是谁？" },
  },
  plan: { 1: [["他是谁", "Hỏi: người này là ai?"], ["哪国人", "Hỏi: người nước nào?"], ["找朋友", "Hát bài Tìm bạn"], ["小故事", "Truyện ở bảo tàng tượng sáp"]] },
  names: { 3: [["Tên bạn", "越南人，你是我的好朋友。", "…, người Việt Nam, cậu là bạn tốt của tớ!"], ["", "他是谁？她是谁？", "Cậu ấy là ai? Cô ấy là ai?"], ["", "他是哪国人？", "Cậu ấy là người nước nào?"], ["", "他是越南人。", "Cậu ấy là người Việt Nam."]] },
  namesTitle: "Hát và hỏi về bạn bên cạnh, dùng tên thật",
  me: "yueyue", mapTitle: "Một vòng bảo tàng", teams: ["Đội Đỏ", "Đội Vàng"],
  endImage: "assets/img/guide.webp", endSay: "再见！",
  kinds: {
    song(a, { add, tap, ch, K }) {
      const T = ch.L.twister, line = (t) => `<p class="tw${t.zh.length > 5 ? " is-long" : ""}">${K.zh(t.zh)}</p>`;
      T.forEach((t, i) => add(`Câu hát ${i + 1}`, 2, (f) => `<article class="duo s-tw"><figure class="pic"><img src="${t.image}" alt=""></figure><div class="txt">${K.toneLine(K.pinyinOf(t.zh), { w: 150, h: 120, cls: "light" })}${line(t)}
        <button type="button" class="p-hear" data-say="${K.esc(t.zh)}"><span>Nghe</span></button>${f ? `<div class="is-new"><p class="w-vi">${K.esc(t.vi)}</p></div>` : ""}</div></article>`, () => t.zh));
      const sing = tap((m) => K.say(T.map((t) => [t.zh]), { slow: m === "slow", each: (i) => document.querySelectorAll(".tw-all li").forEach((l, j) => l.classList.toggle("is-on", i === j)) }));
      add("Cả bài hát", 1, () => `<article class="s-twall"><ol class="tw-all">${T.map((t) => `<li>${line(t)}<p class="vi">${K.esc(t.vi)}</p></li>`).join("")}</ol>
        <div class="row"><button type="button" class="p-btn"${sing("slow")}>Hát chậm</button><button type="button" class="p-btn"${sing("")}>Hát và vỗ tay</button></div></article>`);
    },
  },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "write"],
    2: ["cover", "words:listen", "dialogue", "structure:1", "chain", "structure:2", "day:2-4", "roles"],
    3: ["cover", "song", "words:act", "structure:1", "look", "names"],
    4: ["cover", "dialogue", "wall", "structure:1", "structure:2", "roles", "quiz:2"],
    big: ["match", "day:0-1", "day:4-6", "cando", "end"],
  },
  end: "Album bảo tàng đã đầy ảnh. Hẹn gặp lại ở bài 4!",
});
