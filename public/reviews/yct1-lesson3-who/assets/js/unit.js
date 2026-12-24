/* YCT 1 (YCT Standard Course 1), Lesson 3: 他是谁？  All content of the review page and the presentation. Source: book pages 9–13.
   From the book: key sentences, the 7 new words, both "Let's read" talks, the song 找朋友, the mini story and the test.
   Written for this page: the story's extra words, the grammar steps, the review walk, the questions and every Vietnamese line.
   Chinese is written plainly: the kit adds pinyin above it from `lexicon`, so every Chinese character used below must be covered there. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;

  window.PCA_UNIT = {
    meta: {
      id: "yct1-lesson3-who", course: "YCT 1", lesson: "Bài 3",
      title: "他是谁？", titlePy: "Tā shì shéi?", titleVi: "Cậu ấy là ai?",
      hero: "他是谁", heroPy: "tā shì shéi",
      line: "Đi thăm bảo tàng tượng sáp cùng Nguyệt Nguyệt. Hỏi “ai đây?”, “người nước nào?” và chụp ảnh nói 茄子!",
      about: "Hỏi ai đây với 谁, hỏi người nước nào với 哪国人, hát bài 找朋友 và đọc truyện ở bảo tàng tượng sáp. Bài khóa có âm thanh và phân vai, từ mới có hình, ngữ pháp từng bước, viết chữ Hán, trò chơi và bản trình chiếu trên lớp. Màu đỏ nhung, vàng khung tranh và kem.",
      theme: "#b0322f", navLabel: "Các phòng trưng bày", startLabel: "Vào bảo tàng",
      home: "../../index.html",
    },
    design: {
      concept: "a children's visit to a wax museum: every part is an exhibition room behind a red velvet rope, and each right answer is a photo taken with a statue",
      navigation: "gold picture-frame plaques on a red velvet wall: Phòng 1, Phòng 2, the song corner, the story room, then review, games, homework",
      signature: "the camera flash: a tap on 茄子 flashes the page white and the badge for a right answer is a little instant photo",
      fonts: ["Baloo 2", "LXGW WenKai GB", "Andika"],
      palette: ["#b0322f", "#4a1418", "#fff3e2", "#f2b632", "#2a9d8f"],
      motifs: ["red velvet curtains and ropes", "gold picture frames", "instant photos", "camera flash"],
    },
    hero: { image: img("hero"), focus: "50% 30%" },

    lexicon: {
      /* earlier lessons */ "同学": "tóng xué", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "文": "Wén", "个": "gè", "好的": "hǎo de", "明": "míng", "课": "kè", "作": "zuò", "那": "nà", "女": "nǚ", "唱": "chàng", "歌": "gē", "高": "gāo", "月": "yuè", "同学们": "tóng xué men", "事": "shì", "游": "yóu", "是谁": "shì shéi", "教": "jiào", "词": "cí", "漂": "piào", "像": "xiàng",
      "中国人": "Zhōng guó rén", "越南人": "Yuè nán rén", "中国": "Zhōng guó", "越南": "Yuè nán", "哪国": "nǎ guó", "他们": "tā men", "妈妈": "mā ma", "漂亮": "piào liang", "茄子": "qié zi", "朋友": "péng you", "找到": "zhǎo dào", "一个": "yí ge", "认识": "rèn shi", "高兴": "gāo xìng", "什么": "shén me", "你好": "nǐ hǎo", "再见": "zài jiàn", "老师": "lǎo shī", "大家": "dà jiā", "我的": "wǒ de",
      "成龙": "Chéng Lóng", "章子怡": "Zhāng Zǐ yí", "姚明": "Yáo Míng", "迈克尔": "Mài kè ěr", "杰克逊": "Jié kè xùn", "艾玛": "Ài mǎ", "月月": "Yuè yue", "星星": "Xīng xing",
      "课文": "kè wén", "生词": "shēng cí", "语法": "yǔ fǎ", "唱歌": "chàng gē", "故事": "gù shi", "小故事": "xiǎo gù shi", "复习": "fù xí", "游戏": "yóu xì", "作业": "zuò yè", "展厅": "zhǎn tīng", "蜡像馆": "là xiàng guǎn", "照相": "zhào xiàng", "找朋友": "zhǎo péng you",
      "他": "tā", "她": "tā", "是": "shì", "谁": "shéi", "哪": "nǎ", "国": "guó", "人": "rén", "中": "zhōng", "呢": "ne", "都": "dōu", "真": "zhēn", "找": "zhǎo", "呀": "ya", "到": "dào", "好": "hǎo", "我": "wǒ", "你": "nǐ", "的": "de",
      "叫": "jiào", "很": "hěn", "不": "bù", "吗": "ma", "妈": "mā", "们": "men", "朋": "péng", "友": "yǒu", "一": "yī", "二": "èr", "三": "sān", "亻": "rén",
    },

    cast: {
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: face("yueyue"), voice: "zh-CN-XiaoyiNeural" },
      mama: { zh: "妈妈", vi: "mẹ của Nguyệt Nguyệt", image: img("face-mama"), voice: "zh-CN-XiaoxiaoNeural" },
      aima: { zh: "艾玛", vi: "cô Ái Mã (Emma)", image: img("face-aima"), voice: "zh-CN-XiaoxiaoNeural" },
      dajia: { zh: "大家", vi: "cả ba người", image: img("face-dajia"), voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "Phòng 1", zh: "他是谁", tone: "tā shì shéi", title: "Chú ấy là ai?", say: "他是谁？", map: "他是谁？",
        place: "Ở bảo tàng tượng sáp, Nguyệt Nguyệt chỉ vào bức tượng một chú diễn viên và hỏi mẹ.",
        image: img("scene-1"), book: "Sách trang 9 và 10",
        dialogue: [
          ["yueyue", "他是谁？", "Chú ấy là ai ạ?"],
          ["mama", "他是成龙。", "Chú ấy là Thành Long."],
        ],
        words: [
          { zh: "他", py: "tā", pos: "đại từ", vi: "anh ấy, chú ấy, cậu ấy", en: "he; him", hv: "tha", image: img("w-ta"), ex: [["他是成龙。", "Chú ấy là Thành Long."]], note: "Chữ 他 có bộ 亻 (người đứng). Dùng cho con trai, đàn ông." },
          { zh: "是", py: "shì", pos: "động từ", vi: "là", en: "am; is; are", hv: "thị", image: img("w-shi"), ex: [["他是成龙。", "Chú ấy là Thành Long."]], note: "Cong lưỡi khi đọc sh, giọng đi thẳng xuống." },
          { zh: "谁", py: "shéi", pos: "đại từ", vi: "ai", en: "who; whom", hv: "thùy", image: img("w-shei"), ex: [["他是谁？", "Chú ấy là ai?"]], note: "Cũng có người đọc là shuí. Cả hai đều đúng." },
          { zh: "她", py: "tā", pos: "đại từ", vi: "cô ấy, chị ấy, bạn gái ấy", en: "she; her", image: img("w-ta2"), ex: [["她是谁？", "Cô ấy là ai?"]], note: "Đã học ở bài 2. Chữ 她 có bộ 女 (con gái). Đọc giống hệt 他." },
        ],
        grammar: [
          { title: "Muốn hỏi ai, thay tên bằng 谁", formula: ["他 / 她", "是", "谁？"], image: img("scene-1"),
            vi: "Lấy câu trả lời, bỏ tên người đi, đặt 谁 vào đúng chỗ đó. Các chữ khác giữ nguyên.",
            arrows: [
              { from: "他是成龙。", to: "他是谁？", why: "Không biết tên thì đặt 谁 vào chỗ của tên." },
              { from: "谁是他？", to: "他是谁？", why: "Tiếng Việt cũng nói “Chú ấy là ai?”. 谁 đứng cuối.", fix: true },
              { from: "他是谁？", to: "她是谁？", why: "Hỏi về một bạn gái, một cô: dùng 她." },
            ],
            ex: [["她是谁？", "Cô ấy là ai?"]],
            build: [["他", "chú ấy"], ["是", "là"], ["谁？", "ai"]], buildVi: "Chú ấy là ai?" },
          { title: "他 và 她 đọc giống hệt nhau", formula: ["他: con trai", "她: con gái"], join: "·", image: img("w-ta2"),
            vi: "Nghe thì giống nhau, chỉ khác khi viết. 他 có bộ 亻 (người), 她 có bộ 女 (con gái).",
            arrows: [
              { from: "他", to: "她", why: "Đổi bộ 亻 thành bộ 女: nói về con gái." },
              { from: "他是月月。", to: "她是月月。", why: "月月 là bạn gái, phải viết 她.", fix: true },
            ],
            ex: [["她是月月。", "Bạn ấy là Nguyệt Nguyệt."]] },
        ],
        strokes: ["他", "是", "谁"],
      },
      {
        id: "2", time: "Phòng 2", zh: "哪国人", tone: "nǎ guó rén", title: "Chú ấy là người nước nào?", say: "成龙是哪国人？", map: "哪国人？",
        place: "Vẫn trước bức tượng ấy, Nguyệt Nguyệt muốn biết chú Thành Long là người nước nào.",
        image: img("scene-2"), book: "Sách trang 9 và 10",
        dialogue: [
          ["yueyue", "成龙是哪国人？", "Chú Thành Long là người nước nào ạ?"],
          ["mama", "中国人。", "Người Trung Quốc."],
        ],
        words: [
          { zh: "哪", py: "nǎ", pos: "đại từ", vi: "nào", en: "which", hv: "na", image: img("w-na"), ex: [["哪国人？", "Người nước nào?"]], note: "Giọng xuống thấp rồi lên một chút. Đừng nhầm với 那 nà (kia)." },
          { zh: "国", py: "guó", pos: "danh từ", vi: "nước, đất nước", en: "country", hv: "quốc", image: img("w-guo"), ex: [["中国", "nước Trung Quốc"]], note: "Hán Việt là “quốc”, như trong “quốc gia”." },
          { zh: "人", py: "rén", pos: "danh từ", vi: "người", en: "person", hv: "nhân", image: img("w-ren"), ex: [["中国人", "người Trung Quốc"]], note: "Chữ 人 giống một người đang bước đi: hai chân dang ra." },
          { zh: "中国人", py: "Zhōngguó rén", pos: "danh từ", vi: "người Trung Quốc", en: "Chinese people", hv: "Trung Quốc nhân", image: img("w-zhongguoren"), ex: [["他是中国人。", "Chú ấy là người Trung Quốc."]], note: "中国 là nước Trung Quốc. Thêm 人 thành người Trung Quốc." },
        ],
        grammar: [
          { title: "Hỏi người nước nào: 哪国人", formula: ["ai", "是", "哪国人？"], image: img("scene-2"),
            vi: "Đặt 哪国 (nước nào) vào chỗ tên nước. 人 vẫn đứng cuối.",
            arrows: [
              { from: "成龙是中国人。", to: "成龙是哪国人？", why: "Thay 中国 bằng 哪国 là thành câu hỏi." },
              { from: "成龙是人哪国？", to: "成龙是哪国人？", why: "Tiếng Việt nói “người nước nào”, tiếng Trung nói “nước nào người”.", fix: true },
              { from: "成龙是中国人。", to: "中国人。", why: "Trả lời ngắn cũng được, như mẹ của Nguyệt Nguyệt." },
            ],
            ex: [["你是哪国人？", "Bạn là người nước nào?"]],
            build: [["成龙", "Thành Long"], ["是", "là"], ["哪国", "nước nào"], ["人？", "người"]], buildVi: "Thành Long là người nước nào?" },
          { title: "Tên nước + 人 = người nước đó", formula: ["tên nước", "人"], image: img("w-zhongguoren"),
            vi: "Muốn nói người nước nào, chỉ cần thêm 人 sau tên nước.",
            arrows: [
              { from: "中国", to: "中国人", why: "nước Trung Quốc → người Trung Quốc" },
              { from: "越南", to: "越南人", why: "nước Việt Nam → người Việt Nam. Mình là 越南人!" },
              { from: "我是中国。", to: "我是中国人。", why: "Nói về một người thì phải có 人.", fix: true },
            ],
            ex: [["我是越南人。", "Mình là người Việt Nam."]],
            build: [["我", "mình"], ["是", "là"], ["越南人。", "người Việt Nam"]], buildVi: "Mình là người Việt Nam." },
        ],
        chain: { frame: "我是___人。", vi: "Đổi tên nước, nói lại cả câu.", title: "Bạn là người nước nào?", items: [["越南", "Mình là người Việt Nam."], ["中国", "Mình là người Trung Quốc."]] },
        strokes: ["人", "中", "国", "哪"],
      },
      {
        id: "3", time: "Hát", zh: "找朋友", tone: "zhǎo péng you", title: "Hát bài Tìm bạn", say: "找呀找呀找朋友，找到一个好朋友。", map: "找朋友",
        place: "Cả lớp đứng thành vòng tròn, vừa vỗ tay vừa hát, rồi đổi tên bạn mình vào bài hát.",
        image: img("scene-3"), book: "Sách trang 11",
        /* the song 找朋友, line by line (the kit's twister shape, shown as a song by page.js and present.js) */
        twister: [
          { zh: "找呀找呀找朋友，", vi: "Tìm à tìm à tìm bạn,", image: img("song-1") },
          { zh: "找到一个好朋友。", vi: "tìm được một người bạn tốt.", image: img("song-2") },
          { zh: "成龙，中国人，", vi: "Thành Long, người Trung Quốc,", image: img("song-3") },
          { zh: "你是我的好朋友。", vi: "bạn là bạn tốt của tôi.", image: img("song-4") },
          { zh: "再见！", vi: "Tạm biệt!", image: img("song-5") },
        ],
        words: [
          { zh: "找", py: "zhǎo", pos: "động từ", vi: "tìm", en: "to look for", hv: "trảo", image: img("w-zhao"), ex: [["找朋友", "tìm bạn"]], note: "Trong bài hát, 找呀 đọc liền: zhǎo ya." },
          { zh: "朋友", py: "péngyou", pos: "danh từ", vi: "bạn, bạn bè", en: "friend", hv: "bằng hữu", image: img("w-pengyou"), ex: [["你是我的好朋友。", "Bạn là bạn tốt của mình."]], note: "Chữ 友 thứ hai đọc nhẹ." },
        ],
        wordsNote: "Hai từ trong bài hát. Không phải từ mới bắt buộc của bài.",
        grammar: [
          { title: "Thay tên và nước của bạn mình", formula: ["tên bạn", "nước + 人", "你是我的好朋友。"], join: "，", image: img("scene-3"),
            vi: "Sách bảo: hát lại, thay 成龙 và 中国人 bằng tên và nước của bạn bên cạnh.",
            arrows: [
              { from: "成龙，中国人，", to: "月月，中国人，", why: "Bạn mình tên là Nguyệt Nguyệt thì hát 月月." },
              { from: "中国人，", to: "越南人，", why: "Bạn mình là người Việt Nam thì hát 越南人." },
              { from: "你是我好的朋友。", to: "你是我的好朋友。", why: "好 đứng ngay trước 朋友: 我的好朋友.", fix: true },
            ],
            ex: [["月月，中国人，你是我的好朋友。", "Nguyệt Nguyệt, người Trung Quốc, bạn là bạn tốt của tôi."]] },
        ],
        look: [
          { image: img("look-1"), zh: "她是___。", a: "月月", vi: "Bạn ấy là Nguyệt Nguyệt." },
          { image: img("look-2"), zh: "他是___。", a: "星星", vi: "Bạn ấy là Tinh Tinh." },
          { image: img("look-3"), zh: "他是___人。", a: "中国", vi: "Chú ấy là người Trung Quốc." },
        ],
        pairTitle: "Trò đoán người: hai bạn một cặp",
        pairNote: "Một bạn hỏi, một bạn đáp, rồi đổi vai. Có thể đoán bạn trong lớp, hoặc giả làm một người nổi tiếng cho bạn kia đoán.",
        pair: [["她是谁？", "Bạn ấy là ai?"], ["她是月月。", "Bạn ấy là Nguyệt Nguyệt."], ["她是哪国人？", "Bạn ấy là người nước nào?"], ["她是中国人。", "Bạn ấy là người Trung Quốc."]],
        strokes: ["朋", "友"],
      },
      {
        id: "4", time: "Truyện", zh: "小故事", tone: "yī èr sān qié zi", title: "Chụp ảnh ở bảo tàng", say: "一、二、三，茄子！", map: "茄子！",
        place: "Nguyệt Nguyệt và mẹ đi hết bảo tàng tượng sáp, rồi gặp một cô rất xinh và cùng chụp ảnh.",
        image: img("scene-4"), book: "Sách trang 12",
        dialogue: [
          ["yueyue", "妈妈，她是谁？", "Mẹ ơi, cô ấy là ai?"],
          ["mama", "她是章子怡。", "Cô ấy là Chương Tử Di."],
          ["yueyue", "他呢？", "Còn chú ấy?"],
          ["mama", "他是姚明。", "Chú ấy là Diêu Minh."],
          ["yueyue", "他们都是中国人。", "Họ đều là người Trung Quốc."],
          ["yueyue", "我认识他，他是迈克尔·杰克逊。", "Con biết chú này, chú ấy là Michael Jackson."],
          ["yueyue", "她是谁？真漂亮！", "Cô ấy là ai? Xinh quá!"],
          ["aima", "你好，我是艾玛。", "Chào cháu, cô là Emma."],
          ["yueyue", "你好！你好！", "Cháu chào cô! Cháu chào cô!"],
          ["dajia", "一、二、三，茄子！", "Một, hai, ba, cười nào!"],
        ],
        words: [
          { zh: "妈妈", py: "māma", pos: "danh từ", vi: "mẹ", en: "mum", image: img("w-mama"), ex: [["妈妈，她是谁？", "Mẹ ơi, cô ấy là ai?"]], note: "Chữ 妈 thứ hai đọc nhẹ." },
          { zh: "呢", py: "ne", pos: "trợ từ", vi: "còn … thì sao?", en: "and …?", image: img("w-ne"), say: "他呢？", ex: [["他呢？", "Còn chú ấy?"]], note: "Đứng cuối câu, đọc nhẹ." },
          { zh: "他们", py: "tāmen", pos: "đại từ", vi: "họ, các bạn ấy", en: "they", hv: "tha môn", image: img("w-tamen"), ex: [["他们都是中国人。", "Họ đều là người Trung Quốc."]] },
          { zh: "都", py: "dōu", pos: "phó từ", vi: "đều", en: "all; both", hv: "đô", image: img("w-dou"), ex: [["他们都是中国人。", "Họ đều là người Trung Quốc."]] },
          { zh: "漂亮", py: "piàoliang", pos: "tính từ", vi: "xinh, đẹp", en: "pretty", hv: "phiêu lượng", image: img("w-piaoliang"), ex: [["真漂亮！", "Xinh quá!"]], note: "真 nghĩa là “thật”. 真漂亮 là “đẹp thật, xinh quá”." },
          { zh: "茄子", py: "qiézi", pos: "danh từ", vi: "quả cà tím; câu nói khi chụp ảnh", en: "eggplant; “cheese!”", image: img("w-qiezi"), ex: [["一、二、三，茄子！", "Một, hai, ba, cười nào!"]], note: "Nói qiézi thì miệng cười rất tươi, nên khi chụp ảnh ai cũng nói 茄子." },
        ],
        wordsNote: "Từ trong truyện. Sách không bắt buộc học thuộc, nhưng biết thì đọc truyện dễ hơn.",
        grammar: [
          { title: "Hỏi tiếp cho nhanh với 呢", formula: ["người mới", "呢？"], image: img("w-ne"),
            vi: "Đã hỏi một người rồi, hỏi người tiếp theo chỉ cần tên người đó và 呢.",
            arrows: [
              { from: "他是谁？", to: "他呢？", why: "Nói ngắn hơn mà vẫn hiểu là “Còn chú ấy là ai?”." },
              { from: "她是哪国人？", to: "他呢？", why: "Hỏi xong cô ấy, quay sang hỏi chú ấy." },
            ],
            ex: [["她是章子怡。他呢？", "Cô ấy là Chương Tử Di. Còn chú ấy?"]] },
          { title: "Nhiều người giống nhau thì dùng 都", formula: ["他们", "都", "是…"], image: img("w-dou"),
            vi: "们 cho biết có nhiều người. 都 (đều) đứng ngay trước 是.",
            arrows: [
              { from: "他是中国人。", to: "他们都是中国人。", why: "Hai người trở lên: 他们, và thêm 都." },
              { from: "他们是都中国人。", to: "他们都是中国人。", why: "都 đứng trước 是, không đứng sau.", fix: true },
            ],
            ex: [["他们都是中国人。", "Họ đều là người Trung Quốc."]],
            build: [["他们", "họ"], ["都", "đều"], ["是", "là"], ["中国人。", "người Trung Quốc"]], buildVi: "Họ đều là người Trung Quốc." },
        ],
        strokes: ["妈"],
      },
    ],

    /* the review walk: a photo with each statue */
    walk: {
      intro: "Đi một vòng bảo tàng tượng sáp. Mỗi lần nói đúng, được chụp một tấm ảnh lấy liền.",
      stops: [
        { time: "Phòng 1", vi: "Một bức tượng chú diễn viên. Hỏi mẹ chú ấy là ai.", a: "他是谁？", o: ["谁是他？", "他是哪国人？"] },
        { time: "Phòng 1", vi: "Một bạn hỏi: 他是谁？ Đó là Thành Long.", a: "他是成龙。", o: ["他是中国。", "成龙是谁？"] },
        { time: "Phòng 2", vi: "Hỏi Thành Long là người nước nào.", a: "成龙是哪国人？", o: ["成龙是人哪国？", "成龙是谁？"] },
        { time: "Phòng 2", vi: "Một bạn hỏi: 你是哪国人？ Mình là người Việt Nam.", a: "我是越南人。", o: ["我是越南。", "我是中国人。"] },
        { time: "Phòng 3", vi: "Gặp một cô rất xinh. Khen cô ấy.", a: "真漂亮！", o: ["她呢？", "再见！"] },
        { time: "Cửa ra", vi: "Mọi người đứng vào chụp ảnh. Đếm và cười!", a: "一、二、三，茄子！", o: ["一、二、三，再见！", "你好！你好！"] },
      ],
      got: "Đúng rồi! Tách, thêm một tấm ảnh!",
      all: "Đủ sáu tấm ảnh. Cả cuốn album bảo tàng đã đầy!",
      some: "Được {n} tấm ảnh. Đi lại một vòng để đủ sáu tấm nhé.",
    },

    cando: [
      ["Hỏi một người là ai.", "他是谁？"],
      ["Nói người đó là ai.", "他是成龙。"],
      ["Hỏi và nói người nước nào.", "你是哪国人？"],
      ["Hát bài Tìm bạn và thay tên bạn mình.", "找呀找呀找朋友"],
      ["Đếm và nói 茄子 khi chụp ảnh.", "一、二、三，茄子！"],
    ],

    toneGame: ["他", "是", "谁", "哪", "国", "人", "中", "找", "朋", "都", "妈", "呢"],

    /* mode: mc (choose), listen (hear `say`, choose), tone (hear `say`, choose the pinyin), tf, order (tiles)
       q8, q20 and q21 are the book's own test (page 13): 中国人, 他 for a woman, and 二 */
    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Muốn hỏi “Chú ấy là ai?”, nói thế nào?", a: "他是谁？", o: ["谁是他？", "他是哪国人？"], why: "谁 đứng ở chỗ của tên người." },
      { id: "q2", l: 1, mode: "listen", say: "他是成龙。", q: "Nghe và chọn câu đúng.", a: "他是成龙。", o: ["他是谁？", "他是中国人。"] },
      { id: "q3", l: 1, mode: "tone", say: "谁", q: "Nghe và chọn pinyin đúng.", a: "shéi", o: ["shèi", "shēi"] },
      { id: "q4", l: 1, mode: "tf", q: "他 và 她 đọc giống hệt nhau: tā.", a: "Đúng", why: "Chỉ khác khi viết: 他 con trai, 她 con gái." },
      { id: "q5", l: 1, mode: "order", q: "Cô ấy là ai?", a: ["她", "是", "谁？"] },
      { id: "q6", l: 1, mode: "mc", q: "是 nghĩa là gì?", a: "là", o: ["ai", "người"] },

      { id: "q7", l: 2, mode: "mc", q: "Muốn hỏi “Chú ấy là người nước nào?”, nói thế nào?", a: "他是哪国人？", o: ["他是人哪国？", "他是谁人？"], why: "哪国 đứng trước 人." },
      { id: "q8", l: 2, mode: "listen", say: "中国人", q: "Nghe và chọn từ đúng.", a: "中国人", o: ["人", "中国"] },
      { id: "q9", l: 2, mode: "tone", say: "哪", q: "Nghe và chọn pinyin đúng.", a: "nǎ", o: ["nà", "ná"] },
      { id: "q10", l: 2, mode: "mc", q: "人 nghĩa là gì?", a: "người", o: ["nước", "ai"] },
      { id: "q11", l: 2, mode: "tf", q: "Muốn nói “Tôi là người Trung Quốc”, có thể nói 我是中国。", a: "Sai", why: "Phải thêm 人: 我是中国人。" },
      { id: "q12", l: 2, mode: "order", q: "Thành Long là người nước nào?", a: ["成龙", "是", "哪国", "人？"] },

      { id: "q13", l: 3, mode: "listen", say: "找呀找呀找朋友，", q: "Nghe câu hát và chọn nghĩa đúng.", a: "Tìm à tìm à tìm bạn.", o: ["Tìm được một người bạn tốt.", "Bạn là bạn tốt của tôi."] },
      { id: "q14", l: 3, mode: "mc", q: "朋友 nghĩa là gì?", a: "bạn bè", o: ["thầy cô", "đất nước"] },
      { id: "q15", l: 3, mode: "order", q: "Bạn là bạn tốt của tôi.", a: ["你", "是", "我的", "好朋友。"] },
      { id: "q16", l: 3, mode: "mc", q: "Hát về Nguyệt Nguyệt, bạn ấy là người Trung Quốc: 月月，___，你是我的好朋友。", a: "中国人", o: ["哪国人", "中国"] },
      { id: "q17", l: 3, mode: "tone", say: "朋友", q: "Nghe và chọn pinyin đúng.", a: "péngyou", o: ["pēngyǒu", "pèngyou"] },

      { id: "q18", l: 4, mode: "mc", q: "Trong truyện, Chương Tử Di và Diêu Minh đều là người nước nào?", a: "中国人", o: ["越南人", "艾玛"] },
      { id: "q19", l: 4, mode: "listen", say: "他们都是中国人。", q: "Nghe và chọn nghĩa đúng.", a: "Họ đều là người Trung Quốc.", o: ["Họ không phải người Trung Quốc.", "Con biết chú này."] },
      { id: "q20", l: 4, mode: "tf", q: "Nói về một cô gái thì viết 他.", a: "Sai", why: "Cô gái thì viết 她, có bộ 女." },
      { id: "q21", l: 4, mode: "tf", q: "二 nghĩa là hai, như hai quả dâu tây.", a: "Đúng", why: "一、二、三: một, hai, ba." },
      { id: "q22", l: 4, mode: "mc", q: "Mẹ nói: 她是章子怡。 Nguyệt Nguyệt muốn hỏi tiếp về chú bên cạnh.", a: "他呢？", o: ["他吗？", "他都？"], why: "Hỏi tiếp người mới: …呢？" },
      { id: "q23", l: 4, mode: "mc", q: "Gặp một cô rất xinh. Khen thế nào?", a: "真漂亮！", o: ["真茄子！", "她呢？"] },
      { id: "q24", l: 4, mode: "listen", say: "一、二、三，茄子！", q: "Nghe và chọn: lúc này mọi người đang làm gì?", a: "Chụp ảnh", o: ["Hát bài Tìm bạn", "Chào tạm biệt"] },
    ],
  };
})();
