/* YCT 5 (YCT标准教程 5), Lesson 9: 冰激凌既好吃又便宜。 All content of the review page and the presentation. Source: book pages 67–74,
   the text translations, test scripts and answers at the back of the book. For children of about 6 to 10. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  const P = { 冰激凌: "Kem", 巧克力: "Sô-cô-la", 饼干: "Bánh quy", 饮料: "Nước uống" }, Q = { 好吃: "ngon", 好喝: "ngon", 漂亮: "đẹp", 便宜: "rẻ", 健康: "tốt cho sức khỏe" };
  const PARTY = [
    { zh: "地方", vi: "Ở đâu?", opts: [["家里", "nhà"], ["公园", "công viên"], ["饭馆", "nhà hàng"]], say: (x, v) => [`生日会在${x}。`, `Tiệc sinh nhật ở ${v}.`] },
    { zh: "时间", vi: "Khi nào?", opts: [["星期六下午", "chiều thứ Bảy"], ["星期天上午", "sáng Chủ nhật"], ["星期五晚上", "tối thứ Sáu"]], say: (x, v) => [`时间是${x}。`, `Vào ${v}.`] },
    { zh: "人", vi: "Mời ai?", opts: [["十个同学", "mười bạn cùng lớp"], ["家人和朋友", "người nhà và bạn bè"]], say: (x, v) => [`我们请${x}。`, `Mời ${v}.`] },
    { zh: "活动", vi: "Làm gì?", opts: [["唱歌", "hát"], ["跳舞", "nhảy múa"], ["玩游戏", "chơi trò chơi"]], say: (x, v) => [`我们一起${x}。`, `Cả nhóm cùng ${v}.`] },
    { zh: "吃的", vi: "Ăn gì?", opts: [["蛋糕", "bánh ngọt"], ["饺子", "sủi cảo"], ["冰激凌", "kem"]], say: (x, v) => [`吃的有${x}。`, `Đồ ăn có ${v}.`] },
    { zh: "喝的", vi: "Uống gì?", opts: [["果汁", "nước ép"], ["牛奶", "sữa"], ["饮料", "nước ngọt"]], say: (x, v) => [`喝的有${x}。`, `Đồ uống có ${v}.`] },
    { zh: "钱", vi: "Tiêu bao nhiêu?", opts: [["一百块", "một trăm tệ"], ["两百块", "hai trăm tệ"], ["三百块", "ba trăm tệ"]], say: (x, v) => [`我们用${x}钱。`, `Tiêu ${v}.`] },
    { zh: "别的", vi: "Còn gì nữa?", opts: [["照相", "chụp ảnh"], ["送礼物", "tặng quà"], ["唱生日歌", "hát bài chúc mừng sinh nhật"]], say: (x, v) => [`我们还要${x}。`, `Còn ${v} nữa.`] },
  ];
  /* the book's table on page 71: what I like most, and two good things about it (既……又……) */
  const FAV = [["巧克力", "吃", "w-qiaokeli", "sô-cô-la", ["好吃", "便宜", "漂亮", "健康"]], ["冰激凌", "吃", "w-bingjiling", "kem", ["好吃", "便宜", "漂亮", "健康"]], ["饼干", "吃", "w-binggan", "bánh quy", ["好吃", "便宜", "漂亮", "健康"]], ["饮料", "喝", "w-yinliao", "nước uống", ["好喝", "便宜", "漂亮", "健康"]], ["玩具", "", "w-wanju", "đồ chơi", ["好玩", "便宜", "漂亮"]]];
  const favSay = ([x, v], a, b) => `我最爱${v}${x}，${x}既${a}又${b}。`;
  window.PCA_UNIT = {
    meta: {
      id: "yct5-lesson9-ice-cream", course: "YCT 5", lesson: "Bài 9", kit: "yct", digits: true,
      title: "冰激凌既好吃又便宜。", titlePy: "bīngjīlíng jì hǎochī yòu piányi", titleVi: "Kem vừa ngon lại vừa rẻ.", hero: "冰激凌既好吃又便宜。", heroPy: "bīng jī líng jì hǎo chī yòu pián yi",
      line: "Quầy kem mới mở trong siêu thị! Mua một cây kem, chọn một món quà tặng kèm.",
      about: "Nói việc đã xong với 已经……了, khen hai điều cùng lúc với 既……又……, mời nếm thử với 尝一尝, hỏi nên tặng gì với 送他什么礼物好呢. Trang làm theo một quầy kem trong siêu thị: mua một tặng một, chọn quà sinh nhật cho bố, sáu tranh trả lời bằng 已经……了, bảng món mình thích nhất, bài vè 既便宜又好吃 và kế hoạch tiệc sinh nhật.",
      theme: "#c2456e", navLabel: "Những viên kem", startLabel: "Mua kem thôi", home: "../../index.html",
    },
    design: { concept: "a new ice-cream counter in a supermarket: strawberry pink and vanilla cream, chocolate brown for the deep parts, a mint scoop for everything you press", navigation: "a row of ice-cream cones, one for each part; the part you are in gets a cherry on top", signature: "the buy-one-get-one counter: buy an ice cream, pick the free gift, and the seller says the lines of the book's short speech", fonts: ["Coiny", "LXGW WenKai GB", "Andika"], palette: ["#c2456e", "#4a2318", "#fff3ea", "#8ed9c4", "#f2a93b"] },
    hero: { image: img("hero"), focus: "50% 40%" },
    lexicon: {
      /* earlier lessons */ "大家": "dà jiā", "老师": "lǎo shī", "再见": "zài jiàn", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "谢": "xiè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "什么": "shén me", "天": "tiān", "是": "shì", "很": "hěn", "一": "yī", "妈妈": "mā ma", "人": "rén", "的": "de", "这": "zhè", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "有": "yǒu", "个": "gè", "没": "méi", "两": "liǎng", "百": "bǎi", "书": "shū", "三": "sān", "五": "wǔ", "六": "liù", "八": "bā", "喜欢": "xǐ huan", "不喜欢": "bù xǐ huan", "今": "jīn", "会": "huì", "真": "zhēn", "去": "qù", "些": "xiē", "怎么": "zěn me", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "吧": "ba", "在": "zài", "电": "diàn", "影": "yǐng", "前": "qián", "能": "néng", "玩": "wán", "边": "biān", "一百": "yì bǎi", "女": "nǚ", "好吃": "hǎo chī", "两百": "liǎng bǎi", "这个": "zhè ge", "水": "shuǐ", "果": "guǒ", "我们": "wǒ men", "他": "tā", "还": "hái", "和": "hé", "爸爸": "bà ba", "岁": "suì", "星期": "xīng qī", "做": "zuò", "饭": "fàn", "电话": "diàn huà", "里": "li", "上": "shàng", "医生": "yī shēng", "唱": "chàng", "歌": "gē", "友": "yǒu", "朋": "péng", "问": "wèn", "说": "shuō", "小朋友": "xiǎo péng yǒu", "不想": "bù xiǎng", "觉": "jiào", "日": "rì", "下": "xià", "外": "wài", "漂亮": "piào liang", "了": "le", "来": "lái", "喝": "hē", "热": "rè", "看看": "kàn kan", "可": "kě", "打": "dǎ", "月": "yuè", "服务员": "fú wù yuán", "给": "gěi", "茶": "chá", "年": "nián", "写": "xiě", "都": "dōu", "话": "huà", "字": "zì", "她们": "tā men", "晚": "wǎn", "一本": "yì běn", "同学们": "tóng xué men", "九": "jiǔ", "爱": "ài", "住": "zhù", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "名": "míng", "妹妹": "mèi mei", "说一说": "shuō yi shuō", "现在": "xiàn zài", "小猫": "xiǎo māo", "小狗": "xiǎo gǒu", "游": "yóu", "间": "jiān", "是谁": "shì shéi", "过": "guò", "教": "jiào", "啊": "a", "起": "qǐ", "样": "yàng", "面": "miàn", "礼": "lǐ", "快": "kuài", "爸": "bà", "地": "de", "得": "de", "错": "cuò", "还没": "hái méi", "爷爷": "yé ye", "鱼": "yú", "动": "dòng", "着": "zhe", "儿": "ér", "等": "děng", "吃的": "chī de", "看书": "kàn shū", "漂": "piào", "孩": "hái", "跳": "tiào", "舞": "wǔ", "包": "bāo", "大大": "dà dà", "张": "zhāng", "小鸟": "xiǎo niǎo", "星期五": "xīng qī wǔ", "奶奶": "nǎi nai", "真好": "zhēn hǎo", "周": "zhōu", "照": "zhào", "子": "zi", "方": "fāng", "还有": "hái yǒu", "别的": "bié de", "什": "shén", "么": "me", "习": "xí", "戏": "xì", "我的": "wǒ de", "你的": "nǐ de", "姐": "jiě", "兴": "xìng", "告诉我": "gào su wǒ", "练": "liàn", "市": "shì", "下周": "xià zhōu", "自": "zì", "准": "zhǔn", "星": "xīng", "现": "xiàn", "苹": "píng", "喜": "xǐ", "欢": "huān", "期": "qī", "汉": "hàn", "干": "gàn", "为": "wèi", "园": "yuán", "选": "xuǎn", "太阳": "tài yáng", "亮": "liàng", "风": "fēng", "刮": "guā", "邻": "lín", "蛋": "dàn", "糕": "gāo", "奶": "nǎi", "想吃": "xiǎng chī", "然": "rán", "相": "xiàng", "吃了": "chī le", "方便": "fāng biàn", "员": "yuán", "熊猫": "xióng māo", "帮我": "bāng wǒ", "活": "huó", "当": "dāng", "爱吃": "ài chī", "一样高": "yí yàng gāo", "月亮": "yuè liang", "牛": "niú", "哈哈": "hā hā", "瓜": "guā", "八岁": "bā suì", "澡": "zǎo", "程": "chéng", "饿了": "è le", "活动": "huó dòng", "物": "wù", "得了": "de liǎo", "不好吃": "bù hǎo chī", "弹": "tán", "香": "xiāng", "货": "huò", "馆": "guǎn", "售": "shòu", "最爱喝": "zuì ài hē", "公": "gōng", "老虎": "lǎo hǔ", "巧": "qiǎo", "饼": "bǐng", "促销": "cù xiāo", "店员": "diàn yuán", "练一练": "liàn yi liàn", "猴子": "hóu zi", "标准": "biāo zhǔn", "洗了": "xǐ le", "不爱": "bú ài", "不好": "bù hǎo", "健": "jiàn", "连": "lián", "指": "zhǐ", "你爸": "nǐ bà", "给我": "gěi wǒ", "蕉": "jiāo", "台": "tái", "唱一唱": "chàng yi chàng", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "写一写": "xiě yi xiě", "龙": "lóng", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "弟": "dì", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "指一指": "zhǐ yi zhǐ", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "连一连": "lián yi lián", "怎": "zěn", "骆驼": "luò tuo", "怎么样了": "zěn me yàng le", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "好了": "hǎo le", "高了": "gāo le", "选一选": "xuǎn yi xuǎn", "汁": "zhī", "好吃不好吃": "hǎo chī bu hǎo chī", "真高": "zhēn gāo", "不漂亮": "bú piào liang", "太冷": "tài lěng", "西": "xī", "买什么": "mǎi shén me", "胖老虎": "pàng lǎo hǔ", "瘦老虎": "shòu lǎo hǔ", "没有了": "méi yǒu le", "买了": "mǎi le", "来了": "lái le", "最爱吃": "zuì ài chī", "我饿了": "wǒ è le", "护士叔叔": "hù shi shū shu", "饺": "jiǎo", "给你": "gěi nǐ", "听一听": "tīng yi tīng", "小蜥蜴": "xiǎo xī yì", "小蜈蚣": "xiǎo wú gōng", "这是": "zhè shì", "买的": "mǎi de", "刮风了": "guā fēng le", "吃一吃": "chī yi chī", "三百": "sān bǎi", "还想": "hái xiǎng", "有了": "yǒu le", "自己做": "zì jǐ zuò", "因": "yīn", "天上": "tiān shàng", "大明": "Dà míng", "狐狸": "hú li", "公鸡医生": "gōng jī yī shēng", "爱喝": "ài hē", "午": "wǔ", "兔子": "tù zi", "我都": "wǒ dōu", "熊猫宝宝": "xióng māo bǎo bao", "叶公": "Yè gōng", "哥": "gē", "告": "gào", "小红": "Xiǎo hóng", "居": "jū", "白阿姨": "Bái ā yí", "力": "lì", "你在": "nǐ zài", "这里的": "zhè li de", "这种蛋糕": "zhè zhǒng dàn gāo", "都喜欢": "dōu xǐ huan", "去北京了": "qù Běi jīng le", "习惯了": "xí guàn le", "惯": "guàn", "爸爸的": "bà ba de", "太冷了": "tài lěng le", "去买": "qù mǎi", "我是": "wǒ shì", "和朋友": "hé péng you",
      "冰激凌": "bīng jī líng", "冰": "bīng", "激": "jī", "凌": "líng", "既": "jì", "又": "yòu", "便宜": "pián yi", "很便宜": "hěn pián yi", "既好吃又便宜": "jì hǎo chī yòu pián yi", "既便宜又好吃": "jì pián yi yòu hǎo chī", "既好喝又便宜": "jì hǎo hē yòu pián yi", "好喝": "hǎo hē",
      "手表": "shǒu biǎo", "表": "biǎo", "一块手表": "yí kuài shǒu biǎo", "一块": "yí kuài", "块": "kuài", "记得": "jì de", "不记得了": "bú jì de le", "你记得吗": "nǐ jì de ma", "还记得": "hái jì de", "已经": "yǐ jīng", "已": "yǐ", "经": "jīng", "已经来了": "yǐ jīng lái le", "已经说过": "yǐ jīng shuō guo", "说过": "shuō guo",
      "办法": "bàn fǎ", "办": "bàn", "法": "fǎ", "有办法": "yǒu bàn fǎ", "想办法": "xiǎng bàn fǎ", "好办法": "hǎo bàn fǎ", "尝": "cháng", "尝一尝": "cháng yi cháng", "尝尝": "cháng chang", "看一看": "kàn yi kàn", "一口": "yì kǒu", "口": "kǒu",
      "饮料": "yǐn liào", "巧克力": "qiǎo kè lì", "饼干": "bǐng gān", "干": "gān", "玩具": "wán jù", "超市": "chāo shì", "玩具饼干": "wán jù bǐng gān", "巧克力蛋糕": "qiǎo kè lì dàn gāo", "蛋糕": "dàn gāo",
      "下周六": "xià zhōu liù", "周六": "zhōu liù", "生日": "shēng rì", "礼物": "lǐ wù", "送": "sòng", "送他": "sòng tā", "什么礼物": "shén me lǐ wù", "好呢": "hǎo ne", "呢": "ne", "漂亮的": "piào liang de", "去年": "qù nián", "一个": "yí gè", "大大的": "dà dà de", "不爱吃": "bú ài chī", "帮": "bāng", "女儿": "nǚ ér", "为什么": "wèi shén me", "给爸爸": "gěi bà ba",
      "新出的": "xīn chū de", "新": "xīn", "出": "chū", "买一送一": "mǎi yī sòng yī", "买": "mǎi", "可以": "kě yǐ", "还可以": "hái kě yǐ", "想要": "xiǎng yào", "要": "yào", "健康": "jiàn kāng", "好玩": "hǎo wán", "最爱": "zuì ài", "最": "zuì", "我最爱吃": "wǒ zuì ài chī", "我最爱喝": "wǒ zuì ài hē",
      "没有": "méi yǒu", "已经没有了": "yǐ jīng méi yǒu le", "牛奶": "niú nǎi", "九点": "jiǔ diǎn", "洗澡": "xǐ zǎo", "洗": "xǐ", "北京": "Běi jīng", "习惯": "xí guàn", "腿": "tuǐ", "怎么样": "zěn me yàng", "他们": "tā men", "出来": "chū lai", "觉得": "jué de", "电影": "diàn yǐng", "演完了": "yǎn wán le", "演": "yǎn", "完": "wán", "钱": "qián", "哥哥": "gē ge", "弟弟": "dì di", "孩子": "hái zi",
      "今天": "jīn tiān", "高兴": "gāo xìng", "面包": "miàn bāo", "饺子": "jiǎo zi", "果汁": "guǒ zhī", "苹果": "píng guǒ", "西瓜": "xī guā", "香蕉": "xiāng jiāo", "什么我都喜欢吃": "shén me wǒ dōu xǐ huan chī", "哈": "hā",
      "生日会": "shēng rì huì", "计划": "jì huà", "家里": "jiā li", "公园": "gōng yuán", "饭馆": "fàn guǎn", "星期六": "xīng qī liù", "星期天": "xīng qī tiān", "下午": "xià wǔ", "上午": "shàng wǔ", "晚上": "wǎn shang", "十个": "shí gè", "同学": "tóng xué", "家人": "jiā rén", "朋友": "péng you",
      "唱歌": "chàng gē", "跳舞": "tiào wǔ", "玩游戏": "wán yóu xì", "游戏": "yóu xì", "一起": "yì qǐ", "照相": "zhào xiàng", "生日歌": "shēng rì gē", "一百块": "yì bǎi kuài", "两百块": "liǎng bǎi kuài", "三百块": "sān bǎi kuài", "请": "qǐng", "用": "yòng", "还要": "hái yào", "时间": "shí jiān", "地方": "dì fang", "十岁": "shí suì",
      "饿": "è", "有没有": "yǒu méi yǒu", "这些": "zhè xiē", "花": "huā", "请问": "qǐng wèn", "汉字": "hàn zì", "读": "dú", "这种": "zhè zhǒng", "种": "zhǒng", "不错": "bú cuò", "买点儿": "mǎi diǎn r", "你爸爸": "nǐ bà ba", "天气": "tiān qì", "冷": "lěng", "喝杯": "hē bēi", "热茶": "rè chá", "杯": "bēi",
      "只": "zhǐ", "拿": "ná", "别": "bié", "告诉": "gào su", "你看": "nǐ kàn", "书上": "shū shang", "写着": "xiě zhe", "名字": "míng zi", "听": "tīng", "谁": "shéi", "弹钢琴": "tán gāng qín", "钢琴": "gāng qín", "给弟弟": "gěi dì di", "跟": "gēn", "一样": "yí yàng", "高": "gāo",
      "那": "nà", "给你吧": "gěi nǐ ba", "照张相": "zhào zhāng xiàng", "姐姐": "jiě jie", "等一等": "děng yi děng", "打个电话": "dǎ ge diàn huà", "外面": "wài mian", "刮风": "guā fēng",
      "我们给她": "wǒ men gěi tā", "我去买杯饮料": "wǒ qù mǎi bēi yǐn liào", "再吃": "zài chī", "邻居": "lín jū", "张叔叔": "Zhāng shū shu", "叔叔": "shū shu", "谢谢": "xiè xie", "别吃了": "bié chī le", "三块": "sān kuài", "当然": "dāng rán", "以前": "yǐ qián", "住在": "zhù zài", "我们家": "wǒ men jiā", "旁边": "páng biān", "买书": "mǎi shū", "真好吃": "zhēn hǎo chī", "您": "nín", "自己": "zì jǐ", "做的": "zuò de",
      "特别": "tè bié", "这里": "zhè lǐ", "水果": "shuǐ guǒ", "真便宜": "zhēn pián yi", "那种": "nà zhǒng", "去北京": "qù Běi jīng", "问问": "wèn wen", "邻居家": "lín jū jiā",
      "下个月": "xià ge yuè", "谁的": "shéi de", "好啊": "hǎo a", "爱看书": "ài kàn shū", "一本书": "yì běn shū", "本": "běn", "因为": "yīn wèi", "那个": "nà ge", "我要": "wǒ yào", "好": "hǎo", "你想要什么": "nǐ xiǎng yào shén me", "售货员": "shòu huò yuán",
      "常": "cháng", "长": "cháng", "以": "yǐ", "衣": "yī", "记": "jì", "几": "jǐ", "己": "jǐ", "半": "bàn", "班": "bān", "宜": "yí", "便": "pián",
    },
    cast: {
      mama: { zh: "妈妈", vi: "Mẹ", image: "../_cast/assets/img/face-yct-mama.webp", voice: "zh-CN-XiaoxiaoNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
      baba: { zh: "爸爸", vi: "Bố", image: "../_cast/assets/img/face-yct-baba.webp", voice: "zh-CN-YunjianNeural" },
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
      didi: { zh: "弟弟", vi: "Em trai", image: "../_cast/assets/img/face-yct-didi.webp", voice: "zh-CN-YunxiaNeural" },
      shouhuo: { zh: "售货员", vi: "Anh bán kem", image: img("face-shouhuo"), voice: "zh-CN-YunxiNeural" },
    },
    lessons: [
      {
        id: "1", time: "读一读", zh: "送什么礼物好呢", tone: "sòng shén me lǐ wù hǎo ne", title: "Quà sinh nhật cho bố", say: "我们送他什么礼物好呢？", place: "Mẹ và Nguyệt Nguyệt đi ngang qua tiệm bánh. Thứ Bảy tuần sau là sinh nhật bố, tặng bố gì đây?", image: img("scene-1"), book: "Sách trang 67 và 68",
        dialogue: [["mama", "下周六是你爸爸的生日，我们送他什么礼物好呢？", "Thứ Bảy tuần sau là sinh nhật bố con, mình tặng bố quà gì thì hay nhỉ?"], ["yueyue", "送一块漂亮的手表吧。", "Tặng bố một chiếc đồng hồ thật đẹp đi ạ."], ["mama", "你不记得了？去年我们已经送他手表了。", "Con không nhớ à? Năm ngoái mình tặng bố đồng hồ rồi."], ["yueyue", "送一个大大的巧克力蛋糕。", "Tặng bố một cái bánh sô-cô-la thật to."], ["mama", "爸爸不爱吃巧克力。", "Bố không thích ăn sô-cô-la."], ["yueyue", "我有办法，我帮爸爸吃。", "Con có cách rồi, con ăn giúp bố."]],
        words: [
          w("手表", "shǒubiǎo", "danh từ", "đồng hồ đeo tay", "watch", "thủ biểu", "w-shoubiao", [["一块手表", "một chiếc đồng hồ"]], "Đồng hồ đếm bằng 块: 一块手表."),
          w("记得", "jìde", "động từ", "nhớ", "remember", "ký đắc", "w-jide", [["你记得吗？", "Bạn có nhớ không?"], ["不记得了", "không nhớ nữa"]], "得 ở đây đọc nhẹ: de."),
          w("已经", "yǐjīng", "phó từ", "đã, … rồi", "already", "dĩ kinh", "w-yijing", [["已经来了", "đến rồi"], ["已经说过", "đã nói rồi"]], "已 (yǐ) khác 己 (jǐ) trong 自己: nét đầu của 已 dính lên trên."),
          w("办法", "bànfǎ", "danh từ", "cách, cách làm", "way (of doing something)", "biện pháp", "w-banfa", [["有办法", "có cách"], ["想办法", "nghĩ cách"], ["好办法", "cách hay"]]),
          w("巧克力", "qiǎokèlì", "danh từ", "sô-cô-la", "chocolate", "xảo khắc lực", "w-qiaokeli", [["巧克力蛋糕", "bánh sô-cô-la"]]),
        ],
        grammar: [
          { title: "已经……了: đã … rồi", formula: ["我们", "已经", "送他手表", "了"], image: img("w-yijing"), vi: "Việc đã làm xong thì đặt 已经 trước việc đó, thêm 了 ở cuối câu.",
            arrows: [{ from: "去年我们送他手表了。", to: "去年我们已经送他手表了。", why: "Thêm 已经: việc này xong từ lâu rồi." }, { from: "我们已经送他手表。", to: "我们已经送他手表了。", why: "Nhớ có 了 ở cuối câu.", fix: true }, { from: "我们已经送他手表了。", to: "他已经来了。", why: "Đổi việc ở giữa: bạn ấy đến rồi." }],
            ex: [["你不记得了？去年我们已经送他手表了。", "Con không nhớ à? Năm ngoái mình tặng bố đồng hồ rồi."]], build: [["去年", "năm ngoái"], ["我们", "mình"], ["已经", "đã"], ["送他手表", "tặng bố đồng hồ"], ["了。", "rồi"]], buildVi: "Năm ngoái mình tặng bố đồng hồ rồi." },
          { title: "送 + ai + quà gì", formula: ["我们", "送", "他", "什么礼物", "好呢？"], image: img("g-cake"), vi: "Tặng ai cái gì: 送, rồi người nhận, rồi món quà. Chưa biết tặng gì thì hỏi 送他什么礼物好呢？",
            arrows: [{ from: "我们送什么礼物他？", to: "我们送他什么礼物？", why: "Người nhận đứng ngay sau 送.", fix: true }, { from: "我们送他什么礼物？", to: "我们送他什么礼物好呢？", why: "Thêm 好呢: tặng gì thì hay nhỉ?" }, { from: "送一块漂亮的手表吧。", to: "送一个大大的巧克力蛋糕。", why: "Đồng hồ đếm bằng 块, bánh đếm bằng 个." }],
            ex: [["送一块漂亮的手表吧。", "Tặng bố một chiếc đồng hồ thật đẹp đi ạ."]], build: [["我们", "mình"], ["送他", "tặng bố"], ["什么礼物", "quà gì"], ["好呢？", "thì hay nhỉ?"]], buildVi: "Mình tặng bố quà gì thì hay nhỉ?" },
        ],
        strokes: ["已", "记"],
      },
      {
        id: "2", time: "说一说", zh: "新出的冰激凌", tone: "xīn chū de bīng jī líng", title: "Anh bán kem ở siêu thị", say: "既好吃又便宜！", place: "Trong siêu thị vừa có quầy kem mới. Anh bán kem mời mọi người xem thử, nếm thử.", image: img("scene-2"), book: "Sách trang 67 và 69",
        dialogue: [["shouhuo", "冰激凌！冰激凌！新出的冰激凌！", "Kem đây! Kem đây! Kem mới ra đây!"], ["shouhuo", "看一看，尝一尝！既好吃又便宜！", "Xem thử đi, nếm thử đi! Vừa ngon lại vừa rẻ!"], ["shouhuo", "现在买一送一，买冰激凌可以送饼干，还可以送饮料。", "Bây giờ mua một tặng một: mua kem được tặng bánh quy, còn được tặng nước uống nữa."], ["shouhuo", "什么？你想要玩具？我们有玩具饼干！", "Gì cơ? Em muốn đồ chơi à? Ở đây có bánh quy hình đồ chơi đấy!"]],
        words: [
          w("超市", "chāoshì", "danh từ", "siêu thị", "supermarket", "siêu thị", "w-chaoshi", [["去超市", "đi siêu thị"]]),
          w("冰激凌", "bīngjīlíng", "danh từ", "kem (que, ốc quế)", "ice cream", "băng kích lăng", "w-bingjiling", [["买冰激凌", "mua kem"]]),
          w("尝", "cháng", "động từ", "nếm", "taste", "thường", "w-chang", [["尝一尝", "nếm thử"]]),
          { ...w("既……又……", "jì……yòu……", "liên từ", "vừa … vừa …", "both … and …", "ký … hựu …", "w-jiyou", [["既好吃又便宜", "vừa ngon vừa rẻ"]]), say: "既好吃又便宜" },
          w("便宜", "piányi", "tính từ", "rẻ", "cheap", "tiện nghi", "w-pianyi", [["很便宜", "rất rẻ"]], "便宜 đọc pián, không đọc biàn như 方便."),
        ],
        grammar: [
          { title: "既……又……: vừa … vừa …", formula: ["冰激凌", "既", "好吃", "又", "便宜"], image: img("w-jiyou"), vi: "Khen hai điều cùng lúc: 既 trước điều thứ nhất, 又 trước điều thứ hai, giống “vừa … vừa …”.",
            arrows: [{ from: "冰激凌好吃，便宜。", to: "冰激凌既好吃又便宜。", why: "Nối hai điều tốt bằng 既……又……." }, { from: "冰激凌又好吃既便宜。", to: "冰激凌既好吃又便宜。", why: "既 đứng trước, 又 đứng sau.", fix: true }, { from: "冰激凌既好吃又便宜。", to: "这种饮料既好喝又便宜。", why: "Đồ uống thì nói 好喝." }],
            ex: [["这种饮料既好喝又便宜。", "Loại nước này vừa ngon vừa rẻ."]], build: [["冰激凌", "kem"], ["既好吃", "vừa ngon"], ["又便宜。", "vừa rẻ"]], buildVi: "Kem vừa ngon vừa rẻ." },
          { title: "尝一尝, 看一看: thử một chút", formula: ["尝", "一", "尝"], image: img("w-chang"), vi: "Nói một việc hai lần, ở giữa có 一: làm thử một chút. 尝一尝 là nếm thử, 看一看 là xem thử.",
            arrows: [{ from: "尝", to: "尝一尝", why: "Nếm thử một chút." }, { from: "看", to: "看一看", why: "Xem thử một chút." }, { from: "你尝一尝这种饼干。", to: "你尝尝这种饼干。", why: "Nói gọn cũng được: 尝尝." }],
            ex: [["看一看，尝一尝！既好吃又便宜！", "Xem thử đi, nếm thử đi! Vừa ngon lại vừa rẻ!"]], build: [["看一看，", "xem thử"], ["尝一尝！", "nếm thử"]], buildVi: "Xem thử đi, nếm thử đi!" },
        ],
        maker: { zh: "我是售货员", vi: "Làm người bán hàng", note: "Sách bảo: bạn là người bán hàng trong siêu thị, hãy mời các bạn mua. Chọn món và hai điều tốt, rồi rao thật to!",
          rows: [{ vi: "Bán gì?", opts: [["冰激凌", "冰激凌", "kem", img("w-bingjiling")], ["巧克力", "巧克力", "sô-cô-la", img("w-qiaokeli")], ["饼干", "饼干", "bánh quy", img("w-binggan")], ["饮料", "饮料", "nước uống", img("w-yinliao")]] }, { vi: "Vừa …", opts: [["好吃", "好吃", "ngon"], ["漂亮", "漂亮", "đẹp"]] }, { vi: "vừa …", opts: [["便宜", "便宜", "rẻ"], ["健康", "健康", "tốt cho sức khỏe"]] }],
          out: ([p, a, b]) => { const x = p === "饮料" && a === "好吃" ? "好喝" : a; return [`${p}！${p}！新出的${p}！看一看，尝一尝！既${x}又${b}！`, `${P[p]} đây! ${P[p]} đây! ${P[p]} mới ra đây! Xem thử đi, nếm thử đi! Vừa ${Q[x]} vừa ${Q[b]}!`]; } },
        strokes: ["尝", "宜"],
      },
      {
        id: "3", time: "说一说", zh: "我已经洗了", tone: "wǒ yǐ jīng xǐ le", title: "Đã … rồi! Món mình thích nhất", say: "我已经洗了。", place: "Sáu bức tranh, sáu câu hỏi: trả lời bằng 已经……了. Rồi kể món mình thích nhất và vì sao.", image: img("scene-3"), book: "Sách trang 67, 70 và 71",
        words: [
          w("饼干", "bǐnggān", "danh từ", "bánh quy", "cookie", "bính can", "w-binggan", [["一块饼干", "một cái bánh quy"]]),
          w("饮料", "yǐnliào", "danh từ", "đồ uống, nước uống", "beverage", "ẩm liệu", "w-yinliao", [["买杯饮料", "mua cốc nước"]]),
          w("玩具", "wánjù", "danh từ", "đồ chơi", "toy", "ngoạn cụ", "w-wanju", [["一个玩具", "một món đồ chơi"]]),
        ],
        grammar: [],
        fav: { items: FAV, say: favSay, why: { 好吃: "ngon", 好喝: "ngon", 好玩: "vui", 便宜: "rẻ", 漂亮: "đẹp", 健康: "tốt cho sức khỏe" } },
        match: { zh: "说一说", vi: "Trả lời bằng 已经……了", note: "Nhìn tranh, đọc câu hỏi, rồi chọn câu trả lời A đến F. Đọc to câu trả lời có 已经……了.",
          bank: [["A", null, "我已经习惯了", "tớ quen rồi"], ["B", null, "已经没有了", "hết rồi"], ["C", null, "电影已经演完了", "phim chiếu xong rồi"], ["D", null, "我已经没有钱了", "anh hết tiền rồi"], ["E", null, "我已经洗了", "con tắm rồi"], ["F", null, "我的腿已经好了", "chân tớ khỏi rồi"]],
          items: [
            { kind: "pick", image: img("say-1"), lines: [["baba", "还有牛奶吗？"], ["mingming", "___。"]], a: "B", vi: "Còn sữa không? Hết rồi ạ.", why: "Tủ lạnh trống trơn." },
            { kind: "pick", image: img("say-2"), lines: [["mama", "九点了，快洗澡吧！"], ["yueyue", "___。"]], a: "E", vi: "Chín giờ rồi, đi tắm nhanh lên! Con tắm rồi ạ.", why: "Bạn gái nghĩ: mình vừa tắm xong." },
            { kind: "pick", image: img("say-3"), lines: [["yueyue", "你在北京习惯了吗？"], ["mingming", "___。"]], a: "A", vi: "Bạn ở Bắc Kinh quen chưa? Tớ quen rồi.", why: "Bạn trai vui vẻ nghe điện thoại." },
            { kind: "pick", image: img("say-4"), lines: [["mingming", "你的腿怎么样了？"], ["xingxing", "___。"]], a: "F", vi: "Chân cậu thế nào rồi? Chân tớ khỏi rồi.", why: "Hai bạn lại ôm bóng đi đá bóng." },
            { kind: "pick", image: img("say-5"), lines: [["mingming", "他们怎么出来了？"], ["yueyue", "我觉得___。"]], a: "C", vi: "Sao họ ra cả rồi? Tớ nghĩ phim chiếu xong rồi.", why: "Mọi người đi ra khỏi rạp chiếu phim." },
            { kind: "pick", image: img("say-6"), lines: [["didi", "哥哥，我还想要一个冰激凌。"], ["mingming", "___。"]], a: "D", vi: "Anh ơi, em còn muốn một cây kem nữa. Anh hết tiền rồi.", why: "Ví của anh trống trơn." },
          ] },
        strokes: ["既", "又"],
      },
      {
        id: "4", time: "唱一唱", zh: "既便宜又好吃", tone: "jì pián yi yòu hǎo chī", title: "Bài vè đồ ăn và tiệc sinh nhật", say: "既便宜又好吃！", place: "Đọc bài vè đồ ăn thật vui, rồi cả nhóm lên kế hoạch tiệc sinh nhật cho cặp song sinh Bob và Jane.", image: img("scene-4"), book: "Sách trang 71 và 72", words: [], grammar: [], strokes: ["饼", "干"],
        song: { zh: "既便宜又好吃", vi: "Bài vè: Vừa rẻ lại vừa ngon", image: img("song-chant"), act: "Đọc đến 吃 thì làm động tác ăn, đến 喝 thì làm động tác uống, đến 哈哈哈 thì cười thật to.", note: "Đọc theo nhịp vỗ tay. Mỗi món ăn là một tiếng vỗ.",
          lines: [["饼干、巧克力、饮料，", "Bánh quy, sô-cô-la, nước uống,", "Chỉ từng món"], ["吃、吃、吃，喝、喝、喝。", "Ăn, ăn, ăn, uống, uống, uống.", "Ăn rồi uống"], ["今天我真高兴。", "Hôm nay tớ vui quá.", "Vỗ tay"], ["面包、蛋糕和饺子，", "Bánh mì, bánh ngọt và sủi cảo,", "Đếm ngón tay"], ["牛奶、果汁、冰激凌，", "Sữa, nước ép, kem,", "Đếm ngón tay"], ["苹果、西瓜和香蕉，", "Táo, dưa hấu và chuối,", "Đếm ngón tay"], ["什么我都喜欢吃！", "Món gì tớ cũng thích ăn!", "Xoa bụng"], ["哈哈哈哈哈哈，哈哈哈哈哈哈，", "Ha ha ha ha ha ha, ha ha ha ha ha ha,", "Cười thật to"], ["既便宜又好吃！", "Vừa rẻ lại vừa ngon!", "Giơ ngón cái"]] },
        party: { name: "Bob và Jane", rows: PARTY },
      },
      {
        id: "5", time: "练一练", zh: "你尝一口", tone: "nǐ cháng yì kǒu", title: "Làm bài trong sách", say: "这种蛋糕特别好吃，你尝一口。", place: "Tiệc xong rồi. Ngồi bên quầy kem, làm bài kiểm tra trong sách nào.", image: img("scene-5"), book: "Sách trang 73 và 74", words: [], grammar: [], strokes: ["办"],
        ears: [
          { image: img("test-1"), o: ["我不想喝牛奶，我想吃冰激凌。", "我饿了，有没有饼干？", "这些花是给你妈妈买的。"], a: "A", vi: "Tớ không muốn uống sữa, tớ muốn ăn kem.", why: "Bạn gái đang ăn kem." },
          { image: img("test-2"), o: ["请问，这个汉字怎么读？", "这种面包不错，买点儿尝一尝吧！", "天气太冷了，我想喝杯热茶。"], a: "B", vi: "Loại bánh mì này ngon, mua một ít nếm thử đi!", why: "Trong tranh là bánh mì." },
          { image: img("test-3"), o: ["我只拿一块饼干，别告诉我妈。", "你看，书上写着我的名字呢！", "听，谁在弹钢琴？"], a: "A", vi: "Tớ chỉ lấy một cái bánh quy thôi, đừng nói với mẹ tớ nhé.", why: "Bạn gái lấy trộm bánh quy, ra dấu “suỵt”." },
          { image: img("test-4"), o: ["妈妈今天给弟弟买了一个玩具。", "我跟哥哥一样高了。", "我尝尝，看看好吃不好吃。"], a: "C", vi: "Để tớ nếm thử xem có ngon không.", why: "Bạn gái đang nếm bánh kem." },
          { image: img("test-5"), o: ["你想吃苹果？那给你吧。", "你能帮我照张相吗？", "这是姐姐买的巧克力。"], a: "A", vi: "Bạn muốn ăn táo à? Vậy cho bạn này.", why: "Bạn gái đưa quả táo ra." },
          { image: img("test-6"), o: ["等一等，我打个电话。", "外面又刮风了！", "这种饮料既好喝又便宜。"], a: "C", vi: "Loại nước này vừa ngon vừa rẻ.", why: "Bạn trai đang uống nước." },
        ],
        test: { zh: "读一读，连一连", vi: "Đọc rồi nối câu", note: "Đọc từng câu 1 đến 5, rồi chọn câu A đến E nói ngay trước nó.",
          bank: [["A", null, "我们给她买什么礼物好呢？", "Mình mua quà gì cho bạn ấy thì hay nhỉ?"], ["B", null, "我去买杯饮料，你要吗？", "Tớ đi mua cốc nước, cậu có lấy không?"], ["C", null, "你尝尝这种饼干怎么样？", "Cậu nếm thử loại bánh quy này xem sao?"], ["D", null, "妈妈，我可以再吃一块巧克力吗？", "Mẹ ơi, con ăn thêm một miếng sô-cô-la được không?"], ["E", null, "你还记得邻居张叔叔吗？", "Cậu còn nhớ chú Trương hàng xóm không?"]],
          items: [
            { kind: "pick", lines: [["a", "___"], ["b", "给我买个冰激凌吧，谢谢！"]], a: "B", vi: "Mua cho tớ một cây kem nhé, cảm ơn!", why: "Bạn hỏi có lấy gì không, mình nhờ mua kem." },
            { kind: "pick", lines: [["a", "___"], ["b", "别吃了，你已经吃了三块了。"]], a: "D", vi: "Đừng ăn nữa, con ăn ba miếng rồi.", why: "Xin ăn thêm sô-cô-la, mẹ nói đã ăn ba miếng rồi." },
            { kind: "pick", lines: [["a", "___"], ["b", "当然记得，以前他住在我们家旁边。"]], a: "E", vi: "Nhớ chứ, trước đây chú ấy ở cạnh nhà mình.", why: "Hỏi 还记得吗, đáp 当然记得." },
            { kind: "pick", lines: [["a", "___"], ["b", "买书吧。"]], a: "A", vi: "Mua sách đi.", why: "Hỏi mua quà gì, đáp mua sách." },
            { kind: "pick", lines: [["a", "___"], ["b", "真好吃！这是您自己做的吗？"]], a: "C", vi: "Ngon thật! Cái này bác tự làm ạ?", why: "Nếm bánh quy xong khen ngon." },
          ] },
        pen: [
          { t: "这种蛋糕特别好吃，你___一口。", py: "cháng", o: ["常", "尝", "长"], a: "尝", vi: "Loại bánh này ngon lắm, cậu nếm một miếng đi." },
          { t: "这里的水果真便___！", py: "yi", o: ["宜", "以", "衣"], a: "宜", vi: "Hoa quả ở đây rẻ thật!" },
          { t: "那种饮料___好喝又健康。", py: "jì", o: ["记", "既", "几"], a: "既", vi: "Loại nước đó vừa ngon vừa tốt cho sức khỏe." },
          { t: "他___经去北京了。", py: "yǐ", o: ["己", "以", "已"], a: "已", vi: "Bạn ấy đi Bắc Kinh rồi." },
          { t: "我有___法了！我们可以去邻居家问问。", py: "bàn", o: ["半", "办", "班"], a: "办", vi: "Tớ có cách rồi! Mình có thể sang nhà hàng xóm hỏi thử." },
        ],
        tricky: [["ch", "cháng", "Cong lưỡi, bật hơi mạnh, giọng đi lên.", "尝"], ["j", "jì", "Đọc gần như “chi”, không bật hơi, giọng rơi.", "既"], ["q", "qiǎo", "Bật hơi mạnh, giọng xuống rồi lên.", "巧"], ["p", "pián", "Bật hơi mạnh, như thổi bay tờ giấy, giọng đi lên.", "便"]],
      },
    ],
    walk: { intro: "Đi qua sáu quầy trong siêu thị. Nói đúng câu thì được một viên kem.", got: "Thêm một viên kem!", all: "Sáu viên kem chồng cao trên ốc quế!", some: "Được {n} viên kem rồi. Đi thêm một vòng cho đủ sáu viên nhé.",
      stops: [
        { time: "1", vi: "Hỏi mẹ: mình tặng bố quà gì thì hay?", a: "我们送他什么礼物好呢？", o: ["我们送什么礼物他？", "我们送他礼物什么好呢？"] }, { time: "2", vi: "Năm ngoái mình tặng bố đồng hồ rồi.", a: "去年我们已经送他手表了。", o: ["去年我们送他已经手表了。", "去年我们已经送他手表。"] }, { time: "3", vi: "Con có cách rồi, con ăn giúp bố.", a: "我有办法，我帮爸爸吃。", o: ["我没有办法，我帮爸爸吃。", "我有办法，爸爸帮我吃。"] },
        { time: "4", vi: "Kem vừa ngon lại vừa rẻ.", a: "冰激凌既好吃又便宜。", o: ["冰激凌又好吃既便宜。", "冰激凌既好喝又便宜。"] }, { time: "5", vi: "Mời mọi người nếm thử.", a: "看一看，尝一尝！", o: ["看看一，尝尝一！", "看一看，吃一吃！"] }, { time: "6", vi: "Mẹ giục đi tắm. Nói: con tắm rồi.", a: "我已经洗了。", o: ["我已经洗。", "我还没洗。"] },
      ] },
    cando: [["Hỏi nên tặng quà gì", "我们送他什么礼物好呢？"], ["Nói việc đã xong", "去年我们已经送他手表了。"], ["Khen hai điều cùng lúc", "冰激凌既好吃又便宜。"], ["Mời nếm thử", "看一看，尝一尝！"], ["Nói món mình thích nhất", "我最爱吃巧克力。"]],
    questions: [
      mc("1", "Khi nào là sinh nhật bố?", "下周六", ["今天", "去年"], "下周六是你爸爸的生日。"), mc("1", "Vì sao mẹ không muốn tặng đồng hồ?", "去年已经送了", ["手表不漂亮", "爸爸不喜欢手表"], "去年我们已经送他手表了。"), mc("1", "女儿为什么想送巧克力蛋糕给爸爸？", "她想帮爸爸吃", ["爸爸爱吃巧克力", "蛋糕很便宜"], "爸爸不爱吃巧克力。我有办法，我帮爸爸吃。"), or("1", "Xếp câu: Năm ngoái mình tặng bố đồng hồ rồi.", ["去年", "我们", "已经", "送他手表", "了。"]), li("1", "手表", "手表", ["记得", "办法"]), tn("1", "记得", "jìde", ["jíde", "jǐde"]),
      mc("2", "买冰激凌可以送什么？", "饼干和饮料", ["手表", "巧克力蛋糕"], "买冰激凌可以送饼干，还可以送饮料。"), mc("2", "Bạn nhỏ muốn đồ chơi. Anh bán kem có gì?", "玩具饼干", ["玩具", "饮料"], "我们有玩具饼干！"), or("2", "Xếp câu: Kem vừa ngon lại vừa rẻ.", ["冰激凌", "既", "好吃", "又", "便宜。"]), li("2", "便宜", "便宜", ["冰激凌", "超市"]), tn("2", "尝", "cháng", ["chāng", "chàng"]), tf("2", "“买一送一” là mua một tặng một.", "Đúng"),
      mc("3", "还有牛奶吗？ (tủ lạnh trống trơn)", "已经没有了。", ["已经好了。", "我已经洗了。"]), mc("3", "九点了，快洗澡吧！", "我已经洗了。", ["我已经习惯了。", "电影已经演完了。"]), or("3", "Xếp câu: Chân tớ khỏi rồi.", ["我的腿", "已经", "好", "了。"]), li("3", "饮料", "饮料", ["饼干", "玩具"]), tn("3", "饼干", "bǐnggān", ["bīnggān", "bìnggān"]),
      mc("4", "Trong bài vè, món nào được nhắc đến?", "西瓜", ["手表", "玩具"]), mc("4", "Bài vè kết thúc bằng câu nào?", "既便宜又好吃！", ["既好吃又便宜！", "今天我真高兴。"]), tf("4", "Trong bài vè, bạn nhỏ chỉ thích ăn bánh quy.", "Sai", "什么我都喜欢吃！"), li("4", "香蕉", "香蕉", ["西瓜", "苹果"]), mc("4", "Tiệc sinh nhật Bob và Jane mấy tuổi?", "十岁", ["九岁", "八岁"]),
      mc("5", "这种蛋糕特别好吃，你___一口。", "尝", ["常", "长"]), mc("5", "他___经去北京了。", "已", ["己", "以"]), mc("5", "你还记得邻居张叔叔吗？", "当然记得，以前他住在我们家旁边。", ["买书吧。", "真好吃！"]), li("5", "巧克力", "巧克力", ["饼干", "冰激凌"]), tf("5", "“别吃了，你已经吃了三块了” là bảo ăn thêm đi.", "Sai", "别吃了: đừng ăn nữa."),
    ],
    extraSay: [
      "现在买一送一！你想要什么？", "我要饼干。", "我要饮料。", "我想要玩具。", "好！买冰激凌送饼干。", "好！买冰激凌送饮料。",
      "送一本书吧。", "好啊，爸爸爱看书。", "下个月是谁的生日？你想送他什么礼物？为什么？",
      ...[["巧克力", "吃"], ["冰激凌", "吃"], ["饼干", "吃"], ["饮料", "喝"]].map(([x, v]) => `我最爱${v}${x}。`), "我最爱玩具。",
      "超市", "手表", "记得", "已经", "办法", "尝", "便宜", "饼干", "饮料", "玩具", "冰激凌", "巧克力",
      ...FAV.flatMap((f) => f[4].flatMap((a) => f[4].filter((b) => b !== a).map((b) => favSay(f, a, b)))),
      ...PARTY.flatMap((r) => r.opts.map(([x, v]) => r.say(x, v)[0])),
    ],
  };
  /* the sentences of the book's test that this unit's own games say (play.js: ears, pen) */
  const T = window.PCA_UNIT.lessons[4]; window.PCA_UNIT.extraSay.push(...T.ears.flatMap((e) => e.o), ...T.pen.map((p) => p.t.replace("___", p.a)));
})();
