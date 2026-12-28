/* YCT 6 (YCT标准教程 6), Lesson 11: 我用帽子换你的盘子。 All content of the review page and the presentation. Source: book pages 85–92,
   the vocabulary list, the text translations, test scripts and answers at the back of the book. For children of about 8 to 12. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  /* the swap market (landing, and book page 89): what I bring, and what the other child thinks of it */
  const MINE = [["帽子", "cái mũ", "g-maozi", false], ["书包", "cái cặp", "g-shubao", true], ["足球", "quả bóng đá", "g-zuqiu", true], ["杯子", "cái cốc", "g-beizi", false]];
  /* what is on the blanket, and its price */
  const YOURS = [["盘子", "cái đĩa", "g-panzi", "十", 10], ["玩具", "món đồ chơi", "g-wanju", "二十", 20], ["闹钟", "đồng hồ báo thức", "g-naozhong", "三十", 30], ["电话", "cái điện thoại", "g-dianhua", "五十", 50]];
  const ask = (a, b) => `我用这个${a}换你的${b}，可以吗？`, yes = (a) => `这个${a}真漂亮！我们换吧。`, no = (a) => `这个${a}有点儿旧，对不起，我不想换。`, got = (a, b, n) => `我用${a}换了${b}，这个${b}${n}元。`;
  const BRAVE = [["我敢在大海里游泳。", "Tớ dám bơi ở biển."], ["我敢一个人去旅行。", "Tớ dám đi du lịch một mình."], ["我敢骑马。", "Tớ dám cưỡi ngựa."], ["我敢一个人睡觉。", "Tớ dám ngủ một mình."], ["我敢在大家面前唱歌。", "Tớ dám hát trước mặt mọi người."], ["我敢说“对不起”。", "Tớ dám nói lời xin lỗi."]];
  const WHO = { 爸爸妈妈: "bố mẹ", 奶奶: "bà", 朋友: "bạn" }, GIFT = { 买了一辆自行车: "mua một chiếc xe đạp", 准备了一个大蛋糕: "chuẩn bị một cái bánh thật to", 买了一个新书包: "mua một cái cặp mới" }, AGE = { 六: "sáu", 八: "tám", 九: "chín" };
  window.PCA_UNIT = {
    meta: {
      id: "yct6-lesson11-swap", course: "YCT 6", lesson: "Bài 11", kit: "yct", digits: true, tests: true,
      title: "我用帽子换你的盘子。", titlePy: "wǒ yòng mào zi huàn nǐ de pán zi", titleVi: "Tớ lấy mũ đổi cái đĩa của cậu.", hero: "我用帽子换你的盘子。", heroPy: "wǒ yòng mào zi huàn nǐ de pán zi",
      line: "Sân trường mở chợ đổi đồ! Trải tấm khăn ra, bày đồ lên, rồi hỏi bạn xem có chịu đổi không nào.",
      about: "Mua bán và đổi đồ với 我用……换……, nói tiêu bao nhiêu tiền, bao nhiêu thời gian với 花了, khen với 多……啊, chê đắt với 够贵的, kể chuyện tập xe đạp với 不敢, 害怕, 学会了. Trang làm theo một phiên chợ đổi đồ ở sân trường: tấm khăn bày đồ để mặc cả, thẻ bingo, bảng đổi đồ của lớp, bình chọn bạn dũng cảm nhất, truyện 画蛇添足 và bài kiểm tra trong sách.",
      theme: "#6b2a66", navLabel: "Các thẻ giá", startLabel: "Vào chợ thôi", home: "../../index.html",
    },
    design: { concept: "a swap market in the school yard: striped blankets on the ground, plum and aqua, hand-written price tags on strings", navigation: "price tags hanging on one string, one for each part; the part you are in is turned over", signature: "the swap blanket on the landing: put down one of your things, point at one of theirs, ask 我用……换……，可以吗？ and see if the other child agrees", fonts: ["Podkova", "LXGW WenKai GB", "Andika"], palette: ["#6b2a66", "#3a1338", "#fdf0ea", "#7dd3c8", "#e2562f"] },
    hero: { image: img("hero"), focus: "50% 40%" },
    lexicon: {
      /* earlier lessons */ "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "王": "Wáng", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "马": "mǎ", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "天": "tiān", "是": "shì", "很": "hěn", "一": "yī", "妈妈": "mā ma", "练习": "liàn xí", "人": "rén", "的": "de", "这": "zhè", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "多少": "duō shao", "两个": "liǎng gè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "两": "liǎng", "百": "bǎi", "书": "shū", "三": "sān", "五": "wǔ", "六": "liù", "八": "bā", "今天": "jīn tiān", "今": "jīn", "新": "xīn", "真": "zhēn", "去": "qù", "些": "xiē", "怎么": "zěn me", "买": "mǎi", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "吧": "ba", "在": "zài", "店": "diàn", "电": "diàn", "房间": "fáng jiān", "前": "qián", "那": "nà", "玩": "wán", "这儿": "zhè r", "售货员": "shòu huò yuán", "少": "shǎo", "斤": "jīn", "件": "jiàn", "不贵": "bú guì", "穿": "chuān", "女": "nǚ", "男": "nán", "好吃": "hǎo chī", "两百": "liǎng bǎi", "衣": "yī", "果": "guǒ", "还是": "hái shì", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "还": "hái", "和": "hé", "爸爸": "bà ba", "没有": "méi yǒu", "呢": "ne", "岁": "suì", "做": "zuò", "饭": "fàn", "他们": "tā men", "里": "li", "后": "hòu", "上": "shàng", "到": "dào", "吃饭": "chī fàn", "医生": "yī shēng", "读": "dú", "唱": "chàng", "歌": "gē", "友": "yǒu", "朋": "péng", "时候": "shí hou", "车": "chē", "医": "yī", "弟弟": "dì di", "睡": "shuì", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "觉": "jiào", "开": "kāi", "日": "rì", "下": "xià", "了": "le", "雪": "xuě", "来": "lái", "喝": "hē", "两天": "liǎng tiān", "可": "kě", "以": "yǐ", "月": "yuè", "没问题": "méi wèn tí", "服务员": "fú wù yuán", "给": "gěi", "杯": "bēi", "茶": "chá", "二十": "èr shí", "饺子": "jiǎo zi", "年": "nián", "都": "dōu", "话": "huà", "听": "tīng", "她们": "tā men", "晚": "wǎn", "同学们": "tóng xué men", "九": "jiǔ", "时间": "shí jiān", "出去": "chū qù", "晚上": "wǎn shang", "时": "shí", "名": "míng", "叫": "jiào", "完": "wán", "哥哥": "gē ge", "妹妹": "mèi mei", "说一说": "shuō yi shuō", "现在": "xiàn zài", "事": "shì", "钟": "zhōng", "只": "zhī", "猫": "māo", "小猫": "xiǎo māo", "房间里": "fáng jiān li", "第": "dì", "第一": "dì yī", "狗": "gǒu", "小狗": "xiǎo gǒu", "游": "yóu", "间": "jiān", "就": "jiù", "次": "cì", "教": "jiào", "但": "dàn", "起": "qǐ", "拿": "ná", "面": "miàn", "礼": "lǐ", "爸": "bà", "泳": "yǒng", "球": "qiú", "得": "de", "比": "bǐ", "题": "tí", "准备好": "zhǔn bèi hǎo", "还没": "hái méi", "别": "bié", "送": "sòng", "条": "tiáo", "爷爷": "yé ye", "服": "fú", "鱼": "yú", "从": "cóng", "跑": "pǎo", "几个": "jǐ gè", "着": "zhe", "最": "zuì", "舒服": "shū fu", "很快": "hěn kuài", "儿": "ér", "出": "chū", "每": "měi", "红": "hóng", "等": "děng", "乐": "lè", "得多": "de duō", "吃的": "chī de", "一次": "yí cì", "漂": "piào", "房": "fáng", "孩": "hái", "包": "bāo", "眼睛": "yǎn jing", "长": "cháng", "张": "zhāng", "鸟": "niǎo", "小鸟": "xiǎo niǎo", "多漂亮": "duō piào liang", "奶奶": "nǎi nai", "蛋糕": "dàn gāo", "坏": "huài", "多长时间": "duō cháng shí jiān", "子": "zi", "瘦": "shòu", "努": "nǔ", "又": "yòu", "办": "bàn", "什": "shén", "么": "me", "习": "xí", "你看": "nǐ kàn", "姐": "jiě", "认": "rèn", "练": "liàn", "故事": "gù shi", "讲": "jiǎng", "法": "fǎ", "市": "shì", "行": "xíng", "这么多": "zhè me duō", "才": "cái", "自": "zì", "海": "hǎi", "急": "jí", "准": "zhǔn", "星": "xīng", "现": "xiàn", "办法": "bàn fǎ", "太阳": "tài yáng", "亮": "liàng", "我家": "wǒ jiā", "邻": "lín", "图": "tú", "鸡": "jī", "蛋": "dàn", "糕": "gāo", "奶": "nǎi", "一名": "yì míng", "然": "rán", "纸": "zhǐ", "极": "jí", "喝了": "hē le", "节": "jié", "爸妈": "bà mā", "服务": "fú wù", "员": "yuán", "双": "shuāng", "熊": "xióng", "眼": "yǎn", "睛": "jīng", "当": "dāng", "喝茶": "hē chá", "得很快": "de hěn kuài", "阿姨": "ā yí", "叔叔": "shū shu", "月亮": "yuè liang", "瓜": "guā", "这辆": "zhè liàng", "程": "chéng", "护": "hù", "另": "lìng", "物": "wù", "护士": "hù shi", "个人": "gè rén", "市场": "shì chǎng", "旅": "lǚ", "场": "chǎng", "货": "huò", "售": "shòu", "象": "xiàng", "勇": "yǒng", "强": "qiáng", "小明": "Xiǎo míng", "公": "gōng", "虎": "hǔ", "合适不合适": "hé shì bù hé shì", "店员": "diàn yuán", "练一练": "liàn yi liàn", "定": "dìng", "猴": "hóu", "标准": "biāo zhǔn", "逛": "guàng", "汗": "hàn", "芳": "fāng", "给我": "gěi wǒ", "便宜了": "pián yi le", "贵点儿": "guì diǎn r", "太贵": "tài guì", "一换": "yí huàn", "换一换": "huàn yi huàn", "丽": "lì", "妹": "mèi", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "读一读": "dú yi dú", "伟强": "Wěi qiáng", "伟": "wěi", "乌": "wū", "龟": "guī", "龙": "lóng", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "弟": "dì", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "兔": "tù", "鸭": "yā", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "怎": "zěn", "骆驼": "luò tuo", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "我的猫": "wǒ de māo", "宾果": "bīn guǒ", "丑": "chǒu", "西": "xī", "真漂亮": "zhēn piào liang", "做什么": "zuò shén me", "胖老虎": "pàng lǎo hǔ", "瘦老虎": "shòu lǎo hǔ", "买了": "mǎi le", "胖的": "pàng de", "护士叔叔": "hù shi shū shu", "饺": "jiǎo", "给你": "gěi nǐ", "听一听": "tīng yi tīng", "三十": "sān shí", "小蜥蜴": "xiǎo xī yì", "蜥蜴": "xī yì", "小蜈蚣": "xiǎo wú gōng", "蜈蚣": "wú gōng", "生日礼物": "shēng rì lǐ wù", "东": "dōng", "一个新": "yí ge xīn", "所": "suǒ", "都是": "dōu shì", "他的": "tā de", "讲故事": "jiǎng gù shi", "大明": "Dà míng", "狐狸": "hú li", "公鸡医生": "gōng jī yī shēng", "你在做什么": "nǐ zài zuò shén me", "那个人": "nà ge rén", "兔子": "tù zi", "个小时": "ge xiǎo shí", "候": "hòu", "熊猫宝宝": "xióng māo bǎo bao", "叶公": "Yè gōng", "哥": "gē", "小红": "Xiǎo hóng", "白阿姨": "Bái ā yí", "我想": "wǒ xiǎng", "我是": "wǒ shì", "阿宝": "Ā bǎo", "阿": "Ā", "宝": "bǎo", "多长": "duō cháng", "居": "jū", "让我": "ràng wǒ", "备": "bèi", "力": "lì", "准备礼物": "zhǔn bèi lǐ wù", "很努力": "hěn nǔ lì", "你在": "nǐ zài", "杰克": "Jié kè", "宜": "yí", "便": "pián", "夏": "xià", "盘": "pán", "我用": "wǒ yòng", "很便宜": "hěn pián yi", "的人": "de rén", "看图": "kàn tú", "太短": "tài duǎn", "我给你": "wǒ gěi nǐ", "你看看": "nǐ kàn kan", "可爱啊": "kě ài a", "很漂亮": "hěn piào liang", "条裤子": "tiáo kù zi", "这双鞋": "zhè shuāng xié", "季": "jì", "哈": "hā",
      "元": "yuán", "一元": "yì yuán", "十元": "shí yuán", "贵": "guì", "够": "gòu", "花": "huā", "花了": "huā le", "帽子": "mào zi", "帽": "mào", "换": "huàn", "换来的": "huàn lái de", "旧": "jiù", "试": "shì", "试一下": "shì yí xià", "一下": "yí xià", "合适": "hé shì", "合": "hé", "适": "shì", "不合适": "bù hé shì", "辆": "liàng", "一辆": "yí liàng", "为": "wèi", "为我": "wèi wǒ", "紧张": "jǐn zhāng", "紧": "jǐn", "敢": "gǎn", "不敢": "bù gǎn", "害怕": "hài pà", "害": "hài", "怕": "pà",
      "多便宜啊": "duō pián yi a", "便宜": "pián yi", "啊": "a", "盘子": "pán zi", "多少钱": "duō shao qián", "钱": "qián", "那个": "nà ge", "一个": "yí ge", "这个": "zhè ge", "的时候": "de shí hou", "买的": "mǎi de", "可以": "kě yǐ", "有点儿": "yǒu diǎn r", "不旧": "bú jiù", "去年": "qù nián", "漂亮": "piào liang", "但是": "dàn shì", "对不起": "duì bu qǐ", "不想": "bù xiǎng", "用": "yòng",
      "自行车": "zì xíng chē", "那是": "nà shì", "生日": "shēng rì", "爸爸妈妈": "bà ba mā ma", "礼物": "lǐ wù", "教我": "jiāo wǒ", "骑车": "qí chē", "骑": "qí", "开始": "kāi shǐ", "让": "ràng", "不要": "bú yào", "勇敢": "yǒng gǎn", "点儿": "diǎn r", "两个小时": "liǎng ge xiǎo shí", "两个多小时": "liǎng ge duō xiǎo shí", "小时": "xiǎo shí", "学会": "xué huì", "学会了": "xué huì le", "爱": "ài",
      "太贵了": "tài guì le", "很贵": "hěn guì", "贵不贵": "guì bu guì", "换衣服": "huàn yī fu", "准备": "zhǔn bèi", "极了": "jí le", "面前": "miàn qián", "大家面前": "dà jiā miàn qián", "睡觉": "shuì jiào", "旅行": "lǚ xíng", "大海里": "dà hǎi li", "大海": "dà hǎi", "游泳": "yóu yǒng", "一个人": "yí ge rén", "唱歌": "chàng gē", "骑马": "qí mǎ",
      "书包": "shū bāo", "足球": "zú qiú", "杯子": "bēi zi", "玩具": "wán jù", "闹钟": "nào zhōng", "电话": "diàn huà", "我们换吧": "wǒ men huàn ba", "东西": "dōng xi",
      "可爱": "kě ài", "快": "kuài", "跑得": "pǎo de", "长得": "zhǎng de", "高": "gāo", "包饺子": "bāo jiǎo zi", "骑自行车": "qí zì xíng chē", "星星": "xīng xing", "熊猫": "xióng māo",
      "画蛇添足": "huà shé tiān zú", "画蛇": "huà shé", "蛇": "shé", "画": "huà", "添": "tiān", "足": "zú", "从前": "cóng qián", "几个人": "jǐ ge rén", "几只": "jǐ zhī", "几": "jǐ", "比赛": "bǐ sài", "谁": "shéi", "先": "xiān", "画好": "huà hǎo", "这壶酒": "zhè hú jiǔ", "酒": "jiǔ", "壶": "hú", "画得": "huà de", "第一个": "dì yī ge", "画完": "huà wán", "他们都": "tā men dōu", "脚": "jiǎo", "另一个人": "lìng yí ge rén", "所以": "suǒ yǐ", "不是": "bú shì", "才是": "cái shì", "第一名": "dì yī míng", "说完": "shuō wán", "把": "bǎ",
      "在做": "zài zuò", "灯": "dēng", "坏了": "huài le", "拿的": "ná de", "报纸": "bào zhǐ", "这些": "zhè xiē", "别人": "bié rén", "看到": "kàn dào", "猴子": "hóu zi", "老虎": "lǎo hǔ", "当然": "dāng rán", "不怕": "bú pà", "一双": "yì shuāng", "这双": "zhè shuāng", "鞋": "xié", "送给": "sòng gěi", "看看": "kàn kan", "努力": "nǔ lì", "那么": "nà me", "长时间": "cháng shí jiān", "一定": "yí dìng", "问题": "wèn tí", "明白": "míng bai", "这么": "zhè me", "跳": "tiào",
      "一出去": "yì chū qù", "邻居": "lín jū", "叫它": "jiào tā", "它": "tā", "大胖猫": "dà pàng māo", "哈哈": "hā ha", "没办法": "méi bàn fǎ", "胖": "pàng", "这条": "zhè tiáo", "一条": "yì tiáo", "裤子": "kù zi", "短": "duǎn", "太短了": "tài duǎn le", "穿着": "chuān zhe", "不舒服": "bù shū fu", "长的": "cháng de", "尝": "cháng", "洗": "xǐ", "第一次": "dì yī cì", "手里": "shǒu li", "出汗": "chū hàn", "生气": "shēng qì", "着急": "zháo jí", "西瓜": "xī guā", "一斤": "yì jīn", "块": "kuài", "还不是": "hái bú shì", "季节": "jì jié", "等到": "děng dào", "夏天": "xià tiān", "圆": "yuán", "衣服": "yī fu", "不少": "bù shǎo", "一件": "yí jiàn", "准时": "zhǔn shí", "认真": "rèn zhēn",
      "买辆": "mǎi liàng", "新的": "xīn de", "面包": "miàn bāo", "一共": "yí gòng", "两百二十": "liǎng bǎi èr shí", "每天": "měi tiān", "晚饭": "wǎn fàn", "好吃的": "hǎo chī de", "什么时候": "shén me shí hou", "会": "huì", "新书包": "xīn shū bāo", "大蛋糕": "dà dàn gāo", "旧帽子": "jiù mào zi", "那么长": "nà me cháng", "先画": "xiān huà", "我的": "wǒ de", "你的": "nǐ de", "没有脚": "méi yǒu jiǎo", "为妈妈": "wèi mā ma", "为我们": "wèi wǒ men", "开始画": "kāi shǐ huà",
    },
    cast: {
      mali: { zh: "玛丽", vi: "Mary", image: "../_cast/assets/img/face-yct-mali.webp", voice: "zh-CN-XiaoyiNeural" },
      jieke: { zh: "杰克", vi: "Jack", image: "../_cast/assets/img/face-yct-jieke.webp", voice: "zh-CN-YunxiNeural" },
      david: { zh: "大卫", vi: "David", image: "../_cast/assets/img/face-yct-david.webp", voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
    },
    lessons: [
      {
        id: "1", time: "读一读", zh: "我用帽子换你的盘子", tone: "wǒ yòng mào zi huàn nǐ de pán zi", title: "Mặc cả ở chợ sân trường", say: "多便宜啊！", place: "Sân trường có chợ đồ cũ. Jack bày đồ trên tấm khăn. Mary thích cái đĩa, nhưng mười tệ thì đắt quá!", image: img("scene-1"), book: "Sách trang 85 và 86",
        dialogue: [["mali", "那个盘子多少钱？", "Cái đĩa kia bao nhiêu tiền?"], ["jieke", "十元一个。", "Mười tệ một cái."], ["mali", "够贵的！", "Đắt thế!"], ["jieke", "多便宜啊！我买的时候，花了30元！", "Rẻ quá đi chứ! Lúc tớ mua, tốn ba mươi tệ đấy!"], ["mali", "我用这个帽子换你的盘子，可以吗？", "Tớ lấy cái mũ này đổi cái đĩa của cậu, được không?"], ["jieke", "这个帽子有点儿旧。", "Cái mũ này hơi cũ."], ["mali", "不旧，是去年买的。", "Không cũ đâu, mới mua năm ngoái mà."], ["jieke", "我试一下。", "Để tớ đội thử."], ["mali", "很合适！很漂亮！", "Vừa lắm! Đẹp lắm!"], ["jieke", "是吗？但是对不起，我不想换。", "Thế à? Nhưng xin lỗi nhé, tớ không muốn đổi."]],
        words: [
          w("元", "yuán", "lượng từ", "tệ (tiền Trung Quốc)", "yuan", "nguyên", "w-yuan", [["一元钱", "một tệ"], ["十元一个。", "Mười tệ một cái."]]),
          w("贵", "guì", "tính từ", "đắt", "expensive", "quý", "w-gui", [["太贵了", "đắt quá"]]),
          w("花", "huā", "động từ", "tiêu, tốn (tiền, thời gian)", "spend, cost", "hoa", "w-hua", [["花了30元", "tốn ba mươi tệ"]]),
          w("帽子", "màozi", "danh từ", "cái mũ", "cap, hat", "mạo tử", "g-maozi", [["我的帽子", "cái mũ của tớ"]]),
          w("换", "huàn", "động từ", "đổi; thay", "swap; change", "hoán", "w-huan", [["用帽子换盘子", "lấy mũ đổi đĩa"], ["换衣服", "thay quần áo"]]),
          w("旧", "jiù", "tính từ", "cũ", "old, worn", "cựu", "w-jiu", [["旧帽子", "cái mũ cũ"]]),
          w("试", "shì", "động từ", "thử", "try", "thí", "w-shi", [["试一下", "thử một chút"]]),
          w("合适", "héshì", "tính từ", "vừa, hợp", "fit, appropriate", "hợp thích", "w-heshi", [["很合适", "rất vừa"]]),
        ],
        grammar: [
          { title: "我用 A 换 B: tớ lấy A đổi B", formula: ["我", "用", "A", "换", "B"], image: img("w-huan"), vi: "Đồ của mình đứng sau 用, đồ muốn lấy đứng sau 换. Muốn hỏi bạn có chịu không thì thêm 可以吗？",
            arrows: [{ from: "我换帽子你的盘子。", to: "我用帽子换你的盘子。", why: "Đồ của mình đi với 用, đứng trước 换.", fix: true }, { from: "我用帽子换你的盘子。", to: "我用帽子换你的盘子，可以吗？", why: "Thêm 可以吗: được không?" }, { from: "可以吗？", to: "对不起，我不想换。", why: "Từ chối lịch sự: xin lỗi trước, rồi nói 不想换." }],
            ex: [["我用这个帽子换你的盘子，可以吗？", "Tớ lấy cái mũ này đổi cái đĩa của cậu, được không?"]], build: [["我用", "tớ lấy"], ["这个帽子", "cái mũ này"], ["换", "đổi"], ["你的盘子。", "cái đĩa của cậu"]], buildVi: "Tớ lấy cái mũ này đổi cái đĩa của cậu." },
          { title: "多便宜啊！: rẻ quá đi!", formula: ["多", "便宜", "啊！"], image: img("w-gui"), vi: "多……啊！ dùng để kêu lên khi khen hoặc ngạc nhiên. 够……的 cũng vậy: 够贵的: đắt ghê.",
            arrows: [{ from: "很便宜。", to: "多便宜啊！", why: "Từ câu nói thường thành câu cảm thán." }, { from: "多很便宜啊！", to: "多便宜啊！", why: "Có 多 rồi thì bỏ 很.", fix: true }, { from: "很贵。", to: "够贵的！", why: "够……的: … ghê, … thật đấy." }],
            ex: [["多便宜啊！", "Rẻ quá đi!"], ["够贵的！", "Đắt thế!"]], build: [["这个盘子", "cái đĩa này"], ["多便宜", "rẻ biết bao"], ["啊！", "(kêu lên)"]], buildVi: "Cái đĩa này rẻ biết bao!" },
        ],
        strokes: ["元", "换", "旧"],
      },
      {
        id: "2", time: "说一说", zh: "我的旧自行车", tone: "wǒ de jiù zì xíng chē", title: "Hai tiếng là biết đi xe", say: "我花了两个小时就学会了！", place: "David không mang chiếc xe đạp cũ ra chợ đổi. David kể vì sao em ấy quý chiếc xe này.", image: img("scene-2"), book: "Sách trang 85 và 87",
        dialogue: [["david", "我家有一辆旧自行车，那是我6岁生日的时候，爸爸妈妈为我买的礼物。", "Nhà tớ có một chiếc xe đạp cũ, đó là món quà bố mẹ mua cho tớ hồi sinh nhật sáu tuổi."], ["david", "爸爸教我骑车，开始的时候我很紧张，不敢骑。", "Bố dạy tớ đi xe, lúc đầu tớ rất căng thẳng, không dám đi."], ["david", "爸爸让我不要害怕，勇敢点儿。", "Bố bảo tớ đừng sợ, dũng cảm lên."], ["david", "我花了两个小时就学会了！", "Tớ chỉ mất hai tiếng là biết đi!"], ["david", "我爱我的自行车，我爱爸爸妈妈！", "Tớ yêu chiếc xe đạp của tớ, tớ yêu bố mẹ!"]],
        words: [
          w("辆", "liàng", "lượng từ", "chiếc (đếm xe)", "measure word for bicycles, cars", "lượng", "w-liang", [["一辆自行车", "một chiếc xe đạp"]]),
          w("为", "wèi", "giới từ", "cho, vì (ai)", "for", "vị", "w-wei", [["为妈妈准备礼物", "chuẩn bị quà cho mẹ"]]),
          w("紧张", "jǐnzhāng", "tính từ", "căng thẳng, hồi hộp", "nervous", "khẩn trương", "w-jinzhang", [["紧张极了", "căng thẳng vô cùng"]]),
          w("敢", "gǎn", "động từ", "dám", "dare", "cảm", "w-gan", [["不敢", "không dám"], ["我敢骑马。", "Tớ dám cưỡi ngựa."]]),
          w("害怕", "hàipà", "động từ", "sợ", "fear, be afraid of", "hại phạ", "w-haipa", [["不要害怕", "đừng sợ"]]),
        ],
        grammar: [
          { title: "花了……就……: chỉ mất … là …", formula: ["花了", "两个小时", "就", "学会了"], image: img("w-hua"), vi: "花了 đi với tiền hoặc thời gian. 就 cho biết như thế là nhanh, là ít.",
            arrows: [{ from: "我花了30元。", to: "我花了两个小时。", why: "花 dùng cho cả tiền và thời gian." }, { from: "我花了两个小时学会了。", to: "我花了两个小时就学会了。", why: "Thêm 就: nhanh thế đã biết rồi." }, { from: "我就花了两个小时学会了。", to: "我花了两个小时就学会了。", why: "就 đứng ngay trước 学会了.", fix: true }],
            ex: [["我花了两个小时就学会了！", "Tớ chỉ mất hai tiếng là biết đi!"]], build: [["我花了", "tớ mất"], ["两个小时", "hai tiếng"], ["就学会了。", "là biết rồi"]], buildVi: "Tớ chỉ mất hai tiếng là biết rồi." },
          { title: "敢, 不敢: dám, không dám", formula: ["我", "不敢", "骑"], image: img("w-gan"), vi: "敢 đứng trước động từ. Không dám thì nói 不敢. Khuyên bạn thì nói 不要害怕, 勇敢点儿.",
            arrows: [{ from: "我不敢骑。", to: "我敢骑了！", why: "Trước không dám, giờ dám rồi: thêm 了." }, { from: "我骑不敢。", to: "我不敢骑。", why: "不敢 đứng trước động từ.", fix: true }, { from: "我不敢骑。", to: "不要害怕，勇敢点儿。", why: "Bạn không dám thì mình khuyên như thế này." }],
            ex: [["开始的时候我很紧张，不敢骑。", "Lúc đầu tớ rất căng thẳng, không dám đi."]], build: [["开始的时候", "lúc đầu"], ["我很紧张，", "tớ rất căng thẳng"], ["不敢骑。", "không dám đi"]], buildVi: "Lúc đầu tớ rất căng thẳng, không dám đi." },
        ],
        maker: { zh: "生日礼物", vi: "Món quà sinh nhật", note: "Sách hỏi: món quà sinh nhật bạn thích nhất là gì, năm bạn mấy tuổi, ai tặng? Chọn rồi đọc câu, sau đó kể món quà thật của bạn.",
          rows: [{ vi: "Mấy tuổi", opts: Object.entries(AGE).map(([z, v]) => [z, z, v]) }, { vi: "Ai tặng", opts: Object.entries(WHO).map(([z, v]) => [z, z, v]) }, { vi: "Làm gì cho mình", opts: [["买了一辆自行车", "买了一辆自行车", "mua một chiếc xe đạp", img("w-liang")], ["准备了一个大蛋糕", "准备了一个大蛋糕", "chuẩn bị một cái bánh thật to", img("m-dangao")], ["买了一个新书包", "买了一个新书包", "mua một cái cặp mới", img("g-shubao")]] }],
          out: ([a, b, c]) => [`我${a}岁生日的时候，${b}为我${c}。`, `Hồi sinh nhật ${AGE[a]} tuổi, ${WHO[b]} ${GIFT[c]} cho tớ.`] },
        strokes: ["为", "车", "怕"],
      },
      {
        id: "3", time: "换一换", zh: "我敢换", tone: "wǒ gǎn huàn", title: "Đổi đồ và chọn bạn dũng cảm nhất", say: "我敢一个人去旅行。", place: "Cả lớp mở chợ của mình: khen đồ thật khéo, đổi đồ với bạn, rồi bình chọn ai dũng cảm nhất.", image: img("scene-3"), book: "Sách trang 88 và 89", words: [], grammar: [],
        match: { zh: "看图说一说", vi: "Nhìn tranh, nói cho đủ câu", note: "Nhìn từng tranh, chọn từ A đến F điền vào chỗ trống, rồi đọc to cả câu. Mỗi từ dùng một lần.",
          bank: [["A", null, "可爱", "đáng yêu"], ["B", null, "骑自行车", "đi xe đạp"], ["C", null, "高", "cao"], ["D", null, "漂亮", "đẹp"], ["E", null, "包饺子", "gói sủi cảo"], ["F", null, "快", "nhanh"]],
          items: [
            { kind: "pick", image: img("p-1"), lines: [["", "星星多___啊！"]], a: "D", vi: "Sao đẹp quá!", why: "Khen bầu trời sao: 漂亮." },
            { kind: "pick", image: img("p-2"), lines: [["", "熊猫多___啊！"]], a: "A", vi: "Gấu trúc đáng yêu quá!", why: "Khen gấu trúc: 可爱." },
            { kind: "pick", image: img("p-3"), lines: [["", "他跑得多___啊！"]], a: "F", vi: "Bạn ấy chạy nhanh quá!", why: "Chạy thì nhanh: 快." },
            { kind: "pick", image: img("p-4"), lines: [["", "他长得多___啊！"]], a: "C", vi: "Anh ấy cao quá!", why: "Anh cầu thủ bóng rổ rất cao." },
            { kind: "pick", image: img("p-5"), lines: [["", "她学会了___。"]], a: "E", vi: "Bạn ấy đã biết gói sủi cảo.", why: "Mẹ dạy, bạn ấy gói được rồi." },
            { kind: "pick", image: img("p-6"), lines: [["", "他学会了___。"]], a: "B", vi: "Bạn ấy đã biết đi xe đạp.", why: "Bố không cần giữ xe nữa." },
          ] },
        strokes: ["敢", "试"],
      },
      {
        id: "4", time: "讲故事", zh: "画蛇添足", tone: "huà shé tiān zú", title: "Vẽ rắn thêm chân", say: "蛇没有脚！", place: "Ngày xưa có mấy người thi vẽ rắn. Ai vẽ xong trước thì được uống bình rượu. Rồi có người vẽ thêm… chân cho rắn!", image: img("scene-4"), book: "Sách trang 90", words: [], grammar: [],
        story: { zh: "画蛇添足", vi: "Vẽ rắn thêm chân", note: "Nghe từng tranh, rồi kể lại bằng lời của bạn.", ask: "Truyện muốn nhắc mình điều gì? Gợi ý: việc đã xong và đã tốt thì không cần thêm thứ thừa. Người ta gọi như thế là 画蛇添足.",
          pics: [
            { image: img("story-1"), vi: "Cuộc thi vẽ rắn", lines: [["", "从前，几个人比赛画蛇，谁先画好，就可以喝这壶酒。", "Ngày xưa, mấy người thi vẽ rắn, ai vẽ xong trước thì được uống bình rượu này."]] },
            { image: img("story-2"), vi: "Xong đầu tiên", lines: [["", "有一个人画得很快，第一个画完了。", "Có một người vẽ rất nhanh, là người đầu tiên vẽ xong."]] },
            { image: img("story-3"), vi: "Thêm mấy cái chân", lines: [["", "他想：我比他们都快，再给蛇画几只脚吧。", "Người ấy nghĩ: mình nhanh hơn tất cả, vẽ thêm cho rắn mấy cái chân vậy."], ["", "他给蛇画脚的时候，另一个人画完了。", "Lúc người ấy đang vẽ chân cho rắn, một người khác đã vẽ xong."]] },
            { image: img("story-4"), vi: "Ai mới là người thắng?", lines: [["", "那个人说：“蛇没有脚，所以你画的不是蛇，我才是第一名！”", "Người kia nói: “Rắn không có chân, nên cái anh vẽ không phải là rắn, tôi mới là người thứ nhất!”"], ["", "说完，那个人就把酒喝了。", "Nói xong, người kia uống luôn bình rượu."]] },
          ] },
        game: { zh: "画蛇比赛", vi: "Thi vẽ rắn",
          how: ["Chia lớp thành hai đội. Mỗi đội cử một bạn lên bảng.", "Cô hô 开始画！ Ai vẽ xong con rắn trước thì hô 我画完了！", "Cả lớp soi: rắn nào có chân, có sừng, có cánh thì cả lớp hô 画蛇添足！ và đội đó mất điểm.", "Vẽ đúng và xong trước thì được một điểm. Đổi bạn khác rồi chơi tiếp."],
          say: [["开始画！", "Bắt đầu vẽ!"], ["我画完了！", "Tớ vẽ xong rồi!"], ["蛇没有脚！", "Rắn không có chân!"], ["我才是第一名！", "Tớ mới là người thứ nhất!"]] },
        strokes: ["画", "足"],
      },
      {
        id: "5", time: "练一练", zh: "试一下", tone: "shì yí xià", title: "Làm bài trong sách", say: "没问题，试一下！", place: "Chợ tan rồi, dọn khăn thôi. Trước khi về, làm thử bài kiểm tra trong sách: nghe, đọc và viết.", image: img("scene-5"), book: "Sách trang 91 và 92", words: [], grammar: [],
        test: { zh: "听一听", vi: "Nghe rồi chọn Đúng hay Sai (phần 1)", note: "Nghe đoạn hội thoại, nhìn tranh. Tranh khớp với lời nói thì chọn Đúng.",
          items: [
            { kind: "tf", image: img("t-1"), lines: [["b", "妈，你在做什么呢？"], ["a", "房间里的灯坏了，我换一个。"]], a: "Đúng", vi: "Mẹ ơi, mẹ đang làm gì thế? Đèn trong phòng hỏng rồi, mẹ thay cái khác.", why: "Trong tranh, cô ấy đang thay bóng đèn." },
            { kind: "tf", image: img("t-2"), lines: [["b", "你拿的是新报纸吗？"], ["a", "不是，这些都是别人不要的旧报纸。"]], a: "Sai", vi: "Bạn cầm báo mới à? Không, đây toàn là báo cũ người ta không cần nữa.", why: "Trong tranh, bạn ấy ôm một chồng hộp quà, không phải báo." },
            { kind: "tf", image: img("t-3"), lines: [["a", "看到猴子和老虎，你不害怕吗？"], ["b", "当然不怕。"]], a: "Sai", vi: "Thấy khỉ và hổ, bạn không sợ à? Tất nhiên là không sợ.", why: "Trong tranh, cậu bé che mắt vì sợ." },
            { kind: "tf", image: img("t-4"), lines: [["a", "这双鞋真漂亮，是送给我的？"], ["b", "当然。你看看合适不合适？"]], a: "Đúng", vi: "Đôi giày này đẹp thật, tặng tớ à? Tất nhiên. Bạn xem có vừa không?", why: "Tranh là một đôi giày đỏ." },
            { kind: "tf", image: img("t-5"), lines: [["b", "你很努力，练习了那么长时间，一定没问题。"], ["a", "我明白，但是这么多人，我还是不敢跳。"]], a: "Đúng", vi: "Bạn rất chăm, luyện lâu như thế, nhất định sẽ ổn. Tớ hiểu, nhưng đông người thế này, tớ vẫn không dám múa.", why: "Bạn múa ba lê nấp sau tấm rèm, chưa dám ra." },
          ] },
        gaps: [
          { lines: [["a", "我的猫一出去，邻居就叫它“大胖猫”。"], ["b", "哈哈，那没办法，它是___胖的。"]], o: ["真", "极了", "够"], a: "够", vi: "Mèo của tớ cứ ra ngoài là hàng xóm gọi nó là “mèo béo ú”. Ha ha, chịu thôi, nó béo ghê mà." },
          { lines: [["b", "这条裤子太短了，穿着不舒服。"], ["a", "那我给你换一条长的___一下。"]], o: ["尝", "试", "洗"], a: "试", vi: "Cái quần này ngắn quá, mặc không thoải mái. Vậy tôi đổi cho bạn cái dài để thử nhé." },
          { lines: [["b", "你是第一次骑马？害怕吗？"], ["a", "有点儿___，我的手里都出汗了。"]], o: ["生气", "着急", "紧张"], a: "紧张", vi: "Bạn cưỡi ngựa lần đầu à? Có sợ không? Hơi căng thẳng, tay tớ ra cả mồ hôi rồi." },
          { lines: [["b", "西瓜真___，20块一斤。"], ["a", "现在还不是吃西瓜的季节，等到夏天就便宜了。"]], o: ["大", "圆", "贵"], a: "贵", vi: "Dưa hấu đắt thật, hai mươi tệ nửa cân. Giờ chưa phải mùa dưa hấu, đến hè là rẻ thôi." },
          { lines: [["b", "都两个多小时了，怎么还没买？"], ["a", "这儿衣服是不少，但是没有一件___的。"]], o: ["准时", "认真", "合适"], a: "合适", vi: "Hơn hai tiếng rồi, sao vẫn chưa mua? Ở đây quần áo nhiều thật, nhưng chẳng có cái nào vừa." },
        ],
        chars: {
          tiles: ["旧", "花", "元", "为", "会"],
          items: [
            { t: "这辆自行车太___了，我想买辆新的。", py: "jiù", a: "旧", vi: "Chiếc xe đạp này cũ quá rồi, tớ muốn mua chiếc mới." },
            { t: "你今天买面包___了多少钱？", py: "huā", a: "花", vi: "Hôm nay bạn mua bánh mì hết bao nhiêu tiền?" },
            { t: "这些东西一共两百二十___。", py: "yuán", a: "元", vi: "Những thứ này tất cả là hai trăm hai mươi tệ." },
            { t: "每天晚上妈妈都___我们准备好吃的晚饭。", py: "wèi", a: "为", vi: "Tối nào mẹ cũng chuẩn bị bữa tối ngon cho chúng tớ." },
            { t: "你是什么时候学___骑自行车的？", py: "huì", a: "会", vi: "Bạn biết đi xe đạp từ bao giờ?" },
          ] },
        tricky: [["j", "jiù", "Mặt lưỡi áp gần răng dưới, không bật hơi, đọc gần như “chi-âu” nhanh, giọng rơi xuống.", "旧"], ["sh", "shì", "Uốn đầu lưỡi lên, hơi đi ra như “s” nặng, giọng rơi xuống.", "试"], ["h", "huàn", "Đọc như “h” nhưng sâu trong họng hơn, giọng rơi xuống.", "换"], ["zh", "zhāng", "Uốn đầu lưỡi lên như “tr” nặng, không bật hơi, giọng cao và ngang.", "张"]],
        strokes: ["花", "会"],
      },
    ],
    walk: { intro: "Đi một vòng quanh chợ. Nói đúng câu thì gom được một món đồ vào giỏ.", got: "Thêm một món vào giỏ!", all: "Giỏ đầy sáu món rồi, đi chợ giỏi quá!", some: "Giỏ đã có {n} món. Đi thêm một vòng cho đủ sáu nhé.",
      stops: [
        { time: "1", vi: "Hỏi cái đĩa kia bao nhiêu tiền.", a: "那个盘子多少钱？", o: ["那个盘子多少岁？", "那个盘子多便宜！"] }, { time: "2", vi: "Kêu lên: rẻ quá đi!", a: "多便宜啊！", o: ["多很便宜啊！", "够贵的！"] }, { time: "3", vi: "Xin lấy mũ đổi đĩa.", a: "我用帽子换你的盘子，可以吗？", o: ["我换帽子你的盘子，可以吗？", "我用盘子换你的帽子，可以吗？"] },
        { time: "4", vi: "Xin thử một chút.", a: "我试一下。", o: ["我是一下。", "我换一下。"] }, { time: "5", vi: "Khuyên bạn đừng sợ, dũng cảm lên.", a: "不要害怕，勇敢点儿。", o: ["不敢害怕，勇敢点儿。", "不要紧张，贵点儿。"] }, { time: "6", vi: "Kể: chỉ mất hai tiếng là biết.", a: "我花了两个小时就学会了。", o: ["我就花了两个小时学会了。", "我花了两元就学会了。"] },
      ] },
    cando: [["Hỏi giá", "那个盘子多少钱？"], ["Chê đắt, khen rẻ", "够贵的！多便宜啊！"], ["Xin đổi đồ", "我用帽子换你的盘子，可以吗？"], ["Nói tốn bao nhiêu", "我花了30元。"], ["Nói mình không dám hay dám", "我不敢骑。我敢骑马。"], ["Động viên bạn", "不要害怕，勇敢点儿。"]],
    questions: [
      mc("1", "那个盘子多少钱？", "十元", ["三十元", "五元"], "十元一个。"), mc("1", "他用盘子换帽子了吗？", "没有，他不想换。", ["换了，帽子很漂亮。", "换了，帽子很新。"], "但是对不起，我不想换。"), or("1", "Xếp câu: Tớ lấy mũ đổi cái đĩa của cậu.", ["我", "用帽子", "换", "你的盘子。"]), li("1", "合适", "合适", ["帽子", "盘子"]), tn("1", "旧", "jiù", ["jiǔ", "jiū"]), tf("1", "Jack mua cái đĩa hết 30 tệ.", "Đúng", "我买的时候，花了30元！"),
      mc("2", "他的6岁生日礼物是什么？", "一辆自行车", ["一个帽子", "一个盘子"], "那是我6岁生日的时候，爸爸妈妈为我买的礼物。"), mc("2", "他花了多长时间学会骑车？", "两个小时", ["两天", "六个小时"], "我花了两个小时就学会了！"), or("2", "Xếp câu: Tớ chỉ mất hai tiếng là biết rồi.", ["我", "花了", "两个小时", "就学会了。"]), li("2", "紧张", "紧张", ["害怕", "勇敢"]), tn("2", "敢", "gǎn", ["gān", "gàn"]), tf("2", "Lúc đầu David rất tự tin, không sợ chút nào.", "Sai", "开始的时候我很紧张，不敢骑。"),
      mc("3", "熊猫多___啊！", "可爱", ["贵", "旧"]), mc("3", "Muốn đổi đồ với bạn, nói thế nào?", "我用书包换你的玩具，可以吗？", ["我花书包你的玩具，可以吗？", "我敢书包换玩具。"]), or("3", "Xếp câu: Tớ dám đi du lịch một mình.", ["我敢", "一个人", "去旅行。"]), li("3", "多漂亮啊！", "多漂亮啊！", ["多便宜啊！", "多可爱啊！"]), tf("3", "“他长得多高啊！” là khen người đó cao.", "Đúng"),
      mc("4", "谁先画好，就可以做什么？", "喝酒", ["喝茶", "吃饭"], "就可以喝这壶酒。"), mc("4", "第一个画完的人又给蛇画了什么？", "脚", ["帽子", "眼睛"], "再给蛇画几只脚吧。"), tf("4", "Cuối cùng người vẽ thêm chân cho rắn được uống rượu.", "Sai", "那个人就把酒喝了: người kia uống."), or("4", "Xếp câu: Có một người vẽ rất nhanh.", ["有一个人", "画得", "很快。"]), li("4", "第一名", "第一名", ["第一个", "一个人"]),
      mc("5", "西瓜真___，20块一斤。", "贵", ["大", "圆"]), mc("5", "你今天买面包___了多少钱？", "花", ["旧", "会"]), mc("5", "那我给你换一条长的___一下。", "试", ["尝", "洗"]), li("5", "旧报纸", "旧报纸", ["新报纸", "这双鞋"]), tf("5", "“这双鞋很合适” nghĩa là đôi giày này rất vừa.", "Đúng"),
    ],
    extraSay: [
      ...MINE.flatMap(([a, , , ok]) => [a, ok ? yes(a) : no(a), ...YOURS.flatMap(([b, , , n]) => [ask(a, b), ...(ok ? [got(a, b, n)] : [])])]), ...YOURS.flatMap(([b, , , n]) => [b, `这个${b}${n}元。`]),
      ...BRAVE.map(([z]) => z), "你最勇敢！",
    ],
    mine: MINE, yours: YOURS, brave: BRAVE, swapSay: { ask, yes, no, got },
  };
})();
