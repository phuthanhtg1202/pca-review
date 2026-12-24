/* YCT 1 (YCT标准教程 1), Lesson 2: 你叫什么？ All content of the review page and the presentation. Source: book pages 5–8,
   test scripts and answers on pages 61–62. For children of about 6 to 10. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "yct1-lesson2-name", course: "YCT 1", lesson: "Bài 2",
      title: "你叫什么？", titlePy: "nǐ jiào shénme", titleVi: "Bạn tên là gì?",
      hero: "你叫什么？", heroPy: "nǐ jiào shén me", line: "Một chiếc đĩa bay hạ xuống khu vườn. Bạn nhỏ ngoài hành tinh muốn biết tên của bạn!",
      about: "Hỏi tên, nói tên mình, hỏi có quen ai không, và tự chọn cho mình một tên tiếng Trung. Trang làm theo một đêm có đĩa bay: mỗi phần là một ngôi sao, có âm thanh, viết chữ, trò chơi và bản trình chiếu. Màu tím đêm, xanh bạc hà và vàng sao.",
      theme: "#5b3cc4", navLabel: "Các ngôi sao", startLabel: "Bắt đầu bay",
      home: "../../index.html",
    },
    design: { concept: "a flying saucer lands in Yueyue's garden at dusk; the landing is the saucer's light beam with the question 你叫什么？ and the learner's own Chinese name card", navigation: "a row of stars across a night sky; the open one lights up yellow", signature: "the Chinese name card the child makes from the book's names", fonts: ["Grandstander", "LXGW WenKai GB", "Andika"], palette: ["#5b3cc4", "#241a5c", "#ece7ff", "#7fe0c4", "#ffd23f", "#ff8fb1"] },
    hero: { image: img("hero"), focus: "50% 40%" },

    lexicon: {
      /* earlier lessons */ "准": "zhǔn", "片": "piàn", "亮": "liàng", "同学": "tóng xué", "老": "lǎo", "师": "shī", "再": "zài", "见": "jiàn", "复习": "fù xí", "男": "nán", "中": "zhōng", "了": "le", "字": "zì", "同学们": "tóng xué men", "名": "míng", "教": "jiào", "孩": "hái",
      "什么": "shén me", "认识": "rèn shi", "高兴": "gāo xìng", "不认识": "bú rèn shi", "很好": "hěn hǎo", "你好": "nǐ hǎo", "再见": "zài jiàn", "老师": "lǎo shī", "对不对": "duì bu duì", "男孩": "nán hái", "们": "men", "名字": "míng zi", "中文": "Zhōng wén",
      "星星": "Xīng xing", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "伟强": "Wěi qiáng",
      "我": "wǒ", "你": "nǐ", "她": "tā", "叫": "jiào", "很": "hěn", "吗": "ma", "不": "bù", "好": "hǎo", "高": "gāo", "兴": "xìng", "认": "rèn", "识": "shi", "什": "shén", "么": "me",
      "李": "Lǐ", "王": "Wáng", "张": "Zhāng", "刘": "Liú",
      "强": "qiáng", "伟": "wěi", "龙": "lóng", "勇": "yǒng", "峰": "fēng", "海": "hǎi",
      "美": "měi", "娟": "juān", "月": "yuè", "芳": "fāng", "静": "jìng", "文": "wén",
      "星": "xīng", "女": "nǚ", "对": "duì", "读": "dú", "一": "yī", "玩": "wán", "练": "liàn", "复": "fù", "习": "xí", "游": "yóu", "戏": "xì", "作": "zuò", "业": "yè",
    },

    cast: {
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: face("xingxing"), voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: face("yueyue"), voice: "zh-CN-XiaoyiNeural" },
      boy: { zh: "男孩", vi: "bạn trai áo kẻ sọc", image: img("face-boy"), voice: "zh-CN-YunxiaNeural" },
      lifang: { zh: "李芳", vi: "Lý Phương", image: img("face-lifang"), voice: "zh-CN-XiaoyiNeural" },
      weiqiang: { zh: "张伟强", vi: "Trương Vĩ Cường", image: img("face-weiqiang"), voice: "zh-CN-YunxiaNeural" },
    },

    lessons: [
      {
        id: "1", time: "读一读 1", zh: "你叫什么", tone: "nǐ jiào shén me", title: "Đĩa bay hạ cánh!", say: "你叫什么？",
        place: "Buổi tối, một chiếc đĩa bay đáp xuống vườn nhà Nguyệt Nguyệt. Bạn nhỏ ngoài hành tinh bước ra chào.", image: img("scene-1"), book: "Sách trang 5 và 6",
        dialogue: [
          ["xingxing", "你好！我叫星星，你叫什么？", "Chào bạn! Tớ tên là Tinh Tinh, bạn tên là gì?"],
          ["yueyue", "我叫月月。", "Tớ tên là Nguyệt Nguyệt."],
          ["xingxing", "认识你很高兴！", "Quen bạn tớ vui lắm!"],
        ],
        words: [
          { zh: "我", py: "wǒ", pos: "đại từ", vi: "tớ, mình, tôi", en: "I; me", hv: "ngã", image: img("w-wo"), ex: [["我叫星星。", "Tớ tên là Tinh Tinh."]], note: "Chỉ vào mình khi nói 我." },
          { zh: "叫", py: "jiào", pos: "động từ", vi: "tên là, gọi là", en: "to be called", hv: "khiếu", image: img("w-jiao"), ex: [["我叫月月。", "Tớ tên là Nguyệt Nguyệt."]] },
          { zh: "什么", py: "shénme", pos: "đại từ", vi: "gì, cái gì", en: "what", hv: "thập ma", image: img("w-shenme"), ex: [["你叫什么？", "Bạn tên là gì?"]], note: "Chữ 么 đọc nhẹ." },
          { zh: "认识", py: "rènshi", pos: "động từ", vi: "quen, biết (một người)", en: "to know", hv: "nhận thức", image: img("w-renshi"), ex: [["认识你很高兴！", "Quen bạn tớ vui lắm!"]], note: "Chữ 识 đọc nhẹ." },
          { zh: "很", py: "hěn", pos: "phó từ", vi: "rất", en: "very", hv: "ngận", image: img("w-hen"), ex: [["很好！", "Rất tốt!"]] },
          { zh: "高兴", py: "gāoxìng", pos: "tính từ", vi: "vui", en: "glad", hv: "cao hứng", image: img("w-gaoxing"), ex: [["我很高兴。", "Tớ rất vui."]] },
        ],
        grammar: [
          { title: "Nói tên mình: 我叫…", formula: ["我", "叫", "tên"], image: img("scene-1"),
            vi: "Giống tiếng Việt: “tớ” rồi “tên là”, rồi đến tên. Đổi tên ở cuối là có câu mới.",
            arrows: [
              { from: "我月月叫。", to: "我叫月月。", why: "叫 đứng ngay sau 我, tên đứng cuối.", fix: true },
              { from: "我叫月月。", to: "我叫星星。", why: "Đổi tên ở cuối câu." },
            ],
            ex: [["我叫星星。", "Tớ tên là Tinh Tinh."]],
            build: [["我", "tớ"], ["叫", "tên là"], ["月月。", "Nguyệt Nguyệt"]], buildVi: "Tớ tên là Nguyệt Nguyệt." },
          { title: "Hỏi tên: 你叫什么？", formula: ["你", "叫", "什么？"], image: img("w-shenme"),
            vi: "Câu hỏi giữ nguyên thứ tự của câu trả lời. Chỗ của cái tên thì đặt 什么 vào.",
            arrows: [
              { from: "我叫月月。", to: "你叫什么？", why: "我 thành 你, tên thành 什么." },
              { from: "什么你叫？", to: "你叫什么？", why: "什么 không chạy lên đầu câu.", fix: true },
            ],
            ex: [["你好！你叫什么？", "Chào bạn! Bạn tên là gì?"]],
            build: [["你", "bạn"], ["叫", "tên là"], ["什么？", "gì"]], buildVi: "Bạn tên là gì?" },
          { title: "很 + vui: rất vui", formula: ["很", "高兴"], image: img("w-gaoxing"),
            vi: "很 là “rất”, đứng ngay trước 高兴.",
            arrows: [
              { from: "高兴", to: "很高兴", why: "Thêm 很 vào trước: rất vui." },
              { from: "高兴很", to: "很高兴", why: "很 đứng trước, không đứng sau.", fix: true },
              { from: "很高兴", to: "认识你很高兴！", why: "Câu Tinh Tinh nói khi có bạn mới." },
            ],
            ex: [["认识你很高兴！", "Quen bạn tớ vui lắm!"]] },
        ],
        chain: { frame: "我叫___。", vi: "Đóng vai từng bạn, nói tên.", title: "Tớ là ai?", items: [["星星", "Tớ tên là Tinh Tinh.", face("xingxing")], ["月月", "Tớ tên là Nguyệt Nguyệt.", face("yueyue")], ["李芳", "Tớ tên là Lý Phương.", img("face-lifang")], ["张伟强", "Tớ tên là Trương Vĩ Cường.", img("face-weiqiang")]] },
        strokes: ["我", "叫"],
      },
      {
        id: "2", time: "读一读 2", zh: "你认识她吗", tone: "nǐ rèn shi tā ma", title: "Bạn có quen bạn ấy không?", say: "你认识她吗？",
        place: "Ở cửa nhà Nguyệt Nguyệt, một bạn trai chỉ ra vườn: có một cô bé ngoài hành tinh đang đứng đó!", image: img("scene-2"), book: "Sách trang 6",
        dialogue: [
          ["boy", "你认识她吗？", "Bạn có quen bạn ấy không?"],
          ["yueyue", "不认识。", "Không quen."],
        ],
        words: [
          { zh: "她", py: "tā", pos: "đại từ", vi: "bạn ấy, cô ấy (con gái)", en: "she; her", hv: "tha", image: img("w-ta"), ex: [["认识她。", "Quen bạn ấy."]], note: "Bên trái chữ 她 là chữ 女: con gái." },
          { zh: "吗", py: "ma", pos: "trợ từ", vi: "…không? (đặt cuối câu để hỏi)", en: "question word", hv: "ma", image: img("w-ma"), ex: [["你认识她吗？", "Bạn có quen bạn ấy không?"]], note: "Đọc nhẹ và ngắn." },
          { zh: "不", py: "bù", pos: "phó từ", vi: "không", en: "no; not", hv: "bất", image: img("w-bu"), ex: [["不认识。", "Không quen."]], note: "Trước thanh 4, 不 đọc thành bú: bú rènshi." },
        ],
        grammar: [
          { title: "Thêm 吗 vào cuối là thành câu hỏi", formula: ["câu", "吗？"], image: img("w-ma"),
            vi: "Giống “… không?” trong tiếng Việt. Câu giữ nguyên, chỉ thêm 吗 ở cuối.",
            arrows: [
              { from: "你认识她。", to: "你认识她吗？", why: "Thêm 吗 là thành câu hỏi." },
              { from: "你好。", to: "你好吗？", why: "Câu này có trong bài hát ở bài 1." },
              { from: "吗你认识她？", to: "你认识她吗？", why: "吗 luôn đứng cuối câu.", fix: true },
            ],
            ex: [["你认识她吗？", "Bạn có quen bạn ấy không?"]],
            build: [["你", "bạn"], ["认识", "quen"], ["她", "bạn ấy"], ["吗？", "không?"]], buildVi: "Bạn có quen bạn ấy không?" },
          { title: "不 đứng trước để nói “không”", formula: ["不", "认识"], image: img("scene-2"),
            vi: "Đặt 不 ngay trước 认识 hay 高兴. Trả lời ngắn cũng được: 不认识。",
            arrows: [
              { from: "认识", to: "不认识", why: "Thêm 不 vào trước. Đọc là bú rènshi." },
              { from: "我认识她。", to: "我不认识她。", why: "不 đứng sau 我, trước 认识." },
              { from: "她高兴。", to: "她不高兴。", why: "Với 高兴 cũng vậy." },
            ],
            ex: [["我不认识她。", "Tớ không quen bạn ấy."]] },
        ],
        strokes: ["不", "她"],
      },
      {
        id: "3", time: "玩一玩", zh: "中文名字", tone: "Zhōng wén míng zi", title: "Đặt cho mình một tên tiếng Trung", say: "我叫李芳。",
        place: "Trong lớp, các bạn tự đặt tên tiếng Trung, làm thẻ tên và đổi thẻ cho nhau.", image: img("scene-3"), book: "Sách trang 7",
        dialogue: [
          ["lifang", "你好！我叫李芳，你叫什么？", "Chào bạn! Tớ tên là Lý Phương, bạn tên là gì?"],
          ["weiqiang", "你好！我叫张伟强。认识你很高兴。", "Chào bạn! Tớ tên là Trương Vĩ Cường. Quen bạn tớ vui lắm."],
        ],
        words: [],
        grammar: [
          { title: "Tên người Trung Quốc: họ trước, tên sau", formula: ["họ", "tên"], image: img("scene-3"),
            vi: "Giống tên người Việt: họ đứng đầu. Họ thường có một chữ, tên có một hoặc hai chữ.",
            arrows: [
              { from: "芳李", to: "李芳", why: "Họ 李 (Lý) trước, tên 芳 (Phương) sau.", fix: true },
              { from: "张", to: "张伟强", why: "Họ 张 (Trương), tên có hai chữ: 伟强." },
              { from: "李芳", to: "我叫李芳。", why: "Có tên rồi thì giới thiệu nào!" },
            ],
            ex: [["我叫张伟强。", "Tớ tên là Trương Vĩ Cường."]] },
        ],
        strokes: ["王", "月"],
      },
      {
        id: "4", time: "练一练", zh: "对不对", tone: "duì bu duì", title: "Đúng hay sai?", say: "对不对？",
        place: "Làm lại phần nối câu và bài kiểm tra trong sách, rồi luyện mấy âm khó của bài.", image: img("scene-4"), book: "Sách trang 7 và 8",
        words: [], grammar: [],
        match: [["你好。", "你好。", "Chào bạn."], ["你叫什么？", "我叫月月。", "Tớ tên là Nguyệt Nguyệt."], ["你认识她吗？", "不认识。", "Không quen."]],
        test: [
          { kind: "listen", say: "她不高兴。", image: img("test-1"), a: "Sai", vi: "Bạn ấy không vui.", why: "Cô gái trong ảnh đang cười rất tươi." },
          { kind: "listen", say: "我不认识她。", image: img("test-2"), a: "Sai", vi: "Tớ không quen bạn ấy.", why: "Hai mẹ con thì quen nhau chứ!" },
          { kind: "listen", say: "认识你很高兴。", image: img("test-3"), a: "Đúng", vi: "Quen bạn tôi rất vui.", why: "Hai người đang bắt tay, cười vui." },
          { kind: "read", say: "她", image: img("test-4"), a: "Đúng", vi: "bạn ấy (con gái)", why: "Trong ảnh là một bạn gái." },
          { kind: "read", say: "很好", image: img("test-5"), a: "Đúng", vi: "rất tốt", why: "Bạn trai giơ ngón cái: rất tốt!" },
          { kind: "read", say: "高兴", image: img("test-6"), a: "Sai", vi: "vui", why: "Bạn trai đang chống cằm, chán lắm, không vui." },
        ],
        tricky: [
          ["x", "Xīngxing, gāoxìng", "Như “x” tiếng Việt nhưng kéo hai khóe miệng sang bên, như đang cười.", "星星"],
          ["j", "jiào", "Gần “ch” tiếng Việt, môi dẹt, không bật hơi.", "叫"],
          ["q", "Wěiqiáng", "Giống j nhưng bật hơi mạnh: để tờ giấy trước miệng thì giấy bay.", "伟强"],
          ["r", "rènshi", "Cong lưỡi lên, không đọc thành “d” hay “gi”.", "认识"],
          ["sh", "shénme, rènshi", "Cong lưỡi, gần “s” của miền Nam.", "什么"],
          ["zh", "Zhāng", "Cong lưỡi, gần “tr”, không bật hơi.", "张"],
        ],
        strokes: [],
      },
    ],

    /* the names on page 7 of the book: family names, then given names for boys and girls */
    names: {
      family: [["李", "Lý"], ["王", "Vương"], ["张", "Trương"], ["刘", "Lưu"]],
      boy: [["强", "mạnh mẽ"], ["伟", "vĩ đại"], ["龙", "rồng"], ["勇", "dũng cảm"], ["峰", "đỉnh núi"], ["海", "biển"]],
      girl: [["美", "đẹp"], ["娟", "dịu dàng"], ["月", "mặt trăng"], ["芳", "thơm"], ["静", "yên tĩnh"], ["文", "văn hay chữ tốt"]],
    },

    walk: {
      intro: "Đóng vai Nguyệt Nguyệt, bay một vòng cùng đĩa bay của Tinh Tinh. Mỗi câu đúng được thắp một ngôi sao.",
      got: "Đúng rồi, một ngôi sao sáng lên!",
      stops: [
        { time: "Tinh Tinh", vi: "Tinh Tinh hỏi: 你叫什么？ Nguyệt Nguyệt đáp thế nào?", a: "我叫月月。", o: ["我叫什么？", "你叫月月。"] },
        { time: "Bạn mới", vi: "Nguyệt Nguyệt muốn biết tên bạn mới. Hỏi thế nào?", a: "你叫什么？", o: ["什么你叫？", "我叫什么？"] },
        { time: "Khu vườn", vi: "Biết tên nhau rồi. Nói gì cho thân thiện?", a: "认识你很高兴！", o: ["不认识。", "你认识她吗？"] },
        { time: "Cửa nhà", vi: "Bạn trai hỏi: 你认识她吗？ Nguyệt Nguyệt chưa gặp cô bé ấy bao giờ.", a: "不认识。", o: ["认识你很高兴！", "我叫月月。"] },
        { time: "Lớp học", vi: "Hỏi bạn cùng bàn xem có quen cô bé kia không.", a: "你认识她吗？", o: ["吗你认识她？", "你认识她。"] },
        { time: "Thẻ tên", vi: "Bạn 李芳 đưa thẻ tên và hỏi tên mình. Nguyệt Nguyệt đáp thế nào?", a: "我叫月月。", o: ["我叫李芳。", "她叫月月。"] },
      ],
      all: "Sáu ngôi sao đều sáng. Cả bầu trời là bạn của mình rồi!",
      some: "Được {n} ngôi sao. Bay lại một vòng để thắp đủ sáu ngôi sao nhé.",
    },

    cando: [
      ["Hỏi tên bạn.", "你叫什么？"],
      ["Nói tên của mình.", "我叫月月。"],
      ["Nói quen bạn rất vui.", "认识你很高兴！"],
      ["Hỏi bạn có quen ai không, và trả lời.", "你认识她吗？"],
      ["Tự đặt một tên tiếng Trung, họ trước tên sau.", "我叫李芳。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Tinh Tinh muốn biết tên bạn. Tinh Tinh hỏi gì?", a: "你叫什么？", o: ["我叫什么？", "你好！"] },
      { id: "q2", l: 1, mode: "listen", say: "我叫月月。", q: "Nghe và chọn câu đúng.", a: "我叫月月。", o: ["我叫星星。", "你叫月月。"] },
      { id: "q3", l: 1, mode: "order", q: "Tớ tên là Tinh Tinh.", a: ["我", "叫", "星星。"] },
      { id: "q4", l: 1, mode: "tone", say: "高兴", q: "Nghe và chọn pinyin đúng.", a: "gāoxìng", o: ["gàoxīng", "gāoxǐng"] },
      { id: "q5", l: 1, mode: "mc", q: "Chữ nào nghĩa là “rất”?", a: "很", o: ["叫", "我"] },
      { id: "q6", l: 1, mode: "mc", q: "Bạn mới nói: 认识你很高兴！ Nghĩa là gì?", a: "Quen bạn tớ vui lắm!", o: ["Bạn tên là gì?", "Tớ không quen bạn."] },

      { id: "q7", l: 2, mode: "mc", q: "Muốn hỏi “Bạn có quen bạn ấy không?”, nói thế nào?", a: "你认识她吗？", o: ["你认识她。", "吗你认识她？"], why: "吗 đứng cuối câu." },
      { id: "q8", l: 2, mode: "mc", q: "Nguyệt Nguyệt chưa gặp cô bé ấy bao giờ. Nguyệt Nguyệt đáp gì?", a: "不认识。", o: ["认识。", "很高兴。"] },
      { id: "q9", l: 2, mode: "tone", say: "不认识", q: "Nghe và chọn pinyin đúng.", a: "búrènshi", o: ["bùrènshi", "búrénshi"], why: "Trước thanh 4, 不 đọc thành bú." },
      { id: "q10", l: 2, mode: "listen", say: "我不认识她。", q: "Nghe và chọn nghĩa đúng.", a: "Tớ không quen bạn ấy.", o: ["Tớ quen bạn ấy.", "Bạn ấy không vui."] },
      { id: "q11", l: 2, mode: "tf", q: "Chữ 她 dùng để nói về một bạn gái.", a: "Đúng", why: "Bên trái chữ 她 có chữ 女, là con gái." },
      { id: "q12", l: 2, mode: "order", q: "Bạn có quen bạn ấy không?", a: ["你", "认识", "她", "吗？"] },

      { id: "q13", l: 3, mode: "mc", q: "Trong tên 张伟强, đâu là họ?", a: "张", o: ["伟", "强"], why: "Họ đứng đầu." },
      { id: "q14", l: 3, mode: "mc", q: "Chữ nào trong tên có nghĩa là “con rồng”?", a: "龙", o: ["海", "月"] },
      { id: "q15", l: 3, mode: "mc", q: "Chữ 月 trong tên bạn gái nghĩa là gì?", a: "mặt trăng", o: ["biển", "con rồng"] },
      { id: "q16", l: 3, mode: "listen", say: "我叫李芳。", q: "Nghe và chọn tên đúng.", a: "李芳", o: ["王芳", "李月"] },
      { id: "q17", l: 3, mode: "tf", q: "Người Trung Quốc nói tên trước, họ sau.", a: "Sai", why: "Họ trước, tên sau, giống người Việt: 李芳." },
      { id: "q18", l: 3, mode: "order", q: "Tớ tên là Trương Vĩ Cường.", a: ["我", "叫", "张伟强。"] },

      { id: "q19", l: 4, mode: "listen", say: "她不高兴。", q: "Nghe và chọn nghĩa đúng.", a: "Bạn ấy không vui.", o: ["Bạn ấy rất vui.", "Tớ không quen bạn ấy."] },
      { id: "q20", l: 4, mode: "mc", q: "Bạn hỏi: 你叫什么？ Câu đáp nào hợp?", a: "我叫月月。", o: ["不认识。", "你好。"] },
      { id: "q21", l: 4, mode: "mc", q: "Bạn hỏi: 你认识她吗？ Câu đáp nào hợp?", a: "不认识。", o: ["我叫月月。", "你好。"] },
      { id: "q22", l: 4, mode: "mc", q: "Bạn chào: 你好。 Câu đáp nào hợp?", a: "你好。", o: ["不认识。", "我叫什么？"] },
      { id: "q23", l: 4, mode: "tone", say: "很好", q: "Nghe và chọn pinyin đúng.", a: "hěnhǎo", o: ["hēnhǎo", "hěnhào"] },
      { id: "q24", l: 4, mode: "tf", q: "Bạn trai đang chống cằm, chán lắm. Nói bạn ấy 高兴 là đúng.", a: "Sai", why: "高兴 là vui. Bạn ấy đang không vui." },
    ],

    /* read aloud in the name card maker, the book's match task and its test */
    extraSay: ["我叫", "李", "王", "张", "刘", "强", "伟", "龙", "勇", "峰", "海", "美", "娟", "月", "芳", "静", "文", "你好。", "你叫什么？", "你认识她吗？", "我叫月月。", "不认识。", "她不高兴。", "我不认识她。", "认识你很高兴。", "她", "很好", "高兴"],
  };
})();
