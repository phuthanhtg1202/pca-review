/* HSK 1 Lesson 15, 大兴机场见！ All content of the review page and the presentation. Source: 新HSK教程 1, pages 112–119. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk1-lesson15-airport", course: "HSK 1", lesson: "Bài 15",
      title: "大兴机场见！", titlePy: "dà xīng jī chǎng jiàn", titleVi: "Gặp nhau ở sân bay Đại Hưng!",
      hero: "你想去哪儿？", heroPy: "nǐ xiǎng qù nǎr", line: "Nói món mình thích, kể chuyến đi và hẹn gặp ở sân bay.",
      about: "Nối hai ý bằng 也 và 还, nói 去年, 今年, 明年, hỏi đi mất mấy tiếng. Trang có tấm vé tự chọn: đi đâu, bằng gì, mấy giờ đến, câu kể chuyến đi đọc lên ngay. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#b5127f", navLabel: "Hành lý", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "one large travel ticket, picture on the left and lemon stub on the right", navigation: "luggage tags", signature: "choose city, transport and hour, the ticket speaks", fonts: ["Bricolage Grotesque", "LXGW WenKai GB", "Andika"], palette: ["#b5127f", "#33082a", "#fdeef7", "#ffe45c", "#ffffff"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "谢谢": "xiè xie", "课文": "kè wén", "你们": "nǐ men", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "老": "lǎo", "师": "shī", "谢": "xiè", "小": "xiǎo", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "练习": "liàn xí", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "一个": "yí gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "本": "běn", "书": "shū", "三": "sān", "五": "wǔ", "六": "liù", "八": "bā", "喜欢": "xǐ huan", "今": "jīn", "新": "xīn", "去": "qù", "些": "xiē", "手机": "shǒu jī", "哪儿": "nǎ r", "怎么": "zěn me", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "吧": "ba", "在": "zài", "学校": "xué xiào", "前": "qián", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "售货员": "shòu huò yuán", "少": "shǎo", "怎么样": "zěn me yàng", "女": "nǚ", "男": "nán", "这本": "zhè běn", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "和": "hé", "没有": "méi yǒu", "星期": "xīng qī", "做": "zuò", "饭": "fàn", "上": "shàng", "友": "yǒu", "朋": "péng", "车": "chē", "睡": "shuì", "姐姐": "jiě jie", "学生们": "xué shēng men", "觉": "jiào", "开": "kāi", "一飞": "Yī fēi", "日": "rì", "下": "xià", "了": "le", "觉得": "jué de", "来": "lái", "喝": "hē", "家月": "Jiā yuè", "王老师": "Wáng lǎo shī", "月": "yuè", "可以": "kě yǐ", "服务员": "fú wù yuán", "早饭": "zǎo fàn", "太多了": "tài duō le", "天中": "Tiān zhōng", "陈": "Chén", "中国": "Zhōng guó", "国": "guó", "明天": "míng tiān", "星期六": "xīng qī liù", "火": "huǒ", "她们": "tā men", "晚": "wǎn", "同学们": "tóng xué men", "九": "jiǔ",
      "爱": "ài", "哪个": "nǎ ge", "这个": "zhè ge", "那个": "nà ge", "菜": "cài", "中国菜": "Zhōng guó cài", "多吃点儿": "duō chī diǎn r", "好吃": "hǎo chī", "好看": "hǎo kàn", "去年": "qù nián", "今年": "jīn nián", "明年": "míng nián", "男朋友": "nán péng you", "女朋友": "nǚ péng you", "几": "jǐ", "年": "nián", "前几年": "qián jǐ nián", "好玩儿": "hǎo wán r", "西安": "Xī ān", "北京": "Běi jīng", "北京人": "Běi jīng rén", "飞机": "fēi jī", "要": "yào", "小时": "xiǎo shí", "家人": "jiā rén", "时间": "shí jiān", "机场": "jī chǎng", "接": "jiē", "住": "zhù", "早": "zǎo", "不早": "bù zǎo", "早不早": "zǎo bu zǎo", "那": "nà", "大兴机场": "Dà xīng jī chǎng", "大兴": "Dà xīng", "见": "jiàn", "到": "dào", "玩": "wán", "出去": "chū qù", "不能": "bù néng", "早上": "zǎo shang", "晚上": "wǎn shang", "下午": "xià wǔ", "星期天": "xīng qī tiān", "星期日": "xīng qī rì", "十五": "shí wǔ", "课": "kè", "包子": "bāo zi", "饺子": "jiǎo zi", "米饭": "mǐ fàn", "面包": "miàn bāo", "这些": "zhè xiē", "大家": "dà jiā", "非常": "fēi cháng", "漂亮": "piào liang", "都": "dōu", "还": "hái", "坐": "zuò", "火车": "huǒ chē", "茶": "chá", "飞": "fēi", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "少": "shǎo",
    },

    cast: {
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      tian: { zh: "陈天中", vi: "Trần Thiên Trung", image: "../_cast/assets/img/face-tian.webp", voice: "zh-CN-YunjianNeural" },
      anni: { zh: "安妮", vi: "Annie", image: "../_cast/assets/img/face-anni.webp", voice: "zh-CN-XiaoxiaoNeural" },
      wang: { zh: "王一飞", vi: "cô Vương", image: "../_cast/assets/img/face-wang.webp", voice: "zh-CN-XiaoxiaoNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "都好吃", tone: "zhè xiē cài dōu hǎo chī", title: "Các bạn thích món nào?", say: "你们爱吃哪个菜？", map: "都好吃", app: "Ăn cơm",
        place: "Lý Văn mời Trần Thiên Trung, Bạch Gia Nguyệt và các bạn đến nhà ăn cơm.", image: img("scene-1"), book: "Sách trang 113 và 114",
        dialogue: [
          ["liwen", "你们爱吃哪个菜？", "Các bạn thích món nào?"],
          ["jiayue", "我喜欢这个，也喜欢那个。", "Mình thích món này, cũng thích món kia."],
          ["tian", "这些菜都好吃，还很好看。", "Mấy món này đều ngon, lại còn đẹp mắt."],
          ["liwen", "我爱吃中国菜，也喜欢做。大家多吃点儿。", "Mình thích ăn món Trung Quốc, cũng thích nấu. Mọi người ăn nhiều vào nhé."],
        ],
        words: [
          { zh: "爱", py: "ài", pos: "động từ", vi: "yêu, thích", en: "love; like", hv: "ái", image: img("w-ai"), ex: [["我爱喝茶。", "Tôi thích uống trà."]] },
          { zh: "哪个", py: "nǎge", pos: "đại từ", vi: "cái nào, món nào", en: "which", image: img("w-nage"), ex: [["你要哪个？", "Bạn lấy cái nào?"]], note: "哪 thanh 3 là để hỏi, 那 thanh 4 là để chỉ." },
        ],
        grammar: [
          { title: "……，也 / 还……: nối hai ý", formula: ["ý thứ nhất", "也 / 还", "ý thứ hai"], image: img("w-ai"),
            vi: "Hai ý cùng kiểu, nối bằng 也 (cũng) hoặc 还 (còn, lại còn). Đặt ngay trước động từ hoặc tính từ.",
            arrows: [
              { from: "我喜欢这个，也我喜欢那个。", to: "我喜欢这个，也喜欢那个。", why: "Cùng một người thì không nhắc lại 我.", fix: true },
              { from: "这些菜好吃。", to: "这些菜好吃，还很好看。", why: "Thêm một điều hay nữa." },
              { from: "王老师是北京人。", to: "王老师是北京人，李文也是北京人。", why: "Hai người giống nhau thì dùng 也." },
            ],
            ex: [["我喜欢喝中国茶，还喜欢吃中国菜。", "Tôi thích uống trà Trung Quốc, còn thích ăn món Trung Quốc."]],
            build: [["我喜欢", "tôi thích"], ["这个，", "món này"], ["也喜欢", "cũng thích"], ["那个。", "món kia"]], buildVi: "Tôi thích món này, cũng thích món kia." },
        ],
        strokes: ["爱", "菜"],
      },
      {
        id: "2", time: "课文 2", zh: "想去北京", tone: "jīn nián wǒ xiǎng qù Běi jīng", title: "Năm nay muốn đi đâu?", say: "今年我想去北京。", map: "想去北京", app: "Kế hoạch",
        place: "Vừa ăn cơm, mọi người vừa nói chuyện đi chơi.", image: img("scene-2"), book: "Sách trang 114 và 115",
        dialogue: [
          ["liwen", "你们都想去哪儿？", "Các bạn muốn đi đâu?"],
          ["anni", "去年我和男朋友去了西安，今年我想去北京。", "Năm ngoái mình với bạn trai đi Tây An, năm nay mình muốn đi Bắc Kinh."],
          ["jiayue", "前几年我去了西安，非常好玩儿。今年我也想去北京。", "Mấy năm trước mình đi Tây An, vui lắm. Năm nay mình cũng muốn đi Bắc Kinh."],
          ["liwen", "我和王老师都是北京人，北京非常漂亮。", "Mình và cô Vương đều là người Bắc Kinh, Bắc Kinh đẹp lắm."],
        ],
        words: [
          { zh: "去年", py: "qùnián", pos: "danh từ", vi: "năm ngoái", en: "last year", hv: "khứ niên", image: img("w-qunian"), ex: [["去年我去了中国。", "Năm ngoái tôi đã đi Trung Quốc."]], note: "去年, 今年, 明年: năm ngoái, năm nay, sang năm." },
          { zh: "男朋友", py: "nánpéngyou", pos: "danh từ", vi: "bạn trai", en: "boyfriend", hv: "nam bằng hữu", image: img("w-nanpengyou"), ex: [["他是我男朋友。", "Anh ấy là bạn trai tôi."]], note: "Bạn gái là 女朋友." },
          { zh: "几", py: "jǐ", pos: "số từ", vi: "vài, mấy", en: "a few; several", hv: "kỷ", image: img("w-ji"), say: "几个", ex: [["我有几个中国朋友。", "Tôi có vài người bạn Trung Quốc."]] },
          { zh: "年", py: "nián", pos: "danh từ", vi: "năm", en: "year", hv: "niên", image: img("w-nian"), ex: [["一年有十二个月。", "Một năm có mười hai tháng."]] },
          { zh: "好玩儿", py: "hǎowánr", pos: "tính từ", vi: "vui, thú vị", en: "fun", image: img("w-haowanr"), ex: [["北京好玩儿吗？", "Bắc Kinh có vui không?"]] },
          { zh: "西安", py: "Xī'ān", pos: "tên riêng", vi: "Tây An", en: "Xi'an", hv: "Tây An", image: img("w-xian"), ex: [["我想去西安。", "Tôi muốn đi Tây An."]] },
          { zh: "北京", py: "Běijīng", pos: "tên riêng", vi: "Bắc Kinh", en: "Beijing", hv: "Bắc Kinh", image: img("w-beijing"), ex: [["北京很大。", "Bắc Kinh rất lớn."]], note: "Bắc Kinh là thủ đô Trung Quốc." },
        ],
        grammar: [
          { title: "Năm nào, đi đâu", formula: ["thời gian", "ai", "去了 / 想去", "nơi đến"], image: img("w-beijing"),
            vi: "Thời gian đứng đầu câu. Đi rồi thì 去了, chưa đi mà muốn thì 想去. 几 không chỉ để hỏi: 前几年 là mấy năm trước.",
            arrows: [
              { from: "去年我想去西安。", to: "去年我去了西安。", why: "Đã đi rồi: 去了.", },
              { from: "今年我去了北京。", to: "明年我想去北京。", why: "Chưa đi, đang muốn: 想去." },
              { from: "前几年我去西安。", to: "前几年我去了西安。", why: "Mấy năm trước đã đi." },
            ],
            ex: [["今年我也想去北京。", "Năm nay tôi cũng muốn đi Bắc Kinh."]],
            table: [["去年", "我去了西安。"], ["今年", "我想去北京。"], ["明年", "我也想去北京。"]],
            build: [["去年", "năm ngoái"], ["我和男朋友", "tôi và bạn trai"], ["去了", "đã đi"], ["西安。", "Tây An"]], buildVi: "Năm ngoái tôi với bạn trai đi Tây An." },
        ],
        chain: { frame: "我想去___。", vi: "Đổi nơi muốn đến.", title: "Tôi muốn đi …", items: [["北京", "Tôi muốn đi Bắc Kinh.", img("w-beijing")], ["西安", "Tôi muốn đi Tây An.", img("w-xian")], ["中国", "Tôi muốn đi Trung Quốc.", img("w-qunian")]] },
        strokes: ["北", "京"],
      },
      {
        id: "3", time: "课文 3", zh: "机场见！", tone: "wǒ men zài dà xīng jī chǎng jiàn", title: "Hẹn gặp ở sân bay", say: "大兴机场见！", map: "机场见", app: "Hẹn gặp",
        place: "Ngoài lớp học, cô Vương, Bạch Gia Nguyệt và Annie bàn chuyện đi Bắc Kinh.", image: img("scene-3"), book: "Sách trang 116 và 117",
        dialogue: [
          ["wang", "你们的飞机到北京要几个小时？", "Chuyến bay của các em đến Bắc Kinh mất mấy tiếng?"],
          ["jiayue", "九个小时。", "Chín tiếng ạ."],
          ["wang", "我家人都在北京，星期天我姐姐也有时间。", "Người nhà cô đều ở Bắc Kinh, Chủ nhật chị cô cũng rảnh."],
          ["wang", "她可以去机场接你们，你们也可以住我家。", "Chị có thể ra sân bay đón các em, các em cũng có thể ở nhà cô."],
          ["anni", "我们星期日早上八点到大兴机场，早不早？", "Tám giờ sáng Chủ nhật chúng em đến sân bay Đại Hưng, có sớm quá không ạ?"],
          ["wang", "不早。", "Không sớm đâu."],
          ["jiayue", "谢谢老师！那我们和您姐姐在大兴机场见！", "Em cảm ơn cô! Vậy chúng em gặp chị cô ở sân bay Đại Hưng nhé!"],
        ],
        words: [
          { zh: "飞机", py: "fēijī", pos: "danh từ", vi: "máy bay", en: "plane", hv: "phi cơ", image: img("w-feiji"), ex: [["我坐飞机去北京。", "Tôi đi máy bay đến Bắc Kinh."]] },
          { zh: "要", py: "yào", pos: "động từ", vi: "mất, cần (thời gian)", en: "take; need", hv: "yếu", image: img("w-xiaoshi"), skip: true, ex: [["到学校要一个小时。", "Đến trường mất một tiếng."]] },
          { zh: "小时", py: "xiǎoshí", pos: "danh từ", vi: "tiếng, giờ đồng hồ", en: "hour", hv: "tiểu thời", image: img("w-xiaoshi"), ex: [["我睡了八个小时。", "Tôi ngủ tám tiếng."]], note: "八点 là lúc tám giờ, 八个小时 là tám tiếng." },
          { zh: "家人", py: "jiārén", pos: "danh từ", vi: "người nhà", en: "family", hv: "gia nhân", image: img("w-jiaren"), ex: [["我爱我的家人。", "Tôi yêu gia đình tôi."]] },
          { zh: "时间", py: "shíjiān", pos: "danh từ", vi: "thời gian", en: "time", hv: "thời gian", image: img("w-shijian"), ex: [["你明天有时间吗？", "Ngày mai bạn rảnh không?"]], note: "有时间 là rảnh, có thời gian." },
          { zh: "机场", py: "jīchǎng", pos: "danh từ", vi: "sân bay", en: "airport", hv: "cơ trường", image: img("w-jichang"), ex: [["机场很大。", "Sân bay rất lớn."]], note: "大兴机场 là sân bay ở phía nam Bắc Kinh." },
          { zh: "接", py: "jiē", pos: "động từ", vi: "đón", en: "pick up; meet", hv: "tiếp", image: img("w-jie"), ex: [["我去机场接你。", "Tôi ra sân bay đón bạn."]] },
          { zh: "住", py: "zhù", pos: "động từ", vi: "ở, trọ", en: "live; stay", hv: "trú", image: img("w-zhu"), ex: [["你住哪儿？", "Bạn ở đâu?"]] },
          { zh: "早", py: "zǎo", pos: "tính từ", vi: "sớm", en: "early", hv: "tảo", image: img("w-zao"), ex: [["六点太早了！", "Sáu giờ sớm quá!"]] },
          { zh: "那", py: "nà", pos: "liên từ", vi: "vậy thì", en: "then", hv: "na", image: img("w-na"), skip: true, ex: [["那我们明天见！", "Vậy mai gặp nhé!"]] },
        ],
        grammar: [
          { title: "Đi mất mấy tiếng?", formula: ["到", "nơi đến", "要", "mấy", "个小时"], image: img("w-feiji"),
            vi: "要 ở đây là “mất, cần”. Hỏi bằng 几个小时, trả lời thay 几 bằng con số.",
            arrows: [
              { from: "到北京要九点。", to: "到北京要九个小时。", why: "九点 là chín giờ, 九个小时 là chín tiếng.", fix: true },
              { from: "我姐姐接机场你们。", to: "我姐姐去机场接你们。", why: "去 nơi nào rồi mới tới làm gì.", fix: true },
              { from: "早吗？", to: "早不早？", why: "Hai cách hỏi như nhau." },
            ],
            ex: [["你们的飞机到北京要几个小时？", "Chuyến bay của các em đến Bắc Kinh mất mấy tiếng?"]],
            build: [["我姐姐", "chị cô"], ["可以", "có thể"], ["去机场", "ra sân bay"], ["接你们。", "đón các em"]], buildVi: "Chị cô có thể ra sân bay đón các em." },
        ],
        strokes: ["飞", "机"],
      },
      {
        id: "4", time: "练习", zh: "来我家吧", tone: "nǐ men dōu lái wǒ jiā ba", title: "Mời bạn đến nhà", say: "你们都来我家吧！", map: "来我家吧", app: "Luyện tập",
        place: "Điền từ, nhìn ảnh nói câu, rồi rủ nhau đến nhà nấu món Trung Quốc.", image: img("scene-4"), book: "Sách trang 118 và 119", kind: "sound",
        words: [], grammar: [],
        fill: [
          ["这本书有十五课，我们___学了。", "都", "Quyển sách này có mười lăm bài, chúng tôi đã học hết."],
          ["我的家人都___喝茶。", "爱", "Người nhà tôi đều thích uống trà."],
          ["我们明天晚上六点到，你觉得___？", "早不早", "Sáu giờ tối mai chúng tôi đến, bạn thấy có sớm không?"],
          ["她们想坐___去北京。", "飞机", "Các bạn ấy muốn đi máy bay đến Bắc Kinh."],
          ["我们没有___，不能出去玩。", "时间", "Chúng tôi không có thời gian, không đi chơi được."],
        ],
        look: [
          { image: img("look-1"), zh: "我爱吃面包，___。", a: "也爱吃包子", vi: "Tôi thích ăn bánh mì, cũng thích ăn bánh bao." },
          { image: img("look-2"), zh: "去年我___。", a: "去了北京", vi: "Năm ngoái tôi đã đi Bắc Kinh." },
          { image: img("look-3"), zh: "王一飞的姐姐___。", a: "去机场接她们", vi: "Chị của Vương Nhất Phi ra sân bay đón các bạn ấy." },
          { image: img("look-4"), zh: "王老师是___，她很漂亮。", a: "北京人", vi: "Cô Vương là người Bắc Kinh, cô rất xinh." },
        ],
        pairTitle: "Ba người một nhóm: rủ bạn đến nhà nấu ăn",
        pair: [["你们星期六有时间吗？", "Thứ Bảy các bạn rảnh không?"], ["我有时间。", "Mình rảnh."], ["我也有时间。", "Mình cũng rảnh."], ["太好了！你们都来我家吧，我们做中国菜吃。", "Tuyệt quá! Các bạn đến nhà mình đi, mình cùng nấu món Trung Quốc ăn."]],
        strokes: ["家", "时"],
      },
    ],

    walk: {
      intro: "Chuyến đi Bắc Kinh có sáu chặng. Mỗi chặng nói đúng một câu.",
      got: "Đi tiếp thôi!",
      stops: [
        { time: "Lên kế hoạch", vi: "Nói năm nay muốn đi Bắc Kinh.", a: "今年我想去北京。", o: ["去年我想去了北京。", "今年北京想去我。"] },
        { time: "Rủ thêm bạn", vi: "Hỏi bạn Chủ nhật có rảnh không.", a: "你星期天有时间吗？", o: ["你星期天有小时吗？", "你星期天是时间吗？"] },
        { time: "Đặt vé", vi: "Nói mình đi máy bay.", a: "我坐飞机去北京。", o: ["我去坐北京飞机。", "我开飞机去北京。"] },
        { time: "Trên máy bay", vi: "Nói bay mất chín tiếng.", a: "到北京要九个小时。", o: ["到北京要九点。", "北京到九小时要。"] },
        { time: "Đến sân bay", vi: "Nhờ bạn ra sân bay đón.", a: "你可以来机场接我吗？", o: ["你可以接机场我吗？", "你来我接机场可以？"] },
        { time: "Đi chơi", vi: "Khen Bắc Kinh vui và đẹp.", a: "北京很好玩儿，也很漂亮。", o: ["北京好玩儿，也北京漂亮。", "北京很早，也很晚。"] },
      ],
      all: "Bạn đã đến Bắc Kinh, và học xong cả quyển sách!",
      some: "Đã qua {n} chặng. Đi lại một vòng cho đủ sáu chặng nhé.",
    },

    cando: [
      ["Nói hai món cùng thích.", "我喜欢这个，也喜欢那个。"],
      ["Mời khách ăn thêm.", "大家多吃点儿！"],
      ["Kể năm ngoái đi đâu, năm nay muốn đi đâu.", "今年我想去北京。"],
      ["Hỏi đi mất mấy tiếng.", "到北京要几个小时？"],
      ["Hẹn gặp ở một nơi.", "大兴机场见！"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Tôi thích món này, cũng thích món kia.", a: "我喜欢这个，也喜欢那个。", o: ["我喜欢这个，都喜欢那个。", "我这个喜欢，那个也。"] },
      { id: "q2", l: 1, mode: "mc", q: "Chủ nhà mời khách ăn thêm. Câu nào?", a: "多吃点儿！", o: ["太多了！", "少吃点儿！"] },
      { id: "q3", l: 1, mode: "listen", say: "这些菜都好吃，还很好看。", q: "Nghe. Các món thế nào?", a: "ngon và đẹp mắt", o: ["ngon nhưng đắt", "đẹp mà không ngon"] },
      { id: "q4", l: 1, mode: "mc", q: "Hỏi “món nào”:", a: "哪个菜？", o: ["那个菜。", "这个菜。"] },
      { id: "q5", l: 1, mode: "order", q: "Tôi thích ăn món Trung Quốc, cũng thích nấu.", a: ["我", "爱吃", "中国菜，", "也喜欢做。"] },
      { id: "q6", l: 1, mode: "tf", q: "哪个 và 那个 cùng nghĩa.", a: "Sai", why: "哪个 để hỏi, 那个 để chỉ." },

      { id: "q7", l: 2, mode: "mc", q: "Năm ngoái là gì?", a: "去年", o: ["今年", "明年"] },
      { id: "q8", l: 2, mode: "listen", say: "去年我和男朋友去了西安。", q: "Nghe. Bạn ấy đi đâu năm ngoái?", a: "Tây An", o: ["Bắc Kinh", "Thượng Hải"] },
      { id: "q9", l: 2, mode: "mc", q: "西安怎么样？ Khen vui:", a: "非常好玩儿。", o: ["非常时间。", "都是西安人。"] },
      { id: "q10", l: 2, mode: "order", q: "Năm nay tôi cũng muốn đi Bắc Kinh.", a: ["今年", "我也", "想去", "北京。"] },
      { id: "q11", l: 2, mode: "tone", say: "北京", q: "Nghe và chọn pinyin đúng.", a: "Běijīng", o: ["Bèijīng", "Běijǐng"] },
      { id: "q12", l: 2, mode: "mc", q: "前几年 nghĩa là gì?", a: "mấy năm trước", o: ["năm nào", "sang năm"] },
      { id: "q13", l: 2, mode: "tf", q: "Lý Văn và cô Vương đều là người Bắc Kinh.", a: "Đúng" },
      { id: "q14", l: 2, mode: "mc", q: "Đã đi rồi. Chọn câu đúng:", a: "我去了北京。", o: ["我想去北京。", "我没去北京。"] },

      { id: "q15", l: 3, mode: "mc", q: "“Máy bay” là gì?", a: "飞机", o: ["机场", "手机"] },
      { id: "q16", l: 3, mode: "mc", q: "Bay mất chín tiếng.", a: "要九个小时。", o: ["要九点。", "要九个时间。"] },
      { id: "q17", l: 3, mode: "listen", say: "她可以去机场接你们。", q: "Nghe. Chị ấy có thể làm gì?", a: "ra sân bay đón", o: ["mua vé máy bay", "nấu cơm ở nhà"] },
      { id: "q18", l: 3, mode: "order", q: "Tôi ra sân bay đón bạn.", a: ["我", "去", "机场", "接你。"] },
      { id: "q19", l: 3, mode: "tone", say: "时间", q: "Nghe và chọn pinyin đúng.", a: "shíjiān", o: ["shìjiàn", "shíjiǎn"] },
      { id: "q20", l: 3, mode: "mc", q: "你明天有时间吗？ hỏi điều gì?", a: "ngày mai rảnh không", o: ["mai là thứ mấy", "bây giờ mấy giờ"] },
      { id: "q21", l: 3, mode: "listen", say: "我们早上八点到，早不早？", q: "Nghe và chọn câu trả lời hợp.", a: "不早。", o: ["九个小时。", "我不住北京。"] },
      { id: "q22", l: 3, mode: "tf", q: "Hai bạn đến sân bay lúc tám giờ tối.", a: "Sai", why: "早上八点: tám giờ sáng." },

      { id: "q23", l: 4, mode: "mc", q: "我的家人都___喝茶。", a: "爱", o: ["接", "住"] },
      { id: "q24", l: 4, mode: "mc", q: "我们没有___，不能出去玩。", a: "时间", o: ["小时", "飞机"] },
      { id: "q25", l: 4, mode: "listen", say: "你们都来我家吧！", q: "Nghe. Người nói rủ gì?", a: "đến nhà mình", o: ["đi sân bay", "đi Bắc Kinh"] },
      { id: "q26", l: 4, mode: "order", q: "Bắc Kinh rất vui, cũng rất đẹp.", a: ["北京", "很好玩儿，", "也", "很漂亮。"] },
      { id: "q27", l: 4, mode: "tone", say: "机场", q: "Nghe và chọn pinyin đúng.", a: "jīchǎng", o: ["jīcháng", "jìchǎng"] },
      { id: "q28", l: 4, mode: "tf", q: "大兴机场见！ là lời hẹn gặp ở sân bay.", a: "Đúng" },
    ],

    trip: { to: [["北京", "Bắc Kinh"], ["西安", "Tây An"]], by: [["飞机", "máy bay"], ["火车", "tàu hỏa"]], at: [["早上八点", "tám giờ sáng"], ["下午三点", "ba giờ chiều"], ["晚上九点", "chín giờ tối"]] },
    dishes: [["饺子", "sủi cảo"], ["包子", "bánh bao"], ["米饭", "cơm"], ["面包", "bánh mì"]],
  };
  const U = window.PCA_UNIT, T = U.trip;
  U.go = (a, b, c) => `我坐${T.by[b][0]}去${T.to[a][0]}，${T.at[c][0]}到。`; U.goVi = (a, b, c) => `Tôi đi ${T.by[b][1]} đến ${T.to[a][1]}, ${T.at[c][1]} đến nơi.`;
  U.both = (a, b) => `我爱吃${U.dishes[a][0]}，也爱吃${U.dishes[b][0]}。`;
  U.extraSay = ["你想去哪儿？", "坐什么去？", "几点到？"]; for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 3; c++) U.extraSay.push(U.go(a, b, c));
  U.dishes.forEach((_, a) => U.dishes.forEach((__, b) => { if (a !== b) U.extraSay.push(U.both(a, b)); }));
  const SKY = [["#ffd7a0", "#8a4a7a", "#5c2a55"], ["#a7dcff", "#7dbb5a", "#5b9a3f"], ["#2b1c52", "#432b74", "#1d1240"]];
  const temple = '<g><path d="M-150 0h300l-18-26h-264zM-126-26h252l-14-22h-224z" fill="#fff"/><path d="M-84-48h168v-46h-168z" fill="#c4362e"/><path d="M-62-48v-46M-22-48v-46M22-48v-46M62-48v-46" stroke="#ffd34d" stroke-width="7"/><path d="M-126-88c34-4 48-18 58-38H68c10 20 24 34 58 38z" fill="#2556a8"/><path d="M-60-126h120v-24H-60z" fill="#c4362e"/><path d="M-94-148c26-4 36-16 44-34H50c8 18 18 30 44 34z" fill="#2f68c4"/><path d="M-42-182h84v-20h-84z" fill="#c4362e"/><path d="M-70-200c36-10 58-34 70-70 12 36 34 60 70 70z" fill="#2556a8"/><circle cy="-276" r="10" fill="#ffd34d"/></g>';
  const pagoda = `<g>${[0, 1, 2, 3, 4, 5, 6].map((i) => { const w = 92 - i * 9, y = -i * 38 - 24; return `<path d="M${-w} ${y}h${2 * w}v-26h${-2 * w}z" fill="#c98d5a"/><path d="M${-w - 9} ${y - 26}h${2 * w + 18}l-8-12h${-2 * w - 2}z" fill="#8a5630"/><path d="M-10 ${y}v-14q10-10 20 0v14z" fill="#5a3218"/>`; }).join("")}<path d="M-120 0h240v-24h-240z" fill="#8a5630"/><path d="M-24-290L0-336l24 46z" fill="#8a5630"/></g>`;
  U.scene = (a, b, c) => { const [sky, far, near] = SKY[c]; return `<svg class="sc" viewBox="0 0 900 470" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 0h900v470H0z" fill="${sky}"/>${c === 0 ? '<circle cx="180" cy="300" r="78" fill="#ff8a5c"/>' : c === 1 ? '<circle cx="150" cy="96" r="48" fill="#ffe45c"/><path d="M300 110c-30 0-30-38 4-38 8-34 62-34 70-4 34-6 40 42 6 42z" fill="#fff"/>' : '<path d="M176 50a56 56 0 1 0 40 92 46 46 0 1 1-40-92z" fill="#ffe45c"/><g fill="#fff"><circle cx="320" cy="60" r="4"/><circle cx="410" cy="150" r="3"/><circle cx="520" cy="50" r="4"/><circle cx="820" cy="80" r="4"/><circle cx="60" cy="210" r="3"/><circle cx="860" cy="220" r="3"/></g>'}
    <path d="M0 350c160-70 300-50 460-10s300 20 440-30v160H0z" fill="${far}"/><g transform="translate(660 392) scale(1.050)">${a ? pagoda : temple}</g><path d="M0 400c260-30 600-20 900-4v74H0z" fill="${near}"/>
    ${b ? `<g transform="translate(0 0)"><path d="M0 448h900" stroke="#33082a" stroke-width="7"/><path d="M-10 366h380c62 0 108 34 126 66q2 12-14 12H-10z" fill="#fff"/><path d="M-10 418h498l8 14q2 12-14 12H-10z" fill="#b5127f"/><path d="M400 378c36 8 56 22 68 34h-68z" fill="#33082a"/>${[20, 96, 172, 248, 324].map((x) => `<rect x="${x}" y="380" width="54" height="28" rx="7" fill="${c === 2 ? "#ffe45c" : "#7a5a86"}"/>`).join("")}</g>` : '<g transform="translate(250 214) rotate(-12)"><path d="M-160 0c0-24 40-34 90-34H92c44 0 78 16 90 34-12 16-46 26-90 26H-120c-24 0-40-10-40-26z" fill="#fff"/><path d="M-150-10l-34-74h40l54 52z" fill="#b5127f"/><path d="M30 6L-50 104h-40L-36 6zM40-32L-6-92h-30l20 60z" fill="#e0a9cd"/><path d="M128-28c26 4 40 14 48 24h-52z" fill="#33082a"/><g fill="#7a5a86"><circle cx="-60" cy="-12" r="8"/><circle cx="-28" cy="-12" r="8"/><circle cx="4" cy="-12" r="8"/><circle cx="36" cy="-12" r="8"/><circle cx="68" cy="-12" r="8"/><circle cx="100" cy="-12" r="8"/></g></g>'}</svg>`; };
  const bowl = '<path d="M-74-34H74C70 18 40 34 22 38h-44C-40 34-70 18-74-34z" fill="#b5127f"/>', plate = '<ellipse cy="26" rx="112" ry="20" fill="#f0d3e4"/>';
  U.food = [
    plate + [[-52, 8], [8, 12], [58, 6], [-22, -16], [34, -18]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M-38 6C-34-32 34-32 38 6 22 18-22 18-38 6z" fill="#fff6e4" stroke="#33082a" stroke-width="4"/><path d="M-20-12q4 8 2 14M0-16q4 10 2 16M18-12q2 8 0 14" fill="none" stroke="#c9ad7c" stroke-width="4" stroke-linecap="round"/></g>`).join(""),
    plate + [[-46, 6], [46, 6], [0, -22]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M-44 14c-8-34 18-54 44-54S52-20 44 14c-16 12-72 12-88 0z" fill="#fff" stroke="#33082a" stroke-width="4"/><path d="M0-36c-4 12-14 18-24 20M0-36c4 12 14 18 24 20M0-36v20" fill="none" stroke="#cdb8c6" stroke-width="4" stroke-linecap="round"/></g>`).join(""),
    '<path d="M-68-32c0-40 28-52 68-52s68 12 68 52z" fill="#fff" stroke="#33082a" stroke-width="4"/>' + bowl,
    plate + '<path d="M-88 22c-22-40-6-86 88-86S110-18 88 22z" fill="#d98f45" stroke="#33082a" stroke-width="5" stroke-linejoin="round"/><path d="M-46-46q10 16 4 34M-6-54q10 18 4 38M36-50q10 16 4 34" fill="none" stroke="#fbe0b0" stroke-width="9" stroke-linecap="round"/>',
  ].map((x) => `<svg class="fd" viewBox="-122 -92 244 144" aria-hidden="true">${x}</svg>`);
})();
