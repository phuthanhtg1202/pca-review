/* HSK 3 Lesson 12, 这个季节天气变化很快. All content of the review page and the presentation. Source: 新HSK教程 3, pages 104–113. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk3-lesson12-four-seasons", course: "HSK 3", lesson: "Bài 12",
      title: "这个季节天气变化很快", titlePy: "zhè ge jì jié tiān qì biàn huà hěn kuài", titleVi: "Mùa này thời tiết thay đổi rất nhanh",
      hero: "这个季节天气变化很快。", line: "Một cái cây, bốn mùa. Đổi mùa, rồi cho nổi gió hay đổ mưa.",
      about: "下起雨来了, 就今天没带, 或者明天去，或者后天去. Trang là một cái cây trên đồi: chọn mùa thì lá đổi màu, chọn thời tiết thì gió nổi, mưa rơi, tuyết xuống. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#7cc4ea", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "one tree on a hill lives through the whole year behind the page", navigation: "seven leaves that turn from green to red", signature: "change the season, start the wind, the rain or the snow", fonts: ["Fahkwang","LXGW WenKai GB","Andika"], palette: ["#7cc4ea","#2a2f5b","#ff8a3c","#ff9cc2","#5cb368"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "园": "yuán", "冬": "dōng", "春": "chūn", "秋": "qiū", "谢谢": "xiè xie", "课文": "kè wén", "心": "xīn", "你们": "nǐ men", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "我": "wǒ", "放": "fàng", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "老": "lǎo", "师": "shī", "谢": "xiè", "气": "qì", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "孩子": "hái zi", "一个": "yí gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "百": "bǎi", "本": "běn", "书": "shū", "五": "wǔ", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "会": "huì", "菜": "cài", "新": "xīn", "真": "zhēn", "去": "qù", "哪儿": "nǎ r", "非常": "fēi cháng", "怎么": "zěn me", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "电": "diàn", "影": "yǐng", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "那": "nà", "玩": "wán", "那儿": "nà r", "售货员": "shòu huò yuán", "少": "shǎo", "不少": "bù shǎo", "件": "jiàn", "这件": "zhè jiàn", "穿": "chuān", "分": "fēn", "不大": "bú dà", "好吃": "hǎo chī", "电影": "diàn yǐng", "这个": "zhè ge", "水": "shuǐ", "衣": "yī", "中": "zhōng", "我们": "wǒ men", "他": "tā", "还": "hái", "忙": "máng", "和": "hé", "爸爸": "bà ba", "没有": "méi yǒu", "呢": "ne", "星期": "xīng qī", "电话": "diàn huà", "坐": "zuò", "里": "li", "后": "hòu", "上": "shàng", "到": "dào", "时候": "shí hou", "开车": "kāi chē", "车": "chē", "坐车": "zuò chē", "弟弟": "dì di", "昨天": "zuó tiān", "说": "shuō", "要": "yào", "打电话": "dǎ diàn huà", "学生们": "xué shēng men", "觉": "jiào", "开": "kāi", "一飞": "Yī fēi", "工作": "gōng zuò", "日": "rì", "半": "bàn", "下": "xià", "外": "wài", "漂亮": "piào liang", "工": "gōng", "天气": "tiān qì", "这里": "zhè lǐ", "下雨": "xià yǔ", "雨": "yǔ", "了": "le", "觉得": "jué de", "冷": "lěng", "下雪": "xià xuě", "雪": "xuě", "来": "lái", "药": "yào", "热": "rè", "不太好": "bú tài hǎo", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "打": "dǎ", "家月": "Jiā yuè", "王老师": "Wáng lǎo shī", "四": "sì", "月": "yuè", "看电影": "kàn diàn yǐng", "服务员": "fú wù yuán", "给": "gěi", "中国": "Zhōng guó", "国": "guó", "很忙": "hěn máng", "明天": "míng tiān", "年": "nián", "看见": "kàn jiàn", "都": "dōu", "话": "huà", "听": "tīng", "早": "zǎo", "晚": "wǎn", "下午": "xià wǔ", "很多": "hěn duō", "同学们": "tóng xué men", "中国菜": "Zhōng guó cài", "今年": "jīn nián", "北京": "Běi jīng", "时间": "shí jiān", "住": "zhù", "出去": "chū qù", "早上": "zǎo shang", "晚上": "wǎn shang", "飞": "fēi", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "完": "wán", "黄": "Huáng", "日本": "Rì běn", "千": "qiān", "分钟": "fēn zhōng", "钟": "zhōng", "白天": "bái tiān", "游": "yóu", "间": "jiān", "次": "cì", "已经": "yǐ jīng", "有时": "yǒu shí", "过": "guò", "教": "jiào", "但": "dàn", "走": "zǒu", "起": "qǐ", "自己": "zì jǐ", "书包": "shū bāo", "更": "gèng", "面": "miàn", "快": "kuài", "刘爷爷": "Liú yé ye", "爸": "bà", "地": "de", "泳": "yǒng", "得": "de", "游泳": "yóu yǒng", "比": "bǐ", "但是": "dàn shì", "笔": "bǐ", "错": "cuò", "笑": "xiào", "开始": "kāi shǐ", "身": "shēn", "别": "bié", "色": "sè", "条": "tiáo", "跟": "gēn", "服": "fú", "跑": "pǎo", "离": "lí", "着": "zhe", "身体": "shēn tǐ", "最": "zuì", "最好": "zuì hǎo", "舒服": "shū fu", "很快": "hěn kuài", "儿": "ér", "出": "chū", "每": "měi", "每天": "měi tiān", "红": "hóng", "画": "huà", "虽然": "suī rán", "晴": "qíng", "晴天": "qíng tiān", "大晴天": "dà qíng tiān", "外面": "wài miàn", "有课": "yǒu kè", "多了": "duō le", "下得": "xià de", "吃的": "chī de", "漂": "piào", "花": "huā", "希望": "xī wàng", "可能": "kě néng", "这一年": "zhè yì nián", "小李": "Xiǎo Lǐ", "孩": "hái", "远": "yuǎn", "下来": "xià lái", "起来": "qǐ lái", "包": "bāo", "没想到": "méi xiǎng dào", "像": "xiàng", "长": "cháng", "好像": "hǎo xiàng", "以后": "yǐ hòu", "一年": "yì nián", "半年": "bàn nián", "想到": "xiǎng dào", "的时候": "de shí hou", "红色": "hóng sè", "快点儿": "kuài diǎn r", "好吃的": "hǎo chī de", "米": "mǐ", "花了": "huā le", "周": "zhōu", "子": "zi", "很长": "hěn cháng", "早就": "zǎo jiù", "瘦": "shòu", "应该": "yīng gāi", "带": "dài", "方": "fāng", "咱们": "zán men", "挺": "tǐng", "特别": "tè bié", "别的": "bié de", "游戏": "yóu xì", "什": "shén", "么": "me", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "你的": "nǐ de", "常": "cháng", "习惯": "xí guàn", "成": "chéng", "到了": "dào le", "练": "liàn", "比赛": "bǐ sài", "有时间": "yǒu shí jiān", "书包里": "shū bāo li", "放在": "fàng zài", "作业": "zuò yè", "难": "nán", "外语": "wài yǔ", "行": "xíng", "今天下午": "jīn tiān xià wǔ", "一直": "yì zhí", "换": "huàn", "才": "cái", "自": "zì", "星": "xīng", "喜": "xǐ", "欢": "huān", "昨": "zuó", "期": "qī", "为": "wèi", "后天": "hòu tiān", "或者": "huò zhě", "离开": "lí kāi", "或": "huò", "选": "xuǎn", "这个星期": "zhè gè xīng qī", "关": "guān", "听说": "tīng shuō", "需要": "xū yào", "天天": "tiān tiān", "比较": "bǐ jiào", "太阳": "tài yáng", "树": "shù", "该": "gāi", "而": "ér", "亮": "liàng", "黄色": "huáng sè", "冰": "bīng", "不但": "bú dàn", "而且": "ér qiě", "注": "zhù", "突": "tū", "下了": "xià le", "放心": "fàng xīn", "胖": "pàng", "突然": "tū rán", "我家": "wǒ jiā", "在家": "zài jiā", "体": "tǐ",
      "公园": "gōng yuán", "日本菜": "Rì běn cài", "全都": "quán dōu", "大风": "dà fēng", "你选吧": "nǐ xuǎn ba", "风": "fēng", "船": "chuán", "春天": "chūn tiān", "秋天": "qiū tiān", "冬天": "dōng tiān", "上周": "shàng zhōu", "车里": "chē li", "长跑": "cháng pǎo", "十分钟": "shí fēn zhōng", "放着": "fàng zhe", "一天": "yì tiān", "这条": "zhè tiáo", "街上": "jiē shàng", "这么": "zhè me", "不多": "bù duō", "不能": "bù néng", "去吧": "qù ba", "开了": "kāi le", "刮起风来": "guā qǐ fēng lai", "下起雨来": "xià qǐ yǔ lai", "下起雪来": "xià qǐ xuě lai", "下起来": "xià qi lai", "热起来": "rè qi lai", "冷起来": "lěng qi lai", "好起来": "hǎo qi lai", "笑起来": "xiào qi lai", "刮起": "guā qǐ", "还是": "hái shi", "就": "jiù", "借给": "jiè gěi", "变好": "biàn hǎo", "一把": "yì bǎ", "一件": "yí jiàn", "雨伞": "yǔ sǎn", "住下来": "zhù xia lai", "练下来": "liàn xia lai", "跑下来": "pǎo xia lai", "学下来": "xué xia lai", "一年多": "yì nián duō", "不太": "bú tài", "不冷不热": "bù lěng bú rè", "不大不小": "bú dà bù xiǎo", "不多不少": "bù duō bù shǎo", "不胖不瘦": "bú pàng bú shòu", "雪下得": "xuě xià de", "少了": "shǎo le", "为什么": "wèi shén me", "变成了": "biàn chéng le", "树上": "shù shàng", "每个": "měi gè", "哪个": "nǎ ge", "一次": "yí cì", "百花": "bǎi huā", "不冷": "bù lěng", "不热": "bú rè", "不喜欢": "bù xǐ huan", "有雨": "yǒu yǔ", "白了": "bái le", "走错": "zǒu cuò", "一起": "yì qǐ", "五千": "wǔ qiān", "一个月": "yí gè yuè", "出太阳": "chū tài yáng", "两把": "liǎng bǎ", "天热": "tiān rè", "啊": "a", "街": "jiē", "开花": "kāi huā", "工作日": "gōng zuò rì", "地方": "dì fang", "刚才": "gāng cái", "刮": "guā", "新闻": "xīn wén", "伞": "sǎn", "借": "jiè", "把": "bǎ", "雨衣": "yǔ yī", "变": "biàn", "季节": "jì jié", "变化": "biàn huà", "常常": "cháng cháng", "关注": "guān zhù", "四季": "sì jì", "夏天": "xià tiān", "凉快": "liáng kuai", "叶子": "yè zi", "变成": "biàn chéng",
    },

    cast: {
      wang: { zh: "王一飞", vi: "cô Vương", image: "../_cast/assets/img/face-wang.webp", voice: "zh-CN-XiaoxiaoNeural" },
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "花都开了", tone: "huā dōu kāi le", title: "Hoa nở đầy phố", say: "或者明天去，或者后天去，我给你打电话。", map: "花都开了", app: "Mùa xuân, trên phố",
        place: "Trên phố, Vương Nhất Phi và Bạch Gia Nguyệt vừa đi vừa nói chuyện.", image: img("scene-1"), book: "Sách trang 105 và 106",
        dialogue: [
          ["jiayue", "王老师，您看，这条街上的树都开花了。", "Cô Vương ơi, cô xem, cây trên phố này nở hoa hết rồi."],
          ["wang", "上周我去公园坐船了，公园里的花也开了。", "Tuần trước cô đi thuyền trong công viên, hoa trong đó cũng nở rồi."],
          ["jiayue", "天气这么好，下午我也想去公园坐船。", "Trời đẹp thế này, chiều em cũng muốn ra công viên đi thuyền."],
          ["wang", "去吧！今天是工作日，人应该不多。", "Đi đi! Hôm nay ngày thường, chắc không đông đâu."],
          ["jiayue", "您有时间吗？我想跟您一起去。", "Cô có thời gian không ạ? Em muốn đi cùng cô."],
          ["wang", "我今天下午有课，不能去太远的地方。", "Chiều nay cô có tiết, không đi chỗ xa quá được."],
          ["jiayue", "那咱们换一天去？", "Vậy mình đổi hôm khác ạ?"],
          ["wang", "行。或者明天去，或者后天去，我给你打电话。", "Được. Hoặc ngày mai, hoặc ngày kia, cô sẽ gọi điện cho em."],
        ],
        words: [
          { zh: "街", py: "jiē", pos: "danh từ", vi: "phố, đường phố", en: "street", hv: "nhai", image: img("w-jie"), ex: [["这条街很长。", "Con phố này rất dài."]] },
          { zh: "开花", py: "kāihuā", pos: "động từ", vi: "nở hoa", en: "bloom", hv: "khai hoa", image: img("w-kaihua"), ex: [["我家的树开花了。", "Cây nhà tôi nở hoa rồi."]] },
          { zh: "公园", py: "gōngyuán", pos: "danh từ", vi: "công viên", en: "park", hv: "công viên", image: img("w-gongyuan"), ex: [["公园里有很多孩子。", "Trong công viên có nhiều trẻ con."]] },
          { zh: "船", py: "chuán", pos: "danh từ", vi: "thuyền", en: "boat", hv: "thuyền", image: img("w-chuan"), ex: [["我们坐船去吧。", "Mình đi thuyền nhé."]] },
          { zh: "工作日", py: "gōngzuòrì", pos: "danh từ", vi: "ngày làm việc", en: "weekday", hv: "công tác nhật", image: img("w-gongzuori"), ex: [["工作日我很忙。", "Ngày làm việc tôi rất bận."]] },
          { zh: "地方", py: "dìfang", pos: "danh từ", vi: "nơi, chỗ", en: "place", hv: "địa phương", image: img("w-difang"), ex: [["这个地方真漂亮。", "Chỗ này đẹp thật."]] },
        ],
        grammar: [
          { title: "或者……，或者……: hoặc … hoặc …", formula: ["或者 + cách một", "或者 + cách hai"], image: img("w-gongyuan"),
            vi: "Nêu ra các cách, chọn một. Có thể nói hai hay ba cách.",
            arrows: [
              { from: "我们明天去。我们后天去。", to: "我们或者明天去，或者后天去。", why: "Một trong hai ngày." },
              { from: "吃中国菜？吃日本菜？", to: "或者吃中国菜，或者吃日本菜。", why: "Món nào cũng được." },
              { from: "或者你明天去，或者后天去？", to: "你明天去还是后天去？", why: "Câu hỏi dùng 还是.", fix: true },
            ],
            ex: [["我们或者今天去看电影，或者明天在家看。", "Mình hoặc hôm nay đi xem phim, hoặc mai xem ở nhà."]],
            build: [["我", "tôi"], ["或者", "hoặc"], ["坐船去，", "đi thuyền"], ["或者", "hoặc"], ["坐车去。", "đi xe"]], buildVi: "Tôi hoặc đi thuyền, hoặc đi xe.",
          },
        ],
        strokes: ["花", "园"],
      },
      {
        id: "2", time: "课文 2", zh: "下起雨来了", tone: "xià qǐ yǔ lai le", title: "Trời đổi nhanh quá", say: "雨已经下起来了，咱们快点儿走吧。", map: "下起雨来了", app: "Gió nổi trên phố",
        place: "Trên phố, Vương Nhất Phi và Bạch Gia Nguyệt đi dạo.", image: img("scene-2"), book: "Sách trang 106 đến 108",
        dialogue: [
          ["jiayue", "刚才还是大晴天呢，怎么突然就刮起风来了？", "Vừa nãy còn nắng to mà, sao tự nhiên nổi gió thế này?"],
          ["wang", "好像新闻里说今天有雨。", "Hình như bản tin nói hôm nay có mưa."],
          ["jiayue", "啊？我每天书包里都放着雨伞，就今天没带。", "Ơ? Ngày nào cặp em cũng để ô, chỉ mỗi hôm nay không mang."],
          ["wang", "我可以借给你，我车里有一把伞和一件雨衣。", "Cô cho em mượn được, trong xe cô có một cái ô và một cái áo mưa."],
          ["jiayue", "谢谢，希望下午天气能变好。", "Em cảm ơn cô, mong chiều trời đẹp lên."],
          ["wang", "这个季节天气变化很快。", "Mùa này thời tiết thay đổi rất nhanh."],
          ["jiayue", "雨已经下起来了，咱们快点儿走吧。", "Mưa rơi rồi, mình đi nhanh lên thôi."],
        ],
        words: [
          { zh: "刚才", py: "gāngcái", pos: "danh từ", vi: "vừa nãy", en: "just now", hv: "cương tài", image: img("w-gangcai"), ex: [["刚才你去哪儿了？", "Vừa nãy bạn đi đâu thế?"]] },
          { zh: "刮", py: "guā", pos: "động từ", vi: "thổi (gió)", en: "blow (wind)", hv: "quát", image: img("w-gua"), ex: [["外面刮大风了。", "Bên ngoài gió to rồi."]] },
          { zh: "风", py: "fēng", pos: "danh từ", vi: "gió", en: "wind", hv: "phong", image: img("w-feng"), ex: [["今天风很大。", "Hôm nay gió to."]] },
          { zh: "新闻", py: "xīnwén", pos: "danh từ", vi: "tin tức", en: "news", hv: "tân văn", image: img("w-xinwen"), ex: [["爸爸每天看新闻。", "Ngày nào bố cũng xem tin tức."]] },
          { zh: "伞", py: "sǎn", pos: "danh từ", vi: "cái ô, cái dù", en: "umbrella", hv: "tản", image: img("w-san"), ex: [["我没带伞。", "Tôi không mang ô."]] },
          { zh: "借", py: "jiè", pos: "động từ", vi: "mượn, cho mượn", en: "lend; borrow", hv: "tá", image: img("w-jie"), ex: [["我可以借你的笔吗？", "Mình mượn bút của bạn được không?"]] },
          { zh: "把", py: "bǎ", pos: "lượng từ", vi: "cái (đồ có tay cầm)", en: "for things with a handle", hv: "bả", image: img("w-ba"), ex: [["我有两把伞。", "Tôi có hai cái ô."]] },
          { zh: "雨衣", py: "yǔyī", pos: "danh từ", vi: "áo mưa", en: "raincoat", hv: "vũ y", image: img("w-yuyi"), ex: [["弟弟喜欢穿雨衣。", "Em trai thích mặc áo mưa."]] },
          { zh: "变", py: "biàn", pos: "động từ", vi: "thay đổi, trở nên", en: "change", hv: "biến", image: img("w-bian"), ex: [["天气变冷了。", "Trời trở lạnh rồi."]] },
          { zh: "季节", py: "jìjié", pos: "danh từ", vi: "mùa", en: "season", hv: "quý tiết", image: img("w-jijie"), ex: [["你喜欢哪个季节？", "Bạn thích mùa nào?"]] },
          { zh: "变化", py: "biànhuà", pos: "danh từ, động từ", vi: "sự thay đổi; thay đổi", en: "change", hv: "biến hoá", image: img("w-bianhua"), ex: [["这里的变化很大。", "Ở đây thay đổi nhiều lắm."]] },
        ],
        grammar: [
          { title: "……起来: bắt đầu …", formula: ["động từ / tính từ + 起来", "động từ + 起 + việc + 来"], image: img("scene-2"),
            vi: "Việc bắt đầu, hoặc chuyển sang trạng thái mới. Có thêm việc thì đặt giữa 起 và 来.",
            arrows: [
              { from: "雨开始下了。", to: "雨下起来了。", why: "Mưa bắt đầu rơi." },
              { from: "天气开始热了。", to: "天气热起来了。", why: "Trời nóng lên." },
              { from: "突然刮起来风了。", to: "突然刮起风来了。", why: "风 đứng giữa 起 và 来.", fix: true },
            ],
            ex: [["吃了药以后，他的身体好起来了。", "Uống thuốc xong, người anh ấy khoẻ dần lên."]],
            build: [["怎么", "sao"], ["突然", "tự nhiên"], ["刮起", "nổi"], ["风", "gió"], ["来了？", "lên"]], buildVi: "Sao tự nhiên nổi gió thế?",
          },
        ],
        chain: { frame: "天气___起来了。", vi: "Trời thế nào rồi?", title: "Trời … lên rồi.", items: [["热", "Trời nóng lên rồi."], ["冷", "Trời lạnh dần rồi."], ["好", "Trời đẹp lên rồi."]] },
        strokes: ["风", "变"],
      },
      {
        id: "3", time: "课文 3", zh: "就下了一次雪", tone: "jiù xià le yí cì xuě", title: "Trú mưa trong lớp", say: "北京常常下雪，但听说今年就下了一次。", map: "就下了一次雪", app: "Mùa đông trong lời kể",
        place: "Trong lớp học, Vương Nhất Phi và Bạch Gia Nguyệt trú mưa.", image: img("scene-3"), book: "Sách trang 108 và 109",
        dialogue: [
          ["jiayue", "您来这里已经一年多了，习惯了吧？", "Cô đến đây hơn một năm rồi, quen rồi chứ ạ?"],
          ["wang", "别的早就习惯了，就是天气我还不太习惯。", "Mấy thứ khác quen lâu rồi, chỉ có thời tiết là cô vẫn chưa quen lắm."],
          ["jiayue", "为什么？您不喜欢这里的天气吗？", "Vì sao ạ? Cô không thích thời tiết ở đây à?"],
          ["wang", "我觉得冬天太冷了。", "Cô thấy mùa đông lạnh quá."],
          ["jiayue", "冬天虽然冷，但是下雪的时候特别漂亮。", "Mùa đông tuy lạnh nhưng lúc tuyết rơi đẹp lắm ạ."],
          ["wang", "我也喜欢雪。北京常常下雪，但听说今年就下了一次。", "Cô cũng thích tuyết. Bắc Kinh hay có tuyết, nhưng nghe nói năm nay chỉ rơi có một lần."],
          ["jiayue", "我没关注过北京的天气，但是新闻里说过，今年冬天很多地方雪下得都少了。", "Em chưa để ý thời tiết Bắc Kinh, nhưng bản tin có nói mùa đông năm nay nhiều nơi tuyết đều ít đi."],
        ],
        words: [
          { zh: "冬天", py: "dōngtiān", pos: "danh từ", vi: "mùa đông", en: "winter", hv: "đông thiên", image: img("w-dongtian"), ex: [["冬天很冷。", "Mùa đông rất lạnh."]] },
          { zh: "常常", py: "chángcháng", pos: "phó từ", vi: "thường, hay", en: "often", hv: "thường thường", image: img("w-changchang"), ex: [["我常常去公园。", "Tôi hay ra công viên."]] },
          { zh: "关注", py: "guānzhù", pos: "động từ", vi: "quan tâm, theo dõi", en: "pay attention", hv: "quan chú", image: img("w-guanzhu"), ex: [["他很关注新闻。", "Anh ấy rất hay theo dõi tin tức."]] },
        ],
        grammar: [
          { title: "就: chỉ có", formula: ["就 + ít thế thôi", "就 + một ngoại lệ"], image: img("w-dongtian"),
            vi: "Đứng trước số lượng: ít. Đứng trước người hay thời gian: chỉ riêng cái đó khác.",
            arrows: [
              { from: "今年下了一次雪。真少！", to: "今年就下了一次雪。", why: "Chỉ có một lần." },
              { from: "我每天带伞。今天没带。", to: "我每天带伞，就今天没带。", why: "Chỉ riêng hôm nay." },
              { from: "他昨天看了就十分钟书。", to: "他昨天就看了十分钟书。", why: "就 đứng trước động từ.", fix: true },
            ],
            ex: [["你们点的菜都挺好吃的，就我点的不太好吃。", "Món các bạn gọi đều ngon, chỉ món tôi gọi là không ngon lắm."]],
            build: [["他", "anh ấy"], ["昨天", "hôm qua"], ["就", "chỉ"], ["看了", "đọc"], ["十分钟书。", "mười phút sách"]], buildVi: "Hôm qua anh ấy chỉ đọc sách mười phút.",
          },
        ],
        strokes: ["冬", "常"],
      },
      {
        id: "4", time: "课文 4", zh: "你最喜欢哪个季节？", tone: "nǐ zuì xǐ huan nǎ ge jì jié", title: "Nhật ký bốn mùa", say: "这一年多住下来，我还是更喜欢北京的四季。", map: "你最喜欢哪个季节？", app: "Cả bốn mùa",
        place: "Ở nhà, Vương Nhất Phi viết nhật ký.", image: img("scene-4"), book: "Sách trang 109 đến 113", letter: "nhật ký của Vương Nhất Phi",
        dialogue: [
          ["wang", "我离开北京到这里工作一年多了。这一年多住下来，我还是更喜欢北京的四季。", "Tôi rời Bắc Kinh đến đây làm việc hơn một năm rồi. Ở được hơn một năm, tôi vẫn thích bốn mùa của Bắc Kinh hơn."],
          ["wang", "北京的春天最舒服，天气不冷不热。夏天白天很热，但是晚上比较凉快。", "Mùa xuân Bắc Kinh dễ chịu nhất, trời không lạnh không nóng. Mùa hè ban ngày rất nóng, nhưng tối thì khá mát."],
          ["wang", "秋天树上的叶子都变成了红色、黄色，非常漂亮。冬天不但冷，而且风很大，我最不喜欢冬天。", "Mùa thu lá trên cây chuyển hết sang đỏ, vàng, đẹp vô cùng. Mùa đông không những lạnh mà gió còn to, tôi không thích mùa đông nhất."],
          ["wang", "每个人都有自己最喜欢的季节，你最喜欢哪个季节呢？", "Mỗi người đều có mùa mình thích nhất, bạn thích mùa nào nhất?"],
        ],
        words: [
          { zh: "四季", py: "sìjì", pos: "danh từ", vi: "bốn mùa", en: "four seasons", hv: "tứ quý", image: img("w-siji"), ex: [["这里四季都有花。", "Ở đây bốn mùa đều có hoa."]] },
          { zh: "春天", py: "chūntiān", pos: "danh từ", vi: "mùa xuân", en: "spring", hv: "xuân thiên", image: img("w-chuntian"), ex: [["春天花都开了。", "Mùa xuân hoa nở hết rồi."]] },
          { zh: "夏天", py: "xiàtiān", pos: "danh từ", vi: "mùa hè", en: "summer", hv: "hạ thiên", image: img("w-xiatian"), ex: [["夏天我常常游泳。", "Mùa hè tôi hay đi bơi."]] },
          { zh: "凉快", py: "liángkuai", pos: "tính từ", vi: "mát mẻ", en: "comfortably cool", hv: "lương khoái", image: img("w-liangkuai"), ex: [["晚上很凉快。", "Buổi tối rất mát."]] },
          { zh: "秋天", py: "qiūtiān", pos: "danh từ", vi: "mùa thu", en: "autumn", hv: "thu thiên", image: img("w-qiutian"), ex: [["秋天天气最好。", "Mùa thu thời tiết đẹp nhất."]] },
          { zh: "叶子", py: "yèzi", pos: "danh từ", vi: "lá cây", en: "leaf", hv: "diệp tử", image: img("w-yezi"), ex: [["叶子红了。", "Lá đỏ rồi."]] },
          { zh: "变成", py: "biànchéng", pos: "động từ", vi: "biến thành", en: "become", hv: "biến thành", image: img("w-biancheng"), ex: [["水变成了冰。", "Nước biến thành băng."]] },
        ],
        grammar: [
          { title: "……下来: … được đến cùng", formula: ["động từ + 下来"], image: img("scene-4"),
            vi: "Việc lâu, việc khó mà vẫn làm được đến hết.",
            arrows: [
              { from: "五千米很长，我跑到最后了。", to: "五千米我跑下来了。", why: "Chạy được đến hết." },
              { from: "他练了半年，画得更好了。", to: "这半年练下来，他画得更好了。", why: "Sau nửa năm tập." },
              { from: "外语很难，可是我学起来了。", to: "外语很难，可是我学下来了。", why: "Theo được đến cùng dùng 下来.", fix: true },
            ],
            ex: [["5000米的长跑比赛，没想到我跑下来了。", "Cuộc chạy 5000 mét, không ngờ tôi chạy được đến hết."]],
          },
        ],
        fill: [
          ["突然___起风来了，可能会下雨。", "刮", "Tự nhiên nổi gió, có thể sắp mưa."],
          ["这___雨伞不大不小，可以放在书包里。", "把", "Cái ô này không to không nhỏ, để vừa trong cặp."],
          ["我把这件雨衣___给你吧，我开车不需要穿。", "借", "Tôi cho bạn mượn áo mưa này, tôi lái xe không cần mặc."],
          ["放心吧，我一直在___天气，下午是晴天。", "关注", "Yên tâm, tôi vẫn theo dõi thời tiết, chiều nắng."],
          ["下了一晚上的雪，外面全都___白了。", "变", "Tuyết rơi cả đêm, bên ngoài trắng xoá hết rồi."],
        ],
        look: [
          { image: img("look-1"), zh: "突然刮___大风来了，可能要下雨。", a: "起", vi: "Tự nhiên nổi gió to, có lẽ sắp mưa." },
          { image: img("look-2"), zh: "下完雨，天气___起来了。", a: "凉快", vi: "Mưa xong, trời mát hẳn lên." },
          { image: img("look-3"), zh: "我们每天都很忙，___今天有时间来公园。", a: "就", vi: "Ngày nào chúng tôi cũng bận, chỉ hôm nay có thời gian ra công viên." },
          { image: img("look-4"), zh: "秋天，树上的叶子变___了红色。", a: "成", vi: "Mùa thu, lá trên cây chuyển sang màu đỏ." },
        ],
        pairTitle: "Bạn thích mùa nào nhất?",
        pair: [["你最喜欢哪个季节？", "Bạn thích mùa nào nhất?"], ["我最喜欢秋天，天气不冷不热。", "Mình thích mùa thu nhất, trời không lạnh không nóng."], ["这个星期去哪儿玩？", "Tuần này đi đâu chơi?"], ["或者去公园，或者去坐船，你选吧。", "Hoặc ra công viên, hoặc đi thuyền, bạn chọn đi."]],
        strokes: ["春", "秋"],
      },
    ],

    walk: {
      intro: "Một ngày trời thay đổi liên tục. Mỗi câu đúng là một chiếc lá.", got: "Thêm một chiếc lá!",
      stops: [
        { time: "Phố hoa", vi: "Nói cây trên phố nở hoa rồi.", a: "街上的树都开花了。", o: ["街上的树都花开。","树都街上开花了。"] },
        { time: "Công viên", vi: "Hẹn hoặc mai hoặc ngày kia.", a: "或者明天去，或者后天去。", o: ["明天去或者，后天去或者。","明天或者，去后天或者。"] },
        { time: "Giữa đường", vi: "Tự nhiên nổi gió.", a: "突然刮起风来了！", o: ["突然刮起来风了！","突然起刮风来了！"] },
        { time: "Bên xe ô tô", vi: "Nói chỉ hôm nay quên mang ô.", a: "就今天没带伞。", o: ["今天没带就伞。","没今天就带伞。"] },
        { time: "Trong lớp", vi: "Nói cho bạn mượn áo mưa.", a: "我把雨衣借给你。", o: ["我把借给你雨衣。","我借给把雨衣你。"] },
        { time: "Buổi tối", vi: "Nói trời không lạnh không nóng.", a: "天气不冷不热。", o: ["天气冷不热不。","天气不冷热不。"] },
      ],
      all: "Đủ sáu chiếc lá. Bạn đi hết một ngày rồi!", some: "Mới được {n} chiếc lá. Đi lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Nêu hai cách để chọn.", "或者明天去，或者后天去。"],
      ["Nói trời bắt đầu mưa.", "下起雨来了！"],
      ["Nói chỉ có một ngoại lệ.", "就今天没带伞。"],
      ["Nói đã làm được đến hết.", "五千米我跑下来了。"],
      ["Kể về các mùa.", "秋天叶子变成了红色。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Hoặc ăn món Trung, hoặc ăn món Nhật.", a: "或者吃中国菜，或者吃日本菜。", o: ["还是吃中国菜，还是吃日本菜。","吃或者中国菜，吃或者日本菜。"] },
      { id: "q2", l: 1, mode: "listen", say: "我今天下午有课，不能去太远的地方。", q: "Nghe. Vì sao cô không đi được?", a: "chiều có tiết học", o: ["trời mưa","không thích đi thuyền"] },
      { id: "q3", l: 1, mode: "order", q: "Cây trên con phố này nở hoa hết rồi.", a: ["这条街上的","树","都","开花了。"] },
      { id: "q4", l: 1, mode: "mc", q: "公园里有水，我们可以坐___。", a: "船", o: ["街","花"] },
      { id: "q5", l: 1, mode: "tone", say: "公园", q: "Nghe và chọn pinyin đúng.", a: "gōngyuán", o: ["góngyuān","gōngyuàn"] },
      { id: "q6", l: 1, mode: "tf", q: "今天是工作日。", a: "Đúng" },
      { id: "q7", l: 2, mode: "mc", q: "Tự nhiên trời đổ mưa.", a: "突然下起雨来了。", o: ["突然下起来雨了。","突然起来下雨了。"] },
      { id: "q8", l: 2, mode: "listen", say: "我车里有一把伞和一件雨衣。", q: "Nghe. Trong xe có gì?", a: "ô và áo mưa", o: ["hai cái ô","một cái mũ"] },
      { id: "q9", l: 2, mode: "order", q: "Mùa này thời tiết thay đổi rất nhanh.", a: ["这个季节","天气","变化","很快。"] },
      { id: "q10", l: 2, mode: "mc", q: "我可以___你的伞吗？", a: "借", o: ["刮","变"] },
      { id: "q11", l: 2, mode: "tone", say: "季节", q: "Nghe và chọn pinyin đúng.", a: "jìjié", o: ["jíjié","jìjiē"] },
      { id: "q12", l: 2, mode: "tf", q: "白家月今天带雨伞了。", a: "Sai", why: "她说：我每天都放着雨伞，就今天没带。" },
      { id: "q13", l: 2, mode: "mc", q: "我每天早上看___，关注天气。", a: "新闻", o: ["季节","雨衣"] },
      { id: "q14", l: 2, mode: "mc", q: "外面___大风了，别出去。", a: "刮", o: ["借","变"] },
      { id: "q15", l: 3, mode: "mc", q: "Năm nay chỉ có tuyết một lần.", a: "今年就下了一次雪。", o: ["今年下了就一次雪。","就今年一次下了雪。"] },
      { id: "q16", l: 3, mode: "listen", say: "别的早就习惯了，就是天气我还不太习惯。", q: "Nghe. Cô chưa quen cái gì?", a: "thời tiết", o: ["món ăn","công việc"] },
      { id: "q17", l: 3, mode: "order", q: "Hôm qua anh ấy chỉ đọc sách mười phút.", a: ["他","昨天","就看了","十分钟书。"] },
      { id: "q18", l: 3, mode: "mc", q: "___很冷，常常下雪。", a: "冬天", o: ["夏天","春天"] },
      { id: "q19", l: 3, mode: "tone", say: "关注", q: "Nghe và chọn pinyin đúng.", a: "guānzhù", o: ["guǎnzhù","guānzhú"] },
      { id: "q20", l: 3, mode: "tf", q: "今年冬天北京下了很多次雪。", a: "Sai", why: "听说今年就下了一次。" },
      { id: "q21", l: 3, mode: "mc", q: "他每天都去公园，我___在那儿看见他。", a: "常常", o: ["刚才","突然"] },
      { id: "q22", l: 4, mode: "mc", q: "Chạy 5000 mét, tôi chạy được đến hết.", a: "5000米我跑下来了。", o: ["5000米我跑起来了。","5000米我下来跑了。"] },
      { id: "q23", l: 4, mode: "listen", say: "夏天白天很热，但是晚上比较凉快。", q: "Nghe. Buổi tối mùa hè thế nào?", a: "khá mát", o: ["rất nóng","rất lạnh"] },
      { id: "q24", l: 4, mode: "order", q: "Mùa thu lá chuyển sang màu đỏ.", a: ["秋天","叶子","变成了","红色。"] },
      { id: "q25", l: 4, mode: "mc", q: "春天天气不冷不___，很舒服。", a: "热", o: ["凉快","风"] },
      { id: "q26", l: 4, mode: "tone", say: "春天", q: "Nghe và chọn pinyin đúng.", a: "chūntiān", o: ["chúntiān","chǔntiān"] },
      { id: "q27", l: 4, mode: "tf", q: "王一飞最不喜欢冬天。", a: "Đúng" },
      { id: "q28", l: 4, mode: "mc", q: "秋天到了，树上的___都红了。", a: "叶子", o: ["季节","伞"] },
    ],

    seasons: [["春天", "春天花都开了，不冷不热。", "Mùa xuân hoa nở, trời không lạnh không nóng."], ["夏天", "夏天白天很热，晚上很凉快。", "Mùa hè ban ngày nóng, buổi tối mát."], ["秋天", "秋天叶子变成了红色、黄色。", "Mùa thu lá chuyển sang đỏ, vàng."], ["冬天", "冬天很冷，树上没有叶子了。", "Mùa đông rất lạnh, cây hết lá rồi."]],
    skies: [["刮风", "刮起风来了！", "Nổi gió rồi!", "gió"], ["下雨", "下起雨来了！", "Đổ mưa rồi!", "mưa"], ["下雪", "下起雪来了！", "Tuyết rơi rồi!", "tuyết"], ["出太阳", "天气好起来了！", "Trời đẹp lên rồi!", "nắng"]],
    middles: [["冷", "热", "không lạnh không nóng"], ["大", "小", "không to không nhỏ"], ["多", "少", "không nhiều không ít"], ["胖", "瘦", "không béo không gầy"]],
  };
  const U = window.PCA_UNIT;
  U.mid = (t) => `不${t[0]}不${t[1]}`;
  U.extraSay = [...U.seasons.map((s) => s[1]), ...U.skies.map((s) => s[1]), ...U.middles.map(U.mid), "花都开了！", "今年就下了一次雪。", "你最喜欢哪个季节？", "天气好起来了！", "什么季节？"];
  /* one tree on a hill, 1200 x 560: season 0-3, sky -1 none, 0 wind, 1 rain, 2 snow, 3 sun */
  const SKY = ["#cfe9f7", "#7cc4ea", "#ffd58a", "#c3cfe6"], HILL = ["#9ed39a", "#5cb368", "#e09a4a", "#f7faff"], BACK = ["#bfe3bd", "#83c98a", "#edb468", "#dfe7f5"];
  const LEAF = [["#ff9cc2", "#ffc0d8", "#f57aab"], ["#3f9950", "#5cb368", "#2f7d41"], ["#e8542c", "#ff8a3c", "#f5b72e"], []];
  const BLOB = [[690, 190, 74], [780, 130, 84], [890, 110, 92], [990, 150, 80], [1050, 215, 66], [740, 235, 62], [850, 200, 88], [960, 225, 74]];
  const DOT = Array.from({ length: 46 }, (_, i) => [(i * 173) % 1240, (i * 97) % 470]);
  U.tree = (s, k = -1) => { const dark = k === 1 || k === 2, L = LEAF[s];
    return `<svg class="tr" viewBox="0 0 1200 560" preserveAspectRatio="xMaxYMax slice" aria-hidden="true"><path d="M-600-900h2400v1500H-600z" fill="${SKY[s]}"/>${dark ? '<path d="M-600-900h2400v1500H-600z" fill="#2a2f5b" opacity=".16"/>' : ""}${k === 3 || (k < 0 && s === 1) ? '<circle cx="560" cy="110" r="56" fill="#fff3a8"/>' : ""}<path d="M-600 470q500-130 1000-40t1400 0v300H-600z" fill="${BACK[s]}"/><path d="M-600 560q700-60 1200-110 300-30 700 0t500 60v900H-600z" fill="${HILL[s]}"/>
    <g class="tk${k === 0 ? " is-wind" : ""}"><path d="M838 480q22-110 8-190l-86-92 10-8 84 70-14-118 12-2 26 110 60-84 10 8-52 104 92-52 6 10-98 74q-14 90 14 170z" fill="#5b3a2e"/>${s === 3 ? '<path d="M760 192l84 78M834 146l14 90M948 162l-52 80M984 210l-88 52" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>' : BLOB.map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${L[i % 3]}"/>`).join("")}${s === 0 ? DOT.slice(0, 26).map(([x, y]) => `<circle cx="${680 + (x % 400)}" cy="${70 + (y % 200)}" r="7" fill="#fff" opacity=".85"/>`).join("") : ""}</g>
    ${s === 2 ? DOT.slice(0, 18).map(([x, y], i) => `<path d="M${640 + (x % 520)} ${478 + (y % 56)}q12-14 26 0-12 14-26 0" fill="${L[i % 3]}"/>`).join("") : ""}${s === 0 ? DOT.slice(0, 18).map(([x, y]) => `<circle cx="${640 + (x % 520)}" cy="${478 + (y % 60)}" r="5" fill="#ff9cc2"/>`).join("") : ""}
    ${k === 0 ? '<g class="wd" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"><path d="M60 190h330q46 0 46-36t-34-34-30 28"/><path d="M180 250h420q44 0 44 34t-32 32-28-24"/><path d="M20 320h260"/></g>' : ""}${k === 1 ? `<g class="rn" opacity=".6" stroke="#2a6fb0" stroke-width="5" stroke-linecap="round">${DOT.map(([x, y]) => `<path d="M${x} ${y}l-14 40"/>`).join("")}</g>` : ""}${k === 2 ? `<g class="sn" fill="#fff">${DOT.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${6 + (i % 3) * 3}"/>`).join("")}</g>` : ""}</svg>`; };
})();
