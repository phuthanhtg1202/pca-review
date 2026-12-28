/* YCT 6 (YCT标准教程 6), Lesson 12: 以后要注意。 All content of the review page and the presentation. Source: book pages 93–100,
   the vocabulary list, the text translations, test scripts and answers at the back of the book. For children of about 8 to 12. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  /* the six signs on the road (landing and part 2) */
  const RULES = [["不要从高的地方向下跳！", "Không được nhảy từ chỗ cao xuống!", "sign-1"], ["不要跑到路中间！", "Không được chạy ra giữa đường!", "sign-2"], ["不要爬树！", "Không được trèo cây!", "sign-3"], ["坐地铁时要排队上车。", "Đi tàu điện ngầm phải xếp hàng lên tàu.", "sign-4"], ["东西必须洗干净再吃。", "Đồ ăn phải rửa sạch rồi mới ăn.", "sign-5"], ["要有礼貌。", "Phải lễ phép.", "sign-6"]];
  /* 把 (book page 96): the thing, what happened to it */
  const BA = [["杯子", "打破", "ba-1", "Bạn ấy làm vỡ cái cốc rồi."], ["生词", "记住", "ba-2", "Bạn ấy nhớ hết từ mới rồi."], ["果汁", "喝完", "ba-3", "Bạn ấy uống hết nước hoa quả rồi."], ["足球", "踢飞", "ba-4", "Bạn ấy đá bay quả bóng rồi."], ["椅子", "搬走", "ba-5", "Bạn ấy bê cái ghế đi rồi."]];
  /* right or wrong (book page 97) */
  const DECIDE = [["他很有礼貌。", "Bạn ấy rất lễ phép.", true, "做得很好！", "Làm tốt lắm!", "d-1"], ["他们在爬树，太危险了。", "Các bạn ấy đang trèo cây, nguy hiểm quá.", false, "不要爬树！", "Đừng trèo cây!", "d-2"], ["大家排队上车。", "Mọi người xếp hàng lên xe.", true, "做得很好！", "Làm tốt lắm!", "d-3"], ["他从高的地方向下跳。", "Bạn ấy nhảy từ chỗ cao xuống.", false, "太危险了，小心！", "Nguy hiểm quá, cẩn thận!", "d-4"], ["他在图书馆大声说话。", "Bạn ấy nói to trong thư viện.", false, "请安静！", "Xin giữ yên lặng!", "d-5"], ["他吃得太快了。", "Bạn ấy ăn nhanh quá.", false, "慢一点儿！", "Chậm lại một chút!", "d-6"]];
  /* impolite here? (book page 97): three places, three impolite things and one good one each */
  const PLACES = [
    ["在图书馆", "Ở thư viện", "pl-1", [["大声说话", "nói to", 1], ["安静地看书", "đọc sách yên lặng", 0], ["跑来跑去", "chạy qua chạy lại", 1], ["在书上画画儿", "vẽ lên sách", 1]]],
    ["吃饭的时候", "Trong bữa ăn", "pl-2", [["一边吃饭一边看电视", "vừa ăn vừa xem ti vi", 1], ["不等奶奶就先吃", "không chờ bà đã ăn trước", 1], ["吃东西的时候大声说话", "vừa nhai vừa nói to", 1], ["请爷爷奶奶先吃", "mời ông bà ăn trước", 0]]],
    ["在教室", "Trong lớp học", "pl-3", [["认真听老师说话", "chăm chú nghe thầy cô nói", 0], ["上课的时候睡觉", "ngủ trong giờ học", 1], ["上课的时候吃东西", "ăn trong giờ học", 1], ["在桌子上画画儿", "vẽ lên bàn", 1]]],
  ];
  const TRUTH = [
    { say: "下次一定注意别迟到，如果刚才早点儿起床，我们就不会迟到了。", star: "我们准时到了。", starVi: "Chúng tớ đến đúng giờ.", a: "Sai", vi: "Lần sau nhất định nhớ đừng đến muộn, nếu vừa nãy dậy sớm hơn thì chúng mình đã không muộn.", why: "Các bạn ấy đến muộn." },
    { say: "爷爷今年已经七十四岁了，他眼睛不好，看报纸时，必须戴上眼镜才行。", star: "爷爷必须戴着眼镜看报纸。", starVi: "Ông phải đeo kính để đọc báo.", a: "Đúng", vi: "Ông năm nay đã bảy mươi tư tuổi, mắt ông kém, đọc báo phải đeo kính mới được.", why: "必须戴上眼镜才行。" },
    { say: "奶奶，醒醒，您别躺在沙发上睡觉，小心感冒，去床上睡吧。", star: "奶奶生病了。", starVi: "Bà bị ốm.", a: "Sai", vi: "Bà ơi, dậy đi ạ, bà đừng nằm ngủ trên sô pha, coi chừng cảm lạnh, bà lên giường ngủ đi ạ.", why: "小心感冒: coi chừng bị cảm, bà chưa ốm." },
    { say: "那是我爸买的冰激凌蛋糕，蛋糕中间还有苹果和香蕉，很好吃。", star: "爸爸买了个蛋糕。", starVi: "Bố mua một cái bánh.", a: "Đúng", vi: "Đó là bánh kem lạnh bố tớ mua, giữa bánh còn có táo và chuối, ngon lắm.", why: "我爸买的冰激凌蛋糕。" },
    { say: "我想学骑马，但妈妈不同意，她非常担心，觉得太危险了。", star: "妈妈不让我学骑马。", starVi: "Mẹ không cho tớ học cưỡi ngựa.", a: "Đúng", vi: "Tớ muốn học cưỡi ngựa, nhưng mẹ không đồng ý, mẹ rất lo, thấy nguy hiểm quá.", why: "妈妈不同意。" },
  ];
  window.PCA_UNIT = {
    meta: {
      id: "yct6-lesson12-be-careful", course: "YCT 6", lesson: "Bài 12", kit: "yct", digits: true, tests: true,
      title: "以后要注意。", titlePy: "yǐ hòu yào zhù yì", titleVi: "Sau này phải chú ý.", hero: "以后要注意。", heroPy: "yǐ hòu yào zhù yì",
      line: "Trên đường đi học có sáu tấm biển. Chạm từng tấm để nghe và trả lời nhé.",
      about: "Nhắc nhau giữ an toàn và lễ phép với 要注意, 小心, 必须……再……, 不要从……向下跳, hỏi chuyện xảy ra thế nào với 怎么……的？, nói đã nhớ với 记住了, kể kết quả với 把. Trang làm theo con đường đi học: sáu tấm biển báo phải nhớ, xưởng ghép câu 把, trò Được hay Không được, ba nơi cần lịch sự, truyện 孔融让梨 và bài kiểm tra trong sách.",
      theme: "#1f5f3f", navLabel: "Các biển báo", startLabel: "Lên đường thôi", home: "../../index.html",
    },
    design: { concept: "the road to school with its signs: green direction boards, yellow warning diamonds, black asphalt with a dashed line", navigation: "yellow warning diamonds along the road, one for each part", signature: "six road signs on the landing: tap one, hear the rule, answer 好的，我记住了。 until the class knows all six", fonts: ["Paytone One", "LXGW WenKai GB", "Andika"], palette: ["#1f5f3f", "#20262b", "#eef5ee", "#ffd23a", "#d4351c"] },
    hero: { image: img("hero"), focus: "50% 40%" },
    lexicon: {
      /* earlier lessons */ "心": "xīn", "你们": "nǐ men", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "王": "Wáng", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "马": "mǎ", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "天": "tiān", "是": "shì", "很": "hěn", "也": "yě", "七": "qī", "一": "yī", "几": "jǐ", "请": "qǐng", "妈妈": "mā ma", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "孩子": "hái zi", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "书": "shū", "三": "sān", "五": "wǔ", "今天": "jīn tiān", "今": "jīn", "会": "huì", "真": "zhēn", "去": "qù", "些": "xiē", "非常": "fēi cháng", "怎么": "zěn me", "买": "mǎi", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "店": "diàn", "电": "diàn", "前": "qián", "能": "néng", "不能": "bù néng", "那个": "nà ge", "那": "nà", "边": "biān", "这儿": "zhè r", "售货员": "shòu huò yuán", "少": "shǎo", "件": "jiàn", "贵": "guì", "穿": "chuān", "女": "nǚ", "男": "nán", "好看": "hǎo kàn", "好吃": "hǎo chī", "这个": "zhè ge", "一些": "yì xiē", "衣": "yī", "果": "guǒ", "中": "zhōng", "我们": "wǒ men", "他": "tā", "还": "hái", "和": "hé", "爸爸": "bà ba", "呢": "ne", "岁": "suì", "做": "zuò", "饭": "fàn", "他们": "tā men", "坐": "zuò", "后": "hòu", "上": "shàng", "桌子": "zhuō zi", "到": "dào", "吃饭": "chī fàn", "医生": "yī shēng", "桌": "zhuō", "读": "dú", "看电视": "kàn diàn shì", "友": "yǒu", "朋": "péng", "时候": "shí hou", "车": "chē", "医": "yī", "睡": "shuì", "昨天": "zuó tiān", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "觉": "jiào", "床": "chuáng", "开": "kāi", "知": "zhī", "高": "gāo", "下": "xià", "了": "le", "雪": "xuě", "来": "lái", "病": "bìng", "一点儿": "yì diǎn r", "喝": "hē", "以": "yǐ", "打": "dǎ", "四": "sì", "月": "yuè", "服务员": "fú wù yuán", "给": "gěi", "杯": "bēi", "中国": "Zhōng guó", "国": "guó", "年": "nián", "写": "xiě", "都": "dōu", "说话": "shuō huà", "话": "huà", "听": "tīng", "字": "zì", "早": "zǎo", "上学": "shàng xué", "她们": "tā men", "很多": "hěn duō", "同学们": "tóng xué men", "哪个": "nǎ ge", "今年": "jīn nián", "小时": "xiǎo shí", "飞": "fēi", "时": "shí", "加": "jiā", "完": "wán", "黄": "Huáng", "谁": "shéi", "妹妹": "mèi mei", "说一说": "shuō yi shuō", "事": "shì", "只": "zhī", "猫": "māo", "小猫": "xiǎo māo", "狗": "gǒu", "小狗": "xiǎo gǒu", "游": "yóu", "间": "jiān", "就": "jiù", "次": "cì", "过": "guò", "教": "jiào", "但": "dàn", "走": "zǒu", "起": "qǐ", "样": "yàng", "自己": "zì jǐ", "快": "kuài", "准备": "zhǔn bèi", "爸": "bà", "地": "de", "足": "zú", "篮球": "lán qiú", "踢": "tī", "踢足球": "tī zú qiú", "球": "qiú", "得": "de", "比": "bǐ", "路": "lù", "词": "cí", "错": "cuò", "还没": "hái méi", "不错": "bú cuò", "这件事": "zhè jiàn shì", "休": "xiū", "息": "xi", "爷爷": "yé ye", "服": "fú", "鱼": "yú", "步": "bù", "从": "cóng", "跑": "pǎo", "跑步": "pǎo bù", "几个": "jǐ gè", "疼": "téng", "着": "zhe", "慢": "màn", "进": "jìn", "最": "zuì", "最好": "zuì hǎo", "儿": "ér", "情": "qíng", "红": "hóng", "等": "děng", "乐": "lè", "画": "huà", "画画": "huà huà", "记": "jì", "楼": "lóu", "站": "zhàn", "看书": "kàn shū", "网": "wǎng", "孩": "hái", "远": "yuǎn", "这样": "zhè yàng", "长": "cháng", "张": "zhāng", "小鸟": "xiǎo niǎo", "奶奶": "nǎi nai", "发": "fā", "照": "zhào", "子": "zi", "瘦": "shòu", "清": "qīng", "方": "fāng", "还有": "hái yǒu", "以前": "yǐ qián", "游戏": "yóu xì", "什": "shén", "么": "me", "戏": "xì", "我的": "wǒ de", "你的": "nǐ de", "校": "xiào", "姐": "jiě", "常": "cháng", "认": "rèn", "识": "shi", "告诉我": "gào su wǒ", "练": "liàn", "比赛": "bǐ sài", "帽子": "mào zi", "故事": "gù shi", "清楚": "qīng chu", "讲": "jiǎng", "句": "jù", "净": "jìng", "行": "xíng", "用": "yòng", "才": "cái", "自": "zì", "铁": "tiě", "急": "jí", "准": "zhǔn", "很好": "hěn hǎo", "声": "shēng", "星": "xīng", "苹": "píng", "昨": "zuó", "汉": "hàn", "干": "gàn", "为": "wèi", "室": "shì", "选": "xuǎn", "太阳": "tài yáng", "该": "gāi", "亮": "liàng", "冰": "bīng", "注": "zhù", "胖": "pàng", "在家": "zài jiā", "少了": "shǎo le", "图": "tú", "鸡": "jī", "担": "dān", "参": "cān", "蛋": "dàn", "糕": "gāo", "奶": "nǎi", "不同": "bù tóng", "一点": "yì diǎn", "视": "shì", "纸": "zhǐ", "骑": "qí", "安": "ān", "不行": "bù xíng", "静": "jìng", "经": "jīng", "搬": "bān", "久": "jiǔ", "服务": "fú wù", "员": "yuán", "朵": "duo", "耳": "ěr", "熊猫": "xióng māo", "熊": "xióng", "眼": "yǎn", "睛": "jīng", "五个": "wǔ gè", "脚": "jiǎo", "全": "quán", "意": "yì", "活": "huó", "件事": "jiàn shì", "楼梯": "lóu tī", "方向": "fāng xiàng", "阿姨": "ā yí", "叔叔": "shū shu", "刚": "gāng", "灯": "dēng", "月亮": "yuè liang", "沙发": "shā fā", "最大": "zuì dà", "程": "chéng", "护": "hù", "物": "wù", "护士": "hù shi", "感": "gǎn", "个人": "gè rén", "别着急": "bié zháo jí", "都不": "dōu bù", "道": "dào", "香": "xiāng", "货": "huò", "馆": "guǎn", "售": "shòu", "象": "xiàng", "强": "qiáng", "小明": "Xiǎo míng", "戴": "dài", "病了": "bìng le", "公": "gōng", "虎": "hǔ", "老虎": "lǎo hǔ", "已": "yǐ", "店员": "diàn yuán", "填": "tián", "镜": "jìng", "太远": "tài yuǎn", "汽车": "qì chē", "练一练": "liàn yi liàn", "定": "dìng", "空": "kōng", "猴子": "hóu zi", "猴": "hóu", "标准": "biāo zhǔn", "不好": "bù hǎo", "打破了": "dǎ pò le", "怎么了": "zěn me le", "芳": "fāng", "很大": "hěn dà", "蕉": "jiāo", "窗": "chuāng", "太贵": "tài guì", "凉": "liáng", "好看的": "hǎo kàn de", "醒": "xǐng", "丽": "lì", "妹": "mèi", "拼": "pīn", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "伟强": "Wěi qiáng", "伟": "wěi", "乌": "wū", "龟": "guī", "龙": "lóng", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "弟": "dì", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "兔": "tù", "鸭": "yā", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "怎": "zěn", "骆驼": "luò tuo", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "来学校": "lái xué xiào", "汁": "zhī", "丑": "chǒu", "篮": "lán", "太贵了": "tài guì le", "西": "xī", "没起床": "méi qǐ chuáng", "做什么": "zuò shén me", "椅": "yǐ", "画儿": "huàr", "胖老虎": "pàng lǎo hǔ", "瘦老虎": "shòu lǎo hǔ", "买了": "mǎi le", "好吗": "hǎo ma", "护士叔叔": "hù shi shū shu", "给你": "gěi nǐ", "听一听": "tīng yi tīng", "小蜥蜴": "xiǎo xī yì", "蜥蜴": "xī yì", "小蜈蚣": "xiǎo wú gōng", "蜈蚣": "wú gōng", "己": "jǐ", "这是": "zhè shì", "很好吃": "hěn hǎo chī", "东": "dōng", "看的": "kàn de", "讲故事": "jiǎng gù shi", "生病了": "shēng bìng le", "大明": "Dà míng", "狐狸": "hú li", "公鸡医生": "gōng jī yī shēng", "汽": "qì", "公共": "gōng gòng", "迟": "chí", "兔子": "tù zi", "候": "hòu", "那是": "nà shì", "飞了": "fēi le", "熊猫宝宝": "xióng māo bǎo bao", "叶公": "Yè gōng", "哥": "gē", "小红": "Xiǎo hóng", "白阿姨": "Bái ā yí", "我想": "wǒ xiǎng", "阿宝": "Ā bǎo", "非": "fēi", "特": "tè", "厉": "lì", "害": "hai", "阿": "Ā", "宝": "bǎo", "吃东西": "chī dōng xi", "告": "gào", "让我": "ràng wǒ", "想学": "xiǎng xué", "备": "bèi", "杰克": "Jié kè", "他有": "tā yǒu", "认真听": "rèn zhēn tīng", "激": "jī", "凌": "líng", "再吃": "zài chī", "非常担心": "fēi cháng dān xīn", "坐公共汽车": "zuò gōng gòng qì chē", "会迟到": "huì chí dào", "很安全": "hěn ān quán", "躺": "tǎng", "穿得太少": "chuān de tài shǎo", "看图": "kàn tú", "选句子": "xuǎn jù zi", "在沙发上": "zài shā fā shang", "诉": "su", "走了": "zǒu le", "有很多": "yǒu hěn duō", "很久": "hěn jiǔ", "梯": "tī", "休息呢": "xiū xi ne", "断": "duàn", "一共有": "yí gòng yǒu", "七十": "qī shí", "也不": "yě bù", "帽": "mào",
      "腿": "tuǐ", "危险": "wēi xiǎn", "危": "wēi", "险": "xiǎn", "注意": "zhù yì", "记住": "jì zhù", "记住了": "jì zhù le", "没记住": "méi jì zhù", "住": "zhù", "脱": "tuō", "脱了": "tuō le", "身": "shēn", "一身": "yì shēn", "一身衣服": "yì shēn yī fu", "比如": "bǐ rú", "礼貌": "lǐ mào", "礼": "lǐ", "貌": "mào", "必须": "bì xū", "必": "bì", "须": "xū", "排队": "pái duì", "排": "pái", "队": "duì", "小心": "xiǎo xīn", "中间": "zhōng jiān", "地方": "dì fang",
      "破": "pò", "破了": "pò le", "怎么破的": "zěn me pò de", "爬树": "pá shù", "爬": "pá", "树": "shù", "以后": "yǐ hòu", "以后要": "yǐ hòu yào", "好的": "hǎo de", "弟弟的": "dì di de", "太小": "tài xiǎo", "帮": "bāng", "一下": "yí xià", "再去": "zài qù", "干净": "gān jìng", "干净的": "gān jìng de", "衣服": "yī fu", "对不起": "duì bu qǐ", "拿": "ná",
      "生活": "shēng huó", "生活中": "shēng huó zhōng", "应该": "yīng gāi", "事情": "shì qing", "坐地铁时": "zuò dì tiě shí", "坐地铁": "zuò dì tiě", "地铁": "dì tiě", "上车": "shàng chē", "东西": "dōng xi", "洗干净": "xǐ gān jìng", "洗": "xǐ", "做游戏": "zuò yóu xì", "做游戏的时候": "zuò yóu xì de shí hou", "的时候": "de shí hou", "安全": "ān quán", "不要": "bú yào", "也不要": "yě bú yào", "五个人": "wǔ ge rén", "向下": "xiàng xià", "向": "xiàng", "跳": "tiào", "高的": "gāo de", "路中间": "lù zhōng jiān", "跑到": "pǎo dào", "很多东西": "hěn duō dōng xi", "葡萄": "pú tao", "都不能": "dōu bù néng", "都记住": "dōu jì zhù",
      "把": "bǎ", "杯子": "bēi zi", "打破": "dǎ pò", "生词": "shēng cí", "果汁": "guǒ zhī", "喝完": "hē wán", "足球": "zú qiú", "踢飞": "tī fēi", "椅子": "yǐ zi", "搬走": "bān zǒu", "进来": "jìn lái", "认识": "rèn shi", "知道": "zhī dào", "生病": "shēng bìng", "这件": "zhè jiàn", "这件事情": "zhè jiàn shì qing", "告诉": "gào su", "朋友": "péng you", "一起": "yì qǐ", "参加过": "cān jiā guo", "参加": "cān jiā", "篮球比赛": "lán qiú bǐ sài", "那只": "nà zhī", "鸟": "niǎo", "刚才": "gāng cái", "窗户": "chuāng hu", "开着": "kāi zhe", "穿得": "chuān de", "太少了": "tài shǎo le", "汉字": "hàn zì", "这么多": "zhè me duō", "两个多小时": "liǎng ge duō xiǎo shí", "啊": "a",
      "大声": "dà shēng", "图书馆": "tú shū guǎn", "吃得": "chī de", "做得": "zuò de", "做得很好": "zuò de hěn hǎo", "安静": "ān jìng", "安静地": "ān jìng de", "慢一点儿": "màn yì diǎn r", "跑来跑去": "pǎo lái pǎo qù", "画画儿": "huà huà r", "桌子上": "zhuō zi shang", "书上": "shū shang", "一边": "yì biān", "不等": "bù děng", "先": "xiān", "认真": "rèn zhēn", "上课": "shàng kè", "睡觉": "shuì jiào", "教室": "jiào shì", "电视": "diàn shì", "爷爷奶奶": "yé ye nǎi nai",
      "孔融": "Kǒng Róng", "孔融让梨": "Kǒng Róng ràng lí", "让": "ràng", "梨": "lí", "叫": "jiào", "很久以前": "hěn jiǔ yǐ qián", "一个": "yí ge", "小孩": "xiǎo hái", "一天": "yì tiān", "三个": "sān ge", "分给": "fēn gěi", "分": "fēn", "哥哥": "gē ge", "弟弟": "dì di", "两个": "liǎng ge", "大的": "dà de", "小的": "xiǎo de", "给了": "gěi le", "自己的": "zì jǐ de", "最小的": "zuì xiǎo de", "三个梨中": "sān ge lí zhōng", "为什么": "wèi shén me", "这么": "zhè me", "照顾": "zhào gù", "比我": "bǐ wǒ",
      "下次": "xià cì", "一定": "yí dìng", "别": "bié", "迟到": "chí dào", "迟到了": "chí dào le", "如果": "rú guǒ", "早点儿": "zǎo diǎn r", "起床": "qǐ chuáng", "准时": "zhǔn shí", "到了": "dào le", "不会": "bú huì", "已经": "yǐ jīng", "眼睛": "yǎn jing", "眼镜": "yǎn jìng", "报纸": "bào zhǐ", "看报纸时": "kàn bào zhǐ shí", "戴上": "dài shang", "戴着": "dài zhe", "才行": "cái xíng", "醒醒": "xǐng xing", "您": "nín", "躺在": "tǎng zài", "沙发上": "shā fā shang", "感冒": "gǎn mào", "床上": "chuáng shang", "睡吧": "shuì ba", "我爸": "wǒ bà", "买的": "mǎi de", "买了个": "mǎi le ge", "冰激凌": "bīng jī líng", "蛋糕": "dàn gāo", "苹果": "píng guǒ", "香蕉": "xiāng jiāo", "骑马": "qí mǎ", "同意": "tóng yì", "不同意": "bù tóng yì", "担心": "dān xīn", "觉得": "jué de", "不让": "bú ràng",
      "加上": "jiā shang", "一共": "yí gòng", "准备的": "zhǔn bèi de", "礼物": "lǐ wù", "网球": "wǎng qiú", "打得": "dǎ de", "真不错": "zhēn bú cuò", "女孩儿": "nǚ hái r", "他们俩": "tā men liǎ", "俩": "liǎ", "站着": "zhàn zhe", "着急": "zháo jí", "看清楚": "kàn qīng chu", "个子": "gè zi", "矮一些": "ǎi yì xiē", "矮": "ǎi", "公共汽车": "gōng gòng qì chē", "学校": "xué xiào", "来学校的": "lái xué xiào de", "疼得": "téng de", "特别": "tè bié", "厉害": "lì hai", "有点儿": "yǒu diǎn r", "发烧": "fā shāo", "休息": "xiū xi", "孩子们": "hái zi men", "都还没": "dōu hái méi", "走得": "zǒu de", "太快了": "tài kuài le", "楼梯上": "lóu tī shang", "很凉": "hěn liáng", "鞋": "xié", "路上": "lù shang", "耳朵": "ěr duo", "句子": "jù zi", "来过": "lái guo", "这个地方": "zhè ge dì fang", "那些": "nà xiē", "那儿": "nà r", "这儿的": "zhè r de", "警察": "jǐng chá", "有礼貌": "yǒu lǐ mào", "买东西": "mǎi dōng xi", "点儿": "diǎn r", "小心点儿": "xiǎo xīn diǎn r",
      "黄灯": "huáng dēng", "认路标": "rèn lù biāo", "路标": "lù biāo", "行不行": "xíng bu xíng", "礼貌不礼貌": "lǐ mào bù lǐ mào", "判断": "pàn duàn", "不礼貌": "bù lǐ mào",
    },
    cast: {
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
      mama: { zh: "妈妈", vi: "Mẹ", image: "../_cast/assets/img/face-yct-mama.webp", voice: "zh-CN-XiaoxiaoNeural" },
      teacher: { zh: "老师", vi: "Cô giáo", image: "../_cast/assets/img/face-yct-teacher.webp", voice: "zh-CN-XiaoxiaoNeural" },
      didi: { zh: "弟弟", vi: "Em trai", image: "../_cast/assets/img/face-yct-didi.webp", voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
    },
    lessons: [
      {
        id: "1", time: "读一读", zh: "以后要注意啊", tone: "yǐ hòu yào zhù yì a", title: "Em bị trầy chân", say: "以后要注意啊。", place: "Hai anh em thi trèo cây. Em ngã, trầy cả chân. Minh Minh chạy về báo mẹ.", image: img("scene-1"), book: "Sách trang 93 và 94",
        dialogue: [["mingming", "妈妈，弟弟的腿破了。", "Mẹ ơi, em bị trầy chân rồi."], ["mama", "怎么破的？", "Sao lại trầy?"], ["mingming", "我们比赛爬树了。", "Chúng con thi trèo cây ạ."], ["mama", "弟弟太小，爬树太危险了。", "Em còn bé quá, trèo cây nguy hiểm lắm."], ["mingming", "对不起。", "Con xin lỗi ạ."], ["mama", "以后要注意啊。", "Sau này phải chú ý đấy."], ["mingming", "好的。我记住了。", "Vâng ạ. Con nhớ rồi."], ["mama", "你帮弟弟脱一下衣服，再去拿一身干净的衣服，好吗？", "Con giúp em cởi quần áo, rồi đi lấy một bộ sạch, được không?"], ["mingming", "好！", "Vâng!"]],
        words: [
          w("腿", "tuǐ", "danh từ", "chân (cả cẳng chân)", "leg", "thoái", "w-tui", [["弟弟的腿破了。", "Em bị trầy chân rồi."]], "腿 là cả cái chân từ đùi xuống; 脚 là bàn chân."),
          w("危险", "wēixiǎn", "tính từ", "nguy hiểm", "dangerous", "nguy hiểm", "w-weixian", [["爬树太危险了。", "Trèo cây nguy hiểm lắm."]]),
          w("注意", "zhùyì", "động từ", "chú ý", "pay attention to", "chú ý", "w-zhuyi", [["以后要注意。", "Sau này phải chú ý."]]),
          w("记住", "jìzhù", "động từ", "nhớ, ghi nhớ", "remember", "ký trụ", "w-jizhu", [["我记住了。", "Tớ nhớ rồi."]]),
          w("脱", "tuō", "động từ", "cởi", "take off", "thoát", "w-tuo", [["脱衣服", "cởi quần áo"]]),
          w("身", "shēn", "lượng từ", "bộ (đếm quần áo)", "measure word for clothes", "thân", "w-shen", [["一身干净的衣服", "một bộ quần áo sạch"]]),
        ],
        grammar: [
          { title: "怎么……的？: … như thế nào mà thành ra vậy?", formula: ["怎么", "破", "的？"], image: img("w-tui"), vi: "Chuyện đã xảy ra rồi, muốn hỏi xảy ra thế nào thì kẹp động từ vào giữa 怎么 và 的.",
            arrows: [{ from: "弟弟的腿破了。", to: "怎么破的？", why: "Biết là trầy rồi, giờ hỏi vì sao trầy." }, { from: "你们怎么认识？", to: "你们是怎么认识的？", why: "Việc đã qua: thêm 是 và 的.", fix: true }, { from: "怎么破的？", to: "我们比赛爬树了。", why: "Trả lời: kể chuyện đã xảy ra." }],
            ex: [["怎么破的？", "Sao lại trầy?"]], build: [["你们", "các bạn"], ["是怎么", "… thế nào"], ["认识的？", "quen nhau"]], buildVi: "Các bạn quen nhau thế nào?" },
          { title: "记住了: đã nhớ rồi", formula: ["我", "记", "住", "了"], image: img("w-jizhu"), vi: "住 đứng sau 记 cho biết việc nhớ đã chắc chắn, không quên. Chưa nhớ được thì nói 没记住.",
            arrows: [{ from: "我记了。", to: "我记住了。", why: "Thêm 住: nhớ chắc rồi." }, { from: "我没记住了。", to: "我没记住。", why: "Có 没 thì bỏ 了.", fix: true }, { from: "我没记住那些汉字。", to: "我记住那些汉字了。", why: "Học thêm một lúc là nhớ được." }],
            ex: [["好的。我记住了。", "Vâng ạ. Con nhớ rồi."]], build: [["我", "tớ"], ["记住", "nhớ"], ["那些汉字", "những chữ Hán ấy"], ["了。", "rồi"]], buildVi: "Tớ nhớ những chữ Hán ấy rồi." },
        ],
        strokes: ["身", "注", "住"],
      },
      {
        id: "2", time: "说一说", zh: "大家都记住了吗？", tone: "dà jiā dōu jì zhù le ma", title: "Thầy cô dặn cả lớp", say: "大家都记住了吗？", place: "Trước khi cả lớp đi chơi, cô dặn những việc phải nhớ. Nghe xem có mấy việc nhé.", image: img("scene-2"), book: "Sách trang 93 và 95",
        dialogue: [["teacher", "生活中，有很多应该注意的事情。", "Trong cuộc sống, có rất nhiều việc phải chú ý."], ["teacher", "比如，要有礼貌；坐地铁时，要排队上车；东西必须洗干净再吃；", "Ví dụ, phải lễ phép; đi tàu điện ngầm phải xếp hàng lên tàu; đồ ăn phải rửa sạch rồi mới ăn;"], ["teacher", "做游戏的时候要小心，注意安全，不要从高的地方向下跳，也不要跑到路中间。", "lúc chơi phải cẩn thận, chú ý an toàn, đừng nhảy từ chỗ cao xuống, cũng đừng chạy ra giữa đường."], ["teacher", "大家都记住了吗？", "Cả lớp nhớ hết chưa?"]],
        words: [
          w("比如", "bǐrú", "động từ", "ví dụ", "for example", "tỷ như", "w-biru", [["很多东西他都不能吃，比如葡萄。", "Nhiều thứ bạn ấy không ăn được, ví dụ như nho."]]),
          w("礼貌", "lǐmào", "danh từ", "lễ phép, lịch sự", "politeness", "lễ mạo", "w-limao", [["要有礼貌。", "Phải lễ phép."]]),
          w("必须", "bìxū", "phó từ", "phải, bắt buộc", "must", "tất tu", "w-bixu", [["必须洗干净", "phải rửa sạch"]]),
          w("排队", "pái duì", "động từ", "xếp hàng", "line up", "bài đội", "w-paidui", [["排队上车", "xếp hàng lên xe"]]),
          w("小心", "xiǎoxīn", "tính từ", "cẩn thận", "careful", "tiểu tâm", "w-xiaoxin", [["做游戏的时候要小心。", "Lúc chơi phải cẩn thận."]]),
          w("中间", "zhōngjiān", "danh từ", "ở giữa", "middle", "trung gian", "w-zhongjian", [["路中间", "giữa đường"]]),
          w("地方", "dìfang", "danh từ", "chỗ, nơi", "place", "địa phương", "w-difang", [["高的地方", "chỗ cao"]]),
        ],
        grammar: [
          { title: "必须……再……: phải … rồi mới …", formula: ["东西", "必须", "洗干净", "再", "吃"], image: img("w-bixu"), vi: "必须 mạnh hơn 要: bắt buộc. Việc làm trước đứng trước 再, việc làm sau đứng sau 再.",
            arrows: [{ from: "东西要洗干净。", to: "东西必须洗干净。", why: "Đổi 要 thành 必须: bắt buộc phải làm." }, { from: "东西必须洗干净。", to: "东西必须洗干净再吃。", why: "Thêm 再吃: xong rồi mới ăn." }, { from: "东西必须吃再洗干净。", to: "东西必须洗干净再吃。", why: "Rửa trước, ăn sau. Đừng đảo!", fix: true }],
            ex: [["东西必须洗干净再吃。", "Đồ ăn phải rửa sạch rồi mới ăn."]], build: [["东西", "đồ ăn"], ["必须", "phải"], ["洗干净", "rửa sạch"], ["再吃。", "rồi mới ăn"]], buildVi: "Đồ ăn phải rửa sạch rồi mới ăn." },
          { title: "从……向下跳: nhảy từ … xuống", formula: ["不要", "从", "高的地方", "向下", "跳"], image: img("w-difang"), vi: "从 đi với chỗ bắt đầu, 向 đi với hướng. Cả hai đứng trước động từ.",
            arrows: [{ from: "从高的地方跳", to: "从高的地方向下跳", why: "Thêm hướng: 向下, xuống dưới." }, { from: "跳从高的地方", to: "从高的地方向下跳", why: "Chỗ và hướng nói trước, 跳 nói sau.", fix: true }, { from: "从高的地方向下跳", to: "不要从高的地方向下跳！", why: "Khuyên đừng làm: 不要 đứng đầu." }],
            ex: [["不要从高的地方向下跳！", "Đừng nhảy từ chỗ cao xuống!"]], build: [["不要", "đừng"], ["从高的地方", "từ chỗ cao"], ["向下", "xuống dưới"], ["跳！", "nhảy"]], buildVi: "Đừng nhảy từ chỗ cao xuống!" },
        ],
        strokes: ["礼", "必", "安"],
      },
      {
        id: "3", time: "拼一拼", zh: "他把杯子打破了", tone: "tā bǎ bēi zi dǎ pò le", title: "Xưởng ghép câu 把", say: "他把杯子打破了。", place: "Ai làm gì cái cốc, quả bóng, cái ghế? Ghép câu với 把, rồi nối câu hỏi với câu trả lời.", image: img("scene-3"), book: "Sách trang 96", words: [],
        grammar: [
          { title: "他把……了: làm gì cho thứ đó", formula: ["他", "把", "杯子", "打破", "了"], image: img("ba-1"), vi: "把 kéo đồ vật lên trước động từ, để nói rõ đồ vật ấy giờ ra sao. Cuối câu phải có kết quả, như 打破, 喝完, 搬走.",
            arrows: [{ from: "他打破了杯子。", to: "他把杯子打破了。", why: "把 đưa 杯子 lên trước động từ." }, { from: "他把杯子打。", to: "他把杯子打破了。", why: "Phải có kết quả: đánh rồi sao? Vỡ rồi: 破了.", fix: true }, { from: "他把杯子打破了。", to: "他把椅子搬走了。", why: "Thay đồ vật và việc làm là có câu mới." }],
            ex: [["他把杯子打破了。", "Bạn ấy làm vỡ cái cốc rồi."]], build: [["他", "bạn ấy"], ["把杯子", "(lấy) cái cốc"], ["打破", "làm vỡ"], ["了。", "rồi"]], buildVi: "Bạn ấy làm vỡ cái cốc rồi." },
        ],
        match: { zh: "选词填空", vi: "Chuyện xảy ra thế nào?", note: "Đọc câu hỏi và câu trả lời, chọn từ A đến E điền vào chỗ trống. Mỗi từ dùng một lần.",
          bank: [["A", null, "记住", "nhớ được"], ["B", null, "进来", "vào đây"], ["C", null, "认识", "quen nhau"], ["D", null, "知道", "biết"], ["E", null, "生病", "bị ốm"]],
          items: [
            { kind: "pick", lines: [["a", "这件事情你怎么___的？"], ["b", "朋友告诉我的。"]], a: "D", vi: "Sao bạn biết chuyện này? Bạn tớ kể cho tớ." },
            { kind: "pick", lines: [["a", "你们是怎么___的？"], ["b", "我们以前一起参加过篮球比赛。"]], a: "C", vi: "Các bạn quen nhau thế nào? Trước đây bọn tớ từng thi bóng rổ cùng nhau." },
            { kind: "pick", lines: [["a", "那只鸟是怎么___的？"], ["b", "刚才窗户开着。"]], a: "B", vi: "Con chim kia vào đây bằng cách nào? Vừa nãy cửa sổ mở." },
            { kind: "pick", lines: [["a", "你是怎么___的？"], ["b", "我昨天穿得太少了。"]], a: "E", vi: "Sao bạn bị ốm? Hôm qua tớ mặc ít quá." },
            { kind: "pick", lines: [["a", "这么多汉字，你是怎么___的？"], ["b", "我写了两个多小时啊！"]], a: "A", vi: "Nhiều chữ Hán thế này, bạn nhớ bằng cách nào? Tớ viết hơn hai tiếng đấy!" },
          ] },
        strokes: ["把", "破"],
      },
      {
        id: "4", time: "讲故事", zh: "孔融让梨", tone: "Kǒng Róng ràng lí", title: "Nên hay không nên?", say: "哥哥比我大，应该吃大的。", place: "Việc nào nên làm, việc nào không? Xét từng bức tranh, rồi nghe chuyện cậu bé Khổng Dung chia lê.", image: img("scene-4"), book: "Sách trang 97 và 98", words: [], grammar: [],
        story: { zh: "孔融让梨", vi: "Khổng Dung nhường lê", note: "Nghe từng tranh, rồi kể lại bằng lời của bạn.", ask: "Nếu bạn là Khổng Dung, bạn sẽ chia lê thế nào? Vì sao?",
          pics: [
            { image: img("story-1"), vi: "Cậu bé Khổng Dung", lines: [["", "很久以前，中国有一个小孩叫孔融。", "Ngày xưa, ở Trung Quốc có một cậu bé tên là Khổng Dung."]] },
            { image: img("story-2"), vi: "Ba quả lê", lines: [["", "一天，爸爸给孔融三个梨，让孔融分给哥哥和弟弟。", "Một hôm, bố đưa cho Khổng Dung ba quả lê, bảo cậu chia cho anh và em."]] },
            { image: img("story-3"), vi: "Quả nhỏ nhất cho mình", lines: [["", "三个梨中有两个大的，一个小的。", "Trong ba quả lê có hai quả to, một quả nhỏ."], ["", "他把大的给了哥哥和弟弟，给自己的梨是最小的。", "Cậu đưa quả to cho anh và em, để lại cho mình quả nhỏ nhất."]] },
            { image: img("story-4"), vi: "Bố hỏi vì sao", lines: [["", "爸爸问：“你为什么这么分？”", "Bố hỏi: “Sao con lại chia như thế?”"]] },
            { image: img("story-5"), vi: "Câu trả lời của Khổng Dung", lines: [["", "孔融说：“哥哥比我大，应该吃大的。弟弟比我小，应该照顾弟弟。”", "Khổng Dung nói: “Anh lớn hơn con, nên được ăn quả to. Em nhỏ hơn con, con nên chăm em.”"]] },
          ] },
        strokes: ["让", "分"],
      },
      {
        id: "5", time: "练一练", zh: "路上注意安全", tone: "lù shang zhù yì ān quán", title: "Làm bài trong sách", say: "路上注意安全！", place: "Sắp đến trường rồi. Làm nốt bài kiểm tra trong sách: nghe, đọc và viết.", image: img("scene-5"), book: "Sách trang 99 và 100", words: [], grammar: [],
        truth: TRUTH,
        test: { zh: "看图选句子", vi: "Nhìn tranh, chọn câu đúng (phần Đọc)", note: "Nhìn tranh, đọc ba câu, chọn câu hợp với tranh.",
          items: [
            { kind: "abc", read: true, image: img("t-1"), lines: [], opts: ["加上我，一共有五个人在排队。", "这是你给谁准备的礼物？", "你网球打得真不错！"], a: "A", vi: "Kể cả tớ, có tất cả năm người đang xếp hàng.", why: "Trong tranh mọi người đứng xếp hàng." },
            { kind: "abc", read: true, image: img("t-2"), lines: [], opts: ["那个女孩儿在他们俩中间站着。", "你们小心点儿，别着急。", "我看清楚了，你的个子比他矮一些。"], a: "C", vi: "Tớ nhìn rõ rồi, bạn thấp hơn bạn ấy một chút.", why: "Bạn gái đang xem ai cao hơn." },
            { kind: "abc", read: true, image: img("t-3"), lines: [], opts: ["我今天是坐公共汽车来学校的。", "我的腿破了，疼得特别厉害。", "他有点儿发烧，在家休息呢。"], a: "B", vi: "Chân tớ bị trầy, đau ghê lắm.", why: "Bạn trai đang ôm đầu gối." },
            { kind: "abc", read: true, image: img("t-4"), lines: [], opts: ["安静，孩子们都还没起床呢。", "你走得太快了，慢一点儿。", "楼梯上很凉，你怎么把鞋脱了？"], a: "C", vi: "Cầu thang lạnh lắm, sao con lại cởi giày ra?", why: "Bạn nhỏ đi chân đất trên cầu thang." },
            { kind: "abc", read: true, image: img("t-5"), lines: [], opts: ["给你，路上注意安全。", "用眼睛看，用耳朵听，记住这个句子。", "妈妈，我们以前来过这个地方吗？"], a: "A", vi: "Của anh đây, đi đường chú ý an toàn nhé.", why: "Cô ấy đưa đồ cho người sắp lái xe đi." },
          ] },
        compose: [
          { w: ["安全", "大家", "要", "注意", "一定"], a: ["大家一定要注意安全。"], vi: "Mọi người nhất định phải chú ý an toàn." },
          { w: ["没", "我", "记住", "汉字", "那些"], a: ["我没记住那些汉字。"], vi: "Tớ chưa nhớ được những chữ Hán ấy." },
          { w: ["从", "别", "跳", "那儿", "向下"], a: ["别从那儿向下跳。"], vi: "Đừng nhảy từ chỗ đó xuống." },
          { w: ["东西", "要", "买", "的时候", "排队"], a: ["买东西的时候要排队。"], vi: "Lúc mua đồ phải xếp hàng." },
          { w: ["非常", "这儿", "的", "都", "有礼貌", "警察"], a: ["这儿的警察都非常有礼貌。"], vi: "Các chú cảnh sát ở đây đều rất lịch sự." },
        ],
        tricky: [["x", "xiǎo", "Mặt lưỡi áp gần răng dưới, hơi đi ra nhẹ như “x” mỏng, giọng xuống rồi lên.", "小"], ["zh", "zhù", "Uốn đầu lưỡi lên như “tr” nặng, không bật hơi, giọng rơi xuống.", "住"], ["t", "tuō", "Như “th” của tiếng Việt, bật hơi mạnh, giọng cao và ngang.", "脱"], ["p", "pái", "Mím môi rồi bật hơi mạnh, tờ giấy trước miệng phải bay, giọng đi lên.", "排"]],
        strokes: ["全", "小"],
      },
    ],
    walk: { intro: "Đi hết con đường đến trường. Nói đúng câu ở mỗi tấm biển thì được đi tiếp.", got: "Qua một tấm biển rồi!", all: "Qua đủ sáu tấm biển, đến trường an toàn!", some: "Đã qua {n} tấm biển. Đi thêm một vòng cho đủ sáu nhé.",
      stops: [
        { time: "1", vi: "Em bị trầy chân. Hỏi xem sao lại trầy.", a: "怎么破的？", o: ["怎么破吗？", "什么破的？"] }, { time: "2", vi: "Mẹ dặn xong, trả lời là đã nhớ.", a: "好的。我记住了。", o: ["好的。我没记住。", "好的。我记了住。"] }, { time: "3", vi: "Nhắc em rửa sạch rồi mới ăn.", a: "东西必须洗干净再吃。", o: ["东西必须吃再洗干净。", "东西不要洗干净再吃。"] },
        { time: "4", vi: "Bạn định nhảy từ chỗ cao xuống. Ngăn lại!", a: "不要从高的地方向下跳！", o: ["不要跳从高的地方！", "必须从高的地方向下跳！"] }, { time: "5", vi: "Tàu đến. Nhắc bạn xếp hàng.", a: "坐地铁时要排队上车。", o: ["坐地铁时要跑到中间。", "坐地铁时不要排队上车。"] }, { time: "6", vi: "Chào bạn về và dặn đi đường cẩn thận.", a: "路上注意安全！", o: ["路上注意危险！", "路中间很安全！"] },
      ] },
    cando: [["Hỏi chuyện xảy ra thế nào", "怎么破的？"], ["Nhắc phải chú ý", "以后要注意。"], ["Nói đã nhớ", "好的。我记住了。"], ["Nói bắt buộc phải làm gì trước", "东西必须洗干净再吃。"], ["Ngăn việc nguy hiểm", "不要从高的地方向下跳！"], ["Kể làm gì với đồ vật", "他把杯子打破了。"]],
    questions: [
      mc("1", "弟弟的腿怎么了？", "破了", ["很干净", "很大"], "弟弟的腿破了。"), mc("1", "弟弟的腿是怎么破的？", "他们比赛爬树了。", ["他们比赛跑步了。", "他们去踢足球了。"], "我们比赛爬树了。"), or("1", "Xếp câu: Tớ nhớ những chữ Hán ấy rồi.", ["我", "记住", "那些汉字", "了。"]), li("1", "危险", "危险", ["注意", "记住"]), tn("1", "腿", "tuǐ", ["tuī", "tuì"]), tf("1", "Mẹ nhờ Minh Minh lấy cho em một bộ quần áo sạch.", "Đúng", "再去拿一身干净的衣服，好吗？"),
      mc("2", "坐地铁时，要做什么？", "排队上车", ["跑到中间", "向下跳"], "坐地铁时，要排队上车。"), mc("2", "东西必须___再吃。", "洗干净", ["打破", "记住"], "东西必须洗干净再吃。"), or("2", "Xếp câu: Đừng nhảy từ chỗ cao xuống!", ["不要", "从高的地方", "向下", "跳！"]), li("2", "礼貌", "礼貌", ["必须", "小心"]), tn("2", "排", "pái", ["pāi", "pài"]), tf("2", "“路中间” là bên lề đường.", "Sai", "中间 là ở giữa."),
      mc("3", "他把足球___了。", "踢飞", ["喝完", "记住"], "他把足球踢飞了。"), mc("3", "Câu nào nói bạn ấy bê cái ghế đi rồi?", "他把椅子搬走了。", ["他把椅子打破了。", "他把搬走椅子了。"]), or("3", "Xếp câu: Bạn ấy uống hết nước hoa quả rồi.", ["他", "把果汁", "喝完", "了。"]), li("3", "认识", "认识", ["知道", "进来"]), tf("3", "“你是怎么生病的？” hỏi vì sao bạn bị ốm.", "Đúng"),
      mc("4", "爸爸给孔融几个梨？", "三个", ["两个", "五个"], "一天，爸爸给孔融三个梨。"), mc("4", "孔融给自己的梨是哪个？", "最小的", ["最大的", "最好看的"], "给自己的梨是最小的。"), or("4", "Xếp câu: Anh lớn hơn con, nên được ăn quả to.", ["哥哥", "比我大，", "应该", "吃大的。"]), li("4", "排队上车", "排队上车", ["爬树", "大声说话"]), tf("4", "Nói to trong thư viện là lịch sự.", "Sai"),
      mc("5", "看报纸时，爷爷必须做什么？", "戴上眼镜", ["戴上帽子", "脱了鞋"], "必须戴上眼镜才行。"), mc("5", "妈妈为什么不让我学骑马？", "太危险了", ["太贵了", "太远了"], "觉得太危险了。"), or("5", "Xếp câu: Mọi người nhất định phải chú ý an toàn.", ["大家", "一定要", "注意", "安全。"]), li("5", "路上注意安全", "路上注意安全", ["以后要注意", "小心感冒"]), tf("5", "“小心感冒” nghĩa là coi chừng bị cảm.", "Đúng"),
    ],
    extraSay: [
      ...RULES.map(([z]) => z), "好的，我记住了。", "大家都记住了吗？", "记住了！",
      ...BA.flatMap(([a, b]) => [a, b, `他把${a}${b}了。`]), ...DECIDE.flatMap(([z, , , r]) => [z, r]), ...PLACES.flatMap(([p, , , B]) => [`${p}，不要`, ...B.map(([z]) => z)]).filter((z) => !z.endsWith("不要")), "这样不礼貌。", "这样很有礼貌。",
      ...TRUTH.flatMap((t) => [t.say, t.star]),
    ],
    rules: RULES, ba: BA, decide: DECIDE, places: PLACES,
  };
})();
