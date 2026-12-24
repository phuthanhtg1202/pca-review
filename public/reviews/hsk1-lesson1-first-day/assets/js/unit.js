/* HSK 1 (New HSK Course 1), Lesson 1: AI小语，你好！  Content only; the look is in tone-line.js / tone-line.css.
   Chinese is written plainly: the kit adds pinyin above it from `lexicon`, so every Chinese character used
   anywhere below must be covered there (tools/check.mjs fails when one is not). */
(() => {
  const img = (n) => `assets/img/${n}.webp`;

  window.PCA_UNIT = {
    meta: {
      id: "hsk1-lesson1-first-day",
      course: "HSK 1", lesson: "Bài 1",
      title: "AI小语，你好！", titlePy: "AI Xiǎoyǔ, nǐ hǎo!", titleVi: "Xin chào, AI Tiểu Ngữ!",
      hero: "你好", heroPy: "nǐ hǎo",
      line: "Ngày đầu tiên đi học. Chào hỏi, cảm ơn và tạm biệt bằng tiếng Trung.",
      about: "Bài khóa có âm thanh và phân vai, từ mới với pinyin và đường thanh điệu, ngữ pháp từng bước, viết chữ Hán theo thứ tự nét, luyện tập, trò chơi và bản trình chiếu trên lớp. Màu đỏ, hồng nhạt và vàng.",
      theme: "#d23b41", navLabel: "Thời khóa biểu", startLabel: "Bắt đầu từ 8:00",
      home: "../../index.html",
    },
    design: {
      concept: "one school day where every phrase is seen as its pitch: the red field on the landing takes its top edge from the tone curve of 你好",
      navigation: "a class timetable (课程表): 8:00 office, 8:30 class, 11:30 goodbye, 12:00 tongue twister, 14:00 review, 16:00 break-time games, homework",
      signature: "the tone line: every word, sentence and lesson header drawn as the real pitch of its syllables",
      fonts: ["Dela Gothic One", "LXGW WenKai GB", "Andika"],
      palette: ["#d23b41", "#5c1220", "#fde7e3", "#ffce3a", "#ffffff"],
      motifs: ["tone curves", "rice-grid squares (米字格)", "little red flowers (小红花)"],
    },
    hero: { image: img("hero"), focus: "50% 30%" },

    /* longest entry first wins, so 不客气 keeps its bú and 谢谢 its light second syllable */
    lexicon: {
      "不客气": "bú kè qi", "谢谢": "xiè xie", "课文": "kè wén", "生词": "shēng cí", "语法": "yǔ fǎ", "写字": "xiě zì", "发音": "fā yīn", "声调": "shēng diào", "拼音": "pīn yīn", "小红花": "xiǎo hóng huā", "心": "xīn", "绕口令": "rào kǒu lìng", "你好": "nǐ hǎo", "你们": "nǐ men", "大家": "dà jiā",
      "学生": "xué shēng", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi",
      "王": "Wáng", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù",
      "妈": "mā", "麻": "má", "马": "mǎ", "骂": "mà", "种": "zhòng", "我": "wǒ", "放": "fàng", "吃": "chī",
      "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "客": "kè", "气": "qì",
      "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ",
    },

    cast: {
      wang: { zh: "王一飞", vi: "cô Vương", image: "../_cast/assets/img/face-wang.webp", voice: "zh-CN-XiaoxiaoNeural" },
      xiaoyu: { zh: "小语", vi: "Tiểu Ngữ (trợ giảng AI)", image: "../_cast/assets/img/face-xiaoyu.webp", voice: "zh-CN-XiaoyiNeural" },
      students: { zh: "学生们", vi: "các học viên", image: img("face-students"), voice: "zh-CN-YunxiNeural" },
    },

    lessons: [
      {
        id: "1", time: "8:00", zh: "课文 1", tone: "nǐ hǎo", title: "Gặp nhau ở văn phòng", say: "你好",
        place: "Ngày đầu tiên đi học. Trong văn phòng, cô Vương Nhất Phi chào trợ giảng AI Tiểu Ngữ.",
        image: img("scene-1"), book: "Sách trang 1",
        dialogue: [
          ["wang", "AI小语，你好！", "Chào AI Tiểu Ngữ!"],
          ["xiaoyu", "王老师，你好！", "Chào cô Vương!"],
        ],
        words: [
          { zh: "你好", py: "nǐ hǎo", pos: "câu chào", vi: "xin chào", en: "hello", hv: "nhĩ hảo", image: img("w-nihao"),
            ex: [["小语，你好！", "Chào Tiểu Ngữ!"]], note: "你 là bạn, 好 là tốt, khỏe. Viết nǐ hǎo nhưng đọc ní hǎo." },
          { zh: "王老师", py: "Wáng lǎoshī", pos: "tên riêng", vi: "cô Vương (thầy/cô giáo họ Vương)", en: "Ms. Wang", hv: "Vương lão sư", image: img("w-wanglaoshi"),
            ex: [["王老师，你好！", "Chào cô Vương!"]], note: "老师 dùng cho cả thầy lẫn cô." },
        ],
        grammar: [
          { title: "Gọi thầy cô theo họ", formula: ["họ", "老师"], image: img("w-wanglaoshi"),
            vi: "Trong tiếng Trung, họ đứng trước, chức danh đứng sau. Ngược với tiếng Việt.",
            arrows: [
              { from: "老师王", to: "王老师", why: "Tiếng Việt nói “cô Vương”, tiếng Trung nói “Vương cô”.", fix: true },
              { from: "王老师", to: "李老师", why: "Đổi họ là gọi được thầy cô khác: 李 (Lý)." },
              { from: "你好！", to: "王老师，你好！", why: "Gọi tên trước, chào sau." },
            ],
            ex: [["李老师，你好！", "Chào thầy Lý!"], ["白老师，你好！", "Chào cô Bạch!"]],
            build: [["李", "họ Lý"], ["老师，", "thầy / cô giáo"], ["你好！", "xin chào"]], buildVi: "Chào thầy Lý!" },
          { title: "Hai thanh 3 đi liền nhau", formula: ["thanh 3 → 2", "thanh 3"], sound: ["nǐ, hǎo", "ní hǎo"], soundLabel: ["từng chữ", "đọc liền"],
            vi: "Khi hai thanh 3 đứng cạnh nhau, chữ trước đọc thành thanh 2. Cách viết pinyin giữ nguyên.",
            arrows: [{ from: "nǐ hǎo", to: "ní hǎo", why: "Viết là nǐ, đọc là ní: giọng đi lên, rồi mới xuống ở hǎo." }],
            ex: [["你好！", "Xin chào!"]] },
        ],
        strokes: ["你", "好"],
      },
      {
        id: "2", time: "8:30", zh: "课文 2", tone: "dà jiā hǎo", title: "Cả lớp chào nhau", say: "大家好",
        place: "Trên lớp, các học viên học cách chào hỏi.",
        image: img("scene-2"), book: "Sách trang 2",
        dialogue: [
          ["wang", "大家好！", "Chào cả lớp!"],
          ["students", "老师，您好！", "Chúng em chào cô ạ!"],
          ["xiaoyu", "你们好！", "Chào các bạn!"],
          ["students", "你好，小语！", "Chào Tiểu Ngữ!"],
        ],
        words: [
          { zh: "大家", py: "dàjiā", pos: "đại từ", vi: "mọi người, cả lớp", en: "everybody", hv: "đại gia", image: img("w-dajia"), ex: [["大家好！", "Chào mọi người!"]] },
          { zh: "好", py: "hǎo", pos: "tính từ", vi: "tốt, khỏe, ổn", en: "good; fine", hv: "hảo", image: img("w-hao"), ex: [["你们好！", "Chào các bạn!"]] },
          { zh: "学生", py: "xuéshēng", pos: "danh từ", vi: "học sinh, học viên", en: "student", hv: "học sinh", image: img("w-xuesheng"), ex: [["学生们好！", "Chào các học sinh!"]] },
          { zh: "们", py: "men", pos: "hậu tố", vi: "các, những (chỉ dùng cho người)", en: "plural suffix", hv: "môn", image: img("w-men"), skip: true, say: "你们，学生们，老师们",
            ex: [["老师们好！", "Chào các thầy cô!"]], note: "Không đứng một mình. Luôn gắn sau từ chỉ người và đọc nhẹ." },
          { zh: "老师", py: "lǎoshī", pos: "danh từ", vi: "thầy giáo, cô giáo", en: "teacher", hv: "lão sư", image: img("w-laoshi"), ex: [["老师，您好！", "Em chào thầy / cô ạ!"]] },
          { zh: "您", py: "nín", pos: "đại từ", vi: "ông, bà, thầy, cô… (gọi kính trọng)", en: "you (polite)", image: img("w-nin"), ex: [["您好！", "Xin chào ạ!"]], note: "Chữ 您 là 你 đặt trên chữ 心 (trái tim)." },
          { zh: "你们", py: "nǐmen", pos: "đại từ", vi: "các bạn", en: "you (plural)", hv: "nhĩ môn", image: img("w-nimen"), ex: [["你们好！", "Chào các bạn!"]] },
        ],
        grammar: [
          { title: "Chào ai thì đổi từ ở trước 好", formula: ["người được chào", "好！"], image: img("scene-2"),
            vi: "Chỉ cần đổi từ chỉ người, giữ nguyên 好.",
            arrows: [
              { from: "你好！", to: "您好！", why: "Một người lớn tuổi hoặc mình kính trọng: dùng 您." },
              { from: "你好！", to: "你们好！", why: "Từ hai người trở lên: dùng 你们." },
              { from: "你们好！", to: "大家好！", why: "Chào chung cả nhóm, cả lớp: dùng 大家." },
            ],
            ex: [["老师，您好！", "Em chào thầy / cô ạ!"], ["同学们好！", "Chào các bạn học!"]],
            build: [["老师，", "thầy / cô"], ["您", "gọi kính trọng"], ["好！", "tốt, khỏe"]], buildVi: "Em chào thầy / cô ạ!" },
          { title: "Thêm 们 khi có nhiều người", formula: ["từ chỉ người", "们"], image: img("w-men"),
            vi: "们 giống “các, những” nhưng đứng ở phía sau và chỉ dùng cho người.",
            arrows: [
              { from: "你", to: "你们", why: "bạn → các bạn" },
              { from: "学生", to: "学生们", why: "học sinh → các học sinh" },
              { from: "大家们", to: "大家", why: "大家 đã là số nhiều, không thêm 们 nữa.", fix: true },
            ],
            ex: [["老师们好！", "Chào các thầy cô!"], ["学生们好！", "Chào các học sinh!"]],
            build: [["学生", "học sinh"], ["们", "các, những"], ["好！", "tốt, khỏe"]], buildVi: "Chào các học sinh!" },
        ],
        strokes: ["大", "家", "老", "师"],
      },
      {
        id: "3", time: "11:30", zh: "课文 3", tone: "zài jiàn", title: "Cảm ơn và tạm biệt", say: "再见",
        place: "Cuối giờ, các học viên học cách cảm ơn và chào tạm biệt.",
        image: img("scene-3"), book: "Sách trang 3",
        dialogue: [
          ["students", "谢谢！", "Cảm ơn!"],
          ["xiaoyu", "不客气！", "Không có gì!"],
          ["wang", "同学们，再见！", "Tạm biệt cả lớp!"],
          ["students", "老师，再见！", "Chúng em chào cô ạ!"],
        ],
        words: [
          { zh: "谢谢", py: "xièxie", pos: "động từ", vi: "cảm ơn", en: "thank you", hv: "tạ tạ", image: img("w-xiexie"), ex: [["谢谢老师！", "Cảm ơn thầy / cô!"]], note: "Chữ thứ hai đọc nhẹ và ngắn." },
          { zh: "不客气", py: "bú kèqi", pos: "câu đáp", vi: "không có gì, đừng khách sáo", en: "you’re welcome", hv: "bất khách khí", image: img("w-bukeqi"), ex: [["不客气！", "Không có gì!"]] },
          { zh: "同学", py: "tóngxué", pos: "danh từ", vi: "bạn học, bạn cùng lớp", en: "classmate", hv: "đồng học", image: img("w-tongxue"), ex: [["同学们，再见！", "Tạm biệt các bạn!"]], note: "Thầy cô cũng gọi cả lớp là 同学们." },
          { zh: "再见", py: "zàijiàn", pos: "động từ", vi: "tạm biệt, hẹn gặp lại", en: "goodbye", hv: "tái kiến", image: img("w-zaijian"), ex: [["老师，再见！", "Em chào thầy / cô ạ!"]], note: "再 là lại, 见 là gặp: hẹn gặp lại." },
        ],
        grammar: [
          { title: "Cảm ơn thì có lời đáp", formula: ["谢谢！", "不客气！"], join: "→", image: img("w-xiexie"),
            vi: "Ai nói 谢谢 thì người kia đáp 不客气.",
            arrows: [
              { from: "谢谢！", to: "不客气！", why: "Lời cảm ơn và lời đáp đi thành cặp." },
              { from: "谢谢！", to: "谢谢老师！", why: "Thêm người được cảm ơn ở ngay sau 谢谢." },
              { from: "谢谢你！", to: "谢谢您！", why: "Với người lớn tuổi hoặc thầy cô: dùng 您." },
            ],
            ex: [["谢谢您！", "Cảm ơn thầy / cô ạ!"], ["谢谢你们！", "Cảm ơn các bạn!"]],
            build: [["谢谢", "cảm ơn"], ["老师！", "thầy / cô"]], buildVi: "Cảm ơn thầy / cô!" },
          { title: "不 đổi giọng trước thanh 4", formula: ["bù → bú", "thanh 4"], sound: ["bù, kè", "bú kè"], soundLabel: ["từng chữ", "đọc liền"],
            vi: "不 vốn là bù (thanh 4). Trước một thanh 4 khác, nó đọc thành bú (thanh 2).",
            arrows: [{ from: "bù kèqi", to: "bú kèqi", why: "Hai lần xuống giọng liền nhau khó đọc, nên chữ đầu đi lên.", fix: true }],
            ex: [["不客气！", "Không có gì!"]] },
        ],
        strokes: ["谢", "再", "见"],
      },
      {
        id: "4", time: "12:00", zh: "绕口令", tone: "mā má mǎ mà", title: "Vè líu lưỡi và pinyin", say: "妈种麻，我放马。马吃麻，妈骂马。",
        place: "Một âm ma, bốn thanh, bốn nghĩa khác nhau.",
        image: img("scene-4"), book: "Sách trang 4", kind: "sound",
        tones: [
          { zh: "妈", py: "mā", vi: "mẹ", hv: "ma", image: img("t-ma1"), how: "Cao và ngang đều, giữ nguyên giọng.", like: "Gần với tiếng Việt không dấu, nhưng cao hơn." },
          { zh: "麻", py: "má", vi: "cây lanh", hv: "ma", image: img("t-ma2"), how: "Từ giữa đi lên cao, như khi hỏi lại “Hả?”.", like: "Gần với dấu sắc." },
          { zh: "马", py: "mǎ", vi: "con ngựa", hv: "mã", image: img("t-ma3"), how: "Xuống thật thấp rồi mới nhích lên.", like: "Gần với dấu hỏi." },
          { zh: "骂", py: "mà", vi: "mắng", hv: "mạ", image: img("t-ma4"), how: "Từ cao rơi thẳng xuống, dứt khoát.", like: "Không giống hẳn dấu nào. Đừng đọc thành dấu huyền." },
        ],
        twister: [
          { zh: "妈种麻，", vi: "Mẹ trồng cây lanh,", image: img("twister-1") },
          { zh: "我放马。", vi: "tôi chăn ngựa.", image: img("twister-2") },
          { zh: "马吃麻，", vi: "Ngựa ăn cây lanh,", image: img("twister-3") },
          { zh: "妈骂马。", vi: "mẹ mắng ngựa.", image: img("twister-4") },
        ],
        words: [],   /* 种, 放, 吃 are only read in the twister */
        grammar: [
          { title: "Một âm tiết có ba phần", formula: ["thanh mẫu", "vận mẫu", "thanh điệu"], vi: "Thanh mẫu là phụ âm đầu, vận mẫu là phần vần, thanh điệu là giọng lên xuống.",
            arrows: [
              { from: "m + a + ˉ", to: "mā", why: "妈: mẹ" },
              { from: "h + ao + ˇ", to: "hǎo", why: "好: tốt" },
              { from: "x + ie + ˋ", to: "xiè", why: "谢: cảm ơn" },
            ], ex: [] },
          { title: "Thanh nhẹ không có dấu", formula: ["âm tiết có dấu", "âm nhẹ"], sound: ["xiè xie", "nǐ men"], vi: "Đọc ngắn và nhẹ, độ cao tùy theo chữ đứng trước.",
            arrows: [
              { from: "xièxiè", to: "xièxie", why: "Chữ 谢 thứ hai đọc nhẹ.", fix: true },
              { from: "nǐmén", to: "nǐmen", why: "们 luôn đọc nhẹ.", fix: true },
            ], ex: [["谢谢！", "Cảm ơn!"], ["你们好！", "Chào các bạn!"]] },
        ],
        tricky: [
          ["x", "xièxie, xué", "Như “x” tiếng Việt nhưng khóe miệng kéo sang hai bên, đầu lưỡi hạ xuống.", "谢谢"],
          ["j", "jiàn, jiā", "Gần “ch” tiếng Việt, môi dẹt, không bật hơi.", "再见"],
          ["q", "kèqi", "Giống j nhưng bật hơi mạnh.", "不客气"],
          ["k", "kè", "Bật hơi ra ngoài. Không đọc như “kh”.", "客"],
          ["t", "tóng", "Gần “th” tiếng Việt, có bật hơi.", "同学"],
          ["sh", "shī, shēng", "Cong lưỡi, gần “s” nặng của miền Trung và miền Nam.", "老师"],
          ["zh", "zhòng", "Cong lưỡi, gần “tr” nặng, không bật hơi.", "种"],
        ],
        strokes: ["妈", "马"],
      },
    ],

    /* the end-of-day walk in the review: who is it, what do you say? */
    walk: {
      intro: "Đi hết một ngày ở trường. Mỗi lần nói đúng, nhận một bông hoa đỏ nhỏ (小红花), phần thưởng quen thuộc ở trường học Trung Quốc.",
      stops: [
        { time: "8:05", vi: "Cô Vương bước tới. Chào cô thật lễ phép.", a: "王老师，您好！", o: ["老师王，您好！", "你们好！"] },
        { time: "8:15", vi: "Hai bạn học đang đứng ở cửa lớp.", a: "你们好！", o: ["你好！", "您好！"] },
        { time: "8:30", vi: "Đứng trước cả lớp và chào mọi người.", a: "大家好！", o: ["大家们好！", "谢谢大家！"] },
        { time: "10:00", vi: "Bạn cùng bàn nói 谢谢. Đáp lại thế nào?", a: "不客气！", o: ["谢谢！", "再见！"] },
        { time: "11:20", vi: "Thầy Lý vừa giảng lại bài giúp mình.", a: "谢谢老师！", o: ["不客气，老师！", "同学们，再见！"] },
        { time: "11:30", vi: "Hết giờ. Chào cô trước khi về.", a: "老师，再见！", o: ["老师，您好！", "同学们，再见！"] },
      ],
      got: "Đúng rồi, thêm một bông hoa đỏ!",
      all: "Đủ sáu bông hoa đỏ. Hết một ngày đi học trọn vẹn!",
      some: "Được {n} bông hoa đỏ. Đi lại một vòng để đủ sáu bông nhé.",
    },

    cando: [
      ["Chào một người, chào thầy cô và chào cả nhóm.", "大家好！"],
      ["Dùng 您 với người mình kính trọng.", "老师，您好！"],
      ["Cảm ơn và đáp lại lời cảm ơn.", "谢谢！"],
      ["Chào tạm biệt.", "老师，再见！"],
      ["Nghe và phân biệt bốn thanh của âm ma.", "妈"],
    ],

    toneGame: ["妈", "麻", "马", "骂", "您", "学", "家", "大", "好", "再", "见", "吃"],

    /* mode: mc (choose), listen (hear `say`, choose), tone (hear `say`, choose the pinyin), tf, order (tiles) */
    questions: [
      { id: "q2", l: 1, mode: "mc", q: "Gọi cô giáo họ Vương thế nào cho đúng?", a: "王老师", o: ["老师王", "王你好"], why: "Họ đứng trước 老师." },
      { id: "q3", l: 1, mode: "listen", say: "王老师，你好！", q: "Nghe và chọn câu đúng.", a: "王老师，你好！", o: ["小语，你好！", "李老师，你好！"] },
      { id: "q6", l: 1, mode: "tf", q: "你好 viết là nǐ hǎo nhưng đọc là ní hǎo.", a: "Đúng", why: "Hai thanh 3 đi liền, chữ trước đọc thành thanh 2." },
      { id: "q7", l: 1, mode: "tf", q: "老师 chỉ dùng để gọi cô giáo, không gọi thầy giáo.", a: "Sai", why: "老师 dùng cho cả thầy lẫn cô." },
      { id: "q8", l: 1, mode: "order", q: "Chào cô Vương!", a: ["王", "老师，", "你", "好！"] },
      { id: "q10", l: 1, mode: "mc", q: "Cô Vương nói: AI小语，你好！ Tiểu Ngữ đáp thế nào?", a: "王老师，你好！", o: ["同学们，你好！", "小语，再见！"] },

      { id: "q11", l: 2, mode: "mc", q: "Chào một thầy giáo lớn tuổi, chọn câu lễ phép nhất.", a: "您好！", o: ["你好！", "你们好！"], why: "您 là cách gọi kính trọng." },
      { id: "q12", l: 2, mode: "mc", q: "Trước mặt có ba bạn học. Chào thế nào?", a: "你们好！", o: ["你好！", "您好！"], why: "Từ hai người trở lên dùng 你们." },
      { id: "q13", l: 2, mode: "mc", q: "Từ nào nghĩa là “mọi người”?", a: "大家", o: ["学生", "老师"] },
      { id: "q15", l: 2, mode: "mc", q: "Chọn cách viết đúng cho “các học sinh”.", a: "学生们", o: ["们学生", "大家们"], why: "们 đứng sau từ chỉ người." },
      { id: "q16", l: 2, mode: "tf", q: "Có thể nói 大家们好！", a: "Sai", why: "大家 đã là số nhiều, không thêm 们." },
      { id: "q19", l: 2, mode: "listen", say: "大家好！", q: "Nghe và chọn câu đúng.", a: "大家好！", o: ["你们好！", "老师好！"] },
      { id: "q20", l: 2, mode: "tone", say: "老师", q: "Nghe và chọn pinyin đúng.", a: "lǎoshī", o: ["láoshì", "làoshǐ"] },
      { id: "q22", l: 2, mode: "order", q: "Em chào thầy ạ!", a: ["老师，", "您", "好！"] },

      { id: "q24", l: 3, mode: "mc", q: "Bạn nói 谢谢！ Mình đáp thế nào?", a: "不客气！", o: ["谢谢！", "你好！"] },
      { id: "q26", l: 3, mode: "mc", q: "同学 nghĩa là gì?", a: "bạn cùng lớp", o: ["thầy giáo", "mọi người"] },
      { id: "q27", l: 3, mode: "mc", q: "Cô giáo chào cả lớp trước khi về.", a: "同学们，再见！", o: ["老师，再见！", "同学们好！"] },
      { id: "q28", l: 3, mode: "mc", bare: true, q: "Đọc 不客气 thế nào cho đúng?", a: "bú kèqi", o: ["bù kèqi", "bǔ kěqi"], why: "不 đứng trước thanh 4 thì đọc là bú." },
      { id: "q29", l: 3, mode: "listen", say: "谢谢老师！", q: "Nghe và chọn câu đúng.", a: "谢谢老师！", o: ["谢谢大家！", "老师，再见！"] },
      { id: "q31", l: 3, mode: "tone", say: "再见", q: "Nghe và chọn pinyin đúng.", a: "zàijiàn", o: ["záijiǎn", "zāijiān"] },
      { id: "q34", l: 3, mode: "order", q: "Tạm biệt các bạn học!", a: ["同学", "们，", "再见！"] },

      { id: "q36", l: 4, mode: "tone", say: "妈", q: "Nghe và chọn âm đúng.", a: "mā", o: ["má", "mǎ", "mà"] },
      { id: "q37", l: 4, mode: "tone", say: "麻", q: "Nghe và chọn âm đúng.", a: "má", o: ["mā", "mǎ", "mà"] },
      { id: "q38", l: 4, mode: "tone", say: "马", q: "Nghe và chọn âm đúng.", a: "mǎ", o: ["mā", "má", "mà"] },
      { id: "q39", l: 4, mode: "tone", say: "骂", q: "Nghe và chọn âm đúng.", a: "mà", o: ["mā", "má", "mǎ"] },
      { id: "q42", l: 4, mode: "mc", bare: true, q: "Pinyin nào ghi đúng thanh nhẹ?", a: "xièxie", o: ["xièxiè", "xiexiè"], why: "Chữ thứ hai đọc nhẹ, không có dấu." },
      { id: "q44", l: 4, mode: "listen", say: "马吃麻。", q: "Nghe và chọn nghĩa đúng.", a: "Ngựa ăn cây lanh.", o: ["Mẹ mắng ngựa.", "Tôi chăn ngựa."] },
      { id: "q45", l: 4, mode: "order", q: "Mẹ mắng ngựa.", a: ["妈", "骂", "马。"] },
    ],
  };
})();
