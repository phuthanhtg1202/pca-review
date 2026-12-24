/* HSK 3 Lesson 14, 这本书被别人借走了. All content of the review page and the presentation. Source: 新HSK教程 3, pages 124–132. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk3-lesson14-gone-from-the-shelf", course: "HSK 3", lesson: "Bài 14",
      title: "这本书被别人借走了", titlePy: "zhè běn shū bèi bié rén jiè zǒu le", titleVi: "Cuốn sách này bị người khác mượn mất rồi",
      hero: "这本书被别人借走了。", line: "Chạm vào một món trên kệ. Ơ, ai lấy mất rồi?",
      about: "这本书被别人借走了, 先去图书馆，然后去游泳, 紧张什么啊. Trang là một kệ gỗ trong thư viện: chạm vào món nào, món đó biến mất, tấm thẻ hiện ra ghi rõ ai đã lấy. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#74203f", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a wine-coloured library shelf from which things keep disappearing", navigation: "book spines standing on a shelf, the open lesson is pulled up", signature: "tap a thing, it is gone, a stamped loan card says who took it", fonts: ["Trirong","LXGW WenKai GB","Andika"], palette: ["#74203f","#3a0f20","#ffc9a3","#2f55d4","#ffffff"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "然": "rán", "信": "xìn", "表": "biǎo", "视": "shì", "谢谢": "xiè xie", "课文": "kè wén", "心": "xīn", "你们": "nǐ men", "大家": "dà jiā", "学生": "xué shēng", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "马": "mǎ", "我": "wǒ", "放": "fàng", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "同": "tóng", "再": "zài", "见": "jiàn", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "妈妈": "mā ma", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "两": "liǎng", "本": "běn", "书": "shū", "三": "sān", "六": "liù", "八": "bā", "今天": "jīn tiān", "喜欢": "xǐ huan", "不喜欢": "bù xǐ huan", "今": "jīn", "会": "huì", "菜": "cài", "新": "xīn", "去": "qù", "些": "xiē", "手机": "shǒu jī", "东西": "dōng xi", "怎么": "zěn me", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "电": "diàn", "影": "yǐng", "房间": "fáng jiān", "学校": "xué xiào", "前": "qián", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "那个": "nà ge", "那": "nà", "售货员": "shòu huò yuán", "块": "kuài", "水果": "shuǐ guǒ", "怎么样": "zěn me yàng", "贵": "guì", "女": "nǚ", "分": "fēn", "电影": "diàn yǐng", "一块": "yí kuài", "这本": "zhè běn", "这个": "zhè ge", "水": "shuǐ", "果": "guǒ", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "中文": "Zhōng wén", "他": "tā", "忙": "máng", "和": "hé", "爸爸": "bà ba", "没有": "méi yǒu", "呢": "ne", "做": "zuò", "饭": "fàn", "里": "li", "后": "hòu", "上": "shàng", "到": "dào", "吃饭": "chī fàn", "唱": "chàng", "歌": "gē", "唱歌": "chàng gē", "电视": "diàn shì", "看电视": "kàn diàn shì", "友": "yǒu", "朋": "péng", "时候": "shí hou", "什么时候": "shén me shí hou", "知道": "zhī dào", "不知道": "bù zhī dào", "找": "zhǎo", "车": "chē", "弟弟": "dì di", "睡觉": "shuì jiào", "睡": "shuì", "昨天": "zuó tiān", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "有没有": "yǒu méi yǒu", "不去": "bú qù", "姐姐": "jiě jie", "学生们": "xué shēng men", "觉": "jiào", "开": "kāi", "知": "zhī", "高": "gāo", "休息": "xiū xi", "日": "rì", "班": "bān", "下": "xià", "下雨": "xià yǔ", "雨": "yǔ", "了": "le", "来": "lái", "一点儿": "yì diǎn r", "回": "huí", "回家": "huí jiā", "喝": "hē", "看看": "kàn kan", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "打": "dǎ", "家月": "Jiā yuè", "月": "yuè", "晚饭": "wǎn fàn", "问题": "wèn tí", "一下": "yí xià", "服务员": "fú wù yuán", "给": "gěi", "明天": "míng tiān", "年": "nián", "写": "xiě", "都": "dōu", "说话": "shuō huà", "话": "huà", "听": "tīng", "字": "zì", "早": "zǎo", "晚": "wǎn", "下午": "xià wǔ", "很多": "hěn duō", "同学们": "tóng xué men", "时间": "shí jiān", "晚上": "wǎn shang", "时": "shí", "点儿": "diǎn r", "对不起": "duì bu qǐ", "没关系": "méi guān xi", "名字": "míng zi", "名": "míng", "叫": "jiào", "加": "jiā", "完": "wán", "哥哥": "gē ge", "口": "kǒu", "一起": "yì qǐ", "分钟": "fēn zhōng", "事": "shì", "下课": "xià kè", "家里": "jiā li", "钟": "zhōng", "只": "zhī", "游": "yóu", "间": "jiān", "帮": "bāng", "思": "si", "就": "jiù", "次": "cì", "懂": "dǒng", "意思": "yì si", "过": "guò", "教": "jiào", "但": "dàn", "啊": "a", "走": "zǒu", "起": "qǐ", "样": "yàng", "洗": "xǐ", "自己": "zì jǐ", "拿": "ná", "更": "gèng", "面": "miàn", "快": "kuài", "刘爷爷": "Liú yé ye", "爸": "bà", "生日": "shēng rì", "地": "de", "泳": "yǒng", "踢": "tī", "球": "qiú", "得": "de", "游泳": "yóu yǒng", "比": "bǐ", "但是": "dàn shì", "路": "lù", "咖啡": "kā fēi", "走路": "zǒu lù", "门": "mén", "词": "cí", "错": "cuò", "题": "tí", "笑": "xiào", "洗手": "xǐ shǒu", "上次": "shàng cì", "这次": "zhè cì", "开始": "kāi shǐ", "别": "bié", "休": "xiū", "息": "xi", "爷爷": "yé ye", "跟": "gēn", "几个": "jǐ gè", "那么": "nà me", "门口": "mén kǒu", "近": "jìn", "经常": "jīng cháng", "进": "jìn", "最": "zuì", "最近": "zuì jìn", "几天": "jǐ tiān", "踢球": "tī qiú", "儿": "ér", "出": "chū", "每": "měi", "每天": "měi tiān", "等": "děng", "乐": "lè", "记": "jì", "站": "zhàn", "一次": "yí cì", "唱得": "chàng de", "快乐": "kuài lè", "网": "wǎng", "累": "lèi", "上面": "shàng miàn", "可能": "kě néng", "上网": "shàng wǎng", "告诉": "gào su", "我们班": "wǒ men bān", "十个": "shí gè", "小李": "Xiǎo Lǐ", "房": "fáng", "舞": "wǔ", "远": "yuǎn", "起来": "qǐ lái", "有意思": "yǒu yì si", "跳舞": "tiào wǔ", "跳得": "tiào de", "票": "piào", "忘": "wàng", "长": "cháng", "张": "zhāng", "几次": "jǐ cì", "以后": "yǐ hòu", "做完": "zuò wán", "不到": "bú dào", "想到": "xiǎng dào", "见了": "jiàn le", "进去": "jìn qù", "快点儿": "kuài diǎn r", "出来": "chū lái", "买票": "mǎi piào", "坏": "huài", "坏了": "huài le", "周": "zhōu", "照": "zhào", "子": "zi", "瘦": "shòu", "不见": "bú jiàn", "带": "dài", "遇": "yù", "级": "jí", "方": "fāng", "又": "yòu", "咱们": "zán men", "办": "bàn", "特别": "tè bié", "先": "xiān", "以前": "yǐ qián", "游戏": "yóu xì", "什": "shén", "么": "me", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "我的": "wǒ de", "你的": "nǐ de", "你看": "nǐ kàn", "校": "xiào", "姐": "jiě", "一点儿也不": "yì diǎn r yě bù", "常": "cháng", "到了": "dào le", "告诉我": "gào su wǒ", "把": "bǎ", "不懂": "bù dǒng", "看不懂": "kàn bù dǒng", "差不多": "chà bu duō", "作业": "zuò yè", "遍": "biàn", "难": "nán", "差": "chà", "遇到": "yù dào", "讲": "jiǎng", "行": "xíng", "用": "yòng", "下周": "xià zhōu", "才": "cái", "自": "zì", "急": "jí", "很好": "hěn hǎo", "十二": "shí èr", "喜": "xǐ", "欢": "huān", "昨": "zuó", "早点儿": "zǎo diǎn r", "同事": "tóng shì", "园": "yuán", "关": "guān", "突": "tū", "胖": "pàng", "突然": "tū rán", "在家": "zài jiā", "十分钟": "shí fēn zhōng", "不多": "bù duō", "去吧": "qù ba", "雨伞": "yǔ sǎn", "每个": "měi gè", "地方": "dì fang", "刚才": "gāng cái", "新闻": "xīn wén", "伞": "sǎn", "借": "jiè", "常常": "cháng cháng", "图": "tú", "不用": "bú yòng", "欢迎": "huān yíng", "担": "dān", "开心": "kāi xīn", "参": "cān", "参加": "cān jiā", "一点": "yì diǎn", "晚会": "wǎn huì", "马上": "mǎ shàng", "卡": "kǎ", "打算": "dǎ suàn", "纸": "zhǐ", "相": "xiàng", "只有": "zhǐ yǒu", "骑": "qí", "一定": "yí dìng", "相机": "xiàng jī", "照相": "zhào xiàng", "难过": "nán guò", "结束": "jié shù", "安": "ān", "必": "bì", "不行": "bù xíng", "安静": "ān jìng", "必须": "bì xū", "自行车": "zì xíng chē", "极": "jí", "紧": "jǐn", "校园": "xiào yuán", "紧张": "jǐn zhāng", "静": "jìng", "目": "mù",
      "被": "bèi", "上车": "shàng chē", "有用": "yǒu yòng", "俩": "liǎ", "三十个": "sān shí gè", "好笑": "hǎo xiào", "找一找": "zhǎo yi zhǎo", "借走": "jiè zǒu", "别人": "bié rén", "今天还": "jīn tiān huán", "还书": "huán shū", "书名": "shū míng", "两节": "liǎng jié", "写在": "xiě zài", "好几次": "hǎo jǐ cì", "借给": "jiè gěi", "忙得很": "máng de hěn", "等等": "děng deng", "校园卡": "xiào yuán kǎ", "不见了": "bú jiàn le", "进不去": "jìn bu qù", "想想": "xiǎng xiang", "上一次": "shàng yí cì", "放在": "fàng zài", "还得": "hái děi", "找到": "zhǎo dào", "找不到": "zhǎo bu dào", "一个人": "yí gè rén", "一个": "yí gè", "一想到": "yì xiǎng dào", "那么多": "nà me duō", "又唱又跳": "yòu chàng yòu tiào", "极了": "jí le", "累坏了": "lèi huài le", "叫起来": "jiào qi lai", "一块儿": "yí kuài r", "十二点": "shí èr diǎn", "一遍": "yí biàn", "过几天": "guò jǐ tiān", "名人": "míng rén", "吃了": "chī le", "骑走": "qí zǒu", "拿走": "ná zǒu", "喝了": "hē le", "忘在": "wàng zài", "照相机": "zhào xiàng jī", "叫错": "jiào cuò", "门票": "mén piào", "看完": "kàn wán", "还没": "hái méi", "还没有": "hái méi yǒu", "还给": "huán gěi", "看起来": "kàn qi lai", "担心": "dān xīn", "马上就到": "mǎ shàng jiù dào", "一会儿": "yí huì r", "看懂": "kàn dǒng", "还": "hái", "电影票": "diàn yǐng piào", "说错": "shuō cuò", "词典": "cí diǎn", "最好": "zuì hǎo", "节": "jié", "图书馆": "tú shū guǎn", "故事": "gù shi", "然后": "rán hòu", "报纸": "bào zhǐ", "忘记": "wàng jì", "电子书": "diàn zǐ shū", "女生": "nǚ shēng", "表演": "biǎo yǎn", "节目": "jié mù", "怎么办": "zěn me bàn", "校长": "xiào zhǎng", "面前": "miàn qián", "有些": "yǒu xiē", "相信": "xiāng xìn", "新年": "xīn nián", "班级": "bān jí", "跳": "tiào", "留学生": "liú xué shēng", "最后": "zuì hòu", "网站": "wǎng zhàn", "视频": "shì pín",
    },

    cast: {
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      anni: { zh: "安妮", vi: "Annie", image: "../_cast/assets/img/face-anni.webp", voice: "zh-CN-XiaoxiaoNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "被别人借走了", tone: "bèi bié rén jiè zǒu le", title: "Nhờ trả sách hộ", say: "我去了好几次图书馆，这本书都被别人借走了。", map: "被别人借走了", app: "Nhà ăn",
        place: "Ở nhà ăn trong trường, Lý Văn và Bạch Gia Nguyệt trò chuyện.", image: img("scene-1"), book: "Sách trang 125 và 126",
        dialogue: [
          ["liwen", "我借的这本词典最好今天还，但是我没时间去。", "Quyển từ điển mình mượn tốt nhất phải trả hôm nay, nhưng mình không có thời gian đi."],
          ["jiayue", "下午我只有两节课，可以帮你去图书馆还书。", "Chiều nay mình chỉ có hai tiết, mình đi thư viện trả giúp bạn được."],
          ["liwen", "那太谢谢了。你能再帮我借本书吗？", "Cảm ơn bạn nhiều. Bạn mượn giúp mình một cuốn nữa được không?"],
          ["jiayue", "行，你告诉我书名。", "Được, bạn cho mình biết tên sách."],
          ["liwen", "我把名字写在纸上吧。我去了好几次图书馆，这本书都被别人借走了。", "Để mình viết tên ra giấy. Mình đến thư viện mấy lần rồi, lần nào sách cũng bị người khác mượn mất."],
          ["jiayue", "《名人的故事》？我有这本书。明天我借给你吧。", "“Chuyện người nổi tiếng” à? Mình có cuốn này. Mai mình cho bạn mượn."],
        ],
        words: [
          { zh: "词典", py: "cídiǎn", pos: "danh từ", vi: "từ điển", en: "dictionary", hv: "từ điển", image: img("w-cidian"), ex: [["这本词典很有用。", "Quyển từ điển này rất có ích."]] },
          { zh: "最好", py: "zuìhǎo", pos: "phó từ", vi: "tốt nhất là, nên", en: "had better", hv: "tối hảo", image: img("w-zuihao"), ex: [["你最好早点儿睡。", "Bạn nên ngủ sớm thì hơn."]] },
          { zh: "节", py: "jié", pos: "lượng từ", vi: "tiết (học)", en: "class period", hv: "tiết", image: img("w-jie"), ex: [["今天有三节课。", "Hôm nay có ba tiết học."]] },
          { zh: "图书馆", py: "túshūguǎn", pos: "danh từ", vi: "thư viện", en: "library", hv: "đồ thư quán", image: img("w-tushuguan"), ex: [["图书馆里很安静。", "Trong thư viện rất yên tĩnh."]] },
          { zh: "被", py: "bèi", pos: "giới từ", vi: "bị, được (ai làm gì)", en: "by (passive)", hv: "bị", image: img("w-bei"), ex: [["我的伞被人拿走了。", "Ô của tôi bị người ta lấy mất."]] },
          { zh: "名人", py: "míngrén", pos: "danh từ", vi: "người nổi tiếng", en: "celebrity", hv: "danh nhân", image: img("w-mingren"), ex: [["他是一个名人。", "Ông ấy là người nổi tiếng."]] },
          { zh: "故事", py: "gùshi", pos: "danh từ", vi: "câu chuyện", en: "story", hv: "cố sự", image: img("w-gushi"), ex: [["妈妈给我讲故事。", "Mẹ kể chuyện cho tôi nghe."]] },
        ],
        grammar: [
          { title: "被 1: bị, được ai làm gì", formula: ["cái gì", "被 + ai", "động từ + 了/走了"], image: img("w-bei"),
            vi: "Kể chuyện xảy ra với đồ vật. Có thể bỏ người đứng sau 被.",
            arrows: [
              { from: "别人借走了这本书。", to: "这本书被别人借走了。", why: "Cuốn sách đứng đầu câu." },
              { from: "弟弟吃了水果。", to: "水果被弟弟吃了。", why: "Hoa quả bị em ăn mất." },
              { from: "水果被弟弟可能吃了。", to: "水果可能被弟弟吃了。", why: "可能, 没, 常常 đứng trước 被.", fix: true },
            ],
            ex: [["我们俩经常被叫错名字。", "Hai chúng tôi hay bị gọi nhầm tên."]],
            build: [["我的", "của tôi"], ["自行车", "xe đạp"], ["被哥哥", "bị anh trai"], ["骑走了。", "đạp đi mất"]], buildVi: "Xe đạp của tôi bị anh trai đạp đi mất rồi.",
          },
        ],
        strokes: ["被", "借"],
      },
      {
        id: "2", time: "课文 2", zh: "先借书，然后游泳", tone: "xiān jiè shū, rán hòu yóu yǒng", title: "Thẻ thư viện đâu rồi?", say: "我要先去图书馆借书，然后去游泳。", map: "先借书，然后游泳", app: "Sân trường",
        place: "Ở trong trường, Bạch Gia Nguyệt và An Ni trò chuyện.", image: img("scene-2"), book: "Sách trang 126 đến 128",
        dialogue: [
          ["anni", "今天下课早，你一会儿做什么？", "Hôm nay tan học sớm, lát nữa bạn làm gì?"],
          ["jiayue", "我今天忙得很，要先去图书馆借书，然后去游泳。", "Hôm nay mình bận lắm, phải đến thư viện mượn sách trước, sau đó đi bơi."],
          ["anni", "咱们一起走吧，我想去图书馆看看中文报纸。", "Mình đi cùng nhé, mình muốn đến thư viện xem báo tiếng Trung."],
          ["jiayue", "等等，我的校园卡不见了，没有卡进不去图书馆。", "Khoan, thẻ sinh viên của mình đâu mất rồi, không có thẻ thì không vào thư viện được."],
          ["anni", "你想想上一次用是什么时候？", "Bạn nhớ xem lần trước dùng là khi nào?"],
          ["jiayue", "我忘记了，可能被我放在家里了。", "Mình quên rồi, có lẽ mình để ở nhà."],
          ["anni", "进不去图书馆也没关系，上网看看有没有电子书。", "Không vào được thư viện cũng không sao, lên mạng xem có sách điện tử không."],
          ["jiayue", "不行，我必须去，我还得帮李文还书呢。", "Không được, mình phải đi, mình còn phải trả sách giúp Lý Văn nữa."],
        ],
        words: [
          { zh: "然后", py: "ránhòu", pos: "liên từ", vi: "sau đó, rồi", en: "then", hv: "nhiên hậu", image: img("w-ranhou"), ex: [["先洗手，然后吃饭。", "Rửa tay trước rồi ăn cơm."]] },
          { zh: "报纸", py: "bàozhǐ", pos: "danh từ", vi: "báo (giấy)", en: "newspaper", hv: "báo chỉ", image: img("w-baozhi"), ex: [["爷爷每天看报纸。", "Ông ngày nào cũng đọc báo."]] },
          { zh: "忘记", py: "wàngjì", pos: "động từ", vi: "quên", en: "forget", hv: "vong ký", image: img("w-wangji"), ex: [["别忘记带书。", "Đừng quên mang sách."]] },
          { zh: "电子书", py: "diànzǐshū", pos: "danh từ", vi: "sách điện tử", en: "e-book", hv: "điện tử thư", image: img("w-dianzishu"), ex: [["我用手机看电子书。", "Tôi đọc sách điện tử trên điện thoại."]] },
        ],
        grammar: [
          { title: "先……，再/然后……: trước tiên … rồi …", formula: ["ai", "先 + việc trước", "再/然后 + việc sau"], image: img("w-ranhou"),
            vi: "Kể hai việc theo thứ tự.",
            arrows: [
              { from: "我借书。我去游泳。", to: "我先借书，然后去游泳。", why: "Mượn sách trước." },
              { from: "你买门票。你来找我。", to: "你先买门票，再来找我。", why: "Mua vé trước." },
              { from: "先我去图书馆，然后去游泳。", to: "我先去图书馆，然后去游泳。", why: "先 đứng sau người.", fix: true },
            ],
            ex: [["你们先回房间休息一会儿，然后再出来吃晚饭。", "Các bạn về phòng nghỉ một lát trước rồi ra ăn tối."]],
          },
        ],
        chain: { frame: "下课以后，我先___，然后回家。", vi: "Tan học bạn làm gì trước?", title: "Tan học, tôi … trước rồi về nhà.", items: [["去图书馆", "Tan học, tôi đến thư viện trước rồi về nhà."], ["买水果", "Tan học, tôi mua hoa quả trước rồi về nhà."], ["踢球", "Tan học, tôi đá bóng trước rồi về nhà."]] },
        strokes: ["然", "忘"],
      },
      {
        id: "3", time: "课文 3", zh: "紧张什么啊", tone: "jǐn zhāng shén me a", title: "Dạ hội của trường", say: "紧张什么啊，我们都喜欢听你唱歌。", map: "紧张什么啊", app: "Bữa trưa",
        place: "Ở nhà ăn trong trường, Lý Văn và Bạch Gia Nguyệt vừa ăn vừa trò chuyện.", image: img("scene-3"), book: "Sách trang 128 và 129",
        dialogue: [
          ["liwen", "下周学校有晚会，你知道吗？", "Tuần sau trường có dạ hội, bạn biết không?"],
          ["jiayue", "知道，我和几个女生要表演一个节目。你也参加吗？", "Biết chứ, mình với mấy bạn nữ sẽ diễn một tiết mục. Bạn cũng tham gia à?"],
          ["liwen", "我想唱中文歌，但是还没找到人一起表演，不知道怎么办。", "Mình muốn hát bài tiếng Trung, nhưng chưa tìm được người diễn cùng, không biết làm sao."],
          ["jiayue", "找不到人，你就一个人唱吧。", "Không tìm được ai thì bạn hát một mình đi."],
          ["liwen", "一想到要在校长、老师和那么多同学面前表演，我就有些紧张。", "Cứ nghĩ đến chuyện diễn trước mặt hiệu trưởng, thầy cô và bao nhiêu bạn học là mình hơi run."],
          ["jiayue", "紧张什么啊，我们都喜欢听你唱歌，你要相信自己。", "Run gì chứ, bọn mình đều thích nghe bạn hát, bạn phải tin vào mình."],
        ],
        words: [
          { zh: "女生", py: "nǚshēng", pos: "danh từ", vi: "bạn nữ, nữ sinh", en: "girl student", hv: "nữ sinh", image: img("w-nvsheng"), ex: [["我们班有十个女生。", "Lớp tôi có mười bạn nữ."]] },
          { zh: "表演", py: "biǎoyǎn", pos: "động từ", vi: "biểu diễn", en: "perform", hv: "biểu diễn", image: img("w-biaoyan"), ex: [["她表演得很好。", "Bạn ấy biểu diễn rất hay."]] },
          { zh: "节目", py: "jiémù", pos: "danh từ", vi: "tiết mục, chương trình", en: "programme", hv: "tiết mục", image: img("w-jiemu"), ex: [["这个节目很有意思。", "Tiết mục này rất thú vị."]] },
          { zh: "怎么办", py: "zěnmebàn", pos: "cụm từ", vi: "làm thế nào, làm sao", en: "what to do", hv: "chẩm ma biện", image: img("w-zenmeban"), ex: [["下雨了，怎么办？", "Mưa rồi, làm sao đây?"]] },
          { zh: "校长", py: "xiàozhǎng", pos: "danh từ", vi: "hiệu trưởng", en: "principal", hv: "hiệu trưởng", image: img("w-xiaozhang"), ex: [["校长在门口欢迎我们。", "Hiệu trưởng chào đón chúng tôi ở cổng."]] },
          { zh: "面前", py: "miànqián", pos: "danh từ", vi: "trước mặt", en: "in front of", hv: "diện tiền", image: img("w-mianqian"), ex: [["我不喜欢在很多人面前说话。", "Tôi không thích nói trước mặt nhiều người."]] },
          { zh: "有些", py: "yǒuxiē", pos: "phó từ", vi: "hơi, có phần", en: "somewhat", hv: "hữu ta", image: img("w-youxie"), ex: [["我今天有些累。", "Hôm nay tôi hơi mệt."]] },
          { zh: "相信", py: "xiāngxìn", pos: "động từ", vi: "tin, tin tưởng", en: "believe", hv: "tương tín", image: img("w-xiangxin"), ex: [["我相信你。", "Tôi tin bạn."]] },
        ],
        grammar: [
          { title: "X 什么（啊）: … gì chứ", formula: ["từ người kia vừa nói", "什么啊", "lý do"], image: img("w-xiangxin"),
            vi: "An ủi, gạt bớt nỗi lo của người nói.",
            arrows: [
              { from: "我有些紧张。", to: "紧张什么啊，你唱得很好。", why: "Đừng run." },
              { from: "快点儿走吧。", to: "急什么啊，马上就到了。", why: "Vội gì chứ." },
              { from: "什么紧张啊，你唱得很好。", to: "紧张什么啊，你唱得很好。", why: "什么 đứng sau từ được nhắc lại.", fix: true },
            ],
            ex: [["胖什么啊，你看起来不胖也不瘦。", "Béo gì mà béo, trông bạn không béo cũng không gầy."]],
          },
        ],
        strokes: ["信", "表"],
      },
      {
        id: "4", time: "课文 4", zh: "新年晚会", tone: "xīn nián wǎn huì", title: "Dạ hội năm mới", say: "最后老师和校长也被叫起来一块儿跳。", map: "新年晚会", app: "Nhật ký",
        place: "Ở nhà, Bạch Gia Nguyệt viết nhật ký.", image: img("scene-4"), book: "Sách trang 130 đến 132", letter: "nhật ký của Bạch Gia Nguyệt",
        dialogue: [
          ["jiayue", "昨天是我们学校的新年晚会，每个班级的同学都表演节目了。", "Hôm qua là dạ hội năm mới của trường tôi, lớp nào cũng có bạn biểu diễn tiết mục."],
          ["jiayue", "晚会是八点开始的，差不多十二点才结束。我一个晚上跟大家一起又唱又跳，开心极了，也累坏了。", "Dạ hội bắt đầu lúc tám giờ, gần mười hai giờ mới kết thúc. Cả tối tôi hát nhảy với mọi người, vui hết cỡ, mà cũng mệt lử."],
          ["jiayue", "我最喜欢的节目是留学生们跳舞，最后老师和校长也被叫起来一块儿跳，特别有意思。", "Tiết mục tôi thích nhất là các bạn du học sinh nhảy, cuối cùng thầy cô và hiệu trưởng cũng bị gọi lên nhảy cùng, vui lắm."],
          ["jiayue", "过几天学校的网站上会有晚会的视频，我打算再看一遍。", "Vài hôm nữa trên trang web của trường sẽ có video dạ hội, tôi định xem lại một lần nữa."],
        ],
        words: [
          { zh: "新年", py: "xīnnián", pos: "danh từ", vi: "năm mới", en: "New Year", hv: "tân niên", image: img("w-xinnian"), ex: [["新年快乐！", "Chúc mừng năm mới!"]] },
          { zh: "班级", py: "bānjí", pos: "danh từ", vi: "lớp (ở trường)", en: "class", hv: "ban cấp", image: img("w-banji"), ex: [["我们班级有三十个人。", "Lớp chúng tôi có ba mươi người."]] },
          { zh: "跳", py: "tiào", pos: "động từ", vi: "nhảy", en: "jump", hv: "khiêu", image: img("w-tiao"), ex: [["他跳得很高。", "Cậu ấy nhảy rất cao."]] },
          { zh: "留学生", py: "liúxuéshēng", pos: "danh từ", vi: "du học sinh", en: "international student", hv: "lưu học sinh", image: img("w-liuxuesheng"), ex: [["我们学校有很多留学生。", "Trường tôi có nhiều du học sinh."]] },
          { zh: "最后", py: "zuìhòu", pos: "danh từ", vi: "cuối cùng", en: "in the end; last", hv: "tối hậu", image: img("w-zuihou"), ex: [["最后我们一起唱歌。", "Cuối cùng chúng tôi cùng hát."]] },
          { zh: "一块儿", py: "yíkuàir", pos: "phó từ", vi: "cùng nhau", en: "together", hv: "nhất khối nhi", image: img("w-yikuair"), ex: [["咱们一块儿走吧。", "Mình đi cùng nhau nhé."]] },
          { zh: "网站", py: "wǎngzhàn", pos: "danh từ", vi: "trang web", en: "website", hv: "võng trạm", image: img("w-wangzhan"), ex: [["我在网站上买书。", "Tôi mua sách trên trang web."]] },
          { zh: "视频", py: "shìpín", pos: "danh từ", vi: "video", en: "video", hv: "thị tần", image: img("w-shipin"), ex: [["这个视频很好笑。", "Video này rất buồn cười."]] },
        ],
        grammar: [
        ],
        fill: [
          ["你今天看起来___难过，遇到什么问题了？", "有些", "Hôm nay trông bạn hơi buồn, gặp chuyện gì à?"],
          ["她看不懂中文报纸，你___把那个新闻给她讲一下。", "最好", "Bạn ấy không đọc được báo tiếng Trung, bạn nên kể tin đó cho bạn ấy."],
          ["你要___自己，这次一定能比上次更好！", "相信", "Bạn phải tin vào mình, lần này nhất định tốt hơn lần trước!"],
          ["我刚才想说什么？突然就___了。", "忘记", "Vừa nãy mình định nói gì nhỉ? Tự nhiên quên mất."],
          ["我不喜欢在很多人___表演。", "面前", "Tôi không thích biểu diễn trước mặt nhiều người."],
        ],
        look: [
          { image: img("look-1"), zh: "明天的晚会我要___一个节目。", a: "表演", vi: "Dạ hội ngày mai tôi sẽ diễn một tiết mục." },
          { image: img("look-2"), zh: "那本书___我朋友借走了。", a: "被", vi: "Cuốn đó bị bạn tôi mượn mất rồi." },
          { image: img("look-3"), zh: "我先听故事，___睡觉。", a: "然后", vi: "Tôi nghe kể chuyện trước rồi đi ngủ." },
          { image: img("look-4"), zh: "紧张___啊，大家都会喜欢的！", a: "什么", vi: "Run gì chứ, mọi người sẽ thích mà!" },
        ],
        pairTitle: "Một ngày xui xẻo",
        pair: [["你怎么了？看起来有些难过。", "Bạn sao thế? Trông hơi buồn."], ["我的自行车被别人骑走了。", "Xe đạp của mình bị người ta đạp đi mất."], ["担心什么啊，我们先找一找，然后告诉老师。", "Lo gì chứ, mình đi tìm trước đã, rồi báo thầy cô."], ["好，咱们一块儿去吧！", "Ừ, mình cùng đi nhé!"]],
        strokes: ["最", "视"],
      },
    ],

    walk: {
      intro: "Sáu tấm thẻ mượn đang chờ đóng dấu. Mỗi câu đúng là một con dấu.", got: "Cộp! Đóng dấu rồi!",
      stops: [
        { time: "Quầy mượn sách", vi: "Nói sách bị người khác mượn mất.", a: "这本书被别人借走了。", o: ["别人被这本书借走了。","这本书借走被别人了。"] },
        { time: "Nhà ăn", vi: "Nói hoa quả có lẽ bị em ăn mất.", a: "水果可能被弟弟吃了。", o: ["水果被弟弟可能吃了。","弟弟可能被水果吃了。"] },
        { time: "Cổng thư viện", vi: "Nói mượn sách trước rồi đi bơi.", a: "我先借书，然后去游泳。", o: ["先我借书，去然后游泳。","我然后借书，先去游泳。"] },
        { time: "Sau cánh gà", vi: "Bạn bảo bạn ấy run. Hãy an ủi.", a: "紧张什么啊，你唱得很好！", o: ["什么紧张啊，你唱得很好！","紧张啊什么，你唱得很好！"] },
        { time: "Sân khấu", vi: "Nói mình sẽ diễn một tiết mục.", a: "我要表演一个节目。", o: ["我要一个表演节目。","我要节目一个表演。"] },
        { time: "Phòng máy", vi: "Nói sẽ xem lại video một lần.", a: "我打算再看一遍视频。", o: ["我再打算视频看一遍。","我打算一遍再看视频。"] },
      ],
      all: "Sáu tấm thẻ đều có dấu. Bạn là khách quen của thư viện rồi!", some: "Mới có {n} con dấu. Đi lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Kể đồ vật bị ai lấy.", "我的书被别人借走了。"],
      ["Kể hai việc theo thứ tự.", "我先去图书馆，然后去游泳。"],
      ["An ủi bạn đang lo.", "紧张什么啊，我相信你！"],
      ["Khuyên bạn nên làm gì.", "你最好早点儿睡。"],
      ["Nói quên mất rồi.", "对不起，我忘记了。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Cuốn sách này bị người khác mượn mất rồi.", a: "这本书被别人借走了。", o: ["别人被这本书借走了。","这本书别人被借走了。"] },
      { id: "q2", l: 1, mode: "listen", say: "下午我只有两节课，可以帮你去图书馆还书。", q: "Nghe. Bạn ấy sẽ giúp gì?", a: "trả sách", o: ["mua sách","dạy học"] },
      { id: "q3", l: 1, mode: "order", q: "Hoa quả có lẽ bị em trai ăn mất.", a: ["水果","可能","被弟弟","吃了。"] },
      { id: "q4", l: 1, mode: "mc", q: "我借的词典___今天还。", a: "最好", o: ["最后","最近"] },
      { id: "q5", l: 1, mode: "tone", say: "图书馆", q: "Nghe và chọn pinyin đúng.", a: "túshūguǎn", o: ["tǔshūguán","túshǔguàn"] },
      { id: "q6", l: 1, mode: "tf", q: "白家月有《名人的故事》这本书。", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "我的自行车___哥哥骑走了。", a: "被", o: ["把","给"] },
      { id: "q8", l: 2, mode: "mc", q: "Tôi mượn sách trước rồi đi bơi.", a: "我先借书，然后去游泳。", o: ["先我借书，然后去游泳。","我然后借书，先去游泳。"] },
      { id: "q9", l: 2, mode: "listen", say: "等等，我的校园卡不见了。", q: "Nghe. Bạn ấy mất gì?", a: "thẻ sinh viên", o: ["điện thoại","tờ báo"] },
      { id: "q10", l: 2, mode: "order", q: "Bạn mua vé trước rồi đến tìm tôi.", a: ["你","先","去买门票，","再","来找我。"] },
      { id: "q11", l: 2, mode: "mc", q: "对不起，我___带书了。", a: "忘记", o: ["相信","表演"] },
      { id: "q12", l: 2, mode: "tone", say: "报纸", q: "Nghe và chọn pinyin đúng.", a: "bàozhǐ", o: ["bǎozhì","bāozhǐ"] },
      { id: "q13", l: 2, mode: "tf", q: "白家月不用去图书馆。", a: "Sai", why: "她还得帮李文还书。" },
      { id: "q14", l: 2, mode: "mc", q: "没有卡，___图书馆。", a: "进不去", o: ["不进去","进去不"] },
      { id: "q15", l: 3, mode: "mc", q: "我有些紧张。", a: "紧张什么啊，你要相信自己！", o: ["什么紧张啊，你要相信自己！","紧张怎么啊，你要相信自己！"] },
      { id: "q16", l: 3, mode: "listen", say: "我和几个女生要表演一个节目。", q: "Nghe. Bạn ấy sẽ làm gì?", a: "diễn một tiết mục", o: ["đi mua sách","xem phim"] },
      { id: "q17", l: 3, mode: "order", q: "Bọn mình đều thích nghe bạn hát.", a: ["我们","都","喜欢","听你唱歌。"] },
      { id: "q18", l: 3, mode: "mc", q: "还没找到人一起表演，___？", a: "怎么办", o: ["怎么样","什么啊"] },
      { id: "q19", l: 3, mode: "tone", say: "相信", q: "Nghe và chọn pinyin đúng.", a: "xiāngxìn", o: ["xiǎngxìn","xiángxīn"] },
      { id: "q20", l: 3, mode: "tf", q: "李文想唱中文歌。", a: "Đúng" },
      { id: "q21", l: 3, mode: "mc", q: "我不喜欢在很多人___唱歌。", a: "面前", o: ["上面","以前"] },
      { id: "q22", l: 4, mode: "mc", q: "Cuối cùng thầy cô cũng bị gọi lên nhảy.", a: "最后老师也被叫起来跳。", o: ["最后老师也叫被起来跳。","被最后老师也叫起来跳。"] },
      { id: "q23", l: 4, mode: "listen", say: "晚会是八点开始的，差不多十二点才结束。", q: "Nghe. Mấy giờ kết thúc?", a: "gần 12 giờ", o: ["8 giờ","10 giờ"] },
      { id: "q24", l: 4, mode: "order", q: "Tôi định xem lại một lần nữa.", a: ["我","打算","再","看一遍。"] },
      { id: "q25", l: 4, mode: "mc", q: "学校的___上有晚会的视频。", a: "网站", o: ["报纸","班级"] },
      { id: "q26", l: 4, mode: "tone", say: "视频", q: "Nghe và chọn pinyin đúng.", a: "shìpín", o: ["shípīn","shǐpín"] },
      { id: "q27", l: 4, mode: "tf", q: "白家月最喜欢留学生跳舞的节目。", a: "Đúng" },
      { id: "q28", l: 4, mode: "mc", q: "咱们___去看表演吧！", a: "一块儿", o: ["一会儿","一点儿"] },
    ],

    /* the thing, who, what happened, Vietnamese, picture */
    gone: [["词典", "同学", "借走了", "Từ điển bị bạn cùng lớp mượn mất rồi.", "dict"], ["水果", "弟弟", "吃了", "Hoa quả bị em trai ăn mất rồi.", "fruit"], ["自行车", "哥哥", "骑走了", "Xe đạp bị anh trai đạp đi mất rồi.", "bike"], ["咖啡", "爸爸", "喝了", "Cà phê bị bố uống mất rồi.", "cup"], ["照相机", "我", "忘在家里了", "Máy ảnh bị tôi để quên ở nhà rồi.", "cam"], ["雨伞", "姐姐", "拿走了", "Ô bị chị gái lấy mất rồi.", "umb"]],
    steps: [["洗手", "吃饭", "Rửa tay trước rồi ăn cơm."], ["做完作业", "看电视", "Làm xong bài tập trước rồi xem tivi."], ["买票", "上车", "Mua vé trước rồi lên xe."], ["听故事", "睡觉", "Nghe kể chuyện trước rồi đi ngủ."]],
    calm: [["我很紧张。", "紧张", "你唱得很好！", "Run gì chứ, bạn hát hay lắm!"], ["这个菜太贵了。", "贵", "今天是你的生日！", "Đắt gì chứ, hôm nay sinh nhật bạn mà!"], ["那个地方太远了。", "远", "走路十分钟就到了。", "Xa gì chứ, đi bộ mười phút là tới."], ["我最近胖了很多。", "胖", "你一点儿也不胖！", "Béo gì chứ, bạn chẳng béo chút nào!"], ["快点儿走吧！", "急", "马上就到了。", "Vội gì chứ, sắp tới rồi."]],
  };
  const U = window.PCA_UNIT;
  U.goneSay = (g) => `${g[0]}被${g[1]}${g[2]}。`; U.stepSay = (t) => `先${t[0]}，然后${t[1]}。`; U.calmSay = (t) => `${t[1]}什么啊，${t[2]}`;
  U.extraSay = [...U.gone.map(U.goneSay), ...U.gone.map((g) => `${g[0]}呢？`), ...U.steps.map(U.stepSay), ...U.calm.map((t) => t[0]), ...U.calm.map(U.calmSay), "东西都在。", "书呢？", "我的卡不见了！", "我有些紧张……", "新年快乐！", "我相信你！"];
  /* six things on the shelf, 120 x 120, standing on y = 116 */
  const D = "#3a0f20", P = "#ffc9a3", B = "#2f55d4", W = "#ffffff", R = "#e8505b", G = "#2e9e7a", Y = "#ffd35c";
  const I = {
    dict: `<path d="M22 14h66q10 0 10 10v92H30q-10 0-10-10V20q0-6 2-6z" fill="${B}"/><path d="M30 98h68v18H30q-9 0-9-9t9-9z" fill="${W}"/><path d="M30 107h66" stroke="${P}" stroke-width="3"/><rect x="40" y="32" width="40" height="22" rx="3" fill="${Y}"/>`,
    fruit: `<circle cx="42" cy="66" r="24" fill="${R}"/><circle cx="80" cy="66" r="24" fill="#f28c28"/><circle cx="60" cy="44" r="22" fill="${G}"/><path d="M60 24q2-12 12-14" stroke="${D}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M12 74h96q-4 42-48 42T12 74z" fill="${W}"/><path d="M14 88h92" stroke="${B}" stroke-width="5"/>`,
    bike: `<circle cx="28" cy="90" r="23" fill="none" stroke="${W}" stroke-width="7"/><circle cx="92" cy="90" r="23" fill="none" stroke="${W}" stroke-width="7"/><path d="M28 90l18-36h34l12 36M46 54l16 36h-34M62 90l18-36-5-14h12M46 54l-5-12M32 42h18" fill="none" stroke="${Y}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
    cup: `<path d="M22 50h66v36q0 30-33 30T22 86z" fill="${W}"/><path d="M88 60q20 0 18 16T86 92" fill="none" stroke="${W}" stroke-width="8"/><path d="M28 50h54v8H28z" fill="#8a4a24"/><path d="M42 38q-8-10 0-20M66 38q-8-10 0-20" fill="none" stroke="${P}" stroke-width="6" stroke-linecap="round"/><path d="M22 78h66" stroke="${R}" stroke-width="7"/>`,
    cam: `<path d="M10 42h100v74H10zM38 28h44l8 14H30z" fill="${D}"/><path d="M10 58h100v14H10z" fill="${R}"/><circle cx="60" cy="78" r="27" fill="${W}"/><circle cx="60" cy="78" r="18" fill="${B}"/><circle cx="54" cy="72" r="6" fill="${W}"/><circle cx="98" cy="50" r="5" fill="${Y}"/>`,
    umb: `<path d="M8 66q4-50 52-54 48 4 52 54-9-10-18 0-8-10-17 0-8-10-17 0-8-10-17 0-9-10-17 0-9-10-18 0z" fill="${Y}"/><path d="M60 12q-26 18-17 54M60 12q26 18 17 54" stroke="${D}" stroke-width="3" fill="none" opacity=".5"/><path d="M60 60v42q0 13 12 13t12-12" fill="none" stroke="${W}" stroke-width="7" stroke-linecap="round"/>` };
  U.thing = (k) => `<svg class="th" viewBox="0 0 120 120" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${I[k]}</svg>`;
})();
