/* YCT 1 (YCT标准教程 1), Lesson 1: 你好！  All content of the review page and the presentation. Source: book pages 1–4,
   test script and answers on pages 61–62. For children of about 6 to 10. The look is in page.js / page.css.
   Chinese is written plainly: the kit adds pinyin from `lexicon`, so every Chinese character used anywhere must be there. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  const NUM = [["一", "yī", "một", "nhất"], ["二", "èr", "hai", "nhị"], ["三", "sān", "ba", "tam"], ["四", "sì", "bốn", "tứ"], ["五", "wǔ", "năm", "ngũ"],
    ["六", "liù", "sáu", "lục"], ["七", "qī", "bảy", "thất"], ["八", "bā", "tám", "bát"], ["九", "jiǔ", "chín", "cửu"], ["十", "shí", "mười", "thập"]];
  const ID = ["yi", "er", "san", "si", "wu", "liu", "qi", "ba", "jiu", "shi"];
  /* the book's "Let's play": counting 1 to 10 on one hand, the Chinese way */
  const HAND = ["Giơ một ngón trỏ.", "Giơ ngón trỏ và ngón giữa.", "Giơ ngón giữa, ngón áp út và ngón út.", "Giơ bốn ngón, gập ngón cái.", "Xòe cả bàn tay.",
    "Giơ ngón cái và ngón út, như cái điện thoại.", "Chụm đầu ngón cái, ngón trỏ và ngón giữa.", "Giơ ngón cái và ngón trỏ, như chữ L.", "Cong ngón trỏ như cái móc câu.", "Nắm tay lại, hoặc bắt chéo hai ngón trỏ."];

  window.PCA_UNIT = {
    meta: {
      id: "yct1-lesson1-hello", course: "YCT 1", lesson: "Bài 1",
      title: "你好！", titlePy: "nǐ hǎo!", titleVi: "Xin chào!",
      hero: "你好", heroPy: "nǐ hǎo",
      line: "Mười quả bóng bay, mỗi quả một con số. Đếm từ 1 đến 10, chào bạn, chào cô và hát bài 你好.",
      about: "Đếm từ 1 đến 10 bằng lời và bằng một bàn tay, chào bạn, chào cô, nói tạm biệt và hát bài 你好. Có âm thanh, viết chữ, trò chơi và bản trình chiếu trên lớp. Màu đỏ bóng bay, vàng nắng và xanh trời.",
      theme: "#d2413b", navLabel: "Chùm bóng bay", startLabel: "Thả quả bóng số 1",
      home: "../../index.html",
    },
    design: {
      concept: "a party of ten number balloons: every number is a balloon the child can tap, hear and count",
      navigation: "a string of four balloons tied to one hand, then three small ones for review, games and homework",
      signature: "the balloon string: tap a balloon to hear its number, pop it, and count how many are left",
      fonts: ["Baloo 2", "LXGW WenKai GB", "Andika"],
      palette: ["#d2413b", "#7a1d22", "#fff3e0", "#ffc531", "#3b8fd9"],
      motifs: ["balloons and strings", "dotted confetti", "an open hand"],
    },
    hero: { image: img("hero"), focus: "50% 35%" },

    /* longest entry first wins */
    lexicon: {
      /* earlier lessons */ "准": "zhǔn", "不": "bù", "作": "zuò", "对": "duì", "同学们": "tóng xué men", "游": "yóu", "教": "jiào",
      "老师好": "lǎo shī hǎo", "老师再见": "lǎo shī zài jiàn", "你好吗": "nǐ hǎo ma", "我很好": "wǒ hěn hǎo", "数一数": "shǔ yi shǔ", "唱一唱": "chàng yi chàng",
      "你好": "nǐ hǎo", "老师": "lǎo shī", "再见": "zài jiàn", "男孩": "nán hái", "女孩": "nǚ hái", "同学": "tóng xué", "月月": "Yuè yue", "数字": "shù zì", "气球": "qì qiú",
      "复习": "fù xí", "游戏": "yóu xì", "作业": "zuò yè", "手": "shǒu", "我": "wǒ", "你": "nǐ", "好": "hǎo", "很": "hěn", "吗": "ma", "老": "lǎo", "师": "shī", "再": "zài", "见": "jiàn",
      "一": "yī", "二": "èr", "三": "sān", "四": "sì", "五": "wǔ", "六": "liù", "七": "qī", "八": "bā", "九": "jiǔ", "十": "shí",
      "男": "nán", "女": "nǚ", "子": "zǐ", "孩": "hái", "同": "tóng", "学": "xué", "月": "yuè", "数": "shù", "字": "zì", "气": "qì", "球": "qiú", "唱": "chàng",
    },

    cast: {
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: face("yueyue"), voice: "zh-CN-XiaoyiNeural" },
      boy: { zh: "男孩", vi: "bạn trai áo kẻ sọc", image: img("face-boy"), voice: "zh-CN-YunxiaNeural" },
      teacher: { zh: "老师", vi: "cô giáo", image: face("yct-teacher"), voice: "zh-CN-XiaoxiaoNeural" },
      girl: { zh: "女孩", vi: "bạn gái đeo ba lô", image: img("face-girl"), voice: "zh-CN-XiaoyiNeural" },
      classmate: { zh: "同学", vi: "bạn cùng lớp", image: img("face-classmate"), voice: "zh-CN-YunxiaNeural" },
    },

    hands: NUM.map(([z, p, v], i) => ({ n: i + 1, zh: z, py: p, vi: v, how: HAND[i], image: img(`h-${i + 1}`) })),

    lessons: [
      {
        id: "1", time: "1", zh: "数一数", tone: "yī èr sān sì wǔ liù qī bā jiǔ shí", title: "Đếm từ 1 đến 10", say: "一二三四五六七八九十",
        place: "Mười quả bóng bay, mỗi quả một con số. Đếm thật to, rồi đếm bằng một bàn tay như các bạn nhỏ Trung Quốc.",
        image: img("scene-1"), book: "Sách trang 1 và 3",
        words: NUM.map(([z, p, v, hv], i) => ({ zh: z, py: p, pos: "số", vi: `số ${i + 1}, ${v}`, en: ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"][i], hv, image: img(`n-${ID[i]}`),
          ex: [[z, `số ${i + 1}`]], ...(i === 0 ? { note: "Đếm một mình thì đọc yī, thanh 1 cao và ngang." } : i === 6 ? { note: "q đọc gần “ch” và bật hơi mạnh." } : i === 9 ? { note: "Đừng nhầm 十 shí (mười) với 四 sì (bốn)." } : {}) })),
        grammar: [
          { title: "Các số từ 1 đến 10", formula: ["一", "二", "三", "…", "十"], join: "→", image: img("scene-1"),
            vi: "Mỗi số là một chữ. Chạm vào chữ để nghe, rồi đếm theo.",
            table: [["1", "一", "6", "六"], ["2", "二", "7", "七"], ["3", "三", "8", "八"], ["4", "四", "9", "九"], ["5", "五", "10", "十"]],
            arrows: [
              { from: "四 sì", to: "十 shí", why: "Hai số dễ nhầm: 四 là bốn, lưỡi thẳng, giọng đi xuống; 十 là mười, cong lưỡi, giọng đi lên." },
              { from: "七 qī", to: "八 bā", why: "7 và 8 đều cao và ngang (thanh 1)." },
              { from: "九 jiǔ", to: "五 wǔ", why: "9 và 5 đều xuống thấp rồi lên (thanh 3)." },
            ],
            ex: [["一二三四五", "một, hai, ba, bốn, năm"], ["六七八九十", "sáu, bảy, tám, chín, mười"]] },
          { title: "Đếm bằng một bàn tay", formula: ["六", "七", "八", "九", "十"], image: img("h-6"),
            vi: "Người Trung Quốc đếm đến 10 chỉ bằng một bàn tay. Từ 1 đến 5 giống mình, từ 6 trở đi có kiểu riêng.",
            table: [["6", "六", "ngón cái và ngón út"], ["7", "七", "chụm ba đầu ngón"], ["8", "八", "ngón cái và ngón trỏ, như chữ L"], ["9", "九", "ngón trỏ cong như móc câu"], ["10", "十", "nắm tay hoặc bắt chéo hai ngón trỏ"]],
            arrows: [
              { from: "五", to: "六", why: "5 là xòe cả bàn tay. 6 chỉ giơ ngón cái và ngón út." },
              { from: "八", to: "九", why: "8 giống chữ L. Gập ngón trỏ lại thành cái móc là 9." },
              { from: "九", to: "十", why: "10 là nắm cả bàn tay, hoặc hai ngón trỏ bắt chéo thành chữ 十." },
            ],
            ex: [["六", "sáu"], ["十", "mười"]] },
        ],
        strokes: ["一", "二", "三", "十"],
      },
      {
        id: "2", time: "2", zh: "你好", tone: "nǐ hǎo", title: "Chào bạn, chào cô", say: "你好！",
        place: "Buổi sáng ở cổng trường, hai bạn nhỏ chào nhau. Vào lớp, một bạn chào cô giáo.",
        image: img("scene-2"), book: "Sách trang 1 và 2",
        dialogue: [
          ["boy", "你好！", "Chào bạn!"],
          ["yueyue", "你好！", "Chào bạn!"],
          ["classmate", "老师好！", "Em chào cô ạ!"],
          ["teacher", "你好！", "Chào em!"],
        ],
        words: [
          { zh: "你", py: "nǐ", pos: "đại từ", vi: "bạn (một người)", en: "you", hv: "nhĩ", image: img("w-ni"), ex: [["你好！", "Chào bạn!"]], note: "Chỉ tay về phía bạn khi nói 你." },
          { zh: "好", py: "hǎo", pos: "tính từ", vi: "tốt, khỏe, hay", en: "good", hv: "hảo", image: img("w-hao"), ex: [["你好！", "Chào bạn!"]], note: "Chữ 好 có 女 (con gái) và 子 (con trai)." },
          { zh: "老师", py: "lǎoshī", pos: "danh từ", vi: "thầy giáo, cô giáo", en: "teacher", hv: "lão sư", image: img("w-laoshi"), ex: [["老师好！", "Em chào thầy / cô ạ!"]], note: "老师 dùng cho cả thầy lẫn cô." },
          { zh: "你好", py: "nǐ hǎo", pos: "câu chào", vi: "xin chào, chào bạn", en: "hello", hv: "nhĩ hảo", image: img("w-nihao"), ex: [["你好！", "Chào bạn!"]], note: "Viết nǐ hǎo nhưng đọc ní hǎo." },
        ],
        grammar: [
          { title: "Chào ai thì gọi người đó trước 好", formula: ["người được chào", "好！"], image: img("w-laoshi"),
            vi: "Chào bạn thì nói 你好. Chào thầy cô thì đổi 你 thành 老师. 好 luôn đứng sau cùng.",
            arrows: [
              { from: "你好！", to: "老师好！", why: "Chào thầy cô: đổi 你 thành 老师." },
              { from: "好老师！", to: "老师好！", why: "好 đứng sau người được chào.", fix: true },
            ],
            ex: [["老师好！", "Em chào cô ạ!"], ["你好！", "Chào bạn!"]],
            build: [["老师", "thầy / cô"], ["好！", "tốt, khỏe"]], buildVi: "Em chào cô ạ!" },
          { title: "Hai thanh 3 đi liền nhau", formula: ["thanh 3 → 2", "thanh 3"], sound: ["nǐ, hǎo", "ní hǎo"], soundLabel: ["từng chữ", "đọc liền"],
            vi: "Khi hai thanh 3 đứng cạnh nhau, chữ đầu đọc thành thanh 2 (đi lên). Pinyin vẫn viết như cũ.",
            arrows: [{ from: "nǐ hǎo", to: "ní hǎo", why: "Viết nǐ, đọc ní: giọng đi lên trước, rồi xuống ở hǎo." }],
            ex: [["你好！", "Chào bạn!"]] },
        ],
        strokes: ["你", "好"],
      },
      {
        id: "3", time: "3", zh: "再见", tone: "zài jiàn", title: "Tạm biệt nhé!", say: "再见！",
        place: "Tan học rồi! Các bạn nhỏ vẫy tay chào nhau và chào cô giáo ra về.",
        image: img("scene-3"), book: "Sách trang 2, 3 và 4",
        dialogue: [
          ["girl", "再见！", "Tạm biệt!"],
          ["classmate", "再见！", "Tạm biệt!"],
          ["boy", "老师再见！", "Em chào cô ạ!"],
          ["teacher", "再见！", "Tạm biệt em!"],
        ],
        words: [
          { zh: "再见", py: "zàijiàn", pos: "câu chào", vi: "tạm biệt, hẹn gặp lại", en: "goodbye", hv: "tái kiến", image: img("w-zaijian"), ex: [["再见！", "Tạm biệt!"]], note: "再 là lại, 见 là gặp: hẹn gặp lại." },
          { zh: "老师再见", py: "lǎoshī zàijiàn", pos: "câu chào", vi: "em chào thầy / cô (lúc ra về)", en: "goodbye, teacher", hv: "lão sư tái kiến", image: img("w-laoshizaijian"), skip: true, ex: [["老师再见！", "Em chào cô ạ!"]] },
        ],
        grammar: [
          { title: "Người ta chào gì, mình đáp nấy", formula: ["你好！", "你好！"], join: "→", image: img("scene-3"),
            vi: "Bài nối câu trong sách: nghe câu chào nào thì đáp lại câu hợp với nó.",
            arrows: [
              { from: "你好！", to: "你好！", why: "Bạn chào 你好, mình chào lại 你好." },
              { from: "老师好！", to: "你好！", why: "Học sinh chào 老师好, cô đáp 你好." },
              { from: "再见！", to: "再见！", why: "Lúc chia tay, cả hai cùng nói 再见." },
            ],
            ex: [["你好！", "Chào bạn!"], ["再见！", "Tạm biệt!"]] },
          { title: "Lúc đến và lúc về", formula: ["老师", "好！ / 再见！"], image: img("w-laoshizaijian"),
            vi: "Gọi thầy cô trước, rồi mới chào. Đến lớp nói 老师好, ra về nói 老师再见.",
            arrows: [
              { from: "老师好！", to: "老师再见！", why: "Đến lớp: 老师好. Ra về: 老师再见." },
              { from: "你好！", to: "再见！", why: "Với bạn cũng vậy: gặp nhau 你好, chia tay 再见." },
            ],
            ex: [["老师再见！", "Em chào cô ạ!"]],
            build: [["老师", "thầy / cô"], ["再见！", "tạm biệt"]], buildVi: "Em chào cô ạ! (lúc ra về)" },
        ],
        /* Let's match, page 3 */
        match: [["你好。", "你好。", "Chào bạn. → Chào bạn."], ["老师好。", "你好。", "Em chào cô. → Chào em."], ["再见。", "再见。", "Tạm biệt. → Tạm biệt."]],
        strokes: ["再", "见"],
      },
      {
        id: "4", time: "4", zh: "唱一唱", tone: "nǐ hǎo ma", title: "Hát bài 你好", say: "你好吗？",
        place: "Cả lớp vừa hát vừa vẫy tay. Bài hát có thêm câu hỏi thăm 你好吗 và câu đáp 我很好.",
        image: img("scene-4"), book: "Sách trang 3 và 4",
        /* the song, line by line (shown and played like the HSK tongue twister) */
        twister: [
          { zh: "你好，你好，你好，你好。", vi: "Chào bạn, chào bạn, chào bạn, chào bạn.", image: img("song-1") },
          { zh: "你好吗？你好吗？", vi: "Bạn khỏe không? Bạn khỏe không?", image: img("song-2") },
          { zh: "我很好，再见。我很好，再见。", vi: "Tớ khỏe lắm, tạm biệt. Tớ khỏe lắm, tạm biệt.", image: img("song-3") },
          { zh: "再见，再见。", vi: "Tạm biệt, tạm biệt.", image: img("song-4") },
        ],
        words: [
          { zh: "你好吗", py: "nǐ hǎo ma", pos: "câu hỏi", vi: "bạn khỏe không?", en: "how are you?", hv: "nhĩ hảo ma", image: img("w-nihaoma"), ex: [["你好吗？", "Bạn khỏe không?"]], note: "吗 đọc nhẹ, đứng cuối câu hỏi." },
          { zh: "我很好", py: "wǒ hěn hǎo", pos: "câu đáp", vi: "tớ khỏe lắm, tớ rất khỏe", en: "I’m very well", hv: "ngã ngận hảo", image: img("w-wohenhao"), ex: [["我很好，再见。", "Tớ khỏe lắm, tạm biệt."]], note: "我 là tớ, 很 là rất, 好 là khỏe." },
        ],
        grammar: [
          { title: "Thêm 吗 là thành câu hỏi", formula: ["câu nói", "吗？"], image: img("w-nihaoma"),
            vi: "Đặt 吗 ở cuối câu là thành câu hỏi có hay không, giống “… không?” trong tiếng Việt.",
            arrows: [
              { from: "你好。", to: "你好吗？", why: "Thêm 吗: “Bạn khỏe không?”" },
              { from: "吗你好？", to: "你好吗？", why: "吗 luôn đứng ở cuối câu.", fix: true },
            ],
            ex: [["你好吗？", "Bạn khỏe không?"], ["我很好。", "Tớ khỏe lắm."]],
            build: [["你", "bạn"], ["好", "khỏe"], ["吗？", "không?"]], buildVi: "Bạn khỏe không?" },
          { title: "Ba thanh 3 liền nhau", formula: ["我", "很", "好"], sound: ["wǒ, hěn, hǎo", "wó hén hǎo"], soundLabel: ["từng chữ", "đọc liền"],
            vi: "我, 很, 好 đều là thanh 3. Đọc liền thì hai chữ đầu đi lên, chỉ chữ cuối giữ thanh 3.",
            arrows: [{ from: "wǒ hěn hǎo", to: "wó hén hǎo", why: "Đọc nhẹ nhàng, liền một hơi: wó hén hǎo." }],
            ex: [["我很好。", "Tớ khỏe lắm."]] },
        ],
        /* the book's test, page 4 (script and answers on pages 61–62), asked as true or false with one picture each */
        test: [
          { kind: "listen", say: "六", image: img("test-1"), a: "Sai", vi: "sáu", why: "Bạn nhỏ cầm số 9 (九), không phải số 6." },
          { kind: "listen", say: "你好。", image: img("test-2"), a: "Đúng", vi: "Chào bạn.", why: "Hai bạn đang vẫy tay chào nhau." },
          { kind: "listen", say: "老师再见。", image: img("test-3"), a: "Đúng", vi: "Em chào cô ạ.", why: "Bạn nhỏ vẫy tay chào cô giáo ra về." },
          { kind: "read", say: "七", image: img("test-4"), a: "Sai", vi: "bảy", why: "Chong chóng có 6 cánh: 六, không phải 七." },
          { kind: "read", say: "老师", image: img("test-5"), a: "Sai", vi: "cô giáo", why: "Đây là một bạn học sinh đeo cặp, không phải cô giáo." },
          { kind: "read", say: "再见", image: img("test-6"), a: "Đúng", vi: "tạm biệt", why: "Bạn nhỏ vẫy tay tạm biệt từ cửa sổ ô tô." },
        ],
        strokes: ["老", "师"],
      },
    ],

    /* the balloon walk in the review: what do you say? Each right answer ties one more balloon to the string. */
    walk: {
      intro: "Một ngày ở trường với chùm bóng bay. Mỗi lần nói đúng, buộc thêm một quả bóng vào chùm.",
      stops: [
        { time: "1", vi: "Gặp Nguyệt Nguyệt ở cổng trường.", a: "你好！", o: ["再见！", "老师好！"] },
        { time: "2", vi: "Cô giáo bước vào lớp. Chào cô.", a: "老师好！", o: ["好老师！", "你好吗？"] },
        { time: "3", vi: "Bạn hỏi 你好吗？ Đáp lại thế nào?", a: "我很好。", o: ["你好吗？", "老师好！"] },
        { time: "4", vi: "Cô hỏi có mấy quả bóng. Đếm được bảy quả.", a: "七", o: ["一", "十"] },
        { time: "5", vi: "Tan học. Chào cô rồi ra về.", a: "老师再见！", o: ["老师好！", "你好！"] },
        { time: "6", vi: "Bạn cùng lớp vẫy tay. Chào bạn trước khi về nhà.", a: "再见！", o: ["你好！", "你好吗？"] },
      ],
      got: "Đúng rồi, thêm một quả bóng!",
      all: "Đủ sáu quả bóng bay. Giỏi quá!",
      some: "Được {n} quả bóng. Đi lại một vòng để đủ sáu quả nhé.",
    },

    cando: [
      ["Đếm từ 1 đến 10 bằng tiếng Trung.", "一二三四五六七八九十"],
      ["Đếm từ 1 đến 10 bằng một bàn tay.", "六"],
      ["Chào bạn và chào cô.", "老师好！"],
      ["Nói tạm biệt.", "老师再见！"],
      ["Hỏi bạn có khỏe không và đáp lại.", "你好吗？"],
    ],

    toneGame: ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "你", "好"],

    /* mode: mc (choose), listen (hear `say`, choose), tone (hear `say`, choose the pinyin), tf, order (tiles) */
    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Số 3 viết bằng chữ Hán thế nào?", a: "三", o: ["二", "十"] },
      { id: "q2", l: 1, mode: "listen", say: "八", q: "Nghe và chọn số đúng.", a: "八", o: ["六", "九"] },
      { id: "q3", l: 1, mode: "tone", say: "七", q: "Nghe và chọn pinyin đúng.", a: "qī", o: ["qí", "qì"] },
      { id: "q4", l: 1, mode: "tone", say: "十", q: "Nghe và chọn pinyin đúng.", a: "shí", o: ["sì", "shì"], why: "十 là shí, cong lưỡi, giọng đi lên. 四 sì là số bốn." },
      { id: "q5", l: 1, mode: "tf", q: "Số 10 trong tiếng Trung là 十.", a: "Đúng" },
      { id: "q6", l: 1, mode: "mc", q: "Giơ ngón cái và ngón út là số mấy?", a: "六", o: ["八", "九"], why: "Ngón cái và ngón út là 6." },
      { id: "q7", l: 1, mode: "order", q: "Đếm từ 1 đến 4.", a: ["一", "二", "三", "四"] },

      { id: "q8", l: 2, mode: "mc", q: "Chào cô giáo thế nào cho đúng?", a: "老师好！", o: ["好老师！", "再见！"], why: "Gọi cô trước, 好 đứng sau." },
      { id: "q9", l: 2, mode: "listen", say: "你好！", q: "Nghe và chọn câu đúng.", a: "你好！", o: ["再见！", "老师好！"] },
      { id: "q10", l: 2, mode: "tone", say: "老师", q: "Nghe và chọn pinyin đúng.", a: "lǎoshī", o: ["láoshì", "lǎoshì"] },
      { id: "q11", l: 2, mode: "tf", q: "你好 viết là nǐ hǎo nhưng đọc là ní hǎo.", a: "Đúng", why: "Hai thanh 3 đi liền, chữ đầu đọc thành thanh 2." },
      { id: "q12", l: 2, mode: "mc", q: "老师 nghĩa là gì?", a: "thầy giáo, cô giáo", o: ["bạn cùng lớp", "tạm biệt"] },
      { id: "q13", l: 2, mode: "order", q: "Em chào cô ạ!", a: ["老师", "好！"] },

      { id: "q14", l: 3, mode: "mc", q: "Bạn nói 再见！ Mình đáp gì?", a: "再见！", o: ["你好！", "老师好！"] },
      { id: "q15", l: 3, mode: "listen", say: "老师再见！", q: "Nghe và chọn câu đúng.", a: "老师再见！", o: ["老师好！", "你好！"] },
      { id: "q16", l: 3, mode: "tone", say: "再见", q: "Nghe và chọn pinyin đúng.", a: "zàijiàn", o: ["záijiǎn", "zāijiān"] },
      { id: "q17", l: 3, mode: "tf", q: "Buổi sáng gặp bạn ở cổng trường thì nói 再见.", a: "Sai", why: "Gặp nhau thì nói 你好. 再见 là lúc chia tay." },
      { id: "q18", l: 3, mode: "mc", q: "Học sinh nói 老师好！ Cô giáo đáp thế nào?", a: "你好！", o: ["再见！", "老师好！"] },
      { id: "q19", l: 3, mode: "order", q: "Em chào cô ạ! (lúc ra về)", a: ["老师", "再见！"] },

      { id: "q20", l: 4, mode: "mc", q: "Thêm chữ nào vào cuối 你好 để hỏi “Bạn khỏe không?”", a: "吗", o: ["好", "我"] },
      { id: "q21", l: 4, mode: "listen", say: "你好吗？", q: "Nghe và chọn câu đúng.", a: "你好吗？", o: ["你好！", "我很好。"] },
      { id: "q22", l: 4, mode: "mc", q: "Bạn hỏi 你好吗？ Đáp thế nào?", a: "我很好。", o: ["你好吗？", "老师好！"] },
      { id: "q23", l: 4, mode: "tf", q: "我很好 nghĩa là “Tớ khỏe lắm”.", a: "Đúng" },
      { id: "q24", l: 4, mode: "order", q: "Tớ khỏe lắm, tạm biệt.", a: ["我", "很", "好，", "再见。"] },
    ],
  };
})();
