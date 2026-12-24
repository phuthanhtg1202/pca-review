/* HSK 1 Lesson 4, 我有两个孩子. All content of the review page and the presentation. Source: 新HSK教程 1, pages 18–26. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  const D = "〇一二三四五六七八九", num = (n) => (n < 10 ? D[n] : `${n < 20 ? "" : D[Math.floor(n / 10)]}十${n % 10 ? D[n % 10] : ""}`);
  window.PCA_UNIT = {
    num,
    meta: {
      id: "hsk1-lesson4-family-wall", course: "HSK 1", lesson: "Bài 4",
      title: "我有两个孩子", titlePy: "wǒ yǒu liǎng gè hái zi", titleVi: "Tôi có hai con",
      hero: "我家有…口人", heroPy: "wǒ jiā yǒu … kǒu rén", line: "Kể về gia đình, đếm người, hỏi tuổi.",
      about: "Kể nhà có mấy người, dùng 有 và 没有, đếm số, hỏi tuổi trẻ em và người lớn. Trang làm theo bức tường treo ảnh gia đình: treo từng khung ảnh lên để trang tự nói câu của nhà mình. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#1d6b48", navLabel: "Các khung ảnh", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a wall of family photos: the learner hangs the frames of their own family and the page says the sentence", navigation: "small framed photos on a picture rail", signature: "picture frames of different shapes", fonts: ["Grandstander", "LXGW WenKai GB", "Andika"], palette: ["#1d6b48", "#0f3b28", "#fbe3ea", "#ffb347", "#ffffff"] },
    hero: { image: img("hero"), focus: "50% 40%" },

    lexicon: {
      "多少": "duō shao", "哥哥": "gē ge", "姐姐": "jiě jie", "弟弟": "dì di", "妹妹": "mèi mei", "爸爸": "bà ba", "妈妈": "mā ma", "儿子": "ér zi", "女儿": "nǚ ér", "孩子": "hái zi", "今年": "jīn nián", "没有": "méi yǒu", "一个": "yí gè", "两个": "liǎng gè", "一百": "yì bǎi", "五百": "wǔ bǎi", "九百": "jiǔ bǎi", "一千": "yì qiān", "九千": "jiǔ qiān", "两本": "liǎng běn", "多大": "duō dà", "家人": "jiā rén", "几岁": "jǐ suì", "几口": "jǐ kǒu", "很忙": "hěn máng",
      "学生": "xué shēng", "老师": "lǎo shī", "同学": "tóng xué", "朋友": "péng you", "女朋友": "nǚ péng you", "中文": "Zhōng wén", "中国": "Zhōng guó", "越南": "Yuè nán", "名字": "míng zi", "什么": "shén me", "你好": "nǐ hǎo", "再见": "zài jiàn", "谢谢": "xiè xie", "我们": "wǒ men", "你们": "nǐ men", "课文": "kè wén", "练习": "liàn xí", "复习": "fù xí",
      "刘明": "Liú Míng", "王一雪": "Wáng Yī xuě", "王一飞": "Wáng Yī fēi", "一飞": "Yī fēi", "杨同乐": "Yáng Tóng lè", "李文": "Lǐ Wén", "白家月": "Bái Jiā yuè",
      "有": "yǒu", "个": "gè", "呢": "ne", "没": "méi", "家": "jiā", "几": "jǐ", "口": "kǒu", "和": "hé", "岁": "suì", "他": "tā", "多": "duō", "大": "dà", "二": "èr", "两": "liǎng", "百": "bǎi", "千": "qiān", "零": "líng", "〇": "líng", "本": "běn", "书": "shū",
      "数数": "shǔ shù", "说一说": "shuō yi shuō", "一": "yī", "三": "sān", "四": "sì", "五": "wǔ", "六": "liù", "七": "qī", "八": "bā", "九": "jiǔ", "十": "shí",
      "我": "wǒ", "你": "nǐ", "您": "nín", "她": "tā", "叫": "jiào", "是": "shì", "的": "de", "不": "bù", "很": "hěn", "也": "yě", "这": "zhè", "哪": "nǎ", "国": "guó", "人": "rén", "忙": "máng", "吗": "ma", "对": "duì", "谁": "shéi", "数": "shù", "说": "shuō", "少": "shǎo",
    },

    cast: {
      liuming: { zh: "刘明", vi: "Lưu Minh", image: face("liuming"), voice: "zh-CN-YunyangNeural" },
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: face("yixue"), voice: "zh-CN-XiaoxiaoNeural" },
      tongle: { zh: "杨同乐", vi: "Dương Đồng Lạc", image: face("tongle"), voice: "zh-CN-YunxiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "多少", tone: "tā yǒu èr shí gè xué shēng", title: "Cô có bao nhiêu học sinh?", say: "她有二十个学生。", map: "二十个学生",
        place: "Ở nhà, vợ chồng Lưu Minh và Vương Nhất Tuyết nói về em gái Nhất Phi.", image: img("scene-1"), book: "Sách trang 19 đến 21",
        dialogue: [
          ["liuming", "一飞忙吗？", "Nhất Phi có bận không em?"],
          ["yixue", "她很忙。", "Em ấy bận lắm."],
          ["liuming", "她有多少个学生？", "Em ấy có bao nhiêu học sinh?"],
          ["yixue", "她有二十个学生。", "Em ấy có hai mươi học sinh."],
        ],
        words: [
          { zh: "有", py: "yǒu", pos: "động từ", vi: "có", en: "have", hv: "hữu", image: img("w-you"), ex: [["我有一个姐姐。", "Tôi có một chị gái."]], note: "Không có là 没有, không nói 不有." },
          { zh: "多少", py: "duōshao", pos: "đại từ", vi: "bao nhiêu", en: "how many", hv: "đa thiểu", image: img("w-duoshao"), ex: [["你有多少个同学？", "Bạn có bao nhiêu bạn cùng lớp?"]], note: "Dùng khi con số có thể lớn." },
          { zh: "个", py: "gè", pos: "lượng từ", vi: "cái, người, con (từ để đếm)", en: "measure word", hv: "cá", image: img("w-ge"), say: "一个", ex: [["二十个学生", "hai mươi học sinh"]], note: "Đứng giữa số và danh từ. Trong câu thường đọc nhẹ." },
        ],
        grammar: [
          { title: "有 là có, 没有 là không có", formula: ["ai", "有 / 没有", "số + 个", "người, đồ vật"], image: img("scene-1"),
            vi: "Thứ tự giống tiếng Việt. Phủ định chỉ dùng 没, không dùng 不.",
            arrows: [
              { from: "我有姐姐。", to: "我没有姐姐。", why: "Không có: thêm 没 trước 有." },
              { from: "我不有姐姐。", to: "我没有姐姐。", why: "有 không bao giờ đi với 不.", fix: true },
              { from: "二十学生", to: "二十个学生", why: "Giữa số và người phải có 个, giống “hai mươi em học sinh”.", fix: true },
            ],
            ex: [["她有二十个学生。", "Cô ấy có hai mươi học sinh."]],
            build: [["她", "cô ấy"], ["有", "có"], ["二十", "hai mươi"], ["个", "(em)"], ["学生。", "học sinh"]], buildVi: "Cô ấy có hai mươi học sinh." },
          { title: "Đếm từ mười đến chín nghìn", formula: ["hàng chục", "十", "hàng đơn vị"],
            vi: "Đọc đúng như tiếng Việt: 24 là hai, mười, bốn. Từ 100 trở lên thêm 百 (trăm) và 千 (nghìn).",
            table: [["12", "十二", "20", "二十"], ["35", "三十五", "99", "九十九"], ["100", "一百", "1000", "一千"], ["208", "二百零八", "505", "五百零五"]],
            arrows: [], ex: [["一千五百二十八", "1528: một nghìn năm trăm hai mươi tám"], ["九千九百九十九", "9999: chín nghìn chín trăm chín mươi chín"]] },
        ],
        chain: { frame: "我有___个学生。", vi: "Đổi con số thật nhanh.", title: "Có bao nhiêu học sinh?", items: [["二十", "20 học sinh"], ["十二", "12 học sinh"], ["三十五", "35 học sinh"], ["一百", "100 học sinh"], ["两", "2 học sinh"]] },
        strokes: ["有", "个"],
      },
      {
        id: "2", time: "课文 2", zh: "我家", tone: "nǐ jiā yǒu jǐ kǒu rén", title: "Nhà bạn có mấy người?", say: "你家有几口人？", map: "四口人",
        place: "Ở công ty, Vương Nhất Tuyết và Dương Đồng Lạc nói về gia đình.", image: img("scene-2"), book: "Sách trang 21 đến 23",
        dialogue: [
          ["yixue", "我有两个哥哥，你呢？", "Tôi có hai anh trai, còn cậu?"],
          ["tongle", "我没有哥哥。", "Tôi không có anh trai."],
          ["yixue", "你家有几口人？", "Nhà cậu có mấy người?"],
          ["tongle", "我家有四口人，爸爸、妈妈、妹妹和我。", "Nhà tôi có bốn người: bố, mẹ, em gái và tôi."],
        ],
        words: [
          { zh: "哥哥", py: "gēge", pos: "danh từ", vi: "anh trai", en: "elder brother", hv: "ca ca", image: img("w-gege"), ex: [["我有两个哥哥。", "Tôi có hai anh trai."]] },
          { zh: "呢", py: "ne", pos: "trợ từ", vi: "còn … thì sao?", en: "and you?", image: img("w-ne"), say: "你呢？", ex: [["我很忙，你呢？", "Tôi bận lắm, còn bạn?"]] },
          { zh: "没有", py: "méiyǒu", pos: "động từ", vi: "không có", en: "not have", hv: "một hữu", image: img("w-meiyou"), ex: [["我没有妹妹。", "Tôi không có em gái."]] },
          { zh: "家", py: "jiā", pos: "danh từ", vi: "nhà, gia đình", en: "home; family", hv: "gia", image: img("w-jia"), ex: [["这是我家。", "Đây là nhà tôi."]] },
          { zh: "几", py: "jǐ", pos: "đại từ", vi: "mấy", en: "how many (few)", hv: "kỷ", image: img("w-ji"), ex: [["你有几个哥哥？", "Bạn có mấy anh trai?"]], note: "Dùng khi đoán con số dưới mười." },
          { zh: "口", py: "kǒu", pos: "lượng từ", vi: "(mấy) người trong nhà", en: "measure word for family", hv: "khẩu", image: img("w-kou"), say: "四口人", ex: [["我家有三口人。", "Nhà tôi có ba người."]], note: "Nghĩa gốc là “miệng”, giống “nhân khẩu”." },
          { zh: "爸爸", py: "bàba", pos: "danh từ", vi: "bố, ba", en: "dad", image: img("w-baba"), ex: [["我爸爸很忙。", "Bố tôi rất bận."]] },
          { zh: "妈妈", py: "māma", pos: "danh từ", vi: "mẹ, má", en: "mum", image: img("w-mama"), ex: [["我妈妈是老师。", "Mẹ tôi là giáo viên."]] },
          { zh: "妹妹", py: "mèimei", pos: "danh từ", vi: "em gái", en: "younger sister", hv: "muội muội", image: img("w-meimei"), ex: [["我有一个妹妹。", "Tôi có một em gái."]] },
          { zh: "和", py: "hé", pos: "liên từ", vi: "và", en: "and", hv: "hòa", image: img("w-he"), ex: [["妈妈和我", "mẹ và tôi"]] },
        ],
        grammar: [
          { title: "呢: hỏi ngược lại, không cần lặp", formula: ["nói về mình", "你呢？"], image: img("scene-2"),
            vi: "Nói về mình trước, rồi hỏi “còn bạn?”.",
            arrows: [
              { from: "我叫白家月。", to: "我叫白家月，你呢？", why: "Hỏi tên mà không cần nói lại 你叫什么名字." },
              { from: "我是中国人。", to: "我是中国人，你呢？", why: "Hỏi quốc tịch." },
              { from: "你呢吗？", to: "你呢？", why: "Đã có 呢 thì không thêm 吗.", fix: true },
            ],
            ex: [["我有两个哥哥，你呢？", "Tôi có hai anh trai, còn bạn?"]] },
          { title: "Số + lượng từ + danh từ", formula: ["số", "口 / 个 / 本", "danh từ"], image: img("w-kou"),
            vi: "Người trong nhà đếm bằng 口, người nói chung đếm bằng 个. Số 2 trước lượng từ là 两.",
            arrows: [
              { from: "二个哥哥", to: "两个哥哥", why: "Đếm hai người, hai vật thì dùng 两. 二 dùng khi đọc số.", fix: true },
              { from: "四个学生", to: "四口人", why: "Số người trong gia đình dùng 口." },
              { from: "十二", to: "两个", why: "Trong số 12, 20, 22 vẫn là 二." },
            ],
            ex: [["我家有四口人。", "Nhà tôi có bốn người."]],
            build: [["我家", "nhà tôi"], ["有", "có"], ["四", "bốn"], ["口", "(khẩu)"], ["人。", "người"]], buildVi: "Nhà tôi có bốn người." },
        ],
        strokes: ["家", "口"],
      },
      {
        id: "3", time: "课文 3", zh: "几岁", tone: "nín nǚ ér duō dà", title: "Các con mấy tuổi rồi?", say: "他今年五岁。", map: "他五岁",
        place: "Trên phố, Dương Đồng Lạc gặp Vương Nhất Tuyết đi cùng con.", image: img("scene-3"), book: "Sách trang 24 và 25",
        dialogue: [
          ["tongle", "这是您儿子吗？", "Đây là con trai chị ạ?"],
          ["yixue", "是的。我有两个孩子，一个儿子，一个女儿。", "Đúng vậy. Tôi có hai con, một trai, một gái."],
          ["tongle", "您儿子几岁？", "Con trai chị mấy tuổi?"],
          ["yixue", "他今年五岁。", "Cháu năm nay năm tuổi."],
          ["tongle", "您女儿多大？", "Con gái chị bao nhiêu tuổi?"],
          ["yixue", "她今年十二。", "Cháu năm nay mười hai."],
        ],
        words: [
          { zh: "儿子", py: "érzi", pos: "danh từ", vi: "con trai", en: "son", hv: "nhi tử", image: img("w-erzi"), ex: [["这是我儿子。", "Đây là con trai tôi."]] },
          { zh: "孩子", py: "háizi", pos: "danh từ", vi: "con, trẻ em", en: "child", hv: "hài tử", image: img("w-haizi"), ex: [["她有两个孩子。", "Chị ấy có hai con."]] },
          { zh: "女儿", py: "nǚ'ér", pos: "danh từ", vi: "con gái", en: "daughter", hv: "nữ nhi", image: img("w-nver"), ex: [["我女儿十二岁。", "Con gái tôi mười hai tuổi."]] },
          { zh: "岁", py: "suì", pos: "lượng từ", vi: "tuổi", en: "years old", hv: "tuế", image: img("w-sui"), ex: [["我二十岁。", "Tôi hai mươi tuổi."]] },
          { zh: "他", py: "tā", pos: "đại từ", vi: "anh ấy, cậu ấy", en: "he", hv: "tha", image: img("w-ta"), ex: [["他是我哥哥。", "Anh ấy là anh trai tôi."]] },
          { zh: "今年", py: "jīnnián", pos: "danh từ", vi: "năm nay", en: "this year", hv: "kim niên", image: img("w-jinnian"), ex: [["我今年十八岁。", "Năm nay tôi mười tám tuổi."]] },
          { zh: "多", py: "duō", pos: "phó từ", vi: "bao nhiêu, đến mức nào", en: "how", hv: "đa", image: img("w-duo"), say: "多大", ex: [["你多大？", "Bạn bao nhiêu tuổi?"]] },
          { zh: "大", py: "dà", pos: "tính từ", vi: "to, lớn (tuổi)", en: "big; old", hv: "đại", image: img("w-da"), ex: [["你女儿多大？", "Con gái bạn bao nhiêu tuổi?"]] },
        ],
        grammar: [
          { title: "Hỏi tuổi: 几岁 hay 多大?", formula: ["ai", "今年", "几岁 / 多大？"], image: img("scene-3"),
            vi: "Trẻ dưới mười tuổi hỏi 几岁. Từ mười tuổi trở lên hỏi 多大.",
            arrows: [
              { from: "您儿子多大？", to: "您儿子几岁？", why: "Em bé: hỏi 几岁 tự nhiên hơn." },
              { from: "他是五岁。", to: "他五岁。", why: "Nói tuổi không cần 是.", fix: true },
              { from: "她十二岁。", to: "她今年十二。", why: "Trên mười tuổi có thể bỏ 岁. Dưới mười thì giữ lại." },
            ],
            ex: [["我今年二十岁，你呢？", "Năm nay tôi hai mươi tuổi, còn bạn?"]],
            build: [["您女儿", "con gái chị"], ["今年", "năm nay"], ["多大？", "bao nhiêu tuổi"]], buildVi: "Con gái chị năm nay bao nhiêu tuổi?" },
        ],
        strokes: ["岁", "多"],
      },
      {
        id: "4", time: "练习", zh: "说一说", tone: "wǒ jiā yǒu sì kǒu rén", title: "Kể về gia đình mình", say: "我家有四口人。", map: "我家",
        place: "Điền từ, nhìn ảnh nói câu, rồi hỏi nhau về gia đình.", image: img("scene-4"), book: "Sách trang 25 và 26", kind: "sound",
        words: [], grammar: [],
        fill: [
          ["王一飞老师有___个学生。", "二十", "Cô Vương Nhất Phi có hai mươi học sinh."],
          ["杨同乐家有四___人。", "口", "Nhà Dương Đồng Lạc có bốn người."],
          ["我有两个孩子，你___？", "呢", "Tôi có hai con, còn bạn?"],
          ["我___孩子。", "没有", "Tôi không có con."],
          ["您女儿今年多___？", "大", "Con gái chị năm nay bao nhiêu tuổi?"],
        ],
        look: [
          { image: img("look-1"), zh: "他家有___。", a: "六口人", vi: "Nhà anh ấy có sáu người." },
          { image: img("look-2"), zh: "这是李文的爸爸___妈妈。", a: "和", vi: "Đây là bố và mẹ của Lý Văn." },
          { image: img("look-3"), zh: "我儿子今年___。", a: "五岁", vi: "Con trai tôi năm nay năm tuổi." },
          { image: img("look-4"), zh: "我有一个___。", a: "妹妹", vi: "Tôi có một em gái." },
        ],
        pairTitle: "Hai người một cặp: hỏi về gia đình bạn mình",
        pair: [["你家有几口人？", "Nhà bạn có mấy người?"], ["我家有四口人，爸爸、妈妈、哥哥和我。", "Nhà mình có bốn người: bố, mẹ, anh trai và mình."], ["你哥哥多大？", "Anh trai bạn bao nhiêu tuổi?"], ["他今年二十岁。你呢？", "Anh ấy năm nay hai mươi tuổi. Còn bạn?"]],
        strokes: ["四", "六"],
      },
    ],

    walk: {
      intro: "Một người họ hàng xem ảnh và hỏi về từng người. Trả lời đúng thì khung ảnh được treo lên.",
      got: "Đúng rồi, treo ảnh lên!",
      stops: [
        { time: "Ảnh 1", vi: "Họ hỏi: 你家有几口人？", a: "我家有四口人。", o: ["我家有四个岁。", "我家是四人。"] },
        { time: "Ảnh 2", vi: "Họ hỏi có anh trai không. Mình không có.", a: "我没有哥哥。", o: ["我不有哥哥。", "我不是哥哥。"] },
        { time: "Ảnh 3", vi: "Mình có hai người chị.", a: "我有两个姐姐。", o: ["我有二个姐姐。", "我有两口姐姐。"] },
        { time: "Ảnh 4", vi: "Hỏi tuổi một em bé trong ảnh.", a: "他几岁？", o: ["他几口？", "他多少个？"] },
        { time: "Ảnh 5", vi: "Hỏi tuổi một chị sinh viên.", a: "你多大？", o: ["你几个？", "你是岁吗？"] },
        { time: "Ảnh 6", vi: "Nói tuổi của mình rồi hỏi lại.", a: "我今年二十岁，你呢？", o: ["我今年是二十个，你吗？", "你呢我二十岁？"] },
      ],
      all: "Sáu khung ảnh đã lên tường. Bức tường gia đình đẹp quá!",
      some: "Đã treo {n} khung. Đi lại một vòng để đủ sáu khung nhé.",
    },

    cando: [
      ["Nói nhà mình có mấy người.", "我家有四口人。"],
      ["Nói mình có và không có ai.", "我没有妹妹。"],
      ["Đếm và hỏi số lượng.", "你有多少个学生？"],
      ["Hỏi tuổi trẻ em và người lớn.", "您女儿多大？"],
      ["Hỏi ngược lại bằng 呢.", "我二十岁，你呢？"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "“Tôi không có chị gái” nói thế nào?", a: "我没有姐姐。", o: ["我不有姐姐。", "我不是姐姐。"], why: "有 luôn phủ định bằng 没." },
      { id: "q2", l: 1, mode: "mc", q: "Chọn cụm đúng.", a: "二十个学生", o: ["二十学生", "个二十学生"], why: "Số + 个 + người." },
      { id: "q3", l: 1, mode: "listen", say: "三十五", q: "Nghe và chọn số đúng.", a: "35", o: ["53", "305"] },
      { id: "q4", l: 1, mode: "listen", say: "二百零八", q: "Nghe và chọn số đúng.", a: "208", o: ["280", "2008"] },
      { id: "q5", l: 1, mode: "order", q: "Cô ấy có hai mươi học sinh.", a: ["她", "有", "二十", "个", "学生。"] },
      { id: "q6", l: 1, mode: "tone", say: "多少", q: "Nghe và chọn pinyin đúng.", a: "duōshao", o: ["duòshǎo", "tuōshao"] },
      { id: "q7", l: 1, mode: "tf", q: "Nhất Phi có mười hai học sinh.", a: "Sai", why: "她有二十个学生。" },

      { id: "q8", l: 2, mode: "mc", q: "Hỏi nhà bạn có mấy người.", a: "你家有几口人？", o: ["你家有几岁人？", "你家是谁？"] },
      { id: "q9", l: 2, mode: "mc", q: "“Hai anh trai” nói thế nào?", a: "两个哥哥", o: ["二个哥哥", "两哥哥个"], why: "Trước lượng từ dùng 两." },
      { id: "q10", l: 2, mode: "listen", say: "我家有四口人，爸爸、妈妈、妹妹和我。", q: "Nghe. Trong nhà có ai?", a: "bố, mẹ, em gái và tôi", o: ["bố, mẹ, anh trai và tôi", "bố, mẹ và hai em gái"] },
      { id: "q11", l: 2, mode: "mc", q: "Bạn nói: 我是越南人。 rồi muốn hỏi lại. Thêm gì?", a: "你呢？", o: ["你吗？", "呢你？"] },
      { id: "q12", l: 2, mode: "order", q: "Nhà tôi có bốn người.", a: ["我家", "有", "四", "口", "人。"] },
      { id: "q13", l: 2, mode: "tone", say: "妹妹", q: "Nghe và chọn pinyin đúng.", a: "mèimei", o: ["méimei", "māma"] },
      { id: "q14", l: 2, mode: "tf", q: "Dương Đồng Lạc có hai anh trai.", a: "Sai", why: "杨同乐没有哥哥。 Người có hai anh trai là Vương Nhất Tuyết." },
      { id: "q15", l: 2, mode: "mc", q: "Đoán con số nhỏ hơn mười thì hỏi bằng từ nào?", a: "几", o: ["多少", "哪"] },

      { id: "q16", l: 3, mode: "mc", q: "Hỏi tuổi một bé mẫu giáo.", a: "你几岁？", o: ["你几口？", "你多少？"] },
      { id: "q17", l: 3, mode: "mc", q: "Chọn câu đúng.", a: "他今年五岁。", o: ["他今年是五岁个。", "他五今年岁。"], why: "Nói tuổi không cần 是." },
      { id: "q18", l: 3, mode: "listen", say: "她今年十二。", q: "Nghe. Cô bé bao nhiêu tuổi?", a: "12 tuổi", o: ["20 tuổi", "2 tuổi"] },
      { id: "q19", l: 3, mode: "mc", q: "女儿 nghĩa là gì?", a: "con gái", o: ["con trai", "em gái"] },
      { id: "q20", l: 3, mode: "order", q: "Con gái chị năm nay bao nhiêu tuổi?", a: ["您女儿", "今年", "多大？"] },
      { id: "q21", l: 3, mode: "tone", say: "孩子", q: "Nghe và chọn pinyin đúng.", a: "háizi", o: ["hǎizi", "hāizi"] },
      { id: "q22", l: 3, mode: "tf", q: "Vương Nhất Tuyết có hai con: một trai, một gái.", a: "Đúng", why: "一个儿子，一个女儿。" },

      { id: "q23", l: 4, mode: "mc", q: "您女儿今年多___？", a: "大", o: ["少", "岁"] },
      { id: "q24", l: 4, mode: "mc", q: "杨同乐家有四___人。", a: "口", o: ["个岁", "本"] },
      { id: "q25", l: 4, mode: "listen", say: "我有两个孩子，一个儿子，一个女儿。", q: "Nghe và chọn nghĩa đúng.", a: "Tôi có hai con, một trai, một gái.", o: ["Tôi có một con trai và hai con gái.", "Tôi không có con gái."] },
      { id: "q26", l: 4, mode: "order", q: "Tôi có hai anh trai, còn bạn?", a: ["我有", "两个", "哥哥，", "你呢？"] },
      { id: "q27", l: 4, mode: "listen", say: "九十九", q: "Nghe và chọn số đúng.", a: "99", o: ["66", "19"] },
      { id: "q28", l: 4, mode: "tone", say: "女儿", q: "Nghe và chọn pinyin đúng.", a: "nǚ'ér", o: ["nǔ'ér", "nǚ'èr"] },
    ],

    family: [["爸爸", "bố", "w-baba"], ["妈妈", "mẹ", "w-mama"], ["哥哥", "anh trai", "w-gege"], ["姐姐", "chị gái", "w-jiejie"], ["弟弟", "em trai", "w-didi"], ["妹妹", "em gái", "w-meimei"]],
    extraSay: ["和我", "弟弟", "姐姐", "我家有一口人。", "我家有两口人。", "我家有三口人。", "我家有五口人。", "我家有六口人。", "我家有七口人。", ...Array.from({ length: 99 }, (_, i) => num(i + 1))],
  };
})();
