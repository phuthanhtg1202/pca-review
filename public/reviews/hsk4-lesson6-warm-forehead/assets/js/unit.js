/* HSK 4A Lesson 6, 我陪你去看病. All content of the review page and the presentation. Source: 新HSK教程 4上, pages 59–70. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk4-lesson6-warm-forehead", course: "HSK 4A", lesson: "Bài 6",
      title: "我陪你去看病", titlePy: "wǒ péi nǐ qù kàn bìng", titleVi: "Mình đi khám bệnh cùng bạn",
      hero: "我陪你去看病！", line: "Từ sốt cao đến khoẻ lại: đi khám bệnh ở Trung Quốc.",
      about: "厉害, 有什么好×的, 偶尔, ……，好……. Trang có một nhiệt kế dài và bạn đang ốm: kéo từ sáng hôm nay đến sáng hôm sau, nhiệt độ hạ dần. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#e5304f", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "one long thermometer and a feverish face, the red line goes down as the day goes on", navigation: "capsules, the open one is half red", signature: "pick a moment of the day, the mercury falls and the face gets better", fonts: ["Dosis","LXGW WenKai GB","Andika"], palette: ["#ffc9cf","#0b3d45","#e5304f","#17a398","#ffffff"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "挂": "guà", "历": "lì", "价": "jià", "温": "wēn", "英": "yīng", "拍": "pāi", "治": "zhì", "谢谢": "xiè xie", "课文": "kè wén", "心": "xīn", "你们": "nǐ men", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "李": "Lǐ", "白": "Bái", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "种": "zhòng", "我": "wǒ", "放": "fàng", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "谢": "xiè", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "请": "qǐng", "妈妈": "mā ma", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "孩子": "hái zi", "一个": "yí gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "两": "liǎng", "三": "sān", "今天": "jīn tiān", "今": "jīn", "会": "huì", "菜": "cài", "新": "xīn", "真": "zhēn", "去": "qù", "些": "xiē", "手机": "shǒu jī", "哪儿": "nǎ r", "东西": "dōng xi", "怎么": "zěn me", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "电": "diàn", "影": "yǐng", "学校": "xué xiào", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "那": "nà", "售货员": "shòu huò yuán", "这些": "zhè xiē", "水果": "shuǐ guǒ", "少": "shǎo", "衣服": "yī fu", "怎么样": "zěn me yàng", "穿": "chuān", "好看": "hǎo kàn", "电影": "diàn yǐng", "水": "shuǐ", "衣": "yī", "果": "guǒ", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "中文": "Zhōng wén", "他": "tā", "还": "hái", "忙": "máng", "和": "hé", "没有": "méi yǒu", "做": "zuò", "饭": "fàn", "电话": "diàn huà", "上课": "shàng kè", "里": "li", "后": "hòu", "上": "shàng", "到": "dào", "吃饭": "chī fàn", "医生": "yī shēng", "学习": "xué xí", "友": "yǒu", "朋": "péng", "学中文": "xué Zhōng wén", "知道": "zhī dào", "不知道": "bù zhī dào", "正在": "zhèng zài", "找": "zhǎo", "车": "chē", "医": "yī", "弟弟": "dì di", "起床": "qǐ chuáng", "睡觉": "shuì jiào", "睡": "shuì", "那里": "nà lǐ", "昨天": "zuó tiān", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "姐姐": "jiě jie", "学生们": "xué shēng men", "觉": "jiào", "床": "chuáng", "知": "zhī", "高": "gāo", "休息": "xiū xi", "医院": "yī yuàn", "下": "xià", "院": "yuàn", "外": "wài", "天气": "tiān qì", "这里": "zhè lǐ", "了": "le", "觉得": "jué de", "来": "lái", "生病": "shēng bìng", "病": "bìng", "药": "yào", "回": "huí", "回家": "huí jiā", "喝": "hē", "看看": "kàn kan", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "打": "dǎ", "家月": "Jiā yuè", "月": "yuè", "看电影": "kàn diàn yǐng", "问题": "wèn tí", "没问题": "méi wèn tí", "一下": "yí xià", "服务员": "fú wù yuán", "给": "gěi", "茶": "chá", "中国": "Zhōng guó", "国": "guó", "明天": "míng tiān", "年": "nián", "中午": "zhōng wǔ", "有的": "yǒu de", "写": "xiě", "都": "dōu", "话": "huà", "听": "tīng", "早": "zǎo", "上学": "shàng xué", "晚": "wǎn", "太晚了": "tài wǎn le", "下午": "xià wǔ", "很多": "hěn duō", "请大家": "qǐng dà jiā", "同学们": "tóng xué men", "九": "jiǔ", "接": "jiē", "出去": "chū qù", "早上": "zǎo shang", "晚上": "wǎn shang", "时": "shí", "点儿": "diǎn r", "没关系": "méi guān xi", "姓": "xìng", "名": "míng", "加": "jiā", "完": "wán", "法国": "Fǎ guó", "护照": "hù zhào", "口": "kǒu", "号": "hào", "一起": "yì qǐ", "现在": "xiàn zài", "电影院": "diàn yǐng yuàn", "事": "shì", "只": "zhī", "第": "dì", "第一": "dì yī", "第二": "dì èr", "白天": "bái tiān", "游": "yóu", "帮": "bāng", "就": "jiù", "让": "ràng", "次": "cì", "第一次": "dì yī cì", "有时": "yǒu shí", "过": "guò", "教": "jiào", "但": "dàn", "起": "qǐ", "样": "yàng", "自己": "zì jǐ", "拿": "ná", "看过": "kàn guo", "更": "gèng", "面": "miàn", "快": "kuài", "刘爷爷": "Liú yé ye", "地": "de", "得": "de", "比": "bǐ", "但是": "dàn shì", "咖啡": "kā fēi", "后面": "hòu miàn", "错": "cuò", "题": "tí", "下次": "xià cì", "这次": "zhè cì", "还没": "hái méi", "别": "bié", "休": "xiū", "息": "xi", "这么": "zhè me", "商场": "shāng chǎng", "跟": "gēn", "服": "fú", "跑": "pǎo", "跑步": "pǎo bù", "那么": "nà me", "头": "tóu", "疼": "téng", "头疼": "tóu téng", "经常": "jīng cháng", "着": "zhe", "身体": "shēn tǐ", "最": "zuì", "最好": "zuì hǎo", "舒服": "shū fu", "吃点儿": "chī diǎn r", "好多了": "hǎo duō le", "回去": "huí qù", "几天": "jǐ tiān", "没去": "méi qù", "儿": "ér", "情": "qíng", "出": "chū", "每": "měi", "每天": "měi tiān", "去过": "qù guo", "等": "děng", "正": "zhèng", "外面": "wài miàn", "楼": "lóu", "多了": "duō le", "什么的": "shén me de", "网上": "wǎng shang", "睡得": "shuì de", "网": "wǎng", "累": "lèi", "可能": "kě néng", "告诉": "gào su", "十点": "shí diǎn", "小李": "Xiǎo Lǐ", "孩": "hái", "下来": "xià lái", "起来": "qǐ lái", "这样": "zhè yàng", "位": "wèi", "真是": "zhēn shì", "像": "xiàng", "长": "cháng", "姓名": "xìng míng", "张": "zhāng", "好像": "hǎo xiàng", "写好": "xiě hǎo", "以后": "yǐ hòu", "外国": "wài guó", "商场里": "shāng chǎng li", "出来": "chū lái", "客气": "kè qi", "发": "fā", "照": "zhào", "子": "zi", "白衣服": "bái yī fu", "电话号码": "diàn huà hào mǎ", "号码": "hào mǎ", "应该": "yīng gāi", "发现": "fā xiàn", "方": "fāng", "办": "bàn", "特别": "tè bié", "先": "xiān", "平": "píng", "检查": "jiǎn chá", "游戏": "yóu xì", "什": "shén", "么": "me", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "我的": "wǒ de", "你的": "nǐ de", "校": "xiào", "姐": "jiě", "常": "cháng", "方法": "fāng fǎ", "到了": "dào le", "比赛": "bǐ sài", "好多": "hǎo duō", "把": "bǎ", "收": "shōu", "没有什么": "méi yǒu shén me", "写在": "xiě zài", "作业": "zuò yè", "难": "nán", "法": "fǎ", "行": "xíng", "用": "yòng", "才": "cái", "自": "zì", "急": "jí", "决": "jué", "很好": "hěn hǎo", "声": "shēng", "现": "xiàn", "昨": "zuó", "查": "chá", "或者": "huò zhě", "声音": "shēng yīn", "办法": "bàn fǎ", "解决": "jiě jué", "同事": "tóng shì", "怕": "pà", "或": "huò", "选": "xuǎn", "关": "guān", "需要": "xū yào", "比较": "bǐ jiào", "该": "gāi", "冰": "bīng", "放心": "fàng xīn", "在家": "zài jiā", "体": "tǐ", "风": "fēng", "好起来": "hǎo qi lai", "刮": "guā", "单": "dān", "简": "jiǎn", "不用": "bú yòng", "简单": "jiǎn dān", "合适": "hé shì", "决定": "jué dìng", "担": "dān", "担心": "dān xīn", "参": "cān", "参加": "cān jiā", "太好了": "tài hǎo le", "不同": "bù tóng", "一点": "yì diǎn", "外国人": "wài guó rén", "邻居": "lín jū", "然": "rán", "吃了": "chī le", "喝了": "hē le", "然后": "rán hòu", "解": "jiě", "经": "jīng", "方便": "fāng biàn", "选择": "xuǎn zé", "平时": "píng shí", "了解": "liǎo jiě", "关系": "guān xì", "如果": "rú guǒ", "这种": "zhè zhǒng", "帮我": "bāng wǒ", "喝水": "hē shuǐ", "奇怪": "qí guài", "其实": "qí shí", "常见": "cháng jiàn", "做出": "zuò chū", "国家": "guó jiā", "迟到": "chí dào", "喝茶": "hē chá", "外国朋友": "wài guó péng you", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "只要": "zhǐ yào", "很少": "hěn shǎo", "好几天": "hǎo jǐ tiān", "好用": "hǎo yòng", "商": "shāng", "感冒": "gǎn mào", "发烧": "fā shāo", "腿": "tuǐ", "程": "chéng", "护": "hù", "语言": "yǔ yán", "交流": "jiāo liú", "国际": "guó jì", "直": "zhí", "太累": "tài lèi", "寄": "jì", "感": "gǎn", "联": "lián", "流": "liú", "顺": "shùn", "重": "zhòng", "力气": "lì qi", "停车": "tíng chē", "联系": "lián xì", "停": "tíng", "交": "jiāo", "费": "fèi", "流行": "liú xíng", "按": "àn", "辣": "là", "这道": "zhè dào", "道": "dào", "够": "gòu", "敢": "gǎn", "普通": "pǔ tōng", "按照": "àn zhào", "年龄": "nián líng", "赶": "gǎn",
      "幸福": "xìng fú", "恐怕": "kǒng pà", "胃里": "wèi li", "胃": "wèi", "顺利": "shùn lì", "量体温": "liáng tǐ wēn", "量": "liáng", "看病": "kàn bìng", "看过病": "kàn guo bìng", "咳嗽": "ké sou", "咳得": "ké de", "咳": "ké", "厉害": "lì hai", "得厉害": "de lì hai", "疼得": "téng de", "辣得": "là de", "刮得": "guā de", "病得": "bìng de", "累得": "lèi de", "一直": "yì zhí", "挺": "tǐng", "严重": "yán zhòng", "赶快": "gǎn kuài", "等一下": "děng yí xià", "检查一下": "jiǎn chá yí xià", "接你": "jiē nǐ", "陪着": "péi zhe", "陪": "péi", "没去过": "méi qù guo", "一口": "yì kǒu", "不敢": "bù gǎn", "护士": "hù shi", "这位": "zhè wèi", "写上": "xiě shàng", "写好了": "xiě hǎo le", "病人": "bìng rén", "国籍": "guó jí", "家庭": "jiā tíng", "地址": "dì zhǐ", "拿着": "ná zhe", "挂号": "guà hào", "排队": "pái duì", "大厅": "dà tīng", "别着急": "bié zháo jí", "着急": "zháo jí", "太谢谢": "tài xiè xie", "好客气的": "hǎo kè qi de", "好买的": "hǎo mǎi de", "好看的": "hǎo kàn de", "好怕的": "hǎo pà de", "好担心的": "hǎo dān xīn de", "好着急的": "hǎo zháo jí de", "好奇怪的": "hǎo qí guài de", "有什么": "yǒu shén me", "没什么": "méi shén me", "偶尔": "ǒu ěr", "一次病": "yí cì bìng", "一次": "yí cì", "身上": "shēn shang", "一点儿": "yì diǎn r", "力气都": "lì qi dōu", "得了": "dé le", "流行性感冒": "liú xíng xìng gǎn mào", "降下来": "jiàng xià lai", "降": "jiàng", "光吃药": "guāng chī yào", "光喝": "guāng hē", "光": "guāng", "不够": "bú gòu", "打针": "dǎ zhēn", "打了针": "dǎ le zhēn", "按时": "àn shí", "一身汗": "yì shēn hàn", "出了": "chū le", "出汗": "chū hàn", "汗": "hàn", "醒来": "xǐng lái", "醒了": "xǐng le", "醒": "xǐng", "感觉": "gǎn jué", "不那么": "bú nà me", "低了": "dī le", "一些": "yì xiē", "难受": "nán shòu", "语言不通": "yǔ yán bù tōng", "不通": "bù tōng", "国际部": "guó jì bù", "普通部": "pǔ tōng bù", "看病的": "kàn bìng de", "收费": "shōu fèi", "情况": "qíng kuàng", "好给出": "hǎo gěi chū", "好做出": "hǎo zuò chū", "好联系": "hǎo lián xì", "好让": "hǎo ràng", "好早点儿": "hǎo zǎo diǎn r", "给出": "gěi chū", "治疗": "zhì liáo", "一步一步": "yí bù yí bù", "一步": "yí bù", "得到": "dé dào", "照顾": "zhào gù", "两天": "liǎng tiān", "有点儿": "yǒu diǎn r", "太晚": "tài wǎn", "跑多了": "pǎo duō le", "不舒服": "bù shū fu", "早点儿": "zǎo diǎn r", "不错": "bú cuò", "看牙": "kàn yá", "几楼": "jǐ lóu", "冰激凌": "bīng jī líng", "三十九": "sān shí jiǔ", "一般": "yì bān", "食堂": "shí táng", "一套": "yí tào", "喂": "wéi", "翻译": "fān yì", "表": "biǎo", "性别": "xìng bié", "体温": "tǐ wēn", "身": "shēn", "结果": "jié guǒ", "性": "xìng", "有效": "yǒu xiào", "低": "dī", "好": "hǎo", "过程": "guò chéng", "通": "tōng", "部": "bù", "步": "bù",
    },

    cast: {
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
      nurse: { zh: "护士", vi: "Y tá", image: "../_cast/assets/img/face-nurse.webp", voice: "zh-CN-XiaoyiNeural" },
      xiaoyu: { zh: "小语", vi: "Tiểu Ngữ", image: "../_cast/assets/img/face-xiaoyu.webp", voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "我陪你去医院", tone: "wǒ péi nǐ qù yī yuàn", title: "Mình đưa bạn đi", say: "没关系，我陪你一起去，还能帮你翻译。你在家等一下，我现在就去接你。", map: "我陪你去医院", app: "Ở nhà",
        place: "Ở nhà, Bạch Gia Nguyệt nằm trên giường gọi điện cho Lý Văn.", image: img("scene-1"), book: "Sách trang 60 và 61",
        dialogue: [
          ["jiayue", "喂，李文，我身体不舒服。", "Alô, Lý Văn à, mình thấy không khoẻ."],
          ["liwen", "你怎么了？听你的声音，好像感冒了。", "Bạn sao thế? Nghe giọng bạn hình như bị cảm rồi."],
          ["jiayue", "对，我还发烧，一直咳嗽，咳得很厉害。", "Ừ, mình còn sốt, ho suốt, ho dữ lắm."],
          ["liwen", "那挺严重的，最好赶快去医院检查一下。", "Vậy khá nghiêm trọng đấy, tốt nhất mau đến bệnh viện khám xem."],
          ["jiayue", "我也这么想，不过我来中国后还没去过医院，不知道怎么在中国的医院看病。", "Mình cũng nghĩ thế, nhưng từ khi sang Trung Quốc mình chưa đi bệnh viện bao giờ, không biết khám bệnh ở đây thế nào."],
          ["liwen", "没关系，我陪你一起去，还能帮你翻译。你在家等一下，我现在就去接你。", "Không sao, mình đi cùng bạn, còn dịch giúp được nữa. Bạn ở nhà đợi chút, mình đến đón ngay đây."],
          ["jiayue", "太好了！有你陪着，我就放心多了。", "Tốt quá! Có bạn đi cùng, mình yên tâm hơn nhiều rồi."],
        ],
        words: [
          { zh: "厉害", py: "lìhai", pos: "tính từ", vi: "dữ dội; giỏi", en: "severe", hv: "lợi hại", image: img("w-lihai"), ex: [["我的头疼得厉害。", "Đầu tôi đau dữ lắm."]] },
          { zh: "陪", py: "péi", pos: "động từ", vi: "đi cùng, ở bên", en: "accompany", hv: "bồi", image: img("w-pei"), ex: [["妈妈陪我去上学。", "Mẹ đi cùng tôi đến trường."]] },
          { zh: "严重", py: "yánzhòng", pos: "tính từ", vi: "nghiêm trọng", en: "serious", hv: "nghiêm trọng", image: img("w-yanzhong"), ex: [["他的病不严重。", "Bệnh của anh ấy không nghiêm trọng."]] },
          { zh: "赶快", py: "gǎnkuài", pos: "phó từ", vi: "mau, nhanh lên", en: "without delay", hv: "cản khoái", image: img("w-gankuai"), ex: [["赶快起床吧！", "Mau dậy đi!"]] },
          { zh: "咳嗽", py: "késou", pos: "động từ", vi: "ho", en: "cough", hv: "khái thấu", image: img("w-kesou"), ex: [["他一直咳嗽。", "Cậu ấy ho suốt."]] },
          { zh: "咳", py: "ké", pos: "động từ", vi: "ho", en: "cough", hv: "khái", image: img("w-ke"), ex: [["你咳了几天了？", "Bạn ho mấy hôm rồi?"]] },
          { zh: "翻译", py: "fānyì", pos: "động từ, danh từ", vi: "dịch; phiên dịch", en: "translate; translator", hv: "phiên dịch", image: img("w-fanyi"), ex: [["他帮我翻译。", "Anh ấy dịch giúp tôi."]] },
        ],
        grammar: [
          { title: "……得（很）厉害: … dữ lắm", formula: ["động từ / tính từ", "得（很）厉害"], image: img("w-lihai"),
            vi: "Nói mức độ rất cao, thường là chuyện khó chịu.",
            arrows: [
              { from: "我一直咳嗽。很严重。", to: "我一直咳嗽，咳得很厉害。", why: "Nhắc lại động từ rồi mới 得." },
              { from: "昨天跑多了。今天腿很疼。", to: "我昨天跑步跑多了，今天腿疼得厉害。", why: "Tính từ + 得厉害." },
              { from: "我咳嗽得厉害很。", to: "我咳得很厉害。", why: "很 đứng trước 厉害.", fix: true },
            ],
            ex: [["这道菜辣得厉害，我吃了一口就不敢再吃了。", "Món này cay dữ quá, tôi ăn một miếng là không dám ăn nữa."]],
          },
        ],
        strokes: ["陪", "咳"],
      },
      {
        id: "2", time: "课文 2", zh: "大厅里的护士", tone: "dà tīng li de hù shi", title: "Ở sảnh bệnh viện", say: "请在这张表上写上病人的姓名、性别、国籍、年龄、电话号码和家庭地址。", map: "大厅里的护士", app: "Sảnh",
        place: "Ở sảnh bệnh viện, Lý Văn giúp Bạch Gia Nguyệt làm thủ tục khám bệnh.", image: img("scene-2"), book: "Sách trang 62 và 63",
        dialogue: [
          ["liwen", "护士，您好，我的这位外国朋友生病了，第一次来这里看病，需要怎么做？", "Chào chị y tá, người bạn nước ngoài này của em bị ốm, lần đầu đến đây khám, cần làm thế nào ạ?"],
          ["nurse", "请在这张表上写上病人的姓名、性别、国籍、年龄、电话号码和家庭地址。", "Mời em điền vào tờ này họ tên, giới tính, quốc tịch, tuổi, số điện thoại và địa chỉ nhà của bệnh nhân."],
          ["liwen", "我写好了，您看看，这样可以吗？", "Em viết xong rồi, chị xem thế này được chưa ạ?"],
          ["nurse", "没问题，您拿着病人的护照去挂号吧。", "Được rồi, em cầm hộ chiếu của bệnh nhân đi lấy số nhé."],
          ["liwen", "家月，我去排队挂号，你先在大厅休息，别着急。", "Gia Nguyệt, mình đi xếp hàng lấy số, bạn nghỉ ở sảnh trước đi, đừng sốt ruột."],
          ["jiayue", "好的，真是太谢谢你了！", "Ừ, thật sự cảm ơn bạn nhiều lắm!"],
          ["liwen", "你跟我有什么好客气的。", "Bạn với mình thì có gì mà phải khách sáo."],
        ],
        words: [
          { zh: "挂号", py: "guàhào", pos: "động từ", vi: "lấy số khám bệnh", en: "register", hv: "quải hiệu", image: img("w-guahao"), ex: [["看病要先挂号。", "Khám bệnh phải lấy số trước."]] },
          { zh: "排队", py: "páiduì", pos: "động từ", vi: "xếp hàng", en: "line up", hv: "bài đội", image: img("w-paidui"), ex: [["请大家排队。", "Mời mọi người xếp hàng."]] },
          { zh: "护士", py: "hùshi", pos: "danh từ", vi: "y tá", en: "nurse", hv: "hộ sĩ", image: img("w-hushi"), ex: [["我姐姐是护士。", "Chị gái tôi là y tá."]] },
          { zh: "地址", py: "dìzhǐ", pos: "danh từ", vi: "địa chỉ", en: "address", hv: "địa chỉ", image: img("w-dizhi"), ex: [["请写上你的地址。", "Xin viết địa chỉ của bạn vào."]] },
          { zh: "表", py: "biǎo", pos: "danh từ", vi: "tờ khai, bảng", en: "form; table", hv: "biểu", image: img("w-biao"), ex: [["请写这张表。", "Xin điền tờ khai này."]] },
          { zh: "性别", py: "xìngbié", pos: "danh từ", vi: "giới tính", en: "sex; gender", hv: "tính biệt", image: img("w-xingbie"), ex: [["表上要写性别。", "Trên tờ khai phải viết giới tính."]] },
          { zh: "国籍", py: "guójí", pos: "danh từ", vi: "quốc tịch", en: "nationality", hv: "quốc tịch", image: img("w-guoji"), ex: [["你是什么国籍？", "Bạn quốc tịch gì?"]] },
          { zh: "家庭", py: "jiātíng", pos: "danh từ", vi: "gia đình", en: "family", hv: "gia đình", image: img("w-jiating"), ex: [["我有一个幸福的家庭。", "Tôi có một gia đình hạnh phúc."]] },
          { zh: "大厅", py: "dàtīng", pos: "danh từ", vi: "sảnh", en: "hall", hv: "đại sảnh", image: img("w-dating"), ex: [["我在大厅等你。", "Tôi đợi bạn ở sảnh."]] },
        ],
        grammar: [
          { title: "（没）有什么（好）×的: có gì mà phải …", formula: ["(没)有什么(好)", "động từ / tính từ", "的"], image: img("w-paidui"),
            vi: "Không cần làm thế, không đáng cảm thấy thế.",
            arrows: [
              { from: "你不用跟我客气。", to: "你跟我有什么好客气的。", why: "Câu hỏi nhưng nghĩa là \"không cần\"." },
              { from: "商场里的东西很一般。不用买。", to: "商场里的东西很一般，没有什么好买的。", why: "没有什么好……的: không có gì đáng …." },
              { from: "你跟我有什么客气好的。", to: "你跟我有什么好客气的。", why: "好 đứng trước, 的 ở cuối.", fix: true },
            ],
            ex: [["这种事在网上有很多，没有什么奇怪的。", "Chuyện kiểu này trên mạng có nhiều, chẳng có gì lạ cả."]],
          },
        ],
        strokes: ["护", "挂"],
      },
      {
        id: "3", time: "课文 3", zh: "一次看病的经历", tone: "yí cì kàn bìng de jīng lì", title: "Một lần đi khám", say: "医生告诉她，现在需要把体温降下来，光吃药恐怕不够，打针会更有效。", map: "一次看病的经历", app: "Phòng khám",
        place: "Buổi chiều, Bạch Gia Nguyệt đi khám bệnh.", image: img("scene-3"), book: "Sách trang 63 đến 65", letter: "bài đọc",
        dialogue: [
          ["xiaoyu", "下午白家月去看病了，她告诉医生，自己平时身体不错，偶尔才会生一次病。这次她病得很厉害，头也一直疼，身上一点儿力气都没有。", "Buổi chiều Bạch Gia Nguyệt đi khám, cô kể với bác sĩ bình thường mình khoẻ, thỉnh thoảng mới ốm một lần. Lần này cô ốm nặng, đầu đau suốt, người không còn chút sức nào."],
          ["xiaoyu", "医生给她做了检查，检查结果出来后，发现她得了比较严重的流行性感冒。", "Bác sĩ khám cho cô, khi có kết quả thì phát hiện cô bị cúm khá nặng."],
          ["xiaoyu", "医生告诉她，现在需要把体温降下来，光吃药恐怕不够，打针会更有效。医生还让她回家以后按时吃药，多喝水，多休息。", "Bác sĩ bảo cô bây giờ cần hạ nhiệt độ, chỉ uống thuốc e là không đủ, tiêm sẽ hiệu quả hơn. Bác sĩ còn dặn cô về nhà uống thuốc đúng giờ, uống nhiều nước, nghỉ ngơi nhiều."],
          ["xiaoyu", "晚上，白家月睡觉时出了一身汗。第二天醒来时，她感觉头不那么疼了，体温也低了一些，身体不那么难受了。", "Buổi tối khi ngủ, Bạch Gia Nguyệt ra mồ hôi khắp người. Hôm sau tỉnh dậy, cô thấy đầu không đau lắm nữa, nhiệt độ cũng thấp hơn, người đỡ khó chịu."],
        ],
        words: [
          { zh: "偶尔", py: "ǒu'ěr", pos: "phó từ, tính từ", vi: "thỉnh thoảng", en: "occasionally", hv: "ngẫu nhĩ", image: img("w-ouer"), ex: [["我偶尔喝咖啡。", "Thỉnh thoảng tôi uống cà phê."]] },
          { zh: "体温", py: "tǐwēn", pos: "danh từ", vi: "nhiệt độ cơ thể", en: "body temperature", hv: "thể ôn", image: img("w-tiwen"), ex: [["他的体温有点儿高。", "Nhiệt độ của cậu ấy hơi cao."]] },
          { zh: "打针", py: "dǎzhēn", pos: "động từ", vi: "tiêm", en: "get an injection", hv: "đả châm", image: img("w-dazhen"), ex: [["弟弟怕打针。", "Em trai sợ tiêm."]] },
          { zh: "按时", py: "ànshí", pos: "phó từ", vi: "đúng giờ", en: "on time", hv: "án thời", image: img("w-anshi"), ex: [["请按时吃药。", "Hãy uống thuốc đúng giờ."]] },
          { zh: "身", py: "shēn", pos: "danh từ, lượng từ", vi: "thân mình; bộ (đồ)", en: "body; suit", hv: "thân", image: img("w-shen"), ex: [["她穿了一身白衣服。", "Cô ấy mặc cả bộ đồ trắng."]] },
          { zh: "结果", py: "jiéguǒ", pos: "danh từ, liên từ", vi: "kết quả; kết quả là", en: "result", hv: "kết quả", image: img("w-jieguo"), ex: [["检查结果很好。", "Kết quả khám rất tốt."]] },
          { zh: "性", py: "xìng", pos: "hậu tố", vi: "tính, có tính", en: "(suffix)", hv: "tính", image: img("w-xing"), ex: [["流行性感冒很常见。", "Cúm rất hay gặp."]] },
          { zh: "降", py: "jiàng", pos: "động từ", vi: "giảm, hạ", en: "fall; drop", hv: "giáng", image: img("w-jiang"), ex: [["水果降价了。", "Hoa quả giảm giá rồi."]] },
          { zh: "光", py: "guāng", pos: "phó từ", vi: "chỉ, chỉ toàn", en: "only", hv: "quang", image: img("w-guang"), ex: [["别光喝水，吃点儿东西。", "Đừng chỉ uống nước, ăn chút gì đi."]] },
          { zh: "有效", py: "yǒuxiào", pos: "động từ", vi: "có hiệu quả", en: "be effective", hv: "hữu hiệu", image: img("w-youxiao"), ex: [["这种药很有效。", "Loại thuốc này rất hiệu quả."]] },
          { zh: "汗", py: "hàn", pos: "danh từ", vi: "mồ hôi", en: "sweat", hv: "hãn", image: img("w-han"), ex: [["他跑出了一身汗。", "Cậu ấy chạy ra mồ hôi khắp người."]] },
          { zh: "醒", py: "xǐng", pos: "động từ", vi: "tỉnh dậy", en: "wake up", hv: "tỉnh", image: img("w-xing3"), ex: [["孩子醒了。", "Đứa bé tỉnh rồi."]] },
          { zh: "感觉", py: "gǎnjué", pos: "động từ, danh từ", vi: "cảm thấy; cảm giác", en: "feel; feeling", hv: "cảm giác", image: img("w-ganjue"), ex: [["你现在感觉怎么样？", "Bây giờ bạn cảm thấy thế nào?"]] },
          { zh: "低", py: "dī", pos: "tính từ", vi: "thấp", en: "low", hv: "đê", image: img("w-di"), ex: [["今天气温很低。", "Hôm nay nhiệt độ rất thấp."]] },
          { zh: "难受", py: "nánshòu", pos: "tính từ", vi: "khó chịu", en: "uncomfortable", hv: "nan thụ", image: img("w-nanshou"), ex: [["我胃里很难受。", "Bụng dạ tôi rất khó chịu."]] },
        ],
        grammar: [
          { title: "偶尔: thỉnh thoảng", formula: ["(平时 / 一般) …", "偶尔(才 / 会) + động từ"], image: img("w-ouer"),
            vi: "Rất ít khi xảy ra. Thường đi cặp với việc hay làm.",
            arrows: [
              { from: "她平时不生病。很少生病。", to: "她平时身体不错，偶尔才会生一次病。", why: "才 nhấn là hiếm." },
              { from: "他经常在家看电影。很少去电影院。", to: "他经常在家看电影，偶尔才去电影院看。", why: "经常 rồi đến 偶尔." },
              { from: "我喝咖啡偶尔。", to: "我偶尔喝咖啡。", why: "偶尔 đứng trước động từ.", fix: true },
            ],
            ex: [["我一般都在学校食堂吃饭，偶尔会跟朋友一起出去吃。", "Tôi thường ăn ở căng tin trường, thỉnh thoảng mới ra ngoài ăn cùng bạn."]],
          },
        ],
        strokes: ["醒", "降"],
      },
      {
        id: "4", time: "课文 4", zh: "怎么在中国看病", tone: "zěn me zài Zhōng guó kàn bìng", title: "Khám bệnh ở Trung Quốc", say: "医生会问病人的情况，有时还会做一些检查，好给出合适的治疗方法。", map: "怎么在中国看病", app: "Từng bước",
        place: "Bài đọc cho người nước ngoài lần đầu đi khám ở Trung Quốc.", image: img("scene-4"), book: "Sách trang 65 đến 67", letter: "bài đọc",
        dialogue: [
          ["xiaoyu", "外国人第一次在中国看病，可能会担心语言不通，或者觉得看病的过程和自己的国家不同。其实，这些问题都有办法解决。", "Người nước ngoài lần đầu khám bệnh ở Trung Quốc có thể lo bất đồng ngôn ngữ, hoặc thấy quá trình khám khác nước mình. Thật ra những vấn đề này đều có cách giải quyết."],
          ["xiaoyu", "有的医院有国际部，那里的医生一般会说英文，交流比较方便，但是国际部的收费比较高。", "Có bệnh viện có khoa quốc tế, bác sĩ ở đó thường biết tiếng Anh, trao đổi khá tiện, nhưng khoa quốc tế thu phí khá cao."],
          ["xiaoyu", "如果没有特别需要，可以选择普通部，用简单的中文和医生交流。", "Nếu không có nhu cầu đặc biệt thì có thể chọn khoa thường, dùng tiếng Trung đơn giản trao đổi với bác sĩ."],
          ["xiaoyu", "在中国看病要先挂号，然后再去找医生。医生会问病人的情况，有时还会做一些检查，好给出合适的治疗方法。", "Khám bệnh ở Trung Quốc phải lấy số trước rồi mới đi gặp bác sĩ. Bác sĩ hỏi tình hình của người bệnh, có khi còn làm vài xét nghiệm để đưa ra cách chữa phù hợp."],
          ["xiaoyu", "只要按照医生说的一步一步来，一般都可以顺利得到治疗。", "Chỉ cần làm từng bước theo lời bác sĩ, thường đều được chữa trị suôn sẻ."],
        ],
        words: [
          { zh: "好", py: "hǎo", pos: "động từ", vi: "để, cho tiện", en: "so as to", hv: "hảo", image: img("w-hao"), ex: [["早点儿睡，好早点儿起床。", "Ngủ sớm đi để dậy sớm."]] },
          { zh: "情况", py: "qíngkuàng", pos: "danh từ", vi: "tình hình, tình huống", en: "situation", hv: "tình huống", image: img("w-qingkuang"), ex: [["请说说你的情况。", "Hãy nói về tình hình của bạn."]] },
          { zh: "治疗", py: "zhìliáo", pos: "động từ", vi: "chữa trị", en: "treat; cure", hv: "trị liệu", image: img("w-zhiliao"), ex: [["他正在医院治疗。", "Anh ấy đang chữa trị ở bệnh viện."]] },
          { zh: "过程", py: "guòchéng", pos: "danh từ", vi: "quá trình", en: "process", hv: "quá trình", image: img("w-guocheng"), ex: [["学习是一个长过程。", "Học tập là một quá trình dài."]] },
          { zh: "通", py: "tōng", pos: "động từ", vi: "thông, hiểu", en: "know; understand", hv: "thông", image: img("w-tong"), ex: [["我们语言不通。", "Chúng tôi bất đồng ngôn ngữ."]] },
          { zh: "部", py: "bù", pos: "danh từ", vi: "bộ phận, khoa", en: "department", hv: "bộ", image: img("w-bu"), ex: [["国际部在三楼。", "Khoa quốc tế ở tầng ba."]] },
          { zh: "收费", py: "shōufèi", pos: "động từ", vi: "thu phí", en: "charge", hv: "thu phí", image: img("w-shoufei"), ex: [["这里停车收费。", "Đỗ xe ở đây có thu phí."]] },
          { zh: "步", py: "bù", pos: "danh từ", vi: "bước", en: "step", hv: "bộ", image: img("w-bu4"), ex: [["一步一步来，别着急。", "Từng bước một, đừng sốt ruột."]] },
        ],
        grammar: [
          { title: "……，好……: … để …", formula: ["việc làm", "好 + mục đích"], image: img("w-hao"),
            vi: "Làm việc trước để việc sau được thuận tiện.",
            arrows: [
              { from: "医生做检查。医生要给出治疗方法。", to: "医生会做一些检查，好给出合适的治疗方法。", why: "好 đứng đầu vế mục đích." },
              { from: "我把电话号码告诉你。你可以联系我。", to: "我把电话号码告诉你，以后有什么事好联系我。", why: "Để tiện liên lạc." },
              { from: "早点儿睡，早点儿好起床。", to: "早点儿睡，好早点儿起床。", why: "好 đứng trước cả cụm mục đích.", fix: true },
            ],
            ex: [["你们先了解一下情况，好做出决定。", "Các bạn tìm hiểu tình hình trước để đưa ra quyết định."]],
          },
        ],
        chain: { frame: "我今天早点儿睡，明天好___。", vi: "Tối nay tôi ngủ sớm để mai còn …", title: "Để làm gì?", items: [["早点儿起床", "Tối nay tôi ngủ sớm để mai còn dậy sớm."], ["陪你去医院", "Tối nay tôi ngủ sớm để mai còn đưa bạn đi viện."], ["参加比赛", "Tối nay tôi ngủ sớm để mai còn đi thi đấu."]] },
        fill: [
          ["你都发烧好几天了，___去医院检查一下吧。", "赶快", "Bạn sốt mấy hôm rồi, mau đến bệnh viện khám đi."],
          ["把你的___给我吧，我给你寄点儿东西。", "地址", "Cho tôi địa chỉ của bạn, tôi gửi cho bạn ít đồ."],
          ["白天太忙了，___喝了点儿水，一口饭都没吃。", "光", "Ban ngày bận quá, chỉ uống chút nước, không ăn miếng cơm nào."],
          ["昨天睡得太晚了，今天十点才___。", "醒", "Hôm qua ngủ muộn quá, hôm nay mười giờ mới tỉnh."],
          ["下次我把做菜的___拍下来发给你。", "过程", "Lần sau tôi quay lại quá trình nấu rồi gửi cho bạn."],
        ],
        look: [
          { image: img("look-1"), zh: "大家都在___挂号。", a: "排队", vi: "Mọi người đang xếp hàng lấy số." },
          { image: img("look-2"), zh: "护士在给他量___。", a: "体温", vi: "Y tá đang đo nhiệt độ cho anh ấy." },
          { image: img("look-3"), zh: "他发烧了，睡觉时很___。", a: "难受", vi: "Anh ấy bị sốt, lúc ngủ rất khó chịu." },
          { image: img("look-4"), zh: "有朋友___着，她放心多了。", a: "陪", vi: "Có bạn đi cùng, cô ấy yên tâm hơn nhiều." },
        ],
        pairTitle: "Bác sĩ và bệnh nhân",
        pair: [["你哪儿不舒服？", "Bạn khó chịu ở đâu?"], ["我头疼得厉害，还咳嗽。", "Tôi đau đầu dữ lắm, còn ho nữa."], ["你经常生病吗？", "Bạn có hay ốm không?"], ["不，偶尔才生一次病。", "Không, thỉnh thoảng mới ốm một lần."], ["没什么好担心的，按时吃药，好早点儿回去上课。", "Không có gì phải lo, uống thuốc đúng giờ để sớm quay lại lớp."]],
        strokes: ["治", "情"],
      },
    ],

    walk: {
      intro: "Bạn ốm rồi! Mỗi câu đúng hạ được một nấc nhiệt độ.", got: "Khoẻ rồi!",
      stops: [
        { time: "Trên điện thoại", vi: "Nói mình ho dữ lắm.", a: "我咳得很厉害。", o: ["我很厉害得咳。","我咳很得厉害。"] },
        { time: "Ngoài cổng", vi: "Nói mình sẽ đi khám cùng bạn.", a: "我陪你去看病。", o: ["我去陪病看你。","我看病陪去你。"] },
        { time: "Quầy lấy số", vi: "Hỏi y tá xem điền thế này được chưa.", a: "您看看，这样可以吗？", o: ["您看看，可以这样了？","这样您看可以看吗？"] },
        { time: "Ghế chờ", vi: "Bạn cảm ơn mãi. Bảo bạn không cần khách sáo.", a: "你跟我有什么好客气的。", o: ["你跟我好客气什么的有。","有什么你跟我客气好的。"] },
        { time: "Phòng khám", vi: "Nói thỉnh thoảng mới ốm một lần.", a: "我偶尔才生一次病。", o: ["我生一次病偶尔才。","我才一次偶尔生病。"] },
        { time: "Ở nhà", vi: "Nói ngủ sớm để mai dậy sớm.", a: "早点儿睡，明天好早点儿起床。", o: ["早点儿睡，明天早点儿好起床。","好早点儿睡，明天早点儿起床。"] },
      ],
      all: "Hết sốt rồi. Cảm ơn bạn đã đi cùng!", some: "Mới hạ {n} nấc. Đi thêm một vòng cho hết sốt nhé.",
    },

    cando: [
      ["Nói mình khó chịu đến mức nào.", "我头疼得厉害。"],
      ["Bảo bạn không cần khách sáo.", "你跟我有什么好客气的。"],
      ["Kể việc hiếm khi xảy ra.", "我偶尔才生一次病。"],
      ["Nói làm gì để làm gì.", "早点儿睡，好早点儿起床。"],
      ["Kể các bước đi khám bệnh.", "先挂号，然后再去找医生。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Tôi ho dữ lắm.", a: "我咳得很厉害。", o: ["我咳很厉害得。","我厉害得很咳。"] },
      { id: "q2", l: 1, mode: "listen", say: "我陪你一起去，还能帮你翻译。", q: "Nghe. Lý Văn giúp việc gì?", a: "đi cùng và dịch", o: ["mua thuốc","gọi bác sĩ"] },
      { id: "q3", l: 1, mode: "order", q: "Bệnh của anh ấy không nghiêm trọng.", a: ["他的","病","不","严重。"] },
      { id: "q4", l: 1, mode: "mc", q: "快迟到了，___起床吧！", a: "赶快", o: ["厉害","翻译"] },
      { id: "q5", l: 1, mode: "tone", say: "翻译", q: "Nghe và chọn pinyin đúng.", a: "fānyì", o: ["fányì","fānyí"] },
      { id: "q6", l: 1, mode: "tf", q: "白家月来中国以后去过很多次医院。", a: "Sai", why: "她来中国后还没去过医院。" },
      { id: "q7", l: 1, mode: "mc", q: "有你___着，我就放心多了。", a: "陪", o: ["咳","严重"] },
      { id: "q8", l: 2, mode: "mc", q: "Bạn với mình có gì mà phải khách sáo.", a: "你跟我有什么好客气的。", o: ["你跟我有什么客气好的。","你跟我好有什么客气的。"] },
      { id: "q9", l: 2, mode: "listen", say: "您拿着病人的护照去挂号吧。", q: "Nghe. Cần cầm gì đi lấy số?", a: "hộ chiếu", o: ["điện thoại","tiền mặt"] },
      { id: "q10", l: 2, mode: "order", q: "Khám bệnh phải lấy số trước.", a: ["看病","要","先","挂号。"] },
      { id: "q11", l: 2, mode: "mc", q: "请写上你的家庭___。", a: "地址", o: ["大厅","护士"] },
      { id: "q12", l: 2, mode: "tone", say: "排队", q: "Nghe và chọn pinyin đúng.", a: "páiduì", o: ["pàiduì","páiduī"] },
      { id: "q13", l: 2, mode: "tf", q: "白家月自己去排队挂号。", a: "Sai", why: "李文去排队，她在大厅休息。" },
      { id: "q14", l: 2, mode: "mc", q: "表上的“法国”应该写在___后面。", a: "国籍", o: ["性别","年龄"] },
      { id: "q15", l: 3, mode: "mc", q: "Thỉnh thoảng tôi uống cà phê.", a: "我偶尔喝咖啡。", o: ["我喝咖啡偶尔。","偶尔我咖啡喝。"] },
      { id: "q16", l: 3, mode: "listen", say: "光吃药恐怕不够，打针会更有效。", q: "Nghe. Bác sĩ khuyên làm gì?", a: "tiêm", o: ["ngủ nhiều","chỉ uống thuốc"] },
      { id: "q17", l: 3, mode: "order", q: "Hãy uống thuốc đúng giờ.", a: ["请","按时","吃药。"] },
      { id: "q18", l: 3, mode: "mc", q: "跑完步，他出了一身___。", a: "汗", o: ["光","结果"] },
      { id: "q19", l: 3, mode: "tone", say: "体温", q: "Nghe và chọn pinyin đúng.", a: "tǐwēn", o: ["tìwēn","tǐwén"] },
      { id: "q20", l: 3, mode: "tf", q: "第二天，白家月觉得好多了。", a: "Đúng" },
      { id: "q21", l: 3, mode: "mc", q: "昨天太累了，今天十点才___。", a: "醒", o: ["降","低"] },
      { id: "q22", l: 4, mode: "mc", q: "Ngủ sớm đi để mai dậy sớm.", a: "早点儿睡，明天好早点儿起床。", o: ["早点儿睡，明天早点儿起床好。","好早点儿睡，明天早点儿起床。"] },
      { id: "q23", l: 4, mode: "listen", say: "国际部的医生一般会说英文，但是收费比较高。", q: "Nghe. Khoa quốc tế thế nào?", a: "thu phí khá cao", o: ["không ai nói tiếng Anh","miễn phí"] },
      { id: "q24", l: 4, mode: "order", q: "Hãy nói về tình hình của bạn.", a: ["请","说说","你的","情况。"] },
      { id: "q25", l: 4, mode: "mc", q: "学中文是一个长___，一步一步来。", a: "过程", o: ["收费","治疗"] },
      { id: "q26", l: 4, mode: "tone", say: "治疗", q: "Nghe và chọn pinyin đúng.", a: "zhìliáo", o: ["zhíliào","zhìliǎo"] },
      { id: "q27", l: 4, mode: "tf", q: "在中国看病，要先找医生，然后再挂号。", a: "Sai", why: "要先挂号，然后再去找医生。" },
      { id: "q28", l: 4, mode: "mc", q: "我们语言不___，只好用手机翻译。", a: "通", o: ["步","部"] },
    ],

    /* one day of a fever: time, temperature, sentence, Vietnamese */
    day6: [["早上", 39.5, "我一直咳嗽，咳得很厉害。", "Tôi ho suốt, ho dữ lắm."], ["中午", 39.1, "先去挂号，别着急。", "Đi lấy số trước, đừng sốt ruột."], ["下午", 38.6, "打了针，现在要按时吃药。", "Tiêm rồi, giờ phải uống thuốc đúng giờ."], ["晚上", 37.8, "睡觉时出了一身汗。", "Lúc ngủ ra mồ hôi khắp người."], ["第二天", 36.6, "体温降下来了，不那么难受了！", "Nhiệt độ hạ rồi, đỡ khó chịu rồi!"]],
    hurts: [["我的头很疼。", "我的头疼得厉害！", "Đầu tôi đau dữ lắm!"], ["这道菜很辣。", "这道菜辣得厉害！", "Món này cay dữ quá!"], ["外面在刮风。", "外面风刮得很厉害！", "Bên ngoài gió thổi dữ lắm!"]],
    often: [["我每天都喝水。", "Ngày nào cũng …", 28], ["我经常喝茶。", "Thường xuyên …", 14], ["我偶尔喝咖啡。", "Thỉnh thoảng …", 3]],
    steps: [["挂号", "Lấy số"], ["找医生", "Gặp bác sĩ"], ["做检查", "Làm xét nghiệm"], ["按时吃药", "Uống thuốc đúng giờ"]],
  };
  const U = window.PCA_UNIT;
  U.extraSay = [...U.day6.map((r) => r[2]), ...U.hurts.flatMap((r) => [r[0], r[1]]), ...U.often.map((r) => r[0]), ...U.steps.map((r) => r[0]), "你怎么了？", "我陪你去！", "别着急！", "按时吃药！", "一步一步来！", "早点儿好起来！"];
  const D = "#0b3d45", G = `stroke="${D}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
  /* the face: five states from fever to well again; css shows the right parts */
  U.face = () => `<svg class="fc" viewBox="0 0 400 400" aria-hidden="true"><path d="M44 230C20 90 110 30 200 30s180 60 156 200c-4 40-10 90-30 130H74c-20-40-26-90-30-130z" fill="#c98a3d" ${G}/><path d="M78 190c0-66 50-108 122-108s122 42 122 108c0 88-50 152-122 152S78 278 78 190z" fill="#ffe3d3" ${G}/><path d="M78 196c10-60 60-70 90-114 20 40 90 50 154 114 0-80-50-128-122-128S74 116 78 196z" fill="#e2a554" ${G}/><g class="ck"><circle cx="124" cy="232" r="28" fill="#e5304f"/><circle cx="276" cy="232" r="28" fill="#e5304f"/></g><g class="ey ey0" fill="none" ${G}><path d="M124 190l26 12-26 12M276 190l-26 12 26 12"/></g><g class="ey ey1" fill="none" ${G}><path d="M118 204q18 14 36 0M246 204q18 14 36 0"/></g><g class="ey ey2" fill="${D}"><ellipse cx="138" cy="204" rx="11" ry="15"/><ellipse cx="262" cy="204" rx="11" ry="15"/></g><path class="mo mo0" d="M170 278q8-16 16 0t16 0 16 0 14 0" fill="none" ${G}/><path class="mo mo1" d="M178 276h44" fill="none" ${G}/><path class="mo mo2" d="M156 258q44 52 88 0z" fill="#fff" ${G}/><g class="ic"><path d="M112 104c30-26 146-26 176 0 14 14 12 44-6 50-50 14-114 14-164 0-18-6-20-36-6-50z" fill="#bfeef0" ${G}/><path d="M150 112l18 14M196 104l10 20M238 112l12 18" ${G} stroke-width="4"/></g><g class="sw6" fill="#5cc8da" ${G} stroke-width="4"><path d="M92 128c12 16 12 28 0 28s-12-12 0-28zM312 150c12 16 12 28 0 28s-12-12 0-28zM68 200c12 16 12 28 0 28s-12-12 0-28z"/></g></svg>`;
  /* the thermometer lies on its side: 36 at the left, 40 at the right */
  U.tx = (t) => 150 + (t - 36) * 190;
  U.thermo = (t) => `<svg class="th" viewBox="0 0 1000 190" aria-hidden="true"><rect x="60" y="34" width="920" height="92" rx="46" fill="#fff" ${G}/><rect x="120" y="64" width="822" height="32" rx="16" fill="#ffe3e6"/>${Array.from({ length: 21 }, (_, i) => `<path d="M${150 + i * 38} 112v${i % 5 ? 10 : 20}" stroke="${D}" stroke-width="${i % 5 ? 3 : 6}" stroke-linecap="round"/>`).join("")}${[36, 37, 38, 39, 40].map((n) => `<text x="${U.tx(n)}" y="172" text-anchor="middle" font-size="34" font-family="Dosis" font-weight="700" fill="${D}">${n}</text>`).join("")}<rect class="hg" x="80" y="64" width="${U.tx(t) - 80}" height="32" rx="16" fill="#e5304f"/><circle cx="74" cy="80" r="58" fill="#e5304f" ${G}/><path d="M46 58q10-16 28-18" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/></svg>`;
})();
