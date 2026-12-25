/* HSK 4A Lesson 2, 租到了合适的房子. All content of the review page and the presentation. Source: 新HSK教程 4上, pages 12–22. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk4-lesson2-floor-plan", course: "HSK 4A", lesson: "Bài 2",
      title: "租到了合适的房子", titlePy: "zū dào le hé shì de fáng zi", titleVi: "Thuê được căn nhà vừa ý",
      hero: "租到了合适的房子！", line: "Căn nhà này có gì? Bạn thử đi một vòng.",
      about: "……就是了, ……，不过……, 并, 由于. Trang là mặt bằng một căn nhà: chạm vào một phòng, đồ đạc hiện màu và có câu tả phòng ấy. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#f2bd1d", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a flat to let, seen as a floor plan from above on a mustard wall", navigation: "a strip of rooms with door gaps between the walls", signature: "tap a room, its furniture takes colour and the room tells you what it has and what it lacks", fonts: ["Darker Grotesque","LXGW WenKai GB","Andika"], palette: ["#f2bd1d","#123c33","#ee6a50","#cfe8dc","#ffffff"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "厅": "tīng", "厨": "chú", "价": "jià", "课文": "kè wén", "心": "xīn", "你们": "nǐ men", "大家": "dà jiā", "学生": "xué shēng", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "放": "fàng", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "七": "qī", "一": "yī", "几": "jǐ", "请": "qǐng", "妈妈": "mā ma", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "她": "tā", "太": "tài", "想": "xiǎng", "十": "shí", "多少": "duō shao", "一个": "yí gè", "两个": "liǎng gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "两": "liǎng", "本": "běn", "书": "shū", "三": "sān", "五": "wǔ", "六": "liù", "八": "bā", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "会": "huì", "新": "xīn", "真": "zhēn", "去": "qù", "些": "xiē", "东西": "dōng xi", "非常": "fēi cháng", "怎么": "zěn me", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "在": "zài", "电": "diàn", "影": "yǐng", "房间": "fáng jiān", "学校": "xué xiào", "能": "néng", "胡医生": "Hú yī shēng", "不能": "bù néng", "作": "zuò", "那个": "nà ge", "那": "nà", "玩": "wán", "边": "biān", "售货员": "shòu huò yuán", "那边": "nà biān", "这些": "zhè xiē", "少": "shǎo", "苹果": "píng guǒ", "件": "jiàn", "元": "yuán", "怎么样": "zěn me yàng", "女": "nǚ", "毛": "máo", "不太": "bú tài", "这个": "zhè ge", "一些": "yì xiē", "果": "guǒ", "中": "zhōng", "还是": "hái shì", "朋友": "péng you", "我们": "wǒ men", "中文": "Zhōng wén", "他": "tā", "还": "hái", "和": "hé", "没有": "méi yǒu", "呢": "ne", "做饭": "zuò fàn", "做": "zuò", "饭": "fàn", "他们": "tā men", "里": "li", "后": "hòu", "上": "shàng", "到": "dào", "桌": "zhuō", "学习": "xué xí", "电视": "diàn shì", "看电视": "kàn diàn shì", "友": "yǒu", "朋": "péng", "时候": "shí hou", "知道": "zhī dào", "正在": "zhèng zài", "找": "zhǎo", "大学": "dà xué", "起床": "qǐ chuáng", "睡觉": "shuì jiào", "睡": "shuì", "昨天": "zuó tiān", "对": "duì", "说": "shuō", "要": "yào", "不要": "bú yào", "不想": "bù xiǎng", "不去": "bú qù", "学生们": "xué shēng men", "觉": "jiào", "床": "chuáng", "开": "kāi", "知": "zhī", "高": "gāo", "工作": "gōng zuò", "休息": "xiū xi", "日": "rì", "班": "bān", "下": "xià", "外": "wài", "工": "gōng", "天气": "tiān qì", "这里": "zhè lǐ", "下雨": "xià yǔ", "雨": "yǔ", "了": "le", "有点儿": "yǒu diǎn r", "觉得": "jué de", "来": "lái", "公司": "gōng sī", "回": "huí", "回家": "huí jiā", "喝": "hē", "热": "rè", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "家月": "Jiā yuè", "月": "yuè", "一下": "yí xià", "服务员": "fú wù yuán", "给": "gěi", "二十": "èr shí", "中国": "Zhōng guó", "国": "guó", "明天": "míng tiān", "电脑": "diàn nǎo", "年": "nián", "看见": "kàn jiàn", "没看见": "méi kàn jiàn", "写": "xiě", "都": "dōu", "话": "huà", "听": "tīng", "晚": "wǎn", "女儿": "nǚ ér", "下午": "xià wǔ", "很多": "hěn duō", "同学们": "tóng xué men", "去年": "qù nián", "北京": "Běi jīng", "接": "jiē", "住": "zhù", "十五": "shí wǔ", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "没关系": "méi guān xi", "认识": "rèn shi", "名": "míng", "完": "wán", "口": "kǒu", "一起": "yì qǐ", "现在": "xiàn zài", "只": "zhī", "猫": "māo", "房间里": "fáng jiān li", "椅子": "yǐ zi", "第": "dì", "第一": "dì yī", "游": "yóu", "间": "jiān", "帮": "bāng", "介": "jiè", "就": "jiù", "让": "ràng", "次": "cì", "已经": "yǐ jīng", "介绍": "jiè shào", "是的": "shì de", "过": "guò", "教": "jiào", "但": "dàn", "啊": "a", "起": "qǐ", "样": "yàng", "洗": "xǐ", "自己": "zì jǐ", "试": "shì", "更": "gèng", "面": "miàn", "快": "kuài", "准备": "zhǔn bèi", "刘爷爷": "Liú yé ye", "地": "de", "得": "de", "比": "bǐ", "但是": "dàn shì", "咖啡": "kā fēi", "门": "mén", "考试": "kǎo shì", "错": "cuò", "考": "kǎo", "考得": "kǎo de", "洗手": "xǐ shǒu", "下次": "xià cì", "这次": "zhè cì", "还没": "hái méi", "开始": "kāi shǐ", "一个月": "yí gè yuè", "休": "xiū", "息": "xi", "条": "tiáo", "所以": "suǒ yǐ", "爷爷": "yé ye", "跟": "gēn", "运动": "yùn dòng", "几个": "jǐ gè", "门口": "mén kǒu", "离": "lí", "近": "jìn", "上海": "Shàng hǎi", "动": "dòng", "着": "zhe", "进": "jìn", "最": "zuì", "几天": "jǐ tiān", "没去": "méi qù", "很快": "hěn kuài", "儿": "ér", "情": "qíng", "出": "chū", "每": "měi", "每天": "měi tiān", "记": "jì", "正": "zhèng", "地铁": "dì tiě", "站": "zhàn", "网上": "wǎng shang", "网": "wǎng", "累": "lèi", "因为": "yīn wèi", "花": "huā", "可能": "kě néng", "告诉": "gào su", "我们班": "wǒ men bān", "小李": "Xiǎo Lǐ", "房": "fáng", "远": "yuǎn", "进来": "jìn lái", "位": "wèi", "房子": "fáng zi", "不远": "bù yuǎn", "几年": "jǐ nián", "张": "zhāng", "这条": "zhè tiáo", "见了": "jiàn le", "的时候": "de shí hou", "想想": "xiǎng xiang", "看了看": "kàn le kàn", "进去": "jìn qù", "发": "fā", "周": "zhōu", "子": "zi", "什么样": "shén me yàng", "年轻": "nián qīng", "帮助": "bāng zhù", "努": "nǔ", "方": "fāng", "又": "yòu", "还有": "hái yǒu", "挺": "tǐng", "办": "bàn", "先": "xiān", "平": "píng", "游戏": "yóu xì", "什": "shén", "么": "me", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "我的": "wǒ de", "你看": "nǐ kàn", "校": "xiào", "常": "cháng", "习惯": "xí guàn", "认": "rèn", "识": "shi", "到了": "dào le", "告诉我": "gào su wǒ", "影响": "yǐng xiǎng", "把": "bǎ", "收": "shōu", "帮助下": "bāng zhù xià", "作业": "zuò yè", "努力": "nǔ lì", "净": "jìng", "用": "yòng", "箱": "xiāng", "一直": "yì zhí", "才": "cái", "自": "zì", "海": "hǎi", "干净": "gān jìng", "邮": "yóu", "铁": "tiě", "决": "jué", "准": "zhǔn", "很好": "hěn hǎo", "现": "xiàn", "苹": "píng", "喜": "xǐ", "欢": "huān", "司": "sī", "昨": "zuó", "查": "chá", "一边": "yì biān", "干": "gàn", "来说": "lái shuō", "为": "wèi", "同事": "tóng shì", "怕": "pà", "邮箱": "yóu xiāng", "生活": "shēng huó", "园": "yuán", "选": "xuǎn", "关": "guān", "听说": "tīng shuō", "需要": "xū yào", "比较": "bǐ jiào", "树": "shù", "而": "ér", "冰": "bīng", "而且": "ér qiě", "放心": "fàng xīn", "街": "jiē", "热情": "rè qíng", "冰箱": "bīng xiāng", "欢迎": "huān yíng", "除了": "chú le", "爬": "pá", "山": "shān", "合适": "hé shì", "决定": "jué dìng", "的话": "de huà", "一名": "yì míng", "爬山": "pá shān", "信": "xìn", "视": "shì", "一定": "yí dìng", "安": "ān", "安静": "ān jìng", "静": "jìng", "最后": "zuì hòu", "网站": "wǎng zhàn", "解": "jiě", "经": "jīng", "方便": "fāng biàn", "区": "qū", "小区": "xiǎo qū", "环境": "huán jìng", "搬": "bān", "以外": "yǐ wài", "选择": "xuǎn zé", "附近": "fù jìn", "根据": "gēn jù", "了解": "liǎo jiě", "关系": "guān xì", "如果": "rú guǒ", "熊猫": "xióng māo", "熊": "xióng", "帮我": "bāng wǒ", "是啊": "shì a", "周末": "zhōu mò", "动物": "dòng wù", "大熊猫": "dà xióng māo", "全": "quán", "活": "huó", "易": "yì", "不容易": "bù róng yì", "有关": "yǒu guān", "向": "xiàng", "容易": "róng yì", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "怎样": "zěn yàng", "刚": "gāng", "空调": "kōng tiáo", "花园": "huā yuán", "住几天": "zhù jǐ tiān", "沙发": "shā fā", "新家": "xīn jiā", "香蕉": "xiāng jiāo", "低": "dī", "其他": "qí tā", "不买": "bù mǎi", "主要": "zhǔ yào", "程": "chéng", "住在": "zhù zài", "申请": "shēn qǐng", "奖学金": "jiǎng xué jīn", "食堂": "shí táng", "获得": "huò dé", "适应": "shì yìng", "香": "xiāng", "蕉": "jiāo", "多多": "Duō duō",
      "就是": "jiù shì", "地址": "dì zhǐ", "大窗户": "dà chuāng hu", "窗户": "chuāng hu", "5500元": "wǔ qiān wǔ bǎi yuán", "5000元": "wǔ qiān yuán", "收拾好": "shōu shi hǎo", "收拾": "shōu shi", "搬进来": "bān jìn lái", "搬进去": "bān jìn qù", "嗯": "ǹg", "地铁站": "dì tiě zhàn", "生活上": "shēng huó shang", "外边": "wài bian", "小花园": "xiǎo huā yuán", "到处": "dào chù", "种了": "zhòng le", "种花": "zhòng huā", "种树": "zhòng shù", "种": "zhòng", "不少": "bù shǎo", "不错": "bú cuò", "不过": "bú guò", "十几家": "shí jǐ jiā", "租住": "zū zhù", "热闹热闹": "rè nao rè nao", "热闹": "rè nao", "租到": "zū dào", "搬家": "bān jiā", "做饭用": "zuò fàn yòng", "一台": "yì tái", "一张": "yì zhāng", "一把": "yì bǎ", "这台": "zhè tái", "基本上": "jī běn shàng", "几条": "jǐ tiáo", "看完": "kàn wán", "租房": "zū fáng", "买房": "mǎi fáng", "有房才有家": "yǒu fáng cái yǒu jiā", "安全感": "ān quán gǎn", "并不": "bìng bù", "并没有": "bìng méi yǒu", "并": "bìng", "好几个": "hǎo jǐ gè", "找到": "zhǎo dào", "在李文的帮助下": "zài Lǐ Wén de bāng zhù xià", "对白家月来说": "duì Bái Jiā yuè lái shuō", "一开始": "yì kāi shǐ", "年轻人": "nián qīng rén", "几年后": "jǐ nián hòu", "办到": "bàn dào", "考上": "kǎo shàng", "申请到": "shēn qǐng dào", "下大雨": "xià dà yǔ", "第一名": "dì yī míng", "运动会": "yùn dòng huì", "答应": "dā ying", "干干净净": "gān gan jìng jìng", "太多": "tài duō", "上网": "shàng wǎng", "多多比较": "duō duō bǐ jiào", "接着": "jiē zhe", "太高": "tài gāo", "日记": "rì jì", "看看": "kàn kan", "太远": "tài yuǎn", "得干干净净": "de gān gan jìng jìng", "幸福感": "xìng fú gǎn", "洗手间": "xǐ shǒu jiān", "八月": "bā yuè", "二十五日": "èr shí wǔ rì", "有房": "yǒu fáng", "才有家": "cái yǒu jiā", "每月": "měi yuè", "房租": "fáng zū", "刚工作": "gāng gōng zuò", "刚毕业": "gāng bì yè", "发信息": "fā xìn xī", "租": "zū", "房东": "fáng dōng", "出租": "chū zū", "亮": "liàng", "周围": "zhōu wéi", "毕业": "bì yè", "恐怕": "kǒng pà", "入住": "rù zhù", "顺利": "shùn lì", "平常": "píng cháng", "客厅": "kè tīng", "厨房": "chú fáng", "台": "tái", "整个": "zhěng gè", "毛巾": "máo jīn", "由于": "yóu yú", "工资": "gōng zī", "理想": "lǐ xiǎng", "建议": "jiàn yì", "查看": "chá kàn", "信息": "xìn xī", "查找": "chá zhǎo", "同时": "tóng shí", "位置": "wèi zhi", "价格": "jià gé", "感": "gǎn",
    },

    cast: {
      landlord: { zh: "房东", vi: "Chủ nhà", image: "../_cast/assets/img/face-landlord.webp", voice: "zh-CN-YunjianNeural" },
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
      xiaoyu: { zh: "小语", vi: "Tiểu Ngữ", image: "../_cast/assets/img/face-xiaoyu.webp", voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "看房子", tone: "kàn fáng zi", title: "Đi xem nhà", say: "如果决定租了，告诉我就是了。", map: "看房子", app: "Phòng khách",
        place: "Bạch Gia Nguyệt muốn thuê nhà, Lý Văn đi xem nhà cùng.", image: img("scene-1"), book: "Sách trang 13 và 14",
        dialogue: [
          ["landlord", "请进！我给你们介绍一下，这个房子有两个房间，那个大房间出租，房租每月5500元。现在已经收拾好了，想租的话，今天就可以搬进来。", "Mời vào! Tôi giới thiệu nhé, nhà này có hai phòng, phòng to kia cho thuê, tiền nhà mỗi tháng 5500 tệ. Giờ dọn xong rồi, muốn thuê thì hôm nay dọn vào được luôn."],
          ["jiayue", "嗯，这个房间真不小，还挺亮。小区离我们学校也不远。", "Vâng, phòng này rộng thật, lại khá sáng. Khu này cũng không xa trường bọn cháu."],
          ["landlord", "是的，我们小区离地铁站也很近，生活上很方便。如果决定租了，告诉我就是了。", "Đúng rồi, khu này cũng rất gần ga tàu điện ngầm, sinh hoạt rất tiện. Nếu quyết định thuê thì cứ bảo tôi là được."],
          ["jiayue", "好的，我们再去看看外边的环境。", "Vâng, bọn cháu đi xem thêm môi trường bên ngoài."],
        ],
        words: [
          { zh: "租", py: "zū", pos: "động từ", vi: "thuê", en: "rent", hv: "tô", image: img("w-zu"), ex: [["我想租这个房子。", "Tôi muốn thuê căn nhà này."]] },
          { zh: "房东", py: "fángdōng", pos: "danh từ", vi: "chủ nhà", en: "landlord", hv: "phòng đông", image: img("w-fangdong"), ex: [["房东很热情。", "Chủ nhà rất nhiệt tình."]] },
          { zh: "房租", py: "fángzū", pos: "danh từ", vi: "tiền thuê nhà", en: "rent", hv: "phòng tô", image: img("w-fangzu"), ex: [["这里房租不高。", "Tiền thuê nhà ở đây không cao."]] },
          { zh: "收拾", py: "shōushi", pos: "động từ", vi: "dọn dẹp", en: "tidy up", hv: "thu thập", image: img("w-shoushi"), ex: [["我在收拾房间。", "Tôi đang dọn phòng."]] },
          { zh: "出租", py: "chūzū", pos: "động từ", vi: "cho thuê", en: "rent out", hv: "xuất tô", image: img("w-chuzu"), ex: [["这个房间出租。", "Phòng này cho thuê."]] },
          { zh: "亮", py: "liàng", pos: "tính từ, động từ", vi: "sáng; bật sáng", en: "bright", hv: "lượng", image: img("w-liang"), ex: [["这个房间很亮。", "Phòng này rất sáng."]] },
          { zh: "嗯", py: "ǹg", pos: "thán từ", vi: "ừ, vâng", en: "mhm; yes", image: img("w-ng"), ex: [["嗯，我知道了。", "Ừ, mình biết rồi."]] },
          { zh: "就是", py: "jiùshì", pos: "trợ từ", vi: "(cuối câu, cùng 了) cứ … là được", en: "just; that's all", hv: "tựu thị", image: img("w-jiushi"), ex: [["你告诉我就是了。", "Bạn cứ bảo tôi là được."]] },
        ],
        grammar: [
          { title: "……就是了: cứ … là được", formula: ["việc cần làm", "就是了"], image: img("w-jiushi"),
            vi: "Nói cuối câu khi trò chuyện, cho người nghe yên tâm: chỉ cần làm thế thôi.",
            arrows: [
              { from: "决定租了。告诉我。", to: "决定租了，告诉我就是了。", why: "Chỉ cần bảo tôi thôi." },
              { from: "我一定能办到。您放心。", to: "我一定能办到，您放心就是了。", why: "Bác cứ yên tâm." },
              { from: "就是告诉我了。", to: "告诉我就是了。", why: "就是了 đứng cuối câu.", fix: true },
            ],
            ex: [["这次考得不好没关系，下次努力就是了。", "Lần này thi không tốt cũng không sao, lần sau cố là được."]],
            build: [["我一定", "tôi nhất định"], ["能办到，", "làm được,"], ["您放心", "bác yên tâm"], ["就是了。", "là được"]], buildVi: "Tôi nhất định làm được, bác cứ yên tâm.",
          },
        ],
        strokes: ["租", "收"],
      },
      {
        id: "2", time: "课文 2", zh: "小区的环境", tone: "xiǎo qū de huán jìng", title: "Xem quanh khu nhà", say: "这个小区的环境真不错，不过周末可能会很热闹。", map: "小区的环境", app: "Khu nhà",
        place: "Trong khu nhà, Bạch Gia Nguyệt và Lý Văn đi xem môi trường xung quanh.", image: img("scene-2"), book: "Sách trang 15 và 16",
        dialogue: [
          ["liwen", "家月，你看，那边还有个小花园。", "Gia Nguyệt, cậu xem, đằng kia còn có vườn hoa nhỏ."],
          ["jiayue", "嗯，这个小区到处是花，还种了不少树，周围也很安静。", "Ừ, khu này đâu đâu cũng là hoa, còn trồng khá nhiều cây, xung quanh cũng rất yên tĩnh."],
          ["liwen", "是啊！这个小区的环境真不错，不过我听说，附近有十几家公司，很多刚毕业的学生都租住在这里。周末他们可能会玩到很晚，恐怕会影响你休息。", "Đúng thế! Môi trường khu này tốt thật, có điều tớ nghe nói gần đây có hơn chục công ty, nhiều sinh viên mới tốt nghiệp thuê ở đây. Cuối tuần họ có thể chơi đến khuya, e là ảnh hưởng đến cậu nghỉ ngơi."],
          ["jiayue", "没关系，我还想多认识一些朋友，和他们一起玩呢。", "Không sao, tớ còn muốn quen thêm bạn, chơi cùng họ ấy chứ."],
          ["liwen", "是呢，大家可以一起热闹热闹。", "Phải đấy, mọi người có thể cùng nhau vui vẻ."],
          ["jiayue", "这里房租合适，环境很好，而且房东也热情，所以我决定租这个房子了，明天就入住新家。", "Ở đây tiền nhà hợp lý, môi trường rất tốt, chủ nhà lại nhiệt tình, nên tớ quyết định thuê nhà này, mai dọn vào nhà mới luôn."],
        ],
        words: [
          { zh: "不过", py: "búguò", pos: "liên từ", vi: "có điều, nhưng", en: "but; however", hv: "bất quá", image: img("w-buguo"), ex: [["房间很小，不过很亮。", "Phòng rất nhỏ, có điều rất sáng."]] },
          { zh: "周围", py: "zhōuwéi", pos: "danh từ", vi: "xung quanh", en: "surroundings", hv: "chu vi", image: img("w-zhouwei"), ex: [["周围很安静。", "Xung quanh rất yên tĩnh."]] },
          { zh: "毕业", py: "bìyè", pos: "động từ", vi: "tốt nghiệp", en: "graduate", hv: "tất nghiệp", image: img("w-biye"), ex: [["他去年毕业了。", "Cậu ấy tốt nghiệp năm ngoái."]] },
          { zh: "恐怕", py: "kǒngpà", pos: "phó từ", vi: "e rằng, sợ rằng", en: "perhaps; I'm afraid", hv: "khủng phạ", image: img("w-kongpa"), ex: [["恐怕要下雨了。", "E là sắp mưa rồi."]] },
          { zh: "种", py: "zhòng", pos: "động từ", vi: "trồng", en: "plant", hv: "chủng", image: img("w-zhong"), ex: [["爷爷种了很多花。", "Ông trồng rất nhiều hoa."]] },
          { zh: "热闹", py: "rènao", pos: "tính từ, động từ", vi: "náo nhiệt; vui vẻ", en: "lively; have a jolly time", hv: "nhiệt náo", image: img("w-renao"), ex: [["周末这里很热闹。", "Cuối tuần ở đây rất náo nhiệt."]] },
          { zh: "入住", py: "rùzhù", pos: "động từ", vi: "dọn vào ở; nhận phòng", en: "move into; check in", hv: "nhập trú", image: img("w-ruzhu"), ex: [["我们下午三点入住。", "Ba giờ chiều chúng tôi nhận phòng."]] },
        ],
        grammar: [
          { title: "……，不过……: …, có điều …", formula: ["điều tốt / vế một", "不过 + điều khác"], image: img("w-buguo"),
            vi: "Đứng đầu vế sau, nhẹ hơn 但是.",
            arrows: [
              { from: "小区环境不错。周末很热闹。", to: "小区环境不错，不过周末很热闹。", why: "Khen trước, rồi nói điều cần để ý." },
              { from: "看见了很多动物。没看见大熊猫。", to: "我们看见了很多动物，不过没看见大熊猫。", why: "Có điều chưa thấy gấu trúc." },
              { from: "不过房间很小，很亮。", to: "房间很小，不过很亮。", why: "不过 ở vế sau.", fix: true },
            ],
            ex: [["我刚来北京时还不太习惯这里的天气，不过很快就适应了。", "Lúc mới đến Bắc Kinh tôi chưa quen thời tiết lắm, có điều thích nghi rất nhanh."]],
          },
        ],
        strokes: ["种", "周"],
      },
      {
        id: "3", time: "课文 3", zh: "搬家日记", tone: "bān jiā rì jì", title: "Nhật ký dọn nhà", say: "房东又向我介绍了一下房子里的东西，并告诉我这些东西怎么用。", map: "搬家日记", app: "Nhà bếp",
        place: "Dọn vào nhà mới, Bạch Gia Nguyệt rất vui và viết nhật ký.", image: img("scene-3"), book: "Sách trang 16 đến 18", letter: "nhật ký",
        dialogue: [
          ["jiayue", "昨天我顺利租到了合适的房子，今天李文帮我搬家。", "Hôm qua mình thuê được căn nhà vừa ý một cách suôn sẻ, hôm nay Lý Văn giúp mình dọn nhà."],
          ["jiayue", "搬进去的时候，房东又向我介绍了一下房子里的东西，并告诉我这些东西怎么用。", "Lúc dọn vào, chủ nhà lại giới thiệu các đồ trong nhà, và chỉ cho mình cách dùng."],
          ["jiayue", "我看了一下，客厅里有椅子、沙发，还有一台大电视；", "Mình xem qua, phòng khách có ghế, sofa, còn có một chiếc ti vi to;"],
          ["jiayue", "厨房里有冰箱和一些做饭用的东西，不过，我平常主要在学校食堂吃，基本上不做饭。", "Bếp có tủ lạnh và một ít đồ nấu ăn, có điều bình thường mình chủ yếu ăn ở nhà ăn của trường, hầu như không nấu."],
          ["jiayue", "我租的房间里，除了一张床以外，还有一台空调、一张书桌和一把椅子。看完整个房子后，我准备再去买几条毛巾，其他东西还不需要。", "Trong phòng mình thuê, ngoài một chiếc giường còn có một chiếc điều hoà, một bàn học và một cái ghế. Xem hết cả nhà rồi, mình định đi mua thêm mấy cái khăn, các thứ khác chưa cần."],
        ],
        words: [
          { zh: "并", py: "bìng", pos: "liên từ, phó từ", vi: "và (còn); (trước 不/没) hoàn toàn", en: "and; actually", hv: "tịnh", image: img("w-bing"), ex: [["他考上了大学，并获得了奖学金。", "Cậu ấy đỗ đại học và còn được học bổng."]] },
          { zh: "顺利", py: "shùnlì", pos: "tính từ", vi: "thuận lợi, suôn sẻ", en: "smooth", hv: "thuận lợi", image: img("w-shunli"), ex: [["考试很顺利。", "Kỳ thi rất suôn sẻ."]] },
          { zh: "平常", py: "píngcháng", pos: "danh từ, tính từ", vi: "ngày thường; bình thường", en: "usual days", hv: "bình thường", image: img("w-pingchang"), ex: [["我平常七点起床。", "Ngày thường tôi dậy lúc bảy giờ."]] },
          { zh: "基本上", py: "jīběnshàng", pos: "phó từ", vi: "về cơ bản, hầu như", en: "basically", hv: "cơ bản thượng", image: img("w-jibenshang"), ex: [["我基本上不喝咖啡。", "Tôi hầu như không uống cà phê."]] },
          { zh: "客厅", py: "kètīng", pos: "danh từ", vi: "phòng khách", en: "living room", hv: "khách sảnh", image: img("w-keting"), ex: [["他们在客厅看电视。", "Họ xem ti vi ở phòng khách."]] },
          { zh: "厨房", py: "chúfáng", pos: "danh từ", vi: "nhà bếp", en: "kitchen", hv: "trù phòng", image: img("w-chufang"), ex: [["妈妈在厨房做饭。", "Mẹ đang nấu cơm trong bếp."]] },
          { zh: "台", py: "tái", pos: "lượng từ", vi: "cái, chiếc (máy móc)", en: "(for machines)", hv: "đài", image: img("w-tai"), ex: [["我想买一台电脑。", "Tôi muốn mua một chiếc máy tính."]] },
          { zh: "日记", py: "rìjì", pos: "danh từ", vi: "nhật ký", en: "diary", hv: "nhật ký", image: img("w-riji"), ex: [["她每天写日记。", "Cô ấy viết nhật ký mỗi ngày."]] },
          { zh: "整个", py: "zhěnggè", pos: "tính từ", vi: "cả, toàn bộ", en: "whole", hv: "chỉnh cá", image: img("w-zhengge"), ex: [["他整个下午都在睡觉。", "Cậu ấy ngủ suốt cả buổi chiều."]] },
          { zh: "毛巾", py: "máojīn", pos: "danh từ", vi: "khăn mặt", en: "towel", hv: "mao cân", image: img("w-maojin"), ex: [["我去买两条毛巾。", "Tôi đi mua hai cái khăn mặt."]] },
        ],
        grammar: [
          { title: "并: và còn; hoàn toàn không", formula: ["việc một", "并 + việc hai"], image: img("w-bing"),
            vi: "Nối hai việc của cùng một người, việc sau thêm một bước. Trước 不 / 没有, 并 làm lời phủ định mạnh hơn.",
            arrows: [
              { from: "房东介绍了东西。还告诉我怎么用。", to: "房东介绍了东西，并告诉我怎么用。", why: "Hai việc, cùng một người." },
              { from: "你觉得租房很容易。不对。", to: "租房并不容易。", why: "Thật ra không dễ như bạn nghĩ." },
              { from: "我喜欢苹果并香蕉。", to: "我喜欢苹果和香蕉。", why: "Nối danh từ thì dùng 和.", fix: true },
            ],
            ex: [["我并没有答应你就租这个房子，我还要再想想。", "Tôi đâu có hứa với bạn là thuê nhà này, tôi còn phải nghĩ thêm."]],
          },
        ],
        strokes: ["厅", "厨"],
      },
      {
        id: "4", time: "课文 4", zh: "怎样租到合适的房子", tone: "zěn yàng zū dào hé shì de fáng zi", title: "Làm sao thuê được nhà vừa ý", say: "由于很多刚工作的年轻人工资还不太高，所以他们一开始也不买房，都选择租房。", map: "怎样租到合适的房子", app: "Bàn học",
        place: "Bài đọc về cách thuê được nhà vừa ý và chuyện thuê hay mua.", image: img("scene-4"), book: "Sách trang 18 đến 20", letter: "bài đọc",
        dialogue: [
          ["xiaoyu", "在李文的帮助下，白家月租到了合适的房子。对白家月来说，这次租房并不容易。", "Nhờ Lý Văn giúp, Bạch Gia Nguyệt đã thuê được căn nhà vừa ý. Với cô ấy, lần thuê nhà này không hề dễ."],
          ["xiaoyu", "根据李文的建议，她先在租房网站和App上查看有关信息，查找合适的房子，接着又去看了看房子，同时了解房子周围的环境。", "Theo gợi ý của Lý Văn, cô xem thông tin trên trang web và ứng dụng thuê nhà trước, tìm nhà phù hợp, tiếp đó đi xem nhà, đồng thời tìm hiểu môi trường xung quanh."],
          ["xiaoyu", "她看了好几个房子，才找到一个位置、环境和价格都合适的，最后顺利租到了理想的房子。", "Cô xem mấy căn mới tìm được một căn vừa ý cả vị trí, môi trường lẫn giá, cuối cùng thuê được căn nhà lý tưởng."],
          ["xiaoyu", "租房的时候，李文告诉白家月，在中国，由于很多刚工作的年轻人工资还不太高，所以他们一开始也不买房，都选择租房。", "Lúc thuê nhà, Lý Văn kể rằng ở Trung Quốc, vì nhiều người trẻ mới đi làm lương chưa cao, nên ban đầu họ không mua nhà mà chọn thuê."],
          ["xiaoyu", "工作几年后，不少人就会买房，因为大家一直觉得，有房才有家，有自己的房子会更有安全感。", "Đi làm mấy năm rồi, không ít người sẽ mua nhà, vì mọi người luôn nghĩ có nhà mới có tổ ấm, có nhà riêng sẽ thấy yên tâm hơn."],
        ],
        words: [
          { zh: "由于", py: "yóuyú", pos: "liên từ, giới từ", vi: "do, bởi vì", en: "because (of)", hv: "do vu", image: img("w-youyu"), ex: [["由于下雨，我们没去爬山。", "Do trời mưa, chúng tôi không đi leo núi."]] },
          { zh: "工资", py: "gōngzī", pos: "danh từ", vi: "tiền lương", en: "wage; salary", hv: "công tư", image: img("w-gongzi"), ex: [["他的工资不高。", "Lương của anh ấy không cao."]] },
          { zh: "理想", py: "lǐxiǎng", pos: "tính từ, danh từ", vi: "lý tưởng", en: "ideal", hv: "lý tưởng", image: img("w-lixiang"), ex: [["这是我理想的工作。", "Đây là công việc lý tưởng của tôi."]] },
          { zh: "建议", py: "jiànyì", pos: "danh từ, động từ", vi: "lời khuyên; đề nghị", en: "suggestion; suggest", hv: "kiến nghị", image: img("w-jianyi"), ex: [["我建议你先看看。", "Tôi khuyên bạn xem trước đã."]] },
          { zh: "查看", py: "chákàn", pos: "động từ", vi: "xem, kiểm tra", en: "check", hv: "tra khán", image: img("w-chakan"), ex: [["请查看邮箱。", "Xin kiểm tra hộp thư."]] },
          { zh: "信息", py: "xìnxī", pos: "danh từ", vi: "thông tin, tin nhắn", en: "information; message", hv: "tín tức", image: img("w-xinxi"), ex: [["网上信息很多。", "Trên mạng có rất nhiều thông tin."]] },
          { zh: "查找", py: "cházhǎo", pos: "động từ", vi: "tìm, tra tìm", en: "look for", hv: "tra trảo", image: img("w-chazhao"), ex: [["他在查找地址。", "Cậu ấy đang tìm địa chỉ."]] },
          { zh: "接着", py: "jiēzhe", pos: "phó từ, động từ", vi: "tiếp đó, tiếp theo", en: "after that; go on", hv: "tiếp trước", image: img("w-jiezhe"), ex: [["我先回家，接着去上海。", "Tôi về nhà trước, tiếp đó đi Thượng Hải."]] },
          { zh: "同时", py: "tóngshí", pos: "liên từ, danh từ", vi: "đồng thời, cùng lúc", en: "at the same time", hv: "đồng thời", image: img("w-tongshi"), ex: [["他们同时到了。", "Họ đến cùng lúc."]] },
          { zh: "位置", py: "wèizhi", pos: "danh từ", vi: "vị trí", en: "location", hv: "vị trí", image: img("w-weizhi"), ex: [["这个位置很好。", "Vị trí này rất tốt."]] },
          { zh: "价格", py: "jiàgé", pos: "danh từ", vi: "giá cả", en: "price", hv: "giá cách", image: img("w-jiage"), ex: [["价格很合适。", "Giá rất hợp lý."]] },
          { zh: "感", py: "gǎn", pos: "hậu tố", vi: "cảm giác", en: "sense (of)", hv: "cảm", image: img("w-gan"), ex: [["家让我有安全感。", "Nhà cho tôi cảm giác an toàn."]] },
        ],
        grammar: [
          { title: "由于……，所以……: do … nên …", formula: ["由于 + lý do", "所以 + kết quả"], image: img("w-youyu"),
            vi: "Trang trọng hơn 因为. Sau 由于 cũng có thể chỉ là một danh từ.",
            arrows: [
              { from: "一直下大雨。我们不爬山了。", to: "由于一直下大雨，所以我们决定不爬山了。", why: "Lý do trước, kết quả sau." },
              { from: "大家很努力。我们获得了第一名。", to: "由于大家的努力，我们班获得了第一名。", why: "由于 + danh từ." },
              { from: "我们不去了，由于下雨。", to: "由于下雨，我们不去了。", why: "由于 đặt ở vế đầu.", fix: true },
            ],
            ex: [["由于大家的努力，这次运动会我们班获得了第一名。", "Nhờ mọi người cố gắng, đại hội thể thao lần này lớp mình được giải nhất."]],
          },
        ],
        chain: { frame: "由于___，所以她租了这个房子。", vi: "Do … nên cô ấy thuê căn nhà này.", title: "Vì sao cô ấy thuê?", items: [["离学校近", "Do gần trường nên cô ấy thuê căn nhà này."], ["价格合适", "Do giá hợp lý nên cô ấy thuê căn nhà này."], ["周围很安静", "Do xung quanh yên tĩnh nên cô ấy thuê căn nhà này."]] },
        fill: [
          ["这个小区环境好，___也不高，一个月才5000元。", "房租", "Khu này môi trường tốt, tiền nhà cũng không cao, một tháng có 5000 tệ."],
          ["我女儿每天都把房间___得干干净净的。", "收拾", "Con gái tôi ngày nào cũng dọn phòng sạch bong."],
          ["我要先回家住几天，___跟朋友去上海玩。", "接着", "Tôi về nhà ở mấy hôm trước, tiếp đó đi Thượng Hải chơi với bạn."],
          ["听说小区___有很多公司。", "周围", "Nghe nói quanh khu này có nhiều công ty."],
          ["你上网___租房信息时，不要只看价格。", "查找", "Khi tìm thông tin thuê nhà trên mạng, đừng chỉ nhìn giá."],
        ],
        look: [
          { image: img("look-1"), zh: "___正在介绍厨房。", a: "房东", vi: "Chủ nhà đang giới thiệu nhà bếp." },
          { image: img("look-2"), zh: "她想买几条新___。", a: "毛巾", vi: "Cô ấy muốn mua mấy cái khăn mới." },
          { image: img("look-3"), zh: "她考上了___的大学。", a: "理想", vi: "Cô ấy đỗ trường đại học lý tưởng." },
          { image: img("look-4"), zh: "他们在小区里___树。", a: "种", vi: "Họ trồng cây trong khu nhà." },
        ],
        pairTitle: "Người thuê hỏi chủ nhà",
        pair: [["您好！这个房子的房租是多少？", "Chào bác! Tiền thuê nhà này bao nhiêu ạ?"], ["每月5000元，现在已经收拾好了。", "Mỗi tháng 5000 tệ, giờ dọn xong rồi."], ["周围的环境怎么样？", "Môi trường xung quanh thế nào ạ?"], ["周末有点儿热闹，不过平常很安静。决定租了，告诉我就是了。", "Cuối tuần hơi náo nhiệt, có điều ngày thường rất yên tĩnh. Quyết định thuê thì cứ bảo tôi là được."]],
        strokes: ["价", "位"],
      },
    ],

    walk: {
      intro: "Căn nhà còn trống trơn. Mỗi câu đúng là có thêm một món đồ.", got: "Có đồ rồi!",
      stops: [
        { time: "Cửa nhà", vi: "Bảo khách: quyết định rồi thì cứ nói với tôi là được.", a: "决定了，告诉我就是了。", o: ["决定了，就是告诉我了。","就是决定了，告诉了我。"] },
        { time: "Phòng khách", vi: "Nói phòng nhỏ nhưng sáng.", a: "房间很小，不过很亮。", o: ["不过房间很小，很亮。","房间很小不过，很亮。"] },
        { time: "Vườn hoa", vi: "Nói xung quanh rất yên tĩnh.", a: "周围也很安静。", o: ["安静也很周围。","很也周围安静。"] },
        { time: "Nhà bếp", vi: "Nói mình hầu như không nấu ăn.", a: "我基本上不做饭。", o: ["我不基本上做饭。","基本上我饭不做。"] },
        { time: "Phòng ngủ", vi: "Nói thuê nhà không hề dễ.", a: "租房并不容易。", o: ["租房不并容易。","并租房不容易。"] },
        { time: "Bàn học", vi: "Nói vì mưa nên không đi leo núi.", a: "由于下雨，我们不去爬山了。", o: ["我们不去爬山了，由于下雨。","下雨由于，我们爬山不去了。"] },
      ],
      all: "Nhà đủ đồ rồi. Dọn vào ở thôi!", some: "Mới có {n} món đồ. Đi thêm một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Hỏi và nói tiền thuê nhà.", "房租每月5000元。"],
      ["Bảo người khác cứ yên tâm.", "您放心就是了。"],
      ["Khen rồi nói điều cần để ý.", "环境不错，不过周末很热闹。"],
      ["Tả các phòng trong nhà.", "客厅里有一台大电视。"],
      ["Nói lý do trang trọng hơn.", "由于下雨，我们不去了。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Bác cứ yên tâm là được.", a: "您放心就是了。", o: ["就是您放心了。","您就是了放心。"] },
      { id: "q2", l: 1, mode: "listen", say: "那个大房间出租，房租每月5500元。", q: "Nghe. Tiền nhà một tháng bao nhiêu?", a: "5500 tệ", o: ["5000 tệ","6500 tệ"] },
      { id: "q3", l: 1, mode: "order", q: "Nếu quyết định thuê thì cứ bảo tôi.", a: ["如果","决定租了，","告诉我","就是了。"] },
      { id: "q4", l: 1, mode: "mc", q: "___把房间收拾好了。", a: "房东", o: ["房租","出租"] },
      { id: "q5", l: 1, mode: "tone", say: "房租", q: "Nghe và chọn pinyin đúng.", a: "fángzū", o: ["fāngzú","fángzǔ"] },
      { id: "q6", l: 1, mode: "tf", q: "今天不能搬进来，房间还没收拾好。", a: "Sai", why: "已经收拾好了，今天就可以搬进来。" },
      { id: "q7", l: 1, mode: "mc", q: "这个房间有大窗户，很___。", a: "亮", o: ["租","嗯"] },
      { id: "q8", l: 2, mode: "mc", q: "Phòng rất nhỏ, có điều rất sáng.", a: "房间很小，不过很亮。", o: ["不过房间很小，很亮。","房间很小，很不过亮。"] },
      { id: "q9", l: 2, mode: "listen", say: "恐怕会影响你休息。", q: "Nghe. Người nói lo điều gì?", a: "ảnh hưởng nghỉ ngơi", o: ["tiền nhà cao","nhà quá xa"] },
      { id: "q10", l: 2, mode: "order", q: "Khu này trồng khá nhiều cây.", a: ["这个小区","种了","不少","树。"] },
      { id: "q11", l: 2, mode: "mc", q: "他去年大学___了，现在在公司工作。", a: "毕业", o: ["入住","周围"] },
      { id: "q12", l: 2, mode: "tone", say: "周围", q: "Nghe và chọn pinyin đúng.", a: "zhōuwéi", o: ["zhóuwéi","zhōuwēi"] },
      { id: "q13", l: 2, mode: "tf", q: "白家月怕热闹，不想租这个房子。", a: "Sai", why: "她想多认识一些朋友，明天就入住。" },
      { id: "q14", l: 2, mode: "mc", q: "周末这条街人很多，非常___。", a: "热闹", o: ["恐怕","安静"] },
      { id: "q15", l: 3, mode: "mc", q: "Chủ nhà giới thiệu đồ đạc và chỉ tôi cách dùng.", a: "房东介绍了东西，并告诉我怎么用。", o: ["房东并介绍了东西，告诉怎么用我。","房东介绍了并东西，告诉我怎么用。"] },
      { id: "q16", l: 3, mode: "listen", say: "我平常主要在学校食堂吃，基本上不做饭。", q: "Nghe. Người nói thường ăn ở đâu?", a: "nhà ăn của trường", o: ["ở nhà","nhà hàng"] },
      { id: "q17", l: 3, mode: "order", q: "Phòng khách có một chiếc ti vi to.", a: ["客厅里","有","一台","大电视。"] },
      { id: "q18", l: 3, mode: "mc", q: "他想买一___电脑。", a: "台", o: ["条","把"] },
      { id: "q19", l: 3, mode: "tone", say: "厨房", q: "Nghe và chọn pinyin đúng.", a: "chúfáng", o: ["chūfáng","chúfàng"] },
      { id: "q20", l: 3, mode: "tf", q: "白家月准备再去买几条毛巾。", a: "Đúng" },
      { id: "q21", l: 3, mode: "mc", q: "面试很___，他找到了好工作。", a: "顺利", o: ["平常","整个"] },
      { id: "q22", l: 4, mode: "mc", q: "Do trời mưa, chúng tôi không đi nữa.", a: "由于下雨，我们不去了。", o: ["我们不去了，由于下雨。","下雨由于，我们不去了。"] },
      { id: "q23", l: 4, mode: "listen", say: "这个房子的位置、环境和价格都很合适。", q: "Nghe. Căn nhà này thế nào?", a: "vừa ý mọi mặt", o: ["đắt quá","xa quá"] },
      { id: "q24", l: 4, mode: "order", q: "Tôi khuyên bạn xem nhà trước đã.", a: ["我","建议你","先","看看房子。"] },
      { id: "q25", l: 4, mode: "mc", q: "他刚工作，___还不太高。", a: "工资", o: ["位置","信息"] },
      { id: "q26", l: 4, mode: "tone", say: "建议", q: "Nghe và chọn pinyin đúng.", a: "jiànyì", o: ["jiānyì","jiànyī"] },
      { id: "q27", l: 4, mode: "tf", q: "白家月觉得租房很容易。", a: "Sai", why: "这次租房并不容易，她看了好几个房子。" },
      { id: "q28", l: 4, mode: "mc", q: "他一边工作，___也在学习中文。", a: "同时", o: ["理想","接着"] },
    ],

    /* the flat: room, sentence, Vietnamese */
    rooms: [["客厅", "客厅里有沙发，还有一台大电视。", "Phòng khách có sofa, còn có một chiếc ti vi to."], ["厨房", "厨房里有冰箱，不过我平常不做饭。", "Bếp có tủ lạnh, có điều ngày thường tôi không nấu ăn."], ["房间", "房间里有一张床，还有一台空调。", "Phòng ngủ có một chiếc giường, còn có điều hoà."], ["洗手间", "洗手间很干净，不过没有毛巾。", "Nhà vệ sinh rất sạch, có điều không có khăn."], ["花园", "小区里到处是花，周围很安静。", "Trong khu đâu đâu cũng là hoa, xung quanh yên tĩnh."], ["门口", "决定租了，告诉房东就是了。", "Quyết định thuê thì cứ bảo chủ nhà là được."]],
    buts: [["房间很小", "很亮", "Phòng nhỏ, có điều rất sáng."], ["价格有点儿高", "位置很好", "Giá hơi cao, có điều vị trí rất tốt."], ["环境真不错", "周末很热闹", "Môi trường tốt thật, có điều cuối tuần ồn ào."], ["工作很累", "工资不低", "Việc rất mệt, có điều lương không thấp."]],
  };
  const U = window.PCA_UNIT;
  U.butSay = (t) => `${t[0]}，不过${t[1]}。`;
  U.extraSay = [...U.rooms.map((r) => r[1]), ...U.buts.map(U.butSay), "你想租什么样的房子？", "请进！", "环境真不错！", "我搬家了！", "租房还是买房？", "欢迎来我的新家！"];
  /* the flat from above: 900 × 600, thick walls; furniture is an outline until its room is chosen */
  const F = { 0: `<rect x="60" y="330" width="230" height="84" rx="16" class="c1"/><rect x="60" y="330" width="230" height="28" rx="12" class="c2"/><rect x="118" y="452" width="120" height="66" rx="33" class="c3"/><rect x="112" y="552" width="150" height="16" rx="4" class="c4"/><circle cx="330" cy="352" r="26" class="c5"/>`,
    1: `<rect x="28" y="28" width="250" height="56" class="c3"/><rect x="222" y="28" width="70" height="76" rx="6" class="c6"/><circle cx="80" cy="56" r="17" class="c4"/><circle cx="126" cy="56" r="17" class="c4"/><circle cx="236" cy="180" r="40" class="c1"/><rect x="220" y="118" width="32" height="18" rx="6" class="c5"/><rect x="220" y="224" width="32" height="18" rx="6" class="c5"/>`,
    2: `<rect x="690" y="40" width="176" height="200" rx="10" class="c6"/><rect x="690" y="104" width="176" height="136" rx="10" class="c1"/><rect x="706" y="52" width="66" height="40" rx="8" class="c3"/><rect x="784" y="52" width="66" height="40" rx="8" class="c3"/><rect x="560" y="28" width="104" height="54" class="c4"/><rect x="592" y="92" width="38" height="32" rx="8" class="c5"/>`,
    3: `<rect x="354" y="30" width="84" height="150" rx="34" class="c6"/><rect x="368" y="46" width="56" height="118" rx="26" class="c3"/><circle cx="494" cy="60" r="28" class="c6"/><circle cx="494" cy="60" r="14" class="c3"/>`,
    4: `${[[640, 372], [716, 340], [806, 366], [848, 440], [820, 524], [690, 540]].map(([x, y], i) => `<g class="${i % 2 ? "c5" : "c1"}"><circle cx="${x}" cy="${y}" r="34"/></g><circle cx="${x}" cy="${y}" r="11" class="c2"/>`).join("")}<path d="M626 470q60-60 150-40" class="p"/>`,
    5: `<path d="M412 572a84 84 0 0 1 84-84v84z" class="c2"/><rect x="396" y="508" width="0" height="0"/><circle cx="454" cy="430" r="27" class="c4"/><path d="M412 478q0-44 42-44t42 44z" class="c1"/>` };
  U.flat = (on, done) => `<svg class="fl" viewBox="0 0 900 600" aria-hidden="true"><path d="M320 20H600V586H320z" fill="#fdf0c4"/>${[[14, 14, 312, 256, 1], [14, 270, 352, 316, 0], [340, 14, 200, 190, 3], [554, 14, 332, 256, 2], [600, 284, 286, 302, 4], [380, 380, 206, 206, 5]].map(([x, y, w, h, i]) => `<g class="rm r${i}${on === i || (done || []).includes(i) ? " is-on" : ""}" data-r="${i}"><rect class="fo" x="${x}" y="${y}" width="${w}" height="${h}"/>${F[i]}</g>`).join("")}<path class="wall" d="M412 586H14V14H886V270H640M560 270H554V14M326 14V180M326 236V270H14M554 270V260M540 14V204H470M410 204H326M586 586H500M586 586V380H586M600 284V586"/></svg>`;
  U.plates = [[31, 81], [12, 32], [70, 35], [49, 37], [81, 76], [50, 100]];
})();
