/* YCT 4 (YCT标准教程 4), Lesson 9: 你是什么时候去的？ All content of the review page and the presentation. Source: book pages 43–47,
   the translations, test scripts and answers at the back of the book. For children of about 7 to 11. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  const PLACE = { 新学校: "trường mới", 医院: "bệnh viện", 动物园: "sở thú", 北京: "Bắc Kinh" }, TIME = { 去年: "năm ngoái", 上星期: "tuần trước", 昨天: "hôm qua" }, WAY = { 坐飞机: "bằng máy bay", 开车: "bằng ô tô" };
  window.PCA_UNIT = {
    meta: {
      id: "yct4-lesson9-first-flight", course: "YCT 4", lesson: "Bài 9", kit: "yct", digits: true,
      title: "你是什么时候去的？", titlePy: "Nǐ shì shénme shíhou qù de", titleVi: "Bạn đi lúc nào?", hero: "你是什么时候去的？", heroPy: "nǐ shì shén me shí hou qù de",
      line: "Lần đầu đi máy bay sang Trung Quốc! Bấm nút để bay từng tiếng một.",
      about: "Hỏi đã từng đi đâu chưa với 去过, nói đi lúc nào và đi bằng gì với 是……的, kể lần đầu tiên với 第一次 và hơi mệt với 有一点儿累. Trang làm theo chuyến bay đầu tiên: máy bay bay mười ba tiếng đến Bắc Kinh, ba tập hồ sơ nơi chốn, lúc nào, đi bằng gì để ghép câu, bài vè 坐飞机 và truyện gấu trúc con hỏi nhà mình ở đâu.",
      theme: "#0e6f7c", navLabel: "Ô cửa sổ máy bay", startLabel: "Lên máy bay", home: "../../index.html",
    },
    design: { concept: "a child's first plane trip, seen from the window seat", navigation: "round airplane windows, each opening on a part of the lesson", signature: "fly the plane hour by hour, thirteen hours from home to Beijing, and hear each hour counted in Chinese", fonts: ["Baloo 2", "LXGW WenKai GB", "Andika"], palette: ["#0e6f7c", "#083d47", "#e9f5f4", "#ffb547", "#e8573d"] },
    hero: { image: img("hero"), focus: "50% 40%" },
    flight: { hours: 13, from: "家", to: "北京", done: "到了！我们飞了十三个小时，有一点儿累，但是我们都很高兴。", doneVi: "Đến rồi! Chúng tớ bay mười ba tiếng, hơi mệt, nhưng ai cũng rất vui." },
    lexicon: {
      /* earlier lessons */ "候": "hòu", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "王": "Wáng", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "妈": "mā", "生": "shēng", "老": "lǎo", "师": "shī", "同": "tóng", "见": "jiàn", "语": "yǔ", "天": "tiān", "七": "qī", "几": "jǐ", "哪": "nǎ", "她": "tā", "十": "shí", "两": "liǎng", "百": "bǎi", "五": "wǔ", "六": "liù", "八": "bā", "今": "jīn", "新": "xīn", "些": "xiē", "好的": "hǎo de", "明": "míng", "点": "diǎn", "售货员": "shòu huò yuán", "一百": "yì bǎi", "女": "nǚ", "男": "nán", "中": "zhōng", "朋友": "péng you", "他": "tā", "饭": "fàn", "里": "li", "后": "hòu", "上": "shàng", "读": "dú", "唱": "chàng", "友": "yǒu", "朋": "péng", "医": "yī", "弟弟": "dì di", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "开": "kāi", "院": "yuàn", "雪": "xuě", "回": "huí", "四": "sì", "服务员": "fú wù yuán", "国": "guó", "火": "huǒ", "她们": "tā men", "九": "jiǔ", "今年": "jīn nián", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "妹妹": "mèi mei", "口": "kǒu", "事": "shì", "猫": "māo", "小猫": "xiǎo māo", "第一": "dì yī", "第二": "dì èr", "狗": "gǒu", "小狗": "xiǎo gǒu", "教": "jiào", "但": "dàn", "样": "yàng", "爸": "bà", "爷爷": "yé ye", "服": "fú", "鱼": "yú", "步": "bù", "跑": "pǎo", "几个": "jǐ gè", "动": "dòng", "最": "zuì", "没去": "méi qù", "儿": "ér", "乐": "lè", "十个": "shí gè", "孩": "hái", "大大的": "dà dà de", "张": "zhāng", "高高的": "gāo gāo de", "长长的": "cháng cháng de", "子": "zi", "瘦": "shòu", "级": "jí", "什": "shén", "么": "me", "我的": "wǒ de", "校": "xiào", "姐": "jiě", "兴": "xìng", "认": "rèn", "识": "shi", "练": "liàn", "故事": "gù shi", "三年": "sān nián", "讲": "jiǎng", "准": "zhǔn", "十二": "shí èr", "星": "xīng", "昨": "zuó", "期": "qī", "汉": "hàn", "园": "yuán", "胖": "pàng", "十一": "shí yī", "一点": "yì diǎn", "草": "cǎo", "爸妈": "bà mā", "河": "hé", "服务": "fú wù", "员": "yuán", "朵": "duo", "竹": "zhú", "熊": "xióng", "爸爸妈妈": "bà ba mā ma", "三个": "sān gè", "动物": "dòng wù", "程": "chéng", "物": "wù", "场": "chǎng", "拍": "pāi", "美": "měi", "货": "huò", "售": "shòu", "象": "xiàng", "强": "qiáng", "城": "chéng", "公": "gōng", "烤": "kǎo", "汽车": "qì chē", "定": "dìng", "标准": "biāo zhǔn", "连": "lián", "剧": "jù", "芳": "fāng", "第三": "dì sān", "丽": "lì", "爬长城": "pá Cháng chéng", "妹": "mèi", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "伟强": "Wěi qiáng", "伟": "wěi", "乌": "wū", "龟": "guī", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "弟": "dì", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "鸭": "yā", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "怎": "zěn", "骆驼": "luò tuo", "去了": "qù le", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "丑": "chǒu",
      "你": "nǐ", "我": "wǒ", "我们": "wǒ men", "你们": "nǐ men", "是": "shì", "什么": "shén me", "时候": "shí hou", "什么时候": "shén me shí hou", "去": "qù", "的": "de", "去年": "qù nián", "年": "nián", "月": "yuè", "坐": "zuò", "飞机": "fēi jī", "飞": "fēi", "机": "jī", "累": "lèi", "次": "cì", "第": "dì", "第一次": "dì yī cì", "第二次": "dì èr cì", "第三次": "dì sān cì", "几次": "jǐ cì", "一次": "yí cì", "三次": "sān cì", "大飞机": "dà fēi jī", "很累": "hěn lèi",
      "过": "guo", "去过": "qù guo", "没去过": "méi qù guo", "没": "méi", "中国": "zhōng guó", "中国人": "zhōng guó rén", "吗": "ma", "呢": "ne", "和": "hé", "爸爸": "bà ba", "妈妈": "mā ma", "了": "le", "那": "nà", "那是": "nà shì", "很": "hěn", "远": "yuǎn", "飞了": "fēi le", "十三": "shí sān", "个": "ge", "小时": "xiǎo shí", "十三个小时": "shí sān ge xiǎo shí", "十个小时": "shí ge xiǎo shí", "三个小时": "sān ge xiǎo shí", "一个小时": "yí ge xiǎo shí", "有": "yǒu", "一点儿": "yì diǎn r", "有一点儿": "yǒu yì diǎn r", "但是": "dàn shì", "都": "dōu", "高兴": "gāo xìng", "很高兴": "hěn gāo xìng",
      "男孩": "nán hái", "女孩": "nǚ hái", "他们": "tā men", "怎么": "zěn me", "北京": "běi jīng", "公共汽车": "gōng gòng qì chē", "新学校": "xīn xué xiào", "学校": "xué xiào", "医院": "yī yuàn", "动物园": "dòng wù yuán", "上星期": "shàng xīng qī", "星期": "xīng qī", "昨天": "zuó tiān", "开车": "kāi chē", "车": "chē",
      "一": "yī", "二": "èr", "一个": "yí ge", "两个": "liǎng ge", "三": "sān", "一二三": "yī èr sān", "三二一": "sān èr yī", "坐上": "zuò shang", "哪里": "nǎ li", "飞到": "fēi dào", "飞到中国去": "fēi dào zhōng guó qu", "飞到北京去": "fēi dào běi jīng qu", "大": "dà", "人口": "rén kǒu", "多": "duō", "黄河": "huáng hé", "黄": "huáng", "长江": "cháng jiāng", "长": "cháng", "高山": "gāo shān", "草原": "cǎo yuán", "真": "zhēn", "美丽": "měi lì", "爬": "pá", "长城": "cháng chéng", "吃": "chī", "烤鸭": "kǎo yā", "故宫": "gù gōng", "听": "tīng", "京剧": "jīng jù", "一定": "yí dìng", "学会": "xué huì", "说": "shuō", "汉语": "hàn yǔ",
      "家": "jiā", "在": "zài", "哪儿": "nǎ r", "哥哥": "gē ge", "回家": "huí jiā", "太": "tài", "小": "xiǎo", "太小": "tài xiǎo", "会": "huì", "什么样": "shén me yàng", "那里": "nà li", "大大": "dà dà", "广场": "guǎng chǎng", "长长": "cháng cháng", "墙": "qiáng", "高高": "gāo gāo", "山": "shān", "竹子": "zhú zi", "最好": "zuì hǎo", "熊猫": "xióng māo", "熊猫宝宝": "xióng māo bǎo bao", "熊猫妈妈": "xióng māo mā ma",
      "坐飞机": "zuò fēi jī", "到": "dào", "要": "yào", "不到": "bú dào", "今天": "jīn tiān", "不": "bù", "不去": "bú qù", "跑步": "pǎo bù", "饿": "è", "热": "rè", "个子": "gè zi", "比": "bǐ", "高": "gāo", "高了": "gāo le", "胖了": "pàng le", "瘦了": "shòu le", "很多": "hěn duō", "做": "zuò", "饺子": "jiǎo zi", "好吃": "hǎo chī",
      "认识": "rèn shi", "八月": "bā yuè", "一些": "yì xiē", "年级": "nián jí", "三年级": "sān nián jí", "一百多": "yì bǎi duō", "学生": "xué sheng", "学": "xué", "药": "yào", "吃药": "chī yào", "中午": "zhōng wǔ", "医生": "yī shēng", "一天": "yì tiān", "饭后": "fàn hòu", "再": "zài", "再说": "zài shuō", "到了": "dào le", "火车": "huǒ chē", "人": "rén", "拍一拍": "pāi yi pāi", "连一连": "lián yi lián", "说一说": "shuō yi shuō", "读一读": "dú yi dú", "唱一唱": "chàng yi chàng", "讲故事": "jiǎng gù shi", "练一练": "liàn yi liàn", "同学们": "tóng xué men", "再见": "zài jiàn", "去哪儿": "qù nǎ r",
    },
    cast: {
      nvhai: { zh: "女孩", vi: "Bạn gái", voice: "zh-CN-XiaoyiNeural" },
      nanhai: { zh: "男孩", vi: "Bạn trai", voice: "zh-CN-YunxiaNeural" },
      bao: { zh: "熊猫宝宝", vi: "Gấu trúc con", voice: "zh-CN-XiaoyiNeural" },
      mama: { zh: "熊猫妈妈", vi: "Gấu trúc mẹ", voice: "zh-CN-XiaoxiaoNeural" },
    },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "你去过中国吗", tone: "nǐ qù guo zhōng guó ma", title: "Bạn đã đến Trung Quốc chưa?", say: "我是去年8月去的。", place: "Hai bạn đứng trước tấm bản đồ thế giới. Bạn trai chỉ vào Trung Quốc.", image: img("scene-1"), book: "Sách trang 43 và 44",
        dialogue: [["nvhai", "你去过中国吗？", "Bạn đã đến Trung Quốc bao giờ chưa?"], ["nanhai", "去过，你呢？", "Đến rồi, còn bạn?"], ["nvhai", "我没去过。你是什么时候去的？", "Tớ chưa đến bao giờ. Bạn đi lúc nào?"], ["nanhai", "我是去年8月去的。", "Tớ đi vào tháng 8 năm ngoái."]],
        words: [
          w("时候", "shíhou", "danh từ", "lúc, khi", "time", "thời hậu", "w-shihou", [["什么时候", "lúc nào"]], "Tiếng 候 đọc nhẹ."),
          w("去年", "qùnián", "danh từ", "năm ngoái", "last year", "khứ niên", "w-qunian", [["去年8月", "tháng 8 năm ngoái"]]),
        ],
        grammar: [
          { title: "是……的: đi lúc nào", formula: ["我", "是", "去年8月", "去的"], image: img("w-qunian"), vi: "Việc đã xong rồi, muốn nói nó xảy ra lúc nào thì đặt thời gian giữa 是 và việc làm, cuối câu thêm 的.",
            arrows: [{ from: "我去年8月去。", to: "我是去年8月去的。", why: "Việc đã xong: kẹp thời gian giữa 是 và 的.", fix: true }, { from: "我是去年8月去。", to: "我是去年8月去的。", why: "Có 是 thì cuối câu phải có 的.", fix: true }, { from: "我是去年8月去的。", to: "你是什么时候去的？", why: "Hỏi lúc nào: thay thời gian bằng 什么时候." }],
            ex: [["我是昨天去的。", "Tớ đi hôm qua."]], build: [["你", "bạn"], ["是", "là"], ["什么时候", "lúc nào"], ["去的？", "đi"]], buildVi: "Bạn đi lúc nào?" },
          { title: "去过, 没去过: đã từng hay chưa", formula: ["你", "去过", "中国", "吗"], image: img("scene-1"), vi: "过 đứng sau việc làm để nói mình đã từng làm việc đó. Chưa từng thì nói 没……过.",
            arrows: [{ from: "我不去过。", to: "我没去过。", why: "Chưa từng thì dùng 没, không dùng 不.", fix: true }, { from: "你去过中国吗？", to: "去过，你呢？", why: "Trả lời ngắn: 去过 hoặc 没去过." }],
            ex: [["我去过北京。", "Tớ đã từng đến Bắc Kinh."]], build: [["你", "bạn"], ["去过", "đã từng đến"], ["中国", "Trung Quốc"], ["吗？", "chưa"]], buildVi: "Bạn đã từng đến Trung Quốc chưa?" },
        ],
        strokes: ["去", "年"],
      },
      {
        id: "2", time: "读一读 2", zh: "我第一次坐飞机", tone: "wǒ dì yī cì zuò fēi jī", title: "Lần đầu đi máy bay", say: "我们是坐飞机去的。", place: "Bạn trai nhìn qua ô cửa sổ máy bay. Bên dưới là Vạn Lý Trường Thành!", image: img("scene-2"), book: "Sách trang 43 và 44", letter: "Đọc bài bạn trai kể. Chạm vào từng câu để nghe.",
        dialogue: [["nanhai", "去年，我和爸爸妈妈去了中国。", "Năm ngoái, tớ và bố mẹ đã đi Trung Quốc."], ["nanhai", "我们是坐飞机去的，那是我第一次坐飞机。", "Chúng tớ đi bằng máy bay, đó là lần đầu tiên tớ đi máy bay."], ["nanhai", "中国很远，我们飞了十三个小时，有一点儿累，但是我们都很高兴。", "Trung Quốc rất xa, chúng tớ bay mười ba tiếng, hơi mệt, nhưng ai cũng rất vui."]],
        words: [
          w("飞机", "fēijī", "danh từ", "máy bay", "plane", "phi cơ", "w-feiji", [["坐飞机", "đi máy bay"], ["大飞机", "máy bay to"]]),
          w("累", "lèi", "tính từ", "mệt", "tired", "lụy", "w-lei", [["很累", "rất mệt"]]),
          w("次", "cì", "lượng từ", "lần", "time (one time)", "thứ", "w-ci", [["第一次", "lần đầu tiên"], ["几次", "mấy lần"]]),
        ],
        grammar: [
          { title: "是……的: đi bằng gì", formula: ["我们", "是", "坐飞机", "去的"], image: img("w-feiji"), vi: "Cũng là 是……的, nhưng ở giữa là cách đi: 坐飞机, 坐公共汽车, 开车.",
            arrows: [{ from: "我们是坐飞机去。", to: "我们是坐飞机去的。", why: "Đừng quên 的 ở cuối câu.", fix: true }, { from: "我们坐飞机是去的。", to: "我们是坐飞机去的。", why: "是 đứng trước cách đi.", fix: true }, { from: "你是怎么去的？", to: "我是坐公共汽车去的。", why: "Hỏi 怎么 thì trả lời cách đi." }],
            ex: [["他们是怎么去中国的？", "Họ đi Trung Quốc bằng gì?"]], build: [["我们", "chúng tớ"], ["是", "là"], ["坐飞机", "đi máy bay"], ["去的。", "đi"]], buildVi: "Chúng tớ đi bằng máy bay." },
          { title: "第一次 và 有一点儿累", formula: ["那是", "我", "第一次", "坐飞机"], image: img("w-ci"), vi: "Lần thứ mấy thì thêm 第 trước số: 第一次, 第二次. Hơi mệt thì nói 有一点儿累.",
            arrows: [{ from: "那是我一次坐飞机。", to: "那是我第一次坐飞机。", why: "Lần đầu tiên là 第一次.", fix: true }, { from: "我很累。", to: "我有一点儿累。", why: "有一点儿: hơi, một chút thôi." }],
            ex: [["我第一次坐飞机。", "Tớ đi máy bay lần đầu tiên."]], build: [["那是", "đó là"], ["我", "tớ"], ["第一次", "lần đầu tiên"], ["坐飞机。", "đi máy bay"]], buildVi: "Đó là lần đầu tiên tớ đi máy bay." },
        ],
        strokes: ["飞", "机"],
      },
      {
        id: "3", time: "连一连", zh: "我是坐飞机去的", tone: "wǒ shì zuò fēi jī qù de", title: "Nối câu và ghép câu", say: "你是怎么去的？", place: "Ba tập hồ sơ trên bàn: nơi chốn, lúc nào, đi bằng gì. Lấy mỗi tập một thẻ để ghép câu.", image: img("scene-3"), book: "Sách trang 43 và 45", words: [], grammar: [], strokes: ["次", "累"],
        match: { zh: "连一连", vi: "Nối câu hỏi với câu trả lời", note: "Đọc câu hỏi, chọn câu trả lời A, B hay C.", bank: [["A", null, "我是去年8月去的。", "Tớ đi vào tháng 8 năm ngoái."], ["B", null, "有一点儿累。", "Hơi mệt."], ["C", null, "我是坐公共汽车去的。", "Tớ đi bằng xe buýt."]],
          items: [{ kind: "pick", lines: [["", "你是怎么去的？"]], a: "C", vi: "Bạn đi bằng gì?", why: "Hỏi 怎么 thì nói cách đi." }, { kind: "pick", lines: [["", "你是什么时候去北京的？"]], a: "A", vi: "Bạn đi Bắc Kinh lúc nào?", why: "Hỏi 什么时候 thì nói thời gian." }, { kind: "pick", lines: [["", "坐飞机去中国累吗？"]], a: "B", vi: "Đi máy bay sang Trung Quốc có mệt không?", why: "Hỏi 累吗 thì nói có mệt hay không." }] },
        maker: { zh: "说一说", vi: "Mỗi tập hồ sơ lấy một thẻ", note: "Chọn nơi chốn, lúc nào và đi bằng gì, rồi đọc câu của mình như ví dụ trong sách.",
          rows: [{ vi: "Nơi chốn", opts: [["北京", "北京", "Bắc Kinh", img("p-beijing")], ["动物园", "动物园", "sở thú", img("p-zoo")], ["医院", "医院", "bệnh viện", img("p-hospital")], ["新学校", "新学校", "trường mới", img("p-school")]] }, { vi: "Lúc nào", opts: [["去年", "去年", "năm ngoái"], ["上星期", "上星期", "tuần trước"], ["昨天", "昨天", "hôm qua"]] }, { vi: "Đi bằng gì", opts: [["坐飞机", "坐飞机", "máy bay", img("p-plane")], ["开车", "开车", "ô tô", img("p-car")]] }],
          out: ([p, t, m]) => [`我去过${p}，我是${t}去的，我是${m}去的。`, `Tớ đã từng đến ${PLACE[p]}, tớ đi ${TIME[t]}, tớ đi ${WAY[m]}.`] },
        game: { zh: "拍一拍", vi: "Trò chơi chạm thẻ", image: img("game-touch"), how: ["Dán các thẻ từ 飞机, 累, 时候, 去年, 次 lên bảng.", "Thầy cô đọc một từ, hai bạn chạy lên chạm thẻ thật nhanh.", "Ai chạm trước và đọc to từ đó thì được một điểm cho đội."], say: [["飞机", "máy bay"], ["累", "mệt"], ["时候", "lúc, khi"], ["去年", "năm ngoái"], ["次", "lần"]] },
      },
      {
        id: "4", time: "唱一唱", zh: "我们的家在哪儿", tone: "wǒ men de jiā zài nǎ r", title: "Bài vè và truyện gấu trúc", say: "我们的家在中国。", place: "Gấu trúc con nhớ anh trai đã bay về nhà. Nhà của gấu trúc ở đâu nhỉ?", image: img("scene-4"), book: "Sách trang 45 và 46", words: [], grammar: [], strokes: ["家"],
        song: { zh: "坐飞机", vi: "Bài vè: Đi máy bay", image: img("song-plane"), act: "Dang hai tay làm cánh máy bay, đến 爬长城 thì làm động tác leo.", note: "Đọc theo nhịp vỗ tay. Nửa lớp đọc đoạn bố, nửa lớp đọc đoạn mẹ.",
          lines: [["一二三，三二一，我和爸爸坐飞机。", "Một hai ba, ba hai một, tớ và bố đi máy bay.", "Vỗ tay"], ["坐上飞机去哪里？我们飞到中国去。", "Lên máy bay đi đâu? Chúng tớ bay đến Trung Quốc.", "Dang tay"], ["中国大，人口多。", "Trung Quốc rộng, đông người.", ""], ["黄河黄，长江长。", "Hoàng Hà vàng, Trường Giang dài.", ""], ["高山草原真美丽！", "Núi cao đồng cỏ đẹp thật!", ""], ["一二三，三二一，我和妈妈坐飞机。", "Một hai ba, ba hai một, tớ và mẹ đi máy bay.", "Vỗ tay"], ["坐上飞机去哪里？我们飞到北京去。", "Lên máy bay đi đâu? Chúng tớ bay đến Bắc Kinh.", "Dang tay"], ["爬长城，吃烤鸭，", "Leo Trường Thành, ăn vịt quay,", "Làm động tác leo"], ["去故宫，听京剧。", "đi Cố Cung, nghe Kinh kịch.", ""], ["一定学会说汉语。", "Nhất định học nói được tiếng Trung.", ""]] },
        story: { zh: "我们的家在哪儿？", vi: "Nhà mình ở đâu?", note: "Đọc truyện rồi đóng vai gấu trúc con và gấu trúc mẹ.", ask: "Kể cho bạn ngồi cạnh nghe một ước mơ của em.",
          pics: [{ image: img("story-1"), vi: "Gấu trúc con nhớ anh", lines: [["bao", "妈妈，哥哥去年坐飞机回家了，我什么时候回家？", "Mẹ ơi, năm ngoái anh đã đi máy bay về nhà rồi, bao giờ con về nhà?"], ["mama", "你太小，坐飞机回家会很累的。", "Con còn bé quá, đi máy bay về nhà sẽ mệt lắm."]] },
            { image: img("story-2"), vi: "Nhà có xa không?", lines: [["bao", "我们的家很远吗？我们的家在哪儿？", "Nhà mình có xa không? Nhà mình ở đâu?"], ["mama", "我们的家在中国。", "Nhà mình ở Trung Quốc."]] },
            { image: img("story-3"), vi: "Nhà trông thế nào?", lines: [["bao", "我们的家什么样？", "Nhà mình trông thế nào?"], ["mama", "那里有大大的广场、长长的墙和高高的山。", "Ở đó có quảng trường thật rộng, bức tường thật dài và núi thật cao."]] },
            { image: img("story-4"), vi: "Có tre không?", lines: [["bao", "有竹子吗？", "Có tre không ạ?"], ["mama", "有，那里有最好的竹子！", "Có chứ, ở đó có tre ngon nhất!"]] }] },
      },
      {
        id: "5", time: "练一练", zh: "坐飞机有一点儿累", tone: "zuò fēi jī yǒu yì diǎn r lèi", title: "Làm bài trong sách", say: "坐飞机有一点儿累。", place: "Máy bay sắp hạ cánh. Làm nhanh bài kiểm tra trong sách nhé.", image: img("scene-5"), book: "Sách trang 47", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi chọn câu đúng. Câu 5 đến 8: nhìn hình rồi chọn câu hợp với hình.",
          items: [
            { kind: "abc", lines: [["", "坐飞机到北京要10个小时。"]], opts: ["不到10个小时", "12个小时", "10个小时"], a: "C", vi: "Đi máy bay đến Bắc Kinh mất 10 tiếng.", why: "要10个小时: mất 10 tiếng." },
            { kind: "abc", lines: [["", "我今天有一点儿累，不去跑步了。"]], opts: ["有一点儿累", "有一点儿饿", "有一点儿热"], a: "A", vi: "Hôm nay tớ hơi mệt, không đi chạy bộ nữa.", why: "有一点儿累: hơi mệt." },
            { kind: "abc", lines: [["", "我的个子比去年高了很多。"]], opts: ["胖了很多", "高了很多", "瘦了很多"], a: "B", vi: "Tớ cao hơn năm ngoái nhiều.", why: "高了很多: cao lên nhiều." },
            { kind: "abc", lines: [["", "我第一次做饺子，好吃吗？"]], opts: ["第二次", "第一次", "第三次"], a: "B", vi: "Tớ làm sủi cảo lần đầu tiên, có ngon không?", why: "第一次: lần đầu tiên." },
            { kind: "abc", read: true, image: img("test-5"), lines: [], opts: ["我们都很高兴。", "你们是什么时候认识的？", "我们是去年八月在中国认识的。"], a: "A", vi: "Chúng tớ đều rất vui.", why: "Ba bạn đang cười rất tươi." },
            { kind: "abc", read: true, image: img("test-6"), lines: [], opts: ["比去年多一些。", "坐飞机有一点儿累。", "三年级有一百多个学生学汉语。"], a: "B", vi: "Đi máy bay hơi mệt.", why: "Bạn ấy đang dụi mắt, trông mệt." },
            { kind: "abc", read: true, image: img("test-7"), lines: [], opts: ["什么时候吃药？", "中午要吃药吗？", "医生说，一天吃三次，饭后吃。"], a: "A", vi: "Lúc nào uống thuốc?", why: "Bạn ấy giơ chiếc đồng hồ: hỏi lúc nào." },
            { kind: "abc", read: true, image: img("test-8"), lines: [], opts: ["你是什么时候去北京的？", "你说什么？你再说一次。", "我和爸爸妈妈坐飞机去中国。"], a: "C", vi: "Tớ và bố mẹ đi máy bay sang Trung Quốc.", why: "Hình là một chiếc máy bay." },
          ] },
        tricky: [["f", "fēi", "Môi dưới chạm răng trên, giọng cao và bằng.", "飞"], ["l", "lèi", "Giọng đi xuống thật mạnh, như khi rất mệt.", "累"], ["c", "cì", "Bật hơi mạnh qua kẽ răng, giọng đi xuống.", "次"], ["sh", "shí", "Uốn lưỡi, giọng đi lên. Đừng đọc thành “sí”.", "时"]],
      },
    ],
    walk: { intro: "Bay qua sáu đám mây. Nói đúng câu thì máy bay bay tiếp.", got: "Bay tiếp nào!", all: "Hạ cánh ở Bắc Kinh rồi!", some: "Bạn đã qua {n} đám mây. Bay thêm một vòng cho đủ sáu đám mây nhé.",
      stops: [
        { time: "1", vi: "Hỏi bạn đã từng đến Trung Quốc chưa.", a: "你去过中国吗？", o: ["你去中国吗？", "你是中国人吗？"] }, { time: "2", vi: "Bạn chưa từng đến.", a: "我没去过。", o: ["我不去过。", "我去过。"] }, { time: "3", vi: "Hỏi bạn ấy đi lúc nào.", a: "你是什么时候去的？", o: ["你是怎么去的？", "你什么时候去？"] },
        { time: "4", vi: "Bạn đi vào tháng 8 năm ngoái.", a: "我是去年8月去的。", o: ["我是去年8月去。", "我去年8月是去的。"] }, { time: "5", vi: "Cả nhà đi bằng máy bay.", a: "我们是坐飞机去的。", o: ["我们坐飞机是去的。", "我们是开车去的。"] }, { time: "6", vi: "Đó là lần đầu tiên bạn đi máy bay.", a: "那是我第一次坐飞机。", o: ["那是我一次坐飞机。", "那是我第三次坐飞机。"] },
      ] },
    cando: [["Hỏi đã từng đi đâu chưa", "你去过中国吗？"], ["Nói mình chưa từng đi", "我没去过。"], ["Hỏi và nói đi lúc nào", "我是去年8月去的。"], ["Nói đi bằng gì", "我们是坐飞机去的。"], ["Kể lần đầu tiên", "那是我第一次坐飞机。"]],
    questions: [
      mc("1", "Bạn trai đến Trung Quốc lúc nào?", "去年8月", ["今年8月", "去年4月"], "我是去年8月去的。"), mc("1", "Bạn gái đã đến Trung Quốc chưa?", "没去过", ["去过", "去过三次"], "我没去过。"), or("1", "Xếp câu: Tớ đi vào tháng 8 năm ngoái.", ["我", "是", "去年8月", "去的。"]), li("1", "时候", "时候", ["去年", "飞机"]), tn("1", "去年", "qùnián", ["qúnián", "qǔnián"]),
      mc("2", "Cả nhà bạn trai đi Trung Quốc bằng gì?", "坐飞机", ["坐公共汽车", "开车"], "我们是坐飞机去的。"), mc("2", "Họ bay bao lâu?", "十三个小时", ["十个小时", "三个小时"]), tf("2", "Đó là lần đầu tiên bạn trai đi máy bay.", "Đúng", "那是我第一次坐飞机。"), li("2", "累", "累", ["次", "飞"]), or("2", "Xếp câu: Chúng tớ đi bằng máy bay.", ["我们", "是", "坐飞机", "去的。"]), tn("2", "飞机", "fēijī", ["fèijī", "fēijí"]),
      mc("3", "你是怎么去的？ Chọn câu trả lời.", "我是坐公共汽车去的。", ["我是去年8月去的。", "有一点儿累。"]), mc("3", "坐飞机去中国累吗？ Chọn câu trả lời.", "有一点儿累。", ["我是坐飞机去的。", "去过。"]), mc("3", "“Tuần trước” là từ nào?", "上星期", ["昨天", "去年"]), li("3", "动物园", "动物园", ["医院", "北京"]), tf("3", "Trong câu 我是昨天去的, 昨天 nói về lúc đi.", "Đúng"),
      mc("4", "Gấu trúc con hỏi mẹ điều gì đầu tiên?", "我什么时候回家？", ["我们的家在哪儿？", "有竹子吗？"]), mc("4", "Nhà của gấu trúc ở đâu?", "在中国", ["在北京动物园", "在飞机上"], "我们的家在中国。"), tf("4", "Mẹ nói ở đó không có tre.", "Sai", "有，那里有最好的竹子！"), li("4", "长城", "长城", ["长江", "广场"]), mc("4", "Bài vè: bay đến Bắc Kinh rồi làm gì?", "爬长城", ["坐火车", "去医院"]),
      mc("5", "Câu nào hợp với hình chiếc máy bay?", "我和爸爸妈妈坐飞机去中国。", ["你说什么？你再说一次。", "中午要吃药吗？"]), li("5", "第一次", "第一次", ["第二次", "第三次"]), mc("5", "有一点儿累 nghĩa là gì?", "hơi mệt", ["rất đói", "hơi nóng"]), tf("5", "10个小时 đọc là 十个小时.", "Đúng"),
    ],
    extraSay: [...["一", "两", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二", "十三"].map((n) => `飞了${n}个小时。`)],
  };
})();
