/* HSK 4B Lesson 20, 看不完也读不完. All content of the review page and the presentation. Source: 新HSK教程 4下, pages 111–123. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk4-lesson20-long-scroll", course: "HSK 4B", lesson: "Bài 20",
      title: "看不完也读不完", titlePy: "kàn bu wán yě dú bu wán", titleVi: "Xem không hết, đọc cũng không hết",
      hero: "读万卷书，行万里路！", line: "Đóng dấu một nơi. Bức tranh cuộn sẽ đưa bạn tới đó.",
      about: "难道, 谁说不是呢, 累就累点儿吧, 要是……就……否则. Trang là một bức tranh cuộn dài: đóng dấu một nơi, tranh cuộn tới đó và người lữ hành bước theo. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#efb73e", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: {"concept":"one long blue-green handscroll on gold silk, a small traveller walks through it","navigation":"chapters stamped on paper, the open one carries the red seal","signature":"press a seal and the scroll rolls to that place, from the fast train to Xishuangbanna","fonts":["Vollkorn","LXGW WenKai GB","Andika"],"palette":["#efb73e","#1d4e89","#2f9e7a","#c22f1c","#fdf4d7"]},
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "航": "háng", "窗": "chuāng", "恼": "nǎo", "族": "zú", "课文": "kè wén", "心": "xīn", "你们": "nǐ men", "同学": "tóng xué", "再见": "zài jiàn", "王": "Wáng", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "种": "zhòng", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "天": "tiān", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "七": "qī", "一": "yī", "几": "jǐ", "请": "qǐng", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "两": "liǎng", "百": "bǎi", "本": "běn", "书": "shū", "三": "sān", "五": "wǔ", "六": "liù", "八": "bā", "会": "huì", "新": "xīn", "真": "zhēn", "去": "qù", "些": "xiē", "非常": "fēi cháng", "怎么": "zěn me", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "店": "diàn", "学校": "xué xiào", "前": "qián", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "那": "nà", "玩": "wán", "边": "biān", "售货员": "shòu huò yuán", "钱": "qián", "这些": "zhè xiē", "少": "shǎo", "贵": "guì", "穿": "chuān", "分": "fēn", "好看": "hǎo kàn", "这个": "zhè ge", "一些": "yì xiē", "水": "shuǐ", "中": "zhōng", "我们": "wǒ men", "中文": "Zhōng wén", "他": "tā", "还": "hái", "和": "hé", "没有": "méi yǒu", "呢": "ne", "做": "zuò", "他们": "tā men", "坐": "zuò", "后": "hòu", "上": "shàng", "到": "dào", "读书": "dú shū", "读": "dú", "友": "yǒu", "朋": "péng", "知道": "zhī dào", "车": "chē", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "学生们": "xué shēng men", "孩子们": "hái zi men", "觉": "jiào", "床": "chuáng", "开": "kāi", "知": "zhī", "一飞": "Yī fēi", "日": "rì", "班": "bān", "半": "bàn", "下": "xià", "外": "wài", "这里": "zhè lǐ", "雨": "yǔ", "了": "le", "来": "lái", "热": "rè", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "打": "dǎ", "家月": "Jiā yuè", "四": "sì", "月": "yuè", "一下": "yí xià", "服务员": "fú wù yuán", "给": "gěi", "四十": "sì shí", "陈": "Chén", "国": "guó", "年": "nián", "都": "dōu", "说话": "shuō huà", "话": "huà", "听": "tīng", "火": "huǒ", "早": "zǎo", "中学": "zhōng xué", "晚": "wǎn", "下班": "xià bān", "很多": "hěn duō", "同学们": "tóng xué men", "哪个": "nǎ ge", "出去": "chū qù", "十五": "shí wǔ", "飞": "fēi", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "叫": "jiào", "完": "wán", "谁": "shéi", "千": "qiān", "数": "shù", "只": "zhī", "房间里": "fáng jiān li", "第": "dì", "游": "yóu", "间": "jiān", "介": "jiè", "思": "si", "就": "jiù", "让": "ràng", "次": "cì", "意思": "yì si", "是谁": "shì shéi", "过": "guò", "教": "jiào", "但": "dàn", "啊": "a", "起": "qǐ", "样": "yàng", "拿": "ná", "更": "gèng", "快": "kuài", "刘爷爷": "Liú yé ye", "地": "de", "得": "de", "比": "bǐ", "但是": "dàn shì", "路": "lù", "门": "mén", "支": "zhī", "题": "tí", "就要": "jiù yào", "准备好": "zhǔn bèi hǎo", "还没": "hái méi", "身": "shēn", "别": "bié", "息": "xi", "这么": "zhè me", "跟": "gēn", "服": "fú", "从": "cóng", "离": "lí", "近": "jìn", "上海": "Shàng hǎi", "动": "dòng", "着": "zhe", "慢": "màn", "最": "zuì", "做得": "zuò de", "开得": "kāi de", "很慢": "hěn màn", "很快": "hěn kuài", "儿": "ér", "情": "qíng", "出": "chū", "每": "měi", "红": "hóng", "等": "děng", "乐": "lè", "记": "jì", "站": "zhàn", "多了": "duō le", "网上": "wǎng shang", "网": "wǎng", "累": "lèi", "漂": "piào", "花": "huā", "小李": "Xiǎo Lǐ", "房": "fáng", "孩": "hái", "远": "yuǎn", "下来": "xià lái", "上来": "shàng lái", "有意思": "yǒu yì si", "包": "bāo", "位": "wèi", "过去": "guò qù", "票": "piào", "忘": "wàng", "长": "cháng", "不到": "bú dào", "万": "wàn", "拿出": "ná chū", "买票": "mǎi piào", "买到": "mǎi dào", "照": "zhào", "子": "zi", "年轻": "nián qīng", "带": "dài", "清": "qīng", "遇": "yù", "努": "nǔ", "方": "fāng", "挺": "tǐng", "先": "xiān", "越": "yuè", "游戏": "yóu xì", "什": "shén", "么": "me", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "我的": "wǒ de", "校": "xiào", "常": "cháng", "成": "chéng", "认": "rèn", "识": "shi", "把": "bǎ", "不明白": "bù míng bai", "说得对": "shuō de duì", "作业": "zuò yè", "遍": "biàn", "难": "nán", "差": "chà", "明白": "míng bai", "句": "jù", "假": "jià", "行": "xíng", "看到": "kàn dào", "用": "yòng", "自": "zì", "海": "hǎi", "铁": "tiě", "准": "zhǔn", "很好": "hěn hǎo", "现": "xiàn", "两点": "liǎng diǎn", "喜": "xǐ", "欢": "huān", "司": "sī", "查": "chá", "为": "wèi", "同事": "tóng shì", "怕": "pà", "机会": "jī huì", "园": "yuán", "关": "guān", "该": "gāi", "亮": "liàng", "我家": "wǒ jiā", "开了": "kāi le", "伞": "sǎn", "爬": "pá", "山": "shān", "音乐": "yīn yuè", "听音乐": "tīng yīn yuè", "有人": "yǒu rén", "一点": "yì diǎn", "邻居": "lín jū", "酒": "jiǔ", "然": "rán", "信": "xìn", "相": "xiàng", "只有": "zhǐ yǒu", "安": "ān", "安静": "ān jìng", "静": "jìng", "目": "mù", "被": "bèi", "还没有": "hái méi yǒu", "节": "jié", "解": "jiě", "经": "jīng", "久": "jiǔ", "座": "zuò", "员": "yuán", "双": "shuāng", "脚": "jiǎo", "全": "quán", "意": "yì", "留": "liú", "活": "huó", "总": "zǒng", "想多了": "xiǎng duō le", "向": "xiàng", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "刚": "gāng", "海边": "hǎi biān", "晚点": "wǎn diǎn", "过了": "guò le", "新的": "xīn de", "只是": "zhǐ shì", "程": "chéng", "护": "hù", "来到": "lái dào", "证": "zhèng", "功": "gōng", "直": "zhí", "于": "yú", "议": "yì", "感": "gǎn", "提": "tí", "学到": "xué dào", "交": "jiāo", "按": "àn", "拍": "pāi", "护士": "hù shi", "有什么": "yǒu shén me", "改": "gǎi", "目的": "mù dì", "都不": "dōu bù", "还能": "hái néng", "保": "bǎo", "道": "dào", "够": "gòu", "各": "gè", "美": "měi", "餐": "cān", "象": "xiàng", "值": "zhí", "烦": "fán", "城": "chéng", "深": "shēn", "公": "gōng", "价": "jià", "假日": "jià rì", "距离": "jù lí", "七点": "qī diǎn", "历": "lì", "已": "yǐ", "互相": "hù xiāng", "流": "liú", "通": "tōng", "装": "zhuāng", "成了": "chéng le", "提前": "tí qián", "安排": "ān pái", "准备好了": "zhǔn bèi hǎo le", "不同意": "bù tóng yì", "定": "dìng", "太大": "tài dà", "顺": "shùn", "健": "jiàn", "趟": "tàng", "之": "zhī", "队": "duì", "项": "xiàng", "连": "lián", "更是": "gèng shì", "仅": "jǐn", "转": "zhuǎn", "订": "dìng", "排": "pái", "版": "bǎn", "给我": "gěi wǒ", "订票": "dìng piào", "看清楚": "kàn qīng chu", "省": "shěng",
      "堵车": "dǔ chē", "乘": "chéng", "难道": "nán dào", "无": "wú", "动车": "dòng chē", "车速": "chē sù", "列": "liè", "晚餐": "wǎn cān", "夜": "yè", "大巴": "dà bā", "安检": "ān jiǎn", "登机": "dēng jī", "小说": "xiǎo shuō", "航班": "háng bān", "值机": "zhí jī", "旅客": "lǚ kè", "牌": "pái", "靠": "kào", "窗户": "chuāng hu", "转机": "zhuǎn jī", "从中": "cóng zhōng", "总结": "zǒng jié", "道路": "dào lù", "特点": "tè diǎn", "所有": "suǒ yǒu", "意见": "yì jiàn", "细": "xì", "烦恼": "fán nǎo", "百分之": "bǎi fēn zhī", "节省": "jié shěng", "当": "dàng", "红包": "hóng bāo", "卷": "juàn", "里": "lǐ", "要是": "yào shi", "少数": "shǎo shù", "民族": "mín zú", "导游": "dǎo yóu", "解释": "jiě shì", "泼": "pō", "流利": "liú lì", "看不完也读不完": "kàn bu wán yě dú bu wán", "看也看不完": "kàn yě kàn bu wán", "读也读不完": "dú yě dú bu wán", "看不完": "kàn bu wán", "读不完": "dú bu wán", "安妮": "Ān nī", "陈天中": "Chén Tiān zhōng", "天中": "Tiān zhōng", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "王一飞": "Wáng Yì fēi", "小语": "Xiǎo yǔ", "杭州": "Háng zhōu", "西湖": "Xī Hú", "苏州": "Sū zhōu", "苏州园林": "Sū zhōu Yuán lín", "老舍": "Lǎo Shě", "唐诗": "Táng shī", "泼水节": "Pō shuǐ jié", "西双版纳": "Xī shuāng bǎn nà", "西安": "Xī ān", "唐装": "Táng zhuāng", "北京": "Běi jīng", "长城": "Cháng chéng", "中国": "Zhōng guó", "终于": "zhōng yú", "上车了": "shàng chē le", "上车": "shàng chē", "刚刚": "gāng gāng", "路上": "lù shang", "差点儿": "chà diǎn r", "晚了": "wǎn le", "没关系": "méi guān xi", "改乘": "gǎi chéng", "下一趟": "xià yí tàng", "一趟": "yí tàng", "坐哪儿": "zuò nǎ r", "哪儿": "nǎ r", "一直": "yì zhí", "不坐下": "bú zuò xià", "坐下": "zuò xià", "还在想": "hái zài xiǎng", "无座票": "wú zuò piào", "座位": "zuò wèi", "前边": "qián bian", "这儿": "zhè r", "说说话": "shuō shuo huà", "也挺快": "yě tǐng kuài", "对了": "duì le", "这列车": "zhè liè chē", "一列": "yí liè", "晚上": "wǎn shang", "七点多": "qī diǎn duō", "咱们": "zán men", "到站": "dào zhàn", "夜里": "yè li", "更美": "gèng měi", "后天": "hòu tiān", "嗯": "ǹg", "太大了": "tài dà le", "真是": "zhēn shi", "应该": "yīng gāi", "保护": "bǎo hù", "环境": "huán jìng", "不去了": "bú qù le", "不去": "bú qù", "不应该": "bù yīng gāi", "快开了": "kuài kāi le", "还没到": "hái méi dào", "安检完": "ān jiǎn wán", "等着": "děng zhe", "看什么": "kàn shén me", "历史书": "lì shǐ shū", "历史": "lì shǐ", "一本": "yì běn", "几千年": "jǐ qiān nián", "文化": "wén huà", "谁说不是呢": "shéi shuō bú shì ne", "不是": "bú shì", "不过": "bú guò", "现在": "xiàn zài", "得去排队": "děi qù pái duì", "排队": "pái duì", "值机员": "zhí jī yuán", "叫大家": "jiào dà jiā", "大家": "dà jiā", "开始": "kāi shǐ", "拿好": "ná hǎo", "登机牌": "dēng jī pái", "顺序": "shùn xù", "上来了": "shàng lái le", "最外边": "zuì wài bian", "外边": "wài bian", "这么多": "zhè me duō", "这么近": "zhè me jìn", "这么美": "zhè me měi", "是不是": "shì bu shì", "一样": "yí yàng", "感受": "gǎn shòu", "很多人": "hěn duō rén", "目的地": "mù dì dì", "别忘了": "bié wàng le", "忘了": "wàng le", "然后": "rán hòu", "再飞": "zài fēi", "为什么": "wèi shén me", "不去玩玩": "bú qù wán wan", "玩玩": "wán wan", "手机": "shǒu jī", "怎么能": "zěn me néng", "查到": "chá dào", "信息": "xìn xī", "留学": "liú xué", "外出": "wài chū", "旅行": "lǚ xíng", "了解": "liǎo jiě", "他们还": "tā men hái", "几点": "jǐ diǎn", "经验": "jīng yàn", "第一": "dì yī", "第二": "dì èr", "第三": "dì sān", "计划": "jì huà", "成功": "chéng gōng", "一半": "yí bàn", "旅行前": "lǚ xíng qián", "天气": "tiān qì", "交通": "jiāo tōng", "安排好": "ān pái hǎo", "每天": "měi tiān", "活动": "huó dòng", "保证": "bǎo zhèng", "准备": "zhǔn bèi", "越细": "yuè xì", "越少": "yuè shǎo", "节假日": "jié jià rì", "早点儿": "zǎo diǎn r", "订机票": "dìng jī piào", "机票": "jī piào", "酒店": "jiǔ diàn", "各种": "gè zhǒng", "门票": "mén piào", "否则": "fǒu zé", "很难": "hěn nán", "订到": "dìng dào", "订不到": "dìng bu dào", "直飞": "zhí fēi", "便宜": "pián yi", "此次": "cǐ cì", "价格": "jià gé", "便宜了": "pián yi le", "百分之四十多": "bǎi fēn zhī sì shí duō", "百分之八十五": "bǎi fēn zhī bā shí wǔ", "虽然": "suī rán", "有些": "yǒu xiē", "累就累点儿吧": "lèi jiù lèi diǎn r ba", "累点儿": "lèi diǎn r", "远就远吧": "yuǎn jiù yuǎn ba", "远点儿": "yuǎn diǎn r", "慢点儿": "màn diǎn r", "贵点儿": "guì diǎn r", "晚点儿": "wǎn diǎn r", "一点儿": "yì diǎn r", "更少": "gèng shǎo", "更多": "gèng duō", "地方": "dì fang", "值得": "zhí de", "节省下来": "jié shěng xià lái", "当是": "dàng shì", "自己": "zì jǐ", "租的房子": "zū de fáng zi", "房子": "fáng zi", "公司": "gōng sī", "至少": "zhì shǎo", "房租": "fáng zū", "安全": "ān quán", "重要": "zhòng yào", "学生": "xué sheng", "读万卷书": "dú wàn juàn shū", "行万里路": "xíng wàn lǐ lù", "万卷书": "wàn juàn shū", "万里路": "wàn lǐ lù", "不能": "bù néng", "只通过": "zhǐ tōng guò", "通过": "tōng guò", "出门": "chū mén", "只能": "zhǐ néng", "认识": "rèn shi", "课本里": "kè běn li", "不仅": "bù jǐn", "自然": "zì rán", "美景": "měi jǐng", "近距离": "jìn jù lí", "不同": "bù tóng", "比如": "bǐ rú", "等人": "děng rén", "新的一年": "xīn de yì nián", "一年": "yì nián", "健康": "jiàn kāng", "幸福": "xìng fú", "喜欢": "xǐ huan", "来到了": "lái dào le", "那里": "nà lǐ", "遇到": "yù dào", "身穿": "shēn chuān", "对诗人": "duì shī rén", "上句": "shàng jù", "下句": "xià jù", "游客": "yóu kè", "说出": "shuō chū", "觉得": "jué de", "活了": "huó le", "已经": "yǐ jīng", "不够": "bú gòu", "认为": "rèn wéi", "美丽": "měi lì", "不只是": "bù zhǐ shì", "书中": "shū zhōng", "脚下": "jiǎo xià", "出去的话": "chū qù de huà", "爬山": "pá shān", "同意": "tóng yì", "的话": "de huà", "通过了": "tōng guò le", "可能": "kě néng", "需要": "xū yào", "重新": "chóng xīn", "讨论": "tǎo lùn", "火车": "huǒ chē", "快速": "kuài sù", "开了过去": "kāi le guò qù", "清楚": "qīng chu", "机场": "jī chǎng", "经过": "jīng guò", "努力": "nǔ lì", "完成": "wán chéng", "项目": "xiàng mù", "得好好": "děi hǎo hǎo", "好好": "hǎo hǎo", "心情": "xīn qíng", "不好": "bù hǎo", "时候": "shí hou", "暂时": "zàn shí", "忘记": "wàng jì", "支持": "zhī chí", "建议": "jiàn yì", "拍照": "pāi zhào", "适合": "shì hé", "年轻人": "nián qīng rén", "您好": "nín hǎo", "服务": "fú wù", "热情": "rè qíng", "衬衫": "chèn shān", "感冒": "gǎn mào", "不怕": "bú pà", "学了": "xué le", "多久": "duō jiǔ", "道歉": "dào qiàn", "地铁": "dì tiě", "关上": "guān shang", "下雨": "xià yǔ", "带伞": "dài sǎn", "印象": "yìn xiàng", "留下": "liú xia", "哪个地方": "nǎ ge dì fang", "漂亮": "piào liang", "朋友": "péng you", "一位": "yí wèi", "一个": "yí ge", "一起": "yì qǐ", "一定": "yí dìng", "一共": "yí gòng", "不用": "bú yòng", "不会": "bú huì", "不太": "bú tài", "想不想": "xiǎng bu xiǎng", "谁不想": "shéi bù xiǎng", "不想": "bù xiǎng", "还不知道": "hái bù zhī dào", "不知道": "bù zhī dào", "查好": "chá hǎo", "订好": "dìng hǎo", "孩子": "hái zi", "过年": "guò nián", "问题": "wèn tí", "老师": "lǎo shī", "起床": "qǐ chuáng", "早上": "zǎo shang", "下午": "xià wǔ", "爷爷": "yé ye", "椅子": "yǐ zi", "月亮": "yuè liang", "打开": "dǎ kāi", "东西": "dōng xi", "看小说": "kàn xiǎo shuō", "介绍": "jiè shào", "特别": "tè bié", "房间": "fáng jiān", "时间": "shí jiān", "关系": "guān xi", "重": "zhòng", "行李": "xíng li", "一家": "yì jiā", "告诉": "gào su", "说得": "shuō de", "真慢": "zhēn màn", "到了": "dào le", "要是下雨": "yào shi xià yǔ", "几遍": "jǐ biàn", "检查": "jiǎn chá", "谁知道": "shéi zhī dào", "准备得": "zhǔn bèi de", "想多了解": "xiǎng duō liǎo jiě", "看看": "kàn kan", "都不去": "dōu bú qù", "宽": "kuān", "坐飞机": "zuò fēi jī", "飞机": "fēi jī", "认真": "rèn zhēn", "有意见": "yǒu yì jiàn", "没意见": "méi yì jiàn", "都没意见": "dōu méi yì jiàn",
    },

    cast: {
      anni: { zh: "安妮", vi: "Annie", image: "../_cast/assets/img/face-anni.webp", voice: "zh-CN-XiaoxiaoNeural" },
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      tian: { zh: "陈天中", vi: "Trần Thiên Trung", image: "../_cast/assets/img/face-tian.webp", voice: "zh-CN-YunjianNeural" },
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
      wang: { zh: "王一飞", vi: "Vương Nhất Phi", image: "../_cast/assets/img/face-wang.webp", voice: "zh-CN-XiaoxiaoNeural" },
      xiaoyu: { zh: "小语", vi: "Tiểu Ngữ", image: "../_cast/assets/img/face-xiaoyu.webp", voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "坐动车去杭州", tone: "zuò dòng chē qù Háng zhōu", title: "Suýt lỡ tàu", say: "难道你买的是无座票吗？", map: "坐动车去杭州", app: "Tàu nhanh",
        place: "Trên tàu cao tốc. Bạch Gia Nguyệt, An Ni và Trần Thiên Trung đi chơi Hàng Châu và Tô Châu.", image: img("scene-1"), book: "Sách trang 111 đến 113",
        dialogue: [
          ["anni","终于上车了，刚刚路上堵车，差点儿晚了。","Cuối cùng cũng lên được tàu, vừa rồi đường tắc, suýt thì muộn."],
          ["jiayue","没关系，晚了就改乘下一趟。天中，你坐哪儿？看你一直不坐下，我还在想，难道你买的是无座票吗？","Không sao, muộn thì đổi sang chuyến sau. Thiên Trung, bạn ngồi đâu? Thấy bạn mãi không ngồi, mình cứ nghĩ, chẳng lẽ bạn mua vé đứng à?"],
          ["tian","我的座位就在前边，我想先站这儿跟你们说说话。","Chỗ mình ở ngay phía trước, mình muốn đứng đây nói chuyện với các bạn đã."],
          ["anni","动车车速也挺快啊！对了，这列车晚上七点多到杭州，咱们在车上吃晚餐，到站后就先去西湖吧，夜里的西湖更美。","Tàu này chạy cũng nhanh ghê! À đúng rồi, tàu này hơn bảy giờ tối tới Hàng Châu, mình ăn tối trên tàu, đến ga thì ra Tây Hồ trước nhé, Tây Hồ về đêm đẹp hơn."],
          ["tian","好！后天我们坐大巴去苏州，看苏州园林。","Được! Ngày kia mình đi xe khách sang Tô Châu, xem vườn Tô Châu."],
          ["jiayue","嗯。中国太大了！真是看也看不完啊。","Ừ. Trung Quốc rộng quá! Đúng là xem mãi không hết."],
        ],
        words: [
          { zh: "堵车", py: "dǔchē", pos: "động từ", vi: "tắc đường", en: "be in a traffic jam", hv: "đổ xa", image: img("w-duche"), ex: [["下班时间路上常堵车。", "Giờ tan làm đường hay tắc."]] },
          { zh: "乘", py: "chéng", pos: "động từ", vi: "đi (tàu, xe, máy bay)", en: "ride; take", hv: "thừa", image: img("w-cheng"), ex: [["我乘地铁去公司。", "Tôi đi tàu điện ngầm đến công ty."]] },
          { zh: "难道", py: "nándào", pos: "phó từ", vi: "chẳng lẽ", en: "used in rhetorical questions", hv: "nan đạo", image: img("w-nandao"), ex: [["难道你不知道吗？", "Chẳng lẽ bạn không biết à?"]] },
          { zh: "无", py: "wú", pos: "động từ", vi: "không có", en: "not have", hv: "vô", image: img("w-wu"), ex: [["这趟车只有无座票了。", "Chuyến này chỉ còn vé đứng thôi."]] },
          { zh: "动车", py: "dòngchē", pos: "danh từ", vi: "tàu cao tốc", en: "bullet train", hv: "động xa", image: img("w-dongche"), ex: [["我们坐动车去上海。", "Chúng tôi đi tàu cao tốc đến Thượng Hải."]] },
          { zh: "车速", py: "chēsù", pos: "danh từ", vi: "tốc độ xe", en: "speed of a vehicle", hv: "xa tốc", image: img("w-chesu"), ex: [["车速太快，不安全。", "Xe chạy nhanh quá, không an toàn."]] },
          { zh: "列", py: "liè", pos: "lượng từ", vi: "đoàn (tàu), hàng", en: "for a row of things", hv: "liệt", image: img("w-lie"), ex: [["一列火车开了过去。", "Một đoàn tàu chạy qua."]] },
          { zh: "晚餐", py: "wǎncān", pos: "danh từ", vi: "bữa tối", en: "dinner", hv: "vãn xan", image: img("w-wancan"), ex: [["晚餐准备好了。", "Bữa tối chuẩn bị xong rồi."]] },
          { zh: "夜", py: "yè", pos: "danh từ, lượng từ", vi: "đêm", en: "night", hv: "dạ", image: img("w-ye"), ex: [["夜里非常安静。", "Ban đêm rất yên tĩnh."]] },
          { zh: "大巴", py: "dàbā", pos: "danh từ", vi: "xe khách lớn", en: "bus, coach", hv: "đại ba", image: img("w-daba"), ex: [["我们坐大巴去苏州。", "Chúng tôi đi xe khách đến Tô Châu."]] },
        ],
        grammar: [
          { title: "难道……吗？: chẳng lẽ", formula: ["难道","câu nói","吗？"], image: img("w-nandao"),
            vi: "Dùng để đoán, hoặc hỏi vặn: câu khẳng định mang ý phủ định và ngược lại.",
            arrows: [
              { from: "你买的是无座票吗？", to: "难道你买的是无座票吗？", why: "Đoán, thấy lạ." },
              { from: "我们应该保护环境。", to: "难道我们不应该保护环境吗？", why: "Hỏi vặn: tất nhiên là nên." },
              { from: "车快开了，他不去了难道？", to: "车快开了他还没到，难道他不去了？", why: "难道 đứng đầu câu hoặc sau chủ ngữ, không đứng cuối.", fix: true },
            ],
            ex: [["看你一直不坐下，难道你买的是无座票吗？","Thấy bạn mãi không ngồi, chẳng lẽ bạn mua vé đứng à?"]],
          },
        ],
        chain: { frame: "难道你___吗？", vi: "Chẳng lẽ bạn …?", title: "Chẳng lẽ …?", items: [["不知道","Chẳng lẽ bạn không biết à?"],["不想去","Chẳng lẽ bạn không muốn đi à?"],["没买票","Chẳng lẽ bạn chưa mua vé à?"]] },
        strokes: ["乘","夜"],
      },
      {
        id: "2", time: "课文 2", zh: "在机场等飞机", tone: "zài jī chǎng děng fēi jī", title: "Chờ lên máy bay", say: "几千年的中国文化，真是读也读不完。", map: "在机场等飞机", app: "Ở sân bay",
        place: "Ở sân bay. Bốn người đi Tây Song Bản Nạp, đổi máy bay ở Tây An. Tiểu Ngữ đọc lời nhân viên gọi khách. 老舍 (Lão Xá): nhà văn nổi tiếng.", image: img("scene-2"), book: "Sách trang 114 đến 116",
        dialogue: [
          ["liwen","安检完就等着登机了。你们在看什么？","Qua an ninh xong là chờ lên máy bay thôi. Các bạn đang đọc gì thế?"],
          ["jiayue","我在读老舍的小说。","Mình đang đọc tiểu thuyết của Lão Xá."],
          ["tian","我读的是一本中国历史书。","Mình đọc một cuốn sách lịch sử Trung Quốc."],
          ["anni","我读唐诗呢。几千年的中国文化，真是读也读不完。","Mình đọc thơ Đường. Văn hoá Trung Quốc mấy nghìn năm, đúng là đọc mãi không hết."],
          ["liwen","谁说不是呢？不过，现在咱们得去排队，航班的值机员在叫大家登机呢。","Ai bảo không phải nào? Nhưng giờ mình phải đi xếp hàng, nhân viên chuyến bay đang gọi mọi người lên máy bay kìa."],
          ["xiaoyu","去西安的旅客开始登机，请拿好登机牌按顺序排队。","Mời hành khách đi Tây An bắt đầu lên máy bay, xin cầm sẵn thẻ lên máy bay và xếp hàng theo thứ tự."],
          ["jiayue","终于上来了，我的座位靠窗户。","Cuối cùng cũng lên rồi, chỗ mình cạnh cửa sổ."],
          ["anni","我在最外边。这么多人，是不是跟咱们一样，都是去感受泼水节的啊？","Mình ngồi ngoài cùng. Đông thế này, có phải ai cũng đi chơi Tết Té nước như mình không?"],
          ["liwen","应该不是。很多人的目的地是西安，你别忘了，咱们是在西安转机，然后再飞西双版纳。","Chắc không đâu. Nhiều người chỉ đến Tây An thôi, bạn đừng quên mình đổi máy bay ở Tây An rồi mới bay tiếp đến Tây Song Bản Nạp."],
        ],
        words: [
          { zh: "安检", py: "ānjiǎn", pos: "động từ", vi: "kiểm tra an ninh", en: "do a security check", hv: "an kiểm", image: img("w-anjian"), ex: [["安检时请拿出手机。", "Khi kiểm tra an ninh, xin lấy điện thoại ra."]] },
          { zh: "登机", py: "dēngjī", pos: "động từ", vi: "lên máy bay", en: "board a plane", hv: "đăng cơ", image: img("w-dengji"), ex: [["四点开始登机。", "Bốn giờ bắt đầu lên máy bay."]] },
          { zh: "小说", py: "xiǎoshuō", pos: "danh từ", vi: "tiểu thuyết", en: "novel", hv: "tiểu thuyết", image: img("w-xiaoshuo"), ex: [["我喜欢看小说。", "Tôi thích đọc tiểu thuyết."]] },
          { zh: "航班", py: "hángbān", pos: "danh từ", vi: "chuyến bay", en: "scheduled flight", hv: "hàng ban", image: img("w-hangban"), ex: [["这个航班晚点了。", "Chuyến bay này bị trễ."]] },
          { zh: "值机", py: "zhíjī", pos: "động từ", vi: "làm thủ tục bay", en: "check in", hv: "trị cơ", image: img("w-zhiji"), ex: [["我已经在网上值机了。", "Tôi đã làm thủ tục bay trên mạng rồi."]] },
          { zh: "旅客", py: "lǚkè", pos: "danh từ", vi: "hành khách", en: "traveler", hv: "lữ khách", image: img("w-lvke"), ex: [["旅客们在排队。", "Hành khách đang xếp hàng."]] },
          { zh: "牌", py: "pái", pos: "danh từ", vi: "thẻ, bảng", en: "board; card", hv: "bài", image: img("w-pai"), ex: [["请拿好登机牌。", "Xin cầm sẵn thẻ lên máy bay."]] },
          { zh: "靠", py: "kào", pos: "động từ", vi: "dựa, sát cạnh", en: "lean against; be near", hv: "kháo", image: img("w-kao"), ex: [["我的座位靠窗户。", "Chỗ tôi ngồi cạnh cửa sổ."]] },
          { zh: "窗户", py: "chuānghu", pos: "danh từ", vi: "cửa sổ", en: "window", hv: "song hộ", image: img("w-chuanghu"), ex: [["请关上窗户。", "Xin đóng cửa sổ lại."]] },
          { zh: "转机", py: "zhuǎnjī", pos: "động từ", vi: "đổi máy bay, nối chuyến", en: "transfer to another plane", hv: "chuyển cơ", image: img("w-zhuanji"), ex: [["我们在西安转机。", "Chúng tôi nối chuyến ở Tây An."]] },
        ],
        grammar: [
          { title: "Hỏi vặn với 谁, 怎么, 为什么", formula: ["谁 / 怎么 / 为什么","điều ngược ý mình","？"], image: img("w-xiaoshuo"),
            vi: "Không cần trả lời. Hỏi có 不 thì ý là có; hỏi không có 不 thì ý là không.",
            arrows: [
              { from: "你说得对。", to: "谁说不是呢？", why: "Đồng ý hoàn toàn." },
              { from: "这里离苏州这么近，我们应该去玩玩。", to: "这里离苏州这么近，我们为什么不去玩玩呢？", why: "Ý là nên đi." },
              { from: "没有手机，怎么不能查到这些信息？", to: "我们连手机都没有，怎么能查到这些信息啊？", why: "Ý là không tra được, nên hỏi 怎么能.", fix: true },
            ],
            ex: [["谁说不是呢？几千年的中国文化，真是读也读不完。","Ai bảo không phải nào? Văn hoá Trung Quốc mấy nghìn năm, đúng là đọc mãi không hết."]],
          },
        ],
        strokes: ["航","窗"],
      },
      {
        id: "3", time: "课文 3", zh: "旅行经验", tone: "lǚ xíng jīng yàn", title: "Ba kinh nghiệm đi chơi", say: "累就累点儿吧，花更少的钱去看更多的地方。", map: "旅行经验", app: "Kinh nghiệm",
        place: "Bài đọc: Bạch Gia Nguyệt, An Ni và Trần Thiên Trung rút ra ba kinh nghiệm du lịch.", image: img("scene-3"), book: "Sách trang 116 đến 118", letter: "bài đọc",
        dialogue: [
          ["xiaoyu","来中国留学后，白家月、安妮和陈天中常外出旅行，从中了解中国。他们还总结出几点旅行经验：","Từ khi sang Trung Quốc du học, Bạch Gia Nguyệt, An Ni và Trần Thiên Trung hay đi chơi xa, qua đó hiểu Trung Quốc. Họ còn rút ra mấy kinh nghiệm:"],
          ["xiaoyu","第一，好计划是成功的一半。旅行前，要了解目的地天气、道路交通特点等，安排好每天的活动，保证所有人对计划都没意见。准备越细，烦恼越少。","Một, kế hoạch tốt là đã thành công một nửa. Trước khi đi phải tìm hiểu thời tiết, đặc điểm đường sá nơi đến, sắp xếp hoạt động từng ngày, bảo đảm không ai có ý kiến gì về kế hoạch. Chuẩn bị càng kỹ càng ít phiền."],
          ["xiaoyu","第二，节假日早点儿订机票、酒店和各种门票，否则很难订到。","Hai, dịp lễ phải đặt sớm vé máy bay, khách sạn và các loại vé vào cửa, nếu không thì khó đặt được."],
          ["xiaoyu","第三，转机会比直飞更便宜。此次去西双版纳，在西安转机，机票价格比直飞便宜了百分之四十多。","Ba, nối chuyến rẻ hơn bay thẳng. Lần này đi Tây Song Bản Nạp, nối chuyến ở Tây An, giá vé rẻ hơn bay thẳng hơn bốn mươi phần trăm."],
          ["xiaoyu","虽然有些累，但累就累点儿吧，花更少的钱去看更多的地方，很值得，节省下来的钱就当是给自己的大“红包”了。","Tuy hơi mệt, nhưng mệt thì mệt một chút, tốn ít tiền hơn mà xem được nhiều nơi hơn, rất đáng, tiền tiết kiệm được coi như bao lì xì to cho mình."],
        ],
        words: [
          { zh: "从中", py: "cóngzhōng", pos: "phó từ", vi: "từ đó, qua đó", en: "out of", hv: "tòng trung", image: img("w-congzhong"), ex: [["他读了很多书，从中学到了很多。", "Anh ấy đọc nhiều sách, từ đó học được rất nhiều."]] },
          { zh: "总结", py: "zǒngjié", pos: "động từ", vi: "tổng kết, rút ra", en: "sum up", hv: "tổng kết", image: img("w-zongjie"), ex: [["我们总结一下经验吧。", "Mình tổng kết kinh nghiệm một chút nhé."]] },
          { zh: "道路", py: "dàolù", pos: "danh từ", vi: "đường sá", en: "road", hv: "đạo lộ", image: img("w-daolu"), ex: [["这里的道路很宽。", "Đường sá ở đây rất rộng."]] },
          { zh: "特点", py: "tèdiǎn", pos: "danh từ", vi: "đặc điểm", en: "characteristic", hv: "đặc điểm", image: img("w-tedian"), ex: [["这个手机的特点是拍照好看。", "Đặc điểm của điện thoại này là chụp ảnh đẹp."]] },
          { zh: "所有", py: "suǒyǒu", pos: "tính từ", vi: "tất cả", en: "all", hv: "sở hữu", image: img("w-suoyou"), ex: [["所有人都到了。", "Tất cả mọi người đều đến rồi."]] },
          { zh: "意见", py: "yìjiàn", pos: "danh từ", vi: "ý kiến; điều không đồng ý", en: "opinion; differing opinion", hv: "ý kiến", image: img("w-yijian"), ex: [["你对这个计划有意见吗？", "Bạn có ý kiến gì về kế hoạch này không?"]] },
          { zh: "细", py: "xì", pos: "tính từ", vi: "kỹ; mảnh", en: "in great detail; thin", hv: "tế", image: img("w-xi"), ex: [["她的计划做得很细。", "Kế hoạch của cô ấy làm rất kỹ."]] },
          { zh: "烦恼", py: "fánnǎo", pos: "tính từ", vi: "phiền não", en: "annoyed", hv: "phiền não", image: img("w-fannao"), ex: [["听音乐能让我忘记烦恼。", "Nghe nhạc giúp tôi quên phiền não."]] },
          { zh: "百分之", py: "bǎifēnzhī", pos: "trợ từ", vi: "phần trăm", en: "percent", hv: "bách phân chi", image: img("w-baifenzhi"), ex: [["百分之八十五的人支持这个建议。", "Tám mươi lăm phần trăm số người ủng hộ đề nghị này."]] },
          { zh: "节省", py: "jiéshěng", pos: "động từ", vi: "tiết kiệm", en: "save", hv: "tiết tỉnh", image: img("w-jiesheng"), ex: [["坐大巴可以节省一些钱。", "Đi xe khách tiết kiệm được ít tiền."]] },
          { zh: "当", py: "dàng", pos: "động từ", vi: "coi như", en: "take for", hv: "đương", image: img("w-dang"), ex: [["我把他当朋友。", "Tôi coi anh ấy là bạn."]] },
          { zh: "红包", py: "hóngbāo", pos: "danh từ", vi: "bao lì xì", en: "red envelope", hv: "hồng bao", image: img("w-hongbao"), ex: [["过年时孩子们都有红包。", "Tết đến trẻ con đều có lì xì."]] },
        ],
        grammar: [
          { title: "X 就 X (点儿) 吧: … thì … một chút", formula: ["tính từ","就","tính từ","(点儿) 吧"], image: img("w-hongbao"),
            vi: "Chấp nhận điều chưa vừa ý, vì có cái khác bù lại.",
            arrows: [
              { from: "转机有些累，没关系。", to: "累就累点儿吧，花更少的钱去看更多的地方，很值得。", why: "Mệt thì mệt một chút." },
              { from: "我租的房子离公司有些远。", to: "远就远吧，至少房租便宜。", why: "Xa thì xa vậy." },
              { from: "慢就一点儿吧，安全最重要。", to: "慢就慢点儿吧，安全最重要。", why: "Nhắc lại tính từ ở hai bên 就.", fix: true },
            ],
            ex: [["虽然有些累，但累就累点儿吧。","Tuy hơi mệt, nhưng mệt thì mệt một chút vậy."]],
          },
        ],
        strokes: ["细","恼"],
      },
      {
        id: "4", time: "课文 4", zh: "读万卷书，行万里路", tone: "dú wàn juàn shū, xíng wàn lǐ lù", title: "Đọc vạn cuốn sách, đi vạn dặm đường", say: "美丽中国，不只是在书中，更是在脚下。", map: "读万卷书，行万里路", app: "Vạn dặm đường",
        place: "Bài đọc. 对诗人: người đọc một câu thơ để khách đáp câu sau. 唐装: áo kiểu Trung Quốc truyền thống.", image: img("scene-4"), book: "Sách trang 119 đến 123", letter: "bài đọc",
        dialogue: [
          ["xiaoyu","王一飞常对她的学生说：“读万卷书，行万里路。你们要是想多了解中国，就不能只通过读书，还要多出门旅行，否则只能认识课本里的中国。”","Vương Nhất Phi thường nói với học sinh của cô: “Đọc vạn cuốn sách, đi vạn dặm đường. Nếu các em muốn hiểu Trung Quốc nhiều hơn thì không thể chỉ đọc sách, còn phải đi nhiều, nếu không thì chỉ biết Trung Quốc trong sách giáo khoa.”"],
          ["xiaoyu","旅行，不仅能看到自然美景，还能近距离感受不同的历史文化。比如，白家月等人想了解少数民族泼水节，就去了西双版纳。","Đi du lịch không chỉ ngắm cảnh thiên nhiên mà còn được cảm nhận gần các nền lịch sử văn hoá khác nhau. Ví dụ nhóm Bạch Gia Nguyệt muốn hiểu Tết Té nước của dân tộc thiểu số nên đến Tây Song Bản Nạp."],
          ["xiaoyu","泼水节上，导游向他们解释说，被泼的水越多，新的一年就会越健康、幸福。","Trong lễ Té nước, hướng dẫn viên giải thích với họ rằng càng được té nhiều nước thì năm mới càng khoẻ mạnh, hạnh phúc."],
          ["xiaoyu","安妮喜欢唐诗，就来到了西安，在那里遇到身穿唐装的“对诗人”，对诗人说上句，游客就能流利地说出下句。安妮觉得在西安，唐诗活了。","An Ni thích thơ Đường nên đến Tây An, ở đó gặp “người đối thơ” mặc Đường trang, người ấy đọc câu trước, du khách đọc trôi chảy ngay câu sau. An Ni thấy ở Tây An, thơ Đường sống lại."],
          ["xiaoyu","虽然已经去了很多地方，但是白家月他们觉得还不够。他们也认为，美丽中国，不只是在书中，更是在脚下。","Tuy đã đi nhiều nơi nhưng nhóm Bạch Gia Nguyệt vẫn thấy chưa đủ. Họ cũng cho rằng Trung Quốc tươi đẹp không chỉ ở trong sách mà còn ở dưới bước chân mình."],
        ],
        words: [
          { zh: "卷", py: "juàn", pos: "lượng từ", vi: "cuốn (sách)", en: "volume", hv: "quyển", image: img("w-juan"), ex: [["我想读万卷书。", "Tôi muốn đọc vạn cuốn sách."]] },
          { zh: "里", py: "lǐ", pos: "lượng từ", vi: "dặm (500 mét)", en: "li, a unit of length", hv: "lý", image: img("w-li"), ex: [["学校离我家三里路。", "Trường cách nhà tôi ba dặm."]] },
          { zh: "要是", py: "yàoshi", pos: "liên từ", vi: "nếu", en: "if", hv: "yếu thị", image: img("w-yaoshi"), ex: [["要是下雨，我就不去了。", "Nếu trời mưa thì tôi không đi nữa."]] },
          { zh: "少数", py: "shǎoshù", pos: "danh từ", vi: "thiểu số, số ít", en: "minority", hv: "thiểu số", image: img("w-shaoshu"), ex: [["只有少数人不同意。", "Chỉ có số ít người không đồng ý."]] },
          { zh: "民族", py: "mínzú", pos: "danh từ", vi: "dân tộc", en: "ethnic group", hv: "dân tộc", image: img("w-minzu"), ex: [["中国有五十六个民族。", "Trung Quốc có năm mươi sáu dân tộc."]] },
          { zh: "导游", py: "dǎoyóu", pos: "danh từ, động từ", vi: "hướng dẫn viên", en: "tour guide", hv: "đạo du", image: img("w-daoyou"), ex: [["导游给我们介绍历史。", "Hướng dẫn viên giới thiệu lịch sử cho chúng tôi."]] },
          { zh: "解释", py: "jiěshì", pos: "động từ", vi: "giải thích", en: "explain", hv: "giải thích", image: img("w-jieshi"), ex: [["请你解释一下。", "Bạn giải thích một chút đi."]] },
          { zh: "泼", py: "pō", pos: "động từ", vi: "té, hắt (nước)", en: "splash", hv: "bát", image: img("w-po"), ex: [["他们互相泼水。", "Họ té nước vào nhau."]] },
          { zh: "流利", py: "liúlì", pos: "tính từ", vi: "trôi chảy", en: "fluent", hv: "lưu lợi", image: img("w-liuli"), ex: [["她中文说得很流利。", "Cô ấy nói tiếng Trung rất trôi chảy."]] },
        ],
        grammar: [
          { title: "要是……，(就)……，否则……", formula: ["要是 + điều kiện","，就 + việc làm","，否则 + hậu quả"], image: img("w-daoyou"),
            vi: "Nếu … thì …, bằng không sẽ …",
            arrows: [
              { from: "你想了解中国，要多出门旅行。", to: "你们要是想多了解中国，就要多出门旅行，否则只能认识课本里的中国。", why: "Thêm hậu quả nếu không làm." },
              { from: "出去的话，咱们爬山。", to: "要是出去的话，咱们就爬山，否则我哪儿都不去。", why: "要是 có thể đi cùng 的话." },
              { from: "要是你同意，否则这个计划就通过。", to: "要是你同意的话，这个计划就通过，否则可能需要重新讨论。", why: "否则 nói chuyện xảy ra khi không làm vậy.", fix: true },
            ],
            ex: [["要是路上堵车，你们就改乘地铁，否则会晚的。","Nếu đường tắc thì các bạn đổi sang tàu điện ngầm, không thì muộn đấy."]],
          },
        ],
        fill: [
          ["我们还没有看清楚，一___火车就快速开了过去。","列","Chúng tôi chưa kịp nhìn rõ, một đoàn tàu đã vụt qua."],
          ["四点开始___，我们准备下午两点到机场。","登机","Bốn giờ lên máy bay, chúng tôi định hai giờ chiều ra sân bay."],
          ["经过努力，我们完成了一个大项目，得好好___下经验。","总结","Nhờ cố gắng, chúng tôi làm xong một dự án lớn, phải tổng kết kinh nghiệm cho kỹ."],
          ["您好，您对我们的服务有什么___吗？","意见","Xin chào, quý khách có ý kiến gì về dịch vụ của chúng tôi không?"],
          ["你中文说得真___！学了多久了？","流利","Bạn nói tiếng Trung trôi chảy thật! Học bao lâu rồi?"],
        ],
        look: [
          { image: img("look-1"), zh: "机场里有很多___。", a: "旅客", vi: "Trong sân bay có nhiều hành khách." },
          { image: img("look-2"), zh: "爷爷给了我一个大___。", a: "红包", vi: "Ông cho tôi một bao lì xì to." },
          { image: img("look-3"), zh: "我们坐___去海边。", a: "大巴", vi: "Chúng tôi đi xe khách ra biển." },
          { image: img("look-4"), zh: "___在介绍长城的历史。", a: "导游", vi: "Hướng dẫn viên đang giới thiệu lịch sử Trường Thành." },
        ],
        pairTitle: "Nơi nào để lại ấn tượng sâu nhất?",
        pair: [["哪个地方给你留下的印象最深？","Nơi nào để lại cho bạn ấn tượng sâu nhất?"],["西双版纳！泼水节真有意思。","Tây Song Bản Nạp! Tết Té nước vui lắm."],["从这儿去很远吧？","Từ đây đi xa lắm nhỉ?"],["远就远点儿吧，很值得！","Xa thì xa một chút, đáng lắm!"],["谁说不是呢？我也想去看看。","Ai bảo không phải nào? Mình cũng muốn đi xem."]],
        strokes: ["族","解"],
      },
    ],

    walk: {
      intro: "Đi vạn dặm đường. Mỗi câu đúng đi thêm được một chặng.", got: "Tới nơi!",
      stops: [
        { time: "Trên tàu", vi: "Thấy bạn cứ đứng. Đoán: chẳng lẽ là vé đứng?", a: "难道你买的是无座票吗？", o: ["你买的是无座票难道吗？","难道你买的无座票是吗？"] },
        { time: "Tây Hồ", vi: "Khen Tây Hồ về đêm đẹp hơn.", a: "夜里的西湖更美。", o: ["西湖的夜里美更。","更美夜里的西湖。"] },
        { time: "Sân bay", vi: "Bạn nói đúng ý mình. Tán thành ngay.", a: "谁说不是呢？", o: ["谁不说是呢？","不是谁说呢？"] },
        { time: "Trên máy bay", vi: "Kể: chỗ mình cạnh cửa sổ.", a: "我的座位靠窗户。", o: ["我的座位窗户靠。","窗户靠我的座位在。"] },
        { time: "Lúc nối chuyến", vi: "Chấp nhận mệt một chút để tiết kiệm.", a: "累就累点儿吧，能节省钱。", o: ["累就点儿吧，能节省钱。","累点儿就吧累，能节省钱。"] },
        { time: "Tây Song Bản Nạp", vi: "Dặn bạn: muốn đi thì đặt vé sớm, không thì hết.", a: "要是想去，就早点儿订票，否则订不到。", o: ["要是想去，否则早点儿订票，就订不到。","否则想去，就早点儿订票，要是订不到。"] },
      ],
      all: "Bạn đã đi hết vạn dặm đường!", some: "Bạn đã qua {n} chặng. Đi tiếp cho đủ sáu nhé.",
    },

    cando: [
      ["Hỏi với ý “chẳng lẽ”.","难道你不知道吗？"],
      ["Tán thành bằng câu hỏi vặn.","谁说不是呢？"],
      ["Chấp nhận điều chưa vừa ý.","累就累点儿吧，很值得。"],
      ["Nói nếu … thì …, không thì ….","要是想去，就早点儿订票，否则订不到。"],
      ["Kể một nơi đã đi.","夜里的西湖更美。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Chẳng lẽ bạn không biết à?", a: "难道你不知道吗？", o: ["你不知道吗难道？","难道不你知道吗？"] },
      { id: "q2", l: 1, mode: "listen", say: "刚刚路上堵车，我差点儿晚了。", q: "Nghe. Vì sao suýt muộn?", a: "đường tắc", o: ["quên vé","dậy muộn"] },
      { id: "q3", l: 1, mode: "order", q: "Muộn thì đổi sang chuyến sau.", a: ["晚了","就","改乘","下一趟。"] },
      { id: "q4", l: 1, mode: "mc", q: "没有座位了，我只买到了___座票。", a: "无", o: ["列","乘"] },
      { id: "q5", l: 1, mode: "tone", say: "堵车", q: "Nghe và chọn pinyin đúng.", a: "dǔchē", o: ["dùchē","dúchē"] },
      { id: "q6", l: 1, mode: "tf", q: "陈天中买的是无座票。", a: "Sai", why: "他的座位就在前边。" },
      { id: "q7", l: 1, mode: "mc", q: "这___车晚上七点多到杭州。", a: "列", o: ["夜","乘"] },
      { id: "q8", l: 2, mode: "mc", q: "Ai bảo không phải nào? (= đúng thế)", a: "谁说不是呢？", o: ["谁不说是呢？","谁是说不呢？"] },
      { id: "q9", l: 2, mode: "listen", say: "请拿好登机牌按顺序排队。", q: "Nghe. Phải cầm sẵn gì?", a: "thẻ lên máy bay", o: ["hộ chiếu mới","vé tàu"] },
      { id: "q10", l: 2, mode: "order", q: "Chỗ của mình cạnh cửa sổ.", a: ["我的","座位","靠","窗户。"] },
      { id: "q11", l: 2, mode: "mc", q: "没有直飞的飞机，要在西安___。", a: "转机", o: ["安检","登机"] },
      { id: "q12", l: 2, mode: "tone", say: "航班", q: "Nghe và chọn pinyin đúng.", a: "hángbān", o: ["hāngbān","hángbàn"] },
      { id: "q13", l: 2, mode: "tf", q: "安妮在机场读唐诗。", a: "Đúng" },
      { id: "q14", l: 2, mode: "mc", q: "我在读老舍的___。", a: "小说", o: ["旅客","航班"] },
      { id: "q15", l: 3, mode: "mc", q: "Mệt thì mệt một chút vậy.", a: "累就累点儿吧。", o: ["累就点儿吧。","就累累点儿吧。"] },
      { id: "q16", l: 3, mode: "listen", say: "转机比直飞便宜了百分之四十。", q: "Nghe. Cách nào rẻ hơn?", a: "nối chuyến", o: ["bay thẳng","đi tàu"] },
      { id: "q17", l: 3, mode: "order", q: "Chuẩn bị càng kỹ càng ít phiền.", a: ["准备","越细，","烦恼","越少。"] },
      { id: "q18", l: 3, mode: "mc", q: "我们都同意，没有___。", a: "意见", o: ["特点","道路"] },
      { id: "q19", l: 3, mode: "tone", say: "节省", q: "Nghe và chọn pinyin đúng.", a: "jiéshěng", o: ["jiěshěng","jiéshēng"] },
      { id: "q20", l: 3, mode: "tf", q: "他们觉得转机累，不值得。", a: "Sai", why: "累就累点儿吧，很值得。" },
      { id: "q21", l: 3, mode: "mc", q: "节省下来的钱就___是给自己的红包了。", a: "当", o: ["细","从中"] },
      { id: "q22", l: 4, mode: "mc", q: "Nếu mưa thì mang ô, không thì ốm đấy.", a: "要是下雨，就带伞，否则会感冒。", o: ["要是下雨，否则带伞，就会感冒。","否则下雨，就带伞，要是会感冒。"] },
      { id: "q23", l: 4, mode: "listen", say: "导游向他们解释了泼水节的历史。", q: "Nghe. Ai giải thích?", a: "hướng dẫn viên", o: ["cô giáo","nhà văn"] },
      { id: "q24", l: 4, mode: "order", q: "Đọc vạn cuốn sách, đi vạn dặm đường.", a: ["读","万卷书，","行","万里路。"] },
      { id: "q25", l: 4, mode: "mc", q: "游客能___地说出下句。", a: "流利", o: ["少数","解释"] },
      { id: "q26", l: 4, mode: "tone", say: "解释", q: "Nghe và chọn pinyin đúng.", a: "jiěshì", o: ["jiéshì","jiěshí"] },
      { id: "q27", l: 4, mode: "tf", q: "被泼的水越多，新的一年越幸福。", a: "Đúng" },
      { id: "q28", l: 4, mode: "mc", q: "我不明白，请你___一下。", a: "解释", o: ["泼","民族"] },
    ],

    /* six places on the scroll: seal, sentence, Vietnamese */
    places: [["动车", "难道你买的是无座票吗？", "Chẳng lẽ bạn mua vé đứng à?"], ["西湖", "夜里的西湖这么美，谁不想来呢？", "Tây Hồ về đêm đẹp thế này, ai mà chẳng muốn đến?"], ["苏州", "离苏州这么近，为什么不去玩玩呢？", "Gần Tô Châu thế này, sao không đi chơi nhỉ?"], ["飞机", "累就累点儿吧，能节省很多钱。", "Mệt thì mệt một chút, tiết kiệm được nhiều tiền."], ["西安", "要是喜欢唐诗，就去西安吧！", "Nếu thích thơ Đường thì đi Tây An nhé!"], ["西双版纳", "被泼的水越多，新的一年越幸福。", "Càng được té nhiều nước, năm mới càng hạnh phúc."]],
    lest: [["你买的是无座票。", "难道你买的是无座票吗？", "Chẳng lẽ bạn mua vé đứng à?"], ["他不去了。", "难道他不去了？", "Chẳng lẽ anh ấy không đi nữa?"], ["我们应该保护环境。", "难道我们不应该保护环境吗？", "Chẳng lẽ mình không nên bảo vệ môi trường à?"]],
    mean: [["谁说不是呢？", "Đúng là thế.", "Không phải thế."], ["这么美的地方，谁不想去呢？", "Ai cũng muốn đi.", "Không ai muốn đi."], ["没有手机，怎么能查到呢？", "Không tra được.", "Tra được ngay."]],
    fine: [["转机有些累。", "累就累点儿吧，能节省钱。", "Mệt thì mệt một chút, tiết kiệm được tiền."], ["房子离公司很远。", "远就远点儿吧，房租便宜。", "Xa thì xa một chút, tiền nhà rẻ."], ["大巴开得很慢。", "慢就慢点儿吧，安全最重要。", "Chậm thì chậm một chút, an toàn là trên hết."]],
    lose: [["要是想去泼水节，就早点儿订票，……", "否则订不到。", "否则很幸福。"], ["要是下雨，就关上窗户，……", "否则房间里都是水。", "否则天气很好。"], ["要是路上堵车，就改乘地铁，……", "否则会晚的。", "否则车速很快。"]],
    tips: [["提前订好机票和酒店。", "Đặt vé máy bay và khách sạn trước."], ["查好目的地的天气。", "Xem trước thời tiết nơi đến."], ["早点儿出门，路上可能堵车。", "Ra khỏi nhà sớm, đường có thể tắc."], ["拿好登机牌，按顺序排队。", "Cầm sẵn thẻ lên máy bay, xếp hàng theo thứ tự."]],
  };
  const U = window.PCA_UNIT;
  /* the scroll: 5400 x 420, six places 900 wide, painted past both ends; b blue, g green, r red, o gold, w paper, k ink */
  const b = "#1d4e89", g = "#2f9e7a", r = "#c22f1c", o = "#efb73e", w = "#fffaf0", k = "#17263f", peaks = (list, c, t) => list.map(([x, h, s]) => `<path d="M${x - s} 372C${x - s * .55} ${372 - h * .35} ${x - s * .3} ${372 - h} ${x} ${372 - h}S${x + s * .5} ${372 - h * .4} ${x + s} 372z" fill="${c}"/><path d="M${x - s * .3} ${372 - h * .72}C${x - s * .2} ${372 - h * .95} ${x - s * .1} ${372 - h} ${x} ${372 - h}S${x + s * .22} ${372 - h * .86} ${x + s * .3} ${372 - h * .68}q${-s * .16} ${h * .1} ${-s * .3} 0t${-s * .3} ${-h * .04}z" fill="${t}"/>`).join("");
  const back = [], front = []; for (let i = -4; i < 28; i++) { back.push([i * 230 + (i * 71) % 90, 150 + (i * i * 37) % 120, 190]); front.push([i * 230 + 120 + (i * 53) % 80, 62 + (i * i * 29) % 60, 170]); }
  const pine = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0v-46" stroke="${k}" stroke-width="7"/><path d="M-38-36q38-34 76 0zM-28-60q28-30 56 0z" fill="${g}" stroke="${k}" stroke-width="5" stroke-linejoin="round"/></g>`;
  const st = `stroke="${k}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
  const spots = [
    `<g ${st}><path d="M-70 372v-46q0-44 66-62h470v108z" fill="${w}"/><path d="M-66 318q14-32 60-46h26v46z" fill="${b}"/>${[60, 130, 200, 270, 340, 410].map((x) => `<rect x="${x}" y="286" width="44" height="32" rx="5" fill="${b}"/>`).join("")}<path d="M-70 344h536" stroke="${r}" stroke-width="10"/></g>`,
    `<circle cx="150" cy="86" r="50" fill="${w}" stroke="${o}" stroke-width="7"/><path d="M-330 372q30-40 160-40h560q100 0 130 40z" fill="#8cc4dd"/><path d="M-120 354h110M40 350h90M300 356h110" stroke="${w}" stroke-width="7" stroke-linecap="round"/><g ${st}><path d="M220 334V122h84v212z" fill="${r}"/>${[0, 1, 2, 3].map((i) => `<path d="M${198 + i * 3} ${304 - i * 56}h${128 - i * 6}l-22-28h${-84 + i * 6}z" fill="${k}"/>`).join("")}<path d="M262 116V74" /><path d="M20 340q34 26 96 0z" fill="${o}"/><path d="M42 336q26-40 54 0z" fill="${w}"/></g>`,
    `<g ${st}><path d="M40 372V232h400v140z" fill="${w}"/><path d="M16 236q24-8 40-34h368q16 26 40 34z" fill="${k}"/><circle cx="180" cy="306" r="58" fill="#cfe8d8"/><path d="M180 372v-66" stroke="${g}"/><path d="M180 320q-30-10-34-34M180 334q28-8 32-32" stroke="${g}" fill="none"/><path d="M300 276h86v56h-86zM328 276v56M358 276v56M300 304h86" fill="#cfe8d8" stroke-width="5"/><path d="M-330 372q84-92 188 0h-34q-50-50-114 0z" fill="${w}"/></g>${pine(490, 372, 1.3)}`,
    `<g fill="${w}" stroke="${k}" stroke-width="5"><path d="M-300 196q-6-40 40-36 20-34 58-8 44-8 34 44zM260 250q-6-36 36-32 20-30 54-8 40-6 32 40z"/></g><g transform="translate(110 128) rotate(-12)" ${st}><path d="M-150 14q10-34 60-36h210q52 6 66 40-14 18-66 18H-90q-50 0-60-22z" fill="${w}"/><path d="M160-14l26-66h34l-14 78z" fill="${r}"/><path d="M-10 10l70 92h36l-26-92zM0-22l44-58h28l-14 58z" fill="${b}"/>${[-60, -30, 0, 30, 60, 90].map((x) => `<circle cx="${x}" cy="-4" r="5" fill="${k}"/>`).join("")}</g>`,
    `<g ${st}>${[0, 1, 2, 3, 4].map((i) => `<path d="M${120 + i * 13} ${330 - i * 48}v-42h${180 - i * 26}v42z" fill="#d9903f"/><path d="M${106 + i * 13} ${332 - i * 48}h${208 - i * 26}" stroke-width="10"/><path d="M210 ${330 - i * 48}v-18" stroke-width="12"/>`).join("")}<path d="M184 90l26-42 26 42z" fill="${r}"/><path d="M-330 372v-52h24v-18h34v18h30v-18h34v18h30v-18h34v18h30v70z" fill="#b9b3a4"/><path d="M60 372v-40h300v40z" fill="#b9b3a4"/></g>${pine(430, 372, 1.2)}`,
    `<g ${st}><path d="M120 372v-36h220v36z" fill="${w}"/><path d="M230 60q10 86 22 116 40 40 44 100v60H164v-60q4-60 44-100 12-30 22-116z" fill="${o}"/><path d="M182 262h96M172 296h116M204 200h52" stroke="${r}"/><path d="M134 336q2-60 16-92 14 32 16 92zM294 336q2-60 16-92 14 32 16 92z" fill="${o}"/><path d="M-200 372q18-100 6-190M430 372q-14-90 4-170" fill="none" stroke-width="12"/><path d="M-194 182q-60-34-96 14 52-10 96-14zM-194 182q50-44 96 4-50-8-96-4zM-194 182q-20-54-70-46 44 14 70 46zM434 202q-56-34-92 12 50-10 92-12zM434 202q48-42 92 4-48-8-92-4zM434 202q10-54 60-48-40 14-60 48z" fill="${g}"/></g><g fill="none" stroke="#5fb2d8" stroke-width="11" stroke-linecap="round"><path d="M-20 330q40-90 120-60M-10 350q60-50 120-20M20 290q10-50 50-66"/></g><g fill="#5fb2d8"><circle cx="84" cy="210" r="9"/><circle cx="116" cy="246" r="7"/><circle cx="124" cy="300" r="8"/></g>`];
  U.scroll = () => `<svg class="pan" viewBox="0 0 5400 420" aria-hidden="true">${peaks(back, b, "#5d8fc4")}${peaks(front, g, "#7ccBA2")}${spots.map((s, i) => `<g transform="translate(${i * 900 + 450} 0)">${s}</g>`).join("")}<path d="M-900 372H6300v60H-900z" fill="#d9a13a"/><path d="M-900 372H6300" stroke="${k}" stroke-width="6"/><path d="M-880 398H6300" stroke="${w}" stroke-width="7" stroke-dasharray="46 40"/></svg>`;
  /* the traveller: red coat, blue pack with a rolled scroll on top, a book in the hand */
  U.walker = '<svg class="wk" viewBox="0 0 120 190" aria-hidden="true"><g stroke="#17263f" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"><path class="lg a" d="M54 126v52h16" fill="none" stroke-width="14"/><path class="lg b" d="M66 126v52h16" fill="none" stroke-width="14"/><rect x="14" y="66" width="34" height="56" rx="10" fill="#1d4e89"/><rect x="6" y="50" width="46" height="18" rx="9" fill="#fffaf0"/><path d="M40 132V78q0-20 22-20t22 20v54z" fill="#c22f1c"/><path d="M66 82l22 18" stroke-width="13"/><path d="M80 84l28-6v32l-28 6z" fill="#fffaf0"/><circle cx="64" cy="34" r="21" fill="#f6cfa6"/><path d="M42 34c-2-34 44-36 46-8-16 2-30-2-34-8-2 8-6 14-12 16z" fill="#17263f"/></g><circle cx="74" cy="36" r="3.500" fill="#17263f"/></svg>';
  U.extraSay = ["中国太大了！", "谁说不是呢？", "累就累点儿吧！", "更是在脚下！", "读万卷书，行万里路！", "你想去哪儿？", ...[U.lest, U.fine].flatMap((l) => l.flatMap((x) => x.slice(0, 2))), ...U.places.map((x) => x[1]), ...U.tips.map((x) => x[0]), ...U.mean.map((x) => x[0]), ...U.lose.map((x) => x[0].replace("，……", "，")), ...U.lose.map((x) => x[1])];
})();
