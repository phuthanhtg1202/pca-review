/* HSK 4B Lesson 19, 他们都很棒. All content of the review page and the presentation. Source: 新HSK教程 4下, pages 98–110. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk4-lesson19-opera-mask", course: "HSK 4B", lesson: "Bài 19",
      title: "他们都很棒", titlePy: "tā men dōu hěn bàng", titleVi: "Họ đều rất giỏi",
      hero: "他们都很棒！", line: "Chọn một hũ màu. Mỗi người tô một nét lên mặt nạ.",
      about: "不是……就是, 看一页是一页, 把……了一遍, 把……了两天. Trang là một khuôn mặt kinh kịch khổng lồ: sáu người giỏi, mỗi người tô một mảng màu cho tới khi khuôn mặt hoàn thành. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#d81e5b", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: {"concept":"a stage-high Beijing opera face on rouge red, unpainted when the curtain opens","navigation":"a playbill strip, the act on stage is painted gold","signature":"six paint pots, each one is a person who does well; tap it and one part of the face is painted","fonts":["Rokkitt","LXGW WenKai GB","Andika"],"palette":["#d81e5b","#1f0a2c","#ffc233","#00a295","#fffaf0"]},
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "剧": "jù", "观": "guān", "众": "zhòng", "庆": "qìng", "章": "zhāng", "课文": "kè wén", "心": "xīn", "你们": "nǐ men", "再见": "zài jiàn", "王一飞": "Wáng Yī fēi", "王": "Wáng", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "马": "mǎ", "我": "wǒ", "放": "fàng", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "天": "tiān", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "请": "qǐng", "妈妈": "mā ma", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "想": "xiǎng", "十": "shí", "多少": "duō shao", "复习": "fù xí", "刘明": "Liú Míng", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "百": "bǎi", "本": "běn", "书": "shū", "三": "sān", "五": "wǔ", "六": "liù", "今天": "jīn tiān", "今": "jīn", "会": "huì", "新": "xīn", "真": "zhēn", "去": "qù", "些": "xiē", "非常": "fēi cháng", "怎么": "zěn me", "好的": "hǎo de", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "手": "shǒu", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "店": "diàn", "电": "diàn", "影": "yǐng", "前": "qián", "能": "néng", "胡医生": "Hú yī shēng", "不能": "bù néng", "作": "zuò", "那": "nà", "边": "biān", "售货员": "shòu huò yuán", "这些": "zhè xiē", "少": "shǎo", "怎么样": "zěn me yàng", "女": "nǚ", "分": "fēn", "一些": "yì xiē", "中": "zhōng", "我们": "wǒ men", "他": "tā", "还": "hái", "忙": "máng", "和": "hé", "呢": "ne", "做": "zuò", "它": "tā", "他们": "tā men", "里": "li", "后": "hòu", "上": "shàng", "到": "dào", "读": "dú", "唱": "chàng", "歌": "gē", "友": "yǒu", "朋": "péng", "知道": "zhī dào", "正在": "zhèng zài", "大学": "dà xué", "睡": "shuì", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "学生们": "xué shēng men", "觉": "jiào", "开": "kāi", "知": "zhī", "杨": "Yáng", "同乐": "Tóng lè", "日": "rì", "班": "bān", "下": "xià", "院": "yuàn", "外": "wài", "这里": "zhè lǐ", "了": "le", "雪": "xuě", "来": "lái", "回": "huí", "可": "kě", "以": "yǐ", "打": "dǎ", "家月": "Jiā yuè", "四": "sì", "月": "yuè", "服务员": "fú wù yuán", "给": "gěi", "陈": "Chén", "国": "guó", "很忙": "hěn máng", "有的": "yǒu de", "写": "xiě", "都": "dōu", "说话": "shuō huà", "话": "huà", "听": "tīng", "字": "zì", "小学": "xiǎo xué", "晚": "wǎn", "女儿": "nǚ ér", "同学们": "tóng xué men", "小时": "xiǎo shí", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "没关系": "méi guān xi", "名": "míng", "加": "jiā", "完": "wán", "谁": "shéi", "口": "kǒu", "分钟": "fēn zhōng", "事": "shì", "钟": "zhōng", "只": "zhī", "第": "dì", "第一": "dì yī", "好听": "hǎo tīng", "游": "yóu", "间": "jiān", "介": "jiè", "思": "si", "就": "jiù", "次": "cì", "有时": "yǒu shí", "懂": "dǒng", "是谁": "shì shéi", "过": "guò", "教": "jiào", "但": "dàn", "啊": "a", "起": "qǐ", "样": "yàng", "回来": "huí lái", "拿": "ná", "看过": "kàn guo", "更": "gèng", "礼": "lǐ", "刘爷爷": "Liú yé ye", "爸": "bà", "地": "de", "球": "qiú", "得": "de", "比": "bǐ", "但是": "dàn shì", "路": "lù", "门": "mén", "词": "cí", "题": "tí", "考": "kǎo", "笑": "xiào", "这次": "zhè cì", "做好": "zuò hǎo", "身": "shēn", "别": "bié", "息": "xi", "从": "cóng", "运动": "yùn dòng", "近": "jìn", "头": "tóu", "动": "dòng", "着": "zhe", "慢": "màn", "最": "zuì", "最好": "zuì hǎo", "儿": "ér", "出": "chū", "等": "děng", "乐": "lè", "记": "jì", "正": "zhèng", "从小": "cóng xiǎo", "多了": "duō le", "写得": "xiě de", "唱得": "chàng de", "慢慢": "màn màn", "看书": "kàn shū", "网": "wǎng", "漂": "piào", "夫": "fu", "它的": "tā de", "小李": "Xiǎo Lǐ", "房": "fáng", "孩": "hái", "跳": "tiào", "舞": "wǔ", "起来": "qǐ lái", "位": "wèi", "像": "xiàng", "票": "piào", "忘": "wàng", "张": "zhāng", "几次": "jǐ cì", "对了": "duì le", "北京大学": "Běi jīng Dà xué", "出来": "chū lái", "祝": "zhù", "发": "fā", "周": "zhōu", "子": "zi", "一雪": "Yī xuě", "努": "nǔ", "方": "fāng", "又": "yòu", "先": "xiān", "以前": "yǐ qián", "越": "yuè", "游戏": "yóu xì", "什": "shén", "么": "me", "刘": "Liú", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "常": "cháng", "成": "chéng", "认": "rèn", "到了": "dào le", "练": "liàn", "片": "piàn", "把": "bǎ", "收": "shōu", "不懂": "bù dǒng", "比赛中": "bǐ sài zhōng", "懂了": "dǒng le", "作业": "zuò yè", "遍": "biàn", "难": "nán", "差": "chà", "页": "yè", "讲": "jiǎng", "假": "jià", "行": "xíng", "用": "yòng", "下周": "xià zhōu", "才": "cái", "自": "zì", "海": "hǎi", "铁": "tiě", "急": "jí", "决": "jué", "声": "shēng", "现": "xiàn", "喜": "xǐ", "欢": "huān", "司": "sī", "期": "qī", "查": "chá", "为": "wèi", "或者": "huò zhě", "同事": "tóng shì", "生活": "shēng huó", "或": "huò", "关": "guān", "亮": "liàng", "下了": "xià le", "在家": "zài jiā", "体": "tǐ", "不多": "bù duō", "图": "tú", "参": "cān", "界": "jiè", "的话": "de huà", "一点": "yì diǎn", "邻居": "lín jū", "地图": "dì tú", "然": "rán", "信": "xìn", "表": "biǎo", "视": "shì", "相": "xiàng", "安": "ān", "必": "bì", "极": "jí", "紧": "jǐn", "目": "mù", "极了": "jí le", "节": "jié", "解": "jiě", "座": "zuò", "一点儿一点儿": "yì diǎn r yì diǎn r", "关系": "guān xì", "员": "yuán", "全": "quán", "继": "jì", "意": "yì", "留": "liú", "活": "huó", "向": "xiàng", "到家": "dào jiā", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "收到": "shōu dào", "越看": "yuè kàn", "只是": "zhǐ shì", "程": "chéng", "专": "zhuān", "究": "jiū", "油": "yóu", "研究": "yán jiū", "功": "gōng", "直": "zhí", "于": "yú", "感": "gǎn", "提": "tí", "笑着": "xiào zhe", "护士": "hù shi", "者": "zhě", "棒": "bàng", "物": "wù", "道": "dào", "美": "měi", "馆": "guǎn", "象": "xiàng", "待": "dāi", "公": "gōng", "剧院": "jù yuàn", "已": "yǐ", "成了": "chéng le", "理": "lǐ", "获": "huò", "部": "bù", "整": "zhěng", "定": "dìng", "约": "yuē", "不好": "bù hǎo", "鼓": "gǔ", "还来": "hái lái", "演": "yǎn", "看了": "kàn le", "转": "zhuǎn", "订": "dìng", "不像": "bú xiàng", "写完": "xiě wán", "芳": "fāng", "念": "niàn",
      "话剧": "huà jù", "排": "pái", "艺术": "yì shù", "内心": "nèi xīn", "自信": "zì xìn", "少年": "shào nián", "歌手": "gē shǒu", "歌声": "gē shēng", "度假": "dù jià", "演员": "yǎn yuán", "演唱": "yǎn chàng", "留下": "liú xia", "青年": "qīng nián", "观众": "guān zhòng", "功课": "gōng kè", "转发": "zhuǎn fā", "入口": "rù kǒu", "入": "rù", "指": "zhǐ", "功夫": "gōng fu", "获奖": "huò jiǎng", "奖": "jiǎng", "期待": "qī dài", "鼓掌": "gǔ zhǎng", "邀请": "yāo qǐng", "庆祝": "qìng zhù", "点头": "diǎn tóu", "作品": "zuò pǐn", "作者": "zuò zhě", "世纪": "shì jì", "读者": "dú zhě", "作家": "zuò jiā", "版": "bǎn", "文章": "wén zhāng", "全部": "quán bù", "整理": "zhěng lǐ", "文字": "wén zì", "图片": "tú piàn", "报考": "bào kǎo", "文学": "wén xué", "他们都很棒": "tā men dōu hěn bàng", "都很棒": "dōu hěn bàng", "王一雪": "Wáng Yì xuě", "刘小雪": "Liú Xiǎo xuě", "小雪": "Xiǎo xuě", "小文": "Xiǎo wén", "杨同乐": "Yáng Tóng lè", "李文": "Lǐ Wén", "安妮": "Ān nī", "陈天中": "Chén Tiān zhōng", "天中": "Tiān zhōng", "白家月": "Bái Jiā yuè", "小语": "Xiǎo yǔ", "梅兰芳": "Méi Lán fāng", "京剧": "Jīng jù", "国家大剧院": "Guó jiā Dà jù yuàn", "大剧院": "Dà jù yuàn", "马可·波罗": "Mǎ kě Bō luó", "马可": "Mǎ kě", "波罗": "Bō luó", "游记": "Yóu jì", "意大利": "Yì dà lì", "东方旅行日记": "Dōng fāng Lǚ xíng Rì jì", "东方": "Dōng fāng", "排好了": "pái hǎo le", "排话剧": "pái huà jù", "差不多": "chà bu duō", "周五": "zhōu wǔ", "周六": "zhōu liù", "下周六": "xià zhōu liù", "下午": "xià wǔ", "还是": "hái shi", "有些": "yǒu xiē", "紧张": "jǐn zhāng", "有时候": "yǒu shí hou", "不是": "bú shì", "就是": "jiù shì", "忘词": "wàng cí", "忘记": "wàng jì", "动作": "dòng zuò", "做动作": "zuò dòng zuò", "没事": "méi shì", "相信": "xiāng xìn", "一定": "yí dìng", "可以": "kě yǐ", "放松些": "fàng sōng xiē", "放松": "fàng sōng", "再自信些": "zài zì xìn xiē", "同学": "tóng xué", "美极了": "měi jí le", "好听极了": "hǎo tīng jí le", "不知道": "bù zhī dào", "像不像": "xiàng bu xiàng", "没问题": "méi wèn tí", "努力": "nǔ lì", "自己": "zì jǐ", "演出": "yǎn chū", "加油": "jiā yóu", "你爸": "nǐ bà", "谢谢": "xiè xie", "周末": "zhōu mò", "的时候": "de shí hou", "时候": "shí hou", "出去": "chū qù", "最近": "zuì jìn", "外地": "wài dì", "出差": "chū chāi", "公司": "gōng sī", "加班": "jiā bān", "请大家": "qǐng dà jiā", "大家": "dà jiā", "小时候": "xiǎo shí hou", "加拿大": "Jiā ná dà", "宾馆": "bīn guǎn", "电视上": "diàn shì shang", "电视": "diàn shì", "看过一次": "kàn guo yí cì", "一次": "yí cì", "演的": "yǎn de", "非常棒": "fēi cháng bàng", "演唱得": "yǎn chàng de", "给我": "gěi wǒ", "印象": "yìn xiàng", "特别": "tè bié", "深": "shēn", "先生": "xiān sheng", "中国": "Zhōng guó", "著名": "zhù míng", "艺术家": "yì shù jiā", "艺术节": "yì shù jié", "咱们": "zán men", "也特别多": "yě tè bié duō", "能不能": "néng bu néng", "看懂": "kàn dǒng", "看不懂": "kàn bu dǒng", "做做": "zuò zuo", "提前": "tí qián", "了解下": "liǎo jiě xià", "了解": "liǎo jiě", "一点儿": "yì diǎn r", "网上": "wǎng shang", "资料": "zī liào", "查完": "chá wán", "那我就": "nà wǒ jiù", "订票": "dìng piào", "到时候": "dào shí hou", "虽然": "suī rán", "这本": "zhè běn", "一本": "yì běn", "厚": "hòu", "一页": "yí yè", "最后": "zuì hòu", "看完": "kàn wán", "能看完": "néng kàn wán", "多吃": "duō chī", "身体": "shēn tǐ", "才能": "cái néng", "好起来": "hǎo qǐ lái", "精彩": "jīng cǎi", "晚上": "wǎn shang", "等四人": "děng sì rén", "来到": "lái dào", "观看": "guān kàn", "入座": "rù zuò", "节目表": "jié mù biǎo", "节目": "jié mù", "指着": "zhǐ zhe", "专业": "zhuān yè", "很深": "hěn shēn", "比赛": "bǐ sài", "获过": "huò guo", "国家": "guó jiā", "国际": "guó jì", "大奖": "dà jiǎng", "这场": "zhè chǎng", "开始": "kāi shǐ", "看到": "kàn dào", "很难": "hěn nán", "做得": "zuò de", "不断": "bú duàn", "因为": "yīn wèi", "故事": "gù shi", "一遍": "yí biàn", "几遍": "jǐ biàn", "两遍": "liǎng biàn", "三遍": "sān biàn", "五遍": "wǔ biàn", "几百遍": "jǐ bǎi biàn", "几百次": "jǐ bǎi cì", "好几次": "hǎo jǐ cì", "所以": "suǒ yǐ", "都看懂了": "dōu kàn dǒng le", "结束": "jié shù", "一起": "yì qǐ", "成功": "chéng gōng", "回来的路上": "huí lái de lù shang", "路上": "lù shang", "激动": "jī dòng", "觉得": "jué de", "有意思": "yǒu yì si", "演得": "yǎn de", "是啊": "shì a", "以后": "yǐ hòu", "还来看": "hái lái kàn", "终于": "zhōng yú", "做对了": "zuò duì le", "越看越喜欢": "yuè kàn yuè xǐ huan", "喜欢": "xǐ huan", "旅行家": "lǚ xíng jiā", "旅行": "lǚ xíng", "年": "nián", "家人": "jiā rén", "大约": "dà yuē", "生活了": "shēng huó le", "完成": "wán chéng", "一部": "yí bù", "这部": "zhè bù", "那部": "nà bù", "影响": "yǐng xiǎng", "很大": "hěn dà", "世界": "shì jiè", "介绍": "jiè shào", "作为": "zuò wéi", "成为": "chéng wéi", "看看": "kàn kan", "发现": "fā xiàn", "现在": "xiàn zài", "已有": "yǐ yǒu", "不同": "bù tóng", "前两天": "qián liǎng tiān", "两天": "liǎng tiān", "书店": "shū diàn", "中文版": "Zhōng wén bǎn", "中文": "Zhōng wén", "马上": "mǎ shàng", "到家后": "dào jiā hòu", "决定": "jué dìng", "日记": "rì jì", "等全部": "děng quán bù", "整理出来": "zhěng lǐ chū lái", "文字加图片": "wén zì jiā tú piàn", "再次": "zài cì", "同时": "tóng shí", "继续": "jì xù", "学习": "xué xí", "文化": "wén huà", "语言": "yǔ yán", "研究生": "yán jiū shēng", "问题": "wèn tí", "又讲了": "yòu jiǎng le", "十分钟": "shí fēn zhōng", "一小时": "yì xiǎo shí", "一个月": "yí ge yuè", "一天": "yì tiān", "一整天": "yì zhěng tiān", "参加": "cān jiā", "今年": "jīn nián", "表演": "biǎo yǎn", "感动": "gǎn dòng", "放假": "fàng jià", "全家": "quán jiā", "哪儿": "nǎ r", "理解": "lǐ jiě", "意思": "yì si", "一位": "yí wèi", "这位": "zhè wèi", "歌曲": "gē qǔ", "很多": "hěn duō", "新年": "xīn nián", "一个": "yí ge", "两个": "liǎng ge", "这个": "zhè ge", "厚厚": "hòu hòu", "篇": "piān", "一篇": "yì piān", "一首": "yì shǒu", "这篇": "zhè piān", "差不多了": "chà bu duō le", "电影": "diàn yǐng", "词典": "cí diǎn", "别着急": "bié zháo jí", "着急": "zháo jí", "可能": "kě néng", "写不完": "xiě bu wán", "运动员": "yùn dòng yuán", "打球": "dǎ qiú", "睡觉": "shuì jiào", "跳舞": "tiào wǔ", "唱歌": "chàng gē", "漂亮": "piào liang", "舞台": "wǔ tái", "门口": "mén kǒu", "地铁": "dì tiě", "学生": "xué sheng", "孩子": "hái zi", "孩子们": "hái zi men", "北京": "Běi jīng", "海边": "hǎi biān", "生日": "shēng rì", "东西": "dōng xi", "房间": "fáng jiān", "机会": "jī huì", "礼物": "lǐ wù", "朋友": "péng you", "告诉": "gào su", "消息": "xiāo xi", "想成为": "xiǎng chéng wéi", "小说": "xiǎo shuō", "第一次": "dì yī cì", "老师": "lǎo shī", "认真": "rèn zhēn", "讲得": "jiǎng de", "笑了": "xiào le", "说不好": "shuō bu hǎo", "忘了": "wàng le", "那里": "nà lǐ", "不必": "bú bì", "不会": "bú huì", "不用": "bú yòng", "一直": "yì zhí",
    },

    cast: {
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
      xiaoxue: { zh: "刘小雪", vi: "Lưu Tiểu Tuyết", image: "../_cast/assets/img/face-xiaoxue.webp", voice: "zh-CN-XiaoyiNeural" },
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
      anni: { zh: "安妮", vi: "Annie", image: "../_cast/assets/img/face-anni.webp", voice: "zh-CN-XiaoxiaoNeural" },
      tian: { zh: "陈天中", vi: "Trần Thiên Trung", image: "../_cast/assets/img/face-tian.webp", voice: "zh-CN-YunjianNeural" },
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      xiaoyu: { zh: "小语", vi: "Tiểu Ngữ", image: "../_cast/assets/img/face-xiaoyu.webp", voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "排话剧", tone: "pái huà jù", title: "Tối trước ngày diễn", say: "有时候不是忘词，就是忘记做动作。", map: "排话剧", app: "Tập kịch",
        place: "Buổi tối ở nhà. Vương Nhất Tuyết và con gái Tiểu Tuyết nói về vở kịch ở lễ hội nghệ thuật của trường.", image: img("scene-1"), book: "Sách trang 99 đến 101",
        dialogue: [
          ["yixue","小雪，你们的话剧排好了吗？","Tiểu Tuyết, vở kịch của các con tập xong chưa?"],
          ["xiaoxue","差不多了，妈妈。艺术节周五下午开始，我内心还是有些紧张，有时候不是忘词，就是忘记做动作。","Gần xong rồi mẹ ạ. Chiều thứ Sáu lễ hội nghệ thuật bắt đầu, trong lòng con vẫn hơi hồi hộp, có lúc không quên lời thì cũng quên động tác."],
          ["yixue","没事，妈妈相信你一定可以。放松些，再自信些！","Không sao, mẹ tin con nhất định làm được. Thả lỏng một chút, tự tin thêm một chút!"],
          ["xiaoxue","好的，我同学演少年歌手，他的歌声美极了。我演他的妈妈，不知道像不像呢。","Dạ, bạn con đóng vai ca sĩ thiếu niên, giọng hát của bạn ấy hay tuyệt. Con đóng vai mẹ bạn ấy, không biết có giống không."],
          ["yixue","没问题的，努力做最好的自己就好。演出时，我和你爸都去给你加油。","Không vấn đề gì đâu, cố làm tốt nhất phần mình là được. Lúc diễn, bố mẹ đều đến cổ vũ con."],
          ["xiaoxue","好的，谢谢妈妈！","Dạ, con cảm ơn mẹ!"],
        ],
        words: [
          { zh: "话剧", py: "huàjù", pos: "danh từ", vi: "kịch nói", en: "stage play", hv: "thoại kịch", image: img("w-huaju"), ex: [["这部话剧很精彩。", "Vở kịch này rất hay."]] },
          { zh: "排", py: "pái", pos: "động từ", vi: "tập dượt, dựng", en: "rehearse", hv: "bài", image: img("w-pai"), ex: [["我们排了一个新节目。", "Chúng tôi tập một tiết mục mới."]] },
          { zh: "艺术", py: "yìshù", pos: "danh từ", vi: "nghệ thuật", en: "art", hv: "nghệ thuật", image: img("w-yishu"), ex: [["她从小学习艺术。", "Cô ấy học nghệ thuật từ nhỏ."]] },
          { zh: "内心", py: "nèixīn", pos: "danh từ", vi: "nội tâm, trong lòng", en: "heart, inner being", hv: "nội tâm", image: img("w-neixin"), ex: [["他内心很紧张。", "Trong lòng anh ấy rất hồi hộp."]] },
          { zh: "自信", py: "zìxìn", pos: "danh từ, tính từ", vi: "tự tin", en: "confidence; confident", hv: "tự tín", image: img("w-zixin"), ex: [["你要自信一些。", "Bạn phải tự tin hơn một chút."]] },
          { zh: "少年", py: "shàonián", pos: "danh từ", vi: "thiếu niên", en: "juvenile", hv: "thiếu niên", image: img("w-shaonian"), ex: [["这位少年会跳舞。", "Thiếu niên này biết nhảy."]] },
          { zh: "歌手", py: "gēshǒu", pos: "danh từ", vi: "ca sĩ", en: "singer", hv: "ca thủ", image: img("w-geshou"), ex: [["她想成为歌手。", "Cô ấy muốn trở thành ca sĩ."]] },
          { zh: "歌声", py: "gēshēng", pos: "danh từ", vi: "tiếng hát", en: "singing voice", hv: "ca thanh", image: img("w-gesheng"), ex: [["他的歌声美极了。", "Tiếng hát của anh ấy hay tuyệt."]] },
        ],
        grammar: [
          { title: "不是……，就是……: không … thì …", formula: ["ai","不是 A","，就是 B"], image: img("w-huaju"),
            vi: "Chỉ có hai khả năng, không cái này thì cái kia.",
            arrows: [
              { from: "我有时候忘词，有时候忘记做动作。", to: "有时候不是忘词，就是忘记做动作。", why: "Luôn rơi vào một trong hai." },
              { from: "周末小文在家看书或者出去看演出。", to: "周末的时候，小文不是在家看书，就是出去看演出。", why: "Cuối tuần chỉ có hai việc ấy." },
              { from: "他不是去外地出差，也是在公司加班。", to: "他不是去外地出差，就是在公司加班。", why: "不是 đi với 就是, không đi với 也是.", fix: true },
            ],
            ex: [["杨同乐最近很忙，不是去外地出差，就是在公司加班。","Dạo này Dương Đồng Lạc rất bận, không đi công tác xa thì cũng tăng ca ở công ty."]],
          },
        ],
        chain: { frame: "他周末不是___，就是睡觉。", vi: "Cuối tuần anh ấy không … thì cũng ngủ.", title: "Cuối tuần làm gì?", items: [["看书","Cuối tuần anh ấy không đọc sách thì cũng ngủ."],["打球","Cuối tuần anh ấy không chơi bóng thì cũng ngủ."],["看演出","Cuối tuần anh ấy không đi xem diễn thì cũng ngủ."]] },
        strokes: ["剧","歌"],
      },
      {
        id: "2", time: "课文 2", zh: "看京剧", tone: "kàn Jīng jù", title: "Rủ nhau xem kinh kịch", say: "咱们先做做功课，能懂一点儿是一点儿。", map: "看京剧", app: "Xem kinh kịch",
        place: "Thứ Bảy, bốn người gọi video. 梅兰芳 (Mai Lan Phương): nghệ sĩ kinh kịch nổi tiếng. 国家大剧院: Nhà hát lớn Quốc gia ở Bắc Kinh.", image: img("scene-2"), book: "Sách trang 102 đến 104",
        dialogue: [
          ["liwen","下周六晚上，我请大家去国家大剧院看京剧，怎么样？","Tối thứ Bảy tuần sau tôi mời mọi người đến Nhà hát lớn Quốc gia xem kinh kịch, được không?"],
          ["anni","好啊。我小时候在加拿大度假时，在宾馆的电视上看过一次，是梅兰芳等演员演的，演员们都非常棒，他们演唱得好听极了，给我留下的印象特别深。","Hay quá. Hồi nhỏ đi nghỉ ở Canada, mình từng xem một lần trên ti vi khách sạn, do Mai Lan Phương và các diễn viên khác diễn. Diễn viên ai cũng giỏi, hát hay tuyệt, để lại cho mình ấn tượng rất sâu."],
          ["liwen","梅兰芳先生是中国著名京剧艺术家。咱们要看的这个京剧是青年演员们演的，要去看的观众也特别多。","Ông Mai Lan Phương là nghệ sĩ kinh kịch nổi tiếng của Trung Quốc. Vở mình sắp xem do các diễn viên trẻ diễn, khán giả muốn đi xem cũng rất đông."],
          ["tian","不知道我们能不能看懂。","Không biết bọn mình xem có hiểu không."],
          ["jiayue","咱们先做做功课，提前了解下，能懂一点儿是一点儿。","Mình chuẩn bị trước đi, tìm hiểu sớm một chút, hiểu được chút nào hay chút ấy."],
          ["tian","对，我先去网上查资料，查完后也转发给你们。","Đúng, mình lên mạng tìm tài liệu trước, tìm xong sẽ gửi cho các bạn."],
          ["anni","谢谢天中！","Cảm ơn Thiên Trung!"],
          ["liwen","那我就在网上订票了，到时候咱们在大剧院入口见。","Vậy tôi đặt vé trên mạng nhé, hôm đó mình gặp nhau ở lối vào nhà hát."],
        ],
        words: [
          { zh: "度假", py: "dùjià", pos: "động từ", vi: "đi nghỉ", en: "go on vacation", hv: "độ giả", image: img("w-dujia"), ex: [["他们去海边度假了。", "Họ đi biển nghỉ rồi."]] },
          { zh: "演员", py: "yǎnyuán", pos: "danh từ", vi: "diễn viên", en: "actor; actress", hv: "diễn viên", image: img("w-yanyuan"), ex: [["这位演员非常棒。", "Diễn viên này rất giỏi."]] },
          { zh: "演唱", py: "yǎnchàng", pos: "động từ", vi: "biểu diễn (hát)", en: "sing in a performance", hv: "diễn xướng", image: img("w-yanchang"), ex: [["她在舞台上演唱了一首歌。", "Cô ấy hát một bài trên sân khấu."]] },
          { zh: "留下", py: "liúxia", pos: "động từ", vi: "để lại", en: "leave behind", hv: "lưu hạ", image: img("w-liuxia"), ex: [["这里给我留下了很深的印象。", "Nơi này để lại cho tôi ấn tượng rất sâu."]] },
          { zh: "青年", py: "qīngnián", pos: "danh từ", vi: "thanh niên", en: "youth", hv: "thanh niên", image: img("w-qingnian"), ex: [["他是一位青年作家。", "Anh ấy là một nhà văn trẻ."]] },
          { zh: "观众", py: "guānzhòng", pos: "danh từ", vi: "khán giả", en: "audience", hv: "quan chúng", image: img("w-guanzhong"), ex: [["观众都笑了。", "Khán giả đều cười."]] },
          { zh: "功课", py: "gōngkè", pos: "danh từ", vi: "bài vở; việc chuẩn bị trước", en: "homework; preparation", hv: "công khoá", image: img("w-gongke"), ex: [["旅行前要做好功课。", "Trước khi đi chơi phải tìm hiểu kỹ."]] },
          { zh: "转发", py: "zhuǎnfā", pos: "động từ", vi: "chuyển tiếp", en: "forward", hv: "chuyển phát", image: img("w-zhuanfa"), ex: [["请把资料转发给我。", "Xin chuyển tiếp tài liệu cho tôi."]] },
          { zh: "入口", py: "rùkǒu", pos: "danh từ", vi: "lối vào", en: "entrance", hv: "nhập khẩu", image: img("w-rukou"), ex: [["我们在入口见。", "Mình gặp nhau ở lối vào."]] },
        ],
        grammar: [
          { title: "Động từ + 一× 是 一×: được chút nào hay chút ấy", formula: ["(能) động từ","一 + lượng từ","是","一 + lượng từ"], image: img("w-gongke"),
            vi: "Không đòi phải làm hết. Làm được bao nhiêu tốt bấy nhiêu.",
            arrows: [
              { from: "能懂多少就懂多少。", to: "能懂一点儿是一点儿。", why: "Hiểu chút nào hay chút ấy." },
              { from: "书很厚，我慢慢看。", to: "书很厚，看一页是一页，最后一定能看完。", why: "Đọc trang nào xong trang ấy." },
              { from: "你能多吃一点儿是多吃。", to: "你能多吃一点儿是一点儿。", why: "Sau 是 nhắc lại đúng phần 一×.", fix: true },
            ],
            ex: [["咱们先做做功课，能懂一点儿是一点儿。","Mình tìm hiểu trước đi, hiểu được chút nào hay chút ấy."]],
          },
        ],
        strokes: ["观","众"],
      },
      {
        id: "3", time: "课文 3", zh: "精彩的演出", tone: "jīng cǎi de yǎn chū", title: "Đêm diễn tuyệt vời", say: "他们提前把故事了解了一遍，所以差不多都看懂了。", map: "精彩的演出", app: "Đêm diễn",
        place: "Bài đọc kể buổi tối ở Nhà hát lớn Quốc gia.", image: img("scene-3"), book: "Sách trang 104 và 105", letter: "bài đọc",
        dialogue: [
          ["xiaoyu","周六晚上，李文等四人来到国家大剧院观看京剧演出。","Tối thứ Bảy, bốn người gồm Lý Văn và các bạn đến Nhà hát lớn Quốc gia xem kinh kịch."],
          ["xiaoyu","入座后，李文指着节目表说：“这些演员很专业，功夫很深，在京剧比赛中获过很多奖，有的还是国家、国际大奖。我特别期待这场演出。”","Ngồi vào chỗ rồi, Lý Văn chỉ vào bảng tiết mục và nói: “Các diễn viên này rất chuyên nghiệp, tay nghề rất sâu, từng được nhiều giải ở các cuộc thi kinh kịch, có giải còn là giải lớn quốc gia, quốc tế. Tôi rất mong buổi diễn này.”"],
          ["xiaoyu","演出开始后，他们看到演员们做的动作很难，但是做得都特别好，观众们不断鼓掌。","Buổi diễn bắt đầu, họ thấy các động tác của diễn viên rất khó nhưng ai cũng làm rất đẹp, khán giả vỗ tay không ngớt."],
          ["xiaoyu","因为李文他们提前把故事了解了一遍，所以差不多都看懂了。演出结束后，演员们邀请观众和他们一起庆祝演出成功。","Vì nhóm Lý Văn đã tìm hiểu trước câu chuyện một lượt nên gần như hiểu hết. Diễn xong, các diễn viên mời khán giả cùng ăn mừng buổi diễn thành công."],
          ["xiaoyu","回来的路上，大家特别激动，觉得京剧很有意思，演员演得很精彩。李文点头说：“是啊，以后咱们还来看。”","Trên đường về, ai cũng rất phấn khích, thấy kinh kịch thú vị, diễn viên diễn hay. Lý Văn gật đầu nói: “Đúng thế, sau này mình lại đến xem.”"],
        ],
        words: [
          { zh: "入", py: "rù", pos: "động từ", vi: "vào", en: "enter", hv: "nhập", image: img("w-ru"), ex: [["请大家入座。", "Mời mọi người vào chỗ ngồi."]] },
          { zh: "指", py: "zhǐ", pos: "động từ", vi: "chỉ", en: "point at", hv: "chỉ", image: img("w-zhi"), ex: [["他指着地图说话。", "Anh ấy chỉ vào bản đồ mà nói."]] },
          { zh: "功夫", py: "gōngfu", pos: "danh từ", vi: "công phu, tay nghề", en: "skill; kung fu", hv: "công phu", image: img("w-gongfu"), ex: [["这位演员功夫很深。", "Diễn viên này tay nghề rất sâu."]] },
          { zh: "获奖", py: "huòjiǎng", pos: "động từ", vi: "đoạt giải", en: "win an award", hv: "hoạch tưởng", image: img("w-huojiang"), ex: [["她的作品获奖了。", "Tác phẩm của cô ấy đoạt giải rồi."]] },
          { zh: "奖", py: "jiǎng", pos: "danh từ", vi: "giải thưởng", en: "award, prize", hv: "tưởng", image: img("w-jiang"), ex: [["他获过很多奖。", "Anh ấy từng được nhiều giải."]] },
          { zh: "期待", py: "qīdài", pos: "động từ", vi: "mong đợi", en: "look forward to", hv: "kỳ đãi", image: img("w-qidai"), ex: [["我很期待这场演出。", "Tôi rất mong buổi diễn này."]] },
          { zh: "鼓掌", py: "gǔzhǎng", pos: "động từ", vi: "vỗ tay", en: "applaud", hv: "cổ chưởng", image: img("w-guzhang"), ex: [["大家一起为她鼓掌。", "Mọi người cùng vỗ tay cho cô ấy."]] },
          { zh: "邀请", py: "yāoqǐng", pos: "động từ", vi: "mời", en: "invite", hv: "yêu thỉnh", image: img("w-yaoqing"), ex: [["他邀请我去看话剧。", "Anh ấy mời tôi đi xem kịch."]] },
          { zh: "庆祝", py: "qìngzhù", pos: "động từ", vi: "ăn mừng", en: "celebrate", hv: "khánh chúc", image: img("w-qingzhu"), ex: [["我们一起庆祝新年。", "Chúng tôi cùng mừng năm mới."]] },
          { zh: "点头", py: "diǎntóu", pos: "động từ", vi: "gật đầu", en: "nod", hv: "điểm đầu", image: img("w-diantou"), ex: [["老师笑着点头。", "Cô giáo cười gật đầu."]] },
        ],
        grammar: [
          { title: "把 + đồ vật + động từ + số lần", formula: ["ai","把 + đồ vật","động từ + 了","số lần"], image: img("w-gongfu"),
            vi: "Nói rõ đã làm việc đó với đồ vật ấy mấy lần.",
            arrows: [
              { from: "他们提前了解了一遍故事。", to: "他们提前把故事了解了一遍。", why: "Đồ vật lên trước, số lần xuống cuối." },
              { from: "她做了好几次这个动作。", to: "她把这个动作做了好几次，最后终于做对了。", why: "Làm đi làm lại mấy lần." },
              { from: "我把这本书几遍看了。", to: "我把这本书看了几遍。", why: "Số lần đứng sau động từ.", fix: true },
            ],
            ex: [["我又把这本书看了几遍，越看越喜欢。","Tôi lại đọc cuốn sách này mấy lượt nữa, càng đọc càng thích."]],
          },
        ],
        strokes: ["奖","庆"],
      },
      {
        id: "4", time: "课文 4", zh: "家月的日记", tone: "Jiā yuè de rì jì", title: "Từ người đọc thành người viết", say: "到家后，我又把这本书看了两天。", map: "家月的日记", app: "Nhật ký",
        place: "Nhật ký của Bạch Gia Nguyệt. 马可·波罗 (Marco Polo): nhà du hành người Ý thế kỷ 13.", image: img("scene-4"), book: "Sách trang 106 đến 110", letter: "nhật ký",
        dialogue: [
          ["jiayue","马可·波罗是意大利旅行家，在1275年和家人来到中国，在中国大约生活了17年，最后完成了一部作品——《马可·波罗游记》。","Marco Polo là nhà du hành người Ý, năm 1275 cùng người nhà đến Trung Quốc, sống ở đó khoảng 17 năm, cuối cùng hoàn thành một tác phẩm là “Marco Polo du ký”."],
          ["jiayue","在这部影响很大的作品中，作者向世界介绍了13世纪时的中国。作为读者，读完这部作品后，我也很想成为作家，更想来中国看看。","Trong tác phẩm có ảnh hưởng lớn này, tác giả giới thiệu với thế giới Trung Quốc thế kỷ 13. Là độc giả, đọc xong mình cũng rất muốn thành nhà văn, lại càng muốn đến Trung Quốc xem sao."],
          ["jiayue","来到中国后，我发现现在的中国和书里的中国已有很大不同。前两天，我去书店看到了中文版的《马可·波罗游记》，马上买了一本，到家后又把这本书看了两天。","Đến Trung Quốc rồi mình thấy Trung Quốc bây giờ đã khác nhiều so với trong sách. Mấy hôm trước ra hiệu sách thấy bản tiếng Trung của “Marco Polo du ký”, mình mua ngay một cuốn, về nhà lại đọc nó suốt hai ngày."],
          ["jiayue","看完后，我决定把自己来中国后写的文章、日记等全部整理出来，完成一部文字加图片的作品——《东方旅行日记》，再次把中国介绍给世界。","Đọc xong, mình quyết định sắp xếp lại toàn bộ bài viết, nhật ký từ khi sang Trung Quốc, làm một tác phẩm có cả chữ lẫn hình là “Nhật ký du lịch phương Đông”, một lần nữa giới thiệu Trung Quốc với thế giới."],
          ["jiayue","同时我也想继续学习中文和中国文化，报考中国语言文学专业的研究生。","Đồng thời mình cũng muốn học tiếp tiếng Trung và văn hoá Trung Quốc, đăng ký thi cao học ngành Ngôn ngữ và Văn học Trung Quốc."],
        ],
        words: [
          { zh: "作品", py: "zuòpǐn", pos: "danh từ", vi: "tác phẩm", en: "works", hv: "tác phẩm", image: img("w-zuopin"), ex: [["这是她的新作品。", "Đây là tác phẩm mới của cô ấy."]] },
          { zh: "作者", py: "zuòzhě", pos: "danh từ", vi: "tác giả", en: "author", hv: "tác giả", image: img("w-zuozhe"), ex: [["这篇文章的作者是谁？", "Tác giả bài này là ai?"]] },
          { zh: "世纪", py: "shìjì", pos: "danh từ", vi: "thế kỷ", en: "century", hv: "thế kỷ", image: img("w-shiji"), ex: [["现在是21世纪。", "Bây giờ là thế kỷ 21."]] },
          { zh: "读者", py: "dúzhě", pos: "danh từ", vi: "độc giả", en: "reader", hv: "độc giả", image: img("w-duzhe"), ex: [["读者都喜欢这部小说。", "Độc giả đều thích cuốn tiểu thuyết này."]] },
          { zh: "作家", py: "zuòjiā", pos: "danh từ", vi: "nhà văn", en: "writer", hv: "tác gia", image: img("w-zuojia"), ex: [["她想成为作家。", "Cô ấy muốn trở thành nhà văn."]] },
          { zh: "版", py: "bǎn", pos: "danh từ", vi: "bản, ấn bản", en: "edition", hv: "bản", image: img("w-ban"), ex: [["我买了一本中文版。", "Tôi mua một cuốn bản tiếng Trung."]] },
          { zh: "文章", py: "wénzhāng", pos: "danh từ", vi: "bài viết", en: "essay, article", hv: "văn chương", image: img("w-wenzhang"), ex: [["他写了一篇文章。", "Anh ấy viết một bài."]] },
          { zh: "全部", py: "quánbù", pos: "danh từ", vi: "toàn bộ", en: "whole", hv: "toàn bộ", image: img("w-quanbu"), ex: [["作业全部写完了。", "Bài tập viết xong hết rồi."]] },
          { zh: "整理", py: "zhěnglǐ", pos: "động từ", vi: "sắp xếp", en: "put in order", hv: "chỉnh lý", image: img("w-zhengli"), ex: [["我在整理房间。", "Tôi đang dọn phòng."]] },
          { zh: "文字", py: "wénzì", pos: "danh từ", vi: "chữ viết, câu chữ", en: "writing", hv: "văn tự", image: img("w-wenzi"), ex: [["这部小说的文字很美。", "Câu chữ của cuốn tiểu thuyết này rất đẹp."]] },
          { zh: "图片", py: "túpiàn", pos: "danh từ", vi: "hình ảnh", en: "picture", hv: "đồ phiến", image: img("w-tupian"), ex: [["这本书有很多图片。", "Cuốn sách này có nhiều hình."]] },
          { zh: "报考", py: "bàokǎo", pos: "động từ", vi: "đăng ký thi", en: "register for an examination", hv: "báo khảo", image: img("w-baokao"), ex: [["他想报考北京大学。", "Anh ấy muốn thi vào Đại học Bắc Kinh."]] },
          { zh: "文学", py: "wénxué", pos: "danh từ", vi: "văn học", en: "literature", hv: "văn học", image: img("w-wenxue"), ex: [["我喜欢中国文学。", "Tôi thích văn học Trung Quốc."]] },
        ],
        grammar: [
          { title: "把 + đồ vật + động từ + bao lâu", formula: ["ai","把 + đồ vật","động từ + 了","bao lâu"], image: img("w-duzhe"),
            vi: "Nói rõ đã làm việc đó trong bao lâu.",
            arrows: [
              { from: "她看了两天这本书。", to: "她把这本书看了两天。", why: "Thời gian đứng cuối câu." },
              { from: "老师又讲了十分钟这个问题。", to: "老师把这个问题又讲了十分钟。", why: "又 đứng trước động từ." },
              { from: "他把一小时练了这个动作。", to: "他把这个动作又练了一小时。", why: "Sau 把 là đồ vật, không phải thời gian.", fix: true },
            ],
            ex: [["到家后，我又把这本书看了两天。","Về nhà, tôi lại đọc cuốn sách này suốt hai ngày."]],
          },
        ],
        fill: [
          ["那部作品写得很棒，给我们___了很深的印象。","留下","Tác phẩm ấy viết rất hay, để lại cho chúng tôi ấn tượng sâu."],
          ["收到演出___后，他们马上就开始排新节目。","邀请","Nhận lời mời diễn xong, họ bắt tay tập tiết mục mới ngay."],
          ["虽然没说什么，但是我___很感动。","内心","Tuy không nói gì nhưng trong lòng tôi rất cảm động."],
          ["女儿马上放假了，今年咱们全家去哪儿___？","度假","Con gái sắp nghỉ học rồi, năm nay cả nhà mình đi nghỉ ở đâu?"],
          ["你理解这篇___的意思了吗？","文章","Bạn hiểu ý bài này chưa?"],
        ],
        look: [
          { image: img("look-1"), zh: "___都在鼓掌。", a: "观众", vi: "Khán giả đều đang vỗ tay." },
          { image: img("look-2"), zh: "他们在海边___。", a: "度假", vi: "Họ đang nghỉ mát ở biển." },
          { image: img("look-3"), zh: "她正在舞台上___。", a: "演唱", vi: "Cô ấy đang hát trên sân khấu." },
          { image: img("look-4"), zh: "他在家___图片。", a: "整理", vi: "Anh ấy ở nhà sắp xếp hình ảnh." },
        ],
        pairTitle: "Bạn thích tác phẩm nào?",
        pair: [["你最喜欢哪部文学作品？","Bạn thích tác phẩm văn học nào nhất?"],["我最喜欢《马可·波罗游记》，把它看了三遍。","Mình thích “Marco Polo du ký” nhất, đọc ba lượt rồi."],["这本书很厚，我能看懂吗？","Cuốn đó dày lắm, mình đọc có hiểu không?"],["没关系，看一页是一页。","Không sao, đọc được trang nào hay trang ấy."],["好，我也要成为它的读者！","Được, mình cũng sẽ thành độc giả của nó!"]],
        strokes: ["作","章"],
      },
    ],

    walk: {
      intro: "Một ngày ở nhà hát. Mỗi câu đúng được một tràng vỗ tay.", got: "鼓掌！",
      stops: [
        { time: "Phòng tập", vi: "Kể: không quên lời thì cũng quên động tác.", a: "我不是忘词，就是忘记做动作。", o: ["我不是忘词，也是忘记做动作。","我就是忘词，不是忘记做动作。"] },
        { time: "Gọi video", vi: "Rủ bạn cứ xem, hiểu chút nào hay chút ấy.", a: "能懂一点儿是一点儿。", o: ["能懂一点儿是懂。","是一点儿能懂一点儿。"] },
        { time: "Lối vào", vi: "Hẹn bạn ở lối vào nhà hát.", a: "咱们在大剧院入口见。", o: ["咱们见在大剧院入口。","咱们大剧院在入口见。"] },
        { time: "Trong rạp", vi: "Kể: đã tìm hiểu trước câu chuyện một lượt.", a: "我提前把故事了解了一遍。", o: ["我提前把故事一遍了解了。","我把一遍提前了解了故事。"] },
        { time: "Trên đường về", vi: "Khen diễn viên diễn hay.", a: "演员们演得很精彩。", o: ["演员们演很精彩得。","演员们很精彩得演。"] },
        { time: "Ở nhà", vi: "Kể: đọc cuốn sách suốt hai ngày.", a: "我把这本书看了两天。", o: ["我把两天看了这本书。","我把这本书两天看了。"] },
      ],
      all: "Cả rạp đứng dậy vỗ tay cho bạn!", some: "Bạn được {n} tràng vỗ tay. Diễn lại để đủ sáu nhé.",
    },

    cando: [
      ["Nói chỉ có hai khả năng.","我不是忘词，就是忘记做动作。"],
      ["Rủ bạn đi xem diễn.","我请大家去看京剧，怎么样？"],
      ["Động viên: được chút nào hay chút ấy.","能懂一点儿是一点儿。"],
      ["Nói đã làm mấy lượt.","我把故事了解了一遍。"],
      ["Nói đã làm bao lâu.","我把这本书看了两天。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Anh ấy không đi công tác thì cũng tăng ca.", a: "他不是出差，就是加班。", o: ["他不是出差，也是加班。","他就是出差，不是加班。"] },
      { id: "q2", l: 1, mode: "listen", say: "我们的话剧差不多排好了。", q: "Nghe. Vở kịch thế nào rồi?", a: "tập gần xong", o: ["chưa tập","diễn xong rồi"] },
      { id: "q3", l: 1, mode: "order", q: "Bố mẹ đều đến cổ vũ con.", a: ["我和你爸","都去","给你","加油。"] },
      { id: "q4", l: 1, mode: "mc", q: "别紧张，要___一些！", a: "自信", o: ["内心","艺术"] },
      { id: "q5", l: 1, mode: "tone", say: "少年", q: "Nghe và chọn pinyin đúng.", a: "shàonián", o: ["shǎonián","shāonián"] },
      { id: "q6", l: 1, mode: "tf", q: "小雪演一位少年歌手。", a: "Sai", why: "她演少年歌手的妈妈。" },
      { id: "q7", l: 1, mode: "mc", q: "他的___美极了，大家都喜欢听。", a: "歌声", o: ["话剧","少年"] },
      { id: "q8", l: 2, mode: "mc", q: "Hiểu được chút nào hay chút ấy.", a: "能懂一点儿是一点儿。", o: ["能懂一点儿是懂。","能懂是一点儿一点儿。"] },
      { id: "q9", l: 2, mode: "listen", say: "到时候咱们在大剧院入口见。", q: "Nghe. Họ gặp nhau ở đâu?", a: "lối vào nhà hát", o: ["lối ra tàu điện","khách sạn"] },
      { id: "q10", l: 2, mode: "order", q: "Tìm xong mình sẽ chuyển tiếp cho các bạn.", a: ["查完后","我","转发","给你们。"] },
      { id: "q11", l: 2, mode: "mc", q: "看京剧以前，先做做___吧。", a: "功课", o: ["观众","入口"] },
      { id: "q12", l: 2, mode: "tone", say: "观众", q: "Nghe và chọn pinyin đúng.", a: "guānzhòng", o: ["guǎnzhòng","guānzhōng"] },
      { id: "q13", l: 2, mode: "tf", q: "安妮小时候在电视上看过京剧。", a: "Đúng" },
      { id: "q14", l: 2, mode: "mc", q: "这次旅行给我___了很深的印象。", a: "留下", o: ["转发","演唱"] },
      { id: "q15", l: 3, mode: "mc", q: "Tôi đã tìm hiểu trước câu chuyện một lượt.", a: "我提前把故事了解了一遍。", o: ["我提前把故事一遍了解了。","我提前把一遍了解了故事。"] },
      { id: "q16", l: 3, mode: "listen", say: "这些演员在比赛中获过很多奖。", q: "Nghe. Các diễn viên thế nào?", a: "được nhiều giải", o: ["mới học diễn","không đến thi"] },
      { id: "q17", l: 3, mode: "order", q: "Diễn viên mời khán giả cùng ăn mừng.", a: ["演员们","邀请观众","一起","庆祝。"] },
      { id: "q18", l: 3, mode: "mc", q: "演出真精彩，观众们不断___。", a: "鼓掌", o: ["点头","入座"] },
      { id: "q19", l: 3, mode: "tone", say: "期待", q: "Nghe và chọn pinyin đúng.", a: "qīdài", o: ["qídài","qīdāi"] },
      { id: "q20", l: 3, mode: "tf", q: "李文他们差不多都看懂了。", a: "Đúng" },
      { id: "q21", l: 3, mode: "mc", q: "他没说话，只是笑着___。", a: "点头", o: ["获奖","邀请"] },
      { id: "q22", l: 4, mode: "mc", q: "Cô ấy đọc cuốn sách này suốt hai ngày.", a: "她把这本书看了两天。", o: ["她把两天看了这本书。","她把这本书两天看了。"] },
      { id: "q23", l: 4, mode: "listen", say: "我想报考中国文学专业的研究生。", q: "Nghe. Người này muốn học gì?", a: "văn học Trung Quốc", o: ["nghệ thuật","lịch sử thế giới"] },
      { id: "q24", l: 4, mode: "order", q: "Mình quyết định sắp xếp lại toàn bộ bài viết.", a: ["我决定","把文章","全部","整理出来。"] },
      { id: "q25", l: 4, mode: "mc", q: "写这部作品的人就是它的___。", a: "作者", o: ["读者","观众"] },
      { id: "q26", l: 4, mode: "tone", say: "整理", q: "Nghe và chọn pinyin đúng.", a: "zhěnglǐ", o: ["zhènglǐ","zhěnglì"] },
      { id: "q27", l: 4, mode: "tf", q: "白家月买了一本中文版的《马可·波罗游记》。", a: "Đúng" },
      { id: "q28", l: 4, mode: "mc", q: "这本书有文字，也有很多___。", a: "图片", o: ["世纪","作家"] },
    ],

    /* six people who do well: button, sentence, Vietnamese; each paints one part of the face */
    stars: [["少年", "小雪不是忘词，就是忘记做动作。", "Tiểu Tuyết không quên lời thì cũng quên động tác."], ["歌手", "这位歌手的歌声美极了。", "Tiếng hát của ca sĩ này hay tuyệt."], ["观众", "观众能看懂一点儿是一点儿。", "Khán giả hiểu được chút nào hay chút ấy."], ["演员", "演员把这个动作练了几百遍。", "Diễn viên luyện động tác này mấy trăm lượt."], ["读者", "这位读者把书看了两天。", "Vị độc giả này đọc cuốn sách suốt hai ngày."], ["作家", "作家把文章全部整理出来了。", "Nhà văn đã sắp xếp lại toàn bộ bài viết."]],
    either: [["小雪忘词，或者忘记动作。", "小雪不是忘词，就是忘记动作。", "Tiểu Tuyết không quên lời thì cũng quên động tác."], ["他周末打球，或者看演出。", "他周末不是打球，就是看演出。", "Cuối tuần anh ấy không chơi bóng thì cũng đi xem diễn."], ["她在写文章，或者在整理图片。", "她不是在写文章，就是在整理图片。", "Cô ấy không viết bài thì cũng sắp xếp hình."]],
    bit: [["这部电影很难懂，……", "能懂一点儿是一点儿。", "能懂一点儿是很多。"], ["词典很厚，别着急，……", "学一页是一页。", "学一页是学习。"], ["今天可能写不完，……", "写一点儿是一点儿。", "写一点儿是写完。"]],
    times: [["他看了三遍节目表。", "他把节目表看了三遍。", "Anh ấy xem bảng tiết mục ba lượt."], ["演员练了几百遍这个动作。", "演员把这个动作练了几百遍。", "Diễn viên luyện động tác này mấy trăm lượt."], ["小雪念了五遍词。", "小雪把词念了五遍。", "Tiểu Tuyết đọc lời thoại năm lượt."]],
    long: [["她整理了一天图片。", "她把图片整理了一天。", "Cô ấy sắp xếp hình suốt một ngày."], ["他们排了一个月话剧。", "他们把话剧排了一个月。", "Họ tập vở kịch suốt một tháng."], ["老师讲了十分钟这个动作。", "老师把这个动作讲了十分钟。", "Cô giáo giảng động tác này mười phút."]],
    dream: [["我想成为演员，去大剧院演出。", "Tôi muốn thành diễn viên, diễn ở nhà hát lớn."], ["我想成为歌手，演唱自己写的歌。", "Tôi muốn thành ca sĩ, hát bài mình viết."], ["我想成为作家，完成一部作品。", "Tôi muốn thành nhà văn, hoàn thành một tác phẩm."], ["我想成为运动员，获很多奖。", "Tôi muốn thành vận động viên, được nhiều giải."]],
  };
  const U = window.PCA_UNIT;
  /* the opera face, 520 x 620, symmetric: m(x) draws a shape and its mirror image; six parts, painted one at a time */
  const m = (s) => `${s}<g transform="matrix(-1 0 0 1 520 0)">${s}</g>`, k = "#1f0a2c", r = "#d81e5b", g = "#ffc233", j = "#00a295";
  U.paint = [["#d81e5b", "#fff"], ["#00a295", "#1f0a2c"], ["#ffc233", "#1f0a2c"], ["#1f0a2c", "#fff"], ["#f58fb0", "#1f0a2c"], ["#5b3fd1", "#fff"]];
  U.parts = [
    `<path d="M260 92c-46 30-74 74-62 118 8 30 34 44 62 70 28-26 54-40 62-70 12-44-16-88-62-118z" fill="${r}"/><path d="M260 128c-18 24-26 46-20 66 4 12 12 18 20 28 8-10 16-16 20-28 6-20-2-42-20-66z" fill="${g}"/>`,
    m(`<path d="M92 340c10 74 42 132 92 168 14-34 8-66-14-88-20-20-52-34-78-80z" fill="${j}"/><path d="M118 404c20 14 40 26 46 46" fill="none" stroke="#fffaf0" stroke-width="9" stroke-linecap="round"/>`),
    `<path d="M260 268c-22 30-20 84-34 118-6 18 12 30 34 30s40-12 34-30c-14-34-12-88-34-118z" fill="${g}"/>${m(`<path d="M226 396q-18 4-20 20 14 10 30 2z" fill="${k}"/>`)}`,
    m(`<path d="M236 330c-26-58-86-66-146-42 6 48 44 74 88 70 26-2 46-12 58-28z" fill="${k}"/><path d="M122 312c24-16 58-14 78 14-24 18-60 14-78-14z" fill="#fffaf0"/><circle cx="164" cy="318" r="14" fill="${k}"/>`),
    m(`<path d="M96 262c22-66 74-92 120-52 6 6 8 18 4 28-36-26-82-18-124 24z" fill="#f58fb0"/><path d="M102 246c26-58 72-70 110-36" fill="none" stroke="${k}" stroke-width="16" stroke-linecap="round"/>`),
    `<path d="M260 440c-20-14-46-10-62 14 16 26 38 36 62 36s46-10 62-36c-16-24-42-28-62-14z" fill="${r}"/><path d="M204 456q56 18 112 0" fill="none" stroke="${k}" stroke-width="7" stroke-linecap="round"/><path d="M260 508c-12 14-16 30-10 48h20c6-18 2-34-10-48z" fill="#5b3fd1"/>${m(`<path d="M176 508c14 22 34 38 58 46-4-20-16-38-34-50z" fill="#5b3fd1"/>`)}`];
  /* the face with the parts in list "on"; "now" is the one just painted; crown and collar are always there */
  U.face = (on, now) => `<svg class="mask" viewBox="0 0 520 620" aria-hidden="true">${m(`<path d="M62 214c-34 6-52 32-48 70 4 40 26 66 58 70z" fill="#fffaf0" stroke="${k}" stroke-width="10"/><circle cx="34" cy="382" r="16" fill="${g}" stroke="${k}" stroke-width="7"/><path d="M34 398v62" stroke="${g}" stroke-width="12" stroke-linecap="round"/>`)}<path d="M260 44C132 44 66 128 66 262c0 180 84 322 194 322s194-142 194-322C454 128 388 44 260 44z" fill="#fffaf0" stroke="${k}" stroke-width="12"/>${on.map((i) => `<g class="part${i === now ? " is-now" : ""}">${U.parts[i]}</g>`).join("")}<path d="M56 236C44 96 134 18 260 18s216 78 204 218c-34-92-112-134-204-134S90 144 56 236z" fill="${k}"/>${m(`<circle cx="120" cy="124" r="20" fill="${j}"/><circle cx="182" cy="76" r="20" fill="${g}"/>`)}<circle cx="260" cy="58" r="26" fill="${r}" stroke="${g}" stroke-width="8"/></svg>`;
  U.extraSay = ["做最好的自己！", "能懂一点儿是一点儿！", "观众都在鼓掌！", "我想成为作家！", "他们都很棒！", "你想请谁来？", ...[U.either, U.times, U.long].flatMap((l) => l.flatMap((x) => x.slice(0, 2))), ...U.stars.map((x) => x[1]), ...U.dream.map((x) => x[0]), ...U.bit.map((x) => x[0].replace("，……", "，")), ...U.bit.map((x) => x[1])];
})();
