/* YCT 6 (YCT标准教程 6), Lesson 14: 有的熊猫一直睡觉。 All content of the review page and the presentation. Source: book pages 109–116,
   the text translations, test scripts and answers at the back of the book. For children of about 8 to 12. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  const STAR = "Từ có dấu * trong sách: từ mở rộng, biết nghĩa là được.";
  window.PCA_UNIT = {
    meta: {
      id: "yct6-lesson14-pandas", course: "YCT 6", lesson: "Bài 14", kit: "yct", digits: true, tests: true,
      title: "有的熊猫一直睡觉。", titlePy: "yǒu de xióng māo yì zhí shuì jiào", titleVi: "Có con gấu trúc ngủ suốt.", hero: "有的熊猫一直睡觉。", heroPy: "yǒu de xióng māo yì zhí shuì jiào",
      line: "Jack và mẹ muốn đến nhà gấu trúc. Chỉ đường giúp hai mẹ con nhé!",
      about: "Hỏi đường với 打扰一下, chỉ đường với 从……往……走，然后向……转, nói mình có quen nơi nào không với 对……熟悉, kể có con … có con … với 有的……有的……, đi đi lại lại với 走来走去, trông có vẻ với 看起来. Trang làm theo công viên gấu trúc: bản đồ chỉ đường, la bàn đông tây nam bắc, khu gấu trúc, nghề nghiệp sau này, trò xúc xắc, lá thư của gấu trúc, lời nhắn ngày tốt nghiệp và bài kiểm tra trong sách.",
      theme: "#2f6b3c", navLabel: "Biển chỉ đường", startLabel: "Vào công viên", home: "../../index.html",
    },
    design: { concept: "a panda park seen as a visitor's map: bamboo green lawns, sand paths, wooden signposts and a red compass needle", navigation: "wooden arrow signs on one post, pointing left and right in turn; the open part is the painted sign", signature: "the park map: give directions with 往东走, 往前走, 向右转 until Jack and his mother reach the panda house by way of the ticket window", fonts: ["Mynerve", "LXGW WenKai GB", "Andika"], palette: ["#2f6b3c", "#1c3323", "#f3efdc", "#d9502e", "#e9c46a"] },
    hero: { image: img("hero"), focus: "50% 45%" },
    lexicon: {
      /* earlier lessons */ "扰": "rǎo", "谢谢": "xiè xie", "心": "xīn", "你好": "nǐ hǎo", "你们": "nǐ men", "同学": "tóng xué", "再见": "zài jiàn", "白": "Bái", "好": "hǎo", "们": "men", "不": "bù", "妈": "mā", "种": "zhòng", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "不是": "bú shì", "天": "tiān", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "妈妈": "mā ma", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "吗": "ma", "太": "tài", "想": "xiǎng", "孩子": "hái zi", "一个": "yí gè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "书": "shū", "三": "sān", "五": "wǔ", "六": "liù", "今天": "jīn tiān", "喜欢": "xǐ huan", "不喜欢": "bù xǐ huan", "今": "jīn", "会": "huì", "新": "xīn", "真": "zhēn", "去": "qù", "非常": "fēi cháng", "怎么": "zěn me", "买": "mǎi", "机": "jī", "明": "míng", "看": "kàn", "点": "diǎn", "吧": "ba", "在": "zài", "电": "diàn", "影": "yǐng", "学校": "xué xiào", "前": "qián", "能": "néng", "那": "nà", "玩": "wán", "边": "biān", "售货员": "shòu huò yuán", "怎么样": "zěn me yàng", "不太": "bú tài", "好吃": "hǎo chī", "电影": "diàn yǐng", "水": "shuǐ", "果": "guǒ", "中": "zhōng", "还是": "hái shì", "朋友": "péng you", "我们": "wǒ men", "还": "hái", "和": "hé", "爸爸": "bà ba", "呢": "ne", "不会": "bú huì", "做": "zuò", "它": "tā", "饭": "fàn", "他们": "tā men", "坐": "zuò", "里": "li", "后": "hòu", "上": "shàng", "到": "dào", "读": "dú", "唱": "chàng", "歌": "gē", "唱歌": "chàng gē", "友": "yǒu", "朋": "péng", "时候": "shí hou", "找": "zhǎo", "医": "yī", "弟弟": "dì di", "睡": "shuì", "对": "duì", "说": "shuō", "要": "yào", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "觉": "jiào", "开": "kāi", "知": "zhī", "班": "bān", "下": "xià", "漂亮": "piào liang", "天气": "tiān qì", "了": "le", "觉得": "jué de", "来": "lái", "药": "yào", "以": "yǐ", "打": "dǎ", "四": "sì", "月": "yuè", "给": "gěi", "先生": "xiān sheng", "中国": "Zhōng guó", "国": "guó", "年": "nián", "写": "xiě", "都": "dōu", "听见": "tīng jiàn", "话": "huà", "听": "tīng", "字": "zì", "汉语": "Hàn yǔ", "她们": "tā men", "很多": "hěn duō", "同学们": "tóng xué men", "爱": "ài", "飞机": "fēi jī", "住": "zhù", "飞": "fēi", "时": "shí", "点儿": "diǎn r", "没关系": "méi guān xi", "名": "míng", "加": "jiā", "谁": "shéi", "妹妹": "mèi mei", "说一说": "shuō yi shuō", "现在": "xiàn zài", "事": "shì", "只": "zhī", "猫": "māo", "小猫": "xiǎo māo", "狗": "gǒu", "游": "yóu", "帮": "bāng", "介": "jiè", "思": "si", "意思": "yì si", "过": "guò", "教": "jiào", "但": "dàn", "走": "zǒu", "起": "qǐ", "样": "yàng", "面": "miàn", "快": "kuài", "爸": "bà", "地": "de", "球": "qiú", "得": "de", "左": "zuǒ", "右": "yòu", "路": "lù", "错": "cuò", "别": "bié", "休": "xiū", "息": "xi", "爷爷": "yé ye", "服": "fú", "从": "cóng", "跑": "pǎo", "运动": "yùn dòng", "近": "jìn", "动": "dòng", "最": "zuì", "舒服": "shū fu", "不舒服": "bù shū fu", "很快": "hěn kuài", "儿": "ér", "出": "chū", "等": "děng", "记": "jì", "晴": "qíng", "正": "zhèng", "吃的": "chī de", "网": "wǎng", "漂": "piào", "孩": "hái", "起来": "qǐ lái", "来玩": "lái wán", "票": "piào", "忘": "wàng", "长": "cháng", "张": "zhāng", "小鸟": "xiǎo niǎo", "的时候": "de shí hou", "真多": "zhēn duō", "奶奶": "nǎi nai", "客气": "kè qi", "好吃的": "hǎo chī de", "祝": "zhù", "发": "fā", "周": "zhōu", "子": "zi", "清": "qīng", "方": "fāng", "还有": "hái yǒu", "越来越": "yuè lái yuè", "越": "yuè", "什": "shén", "么": "me", "习": "xí", "业": "yè", "你看": "nǐ kàn", "校": "xiào", "姐": "jiě", "常": "cháng", "认": "rèn", "练": "liàn", "难": "nán", "讲": "jiǎng", "句": "jù", "句子": "jù zi", "海": "hǎi", "准": "zhǔn", "很好": "hěn hǎo", "声": "shēng", "星": "xīng", "现": "xiàn", "喜": "xǐ", "欢": "huān", "昨": "zuó", "汉": "hàn", "为": "wèi", "园": "yuán", "选": "xuǎn", "关": "guān", "天天": "tiān tiān", "太阳": "tài yáng", "树": "shù", "该": "gāi", "亮": "liàng", "风": "fēng", "变": "biàn", "图": "tú", "开心": "kāi xīn", "参": "cān", "然": "rán", "安": "ān", "极": "jí", "极了": "jí le", "吃了": "chī le", "经": "jīng", "草": "cǎo", "关系": "guān xì", "西北": "xī běi", "服务": "fú wù", "员": "yuán", "竹": "zhú", "熊": "xióng", "周末": "zhōu mò", "动物": "dòng wù", "全": "quán", "意": "yì", "留": "liú", "真的": "zhēn de", "当": "dāng", "向": "xiàng", "阿姨": "ā yí", "叔叔": "shū shu", "爱吃": "ài chī", "灯": "dēng", "月亮": "yuè liang", "飞来": "fēi lái", "发烧": "fā shāo", "程": "chéng", "将": "jiāng", "护": "hù", "当老师": "dāng lǎo shī", "言": "yán", "物": "wù", "者": "zhě", "去哪儿": "qù nǎr", "旅": "lǚ", "棒": "bàng", "道": "dào", "馆": "guǎn", "售": "shòu", "熟": "shú", "闻": "wén", "小明": "Xiǎo míng", "老虎": "lǎo hǔ", "牌": "pái", "店员": "diàn yuán", "联": "lián", "练一练": "liàn yi liàn", "猴": "hóu", "标准": "biāo zhǔn", "汗": "hàn", "连": "lián", "演": "yǎn", "你爸": "nǐ bà", "给我": "gěi wǒ", "厨": "chú", "右转": "yòu zhuǎn", "左转": "zuǒ zhuǎn", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "写一写": "xiě yi xiě", "龙": "lóng", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "连一连": "lián yi lián", "怎": "zěn", "骆驼": "luò tuo", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "你真棒": "nǐ zhēn bàng", "大熊": "dà xióng", "做什么": "zuò shén me", "胖老虎": "pàng lǎo hǔ", "瘦老虎": "shòu lǎo hǔ", "地上": "dì shang", "运": "yùn", "迎": "yíng", "欢迎你": "huān yíng nǐ", "玩儿": "wánr", "护士叔叔": "hù shi shū shu", "玩一玩": "wán yi wán", "听一听": "tīng yi tīng", "小蜥蜴": "xiǎo xī yì", "小蜈蚣": "xiǎo wú gōng", "我们学校": "wǒ men xué xiào", "因": "yīn", "所": "suǒ", "你家": "nǐ jiā", "他的": "tā de", "去的": "qù de", "大明": "Dà míng", "狐狸": "hú li", "公鸡医生": "gōng jī yī shēng", "你呢": "nǐ ne", "兔子": "tù zi", "候": "hòu", "熊猫宝宝": "xióng māo bǎo bao", "叶公": "Yè gōng", "哥": "gē", "小红": "Xiǎo hóng", "白阿姨": "Bái ā yí", "和我": "hé wǒ", "我也": "wǒ yě", "我想": "wǒ xiǎng", "去动物园": "qù dòng wù yuán", "我喜欢": "wǒ xǐ huan", "我是": "wǒ shì", "阿宝": "Ā bǎo", "非": "fēi", "特": "tè", "厉": "lì", "害": "hai", "助": "zhù", "阿": "Ā", "非常好": "fēi cháng hǎo", "你爸爸": "nǐ bà ba", "很喜欢": "hěn xǐ huan", "我很喜欢": "wǒ hěn xǐ huan", "他的汉语": "tā de Hàn yǔ", "说得非常好": "shuō de fēi cháng hǎo", "要去": "yào qù", "力": "lì", "杰克": "Jié kè", "中国的": "Zhōng guó de", "便": "pián", "讨": "tǎo", "厌": "yàn", "惯": "guàn", "末": "mò", "看图": "kàn tú", "选句子": "xuǎn jù zi", "看图，选句子": "kàn tú, xuǎn jù zi", "真棒": "zhēn bàng", "很有名": "hěn yǒu míng", "给我们": "gěi wǒ men", "我们还": "wǒ men hái", "你知道吗": "nǐ zhī dào ma", "都有": "dōu yǒu", "虫": "chóng", "很讨厌": "hěn tǎo yàn", "天上的": "tiān shang de", "你们家": "nǐ men jiā", "吃鱼": "chī yú", "两张": "liǎng zhāng", "择": "zé", "化": "huà", "变化很快": "biàn huà hěn kuài",
      "我": "wǒ", "你": "nǐ", "他": "tā", "她": "tā", "它们": "tā men", "小姐": "xiǎo jiě", "打扰": "dǎ rǎo", "打扰一下": "dǎ rǎo yí xià", "再打扰一下": "zài dǎ rǎo yí xià", "参观": "cān guān", "熊猫馆": "xióng māo guǎn", "熊猫": "xióng māo", "大熊猫": "dà xióng māo", "熟悉": "shú xi", "不太熟悉": "bú tài shú xi", "也不太熟悉": "yě bú tài shú xi", "往": "wǎng", "往东走": "wǎng dōng zǒu", "转": "zhuǎn", "向右转": "xiàng yòu zhuǎn", "向左转": "xiàng zuǒ zhuǎn", "东": "dōng", "西": "xī", "南": "nán", "北": "běi", "往前走": "wǎng qián zǒu",
      "什么事": "shén me shì", "买票": "mǎi piào", "这儿": "zhè r", "从这儿": "cóng zhè r", "然后": "rán hòu", "不客气": "bú kè qi", "不知道": "bù zhī dào", "知道": "zhī dào", "哪儿": "nǎ r", "在哪儿": "zài nǎ r", "哪儿是东": "nǎ r shì dōng", "哪儿是西": "nǎ r shì xī", "对不起": "duì bu qǐ",
      "有的": "yǒu de", "还有的": "hái yǒu de", "一直": "yì zhí", "睡觉": "shuì jiào", "走来走去": "zǒu lái zǒu qù", "竹子": "zhú zi", "吃竹子": "chī zhú zi", "看起来": "kàn qǐ lái", "关于": "guān yú", "知识": "zhī shi", "清楚": "qīng chu", "不清楚": "bù qīng chu", "介绍": "jiè shào", "介绍了": "jiè shào le", "一下": "yí xià", "讲得": "jiǎng de", "又": "yòu", "有意思": "yǒu yì si", "动物园": "dòng wù yuán", "昨天": "zuó tiān", "很好吃": "hěn hǎo chī", "学习": "xué xí",
      "飞来飞去": "fēi lái fēi qù", "游来游去": "yóu lái yóu qù", "跑来跑去": "pǎo lái pǎo qù", "鱼缸": "yú gāng", "鸟": "niǎo", "鱼": "yú", "孩子们": "hái zi men", "草地": "cǎo dì", "草地上": "cǎo dì shang",
      "老师": "lǎo shī", "医生": "yī shēng", "护士": "hù shi", "警察": "jǐng chá", "服务员": "fú wù yuán", "售票员": "shòu piào yuán", "厨师": "chú shī", "演员": "yǎn yuán", "记者": "jì zhě", "运动员": "yùn dòng yuán", "想当": "xiǎng dāng", "我们班": "wǒ men bān", "将来": "jiāng lái", "你将来想当什么": "nǐ jiāng lái xiǎng dāng shén me",
      "爬树": "pá shù", "爬": "pá", "玩球": "wán qiú", "大家": "dà jiā", "大家好": "dà jiā hǎo", "见到": "jiàn dào", "请": "qǐng", "等你": "děng nǐ", "好朋友": "hǎo péng you", "如果": "rú guǒ", "还喜欢": "hái xǐ huan",
      "毕业": "bì yè", "毕业了": "bì yè le", "留言": "liú yán", "祝你": "zhù nǐ", "越长越漂亮": "yuè zhǎng yuè piào liang", "不要忘记我哦": "bú yào wàng jì wǒ o", "忘记": "wàng jì", "虽然": "suī rán", "但是": "dàn shì", "还是好朋友": "hái shì hǎo péng you", "经常": "jīng cháng", "联系": "lián xì", "希望": "xī wàng", "以后": "yǐ hòu", "认错人": "rèn cuò rén", "不要": "bú yào", "哥哥": "gē ge", "张大力": "Zhāng Dà lì", "电灯": "diàn dēng", "10年后": "shí nián hòu", "电影里": "diàn yǐng li", "看到": "kàn dào", "天天开心": "tiān tiān kāi xīn", "越来越聪明": "yuè lái yuè cōng ming", "聪明": "cōng ming",
      "天上": "tiān shang", "一只": "yì zhī", "猴子": "hóu zi", "小狗": "xiǎo gǒu", "特别": "tè bié", "爱吃鱼": "ài chī yú", "飞机上": "fēi jī shang", "上网": "shàng wǎng", "新闻": "xīn wén", "虫子": "chóng zi", "有风": "yǒu fēng", "晴天": "qíng tiān", "云": "yún", "变化": "biàn huà", "有的时候": "yǒu de shí hou", "像": "xiàng", "以为": "yǐ wéi", "一种": "yì zhǒng", "因为": "yīn wèi", "所以": "suǒ yǐ", "应该": "yīng gāi", "最近": "zuì jìn", "才": "cái", "地图": "dì tú", "上北、下南、左西、右东": "shàng běi xià nán zuǒ xī yòu dōng", "上北": "shàng běi", "下南": "xià nán", "左西": "zuǒ xī", "右东": "yòu dōng", "正在": "zhèng zài", "向北飞": "xiàng běi fēi", "地方": "dì fang", "旅游": "lǚ yóu", "以前": "yǐ qián", "先": "xiān", "饭馆": "fàn guǎn", "找找": "zhǎo zhao", "看看": "kàn kan", "别到": "bié dào", "里面": "lǐ mian", "讨厌": "tǎo yàn", "那里": "nà lǐ",
      "喂": "wéi", "能听见": "néng tīng jiàn", "说话": "shuō huà", "你大点儿声": "nǐ dà diǎn r shēng", "明白": "míng bai", "参加": "cān jiā", "见面": "jiàn miàn", "欢迎": "huān yíng", "校园": "xiào yuán", "漂亮极了": "piào liang jí le", "张先生": "Zhāng xiān sheng", "厉害": "lì hai", "说得": "shuō de", "有名": "yǒu míng", "安全": "ān quán", "难过": "nán guò", "会不会": "huì bu huì", "休息": "xiū xi", "来玩儿": "lái wán r", "帮助": "bāng zhù", "方便": "fāng biàn", "图书馆": "tú shū guǎn", "像个": "xiàng ge", "读书": "dú shū", "习惯": "xí guàn", "教给": "jiāo gěi", "选择": "xuǎn zé", "一样": "yí yàng",
      "真年轻": "zhēn nián qīng", "年轻": "nián qīng", "汉字": "Hàn zì", "小鱼": "xiǎo yú", "水里": "shuǐ li", "西边": "xī bian", "发烧了": "fā shāo le", "吃了药": "chī le yào", "没有": "méi yǒu", "出汗": "chū hàn", "很不舒服": "hěn bù shū fu", "步": "bù", "一步": "yí bù", "两步": "liǎng bù", "到了": "dào le", "住在": "zhù zài", "观": "guān", "识": "shí", "悉": "xī", "于": "yú", "直": "zhí",
    },
    cast: { ...{
      jieke: { zh: "杰克", vi: "Jack", image: "../_cast/assets/img/face-yct-jieke.webp", voice: "zh-CN-YunxiNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
      xiaohai: { zh: "小海", vi: "Tiểu Hải", image: "../_cast/assets/img/face-yct-xiaohai.webp", voice: "zh-CN-YunxiaNeural" },
      dali: { zh: "大力", vi: "Đại Lực", image: "../_cast/assets/img/face-yct-dali.webp", voice: "zh-CN-YunxiNeural" },
    }, mum: { zh: "妈妈", vi: "Mẹ Jack", image: img("face-mum"), voice: "zh-CN-XiaoxiaoNeural" }, red: { zh: "小姐", vi: "Cô váy đỏ", image: img("face-red"), voice: "zh-CN-XiaoyiNeural" }, yellow: { zh: "路人", vi: "Cô váy vàng", image: img("face-yellow"), voice: "zh-CN-XiaoyiNeural" } },
    lessons: [
      {
        id: "1", time: "读一读", zh: "打扰一下", tone: "dǎ rǎo yí xià", title: "Nhà gấu trúc ở đâu?", say: "对不起，打扰一下。", place: "Mẹ dẫn Jack đi xem gấu trúc nhưng không biết đường. Mẹ hỏi hai cô gái đứng bên đường.", image: img("scene-1"), book: "Sách trang 109 và 110",
        dialogue: [["mum", "对不起，小姐，打扰一下。", "Xin lỗi cô, cho tôi làm phiền một chút."], ["red", "什么事？", "Có việc gì thế ạ?"], ["mum", "我想参观熊猫馆，在哪儿买票？", "Tôi muốn vào thăm nhà gấu trúc, mua vé ở đâu nhỉ?"], ["red", "对不起，我对这儿也不太熟悉。", "Xin lỗi, tôi cũng không quen chỗ này lắm."], ["yellow", "从这儿往东走，然后向右转。", "Từ đây đi về phía đông, sau đó rẽ phải."], ["mum", "好。谢谢！", "Được rồi. Cảm ơn cô!"], ["yellow", "不客气，再见！", "Không có gì, chào chị!"], ["mum", "再见！对不起，再打扰一下。", "Chào cô! Xin lỗi, lại làm phiền cô chút nữa."], ["yellow", "什么？", "Gì ạ?"], ["mum", "我不知道哪儿是东，哪儿是西。", "Tôi không biết đâu là đông, đâu là tây."]],
        words: [
          w("小姐", "xiǎojiě", "danh từ", "cô (gọi người phụ nữ trẻ)", "Miss", "tiểu thư", "w-xiaojie", [["小姐，打扰一下。", "Cô ơi, cho hỏi một chút."]]),
          w("打扰", "dǎrǎo", "động từ", "làm phiền", "excuse me, bother", "đả nhiễu", "w-darao", [["打扰一下", "làm phiền một chút"]]),
          w("参观", "cānguān", "động từ", "tham quan", "visit", "tham quan", "w-canguan", [["参观熊猫馆", "tham quan nhà gấu trúc"]]),
          w("熟悉", "shúxi", "động từ, tính từ", "quen thuộc, biết rõ", "be familiar with", "thục tất", "w-shuxi", [["对这儿很熟悉", "rất quen chỗ này"]]),
          w("往", "wǎng", "giới từ", "về phía", "to, towards", "vãng", "w-wang", [["往东走", "đi về phía đông"]], STAR),
          w("东", "dōng", "danh từ", "phía đông", "east", "đông", "w-dong", [["往东走", "đi về phía đông"]]),
          w("西", "xī", "danh từ", "phía tây", "west", "tây", "w-xi", [["往西走", "đi về phía tây"]]),
          w("转", "zhuǎn", "động từ", "rẽ", "turn", "chuyển", "w-zhuan", [["向右转", "rẽ phải"], ["向左转", "rẽ trái"]], STAR),
        ],
        grammar: [
          { title: "从……往……走，然后向……转: chỉ đường", formula: ["从这儿", "往", "东", "走"], image: img("w-wang"), vi: "从 nói đi từ đâu, 往 nói đi về phía nào, 向 nói rẽ hướng nào. Hai việc nối nhau bằng 然后.",
            arrows: [{ from: "走往东。", to: "往东走。", why: "往 + hướng đứng trước 走.", fix: true }, { from: "往东走。", to: "从这儿往东走。", why: "Thêm 从这儿: đi từ đây." }, { from: "从这儿往东走。", to: "从这儿往东走，然后向右转。", why: "Thêm 然后: sau đó rẽ phải." }],
            ex: [["从这儿往东走，然后向右转。", "Từ đây đi về phía đông, sau đó rẽ phải."]], build: [["从这儿", "từ đây"], ["往东走，", "đi về phía đông"], ["然后", "sau đó"], ["向右转。", "rẽ phải"]], buildVi: "Từ đây đi về phía đông, sau đó rẽ phải." },
          { title: "对……很熟悉: quen, biết rõ", formula: ["我", "对", "这儿", "不太熟悉"], image: img("w-shuxi"), vi: "Nơi hoặc người mình quen đứng sau 对, trước 熟悉. 不太 là không … lắm.",
            arrows: [{ from: "我熟悉对这儿。", to: "我对这儿熟悉。", why: "对这儿 đứng trước 熟悉.", fix: true }, { from: "我对这儿很熟悉。", to: "我对这儿不太熟悉。", why: "Đổi 很 thành 不太: không quen lắm." }, { from: "我对这儿不太熟悉。", to: "我对这儿也不太熟悉。", why: "Thêm 也: tôi cũng thế." }],
            ex: [["对不起，我对这儿也不太熟悉。", "Xin lỗi, tôi cũng không quen chỗ này lắm."]], build: [["我", "tôi"], ["对这儿", "với chỗ này"], ["也", "cũng"], ["不太", "không … lắm"], ["熟悉。", "quen"]], buildVi: "Tôi cũng không quen chỗ này lắm." },
        ],
        strokes: ["东", "西"],
      },
      {
        id: "2", time: "说一说", zh: "有的……有的……", tone: "yǒu de …… yǒu de ……", title: "Jack kể về gấu trúc", say: "有的熊猫一直睡觉，有的走来走去。", place: "Bên hàng rào khu gấu trúc, Jack chỉ cho mẹ xem: con ngủ, con đi đi lại lại, con ăn trúc.", image: img("scene-2"), book: "Sách trang 109 và 111", letter: "Đọc bài Jack kể chuyện đi sở thú. Chạm vào từng câu để nghe.",
        dialogue: [["jieke", "昨天我和妈妈去动物园看熊猫了，有的熊猫一直睡觉，有的走来走去，还有的一直吃竹子，看起来它们很喜欢竹子。", "Hôm qua tớ và mẹ đi sở thú xem gấu trúc. Có con ngủ suốt, có con đi đi lại lại, còn có con ăn trúc suốt, trông chúng có vẻ rất thích trúc."], ["jieke", "我很喜欢熊猫，知道很多关于熊猫的知识。", "Tớ rất thích gấu trúc, biết nhiều kiến thức về gấu trúc."], ["jieke", "今天，我给妈妈介绍了一下，妈妈说，我讲得又清楚又有意思！", "Hôm nay tớ giới thiệu cho mẹ nghe, mẹ bảo tớ kể vừa rõ ràng vừa thú vị!"]],
        words: [
          w("竹子", "zhúzi", "danh từ", "cây trúc, cây tre", "bamboo", "trúc tử", "w-zhuzi", [["熊猫吃竹子。", "Gấu trúc ăn trúc."]], STAR),
          w("看起来", "kàn qǐlái", "cụm từ", "trông có vẻ", "it looks", "khán khởi lai", "w-kanqilai", [["看起来很好吃", "trông có vẻ rất ngon"]], STAR),
          w("关于", "guānyú", "giới từ", "về (chuyện gì)", "about", "quan vu", "w-guanyu", [["关于熊猫的知识", "kiến thức về gấu trúc"]]),
          w("知识", "zhīshi", "danh từ", "kiến thức", "knowledge", "tri thức", "w-zhishi", [["学习知识", "học kiến thức"]]),
          w("清楚", "qīngchu", "tính từ", "rõ ràng", "clear", "thanh sở", "w-qingchu", [["很清楚", "rất rõ"], ["不清楚", "không rõ"]]),
        ],
        grammar: [
          { title: "有的……有的……: có con …, có con …", formula: ["有的", "睡觉，", "有的", "吃竹子"], image: img("w-youde"), vi: "Kể từng nhóm trong một đám đông: 有的 (có con, có bạn) đứng đầu mỗi việc. Nhóm cuối có thể nói 还有的.",
            arrows: [{ from: "熊猫睡觉，吃竹子。", to: "有的熊猫睡觉，有的吃竹子。", why: "Không phải con nào cũng làm cả hai việc." }, { from: "有的熊猫睡觉。", to: "有的熊猫一直睡觉。", why: "Thêm 一直: ngủ suốt." }, { from: "有的睡觉，有的吃竹子。", to: "有的睡觉，有的吃竹子，还有的爬树。", why: "Thêm nhóm thứ ba với 还有的." }],
            ex: [["有的熊猫一直睡觉，有的走来走去。", "Có con gấu trúc ngủ suốt, có con đi đi lại lại."]], build: [["有的熊猫", "có con gấu trúc"], ["一直睡觉，", "ngủ suốt"], ["有的", "có con"], ["走来走去。", "đi đi lại lại"]], buildVi: "Có con gấu trúc ngủ suốt, có con đi đi lại lại." },
          { title: "走来走去: đi đi lại lại", formula: ["走", "来", "走", "去"], join: "", image: img("w-zoulai"), vi: "Nói hai lần cùng một động từ, xen 来 và 去: làm việc đó qua lại nhiều lần.",
            arrows: [{ from: "走", to: "走来走去", why: "Đi qua đi lại." }, { from: "飞", to: "飞来飞去", why: "Bay qua bay lại." }, { from: "游", to: "游来游去", why: "Bơi qua bơi lại." }],
            ex: [["鸟飞来飞去。", "Chim bay đi bay lại."]], build: [["鱼", "cá"], ["在鱼缸里", "trong bể"], ["游来游去。", "bơi qua bơi lại"]], buildVi: "Cá bơi qua bơi lại trong bể." },
          { title: "看起来, 关于: trông có vẻ, về", formula: ["看起来", "它们", "很喜欢", "竹子"], image: img("w-kanqilai"), vi: "看起来 đứng đầu câu: mình nhìn rồi đoán. 关于 đứng trước đề tài, thêm 的 rồi đến 知识.",
            arrows: [{ from: "它们很喜欢竹子。", to: "看起来它们很喜欢竹子。", why: "Thêm 看起来: trông có vẻ thế." }, { from: "我知道很多知识。", to: "我知道很多关于熊猫的知识。", why: "Thêm 关于熊猫的: kiến thức về gấu trúc." }, { from: "很多知识关于熊猫", to: "很多关于熊猫的知识", why: "关于熊猫的 đứng trước 知识.", fix: true }],
            ex: [["我知道很多关于熊猫的知识。", "Tớ biết nhiều kiến thức về gấu trúc."]], build: [["我知道", "tớ biết"], ["很多", "nhiều"], ["关于熊猫的", "về gấu trúc"], ["知识。", "kiến thức"]], buildVi: "Tớ biết nhiều kiến thức về gấu trúc." },
        ],
        pandas: { note: "Chạm hai hoặc ba con gấu trúc, rồi nghe câu kể với 有的……有的…….",
          items: [["一直睡觉", "ngủ suốt", "p-sleep"], ["走来走去", "đi đi lại lại", "p-walk"], ["一直吃竹子", "ăn trúc suốt", "p-eat"], ["爬树", "trèo cây", "p-climb"], ["玩球", "chơi bóng", "p-ball"]] },
        match: { zh: "你知道吗？", vi: "Bạn biết gì về gấu trúc?", note: "Sách trang 111: chia sẻ kiến thức về gấu trúc với cả lớp. Đọc câu, chọn đúng hay sai.",
          items: [
            { kind: "tf", read: true, lines: [["", "熊猫是一种猫。"]], a: "Sai", vi: "Gấu trúc là một loài mèo.", why: "Tên có chữ 猫, nhưng gấu trúc thuộc họ gấu." },
            { kind: "tf", read: true, lines: [["", "大熊猫住在中国。"]], a: "Đúng", vi: "Gấu trúc lớn sống ở Trung Quốc.", why: "Gấu trúc hoang dã chỉ có ở Trung Quốc." },
            { kind: "tf", read: true, lines: [["", "熊猫会爬树。"]], a: "Đúng", vi: "Gấu trúc biết trèo cây.", why: "Gấu trúc con trèo cây rất giỏi." },
            { kind: "tf", read: true, lines: [["", "熊猫不喜欢竹子。"]], a: "Sai", vi: "Gấu trúc không thích trúc.", why: "Gần như cả ngày gấu trúc chỉ ăn trúc." },
          ] },
        strokes: ["知", "竹"],
      },
      {
        id: "3", time: "连一连", zh: "你将来想当什么？", tone: "nǐ jiāng lái xiǎng dāng shén me", title: "Nối tranh và nói nghề mình thích", say: "鱼在鱼缸里游来游去。", place: "Cả lớp nối tranh với câu, rồi mỗi bạn nói sau này muốn làm nghề gì. Một bạn tổng kết bằng 有的……有的…….", image: img("scene-3"), book: "Sách trang 112", words: [], grammar: [], strokes: ["飞", "当"],
        match: { zh: "连一连", vi: "Nối tranh với câu", note: "Sách trang 112: nhìn tranh, chọn câu A, B hay C.",
          items: [["m-fish", "B", "Cá bơi qua bơi lại trong bể."], ["m-kids", "C", "Các bạn nhỏ chạy qua chạy lại trên bãi cỏ."], ["m-birds", "A", "Chim bay qua bay lại."]].map(([p, a, vi]) => ({ kind: "abc", read: true, image: img(p), lines: [], opts: ["鸟飞来飞去。", "鱼在鱼缸里游来游去。", "孩子们在草地上跑来跑去。"], a, vi })) },
        jobs: { note: "Sách trang 112: mỗi bạn nói một nghề, thầy cô chạm nghề đó. Xong rồi một bạn nói câu tổng kết cho cả lớp.",
          items: [["老师", "giáo viên", "j-laoshi"], ["医生", "bác sĩ", "j-yisheng"], ["护士", "y tá", "j-hushi"], ["警察", "cảnh sát", "j-jingcha"], ["服务员", "phục vụ bàn", "j-fuwuyuan"], ["售票员", "người bán vé", "j-shoupiaoyuan"], ["厨师", "đầu bếp", "j-chushi"], ["演员", "diễn viên", "j-yanyuan"], ["记者", "nhà báo", "j-jizhe"], ["运动员", "vận động viên", "j-yundongyuan"]] },
        pairTitle: "Hỏi bạn bên cạnh", pairNote: "Sách trang 112: hỏi bạn sau này muốn làm nghề gì.",
        pair: [["你将来想当什么？", "Sau này bạn muốn làm gì?"], ["我想当记者，你呢？", "Tớ muốn làm nhà báo, còn bạn?"], ["我想当厨师。", "Tớ muốn làm đầu bếp."]],
      },
      {
        id: "4", time: "玩一玩", zh: "东南西北", tone: "dōng nán xī běi", title: "Xúc xắc bốn hướng và lá thư gấu trúc", say: "请往东走，然后向右转。", place: "Trên nền lớp có bốn ô màu: đông, nam, tây, bắc. Tung xúc xắc vào ô nào thì đi về hướng đó.", image: img("scene-4"), book: "Sách trang 113", words: [], grammar: [], strokes: ["南", "北"],
        dice: { note: "Sách trang 113: tung xúc xắc, vào ô nào và được mấy chấm thì đi về hướng đó bấy nhiêu bước. Vừa đi vừa nói câu tiếng Trung." },
        letter: { note: "Sách trang 113: đọc thư của gấu trúc. Nhìn pinyin ở chỗ trống sáng lên, chọn chữ đúng.",
          text: ["大家好！", "我是___熊猫，我喜欢吃竹子，", "喜欢___树，还喜欢睡觉，大家都很喜欢我。", "如果你想___到我，", "请往___走，然后向___转，", "我在熊猫馆等你。"], sign: ["你们的好朋友", "大熊猫"], gaps: [["大", "dà"], ["爬", "pá"], ["见", "jiàn"], ["东", "dōng"], ["右", "yòu"]], tiles: ["东", "见", "爬", "左", "右", "大", "看", "西"],
          vi: "Chào mọi người! Tớ là gấu trúc lớn. Tớ thích ăn trúc, thích trèo cây, còn thích ngủ nữa, ai cũng quý tớ. Nếu muốn gặp tớ, hãy đi về phía đông, sau đó rẽ phải, tớ đợi bạn ở nhà gấu trúc. Bạn tốt của các bạn, Gấu trúc." },
      },
      {
        id: "5", time: "练一练", zh: "毕业留言", tone: "bì yè liú yán", title: "Lời nhắn tốt nghiệp và bài trong sách", say: "祝你越长越漂亮。不要忘记我哦！", place: "Sắp tốt nghiệp rồi! Các bạn viết lời nhắn cho nhau trên giấy màu, rồi làm bài kiểm tra trong sách.", image: img("scene-5"), book: "Sách trang 114 đến 116", words: [], grammar: [], strokes: ["往"],
        story: { zh: "毕业留言", vi: "Truyện ngắn: Lời nhắn ngày tốt nghiệp", note: "Bốn bạn viết bốn lời nhắn. Chạm vào từng câu để nghe, đoán xem ai là “电灯” (bóng đèn) trong bài 6.",
          pics: [
            { image: img("note-1"), vi: "Lời nhắn của Nguyệt Nguyệt", lines: [["yueyue", "祝你越长越漂亮。不要忘记我哦！", "Chúc cậu càng lớn càng xinh. Đừng quên tớ nhé!"]] },
            { image: img("note-2"), vi: "Lời nhắn của Tiểu Hải", lines: [["xiaohai", "虽然毕业了，但是我们还是好朋友。请经常和我联系。", "Tuy đã tốt nghiệp nhưng chúng mình vẫn là bạn tốt. Nhớ liên lạc với tớ thường xuyên nhé."]] },
            { image: img("note-3"), vi: "Lời nhắn của Trương Đại Lực", lines: [["dali", "希望你以后不要认错人，我是哥哥张大力。", "Mong sau này cậu đừng nhận nhầm người, tớ là anh trai Trương Đại Lực."]] },
            { image: img("note-4"), vi: "Lời nhắn của Jack", lines: [["jieke", "“电灯”，你好！希望10年后，我能在电影里看到你。", "Chào “Bóng đèn”! Mong 10 năm sau tớ được thấy cậu trong phim."]] },
          ] },
        maker: { zh: "写留言", vi: "Viết lời nhắn cho bạn", note: "Sách trang 114: chọn một câu chúc và một câu dặn, nghe rồi chép vào thiệp tặng bạn.",
          rows: [{ vi: "Câu chúc", opts: [["祝你越长越漂亮。", "越长越漂亮", "càng lớn càng xinh"], ["祝你天天开心。", "天天开心", "ngày nào cũng vui"], ["祝你越来越聪明。", "越来越聪明", "ngày càng thông minh"]] }, { vi: "Câu dặn", opts: [["不要忘记我哦！", "不要忘记我哦", "đừng quên tớ nhé"], ["请经常和我联系。", "请经常和我联系", "nhớ liên lạc thường xuyên"], ["我们还是好朋友。", "我们还是好朋友", "vẫn là bạn tốt"]] }],
          out: ([a, b]) => [a + b, `${{ "祝你越长越漂亮。": "Chúc cậu càng lớn càng xinh.", "祝你天天开心。": "Chúc cậu ngày nào cũng vui.", "祝你越来越聪明。": "Chúc cậu ngày càng thông minh." }[a]} ${{ "不要忘记我哦！": "Đừng quên tớ nhé!", "请经常和我联系。": "Nhớ liên lạc với tớ thường xuyên nhé.", "我们还是好朋友。": "Chúng mình vẫn là bạn tốt." }[b]}`] },
        listen: { note: "Đọc câu có ngôi sao, bấm Nghe, rồi chọn ✓ nếu đúng với bài nghe, ✗ nếu sai.",
          items: [
            { star: "天上有一只猴子和一只小狗。", say: "有风的晴天，天上的云变化很快，有的时候像一只猴子，有的时候又像一只小狗。", a: false, vi: "Ngày nắng có gió, mây trên trời thay đổi rất nhanh, có lúc giống con khỉ, có lúc lại giống chú chó con. Trên trời chỉ có mây." },
            { star: "熊猫特别爱吃鱼。", say: "我以为熊猫是一种猫，因为猫爱吃鱼，所以熊猫应该也爱吃鱼。最近我才知道，熊猫不是猫，它不喜欢吃鱼。", a: false, vi: "Tớ cứ tưởng gấu trúc là một loài mèo, mèo thích ăn cá nên chắc gấu trúc cũng thích. Gần đây tớ mới biết gấu trúc không phải mèo, nó không thích ăn cá." },
            { star: "他们现在在飞机上。", say: "你看地图，上北、下南、左西、右东，所以我们坐的飞机正在向北飞。", a: true, vi: "Bạn xem bản đồ: trên bắc, dưới nam, trái tây, phải đông, nên máy bay mình đang ngồi bay về phía bắc." },
            { star: "妈妈经常上网看新闻。", say: "去一个地方旅游以前，妈妈经常先上网看看那里的天气，找找好吃的饭馆。", a: false, vi: "Trước khi đi du lịch, mẹ thường lên mạng xem thời tiết ở đó và tìm quán ăn ngon. Mẹ không xem tin tức." },
            { star: "草地里有虫子。", say: "到这儿来吧，别到草地里面去，那里很多虫子飞来飞去的，很讨厌。", a: true, vi: "Lại đây đi, đừng vào trong bãi cỏ, ở đó nhiều côn trùng bay qua bay lại, khó chịu lắm." },
          ] },
        gaps: [
          { lines: [["a", "喂，喂，能听见我说话吗？"], ["b", "不是很___，你大点儿声。"]], o: ["清楚", "明白", "聪明"], a: "清楚", vi: "A lô, có nghe thấy tớ nói không? Không rõ lắm, cậu nói to lên một chút." },
          { lines: [["a", "你好，欢迎你来___我们学校。"], ["b", "谢谢，你们的校园真的漂亮极了！"]], o: ["参加", "见面", "参观"], a: "参观", vi: "Xin chào, chào mừng bạn đến tham quan trường chúng tớ. Cảm ơn, khuôn viên trường các bạn đẹp quá!" },
          { lines: [["a", "张先生很厉害，他的汉语说得非常好。"], ["b", "他在我们这儿很有名，我们对他都很___。"]], o: ["熟悉", "安全", "难过"], a: "熟悉", vi: "Chú Trương giỏi thật, chú nói tiếng Trung rất hay. Chú rất nổi tiếng ở đây, chúng tớ đều quen chú." },
          { lines: [["a", "周末去你家会不会___叔叔阿姨休息？"], ["b", "不会，他们非常欢迎你们来玩儿。"]], o: ["帮助", "打扰", "方便"], a: "打扰", vi: "Cuối tuần đến nhà cậu có làm phiền cô chú nghỉ ngơi không? Không đâu, bố mẹ tớ rất mong các cậu đến chơi." },
          { lines: [["a", "你们家的书真多，像个图书馆一样。"], ["b", "我们都有读书的习惯，读书能教给我们很多___。"]], o: ["选择", "知识", "将来"], a: "知识", vi: "Nhà cậu nhiều sách thật, giống như thư viện. Nhà tớ ai cũng có thói quen đọc sách, đọc sách dạy cho mình nhiều kiến thức." },
        ],
        chars: { tiles: ["来", "于", "去", "西", "直", "四", "知"], items: [
          { t: "你爸爸看起___真年轻。", py: "lái", a: "来", vi: "Bố cậu trông trẻ thật." },
          { t: "他知道很多关___汉字的知识。", py: "yú", a: "于", vi: "Bạn ấy biết nhiều kiến thức về chữ Hán." },
          { t: "很多小鱼在水里游来游___。", py: "qù", a: "去", vi: "Nhiều cá con bơi qua bơi lại trong nước." },
          { t: "你看地图，我们在中国的___边。", py: "xī", a: "西", vi: "Bạn xem bản đồ, chúng ta ở phía tây Trung Quốc." },
          { t: "她昨天发烧了，虽然吃了药，但是没有出汗，一___很不舒服。", py: "zhí", a: "直", vi: "Hôm qua bạn ấy bị sốt, tuy đã uống thuốc nhưng không ra mồ hôi, cứ khó chịu suốt." },
        ] },
        tricky: [["zh", "zhuǎn", "Uốn lưỡi, không bật hơi, tròn môi, giọng xuống rồi lên.", "转"], ["x", "xī", "Mặt lưỡi sát răng dưới, như “x” nhưng nhẹ hơn, giọng ngang cao.", "西"], ["c", "cān", "Đầu lưỡi sau răng trên, bật hơi mạnh, giọng ngang cao.", "参"], ["r", "rǎo", "Uốn lưỡi, rung nhẹ, giọng xuống rồi lên.", "扰"]],
      },
    ],
    walk: { intro: "Đi theo sáu biển chỉ đường. Nói đúng câu thì đến được biển tiếp theo.", got: "Đi đúng đường rồi!", all: "Đủ sáu biển, gấu trúc đang chờ bạn!", some: "Đã qua {n} biển. Đi thêm một vòng cho đủ sáu biển nhé.",
      stops: [
        { time: "1", vi: "Xin lỗi, cho tôi làm phiền một chút.", a: "对不起，打扰一下。", o: ["对不起，参观一下。", "没关系，再见！"] }, { time: "2", vi: "Từ đây đi về phía đông, sau đó rẽ phải.", a: "从这儿往东走，然后向右转。", o: ["从这儿往西走，然后向右转。", "从这儿走往东，然后转向右。"] }, { time: "3", vi: "Tôi cũng không quen chỗ này lắm.", a: "我对这儿也不太熟悉。", o: ["我也不太熟悉对这儿。", "我对这儿很熟悉。"] },
        { time: "4", vi: "Có con ngủ suốt, có con đi đi lại lại.", a: "有的熊猫一直睡觉，有的走来走去。", o: ["熊猫有的一直走，睡来睡去。", "有的熊猫一直吃竹子，有的爬树。"] }, { time: "5", vi: "Trông chúng có vẻ rất thích trúc.", a: "看起来它们很喜欢竹子。", o: ["它们很喜欢看竹子。", "看起来它们不喜欢竹子。"] }, { time: "6", vi: "Tớ biết nhiều kiến thức về gấu trúc.", a: "我知道很多关于熊猫的知识。", o: ["我知道很多知识关于熊猫。", "我不知道关于熊猫的知识。"] },
      ] },
    cando: [["Hỏi đường lịch sự", "对不起，打扰一下。"], ["Chỉ đường", "从这儿往东走，然后向右转。"], ["Nói mình có quen nơi này không", "我对这儿也不太熟悉。"], ["Kể có con … có con …", "有的熊猫一直睡觉，有的走来走去。"], ["Viết lời nhắn cho bạn", "请经常和我联系。"]],
    questions: [
      mc("1", "他们要去哪儿？", "熊猫馆", ["图书馆", "饭馆"], "我想参观熊猫馆。"), mc("1", "Đi thế nào để đến nhà gấu trúc?", "往东走，然后向右转。", ["往西走，然后向右转。", "往东走，然后向左转。"], "从这儿往东走，然后向右转。"), mc("1", "Trên bản đồ, bên phải là hướng nào?", "东", ["西", "北"], "上北、下南、左西、右东"), or("1", "Xếp câu: Tôi không quen chỗ này lắm.", ["我", "对这儿", "不太", "熟悉。"]), li("1", "参观", "参观", ["打扰", "熟悉"]), tn("1", "西", "xī", ["xí", "xì"]), tf("1", "Mẹ Jack biết rõ đâu là đông, đâu là tây.", "Sai", "我不知道哪儿是东，哪儿是西。"),
      mc("2", "熊猫们在做什么？", "睡觉、走来走去、吃竹子", ["睡觉、唱歌、吃鱼", "游来游去、飞来飞去"], "有的熊猫一直睡觉，有的走来走去，还有的一直吃竹子。"), mc("2", "妈妈觉得杰克讲得怎么样？", "又清楚又有意思", ["不太清楚", "没有意思"], "我讲得又清楚又有意思！"), or("2", "Xếp câu: Tớ biết nhiều kiến thức về gấu trúc.", ["我知道", "很多", "关于熊猫的", "知识。"]), li("2", "竹子", "竹子", ["知识", "清楚"]), tn("2", "清楚", "qīngchu", ["qíngchu", "qǐngchu"]), tf("2", "Trông gấu trúc có vẻ rất thích trúc.", "Đúng", "看起来它们很喜欢竹子。"), mc("2", "“关于” nghĩa là gì?", "về (chuyện gì)", ["rõ ràng", "trông có vẻ"]),
      mc("3", "鱼在鱼缸里___。", "游来游去", ["飞来飞去", "跑来跑去"], "鱼在鱼缸里游来游去。"), mc("3", "孩子们在草地上___。", "跑来跑去", ["游来游去", "飞来飞去"], "孩子们在草地上跑来跑去。"), or("3", "Xếp câu: Có bạn muốn làm giáo viên, có bạn muốn làm bác sĩ.", ["有的", "想当老师，", "有的想当", "医生。"]), li("3", "警察", "警察", ["记者", "厨师"]), mc("3", "Ai nấu ăn trong nhà hàng?", "厨师", ["演员", "售票员"]),
      mc("4", "Mặt trời mọc ở hướng nào?", "东", ["西", "北"]), mc("4", "如果你想___到我，请来熊猫馆。", "见", ["大", "爬"], "如果你想见到我，请来熊猫馆。"), li("4", "向右转", "向右转", ["向左转", "往前走"]), tf("4", "Trong thư, gấu trúc thích trèo cây.", "Đúng", "我喜欢爬树。"),
      mc("5", "谁说“不要忘记我哦”？", "月月", ["小海", "杰克"], "祝你越长越漂亮。不要忘记我哦！"), mc("5", "欢迎你来___我们学校。", "参观", ["参加", "见面"], "欢迎你来参观我们学校。"), or("5", "Xếp câu: Nhớ liên lạc với tớ thường xuyên nhé.", ["请", "经常", "和我", "联系。"]), li("5", "毕业", "毕业", ["留言", "联系"]), tf("5", "“虽然毕业了，但是我们还是好朋友” là tốt nghiệp rồi vẫn là bạn tốt.", "Đúng"),
    ],
    extraSay: [],
  };
  /* sentences only the games say */
  const U = window.PCA_UNIT, [, L2, L3, L4, L5] = U.lessons, out = U.extraSay;
  ["东", "南", "西", "北"].forEach((d) => { out.push(d, `往${d}走。`, `${d}在哪儿？`); ["一", "两", "三", "四", "五", "六"].forEach((n) => out.push(`往${d}走${n}步。`)); });
  out.push("往前走。", "向左转。", "向右转。", "从这儿往东走，然后向右转。", "从这儿往西走，然后向左转。", "我想买两张票。", "到了！这儿是熊猫馆。", "上北、下南、左西、右东。", "你真棒！");
  L2.pandas.items.forEach(([z]) => out.push(`有的熊猫${z}，`, `有的${z}，`, `还有的${z}。`, `有的${z}。`));
  L3.jobs.items.forEach(([z]) => out.push(z, `我们班有的想当${z}，`, `有的想当${z}，`, `有的想当${z}。`, `还有的想当${z}。`));
  let k = 0; out.push(...L4.letter.text.map((t) => t.replace(/___/g, () => L4.letter.gaps[k++][0])), ...L4.letter.sign, ...L4.letter.gaps.map((g) => g[0]));
  L5.listen.items.forEach((t) => out.push(t.star, t.say));
})();
