/* HSK 4A Lesson 4, 很高兴能帮到你. All content of the review page and the presentation. Source: 新HSK教程 4上, pages 35–46. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk4-lesson4-metro-line", course: "HSK 4A", lesson: "Bài 4",
      title: "很高兴能帮到你", titlePy: "hěn gāo xìng néng bāng dào nǐ", titleVi: "Rất vui vì giúp được bạn",
      hero: "很高兴能帮到你！", line: "Đi một tuyến tàu, gặp sáu chuyện tử tế.",
      about: "动词+得了/不了, 再说, 既……又……, 来得及/来不及. Trang là bản đồ tuyến tàu điện ngầm: chạm vào một ga, đoàn tàu chạy đến và kể một chuyện giúp nhau. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#e8323c", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a city metro map, one red line bends past six small acts of help", navigation: "a line with stations, the current stop is the big one", signature: "tap a station, the train rides along the line to it and tells its story", fonts: ["Overpass","LXGW WenKai GB","Andika"], palette: ["#ccd6ff","#1a1f4d","#e8323c","#ffc21a","#ffffff"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "感": "gǎn", "联": "lián", "流": "liú", "博": "bó", "物": "wù", "馆": "guǎn", "空": "kōng", "及": "jí", "顺": "shùn", "愉": "yú", "售": "shòu", "谢谢": "xiè xie", "课文": "kè wén", "心": "xīn", "你好": "nǐ hǎo", "你们": "nǐ men", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "谢": "xiè", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "七": "qī", "一": "yī", "几": "jǐ", "请": "qǐng", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "一个": "yí gè", "两个": "liǎng gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "两": "liǎng", "五": "wǔ", "六": "liù", "八": "bā", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "会": "huì", "菜": "cài", "新": "xīn", "去": "qù", "些": "xiē", "手机": "shǒu jī", "哪儿": "nǎ r", "东西": "dōng xi", "怎么": "zěn me", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "店": "diàn", "电": "diàn", "影": "yǐng", "房间": "fáng jiān", "学校": "xué xiào", "能": "néng", "胡医生": "Hú yī shēng", "不能": "bù néng", "作": "zuò", "那": "nà", "这儿": "zhè r", "售货员": "shòu huò yuán", "钱": "qián", "这些": "zhè xiē", "少": "shǎo", "不少": "bù shǎo", "苹果": "píng guǒ", "便宜": "pián yi", "男": "nán", "分": "fēn", "这家": "zhè jiā", "好吃": "hǎo chī", "电影": "diàn yǐng", "这个": "zhè ge", "一些": "yì xiē", "水": "shuǐ", "衣": "yī", "果": "guǒ", "中": "zhōng", "我们": "wǒ men", "中文": "Zhōng wén", "他": "tā", "还": "hái", "忙": "máng", "和": "hé", "没有": "méi yǒu", "呢": "ne", "饭": "fàn", "电话": "diàn huà", "超市": "chāo shì", "他们": "tā men", "坐": "zuò", "上课": "shàng kè", "里": "li", "后": "hòu", "上": "shàng", "到": "dào", "学习": "xué xí", "时候": "shí hou", "开车": "kāi chē", "车": "chē", "大学": "dà xué", "起床": "qǐ chuáng", "对": "duì", "说": "shuō", "要": "yào", "不要": "bú yào", "不想": "bù xiǎng", "学生们": "xué shēng men", "觉": "jiào", "床": "chuáng", "开": "kāi", "知": "zhī", "高": "gāo", "工作": "gōng zuò", "休息": "xiū xi", "上班": "shàng bān", "日": "rì", "班": "bān", "半": "bàn", "下": "xià", "外": "wài", "漂亮": "piào liang", "工": "gōng", "这里": "zhè lǐ", "下雨": "xià yǔ", "雨": "yǔ", "了": "le", "觉得": "jué de", "来": "lái", "公司": "gōng sī", "病": "bìng", "回": "huí", "回家": "huí jiā", "热": "rè", "没来": "méi lái", "高兴": "gāo xìng", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "打": "dǎ", "家月": "Jiā yuè", "月": "yuè", "服务员": "fú wù yuán", "给": "gěi", "早饭": "zǎo fàn", "牛奶": "niú nǎi", "天中": "Tiān zhōng", "陈": "Chén", "中国": "Zhōng guó", "国": "guó", "很忙": "hěn máng", "明天": "míng tiān", "年": "nián", "中午": "zhōng wǔ", "有些": "yǒu xiē", "有的": "yǒu de", "话": "huà", "听": "tīng", "早": "zǎo", "晚": "wǎn", "太晚了": "tài wǎn le", "下班": "xià bān", "很多": "hěn duō", "同学们": "tóng xué men", "九": "jiǔ", "今年": "jīn nián", "北京": "Běi jīng", "飞机": "fēi jī", "小时": "xiǎo shí", "家人": "jiā rén", "时间": "shí jiān", "接": "jiē", "出去": "chū qù", "十五": "shí wǔ", "飞": "fēi", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "加": "jiā", "号": "hào", "一起": "yì qǐ", "现在": "xiàn zài", "分钟": "fēn zhōng", "事": "shì", "钟": "zhōng", "只": "zhī", "游": "yóu", "间": "jiān", "帮": "bāng", "就": "jiù", "让": "ràng", "有时": "yǒu shí", "过": "guò", "教": "jiào", "走": "zǒu", "起": "qǐ", "样": "yàng", "自己": "zì jǐ", "拿": "ná", "更": "gèng", "面": "miàn", "快": "kuài", "刘爷爷": "Liú yé ye", "地": "de", "足": "zú", "往": "wǎng", "足球": "zú qiú", "球": "qiú", "得": "de", "比": "bǐ", "路": "lù", "走路": "zǒu lù", "门": "mén", "词": "cí", "好好": "hǎo hǎo", "还没": "hái méi", "开始": "kāi shǐ", "身": "shēn", "别": "bié", "休": "xiū", "息": "xi", "送": "sòng", "色": "sè", "所以": "suǒ yǐ", "跟": "gēn", "服": "fú", "运动": "yùn dòng", "几个": "jǐ gè", "离": "lí", "近": "jìn", "动": "dòng", "着": "zhe", "路上": "lù shang", "身体": "shēn tǐ", "最": "zuì", "最近": "zuì jìn", "很快": "hěn kuài", "儿": "ér", "情": "qíng", "出": "chū", "每": "měi", "每天": "měi tiān", "绿": "lǜ", "等": "děng", "乐": "lè", "正": "zhèng", "地铁": "dì tiě", "楼": "lóu", "站": "zhàn", "网上": "wǎng shang", "来得": "lái de", "网": "wǎng", "漂": "piào", "花": "huā", "花店": "huā diàn", "上网": "shàng wǎng", "告诉": "gào su", "你们班": "nǐ men bān", "小李": "Xiǎo Lǐ", "房": "fáng", "远": "yuǎn", "上去": "shàng qù", "包": "bāo", "位": "wèi", "手里": "shǒu lǐ", "过来": "guò lái", "不远": "bù yuǎn", "票": "piào", "忘": "wàng", "忘了": "wàng le", "张": "zhāng", "高中": "gāo zhōng", "对了": "duì le", "北京大学": "Běi jīng Dà xué", "吃得": "chī de", "的时候": "de shí hou", "休息休息": "xiū xi xiū xi", "绿色": "lǜ sè", "祝": "zhù", "发": "fā", "饭馆": "fàn guǎn", "买票": "mǎi piào", "周": "zhōu", "子": "zi", "箱子": "xiāng zi", "重要": "zhòng yào", "应该": "yīng gāi", "短": "duǎn", "带": "dài", "帮助": "bāng zhù", "方": "fāng", "又": "yòu", "咱们": "zán men", "办": "bàn", "先": "xiān", "平": "píng", "水平": "shuǐ píng", "越来越": "yuè lái yuè", "越": "yuè", "游戏": "yóu xì", "么": "me", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "我的": "wǒ de", "你的": "nǐ de", "你看": "nǐ kàn", "校": "xiào", "兴": "xìng", "常": "cháng", "识": "shi", "告诉我": "gào su wǒ", "比赛": "bǐ sài", "把": "bǎ", "有时间": "yǒu shí jiān", "怎么办": "zěn me bàn", "收": "shōu", "还给": "huán gěi", "作业": "zuò yè", "提高": "tí gāo", "历史": "lì shǐ", "市": "shì", "行": "xíng", "用": "yòng", "箱": "xiāng", "才": "cái", "自": "zì", "铁": "tiě", "急": "jí", "很好": "hěn hǎo", "十二": "shí èr", "现": "xiàn", "苹": "píng", "喜": "xǐ", "欢": "huān", "司": "sī", "为": "wèi", "同事": "tóng shì", "城市": "chéng shì", "选": "xuǎn", "需要": "xū yào", "比较": "bǐ jiào", "该": "gāi", "亮": "liàng", "冰": "bīng", "我家": "wǒ jiā", "体": "tǐ", "车里": "chē li", "去吧": "qù ba", "雨伞": "yǔ sǎn", "伞": "sǎn", "借": "jiè", "变": "biàn", "邻": "lín", "饮料": "yǐn liào", "冰箱": "bīng xiāng", "除了": "chú le", "音乐": "yīn yuè", "参": "cān", "参加": "cān jiā", "十一": "shí yī", "奶": "nǎi", "冰箱里": "bīng xiāng li", "一点": "yì diǎn", "邻居": "lín jū", "信": "xìn", "打算": "dǎ suàn", "相": "xiàng", "骑": "qí", "安": "ān", "安静": "ān jìng", "自行车": "zì xíng chē", "静": "jìng", "方便": "fāng biàn", "环境": "huán jìng", "搬": "bān", "选择": "xuǎn zé", "附近": "fù jìn", "平时": "píng shí", "服务": "fú wù", "保护": "bǎo hù", "帮我": "bāng wǒ", "周末": "zhōu mò", "活": "huó", "没电": "méi diàn", "锻炼": "duàn liàn", "没电了": "méi diàn le", "太客气": "tài kè qi", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "出发": "chū fā", "刚": "gāng", "地铁站": "dì tiě zhàn", "起飞": "qǐ fēi", "牛": "niú", "不来": "bù lái", "高铁": "gāo tiě", "辆": "liàng", "新鲜": "xīn xiān", "不买": "bù mǎi", "锻炼身体": "duàn liàn shēn tǐ", "男生": "nán shēng", "程": "chéng", "护": "hù", "越来越多": "yuè lái yuè duō", "知识": "zhī shi", "通知": "tōng zhī", "活动": "huó dòng", "课程": "kè chéng", "直": "zhí", "购": "gòu", "处": "chù", "保": "bǎo", "扫": "sǎo", "不仅": "bù jǐn", "现金": "xiàn jīn", "不高": "bù gāo", "甚至": "shèn zhì", "正好": "zhèng hǎo", "直接": "zhí jiē", "扫码": "sǎo mǎ", "提供": "tí gōng", "个人": "gè rén", "小小": "Xiǎo xiǎo", "热闹": "rè nao", "餐": "cān",
      "帮到": "bāng dào", "不了": "bu liǎo", "得了": "de liǎo", "秘密": "mì mì", "价格": "jià gé", "收拾": "shōu shi", "收拾房间": "shōu shi fáng jiān", "雨伞架": "yǔ sǎn jià", "啊": "ā", "停机": "tíng jī", "看上去": "kàn shang qu", "着急": "zháo jí", "帮忙": "bāng máng", "交电话费": "jiāo diàn huà fèi", "电话费": "diàn huà fèi", "没带": "méi dài", "上不了": "shàng bu liǎo", "买不了": "mǎi bu liǎo", "来不了": "lái bu liǎo", "上得了": "shàng de liǎo", "吃得了": "chī de liǎo", "吃不了": "chī bu liǎo", "参加得了": "cān jiā de liǎo", "参加不了": "cān jiā bu liǎo", "去不了": "qù bu liǎo", "拿不了": "ná bu liǎo", "拿得了": "ná de liǎo", "买张票": "mǎi zhāng piào", "北京大学站": "Běi jīng Dà xué Zhàn", "还给你": "huán gěi nǐ", "别客气": "bié kè qi", "客气": "kè qi", "阿姨": "ā yí", "站在": "zhàn zài", "不上楼": "bú shàng lóu", "拿过来": "ná guò lai", "一会儿": "yí huì r", "剩下的": "shèng xià de", "提上去": "tí shàng qu", "提着": "tí zhe", "提": "tí", "不用": "bú yòng", "太重": "tài zhòng", "重": "zhòng", "没事": "méi shì", "就算": "jiù suàn", "就是要": "jiù shì yào", "辛苦": "xīn kǔ", "短距离": "duǎn jù lí", "距离": "jù lí", "往往": "wǎng wǎng", "常见": "cháng jiàn", "这样": "zhè yàng", "为了": "wèi le", "省力气": "shěng lì qi", "力气": "lì qi", "省了": "shěng le", "省": "shěng", "一辆": "yí liàng", "发雨衣": "fā yǔ yī", "雨衣": "yǔ yī", "工作日": "gōng zuò rì", "没来得及": "méi lái de jí", "来得及": "lái de jí", "来不及": "lái bu jí", "买到": "mǎi dào", "包子": "bāo zi", "送给": "sòng gěi", "小小的": "xiǎo xiǎo de", "变得": "biàn de", "贴心": "tiē xīn", "起晚": "qǐ wǎn", "走走": "zǒu zou", "带回家": "dài huí jiā", "打扫": "dǎ sǎo", "面包": "miàn bāo", "不算远": "bú suàn yuǎn", "一点儿": "yì diǎn r", "也没有": "yě méi yǒu", "太晚": "tài wǎn", "外面": "wài miàn", "门课程": "mén kè chéng", "学到": "xué dào", "十二点": "shí èr diǎn", "十一点半": "shí yī diǎn bàn", "九点": "jiǔ diǎn", "八点": "bā diǎn", "七点": "qī diǎn", "十五分钟": "shí wǔ fēn zhōng", "还有": "hái yǒu", "好好休息": "hǎo hǎo xiū xi", "我病了": "wǒ bìng le", "一位": "yí wèi", "借雨伞": "jiè yǔ sǎn", "雨停了": "yǔ tíng le", "停了": "tíng le", "停车": "tíng chē", "交作业": "jiāo zuò yè", "太多": "tài duō", "剩了": "shèng le", "重不重": "zhòng bu zhòng", "裤子": "kù zi", "开会": "kāi huì", "半小时": "bàn xiǎo shí", "感谢": "gǎn xiè", "联系": "lián xì", "停": "tíng", "交": "jiāo", "费": "fèi", "信号": "xìn hào", "方式": "fāng shì", "再说": "zài shuō", "互相": "hù xiāng", "剩": "shèng", "袋子": "dài zi", "算": "suàn", "之间": "zhī jiān", "既": "jì", "出行": "chū xíng", "流行": "liú xíng", "电动车": "diàn dòng chē", "速度": "sù dù", "充电": "chōng diàn", "顺便": "shùn biàn", "免费": "miǎn fèi", "心情": "xīn qíng", "乘客": "chéng kè", "购买": "gòu mǎi", "食物": "shí wù", "早餐": "zǎo cān", "鲜花": "xiān huā", "更加": "gèng jiā", "愉快": "yú kuài",
    },

    cast: {
      tian: { zh: "陈天中", vi: "Trần Thiên Trung", image: "../_cast/assets/img/face-tian.webp", voice: "zh-CN-YunjianNeural" },
      passer: { zh: "路人", vi: "Người qua đường", image: "../_cast/assets/img/face-passer.webp", voice: "zh-CN-XiaoyiNeural" },
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      neighbor: { zh: "邻居", vi: "Cô hàng xóm", image: "../_cast/assets/img/face-neighbor.webp", voice: "zh-CN-XiaoyiNeural" },
      xiaoyu: { zh: "小语", vi: "Tiểu Ngữ", image: "../_cast/assets/img/face-xiaoyu.webp", voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "手机停机了", tone: "shǒu jī tíng jī le", title: "Gặp người tốt bụng", say: "我没带现金，手机没有信号，上不了网，买不了地铁票了。", map: "手机停机了", app: "Ga tàu",
        place: "Ở ga tàu điện ngầm, Trần Thiên Trung chuẩn bị mua vé vào ga.", image: img("scene-1"), book: "Sách trang 36 và 37",
        dialogue: [
          ["tian", "啊，我的手机停机了！怎么办啊？", "Ôi, điện thoại của mình bị khoá thuê bao rồi! Làm sao đây?"],
          ["passer", "你好，你看上去很着急，需要帮忙吗？", "Chào bạn, trông bạn có vẻ sốt ruột, có cần giúp không?"],
          ["tian", "我忘了交电话费，手机停机了。我没带现金，手机没有信号，上不了网，买不了地铁票了。", "Tôi quên nộp tiền điện thoại nên bị khoá thuê bao rồi. Tôi không mang tiền mặt, điện thoại không có tín hiệu, không lên mạng được, không mua được vé tàu."],
          ["passer", "你要去哪儿？我帮你买张票。", "Bạn muốn đi đâu? Tôi mua vé giúp bạn."],
          ["tian", "太感谢你了，我要去北京大学站。对了，能不能告诉我你的联系方式？我想把钱还给你。", "Cảm ơn bạn quá, tôi đến ga Đại học Bắc Kinh. À đúng rồi, cho tôi cách liên lạc với bạn được không? Tôi muốn trả lại tiền."],
          ["passer", "别客气，很高兴能帮到你。", "Đừng khách sáo, rất vui vì giúp được bạn."],
        ],
        words: [
          { zh: "感谢", py: "gǎnxiè", pos: "động từ", vi: "cảm ơn", en: "thank", hv: "cảm tạ", image: img("w-ganxie"), ex: [["感谢大家的帮助。", "Cảm ơn mọi người đã giúp."]] },
          { zh: "联系", py: "liánxì", pos: "động từ", vi: "liên lạc, liên hệ", en: "contact", hv: "liên hệ", image: img("w-lianxi"), ex: [["我们常联系吧。", "Mình giữ liên lạc nhé."]] },
          { zh: "停", py: "tíng", pos: "động từ", vi: "dừng; đỗ (xe)", en: "stop; park", hv: "đình", image: img("w-ting"), ex: [["雨停了。", "Mưa tạnh rồi."]] },
          { zh: "交", py: "jiāo", pos: "động từ", vi: "nộp, giao", en: "hand over", hv: "giao", image: img("w-jiao"), ex: [["我还没交作业。", "Tôi còn chưa nộp bài tập."]] },
          { zh: "啊", py: "ā", pos: "thán từ", vi: "ôi, a", en: "ah; oh", hv: "a", image: img("w-a"), ex: [["啊，我忘了！", "Ôi, tôi quên mất!"]] },
          { zh: "费", py: "fèi", pos: "danh từ, động từ", vi: "phí, tiền; tốn", en: "fee; cost", hv: "phí", image: img("w-fei"), ex: [["我去交电话费。", "Tôi đi nộp tiền điện thoại."]] },
          { zh: "信号", py: "xìnhào", pos: "danh từ", vi: "tín hiệu", en: "signal", hv: "tín hiệu", image: img("w-xinhao"), ex: [["这里没有信号。", "Ở đây không có tín hiệu."]] },
          { zh: "方式", py: "fāngshì", pos: "danh từ", vi: "cách, phương thức", en: "way", hv: "phương thức", image: img("w-fangshi"), ex: [["这是我的联系方式。", "Đây là cách liên lạc với tôi."]] },
          { zh: "客气", py: "kèqi", pos: "động từ, tính từ", vi: "khách sáo; lịch sự", en: "polite", hv: "khách khí", image: img("w-keqi"), ex: [["你太客气了！", "Bạn khách sáo quá!"]] },
        ],
        grammar: [
          { title: "động từ + 得了 / 不了: … được / không … được", formula: ["động từ", "得了 / 不了"], image: img("w-xinhao"),
            vi: "Nói việc đó có làm được hay không. Đọc là liǎo.",
            arrows: [
              { from: "手机没有信号。我不能上网。", to: "手机没有信号，我上不了网。", why: "Tân ngữ đứng sau 了." },
              { from: "她今天很忙。她不能来。", to: "她今天来不了了。", why: "了 thứ hai: tình hình đã đổi." },
              { from: "我不来了得。", to: "我来不了。", why: "不 đứng giữa động từ và 了.", fix: true },
            ],
            ex: [["明天的足球比赛，你们班男生参加得了吗？", "Trận bóng đá ngày mai, con trai lớp bạn tham gia được không?"]],
            build: [["没带钱，", "không mang tiền"], ["我", "tôi"], ["买不了", "không mua được"], ["票了。", "vé nữa"]], buildVi: "Không mang tiền, tôi không mua được vé nữa.",
          },
        ],
        strokes: ["感", "联"],
      },
      {
        id: "2", time: "课文 2", zh: "我帮您提上去", tone: "wǒ bāng nín tí shàng qu", title: "Giúp cô hàng xóm", say: "没事，我提着这些东西就算锻炼身体了，再说邻居之间就是要互相帮助啊。", map: "我帮您提上去", app: "Dưới nhà",
        place: "Ở dưới nhà, Bạch Gia Nguyệt gặp cô hàng xóm cùng tầng.", image: img("scene-2"), book: "Sách trang 38 và 39",
        dialogue: [
          ["jiayue", "阿姨，您怎么站在这儿不上楼？", "Cô ơi, sao cô đứng đây mà không lên nhà ạ?"],
          ["neighbor", "我开车去超市买了不少东西，刚拿过来了一些。我先休息一会儿，再去车里拿剩下的。", "Cô lái xe đi siêu thị mua khá nhiều đồ, vừa mang vào được một ít. Cô nghỉ một lát rồi ra xe lấy nốt."],
          ["jiayue", "我正好要上楼，我帮您提上去吧。", "Cháu cũng đang định lên nhà, để cháu xách lên giúp cô."],
          ["neighbor", "不用不用，这几个袋子太重了，我自己拿吧。", "Thôi thôi, mấy cái túi này nặng lắm, để cô tự xách."],
          ["jiayue", "没事，我提着这些东西就算锻炼身体了，再说邻居之间就是要互相帮助啊。", "Không sao ạ, cháu xách đống này coi như tập thể dục, vả lại hàng xóm với nhau là phải giúp đỡ lẫn nhau mà."],
          ["neighbor", "谢谢家月！那就辛苦你了。", "Cảm ơn Gia Nguyệt! Vậy vất vả cho cháu rồi."],
        ],
        words: [
          { zh: "再说", py: "zàishuō", pos: "liên từ", vi: "vả lại, hơn nữa", en: "what's more", hv: "tái thuyết", image: img("w-zaishuo"), ex: [["别去了，再说外面在下雨。", "Đừng đi nữa, vả lại bên ngoài đang mưa."]] },
          { zh: "提", py: "tí", pos: "động từ", vi: "xách", en: "carry", hv: "đề", image: img("w-ti"), ex: [["我帮你提吧。", "Để tôi xách giúp bạn."]] },
          { zh: "重", py: "zhòng", pos: "tính từ, danh từ", vi: "nặng", en: "heavy; weight", hv: "trọng", image: img("w-zhong"), ex: [["这个箱子很重。", "Cái va li này rất nặng."]] },
          { zh: "互相", py: "hùxiāng", pos: "phó từ", vi: "lẫn nhau", en: "mutually", hv: "hỗ tương", image: img("w-huxiang"), ex: [["我们互相帮助。", "Chúng tôi giúp đỡ lẫn nhau."]] },
          { zh: "剩", py: "shèng", pos: "động từ", vi: "còn lại, thừa", en: "be left over", hv: "thặng", image: img("w-sheng"), ex: [["还剩一个苹果。", "Còn lại một quả táo."]] },
          { zh: "袋子", py: "dàizi", pos: "danh từ", vi: "cái túi", en: "bag", hv: "đại tử", image: img("w-daizi"), ex: [["请给我一个袋子。", "Cho tôi một cái túi."]] },
          { zh: "算", py: "suàn", pos: "động từ", vi: "coi như, tính là", en: "count as", hv: "toán", image: img("w-suan"), ex: [["走路也算运动。", "Đi bộ cũng tính là vận động."]] },
          { zh: "之间", py: "zhījiān", pos: "danh từ", vi: "giữa (hai bên)", en: "between", hv: "chi gian", image: img("w-zhijian"), ex: [["他们之间没有秘密。", "Giữa họ không có bí mật."]] },
          { zh: "辛苦", py: "xīnkǔ", pos: "động từ, tính từ", vi: "vất vả", en: "hard; go to trouble", hv: "tân khổ", image: img("w-xinku"), ex: [["你辛苦了！", "Bạn vất vả rồi!"]] },
        ],
        grammar: [
          { title: "……，再说……: …, vả lại …", formula: ["lý do một", "再说 + lý do hai"], image: img("w-zaishuo"),
            vi: "Nêu một lý do xong thì thêm một lý do nữa để thuyết phục.",
            arrows: [
              { from: "太晚了。外面还在下雨。", to: "今天太晚了，别去超市了，再说外面还在下雨呢。", why: "Hai lý do để không đi." },
              { from: "你有时间。人多也热闹。", to: "一起去吧，你正好有时间，再说人多也更热闹。", why: "Hai lý do để đi." },
              { from: "再说太晚了，外面在下雨。", to: "太晚了，再说外面在下雨。", why: "再说 mở đầu lý do thứ hai.", fix: true },
            ],
            ex: [["你就跟我们一起参加活动吧。你今天正好有时间，再说人多也更热闹。", "Bạn đi hoạt động cùng bọn mình đi. Hôm nay bạn vừa hay rảnh, vả lại đông người cũng vui hơn."]],
          },
        ],
        strokes: ["重", "提"],
      },
      {
        id: "3", time: "课文 3", zh: "短距离出行的新选择", tone: "duǎn jù lí chū xíng de xīn xuǎn zé", title: "Đi gần thì đi bằng gì?", say: "她觉得这样既方便，又能锻炼身体，还能保护环境。", map: "短距离出行的新选择", app: "Đường phố",
        place: "Bài đọc về cách đi lại ở khoảng cách ngắn.", image: img("scene-3"), book: "Sách trang 39 đến 41", letter: "bài đọc",
        dialogue: [
          ["xiaoyu", "在城市里，人们出行的方式越来越多。短距离出行时，骑自行车往往是人们常见的选择。", "Ở thành phố, mọi người ngày càng có nhiều cách đi lại. Khi đi gần, đạp xe thường là lựa chọn hay gặp."],
          ["xiaoyu", "白家月就很喜欢骑车去学校，她觉得这样既方便，又能锻炼身体，还能保护环境。", "Bạch Gia Nguyệt rất thích đạp xe đến trường, cô thấy như thế vừa tiện, vừa rèn luyện sức khoẻ, lại bảo vệ được môi trường."],
          ["xiaoyu", "除了骑自行车，人们还会选择骑电动车。电动车速度快，价格不高，充电也很方便，所以越来越流行。", "Ngoài đạp xe, mọi người còn chọn đi xe điện. Xe điện tốc độ nhanh, giá không cao, sạc điện cũng tiện, nên ngày càng phổ biến."],
          ["xiaoyu", "陈天中平时也骑自行车，不过为了省力气，他最近打算买一辆电动车。", "Trần Thiên Trung bình thường cũng đạp xe, có điều để đỡ tốn sức, gần đây cậu định mua một chiếc xe điện."],
        ],
        words: [
          { zh: "既", py: "jì", pos: "phó từ", vi: "đã …, vừa … (lại …)", en: "as well as", hv: "ký", image: img("w-ji"), ex: [["这里既安静，又漂亮。", "Ở đây vừa yên tĩnh vừa đẹp."]] },
          { zh: "出行", py: "chūxíng", pos: "động từ", vi: "đi lại, ra ngoài", en: "commute; go out", hv: "xuất hành", image: img("w-chuxing"), ex: [["我每天骑车出行。", "Ngày nào tôi cũng đạp xe đi lại."]] },
          { zh: "流行", py: "liúxíng", pos: "động từ", vi: "thịnh hành, phổ biến", en: "be popular", hv: "lưu hành", image: img("w-liuxing"), ex: [["今年流行绿色。", "Năm nay thịnh hành màu xanh lá."]] },
          { zh: "省", py: "shěng", pos: "động từ", vi: "tiết kiệm, đỡ tốn", en: "save", hv: "tỉnh", image: img("w-sheng"), ex: [["坐地铁省时间。", "Đi tàu điện ngầm đỡ tốn thời gian."]] },
          { zh: "距离", py: "jùlí", pos: "danh từ, động từ", vi: "khoảng cách; cách", en: "distance", hv: "cự ly", image: img("w-juli"), ex: [["我家到学校的距离不远。", "Khoảng cách từ nhà tôi đến trường không xa."]] },
          { zh: "往往", py: "wǎngwǎng", pos: "phó từ", vi: "thường thường", en: "often", hv: "vãng vãng", image: img("w-wangwang"), ex: [["周末他往往很晚起床。", "Cuối tuần cậu ấy thường dậy muộn."]] },
          { zh: "电动车", py: "diàndòngchē", pos: "danh từ", vi: "xe điện", en: "e-bike", hv: "điện động xa", image: img("w-diandongche"), ex: [["我买了一辆电动车。", "Tôi mua một chiếc xe điện rồi."]] },
          { zh: "速度", py: "sùdù", pos: "danh từ", vi: "tốc độ", en: "speed", hv: "tốc độ", image: img("w-sudu"), ex: [["高铁速度很快。", "Tàu cao tốc tốc độ rất nhanh."]] },
          { zh: "充电", py: "chōngdiàn", pos: "động từ", vi: "sạc điện", en: "charge", hv: "sung điện", image: img("w-chongdian"), ex: [["手机要充电了。", "Điện thoại phải sạc rồi."]] },
          { zh: "力气", py: "lìqi", pos: "danh từ", vi: "sức, hơi sức", en: "strength", hv: "lực khí", image: img("w-liqi"), ex: [["他力气很大。", "Cậu ấy rất khoẻ."]] },
        ],
        grammar: [
          { title: "既……，又 / 也……: vừa … vừa …", formula: ["既 + điều một", "又 / 也 + điều hai"], image: img("w-ji"),
            vi: "Một người, một vật cùng lúc có hai mặt.",
            arrows: [
              { from: "菜好吃。菜便宜。", to: "这家饭馆的菜既好吃，又便宜。", why: "Hai mặt tốt." },
              { from: "能提高中文。能学历史。", to: "既能提高中文水平，也能学到历史知识。", why: "又 hoặc 也 đều được." },
              { from: "这里既安静，漂亮。", to: "这里既安静，又漂亮。", why: "Vế sau cần 又 hoặc 也.", fix: true },
            ],
            ex: [["我很喜欢这门课程，既能提高中文水平，也能学到历史知识。", "Tôi rất thích môn này, vừa nâng cao tiếng Trung, vừa học được kiến thức lịch sử."]],
          },
        ],
        strokes: ["流", "离"],
      },
      {
        id: "4", time: "课文 4", zh: "地铁站里的贴心服务", tone: "dì tiě zhàn li de tiē xīn fú wù", title: "Chu đáo ở ga tàu", say: "没来得及吃早饭的人在这里就能买到热包子和牛奶等，省了不少时间。", map: "地铁站里的贴心服务", app: "Trong ga",
        place: "Bài đọc về những dịch vụ chu đáo ở ga tàu điện ngầm.", image: img("scene-4"), book: "Sách trang 41 đến 43", letter: "bài đọc",
        dialogue: [
          ["xiaoyu", "在中国，乘客可以在不少地铁站里直接扫码购买食物和饮料，有的地铁站还提供免费借雨伞、发雨衣等服务。", "Ở Trung Quốc, tại nhiều ga tàu điện ngầm hành khách có thể quét mã mua đồ ăn thức uống, có ga còn cho mượn ô, phát áo mưa miễn phí."],
          ["xiaoyu", "有些地铁站附近公司比较多，工作日站里还有早餐车，没来得及吃早饭的人在这里就能买到热包子和牛奶等，省了不少时间。", "Có ga gần nhiều công ty, ngày làm việc trong ga còn có xe bán đồ ăn sáng, người chưa kịp ăn sáng mua được bánh bao nóng, sữa ở đây, đỡ mất khối thời gian."],
          ["xiaoyu", "有的地铁站里甚至还有鲜花店，乘客下班时可以顺便买花送给家人。", "Có ga thậm chí còn có cửa hàng hoa tươi, hành khách tan làm tiện thể mua hoa tặng người nhà."],
          ["xiaoyu", "这些小小的服务，不仅方便了人们的出行，也让大家的心情变得更加愉快。", "Những dịch vụ nho nhỏ này không những giúp mọi người đi lại thuận tiện mà còn khiến tâm trạng mọi người vui hơn."],
        ],
        words: [
          { zh: "来得及", py: "láidejí", pos: "động từ", vi: "kịp", en: "have enough time", hv: "lai đắc cập", image: img("w-laideji"), ex: [["别着急，来得及。", "Đừng sốt ruột, còn kịp."]] },
          { zh: "顺便", py: "shùnbiàn", pos: "phó từ", vi: "tiện thể", en: "in passing", hv: "thuận tiện", image: img("w-shunbian"), ex: [["你去超市，顺便买个面包吧。", "Bạn đi siêu thị thì tiện thể mua cái bánh mì nhé."]] },
          { zh: "免费", py: "miǎnfèi", pos: "động từ", vi: "miễn phí", en: "be free of charge", hv: "miễn phí", image: img("w-mianfei"), ex: [["这个博物馆免费。", "Bảo tàng này miễn phí."]] },
          { zh: "心情", py: "xīnqíng", pos: "danh từ", vi: "tâm trạng", en: "mood", hv: "tâm tình", image: img("w-xinqing"), ex: [["今天我心情很好。", "Hôm nay tâm trạng tôi rất tốt."]] },
          { zh: "乘客", py: "chéngkè", pos: "danh từ", vi: "hành khách", en: "passenger", hv: "thừa khách", image: img("w-chengke"), ex: [["车上乘客很多。", "Trên xe có nhiều hành khách."]] },
          { zh: "购买", py: "gòumǎi", pos: "động từ", vi: "mua", en: "buy", hv: "cấu mãi", image: img("w-goumai"), ex: [["您可以在网上购买。", "Anh có thể mua trên mạng."]] },
          { zh: "食物", py: "shíwù", pos: "danh từ", vi: "thức ăn", en: "food", hv: "thực vật", image: img("w-shiwu"), ex: [["冰箱里有很多食物。", "Trong tủ lạnh có nhiều đồ ăn."]] },
          { zh: "早餐", py: "zǎocān", pos: "danh từ", vi: "bữa sáng", en: "breakfast", hv: "tảo xan", image: img("w-zaocan"), ex: [["早餐很重要。", "Bữa sáng rất quan trọng."]] },
          { zh: "鲜花", py: "xiānhuā", pos: "danh từ", vi: "hoa tươi", en: "fresh flower", hv: "tiên hoa", image: img("w-xianhua"), ex: [["他送我一些鲜花。", "Anh ấy tặng tôi ít hoa tươi."]] },
          { zh: "更加", py: "gèngjiā", pos: "phó từ", vi: "càng thêm, hơn nữa", en: "more", hv: "cánh gia", image: img("w-gengjia"), ex: [["雨后空气更加新鲜。", "Sau mưa không khí càng trong lành."]] },
          { zh: "愉快", py: "yúkuài", pos: "tính từ", vi: "vui vẻ", en: "joyful", hv: "du khoái", image: img("w-yukuai"), ex: [["祝你周末愉快！", "Chúc bạn cuối tuần vui vẻ!"]] },
        ],
        grammar: [
          { title: "来得及 / 来不及: kịp / không kịp", formula: ["来得及 / 来不及 + việc"], image: img("w-laideji"),
            vi: "Còn thời gian làm việc đó, hay đã hết thời gian.",
            arrows: [
              { from: "还有十五分钟。别着急。", to: "还有十五分钟，来得及。", why: "Vẫn kịp." },
              { from: "你现在才告诉我。不能通知大家了。", to: "你现在才告诉我，我来不及通知大家了。", why: "Không kịp báo nữa." },
              { from: "我不来得及吃早饭。", to: "我没来得及吃早饭。", why: "Phủ định việc đã qua: 没来得及; việc sắp tới: 来不及.", fix: true },
            ],
            ex: [["中午12点的飞机，咱们9点出发来得及吗？", "Máy bay 12 giờ trưa, mình 9 giờ xuất phát có kịp không?"]],
          },
        ],
        chain: { frame: "我起晚了，来不及___了。", vi: "Tôi dậy muộn, không kịp … nữa.", title: "Không kịp làm gì?", items: [["吃早餐", "Tôi dậy muộn, không kịp ăn sáng nữa."], ["坐地铁", "Tôi dậy muộn, không kịp đi tàu điện ngầm nữa."], ["收拾房间", "Tôi dậy muộn, không kịp dọn phòng nữa."]] },
        fill: [
          ["还___不少菜，我们带回家吃吧。", "剩", "Còn thừa khá nhiều đồ ăn, mình mang về nhà ăn nhé."],
          ["外面的雨___了，咱们出去走走吧。", "停", "Mưa bên ngoài tạnh rồi, mình ra ngoài đi dạo đi."],
          ["同学___应该互相帮助、互相学习。", "之间", "Giữa bạn học với nhau nên giúp đỡ và học hỏi lẫn nhau."],
          ["你要去超市吗？能不能___帮我买个面包？", "顺便", "Bạn đi siêu thị à? Tiện thể mua giúp mình cái bánh mì được không?"],
          ["咱们先休息休息吧，我一点儿___也没有了。", "力气", "Mình nghỉ chút đi, mình hết sạch sức rồi."],
        ],
        look: [
          { image: img("look-1"), zh: "这个箱子太___了，他们一起搬。", a: "重", vi: "Cái thùng này nặng quá, họ cùng khiêng." },
          { image: img("look-2"), zh: "她手里___着两个袋子。", a: "提", vi: "Tay cô ấy xách hai cái túi." },
          { image: img("look-3"), zh: "听着音乐，她的___很愉快。", a: "心情", vi: "Nghe nhạc, tâm trạng cô ấy rất vui." },
          { image: img("look-4"), zh: "工作日，地铁里的___很多。", a: "乘客", vi: "Ngày làm việc, tàu điện ngầm rất đông hành khách." },
        ],
        pairTitle: "Hỏi bạn đi học bằng gì",
        pair: [["你平时怎么来学校？", "Bình thường bạn đến trường bằng gì?"], ["我骑自行车，既省钱，又能锻炼身体。", "Mình đạp xe, vừa tiết kiệm tiền, vừa rèn luyện được."], ["下雨的时候怎么办？", "Lúc mưa thì làm thế nào?"], ["下雨骑不了车，我就坐地铁，再说地铁站可以免费借雨伞。", "Mưa thì không đạp xe được, mình đi tàu điện ngầm, vả lại ga tàu cho mượn ô miễn phí."]],
        strokes: ["顺", "愉"],
      },
    ],

    walk: {
      intro: "Tàu dừng sáu ga, ga nào cũng có người cần giúp.", got: "Giúp được rồi!",
      stops: [
        { time: "Ga thứ nhất", vi: "Hỏi người lạ có cần giúp không.", a: "你需要帮忙吗？", o: ["帮忙你需要吗？","你帮忙吗需要？"] },
        { time: "Máy bán vé", vi: "Nói mình không mua được vé.", a: "我买不了票。", o: ["我不买了票。","我买票不了得。"] },
        { time: "Dưới nhà", vi: "Bảo cô hàng xóm để mình xách giúp.", a: "我帮您提上去吧。", o: ["我提您帮上去吧。","帮我您上去提吧。"] },
        { time: "Ngoài phố", vi: "Nói đạp xe vừa tiện vừa khoẻ.", a: "骑车既方便，又能锻炼身体。", o: ["骑车既方便，能锻炼身体。","又骑车方便，既身体锻炼。"] },
        { time: "Xe ăn sáng", vi: "Nói mình chưa kịp ăn sáng.", a: "我没来得及吃早餐。", o: ["我不来得及吃早餐。","我吃早餐没及来得。"] },
        { time: "Cửa hàng hoa", vi: "Rủ bạn tiện thể mua ít hoa.", a: "我们顺便买点儿花吧。", o: ["我们买顺便花点儿吧。","顺便花我们点儿买吧。"] },
      ],
      all: "Đi hết tuyến rồi. Sáu người vui vì có bạn!", some: "Mới giúp được {n} người. Đi thêm một chuyến cho đủ sáu nhé.",
    },

    cando: [
      ["Nói việc không làm được.", "手机没有信号，上不了网。"],
      ["Đề nghị giúp người khác.", "我帮您提上去吧。"],
      ["Thêm một lý do nữa.", "太晚了，再说外面在下雨。"],
      ["Khen hai mặt của một thứ.", "这里既安静，又漂亮。"],
      ["Nói kịp hay không kịp.", "别着急，来得及。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Điện thoại không có tín hiệu, không lên mạng được.", a: "手机没有信号，上不了网。", o: ["手机没有信号，不上了网。","手机没有信号，上网得不了。"] },
      { id: "q2", l: 1, mode: "listen", say: "我忘了交电话费，手机停机了。", q: "Nghe. Vì sao điện thoại không dùng được?", a: "quên nộp tiền", o: ["bị mất","bị hỏng"] },
      { id: "q3", l: 1, mode: "order", q: "Cảm ơn mọi người đã giúp.", a: ["感谢","大家的","帮助。"] },
      { id: "q4", l: 1, mode: "mc", q: "能不能告诉我你的___方式？", a: "联系", o: ["信号","客气"] },
      { id: "q5", l: 1, mode: "tone", say: "感谢", q: "Nghe và chọn pinyin đúng.", a: "gǎnxiè", o: ["gānxiè","gǎnxiē"] },
      { id: "q6", l: 1, mode: "tf", q: "路人帮陈天中买了地铁票。", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "雨___了，我们走吧。", a: "停", o: ["交","费"] },
      { id: "q8", l: 2, mode: "mc", q: "Muộn quá rồi, vả lại bên ngoài đang mưa.", a: "太晚了，再说外面在下雨。", o: ["再说太晚了，外面在下雨。","太晚了，外面再说下雨在。"] },
      { id: "q9", l: 2, mode: "listen", say: "这几个袋子太重了，我自己拿吧。", q: "Nghe. Mấy cái túi thế nào?", a: "rất nặng", o: ["rất đẹp","bị rách"] },
      { id: "q10", l: 2, mode: "order", q: "Chúng tôi giúp đỡ lẫn nhau.", a: ["我们","互相","帮助。"] },
      { id: "q11", l: 2, mode: "mc", q: "冰箱里只___一个苹果了。", a: "剩", o: ["提","算"] },
      { id: "q12", l: 2, mode: "tone", say: "辛苦", q: "Nghe và chọn pinyin đúng.", a: "xīnkǔ", o: ["xínkǔ","xīnkù"] },
      { id: "q13", l: 2, mode: "tf", q: "白家月不想帮邻居提东西。", a: "Sai", why: "她说邻居之间就是要互相帮助。" },
      { id: "q14", l: 2, mode: "mc", q: "每天走路上班也___锻炼身体。", a: "算", o: ["重","提"] },
      { id: "q15", l: 3, mode: "mc", q: "Món ở quán này vừa ngon vừa rẻ.", a: "这家饭馆的菜既好吃，又便宜。", o: ["这家饭馆的菜既好吃，便宜。","既这家饭馆的菜好吃又，便宜。"] },
      { id: "q16", l: 3, mode: "listen", say: "为了省力气，他打算买一辆电动车。", q: "Nghe. Cậu ấy định mua gì?", a: "xe điện", o: ["xe đạp","ô tô"] },
      { id: "q17", l: 3, mode: "order", q: "Đi tàu điện ngầm đỡ tốn thời gian.", a: ["坐","地铁","省","时间。"] },
      { id: "q18", l: 3, mode: "mc", q: "我家到公司的___不远。", a: "距离", o: ["速度","力气"] },
      { id: "q19", l: 3, mode: "tone", say: "流行", q: "Nghe và chọn pinyin đúng.", a: "liúxíng", o: ["liūxíng","liúxìng"] },
      { id: "q20", l: 3, mode: "tf", q: "白家月骑电动车去学校。", a: "Sai", why: "她骑自行车去学校。" },
      { id: "q21", l: 3, mode: "mc", q: "手机没电了，我要___。", a: "充电", o: ["出行","流行"] },
      { id: "q22", l: 4, mode: "mc", q: "Tôi chưa kịp ăn sáng.", a: "我没来得及吃早餐。", o: ["我不来得及吃早餐。","我来没得及吃早餐。"] },
      { id: "q23", l: 4, mode: "listen", say: "下班时可以顺便买花送给家人。", q: "Nghe. Có thể tiện thể mua gì?", a: "hoa", o: ["bánh mì","sữa"] },
      { id: "q24", l: 4, mode: "order", q: "Hôm nay tâm trạng tôi rất tốt.", a: ["今天","我","心情","很好。"] },
      { id: "q25", l: 4, mode: "mc", q: "这里的雨伞可以___借，不要钱。", a: "免费", o: ["购买","更加"] },
      { id: "q26", l: 4, mode: "tone", say: "早餐", q: "Nghe và chọn pinyin đúng.", a: "zǎocān", o: ["zāocǎn","zǎocàn"] },
      { id: "q27", l: 4, mode: "tf", q: "有的地铁站里有早餐车和鲜花店。", a: "Đúng" },
      { id: "q28", l: 4, mode: "mc", q: "别着急，还有半小时，___。", a: "来得及", o: ["来不及","没来得及"] },
    ],

    /* the line: station, story, Vietnamese */
    stops6: [["售票处", "手机没有信号，买不了票。", "Điện thoại không có tín hiệu, không mua được vé."], ["路人", "别客气，很高兴能帮到你。", "Đừng khách sáo, rất vui vì giúp được bạn."], ["邻居家", "邻居之间就是要互相帮助。", "Hàng xóm với nhau là phải giúp đỡ lẫn nhau."], ["雨伞架", "下雨了，这里可以免费借雨伞。", "Mưa rồi, ở đây cho mượn ô miễn phí."], ["早餐车", "没来得及吃早餐？买个热包子吧。", "Chưa kịp ăn sáng? Mua cái bánh bao nóng đi."], ["鲜花店", "顺便买些鲜花送给家人吧。", "Tiện thể mua ít hoa tươi tặng người nhà đi."]],
    cans: [["手机没有信号", "上", "网", "Điện thoại không có tín hiệu: không lên mạng được."], ["我没带钱", "买", "票", "Tôi không mang tiền: không mua được vé."], ["这个箱子太重", "拿", "", "Cái thùng này nặng quá: không xách được."], ["菜太多", "吃", "", "Nhiều món quá: ăn không hết được."]],
    times: [["电影八点开始，现在七点。", "来得及"], ["飞机十二点起飞，现在十一点半。", "来不及"], ["九点上课，现在八点。", "来得及"]],
  };
  const U = window.PCA_UNIT;
  U.canSay = (t) => `${t[0]}，${t[1]}不了${t[2]}。`;
  U.extraSay = [...U.stops6.map((r) => r[1]), ...U.cans.map(U.canSay), ...U.cans.map((t) => `${t[0]}。`), ...U.times.map((t) => t[0]), "来得及", "来不及", "需要帮忙吗？", "我帮您提！", "骑车去吧！", "来得及！", "很高兴能帮到你！", "你要去哪儿？"];
  /* the metro map: one red line past six stations */
  U.dots = [[96, 470], [286, 470], [410, 300], [410, 116], [650, 116], [820, 360]];
  U.line = "M20 470H270Q320 470 345 440L390 385Q410 360 410 330V156Q410 116 450 116H640Q690 116 712 156L796 312Q820 356 820 400V590";
  const D = "#1a1f4d", G = `stroke="${D}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const ICON = [
    `<g ${G}><rect x="-34" y="-46" width="68" height="92" rx="8" fill="#fff"/><rect x="-24" y="-36" width="48" height="30" fill="#ffc21a"/><path d="M-20 10h40M-20 24h24" fill="none"/></g>`,
    `<g ${G}><path d="M-40 10c0-26 14-30 26-24l14 8 14-8c12-6 26-2 26 24" fill="#fff"/><path d="M-38 12l30 26q8 8 16 0l30-26" fill="#ff9a9f"/></g>`,
    `<g ${G}><path d="M-34-10h68l-6 52h-56z" fill="#ffc21a"/><path d="M-16-10v-12a16 16 0 0 1 32 0v12" fill="none"/></g>`,
    `<g ${G}><path d="M-44 0a44 38 0 0 1 88 0q-15-12-29 0-15-12-30 0-14-12-29 0z" fill="#e8323c"/><path d="M0-6v44a10 10 0 0 1-20 0" fill="none"/></g>`,
    `<g ${G}><path d="M-42 26q-2-46 42-46t42 46z" fill="#fff"/><path d="M0-20q-6 10-18 14M0-20q0 12 0 18M0-20q6 10 18 14" fill="none"/><path d="M-10-34q-6-8 0-16M10-34q-6-8 0-16" fill="none"/></g>`,
    `<g ${G}><path d="M0 44V6M0 26q-16 0-18-14M0 30q16 0 18-14" fill="none"/><circle cx="-14" cy="-20" r="13" fill="#ffc21a"/><circle cx="14" cy="-20" r="13" fill="#ffc21a"/><circle cx="0" cy="-6" r="13" fill="#ffc21a"/><circle cx="0" cy="-34" r="13" fill="#ffc21a"/><circle cx="0" cy="-20" r="9" fill="#e8323c"/></g>`];
  U.iconAt = [[96, 372], [286, 384], [510, 300], [306, 116], [650, 214], [716, 420]];
  U.map = (on) => `<svg class="mm" viewBox="0 0 900 600" aria-hidden="true"><path d="M20 210H200Q240 210 262 240L560 560" class="l2"/><path d="M880 190H560Q520 190 500 220L300 590" class="l3"/><path d="${U.line}" class="l1"/>${U.dots.map(([x, y], i) => `<g class="st${on === i ? " is-on" : ""}" data-s="${i}"><circle cx="${x}" cy="${y}" r="20"/><g transform="translate(${U.iconAt[i][0]} ${U.iconAt[i][1]})">${ICON[i]}</g></g>`).join("")}<g class="tr"><rect x="-30" y="-19" width="60" height="38" rx="14" fill="#fff" ${G}/><rect x="-19" y="-9" width="14" height="13" rx="3" fill="${D}"/><rect x="5" y="-9" width="14" height="13" rx="3" fill="${D}"/><path d="M-22 12h44" stroke="#e8323c" stroke-width="5"/></g></svg>`;
})();
