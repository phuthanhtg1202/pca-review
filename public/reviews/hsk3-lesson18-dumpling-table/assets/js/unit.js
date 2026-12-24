/* HSK 3 Lesson 18, 我学会了包饺子. All content of the review page and the presentation. Source: 新HSK教程 3, pages 163–173. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk3-lesson18-dumpling-table", course: "HSK 3", lesson: "Bài 18",
      title: "我学会了包饺子", titlePy: "wǒ xué huì le bāo jiǎo zi", titleVi: "Tôi đã học được cách gói sủi cảo",
      hero: "我学会了包饺子！", line: "Chạm vào vỏ bánh để gói. Khoảng mấy cái rồi?",
      about: "七八天, 刚才 và 刚刚, 只要……就……, 从……起. Trang là bàn gói sủi cảo ngày Tết: chạm vào vỏ bánh, bánh gập lại rồi nằm vào xửng, câu tiếng Trung đếm khoảng mấy cái. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#cdbcf5", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "the family table on New Year's Eve, lavender cloth, white dough, a chili-red bowl", navigation: "a row of folded dumplings", signature: "tap the dough, it folds and lands in the steamer, and the count becomes 三四个, 五六个", fonts: ["Patrick Hand","LXGW WenKai GB","Andika"], palette: ["#cdbcf5","#2d1a52","#d8321f","#fffaf0","#dba765"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "坚": "jiān", "谢谢": "xiè xie", "课文": "kè wén", "心": "xīn", "你好": "nǐ hǎo", "你们": "nǐ men", "大家": "dà jiā", "学生": "xué shēng", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "马": "mǎ", "我": "wǒ", "放": "fàng", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "谢": "xiè", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "七": "qī", "一": "yī", "几": "jǐ", "请": "qǐng", "妈妈": "mā ma", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "两个": "liǎng gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "两": "liǎng", "三": "sān", "五": "wǔ", "六": "liù", "八": "bā", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "会": "huì", "新": "xīn", "真": "zhēn", "去": "qù", "怎么": "zěn me", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "机": "jī", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "电": "diàn", "前": "qián", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "那": "nà", "边": "biān", "售货员": "shòu huò yuán", "件": "jiàn", "一件": "yí jiàn", "分": "fēn", "这个": "zhè ge", "水": "shuǐ", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "还": "hái", "忙": "máng", "和": "hé", "呢": "ne", "做": "zuò", "电话": "diàn huà", "他们": "tā men", "坐": "zuò", "里": "li", "后": "hòu", "上": "shàng", "桌子上": "zhuō zi shang", "桌子": "zhuō zi", "到": "dào", "桌": "zhuō", "学习": "xué xí", "朋友们": "péng you men", "电视": "diàn shì", "友": "yǒu", "朋": "péng", "时候": "shí hou", "什么时候": "shén me shí hou", "车": "chē", "大学": "dà xué", "医": "yī", "睡": "shuì", "那里": "nà lǐ", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "不想": "bù xiǎng", "学生们": "xué shēng men", "觉": "jiào", "开": "kāi", "高": "gāo", "日": "rì", "班": "bān", "下": "xià", "外": "wài", "下雨": "xià yǔ", "雨": "yǔ", "了": "le", "觉得": "jué de", "来": "lái", "回": "huí", "回家": "huí jiā", "喝": "hē", "高兴": "gāo xìng", "可": "kě", "以": "yǐ", "打": "dǎ", "四": "sì", "月": "yuè", "问题": "wèn tí", "服务员": "fú wù yuán", "给": "gěi", "茶": "chá", "饺子": "jiǎo zi", "中国": "Zhōng guó", "国": "guó", "很忙": "hěn máng", "年": "nián", "都": "dōu", "话": "huà", "听": "tīng", "早": "zǎo", "明年": "míng nián", "晚": "wǎn", "很多": "hěn duō", "同学们": "tóng xué men", "九": "jiǔ", "今年": "jīn nián", "北京": "Běi jīng", "小时": "xiǎo shí", "家人": "jiā rén", "时间": "shí jiān", "机场": "jī chǎng", "住": "zhù", "出去": "chū qù", "晚上": "wǎn shang", "北": "běi", "京": "jīng", "时": "shí", "认识": "rèn shi", "完": "wán", "照片": "zhào piàn", "谁": "shéi", "出租车": "chū zū chē", "一起": "yì qǐ", "现在": "xiàn zài", "分钟": "fēn zhōng", "事": "shì", "家里": "jiā li", "钟": "zhōng", "只": "zhī", "第": "dì", "第一": "dì yī", "游": "yóu", "间": "jiān", "思": "si", "就": "jiù", "次": "cì", "旅游": "lǚ yóu", "有时": "yǒu shí", "懂": "dǒng", "意思": "yì si", "是谁": "shì shéi", "过": "guò", "教": "jiào", "啊": "a", "走": "zǒu", "样": "yàng", "回来": "huí lái", "自己": "zì jǐ", "拿": "ná", "看过": "kàn guo", "更": "gèng", "面": "miàn", "礼": "lǐ", "快": "kuài", "礼物": "lǐ wù", "准备": "zhǔn bèi", "刘爷爷": "Liú yé ye", "得": "de", "题": "tí", "就要": "jiù yào", "这次": "zhè cì", "准备好": "zhǔn bèi hǎo", "还没": "hái méi", "开始": "kāi shǐ", "学会": "xué huì", "身": "shēn", "教室": "jiào shì", "别": "bié", "吃完": "chī wán", "跟": "gēn", "步": "bù", "从": "cóng", "跑": "pǎo", "跑步": "pǎo bù", "几个": "jǐ gè", "离": "lí", "上海": "Shàng hǎi", "着": "zhe", "身体": "shēn tǐ", "最": "zuì", "几天": "jǐ tiān", "很快": "hěn kuài", "儿": "ér", "出": "chū", "每": "měi", "每天": "měi tiān", "红": "hóng", "乐": "lè", "外面": "wài miàn", "一次": "yí cì", "快乐": "kuài lè", "累": "lèi", "因为": "yīn wèi", "新年": "xīn nián", "我们班": "wǒ men bān", "过得": "guò de", "这一年": "zhè yì nián", "小李": "Xiǎo Lǐ", "起来": "qǐ lái", "包": "bāo", "几年": "jǐ nián", "像": "xiàng", "张": "zhāng", "出国": "chū guó", "高中": "gāo zhōng", "好像": "hǎo xiàng", "那次": "nà cì", "以后": "yǐ hòu", "一年": "yì nián", "的时候": "de shí hou", "外国": "wài guó", "客气": "kè qi", "发": "fā", "照": "zhào", "子": "zi", "早就": "zǎo jiù", "行李": "xíng li", "重要": "zhòng yào", "努": "nǔ", "还有": "hái yǒu", "兴趣": "xìng qù", "特别": "tè bié", "先": "xiān", "终于": "zhōng yú", "拍照": "pāi zhào", "游戏": "yóu xì", "什": "shén", "么": "me", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "我的": "wǒ de", "你的": "nǐ de", "兴": "xìng", "习惯": "xí guàn", "成": "chéng", "认": "rèn", "识": "shi", "到了": "dào le", "片": "piàn", "有时间": "yǒu shí jiān", "故事": "gù shi", "别想": "bié xiǎng", "还给": "huán gěi", "最高": "zuì gāo", "作业": "zuò yè", "遍": "biàn", "讲": "jiǎng", "一般": "yì bān", "努力": "nǔ lì", "市": "shì", "假": "jià", "行": "xíng", "才": "cái", "自": "zì", "海": "hǎi", "决": "jué", "准": "zhǔn", "十二": "shí èr", "现": "xiàn", "几点": "jǐ diǎn", "喜": "xǐ", "欢": "huān", "期": "qī", "一边": "yì biān", "为": "wèi", "室": "shì", "别人": "bié rén", "同事": "tóng shì", "城市": "chéng shì", "离开": "lí kāi", "机会": "jī huì", "春": "chūn", "在家": "zài jiā", "体": "tǐ", "十分钟": "shí fēn zhōng", "变成了": "biàn chéng le", "刚才": "gāng cái", "变": "biàn", "变成": "biàn chéng", "开心": "kāi xīn", "今晚": "jīn wǎn", "盘子": "pán zi", "直到": "zhí dào", "文化": "wén huà", "然": "rán", "信": "xìn", "视": "shì", "马上": "mǎ shàng", "相": "xiàng", "只有": "zhǐ yǒu", "目": "mù", "十二点": "shí èr diǎn", "然后": "rán hòu", "最后": "zuì hòu", "视频": "shì pín", "久": "jiǔ", "可是": "kě shì", "同意": "tóng yì", "八个": "bā gè", "五个": "wǔ gè", "身上": "shēn shang", "是啊": "shì a", "三个": "sān gè", "全": "quán", "意": "yì", "留": "liú", "锻炼": "duàn liàn", "件事": "jiàn shì", "早睡": "zǎo shuì", "留学": "liú xué", "几分钟": "jǐ fēn zhōng", "三十分钟": "sān shí fēn zhōng", "迟到": "chí dào", "两个月": "liǎng gè yuè", "喝什么": "hē shén me",
      "学会了": "xué huì le", "父母": "fù mǔ", "更好": "gèng hǎo", "一瓶": "yì píng", "到家": "dào jiā", "好朋友": "hǎo péng you", "打来": "dǎ lái", "对别人好": "duì bié rén hǎo", "不下雨": "bú xià yǔ", "一件事": "yí jiàn shì", "这几年": "zhè jǐ nián", "八点": "bā diǎn", "那天": "nà tiān", "喝茶": "hē chá", "一家": "yì jiā", "得更好": "de gèng hǎo", "得很快": "de hěn kuài", "作业了": "zuò yè le", "过年好": "guò nián hǎo", "过年": "guò nián", "第一次": "dì yī cì", "外国朋友": "wài guó péng you", "晚会": "wǎn huì", "联欢晚会": "lián huān wǎn huì", "听起来": "tīng qǐ lai", "七八天": "qī bā tiān", "七八个": "qī bā gè", "五六个": "wǔ liù gè", "三四个": "sān sì gè", "两三个": "liǎng sān gè", "四五个": "sì wǔ gè", "六七个": "liù qī gè", "八九个": "bā jiǔ gè", "两三天": "liǎng sān tiān", "三四天": "sān sì tiān", "三四年前": "sān sì nián qián", "三四年": "sān sì nián", "二三十": "èr sān shí", "几天假": "jǐ tiān jià", "放假": "fàng jià", "一直": "yì zhí", "太客气": "tài kè qi", "小文": "Xiǎo wén", "说起": "shuō qǐ", "想起": "xiǎng qǐ", "收下": "shōu xià", "做客": "zuò kè", "包好": "bāo hǎo", "看会儿": "kàn huì r", "坐着": "zuò zhe", "全家": "quán jiā", "出国前": "chū guó qián", "不习惯": "bù xí guàn", "不久前": "bù jiǔ qián", "一样": "yí yàng", "一定": "yí dìng", "一个": "yí gè", "学医": "xué yī", "高三": "gāo sān", "从那时起": "cóng nà shí qǐ", "那时": "nà shí", "成绩": "chéng jì", "得到": "dé dào", "他身上": "tā shēn shang", "相信": "xiāng xìn", "发展得": "fā zhǎn de", "家月": "Jiā yuè", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "这么": "zhè me", "决定": "jué dìng", "好起来": "hǎo qǐ lai", "从今天起": "cóng jīn tiān qǐ", "饮料": "yǐn liào", "吃完了": "chī wán le", "一遍": "yí biàn", "照的": "zhào de", "上个月": "shàng gè yuè", "小时候": "xiǎo shí hou", "大人": "dà rén", "红包": "hóng bāo", "不见": "bú jiàn", "盘子里": "pán zi li", "教室里": "jiào shì li", "有意思": "yǒu yì si", "睡觉": "shuì jiào", "不觉得": "bù jué de", "怎样": "zěn yàng", "过节": "guò jié", "节": "jié", "节日": "jié rì", "联欢": "lián huān", "大概": "dà gài", "春节": "Chūn jié", "阿姨": "ā yí", "叔叔": "shū shu", "收": "shōu", "总": "zǒng", "起": "qǐ", "见面": "jiàn miàn", "矿泉水": "kuàng quán shuǐ", "刚刚": "gāng gāng", "出发": "chū fā", "不久": "bù jiǔ", "发生": "fā shēng", "刚": "gāng", "只要": "zhǐ yào", "学期": "xué qī", "毕业": "bì yè", "出生": "chū shēng", "过去": "guò qù", "懂得": "dǒng de", "坚持": "jiān chí", "完成": "wán chéng", "目标": "mù biāo", "发展": "fā zhǎn",
    },

    cast: {
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
      auntzhang: { zh: "张阿姨", vi: "Cô Trương", image: "../_cast/assets/img/face-auntzhang.webp", voice: "zh-CN-XiaoyiNeural" },
      uncleli: { zh: "李叔叔", vi: "Chú Lý", image: "../_cast/assets/img/face-uncleli.webp", voice: "zh-CN-YunjianNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "你们怎样过节？", tone: "nǐ men zěn yàng guò jié", title: "Về nhà ăn Tết", say: "我要在中国过年，真开心。", map: "你们怎样过节？", app: "Trên máy bay",
        place: "Trên máy bay, Bạch Gia Nguyệt và Lý Văn trò chuyện.", image: img("scene-1"), book: "Sách trang 164 và 165",
        dialogue: [
          ["jiayue", "我要在中国过年，真开心。", "Mình sắp được ăn Tết ở Trung Quốc, vui quá."],
          ["liwen", "第一次请外国朋友来家里过春节，我也很高兴。", "Lần đầu mời bạn nước ngoài về nhà ăn Tết, mình cũng rất vui."],
          ["jiayue", "你们怎样过节？", "Nhà bạn ăn Tết thế nào?"],
          ["liwen", "春节是中国最重要的节日，我们一般会回家，跟家人一起过。", "Tết là ngày lễ quan trọng nhất ở Trung Quốc, bọn mình thường về nhà, đón Tết cùng gia đình."],
          ["jiayue", "那你跟家人会一起做什么？", "Thế bạn làm gì cùng gia đình?"],
          ["liwen", "我们家会一边包饺子，一边看春节联欢晚会，一直到十二点以后才睡觉。", "Nhà mình vừa gói sủi cảo vừa xem chương trình Gala đón Tết, mãi sau mười hai giờ mới ngủ."],
          ["jiayue", "听起来很有意思。春节放几天假？", "Nghe thú vị thật. Tết được nghỉ mấy ngày?"],
          ["liwen", "大概七八天。", "Khoảng bảy tám ngày."],
        ],
        words: [
          { zh: "怎样", py: "zěnyàng", pos: "đại từ", vi: "như thế nào", en: "how", hv: "chẩm dạng", image: img("w-zenyang"), ex: [["你怎样去机场？", "Bạn đi ra sân bay thế nào?"]] },
          { zh: "过节", py: "guòjié", pos: "động từ", vi: "ăn mừng ngày lễ", en: "celebrate a festival", hv: "quá tiết", image: img("w-guojie"), ex: [["我回家过节。", "Tôi về nhà ăn lễ."]] },
          { zh: "节", py: "jié", pos: "danh từ", vi: "ngày lễ, tết", en: "festival", hv: "tiết", image: img("w-jie"), ex: [["今天是什么节？", "Hôm nay là ngày lễ gì?"]] },
          { zh: "节日", py: "jiérì", pos: "danh từ", vi: "ngày lễ", en: "festival; holiday", hv: "tiết nhật", image: img("w-jieri"), ex: [["这是最重要的节日。", "Đây là ngày lễ quan trọng nhất."]] },
          { zh: "联欢", py: "liánhuān", pos: "động từ", vi: "liên hoan", en: "have a get-together", hv: "liên hoan", image: img("w-lianhuan"), ex: [["我们班今晚联欢。", "Tối nay lớp tôi liên hoan."]] },
          { zh: "大概", py: "dàgài", pos: "phó từ", vi: "khoảng, chắc là", en: "probably; about", hv: "đại khái", image: img("w-dagai"), ex: [["大概有五六个人。", "Có khoảng năm sáu người."]] },
          { zh: "春节", py: "Chūnjié", pos: "tên riêng", vi: "Tết Nguyên đán", en: "Chinese New Year", hv: "Xuân tiết", image: img("w-chunjie"), ex: [["春节快乐！", "Chúc mừng năm mới!"]] },
        ],
        grammar: [
          { title: "七八天: khoảng bảy tám", formula: ["hai số đứng cạnh nhau", "lượng từ", "danh từ"], image: img("scene-1"),
            vi: "Đọc liền hai số gần nhau là nói số ước chừng.",
            arrows: [
              { from: "七天？八天？", to: "七八天", why: "Khoảng bảy tám ngày." },
              { from: "五个？六个？", to: "五六个学生", why: "Khoảng năm sáu học sinh." },
              { from: "七天八天", to: "七八天", why: "Lượng từ chỉ nói một lần, sau số thứ hai.", fix: true },
            ],
            ex: [["春节大概放七八天假。", "Tết nghỉ khoảng bảy tám ngày."]],
            build: [["教室里", "trong lớp học"], ["来了", "có … đến"], ["五六个", "năm sáu"], ["学生。", "học sinh"]], buildVi: "Trong lớp có năm sáu học sinh đến.",
          },
        ],
        strokes: ["春", "节"],
      },
      {
        id: "2", time: "课文 2", zh: "我跟你们一起包吧", tone: "wǒ gēn nǐ men yì qǐ bāo ba", title: "Đến nhà chúc Tết", say: "我刚刚看视频学会了包饺子，我跟你们一起包吧。", map: "我跟你们一起包吧", app: "Nhà Lý Văn",
        place: "Ở nhà Lý Văn, Bạch Gia Nguyệt chúc Tết bố mẹ Lý Văn.", image: img("scene-2"), book: "Sách trang 165 đến 167",
        dialogue: [
          ["jiayue", "张阿姨，李叔叔。过年好！这是我准备的礼物，请收下。", "Cô Trương, chú Lý. Chúc mừng năm mới ạ! Đây là món quà cháu chuẩn bị, mong cô chú nhận cho."],
          ["uncleli", "谢谢家月，你太客气了！", "Cảm ơn Gia Nguyệt, cháu khách sáo quá!"],
          ["auntzhang", "总听小文说起你，今天终于有机会见面了。", "Cứ nghe Tiểu Văn nhắc đến cháu suốt, hôm nay cuối cùng cũng được gặp."],
          ["jiayue", "谢谢您和叔叔请我来家里做客。", "Cảm ơn cô và chú đã mời cháu đến nhà chơi."],
          ["uncleli", "桌子上有饮料，还有矿泉水，你想喝什么就自己拿。", "Trên bàn có nước ngọt, có cả nước khoáng, cháu muốn uống gì cứ tự lấy nhé."],
          ["auntzhang", "你先坐着看会儿电视，饺子很快就包好了。", "Cháu cứ ngồi xem ti vi một lát, sủi cảo sắp gói xong rồi."],
          ["jiayue", "我刚刚看视频学会了包饺子，我跟你们一起包吧。", "Cháu vừa xem video học được cách gói sủi cảo, để cháu gói cùng cô chú nhé."],
        ],
        words: [
          { zh: "阿姨", py: "āyí", pos: "danh từ", vi: "cô, dì", en: "aunt", hv: "a di", image: img("w-ayi"), ex: [["张阿姨，您好！", "Chào cô Trương ạ!"]] },
          { zh: "叔叔", py: "shūshu", pos: "danh từ", vi: "chú", en: "uncle", hv: "thúc thúc", image: img("w-shushu"), ex: [["叔叔在喝茶。", "Chú đang uống trà."]] },
          { zh: "收", py: "shōu", pos: "động từ", vi: "nhận", en: "accept; receive", hv: "thu", image: img("w-shou"), ex: [["请收下我的礼物。", "Xin hãy nhận quà của tôi."]] },
          { zh: "总", py: "zǒng", pos: "phó từ", vi: "luôn, cứ … suốt", en: "always", hv: "tổng", image: img("w-zong"), ex: [["他总迟到。", "Cậu ấy cứ đi muộn suốt."]] },
          { zh: "起", py: "qǐ", pos: "động từ", vi: "(nhắc, nhớ) đến", en: "(verb) … up; about", hv: "khởi", image: img("w-qi"), ex: [["他总说起你。", "Cậu ấy cứ nhắc đến bạn suốt."]] },
          { zh: "见面", py: "jiànmiàn", pos: "động từ", vi: "gặp mặt", en: "meet", hv: "kiến diện", image: img("w-jianmian"), ex: [["我们几点见面？", "Mấy giờ mình gặp nhau?"]] },
          { zh: "矿泉水", py: "kuàngquánshuǐ", pos: "danh từ", vi: "nước khoáng", en: "mineral water", hv: "khoáng tuyền thuỷ", image: img("w-kuangquanshui"), ex: [["我要一瓶矿泉水。", "Cho tôi một chai nước khoáng."]] },
          { zh: "刚刚", py: "gānggāng", pos: "phó từ", vi: "vừa mới", en: "just now", hv: "cương cương", image: img("w-ganggang"), ex: [["我刚刚到家。", "Tôi vừa mới về đến nhà."]] },
        ],
        grammar: [
          { title: "刚才 và 刚刚: lúc nãy, vừa mới", formula: ["刚才 = lúc nãy, cách đây vài phút", "刚刚 = vừa mới, với người nói là gần"], image: img("w-ganggang"),
            vi: "刚才 đứng đầu câu được, còn đi với 的. 刚刚 chỉ đứng sau người, trước động từ.",
            arrows: [
              { from: "谁打来的电话？几分钟前。", to: "刚才的电话是妈妈打来的。", why: "Cuộc gọi lúc nãy." },
              { from: "他来北京两个月了。", to: "他刚刚来北京两个月。", why: "Hai tháng vẫn là mới." },
              { from: "刚刚的电话是谁打来的？", to: "刚才的电话是谁打来的？", why: "Trước 的 dùng 刚才.", fix: true },
            ],
            ex: [["我刚才看过一遍，不想再看了。", "Lúc nãy tôi xem một lượt rồi, không muốn xem nữa."]],
          },
        ],
        strokes: ["收", "面"],
      },
      {
        id: "3", time: "课文 3", zh: "时间过得真快", tone: "shí jiān guò de zhēn kuài", title: "Tấm ảnh ở sân bay", say: "只要几天不跟他视频，就很想他。", map: "时间过得真快", app: "Ghế sofa",
        place: "Ở nhà Lý Văn, mẹ Lý Văn và Bạch Gia Nguyệt trò chuyện.", image: img("scene-3"), book: "Sách trang 167 đến 169",
        dialogue: [
          ["jiayue", "这张照片是李文出国前照的吗？", "Tấm ảnh này chụp trước khi Lý Văn ra nước ngoài ạ?"],
          ["auntzhang", "对，这是他从北京出发时，我们全家在机场照的。", "Đúng rồi, đây là lúc nó xuất phát từ Bắc Kinh, cả nhà cô chụp ở sân bay."],
          ["jiayue", "那是三四年前吧？", "Đó là ba bốn năm trước phải không ạ?"],
          ["auntzhang", "是啊，时间过得真快，好像是不久前发生的一样。", "Ừ, thời gian trôi nhanh thật, cứ như chuyện mới xảy ra không lâu."],
          ["jiayue", "您一定特别想李文吧？", "Chắc cô nhớ Lý Văn lắm nhỉ?"],
          ["auntzhang", "他刚离开家时，我很不习惯，只要几天不跟他视频，就很想他。", "Lúc nó mới xa nhà, cô không quen chút nào, chỉ cần mấy ngày không gọi video là nhớ nó lắm."],
          ["jiayue", "还有最后一个学期就要毕业了，他很快就会回来了。", "Còn một học kỳ cuối là tốt nghiệp rồi, cậu ấy sẽ về sớm thôi ạ."],
        ],
        words: [
          { zh: "出发", py: "chūfā", pos: "động từ", vi: "xuất phát", en: "depart", hv: "xuất phát", image: img("w-chufa"), ex: [["我们八点出发。", "Tám giờ chúng ta xuất phát."]] },
          { zh: "不久", py: "bùjiǔ", pos: "tính từ", vi: "không lâu", en: "soon; not long", hv: "bất cửu", image: img("w-bujiu"), ex: [["他不久就会回来。", "Không lâu nữa cậu ấy sẽ về."]] },
          { zh: "发生", py: "fāshēng", pos: "động từ", vi: "xảy ra", en: "happen", hv: "phát sinh", image: img("w-fasheng"), ex: [["发生什么事了？", "Xảy ra chuyện gì thế?"]] },
          { zh: "刚", py: "gāng", pos: "phó từ", vi: "vừa, mới", en: "just", hv: "cương", image: img("w-gang"), ex: [["他刚走。", "Anh ấy vừa đi."]] },
          { zh: "只要", py: "zhǐyào", pos: "liên từ", vi: "chỉ cần", en: "as long as", hv: "chỉ yếu", image: img("w-zhiyao"), ex: [["只要你来，我就高兴。", "Chỉ cần bạn đến là tôi vui."]] },
          { zh: "学期", py: "xuéqī", pos: "danh từ", vi: "học kỳ", en: "semester", hv: "học kỳ", image: img("w-xueqi"), ex: [["这个学期很忙。", "Học kỳ này rất bận."]] },
          { zh: "毕业", py: "bìyè", pos: "động từ", vi: "tốt nghiệp", en: "graduate", hv: "tất nghiệp", image: img("w-biye"), ex: [["他明年毕业。", "Sang năm cậu ấy tốt nghiệp."]] },
        ],
        grammar: [
          { title: "只要……，就……: chỉ cần … là …", formula: ["只要 + điều kiện", "người", "就 + kết quả"], image: img("w-zhiyao"),
            vi: "Có điều kiện đó là đủ. Khác 只有……才……: phải có nó mới được.",
            arrows: [
              { from: "你同意。我们决定。", to: "只要你同意，我们就这么决定了。", why: "Bạn gật đầu là xong." },
              { from: "几天不视频。我很想他。", to: "我只要几天不跟他视频，就很想他。", why: "Cùng một người." },
              { from: "只要你同意，就我们决定了。", to: "只要你同意，我们就决定了。", why: "Người đứng trước 就.", fix: true },
            ],
            ex: [["只要你坚持每天早睡，身体就一定会好起来。", "Chỉ cần bạn kiên trì ngủ sớm mỗi ngày, sức khoẻ nhất định sẽ tốt lên."]],
          },
        ],
        chain: { frame: "只要___，我就高兴。", vi: "Chỉ cần gì là vui?", title: "Chỉ cần … là tôi vui.", items: [["你来", "Chỉ cần bạn đến là tôi vui."], ["有饺子", "Chỉ cần có sủi cảo là tôi vui."], ["不下雨", "Chỉ cần không mưa là tôi vui."]] },
        strokes: ["发", "业"],
      },
      {
        id: "4", time: "课文 4", zh: "从那时起", tone: "cóng nà shí qǐ", title: "Điều học được từ Lý Văn", say: "只要一直坚持，就能完成自己的目标。", map: "从那时起", app: "Nhật ký",
        place: "Ở nhà, Bạch Gia Nguyệt viết nhật ký.", image: img("scene-4"), book: "Sách trang 169 đến 171", letter: "nhật ký của Bạch Gia Nguyệt",
        dialogue: [
          ["jiayue", "这次来中国，我最高兴的是认识了李文的父母。他们给我看了李文出生时的照片，还给我讲了很多他过去的故事。", "Lần này đến Trung Quốc, tôi vui nhất là được quen bố mẹ Lý Văn. Họ cho tôi xem ảnh lúc Lý Văn mới sinh, còn kể tôi nghe nhiều chuyện ngày trước của cậu ấy."],
          ["jiayue", "李文高中的时候想学医，从那时起就努力学习。高三的时候，因为成绩特别好，他得到了出国留学的机会。", "Hồi cấp ba Lý Văn muốn học y, từ lúc đó cậu ấy đã cố gắng học. Năm lớp mười hai, vì thành tích rất tốt, cậu ấy có cơ hội đi du học."],
          ["jiayue", "在他身上，我懂得了，只要一直坚持，就能完成自己的目标。我相信，他以后一定会发展得更好。", "Ở cậu ấy, tôi hiểu ra rằng chỉ cần kiên trì đến cùng là hoàn thành được mục tiêu của mình. Tôi tin sau này cậu ấy nhất định sẽ phát triển tốt hơn nữa."],
        ],
        words: [
          { zh: "出生", py: "chūshēng", pos: "động từ", vi: "ra đời, sinh ra", en: "be born", hv: "xuất sinh", image: img("w-chusheng"), ex: [["他在上海出生。", "Anh ấy sinh ra ở Thượng Hải."]] },
          { zh: "过去", py: "guòqù", pos: "danh từ", vi: "quá khứ, ngày trước", en: "the past", hv: "quá khứ", image: img("w-guoqu"), ex: [["我们说说过去的事吧。", "Mình kể chuyện ngày trước đi."]] },
          { zh: "懂得", py: "dǒngde", pos: "động từ", vi: "hiểu, hiểu ra", en: "understand", hv: "đổng đắc", image: img("w-dongde"), ex: [["我懂得了一件事。", "Tôi hiểu ra một điều."]] },
          { zh: "坚持", py: "jiānchí", pos: "động từ", vi: "kiên trì", en: "persevere", hv: "kiên trì", image: img("w-jianchi"), ex: [["他坚持每天跑步。", "Cậu ấy kiên trì chạy bộ mỗi ngày."]] },
          { zh: "完成", py: "wánchéng", pos: "động từ", vi: "hoàn thành", en: "complete", hv: "hoàn thành", image: img("w-wancheng"), ex: [["我完成作业了。", "Tôi làm xong bài tập rồi."]] },
          { zh: "目标", py: "mùbiāo", pos: "danh từ", vi: "mục tiêu", en: "goal", hv: "mục tiêu", image: img("w-mubiao"), ex: [["你的目标是什么？", "Mục tiêu của bạn là gì?"]] },
          { zh: "发展", py: "fāzhǎn", pos: "động từ", vi: "phát triển", en: "develop", hv: "phát triển", image: img("w-fazhan"), ex: [["这个城市发展得很快。", "Thành phố này phát triển rất nhanh."]] },
        ],
        grammar: [
          { title: "从……起: kể từ …", formula: ["从 + thời điểm + 起", "就 + việc bắt đầu từ đó"], image: img("scene-4"),
            vi: "Nghĩa như 从……开始, thường đứng đầu câu.",
            arrows: [
              { from: "那天我们变成了好朋友。", to: "从那天起，我们就变成了好朋友。", why: "Kể từ hôm đó." },
              { from: "我现在每天锻炼。", to: "从今天起，我每天锻炼。", why: "Bắt đầu hôm nay." },
              { from: "起那天，我们是好朋友。", to: "从那天起，我们是好朋友。", why: "Phải có cả 从 và 起.", fix: true },
            ],
            ex: [["从那次旅游起，我对中国文化更有兴趣了。", "Kể từ chuyến du lịch đó, tôi càng thích văn hoá Trung Quốc hơn."]],
          },
        ],
        fill: [
          ["从上个月___，妈妈就开始为春节做准备了。", "起", "Từ tháng trước mẹ đã bắt đầu chuẩn bị cho Tết."],
          ["这是我给您和叔叔准备的小礼物，请您___下。", "收", "Đây là món quà nhỏ cháu chuẩn bị cho cô và chú, mong cô nhận cho."],
          ["这一年___了很多开心的事。", "发生", "Năm nay xảy ra nhiều chuyện vui."],
          ["我回家住___三四天，然后出去旅游。", "大概", "Tôi về nhà ở khoảng ba bốn ngày, sau đó đi du lịch."],
          ["新年就要到了，可是今年的目标还没___呢。", "完成", "Sắp sang năm mới rồi mà mục tiêu năm nay vẫn chưa hoàn thành."],
        ],
        look: [
          { image: img("look-1"), zh: "马上就要过春节了，你___过节？", a: "怎样", vi: "Sắp Tết rồi, bạn ăn Tết thế nào?" },
          { image: img("look-2"), zh: "行李都准备好了，我们什么时候___？", a: "出发", vi: "Hành lý chuẩn bị xong rồi, khi nào mình xuất phát?" },
          { image: img("look-3"), zh: "那里这几年___得很快。", a: "发展", vi: "Mấy năm nay ở đó phát triển rất nhanh." },
          { image: img("look-4"), zh: "只要有时间，我就跟朋友们___。", a: "见面", vi: "Chỉ cần có thời gian là tôi gặp bạn bè." },
        ],
        pairTitle: "Hẹn nhau ăn Tết",
        pair: [["春节你怎样过？", "Tết bạn đón thế nào?"], ["跟家人一起包饺子，看晚会。你呢？", "Gói sủi cảo, xem ca nhạc cùng gia đình. Còn bạn?"], ["我大概在家住三四天。只要你有时间，我们就见面吧！", "Mình ở nhà khoảng ba bốn ngày. Chỉ cần bạn rảnh là mình gặp nhau nhé!"], ["好！过年好！", "Được! Chúc mừng năm mới!"]],
        strokes: ["坚", "成"],
      },
    ],

    walk: {
      intro: "Cả nhà đợi bạn ăn Tết. Mỗi câu đúng là một chiếc bánh vào xửng.", got: "Gói đẹp lắm!",
      stops: [
        { time: "Trên máy bay", vi: "Nói Tết nghỉ khoảng bảy tám ngày.", a: "春节放七八天假。", o: ["春节放七天八天假。","春节放假七八。"] },
        { time: "Trước cửa", vi: "Chúc Tết và mời cô nhận quà.", a: "过年好！请收下礼物。", o: ["过年好！请下收礼物。","好过年！礼物收请下。"] },
        { time: "Phòng khách", vi: "Hỏi về cuộc gọi lúc nãy.", a: "刚才的电话是谁打来的？", o: ["刚刚的电话是谁打来的？","电话刚才的是谁打来？"] },
        { time: "Trong bếp", vi: "Nói mình vừa học được cách gói.", a: "我刚刚学会了包饺子。", o: ["刚刚的我学会包饺子。","我学会了刚刚包饺子。"] },
        { time: "Ghế sofa", vi: "Nói chỉ cần bạn đến là mình vui.", a: "只要你来，我就高兴。", o: ["只要你来，就我高兴。","就你来，我只要高兴。"] },
        { time: "Đêm giao thừa", vi: "Nói từ hôm nay sẽ tập mỗi ngày.", a: "从今天起，我每天锻炼。", o: ["起今天，我每天锻炼。","今天从起，我每天锻炼。"] },
      ],
      all: "Đủ sáu chiếc! Bánh chín rồi, mời cả nhà!", some: "Mới gói được {n} chiếc. Làm thêm một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Nói số ước chừng.", "大概七八天。"],
      ["Chúc Tết và tặng quà.", "过年好！请收下。"],
      ["Nói việc vừa xong.", "我刚刚学会了包饺子。"],
      ["Nói chỉ cần gì là đủ.", "只要坚持，就能完成。"],
      ["Nói kể từ khi nào.", "从那天起，我们是好朋友。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Tết nghỉ khoảng bảy tám ngày.", a: "春节放七八天假。", o: ["春节放七天八天假。","春节放假七八。"] },
      { id: "q2", l: 1, mode: "listen", say: "我们一般会回家，跟家人一起过。", q: "Nghe. Bạn ấy đón Tết với ai?", a: "gia đình", o: ["bạn học","một mình"] },
      { id: "q3", l: 1, mode: "order", q: "Trong lớp có năm sáu học sinh đến.", a: ["教室里","来了","五六个","学生。"] },
      { id: "q4", l: 1, mode: "mc", q: "春节是中国最重要的___。", a: "节日", o: ["学期","目标"] },
      { id: "q5", l: 1, mode: "tone", say: "大概", q: "Nghe và chọn pinyin đúng.", a: "dàgài", o: ["dāgài","dàgǎi"] },
      { id: "q6", l: 1, mode: "tf", q: "李文一家春节晚上很早就睡觉。", a: "Sai", why: "他们十二点以后才睡觉。" },
      { id: "q7", l: 1, mode: "mc", q: "你___去机场？坐出租车吗？", a: "怎样", o: ["大概","刚"] },
      { id: "q8", l: 2, mode: "mc", q: "Cuộc gọi lúc nãy là của mẹ.", a: "刚才的电话是妈妈打来的。", o: ["刚刚的电话是妈妈打来的。","电话刚的是妈妈打来的。"] },
      { id: "q9", l: 2, mode: "listen", say: "桌子上有矿泉水，你自己拿。", q: "Nghe. Trên bàn có gì?", a: "nước khoáng", o: ["trà","sủi cảo"] },
      { id: "q10", l: 2, mode: "order", q: "Tôi vừa mới học được cách gói sủi cảo.", a: ["我","刚刚","学会了","包饺子。"] },
      { id: "q11", l: 2, mode: "mc", q: "这是给您的礼物，请___下。", a: "收", o: ["总","起"] },
      { id: "q12", l: 2, mode: "tone", say: "见面", q: "Nghe và chọn pinyin đúng.", a: "jiànmiàn", o: ["jiānmiàn","jiànmián"] },
      { id: "q13", l: 2, mode: "tf", q: "白家月给李文的父母准备了礼物。", a: "Đúng" },
      { id: "q14", l: 2, mode: "mc", q: "他总说___你。", a: "起", o: ["收","刚"] },
      { id: "q15", l: 3, mode: "mc", q: "Chỉ cần bạn đồng ý, chúng ta quyết định vậy nhé.", a: "只要你同意，我们就这么决定了。", o: ["只要你同意，就我们这么决定了。","你就同意，只要我们决定了。"] },
      { id: "q16", l: 3, mode: "listen", say: "他从北京出发时，我们全家在机场照的。", q: "Nghe. Ảnh chụp ở đâu?", a: "sân bay", o: ["nhà","trường học"] },
      { id: "q17", l: 3, mode: "order", q: "Chỉ cần bạn đến là tôi vui.", a: ["只要","你来，","我","就高兴。"] },
      { id: "q18", l: 3, mode: "mc", q: "他明年大学___。", a: "毕业", o: ["发生","不久"] },
      { id: "q19", l: 3, mode: "tone", say: "出发", q: "Nghe và chọn pinyin đúng.", a: "chūfā", o: ["chúfā","chūfá"] },
      { id: "q20", l: 3, mode: "tf", q: "李文还有一个学期就要毕业了。", a: "Đúng" },
      { id: "q21", l: 3, mode: "mc", q: "外面怎么了？___什么事了？", a: "发生", o: ["出发","毕业"] },
      { id: "q22", l: 4, mode: "mc", q: "Từ hôm đó, chúng tôi trở thành bạn tốt.", a: "从那天起，我们就变成了好朋友。", o: ["起那天，我们就变成了好朋友。","那天从起，我们变成了好朋友。"] },
      { id: "q23", l: 4, mode: "listen", say: "李文高中的时候想学医。", q: "Nghe. Lý Văn muốn học gì?", a: "y", o: ["tiếng Trung","máy tính"] },
      { id: "q24", l: 4, mode: "order", q: "Cậu ấy kiên trì chạy bộ mỗi ngày.", a: ["他","坚持","每天","跑步。"] },
      { id: "q25", l: 4, mode: "mc", q: "今年的___我都完成了。", a: "目标", o: ["过去","节日"] },
      { id: "q26", l: 4, mode: "tone", say: "坚持", q: "Nghe và chọn pinyin đúng.", a: "jiānchí", o: ["jiànchí","jiānchǐ"] },
      { id: "q27", l: 4, mode: "tf", q: "李文高三的时候成绩不好。", a: "Sai", why: "他的成绩特别好。" },
      { id: "q28", l: 4, mode: "mc", q: "这个城市___得很快。", a: "发展", o: ["懂得","出生"] },
    ],

    /* n dumplings, the sentence, Vietnamese */
    tray: [[1, "我刚刚包了一个饺子。", "Tôi vừa mới gói một chiếc sủi cảo."], [2, "大概有两三个饺子。", "Có khoảng hai ba chiếc."], [3, "大概有三四个饺子。", "Có khoảng ba bốn chiếc."], [4, "大概有四五个饺子。", "Có khoảng bốn năm chiếc."], [5, "大概有五六个饺子。", "Có khoảng năm sáu chiếc."], [6, "大概有六七个饺子。", "Có khoảng sáu bảy chiếc."], [7, "大概有七八个饺子。", "Có khoảng bảy tám chiếc."], [8, "大概有八九个饺子。", "Có khoảng tám chín chiếc."], [9, "只要坚持，就能完成！", "Chỉ cần kiên trì là hoàn thành!"]],
    just: [["", "的电话是我妈妈打来的。", 0, "Cuộc gọi lúc nãy là mẹ tôi gọi."], ["他", "来北京两个月。", 1, "Anh ấy mới đến Bắc Kinh hai tháng."], ["请你再说一遍", "的问题。", 0, "Bạn nói lại câu hỏi lúc nãy nhé."], ["你", "来了两三天就要走吗？", 1, "Bạn mới đến hai ba hôm đã đi à?"]],
    aslong: [["你努力学习", "你", "会有好成绩", "Chỉ cần cố gắng học là bạn sẽ có thành tích tốt."], ["大家喜欢吃", "我", "不觉得累", "Chỉ cần mọi người thích ăn là tôi không thấy mệt."], ["你对别人好", "别人", "会对你好", "Chỉ cần bạn tốt với người khác, họ sẽ tốt với bạn."], ["一直坚持", "你", "能完成目标", "Chỉ cần kiên trì là bạn hoàn thành được mục tiêu."]],
    since: [["今天", "我每天锻炼二三十分钟。", "Từ hôm nay, tôi tập hai ba mươi phút mỗi ngày."], ["那天", "我们就变成了好朋友。", "Từ hôm đó, chúng tôi thành bạn tốt."], ["那次旅游", "我就开始喜欢拍照了。", "Từ chuyến du lịch đó, tôi bắt đầu thích chụp ảnh."]],
  };
  const U = window.PCA_UNIT;
  U.justSay = (t) => `${t[0]}${t[2] ? "刚刚" : "刚才"}${t[1]}`;
  U.aslongSay = (t) => `只要${t[0]}，${t[1]}就${t[2]}。`;
  U.sinceSay = (t) => `从${t[0]}起，${t[1]}`;
  U.extraSay = [...U.tray.map((r) => r[1]), ...U.just.map(U.justSay), ...U.aslong.map(U.aslongSay), ...U.since.map(U.sinceSay), "我们一起包饺子吧！", "大概几个？", "怎样过节？", "过年好！", "时间过得真快！", "一直坚持！", "我学会了包饺子！"];
  /* one folded dumpling, 120 x 76 */
  U.dump = (x = 0, y = 0, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-56 26Q-60-8-34-26-14-38 0-38T34-26Q60-8 56 26 52 38 0 38T-56 26z" fill="#fffaf0" stroke="#2d1a52" stroke-width="4" stroke-linejoin="round"/><path d="M-40-20q8 8 8 20M-22-32q7 10 7 24M0-37v26M22-32q-7 10-7 24M40-20q-8 8-8 20" stroke="#cbb08a" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
  /* the steamer seen from above, n dumplings inside, 640 x 640 */
  const P = [[320, 320], [320, 168], [452, 244], [452, 396], [320, 472], [188, 396], [188, 244], [500, 142], [140, 142]];
  U.steam = (n, cls = "") => `<svg class="st ${cls}" viewBox="0 0 640 640" aria-hidden="true"><circle cx="320" cy="320" r="312" fill="#dba765" stroke="#2d1a52" stroke-width="7"/><circle cx="320" cy="320" r="274" fill="#f6dfb4" stroke="#a8763a" stroke-width="6"/><path d="M108 146h424M58 234h524M46 320h548M58 406h524M108 494h424" stroke="#e6c388" stroke-width="9"/>${P.slice(0, n).map(([x, y], i) => U.dump(i > 6 ? x + (i === 7 ? -28 : 28) : x, i > 6 ? y - 4 : y, 1.080, [0, -8, 10, -6, 6, 12, -10, 34, -34][i])).join("")}</svg>`;
})();
