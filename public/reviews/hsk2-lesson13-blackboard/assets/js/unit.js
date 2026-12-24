/* HSK 2 Lesson 13, 我们爱上中文课. All content of the review page and the presentation. Source: 新HSK教程 2, pages 112–120. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk2-lesson13-blackboard", course: "HSK 2", lesson: "Bài 13",
      title: "我们爱上中文课", titlePy: "wǒ men ài shàng Zhōng wén kè", titleVi: "Chúng mình thích học tiếng Trung",
      hero: "新年快乐！", heroPy: "xīn nián kuài lè", line: "Năm mới sắp đến. Tặng gì cho cô giáo, tặng gì cho bạn?",
      about: "送给她花, 多了十个, 贵一点儿. Trang là một chiếc bảng đen vẽ phấn: chọn món quà trên khay, chọn người nhận rồi nghe câu 我送给……. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#2f4f41", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a school blackboard with chalk people and gifts on the ledge", navigation: "coloured chalk sticks on the ledge", signature: "pick a gift, pick a person; the gift goes up on the board and the sentence is written", fonts: ["Mali", "LXGW WenKai GB", "Andika"], palette: ["#2f4f41", "#1b3026", "#c98b4e", "#ffe27a", "#f3f7f1"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "网": "wǎng", "可": "kě", "谢谢": "xiè xie", "课文": "kè wén", "你们": "nǐ men", "学生": "xué shēng", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "李": "Lǐ", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "同": "tóng", "小": "xiǎo", "请问": "qǐng wèn", "什么": "shén me", "不是": "bú shì", "陈天中": "Chén Tiān zhōng", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "请": "qǐng", "王一雪": "Wáng Yī xuě", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "想": "xiǎng", "十": "shí", "多少": "duō shao", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "二": "èr", "两": "liǎng", "书": "shū", "三": "sān", "五": "wǔ", "八": "bā", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "会": "huì", "新": "xīn", "去": "qù", "些": "xiē", "哪儿": "nǎ r", "非常": "fēi cháng", "怎么": "zěn me", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "店": "diàn", "电": "diàn", "影": "yǐng", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "那个": "nà ge", "那": "nà", "玩": "wán", "这儿": "zhè r", "售货员": "shòu huò yuán", "钱": "qián", "这些": "zhè xiē", "块": "kuài", "少": "shǎo", "件": "jiàn", "一件": "yí jiàn", "电影": "diàn yǐng", "这个": "zhè ge", "水": "shuǐ", "中": "zhōng", "还是": "hái shì", "我们": "wǒ men", "中文": "Zhōng wén", "他": "tā", "还": "hái", "没有": "méi yǒu", "呢": "ne", "岁": "suì", "坐": "zuò", "里": "li", "上": "shàng", "桌子上": "zhuō zi shang", "桌子": "zhuō zi", "到": "dào", "桌": "zhuō", "歌": "gē", "车": "chē", "昨天": "zuó tiān", "对": "duì", "说": "shuō", "要": "yào", "姐姐": "jiě jie", "学生们": "xué shēng men", "觉": "jiào", "开": "kāi", "一飞": "Yī fēi", "高": "gāo", "工作": "gōng zuò", "工": "gōng", "了": "le", "觉得": "jué de", "冷": "lěng", "来": "lái", "喝": "hē", "高兴": "gāo xìng", "四": "sì", "月": "yuè", "看电影": "kàn diàn yǐng", "卖": "mài", "服务员": "fú wù yuán", "给": "gěi", "杯": "bēi", "二十": "èr shí", "天中": "Tiān zhōng", "陈": "Chén", "明天": "míng tiān", "年": "nián", "火车": "huǒ chē", "写": "xiě", "都": "dōu", "听": "tīng", "火": "huǒ", "她们": "tā men", "晚": "wǎn", "同学们": "tóng xué men", "爱": "ài", "飞机": "fēi jī", "时间": "shí jiān", "接": "jiē", "晚上": "wǎn shang", "飞": "fēi", "时": "shí", "哥哥": "gē ge", "现在": "xiàn zài", "游": "yóu", "就": "jiù", "已经": "yǐ jīng", "坐飞机": "zuò fēi jī", "但": "dàn", "啊": "a", "起": "qǐ", "样": "yàng", "洗": "xǐ", "拿": "ná", "书包": "shū bāo", "面": "miàn", "礼": "lǐ", "快": "kuài", "准备": "zhǔn bèi", "刘爷爷": "Liú yé ye", "生日": "shēng rì", "得": "de", "比": "bǐ", "但是": "dàn shì", "咖啡": "kā fēi", "门": "mén", "词": "cí", "错": "cuò", "题": "tí", "就要": "jiù yào", "洗手": "xǐ shǒu", "本子上": "běn zi shang", "教室": "jiào shì", "别": "bié", "送": "sòng", "跟": "gēn", "着": "zhe", "最": "zuì", "没那么": "méi nà me", "儿": "ér", "每": "měi", "每天": "měi tiān", "乐": "lè", "晴": "qíng", "晴天": "qíng tiān", "多了": "duō le", "得多": "de duō", "累": "lèi", "因为": "yīn wèi", "拿来": "ná lái", "漂": "piào", "妻": "qī", "夫": "fu",
      "新年": "xīn nián", "教": "jiāo", "教得": "jiāo de", "花": "huā", "花店": "huā diàn", "希望": "xī wàng", "上面": "shàng miàn", "洗手间": "xǐ shǒu jiān", "里面": "lǐ miàn", "笔": "bǐ", "一笔": "yì bǐ", "两笔": "liǎng bǐ", "可能": "kě néng", "不可能": "bù kě néng", "上网": "shàng wǎng", "那样": "nà yàng", "告诉": "gào su", "班": "bān", "我们班": "wǒ men bān", "你们班": "nǐ men bān", "王老师": "Wáng lǎo shī", "家月": "Jiā yuè", "过得": "guò de", "真": "zhēn", "这一年": "zhè yì nián", "送给": "sòng gěi", "拿给": "ná gěi", "卖给": "mài gěi", "爱上": "ài shàng", "中文课": "Zhōng wén kè", "中文书": "Zhōng wén shū", "看看": "kàn kan", "漂亮": "piào liang", "学会": "xué huì", "没有问题": "méi yǒu wèn tí", "问题": "wèn tí", "本子": "běn zi", "写错": "xiě cuò", "它的": "tā de", "日": "rì", "口": "kǒu", "间": "jiān", "问": "wèn", "没错": "méi cuò", "说得": "shuō de", "一点儿": "yì diǎn r", "一些": "yì xiē", "贵": "guì", "怎么样": "zěn me yàng", "多少钱": "duō shao qián", "一起": "yì qǐ", "那么": "nà me", "这么": "zhè me", "咖啡杯": "kā fēi bēi", "两个": "liǎng gè", "一个": "yí gè", "十个": "shí gè", "一杯": "yì bēi", "一本": "yì běn", "高高兴兴": "gāo gāo xìng xìng", "地": "de", "网上": "wǎng shang", "三岁": "sān suì", "一岁": "yí suì", "五个多小时": "wǔ gè duō xiǎo shí", "小时": "xiǎo shí", "经常": "jīng cháng", "听歌": "tīng gē", "开着": "kāi zhe", "妻子": "qī zi", "丈夫": "zhàng fu", "游得": "yóu de", "汉字": "Hàn zì", "人": "rén", "大": "dà", "天": "tiān", "白": "bái", "本": "běn", "早": "zǎo", "早一个小时": "zǎo yí gè xiǎo shí", "一个小时": "yí gè xiǎo shí", "快乐": "kuài lè", "字": "zì", "它": "tā", "那间": "nà jiān", "这间": "zhè jiān", "多": "duō", "过": "guò", "过新年": "guò xīn nián", "过个新年": "guò gè xīn nián", "礼物": "lǐ wù", "谁": "shéi", "十点": "shí diǎn", "小李": "Xiǎo Lǐ", "事": "shì", "点儿": "diǎn r", "有点儿": "yǒu diǎn r", "妈妈": "mā ma",
    },

    cast: {
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      tian: { zh: "陈天中", vi: "Trần Thiên Trung", image: "../_cast/assets/img/face-tian.webp", voice: "zh-CN-YunjianNeural" },
      wang: { zh: "王一飞", vi: "cô Vương", image: "../_cast/assets/img/face-wang.webp", voice: "zh-CN-XiaoxiaoNeural" },
      anni: { zh: "安妮", vi: "Annie", image: "../_cast/assets/img/face-anni.webp", voice: "zh-CN-XiaoxiaoNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "送给她花吧", tone: "jiù sòng gěi tā huā ba", title: "Quà năm mới cho cô", say: "王老师喜欢花，就送给她花吧。", map: "送给她花吧", app: "Quà cho cô",
        place: "Trong lớp, Bạch Gia Nguyệt và Trần Thiên Trung nói chuyện.", image: img("scene-1"), book: "Sách trang 113 và 114",
        dialogue: [
          ["jiayue", "时间过得真快啊！新年就要到了。", "Thời gian trôi nhanh thật! Năm mới sắp đến rồi."],
          ["tian", "这一年王老师教我们中文，每天工作都很累。", "Năm nay cô Vương dạy chúng mình tiếng Trung, ngày nào làm việc cũng mệt."],
          ["jiayue", "是啊，她教得很好。因为她，我们都非常爱上中文课。", "Ừ, cô dạy rất hay. Nhờ cô mà chúng mình đều rất thích học tiếng Trung."],
          ["tian", "我们给她准备个新年礼物吧。你觉得送给她什么好呢？", "Mình chuẩn bị quà năm mới cho cô đi. Cậu thấy tặng cô gì thì hay?"],
          ["jiayue", "王老师喜欢花，就送给她花吧。", "Cô Vương thích hoa, tặng cô hoa đi."],
          ["tian", "那我们去花店看看，现在买花的人多，希望花店还有漂亮的花。", "Vậy mình ra tiệm hoa xem, giờ nhiều người mua hoa, mong là tiệm vẫn còn hoa đẹp."],
        ],
        words: [
          { zh: "新年", py: "xīnnián", pos: "danh từ", vi: "năm mới", en: "New Year", hv: "tân niên", image: img("w-xinnian"), ex: [["新年快乐！", "Chúc mừng năm mới!"]] },
          { zh: "教", py: "jiāo", pos: "động từ", vi: "dạy", en: "teach", hv: "giáo", image: img("w-jiao"), ex: [["王老师教我们中文。", "Cô Vương dạy chúng tôi tiếng Trung."]] },
          { zh: "花", py: "huā", pos: "danh từ", vi: "hoa", en: "flower", hv: "hoa", image: img("w-hua"), ex: [["这些花真漂亮！", "Những bông hoa này đẹp thật!"]] },
          { zh: "希望", py: "xīwàng", pos: "động từ", vi: "hy vọng, mong", en: "hope; wish", hv: "hy vọng", image: img("w-xiwang"), ex: [["我希望明天是晴天。", "Tôi mong ngày mai trời nắng."]] },
        ],
        grammar: [
          { title: "送给她花: đưa cho ai cái gì", formula: ["ai", "送 / 拿 / 卖 + 给", "người nhận", "vật"], image: img("w-hua"),
            vi: "给 dính liền sau động từ. Người nhận đứng trước, đồ vật đứng sau.",
            arrows: [
              { from: "我有花。王老师喜欢花。", to: "我送给王老师花。", why: "Người trước, vật sau." },
              { from: "她拿来一杯水。", to: "她拿给我一杯水。", why: "拿给 ai cái gì." },
              { from: "我送给花王老师。", to: "我送给王老师花。", why: "Người nhận đứng trước.", fix: true },
            ],
            ex: [["他卖给我一本中文书。", "Anh ấy bán cho tôi một quyển sách tiếng Trung."]],
            build: [["我们", "chúng mình"], ["送给", "tặng"], ["王老师", "cô Vương"], ["花。", "hoa"]], buildVi: "Chúng mình tặng cô Vương hoa." },
        ],
        strokes: ["花", "教"],
      },
      {
        id: "2", time: "课文 2", zh: "比昨天多了十个", tone: "jīn tiān de cí bǐ zuó tiān duō le shí gè", title: "Thiếu một nét rồi!", say: "今天的词比昨天多了十个。", map: "多了十个", app: "Chính tả",
        place: "Trong lớp, cô Vương Nhất Phi đang dạy.", image: img("scene-2"), book: "Sách trang 114 đến 116",
        dialogue: [
          ["jiayue", "王老师，今天的词比昨天多了十个。", "Cô ơi, từ hôm nay nhiều hơn hôm qua mười từ."],
          ["wang", "是啊！你们都学会了吗？", "Đúng rồi! Các em học thuộc cả chưa?"],
          ["anni", "学会了，没有问题。", "Thuộc rồi ạ, không vấn đề gì."],
          ["wang", "好。现在我来说，你们在本子上面写。", "Tốt. Bây giờ cô đọc, các em viết vào vở."],
          ["wang", "同学们，“洗手间”的“间”字写错了，它的里面是“日”，不是“口”。", "Các em ơi, chữ 间 trong 洗手间 viết sai rồi, bên trong là 日, không phải 口."],
          ["jiayue", "“日”比“口”多一笔。", "日 hơn 口 một nét."],
          ["jiayue", "写“口”就是“问题”的“问”了。", "Viết 口 thì thành chữ 问 trong 问题 rồi."],
          ["wang", "没错，你说得很对。", "Đúng vậy, em nói rất đúng."],
        ],
        words: [
          { zh: "上面", py: "shàngmiàn", pos: "danh từ", vi: "bên trên, mặt trên", en: "on top; surface", hv: "thượng diện", image: img("w-shangmian"), ex: [["书在桌子上面。", "Sách ở trên bàn."]] },
          { zh: "洗手间", py: "xǐshǒujiān", pos: "danh từ", vi: "nhà vệ sinh", en: "restroom", image: img("w-xishoujian"), ex: [["请问，洗手间在哪儿？", "Xin hỏi, nhà vệ sinh ở đâu?"]] },
          { zh: "里面", py: "lǐmiàn", pos: "danh từ", vi: "bên trong", en: "inside", hv: "lý diện", image: img("w-limian"), ex: [["书包里面有什么？", "Trong cặp có gì?"]] },
          { zh: "笔", py: "bǐ", pos: "lượng từ", vi: "nét (chữ)", en: "stroke", hv: "bút", image: img("w-bi"), ex: [["这个字有五笔。", "Chữ này có năm nét."]] },
        ],
        grammar: [
          { title: "比……大三岁: hơn đúng bao nhiêu", formula: ["A", "比", "B", "tính từ", "số lượng"], image: img("w-bi"),
            vi: "Muốn nói hơn chính xác bao nhiêu, đặt con số ngay sau tính từ.",
            arrows: [
              { from: "姐姐比我大。", to: "姐姐比我大三岁。", why: "Hơn mấy tuổi: đặt sau 大." },
              { from: "“日”四笔，“口”三笔。", to: "“日”比“口”多一笔。", why: "Hơn một nét." },
              { from: "姐姐比我三岁大。", to: "姐姐比我大三岁。", why: "Con số đứng sau tính từ.", fix: true },
            ],
            ex: [["坐飞机比坐火车快五个多小时。", "Đi máy bay nhanh hơn đi tàu hơn năm tiếng."]],
            build: [["今天的词", "từ hôm nay"], ["比昨天", "hơn hôm qua"], ["多了", "nhiều"], ["十个。", "mười từ"]], buildVi: "Từ hôm nay nhiều hơn hôm qua mười từ." },
        ],
        strokes: ["间", "问"],
      },
      {
        id: "3", time: "课文 3", zh: "贵一点儿", tone: "bǐ nà gè běn zi guì yì diǎn r", title: "Quyển vở gấu trúc", say: "比那个本子贵一点儿。", map: "贵一点儿", app: "Đổi quà",
        place: "Trong lớp, An Ni và Bạch Gia Nguyệt nói chuyện.", image: img("scene-3"), book: "Sách trang 116 đến 118",
        dialogue: [
          ["anni", "家月，你觉得这个本子怎么样？", "Gia Nguyệt, cậu thấy quyển vở này thế nào?"],
          ["jiayue", "很漂亮，多少钱一个？", "Đẹp lắm, bao nhiêu tiền một quyển?"],
          ["anni", "比我们一起买的那个本子贵一点儿。", "Đắt hơn quyển mình mua cùng nhau một chút."],
          ["jiayue", "这么漂亮的本子，不可能贵一点儿吧？", "Vở đẹp thế này, không thể chỉ đắt hơn một chút chứ?"],
          ["anni", "我是上网买的，真没那么贵。我买了两个，送你一个。", "Mình mua trên mạng, không đắt thế đâu. Mình mua hai quyển, tặng cậu một quyển."],
          ["jiayue", "谢谢！那我送给你什么呢？", "Cảm ơn! Thế mình tặng cậu gì nhỉ?"],
          ["anni", "咖啡杯吧，我最喜欢喝咖啡了。", "Cốc cà phê đi, mình thích uống cà phê nhất."],
          ["jiayue", "好，那样我们就都有新年礼物了！", "Được, thế là chúng mình đều có quà năm mới rồi!"],
        ],
        words: [
          { zh: "可能", py: "kěnéng", pos: "động từ", vi: "có thể, có lẽ", en: "may; probably", hv: "khả năng", image: img("w-keneng"), ex: [["他可能在洗手间。", "Có lẽ anh ấy ở nhà vệ sinh."]] },
          { zh: "上网", py: "shàngwǎng", pos: "động từ", vi: "lên mạng", en: "go online", hv: "thượng võng", image: img("w-shangwang"), ex: [["我每天晚上上网。", "Tối nào tôi cũng lên mạng."]] },
          { zh: "那样", py: "nàyàng", pos: "đại từ", vi: "như thế, như vậy", en: "so; like that", image: img("w-nayang"), ex: [["别那样写。", "Đừng viết như thế."]] },
        ],
        grammar: [
          { title: "比……贵一点儿: hơn một chút", formula: ["A", "比", "B", "tính từ", "一点儿 / 一些"], image: img("w-shangwang"),
            vi: "Hơn kém ít thì thêm 一点儿 hoặc 一些 sau tính từ. Trái với 多了, 得多.",
            arrows: [
              { from: "这个三十块，那个二十八块。", to: "这个比那个贵一点儿。", why: "Chênh ít: 一点儿." },
              { from: "那间教室比这间大一点儿。", to: "那间教室比这间大一些。", why: "一些 cũng như vậy." },
              { from: "这个比那个有点儿贵。", to: "这个比那个贵一点儿。", why: "Có 比 thì 一点儿 đứng cuối.", fix: true },
            ],
            ex: [["姐姐比我高一点儿。", "Chị cao hơn tôi một chút."]],
            build: [["这个本子", "quyển vở này"], ["比那个", "hơn quyển kia"], ["贵", "đắt"], ["一点儿。", "một chút"]], buildVi: "Quyển vở này đắt hơn quyển kia một chút." },
        ],
        chain: { frame: "今天比昨天冷___。", vi: "Hôm nay lạnh hơn hôm qua …", title: "Hơn nhiều hay hơn ít?", items: [["一点儿", "Hôm nay lạnh hơn hôm qua một chút."], ["一些", "Hôm nay lạnh hơn hôm qua một ít."], ["多了", "Hôm nay lạnh hơn hôm qua nhiều."]] },
        strokes: ["网", "可"],
      },
      {
        id: "4", time: "课文 4", zh: "高高兴兴地过新年", tone: "xī wàng tā gāo gāo xìng xìng de guò gè xīn nián", title: "Nhật ký cuối năm", say: "希望她高高兴兴地过个新年。", map: "过个新年", app: "Nhật ký",
        place: "Trong phòng, Bạch Gia Nguyệt viết nhật ký.", image: img("scene-4"), book: "Sách trang 118 đến 120", letter: "Đọc nhật ký. Chạm vào từng câu để nghe.",
        dialogue: [
          ["jiayue", "新年就要到了，安妮送给我一个新本子。", "Năm mới sắp đến, An Ni tặng mình một quyển vở mới."],
          ["jiayue", "她告诉我是在网上买的，比我的本子贵一点儿。", "Cậu ấy bảo mình là mua trên mạng, đắt hơn vở của mình một chút."],
          ["jiayue", "我们班同学也送了王老师漂亮的花。", "Các bạn lớp mình cũng tặng cô Vương hoa đẹp."],
          ["jiayue", "希望她高高兴兴地过个新年。", "Mong cô đón một năm mới thật vui."],
        ],
        words: [
          { zh: "告诉", py: "gàosu", pos: "động từ", vi: "nói cho biết", en: "tell", hv: "cáo tố", image: img("w-gaosu"), ex: [["我告诉你一件事。", "Tôi nói cho bạn một chuyện."]] },
          { zh: "班", py: "bān", pos: "danh từ", vi: "lớp", en: "class", hv: "ban", image: img("w-ban"), ex: [["我们班有十二个学生。", "Lớp tôi có mười hai học sinh."]] },
        ],
        grammar: [],
        fill: [
          ["你们___有多少学生？", "班", "Lớp các bạn có bao nhiêu học sinh?"],
          ["我经常___听歌、看电影。", "上网", "Tôi hay lên mạng nghe nhạc, xem phim."],
          ["教室的门开着，但是___没有人。", "里面", "Cửa lớp mở nhưng bên trong không có ai."],
          ["小李不在这儿，___去洗手间了。", "可能", "Tiểu Lý không ở đây, có lẽ đi vệ sinh rồi."],
          ["家月___我，你已经接到她们了。", "告诉", "Gia Nguyệt bảo tôi là bạn đón được họ rồi."],
        ],
        look: [
          { image: img("look-1"), zh: "老师___我们新的汉字。", a: "教", vi: "Thầy dạy chúng tôi chữ Hán mới." },
          { image: img("look-2"), zh: "哥哥比我大___，我喜欢跟他玩。", a: "三岁", vi: "Anh hơn tôi ba tuổi, tôi thích chơi với anh." },
          { image: img("look-3"), zh: "妻子游得比丈夫快___。", a: "一点儿", vi: "Vợ bơi nhanh hơn chồng một chút." },
          { image: img("look-4"), zh: "我们一起高高兴兴地过___。", a: "新年", vi: "Chúng tôi cùng vui vẻ đón năm mới." },
        ],
        pairTitle: "Tặng nhau quà năm mới",
        pair: [["就要过新年了，我送你一个小礼物。", "Sắp năm mới rồi, mình tặng bạn món quà nhỏ."], ["谢谢！里面是什么？", "Cảm ơn! Bên trong là gì thế?"], ["是一个咖啡杯，希望你喜欢。", "Là cốc cà phê, mong bạn thích."], ["真漂亮！我也送给你一本书。", "Đẹp quá! Mình cũng tặng bạn một quyển sách."]],
        strokes: ["班", "新"],
      },
    ],

    walk: {
      intro: "Ngày học cuối năm, từ tiệm hoa đến lúc trao quà. Sáu câu, viết kín tấm bảng.",
      got: "Thêm một bông hoa trên bảng!",
      stops: [
        { time: "Đầu giờ", vi: "Nói năm mới sắp đến.", a: "新年就要到了。", o: ["新年到要就了。", "就要新年到了。"] },
        { time: "Tiệm hoa", vi: "Nói mong tiệm vẫn còn hoa đẹp.", a: "希望花店还有漂亮的花。", o: ["希望花店还是漂亮的花。", "花店希望漂亮还有花。"] },
        { time: "Trao hoa", vi: "Nói chúng em tặng cô hoa.", a: "我们送给您花。", o: ["我们送给花您。", "我们给送您花。"] },
        { time: "Giờ chính tả", vi: "Nói 日 hơn 口 một nét.", a: "日比口多一笔。", o: ["日比口一笔多。", "口比日多一笔。"] },
        { time: "Mua vở", vi: "Nói quyển này đắt hơn một chút.", a: "这个比那个贵一点儿。", o: ["这个比那个有点儿贵。", "这个比那个一点儿贵。"] },
        { time: "Tan học", vi: "Chúc mọi người năm mới vui vẻ.", a: "新年快乐！", o: ["快乐新年！", "新年高兴地！"] },
      ],
      all: "Kín bảng rồi. Chúc mừng năm mới!",
      some: "Được {n} bông hoa rồi. Viết lại một lần cho kín bảng nhé.",
    },

    cando: [
      ["Nói tặng ai cái gì.", "我送给王老师花。"],
      ["Nói hơn đúng bao nhiêu.", "姐姐比我大三岁。"],
      ["Nói hơn một chút.", "这个比那个贵一点儿。"],
      ["Nói điều mình mong.", "希望你喜欢。"],
      ["Chúc năm mới.", "新年快乐！"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Tôi tặng cô Vương hoa.", a: "我送给王老师花。", o: ["我送给花王老师。", "我给送王老师花。"] },
      { id: "q2", l: 1, mode: "listen", say: "时间过得真快啊！新年就要到了。", q: "Nghe. Sắp đến ngày gì?", a: "năm mới", o: ["sinh nhật", "ngày thi"] },
      { id: "q3", l: 1, mode: "order", q: "Cô ấy lấy cho tôi một cốc nước.", a: ["她", "拿给", "我", "一杯水。"] },
      { id: "q4", l: 1, mode: "mc", q: "Tôi mong ngày mai trời nắng.", a: "我希望明天是晴天。", o: ["我告诉明天是晴天。", "明天希望我是晴天。"] },
      { id: "q5", l: 1, mode: "tone", say: "新年", q: "Nghe và chọn pinyin đúng.", a: "xīnnián", o: ["xǐnnián", "xīnniàn"] },
      { id: "q6", l: 1, mode: "tf", q: "同学们想送给王老师花。", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "王老师___我们中文。", a: "教", o: ["送", "卖"] },

      { id: "q8", l: 2, mode: "mc", q: "Chị hơn tôi ba tuổi.", a: "姐姐比我大三岁。", o: ["姐姐比我三岁大。", "姐姐大三岁比我。"] },
      { id: "q9", l: 2, mode: "listen", say: "今天的词比昨天多了十个。", q: "Nghe. Hôm nay hơn hôm qua mấy từ?", a: "10", o: ["4", "7"] },
      { id: "q10", l: 2, mode: "order", q: "日 hơn 口 một nét.", a: ["“日”", "比“口”", "多", "一笔。"] },
      { id: "q11", l: 2, mode: "mc", q: "Hỏi nhà vệ sinh ở đâu:", a: "请问，洗手间在哪儿？", o: ["请问，教室在哪儿？", "请问，花店在哪儿？"] },
      { id: "q12", l: 2, mode: "tone", say: "里面", q: "Nghe và chọn pinyin đúng.", a: "lǐmiàn", o: ["lìmiàn", "lǐmián"] },
      { id: "q13", l: 2, mode: "tf", q: "“间”字的里面是“口”。", a: "Sai", why: "“间”字的里面是“日”。" },
      { id: "q14", l: 2, mode: "mc", q: "Sách ở trên bàn.", a: "书在桌子上面。", o: ["书在桌子里面。", "书上面桌子在。"] },

      { id: "q15", l: 3, mode: "mc", q: "Cái này đắt hơn cái kia một chút.", a: "这个比那个贵一点儿。", o: ["这个比那个有点儿贵。", "这个比那个贵多了。"] },
      { id: "q16", l: 3, mode: "listen", say: "我是上网买的，真没那么贵。", q: "Nghe. Bạn ấy mua ở đâu?", a: "trên mạng", o: ["siêu thị", "cửa hàng"] },
      { id: "q17", l: 3, mode: "order", q: "Chị cao hơn tôi một chút.", a: ["姐姐", "比我", "高", "一点儿。"] },
      { id: "q18", l: 3, mode: "mc", q: "Có lẽ anh ấy ở nhà vệ sinh.", a: "他可能在洗手间。", o: ["他希望在洗手间。", "他在可能洗手间。"] },
      { id: "q19", l: 3, mode: "tone", say: "上网", q: "Nghe và chọn pinyin đúng.", a: "shàngwǎng", o: ["shāngwǎng", "shàngwàng"] },
      { id: "q20", l: 3, mode: "tf", q: "安妮送给白家月一个本子。", a: "Đúng" },
      { id: "q21", l: 3, mode: "mc", q: "An Ni muốn quà gì?", a: "咖啡杯", o: ["本子", "花"] },

      { id: "q22", l: 4, mode: "mc", q: "Lớp tôi có mười hai học sinh.", a: "我们班有十二个学生。", o: ["我们花有十二个学生。", "我们有班十二个学生。"] },
      { id: "q23", l: 4, mode: "listen", say: "我们班同学也送了王老师漂亮的花。", q: "Nghe. Cô Vương được tặng gì?", a: "hoa", o: ["vở", "cốc"] },
      { id: "q24", l: 4, mode: "order", q: "Tôi nói cho bạn một chuyện.", a: ["我", "告诉", "你", "一件事。"] },
      { id: "q25", l: 4, mode: "mc", q: "希望她高高兴兴___过个新年。", a: "地", o: ["的", "得"] },
      { id: "q26", l: 4, mode: "tone", say: "告诉", q: "Nghe và chọn pinyin đúng.", a: "gàosu", o: ["gāosu", "gǎosu"] },
      { id: "q27", l: 4, mode: "tf", q: "新本子比白家月的本子贵多了。", a: "Sai", why: "新本子贵一点儿。" },
      { id: "q28", l: 4, mode: "mc", q: "Lời chúc đầu năm:", a: "新年快乐！", o: ["生日快乐！", "没有问题！"] },
    ],

    people: [["王老师", "cô Vương"], ["安妮", "An Ni"], ["妈妈", "mẹ"]],
    gifts: [["花", "花", "hoa"], ["本子", "一个本子", "một quyển vở"], ["咖啡杯", "一个咖啡杯", "một chiếc cốc cà phê"], ["书", "一本书", "một quyển sách"]],
    /* the first has more strokes: [more, fewer, how many more] */
    pens: [["日", "口", 1], ["大", "人", 1], ["天", "大", 1], ["间", "问", 1], ["本", "大", 2]],
  };
  const U = window.PCA_UNIT;
  U.give = (p, g) => [`我送给${U.people[p][0]}${U.gifts[g][1]}。`, `Mình tặng ${U.people[p][1]} ${U.gifts[g][2]}.`];
  U.more = (i) => { const [a, b, n] = U.pens[i]; return `“${a}”比“${b}”多${n === 1 ? "一" : "两"}笔。`; };
  U.extraSay = [...U.people.flatMap((_, p) => U.gifts.map((_, g) => U.give(p, g)[0])), ...U.pens.map((_, i) => U.more(i)), "送给谁？", "多一笔！", "贵一点儿！", "新年快乐！", "过个新年", "你送给谁什么？"];
  const G = [
    '<path d="M0-60L-26 6M0-60V6M0-60l26 66" stroke="#4f9a4a" stroke-width="7"/><g fill="#ff8fb3"><circle cx="-30" cy="-92" r="17"/><circle cx="-10" cy="-112" r="17"/><circle cx="-14" cy="-84" r="17"/></g><circle cx="-18" cy="-96" r="9" fill="#ffe27a"/><g fill="#ffb347"><circle cx="16" cy="-118" r="16"/><circle cx="38" cy="-110" r="16"/><circle cx="26" cy="-94" r="16"/></g><circle cx="27" cy="-108" r="8" fill="#fff"/><g fill="#8fd3ff"><circle cx="-2" cy="-72" r="14"/><circle cx="18" cy="-70" r="14"/><circle cx="8" cy="-56" r="14"/></g><circle cx="8" cy="-66" r="7" fill="#ffe27a"/><path d="M-38-42h76L10 6h-20z" fill="#fff"/><path d="M-22-14h44l-6 12h-32z" fill="#ff8fb3"/>',
    '<rect x="-42" y="-112" width="84" height="112" rx="8" fill="#3c8f5e"/><path d="M-42-112h16V0h-16z" fill="#2a6b45"/><circle cx="10" cy="-58" r="27" fill="#fff"/><circle cx="-10" cy="-82" r="9" fill="#1b3026"/><circle cx="30" cy="-82" r="9" fill="#1b3026"/><ellipse cx="0" cy="-60" rx="7" ry="9" fill="#1b3026"/><ellipse cx="21" cy="-60" rx="7" ry="9" fill="#1b3026"/><circle cx="10" cy="-47" r="4" fill="#1b3026"/>',
    '<path d="M-44-88h72v62q0 26-26 26h-20q-26 0-26-26z" fill="#ff8a5c"/><path d="M28-74q32-2 26 24T28-26" fill="none" stroke="#ff8a5c" stroke-width="11"/><ellipse cx="-8" cy="-88" rx="36" ry="9" fill="#5a3418"/><path d="M-8-34q-22-16-14-26 8-8 14 4 6-12 14-4 8 10-14 26z" fill="#fff"/><path d="M-20-104q-7-9 0-18M4-104q-7-9 0-18" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/>',
    '<path d="M-54-96q30-14 54 4 24-18 54-4V-4Q24-16 0 0q-24-16-54-4z" fill="#fff"/><path d="M0-92V0" stroke="#b9c8c0" stroke-width="4"/><path d="M-42-78q18-6 32 2M-42-58q18-6 32 2M-42-38q18-6 32 2M42-78q-18-6-32 2M42-58q-18-6-32 2M42-38q-18-6-32 2" stroke="#5c86d6" stroke-width="5" fill="none"/><path d="M-54-4Q-24-16 0 0q24-16 54-4v9Q24-7 0 9-24-7-54 5z" fill="#d8453b"/>',
  ];
  U.gift = (g) => `<svg class="gf" viewBox="-70 -136 140 146" aria-hidden="true">${G[g]}</svg>`;
  const L = 'fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"';
  const H = [
    `<path d="M-46-190q-8-62 46-62t46 62q2 40 12 62-22 6-30-10M-46-190q-2 40-12 62 22 6 30-10M-44-196q34 2 54-30 10 24 34 28" ${L}/>`,
    `<path d="M-46-186q-10-66 46-66t46 66M-46-190q44-34 92 0" ${L}/><path d="M-52-196q-34-8-34 22 0 24 18 30M52-196q34-8 34 22 0 24-18 30" ${L.replace("#fff", "#ffe27a")}/>`,
    `<path d="M-46-184q-12-68 46-68t46 68M-44-200q20-22 44-22t44 22" ${L}/><path d="M-20-252q0-26 20-26t20 26" ${L}/>`,
  ];
  const B = [`<path d="M-34-130L-66 0H66L34-130M0-118V-60M-34-130l34 14 34-14" ${L}/>`, `<path d="M-32-128L-44-60-72 0H72L44-60 32-128M-44-60h88" ${L}/>`, `<path d="M-36-130L-58 0H58L36-130M-26-96h52V0M-26-96V0M-26-96l-8-34M26-96l8-34" ${L}/>`];
  U.person = (p) => `<svg class="pn" viewBox="-130 -286 260 296" aria-hidden="true"><g filter="url(#chalk)">${H[p]}<circle cy="-186" r="44" ${L}/><path d="M-15-192v1M15-192v1" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M-14-170q14 14 28 0" ${L}/>${B[p]}<path d="M-34-122l-42 56 26 12M34-122l42 56-26 12" ${L}/></g></svg>`;
  U.chalk = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="chalk" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5" result="d"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -3 2.600" result="m"/><feComposite in="d" in2="m" operator="in"/></filter></svg>';
})();
