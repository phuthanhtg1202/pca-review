/* YCT 1 Lesson 11, 你吃什么？ All content of the review page and the presentation. Source: YCT Standard Course 1, pages 49–53,
   test listening script on page 61 and answers on page 62. For children of about 6 to 10.
   From the book: key sentences, the 9 new words, both "Let's read" talks with their questions, the match, the mini story 你喜欢吃什么？,
   the chant 熊猫爱吃竹子 with "replace it with your favourite food", the pair work and the test.
   Written for this page: Xingxing's first Earth picnic around them (the book's people have no names: 月月 and her mother at the buffet,
   星星's alien family at the birthday dinner, 星星 flying round the world to ask the story's children), the grammar steps,
   the picnic walk, the questions and every Vietnamese line.
   Chinese is written plainly: the kit adds pinyin from `lexicon`, so every character used below must be covered there. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  const WHO = [["我", "Tớ"], ["星星", "Tinh Tinh"], ["熊猫", "Gấu trúc"], ["猴子", "Khỉ con"]];
  const MODES = [["", "吃 / 喝", "ăn, uống"], ["爱", "爱", "thích"]];
  /* zh, meaning, verb, picture */
  const FOODS = [["米饭", "cơm", "吃", "w-mifan"], ["面条", "mì sợi", "吃", "w-miantiao"], ["苹果", "táo", "吃", "w-pingguo"], ["蛋糕", "bánh ngọt", "吃", "w-dangao"], ["牛奶", "sữa", "喝", "w-niunai"], ["水", "nước", "喝", "w-shui"]];
  const line = (w, m, f) => { const x = FOODS.find((y) => y[0] === f); return `${w}${m}${x[2]}${f}。`; };
  window.PCA_UNIT = {
    meta: {
      id: "yct1-lesson11-food", course: "YCT 1", lesson: "Bài 11",
      title: "你吃什么？", titlePy: "Nǐ chī shénme?", titleVi: "Bạn ăn gì?",
      hero: "爱吃什么", heroPy: "ài chī shénme", line: "Tinh Tinh trải khăn picnic, lần đầu nếm món ăn Trái Đất. Ai thích ăn gì, uống gì?",
      about: "Hỏi bạn ăn gì, uống gì với 吃, 喝, 什么 và 哪个, nói món mình thích với 爱 và 喜欢, gọi tên cơm, mì, táo, sữa, nước và bánh ngọt, nghe truyện 你喜欢吃什么？ và đọc bài vè 熊猫爱吃竹子. Trang làm theo buổi picnic đầu tiên của Tinh Tinh: chọn ai, chọn món trên khăn và trang nói câu. Có âm thanh, viết chữ, trò chơi, bài kiểm tra trong sách và bản trình chiếu.",
      theme: "#4f6b0f", navLabel: "Các đĩa trên khăn picnic", startLabel: "Trải khăn picnic",
      home: "../../index.html",
    },
    design: {
      concept: "Xingxing's first Earth picnic: a red-and-cream gingham blanket on a meadow, with plates of rice, noodles, apples, cake, milk and water; every part of the lesson is a plate on the blanket",
      navigation: "round plates with a gingham rim lying in a row on an olive-green tablecloth strip",
      signature: "the gingham check: a soft red-and-cream checked border under every header and around every picture, and round plates for buttons",
      fonts: ["Grandstander", "LXGW WenKai GB", "Andika"],
      palette: ["#4f6b0f", "#2f420a", "#f6f8e6", "#e0523f", "#ffd25a", "#ffffff"],
      motifs: ["gingham checks", "round plates", "a wicker picnic basket", "little forks"],
    },
    hero: { image: img("hero"), focus: "50% 40%" },

    /* longest entry first wins: 什么 shénme, 哪个 nǎge, 喜欢 xǐhuan and 不爱 bú ài */
    lexicon: {
      /* earlier lessons */ "课文": "kè wén", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "李": "Lǐ", "好": "hǎo", "妈": "mā", "大": "dà", "家": "jiā", "学": "xué", "老": "lǎo", "师": "shī", "谢": "xiè", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "文": "Wén", "复习": "fù xí", "明": "míng", "课": "kè", "作": "zuò", "朋友": "péng you", "医生": "yī shēng", "读": "dú", "友": "yǒu", "朋": "péng", "医": "yī", "小朋友": "xiǎo péng yǒu", "月": "yuè", "听": "tīng", "同学们": "tóng xué men", "哥哥": "gē ge", "事": "shì", "小猫": "xiǎo māo", "狗": "gǒu", "小狗": "xiǎo gǒu", "游": "yóu", "是谁": "shì shéi", "爸": "bà", "鱼": "yú", "乐": "lè", "长": "cháng", "张": "zhāng", "游戏": "yóu xì", "作业": "zuò yè", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "伟强": "Wěi qiáng", "强": "qiáng", "伟": "wěi", "芳": "fāng", "星": "xīng", "练": "liàn", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "我的": "wǒ de", "艾玛": "Ài mǎ", "故事": "gù shi", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "读一读": "dú yi dú", "练一练": "liàn yi liàn", "明明": "Míng ming", "谁的": "shéi de", "熊医生": "xióng yī shēng", "乐乐": "Lè le",
      "什么": "shén me", "哪个": "nǎ ge", "这个": "zhè ge", "苹果": "píng guǒ", "牛奶": "niú nǎi", "米饭": "mǐ fàn", "面条": "miàn tiáo", "蛋糕": "dàn gāo",
      "今天": "jīn tiān", "生日": "shēng rì", "喜欢": "xǐ huan", "寿司": "shòu sī", "比萨": "bǐ sà", "冰水": "bīng shuǐ", "热水": "rè shuǐ",
      "熊猫": "xióng māo", "猴子": "hóu zi", "竹子": "zhú zi", "香蕉": "xiāng jiāo", "不爱": "bú ài", "她们": "tā men", "我们": "wǒ men", "这儿": "zhèr",
      "女孩": "nǚ hái", "对不对": "duì bu duì", "念一念": "niàn yi niàn", "男孩": "nán hái", "爸爸": "bà ba", "妈妈": "mā ma", "谢谢": "xiè xie", "星星": "Xīng xing", "月月": "Yuè yue",
      "吃": "chī", "喝": "hē", "水": "shuǐ", "爱": "ài", "谁": "shéi", "果": "guǒ", "米": "mǐ", "饭": "fàn", "面": "miàn", "条": "tiáo", "蛋": "dàn", "糕": "gāo",
      "苹": "píng", "牛": "niú", "奶": "nǎi", "喜": "xǐ", "欢": "huān", "寿": "shòu", "司": "sī", "比": "bǐ", "萨": "sà", "冰": "bīng", "热": "rè",
      "竹": "zhú", "香": "xiāng", "蕉": "jiāo", "猴": "hóu", "熊": "xióng", "猫": "māo", "子": "zi", "今": "jīn", "天": "tiān", "生": "shēng", "日": "rì",
      "对": "duì", "念": "niàn", "一": "yī", "哪": "nǎ", "个": "gè", "这": "zhè", "什": "shén", "么": "me", "女": "nǚ", "男": "nán", "孩": "hái",
      "我": "wǒ", "你": "nǐ", "他": "tā", "她": "tā", "们": "men", "是": "shì", "的": "de", "和": "hé", "不": "bù", "吗": "ma", "在": "zài", "儿": "ér",
    },

    cast: {
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: face("yueyue"), voice: "zh-CN-XiaoyiNeural" },
      mama: { zh: "妈妈", vi: "mẹ của Nguyệt Nguyệt", image: img("face-mama"), voice: "zh-CN-XiaoxiaoNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: face("xingxing"), voice: "zh-CN-YunxiaNeural" },
      xmama: { zh: "妈妈", vi: "mẹ của Tinh Tinh", image: img("face-xmama"), voice: "zh-CN-XiaoxiaoNeural" },
      jp: { zh: "女孩", vi: "bạn gái ở Nhật Bản", image: img("face-jp"), voice: "zh-CN-XiaoyiNeural" },
      it: { zh: "男孩", vi: "bạn trai ở Ý", image: img("face-it"), voice: "zh-CN-YunxiaNeural" },
      us: { zh: "我们", vi: "hai bạn trai ở Mỹ", image: img("face-us"), voice: "zh-CN-YunxiNeural" },
      cn: { zh: "她们", vi: "hai bạn gái ở Bắc Kinh", image: img("face-cn"), voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "你吃什么", tone: "nǐ chī shén me", title: "Ở quầy buffet: bạn ăn gì, uống gì?", say: "你吃什么？", map: "我吃苹果",
        place: "Trước buổi picnic, Nguyệt Nguyệt cùng mẹ đi quầy buffet chọn đồ ăn, đồ uống mang theo.", image: img("scene-1"), book: "Sách trang 49 và 50",
        dialogue: [
          ["mama", "你吃什么？", "Con ăn gì?"],
          ["yueyue", "我吃苹果。", "Con ăn táo."],
          ["mama", "牛奶和水，你喝哪个？", "Sữa và nước, con uống cái nào?"],
          ["yueyue", "我喝牛奶。", "Con uống sữa."],
        ],
        words: [
          { zh: "吃", py: "chī", pos: "động từ", vi: "ăn", en: "to eat", hv: "ngật", image: img("w-chi"), ex: [["你吃什么？", "Bạn ăn gì?"], ["吃苹果", "ăn táo"]] },
          { zh: "喝", py: "hē", pos: "động từ", vi: "uống", en: "to drink", hv: "hát", image: img("w-he"), ex: [["喝牛奶", "uống sữa"], ["我喝水。", "Tớ uống nước."]], note: "Đồ ăn thì 吃, đồ uống thì 喝." },
          { zh: "苹果", py: "píngguǒ", pos: "danh từ", vi: "quả táo", en: "apple", hv: "bình quả", image: img("w-pingguo"), ex: [["我吃苹果。", "Tớ ăn táo."]] },
          { zh: "牛奶", py: "niúnǎi", pos: "danh từ", vi: "sữa", en: "milk", hv: "ngưu nãi", image: img("w-niunai"), ex: [["我喝牛奶。", "Tớ uống sữa."]], note: "牛 là con bò, 奶 là sữa: sữa bò." },
          { zh: "水", py: "shuǐ", pos: "danh từ", vi: "nước", en: "water", hv: "thủy", image: img("w-shui"), ex: [["我喝水。", "Tớ uống nước."]] },
        ],
        grammar: [
          { title: "吃 / 喝 + 什么: ăn gì, uống gì?", formula: ["ai", "吃 / 喝", "什么？"], image: img("w-chi"),
            vi: "Hỏi ăn gì thì nói 吃什么, uống gì thì nói 喝什么. Trả lời: đổi 什么 thành món mình chọn.",
            arrows: [
              { from: "你吃什么？", to: "我吃苹果。", why: "Đổi 什么 thành 苹果, đổi 你 thành 我." },
              { from: "你什么吃？", to: "你吃什么？", why: "什么 đứng sau 吃.", fix: true },
              { from: "我吃牛奶。", to: "我喝牛奶。", why: "Sữa là đồ uống, nên dùng 喝.", fix: true },
            ],
            ex: [["你喝什么？", "Bạn uống gì?"], ["我喝水。", "Tớ uống nước."]],
            build: [["我", "tớ"], ["吃", "ăn"], ["苹果。", "táo"]], buildVi: "Tớ ăn táo." },
          { title: "A 和 B，你喝哪个？ chọn cái nào?", formula: ["A 和 B，", "你喝", "哪个？"], image: img("w-niunai"),
            vi: "Có hai món để chọn thì nói cả hai món với 和, rồi hỏi 哪个 (cái nào). Trả lời bằng món mình chọn.",
            arrows: [
              { from: "牛奶和水，你喝哪个？", to: "我喝牛奶。", why: "Chọn một trong hai món." },
              { from: "苹果和蛋糕，你吃哪个？", to: "我吃蛋糕。", why: "Đồ ăn thì hỏi 吃哪个." },
              { from: "你喝哪个牛奶和水？", to: "牛奶和水，你喝哪个？", why: "Nói hai món trước, rồi mới hỏi.", fix: true },
            ],
            ex: [["牛奶和水，你喝哪个？", "Sữa và nước, bạn uống cái nào?"]] },
        ],
        strokes: ["吃", "水"],
      },
      {
        id: "2", time: "课文 2", zh: "今天吃什么", tone: "jīn tiān chī shén me", title: "Sinh nhật bố Tinh Tinh: hôm nay ăn gì?", say: "今天吃什么？", map: "爱吃蛋糕",
        place: "Ở nhà Tinh Tinh, cả nhà ngồi quanh bàn ăn mừng sinh nhật bố. Tinh Tinh hỏi mẹ hôm nay ăn gì.", image: img("scene-2"), book: "Sách trang 49 và 50",
        dialogue: [
          ["xingxing", "今天吃什么？", "Hôm nay ăn gì hả mẹ?"],
          ["xmama", "今天是爸爸的生日，吃面条。", "Hôm nay là sinh nhật bố, ăn mì."],
          ["xingxing", "我爱吃蛋糕。", "Con thích ăn bánh ngọt."],
        ],
        words: [
          { zh: "米饭", py: "mǐfàn", pos: "danh từ", vi: "cơm", en: "rice", hv: "mễ phạn", image: img("w-mifan"), ex: [["我吃米饭。", "Tớ ăn cơm."]] },
          { zh: "面条", py: "miàntiáo", pos: "danh từ", vi: "mì sợi", en: "noodles", hv: "diện điều", image: img("w-miantiao"), ex: [["今天吃面条。", "Hôm nay ăn mì."]], note: "Ở Trung Quốc, ngày sinh nhật hay ăn một bát mì dài, chúc sống lâu." },
          { zh: "爱", py: "ài", pos: "động từ", vi: "yêu, rất thích", en: "to love", hv: "ái", image: img("w-ai"), ex: [["我爱吃面条。", "Tớ rất thích ăn mì."]] },
          { zh: "蛋糕", py: "dàngāo", pos: "danh từ", vi: "bánh ngọt, bánh kem", en: "cake", hv: "đản cao", image: img("w-dangao"), ex: [["我爱吃蛋糕。", "Tớ thích ăn bánh ngọt."]], note: "Sách đánh dấu sao (*): từ thêm, biết là được." },
        ],
        grammar: [
          { title: "爱 + 吃 / 喝: thích ăn, thích uống", formula: ["ai", "爱", "吃 / 喝", "món"], image: img("w-ai"),
            vi: "Đặt 爱 trước 吃 hoặc 喝 để nói món mình rất thích.",
            arrows: [
              { from: "我吃蛋糕。", to: "我爱吃蛋糕。", why: "Thêm 爱: tớ rất thích ăn bánh ngọt." },
              { from: "我吃爱蛋糕。", to: "我爱吃蛋糕。", why: "爱 đứng trước 吃.", fix: true },
              { from: "你爱吃什么？", to: "我爱吃面条。", why: "Hỏi món bạn thích, trả lời món mình thích." },
            ],
            ex: [["他爱吃蛋糕。", "Cậu ấy thích ăn bánh ngọt."], ["我爱喝牛奶。", "Tớ thích uống sữa."]],
            build: [["我", "tớ"], ["爱", "thích"], ["吃", "ăn"], ["蛋糕。", "bánh ngọt"]], buildVi: "Tớ thích ăn bánh ngọt." },
          { title: "今天是…的生日: hôm nay là sinh nhật ai", formula: ["今天是", "ai", "的生日"], image: img("scene-2"),
            vi: "Muốn nói hôm nay là sinh nhật ai thì đặt tên người đó giữa 今天是 và 的生日.",
            arrows: [
              { from: "今天是爸爸的生日。", to: "今天是妈妈的生日。", why: "Đổi người là có câu mới." },
              { from: "今天是我的生日。", to: "今天是星星的生日。", why: "Tên bạn cũng đặt vào chỗ đó." },
              { from: "今天是生日爸爸的。", to: "今天是爸爸的生日。", why: "的 đứng giữa người và 生日.", fix: true },
            ],
            ex: [["今天是爸爸的生日，吃面条。", "Hôm nay là sinh nhật bố, ăn mì."]] },
        ],
        strokes: ["米", "牛"],
      },
      {
        id: "3", time: "故事", zh: "你喜欢吃什么", tone: "nǐ xǐ huan chī shén me", title: "Truyện: Tinh Tinh bay vòng quanh thế giới", say: "你喜欢吃什么？", map: "喜欢吃寿司",
        place: "Tinh Tinh lái đĩa bay đi khắp thế giới, gặp các bạn nhỏ ở Nhật Bản, Ý, Mỹ và Bắc Kinh, hỏi các bạn thích ăn gì, uống gì.", image: img("scene-3"), book: "Sách trang 51",
        dialogue: [
          ["xingxing", "你喜欢吃什么？", "Bạn thích ăn gì?"],
          ["jp", "我喜欢吃寿司。", "Tớ thích ăn sushi."],
          ["it", "我喜欢吃比萨。", "Tớ thích ăn pizza."],
          ["us", "我们爱喝冰水。", "Chúng tớ thích uống nước đá."],
          ["cn", "我们爱喝热水。", "Chúng tớ thích uống nước nóng."],
        ],
        wordsNote: "Từ trong truyện, để hiểu truyện. Không có trong bảng từ mới của sách.",
        words: [
          { zh: "喜欢", py: "xǐhuan", pos: "động từ", vi: "thích", en: "to like", hv: "hỉ hoan", image: img("w-xihuan"), ex: [["你喜欢吃什么？", "Bạn thích ăn gì?"]], note: "喜欢 và 爱 đều là thích. 爱 là thích lắm." },
          { zh: "寿司", py: "shòusī", pos: "danh từ", vi: "sushi", en: "sushi", image: img("w-shousi"), ex: [["我喜欢吃寿司。", "Tớ thích ăn sushi."]] },
          { zh: "比萨", py: "bǐsà", pos: "danh từ", vi: "bánh pizza", en: "pizza", image: img("w-bisa"), ex: [["我喜欢吃比萨。", "Tớ thích ăn pizza."]], note: "Đọc gần giống “pizza”." },
          { zh: "冰水", py: "bīngshuǐ", pos: "danh từ", vi: "nước đá", en: "ice water", hv: "băng thủy", image: img("w-bingshui"), ex: [["我们爱喝冰水。", "Chúng tớ thích uống nước đá."]] },
          { zh: "热水", py: "rèshuǐ", pos: "danh từ", vi: "nước nóng", en: "hot water", hv: "nhiệt thủy", image: img("w-reshui"), ex: [["我们爱喝热水。", "Chúng tớ thích uống nước nóng."]], note: "Nhiều bạn nhỏ ở Trung Quốc quen uống nước ấm." },
        ],
        grammar: [
          { title: "喜欢 + 吃 / 喝: thích ăn, thích uống", formula: ["ai", "喜欢", "吃 / 喝", "món"], image: img("w-xihuan"),
            vi: "喜欢 dùng giống 爱: đặt trước 吃 hoặc 喝. Hỏi bạn thích ăn gì thì nói 你喜欢吃什么？",
            arrows: [
              { from: "你喜欢吃什么？", to: "我喜欢吃比萨。", why: "Đổi 什么 thành món mình thích." },
              { from: "我爱吃寿司。", to: "我喜欢吃寿司。", why: "爱 và 喜欢 đổi chỗ cho nhau được." },
              { from: "我喜欢比萨吃。", to: "我喜欢吃比萨。", why: "Món ăn đứng sau 吃.", fix: true },
            ],
            ex: [["我们爱喝冰水。", "Chúng tớ thích uống nước đá."]],
            build: [["我", "tớ"], ["喜欢", "thích"], ["吃", "ăn"], ["寿司。", "sushi"]], buildVi: "Tớ thích ăn sushi." },
          { title: "不 + 吃 / 爱: không ăn, không thích", formula: ["ai", "不", "吃 / 爱吃", "món"], image: img("w-pingguo"),
            vi: "Không ăn món gì thì đặt 不 trước 吃. Không thích thì nói 不爱吃. Trước 爱, chữ 不 đọc bú.",
            arrows: [
              { from: "你吃苹果吗？", to: "我不吃苹果。", why: "Không ăn: thêm 不 trước 吃." },
              { from: "我吃不苹果。", to: "我不吃苹果。", why: "不 đứng trước 吃.", fix: true },
              { from: "她爱吃这个。", to: "她不爱吃这个。", why: "Không thích: thêm 不 trước 爱." },
            ],
            ex: [["我不吃苹果。", "Tớ không ăn táo."]] },
        ],
        /* the book's Let's match, page 51 */
        match: [
          ["你爱喝什么？", "Bạn thích uống gì?", "我爱喝牛奶。", "Tớ thích uống sữa."],
          ["你妈妈喜欢吃什么？", "Mẹ bạn thích ăn gì?", "她喜欢吃面条。", "Mẹ tớ thích ăn mì."],
          ["你吃苹果吗？", "Bạn có ăn táo không?", "我不吃苹果。", "Tớ không ăn táo."],
        ],
        strokes: ["果", "爱"],
      },
      {
        id: "4", time: "念一念", zh: "熊猫爱吃竹子", tone: "xióng māo ài chī zhú zi", title: "Đọc vè, đổi món mình thích và hỏi bạn", say: "熊猫爱吃竹子。", map: "果果果果果",
        place: "Trên khăn picnic, cả lớp đọc bài vè 熊猫爱吃竹子, thay 苹果 bằng món mình thích, rồi hỏi bạn bên cạnh thích ăn gì, uống gì.", image: img("scene-4"), book: "Sách trang 49, 50 và 52",
        wordsNote: "Từ trong bài vè, để đọc và hiểu. Không có trong bảng từ mới của sách.",
        words: [
          { zh: "熊猫", py: "xióngmāo", pos: "danh từ", vi: "gấu trúc", en: "panda", hv: "hùng miêu", image: img("w-xiongmao"), ex: [["熊猫爱吃竹子。", "Gấu trúc thích ăn trúc."]] },
          { zh: "竹子", py: "zhúzi", pos: "danh từ", vi: "cây trúc, tre", en: "bamboo", hv: "trúc", image: img("w-zhuzi"), ex: [["熊猫爱吃竹子。", "Gấu trúc thích ăn trúc."]] },
          { zh: "猴子", py: "hóuzi", pos: "danh từ", vi: "con khỉ", en: "monkey", hv: "hầu", image: img("w-houzi"), ex: [["猴子爱吃香蕉。", "Khỉ con thích ăn chuối."]] },
          { zh: "香蕉", py: "xiāngjiāo", pos: "danh từ", vi: "quả chuối", en: "banana", hv: "hương tiêu", image: img("w-xiangjiao"), ex: [["猴子爱吃香蕉。", "Khỉ con thích ăn chuối."]] },
        ],
        grammar: [
          { title: "吃 hay 喝?", formula: ["吃 + đồ ăn", "喝 + đồ uống"], join: "·", image: img("w-he"),
            vi: "Cơm, mì, táo, bánh, chuối thì 吃. Sữa, nước, nước đá, nước nóng thì 喝.",
            arrows: [
              { from: "我吃水。", to: "我喝水。", why: "Nước là đồ uống: 喝.", fix: true },
              { from: "熊猫爱吃竹子。", to: "猴子爱吃香蕉。", why: "Đồ ăn thì vẫn là 吃." },
              { from: "我们爱吃热水。", to: "我们爱喝热水。", why: "Nước nóng cũng là đồ uống.", fix: true },
            ],
            ex: [["猴子爱吃香蕉。", "Khỉ con thích ăn chuối."]] },
        ],
        /* the book's chant, page 52 */
        twister: [
          { zh: "熊猫爱吃竹子，", vi: "Gấu trúc thích ăn trúc,", image: img("chant-1") },
          { zh: "猴子爱吃香蕉。", vi: "Khỉ con thích ăn chuối.", image: img("chant-2") },
          { zh: "你爱吃什么？", vi: "Bạn thích ăn gì?", image: img("chant-3") },
          { zh: "我爱吃苹果，果果果果果。", vi: "Tớ thích ăn táo, táo táo táo táo táo!", image: img("chant-4") },
        ],
        /* "Replace it with your favourite food": the last syllable of the food is chanted five times */
        chain: { frame: "我爱吃___。", vi: "Thay 苹果 bằng món mình thích, đọc chữ cuối năm lần.", title: "Món bạn thích là gì?",
          items: [["蛋糕，糕糕糕糕糕", "Tớ thích ăn bánh ngọt!", img("w-dangao")], ["面条，条条条条条", "Tớ thích ăn mì!", img("w-miantiao")], ["米饭，饭饭饭饭饭", "Tớ thích ăn cơm!", img("w-mifan")], ["比萨，萨萨萨萨萨", "Tớ thích ăn pizza!", img("w-bisa")], ["寿司，司司司司司", "Tớ thích ăn sushi!", img("w-shousi")]] },
        look: [
          { image: img("scene-1"), zh: "她喝___。", a: "牛奶", vi: "Bạn ấy uống sữa. (Sách hỏi: 她喝什么？)" },
          { image: img("scene-2"), zh: "他爱吃___。", a: "蛋糕", vi: "Cậu ấy thích ăn bánh ngọt. (Sách hỏi: 他爱吃什么？)" },
          { image: img("chant-1"), zh: "熊猫爱吃___。", a: "竹子", vi: "Gấu trúc thích ăn trúc." },
          { image: img("w-reshui"), zh: "她们爱喝___。", a: "热水", vi: "Hai bạn ấy thích uống nước nóng." },
        ],
        fill: [
          ["你___什么？我吃苹果。", "吃", "Bạn ăn gì? Tớ ăn táo."],
          ["我___牛奶。", "喝", "Tớ uống sữa."],
          ["牛奶和水，你喝___？", "哪个", "Sữa và nước, bạn uống cái nào?"],
          ["我___吃蛋糕。", "爱", "Tớ thích ăn bánh ngọt."],
          ["你妈妈喜欢吃___？", "什么", "Mẹ bạn thích ăn gì?"],
        ],
        pairTitle: "Hai bạn một cặp: bạn thích ăn gì, uống gì?",
        pairNote: "Sách trang 49 và 50: đặt thật nhiều câu với 我, 你, 吃, 喝, 爱, 什么, 水, 牛奶, rồi hỏi bạn món ăn, đồ uống bạn thích và kể lại cho cả lớp.",
        pair: [["你爱吃什么？", "Bạn thích ăn gì?"], ["我爱吃面条。", "Tớ thích ăn mì."], ["你爱喝什么？", "Bạn thích uống gì?"], ["我爱喝牛奶。", "Tớ thích uống sữa."], ["她爱吃面条，爱喝牛奶。", "Bạn ấy thích ăn mì, thích uống sữa."]],
        strokes: ["竹", "子"],
      },
      {
        id: "5", time: "练一练", zh: "对不对", tone: "duì bu duì", title: "Làm bài kiểm tra trong sách", say: "对不对？", map: "谁吃米饭",
        place: "Ăn xong, cả nhóm picnic làm bài kiểm tra trong sách: nghe, nhìn hình đúng hay sai, rồi đọc và chọn từ điền vào chỗ trống.", image: img("scene-5"), book: "Sách trang 53",
        words: [], grammar: [],
        /* Listening, page 53, script page 61, answers page 62: √ × × √ */
        test: [
          { kind: "listen", say: "他爱吃米饭。", image: img("test-1"), a: "Đúng", vi: "Cậu ấy thích ăn cơm.", why: "Trong hình là một bát cơm trắng." },
          { kind: "listen", say: "牛奶在这儿，你喝吗？", image: img("test-2"), a: "Sai", vi: "Sữa ở đây này, bạn uống không?", why: "Cô ấy cầm một chai nước, không phải sữa." },
          { kind: "listen", say: "她不爱吃这个。", image: img("test-3"), a: "Sai", vi: "Bạn ấy không thích ăn món này.", why: "Bạn gái đang ăn rất ngon lành, vậy là bạn ấy thích." },
          { kind: "listen", say: "这是谁的苹果？", image: img("test-4"), a: "Đúng", vi: "Đây là táo của ai?", why: "Trong hình là một giỏ táo." },
        ],
        /* Reading, page 53: four short talks, one word missing in each; answers B D C A */
        bank: [["A", "牛奶"], ["B", "谁"], ["C", "谢谢"], ["D", "什么"]],
        read: [
          { image: img("test-5"), q: "___吃米饭？", b: "我吃米饭。", a: "B", vi: "Ai ăn cơm? Tớ ăn cơm.", why: "Bạn trả lời 我, nên câu hỏi là hỏi ai: 谁." },
          { image: img("test-6"), q: "她们爱吃___？", b: "面条。", a: "D", vi: "Các bạn ấy thích ăn gì? Mì.", why: "Trả lời là một món ăn, nên câu hỏi là 什么." },
          { image: img("test-7"), q: "你喝什么？", b: "水，___。", a: "C", vi: "Bạn uống gì? Nước, cảm ơn.", why: "Được mời uống thì nói cảm ơn: 谢谢." },
          { image: img("test-8"), q: "你爱喝___吗？", b: "爱喝。", a: "A", vi: "Bạn thích uống sữa không? Thích.", why: "Bạn trai đang uống một cốc sữa." },
        ],
        tricky: [
          ["ch", "chī", "Cong lưỡi, bật hơi mạnh; không đọc thành “chi” tiếng Việt.", "吃"],
          ["h", "hē", "Hơi xát ở cuống họng, gần “kh” nhẹ; không đọc thành “hê”.", "喝"],
          ["sh + ui", "shuǐ", "Cong lưỡi ở sh, rồi đọc liền “uây”, thanh 3 xuống rồi lên.", "水"],
          ["iao", "tiáo", "Đọc liền “i-ao” thành một tiếng, thanh 2 đi lên.", "面条"],
        ],
        strokes: [],
      },
    ],

    walk: {
      intro: "Xếp sáu món lên khăn picnic. Nói đúng câu thì một đĩa đồ ăn được bày lên khăn.",
      got: "Đúng rồi, thêm một đĩa lên khăn!",
      stops: [
        { time: "Đĩa 1", vi: "Hỏi bạn ăn gì.", a: "你吃什么？", o: ["你什么吃？", "你喝什么吃？"] },
        { time: "Đĩa 2", vi: "Nói: mình ăn táo.", a: "我吃苹果。", o: ["我喝苹果。", "我苹果吃。"] },
        { time: "Đĩa 3", vi: "Có sữa và nước. Hỏi bạn uống cái nào.", a: "牛奶和水，你喝哪个？", o: ["牛奶和水，你吃哪个？", "牛奶和水，你哪个喝？"] },
        { time: "Đĩa 4", vi: "Nói: mình rất thích ăn bánh ngọt.", a: "我爱吃蛋糕。", o: ["我吃爱蛋糕。", "我爱喝蛋糕。"] },
        { time: "Đĩa 5", vi: "Hỏi bạn thích ăn gì.", a: "你喜欢吃什么？", o: ["你吃喜欢什么？", "你喜欢什么吃？"] },
        { time: "Đĩa 6", vi: "Nói: chúng tớ thích uống nước nóng.", a: "我们爱喝热水。", o: ["我们爱吃热水。", "我们热水爱喝。"] },
      ],
      all: "Cả sáu đĩa đã nằm trên khăn picnic. Giỏ quá!",
      some: "Khăn đã có {n} đĩa. Làm lại một vòng để bày đủ sáu đĩa nhé.",
    },

    cando: [
      ["Hỏi bạn ăn gì, uống gì.", "你吃什么？"],
      ["Nói mình ăn, uống món gì.", "我喝牛奶。"],
      ["Hỏi bạn chọn cái nào.", "牛奶和水，你喝哪个？"],
      ["Nói món mình thích.", "我爱吃蛋糕。"],
      ["Hỏi bạn thích ăn gì.", "你喜欢吃什么？"],
    ],

    /* mode: mc (choose), listen (hear `say`, choose), tone (hear `say`, choose the pinyin), tf, order (tiles) */
    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Sách hỏi: 她喝什么？ Nguyệt Nguyệt uống gì?", a: "她喝牛奶。", o: ["她喝水。", "她吃苹果。"] },
      { id: "q2", l: 1, mode: "listen", say: "苹果", q: "Nghe và chọn nghĩa đúng.", a: "quả táo", o: ["sữa", "nước"] },
      { id: "q3", l: 1, mode: "tone", say: "牛奶", q: "Nghe và chọn pinyin đúng.", a: "niúnǎi", o: ["niūnǎi", "niúnài"] },
      { id: "q4", l: 1, mode: "mc", q: "“Tớ uống nước” nói thế nào?", a: "我喝水。", o: ["我吃水。", "我水喝。"], why: "Đồ uống thì dùng 喝." },
      { id: "q5", l: 1, mode: "order", q: "Bạn ăn gì?", a: ["你", "吃", "什么？"] },

      { id: "q6", l: 2, mode: "mc", q: "Sách hỏi: 他爱吃什么？ Tinh Tinh thích ăn gì?", a: "他爱吃蛋糕。", o: ["他爱吃面条。", "他爱吃米饭。"] },
      { id: "q7", l: 2, mode: "mc", q: "Hôm nay là sinh nhật của ai?", a: "爸爸", o: ["妈妈", "星星"] },
      { id: "q8", l: 2, mode: "listen", say: "面条", q: "Nghe và chọn nghĩa đúng.", a: "mì sợi", o: ["cơm", "bánh ngọt"] },
      { id: "q9", l: 2, mode: "tone", say: "米饭", q: "Nghe và chọn pinyin đúng.", a: "mǐfàn", o: ["mífàn", "mǐfán"] },
      { id: "q10", l: 2, mode: "order", q: "Tớ thích ăn bánh ngọt.", a: ["我", "爱", "吃", "蛋糕。"] },

      { id: "q11", l: 3, mode: "mc", q: "Trong truyện, bạn trai ở Ý thích ăn gì?", a: "比萨", o: ["寿司", "面条"] },
      { id: "q12", l: 3, mode: "mc", q: "我们爱喝冰水。 nghĩa là gì?", a: "Chúng tớ thích uống nước đá.", o: ["Chúng tớ thích uống nước nóng.", "Chúng tớ thích uống sữa."] },
      { id: "q13", l: 3, mode: "tf", q: "Bạn gái ở Nhật nói 我喜欢吃寿司。 Vậy bạn ấy thích ăn bánh ngọt.", a: "Sai", why: "寿司 là sushi." },
      { id: "q14", l: 3, mode: "mc", q: "Nối câu (sách trang 51). Bạn hỏi: 你吃苹果吗？ Câu nào trả lời đúng?", a: "我不吃苹果。", o: ["她喜欢吃面条。", "我爱喝牛奶。"] },
      { id: "q15", l: 3, mode: "listen", say: "喜欢", q: "Nghe và chọn nghĩa đúng.", a: "thích", o: ["ăn", "uống"] },

      { id: "q16", l: 4, mode: "mc", q: "Trong bài vè, khỉ con thích ăn gì?", a: "香蕉", o: ["竹子", "苹果"] },
      { id: "q17", l: 4, mode: "listen", say: "熊猫", q: "Nghe và chọn nghĩa đúng.", a: "gấu trúc", o: ["con khỉ", "quả chuối"] },
      { id: "q18", l: 4, mode: "mc", q: "Câu nào đúng?", a: "猴子爱吃香蕉。", o: ["猴子爱喝香蕉。", "猴子香蕉爱吃。"], why: "Chuối là đồ ăn, nên dùng 吃, và món ăn đứng sau 吃." },
      { id: "q19", l: 4, mode: "tone", say: "香蕉", q: "Nghe và chọn pinyin đúng.", a: "xiāngjiāo", o: ["xiángjiāo", "xiāngjiào"] },
      { id: "q20", l: 4, mode: "order", q: "Gấu trúc thích ăn trúc.", a: ["熊猫", "爱", "吃", "竹子。"] },

      { id: "q21", l: 5, mode: "listen", say: "牛奶", q: "Nghe và chọn nghĩa đúng.", a: "sữa", o: ["nước", "cơm"] },
      { id: "q22", l: 5, mode: "tone", say: "面条", q: "Nghe và chọn pinyin đúng.", a: "miàntiáo", o: ["miāntiáo", "miàntiǎo"] },
      { id: "q23", l: 5, mode: "mc", q: "她不爱吃这个。 nghĩa là gì?", a: "Bạn ấy không thích ăn món này.", o: ["Bạn ấy rất thích ăn món này.", "Bạn ấy không uống cái này."] },
      { id: "q24", l: 5, mode: "order", q: "Đây là táo của ai?", a: ["这", "是", "谁的", "苹果？"] },
    ],

    /* the landing: who eats or drinks what on the picnic blanket */
    who: WHO, modes: MODES, foods: FOODS, line,
    extraSay: [...WHO.flatMap(([w]) => MODES.flatMap(([m]) => FOODS.map(([f]) => line(w, m, f)))),
      "熊猫爱吃竹子，", "猴子爱吃香蕉。", "你爱吃什么？", "我爱吃苹果，果果果果果。",
      /* the book's questions, the match, the test and the slide covers */
      "她喝什么？", "他爱吃什么？", "你爱喝什么？", "我爱喝牛奶。", "你妈妈喜欢吃什么？", "她喜欢吃面条。", "你吃苹果吗？", "我不吃苹果。",
      "他爱吃米饭。", "牛奶在这儿，你喝吗？", "她不爱吃这个。", "这是谁的苹果？",
      "谁吃米饭？", "我吃米饭。", "她们爱吃什么？", "面条。", "你喝什么？", "水，谢谢。", "你爱喝牛奶吗？", "爱喝。",
      "对不对？", "爱吃什么", "念一念", "谢谢，再见！"],
  };
})();
