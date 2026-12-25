/* HSK 4B Lesson 11, 活到老学到老. All content of the review page and the presentation. Source: 新HSK教程 4下, pages 1–12. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk4-lesson11-piano-keys", course: "HSK 4B", lesson: "Bài 11",
      title: "活到老学到老", titlePy: "huó dào lǎo xué dào lǎo", titleVi: "Còn sống là còn học",
      hero: "重新当一回学生！", line: "Sáu tuổi hay bảy mươi tám, lúc nào cũng có thể bắt đầu học.",
      about: "即使……也……, 就是……也……, 不是……而是……, 就是说. Trang là một cây đàn piano, mỗi phím là một tuổi: chạm phím nào, người ở tuổi ấy kể mình đang học gì. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#6d1f56", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: {"concept":"a piano, every white key is an age of one life","navigation":"seven white keys hang from the top, the one you are on is pressed","signature":"press a key, the person of that age steps out of the shadow and says what they are learning","fonts":["Fraunces","LXGW WenKai GB","Andika"],"palette":["#6d1f56","#fff8ec","#2a0a22","#ffc93c","#f7a58b"]},
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "丰": "fēng", "技": "jì", "功": "gōng", "课文": "kè wén", "心": "xīn", "大家": "dà jiā", "学生": "xué shēng", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "马": "mǎ", "种": "zhòng", "我": "wǒ", "放": "fàng", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "七": "qī", "一": "yī", "几": "jǐ", "练习": "liàn xí", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "她": "tā", "太": "tài", "想": "xiǎng", "十": "shí", "孩子": "hái zi", "一个": "yí gè", "两个": "liǎng gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "书": "shū", "三": "sān", "五": "wǔ", "六": "liù", "八": "bā", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "会": "huì", "菜": "cài", "新": "xīn", "真": "zhēn", "去": "qù", "些": "xiē", "手机": "shǒu jī", "非常": "fēi cháng", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "电": "diàn", "影": "yǐng", "学校": "xué xiào", "前": "qián", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "小雪": "Xiǎo xuě", "那": "nà", "玩": "wán", "边": "biān", "售货员": "shòu huò yuán", "少": "shǎo", "不少": "bù shǎo", "件": "jiàn", "女": "nǚ", "分": "fēn", "这个": "zhè ge", "真不少": "zhēn bù shǎo", "果": "guǒ", "中": "zhōng", "还是": "hái shì", "朋友": "péng you", "我们": "wǒ men", "中文": "Zhōng wén", "他": "tā", "还": "hái", "忙": "máng", "和": "hé", "没有": "méi yǒu", "呢": "ne", "岁": "suì", "星期": "xīng qī", "做": "zuò", "它": "tā", "饭": "fàn", "超市": "chāo shì", "他们": "tā men", "坐": "zuò", "上课": "shàng kè", "里": "li", "后": "hòu", "上": "shàng", "桌子上": "zhuō zi shang", "桌子": "zhuō zi", "到": "dào", "桌": "zhuō", "学习": "xué xí", "读书": "dú shū", "读": "dú", "唱": "chàng", "歌": "gē", "友": "yǒu", "朋": "péng", "学中文": "xué Zhōng wén", "找": "zhǎo", "大学": "dà xué", "睡": "shuì", "对": "duì", "说": "shuō", "要": "yào", "有没有": "yǒu méi yǒu", "学生们": "xué shēng men", "觉": "jiào", "开": "kāi", "知": "zhī", "高": "gāo", "工作": "gōng zuò", "休息": "xiū xi", "班": "bān", "下": "xià", "外": "wài", "工": "gōng", "这里": "zhè lǐ", "下雨": "xià yǔ", "雨": "yǔ", "了": "le", "觉得": "jué de", "雪": "xuě", "来": "lái", "病": "bìng", "一点儿": "yì diǎn r", "回": "huí", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "打": "dǎ", "家月": "Jiā yuè", "四": "sì", "月": "yuè", "晚饭": "wǎn fàn", "一下": "yí xià", "服务员": "fú wù yuán", "给": "gěi", "四十": "sì shí", "中国": "Zhōng guó", "国": "guó", "很忙": "hěn máng", "明天": "míng tiān", "电脑": "diàn nǎo", "年": "nián", "星期六": "xīng qī liù", "有些": "yǒu xiē", "有的": "yǒu de", "写": "xiě", "都": "dōu", "话": "huà", "听": "tīng", "字": "zì", "早": "zǎo", "上学": "shàng xué", "晚": "wǎn", "很多": "hěn duō", "同学们": "tóng xué men", "九": "jiǔ", "飞机": "fēi jī", "时间": "shí jiān", "接": "jiē", "住": "zhù", "十五": "shí wǔ", "飞": "fēi", "时": "shí", "点儿": "diǎn r", "没事": "méi shì", "名字": "míng zi", "认识": "rèn shi", "名": "míng", "叫": "jiào", "加": "jiā", "完": "wán", "口": "kǒu", "千": "qiān", "数": "shù", "现在": "xiàn zài", "分钟": "fēn zhōng", "事": "shì", "一天": "yì tiān", "钟": "zhōng", "只": "zhī", "游": "yóu", "间": "jiān", "帮": "bāng", "思": "si", "就": "jiù", "让": "ràng", "次": "cì", "有时": "yǒu shí", "意思": "yì si", "是的": "shì de", "多听": "duō tīng", "多说": "duō shuō", "过": "guò", "教": "jiào", "但": "dàn", "啊": "a", "走": "zǒu", "起": "qǐ", "样": "yàng", "自己": "zì jǐ", "试": "shì", "更": "gèng", "面": "miàn", "礼": "lǐ", "快": "kuài", "刘爷爷": "Liú yé ye", "得": "de", "但是": "dàn shì", "门": "mén", "笔": "bǐ", "考试": "kǎo shì", "考": "kǎo", "笑": "xiào", "这次": "zhè cì", "开始": "kāi shǐ", "身": "shēn", "别": "bié", "休": "xiū", "息": "xi", "所以": "suǒ yǐ", "跟": "gēn", "步": "bù", "运动": "yùn dòng", "门口": "mén kǒu", "近": "jìn", "动": "dòng", "着": "zhe", "进": "jìn", "身体": "shēn tǐ", "最": "zuì", "找到": "zhǎo dào", "儿": "ér", "情": "qíng", "出": "chū", "每": "měi", "每天": "měi tiān", "等": "děng", "记": "jì", "虽然": "suī rán", "事情": "shì qing", "站": "zhàn", "多了": "duō le", "网上": "wǎng shang", "唱得": "chàng de", "看书": "kàn shū", "网": "wǎng", "那样": "nà yàng", "小李": "Xiǎo Lǐ", "孩": "hái", "跳": "tiào", "舞": "wǔ", "有意思": "yǒu yì si", "位": "wèi", "过来": "guò lái", "真是": "zhēn shì", "喜欢上": "xǐ huan shàng", "像": "xiàng", "长": "cháng", "张": "zhāng", "十岁": "shí suì", "一雪姐": "Yī xuě jiě", "发": "fā", "周": "zhōu", "照": "zhào", "子": "zi", "一雪": "Yī xuě", "重要": "zhòng yào", "着急": "zháo jí", "年轻": "nián qīng", "带": "dài", "帮助": "bāng zhù", "清": "qīng", "方": "fāng", "还有": "hái yǒu", "兴趣": "xìng qù", "特别": "tè bié", "先": "xiān", "终于": "zhōng yú", "以前": "yǐ qián", "越": "yuè", "游戏": "yóu xì", "什": "shén", "么": "me", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "你的": "nǐ de", "你看": "nǐ kàn", "校": "xiào", "姐": "jiě", "兴": "xìng", "常": "cháng", "习惯": "xí guàn", "方法": "fāng fǎ", "成": "chéng", "认": "rèn", "识": "shi", "到了": "dào le", "练": "liàn", "影响": "yǐng xiǎng", "不在": "bú zài", "把": "bǎ", "有时间": "yǒu shí jiān", "记笔记": "jì bǐ jì", "课上": "kè shàng", "坐下": "zuò xià", "清楚": "qīng chu", "作业": "zuò yè", "遍": "biàn", "提高": "tí gāo", "难": "nán", "差": "chà", "页": "yè", "明白": "míng bai", "讲": "jiǎng", "法": "fǎ", "市": "shì", "行": "xíng", "用": "yòng", "才": "cái", "自": "zì", "急": "jí", "准": "zhǔn", "星": "xīng", "现": "xiàn", "喜": "xǐ", "欢": "huān", "期": "qī", "查": "chá", "为": "wèi", "会议": "huì yì", "室": "shì", "或者": "huò zhě", "同事": "tóng shì", "城市": "chéng shì", "生活": "shēng huó", "或": "huò", "园": "yuán", "关": "guān", "而": "ér", "放心": "fàng xīn", "在家": "zài jiā", "体": "tǐ", "公园": "gōng yuán", "变": "biàn", "单": "dān", "简": "jiǎn", "简单": "jiǎn dān", "后来": "hòu lái", "界": "jiè", "的话": "de huà", "三十年": "sān shí nián", "今晚": "jīn wǎn", "一点": "yì diǎn", "邻居": "lín jū", "然": "rán", "视": "shì", "安": "ān", "极": "jí", "目": "mù", "节": "jié", "经": "jīng", "方便": "fāng biàn", "根据": "gēn jù", "聊": "liáo", "养": "yǎng", "喝水": "hē shuǐ", "早起": "zǎo qǐ", "周末": "zhōu mò", "继": "jì", "意": "yì", "总": "zǒng", "锻炼": "duàn liàn", "有的人": "yǒu de rén", "做出": "zuò chū", "多练": "duō liàn", "学会了": "xué huì le", "认为": "rèn wéi", "坚": "jiān", "好朋友": "hǎo péng you", "喝茶": "hē chá", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "见面": "jiàn miàn", "出发": "chū fā", "刚": "gāng", "完成": "wán chéng", "发展": "fā zhǎn", "两位": "liǎng wèi", "起飞": "qǐ fēi", "个个": "gè gè", "八岁": "bā suì", "新的": "xīn de", "用着": "yòng zhe", "教你": "jiāo nǐ", "我教": "wǒ jiāo", "饭后": "fàn hòu", "晚饭后": "wǎn fàn hòu", "关心": "guān xīn", "锻炼身体": "duàn liàn shēn tǐ", "任": "rèn", "压": "yā", "程": "chéng", "语言": "yǔ yán", "就像": "jiù xiàng", "不开心": "bù kāi xīn", "知识": "zhī shi", "直": "zhí", "于": "yú", "议": "yì", "处": "chù", "于是": "yú shì", "网络": "wǎng luò", "感": "gǎn", "提": "tí", "重": "zhòng", "学到": "xué dào", "交": "jiāo", "更加": "gèng jiā", "按": "àn", "笑着": "xiào zhe", "年龄": "nián líng", "拍": "pāi", "护士": "hù shi", "别着急": "bié zháo jí", "有什么": "yǒu shén me", "按时": "àn shí", "情况": "qíng kuàng", "结果": "jié guǒ", "者": "zhě", "优": "yōu", "改": "gǎi", "任务": "rèn wu", "份": "fèn", "使": "shǐ", "能力": "néng lì", "工资": "gōng zī", "休息一下": "xiū xi yí xià", "经验": "jīng yàn",
      "老年": "lǎo nián", "散步": "sàn bù", "丰富": "fēng fù", "羡慕": "xiàn mù", "即使": "jí shǐ", "活": "huó", "继续": "jì xù", "网友": "wǎng yǒu", "无聊": "wú liáo", "数字": "shù zì", "点名": "diǎn míng", "教授": "jiào shòu", "线上": "xiàn shàng", "线下": "xiàn xià", "视频": "shì pín", "记录": "jì lù", "资料": "zī liào", "自学": "zì xué", "口语": "kǒu yǔ", "科技": "kē jì", "获取": "huò qǔ", "礼貌": "lǐ mào", "打招呼": "dǎ zhāo hu", "家长": "jiā zhǎng", "成功": "chéng gōng", "分数": "fēn shù", "目的": "mù dì", "养成": "yǎng chéng", "留": "liú", "做法": "zuò fǎ", "棒": "bàng", "一生": "yì shēng", "快速": "kuài sù", "优秀": "yōu xiù", "律师": "lǜ shī", "仍": "réng", "准时": "zhǔn shí", "网页": "wǎng yè", "弹": "tán", "钢琴": "gāng qín", "重新": "chóng xīn", "嗯": "èn", "意义": "yì yì", "都不用": "dōu bú yòng", "不用着急": "bú yòng zháo jí", "只上网": "zhǐ shàng wǎng", "不锻炼": "bú duàn liàn", "住在": "zhù zài", "附近": "fù jìn", "这儿": "zhè r", "唱歌": "chàng gē", "跳舞": "tiào wǔ", "太极拳": "Tài jí quán", "年龄大了": "nián líng dà le", "老年班": "lǎo nián bān", "学到老": "xué dào lǎo", "活到老": "huó dào lǎo", "爷爷": "yé ye", "学电脑": "xué diàn nǎo", "七八十岁": "qī bā shí suì", "上网": "shàng wǎng", "聊天儿": "liáo tiān r", "都不": "dōu bù", "一点儿都不": "yì diǎn r dōu bù", "拍照": "pāi zhào", "教室": "jiào shì", "一个个": "yí gè gè", "叫名字": "jiào míng zi", "节约": "jié yuē", "网站": "wǎng zhàn", "笔记": "bǐ jì", "不用": "bú yòng", "不仅": "bù jǐn", "到处": "dào chù", "感觉": "gǎn jué", "挺": "tǐng", "不一样": "bù yí yàng", "就是不在": "jiù shì bú zài", "变得": "biàn de", "姐姐": "jiě jie", "姐姐家": "jiě jie jiā", "一进门": "yí jìn mén", "马上": "mǎ shàng", "教育": "jiào yù", "人生": "rén shēng", "压力": "yā lì", "开心": "kāi xīn", "认识到": "rèn shi dào", "考高分": "kǎo gāo fēn", "改变": "gǎi biàn", "外出": "wài chū", "感兴趣": "gǎn xìng qù", "学而不厌": "xué ér bú yàn", "两千多年": "liǎng qiān duō nián", "教育家": "jiào yù jiā", "孔子": "Kǒng zǐ", "一直": "yì zhí", "坚持": "jiān chí", "世界": "shì jiè", "变化": "biàn huà", "法律": "fǎ lǜ", "要求": "yāo qiú", "责任": "zé rèn", "老年大学": "lǎo nián dà xué", "当": "dāng", "一回": "yì huí", "年轻了": "nián qīng le", "不再": "bú zài", "不睡觉": "bú shuì jiào", "不下雨": "bú xià yǔ", "不是": "bú shì", "不来": "bù lái", "不想": "bù xiǎng", "试一试": "shì yi shì", "七十多岁": "qī shí duō suì", "动笔": "dòng bǐ", "想好": "xiǎng hǎo", "开会": "kāi huì", "一份": "yí fèn", "长得": "zhǎng de", "一位": "yí wèi", "一件": "yí jiàn", "一起": "yì qǐ", "一样": "yí yàng", "睡觉": "shuì jiào", "直接": "zhí jiē", "放学": "fàng xué", "好习惯": "hǎo xí guàn", "好大学": "hǎo dà xué", "再忙": "zài máng", "累": "lèi", "六岁": "liù suì", "十八岁": "shí bā suì", "三十岁": "sān shí suì", "四十五岁": "sì shí wǔ suì", "六十岁": "liù shí suì", "七十八岁": "qī shí bā suì", "学会": "xué huì", "多大": "duō dà", "都行": "dōu xíng", "要是": "yào shi", "还能": "hái néng", "只关心": "zhǐ guān xīn", "只要": "zhǐ yào", "只做": "zhǐ zuò", "数学": "shù xué", "喝": "hē", "茶": "chá", "水": "shuǐ", "坐着": "zuò zhe", "跟着": "gēn zhe", "每周": "měi zhōu", "健康": "jiàn kāng", "为了": "wèi le", "还学": "hái xué", "会弹": "huì tán", "弹得": "tán de", "好听": "hǎo tīng", "背": "bèi", "电影": "diàn yǐng", "回家": "huí jiā", "一遍": "yí biàn", "几遍": "jǐ biàn", "考得": "kǎo de", "多听多说": "duō tīng duō shuō", "女儿": "nǚ ér",
    },

    cast: {
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
      anni: { zh: "安妮", vi: "Annie", image: "../_cast/assets/img/face-anni.webp", voice: "zh-CN-XiaoxiaoNeural" },
      xiaoyu: { zh: "小语", vi: "Tiểu Ngữ", image: "../_cast/assets/img/face-xiaoyu.webp", voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "公园里的老年人", tone: "gōng yuán lǐ de lǎo nián rén", title: "Dạo công viên", say: "有些人即使年龄大了，也坚持去老年班学习。", map: "公园里的老年人", app: "Công viên",
        place: "Lý Văn và Bạch Gia Nguyệt vừa dạo công viên vừa trò chuyện.", image: img("scene-1"), book: "Sách trang 2 và 3",
        dialogue: [
          ["jiayue","这里的老年人真不少。","Người cao tuổi ở đây đông thật."],
          ["liwen","嗯，住在附近的老年人都会来这儿，有的散步，有的唱歌、跳舞，还有的打太极拳。","Ừ, các cụ sống gần đây đều đến, người thì đi dạo, người thì hát, nhảy múa, có người tập thái cực quyền nữa."],
          ["jiayue","他们的生活真丰富，让人羡慕。","Cuộc sống của họ phong phú thật, đáng ngưỡng mộ quá."],
          ["liwen","是的。有些人即使年龄大了，也坚持去老年班学习。","Đúng vậy. Có người dù tuổi đã cao vẫn đều đặn đi học lớp người cao tuổi."],
          ["jiayue","真是活到老学到老啊。","Đúng là còn sống là còn học."],
          ["liwen","对，我爷爷就每周都去老年班学电脑。他总说，老年人也要继续学习，“你看，我都七八十岁了，还上网和网友们聊天儿呢，生活一点儿都不无聊。”","Ừ, như ông mình tuần nào cũng đi học máy tính ở lớp người cao tuổi. Ông hay bảo người già cũng phải học tiếp: “Con xem, ông bảy tám mươi tuổi rồi mà vẫn lên mạng trò chuyện với bạn mạng đấy, cuộc sống chẳng buồn chán chút nào.”"],
        ],
        words: [
          { zh: "老年", py: "lǎonián", pos: "danh từ", vi: "tuổi già", en: "old age", hv: "lão niên", image: img("w-laonian"), ex: [["老年人也喜欢上网。", "Người cao tuổi cũng thích lên mạng."]] },
          { zh: "散步", py: "sànbù", pos: "động từ", vi: "đi dạo", en: "take a walk", hv: "tản bộ", image: img("w-sanbu"), ex: [["我们晚饭后去散步吧。", "Ăn tối xong chúng ta đi dạo nhé."]] },
          { zh: "丰富", py: "fēngfù", pos: "tính từ", vi: "phong phú", en: "plentiful; rich", hv: "phong phú", image: img("w-fengfu"), ex: [["他的工作经验很丰富。", "Kinh nghiệm làm việc của anh ấy rất phong phú."]] },
          { zh: "羡慕", py: "xiànmù", pos: "động từ", vi: "ngưỡng mộ, ghen tị (tích cực)", en: "admire; envy", hv: "tiện mộ", image: img("w-xianmu"), ex: [["我真羡慕你的工作。", "Tôi thật ngưỡng mộ công việc của bạn."]] },
          { zh: "即使", py: "jíshǐ", pos: "liên từ", vi: "cho dù, dù có", en: "even if", hv: "tức sử", image: img("w-jishi"), ex: [["即使下雨，我也要去。", "Dù có mưa tôi cũng đi."]] },
          { zh: "活", py: "huó", pos: "động từ, tính từ", vi: "sống; sinh động", en: "live; lively", hv: "hoạt", image: img("w-huo"), ex: [["爷爷活到了九十岁。", "Ông tôi sống đến chín mươi tuổi."]] },
          { zh: "继续", py: "jìxù", pos: "động từ", vi: "tiếp tục", en: "continue", hv: "kế tục", image: img("w-jixu"), ex: [["休息一下，我们继续走。", "Nghỉ một chút rồi chúng ta đi tiếp."]] },
          { zh: "网友", py: "wǎngyǒu", pos: "danh từ", vi: "bạn trên mạng", en: "Internet friend", hv: "võng hữu", image: img("w-wangyou"), ex: [["她和网友见面了。", "Cô ấy đã gặp mặt bạn trên mạng."]] },
          { zh: "无聊", py: "wúliáo", pos: "tính từ", vi: "buồn chán", en: "boring; bored", hv: "vô liêu", image: img("w-wuliao"), ex: [["周末在家真无聊。", "Cuối tuần ở nhà chán thật."]] },
        ],
        grammar: [
          { title: "即使……，也……: dù có … cũng …", formula: ["即使 + tình huống xấu","也 + kết quả không đổi"], image: img("w-jishi"),
            vi: "Vế đầu nêu chuyện khó khăn hoặc giả định cực đoan. Vế sau vẫn y như cũ.",
            arrows: [
              { from: "明天下大雨。我们会按时出发。", to: "即使明天下大雨，我们也会按时出发。", why: "Mưa to cũng không đổi giờ." },
              { from: "大家都说很难。我要试一试。", to: "即使大家都说很难，我也要试一试。", why: "也 đứng sau chủ ngữ." },
              { from: "即使大家都说很难，也我要试一试。", to: "即使大家都说很难，我也要试一试。", why: "我 đứng trước 也.", fix: true },
            ],
            ex: [["有些人即使年龄大了，也坚持去老年班学习。","Có người dù tuổi đã cao vẫn đều đặn đi học lớp người cao tuổi."]],
          },
        ],
        chain: { frame: "即使___，我也要继续学习。", vi: "Dù …, tôi cũng phải học tiếp.", title: "Khó mấy cũng học!", items: [["很累","Dù rất mệt, tôi cũng phải học tiếp."],["没有时间","Dù không có thời gian, tôi cũng phải học tiếp."],["七十岁了","Dù bảy mươi tuổi rồi, tôi cũng phải học tiếp."]] },
        strokes: ["活","丰"],
      },
      {
        id: "2", time: "课文 2", zh: "数字教室", tone: "shù zì jiào shì", title: "Lớp học số", say: "只要有手机或电脑，我就是不在教室，也可以学习中文。", map: "数字教室", app: "Lớp học số",
        place: "Ở nhà hàng, Lý Văn mời Bạch Gia Nguyệt và Annie ăn cơm.", image: img("scene-2"), book: "Sách trang 4 đến 6",
        dialogue: [
          ["anni","家月，我们今天的课是在数字教室上的，感觉挺不一样的。","Gia Nguyệt này, tiết hôm nay mình học ở phòng học số, cảm giác khác hẳn."],
          ["jiayue","是的，数字教室可以拍照点名，教授在线上点名，不用像线下那样一个个叫名字，特别节约时间。","Ừ, phòng học số chụp ảnh là điểm danh được, giáo sư điểm danh trực tuyến, không phải gọi tên từng người như lớp trực tiếp, tiết kiệm thời gian lắm."],
          ["liwen","最方便的是，课上没听明白时，课后还能在学校网站上找到视频记录看。","Tiện nhất là trên lớp nghe chưa hiểu thì sau giờ học vẫn tìm được video ghi lại trên trang web của trường để xem."],
          ["anni","对，上课我都不用着急记笔记了。","Đúng rồi, lên lớp mình chẳng phải vội ghi chép nữa."],
          ["liwen","不仅数字教室很方便，现在网上到处是学习资料，想查什么都能查到，自学也更方便了。","Không chỉ phòng học số tiện, bây giờ trên mạng đâu đâu cũng có tài liệu học, muốn tra gì cũng ra, tự học cũng tiện hơn."],
          ["jiayue","是的，只要有手机或电脑，我就是不在教室，也可以学习中文，和同学一起练口语。","Ừ, chỉ cần có điện thoại hoặc máy tính, mình có không ở trong lớp thì vẫn học được tiếng Trung, luyện nói cùng bạn bè."],
          ["anni","科技真是让获取知识变得简单多了。","Khoa học công nghệ đúng là khiến việc tiếp thu kiến thức đơn giản hơn nhiều."],
        ],
        words: [
          { zh: "数字", py: "shùzì", pos: "tính từ, danh từ", vi: "kỹ thuật số; con số", en: "digital; numeral", hv: "số tự", image: img("w-shuzi"), ex: [["这是一个数字教室。", "Đây là một phòng học kỹ thuật số."]] },
          { zh: "点名", py: "diǎnmíng", pos: "động từ", vi: "điểm danh", en: "call the roll", hv: "điểm danh", image: img("w-dianming"), ex: [["老师每天都点名。", "Ngày nào thầy cô cũng điểm danh."]] },
          { zh: "教授", py: "jiàoshòu", pos: "danh từ", vi: "giáo sư", en: "professor", hv: "giáo thụ", image: img("w-jiaoshou"), ex: [["张教授讲得很清楚。", "Giáo sư Trương giảng rất rõ ràng."]] },
          { zh: "线上", py: "xiànshàng", pos: "danh từ", vi: "trực tuyến", en: "online", hv: "tuyến thượng", image: img("w-xianshang"), ex: [["我们今天在线上开会。", "Hôm nay chúng tôi họp trực tuyến."]] },
          { zh: "线下", py: "xiànxià", pos: "danh từ", vi: "trực tiếp (ngoài đời)", en: "offline", hv: "tuyến hạ", image: img("w-xianxia"), ex: [["我更喜欢线下上课。", "Tôi thích học trực tiếp hơn."]] },
          { zh: "视频", py: "shìpín", pos: "danh từ", vi: "video", en: "video", hv: "thị tần", image: img("w-shipin"), ex: [["这个视频很有意思。", "Video này rất thú vị."]] },
          { zh: "记录", py: "jìlù", pos: "danh từ", vi: "bản ghi, ghi chép", en: "record", hv: "ký lục", image: img("w-jilu"), ex: [["我看了会议记录。", "Tôi đã xem biên bản cuộc họp."]] },
          { zh: "资料", py: "zīliào", pos: "danh từ", vi: "tài liệu", en: "material", hv: "tư liệu", image: img("w-ziliao"), ex: [["网上有很多学习资料。", "Trên mạng có rất nhiều tài liệu học."]] },
          { zh: "自学", py: "zìxué", pos: "động từ", vi: "tự học", en: "study on one's own", hv: "tự học", image: img("w-zixue"), ex: [["她在家自学中文。", "Cô ấy tự học tiếng Trung ở nhà."]] },
          { zh: "口语", py: "kǒuyǔ", pos: "danh từ", vi: "khẩu ngữ, kỹ năng nói", en: "spoken language", hv: "khẩu ngữ", image: img("w-kouyu"), ex: [["我们每天练口语。", "Ngày nào chúng tôi cũng luyện nói."]] },
          { zh: "科技", py: "kējì", pos: "danh từ", vi: "khoa học công nghệ", en: "science and technology", hv: "khoa kỹ", image: img("w-keji"), ex: [["科技让生活更方便。", "Công nghệ làm cuộc sống tiện hơn."]] },
          { zh: "获取", py: "huòqǔ", pos: "động từ", vi: "thu được, tiếp nhận", en: "obtain", hv: "hoạch thủ", image: img("w-huoqu"), ex: [["我们可以在网上获取知识。", "Chúng ta có thể tiếp thu kiến thức trên mạng."]] },
        ],
        grammar: [
          { title: "就是……，也……: có … thì cũng vẫn …", formula: ["就是 + điều khó nhất","也 + vẫn làm"], image: img("w-zixue"),
            vi: "Nghĩa như 即使……也……, dùng nhiều khi nói.",
            arrows: [
              { from: "我再忙。我要坚持运动。", to: "我就是再忙，也要坚持运动。", why: "Bận mấy cũng vẫn tập." },
              { from: "我今晚不睡觉。我要把它改完。", to: "我就是今晚不睡觉，也要把它改完。", why: "Đưa ra điều cực đoan nhất." },
              { from: "我就是再忙，要坚持运动。", to: "我就是再忙，也要坚持运动。", why: "Vế sau không được thiếu 也.", fix: true },
            ],
            ex: [["我就是不在教室，也可以学习中文，和同学一起练口语。","Mình có không ở trong lớp thì vẫn học được tiếng Trung, luyện nói cùng bạn bè."]],
          },
        ],
        strokes: ["视","技"],
      },
      {
        id: "3", time: "课文 3", zh: "分数不是目的", tone: "fēn shù bú shì mù dì", title: "Nhật ký ngày thứ bảy", say: "教育的目的不是让孩子考高分，而是帮助孩子养成好习惯。", map: "分数不是目的", app: "Trang nhật ký",
        place: "Thứ bảy, Bạch Gia Nguyệt và Lý Văn đến nhà Vương Nhất Tuyết chơi. Về nhà, cô viết nhật ký.", image: img("scene-3"), book: "Sách trang 6 đến 8", letter: "nhật ký",
        dialogue: [
          ["jiayue","今天星期六，我们去了一雪姐姐家。姐姐家的两个孩子很有礼貌，我们一进门，就马上和我们打招呼。","Hôm nay thứ bảy, bọn mình đến nhà chị Nhất Tuyết. Hai con của chị rất lễ phép, bọn mình vừa vào cửa là chào ngay."],
          ["jiayue","在姐姐家，我们也聊到了孩子的教育。姐姐说，以前他们和很多家长一样，觉得孩子上个好大学，人生才是成功的。","Ở nhà chị, bọn mình cũng nói đến chuyện dạy con. Chị kể trước đây anh chị cũng như nhiều phụ huynh, nghĩ con vào được đại học tốt thì đời mới thành công."],
          ["jiayue","所以，他们只关心孩子的分数，结果孩子压力特别大，每天都很不开心。","Vì vậy anh chị chỉ quan tâm điểm số, kết quả là bọn trẻ áp lực ghê gớm, ngày nào cũng không vui."],
          ["jiayue","后来，他们认识到，教育的目的不是让孩子考高分，而是帮助孩子养成好习惯。","Về sau, anh chị nhận ra mục đích của giáo dục không phải là để con thi điểm cao mà là giúp con tạo thói quen tốt."],
          ["jiayue","于是，他们做出改变，每天都给孩子留出时间外出锻炼身体，或者看些自己感兴趣的书。我觉得他们的做法真棒。","Thế là anh chị thay đổi, ngày nào cũng dành thời gian cho con ra ngoài vận động hoặc đọc sách mình thích. Mình thấy cách làm của anh chị tuyệt thật."],
        ],
        words: [
          { zh: "礼貌", py: "lǐmào", pos: "danh từ, tính từ", vi: "lễ phép, lịch sự", en: "courtesy; polite", hv: "lễ mạo", image: img("w-limao"), ex: [["这个孩子很有礼貌。", "Em bé này rất lễ phép."]] },
          { zh: "打招呼", py: "dǎ zhāohu", pos: "cụm từ", vi: "chào hỏi", en: "greet", hv: "đả chiêu hô", image: img("w-zhaohu"), ex: [["他笑着和我打招呼。", "Anh ấy cười chào tôi."]] },
          { zh: "家长", py: "jiāzhǎng", pos: "danh từ", vi: "phụ huynh", en: "parent of a child", hv: "gia trưởng", image: img("w-jiazhang"), ex: [["家长们在门口等孩子。", "Các phụ huynh đợi con ở cổng."]] },
          { zh: "成功", py: "chénggōng", pos: "tính từ, động từ", vi: "thành công", en: "be successful; succeed", hv: "thành công", image: img("w-chenggong"), ex: [["我们终于成功了！", "Cuối cùng chúng ta thành công rồi!"]] },
          { zh: "分数", py: "fēnshù", pos: "danh từ", vi: "điểm số", en: "mark; score", hv: "phân số", image: img("w-fenshu"), ex: [["这次考试的分数很高。", "Điểm thi lần này rất cao."]] },
          { zh: "目的", py: "mùdì", pos: "danh từ", vi: "mục đích", en: "purpose", hv: "mục đích", image: img("w-mudi"), ex: [["你学中文的目的是什么？", "Mục đích học tiếng Trung của bạn là gì?"]] },
          { zh: "养成", py: "yǎngchéng", pos: "động từ", vi: "tạo thành (thói quen)", en: "cultivate", hv: "dưỡng thành", image: img("w-yangcheng"), ex: [["他养成了早起的习惯。", "Cậu ấy đã tạo được thói quen dậy sớm."]] },
          { zh: "留", py: "liú", pos: "động từ", vi: "để dành, giữ lại", en: "reserve; stay", hv: "lưu", image: img("w-liu"), ex: [["给我留一个位子吧。", "Giữ cho tôi một chỗ nhé."]] },
          { zh: "做法", py: "zuòfǎ", pos: "danh từ", vi: "cách làm", en: "way of doing a thing", hv: "tố pháp", image: img("w-zuofa"), ex: [["这个菜的做法很简单。", "Cách làm món này rất đơn giản."]] },
          { zh: "棒", py: "bàng", pos: "tính từ", vi: "tuyệt, giỏi", en: "excellent", hv: "bổng", image: img("w-bang"), ex: [["你唱得真棒！", "Bạn hát tuyệt thật!"]] },
        ],
        grammar: [
          { title: "不是……，而是……: không phải … mà là …", formula: ["不是 + điều sai","而是 + điều đúng"], image: img("w-mudi"),
            vi: "Gạt bỏ điều thứ nhất, khẳng định điều thứ hai.",
            arrows: [
              { from: "我不想喝茶。我想喝水。", to: "我不是想喝茶，而是想喝水。", why: "Đổi cái sai lấy cái đúng." },
              { from: "我没直接回家。我先去超市买笔。", to: "我放学后不是直接回家，而是先去超市买笔。", why: "Hai vế có dạng giống nhau." },
              { from: "他不是老师，但是学生。", to: "他不是老师，而是学生。", why: "Vế sau dùng 而是.", fix: true },
            ],
            ex: [["教育的目的不是让孩子考高分，而是帮助孩子养成好习惯。","Mục đích của giáo dục không phải là để con thi điểm cao mà là giúp con tạo thói quen tốt."]],
          },
        ],
        strokes: ["目","功"],
      },
      {
        id: "4", time: "课文 4", zh: "学习，让生活更有意义", tone: "xué xí ràng shēng huó gèng yǒu yì yì", title: "Học để sống có ý nghĩa", say: "人要一直坚持学习，就是说，学习是人一生的事情。", map: "学习，让生活更有意义", app: "Đại học tuổi già",
        place: "Bài đọc: từ câu nói của Khổng Tử đến ông nội tập đàn piano.", image: img("scene-4"), book: "Sách trang 8 đến 11", letter: "bài đọc",
        dialogue: [
          ["xiaoyu","“学而不厌”是两千多年前中国教育家孔子说过的话，意思是人要一直坚持学习，就是说，学习是人一生的事情，要活到老学到老。","“Học không biết chán” là lời của Khổng Tử, nhà giáo dục Trung Quốc hơn hai nghìn năm trước, ý là con người phải luôn kiên trì học, tức là học là chuyện cả đời, còn sống là còn học."],
          ["xiaoyu","在世界快速变化的今天，“学而不厌”变得更加重要。","Ngày nay khi thế giới thay đổi nhanh chóng, “học không biết chán” càng trở nên quan trọng."],
          ["xiaoyu","我有一位很优秀的律师朋友，他一直在学习新的法律知识。他说，这不仅是律师的要求和责任，也是提高自己能力的重要方法。","Tôi có một người bạn luật sư rất giỏi, anh ấy luôn học kiến thức luật mới. Anh nói đó không chỉ là yêu cầu và trách nhiệm của luật sư mà còn là cách quan trọng để nâng cao năng lực."],
          ["xiaoyu","同时我也认为，人就是不再工作了，坚持学习仍很重要。","Đồng thời tôi cũng cho rằng dù không còn đi làm nữa, kiên trì học vẫn rất quan trọng."],
          ["xiaoyu","就像我爷爷，虽然七十多岁了，每天还准时去老年大学上课，学习做网页、弹钢琴。","Như ông tôi, tuy hơn bảy mươi tuổi, ngày nào vẫn đến lớp ở đại học người cao tuổi đúng giờ, học làm trang web, đánh piano."],
          ["xiaoyu","他说，重新当一回学生，生活更有意思了，也感觉自己变年轻了。","Ông bảo được làm học sinh lại một lần, cuộc sống thú vị hơn, thấy mình cũng trẻ ra."],
        ],
        words: [
          { zh: "一生", py: "yìshēng", pos: "danh từ", vi: "cả đời", en: "all one's life", hv: "nhất sinh", image: img("w-yisheng"), ex: [["他一生都在学习。", "Cả đời ông ấy đều học."]] },
          { zh: "快速", py: "kuàisù", pos: "tính từ", vi: "nhanh chóng", en: "rapid; fast", hv: "khoái tốc", image: img("w-kuaisu"), ex: [["城市在快速发展。", "Thành phố đang phát triển nhanh chóng."]] },
          { zh: "优秀", py: "yōuxiù", pos: "tính từ", vi: "xuất sắc", en: "excellent", hv: "ưu tú", image: img("w-youxiu"), ex: [["她是一位优秀的老师。", "Cô ấy là một giáo viên xuất sắc."]] },
          { zh: "律师", py: "lǜshī", pos: "danh từ", vi: "luật sư", en: "lawyer", hv: "luật sư", image: img("w-lvshi"), ex: [["我姐姐是律师。", "Chị tôi là luật sư."]] },
          { zh: "仍", py: "réng", pos: "phó từ", vi: "vẫn", en: "still", hv: "nhưng", image: img("w-reng"), ex: [["他病了，仍坚持工作。", "Anh ấy ốm mà vẫn làm việc."]] },
          { zh: "准时", py: "zhǔnshí", pos: "tính từ", vi: "đúng giờ", en: "punctual", hv: "chuẩn thời", image: img("w-zhunshi"), ex: [["飞机准时起飞了。", "Máy bay đã cất cánh đúng giờ."]] },
          { zh: "网页", py: "wǎngyè", pos: "danh từ", vi: "trang web", en: "webpage", hv: "võng hiệt", image: img("w-wangye"), ex: [["这个网页打不开。", "Trang web này không mở được."]] },
          { zh: "弹", py: "tán", pos: "động từ", vi: "đánh, gảy (đàn)", en: "play (an instrument)", hv: "đàn", image: img("w-tan"), ex: [["你会弹什么？", "Bạn biết chơi đàn gì?"]] },
          { zh: "钢琴", py: "gāngqín", pos: "danh từ", vi: "đàn piano", en: "piano", hv: "cương cầm", image: img("w-gangqin"), ex: [["小雪很喜欢弹钢琴。", "Tiểu Tuyết rất thích đánh piano."]] },
          { zh: "重新", py: "chóngxīn", pos: "phó từ", vi: "làm lại từ đầu", en: "again; anew", hv: "trùng tân", image: img("w-chongxin"), ex: [["这个字我要重新写。", "Chữ này tôi phải viết lại."]] },
        ],
        grammar: [
          { title: "就是说: tức là, nói cách khác", formula: ["ý thứ nhất","就是说","nói lại cho rõ hơn"], image: img("w-yisheng"),
            vi: "Giải thích lại điều vừa nói bằng lời dễ hiểu hơn.",
            arrows: [
              { from: "别着急写。想好后再写。", to: "别着急写，就是说，想好后再写。", why: "Nói lại cho rõ." },
              { from: "你完成得越多，工资越高。", to: "工资根据完成情况来发，就是说，你完成得越多，工资越高。", why: "Giải thích một quy định." },
              { from: "就是说，别着急写，想好后再写。", to: "别着急写，就是说，想好后再写。", why: "就是说 đứng giữa hai ý.", fix: true },
            ],
            ex: [["人要一直坚持学习，就是说，学习是人一生的事情，要活到老学到老。","Con người phải luôn kiên trì học, tức là học là chuyện cả đời, còn sống là còn học."]],
          },
        ],
        fill: [
          ["即使每天工作很忙，我也会___出时间读书。","留","Dù ngày nào cũng bận việc, tôi vẫn dành thời gian đọc sách."],
          ["我刚坐下，她就过来和我___。","打招呼","Tôi vừa ngồi xuống thì cô ấy đã đến chào tôi."],
          ["小雪很喜欢___钢琴，每天都练习。","弹","Tiểu Tuyết rất thích đánh piano, ngày nào cũng tập."],
          ["他非常___，把任务交给他，我很放心。","优秀","Anh ấy rất giỏi, giao nhiệm vụ cho anh ấy tôi rất yên tâm."],
          ["老王工作三十年了，有很___的工作经验。","丰富","Ông Vương làm việc ba mươi năm rồi, kinh nghiệm rất phong phú."],
        ],
        look: [
          { image: img("look-1"), zh: "这两位___人笑得很开心。", a: "老年", vi: "Hai cụ cười rất vui." },
          { image: img("look-2"), zh: "飞机___起飞了。", a: "准时", vi: "Máy bay cất cánh đúng giờ." },
          { image: img("look-3"), zh: "他们在水边___。", a: "散步", vi: "Họ đang đi dạo bên bờ nước." },
          { image: img("look-4"), zh: "她在家___，桌子上都是书。", a: "自学", vi: "Cô ấy tự học ở nhà, trên bàn toàn sách." },
        ],
        pairTitle: "Mạng ảnh hưởng thế nào?",
        pair: [["你觉得网络对我们有什么好的影响？","Bạn thấy mạng có ảnh hưởng tốt gì tới chúng ta?"],["网上到处是资料，自学更方便了。","Trên mạng đâu cũng có tài liệu, tự học tiện hơn."],["有没有不好的影响？","Có ảnh hưởng xấu không?"],["有。有些人不是在学习，而是在玩儿游戏。","Có. Có người không phải đang học mà là đang chơi game."],["对，就是再喜欢上网，也要留出时间锻炼。","Đúng, có thích lên mạng mấy thì cũng phải dành thời gian vận động."]],
        strokes: ["弹","重"],
      },
    ],

    walk: {
      intro: "Một ngày của ông nội đi học lại. Mỗi câu đúng là một phím đàn vang lên.", got: "Đúng nốt rồi!",
      stops: [
        { time: "Sáng sớm", vi: "Trời mưa to. Ông vẫn đi học.", a: "即使下大雨，我也要去上课。", o: ["即使下大雨，也我要去上课。","也下大雨，我即使要去上课。"] },
        { time: "Cổng công viên", vi: "Khen cuộc sống của các cụ phong phú, đáng ngưỡng mộ.", a: "他们的生活真丰富，让人羡慕。", o: ["他们的丰富真生活，让人羡慕。","他们的生活真丰富，羡慕让人。"] },
        { time: "Trên xe buýt", vi: "Bạn nói bận quá không tập được. Ông khuyên bận mấy cũng phải tập.", a: "就是再忙，也要坚持运动。", o: ["就是再忙，要坚持运动。","再忙就是，也要坚持运动。"] },
        { time: "Trong lớp", vi: "Nói học không phải vì điểm mà để vui.", a: "我学习不是为了分数，而是为了开心。", o: ["我学习而是为了分数，不是为了开心。","我学习不是为了分数，但是为了开心。"] },
        { time: "Bên cây đàn", vi: "Đánh sai một đoạn. Xin đánh lại từ đầu.", a: "我想重新弹一遍。", o: ["我想弹重新一遍。","我重新想一遍弹。"] },
        { time: "Trên đường về", vi: "Giải thích câu 活到老学到老.", a: "就是说，学习是一生的事情。", o: ["说就是，学习是一生的事情。","就是说，一生是学习的事情。"] },
      ],
      all: "Đủ sáu nốt, thành một khúc nhạc rồi. Học đến già vẫn hay!", some: "Mới vang {n} nốt. Đàn lại một lần cho đủ sáu nhé.",
    },

    cando: [
      ["Nói khó khăn mấy cũng vẫn làm.","即使下雨，我也要去。"],
      ["Nói quyết tâm khi trò chuyện.","我就是再忙，也要坚持运动。"],
      ["Sửa một hiểu lầm.","我不是想喝茶，而是想喝水。"],
      ["Giải thích lại cho dễ hiểu.","别着急写，就是说，想好后再写。"],
      ["Nói về học trực tuyến.","我们可以在网上获取知识。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Dù có mưa tôi cũng đi.", a: "即使下雨，我也要去。", o: ["也下雨，我即使要去。","即使下雨，也我要去。"] },
      { id: "q2", l: 1, mode: "listen", say: "我爷爷每周都去老年班学电脑。", q: "Nghe. Ông học gì?", a: "máy tính", o: ["đánh piano","thái cực quyền"] },
      { id: "q3", l: 1, mode: "order", q: "Nghỉ một chút rồi chúng ta đi tiếp.", a: ["休息一下，","我们","继续","走。"] },
      { id: "q4", l: 1, mode: "mc", q: "周末没事做，真___。", a: "无聊", o: ["丰富","羡慕"] },
      { id: "q5", l: 1, mode: "tone", say: "散步", q: "Nghe và chọn pinyin đúng.", a: "sànbù", o: ["sānbù","sànbú"] },
      { id: "q6", l: 1, mode: "tf", q: "李文的爷爷觉得生活很无聊。", a: "Sai", why: "爷爷说，生活一点儿都不无聊。" },
      { id: "q7", l: 1, mode: "mc", q: "你会说四种语言，我真___你！", a: "羡慕", o: ["继续","散步"] },
      { id: "q8", l: 2, mode: "mc", q: "Tôi có bận mấy cũng phải tập thể thao.", a: "我就是再忙，也要坚持运动。", o: ["我再忙就是，也要坚持运动。","我就是再忙，要坚持运动。"] },
      { id: "q9", l: 2, mode: "listen", say: "上课没听明白时，可以看学校网站上的视频。", q: "Nghe. Nghe giảng chưa hiểu thì làm gì?", a: "xem video của trường", o: ["hỏi bạn cùng bàn","mua thêm sách"] },
      { id: "q10", l: 2, mode: "order", q: "Cô ấy tự học tiếng Trung ở nhà.", a: ["她","在家","自学","中文。"] },
      { id: "q11", l: 2, mode: "mc", q: "我想和中国朋友多练___。", a: "口语", o: ["点名","线下"] },
      { id: "q12", l: 2, mode: "tone", say: "教授", q: "Nghe và chọn pinyin đúng.", a: "jiàoshòu", o: ["jiāoshòu","jiàoshǒu"] },
      { id: "q13", l: 2, mode: "tf", q: "数字教室可以拍照点名，很节约时间。", a: "Đúng" },
      { id: "q14", l: 2, mode: "mc", q: "网上到处是学习___，想查什么都能查到。", a: "资料", o: ["教授","科技"] },
      { id: "q15", l: 3, mode: "mc", q: "Tôi không phải muốn uống trà mà là muốn uống nước.", a: "我不是想喝茶，而是想喝水。", o: ["我而是想喝茶，不是想喝水。","我不是想喝茶，但是想喝水。"] },
      { id: "q16", l: 3, mode: "listen", say: "姐姐家的两个孩子很有礼貌，一见面就和我打招呼。", q: "Nghe. Hai đứa trẻ thế nào?", a: "rất lễ phép", o: ["rất nghịch","rất mệt"] },
      { id: "q17", l: 3, mode: "order", q: "Cậu ấy đã tạo được thói quen dậy sớm.", a: ["他","养成了","早起的","习惯。"] },
      { id: "q18", l: 3, mode: "mc", q: "你学中文的___是什么？", a: "目的", o: ["分数","礼貌"] },
      { id: "q19", l: 3, mode: "tone", say: "成功", q: "Nghe và chọn pinyin đúng.", a: "chénggōng", o: ["chēnggōng","chénggóng"] },
      { id: "q20", l: 3, mode: "tf", q: "王一雪现在只关心孩子的分数。", a: "Sai", why: "现在她每天给孩子留出时间锻炼、看书。" },
      { id: "q21", l: 3, mode: "mc", q: "这个菜的___很简单，我教你。", a: "做法", o: ["家长","成功"] },
      { id: "q22", l: 4, mode: "mc", q: "Đừng vội viết, tức là nghĩ kỹ rồi hãy viết.", a: "别着急写，就是说，想好后再写。", o: ["就是说别着急写，想好后再写。","别着急写，说就是，想好后再写。"] },
      { id: "q23", l: 4, mode: "listen", say: "我爷爷七十多岁了，每天还准时去老年大学上课。", q: "Nghe. Ông thường làm gì?", a: "đi học đúng giờ", o: ["ở nhà xem ti vi","đi làm muộn"] },
      { id: "q24", l: 4, mode: "order", q: "Chữ này tôi phải viết lại.", a: ["这个字","我要","重新","写。"] },
      { id: "q25", l: 4, mode: "mc", q: "飞机___起飞了，一分钟都不差。", a: "准时", o: ["快速","一生"] },
      { id: "q26", l: 4, mode: "tone", say: "律师", q: "Nghe và chọn pinyin đúng.", a: "lǜshī", o: ["lùshī","lǜshí"] },
      { id: "q27", l: 4, mode: "tf", q: "“学而不厌”是孔子说过的话。", a: "Đúng" },
      { id: "q28", l: 4, mode: "mc", q: "他病了，___坚持工作。", a: "仍", o: ["弹","留"] },
    ],

    /* six keys: age, sentence, Vietnamese */
    ages: [["六岁", "六岁，我开始弹钢琴。", "Sáu tuổi, tôi bắt đầu tập piano."], ["十八岁", "十八岁，我上了大学。", "Mười tám tuổi, tôi vào đại học."], ["三十岁", "三十岁，我在线上自学中文。", "Ba mươi tuổi, tôi tự học tiếng Trung trên mạng."], ["四十五岁", "四十五岁，我重新当学生。", "Bốn mươi lăm tuổi, tôi lại làm học sinh."], ["六十岁", "六十岁，我去老年大学。", "Sáu mươi tuổi, tôi học đại học người cao tuổi."], ["七十八岁", "七十八岁，我学会了做网页！", "Bảy mươi tám tuổi, tôi biết làm trang web rồi!"]],
    even: [["即使明天下大雨，……", "我们也会按时出发。", "我们就不出发了。"], ["即使不在一个学校了，……", "我们也是好朋友。", "我们就不聊天儿了。"], ["即使任务很重，……", "我们也能完成。", "我们别继续了。"]],
    notbut: [["他们", "在聊天儿", "在线上开会", "Họ không phải đang tán gẫu mà là đang họp trực tuyến."], ["他", "在玩儿游戏", "在练口语", "Cậu ấy không phải đang chơi game mà là đang luyện nói."], ["我", "不想去", "没有时间去", "Tôi không phải không muốn đi mà là không có thời gian đi."]],
    effect: [["网上到处是资料，自学更方便。", "Trên mạng đâu cũng có tài liệu, tự học tiện hơn."], ["有的人每天只上网，不锻炼身体。", "Có người cả ngày chỉ lên mạng, không vận động."]],
  };
  const U = window.PCA_UNIT;
  U.notSay = (t) => `${t[0]}不是${t[1]}，而是${t[2]}。`;
  U.extraSay = [...U.ages.map((r) => r[1]), ...U.even.flatMap((r) => [r[0].replace("，……", "，"), r[1], r[2]]), ...U.notbut.map(U.notSay), ...U.effect.map((r) => r[0]), "网络给我们带来什么影响？", "你多大？多大都行！", "真丰富啊！", "线上还是线下？", "真棒！", "活到老学到老！", "重新当一回学生！"];
  /* six people from a small boy to an old man, each 150 × 300, feet on the key */
  U.person = (i) => { const P = [
      { h: .62, hair: "#2a0a22", top: "#ffc93c", leg: "#3f6fd1" }, { h: .92, hair: "#2a0a22", top: "#3f6fd1", leg: "#2a0a22" }, { h: 1, hair: "#2a0a22", top: "#fff8ec", leg: "#8a4a2f" },
      { h: 1, hair: "#4a3a44", top: "#2f9e83", leg: "#2a0a22" }, { h: .96, hair: "#b9aeb5", top: "#f7a58b", leg: "#54616b" }, { h: .88, hair: "#ffffff", top: "#ffc93c", leg: "#54616b" }][i];
    const S = 'stroke="#2a0a22" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"', extra = [
      '<path d="M42 150h-16v46h16z" fill="#e0452c" ' + S + '/>', '<path d="M40 62l35-16 35 16-35 16zM108 64v22" fill="#2a0a22" ' + S + '/>', '<path d="M96 168h44v28h-44zM88 200h60" fill="#cfe6f2" ' + S + '/>',
      '<path d="M100 178h34v40h-34z" fill="#ffc93c" ' + S + '/>', '<path d="M62 92h11m8 0h11" ' + S + ' fill="none"/><circle cx="64" cy="92" r="9" fill="none" ' + S + '/><circle cx="88" cy="92" r="9" fill="none" ' + S + '/>', '<path d="M126 296V190a13 13 0 0 0-26 0" fill="none" stroke="#fff8ec" stroke-width="8" stroke-linecap="round"/><path d="M62 108q14 12 28 0l-5 16h-18z" fill="#fff" ' + S + '/>'][i];
    return `<svg class="pp" viewBox="0 0 150 300" aria-hidden="true"><g transform="translate(75 298) scale(${P.h}) translate(-75 -298)"><path d="M54 296v-74h42v74H79v-46h-8v46z" fill="${P.leg}" ${S}/><path d="M40 224v-68q0-26 35-26t35 26v68z" fill="${P.top}" ${S}/><path d="M42 160l-14 50M108 160l14 50" fill="none" ${S}/><circle cx="75" cy="92" r="32" fill="#ffd9bf" ${S}/><path d="M42 92q-2-38 33-38t33 38q-12-6-16-20-22 14-50 20z" fill="${P.hair}" ${S}/><path d="M66 106q9 7 18 0" fill="none" ${S}/>${extra}</g></svg>`; };
})();
