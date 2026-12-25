/* YCT 4 (YCT标准教程 4), Lesson 10: 爸爸为什么不休息？ All content of the review page and the presentation. Source: book pages 48–52,
   vocabulary list, translations, test scripts and answers at the back of the book. For children of about 6 to 10. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct4-lesson10-busy", course: "YCT 4", lesson: "Bài 10", kit: "yct", digits: true,
      title: "爸爸为什么不休息？", titlePy: "Bàba wèi shénme bù xiūxi?", titleVi: "Sao bố không nghỉ ngơi?", hero: "爸爸为什么不休息？", heroPy: "bà ba wèi shén me bù xiū xi",
      line: "Mỗi khung phim là một chuyện đã xảy ra. Tìm lý do 因为 cho đúng, máy chiếu sẽ đọc cả câu.",
      about: "Hỏi vì sao với 为什么, nói lý do và kết quả với 因为……所以……, nói đã xem ở đâu với 是……的, nói xem mà không hiểu với 没看懂, hỏi 什么意思. Trang làm theo một rạp chiếu phim nhỏ: cuộn phim sáu khung để ghép 因为 với 所以, bốn màn hình để nói xem phim ở đâu, truyện 每个人都很忙 và bài kiểm tra trong sách.",
      theme: "#7a1f4f", navLabel: "Vé xem phim", startLabel: "Mua vé vào rạp", home: "../../index.html",
    },
    design: { concept: "a little cinema on a busy evening", navigation: "a row of cinema tickets with a torn stub", signature: "pick a frame of the film reel, then the reason that fits; the projector reads the whole 因为……所以…… sentence", fonts: ["Rowdies", "LXGW WenKai GB", "Andika"], palette: ["#7a1f4f", "#3a0c25", "#fbeef3", "#ffc93c", "#2a9d8f"] },
    hero: { image: img("hero"), focus: "50% 40%" },
    /* Let's try, page 50: [letter, reason, its Vietnamese, result, its Vietnamese, picture] */
    why: [["D", "要下雨了", "trời sắp mưa", "所以妈妈让我拿雨伞。", "nên mẹ bảo tớ mang ô.", "why-1"], ["C", "今天是弟弟的生日", "hôm nay là sinh nhật em trai", "所以我们给他买了蛋糕。", "nên chúng tớ mua bánh kem cho em.", "why-2"], ["E", "那些都是新教室", "kia đều là phòng học mới", "所以我们还没去过。", "nên chúng tớ chưa đến bao giờ.", "why-3"],
      ["B", "我没看懂", "tớ xem không hiểu", "所以我不知道是什么意思。", "nên tớ không biết là nghĩa gì.", "why-4"], ["A", "他还有很多事情", "bố còn nhiều việc lắm", "所以今天他要晚一点儿回家。", "nên hôm nay bố về nhà muộn một chút.", "why-5"], ["F", "杯子太漂亮了", "cái cốc đẹp quá", "所以很快就卖完了。", "nên bán hết rất nhanh.", "why-6"]],
    screens: [["电脑上", "trên máy tính", "s-diannao"], ["电影院里", "trong rạp chiếu phim", "s-yingyuan"], ["手机上", "trên điện thoại", "s-shouji"], ["电视上", "trên tivi", "s-dianshi"]],
    lexicon: {
      /* earlier lessons */ "因": "yīn", "所": "suǒ", "你好": "nǐ hǎo", "大家": "dà jiā", "老师": "lǎo shī", "再见": "zài jiàn", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "天": "tiān", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "妈妈": "mā ma", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "一个": "yí gè", "两个": "liǎng gè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "六": "liù", "今天": "jīn tiān", "今": "jīn", "会": "huì", "新": "xīn", "去": "qù", "些": "xiē", "买": "mǎi", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "在": "zài", "电": "diàn", "影": "yǐng", "学校": "xué xiào", "那": "nà", "售货员": "shòu huò yuán", "衣服": "yī fu", "穿": "chuān", "女": "nǚ", "男": "nán", "不太": "bú tài", "衣": "yī", "我们": "wǒ men", "他": "tā", "还": "hái", "爸爸": "bà ba", "没有": "méi yǒu", "呢": "ne", "做": "zuò", "里": "li", "上": "shàng", "医生": "yī shēng", "读": "dú", "电视": "diàn shì", "时候": "shí hou", "车": "chē", "医": "yī", "弟弟": "dì di", "说": "shuō", "小朋友": "xiǎo péng yǒu", "有没有": "yǒu méi yǒu", "不去": "bú qù", "姐姐": "jiě jie", "知": "zhī", "日": "rì", "半": "bàn", "医院": "yī yuàn", "下": "xià", "院": "yuàn", "雨": "yǔ", "了": "le", "来": "lái", "回": "huí", "以": "yǐ", "月": "yuè", "卖": "mài", "服务员": "fú wù yuán", "给": "gěi", "杯": "bēi", "年": "nián", "都": "dōu", "话": "huà", "字": "zì", "她们": "tā men", "晚": "wǎn", "很多": "hěn duō", "同学们": "tóng xué men", "小时": "xiǎo shí", "时间": "shí jiān", "时": "shí", "点儿": "diǎn r", "名": "míng", "完": "wán", "谁": "shéi", "哥哥": "gē ge", "妹妹": "mèi mei", "说一说": "shuō yi shuō", "现在": "xiàn zài", "事": "shì", "猫": "māo", "小猫": "xiǎo māo", "小狗": "xiǎo gǒu", "游": "yóu", "间": "jiān", "思": "si", "让": "ràng", "是的": "shì de", "过": "guò", "教": "jiào", "但": "dàn", "走": "zǒu", "起": "qǐ", "拿": "ná", "快": "kuài", "爸": "bà", "泳": "yǒng", "比": "bǐ", "别": "bié", "休": "xiū", "息": "xi", "服": "fú", "鱼": "yú", "着": "zhe", "没去": "méi qù", "儿": "ér", "情": "qíng", "每": "měi", "多了": "duō le", "网": "wǎng", "漂": "piào", "跳": "tiào", "舞": "wǔ", "远": "yuǎn", "位": "wèi", "过去": "guò qù", "长": "cháng", "没去过": "méi qù guo", "走过": "zǒu guo", "坏": "huài", "半个": "bàn gè", "子": "zi", "瘦": "shòu", "什": "shén", "么": "me", "我的": "wǒ de", "你看": "nǐ kàn", "校": "xiào", "练": "liàn", "不在": "bú zài", "故事": "gù shi", "懂了": "dǒng le", "讲": "jiǎng", "自": "zì", "准": "zhǔn", "很好": "hěn hǎo", "现": "xiàn", "昨": "zuó", "为": "wèi", "室": "shì", "关": "guān", "亮": "liàng", "在家": "zài jiā", "每个": "měi gè", "伞": "sǎn", "蛋": "dàn", "糕": "gāo", "一点": "yì diǎn", "视": "shì", "座": "zuò", "关系": "guān xì", "熊猫": "xióng māo", "熊": "xióng", "意": "yì", "长时间": "cháng shí jiān", "不看": "bú kàn", "程": "chéng", "感": "gǎn", "个人": "gè rén", "都不": "dōu bù", "道": "dào", "公": "gōng", "座位": "zuò wèi", "汽车": "qì chē", "忙什么": "máng shén me", "练一练": "liàn yi liàn", "标准": "biāo zhǔn", "连": "lián", "送你": "sòng nǐ", "排": "pái", "你爸": "nǐ bà", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "弟": "dì", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "连一连": "lián yi lián", "骆驼": "luò tuo", "去了": "qù le", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "两个人": "liǎng gè rén", "很多事": "hěn duō shì",
      "爸爸为什么不休息": "bà ba wèi shén me bù xiū xi", "为什么": "wèi shén me", "休息": "xiū xi", "不休息": "bù xiū xi", "因为": "yīn wèi", "所以": "suǒ yǐ", "因为所以": "yīn wèi suǒ yǐ", "忙": "máng", "很忙": "hěn máng", "太忙了": "tài máng le", "事情": "shì qing", "很多事情": "hěn duō shì qing", "好事情": "hǎo shì qing", "有很多事情": "yǒu hěn duō shì qing",
      "电影": "diàn yǐng", "看电影": "kàn diàn yǐng", "电影院": "diàn yǐng yuàn", "电影院里": "diàn yǐng yuàn li", "意思": "yì si", "什么意思": "shén me yì si", "有意思": "yǒu yì si", "有没有意思": "yǒu méi yǒu yì si", "看过": "kàn guo", "这个": "zhè ge", "电脑": "diàn nǎo", "电脑上": "diàn nǎo shang", "看的": "kàn de", "是在": "shì zài", "看了": "kàn le", "但是": "dàn shì", "懂": "dǒng", "看懂": "kàn dǒng", "没看懂": "méi kàn dǒng", "名字": "míng zi", "不知道": "bù zhī dào", "知道": "zhī dào", "手机": "shǒu jī", "手机上": "shǒu jī shang", "电视上": "diàn shì shang", "在哪儿": "zài nǎr", "哪儿": "nǎr", "最": "zuì", "最忙": "zuì máng",
      "坏了": "huài le", "明天": "míng tiān", "上网": "shàng wǎng", "不能": "bù néng", "还有": "hái yǒu", "生日": "shēng rì", "要下雨了": "yào xià yǔ le", "下雨": "xià yǔ", "那些": "nà xiē", "都是": "dōu shì", "新教室": "xīn jiào shì", "教室": "jiào shì", "杯子": "bēi zi", "漂亮": "piào liang", "妈妈让我拿雨伞": "mā ma ràng wǒ ná yǔ sǎn", "雨伞": "yǔ sǎn", "给他": "gěi tā", "买了": "mǎi le", "蛋糕": "dàn gāo", "还没": "hái méi", "去过": "qù guo", "是什么意思": "shì shén me yì si", "晚一点儿": "wǎn yì diǎnr", "一点儿": "yì diǎnr", "回家": "huí jiā", "很快": "hěn kuài", "就": "jiù", "卖完了": "mài wán le", "感冒": "gǎn mào",
      "每个人": "měi ge rén", "都很忙": "dōu hěn máng", "喂": "wèi", "能": "néng", "和": "hé", "说话": "shuō huà", "你家": "nǐ jiā", "别的": "bié de", "别的人": "bié de rén", "警察": "jǐng chá", "他们": "tā men", "在忙什么呢": "zài máng shén me ne", "忙着": "máng zhe", "找我": "zhǎo wǒ", "找": "zhǎo", "叔叔": "shū shu",
      "昨天": "zuó tiān", "同学": "tóng xué", "女的": "nǚ de", "男的": "nán de", "想知道": "xiǎng zhī dào", "多长时间": "duō cháng shí jiān", "有多远": "yǒu duō yuǎn", "和去年比": "hé qù nián bǐ", "去年": "qù nián", "今年": "jīn nián", "瘦多了": "shòu duō le", "不太忙": "bú tài máng", "没有去年忙": "méi yǒu qù nián máng", "自己": "zì jǐ", "穿衣服": "chuān yī fu", "做事情": "zuò shì qing", "帮": "bāng", "天气": "tiān qì", "这么": "zhè me", "热": "rè", "游泳": "yóu yǒng", "吧": "ba", "不去了": "bú qù le", "去学校": "qù xué xiào", "看医生": "kàn yī shēng",
      "事情多": "shì qing duō", "送": "sòng", "没关系": "méi guān xi", "坐": "zuò", "公共汽车": "gōng gòng qì chē", "一起": "yì qǐ", "跳舞": "tiào wǔ", "脚": "jiǎo", "还没好": "hái méi hǎo", "您": "nín", "什么时候": "shén me shí hou", "回来": "huí lai", "回去": "huí qù", "走过去": "zǒu guo qu", "半个小时": "bàn ge xiǎo shí", "要": "yào",
    },
    cast: { ...{
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      mama: { zh: "妈妈", vi: "Mẹ", image: "../_cast/assets/img/face-yct-mama.webp", voice: "zh-CN-XiaoxiaoNeural" },
      david: { zh: "大卫", vi: "David", image: "../_cast/assets/img/face-yct-david.webp", voice: "zh-CN-YunxiaNeural" },
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
      didi: { zh: "弟弟", vi: "Cậu bé", image: "../_cast/assets/img/face-yct-didi.webp", voice: "zh-CN-YunxiaNeural" },
    }, shushu: { zh: "叔叔", vi: "Chú bán hàng", voice: "zh-CN-YunjianNeural" } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "爸爸为什么不休息", tone: "bà ba wèi shén me bù xiū xi", title: "Bố bận quá!", say: "爸爸为什么不休息？", place: "Tối rồi mà bố vẫn xách cặp ra cửa. Nguyệt Nguyệt hỏi mẹ: sao bố không nghỉ?", image: img("scene-1"), book: "Sách trang 48 và 49",
        dialogue: [["yueyue", "爸爸为什么不休息？", "Sao bố không nghỉ ngơi ạ?"], ["mama", "因为爸爸太忙了。", "Vì bố bận quá."], ["yueyue", "爸爸为什么很忙？", "Sao bố bận thế ạ?"], ["mama", "因为爸爸有很多事情，所以很忙。", "Vì bố có nhiều việc, nên bố rất bận."]],
        words: [
          w("为什么", "wèishénme", "từ để hỏi", "tại sao, vì sao", "why", "vị thập ma", "w-weishenme", [["为什么不休息？", "Sao không nghỉ ngơi?"]]),
          w("忙", "máng", "tính từ", "bận", "busy", "mang", "w-mang", [["很忙", "rất bận"], ["太忙了", "bận quá"]]),
          w("事情", "shìqing", "danh từ", "việc, chuyện", "thing", "sự tình", "w-shiqing", [["很多事情", "nhiều việc"], ["好事情", "chuyện tốt"]]),
          w("因为", "yīnwèi", "liên từ", "vì, bởi vì", "because", "nhân vị", "w-yinwei", [["因为爸爸太忙了。", "Vì bố bận quá."]]),
          w("所以", "suǒyǐ", "liên từ", "cho nên, nên", "so", "sở dĩ", "w-suoyi", [["因为忙，所以没有去。", "Vì bận nên không đi."]]),
        ],
        grammar: [
          { title: "Hỏi vì sao: 为什么", formula: ["爸爸", "为什么", "不休息", "？"], image: img("w-weishenme"), vi: "为什么 đứng ngay sau người mình hỏi, trước việc làm. Cuối câu không cần 吗.",
            arrows: [{ from: "爸爸不休息为什么？", to: "爸爸为什么不休息？", why: "为什么 đứng trước 不休息.", fix: true }, { from: "爸爸很忙。", to: "爸爸为什么很忙？", why: "Thêm 为什么 là thành câu hỏi vì sao." }, { from: "爸爸为什么很忙吗？", to: "爸爸为什么很忙？", why: "Đã có 为什么 thì bỏ 吗.", fix: true }],
            ex: [["爸爸为什么很忙？", "Sao bố bận thế?"]], build: [["爸爸", "bố"], ["为什么", "tại sao"], ["不", "không"], ["休息？", "nghỉ ngơi"]], buildVi: "Sao bố không nghỉ ngơi?" },
          { title: "Vì… nên…: 因为……，所以……", formula: ["因为", "爸爸有很多事情", "所以", "很忙"], image: img("w-yinwei"), vi: "因为 đi với lý do, 所以 đi với kết quả. Lý do nói trước, kết quả nói sau, giống “vì… nên…” của tiếng Việt.",
            arrows: [{ from: "爸爸很忙。", to: "因为爸爸有很多事情，所以很忙。", why: "因为 nói lý do, 所以 nói kết quả." }, { from: "所以很忙，因为爸爸有很多事情。", to: "因为爸爸有很多事情，所以很忙。", why: "Lý do đứng trước, kết quả đứng sau.", fix: true }],
            ex: [["因为忙，所以没有去。", "Vì bận nên không đi."]], build: [["因为", "vì"], ["爸爸有很多事情，", "bố có nhiều việc"], ["所以", "nên"], ["很忙。", "rất bận"]], buildVi: "Vì bố có nhiều việc, nên bố rất bận." },
        ],
        strokes: ["忙", "因"],
      },
      {
        id: "2", time: "读一读 2", zh: "我是在电脑上看的", tone: "wǒ shì zài diàn nǎo shang kàn de", title: "Bộ phim khó hiểu", say: "我是在电脑上看的。", place: "Trước rạp có tấm áp phích phim. David và Minh Minh đều xem rồi, mà chẳng ai hiểu tên phim nghĩa là gì.", image: img("scene-2"), book: "Sách trang 48 và 49",
        dialogue: [["david", "你看过这个电影吗？", "Cậu xem bộ phim này chưa?"], ["mingming", "看过，我是在电脑上看的。", "Xem rồi, tớ xem trên máy tính."], ["david", "我也看了，但是没看懂。这个电影的名字是什么意思？", "Tớ cũng xem rồi, nhưng xem không hiểu. Tên bộ phim này nghĩa là gì?"], ["mingming", "我也不知道。", "Tớ cũng không biết."]],
        words: [
          w("电影", "diànyǐng", "danh từ", "phim", "film, movie", "điện ảnh", "w-dianying", [["看电影", "xem phim"], ["电影院", "rạp chiếu phim"]]),
          w("意思", "yìsi", "danh từ", "ý nghĩa", "meaning", "ý tứ", "w-yisi", [["什么意思？", "Nghĩa là gì?"]]),
          w("懂", "dǒng", "động từ", "hiểu", "to understand", "đổng", "w-dong", [["看懂", "xem hiểu"], ["没看懂", "xem không hiểu"]], "Từ đã học ở bài 2, ôn lại."),
        ],
        grammar: [
          { title: "Đã xem ở đâu: 是……的", formula: ["我", "是", "在电脑上", "看", "的"], image: img("w-dianying"), vi: "Việc đã xảy ra rồi, muốn nói rõ làm ở đâu thì kẹp chỗ đó và việc làm giữa 是 và 的.",
            arrows: [{ from: "我在电脑上看。", to: "我是在电脑上看的。", why: "Việc đã xảy ra: thêm 是 ở trước, 的 ở cuối." }, { from: "我是看的在电脑上。", to: "我是在电脑上看的。", why: "Nơi chốn đứng trước 看, 的 ở cuối câu.", fix: true }],
            ex: [["这个电影你是在哪儿看的？", "Bộ phim này cậu xem ở đâu?"], ["我是在电影院里看的。", "Tớ xem ở trong rạp chiếu phim."]], build: [["我", "tớ"], ["是", ""], ["在电脑上", "trên máy tính"], ["看的。", "xem"]], buildVi: "Tớ xem trên máy tính." },
          { title: "Xem rồi mà không hiểu: 没看懂", formula: ["我", "看了", "但是", "没看懂"], image: img("w-dong"), vi: "看懂 là xem và hiểu. Đã xem rồi mà không hiểu thì nói 没看懂. 但是 nghĩa là “nhưng”.",
            arrows: [{ from: "我也看了。", to: "我也看了，但是没看懂。", why: "Thêm 但是没看懂: nhưng không hiểu." }, { from: "我不看懂。", to: "我没看懂。", why: "Việc đã qua thì dùng 没, không dùng 不.", fix: true }],
            ex: [["这个电影的名字是什么意思？", "Tên bộ phim này nghĩa là gì?"]], build: [["我也看了，", "tớ cũng xem rồi"], ["但是", "nhưng"], ["没看懂。", "xem không hiểu"]], buildVi: "Tớ cũng xem rồi, nhưng xem không hiểu." },
        ],
        cards: { zh: "说一说", vi: "Hỏi bạn bên cạnh", note: "Hai câu hỏi ở cuối trang 49. Hỏi bạn bên cạnh, rồi đổi vai.",
          items: [{ image: img("card-1"), q: "Trong nhà bạn ai bận nhất? Vì sao?", lines: [["a", "你家谁最忙？", "Nhà cậu ai bận nhất?"], ["b", "我爸爸最忙，因为他有很多事情。", "Bố tớ bận nhất, vì bố có nhiều việc."]] }, { image: img("card-2"), q: "Gần đây bạn xem phim gì? Xem ở đâu?", lines: [["a", "你看过什么电影？", "Cậu đã xem phim gì?"], ["b", "我看过一个熊猫的电影，是在电影院里看的。", "Tớ đã xem một bộ phim về gấu trúc, xem ở trong rạp."]] }] },
        strokes: ["电", "影"],
      },
      {
        id: "3", time: "连一连", zh: "因为所以", tone: "yīn wèi suǒ yǐ", title: "Vì thế này, nên thế kia", say: "因为要下雨了，所以妈妈让我拿雨伞。", place: "Đèn trong rạp tắt rồi. Mỗi khung phim là một chuyện, cả lớp cùng tìm lý do.", image: img("scene-3"), book: "Sách trang 50", words: [], grammar: [], strokes: ["所", "以"],
        match: { zh: "连一连", vi: "Nối câu với câu", note: "Chọn câu A, B hay C để nối tiếp câu bên trái.", bank: [["A", null, "我是在电影院里看的。", "Tớ xem ở trong rạp chiếu phim."], ["B", null, "很忙，有很多事情。", "Rất bận, có nhiều việc."], ["C", null, "所以不能上网。", "Nên không lên mạng được."]],
          items: [{ kind: "pick", lines: [["", "因为我的电脑坏了，___"]], a: "C", vi: "Vì máy tính của tớ hỏng rồi, nên không lên mạng được.", why: "Máy tính hỏng là lý do, không lên mạng được là kết quả." }, { kind: "pick", lines: [["a", "明天你忙吗？"], ["b", "___"]], a: "B", vi: "Mai cậu bận không? Rất bận, có nhiều việc.", why: "Hỏi 忙吗 thì trả lời 很忙." }, { kind: "pick", lines: [["a", "这个电影你是在哪儿看的？"], ["b", "___"]], a: "A", vi: "Bộ phim này cậu xem ở đâu? Tớ xem ở trong rạp.", why: "Hỏi 在哪儿看的 thì trả lời 是在……看的." }] },
        game: { zh: "为什么？", vi: "Trò chơi tìm lý do", image: img("game-why"), how: ["Bạn A hỏi: 你为什么……？", "Bạn B nghĩ thật nhanh một lý do, bắt đầu bằng 因为.", "Lý do càng buồn cười càng hay. Rồi đổi vai."], say: [["你为什么没去学校？", "Sao cậu không đi học?"], ["因为我感冒了。", "Vì tớ bị cảm."], ["你为什么不休息？", "Sao cậu không nghỉ?"], ["因为我有很多事情。", "Vì tớ có nhiều việc."]] },
      },
      {
        id: "4", time: "讲故事", zh: "每个人都很忙", tone: "měi ge rén dōu hěn máng", title: "Ai cũng bận!", say: "每个人都很忙。", place: "Điện thoại reo. Một chú bán hàng gọi đến, mà ai trong nhà cũng bận. Bận gì thế nhỉ?", image: img("scene-4"), book: "Sách trang 51", grammar: [], strokes: ["每", "找"],
        words: [w("别的", "biéde", "đại từ", "khác", "other", "biệt đích", "w-biede", [["别的人", "người khác"]]), w("警察", "jǐngchá", "danh từ", "cảnh sát", "police", "cảnh sát", "w-jingcha", [["还有警察。", "Còn có cảnh sát."]])],
        story: { zh: "每个人都很忙", vi: "Ai cũng bận", note: "Hai bạn đóng hai vai: chú bán hàng đeo tai nghe, và cậu bé trốn dưới gầm giường.", ask: "Cậu bé trốn ở đâu? Vì sao cả nhà đều bận?",
          pics: [{ image: img("story-1"), vi: "Chú bán hàng gọi điện", lines: [["shushu", "喂，你好！", "A lô, chào cháu!"], ["didi", "你好！", "Cháu chào chú!"]] },
            { image: img("story-2"), vi: "Chú muốn gặp mẹ", lines: [["shushu", "我能和你妈妈说话吗？", "Chú nói chuyện với mẹ cháu được không?"], ["didi", "不能，妈妈现在很忙。", "Không được, bây giờ mẹ đang rất bận."]] },
            { image: img("story-3"), vi: "Chú muốn gặp bố", lines: [["shushu", "你爸爸在家吗？我能和他说话吗？", "Bố cháu có nhà không? Chú nói chuyện với bố được không?"], ["didi", "爸爸在家，但是也不能说话。", "Bố có nhà, nhưng cũng không nói chuyện được."], ["shushu", "为什么？", "Tại sao?"], ["didi", "因为爸爸现在也很忙。", "Vì bây giờ bố cũng rất bận."]] },
            { image: img("story-4"), vi: "Nhà còn có ai?", lines: [["shushu", "你家还有别的人吗？", "Nhà cháu còn có ai khác không?"], ["didi", "还有警察。", "Còn có cảnh sát ạ."], ["shushu", "我能和他们说话吗？", "Chú nói chuyện với họ được không?"], ["didi", "不能。", "Không được ạ."]] },
            { image: img("story-5"), vi: "Cậu bé dưới gầm giường", lines: [["shushu", "为什么？", "Tại sao?"], ["didi", "因为他们也很忙。", "Vì họ cũng rất bận."], ["shushu", "他们都在忙什么呢？", "Họ đều đang bận gì thế?"], ["didi", "他们都忙着找我呢。", "Họ đều đang bận đi tìm cháu đấy!"]] }] },
      },
      {
        id: "5", time: "练一练", zh: "电影有意思吗", tone: "diàn yǐng yǒu yì si ma", title: "Làm bài trong sách", say: "电影有意思吗？", place: "Phim sắp chiếu rồi! Làm nhanh bài kiểm tra trong sách trước khi vào rạp nhé.", image: img("scene-5"), book: "Sách trang 52", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe hai bạn nói rồi trả lời câu hỏi. Câu 5 đến 8: đọc rồi chọn hình.", bank: [["A", img("test-a"), null, "đồng hồ báo thức"], ["B", img("test-b"), null, "xe buýt"], ["C", img("test-c"), null, "hai bạn múa ba lê"], ["D", img("test-d"), null, "rạp chiếu phim"]],
          items: [
            { kind: "abc", lines: [["b", "昨天我和同学去看电影了。"], ["a", "电影有意思吗？"], ["", "女的想知道什么？"]], opts: ["电影多长时间", "电影有没有意思", "电影院有多远"], a: "B", vi: "Hôm qua tớ đi xem phim với bạn. Phim có hay không? Bạn gái muốn biết gì?", why: "有没有意思: phim có hay không." },
            { kind: "abc", lines: [["a", "和去年比，你瘦多了。"], ["b", "因为今年比去年忙。"], ["", "男的是什么意思？"]], opts: ["今年不太忙", "今年没有去年忙", "今年太忙了"], a: "C", vi: "So với năm ngoái, cậu gầy đi nhiều. Vì năm nay bận hơn năm ngoái. Bạn trai muốn nói gì?", why: "今年比去年忙: năm nay bận lắm." },
            { kind: "abc", lines: [["b", "我会自己穿衣服。"], ["a", "很好，自己的事情自己做。"], ["", "女的是什么意思？"]], opts: ["自己做事情很好", "帮妈妈做事情很好", "自己的事情很多"], a: "A", vi: "Tớ tự mặc quần áo được. Giỏi lắm, việc của mình thì tự làm. Bạn gái muốn nói gì?", why: "自己的事情自己做: tự làm việc của mình là tốt." },
            { kind: "abc", lines: [["b", "天气这么热，我们去游泳吧。"], ["a", "不去了，我和妈妈去看电影。"], ["", "他们为什么不去游泳？"]], opts: ["去学校", "看医生", "看电影"], a: "C", vi: "Trời nóng thế này, mình đi bơi đi. Không đi đâu, tớ đi xem phim với mẹ. Vì sao không đi bơi?", why: "我和妈妈去看电影: bạn ấy đi xem phim." },
            { kind: "pick", lines: [["a", "今天妈妈事情多，不能送你去学校。"], ["b", "没关系，我坐公共汽车去。"]], a: "B", vi: "Hôm nay mẹ nhiều việc, không đưa con đi học được. Không sao ạ, con đi xe buýt.", why: "公共汽车: xe buýt." },
            { kind: "pick", lines: [["a", "没和她一起跳舞，为什么？"], ["b", "因为脚还没好，所以没和她一起跳舞。"]], a: "C", vi: "Sao cậu không múa cùng bạn ấy? Vì chân tớ chưa khỏi, nên không múa cùng bạn ấy.", why: "跳舞: múa." },
            { kind: "pick", lines: [["a", "喂，妈妈，您什么时候回来？"], ["b", "我今天太忙了，要晚一点儿回去。"]], a: "A", vi: "A lô, mẹ ơi, bao giờ mẹ về? Hôm nay mẹ bận quá, mẹ về muộn một chút.", why: "什么时候: hỏi giờ giấc, xem đồng hồ." },
            { kind: "pick", lines: [["a", "去电影院要多长时间？"], ["b", "走过去要半个小时。"]], a: "D", vi: "Đến rạp chiếu phim mất bao lâu? Đi bộ mất nửa tiếng.", why: "电影院: rạp chiếu phim." },
          ] },
        tricky: [["m", "máng", "Giống “mang” của tiếng Việt, nhưng giọng đi lên như khi hỏi lại.", "忙"], ["sh", "shì", "Uốn đầu lưỡi lên, giọng rơi mạnh xuống.", "事"], ["s", "sī", "Đầu lưỡi sau răng, không uốn. Trong 意思 đọc nhẹ và ngắn.", "思"], ["d", "dǒng", "Không bật hơi, gần như “tủng”, giọng xuống rồi lên.", "懂"]],
      },
    ],
    walk: { intro: "Đi qua sáu hàng ghế trong rạp. Nói đúng câu thì được ngồi.", got: "Mời vào chỗ!", all: "Phim bắt đầu rồi!", some: "Bạn đã qua {n} hàng ghế. Đi thêm một vòng cho đủ sáu hàng nhé.",
      stops: [
        { time: "1", vi: "Hỏi vì sao bố không nghỉ ngơi.", a: "爸爸为什么不休息？", o: ["爸爸不休息为什么？", "爸爸什么时候休息？"] }, { time: "2", vi: "Nói: vì bố bận quá.", a: "因为爸爸太忙了。", o: ["所以爸爸太忙了。", "因为爸爸不忙了。"] }, { time: "3", vi: "Bạn đã xem phim này trên máy tính.", a: "我是在电脑上看的。", o: ["我在电脑上看是的。", "我是看的在电脑上。"] },
        { time: "4", vi: "Bạn xem rồi mà không hiểu.", a: "我也看了，但是没看懂。", o: ["我也看了，但是不看懂。", "我没看，但是看懂了。"] }, { time: "5", vi: "Hỏi tên bộ phim nghĩa là gì.", a: "这个电影的名字是什么意思？", o: ["这个电影的名字是什么？", "这个电影你是在哪儿看的？"] }, { time: "6", vi: "Máy tính hỏng nên không lên mạng được.", a: "因为我的电脑坏了，所以不能上网。", o: ["所以我的电脑坏了，因为不能上网。", "因为不能上网，所以我的电脑坏了。"] },
      ] },
    cando: [["Hỏi vì sao", "爸爸为什么不休息？"], ["Nói lý do và kết quả", "因为爸爸有很多事情，所以很忙。"], ["Nói đã xem ở đâu", "我是在电脑上看的。"], ["Nói xem mà không hiểu", "我也看了，但是没看懂。"], ["Hỏi nghĩa là gì", "这个电影的名字是什么意思？"]],
    questions: [
      mc("1", "Vì sao bố không nghỉ ngơi?", "因为爸爸太忙了。", ["因为爸爸感冒了。", "因为爸爸不在家。"]), mc("1", "Bố bận vì sao?", "爸爸有很多事情。", ["爸爸在看电影。", "爸爸不知道。"], "因为爸爸有很多事情，所以很忙。"), or("1", "Xếp câu: Sao bố không nghỉ ngơi?", ["爸爸", "为什么", "不", "休息？"]), li("1", "事情", "事情", ["意思", "时间"]), tn("1", "忙", "máng", ["māng", "màng"]),
      mc("2", "Minh Minh xem bộ phim ở đâu?", "在电脑上", ["在电影院里", "在手机上"], "我是在电脑上看的。"), mc("2", "Tên bộ phim nghĩa là gì?", "两个人都不知道。", ["电影的名字是电脑。", "两个人都知道。"]), or("2", "Xếp câu: Tớ xem trên máy tính.", ["我", "是", "在电脑上", "看的。"]), li("2", "电影", "电影", ["电脑", "电视"]), tn("2", "懂", "dǒng", ["dōng", "dòng"]),
      mc("3", "因为我的电脑坏了，……", "所以不能上网。", ["所以很快就卖完了。", "所以我们还没去过。"]), mc("3", "明天你忙吗？", "很忙，有很多事情。", ["我是在电影院里看的。", "所以不能上网。"]), mc("3", "Vì sao mẹ bảo tớ mang ô?", "因为要下雨了。", ["因为我没看懂。", "因为杯子太漂亮了。"]), or("3", "Xếp câu: Vì hôm nay là sinh nhật em trai, nên chúng tớ mua bánh kem cho em.", ["因为", "今天是弟弟的生日，", "所以", "我们给他买了蛋糕。"]), tf("3", "Trong câu 因为……所以……, lý do đứng sau 所以.", "Sai", "因为 đi với lý do, 所以 đi với kết quả."),
      mc("4", "Chú bán hàng muốn nói chuyện với ai trước?", "你妈妈", ["你爸爸", "警察"]), mc("4", "Nhà cậu bé còn có ai khác?", "警察", ["老师", "医生"], "还有警察。"), tf("4", "Cả nhà đều đang bận đi tìm cậu bé.", "Đúng", "他们都忙着找我呢。"), li("4", "警察", "警察", ["事情", "知道"]), tn("4", "找", "zhǎo", ["zhāo", "zhào"]),
      mc("5", "电影有意思吗？ Bạn gái muốn biết gì?", "电影有没有意思", ["电影多长时间", "电影院有多远"]), mc("5", "今天妈妈事情多，不能送你去学校。", "没关系，我坐公共汽车去。", ["走过去要半个小时。", "我今天太忙了。"]), li("5", "电影院", "电影院", ["医院", "学校"]), tf("5", "Đi bộ đến rạp chiếu phim mất nửa tiếng.", "Đúng", "走过去要半个小时。"),
    ],
    extraSay: ["你是在哪儿看的？", "我是在电脑上看的。", "我是在电影院里看的。", "我是在手机上看的。", "我是在电视上看的。", "因为要下雨了，所以妈妈让我拿雨伞。", "因为今天是弟弟的生日，所以我们给他买了蛋糕。", "因为那些都是新教室，所以我们还没去过。", "因为我没看懂，所以我不知道是什么意思。", "因为他还有很多事情，所以今天他要晚一点儿回家。", "因为杯子太漂亮了，所以很快就卖完了。", "要下雨了", "今天是弟弟的生日", "那些都是新教室", "我没看懂", "他还有很多事情", "杯子太漂亮了"],
  };
})();
