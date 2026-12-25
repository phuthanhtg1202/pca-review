/* HSK 4B Lesson 18, 科技改变生活. All content of the review page and the presentation. Source: 新HSK教程 4下, pages 86–97. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk4-lesson18-tech-printer", course: "HSK 4B", lesson: "Bài 18",
      title: "科技改变生活", titlePy: "kē jì gǎi biàn shēng huó", titleVi: "Công nghệ thay đổi cuộc sống",
      hero: "科技让生活更方便！", line: "Chọn một món. Máy in 3D sẽ in ra từng lớp.",
      about: "一大碗, 让 / 叫 (bị), 到底, 然而. Trang là một chiếc máy in 3D: chọn một công nghệ, đầu in chạy và món đồ hiện dần từ dưới lên. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#10b9ad", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: {"concept":"a room-high 3D printer on a turquoise wall with coral filament","navigation":"tabs on a white shelf, the open one is printed in coral layers","signature":"pick a technology and the nozzle prints it layer by layer","fonts":["Varela Round","LXGW WenKai GB","Andika"],"palette":["#10b9ad","#06282f","#ff5e4d","#e6faf7","#ffffff"]},
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "享": "xiǎng", "赞": "zàn", "底": "dǐ", "预": "yù", "课文": "kè wén", "心": "xīn", "你们": "nǐ men", "老师": "lǎo shī", "再见": "zài jiàn", "王一飞": "Wáng Yī fēi", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "种": "zhòng", "我": "wǒ", "放": "fàng", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "天": "tiān", "李文": "Lǐ Wén", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "请": "qǐng", "妈妈": "mā ma", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "三": "sān", "五": "wǔ", "今天": "jīn tiān", "今": "jīn", "会": "huì", "菜": "cài", "新": "xīn", "真": "zhēn", "去": "qù", "些": "xiē", "手机": "shǒu jī", "非常": "fēi cháng", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "电": "diàn", "影": "yǐng", "学校": "xué xiào", "前": "qián", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "那个": "nà ge", "那": "nà", "边": "biān", "售货员": "shòu huò yuán", "块": "kuài", "水果": "shuǐ guǒ", "衣服": "yī fu", "件": "jiàn", "这件": "zhè jiàn", "贵": "guì", "女": "nǚ", "分": "fēn", "好吃": "hǎo chī", "这个": "zhè ge", "水": "shuǐ", "衣": "yī", "果": "guǒ", "中": "zhōng", "我们": "wǒ men", "他": "tā", "还": "hái", "忙": "máng", "和": "hé", "没有": "méi yǒu", "呢": "ne", "做": "zuò", "饭": "fàn", "他们": "tā men", "坐": "zuò", "里": "li", "后": "hòu", "上": "shàng", "到": "dào", "吃饭": "chī fàn", "医生": "yī shēng", "桌": "zhuō", "学习": "xué xí", "知道": "zhī dào", "不知道": "bù zhī dào", "正在": "zhèng zài", "找": "zhǎo", "车": "chē", "医": "yī", "弟弟": "dì di", "问": "wèn", "说": "shuō", "要": "yào", "不去": "bú qù", "学生们": "xué shēng men", "觉": "jiào", "开": "kāi", "知": "zhī", "高": "gāo", "工作": "gōng zuò", "日": "rì", "下": "xià", "院": "yuàn", "工": "gōng", "天气": "tiān qì", "这里": "zhè lǐ", "雨": "yǔ", "了": "le", "雪": "xuě", "来": "lái", "公司": "gōng sī", "热": "rè", "高兴": "gāo xìng", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "打": "dǎ", "四": "sì", "月": "yuè", "服务员": "fú wù yuán", "给": "gěi", "杯": "bēi", "一杯": "yì bēi", "陈": "Chén", "国": "guó", "年": "nián", "火车": "huǒ chē", "有些": "yǒu xiē", "有的": "yǒu de", "都": "dōu", "火": "huǒ", "早": "zǎo", "晚": "wǎn", "很多": "hěn duō", "请大家": "qǐng dà jiā", "同学们": "tóng xué men", "今年": "jīn nián", "时间": "shí jiān", "接": "jiē", "飞": "fēi", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "名": "míng", "叫": "jiào", "减": "jiǎn", "完": "wán", "照片": "zhào piàn", "谁": "shéi", "多大": "duō dà", "口": "kǒu", "现在": "xiàn zài", "分钟": "fēn zhōng", "事": "shì", "家里": "jiā li", "一天": "yì tiān", "钟": "zhōng", "只": "zhī", "猫": "māo", "小猫": "xiǎo māo", "椅子": "yǐ zi", "第": "dì", "第一": "dì yī", "第二": "dì èr", "狗": "gǒu", "游": "yóu", "间": "jiān", "帮": "bāng", "介": "jiè", "思": "si", "就": "jiù", "让": "ràng", "次": "cì", "介绍": "jiè shào", "有时": "yǒu shí", "懂": "dǒng", "意思": "yì si", "是谁": "shì shéi", "过": "guò", "教": "jiào", "但": "dàn", "啊": "a", "走": "zǒu", "起": "qǐ", "样": "yàng", "拿": "ná", "试": "shì", "更": "gèng", "面": "miàn", "快": "kuài", "准备": "zhǔn bèi", "刘爷爷": "Liú yé ye", "地": "de", "往": "wǎng", "得": "de", "但是": "dàn shì", "路": "lù", "咖啡": "kā fēi", "门": "mén", "支": "zhī", "错": "cuò", "题": "tí", "这次": "zhè cì", "准备好": "zhǔn bèi hǎo", "别": "bié", "色": "sè", "条": "tiáo", "服": "fú", "鱼": "yú", "步": "bù", "从": "cóng", "动": "dòng", "着": "zhe", "最": "zuì", "儿": "ér", "出": "chū", "每": "měi", "绿": "lǜ", "等": "děng", "正": "zhèng", "地铁": "dì tiě", "楼": "lóu", "站": "zhàn", "多了": "duō le", "吃的": "chī de", "一次": "yí cì", "网": "wǎng", "漂": "piào", "花": "huā", "起来": "qǐ lái", "这样": "zhè yàng", "包": "bāo", "过年": "guò nián", "位": "wèi", "这位": "zhè wèi", "忘": "wàng", "长": "cháng", "一张": "yì zhāng", "张": "zhāng", "出门": "chū mén", "不到": "bú dào", "车站": "chē zhàn", "好吃的": "hǎo chī de", "发": "fā", "蛋糕": "dàn gāo", "往前走": "wǎng qián zǒu", "看个": "kàn gè", "坏": "huài", "周": "zhōu", "一周": "yì zhōu", "照": "zhào", "子": "zi", "短": "duǎn", "年轻": "nián qīng", "带": "dài", "遇": "yù", "努": "nǔ", "方": "fāng", "又": "yòu", "还有": "hái yǒu", "办": "bàn", "先": "xiān", "越来越": "yuè lái yuè", "以前": "yǐ qián", "越": "yuè", "游戏": "yóu xì", "什": "shén", "么": "me", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "我的": "wǒ de", "你的": "nǐ de", "校": "xiào", "兴": "xìng", "常": "cháng", "成": "chéng", "认": "rèn", "到了": "dào le", "告诉我": "gào su wǒ", "片": "piàn", "把": "bǎ", "有时间": "yǒu shí jiān", "收": "shōu", "还给": "huán gěi", "放到": "fàng dào", "遍": "biàn", "差": "chà", "努力": "nǔ lì", "行": "xíng", "用": "yòng", "箱": "xiāng", "自": "zì", "铁": "tiě", "决": "jué", "准": "zhǔn", "很好": "hěn hǎo", "现": "xiàn", "喜": "xǐ", "欢": "huān", "司": "sī", "为": "wèi", "同事": "tóng shì", "或": "huò", "春": "chūn", "关": "guān", "该": "gāi", "而": "ér", "亮": "liàng", "注": "zhù", "开了": "kāi le", "一把": "yì bǎ", "变": "biàn", "邻": "lín", "图": "tú", "单": "dān", "满": "mǎn", "担": "dān", "界": "jiè", "去吗": "qù ma", "蛋": "dàn", "糕": "gāo", "吃什么": "chī shén me", "有人": "yǒu rén", "不同": "bù tóng", "想吃": "xiǎng chī", "地图": "dì tú", "然": "rán", "信": "xìn", "表": "biǎo", "视": "shì", "骑": "qí", "安": "ān", "必": "bì", "极": "jí", "被": "bèi", "极了": "jí le", "吃了": "chī le", "节": "jié", "然后": "rán hòu", "解": "jiě", "经": "jīng", "久": "jiǔ", "一段": "yí duàn", "段": "duàn", "以上": "yǐ shàng", "聊": "liáo", "关系": "guān xì", "养": "yǎng", "员": "yuán", "鞋": "xié", "眼": "yǎn", "三个": "sān gè", "全": "quán", "意": "yì", "留": "liú", "活": "huó", "成功": "chéng gōng", "当": "dāng", "迟到": "chí dào", "到家": "dào jiā", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "上个月": "shàng gè yuè", "过节": "guò jié", "饿": "è", "碗": "wǎn", "新的": "xīn de", "不买": "bù mǎi", "压": "yā", "程": "chéng", "专": "zhuān", "买东西": "mǎi dōng xi", "丰": "fēng", "技": "jì", "功": "gōng", "于": "yú", "议": "yì", "提": "tí", "重": "zhòng", "交": "jiāo", "护士": "hù shi", "者": "zhě", "改": "gǎi", "使": "shǐ", "由": "yóu", "扫": "sǎo", "个人": "gè rén", "物": "wù", "道": "dào", "够": "gòu", "各": "gè", "美": "měi", "递": "dì", "想出": "xiǎng chū", "寄": "jì", "餐": "cān", "量": "liáng", "计划": "jì huà", "城": "chéng", "戴": "dài", "公": "gōng", "产": "chǎn", "赶": "gǎn", "巧": "qiǎo", "饼": "bǐng", "变了": "biàn le", "不高": "bù gāo", "流": "liú", "付": "fù", "通": "tōng", "一下就": "yí xià jiù", "装": "zhuāng", "就行": "jiù xíng", "镜": "jìng", "并": "bìng", "联": "lián", "算": "suàn", "社": "shè", "公交": "gōng jiāo", "准备好了": "zhǔn bèi hǎo le", "确": "què", "定": "dìng", "赶上": "gǎn shàng", "约": "yuē", "不好": "bù hǎo", "费": "fèi", "没有时间": "méi yǒu shí jiān", "起晚": "qǐ wǎn", "一道": "yí dào", "出了": "chū le", "一步": "yí bù", "还来": "hái lái", "面条": "miàn tiáo",
      "猜": "cāi", "共享单车": "gòng xiǎng dān chē", "出口": "chū kǒu", "推": "tuī", "对": "duì", "二维码": "èr wéi mǎ", "注册": "zhù cè", "费用": "fèi yong", "说明": "shuō míng", "办事": "bàn shì", "差点儿": "chà diǎn r", "拍": "pāi", "各个": "gè gè", "小组": "xiǎo zǔ", "讨论": "tǎo lùn", "演": "yǎn", "厨师": "chú shī", "各地": "gè dì", "著名": "zhù míng", "小吃": "xiǎo chī", "互联网": "hù lián wǎng", "点赞": "diǎn zàn", "上门": "shàng mén", "到底": "dào dǐ", "仅": "jǐn", "多样": "duō yàng", "推出": "tuī chū", "预约": "yù yuē", "取": "qǔ", "原因": "yuán yīn", "然而": "rán ér", "不必": "bú bì", "亲戚": "qīn qi", "按": "àn", "提出": "tí chū", "大大": "dà dà", "现有": "xiàn yǒu", "科技改变生活": "kē jì gǎi biàn shēng huó", "科技": "kē jì", "改变": "gǎi biàn", "生活": "shēng huó", "安妮": "Ān nī", "天中": "Tiān zhōng", "陈天中": "Chén Tiān zhōng", "家月": "Jiā yuè", "白家月": "Bái Jiā yuè", "小明": "Xiǎo míng", "小语": "Xiǎo yǔ", "小李": "Xiǎo Lǐ", "赵女士": "Zhào nǚ shì", "女士": "nǚ shì", "中国": "Zhōng guó", "在这儿": "zài zhè r", "一碗": "yì wǎn", "一包": "yì bāo", "一桌": "yì zhuō", "来不来": "lái bu lái", "高不高": "gāo bu gāo", "去不去": "qù bu qù", "买不买": "mǎi bu mǎi", "这儿": "zhè r", "过来": "guò lái", "公交车": "gōng jiāo chē", "坐的公交车": "zuò de gōng jiāo chē", "快到": "kuài dào", "那边": "nà biān", "一小段": "yì xiǎo duàn", "一大段": "yí dà duàn", "一大碗": "yí dà wǎn", "一大包": "yí dà bāo", "一大桌": "yí dà zhuō", "一小碗": "yì xiǎo wǎn", "一小杯": "yì xiǎo bēi", "一大杯": "yí dà bēi", "一大箱": "yí dà xiāng", "还没": "hái méi", "方便": "fāng biàn", "第一次": "dì yī cì", "的时候": "de shí hou", "时候": "shí hou", "打开": "dǎ kāi", "微信": "wēi xìn", "对着": "duì zhe", "扫一下": "sǎo yí xià", "一下": "yí xià", "完成": "wán chéng", "可以了": "kě yǐ le", "怎么": "zěn me", "使用": "shǐ yòng", "标准": "biāo zhǔn", "什么的": "shén me de", "哪天": "nǎ tiān", "出去": "chū qù", "试试": "shì shi", "早上": "zǎo shang", "没吃饭": "méi chī fàn", "中午": "zhōng wǔ", "饿极了": "è jí le", "面条儿": "miàn tiáo r", "收到": "shōu dào", "寄来的": "jì lái de", "寄来": "jì lái", "快递": "kuài dì", "打开一看": "dǎ kāi yí kàn", "除了": "chú le", "里边": "lǐ bian", "巧克力": "qiǎo kè lì", "忘了": "wàng le", "短视频": "duǎn shì pín", "视频": "shì pín", "真不错": "zhēn bú cuò", "不错": "bú cuò", "前段时间": "qián duàn shí jiān", "留了个作业": "liú le ge zuò yè", "作业": "zuò yè", "美食": "měi shí", "决定": "jué dìng", "做出": "zuò chū", "嗯": "ǹg", "语言": "yǔ yán", "幽默": "yōu mò", "后来": "hòu lái", "同学": "tóng xué", "放到了": "fàng dào le", "网上": "wǎng shang", "看来": "kàn lái", "后边": "hòu bian", "打算": "dǎ suàn", "第二个": "dì èr ge", "第三个": "dì sān ge", "走一走": "zǒu yi zǒu", "看一看": "kàn yi kàn", "通过": "tōng guò", "了解": "liǎo jiě", "支持": "zhī chí", "关上": "guān shang", "不好意思": "bù hǎo yì si", "月饼": "yuè bǐng", "让我吃了": "ràng wǒ chī le", "打印机": "dǎ yìn jī", "眼镜": "yǎn jìng", "打印": "dǎ yìn", "绿色": "lǜ sè", "经济": "jīng jì", "上门经济": "shàng mén jīng jì", "世界": "shì jiè", "产生": "chǎn shēng", "怎样": "zěn yàng", "影响": "yǐng xiǎng", "认为": "rèn wéi", "确实": "què shí", "人们": "rén men", "接着": "jiē zhe", "看了": "kàn le", "装了": "zhuāng le", "一些": "yì xiē", "免费": "miǎn fèi", "几天": "jǐ tiān", "拍完": "pāi wán", "丰富": "fēng fù", "看起来": "kàn qǐ lái", "好吃极了": "hǎo chī jí le", "精彩": "jīng cǎi", "特别": "tè bié", "并且": "bìng qiě", "表示": "biǎo shì", "更多": "gèng duō", "还来不来": "hái lái bu lái", "不来": "bù lái", "不同意": "bù tóng yì", "同意": "tóng yì", "怎么想的": "zěn me xiǎng de", "为什么": "wèi shén me", "随着": "suí zhe", "技术": "jì shù", "发展": "fā zhǎn", "出现": "chū xiàn", "一种": "yì zhǒng", "服务": "fú wù", "方式": "fāng shì", "预约者": "yù yuē zhě", "人员": "rén yuán", "合适": "hé shì", "或者": "huò zhě", "约好": "yuē hǎo", "地点": "dì diǎn", "内容": "nèi róng", "做饭": "zuò fàn", "照顾": "zhào gù", "动物": "dòng wù", "取东西": "qǔ dōng xi", "东西": "dōng xi", "养了": "yǎng le", "一只": "yì zhī", "由于": "yóu yú", "需要": "xū yào", "经常": "jīng cháng", "出差": "chū chāi", "担心": "dān xīn", "安全": "ān quán", "方便多了": "fāng biàn duō le", "帮忙": "bāng máng", "每次": "měi cì", "支付": "zhī fù", "按她提出": "àn tā tí chū", "要求": "yāo qiú", "减轻": "jiǎn qīng", "压力": "yā lì", "满意": "mǎn yì", "当然": "dāng rán", "问题": "wèn tí", "特别是": "tè bié shì", "不够": "bú gòu", "专业": "zhuān yè", "重新": "chóng xīn", "提高": "tí gāo", "质量": "zhì liàng", "毕业": "bì yè", "旅行": "lǚ xíng", "流行": "liú xíng", "社会": "shè huì", "经验": "jīng yàn", "各种": "gè zhǒng", "遇到": "yù dào", "春天": "chūn tiān", "应该": "yīng gāi", "花开": "huā kāi", "季节": "jì jié", "前一段时间": "qián yí duàn shí jiān", "大雪": "dà xuě", "没开": "méi kāi", "说明一步一步": "shuō míng yí bù yí bù", "一步一步": "yí bù yí bù", "行了": "xíng le", "火车站": "huǒ chē zhàn", "起晚了": "qǐ wǎn le", "没赶上": "méi gǎn shàng", "飞机": "fēi jī", "味道": "wèi dao", "一道菜": "yí dào cài", "还给我": "huán gěi wǒ", "还给你": "huán gěi nǐ", "还有一把": "hái yǒu yì bǎ", "手里": "shǒu li", "什么东西": "shén me dōng xi", "一个": "yí ge", "建议": "jiàn yì", "漂亮": "piào liang", "不用": "bú yòng", "不太": "bú tài", "不会": "bú huì", "不懂": "bù dǒng", "电影": "diàn yǐng", "早餐": "zǎo cān", "邻居": "lín jū", "取走了": "qǔ zǒu le", "大家": "dà jiā", "一遍": "yí biàn", "不用担心": "bú yòng dān xīn", "自行车": "zì xíng chē", "找不到": "zhǎo bu dào", "买得起": "mǎi de qǐ", "生日": "shēng rì", "客气": "kè qi", "走路": "zǒu lù", "一定": "yí dìng", "觉得": "jué de", "银行": "yín háng", "下雨": "xià yǔ", "坏了": "huài le", "小狗": "xiǎo gǒu", "热闹": "rè nao", "喜欢": "xǐ huan", "贵不贵": "guì bu guì", "好不好": "hǎo bu hǎo", "不贵": "bú guì", "年轻人": "nián qīng rén", "老人": "lǎo rén", "一起": "yì qǐ", "告诉": "gào su", "杯子": "bēi zi", "打破了": "dǎ pò le", "没关系": "méi guān xi", "没人": "méi rén", "真的": "zhēn de", "五分钟": "wǔ fēn zhōng", "长城": "Cháng chéng", "门口": "mén kǒu", "会议": "huì yì", "医院": "yī yuàn", "北京": "Běi jīng", "上网": "shàng wǎng", "怎么了": "zěn me le", "看看": "kàn kan",
    },

    cast: {
      anni: { zh: "安妮", vi: "Annie", image: "../_cast/assets/img/face-anni.webp", voice: "zh-CN-XiaoxiaoNeural" },
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      tian: { zh: "陈天中", vi: "Trần Thiên Trung", image: "../_cast/assets/img/face-tian.webp", voice: "zh-CN-YunjianNeural" },
      xiaoyu: { zh: "小语", vi: "Tiểu Ngữ", image: "../_cast/assets/img/face-xiaoyu.webp", voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "骑共享单车", tone: "qí gòng xiǎng dān chē", title: "Quét mã là đi", say: "我先坐的公交车，然后骑共享单车。", map: "骑共享单车", app: "Xe đạp chung",
        place: "Chiều cuối tuần, An Ni đến trường Bạch Gia Nguyệt và Trần Thiên Trung. Ba bạn ngồi ở quán cà phê của trường.", image: img("scene-1"), book: "Sách trang 87 và 88",
        dialogue: [
          ["jiayue","安妮，我们在这儿呢。","An Ni, bọn mình ở đây này."],
          ["anni","天中、家月，你们猜我是怎么过来的？","Thiên Trung, Gia Nguyệt, hai bạn đoán xem mình đến bằng gì?"],
          ["jiayue","坐公交车吗？","Đi xe buýt à?"],
          ["anni","我先坐的公交车，然后骑共享单车，快到那边那个出口时又推了一小段。","Mình đi xe buýt trước, rồi đạp xe đạp chung, gần tới lối ra bên kia thì dắt bộ thêm một đoạn ngắn."],
          ["jiayue","我看很多人都骑共享单车，我还没骑过呢。","Mình thấy nhiều người đi xe đạp chung, mà mình chưa đi bao giờ."],
          ["tian","我骑过，很方便的。第一次骑的时候，你打开微信，对着共享单车上的二维码扫一下，在App上完成注册就可以了，怎么使用、费用标准什么的App上都有说明。","Mình đi rồi, tiện lắm. Lần đầu đi, bạn mở WeChat, chĩa vào mã QR trên xe quét một cái, đăng ký xong trên App là được. Cách dùng, mức phí các thứ trên App đều có hướng dẫn."],
          ["jiayue","好啊！哪天我出去办事时也试试。","Hay quá! Hôm nào ra ngoài làm việc mình cũng thử."],
        ],
        words: [
          { zh: "猜", py: "cāi", pos: "động từ", vi: "đoán", en: "guess", hv: "sai", image: img("w-cai"), ex: [["你猜，他今年多大？", "Bạn đoán xem năm nay anh ấy bao nhiêu tuổi?"]] },
          { zh: "共享单车", py: "gòngxiǎngdānchē", pos: "danh từ", vi: "xe đạp chung", en: "shared bicycle", hv: "cộng hưởng đơn xa", image: img("w-gongxiangdanche"), ex: [["共享单车很方便。", "Xe đạp chung rất tiện."]] },
          { zh: "出口", py: "chūkǒu", pos: "danh từ", vi: "lối ra", en: "exit", hv: "xuất khẩu", image: img("w-chukou"), ex: [["我在地铁出口等你。", "Tôi đợi bạn ở lối ra tàu điện ngầm."]] },
          { zh: "推", py: "tuī", pos: "động từ", vi: "đẩy", en: "push", hv: "thôi", image: img("w-tui"), ex: [["他推着车往前走。", "Anh ấy dắt xe đi về phía trước."]] },
          { zh: "对", py: "duì", pos: "động từ", vi: "hướng về, chĩa vào", en: "direct at", hv: "đối", image: img("w-dui"), ex: [["别对着我拍。", "Đừng chĩa vào mình mà quay."]] },
          { zh: "二维码", py: "èrwéimǎ", pos: "danh từ", vi: "mã QR", en: "QR code", hv: "nhị duy mã", image: img("w-erweima"), ex: [["请扫这个二维码。", "Xin quét mã QR này."]] },
          { zh: "注册", py: "zhùcè", pos: "động từ", vi: "đăng ký tài khoản", en: "register", hv: "chú sách", image: img("w-zhuce"), ex: [["先注册，再使用。", "Đăng ký trước rồi mới dùng."]] },
          { zh: "费用", py: "fèiyong", pos: "danh từ", vi: "chi phí", en: "cost", hv: "phí dụng", image: img("w-feiyong"), ex: [["这次旅行的费用不高。", "Chi phí chuyến đi này không cao."]] },
          { zh: "说明", py: "shuōmíng", pos: "danh từ, động từ", vi: "hướng dẫn; giải thích", en: "instruction; explain", hv: "thuyết minh", image: img("w-shuoming"), ex: [["请看使用说明。", "Mời xem hướng dẫn sử dụng."]] },
          { zh: "办事", py: "bànshì", pos: "động từ", vi: "làm việc, lo việc", en: "deal with affairs", hv: "biện sự", image: img("w-banshi"), ex: [["我去银行办事。", "Tôi ra ngân hàng lo việc."]] },
        ],
        grammar: [
          { title: "一 + 大 / 小 + lượng từ", formula: ["一","大 / 小","lượng từ","đồ vật"], image: img("w-gongxiangdanche"),
            vi: "Nhấn là nhiều hay ít theo cảm nhận của mình. Hay dùng khi nói chuyện.",
            arrows: [
              { from: "我吃了一碗面条儿。", to: "我饿极了，吃了一大碗面条儿。", why: "Nhấn là nhiều." },
              { from: "我又推了一段。", to: "快到出口时我又推了一小段。", why: "Nhấn là ngắn, ít." },
              { from: "妈妈寄来了大一包巧克力。", to: "妈妈寄来了一大包巧克力。", why: "大 / 小 đứng giữa số và lượng từ.", fix: true },
            ],
            ex: [["今天早上我没吃饭，中午饿极了，吃了一大碗面条儿。","Sáng nay tôi không ăn, trưa đói quá, ăn hẳn một tô mì to."]],
          },
        ],
        chain: { frame: "我又买了___。", vi: "Tôi lại mua ….", title: "Mua nhiều hay ít?", items: [["一大包巧克力","Tôi lại mua một gói sô-cô-la to."],["一大箱水果","Tôi lại mua cả thùng hoa quả."],["一小杯咖啡","Tôi lại mua một cốc cà phê nhỏ."]] },
        strokes: ["猜","享"],
      },
      {
        id: "2", time: "课文 2", zh: "拍个短视频", tone: "pāi ge duǎn shì pín", title: "Bài tập quay phim ngắn", say: "后来这个视频让我同学放到了互联网上，很多人都来点赞。", map: "拍个短视频", app: "Phim ngắn",
        place: "Ba bạn vẫn ngồi ở quán cà phê của trường. AI小语: Tiểu Ngữ bản AI.", image: img("scene-2"), book: "Sách trang 89 và 90",
        dialogue: [
          ["anni","差点儿忘了，我给你们看个短视频。","Suýt quên, mình cho các bạn xem một đoạn phim ngắn."],
          ["jiayue","啊？你们拍的？真不错！","Hả? Các bạn quay à? Hay thật!"],
          ["anni","对！前段时间老师留了个作业，叫各个小组拍个短视频，介绍中国美食。我们小组讨论后决定，由AI小语演厨师，做出中国各地的著名小吃。拍完后，老师说很不错。","Đúng rồi! Dạo trước cô giao bài tập, bảo mỗi nhóm quay một phim ngắn giới thiệu món ngon Trung Quốc. Nhóm mình bàn xong quyết định để AI Tiểu Ngữ đóng vai đầu bếp, nấu các món ăn vặt nổi tiếng khắp Trung Quốc. Quay xong cô khen hay lắm."],
          ["tian","嗯，语言也很幽默！","Ừ, lời thoại cũng hài hước nữa!"],
          ["anni","后来这个视频让我同学放到了互联网上，很多人都来点赞。","Sau đó phim được bạn mình đăng lên mạng, nhiều người vào thả tim."],
          ["jiayue","看来大家都喜欢这个视频。","Xem ra ai cũng thích phim này."],
          ["anni","后边我们打算拍第二个、第三个，让小语带大家到中国各地走一走、看一看。","Sắp tới bọn mình định quay phim thứ hai, thứ ba, để Tiểu Ngữ dẫn mọi người đi thăm khắp Trung Quốc."],
          ["tian","这样大家就能通过你们的视频了解中国了，我支持你们！","Vậy là mọi người hiểu Trung Quốc qua phim của các bạn rồi, mình ủng hộ!"],
        ],
        words: [
          { zh: "差点儿", py: "chàdiǎnr", pos: "phó từ", vi: "suýt nữa", en: "almost", hv: "sai điểm nhi", image: img("w-chadianr"), ex: [["我差点儿迟到。", "Tôi suýt nữa đến muộn."]] },
          { zh: "拍", py: "pāi", pos: "động từ", vi: "quay, chụp", en: "shoot", hv: "phách", image: img("w-pai"), ex: [["我给你拍一张照片。", "Để tôi chụp cho bạn một tấm ảnh."]] },
          { zh: "各个", py: "gègè", pos: "đại từ, phó từ", vi: "từng, mỗi", en: "each; one by one", hv: "các cá", image: img("w-gege"), ex: [["各个小组都准备好了。", "Các nhóm đều chuẩn bị xong rồi."]] },
          { zh: "小组", py: "xiǎozǔ", pos: "danh từ", vi: "nhóm nhỏ", en: "small group", hv: "tiểu tổ", image: img("w-xiaozu"), ex: [["我们小组有四个人。", "Nhóm tôi có bốn người."]] },
          { zh: "讨论", py: "tǎolùn", pos: "động từ", vi: "thảo luận", en: "discuss", hv: "thảo luận", image: img("w-taolun"), ex: [["我们讨论一下这个问题。", "Chúng ta thảo luận vấn đề này một chút."]] },
          { zh: "演", py: "yǎn", pos: "động từ", vi: "diễn, đóng vai", en: "play", hv: "diễn", image: img("w-yan"), ex: [["她在电影里演医生。", "Cô ấy đóng vai bác sĩ trong phim."]] },
          { zh: "厨师", py: "chúshī", pos: "danh từ", vi: "đầu bếp", en: "cook", hv: "trù sư", image: img("w-chushi"), ex: [["这位厨师做的鱼很好吃。", "Món cá đầu bếp này nấu rất ngon."]] },
          { zh: "各地", py: "gèdì", pos: "danh từ", vi: "các nơi, khắp nơi", en: "every locality", hv: "các địa", image: img("w-gedi"), ex: [["中国各地都有好吃的。", "Khắp Trung Quốc nơi nào cũng có món ngon."]] },
          { zh: "著名", py: "zhùmíng", pos: "tính từ", vi: "nổi tiếng", en: "famous", hv: "trứ danh", image: img("w-zhuming"), ex: [["长城非常著名。", "Vạn Lý Trường Thành rất nổi tiếng."]] },
          { zh: "小吃", py: "xiǎochī", pos: "danh từ", vi: "món ăn vặt", en: "snack", hv: "tiểu cật", image: img("w-xiaochi"), ex: [["我最喜欢北京小吃。", "Tôi thích nhất món ăn vặt Bắc Kinh."]] },
          { zh: "互联网", py: "hùliánwǎng", pos: "danh từ", vi: "mạng Internet", en: "internet", hv: "hỗ liên võng", image: img("w-hulianwang"), ex: [["现在人人都用互联网。", "Giờ ai cũng dùng Internet."]] },
          { zh: "点赞", py: "diǎnzàn", pos: "động từ", vi: "bấm thích, thả tim", en: "click Like", hv: "điểm tán", image: img("w-dianzan"), ex: [["我给你的照片点赞了。", "Tôi thả tim ảnh của bạn rồi."]] },
        ],
        grammar: [
          { title: "让 / 叫 + ai + làm: bị, được", formula: ["đồ vật","让 / 叫 + người","(给) + động từ","phần còn lại"], image: img("w-dianzan"),
            vi: "Như 被 nhưng dùng khi nói chuyện. Sau 让 / 叫 phải nói rõ ai làm.",
            arrows: [
              { from: "小明把门关上了。", to: "门叫小明给关上了。", why: "Cái cửa lên đầu câu." },
              { from: "我把月饼都吃了。", to: "不好意思，月饼都让我吃了。", why: "Bánh bị tôi ăn hết." },
              { from: "视频让放到了互联网上。", to: "视频让我同学放到了互联网上。", why: "Khác 被: không được bỏ người làm.", fix: true },
            ],
            ex: [["后来这个视频让我同学放到了互联网上。","Sau đó đoạn phim được bạn tôi đăng lên mạng."]],
          },
        ],
        strokes: ["演","赞"],
      },
      {
        id: "3", time: "课文 3", zh: "科技的影响", tone: "kē jì de yǐng xiǎng", title: "Công nghệ đổi khác ra sao?", say: "科技到底对世界产生了怎样的影响？", map: "科技的影响", app: "Kính AI",
        place: "Bài đọc kể lại buổi trò chuyện của ba bạn. 绿色经济: phát triển kinh tế mà vẫn bảo vệ môi trường.", image: img("scene-3"), book: "Sách trang 91 đến 93", letter: "bài đọc",
        dialogue: [
          ["xiaoyu","安妮骑共享单车到了白家月、陈天中的学校，三人从共享单车聊到AI眼镜和3D打印机，从绿色经济聊到上门经济。","An Ni đi xe đạp chung đến trường của Bạch Gia Nguyệt và Trần Thiên Trung. Ba bạn nói từ xe đạp chung đến kính AI và máy in 3D, từ kinh tế xanh đến dịch vụ tận nhà."],
          ["xiaoyu","科技到底对世界产生了怎样的影响？他们都认为，科技确实改变了人们的生活。","Rốt cuộc công nghệ ảnh hưởng tới thế giới thế nào? Cả ba đều cho rằng công nghệ đúng là đã thay đổi đời sống con người."],
          ["xiaoyu","接着，安妮给大家看了她和同学们拍的短视频。安妮说，短视频是用手机拍的，他们装了一些免费的App，仅用几天就拍完了。","Tiếp đó An Ni cho mọi người xem đoạn phim ngắn cô và các bạn quay. An Ni nói phim quay bằng điện thoại, họ cài vài App miễn phí, chỉ mấy ngày là quay xong."],
          ["xiaoyu","视频里，小语做的小吃丰富多样，看起来好吃极了。","Trong phim, món ăn vặt Tiểu Ngữ làm phong phú đa dạng, trông ngon vô cùng."],
          ["xiaoyu","短视频推出后，大家认为非常精彩，白家月和陈天中看后也特别喜欢，并且表示支持他们拍更多的视频。","Phim ra mắt xong, ai cũng thấy rất hay. Bạch Gia Nguyệt và Trần Thiên Trung xem xong cũng rất thích và nói ủng hộ họ quay thêm."],
        ],
        words: [
          { zh: "AI眼镜", py: "yǎnjìng", pos: "danh từ", vi: "kính AI", en: "AI glasses", hv: "nhãn kính", image: img("w-aiyanjing"), ex: [["他戴着AI眼镜看地图。", "Anh ấy đeo kính AI xem bản đồ."]] },
          { zh: "3D打印机", py: "dǎyìnjī", pos: "danh từ", vi: "máy in 3D", en: "3D printer", hv: "đả ấn cơ", image: img("w-dayinji"), ex: [["这个杯子是3D打印机做的。", "Cái cốc này do máy in 3D làm."]] },
          { zh: "上门", py: "shàngmén", pos: "động từ", vi: "đến tận nhà", en: "call at sb's home", hv: "thượng môn", image: img("w-shangmen"), ex: [["厨师可以上门做饭。", "Đầu bếp có thể đến tận nhà nấu ăn."]] },
          { zh: "到底", py: "dàodǐ", pos: "phó từ", vi: "rốt cuộc", en: "used in questions for emphasis", hv: "đáo để", image: img("w-daodi"), ex: [["你到底去不去？", "Rốt cuộc bạn có đi không?"]] },
          { zh: "仅", py: "jǐn", pos: "phó từ", vi: "chỉ", en: "only", hv: "cẩn", image: img("w-jin"), ex: [["这件衣服仅五十块。", "Cái áo này chỉ năm mươi tệ."]] },
          { zh: "多样", py: "duōyàng", pos: "tính từ", vi: "đa dạng", en: "various", hv: "đa dạng", image: img("w-duoyang"), ex: [["这里的小吃丰富多样。", "Món ăn vặt ở đây phong phú đa dạng."]] },
          { zh: "推出", py: "tuīchū", pos: "động từ", vi: "ra mắt, tung ra", en: "release; introduce", hv: "thôi xuất", image: img("w-tuichu"), ex: [["公司推出了新手机。", "Công ty đã ra mắt điện thoại mới."]] },
        ],
        grammar: [
          { title: "到底: rốt cuộc", formula: ["ai","到底","câu hỏi"], image: img("w-daodi"),
            vi: "Hỏi cho ra lẽ. Chỉ dùng trong câu hỏi, không dùng với 吗.",
            arrows: [
              { from: "你们来不来？", to: "你们到底还来不来？", why: "Sốt ruột, muốn câu trả lời." },
              { from: "你是怎么想的？", to: "你到底是怎么想的？为什么不同意？", why: "到底 đứng trước động từ." },
              { from: "你到底去吗？", to: "你到底去不去？", why: "Đi với 去不去, 谁, 怎么… chứ không đi với 吗.", fix: true },
            ],
            ex: [["科技到底对世界产生了怎样的影响？","Rốt cuộc công nghệ ảnh hưởng tới thế giới thế nào?"]],
          },
        ],
        strokes: ["底","镜"],
      },
      {
        id: "4", time: "课文 4", zh: "上门经济", tone: "shàng mén jīng jì", title: "Dịch vụ đến tận nhà", say: "她需要经常出差，然而又很担心猫的安全。", map: "上门经济", app: "Đến tận nhà",
        place: "Bài đọc về một kiểu dịch vụ mới ở Trung Quốc: đặt trên mạng, người đến tận nhà.", image: img("scene-4"), book: "Sách trang 93 đến 97", letter: "bài đọc",
        dialogue: [
          ["xiaoyu","随着互联网技术的发展，现在又出现了一种新的服务方式——上门经济，就是预约者通过网上预约，让服务人员在合适的时间到家里或者约好的地点服务，服务内容有上门做饭、照顾小动物、取东西等。","Cùng với sự phát triển của công nghệ Internet, giờ lại có thêm một kiểu dịch vụ mới là kinh tế tận nhà: khách đặt hẹn trên mạng để nhân viên đến nhà hoặc nơi đã hẹn vào giờ thích hợp, ví dụ nấu ăn, chăm thú nhỏ, lấy đồ hộ."],
          ["xiaoyu","赵女士养了一只猫，由于工作等原因，她需要经常出差，然而又很担心猫的安全。","Cô Triệu nuôi một con mèo. Vì công việc và những lý do khác, cô thường phải đi công tác, thế nhưng lại rất lo cho mèo."],
          ["xiaoyu","有了上门服务后，她觉得方便多了，不必再找亲戚帮忙。","Từ khi có dịch vụ tận nhà, cô thấy tiện hơn nhiều, không cần nhờ họ hàng nữa."],
          ["xiaoyu","每次出差，在网上预约并支付费用后，服务人员就会按她提出的要求上门照顾小猫，大大减轻了她的压力，赵女士也特别满意。","Mỗi lần đi công tác, cô đặt và trả phí trên mạng, nhân viên sẽ đến nhà chăm mèo theo yêu cầu, giảm hẳn áp lực cho cô, cô cũng rất hài lòng."],
          ["xiaoyu","当然，上门经济也有一些问题，特别是现有服务人员有些还不够专业，需要重新学习，提高服务质量。","Tất nhiên kinh tế tận nhà cũng có vài vấn đề, nhất là một số nhân viên hiện có chưa đủ chuyên nghiệp, cần học lại để nâng chất lượng."],
        ],
        words: [
          { zh: "预约", py: "yùyuē", pos: "động từ", vi: "đặt hẹn trước", en: "make an appointment", hv: "dự ước", image: img("w-yuyue"), ex: [["看医生要先预约。", "Khám bác sĩ phải hẹn trước."]] },
          { zh: "取", py: "qǔ", pos: "động từ", vi: "lấy, nhận", en: "take; fetch", hv: "thủ", image: img("w-qu"), ex: [["我下楼取快递。", "Tôi xuống nhà lấy hàng."]] },
          { zh: "原因", py: "yuányīn", pos: "danh từ", vi: "nguyên nhân, lý do", en: "reason", hv: "nguyên nhân", image: img("w-yuanyin"), ex: [["他没告诉我原因。", "Anh ấy không nói lý do cho tôi."]] },
          { zh: "然而", py: "rán’ér", pos: "liên từ", vi: "thế nhưng", en: "however", hv: "nhiên nhi", image: img("w-raner"), ex: [["他很努力，然而没有成功。", "Anh ấy rất cố gắng, thế nhưng không thành công."]] },
          { zh: "不必", py: "búbì", pos: "phó từ", vi: "không cần", en: "not necessarily", hv: "bất tất", image: img("w-bubi"), ex: [["你不必担心我。", "Bạn không cần lo cho tôi."]] },
          { zh: "亲戚", py: "qīnqi", pos: "danh từ", vi: "họ hàng", en: "relative", hv: "thân thích", image: img("w-qinqi"), ex: [["过年时亲戚们都来了。", "Tết đến họ hàng đều tới."]] },
          { zh: "按", py: "àn", pos: "giới từ, động từ", vi: "theo; ấn", en: "according to; press", hv: "án", image: img("w-an"), ex: [["请按说明做。", "Xin làm theo hướng dẫn."]] },
          { zh: "提出", py: "tíchū", pos: "động từ", vi: "đưa ra, nêu ra", en: "propose", hv: "đề xuất", image: img("w-tichu"), ex: [["他提出了一个好建议。", "Anh ấy đưa ra một đề nghị hay."]] },
          { zh: "大大", py: "dàdà", pos: "phó từ", vi: "rất nhiều, hẳn", en: "greatly", hv: "đại đại", image: img("w-dada"), ex: [["新路大大方便了大家。", "Con đường mới giúp mọi người tiện hơn hẳn."]] },
          { zh: "现有", py: "xiànyǒu", pos: "tính từ", vi: "hiện có", en: "readily available", hv: "hiện hữu", image: img("w-xianyou"), ex: [["现有的椅子不够。", "Số ghế hiện có không đủ."]] },
        ],
        grammar: [
          { title: "……，然而……: thế nhưng", formula: ["điều đang nghĩ","，然而","điều trái lại"], image: img("w-raner"),
            vi: "Như 但是, dùng nhiều khi viết. Đứng đầu vế sau.",
            arrows: [
              { from: "她要出差，但是很担心猫。", to: "她需要经常出差，然而又很担心猫的安全。", why: "Văn viết hơn 但是." },
              { from: "春天应该是花开的季节，花没开。", to: "春天应该是花开的季节，然而现在花都没开。", why: "Khác với điều mình tưởng." },
              { from: "他很努力，他然而没有成功。", to: "他很努力，然而没有成功。", why: "然而 đứng đầu vế, không đứng sau chủ ngữ.", fix: true },
            ],
            ex: [["由于工作等原因，她需要经常出差，然而又很担心猫的安全。","Vì công việc và các lý do khác, cô thường phải đi công tác, thế nhưng lại rất lo cho mèo."]],
          },
        ],
        fill: [
          ["请大家___一下，我手里拿的是什么东西？","猜","Mọi người đoán xem tôi cầm gì trong tay?"],
          ["由于早上起晚了，他们___没赶上飞机。","差点儿","Vì dậy muộn, họ suýt lỡ chuyến bay."],
          ["___让我们的生活越来越方便。","互联网","Internet làm cuộc sống của chúng ta ngày càng tiện."],
          ["你用吧，___还给我了，我还有一把。","不必","Bạn cứ dùng đi, không cần trả tôi, tôi còn một cái nữa."],
          ["我去___个快递，你想吃什么？","取","Tôi đi lấy hàng, bạn muốn ăn gì?"],
        ],
        look: [
          { image: img("look-1"), zh: "我们___正在讨论作业。", a: "小组", vi: "Nhóm tôi đang bàn bài tập." },
          { image: img("look-2"), zh: "过节时，___们都来了。", a: "亲戚", vi: "Ngày lễ, họ hàng đều đến." },
          { image: img("look-3"), zh: "她去银行___。", a: "办事", vi: "Cô ấy ra ngân hàng lo việc." },
          { image: img("look-4"), zh: "他推着车往___走。", a: "出口", vi: "Anh ấy đẩy xe về phía lối ra." },
        ],
        pairTitle: "Công nghệ giúp gì cho bạn?",
        pair: [["你觉得科技到底改变了什么？","Bạn thấy rốt cuộc công nghệ thay đổi điều gì?"],["买东西方便多了，不必出门。","Mua đồ tiện hơn nhiều, không cần ra khỏi nhà."],["我上个月用了上门服务，有人来照顾小狗。","Tháng trước mình dùng dịch vụ tận nhà, có người đến chăm cún."],["费用高不高？怎么预约？","Phí có cao không? Đặt thế nào?"],["不高，扫一下二维码，在网上预约就行了！","Không cao, quét mã QR rồi đặt trên mạng là được!"]],
        strokes: ["预","取"],
      },
    ],

    walk: {
      intro: "Một ngày dùng công nghệ. Mỗi câu đúng in xong một lớp.", got: "In xong!",
      stops: [
        { time: "Bến xe", vi: "Kể: dắt xe thêm một đoạn ngắn.", a: "我又推了一小段。", o: ["我又推了小一段。","我又推了一段小。"] },
        { time: "Cạnh xe đạp", vi: "Chỉ bạn cách mở khoá xe.", a: "对着二维码扫一下。", o: ["扫一下对着二维码的。","二维码对着扫一下你。"] },
        { time: "Lớp học", vi: "Kể: phim được bạn mình đăng lên mạng.", a: "视频让我同学放到了网上。", o: ["视频让放到了网上。","我同学让视频放到了网上。"] },
        { time: "Ở nhà", vi: "Bánh hết rồi. Nhận là mình ăn.", a: "不好意思，月饼让我吃了。", o: ["不好意思，我让月饼吃了。","不好意思，让月饼我吃了。"] },
        { time: "Cửa hàng", vi: "Sốt ruột hỏi bạn rốt cuộc có mua không.", a: "你到底买不买？", o: ["你到底买吗？","到底买你不买吗？"] },
        { time: "Sân bay", vi: "Viết: hay đi công tác, thế nhưng lo cho mèo.", a: "她经常出差，然而很担心猫。", o: ["她经常出差，她然而很担心猫。","然而她经常出差，很担心猫。"] },
      ],
      all: "Cả sáu lớp đã in xong. Bạn dùng công nghệ giỏi lắm!", some: "Mới in {n} lớp. Thử lại để in đủ sáu lớp nhé.",
    },

    cando: [
      ["Nói nhiều hay ít theo cảm nhận.","我吃了一大碗面条儿。"],
      ["Chỉ cách quét mã, đăng ký.","对着二维码扫一下就可以了。"],
      ["Kể vật gì bị ai làm sao.","门叫小明给关上了。"],
      ["Hỏi cho ra lẽ.","你到底是怎么想的？"],
      ["Viết hai ý trái nhau.","他很努力，然而没有成功。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Trưa nay tôi ăn hẳn một tô mì to.", a: "中午我吃了一大碗面条儿。", o: ["中午我吃了大一碗面条儿。","中午我吃了一碗大的面条儿。"] },
      { id: "q2", l: 1, mode: "listen", say: "对着二维码扫一下就可以了。", q: "Nghe. Phải làm gì?", a: "quét mã QR", o: ["gọi điện thoại","trả tiền mặt"] },
      { id: "q3", l: 1, mode: "order", q: "Hai bạn đoán xem mình đến bằng gì?", a: ["你们猜","我是","怎么","过来的？"] },
      { id: "q4", l: 1, mode: "mc", q: "第一次使用，要先在App上___。", a: "注册", o: ["出口","办事"] },
      { id: "q5", l: 1, mode: "tone", say: "费用", q: "Nghe và chọn pinyin đúng.", a: "fèiyong", o: ["féiyong","fēiyong"] },
      { id: "q6", l: 1, mode: "tf", q: "安妮先骑车，然后坐公交车。", a: "Sai", why: "她先坐的公交车，然后骑共享单车。" },
      { id: "q7", l: 1, mode: "mc", q: "不知道怎么用，就看看___吧。", a: "说明", o: ["费用","单车"] },
      { id: "q8", l: 2, mode: "mc", q: "Cửa bị Tiểu Minh đóng lại rồi.", a: "门叫小明给关上了。", o: ["门叫给关上了。","小明叫门给关上了。"] },
      { id: "q9", l: 2, mode: "listen", say: "我差点儿忘了今天有会议。", q: "Nghe. Người này có quên họp không?", a: "suýt quên, nhưng nhớ ra", o: ["quên hẳn","không có họp"] },
      { id: "q10", l: 2, mode: "order", q: "Đoạn phim được bạn tôi đăng lên mạng.", a: ["视频","让我同学","放到了","互联网上。"] },
      { id: "q11", l: 2, mode: "mc", q: "她在电影里___一个厨师。", a: "演", o: ["拍","讨论"] },
      { id: "q12", l: 2, mode: "tone", say: "著名", q: "Nghe và chọn pinyin đúng.", a: "zhùmíng", o: ["zhúmíng","zhùmǐng"] },
      { id: "q13", l: 2, mode: "tf", q: "安妮的小组拍了介绍中国美食的视频。", a: "Đúng" },
      { id: "q14", l: 2, mode: "mc", q: "你的照片真漂亮，我要给你___！", a: "点赞", o: ["小吃","各地"] },
      { id: "q15", l: 3, mode: "mc", q: "Rốt cuộc bạn nghĩ thế nào?", a: "你到底是怎么想的？", o: ["你是怎么想的到底？","你到底是怎么想的吗？"] },
      { id: "q16", l: 3, mode: "listen", say: "他们仅用几天就拍完了。", q: "Nghe. Quay phim mất bao lâu?", a: "chỉ mấy ngày", o: ["mấy tháng","một năm"] },
      { id: "q17", l: 3, mode: "order", q: "Công ty đã ra mắt điện thoại mới.", a: ["公司","推出了","新","手机。"] },
      { id: "q18", l: 3, mode: "mc", q: "这里的小吃丰富___，我都想试试。", a: "多样", o: ["上门","到底"] },
      { id: "q19", l: 3, mode: "tone", say: "推出", q: "Nghe và chọn pinyin đúng.", a: "tuīchū", o: ["tuíchū","tuīchú"] },
      { id: "q20", l: 3, mode: "tf", q: "短视频是用手机拍的。", a: "Đúng" },
      { id: "q21", l: 3, mode: "mc", q: "不用出门，厨师可以___做饭。", a: "上门", o: ["推出","仅"] },
      { id: "q22", l: 4, mode: "mc", q: "Anh ấy rất cố gắng, thế nhưng không thành công.", a: "他很努力，然而没有成功。", o: ["他很努力，他然而没有成功。","然而他很努力，没有成功。"] },
      { id: "q23", l: 4, mode: "listen", say: "看医生要先在网上预约。", q: "Nghe. Muốn khám bác sĩ phải làm gì trước?", a: "hẹn trên mạng", o: ["gọi họ hàng","xếp hàng ở cửa"] },
      { id: "q24", l: 4, mode: "order", q: "Cô ấy không cần nhờ họ hàng nữa.", a: ["她","不必再","找亲戚","帮忙。"] },
      { id: "q25", l: 4, mode: "mc", q: "你___说明一步一步做就行了。", a: "按", o: ["取","提出"] },
      { id: "q26", l: 4, mode: "tone", say: "原因", q: "Nghe và chọn pinyin đúng.", a: "yuányīn", o: ["yuǎnyīn","yuányín"] },
      { id: "q27", l: 4, mode: "tf", q: "赵女士对上门服务不满意。", a: "Sai", why: "她特别满意。" },
      { id: "q28", l: 4, mode: "mc", q: "新技术___减轻了我们的压力。", a: "大大", o: ["现有","原因"] },
    ],

    /* six things to print: button, sentence, Vietnamese */
    print: [["单车", "她骑共享单车，又推了一小段。", "Cô ấy đạp xe chung, rồi dắt thêm một đoạn ngắn."], ["二维码", "对着二维码扫一下就可以了。", "Chĩa vào mã QR quét một cái là được."], ["短视频", "这个视频让我同学放到了互联网上。", "Đoạn phim này được bạn tôi đăng lên mạng."], ["眼镜", "这个AI眼镜到底怎么用？", "Rốt cuộc cái kính AI này dùng thế nào?"], ["快递", "我的快递让邻居给取走了。", "Bưu kiện của tôi được hàng xóm lấy giúp rồi."], ["小猫", "她经常出差，然而不必担心小猫。", "Cô ấy hay đi công tác, thế nhưng không phải lo cho mèo."]],
    size: [["一碗面条儿", "一大碗面条儿", "Một tô mì to."], ["一杯咖啡", "一小杯咖啡", "Một cốc cà phê nhỏ xíu."], ["一桌菜", "一大桌菜", "Cả một bàn đầy món."], ["一包巧克力", "一大包巧克力", "Hẳn một gói sô-cô-la to."]],
    passive: [["小李把鞋买走了。", "鞋让小李给买走了。", "Đôi giày bị Tiểu Lý mua mất rồi."], ["小猫把杯子打破了。", "杯子叫小猫给打破了。", "Cái cốc bị mèo làm vỡ rồi."], ["弟弟把蛋糕吃了。", "蛋糕让弟弟给吃了。", "Bánh bị em trai ăn mất rồi."]],
    ask: [["你们来不来？", "你们到底来不来？", "Rốt cuộc các bạn có đến không?"], ["这是谁拍的？", "这到底是谁拍的？", "Rốt cuộc cái này ai quay?"], ["你为什么不同意？", "你到底为什么不同意？", "Rốt cuộc vì sao bạn không đồng ý?"]],
    but: [["他很想出去旅行，……", "然而没有时间。", "然而他很高兴。"], ["春天到了，……", "然而花都没开。", "然而花都开了。"], ["我们计划了一周，……", "然而天下起了大雨。", "然而天气很好。"]],
    talk: [["以前买东西要出门。", "Trước đây mua đồ phải ra ngoài."], ["现在在网上就能买。", "Giờ mua trên mạng được."], ["以前看医生要等很久。", "Trước đây khám bệnh phải đợi lâu."], ["现在可以先预约。", "Giờ có thể hẹn trước."]],
  };
  const U = window.PCA_UNIT;
  /* the things the printer makes; every one stands on y = 0, 260 wide at most */
  const c = "#ff5e4d", d = "#06282f", w = "#ffffff", y = "#ffd166", st = `stroke="${d}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"`;
  const qr = () => { const on = "1110101111000100010011101110101010100111010111011001001110111"; let o = ""; for (let i = 0; i < 49; i++) if (on[i] === "1") o += `<rect x="${-77 + (i % 7) * 22}" y="${-187 + Math.floor(i / 7) * 22}" width="22" height="22" fill="${d}"/>`; return o; };
  U.things = [
    `<g fill="none" ${st}><circle cx="-78" cy="-50" r="46"/><circle cx="82" cy="-50" r="46"/><path d="M-78-50l32-74h84l-42 74zM-46-124L-4-50" stroke="${c}" stroke-width="13"/><path d="M82-50L48-150h26M-50-132l-8-20m-20 0h38"/></g><circle cx="-4" cy="-50" r="12" fill="${d}"/>`,
    `<rect x="-100" y="-210" width="200" height="200" rx="18" fill="${w}" ${st}/>${qr()}<path d="M-60-8h120" ${st}/>`,
    `<rect x="-66" y="-246" width="132" height="244" rx="22" fill="${d}"/><rect x="-54" y="-222" width="108" height="194" rx="8" fill="${y}"/><path d="M-22-160l52 32-52 32z" fill="${c}" ${st}/><path d="M-40-50h80" stroke="${w}" stroke-width="9" stroke-linecap="round"/>`,
    `<g ${st}><path d="M-120-92l-6-66 40-12M120-92l6-66-40-12" fill="none"/><rect x="-124" y="-104" width="104" height="80" rx="28" fill="${c}"/><rect x="20" y="-104" width="104" height="80" rx="28" fill="${c}"/><path d="M-20-76q20-18 40 0" fill="none"/></g><path d="M-98-76l26 26M46-76l26 26" stroke="${w}" stroke-width="9" stroke-linecap="round"/><path d="M-124-6h248" stroke="${d}" stroke-width="7" stroke-linecap="round"/>`,
    `<path d="M-104-150L0-190l104 40v116L0 0l-104-34z" fill="${y}" ${st}/><path d="M-104-150L0-114l104-36M0-114V0" fill="none" ${st}/><path d="M-54-170L52-132v44" fill="none" stroke="${c}" stroke-width="16"/>`,
    `<g ${st}><path d="M74-24c54 2 54-66 22-84" fill="none"/><path d="M-70-6c-12-84 20-116 70-116s82 32 70 116z" fill="${w}"/><path d="M-62-196l8-54 36 26h36l36-26 8 54c4 46-24 74-62 74s-66-28-62-74z" fill="${w}"/></g><path d="M-62-196l8-54 36 26z" fill="${c}" ${st}/><circle cx="-24" cy="-178" r="7" fill="${d}"/><circle cx="24" cy="-178" r="7" fill="${d}"/><path d="M-10-158q10 10 20 0" fill="none" ${st}/><path d="M-46-116h92" stroke="${c}" stroke-width="14" stroke-linecap="round"/>`];
  /* the printer: frame, spool, rail and nozzle, thing i on the plate (null = empty plate) */
  U.printer = (i) => `<svg class="prn" viewBox="0 0 560 520" aria-hidden="true"><path d="M70 470V40h420v430" fill="none" stroke="#06282f" stroke-width="22" stroke-linejoin="round"/><rect x="30" y="462" width="500" height="42" rx="12" fill="#06282f"/><rect x="120" y="440" width="320" height="16" rx="6" fill="#ffffff"/><g class="spool"><circle cx="490" cy="70" r="46" fill="#ff5e4d"/><circle cx="490" cy="70" r="17" fill="#06282f"/><path d="M490 24v18M490 98v18M444 70h18M518 70h18" stroke="#06282f" stroke-width="6"/></g>${i == null ? "" : `<g transform="translate(280 438)"><g class="thing">${U.things[i]}</g></g>`}<g class="rail"><path d="M80 0h400" stroke="#06282f" stroke-width="12"/><g class="nozzle"><rect x="246" y="-26" width="68" height="46" rx="10" fill="#ffffff" stroke="#06282f" stroke-width="8"/><path d="M262 20h36l-12 24h-12z" fill="#ff5e4d" stroke="#06282f" stroke-width="7" stroke-linejoin="round"/></g></g></svg>`;
  U.extraSay = [...U.print.map((r) => r[1]), ...U.size.flatMap((r) => [r[0], r[1]]), ...U.passive.flatMap((r) => [r[0], r[1]]), ...U.ask.flatMap((r) => [r[0], r[1]]), ...U.but.flatMap((r) => [r[0].replace("，……", "，"), r[1], r[2]]), ...U.talk.map((r) => r[0]), "你想打印什么？", "你们猜！", "快来点赞！", "到底怎么用？", "方便多了！", "科技改变生活！", "科技让生活更方便！"];
})();
