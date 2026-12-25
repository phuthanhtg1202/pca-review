/* YCT 4 (YCT标准教程 4), Lesson 1: 我们有一百零八个学生。 with the book's Warm-up. All content of the review page and the presentation.
   Source: book pages 1–7 (Warm-up 1–2, Lesson 1 3–7), the vocabulary list, the translations, the test script and answers at the back of the book.
   For children of about 8 to 11. The unit's own games: play.js. The Warm-up's sample answers and the order of its match are written for this page. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct4-lesson1-hundred", course: "YCT 4", lesson: "Bài 1", kit: "yct", digits: true,
      title: "我们有一百零八个学生。", titlePy: "Wǒmen yǒu yì bǎi líng bā ge xuésheng", titleVi: "Trường tớ có 108 học sinh.", hero: "我们有一百零八个学生。", heroPy: "wǒ men yǒu yì bǎi líng bā ge xué sheng",
      line: "Bảng đếm của trường đang chỉ bao nhiêu? Lăn các bánh số rồi nghe đọc bằng tiếng Trung.",
      about: "Khởi động với 16 hình và ô chữ của YCT 3, rồi đọc số có 百, 千 và 零 như 一百零八, nói hơn một số với 多, nói điều mình muốn mua với 想 và 还想, hỏi giá máy tính, điện thoại. Trang làm theo bảng đếm học sinh của trường: lăn bánh số, đếm theo chục và trăm, làm thẻ giá và đọc vè 一百有两个零.",
      theme: "#7b2d8e", navLabel: "Thẻ giá", startLabel: "Đếm học sinh", home: "../../index.html",
    },
    design: { concept: "the school's student counter and a class shop of price tags", navigation: "price tags hanging on a string", signature: "roll the four number wheels and the number is read out in Chinese, with 零 where it belongs", fonts: ["Baloo 2", "LXGW WenKai GB", "Andika"], palette: ["#7b2d8e", "#3b1650", "#f4eefa", "#ffc93c", "#ff8a3d"] },
    hero: { image: img("hero"), focus: "50% 35%" },
    /* Warm-up 1, book page 1: the sixteen pictures, each a word from YCT 3 */
    warm: [["游泳", "bơi", "warm-swim"], ["面条", "mì sợi", "warm-noodles"], ["太阳", "mặt trời", "warm-sun"], ["做作业", "làm bài tập", "warm-homework"], ["西瓜", "dưa hấu", "warm-watermelon"], ["老虎", "con hổ", "warm-tiger"], ["唱歌", "hát", "warm-sing"], ["鞋", "giày", "warm-shoes"],
      ["衣服", "quần áo", "warm-clothes"], ["蛋糕", "bánh kem", "warm-cake"], ["跑步", "chạy bộ", "warm-run"], ["鸡蛋", "trứng gà", "warm-egg"], ["踢足球", "đá bóng", "warm-football"], ["下雪", "tuyết rơi", "warm-snow"], ["礼物", "quà", "warm-gift"], ["饺子", "sủi cảo", "warm-dumplings"]],
    /* Warm-up 3, book page 2: the word search, rows as printed with the book's pinyin, and the words to find (the book lists them in English) */
    search: {
      grid: [["笑", "xiào"], ["熊", "xióng"], ["鸡", "jī"], ["蛋", "dàn"], ["打", "dǎ"], ["自", "zì"], ["己", "jǐ"], ["做", "zuò"], ["小", "xiǎo"], ["猫", "māo"], ["它", "tā"], ["糕", "gāo"], ["篮", "lán"], ["第", "dì"], ["找", "zhǎo"], ["作", "zuò"],
        ["狗", "gǒu"], ["喂", "wèi"], ["踢", "tī"], ["足", "zú"], ["球", "qiú"], ["一", "yī"], ["起", "qǐ"], ["业", "yè"], ["别", "bié"], ["出", "chū"], ["去", "qù"], ["最", "zuì"], ["些", "xiē"], ["这", "zhè"], ["穿", "chuān"], ["鞋", "xié"],
        ["哭", "kū"], ["跑", "pǎo"], ["得", "de"], ["快", "kuài"], ["乐", "lè"], ["明", "míng"], ["衣", "yī"], ["给", "gěi"], ["送", "sòng"], ["步", "bù"], ["但", "dàn"], ["是", "shì"], ["每", "měi"], ["天", "tiān"], ["服", "fú"], ["能", "néng"]],
      cols: 8,
      words: [["但是", "nhưng"], ["蛋糕", "bánh kem"], ["做作业", "làm bài tập"], ["自己", "tự mình"], ["别哭", "đừng khóc"], ["出去", "đi ra ngoài"], ["鸡蛋", "trứng gà"], ["每天", "mỗi ngày"], ["第一", "thứ nhất"], ["小猫", "mèo con"], ["快乐", "vui vẻ"],
        ["跑步", "chạy bộ"], ["熊猫", "gấu trúc"], ["打篮球", "chơi bóng rổ"], ["小狗", "chó con"], ["踢足球", "đá bóng"], ["穿鞋", "đi giày"], ["跑得快", "chạy nhanh"], ["穿衣服", "mặc quần áo"], ["明天", "ngày mai"], ["最快", "nhanh nhất"], ["一起", "cùng nhau"]],
    },
    /* the student counter on the landing and in Lesson 1: the numbers of the book to set */
    counter: [[108, "我们有一百零八个学生。", "Trường Mary"], [1800, "我们学校有一千八百多个学生。", "Trường Minh Minh"], [1200, "电脑和手机要一千二百块。", "Máy tính và điện thoại"], [20, "我有二十块。", "Tiền của Minh Minh"], [1000, "一千有三个零。", "Bài vè"], [100, "一百有两个零。", "Bài vè"]],
    /* Let's count and say, book page 5: the given numbers stay, the blanks are for the class */
    count: [{ zh: "手机", vi: "Điện thoại", pic: "w-shouji", step: 10, show: [10, 30, 100] }, { zh: "电脑", vi: "Máy tính", pic: "w-diannao", step: 100, show: [100, 700, 1000] }],
    lexicon: {
      /* earlier lessons */ "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "我": "wǒ", "大": "dà", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "同": "tóng", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "天": "tiān", "很": "hěn", "七": "qī", "一": "yī", "几": "jǐ", "妈妈": "mā ma", "的": "de", "哪": "nǎ", "她": "tā", "吗": "ma", "十": "shí", "一个": "yí ge", "个": "ge", "没": "méi", "二": "èr", "两": "liǎng", "书": "shū", "三": "sān", "五": "wǔ", "六": "liù", "八": "bā", "喜欢": "xǐ huan", "去": "qù", "哪儿": "nǎ r", "机": "jī", "明": "míng", "看": "kàn", "点": "diǎn", "在": "zài", "电": "diàn", "售货员": "shòu huò yuán", "分": "fēn", "一百块": "yì bǎi kuài", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "和": "hé", "爸爸": "bà ba", "呢": "ne", "星期": "xīng qī", "做": "zuò", "它": "tā", "上": "shàng", "医生": "yī shēng", "读": "dú", "唱": "chàng", "歌": "gē", "友": "yǒu", "朋": "péng", "弟弟": "dì di", "说": "shuō", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "知": "zhī", "日": "rì", "下": "xià", "了": "le", "雪": "xuě", "热": "rè", "打": "dǎ", "四": "sì", "月": "yuè", "服务员": "fú wù yuán", "四十": "sì shí", "年": "nián", "写": "xiě", "汉语": "Hàn yǔ", "她们": "tā men", "一本": "yì běn", "九": "jiǔ", "哥哥": "gē ge", "妹妹": "mèi mei", "说一说": "shuō yi shuō", "现在": "xiàn zài", "游": "yóu", "教": "jiào", "面": "miàn", "礼": "lǐ", "爸": "bà", "泳": "yǒng", "身": "shēn", "条": "tiáo", "鱼": "yú", "运动": "yùn dòng", "几个": "jǐ ge", "动": "dòng", "跑得": "pǎo de", "找到": "zhǎo dào", "很快": "hěn kuài", "儿": "ér", "多了": "duō le", "跳": "tiào", "舞": "wǔ", "几年": "jǐ nián", "张": "zhāng", "找找": "zhǎo zhao", "太多": "tài duō", "子": "zi", "级": "jí", "什": "shén", "么": "me", "我的": "wǒ de", "你的": "nǐ de", "校": "xiào", "到了": "dào le", "练": "liàn", "准": "zhǔn", "星": "xīng", "现": "xiàn", "两点": "liǎng diǎn", "喜": "xǐ", "欢": "huān", "期": "qī", "汉": "hàn", "关": "guān", "太好了": "tài hǎo le", "奶": "nǎi", "一点": "yì diǎn", "关系": "guān xì", "八个": "bā ge", "帮我": "bāng wǒ", "得很快": "de hěn kuài", "瓜": "guā", "程": "chéng", "物": "wù", "道": "dào", "虎": "hǔ", "签": "qiān", "标准": "biāo zhǔn", "怎么了": "zěn me le", "丽": "lì", "十分": "shí fēn", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "怎": "zěn", "骆驼": "luò tuo", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "我看看": "wǒ kàn kan", "好了": "hǎo le", "零五": "líng wǔ", "西": "xī", "做什么": "zuò shén me",
      "我们有一百零八个学生": "wǒ men yǒu yì bǎi líng bā ge xué sheng", "学生": "xué sheng", "学校": "xué xiào", "我们学校": "wǒ men xué xiào", "你们": "nǐ men", "你们学校": "nǐ men xué xiào", "有": "yǒu", "多少": "duō shao", "多少个": "duō shao ge", "多少钱": "duō shao qián",
      "百": "bǎi", "千": "qiān", "零": "líng", "少": "shǎo", "多": "duō", "太": "tài", "太少了": "tài shǎo le", "太多了": "tài duō le", "一百": "yì bǎi", "二百": "èr bǎi", "三百": "sān bǎi", "四百": "sì bǎi", "五百": "wǔ bǎi", "六百": "liù bǎi", "七百": "qī bǎi", "八百": "bā bǎi", "九百": "jiǔ bǎi",
      "一千": "yì qiān", "两千": "liǎng qiān", "三千": "sān qiān", "四千": "sì qiān", "五千": "wǔ qiān", "六千": "liù qiān", "七千": "qī qiān", "八千": "bā qiān", "九千": "jiǔ qiān", "一十": "yī shí",
      "一百零八": "yì bǎi líng bā", "一千零八": "yì qiān líng bā", "一百八十": "yì bǎi bā shí", "一百二十": "yì bǎi èr shí", "一千八百": "yì qiān bā bǎi", "一千八百多": "yì qiān bā bǎi duō", "一千八百多个": "yì qiān bā bǎi duō ge", "一千二百": "yì qiān èr bǎi", "八百多个": "bā bǎi duō ge", "一百多个": "yì bǎi duō ge", "二十多本": "èr shí duō běn",
      "想": "xiǎng", "买": "mǎi", "新": "xīn", "一个新": "yí ge xīn", "手机": "shǒu jī", "新手机": "xīn shǒu jī", "电脑": "diàn nǎo", "新电脑": "xīn diàn nǎo", "上网": "shàng wǎng", "不能": "bù néng", "能": "néng", "还": "hái", "还想": "hái xiǎng", "钱": "qián", "块": "kuài", "二十": "èr shí", "二十块": "èr shí kuài", "要": "yào", "再说": "zài shuō", "吧": "ba", "有了": "yǒu le", "都": "dōu", "手": "shǒu", "脑": "nǎo", "网": "wǎng", "这个": "zhè ge", "这": "zhè",
      "热身": "rè shēn", "游泳": "yóu yǒng", "面条": "miàn tiáo", "太阳": "tài yáng", "做作业": "zuò zuò yè", "作业": "zuò yè", "西瓜": "xī guā", "老虎": "lǎo hǔ", "唱歌": "chàng gē", "鞋": "xié", "衣服": "yī fu", "蛋糕": "dàn gāo", "跑步": "pǎo bù", "鸡蛋": "jī dàn", "踢足球": "tī zú qiú", "足球": "zú qiú", "下雪": "xià xuě", "礼物": "lǐ wù", "饺子": "jiǎo zi",
      "但是": "dàn shì", "自己": "zì jǐ", "别哭": "bié kū", "出去": "chū qu", "每天": "měi tiān", "第一": "dì yī", "小猫": "xiǎo māo", "快乐": "kuài lè", "熊猫": "xióng māo", "打篮球": "dǎ lán qiú", "篮球": "lán qiú", "小狗": "xiǎo gǒu", "穿鞋": "chuān xié", "跑得快": "pǎo de kuài", "跑得很快": "pǎo de hěn kuài", "跑得最快": "pǎo de zuì kuài", "穿衣服": "chuān yī fu", "明天": "míng tiān", "最快": "zuì kuài", "一起": "yì qǐ",
      "笑": "xiào", "熊": "xióng", "鸡": "jī", "蛋": "dàn", "自": "zì", "己": "jǐ", "猫": "māo", "糕": "gāo", "篮": "lán", "第": "dì", "找": "zhǎo", "作": "zuò", "狗": "gǒu", "喂": "wèi", "踢": "tī", "足": "zú", "球": "qiú", "起": "qǐ", "业": "yè", "别": "bié", "出": "chū", "最": "zuì", "些": "xiē", "穿": "chuān", "哭": "kū", "跑": "pǎo", "得": "de", "快": "kuài", "乐": "lè", "衣": "yī", "给": "gěi", "送": "sòng", "步": "bù", "但": "dàn", "是": "shì", "每": "měi", "服": "fú",
      "年级": "nián jí", "几年级": "jǐ nián jí", "四年级": "sì nián jí", "汉语课": "hàn yǔ kè", "课": "kè", "跟": "gēn", "谁": "shéi", "生日": "shēng rì", "朋友的生日": "péng you de shēng rì", "一本书": "yì běn shū", "本": "běn",
      "跳舞": "tiào wǔ", "糖": "táng", "丢": "diū", "丢了": "diū le", "欢迎": "huān yíng", "帮": "bāng", "张老师": "Zhāng lǎo shī", "奶奶": "nǎi nai", "自己做": "zì jǐ zuò", "哭了": "kū le", "怎么": "zěn me",
      "坏": "huài", "坏了": "huài le", "不能上网了": "bù néng shàng wǎng le", "十个": "shí ge", "二零零八年": "èr líng líng bā nián", "五月": "wǔ yuè", "少了": "shǎo le", "不是": "bú shì", "没关系": "méi guān xi", "看一看": "kàn yi kàn", "知道": "zhī dào", "不知道": "bù zhī dào", "看看": "kàn kan", "怎么写": "zěn me xiě", "一点十分": "yì diǎn shí fēn", "一点半": "yì diǎn bàn", "半": "bàn", "好的": "hǎo de", "二零零五年": "èr líng líng wǔ nián", "二零一八年": "èr líng yī bā nián",
      "猜价钱": "cāi jià qián", "猜": "cāi", "价钱": "jià qián", "数一数": "shǔ yi shǔ", "数": "shǔ", "唱一唱": "chàng yi chàng", "读一读": "dú yi dú", "练一练": "liàn yi liàn", "问一问": "wèn yi wèn", "找一找": "zhǎo yi zhǎo", "连一连": "lián yi lián", "听一听": "tīng yi tīng", "连": "lián", "听": "tīng", "问": "wèn", "价": "jià",
      "一共": "yí gòng", "两个零": "liǎng ge líng", "三个零": "sān ge líng", "两个": "liǎng ge", "三个": "sān ge", "八分": "bā fēn", "同学们": "tóng xué men", "找到了": "zhǎo dào le", "到": "dào", "不对": "bú duì", "对": "duì", "再找找": "zài zhǎo zhao", "再": "zài", "都找到了": "dōu zhǎo dào le",
    },
    cast: {
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
      mali: { zh: "玛丽", vi: "Mary", image: "../_cast/assets/img/face-yct-mali.webp", voice: "zh-CN-XiaoyiNeural" },
      baba: { zh: "爸爸", vi: "Bố", image: "../_cast/assets/img/face-yct-baba.webp", voice: "zh-CN-YunjianNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
    },
    lessons: [
      {
        id: "1", time: "热身", zh: "热身", tone: "rè shēn", title: "Khởi động", say: "我们一起找一找！", place: "Bài đầu của sách mới! Nhớ lại các từ của YCT 3 qua 16 hình, một ô chữ và các câu hỏi cho bạn.", image: img("scene-1"), book: "Sách trang 1 và 2", words: [], grammar: [], strokes: [],
        match: { zh: "连一连", vi: "Nối câu hỏi với câu trả lời", note: "Đọc câu bên trái, rồi chọn câu trả lời A, B, C, D hoặc E.",
          bank: [["A", null, "她在跳舞呢。", "Bà đang nhảy múa."], ["B", null, "他的糖都丢了。", "Kẹo của bạn ấy mất hết rồi."], ["C", null, "欢迎，欢迎。", "Hoan nghênh, hoan nghênh."], ["D", null, "你帮我吧。", "Bạn giúp tớ nhé."], ["E", null, "张老师在吗？", "Cô Trương có ở đó không?"]],
          items: [
            { kind: "pick", lines: [["", "我和你一起打篮球，好吗？"]], a: "C", vi: "Tớ với cậu cùng chơi bóng rổ nhé?", why: "欢迎，欢迎: rất vui có bạn chơi cùng." }, { kind: "pick", lines: [["", "奶奶做什么呢？"]], a: "A", vi: "Bà đang làm gì thế?", why: "她在跳舞呢: bà đang nhảy múa." }, { kind: "pick", lines: [["", "喂，你找谁？"]], a: "E", vi: "A lô, bạn tìm ai?", why: "张老师在吗: hỏi cô Trương có ở đó không." },
            { kind: "pick", lines: [["", "你能自己做吗？"]], a: "D", vi: "Bạn tự làm được không?", why: "你帮我吧: không tự làm được, nhờ bạn giúp." }, { kind: "pick", lines: [["", "他怎么哭了？"]], a: "B", vi: "Sao bạn ấy khóc thế?", why: "他的糖都丢了: kẹo mất hết rồi." },
          ] },
        pairTitle: "Hỏi bạn, rồi giới thiệu bạn", pairNote: "Chọn hai, ba câu để hỏi bạn bên cạnh, rồi kể cho cả lớp nghe về bạn ấy. Câu trả lời ở đây chỉ là ví dụ.",
        pair: [["你几年级？", "Bạn học lớp mấy?"], ["我四年级。", "Tớ học lớp bốn."], ["你们有汉语课吗？", "Lớp bạn có giờ tiếng Trung không?"], ["有，我们星期三有汉语课。", "Có, thứ Tư bọn tớ có giờ tiếng Trung."], ["你喜欢什么运动？", "Bạn thích môn thể thao nào?"], ["我喜欢踢足球。", "Tớ thích đá bóng."], ["我能跟你一起踢足球吗？", "Tớ đá bóng cùng bạn được không?"], ["太好了！", "Hay quá!"], ["你跑得快吗？谁跑得最快？", "Bạn chạy nhanh không? Ai chạy nhanh nhất?"], ["我跑得很快，大卫跑得最快。", "Tớ chạy rất nhanh, David chạy nhanh nhất."], ["朋友的生日，你送什么礼物？", "Sinh nhật bạn, bạn tặng quà gì?"], ["我送一本书。", "Tớ tặng một quyển sách."]],
      },
      {
        id: "2", time: "读一读 1", zh: "我们有一百零八个学生", tone: "wǒ men yǒu yì bǎi líng bā ge xué sheng", title: "Trường bạn có bao nhiêu học sinh?", say: "我们有一百零八个学生。", place: "Minh Minh và Mary so trường của mình. Trường ai đông học sinh hơn?", image: img("scene-2"), book: "Sách trang 3 và 4",
        dialogue: [["mingming", "你们学校有多少个学生？", "Trường cậu có bao nhiêu học sinh?"], ["mali", "我们有一百零八个学生。", "Trường tớ có 108 học sinh."], ["mingming", "太少了，我们学校有一千八百多个学生。", "Ít quá, trường tớ có hơn 1800 học sinh."], ["mali", "一千八百？太多了！", "1800 ư? Nhiều quá!"]],
        words: [
          w("百", "bǎi", "số từ", "trăm", "hundred", "bách", "w-bai", [["一百", "một trăm"], ["二百", "hai trăm"]]),
          w("千", "qiān", "số từ", "nghìn", "thousand", "thiên", "w-qian", [["三千", "ba nghìn"], ["四千", "bốn nghìn"]]),
          w("零", "líng", "số từ", "không, linh", "zero", "linh", "w-ling", [["一百零八", "một trăm linh tám"], ["一千零八", "một nghìn linh tám"]]),
          w("少", "shǎo", "tính từ", "ít", "few, less", "thiểu", "w-shao", [["太少了", "ít quá"], ["一百个学生少", "một trăm học sinh là ít"]]),
        ],
        grammar: [
          { title: "Đọc số có 百 và 千", formula: ["一千", "八百"], image: img("w-bai"), vi: "Đọc từ hàng lớn xuống hàng nhỏ, giống tiếng Việt: 一千八百 là một nghìn tám trăm. Nếu ở giữa có hàng bằng 0 thì đọc 零, giống “linh” của tiếng Việt.",
            table: [["Số", "Đọc", "Số", "Đọc"], ["100", "一百", "1000", "一千"], ["108", "一百零八", "1008", "一千零八"], ["180", "一百八十", "1800", "一千八百"], ["120", "一百二十", "1200", "一千二百"]],
            arrows: [{ from: "一百八", to: "一百零八", why: "108: hàng chục là 0 nên phải đọc 零.", fix: true }, { from: "一千零八百", to: "一千八百", why: "1800: số 0 ở cuối thì không đọc 零.", fix: true }],
            ex: [["电脑和手机要一千二百块。", "Máy tính và điện thoại giá 1200 đồng."]], build: [["我们", "chúng tớ"], ["有", "có"], ["一百零八个", "108"], ["学生。", "học sinh"]], buildVi: "Trường tớ có 108 học sinh." },
          { title: "多 sau số tròn: hơn …", formula: ["一千八百", "多", "个", "学生"], image: img("w-qian"), vi: "多 đứng ngay sau số tròn và trước 个: 一千八百多个学生 là hơn 1800 học sinh.",
            arrows: [{ from: "一千八百个多学生。", to: "一千八百多个学生。", why: "多 đứng trước 个.", fix: true }, { from: "一百个学生。", to: "一百多个学生。", why: "Thêm 多: hơn một trăm học sinh." }],
            ex: [["我有二十多本书。", "Tớ có hơn hai mươi quyển sách."]], build: [["我们学校", "trường tớ"], ["有", "có"], ["一千八百多个", "hơn 1800"], ["学生。", "học sinh"]], buildVi: "Trường tớ có hơn 1800 học sinh." },
          { title: "太……了: … quá!", formula: ["太", "少 / 多", "了"], image: img("w-shao"), vi: "Thấy ít quá thì nói 太少了, thấy nhiều quá thì nói 太多了. Nhớ có 了 ở cuối.",
            arrows: [{ from: "太少！", to: "太少了！", why: "太 đi cùng 了 ở cuối câu.", fix: true }, { from: "太少了！", to: "太多了！", why: "Ngược lại: ít quá thành nhiều quá." }],
            ex: [["一千八百？太多了！", "1800 ư? Nhiều quá!"]] },
        ],
        strokes: ["零", "少"],
      },
      {
        id: "3", time: "读一读 2", zh: "我想买一个新电脑", tone: "wǒ xiǎng mǎi yí ge xīn diàn nǎo", title: "Bố ơi, con muốn mua máy tính mới", say: "你有多少钱？", place: "Điện thoại của Minh Minh không lên mạng được. Cậu ấy xin bố mua máy mới.", image: img("scene-3"), book: "Sách trang 4",
        dialogue: [["mingming", "爸爸，我想买一个新电脑，还想买一个新手机，我的手机不能上网。", "Bố ơi, con muốn mua một cái máy tính mới, còn muốn mua một cái điện thoại mới, điện thoại của con không lên mạng được."], ["baba", "你有多少钱？", "Con có bao nhiêu tiền?"], ["mingming", "我有二十块，电脑和手机要一千二百块。", "Con có 20 đồng, máy tính và điện thoại giá 1200 đồng."], ["baba", "你有了一千二百块再说吧。", "Khi nào con có 1200 đồng rồi hãy tính nhé."]],
        words: [
          w("手机", "shǒujī", "danh từ", "điện thoại di động", "mobile phone", "thủ cơ", "w-shouji", [["新手机", "điện thoại mới"], ["我的手机", "điện thoại của tớ"]]),
          w("电脑", "diànnǎo", "danh từ", "máy tính", "computer", "điện não", "w-diannao", [["新电脑", "máy tính mới"], ["买电脑", "mua máy tính"]]),
          w("上网", "shàngwǎng", "động từ", "lên mạng", "to go online", "thượng võng", "w-shangwang", [["不能上网", "không lên mạng được"], ["手机能上网", "điện thoại lên mạng được"]]),
        ],
        grammar: [
          { title: "想买……，还想买……", formula: ["我", "想", "买", "一个新电脑"], image: img("w-diannao"), vi: "想 đứng trước việc mình muốn làm. Muốn thêm một thứ nữa thì nói 还想: còn muốn.",
            arrows: [{ from: "我买想电脑。", to: "我想买电脑。", why: "想 đứng trước 买.", fix: true }, { from: "我想买一个新电脑。", to: "我还想买一个新手机。", why: "Muốn thêm thì dùng 还想." }],
            ex: [["爸爸，我想买一个新电脑。", "Bố ơi, con muốn mua một cái máy tính mới."]], build: [["我", "con"], ["还想", "còn muốn"], ["买", "mua"], ["一个新手机。", "một cái điện thoại mới"]], buildVi: "Con còn muốn mua một cái điện thoại mới." },
          { title: "能 / 不能 + việc: làm được, không làm được", formula: ["手机", "不能", "上网"], image: img("w-shangwang"), vi: "Máy làm được việc gì thì nói 能, không làm được thì nói 不能.",
            arrows: [{ from: "我的手机不上网。", to: "我的手机不能上网。", why: "Máy không làm được thì nói 不能.", fix: true }, { from: "新手机能上网。", to: "电脑、手机都能上网。", why: "Cả hai đều được thì thêm 都." }],
            ex: [["新电脑能上网。", "Máy tính mới lên mạng được."]], build: [["我的", "của con"], ["手机", "điện thoại"], ["不能", "không thể"], ["上网。", "lên mạng"]], buildVi: "Điện thoại của con không lên mạng được." },
          { title: "……再说吧: … rồi hãy tính", formula: ["你有了一千二百块", "再说吧"], image: img("scene-3"), vi: "Bố chưa đồng ý ngay. 再说吧 nghĩa là chờ có đủ tiền rồi hãy nói tiếp chuyện này.",
            arrows: [{ from: "你有了一千二百块。", to: "你有了一千二百块再说吧。", why: "Thêm 再说吧: rồi hãy tính." }],
            ex: [["你有了一千二百块再说吧。", "Khi nào con có 1200 đồng rồi hãy tính nhé."]] },
        ],
        strokes: ["手", "机", "网"],
      },
      {
        id: "4", time: "唱一唱", zh: "一百有两个零", tone: "yì bǎi yǒu liǎng ge líng", title: "Đếm, làm thẻ giá và đọc vè", say: "一百、一千都有零。", place: "Đếm theo chục và theo trăm, làm một thẻ giá cho điện thoại hay máy tính, rồi đọc bài vè số không.", image: img("scene-4"), book: "Sách trang 3, 5 và 6", words: [], grammar: [], strokes: ["多", "都"],
        maker: { zh: "做价签", vi: "Làm thẻ giá", note: "Chọn món hàng và giá, đọc to câu giới thiệu cho cả lớp. Bạn có mua không?",
          rows: [{ vi: "Món hàng", opts: [["手机", "手机", "điện thoại", img("w-shouji")], ["电脑", "电脑", "máy tính", img("w-diannao")]] }, { vi: "Giá", opts: [["一百", "一百块", "100"], ["八百", "八百块", "800"], ["一千", "一千块", "1000"], ["一千二百", "一千二百块", "1200"]] }],
          stage: ([a, b], y) => `<div class="tag" aria-hidden="true"><i class="tag-hole"></i><img src="${y.src(a === "手机" ? "w-shouji" : "w-diannao")}" alt=""><p class="tag-p"><b>${{ 一百: 100, 八百: 800, 一千: 1000, 一千二百: 1200 }[b]}</b>${y.zh(`${b}块`)}</p></div>`,
          out: ([a, b]) => [`这个新${a}${b}块，能上网！`, `Chiếc ${a === "手机" ? "điện thoại" : "máy tính"} mới này ${{ 一百: "100", 八百: "800", 一千: "1000", 一千二百: "1200" }[b]} đồng, lên mạng được!`] },
        game: { zh: "猜价钱", vi: "Trò chơi đoán giá", image: img("game-price"), how: ["Thầy cô giơ một tấm thẻ có hình 手机 hoặc 电脑, mặt sau ghi giá.", "Cả lớp hỏi 这个手机多少钱？ rồi chọn một trong bốn giá thầy cô đưa ra.", "Đoán cao quá, thầy cô nói 太多了！ Thấp quá, thầy cô nói 太少了！", "Đội đoán đúng giá trước được một điểm."], say: [["这个手机多少钱？", "Chiếc điện thoại này bao nhiêu tiền?"], ["八百块！", "Tám trăm đồng!"], ["太多了！", "Nhiều quá!"], ["太少了！", "Ít quá!"]] },
        song: { zh: "一百有两个零", vi: "Vè số không", image: img("song-chant"), act: "Đọc câu 一百 thì giơ hai ngón tay, câu 一千 thì giơ ba ngón tay.", note: "Ba khổ, mỗi khổ ba câu. Câu thứ ba luôn có 都.",
          lines: [["一百有两个零，", "Một trăm có hai số không,", "giơ hai ngón tay"], ["一千有三个零，", "Một nghìn có ba số không,", "giơ ba ngón tay"], ["一百、一千都有零。", "Một trăm, một nghìn đều có số không."], ["一百个学生少，", "Một trăm học sinh là ít,"], ["一千个学生多，", "Một nghìn học sinh là nhiều,"], ["一百个、一千个都是学生。", "Một trăm hay một nghìn, đều là học sinh."], ["新电脑能上网，", "Máy tính mới lên mạng được,"], ["新手机能上网，", "Điện thoại mới lên mạng được,"], ["电脑、手机都能上网。", "Máy tính, điện thoại đều lên mạng được."]] },
      },
      {
        id: "5", time: "练一练", zh: "怎么少了一本书", tone: "zěn me shǎo le yì běn shū", title: "Làm bài trong sách", say: "怎么少了一本书？", place: "Đếm lại sách trên bàn, rồi làm bài kiểm tra trong sách nhé.", image: img("scene-5"), book: "Sách trang 7", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi chọn đúng hay sai với hình. Câu 5 đến 8: đọc rồi chọn hình.", bank: [["A", img("test-a"), null, "bạn gái cầm bút, đang nghĩ"], ["B", img("test-b"), null, "hai mẹ con ở máy rút tiền"], ["C", img("test-c"), null, "cô gọi điện, nhìn đồng hồ"], ["D", img("test-d"), null, "hai bạn nằm xem máy tính"]],
          items: [
            { kind: "tf", image: img("test-1"), lines: [["", "我的电脑坏了，不能上网了。"]], a: "Đúng", vi: "Máy tính của tớ hỏng rồi, không lên mạng được nữa.", why: "Hình là một chiếc máy tính." }, { kind: "tf", image: img("test-2"), lines: [["", "十个一百是一千。"]], a: "Sai", vi: "Mười tờ một trăm là một nghìn.", why: "Trong tay chỉ có năm tờ một trăm, không phải mười tờ." },
            { kind: "tf", image: img("test-3"), lines: [["", "二零零八年五月。"]], a: "Sai", vi: "Tháng Năm năm 2008.", why: "Hình là bàn tay giơ bốn ngón, không phải năm." }, { kind: "tf", image: img("test-4"), lines: [["", "怎么少了一本书？"]], a: "Đúng", vi: "Sao lại thiếu một quyển sách?", why: "Hình là một chồng sách." },
            { kind: "pick", lines: [["a", "这不是电脑，不能上网。"], ["b", "没关系，我看一看。"]], a: "B", vi: "Đây không phải máy tính, không lên mạng được. Không sao, để tớ xem.", why: "Máy rút tiền trông giống máy tính nhưng không lên mạng được." }, { kind: "pick", lines: [["a", "电脑现在能上网了吗？"], ["b", "不知道，我看看。"]], a: "D", vi: "Máy tính lên mạng được chưa? Không biết, để tớ xem.", why: "Hai bạn đang xem máy tính." },
            { kind: "pick", lines: [["a", "你在想什么？"], ["b", "我在想“一千”的“千”怎么写。"]], a: "A", vi: "Bạn đang nghĩ gì thế? Tớ đang nghĩ chữ 千 trong 一千 viết thế nào.", why: "Bạn gái cầm bút và đang nghĩ." }, { kind: "pick", lines: [["a", "现在一点十分，我们一点半见。"], ["b", "好的，再见。"]], a: "C", vi: "Bây giờ là một giờ mười, một rưỡi mình gặp nhau. Được, tạm biệt.", why: "Cô gọi điện và nhìn đồng hồ." },
          ] },
        tricky: [["q", "qiān", "Bật hơi mạnh, môi dẹt, gần giống “chiên”, giọng cao và bằng.", "千"], ["sh", "shǎo", "Uốn lưỡi, đừng đọc thành “xảo”. Giọng xuống rồi lên.", "少"], ["n", "nǎo", "Đầu lưỡi chạm lợi trên, hơi đi qua mũi. Đừng đọc thành “lǎo”.", "脑"], ["ing", "líng", "Kết thúc bằng âm mũi -ng, giọng đi lên.", "零"]],
      },
    ],
    walk: { intro: "Đi qua sáu cửa hàng trong trường. Nói đúng câu thì nhận một thẻ giá.", got: "Nhận thẻ giá rồi!", all: "Đủ sáu thẻ giá rồi!", some: "Bạn có {n} thẻ giá. Đi thêm một vòng cho đủ sáu nhé.",
      stops: [
        { time: "1", vi: "Hỏi trường bạn có bao nhiêu học sinh.", a: "你们学校有多少个学生？", o: ["你们学校在哪儿？", "你几年级？"] }, { time: "2", vi: "Trường bạn có 108 học sinh.", a: "我们有一百零八个学生。", o: ["我们有一百八个学生。", "我们有一千零八个学生。"] }, { time: "3", vi: "Trường bạn có hơn 1800 học sinh.", a: "我们学校有一千八百多个学生。", o: ["我们学校有一千八百个多学生。", "我们学校有八百多个学生。"] },
        { time: "4", vi: "Bạn muốn mua một cái điện thoại mới.", a: "我想买一个新手机。", o: ["我想买一个新电脑。", "我有一个新手机。"] }, { time: "5", vi: "Điện thoại của bạn không lên mạng được.", a: "我的手机不能上网。", o: ["我的手机不上网。", "我的电脑能上网。"] }, { time: "6", vi: "Máy tính và điện thoại giá 1200 đồng.", a: "电脑和手机要一千二百块。", o: ["电脑和手机要一百二十块。", "电脑和手机要二十块。"] },
      ] },
    cando: [["Đọc số có trăm và nghìn", "一百零八"], ["Hỏi có bao nhiêu", "你们学校有多少个学生？"], ["Nói hơn một số", "一千八百多个学生"], ["Nói điều mình muốn mua", "我想买一个新手机。"], ["Nói máy làm được gì", "新手机能上网。"]],
    questions: [
      mc("1", "Hình quả trứng là từ nào?", "鸡蛋", ["蛋糕", "面条"]), li("1", "跑步", "跑步", ["游泳", "唱歌"]), mc("1", "喂，你找谁？ Trả lời thế nào?", "张老师在吗？", ["欢迎，欢迎。", "你帮我吧。"]), or("1", "Xếp câu: Bà đang làm gì thế?", ["奶奶", "做", "什么", "呢？"]), tn("1", "熊猫", "xióngmāo", ["xiōngmāo", "xióngmǎo"]),
      mc("2", "Trường của Mary có bao nhiêu học sinh?", "一百零八个", ["一千八百个", "一百八十个"]), mc("2", "Trường của Minh Minh có bao nhiêu học sinh?", "一千八百多个", ["一百零八个", "八百多个"]), mc("2", "Số 1008 đọc là gì?", "一千零八", ["一百零八", "一千八百"]), li("2", "一百零八", "一百零八", ["一千零八", "一百八十"]), or("2", "Xếp câu: Trường tớ có hơn 1800 học sinh.", ["我们学校", "有", "一千八百多个", "学生。"]), tn("2", "千", "qiān", ["qián", "qiàn"]),
      mc("3", "Minh Minh muốn mua gì?", "电脑和手机", ["电脑和书", "手机和鞋"]), mc("3", "Minh Minh có bao nhiêu tiền?", "二十块", ["一千二百块", "二百块"]), li("3", "上网", "上网", ["手机", "电脑"]), or("3", "Xếp câu: Điện thoại của con không lên mạng được.", ["我的手机", "不能", "上网。"]), tf("3", "Bố bảo: khi nào có 1200 đồng thì hãy tính.", "Đúng", "你有了一千二百块再说吧。"), tn("3", "手机", "shǒujī", ["shōujī", "shǒují"]),
      mc("4", "一百有几个零？", "两个", ["三个", "一个"]), mc("4", "Đếm tiếp: 七百、八百、……、一千", "九百", ["九十", "一千零九"]), li("4", "一千", "一千", ["一百", "七千"]), tf("4", "Trong bài vè, máy tính và điện thoại đều lên mạng được.", "Đúng", "电脑、手机都能上网。"), mc("4", "Đoán giá thấp quá, thầy cô nói gì?", "太少了！", ["太多了！", "再说吧！"]),
      mc("5", "你的电脑怎么了？", "坏了，不能上网了。", ["一千二百块。", "我在想“千”怎么写。"]), li("5", "二零零八年", "二零零八年", ["二零零五年", "二零一八年"]), tf("5", "“十个一百是一千” là đúng.", "Đúng", "10 × 100 = 1000."), mc("5", "Hẹn gặp lúc 1 giờ 30, nói thế nào?", "我们一点半见。", ["我们一点十分见。", "我们两点半见。"]),
    ],
    /* the counter reads a number as pieces: thousands, hundreds, 零, tens, ones (play.js) */
    extraSay: ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "一十", "二十", "三十", "四十", "五十", "六十", "七十", "八十", "九十", "一百", "二百", "三百", "四百", "五百", "六百", "七百", "八百", "九百", "一千", "两千", "三千", "四千", "五千", "六千", "七千", "八千", "九千", "一百零八", "一千八百", "一千二百", "二十", "一千零八", "一百八十", "一百二十", "十个", ...["游泳", "面条", "太阳", "做作业", "西瓜", "老虎", "唱歌", "鞋", "衣服", "蛋糕", "跑步", "鸡蛋", "踢足球", "下雪", "礼物", "饺子"], ...["但是", "自己", "别哭", "出去", "每天", "第一", "小猫", "快乐", "熊猫", "打篮球", "小狗", "穿鞋", "跑得快", "穿衣服", "明天", "最快", "一起"], "找到了！", "不对，再找找。", "太好了，都找到了！"],
  };
})();
