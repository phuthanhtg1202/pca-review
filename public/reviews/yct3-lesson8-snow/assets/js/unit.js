/* YCT 3 (YCT标准教程 3), Lesson 8: 下雪了。 All content of the review page and the presentation. Source: book pages 38–42,
   test script on page 69 and answers on page 70. For children of about 6 to 10.
   From the book: the key sentences, the 7 new words, both "Let's read" talks, the choose-and-say pictures, the story 北京, the snowman rhyme and the test.
   Written for this page: the snow-globe story around them, the snowman game, the grammar steps, the review walk, the questions and every Vietnamese line. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  const W = (zh, py, pos, vi, en, hv, i, ex, exVi, note) => ({ zh, py, pos, vi, en, hv, image: img(i), ex: [[ex, exVi]], note });
  const to = (from, to, why) => ({ from, to, why }), fix = (from, to, why) => ({ from, to, why, fix: true });
  window.PCA_UNIT = {
    meta: {
      id: "yct3-lesson8-snow", course: "YCT 3", lesson: "Bài 8", kit: ["yct-parts"],
      title: "下雪了。", titlePy: "xià xuě le", titleVi: "Tuyết rơi rồi.",
      hero: "下雪了！", heroPy: "xià xuě le", line: "Mở cửa sổ ra nào! Cả thành phố Bắc Kinh trắng xóa. Mặc áo ấm vào, mình ra nặn người tuyết!",
      about: "Nói về thời tiết với 下雪了, 下雨了, đoán với …吧？, khuyên bạn đừng làm gì với 别…了, gọi ra gọi vào với 出来, 出去, đọc truyện bốn mùa 北京 và bài vè nặn người tuyết. Trang làm theo quả cầu tuyết: bông tuyết, cửa sổ đóng băng và người tuyết.",
      theme: "#2f5d9b", navLabel: "Những bông tuyết", startLabel: "Ra ngoài chơi", home: "../../index.html",
    },
    design: {
      concept: "a snow globe of Beijing: round glass, quiet winter blue, white hills of snow under every part, one red hat",
      navigation: "eight six-pointed snowflakes; the open one turns red like the snowman's hat",
      signature: "build the snowman: read what is going on outside and pick the right advice with 吧 or 别; each good answer adds a part",
      fonts: ["Dosis", "LXGW WenKai GB", "Andika"], palette: ["#2f5d9b", "#122c52", "#eef5fc", "#ffffff", "#d8343f", "#f7a23b"],
      motifs: ["snowflakes", "snow hills", "round glass", "red wool hat"],
    },
    hero: { image: img("hero"), focus: "50% 40%" },

    lexicon: {
      /* earlier lessons */ "你好": "nǐ hǎo", "你们": "nǐ men", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "天": "tiān", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "请": "qǐng", "妈妈": "mā ma", "人": "rén", "的": "de", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "一个": "yí gè", "复习": "fù xí", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "喜欢": "xǐ huan", "今": "jīn", "真": "zhēn", "去": "qù", "手": "shǒu", "明": "míng", "看": "kàn", "课": "kè", "在": "zài", "作": "zuò", "女": "nǚ", "男": "nán", "朋友": "péng you", "我们": "wǒ men", "还": "hái", "爸爸": "bà ba", "呢": "ne", "里": "li", "医生": "yī shēng", "读": "dú", "歌": "gē", "友": "yǒu", "朋": "péng", "医": "yī", "睡": "shuì", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "小朋友": "xiǎo péng yǒu", "觉": "jiào", "开": "kāi", "下": "xià", "外": "wài", "雪": "xuě", "来": "lái", "回": "huí", "给": "gěi", "太多了": "tài duō le", "话": "huà", "她们": "tā men", "晚": "wǎn", "同学们": "tóng xué men", "北": "běi", "京": "jīng", "谁": "shéi", "口": "kǒu", "事": "shì", "下课": "xià kè", "只": "zhī", "猫": "māo", "小猫": "xiǎo māo", "狗": "gǒu", "小狗": "xiǎo gǒu", "游": "yóu", "教": "jiào", "但": "dàn", "面": "miàn", "爸": "bà", "泳": "yǒng", "词": "cí", "好好": "hǎo hǎo", "鱼": "yú", "步": "bù", "动": "dòng", "进": "jìn", "最": "zuì", "儿": "ér", "红": "hóng", "乐": "lè", "多了": "duō le", "小李": "Xiǎo Lǐ", "房": "fáng", "孩": "hái", "来玩": "lái wán", "长": "cháng", "张": "zhāng", "下面": "xià miàn", "奶奶": "nǎi nai", "客气": "kè qi", "太多": "tài duō", "个子高": "gè zi gāo", "子": "zi", "复": "fù", "习": "xí", "业": "yè", "你看": "nǐ kàn", "姐": "jiě", "练": "liàn", "故事": "gù shi", "准": "zhǔn", "星": "xīng", "喜": "xǐ", "欢": "huān", "同事": "tóng shì", "关": "guān", "风": "fēng", "去吧": "qù ba", "刮": "guā", "邻": "lín", "奶": "nǎi", "邻居": "lín jū", "关系": "guān xì", "熊猫": "xióng māo", "熊": "xióng", "眼": "yǎn", "睛": "jīng", "作业了": "zuò yè le", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "阿姨": "ā yí", "叔叔": "shū shu", "程": "chéng", "护": "hù", "饿了": "è le", "热了": "rè le", "护士": "hù shi", "房东": "fáng dōng", "不下雪": "bú xià xuě", "拍": "pāi", "象": "xiàng", "鼻": "bí", "强": "qiáng", "鼻子": "bí zi", "出去玩": "chū qù wán", "虎": "hǔ", "老虎": "lǎo hǔ", "练一练": "liàn yi liàn", "猴子": "hóu zi", "猴": "hóu", "标准": "biāo zhǔn", "不对": "bú duì", "芳": "fāng", "笑了": "xiào le", "晚了": "wǎn le", "不去了": "bú qù le", "太晚": "tài wǎn", "妹": "mèi", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "小故事": "xiǎo gù shi", "伟强": "Wěi qiáng", "伟": "wěi", "对不对": "duì bu duì", "乌": "wū", "龟": "guī", "蜥蜴": "xī yì", "蜈蚣": "wú gōng", "东": "dōng", "弟": "dì", "教程": "jiào chéng", "来了": "lái le", "阳": "yáng", "别哭": "bié kū", "在做": "zài zuò", "太热了": "tài rè le", "在吗": "zài ma", "来吧": "lái ba", "看谁": "kàn shéi",
      "下雪": "xià xuě", "下雪了": "xià xuě le", "听": "tīng", "下雨": "xià yǔ", "下雨了": "xià yǔ le", "外面": "wài mian", "在外面": "zài wài mian", "里面": "lǐ mian", "出": "chū", "出去": "chū qù", "出来": "chū lái", "别": "bié", "作业": "zuò yè", "做作业": "zuò zuò yè", "太好了": "tài hǎo le", "最喜欢": "zuì xǐ huan", "冷": "lěng", "热": "rè", "没关系": "méi guān xi", "玩": "wán", "还去": "hái qù", "跑步": "pǎo bù", "帮": "bāng", "再见": "zài jiàn", "吧": "ba", "了": "le", "帮我": "bāng wǒ",
      "北京": "Běi jīng", "刮风": "guā fēng", "不冷": "bù lěng", "不热": "bú rè", "也不热": "yě bú rè", "小朋友们": "xiǎo péng you men", "拍手": "pāi shǒu", "笑": "xiào", "堆个雪人": "duī ge xuě rén", "雪人": "xuě rén", "看看": "kàn kan", "谁的": "shéi de", "个子": "gè zi", "高": "gāo", "跑": "pǎo", "给你": "gěi nǐ", "戴": "dài", "红帽": "hóng mào", "长鼻子": "cháng bí zi", "两只": "liǎng zhī", "眼睛": "yǎn jing", "真不小": "zhēn bù xiǎo", "开口笑": "kāi kǒu xiào", "新": "xīn", "朋友们": "péng you men", "你们好": "nǐ men hǎo", "儿歌": "ér gē", "堆雪人": "duī xuě rén",
      "别说": "bié shuō", "不想": "bù xiǎng", "好好好": "hǎo hǎo hǎo", "不说": "bù shuō", "今天": "jīn tiān", "回去": "huí qù", "太阳": "tài yáng", "不去": "bú qù", "请问": "qǐng wèn", "白老师": "Bái lǎo shī", "不客气": "bú kè qi", "饿": "è", "运动": "yùn dòng", "没有": "méi yǒu", "但是": "dàn shì", "说话": "shuō huà", "人太多了": "rén tài duō le", "玩儿": "wán r", "月": "yuè", "雨": "yǔ", "氵": "shuǐ", "冫": "bīng", "哥哥": "gē ge", "姐姐": "jiě jie", "吃": "chī", "哭": "kū", "睡觉": "shuì jiào", "进来": "jìn lái", "很冷": "hěn lěng", "游泳": "yóu yǒng", "太晚了": "tài wǎn le", "弟弟": "dì di", "妹妹": "mèi mei", "做": "zuò",
    },

    cast: {
      meimei: { zh: "妹妹", vi: "em gái", image: face("yct-meimei"), voice: "zh-CN-XiaoyiNeural" },
      gege: { zh: "哥哥", vi: "anh trai", image: face("yct-gege"), voice: "zh-CN-YunxiNeural" },
      didi: { zh: "弟弟", vi: "em trai", image: face("yct-didi"), voice: "zh-CN-YunxiaNeural" },
      jiejie: { zh: "姐姐", vi: "chị gái", image: face("yct-jiejie"), voice: "zh-CN-XiaoxiaoNeural" },
    },

    lessons: [
      {
        id: "1", time: "读一读 1", zh: "下雪了", tone: "xià xuě le", title: "Tuyết rơi rồi!", say: "哥哥，你看，下雪了！",
        place: "Sáng sớm, em gái dí mũi vào cửa kính lạnh ngắt. Bên ngoài, những bông tuyết đầu tiên đang rơi.", image: img("scene-1"), book: "Sách trang 38 và 39", map: "外面很冷吧？",
        dialogue: [["meimei", "哥哥，你看，下雪了！", "Anh ơi, nhìn kìa, tuyết rơi rồi!"], ["gege", "太好了，我最喜欢下雪了。", "Tuyệt quá, anh thích tuyết rơi nhất."], ["meimei", "外面很冷吧？", "Ngoài kia lạnh lắm nhỉ?"], ["gege", "没关系，我们出去玩！", "Không sao, mình ra ngoài chơi!"]],
        words: [
          W("下雪", "xià xuě", "động từ", "tuyết rơi", "to snow", "hạ tuyết", "w-xiaxue", "你看，下雪了！", "Nhìn kìa, tuyết rơi rồi!", "Trên đầu chữ 雪 là 雨 (mưa): tuyết là mưa đông cứng."),
          W("外面", "wài mian", "danh từ", "bên ngoài", "outside", "ngoại diện", "w-waimian", "外面很冷。", "Bên ngoài rất lạnh.", "Trái nghĩa là 里面: bên trong."),
          W("出", "chū", "động từ", "ra", "to go out", "xuất", "w-chu", "我们出去玩！", "Mình ra ngoài chơi!", "出去 là ra (xa mình), 出来 là ra đây (lại gần mình)."),
        ],
        grammar: [
          { title: "Có gì mới xảy ra: 下雪了", formula: ["下雪", "了！"], image: img("scene-1"),
            vi: "Lúc nãy chưa có tuyết, bây giờ có rồi: thêm 了. Nói về thời tiết thì không cần nói “trời”.",
            arrows: [to("下雪。", "下雪了！", "Thêm 了: tuyết rơi rồi!"), to("下雪了！", "下雨了！", "Đổi 雪 thành 雨: mưa rồi!"), fix("天下雪了。", "下雪了。", "Khác tiếng Việt: bỏ chữ “trời”.")],
            ex: [["外面下雨了。", "Ngoài trời mưa rồi."]] },
          { title: "Đoán: …吧？", formula: ["外面", "很冷", "吧？"], image: img("w-waimian"),
            vi: "Ở bài 7, 吧 là rủ rê. Thêm dấu hỏi, 吧？ là đoán: “… nhỉ? chắc là…?”.",
            arrows: [to("外面很冷吗？", "外面很冷吧？", "吗 là hỏi vì không biết. 吧 là đoán sẵn rồi mới hỏi."), to("外面很冷吧？", "你饿了吧？", "Nhìn mặt bạn rồi đoán: đói rồi nhỉ?"), fix("外面吧很冷？", "外面很冷吧？", "吧 đứng cuối câu.")],
            ex: [["你最喜欢下雪吧？", "Cậu thích tuyết nhất nhỉ?"]], build: [["外面", "bên ngoài"], ["很", "rất"], ["冷", "lạnh"], ["吧？", "nhỉ"]], buildVi: "Ngoài kia lạnh lắm nhỉ?" },
        ],
        chain: { frame: "你看，___了！", vi: "Nhìn ra cửa sổ, thấy gì hô nấy.", title: "Nhìn kìa!", items: [["下雪", "Nhìn kìa, tuyết rơi rồi!", img("w-xiaxue")], ["下雨", "Nhìn kìa, mưa rồi!", img("w-xiayu")], ["刮风", "Nhìn kìa, gió thổi rồi!", img("st-1")], ["太阳出来", "Nhìn kìa, mặt trời ló ra rồi!", img("i-sun")]] },
        strokes: ["雪", "外"],
      },
      {
        id: "2", time: "读一读 2", zh: "别出去跑步了", tone: "bié chū qù pǎo bù le", title: "Đừng ra ngoài chạy nữa!", say: "别出去跑步了，帮我做作业吧！",
        place: "Hôm khác, trời đổ mưa. Chị vẫn buộc dây giày đi chạy, còn em trai có một ý hay ho…", image: img("scene-2"), book: "Sách trang 38 và 39", map: "外面下雨了，你还去跑步吗？",
        dialogue: [["didi", "你听，外面下雨了，你还去跑步吗？", "Chị nghe này, ngoài kia mưa rồi, chị vẫn đi chạy bộ à?"], ["jiejie", "去，你呢？", "Đi chứ, còn em?"], ["didi", "别出去跑步了，帮我做作业吧！", "Đừng ra ngoài chạy nữa, giúp em làm bài tập đi!"], ["jiejie", "再见！", "Tạm biệt!"]],
        words: [
          W("听", "tīng", "động từ", "nghe", "to listen", "thính", "w-ting", "你听，下雨了。", "Nghe này, mưa rồi.", "Chữ 听 có 口 (miệng) bên trái: người ta nói thì mình nghe."),
          W("下雨", "xià yǔ", "động từ", "mưa", "to rain", "hạ vũ", "w-xiayu", "外面下雨了。", "Ngoài trời mưa rồi.", "Bốn chấm trong chữ 雨 là bốn giọt mưa."),
          W("别", "bié", "phó từ", "đừng", "don't", "biệt", "w-bie", "别跑！", "Đừng chạy!", "别 đứng ngay trước việc không nên làm."),
          W("作业", "zuò yè", "danh từ", "bài tập về nhà", "homework", "tác nghiệp", "w-zuoye", "我在做作业。", "Tớ đang làm bài tập.", "Làm bài tập là 做作业, hai chữ đầu đọc giống nhau: zuò zuò."),
        ],
        grammar: [
          { title: "Khuyên bạn đừng: 别…了", formula: ["别", "出去跑步", "了"], image: img("scene-2"),
            vi: "别 + việc làm là “đừng…”. Thêm 了 ở cuối là “đừng… nữa”.",
            arrows: [to("出去跑步。", "别出去跑步。", "Thêm 别: đừng ra ngoài chạy."), to("别哭。", "别哭了。", "Đang khóc mà khuyên thôi thì thêm 了."), fix("别不去。", "别去。", "别 đã có nghĩa “không nên” rồi, không thêm 不.")],
            ex: [["外面太冷了，别去跑步了。", "Ngoài kia lạnh quá, đừng đi chạy nữa."]], build: [["别", "đừng"], ["出去", "ra ngoài"], ["跑步", "chạy bộ"], ["了。", "nữa"]], buildVi: "Đừng ra ngoài chạy bộ nữa." },
          { title: "Ra đi, ra đây: 出去 và 出来", formula: ["我们", "出去", "玩"], image: img("w-chu"),
            vi: "去 là đi xa mình, 来 là đến gần mình. Đang ở trong nhà, nói 出去. Đứng ngoài sân gọi vào, nói 出来.",
            arrows: [to("我们出去玩吧。", "出来玩吧！", "Bạn ở trong, mình ở ngoài: gọi 出来."), to("出来吧！", "进来吧！", "Trong nhà gọi vào: 进来."), fix("我们去出玩。", "我们出去玩。", "出 đứng trước, 去 đứng sau.")],
            ex: [["里面人太多了，出来吧。", "Trong này đông người quá, ra đây đi."]] },
        ],
        pairTitle: "Một bạn đứng ở cửa sổ, một bạn muốn ra ngoài",
        pair: [["你看，下雪了！外面很冷吧？", "Nhìn kìa, tuyết rơi rồi! Ngoài kia lạnh lắm nhỉ?"], ["没关系，我们出去玩吧。", "Không sao, mình ra ngoài chơi đi."], ["别出去了，帮我做作业吧！", "Đừng ra ngoài nữa, giúp tớ làm bài tập đi!"], ["再见！", "Tạm biệt!"]],
        strokes: ["雨", "别"],
      },
      {
        id: "3", time: "堆雪人", zh: "雪人雪人你别跑", tone: "xuě rén nǐ bié pǎo", title: "Nặn người tuyết", say: "堆个雪人做朋友，",
        place: "Tuyết ngừng rơi. Cả xóm ùa ra sân, đội mũ đỏ, cầm sẵn củ cà rốt.", image: img("scene-3"), book: "Sách trang 40 và 41", map: "太冷了，别去跑步了。",
        words: [], grammar: [],
        say2: { zh: "里面，外面", vi: "Trong hình thế nào?", lead: "Nhìn từng hình, tự nói một từ rồi mới chạm để xem đáp án.", cls: "on-pale",
          frames: [["词", "___", "___"]],
          items: [{ w: "里面", vi: "bên trong", image: img("i-in") }, { w: "外面", vi: "bên ngoài", image: img("i-out") }, { w: "冷", vi: "lạnh", image: img("i-cold") }, { w: "热", vi: "nóng", image: img("i-hot") }, { w: "出来", vi: "ra đây", image: img("i-come") }, { w: "出去", vi: "đi ra", image: img("i-go") }] },
        game: { zh: "堆雪人", vi: "Khuyên đúng, nặn được người tuyết", lead: "Đọc xem có chuyện gì, rồi chọn lời khuyên hợp nhất với 吧 hoặc 别. Mỗi lời khuyên đúng thêm một phần cho người tuyết!", cls: "" },
        chant: { zh: "雪人", vi: "Bài vè người tuyết", how: "Vừa đọc vừa làm: vỗ tay, so xem ai cao, đội mũ, gắn mũi dài, chỉ hai mắt, cười thật tươi.",
          lines: [
            { zh: "外面外面下雪了，小朋友们拍手笑。", vi: "Ngoài kia, ngoài kia tuyết rơi, các bạn nhỏ vỗ tay cười.", image: img("r-1") }, { zh: "堆个雪人做朋友，看看谁的个子高。", vi: "Nặn người tuyết làm bạn thân, xem ai là người cao hơn.", image: img("r-2") },
            { zh: "雪人雪人你别跑，我来给你戴红帽，", vi: "Người tuyết ơi, cậu đừng chạy, để tớ đội mũ đỏ này,", image: img("r-3") }, { zh: "再做一个长鼻子，两只眼睛真不小。", vi: "làm thêm chiếc mũi thật dài, hai con mắt to thật to.", image: img("r-4") },
            { zh: "雪人雪人开口笑，新朋友们，你们好！", vi: "Người tuyết há miệng cười vang: chào các bạn mới của tôi!", image: img("r-5") },
          ] },
        strokes: ["出", "冷"],
      },
      {
        id: "4", time: "小故事", zh: "北京", tone: "Běi jīng", title: "Truyện: Bắc Kinh bốn mùa", say: "1月的北京，下雪了。",
        place: "Lắc quả cầu tuyết một cái là đổi một mùa. Bắc Kinh tháng 4, tháng 7, tháng 10, tháng 1 thế nào nhỉ?", image: img("st-4"), book: "Sách trang 40", map: "10月的北京，不冷也不热。",
        words: [], grammar: [], strokes: ["听", "来"],
        story: { zh: "北京", vi: "Bắc Kinh bốn mùa", after: "Kể về nơi mình ở: 7月的…，下雨了。1月的…，不下雪，但是很冷。",
          panels: [
            { image: img("st-1"), lines: [["", "4月的北京，刮风了。", "Bắc Kinh tháng 4, gió thổi rồi."]] }, { image: img("st-2"), lines: [["", "7月的北京，下雨了。", "Bắc Kinh tháng 7, mưa rồi."]] },
            { image: img("st-3"), lines: [["", "10月的北京，不冷也不热。", "Bắc Kinh tháng 10, không lạnh cũng không nóng."]] }, { image: img("st-4"), lines: [["", "1月的北京，下雪了。", "Bắc Kinh tháng 1, tuyết rơi rồi."]] },
          ] },
      },
      {
        id: "5", time: "练一练", zh: "对不对", tone: "duì bu duì", title: "Làm bài kiểm tra trong sách", say: "太阳出来了，我们出去玩吧。",
        place: "Tay ấm lại rồi. Rót cốc sô cô la nóng, ngồi cạnh cửa sổ làm bài trong sách.", image: img("scene-5"), book: "Sách trang 42", map: "今天没有作业。",
        words: [], grammar: [], strokes: [],
        listen: { how: "pics", pics: [["A", img("t-a"), "em nhỏ mặc áo mưa, cầm ô"], ["B", img("t-b"), "hai bạn làm bài tập"], ["C", img("t-c"), "bạn trai bịt tai"], ["D", img("t-d"), "người đứng ở cửa đầy tuyết"]],
          items: [
            { talk: [["m", "你别说了，我不想听。", "Đừng nói nữa, tớ không muốn nghe."], ["w", "好好好，不说了。", "Được được được, không nói nữa."]], a: "C", why: "Không muốn nghe nên bịt tai lại." },
            { talk: [["w", "今天雪真大！", "Hôm nay tuyết rơi nhiều thật!"], ["m", "是，我们回去吧。", "Ừ, mình về đi."]], a: "D", why: "雪真大: hình có nhiều tuyết." },
            { talk: [["w", "下雨了，别在外面玩了。", "Mưa rồi, đừng chơi ngoài đó nữa."], ["m", "没关系。", "Không sao đâu ạ."]], a: "A", why: "下雨 thì mặc áo mưa, cầm ô." },
            { talk: [["w", "太阳出来了，我们出去玩吧。", "Nắng lên rồi, mình ra ngoài chơi đi."], ["m", "不，我要做作业。", "Không, tớ phải làm bài tập."]], a: "B", why: "做作业 là làm bài tập." },
          ] },
        read: { how: "cloze", items: [
          { talk: [["b", "外面___了，我不想去了。", "Ngoài kia tuyết rơi rồi, tớ không muốn đi nữa."], ["g", "我也不去了。", "Tớ cũng không đi nữa."]], o: ["说话", "出来", "下雪"], a: "下雪", why: "Nói về thời tiết bên ngoài: 下雪了." },
          { talk: [["m", "请问，白老师在吗？", "Xin hỏi, cô Bạch có ở đây không ạ?"], ["w", "___。", "Cô ấy ra ngoài rồi."]], o: ["不客气", "她饿了", "她出去了"], a: "她出去了", why: "Hỏi 在吗, đáp: cô ấy ra ngoài rồi." },
          { talk: [["g", "___下雨了，你还去跑步吗？", "Ngoài kia mưa rồi, cậu vẫn đi chạy à?"], ["b", "去。", "Đi chứ."]], o: ["里面", "太阳", "外面"], a: "外面", why: "Mưa thì mưa ở bên ngoài." },
          { talk: [["b", "今天没有___，我们出去玩儿吧。", "Hôm nay không có bài tập, mình ra ngoài chơi đi."], ["g", "但是我有。", "Nhưng tớ thì có."]], o: ["作业", "运动", "外面"], a: "作业", why: "Không có bài tập nên rủ nhau đi chơi." },
        ] },
        tricky: [["xuě", "xià xuě", "Môi cười phát ra “x” nhẹ, rồi chu môi đọc “uê”, giọng xuống rồi lên.", "下雪"], ["yǔ", "xià yǔ", "Chu môi đọc “uy” một âm, không đọc “iu”.", "下雨"], ["chū", "chū qù", "chū cong lưỡi, qù môi chu lại; cả hai đều bật hơi.", "出去"], ["ie", "bié", "“biế” giọng đi lên, b không bật hơi.", "别"]],
      },
    ],

    walk: {
      intro: "Một ngày tuyết rơi. Mỗi câu đúng, một bông tuyết đậu lên khăn len của em.", got: "Đúng rồi, bắt được một bông tuyết!",
      stops: [
        { time: "Cửa sổ", vi: "Tuyết bắt đầu rơi. Hô gọi anh thế nào?", a: "你看，下雪了！", o: ["你听，下课了！", "你看，天下雪！"] },
        { time: "Hiên nhà", vi: "Đoán xem bên ngoài có lạnh không.", a: "外面很冷吧？", o: ["里面很冷吗？", "外面吧很冷？"] },
        { time: "Cửa ra vào", vi: "Rủ anh ra ngoài chơi.", a: "我们出去玩吧！", o: ["我们去出玩吧！", "别出去玩！"] },
        { time: "Sân tuyết", vi: "Bạn còn ở trong nhà. Đứng ngoài gọi bạn thế nào?", a: "出来玩吧！", o: ["出去玩了！", "别出来！"] },
        { time: "Trời đổ mưa", vi: "Chị vẫn muốn đi chạy. Khuyên chị thế nào?", a: "外面下雨了，别出去跑步了。", o: ["外面下雨了，出去跑步吧。", "外面下雨了，别不去跑步。"] },
        { time: "Bàn học", vi: "Nhờ chị giúp làm bài tập.", a: "帮我做作业吧！", o: ["帮我听作业吧！", "别帮我做作业！"] },
      ],
      all: "Đủ sáu bông tuyết, mùa đông đẹp quá!", some: "Bắt được {n} bông tuyết. Làm lại một vòng để đủ sáu nhé.",
    },
    cando: [["Báo tuyết rơi, mưa rơi.", "你看，下雪了！"], ["Đoán ngoài kia có lạnh không.", "外面很冷吧？"], ["Rủ bạn ra ngoài chơi.", "我们出去玩吧！"], ["Khuyên bạn đừng làm gì.", "别出去跑步了。"], ["Kể Bắc Kinh tháng 1 thế nào.", "1月的北京，下雪了。"]],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Tuyết bắt đầu rơi. Nói thế nào?", a: "下雪了！", o: ["天下雪了！", "下课了！"] },
      { id: "q2", l: 1, mode: "listen", say: "外面很冷吧？", q: "Nghe. Bạn ấy đoán gì?", a: "ngoài kia lạnh", o: ["ngoài kia nóng", "trong nhà lạnh"] },
      { id: "q3", l: 1, mode: "order", q: "Mình ra ngoài chơi đi!", a: ["我们", "出去", "玩", "吧！"] },
      { id: "q4", l: 1, mode: "tone", say: "下雪", q: "Nghe và chọn pinyin đúng.", a: "xiàxuě", o: ["xiáxuě", "xiàxuè"] },
      { id: "q5", l: 1, mode: "mc", q: "Trái nghĩa của 外面 là gì?", a: "里面", o: ["下面", "出来"] },
      { id: "q6", l: 1, mode: "tf", q: "Trên đầu chữ 雪 có chữ 雨.", a: "Đúng", why: "Tuyết là mưa đông cứng, nên 雪 có 雨 ở trên." },
      { id: "q7", l: 2, mode: "mc", q: "Khuyên bạn đừng ra ngoài chạy nữa.", a: "别出去跑步了。", o: ["别不出去跑步。", "出去跑步吧。"] },
      { id: "q8", l: 2, mode: "listen", say: "帮我做作业吧！", q: "Nghe. Em trai muốn gì?", a: "chị giúp làm bài tập", o: ["chị đi chạy bộ", "chị mở cửa sổ"] },
      { id: "q9", l: 2, mode: "order", q: "Ngoài kia mưa rồi, chị vẫn đi chạy bộ à?", a: ["外面下雨了，", "你", "还去", "跑步吗？"] },
      { id: "q10", l: 2, mode: "tone", say: "作业", q: "Nghe và chọn pinyin đúng.", a: "zuòyè", o: ["zuóyè", "zuòyě"] },
      { id: "q11", l: 2, mode: "mc", q: "Nghe thấy tiếng mưa. Bảo bạn nghe thế nào?", a: "你听，下雨了。", o: ["你吃，下雨了。", "你听，下雪吧。"] },
      { id: "q12", l: 2, mode: "tf", q: "别 nghĩa là “hãy, nên”.", a: "Sai", why: "别 là đừng, không nên." },
      { id: "q13", l: 3, mode: "mc", q: "Bạn ở trong nhà, mình ngoài sân. Gọi bạn thế nào?", a: "出来吧！", o: ["出去吧！", "别来！"] },
      { id: "q14", l: 3, mode: "listen", say: "堆个雪人做朋友，", q: "Nghe bài vè. Các bạn làm gì?", a: "nặn người tuyết", o: ["đội mũ đỏ", "chạy bộ"] },
      { id: "q15", l: 3, mode: "mc", q: "Lạnh quá. Khuyên bạn thế nào?", a: "太冷了，别去跑步了。", o: ["太冷了，别来里面。", "太热了，出去吧。"] },
      { id: "q16", l: 3, mode: "order", q: "Trong này đông người quá, ra đây đi.", a: ["里面", "人", "太多了，", "出来吧。"] },
      { id: "q17", l: 4, mode: "mc", q: "Tháng nào ở Bắc Kinh có tuyết?", a: "1月", o: ["7月", "10月"] },
      { id: "q18", l: 4, mode: "listen", say: "7月的北京，下雨了。", q: "Nghe. Bắc Kinh tháng 7 thế nào?", a: "mưa", o: ["gió", "tuyết"] },
      { id: "q19", l: 4, mode: "mc", q: "Bắc Kinh tháng 10 dễ chịu. Câu nào đúng?", a: "不冷也不热。", o: ["很冷也很热。", "不下也不雪。"] },
      { id: "q20", l: 4, mode: "tf", q: "4月的北京，刮风了 nghĩa là tháng 4 có gió.", a: "Đúng", why: "刮风 là gió thổi." },
      { id: "q21", l: 5, mode: "listen", say: "太阳出来了，我们出去玩吧。", q: "Nghe. Thời tiết thế nào?", a: "nắng lên rồi", o: ["mưa rồi", "tuyết rơi rồi"] },
      { id: "q22", l: 5, mode: "mc", q: "白老师在吗？ Cô ra ngoài rồi. Đáp thế nào?", a: "她出去了。", o: ["她饿了。", "不客气。"] },
      { id: "q23", l: 5, mode: "mc", q: "Điền từ: 今天没有___，我们出去玩儿吧。", a: "作业", o: ["外面", "太阳"] },
      { id: "q24", l: 5, mode: "tone", say: "外面", q: "Nghe và chọn pinyin đúng.", a: "wàimian", o: ["wáimian", "wāimian"] },
    ],
    /* the snowman game: what is going on, meaning, the right advice, two that do not fit */
    advice: [["外面太冷了。", "Ngoài kia lạnh quá.", "别去跑步了。", ["出去游泳吧。", "别做作业了。"]], ["下雨了。", "Mưa rồi.", "进来吧。", ["出去玩吧。", "别进来。"]], ["里面太热了。", "Trong này nóng quá.", "我们出去吧。", ["别出去了。", "我们睡觉吧。"]], ["太阳出来了。", "Nắng lên rồi.", "出来玩吧。", ["别出来了。", "回去睡觉吧。"]], ["弟弟哭了。", "Em trai khóc rồi.", "别哭了。", ["哭吧。", "别笑了。"]], ["太晚了。", "Muộn quá rồi.", "睡觉吧。", ["别睡觉了。", "出去跑步吧。"]]],
    extraSay: ["外面太冷了。", "别去跑步了。", "下雨了。", "进来吧。", "里面太热了。", "我们出去吧。", "太阳出来了。", "出来玩吧。", "弟弟哭了。", "别哭了。", "太晚了。", "睡觉吧。", "雪人，你好！"],
  };
})();
