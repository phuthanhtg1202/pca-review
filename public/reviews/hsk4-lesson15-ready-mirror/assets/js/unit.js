/* HSK 4B Lesson 15, 我去应聘了. All content of the review page and the presentation. Source: 新HSK教程 4下, pages 50–60. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk4-lesson15-ready-mirror", course: "HSK 4B", lesson: "Bài 15",
      title: "我去应聘了", titlePy: "wǒ qù yìng pìn le", titleVi: "Tôi đi xin việc rồi",
      hero: "不论结果怎么样，肯定有帮助！", line: "Ngày mai phỏng vấn. Giúp Lý Văn chỉnh trang trước gương nhé.",
      about: "再也不 / 再也没, 由, 把 + động từ lặp, A不如B. Trang là một tấm gương lớn: chạm từng việc, người trong gương gọn gàng dần cho buổi phỏng vấn. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#2746d8", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: {"concept":"a big oval mirror in a cobalt room, the evening before a job interview","navigation":"an application tracker, passed steps are filled","signature":"six small jobs, each one changes the person in the mirror","fonts":["Epilogue","LXGW WenKai GB","Andika"],"palette":["#2746d8","#101a4d","#eaf0ff","#ff8a3d","#c9d4dc"]},
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "聘": "pìn", "虑": "lǜ", "填": "tián", "理": "lǐ", "镜": "jìng", "获": "huò", "并": "bìng", "厂": "chǎng", "职": "zhí", "课文": "kè wén", "你好": "nǐ hǎo", "大家": "dà jiā", "学生": "xué shēng", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "李": "Lǐ", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "种": "zhòng", "我": "wǒ", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "请": "qǐng", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "两个": "liǎng gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "本": "běn", "书": "shū", "三": "sān", "六": "liù", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "会": "huì", "新": "xīn", "真": "zhēn", "去": "qù", "些": "xiē", "手机": "shǒu jī", "非常": "fēi cháng", "怎么": "zěn me", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "在": "zài", "店": "diàn", "电": "diàn", "学校": "xué xiào", "前": "qián", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "那": "nà", "玩": "wán", "售货员": "shòu huò yuán", "商店": "shāng diàn", "衣服": "yī fu", "这家": "zhè jiā", "这个": "zhè ge", "衣": "yī", "果": "guǒ", "中": "zhōng", "还是": "hái shì", "我们": "wǒ men", "他": "tā", "还": "hái", "忙": "máng", "和": "hé", "爸爸": "bà ba", "呢": "ne", "做": "zuò", "饭": "fàn", "电话": "diàn huà", "他们": "tā men", "坐": "zuò", "上课": "shàng kè", "里": "li", "后": "hòu", "上": "shàng", "到": "dào", "医生": "yī shēng", "学习": "xué xí", "时候": "shí hou", "知道": "zhī dào", "找": "zhǎo", "车": "chē", "大学": "dà xué", "医": "yī", "昨天": "zuó tiān", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "学生们": "xué shēng men", "觉": "jiào", "床": "chuáng", "开": "kāi", "知": "zhī", "工作": "gōng zuò", "上班": "shàng bān", "日": "rì", "班": "bān", "医院": "yī yuàn", "下": "xià", "院": "yuàn", "工": "gōng", "这里": "zhè lǐ", "下雨": "xià yǔ", "雨": "yǔ", "了": "le", "有点儿": "yǒu diǎn r", "觉得": "jué de", "来": "lái", "药": "yào", "热": "rè", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "打": "dǎ", "月": "yuè", "晚饭": "wǎn fàn", "问题": "wèn tí", "服务员": "fú wù yuán", "给": "gěi", "天中": "Tiān zhōng", "陈": "Chén", "中国": "Zhōng guó", "国": "guó", "明天": "míng tiān", "年": "nián", "写": "xiě", "都": "dōu", "话": "huà", "听": "tīng", "早": "zǎo", "上学": "shàng xué", "晚": "wǎn", "下午": "xià wǔ", "很多": "hěn duō", "同学们": "tóng xué men", "九": "jiǔ", "爱": "ài", "哪个": "nǎ ge", "今年": "jīn nián", "小时": "xiǎo shí", "时间": "shí jiān", "接": "jiē", "时": "shí", "点儿": "diǎn r", "对不起": "duì bu qǐ", "姓": "xìng", "名": "míng", "叫": "jiào", "加": "jiā", "完": "wán", "谁": "shéi", "多大": "duō dà", "现在": "xiàn zài", "事": "shì", "一天": "yì tiān", "只": "zhī", "第": "dì", "游": "yóu", "间": "jiān", "帮": "bāng", "介": "jiè", "就": "jiù", "让": "ràng", "次": "cì", "已经": "yǐ jīng", "过": "guò", "教": "jiào", "啊": "a", "起": "qǐ", "样": "yàng", "试": "shì", "更": "gèng", "面": "miàn", "准备": "zhǔn bèi", "刘爷爷": "Liú yé ye", "爸": "bà", "地": "de", "得": "de", "比": "bǐ", "门": "mén", "笔": "bǐ", "错": "cuò", "题": "tí", "考": "kǎo", "这次": "zhè cì", "准备好": "zhǔn bèi hǎo", "还没": "hái méi", "开始": "kāi shǐ", "身": "shēn", "别": "bié", "息": "xi", "这么": "zhè me", "条": "tiáo", "所以": "suǒ yǐ", "跟": "gēn", "服": "fú", "步": "bù", "跑": "pǎo", "运动": "yùn dòng", "跑步": "pǎo bù", "离": "lí", "近": "jìn", "头": "tóu", "动": "dòng", "着": "zhe", "慢": "màn", "进": "jìn", "最": "zuì", "最近": "zuì jìn", "没去": "méi qù", "儿": "ér", "情": "qíng", "出": "chū", "每": "měi", "每天": "měi tiān", "等": "děng", "事情": "shì qing", "正": "zhèng", "一次": "yí cì", "网": "wǎng", "累": "lèi", "因为": "yīn wèi", "告诉": "gào su", "小李": "Xiǎo Lǐ", "跳": "tiào", "远": "yuǎn", "起来": "qǐ lái", "这样": "zhè yàng", "位": "wèi", "忘": "wàng", "长": "cháng", "姓名": "xìng míng", "张": "zhāng", "出门": "chū mén", "以后": "yǐ hòu", "对了": "duì le", "一条": "yì tiáo", "不到": "bú dào", "没去过": "méi qù guo", "的时候": "de shí hou", "发": "fā", "爱好": "ài hào", "一到": "yí dào", "他还在": "tā hái zài", "周": "zhōu", "照": "zhào", "子": "zi", "早就": "zǎo jiù", "着急": "zháo jí", "短": "duǎn", "发现": "fā xiàn", "不见": "bú jiàn", "清": "qīng", "努": "nǔ", "方": "fāng", "又": "yòu", "还有": "hái yǒu", "兴趣": "xìng qù", "先": "xiān", "游戏": "yóu xì", "什": "shén", "么": "me", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "你的": "nǐ de", "校": "xiào", "兴": "xìng", "常": "cháng", "成": "chéng", "认": "rèn", "识": "shi", "到了": "dào le", "练": "liàn", "比赛": "bǐ sài", "把": "bǎ", "收": "shōu", "不难": "bù nán", "书上": "shū shàng", "认真": "rèn zhēn", "作业": "zuò yè", "遍": "biàn", "难": "nán", "页": "yè", "法": "fǎ", "看到": "kàn dào", "用": "yòng", "下周": "xià zhōu", "才": "cái", "自": "zì", "铁": "tiě", "急": "jí", "决": "jué", "准": "zhǔn", "现": "xiàn", "喜": "xǐ", "欢": "huān", "司": "sī", "昨": "zuó", "期": "qī", "查": "chá", "为": "wèi", "同事": "tóng shì", "园": "yuán", "注": "zhù", "突": "tū", "公园": "gōng yuán", "每个": "měi gè", "天热": "tiān rè", "常常": "cháng cháng", "单": "dān", "参": "cān", "不同": "bù tóng", "邻居": "lín jū", "然": "rán", "信": "xìn", "表": "biǎo", "视": "shì", "安": "ān", "紧": "jǐn", "还没有": "hái méi yǒu", "节": "jié", "解": "jiě", "经": "jīng", "搬": "bān", "久": "jiǔ", "段": "duàn", "鞋": "xié", "同意": "tóng yì", "多久": "duō jiǔ", "是啊": "shì a", "全": "quán", "意": "yì", "留": "liú", "活": "huó", "锻炼": "duàn liàn", "当": "dāng", "向": "xiàng", "屋子": "wū zi", "更好": "gèng hǎo", "不下雨": "bú xià yǔ", "那天": "nà tiān", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "过了": "guò le", "商": "shāng", "新的": "xīn de", "一共": "yí gòng", "练练": "liàn lian", "两个小时": "liǎng gè xiǎo shí", "任": "rèn", "程": "chéng", "专": "zhuān", "究": "jiū", "将": "jiāng", "语言": "yǔ yán", "更多": "gèng duō", "要是": "yào shi", "学好": "xué hǎo", "活动": "huó dòng", "直": "zhí", "提": "tí", "重": "zhòng", "学到": "xué dào", "交": "jiāo", "按": "àn", "护士": "hù shi", "别着急": "bié zháo jí", "有什么": "yǒu shén me", "优": "yōu", "还能": "hái néng", "管": "guǎn", "个人": "gè rén", "道": "dào", "够": "gòu", "各": "gè", "熟": "shú", "计划": "jì huà", "象": "xiàng", "脾气": "pí qi", "发脾气": "fā pí qi", "公": "gōng", "历": "lì", "产": "chǎn", "已": "yǐ", "盲": "máng", "通": "tōng", "缺": "quē", "垃圾": "lā jī", "明天见": "míng tiān jiàn", "太远": "tài yuǎn", "乱": "luàn", "联": "lián", "九点": "jiǔ diǎn", "算": "suàn", "这道": "zhè dào", "部": "bù", "社": "shè", "看法": "kàn fǎ", "并不": "bìng bù", "才会": "cái huì",
      "期中": "qī zhōng", "医药": "yī yào", "应聘": "yìng pìn", "招聘": "zhāo pìn", "实习": "shí xí", "考虑": "kǎo lǜ", "单位": "dān wèi", "毕业生": "bì yè shēng", "经历": "jīng lì", "消息": "xiāo xi", "报名": "bào míng", "填写": "tián xiě", "笔试": "bǐ shì", "面试": "miàn shì", "答": "dá", "由": "yóu", "部门": "bù mén", "负责人": "fù zé rén", "不论": "bú lùn", "肯定": "kěn dìng", "短信": "duǎn xìn", "激动": "jī dòng", "扔": "rēng", "理发": "lǐ fà", "镜子": "jìng zi", "自我": "zì wǒ", "能够": "néng gòu", "运用": "yùn yòng", "工厂": "gōng chǎng", "规定": "guī dìng", "课堂": "kè táng", "完全": "wán quán", "例如": "lì rú", "不如": "bù rú", "细节": "xì jié", "答案": "dá àn", "职业": "zhí yè", "盲盒": "máng hé", "究竟": "jiū jìng", "汽车": "qì chē", "仔细": "zǐ xì", "三种": "sān zhǒng", "不过": "bú guò", "再也不见过": "zài yě bú jiàn guo", "再也不去过": "zài yě bú qù guo", "李文": "Lǐ Wén", "小王": "Xiǎo Wáng", "期中考试": "qī zhōng kǎo shì", "考试": "kǎo shì", "再也没": "zài yě méi", "再也不": "zài yě bù", "再也不会": "zài yě bú huì", "这段时间": "zhè duàn shí jiān", "忙什么": "máng shén me", "一家": "yì jiā", "医药公司": "yī yào gōng sī", "公司": "gōng sī", "他们正在": "tā men zhèng zài", "正在": "zhèng zài", "实习生": "shí xí shēng", "这么早": "zhè me zǎo", "重视": "zhòng shì", "有没有": "yǒu méi yǒu", "提前": "tí qián", "锻炼一下": "duàn liàn yí xià", "一下": "yí xià", "积累": "jī lěi", "一些": "yì xiē", "经验": "jīng yàn", "结果": "jié guǒ", "希望": "xī wàng", "怎么应聘": "zěn me yìng pìn", "网上": "wǎng shang", "个人信息": "gè rén xìn xī", "信息": "xìn xī", "然后": "rán hòu", "通知": "tōng zhī", "参加": "cān jiā", "主要": "zhǔ yào", "专业知识": "zhuān yè zhī shi", "知识": "zhī shi", "专业": "zhuān yè", "没多久": "méi duō jiǔ", "看来": "kàn lái", "答得不错": "dá de bú cuò", "不错": "bú cuò", "面试得": "miàn shì de", "怎么样": "zěn me yàng", "有点儿紧张": "yǒu diǎn r jǐn zhāng", "紧张": "jǐn zhāng", "介绍": "jiè shào", "自己": "zì jǐ", "兴趣爱好": "xìng qù ài hào", "想法": "xiǎng fǎ", "听起来": "tīng qǐ lai", "挺": "tǐng", "正式": "zhèng shì", "有用": "yǒu yòng", "帮助": "bāng zhù", "一天下午": "yì tiān xià wǔ", "突然": "tū rán", "收到": "shōu dào", "一条短信": "yì tiáo duǎn xìn", "通过": "tōng guò", "下周一": "xià zhōu yī", "激动得": "jī dòng de", "扔到": "rēng dào", "床上": "chuáng shang", "屋子里": "wū zi li", "跳了起来": "tiào le qǐ lai", "之后的": "zhī hòu de", "几天": "jǐ tiān", "忙着": "máng zhe", "做各种准备": "zuò gè zhǒng zhǔn bèi", "各种": "gè zhǒng", "为了": "wèi le", "留个好印象": "liú gè hǎo yìn xiàng", "印象": "yìn xiàng", "理发店": "lǐ fà diàn", "头发": "tóu fa", "理了理": "lǐ le lǐ", "一身": "yì shēn", "打算": "dǎ suàn", "练一练": "liàn yi liàn", "练了练": "liàn le liàn", "在他看来": "zài tā kàn lái", "一个新的开始": "yí gè xīn de kāi shǐ", "一个": "yí gè", "不仅": "bù jǐn", "任务": "rèn wu", "完成": "wán chéng", "为将来": "wèi jiāng lái", "将来": "jiāng lái", "打下基础": "dǎ xià jī chǔ", "基础": "jī chǔ", "大学生": "dà xué shēng", "毕业前": "bì yè qián", "毕业": "bì yè", "地方": "dì fang", "熟悉": "shú xī", "内容": "nèi róng", "管理": "guǎn lǐ", "了解": "liǎo jiě", "适应": "shì yìng", "社会": "shè huì", "学到的": "xué dào de", "实际": "shí jì", "并不完全一样": "bìng bù wán quán yí yàng", "不完全一样": "bù wán quán yí yàng", "一样": "yí yàng", "有些": "yǒu xiē", "课本上": "kè běn shang", "一遍": "yí biàn", "只有": "zhǐ yǒu", "需要": "xū yào", "注意": "zhù yì", "找不到": "zhǎo bu dào", "只能": "zhǐ néng", "日常": "rì cháng", "慢慢": "màn màn", "理解": "lǐ jiě", "过程": "guò chéng", "认识": "rèn shi", "清楚": "qīng chu", "发展": "fā zhǎn", "方向": "fāng xiàng", "迟到": "chí dào", "出国": "chū guó", "打过": "dǎ guo", "见过": "jiàn guo", "去过": "qù guo", "解决": "jiě jué", "负责": "fù zé", "安排": "ān pái", "检查检查": "jiǎn chá jiǎn chá", "检查": "jiǎn chá", "交给": "jiāo gěi", "看了看": "kàn le kàn", "擦了擦": "cā le cā", "试了试": "shì le shì", "想了想": "xiǎng le xiǎng", "环境": "huán jìng", "公交": "gōng jiāo", "地铁": "dì tiě", "方便": "fāng biàn", "努力": "nǔ lì", "直接": "zhí jiē", "联系": "lián xì", "同不同意": "tóng bu tóng yì", "按照": "àn zhào", "好几天": "hǎo jǐ tiān", "还是没有": "hái shi méi yǒu", "没有": "méi yǒu", "这道题": "zhè dào tí", "垃圾桶": "lā jī tǒng", "瓶子": "píng zi", "太长了": "tài cháng le", "有点儿长": "yǒu diǎn r cháng", "皮鞋": "pí xié", "资料": "zī liào", "准备好了": "zhǔn bèi hǎo le", "优点": "yōu diǎn", "缺点": "quē diǎn", "为什么": "wèi shén me", "搬家": "bān jiā", "不同意": "bù tóng yì", "不能": "bù néng", "一定": "yí dìng", "不用": "bú yòng", "不知道": "bù zhī dào", "不够": "bú gòu", "一起": "yì qǐ", "不去": "bú qù", "不会": "bú huì", "当老师": "dāng lǎo shī",
    },

    cast: {
      tian: { zh: "陈天中", vi: "Trần Thiên Trung", image: "../_cast/assets/img/face-tian.webp", voice: "zh-CN-YunjianNeural" },
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
      xiaoyu: { zh: "小语", vi: "Tiểu Ngữ", image: "../_cast/assets/img/face-xiaoyu.webp", voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "再也没见过你", tone: "zài yě méi jiàn guo nǐ", title: "Dạo này bạn bận gì?", say: "期中考试后就再也没见过你了，你这段时间在忙什么呢？", map: "再也没见过你", app: "Sân trường",
        place: "Lý Văn đến trường Trần Thiên Trung, hai bạn vừa đi vừa nói chuyện.", image: img("scene-1"), book: "Sách trang 51 và 52",
        dialogue: [
          ["tian","李文，期中考试后就再也没见过你了，你这段时间在忙什么呢？","Lý Văn, thi giữa kỳ xong là không thấy cậu đâu nữa, dạo này cậu bận gì thế?"],
          ["liwen","我最近去一家医药公司应聘了，他们正在招聘实习生。","Gần đây mình đi xin việc ở một công ty dược, họ đang tuyển thực tập sinh."],
          ["tian","你这么早就考虑实习了？","Cậu tính chuyện thực tập sớm thế à?"],
          ["liwen","现在很多单位在招聘毕业生时，都很重视有没有实习经历，所以我想提前去锻炼一下，积累一些经验。","Giờ nhiều nơi khi tuyển sinh viên tốt nghiệp rất coi trọng có từng thực tập hay chưa, nên mình muốn đi rèn trước, tích luỹ chút kinh nghiệm."],
          ["tian","那现在有结果了吗？","Thế có kết quả chưa?"],
          ["liwen","我还在等消息，希望能有好结果。","Mình vẫn đang đợi tin, mong là kết quả tốt."],
        ],
        words: [
          { zh: "期中", py: "qīzhōng", pos: "danh từ", vi: "giữa kỳ", en: "midterm", hv: "kỳ trung", image: img("w-qizhong"), ex: [["期中考试难不难？", "Thi giữa kỳ có khó không?"]] },
          { zh: "医药", py: "yīyào", pos: "danh từ", vi: "y dược", en: "medicine", hv: "y dược", image: img("w-yiyao"), ex: [["他在医药公司工作。", "Anh ấy làm ở công ty dược."]] },
          { zh: "应聘", py: "yìngpìn", pos: "động từ", vi: "đi xin việc, ứng tuyển", en: "apply for a post", hv: "ứng sính", image: img("w-yingpin"), ex: [["我想去那家公司应聘。", "Tôi muốn ứng tuyển vào công ty đó."]] },
          { zh: "招聘", py: "zhāopìn", pos: "động từ", vi: "tuyển người", en: "recruit", hv: "chiêu sính", image: img("w-zhaopin"), ex: [["学校正在招聘老师。", "Trường đang tuyển giáo viên."]] },
          { zh: "实习", py: "shíxí", pos: "động từ", vi: "thực tập", en: "serve as an intern", hv: "thực tập", image: img("w-shixi"), ex: [["她在医院实习。", "Cô ấy thực tập ở bệnh viện."]] },
          { zh: "考虑", py: "kǎolǜ", pos: "động từ", vi: "cân nhắc", en: "consider", hv: "khảo lự", image: img("w-kaolü"), ex: [["让我考虑一下。", "Để tôi cân nhắc một chút."]] },
          { zh: "单位", py: "dānwèi", pos: "danh từ", vi: "cơ quan, nơi làm việc", en: "workplace", hv: "đơn vị", image: img("w-danwei"), ex: [["你在哪个单位工作？", "Bạn làm ở cơ quan nào?"]] },
          { zh: "毕业生", py: "bìyèshēng", pos: "danh từ", vi: "sinh viên tốt nghiệp", en: "graduate", hv: "tất nghiệp sinh", image: img("w-biyesheng"), ex: [["今年的毕业生很多。", "Năm nay sinh viên tốt nghiệp rất đông."]] },
          { zh: "经历", py: "jīnglì", pos: "danh từ, động từ", vi: "trải nghiệm; trải qua", en: "experience; undergo", hv: "kinh lịch", image: img("w-jingli"), ex: [["这是一次难忘的经历。", "Đây là một trải nghiệm khó quên."]] },
          { zh: "消息", py: "xiāoxi", pos: "danh từ", vi: "tin, tin tức", en: "news", hv: "tiêu tức", image: img("w-xiaoxi"), ex: [["有好消息吗？", "Có tin vui không?"]] },
        ],
        grammar: [
          { title: "再也不 / 再也没: không … nữa", formula: ["再也不 + động từ","再也没 + động từ + 过"], image: img("w-xiaoxi"),
            vi: "再也不: từ nay về sau không làm nữa. 再也没: từ đó đến giờ chưa làm lại.",
            arrows: [
              { from: "我以后不迟到了。", to: "我以后再也不迟到了。", why: "Hứa chắc cho tương lai." },
              { from: "考试后没见过你。", to: "考试后就再也没见过你了。", why: "Từ lúc đó đến giờ." },
              { from: "毕业后我再也不见过他。", to: "毕业后我再也没见过他。", why: "Chuyện từ trước đến giờ dùng 再也没.", fix: true },
            ],
            ex: [["我出国以后就再也没给他打过电话。","Từ khi ra nước ngoài tôi chưa gọi lại cho anh ấy lần nào."]],
          },
        ],
        chain: { frame: "我以后再也不___了。", vi: "Từ nay tôi không … nữa.", title: "Hứa nhé", items: [["迟到","Từ nay tôi không đến muộn nữa."],["买盲盒","Từ nay tôi không mua hộp mù nữa."],["发脾气","Từ nay tôi không nổi cáu nữa."]] },
        strokes: ["聘","虑"],
      },
      {
        id: "2", time: "课文 2", zh: "笔试和面试", tone: "bǐ shì hé miàn shì", title: "Kể chuyện phỏng vấn", say: "那天是由部门负责人来面试的，我有点儿紧张。", map: "笔试和面试", app: "Phỏng vấn",
        place: "Trong khuôn viên trường, Lý Văn kể cho Trần Thiên Trung nghe các bước xin việc.", image: img("scene-2"), book: "Sách trang 53 và 54",
        dialogue: [
          ["tian","李文，你是怎么应聘的？","Lý Văn, cậu ứng tuyển thế nào?"],
          ["liwen","我先在网上报名，填写个人信息，然后等公司通知我去参加笔试。","Mình đăng ký trên mạng trước, điền thông tin cá nhân, rồi đợi công ty báo đi thi viết."],
          ["tian","笔试都考些什么？","Thi viết thi những gì?"],
          ["liwen","主要是一些专业知识。考完没多久，他们就让我去面试了。","Chủ yếu là kiến thức chuyên ngành. Thi xong không lâu thì họ gọi mình đi phỏng vấn."],
          ["tian","看来你笔试答得不错，那你面试得怎么样？","Xem ra cậu làm bài viết khá tốt, thế phỏng vấn ra sao?"],
          ["liwen","那天是由部门负责人来面试的，我有点儿紧张。他让我介绍了自己的学习经历、兴趣爱好和对工作的想法。","Hôm đó trưởng bộ phận trực tiếp phỏng vấn, mình hơi căng thẳng. Người đó bảo mình giới thiệu quá trình học, sở thích và suy nghĩ về công việc."],
          ["tian","听起来挺正式的。","Nghe trang trọng đấy."],
          ["liwen","是啊，我觉得这次经历很有用。不论结果怎么样，对我以后找工作肯定有帮助。","Ừ, mình thấy lần này rất có ích. Dù kết quả thế nào, chắc chắn cũng giúp mình khi tìm việc sau này."],
        ],
        words: [
          { zh: "报名", py: "bàomíng", pos: "động từ", vi: "đăng ký, ghi danh", en: "sign up", hv: "báo danh", image: img("w-baoming"), ex: [["我报名参加了比赛。", "Tôi đã đăng ký tham gia cuộc thi."]] },
          { zh: "填写", py: "tiánxiě", pos: "động từ", vi: "điền vào", en: "fill in", hv: "điền tả", image: img("w-tianxie"), ex: [["请填写这张表。", "Xin điền vào tờ đơn này."]] },
          { zh: "笔试", py: "bǐshì", pos: "động từ", vi: "thi viết", en: "written examination", hv: "bút thí", image: img("w-bishi"), ex: [["笔试一共两个小时。", "Thi viết tổng cộng hai tiếng."]] },
          { zh: "面试", py: "miànshì", pos: "động từ", vi: "phỏng vấn", en: "interview", hv: "diện thí", image: img("w-mianshi"), ex: [["我明天去面试。", "Ngày mai tôi đi phỏng vấn."]] },
          { zh: "答", py: "dá", pos: "động từ", vi: "trả lời", en: "answer", hv: "đáp", image: img("w-da"), ex: [["这道题你答对了。", "Câu này bạn trả lời đúng rồi."]] },
          { zh: "由", py: "yóu", pos: "giới từ", vi: "do (ai làm)", en: "by", hv: "do", image: img("w-you"), ex: [["晚饭由我来做。", "Bữa tối để tôi nấu."]] },
          { zh: "部门", py: "bùmén", pos: "danh từ", vi: "bộ phận, phòng ban", en: "department", hv: "bộ môn", image: img("w-bumen"), ex: [["他是哪个部门的？", "Anh ấy ở bộ phận nào?"]] },
          { zh: "负责人", py: "fùzérén", pos: "danh từ", vi: "người phụ trách", en: "person in charge", hv: "phụ trách nhân", image: img("w-fuzeren"), ex: [["我是这里的负责人。", "Tôi là người phụ trách ở đây."]] },
          { zh: "不论", py: "búlùn", pos: "liên từ", vi: "bất kể, dù", en: "regardless of", hv: "bất luận", image: img("w-bulun"), ex: [["不论多忙，他都运动。", "Dù bận mấy anh ấy cũng tập thể thao."]] },
          { zh: "肯定", py: "kěndìng", pos: "phó từ, tính từ", vi: "chắc chắn", en: "certainly; sure", hv: "khẳng định", image: img("w-kending"), ex: [["他肯定会来的。", "Anh ấy chắc chắn sẽ đến."]] },
        ],
        grammar: [
          { title: "由: do ai làm", formula: ["việc","由 + người","(来) + động từ"], image: img("w-you"),
            vi: "Nói rõ ai là người đứng ra làm việc đó.",
            arrows: [
              { from: "部门负责人面试我。", to: "那天是由部门负责人来面试的。", why: "Nhấn vào người làm." },
              { from: "谁解决这个问题？", to: "这个问题究竟由谁来负责解决？", why: "Hỏi việc thuộc về ai." },
              { from: "这次活动安排由他们公司。", to: "这次活动由他们公司来安排。", why: "由 + người đứng trước động từ.", fix: true },
            ],
            ex: [["这次活动是由他们公司来安排的。","Hoạt động lần này do công ty họ sắp xếp."]],
          },
        ],
        strokes: ["填","试"],
      },
      {
        id: "3", time: "课文 3", zh: "一条短信", tone: "yì tiáo duǎn xìn", title: "Tin nhắn báo đỗ", say: "他去理发店把头发理了理。", map: "一条短信", app: "Tin nhắn",
        place: "Bài đọc: ở nhà, Lý Văn nhận được tin nhắn của công ty.", image: img("scene-3"), book: "Sách trang 55 và 56", letter: "bài đọc",
        dialogue: [
          ["xiaoyu","一天下午，李文突然收到一条短信，说他通过了面试，让他下周一到公司实习。","Một buổi chiều, Lý Văn bỗng nhận được tin nhắn báo cậu đã qua vòng phỏng vấn, thứ hai tuần sau đến công ty thực tập."],
          ["xiaoyu","李文看到信息后，激动得把手机扔到床上，在屋子里跳了起来。","Đọc tin xong, Lý Văn mừng đến nỗi ném điện thoại lên giường, nhảy cẫng lên trong phòng."],
          ["xiaoyu","之后的几天，李文忙着做各种准备。为了给大家留个好印象，他去理发店把头发理了理，又去商店买了一身正式的衣服，还打算在镜子前把自我介绍练一练。","Mấy ngày sau, Lý Văn bận chuẩn bị đủ thứ. Để tạo ấn tượng tốt, cậu ra tiệm cắt tóc, lại đi mua một bộ đồ lịch sự, còn định đứng trước gương tập phần tự giới thiệu."],
          ["xiaoyu","在他看来，这次实习是一个新的开始。他希望不仅能够运用专业知识完成任务，还能够积累更多经验，为将来找工作打下基础。","Theo cậu, lần thực tập này là một khởi đầu mới. Cậu mong không chỉ dùng được kiến thức chuyên ngành để hoàn thành nhiệm vụ mà còn tích luỹ thêm kinh nghiệm, đặt nền cho việc tìm việc sau này."],
        ],
        words: [
          { zh: "短信", py: "duǎnxìn", pos: "danh từ", vi: "tin nhắn", en: "text message", hv: "đoản tín", image: img("w-duanxin"), ex: [["我给你发了一条短信。", "Tôi đã gửi cho bạn một tin nhắn."]] },
          { zh: "激动", py: "jīdòng", pos: "tính từ, động từ", vi: "xúc động, phấn khích", en: "excited; excite", hv: "kích động", image: img("w-jidong"), ex: [["听到消息，他很激动。", "Nghe tin, anh ấy rất phấn khích."]] },
          { zh: "扔", py: "rēng", pos: "động từ", vi: "ném, vứt", en: "throw", hv: "nhưng", image: img("w-reng"), ex: [["别乱扔垃圾。", "Đừng vứt rác bừa bãi."]] },
          { zh: "理发", py: "lǐfà", pos: "động từ", vi: "cắt tóc", en: "get a haircut", hv: "lý phát", image: img("w-lifa"), ex: [["我每个月理发一次。", "Mỗi tháng tôi cắt tóc một lần."]] },
          { zh: "镜子", py: "jìngzi", pos: "danh từ", vi: "gương", en: "mirror", hv: "kính tử", image: img("w-jingzi"), ex: [["她在照镜子。", "Cô ấy đang soi gương."]] },
          { zh: "自我", py: "zìwǒ", pos: "đại từ", vi: "tự mình, bản thân", en: "oneself", hv: "tự ngã", image: img("w-ziwo"), ex: [["请做一下自我介绍。", "Hãy tự giới thiệu một chút."]] },
          { zh: "能够", py: "nénggòu", pos: "động từ", vi: "có thể", en: "can", hv: "năng cấu", image: img("w-nenggou"), ex: [["我能够自己完成。", "Tôi có thể tự làm xong."]] },
          { zh: "运用", py: "yùnyòng", pos: "động từ", vi: "vận dụng, dùng", en: "utilize", hv: "vận dụng", image: img("w-yunyong"), ex: [["他能运用三种语言。", "Anh ấy dùng được ba thứ tiếng."]] },
        ],
        grammar: [
          { title: "把 + động từ lặp: làm … một chút", formula: ["把 + đồ vật","VV / V一V / V了V"], image: img("w-lifa"),
            vi: "Lặp động từ: làm nhanh, làm nhẹ. Việc đã làm xong thì dùng V了V.",
            arrows: [
              { from: "他理了头发。", to: "他去理发店把头发理了理。", why: "Đã làm rồi: 理了理." },
              { from: "你先检查作业。", to: "你先把作业检查检查，然后再交给老师。", why: "Động từ hai chữ: 检查检查." },
              { from: "他把自我介绍一练练。", to: "他打算把自我介绍练一练。", why: "一 đứng giữa: 练一练.", fix: true },
            ],
            ex: [["上课前，我把今天要学习的内容看了看。","Trước giờ học, tôi xem qua nội dung hôm nay sẽ học."]],
          },
        ],
        strokes: ["扔","镜"],
      },
      {
        id: "4", time: "课文 4", zh: "实习的收获", tone: "shí xí de shōu huò", title: "Thực tập học được gì?", say: "有些事情，在课本上学不如自己做一遍。", map: "实习的收获", app: "Học từ việc",
        place: "Bài đọc: vì sao nhiều sinh viên Trung Quốc đi thực tập trước khi tốt nghiệp.", image: img("scene-4"), book: "Sách trang 57 đến 60", letter: "bài đọc",
        dialogue: [
          ["xiaoyu","在中国，很多大学生在毕业前都会去实习。实习的地方有公司、工厂，也有学校和医院。","Ở Trung Quốc, nhiều sinh viên đi thực tập trước khi tốt nghiệp. Nơi thực tập có công ty, nhà máy, cũng có trường học và bệnh viện."],
          ["xiaoyu","学生们通过实习，可以积累工作经验，熟悉工作内容和单位的管理规定，提前了解并适应社会。","Qua thực tập, sinh viên tích luỹ được kinh nghiệm, quen với công việc và quy định của cơ quan, sớm hiểu và thích nghi với xã hội."],
          ["xiaoyu","在实习中，学生常常会发现，课堂上学到的知识和实际工作并不完全一样。","Khi thực tập, sinh viên thường nhận ra kiến thức học ở lớp và công việc thực tế không hoàn toàn giống nhau."],
          ["xiaoyu","例如：有些事情，在课本上学不如自己做一遍，因为只有在做的时候，才会发现有很多细节需要注意；","Ví dụ: có những việc học trong sách không bằng tự mình làm một lượt, vì chỉ khi làm mới thấy có nhiều chi tiết cần chú ý;"],
          ["xiaoyu","还有一些问题，在书上找不到答案，只能通过日常工作慢慢理解。","lại có những vấn đề không tìm được đáp án trong sách, chỉ có thể hiểu dần qua công việc hằng ngày."],
          ["xiaoyu","在这样的过程中，学生能够对学到的知识有更好的认识，也更清楚自己的职业发展方向。","Trong quá trình ấy, sinh viên hiểu rõ hơn điều đã học, cũng biết rõ hơn hướng phát triển nghề nghiệp của mình."],
        ],
        words: [
          { zh: "工厂", py: "gōngchǎng", pos: "danh từ", vi: "nhà máy", en: "factory", hv: "công xưởng", image: img("w-gongchang"), ex: [["那家工厂生产汽车。", "Nhà máy đó sản xuất ô tô."]] },
          { zh: "规定", py: "guīdìng", pos: "danh từ, động từ", vi: "quy định", en: "rule; prescribe", hv: "quy định", image: img("w-guiding"), ex: [["公司规定九点上班。", "Công ty quy định chín giờ vào làm."]] },
          { zh: "课堂", py: "kètáng", pos: "danh từ", vi: "lớp học, giờ học", en: "classroom", hv: "khoá đường", image: img("w-ketang"), ex: [["他在课堂上很认真。", "Trong lớp anh ấy rất chăm chú."]] },
          { zh: "完全", py: "wánquán", pos: "phó từ, tính từ", vi: "hoàn toàn", en: "completely", hv: "hoàn toàn", image: img("w-wanquan"), ex: [["我完全同意你的看法。", "Tôi hoàn toàn đồng ý với bạn."]] },
          { zh: "例如", py: "lìrú", pos: "động từ", vi: "ví dụ", en: "for example", hv: "lệ như", image: img("w-liru"), ex: [["我爱运动，例如跑步。", "Tôi thích thể thao, ví dụ chạy bộ."]] },
          { zh: "不如", py: "bùrú", pos: "động từ", vi: "không bằng", en: "not be equal to", hv: "bất như", image: img("w-buru"), ex: [["今天不如昨天热。", "Hôm nay không nóng bằng hôm qua."]] },
          { zh: "细节", py: "xìjié", pos: "danh từ", vi: "chi tiết", en: "detail", hv: "tế tiết", image: img("w-xijie"), ex: [["他很注意细节。", "Anh ấy rất chú ý chi tiết."]] },
          { zh: "答案", py: "dá’àn", pos: "danh từ", vi: "đáp án", en: "answer", hv: "đáp án", image: img("w-daan"), ex: [["答案在第几页？", "Đáp án ở trang mấy?"]] },
          { zh: "职业", py: "zhíyè", pos: "danh từ", vi: "nghề nghiệp", en: "occupation", hv: "chức nghiệp", image: img("w-zhiye"), ex: [["你喜欢什么职业？", "Bạn thích nghề gì?"]] },
        ],
        grammar: [
          { title: "A不如B: A không bằng B", formula: ["A","不如","B","(tính từ)"], image: img("w-buru"),
            vi: "B tốt hơn A. Có tính từ thì nói rõ hơn ở điểm nào.",
            arrows: [
              { from: "自己做一遍比在课本上学好。", to: "在课本上学不如自己做一遍。", why: "Cái kém đứng trước." },
              { from: "坐地铁比坐公交方便。", to: "坐公交不如坐地铁方便。", why: "Thêm tính từ ở cuối." },
              { from: "这家店不如那家店环境不好。", to: "这家店不如那家店环境好。", why: "Cuối câu dùng tính từ khen.", fix: true },
            ],
            ex: [["我觉得坐公交不如坐地铁方便。","Tôi thấy đi xe buýt không tiện bằng đi tàu điện ngầm."]],
          },
        ],
        fill: [
          ["你这么努力，这次考试___能通过。","肯定","Bạn chăm thế này, lần thi này chắc chắn đỗ."],
          ["您有什么问题，可以直接跟___联系。","负责人","Có vấn đề gì, ông có thể liên hệ thẳng với người phụ trách."],
          ["___你同不同意，我都会按照计划去做。","不论","Dù bạn đồng ý hay không, tôi vẫn làm theo kế hoạch."],
          ["我已经等了好几天了，还是没有收到他的___。","消息","Tôi đã đợi mấy ngày rồi mà vẫn chưa nhận được tin của anh ấy."],
          ["你知道这道题的___吗？","答案","Bạn có biết đáp án câu này không?"],
        ],
        look: [
          { image: img("look-1"), zh: "他把瓶子___进了垃圾桶。", a: "扔", vi: "Anh ấy vứt cái chai vào thùng rác." },
          { image: img("look-2"), zh: "她在想这道题的___。", a: "答案", vi: "Cô bé đang nghĩ đáp án câu này." },
          { image: img("look-3"), zh: "看到短信，他非常___。", a: "激动", vi: "Đọc tin nhắn, anh ấy vô cùng phấn khích." },
          { image: img("look-4"), zh: "他的头发太长了，今天去___。", a: "理发", vi: "Tóc anh ấy dài quá rồi, hôm nay đi cắt tóc." },
        ],
        pairTitle: "Phỏng vấn thử",
        pair: [["你好，请先做一下自我介绍。","Chào bạn, mời bạn tự giới thiệu trước."],["您好！我叫李文，今年大三，专业是医药管理。","Chào anh/chị! Em tên Lý Văn, năm nay học năm ba, chuyên ngành quản lý dược."],["你有什么实习经历吗？","Bạn đã từng thực tập chưa?"],["还没有。不过我觉得在课本上学不如自己做一遍，所以想来锻炼锻炼。","Chưa ạ. Nhưng em thấy học trong sách không bằng tự làm, nên muốn đến rèn luyện."],["好的，不论结果怎么样，我们都会给你发短信。","Được, dù kết quả thế nào chúng tôi cũng nhắn tin cho bạn."]],
        strokes: ["厂","职"],
      },
    ],

    walk: {
      intro: "Đi hết sáu bước xin việc cùng Lý Văn. Mỗi câu đúng qua được một bước.", got: "Qua bước này rồi!",
      stops: [
        { time: "Đọc tin tuyển người", vi: "Nói công ty đang tuyển thực tập sinh.", a: "这家公司正在招聘实习生。", o: ["这家公司正在应聘实习生。","实习生正在招聘这家公司。"] },
        { time: "Đăng ký", vi: "Kể: đăng ký trên mạng trước, rồi đợi thông báo.", a: "我先在网上报名，然后等通知。", o: ["我然后在网上报名，先等通知。","我先报名在网上，等通知然后。"] },
        { time: "Trước gương", vi: "Tập phần tự giới thiệu một chút.", a: "我把自我介绍练一练。", o: ["我把自我介绍一练练。","我练一练把自我介绍。"] },
        { time: "Phòng phỏng vấn", vi: "Nói trưởng bộ phận là người phỏng vấn.", a: "今天由部门负责人来面试。", o: ["今天来面试由部门负责人。","由今天部门负责人来面试。"] },
        { time: "Về nhà", vi: "Lỡ đến muộn. Hứa từ nay không muộn nữa.", a: "我以后再也不迟到了。", o: ["我以后再也没迟到了。","我再也以后不迟到了。"] },
        { time: "Có tin nhắn", vi: "Khuyên bạn: học trong sách không bằng tự làm.", a: "在课本上学不如自己做一遍。", o: ["自己做一遍不如在课本上学。","不如在课本上学自己做一遍。"] },
      ],
      all: "Qua đủ sáu bước. Thứ hai đi làm nhé, 李文!", some: "Mới qua {n} bước. Luyện thêm một lần rồi phỏng vấn lại nhé.",
    },

    cando: [
      ["Hứa từ nay không làm nữa.","我以后再也不迟到了。"],
      ["Nói ai là người làm việc đó.","晚饭由我来做。"],
      ["Kể các bước đi xin việc.","我先报名，然后参加笔试和面试。"],
      ["Nói đã làm nhanh một việc.","我把头发理了理。"],
      ["So sánh cái nào hơn.","坐公交不如坐地铁方便。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Từ nay tôi không đến muộn nữa.", a: "我以后再也不迟到了。", o: ["我以后再也没迟到了。","我以后也再不迟到过。"] },
      { id: "q2", l: 1, mode: "listen", say: "他们公司正在招聘实习生。", q: "Nghe. Công ty đang làm gì?", a: "tuyển thực tập sinh", o: ["tổ chức thi","giảm giá"] },
      { id: "q3", l: 1, mode: "order", q: "Tốt nghiệp xong tôi chưa gặp lại anh ấy.", a: ["毕业后","我","再也没","见过他。"] },
      { id: "q4", l: 1, mode: "mc", q: "别着急，让我___一下再告诉你。", a: "考虑", o: ["招聘","实习"] },
      { id: "q5", l: 1, mode: "tone", say: "应聘", q: "Nghe và chọn pinyin đúng.", a: "yìngpìn", o: ["yīngpìn","yìngpīn"] },
      { id: "q6", l: 1, mode: "tf", q: "李文已经知道应聘的结果了。", a: "Sai", why: "他还在等消息。" },
      { id: "q7", l: 1, mode: "mc", q: "我还在等公司的___。", a: "消息", o: ["期中","单位"] },
      { id: "q8", l: 2, mode: "mc", q: "Bữa tối để tôi nấu.", a: "晚饭由我来做。", o: ["由晚饭我来做。","晚饭来做由我。"] },
      { id: "q9", l: 2, mode: "listen", say: "我先在网上报名，填写个人信息。", q: "Nghe. Bước đầu là gì?", a: "đăng ký trên mạng", o: ["thi viết","phỏng vấn"] },
      { id: "q10", l: 2, mode: "order", q: "Hôm đó trưởng bộ phận phỏng vấn tôi.", a: ["那天","由","部门负责人","来面试。"] },
      { id: "q11", l: 2, mode: "mc", q: "请在这张表上___您的姓名和电话。", a: "填写", o: ["报名","面试"] },
      { id: "q12", l: 2, mode: "tone", say: "肯定", q: "Nghe và chọn pinyin đúng.", a: "kěndìng", o: ["kèndìng","kěndīng"] },
      { id: "q13", l: 2, mode: "tf", q: "笔试主要考专业知识。", a: "Đúng" },
      { id: "q14", l: 2, mode: "mc", q: "___下不下雨，他都去跑步。", a: "不论", o: ["肯定","由"] },
      { id: "q15", l: 3, mode: "mc", q: "Cậu ấy ra tiệm cắt tóc một chút.", a: "他去理发店把头发理了理。", o: ["他去理发店把头发了理理。","他把去理发店头发理了理。"] },
      { id: "q16", l: 3, mode: "listen", say: "他激动得把手机扔到了床上。", q: "Nghe. Cậu ấy ném gì lên giường?", a: "điện thoại", o: ["quần áo","cái gương"] },
      { id: "q17", l: 3, mode: "order", q: "Bạn kiểm tra lại bài tập trước đi.", a: ["你先","把作业","检查","检查。"] },
      { id: "q18", l: 3, mode: "mc", q: "她每天出门前都要照照___。", a: "镜子", o: ["短信","自我"] },
      { id: "q19", l: 3, mode: "tone", say: "短信", q: "Nghe và chọn pinyin đúng.", a: "duǎnxìn", o: ["duānxìn","duǎnxīn"] },
      { id: "q20", l: 3, mode: "tf", q: "李文没有通过面试。", a: "Sai", why: "短信说他通过了面试。" },
      { id: "q21", l: 3, mode: "mc", q: "我希望___自己完成这个任务。", a: "能够", o: ["理发","扔"] },
      { id: "q22", l: 4, mode: "mc", q: "Đi xe buýt không tiện bằng tàu điện ngầm.", a: "坐公交不如坐地铁方便。", o: ["坐地铁不如坐公交方便。","不如坐公交坐地铁方便。"] },
      { id: "q23", l: 4, mode: "listen", say: "我喜欢的职业很多，例如老师和医生。", q: "Nghe. Người này đang nói về gì?", a: "nghề nghiệp", o: ["trường học","nhà máy"] },
      { id: "q24", l: 4, mode: "order", q: "Tôi hoàn toàn đồng ý với cách nghĩ của bạn.", a: ["我","完全","同意","你的想法。"] },
      { id: "q25", l: 4, mode: "mc", q: "他做事很仔细，每个___都注意到了。", a: "细节", o: ["工厂","课堂"] },
      { id: "q26", l: 4, mode: "tone", say: "职业", q: "Nghe và chọn pinyin đúng.", a: "zhíyè", o: ["zhīyè","zhíyě"] },
      { id: "q27", l: 4, mode: "tf", q: "课堂上学到的知识和实际工作完全一样。", a: "Sai", why: "课文说“并不完全一样”。" },
      { id: "q28", l: 4, mode: "mc", q: "公司___上班时间不能玩儿手机。", a: "规定", o: ["例如","不如"] },
    ],

    /* six small jobs before the interview: thing, sentence, Vietnamese */
    jobs: [["镜子", "他把镜子擦了擦。", "Cậu ấy lau gương một chút."], ["头发", "他去理发店把头发理了理。", "Cậu ấy ra tiệm cắt lại tóc."], ["衣服", "他把正式的衣服试了试。", "Cậu ấy thử bộ đồ lịch sự."], ["皮鞋", "他把皮鞋擦了擦。", "Cậu ấy lau đôi giày da."], ["资料", "他把资料看了看。", "Cậu ấy xem lại hồ sơ."], ["自我介绍", "他把自我介绍练了练。", "Cậu ấy tập phần tự giới thiệu."]],
    never: [["对不起，我以后……", "再也不迟到了。", "再也没迟到了。"], ["毕业以后，我……", "再也没见过他。", "再也不见过他。"], ["搬家以后离公园太远，我……", "再也没去过。", "再也不去过。"]],
    who: [["谁来面试？", "由部门负责人来面试。", "Trưởng bộ phận phỏng vấn."], ["谁来解决这个问题？", "由我们来解决。", "Chúng tôi giải quyết."], ["今天谁做晚饭？", "今天由爸爸来做。", "Hôm nay bố nấu."]],
    less: [["在课本上学", "自己做一遍", "", "Học trong sách không bằng tự làm một lượt."], ["坐公交", "坐地铁", "方便", "Đi xe buýt không tiện bằng tàu điện ngầm."], ["这家店", "那家店", "环境好", "Tiệm này không gian không đẹp bằng tiệm kia."]],
    ask: [["请先做一下自我介绍。", "Mời bạn tự giới thiệu trước."], ["你为什么想来我们公司？", "Vì sao bạn muốn vào công ty chúng tôi?"], ["你有什么实习经历？", "Bạn từng thực tập ở đâu?"], ["你的优点和缺点是什么？", "Ưu điểm và nhược điểm của bạn là gì?"]],
  };
  const U = window.PCA_UNIT;
  U.lessSay = (t) => `${t[0]}不如${t[1]}${t[2]}。`;
  U.extraSay = [...U.jobs.map((r) => r[1]), ...U.never.flatMap((r) => [r[0].replace("……", ""), r[1], r[2]]), ...U.who.flatMap((r) => [r[0], r[1]]), ...U.less.map(U.lessSay), ...U.ask.map((r) => r[0]), "明天要面试了，怎么准备？", "准备好了，明天见！", "你在忙什么呢？", "有点儿紧张！", "我通过了！", "自己做一遍！", "新的开始！", "不论结果怎么样，肯定有帮助！"];
  /* the person in the mirror, 300 × 460; a class d0…d5 on the svg switches the six jobs on */
  const N = "#101a4d", G = `stroke="${N}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`, SK = "#f2bd94";
  U.candidate = () => `<svg class="cand" viewBox="0 0 300 460" aria-hidden="true">
  <g class="b2"><path d="M112 300l-6 122h34l12-90 12 90h34l-8-122z" fill="#7b93c9" ${G}/><path d="M92 176q58-26 116 0l18 92-26 8 4 34H98l4-34-28-8z" fill="#ff8a3d" ${G}/><path d="M74 268l-6 40M226 268l8 40" stroke="${SK}" stroke-width="22" stroke-linecap="round"/><path d="M118 230q32 16 64 0" fill="none" ${G}/></g>
  <g class="a2"><path d="M110 296l-4 126h36l10-96 10 96h36l-6-126z" fill="#22306f" ${G}/><path d="M90 178q60-26 120 0l24 128-26 6-10-44 4 56H98l4-56-10 44-26-6z" fill="#2c3f96" ${G}/><path d="M126 168l26 74 24-74z" fill="#fff" ${G}/><path d="M146 184h12l7 46-13 18-13-18z" fill="#e2382f" ${G}/><path d="M126 168l-14 30 40 48M176 168l14 30-38 48" fill="none" ${G}/></g>
  <g class="b3" fill="#f5f5f5" ${G}><path d="M94 420h46v20H88q-4-14 6-20zM162 420h46q10 6 6 20h-52z"/></g>
  <g class="a3" fill="#3a1f16" ${G}><path d="M96 418h44v22H78q2-14 18-22zM162 418h44q16 8 18 22h-62z"/><path d="M88 432l12-6M200 426l12 6" stroke="#fff" stroke-width="4"/></g>
  <path d="M136 140h30v34q-14 14-30 0z" fill="${SK}" ${G}/><path d="M102 92q0 66 49 66t49-66q0-50-49-50t-49 50z" fill="${SK}" ${G}/>
  <path class="b1" d="M96 104q-18-34-2-52-6-16 10-20 6-20 28-10 14-18 32-2 22-8 26 14 20 6 12 26 14 20-6 46-2-34-18-42-20 16-34 2-14 16-32 6-12 8-16 32z" fill="#2a1a14" ${G}/>
  <path class="a1" d="M100 96q-10-66 52-68 62 2 50 68-6-30-16-36-34 8-60-8-20 12-26 44z" fill="#2a1a14" ${G}/>
  <g fill="${N}"><circle cx="132" cy="102" r="5"/><circle cx="170" cy="102" r="5"/></g><path class="b5" d="M140 132q11-6 22 0" fill="none" ${G}/><path class="a5" d="M132 124q19 20 38 0z" fill="#fff" ${G}/>
  <g class="a4"><path d="M196 262l60-10 10 74-60 10z" fill="#fff" ${G}/><path d="M210 282l36-6M213 298l36-6M216 314l22-4" stroke="#2746d8" stroke-width="5" stroke-linecap="round"/><path d="M190 306q12-12 24-4" fill="none" stroke="${SK}" stroke-width="18" stroke-linecap="round"/></g>
  <g class="a5"><path d="M204 30h76q14 0 14 14v34q0 14-14 14h-44l-26 20 4-20h-10q-14 0-14-14V44q0-14 14-14z" fill="#fff" ${G}/><path d="M212 52h60M212 70h40" stroke="#ff8a3d" stroke-width="7" stroke-linecap="round"/></g></svg>`;
})();
