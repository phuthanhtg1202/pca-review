/* HSK 2 Lesson 11, 我最喜欢吃中国菜. All content of the review page and the presentation. Source: 新HSK教程 2, pages 93–101. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk2-lesson11-podium", course: "HSK 2", lesson: "Bài 11",
      title: "我最喜欢吃中国菜", titlePy: "wǒ zuì xǐ huan chī Zhōng guó cài", titleVi: "Mình thích ăn món Trung Quốc nhất",
      hero: "你最喜欢吃什么？", heroPy: "nǐ zuì xǐ huan chī shén me", line: "Đau đầu, đi viện giữa trời tuyết, rồi được nấu cho món mình thích nhất.",
      about: "头疼, 门开着, 下着雪, 最喜欢. Trang là một bục trao giải: chạm vào món, nơi chốn hay môn thể thao bạn thích nhất để đưa lên bậc cao. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#f9b9dc", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a winners' podium as wide as the page", navigation: "steps of a podium", signature: "tap your favourite; it climbs to the top step and says 最", fonts: ["Lalezar", "LXGW WenKai GB", "Andika"], palette: ["#a0106a", "#3b0628", "#f9b9dc", "#fdeef6", "#d3ea6e"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "身": "shēn", "谢谢": "xiè xie", "课文": "kè wén", "你们": "nǐ men", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "小": "xiǎo", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "请": "qǐng", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "会": "huì", "菜": "cài", "新": "xīn", "去": "qù", "些": "xiē", "手机": "shǒu jī", "哪儿": "nǎ r", "东西": "dōng xi", "怎么": "zěn me", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "手": "shǒu", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "店": "diàn", "电": "diàn", "影": "yǐng", "房间": "fáng jiān", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "一家": "yì jiā", "那": "nà", "边": "biān", "这儿": "zhè r", "售货员": "shòu huò yuán", "穿": "chuān", "好吃": "hǎo chī", "电影": "diàn yǐng", "这个": "zhè ge", "中": "zhōng", "我们": "wǒ men", "中文": "Zhōng wén", "他": "tā", "还": "hái", "没有": "méi yǒu", "呢": "ne", "星期": "xīng qī", "做": "zuò", "饭": "fàn", "电话": "diàn huà", "他们": "tā men", "坐": "zuò", "上课": "shàng kè", "里": "li", "后": "hòu", "上": "shàng", "到": "dào", "吃饭": "chī fàn", "医生": "yī shēng", "友": "yǒu", "朋": "péng", "饭店": "fàn diàn", "找": "zhǎo", "开车": "kāi chē", "车": "chē", "医": "yī", "睡": "shuì", "那里": "nà lǐ", "昨天": "zuó tiān", "问": "wèn", "说": "shuō", "要": "yào", "不想": "bù xiǎng", "学生们": "xué shēng men", "觉": "jiào", "开": "kāi", "一飞": "Yī fēi", "高": "gāo", "休息": "xiū xi", "医院": "yī yuàn", "下": "xià", "院": "yuàn", "外": "wài", "雨": "yǔ", "了": "le", "雪": "xuě", "来": "lái", "病": "bìng", "一点儿": "yì diǎn r", "回": "huí", "回家": "huí jiā", "喝": "hē", "没来": "méi lái", "月": "yuè", "问题": "wèn tí", "服务员": "fú wù yuán", "茶": "chá", "饺子": "jiǎo zi", "中国": "Zhōng guó", "国": "guó", "都": "dōu", "话": "huà", "很多": "hěn duō", "同学们": "tóng xué men", "九": "jiǔ", "西安": "Xī ān", "北京": "Běi jīng", "接": "jiē", "星期天": "xīng qī tiān", "飞": "fēi", "北": "běi", "京": "jīng", "完": "wán", "哥哥": "gē ge", "口": "kǒu", "现在": "xiàn zài", "事": "shì", "一天": "yì tiān", "狗": "gǒu", "小狗": "xiǎo gǒu", "游": "yóu", "间": "jiān", "帮": "bāng", "打": "dǎ", "就": "jiù", "次": "cì", "旅游": "lǚ yóu", "这几天": "zhè jǐ tiān", "有事": "yǒu shì", "过": "guò", "教": "jiào", "但": "dàn", "啊": "a", "走": "zǒu", "样": "yàng", "拿": "ná", "更": "gèng", "面": "miàn", "快": "kuài", "奶茶": "nǎi chá", "刘爷爷": "Liú yé ye", "爸": "bà", "足": "zú", "泳": "yǒng", "篮球": "lán qiú", "打篮球": "dǎ lán qiú", "踢": "tī", "足球": "zú qiú", "踢足球": "tī zú qiú", "球": "qiú", "得": "de", "游泳": "yóu yǒng", "比": "bǐ", "但是": "dàn shì", "路": "lù", "咖啡": "kā fēi", "门": "mén", "题": "tí", "教室": "jiào shì", "别": "bié", "休": "xiū", "息": "xi", "这么": "zhè me", "送": "sòng", "来电话": "lái diàn huà", "吃完": "chī wán", "看完": "kàn wán", "色": "sè", "商场": "shāng chǎng", "条": "tiáo", "所以": "suǒ yǐ", "爷爷": "yé ye", "跟": "gēn", "服": "fú", "鱼": "yú", "步": "bù", "从": "cóng", "跑": "pǎo", "运动": "yùn dòng", "跑步": "pǎo bù", "几个": "jǐ gè", "那么": "nà me", "门口": "mén kǒu", "离": "lí", "近": "jìn",
      "头": "tóu", "上海": "Shàng hǎi", "疼": "téng", "头疼": "tóu téng", "经常": "jīng cháng", "动": "dòng", "一动": "yí dòng", "着": "zhe", "路上": "lù shang", "慢": "màn", "慢一点儿": "màn yì diǎn r", "慢点儿": "màn diǎn r", "进": "jìn", "药": "yào", "身体": "shēn tǐ", "时": "shí", "最": "zuì", "最好": "zuì hǎo", "最近": "zuì jìn", "药店": "yào diàn", "家月": "Jiā yuè", "王老师": "Wáng lǎo shī", "一会儿": "yí huì r", "不能": "bù néng", "不太": "bú tài", "不那么": "bú nà me", "舒服": "shū fu", "不舒服": "bù shū fu", "没问题": "méi wèn tí", "没什么事": "méi shén me shì", "没什么": "méi shén me", "喂": "wèi", "有点儿": "yǒu diǎn r", "一些": "yì xiē", "吃点儿": "chī diǎn r", "点儿": "diǎn r", "好多了": "hǎo duō le", "想不想": "xiǎng bu xiǎng", "好好": "hǎo hǎo", "看看": "kàn kan", "下课": "xià kè", "下着雪": "xià zhe xuě", "下雪": "xià xuě", "下着雨": "xià zhe yǔ", "外边": "wài bian", "里边": "lǐ bian", "回来": "huí lái", "回去": "huí qù", "怎么样": "zěn me yàng", "一下": "yí xià", "接一下": "jiē yí xià", "中国菜": "Zhōng guó cài", "做得": "zuò de", "说得": "shuō de", "游得": "yóu de", "跑得": "pǎo de", "开得": "kāi de", "睡觉": "shuì jiào", "哪里": "nǎ lǐ", "几天": "jǐ tiān", "没去": "méi qù", "没开着": "méi kāi zhe", "没坐着": "méi zuò zhe", "没拿着": "méi ná zhe", "没下雪": "méi xià xuě", "没那么": "méi nà me", "爸爸": "bà ba", "生病": "shēng bìng", "朋友": "péng you", "裤子": "kù zi", "白色": "bái sè", "找到": "zhǎo dào", "踢球": "tī qiú", "很慢": "hěn màn", "很快": "hěn kuài",
    },

    cast: {
      wang: { zh: "王一飞", vi: "cô Vương", image: "../_cast/assets/img/face-wang.webp", voice: "zh-CN-XiaoxiaoNeural" },
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "我头疼", tone: "wǒ tóu téng bú tài shū fu", title: "Tớ đau đầu quá", say: "我头疼，不太舒服。", map: "我头疼", app: "Đau đầu",
        place: "Trong lớp, cô Vương Nhất Phi nói chuyện với Bạch Gia Nguyệt.", image: img("scene-1"), book: "Sách trang 94 và 95",
        dialogue: [
          ["wang", "家月，都下课了，你怎么还不回家？", "Gia Nguyệt, tan học rồi, sao em chưa về nhà?"],
          ["jiayue", "我头疼，不太舒服。", "Em đau đầu, không được khỏe ạ."],
          ["wang", "你这几天经常头疼，去医院看看吧。", "Mấy hôm nay em hay đau đầu, đi viện khám đi."],
          ["jiayue", "我想休息一下，现在不能动，一动就疼。", "Em muốn nghỉ một chút, giờ không cử động được, cứ động là đau."],
          ["wang", "那你在这儿坐着，我去开车，一会儿送你去医院。", "Vậy em ngồi đây nhé, cô đi lấy xe, lát nữa đưa em đi viện."],
          ["jiayue", "谢谢王老师。", "Em cảm ơn cô Vương."],
        ],
        words: [
          { zh: "头", py: "tóu", pos: "danh từ", vi: "đầu", en: "head", hv: "đầu", image: img("w-tou"), ex: [["小狗的头很大。", "Đầu chú chó con rất to."]] },
          { zh: "疼", py: "téng", pos: "tính từ", vi: "đau", en: "hurt; ache", hv: "đông", image: img("w-teng"), ex: [["我头疼。", "Tôi đau đầu."]] },
          { zh: "经常", py: "jīngcháng", pos: "phó từ", vi: "thường xuyên, hay", en: "often", hv: "kinh thường", image: img("w-jingchang"), ex: [["我经常去跑步。", "Tôi hay đi chạy bộ."]] },
          { zh: "动", py: "dòng", pos: "động từ", vi: "cử động, động đậy", en: "move", hv: "động", image: img("w-dong"), ex: [["别动！", "Đừng động đậy!"]] },
          { zh: "着", py: "zhe", pos: "trợ từ", vi: "đang (trạng thái còn giữ)", en: "shows a continuing state", image: img("w-zhe"), ex: [["门开着。", "Cửa đang mở."]] },
        ],
        grammar: [
          { title: "坐着, 开着: vẫn đang như thế", formula: ["ai / cái gì", "động từ", "着"], image: img("w-zhe"),
            vi: "着 đứng ngay sau động từ, nói trạng thái còn giữ nguyên. Phủ định: 没 + động từ + 着.",
            arrows: [
              { from: "他开了门。", to: "门开着。", why: "Mở xong, cửa vẫn mở." },
              { from: "教室的门开着。", to: "教室的门没开着。", why: "Phủ định dùng 没, giữ 着." },
              { from: "你在这儿着坐。", to: "你在这儿坐着。", why: "着 đứng sau động từ.", fix: true },
            ],
            ex: [["房间的门开着，但是他没在里边。", "Cửa phòng mở nhưng ông không ở trong."]],
            build: [["你", "em"], ["在这儿", "ở đây"], ["坐", "ngồi"], ["着。", "yên thế nhé"]], buildVi: "Em cứ ngồi đây nhé." },
        ],
        strokes: ["头", "疼"],
      },
      {
        id: "2", time: "课文 2", zh: "还下着雪", tone: "hái xià zhe xuě wǒ kāi màn yì diǎn r", title: "Lái xe trong tuyết", say: "还下着雪，我开慢一点儿。", map: "还下着雪", app: "Trên đường",
        place: "Trên xe cô Vương Nhất Phi, Lý Văn gọi điện đến.", image: img("scene-2"), book: "Sách trang 95 đến 97",
        dialogue: [
          ["wang", "现在路上车多，还下着雪，我开慢一点儿。", "Giờ trên đường nhiều xe, tuyết còn đang rơi, cô lái chậm một chút."],
          ["jiayue", "没问题，现在头没那么疼了。", "Không sao ạ, giờ đầu em không đau như lúc nãy nữa."],
          ["wang", "好。李文来电话了，你帮我接一下。", "Tốt rồi. Lý Văn gọi điện, em nghe giúp cô nhé."],
          ["jiayue", "喂，李文，王老师开着车呢，你找她有事吗？", "A lô, Lý Văn, cô Vương đang lái xe, cậu tìm cô có việc gì à?"],
          ["liwen", "没什么事。今天雪这么大，你们开车去哪儿啊？", "Không có gì. Hôm nay tuyết to thế, mọi người lái xe đi đâu vậy?"],
          ["jiayue", "去医院，我头有点儿疼。", "Đi viện, mình hơi đau đầu."],
          ["liwen", "那我一会儿去看看你。", "Vậy lát nữa mình đến thăm cậu."],
        ],
        words: [
          { zh: "路上", py: "lùshang", pos: "danh từ", vi: "trên đường", en: "on the road", hv: "lộ thượng", image: img("w-lushang"), ex: [["路上车很多。", "Trên đường rất nhiều xe."]] },
          { zh: "慢", py: "màn", pos: "tính từ", vi: "chậm", en: "slow", hv: "mạn", image: img("w-man"), ex: [["你说慢一点儿，好吗？", "Bạn nói chậm một chút được không?"]] },
        ],
        grammar: [
          { title: "下着雪, 穿着…: 着 rồi mới đến tân ngữ", formula: ["(ai / nơi nào)", "động từ", "着", "cái gì"], image: img("w-lushang"),
            vi: "Có tân ngữ thì để sau 着. Hỏi: thêm 吗, thêm 没有, hoặc động từ + 没 + động từ + 着.",
            arrows: [
              { from: "雪还下着。", to: "外边下着雪。", why: "雪 đứng sau 着." },
              { from: "她拿着手机。", to: "她拿没拿着手机？", why: "Hỏi có hay không." },
              { from: "她穿裤子着。", to: "她穿着裤子。", why: "着 dính liền động từ.", fix: true },
            ],
            ex: [["她穿着白色的裤子。", "Cô ấy mặc quần trắng."]],
            build: [["外边", "bên ngoài"], ["下", "rơi"], ["着", "đang"], ["雪。", "tuyết"]], buildVi: "Bên ngoài tuyết đang rơi." },
        ],
        strokes: ["慢", "着"],
      },
      {
        id: "3", time: "课文 3", zh: "你最喜欢吃中国菜", tone: "nǐ zuì xǐ huan chī Zhōng guó cài", title: "Món bạn thích nhất", say: "你最喜欢吃中国菜。", map: "最喜欢吃中国菜", app: "Thăm bạn",
        place: "Trong phòng, Lý Văn đến thăm Bạch Gia Nguyệt.", image: img("scene-3"), book: "Sách trang 97 đến 99",
        dialogue: [
          ["jiayue", "李文，快请进！", "Lý Văn, mời vào!"],
          ["liwen", "家月，你怎么样了？头还疼吗？", "Gia Nguyệt, cậu sao rồi? Đầu còn đau không?"],
          ["jiayue", "不那么疼了。医生开了一些药，吃完就好多了。", "Không đau mấy nữa. Bác sĩ kê ít thuốc, uống xong đỡ nhiều rồi."],
          ["liwen", "那就好！", "Thế thì tốt!"],
          ["wang", "家月，你想不想吃点儿东西？", "Gia Nguyệt, em có muốn ăn chút gì không?"],
          ["liwen", "吃点儿吧，身体不舒服时更要好好吃饭。", "Ăn chút đi, lúc không khỏe càng phải ăn uống cho tốt."],
          ["jiayue", "吃点儿什么呢？", "Ăn gì đây nhỉ?"],
          ["wang", "你最喜欢吃中国菜，我做几个中国菜吧。", "Em thích món Trung Quốc nhất, cô nấu vài món Trung Quốc nhé."],
          ["jiayue", "好的，谢谢王老师。", "Vâng, em cảm ơn cô Vương."],
        ],
        words: [
          { zh: "进", py: "jìn", pos: "động từ", vi: "vào", en: "come in; enter", hv: "tiến", image: img("w-jin"), ex: [["请进！", "Mời vào!"]] },
          { zh: "药", py: "yào", pos: "danh từ", vi: "thuốc", en: "medicine", hv: "dược", image: img("w-yao"), ex: [["这个药一天吃两次。", "Thuốc này một ngày uống hai lần."]] },
          { zh: "身体", py: "shēntǐ", pos: "danh từ", vi: "cơ thể, sức khỏe", en: "body; health", hv: "thân thể", image: img("w-shenti"), ex: [["爷爷身体很好。", "Sức khỏe của ông rất tốt."]] },
          { zh: "时", py: "shí", pos: "danh từ", vi: "lúc, khi", en: "when; time", hv: "thời", image: img("w-shi"), ex: [["吃饭时别看手机。", "Lúc ăn cơm đừng xem điện thoại."]] },
          { zh: "最", py: "zuì", pos: "phó từ", vi: "nhất", en: "most", hv: "tối", image: img("w-zui"), ex: [["哥哥跑得最快。", "Anh trai chạy nhanh nhất."]] },
        ],
        grammar: [
          { title: "最: nhất", formula: ["ai / cái gì", "最", "tính từ / 喜欢 / 想"], image: img("w-zui"),
            vi: "最 đứng trước tính từ hoặc những động từ như 喜欢, 想. Không thêm 很.",
            arrows: [
              { from: "爸爸比我高。", to: "在我们家，爸爸最高。", why: "So với cả nhà thì dùng 最." },
              { from: "他说中文说得很好。", to: "他说中文说得最好。", why: "Sau 得 cũng dùng được." },
              { from: "我最很喜欢吃鱼。", to: "我最喜欢吃鱼。", why: "Có 最 thì bỏ 很.", fix: true },
            ],
            ex: [["你最想去哪儿旅游？", "Bạn muốn đi du lịch ở đâu nhất?"]],
            build: [["我", "mình"], ["最喜欢", "thích nhất"], ["吃", "ăn"], ["中国菜。", "món Trung Quốc"]], buildVi: "Mình thích ăn món Trung Quốc nhất." },
        ],
        chain: { frame: "我最___。", vi: "Mình … nhất.", title: "Kể về bạn", items: [["喜欢吃饺子", "Mình thích ăn sủi cảo nhất."], ["想去北京", "Mình muốn đi Bắc Kinh nhất."], ["喜欢打篮球", "Mình thích chơi bóng rổ nhất."]] },
        strokes: ["最", "药"],
      },
      {
        id: "4", time: "课文 4", zh: "从药店买了点儿药", tone: "wǒ cóng yào diàn mǎi le diǎn r yào", title: "Nhật ký ngày ốm", say: "我从药店买了点儿药。", map: "从药店买了药", app: "Nhật ký",
        place: "Trong phòng, Bạch Gia Nguyệt viết nhật ký.", image: img("scene-4"), book: "Sách trang 99 đến 101", letter: "Đọc nhật ký. Chạm vào từng câu để nghe.",
        dialogue: [
          ["jiayue", "我这几天经常头疼，从药店买了点儿药，没去医院。", "Mấy hôm nay mình hay đau đầu, mua ít thuốc ở hiệu thuốc, không đi viện."],
          ["jiayue", "今天下课后，王老师看我不舒服，就送我去医院了。", "Hôm nay tan học, cô Vương thấy mình không khỏe nên đưa mình đi viện."],
          ["jiayue", "从医院回来，李文也来看我了。", "Từ viện về, Lý Văn cũng đến thăm mình."],
          ["jiayue", "现在他们都回去了，我也要睡觉了。", "Bây giờ mọi người về cả rồi, mình cũng đi ngủ đây."],
        ],
        words: [
          { zh: "药店", py: "yàodiàn", pos: "danh từ", vi: "hiệu thuốc", en: "pharmacy", hv: "dược điếm", image: img("w-yaodian"), ex: [["门口有一家药店。", "Ở cửa có một hiệu thuốc."]] },
        ],
        grammar: [],
        fill: [
          ["___车多人多，你慢点儿开。", "路上", "Trên đường nhiều xe nhiều người, bạn lái chậm thôi."],
          ["他今天___不舒服，所以没来上课。", "身体", "Hôm nay bạn ấy không khỏe nên không đi học."],
          ["我游泳游得很___，但是跑步跑得很快。", "慢", "Mình bơi rất chậm, nhưng chạy rất nhanh."],
          ["星期天我___跟朋友去踢球。", "经常", "Chủ nhật mình hay đi đá bóng với bạn."],
          ["昨天雪太大，我到家___都快九点了。", "时", "Hôm qua tuyết to quá, lúc mình về đến nhà đã gần chín giờ."],
        ],
        look: [
          { image: img("look-1"), zh: "他是我的老师，也是我___的朋友。", a: "最好", vi: "Thầy là thầy giáo, cũng là người bạn tốt nhất của mình." },
          { image: img("look-2"), zh: "这是离我家最近的___。", a: "药店", vi: "Đây là hiệu thuốc gần nhà mình nhất." },
          { image: img("look-3"), zh: "他生病了，头很___。", a: "疼", vi: "Anh ấy ốm rồi, đầu rất đau." },
          { image: img("look-4"), zh: "看完电影，她还在那里___。", a: "坐着", vi: "Xem xong phim, cô bé vẫn ngồi ở đó." },
        ],
        pairTitle: "Bác sĩ và bệnh nhân",
        pair: [["你哪里不舒服？", "Bạn khó chịu ở đâu?"], ["我头疼，不能动，一动就疼。", "Tôi đau đầu, không cử động được, cứ động là đau."], ["你吃药了吗？", "Bạn uống thuốc chưa?"], ["昨天从药店买了点儿药，但是没去医院。", "Hôm qua tôi mua ít thuốc ở hiệu, nhưng chưa đi viện."]],
        strokes: ["进", "身"],
      },
    ],

    walk: {
      intro: "Chăm một người bạn bị ốm, từ lớp học đến bữa tối. Sáu câu, leo sáu bậc.",
      got: "Lên thêm một bậc!",
      stops: [
        { time: "Trong lớp", vi: "Nói mình đau đầu, không được khỏe.", a: "我头疼，不太舒服。", o: ["我疼头，不舒服太。", "我头经常，不太疼。"] },
        { time: "Ghế ngồi", vi: "Bảo bạn cứ ngồi đây.", a: "你在这儿坐着。", o: ["你在这儿着坐。", "你坐这儿着在。"] },
        { time: "Trên đường", vi: "Nói tuyết đang rơi, lái chậm một chút.", a: "下着雪，开慢一点儿。", o: ["下雪着，开慢一点儿。", "下着雪，慢开着点儿。"] },
        { time: "Trước cửa", vi: "Mời khách vào nhà.", a: "快请进！", o: ["快请动！", "进请快！"] },
        { time: "Bên giường", vi: "Hỏi đầu bạn còn đau không.", a: "头还疼吗？", o: ["头最疼吗？", "还疼头吗？"] },
        { time: "Bữa tối", vi: "Nói mình thích món Trung Quốc nhất.", a: "我最喜欢吃中国菜。", o: ["我喜欢最吃中国菜。", "我最很喜欢吃中国菜。"] },
      ],
      all: "Đủ sáu bậc. Bạn đứng trên bục cao nhất!",
      some: "Được {n} bậc rồi. Leo lại một lần cho đến đỉnh nhé.",
    },

    cando: [
      ["Nói mình không khỏe.", "我头疼，不太舒服。"],
      ["Tả thứ đang giữ nguyên.", "教室的门开着。"],
      ["Tả thời tiết lúc này.", "外边下着雪。"],
      ["Nói thứ mình thích nhất.", "我最喜欢吃中国菜。"],
      ["Mời khách vào nhà.", "快请进！"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Cửa đang mở.", a: "门开着。", o: ["门着开。", "门开过。"] },
      { id: "q2", l: 1, mode: "listen", say: "我头疼，不太舒服。", q: "Nghe. Bạn ấy bị sao?", a: "đau đầu", o: ["buồn ngủ", "đói bụng"] },
      { id: "q3", l: 1, mode: "order", q: "Em cứ ngồi đây nhé.", a: ["你", "在这儿", "坐", "着。"] },
      { id: "q4", l: 1, mode: "mc", q: "Tôi hay đi chạy bộ.", a: "我经常去跑步。", o: ["我一会儿去跑步。", "我最去跑步。"] },
      { id: "q5", l: 1, mode: "tone", say: "头疼", q: "Nghe và chọn pinyin đúng.", a: "tóuténg", o: ["tòuténg", "tóutěng"] },
      { id: "q6", l: 1, mode: "tf", q: "白家月这几天经常头疼。", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "教室的门___开着。(cửa không mở)", a: "没", o: ["不", "别"] },

      { id: "q8", l: 2, mode: "mc", q: "Bên ngoài tuyết đang rơi.", a: "外边下着雪。", o: ["外边下雪着。", "外边雪着下。"] },
      { id: "q9", l: 2, mode: "listen", say: "现在路上车多，还下着雪，我开慢一点儿。", q: "Nghe. Vì sao lái chậm?", a: "đông xe và có tuyết", o: ["xe bị hỏng", "không biết đường"] },
      { id: "q10", l: 2, mode: "order", q: "Cô Vương đang lái xe.", a: ["王老师", "开", "着", "车呢。"] },
      { id: "q11", l: 2, mode: "mc", q: "Trái nghĩa với 快:", a: "慢", o: ["疼", "近"] },
      { id: "q12", l: 2, mode: "tone", say: "路上", q: "Nghe và chọn pinyin đúng.", a: "lùshang", o: ["lǔshang", "lúshang"] },
      { id: "q13", l: 2, mode: "tf", q: "白家月开车。", a: "Sai", why: "王老师开着车。" },
      { id: "q14", l: 2, mode: "mc", q: "Bạn nói chậm một chút được không?", a: "你说慢一点儿，好吗？", o: ["你说一点儿慢，好吗？", "你慢着说一点儿？"] },

      { id: "q15", l: 3, mode: "mc", q: "Trong nhà mình, bố cao nhất.", a: "在我们家，爸爸最高。", o: ["在我们家，爸爸最很高。", "在我们家，最爸爸高。"] },
      { id: "q16", l: 3, mode: "listen", say: "医生开了一些药，吃完就好多了。", q: "Nghe. Bây giờ bạn ấy thế nào?", a: "đỡ nhiều rồi", o: ["đau hơn", "chưa uống thuốc"] },
      { id: "q17", l: 3, mode: "order", q: "Mình thích ăn món Trung Quốc nhất.", a: ["我", "最喜欢", "吃", "中国菜。"] },
      { id: "q18", l: 3, mode: "mc", q: "Khách đến nhà, bạn nói:", a: "请进！", o: ["别动！", "慢走！"] },
      { id: "q19", l: 3, mode: "tone", say: "身体", q: "Nghe và chọn pinyin đúng.", a: "shēntǐ", o: ["shěntǐ", "shēntì"] },
      { id: "q20", l: 3, mode: "tf", q: "李文要做中国菜。", a: "Sai", why: "王老师要做中国菜。" },
      { id: "q21", l: 3, mode: "mc", q: "吃饭___别看手机。", a: "时", o: ["着", "最"] },

      { id: "q22", l: 4, mode: "mc", q: "Mua thuốc ở đâu?", a: "药店", o: ["饭店", "商场"] },
      { id: "q23", l: 4, mode: "listen", say: "王老师看我不舒服，就送我去医院了。", q: "Nghe. Ai đưa đi viện?", a: "cô Vương", o: ["Lý Văn", "đi một mình"] },
      { id: "q24", l: 4, mode: "order", q: "Mình mua ít thuốc ở hiệu thuốc.", a: ["我", "从药店", "买了", "点儿药。"] },
      { id: "q25", l: 4, mode: "mc", q: "Xem xong phim, cô bé vẫn ngồi đó.", a: "看完电影，她还坐着。", o: ["看完电影，她还坐过。", "看完电影，她着坐还。"] },
      { id: "q26", l: 4, mode: "tone", say: "经常", q: "Nghe và chọn pinyin đúng.", a: "jīngcháng", o: ["jīngchǎng", "jǐngcháng"] },
      { id: "q27", l: 4, mode: "tf", q: "李文来看白家月了。", a: "Đúng" },
      { id: "q28", l: 4, mode: "mc", q: "Đầu còn đau không?", a: "头还疼吗？", o: ["头还动吗？", "头最疼吗？"] },
    ],

    /* tab word, question, its meaning, three choices: [word, sentence, meaning] */
    best: [
      ["吃", "你最喜欢吃什么？", "Bạn thích ăn gì nhất?", [["饺子", "我最喜欢吃饺子。", "Mình thích ăn sủi cảo nhất."], ["面条", "我最喜欢吃面条。", "Mình thích ăn mì nhất."], ["鱼", "我最喜欢吃鱼。", "Mình thích ăn cá nhất."]]],
      ["喝", "你最喜欢喝什么？", "Bạn thích uống gì nhất?", [["奶茶", "我最喜欢喝奶茶。", "Mình thích uống trà sữa nhất."], ["茶", "我最喜欢喝茶。", "Mình thích uống trà nhất."], ["咖啡", "我最喜欢喝咖啡。", "Mình thích uống cà phê nhất."]]],
      ["去", "你最想去哪儿？", "Bạn muốn đi đâu nhất?", [["北京", "我最想去北京。", "Mình muốn đi Bắc Kinh nhất."], ["上海", "我最想去上海。", "Mình muốn đi Thượng Hải nhất."], ["西安", "我最想去西安。", "Mình muốn đi Tây An nhất."]]],
      ["运动", "你最喜欢什么运动？", "Bạn thích môn thể thao nào nhất?", [["打篮球", "我最喜欢打篮球。", "Mình thích chơi bóng rổ nhất."], ["踢足球", "我最喜欢踢足球。", "Mình thích đá bóng nhất."], ["游泳", "我最喜欢游泳。", "Mình thích bơi nhất."]]],
    ],
    /* on sentence, meaning, off sentence, meaning */
    states: [["门", "门开着。", "Cửa đang mở.", "门没开着。", "Cửa không mở."], ["雪", "外边下着雪。", "Bên ngoài tuyết đang rơi.", "外边没下雪。", "Bên ngoài không có tuyết."], ["她", "她坐着。", "Cô ấy đang ngồi.", "她没坐着。", "Cô ấy không ngồi."], ["手机", "她拿着手机。", "Cô ấy cầm điện thoại.", "她没拿着手机。", "Cô ấy không cầm điện thoại."]],
  };
  const U = window.PCA_UNIT;
  U.extraSay = [...U.best.flatMap((b) => [b[1], ...b[3].map((x) => x[1])]), ...U.states.flatMap((s) => [s[1], s[3]]), "我头疼！", "下着雪！", "我最喜欢！", "去药店吧！"];
  const steam = '<path d="M-26-86q-8-10 0-20t0-18M0-92q-8-10 0-20t0-18M26-86q-8-10 0-20t0-18" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>';
  const I = [
    [`${steam}<path d="M-72-46h144l-10 40h-124z" fill="#d9a45b"/><path d="M-72-46h144v12H-72z" fill="#b97a34"/><path d="M-60-6h120v6H-60z" fill="#b97a34"/><g fill="#fff6e6" stroke="#e8c998" stroke-width="3"><path d="M-62-46q4-30 30-30t30 30z"/><path d="M2-46q4-30 30-30t30 30z"/><path d="M-32-52q4-32 32-32t32 32z"/></g><path d="M-14-58q4-12 0-20M0-58v-22M14-58q-4-12 0-20" stroke="#e8c998" stroke-width="3" fill="none"/>`,
     `${steam}<path d="M-70-56H70q-4 44-42 54v2h-56v-2q-38-10-42-54z" fill="#e2482d"/><path d="M-70-56q70-34 140 0-70 22-140 0z" fill="#ffd98a"/><path d="M-48-58q12-14 24 0t24 0 24 0 22 0M-36-66q10-10 20 0t20 0 20 0" stroke="#d99a34" stroke-width="4" fill="none"/><circle cx="24" cy="-60" r="13" fill="#fff"/><circle cx="24" cy="-60" r="6" fill="#ffab1f"/><path d="M-60-104L30-62M-48-116L40-66" stroke="#6b3517" stroke-width="5" stroke-linecap="round"/>`,
     `<ellipse cy="-14" rx="84" ry="14" fill="#fff"/><path d="M-66-28q44-46 100-8l34-20q-8 28 0 48l-36-16q-54 28-98-4z" fill="#ff9156"/><circle cx="-44" cy="-32" r="5"/><path d="M-20-46q12 16 0 30M0-48q12 16 0 32M20-44q10 12 0 26" stroke="#c9502a" stroke-width="4" fill="none"/><path d="M-10-54l12-14M10-54l14-12" stroke="#5fae3c" stroke-width="7" stroke-linecap="round"/>`],
    [`<path d="M8-128l-10 40" stroke="#5cc4de" stroke-width="10" stroke-linecap="round"/><path d="M-40-92h80l-10 92h-60z" fill="#e2b27c"/><path d="M-46-98h92v12h-92z" fill="#fff"/><g fill="#3a1a08"><circle cx="-16" cy="-12" r="7"/><circle cx="2" cy="-10" r="7"/><circle cx="18" cy="-14" r="7"/><circle cx="-8" cy="-26" r="7"/><circle cx="10" cy="-28" r="7"/></g>`,
     `${steam}<path d="M-54-60h96q0 60-48 60t-48-60z" fill="#fff"/><path d="M42-48q26-2 20 20t-32 14" fill="none" stroke="#fff" stroke-width="9"/><ellipse cx="-6" cy="-60" rx="48" ry="10" fill="#b8cf5a"/><path d="M-30-30q24-18 46-2-22 14-46 2z" fill="#4f8f2f"/>`,
     `${steam}<path d="M-54-60h96q0 56-20 56h-56q-20 0-20-56z" fill="#6b3517"/><path d="M42-48q26-2 20 20t-32 14" fill="none" stroke="#6b3517" stroke-width="9"/><ellipse cx="-6" cy="-60" rx="48" ry="11" fill="#c98f58"/><path d="M-6-52q-20-10-12-14 8-4 12 4 4-8 12-4 8 4-12 14z" fill="#fff"/><path d="M-76-4H64v6H-76z" fill="#fff"/>`],
    [`<path d="M-80 0v-46H80V0z" fill="#c2331b"/><path d="M-16 0v-22a16 16 0 0 1 32 0V0zM-58 0v-16a9 9 0 0 1 18 0V0zM40 0v-16a9 9 0 0 1 18 0V0z" fill="#3b0628"/><path d="M-88-46H88l-14-18H-74z" fill="#ffc43d"/><path d="M-52-64h104v-18H-52z" fill="#c2331b"/><path d="M-66-82H66l-22-28h-88z" fill="#ffc43d"/>`,
     `<path d="M0-150V0M-26 0l26-52L26 0" stroke="#7b5cd6" stroke-width="9" fill="none"/><circle cy="-58" r="24" fill="#e2487d"/><circle cy="-104" r="15" fill="#e2487d"/><path d="M34 0v-92h28V0z" fill="#5c86d6"/><path d="M-66 0v-66h30V0z" fill="#7aa3ea"/><path d="M42-80h12M42-62h12M42-44h12M42-26h12M-58-52h14M-58-34h14M-58-16h14" stroke="#fff" stroke-width="6"/>`,
     `<path d="M-76 0l10-46H66L76 0z" fill="#9a8568"/><path d="M-14 0v-20a14 14 0 0 1 28 0V0z" fill="#3b0628"/><path d="M-62-46H62l14-14H-76z" fill="#4f8a68"/><path d="M-44-60h88v-20h-88z" fill="#c2331b"/><path d="M-60-80H60l-26-28h-68z" fill="#4f8a68"/><path d="M0-108v-12" stroke="#ffc43d" stroke-width="8"/>`],
    [`<circle cy="-52" r="52" fill="#ff8a2b"/><path d="M-52-52H52M0-104V0M-36-90q34 38 0 76M36-90q-34 38 0 76" stroke="#3b0628" stroke-width="5" fill="none"/>`,
     `<circle cy="-52" r="52" fill="#fff" stroke="#3b0628" stroke-width="5"/><path d="M0-74l22 16-8 26h-28l-8-26z" fill="#3b0628"/><path d="M0-74v-28M22-58l28-8M14-32l18 22M-14-32l-18 22M-22-58l-28-8" stroke="#3b0628" stroke-width="5"/>`,
     `<path d="M-84-24q21-18 42 0t42 0 42 0 42 0V0H-84z" fill="#3fb3dc"/><circle cx="24" cy="-68" r="20" fill="#f7d3b2"/><path d="M4-72q2-22 22-20 20 2 20 20z" fill="#e2487d"/><path d="M-58-26q20-44 62-22l14 16-6 10z" fill="#f7d3b2"/><path d="M-10-50q-20-44-52-34" stroke="#f7d3b2" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M-84-14q21-16 42 0t42 0 42 0 42 0V0H-84z" fill="#8fdcf3"/>`],
  ];
  U.icon = (c, i) => `<svg class="ic" viewBox="-92 -156 184 162" aria-hidden="true">${I[c][i]}</svg>`;
  /* room: door, snow, she sits, phone */
  U.room = (s) => `<svg class="rm" viewBox="0 0 760 470" aria-hidden="true"><path d="M0 0h760v380H0z" fill="#f9b9dc"/><path d="M0 380h760v90H0z" fill="#d98a5a"/>
    <g data-state="1"><path d="M250 50h220v190H250z" fill="#fff"/><path d="M262 62h196v166H262z" fill="${s[1] ? "#6d7fb8" : "#8fd3f0"}"/><path d="M262 228v-34q50-28 98-8t98-6v48z" fill="${s[1] ? "#fff" : "#7cc06a"}"/>${s[1] ? `<g class="sn" fill="#fff">${[...Array(16)].map((_, i) => `<circle cx="${274 + (i * 53) % 176}" cy="${74 + (i * 37) % 120}" r="${4 + i % 3}"/>`).join("")}</g>` : '<circle cx="420" cy="100" r="22" fill="#ffd447"/>'}<path d="M360 50v190M250 145h220" stroke="#fff" stroke-width="9"/></g>
    <g data-state="0"><path d="M50 90h150v290H50z" fill="#fff"/>${s[0] ? '<path d="M62 102h126v278H62z" fill="#3b0628"/><path d="M62 330l126 50H62z" fill="#d3ea6e" opacity=".5"/><path d="M62 102L18 72v338l44-30z" fill="#a0106a"/><circle cx="28" cy="252" r="7" fill="#ffd447"/>' : '<path d="M62 102h126v278H62z" fill="#a0106a"/><path d="M80 122h90v100H80zM80 246h90v110H80z" fill="#c23a8c"/><circle cx="174" cy="240" r="8" fill="#ffd447"/>'}</g>
    <g><path d="M500 380V190q0-12 14-12t14 12v190M528 300h120M640 300v80" stroke="#6b3517" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
    <g data-state="2" class="gl" style="transform:translate(${s[2] ? "572px,296px" : "664px,304px"})">${s[2] ? '<path d="M-18-8h62v80M2-8h62v80" stroke="#2d4a73" stroke-width="24" fill="none" stroke-linejoin="round"/>' : '<path d="M-13 0v72M15 0v72" stroke="#2d4a73" stroke-width="24"/>'}<path d="M-34 6q-6-96 34-96t34 96z" fill="#fff"/><path d="M${s[3] ? "-20-66l-24 44 26 10M22-66l34 22 14-40" : "-20-66l-20 60M22-66l20 60"}" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-38-150q-10 60 0 86h76q10-26 0-86z" fill="#d9a441"/><circle cy="-128" r="34" fill="#f7d3b2"/><path d="M-36-124q-6-46 36-46t36 46q-12-22-30-24-18 14-42 24z" fill="#d9a441"/><circle cx="-11" cy="-122" r="4"/><circle cx="13" cy="-122" r="4"/><path d="M-8-108q9 8 18 0" stroke="#a5402d" stroke-width="4" fill="none" stroke-linecap="round"/>
      <g data-state="3" transform="${s[3] ? "translate(72 -100) rotate(8)" : "translate(-240 60)"}"><path d="M-34-46h68v92h-68z" fill="transparent"/><rect x="-13" y="-24" width="26" height="46" rx="5" fill="#3b0628"/><path d="M-9-18H9v32H-9z" fill="#8fdcf3"/></g></g></svg>`;
})();
