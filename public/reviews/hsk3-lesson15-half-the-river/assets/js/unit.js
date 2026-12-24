/* HSK 3 Lesson 15, 我是半个南京人. All content of the review page and the presentation. Source: 新HSK教程 3, pages 133–143. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk3-lesson15-half-the-river", course: "HSK 3", lesson: "Bài 15",
      title: "我是半个南京人", titlePy: "wǒ shì bàn gè Nán jīng rén", titleVi: "Tôi là một nửa người Nam Kinh",
      hero: "我是半个南京人。", line: "Chạm vào một nơi, con thuyền sẽ xuôi dòng đưa bạn tới.",
      about: "在我看来, 根据天气选择衣服, 一点儿一点儿给您讲, 不一会儿. Trang là dòng sông vàng chảy giữa hai nửa thành phố: chạm vào nơi nào, thuyền trôi tới đó và người ở đó nói mình nghĩ gì. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#1f6b4a", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a page cut in two halves by one long yellow river", navigation: "smooth stones lying in the river", signature: "tap a place, the boat floats down to it and the people there tell their opinion", fonts: ["Pridi","LXGW WenKai GB","Andika"], palette: ["#1f6b4a","#f2b632","#bfe0b4","#d4502a","#ffffff"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "南": "nán", "解": "jiě", "经": "jīng", "课文": "kè wén", "心": "xīn", "学生": "xué shēng", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "马": "mǎ", "我": "wǒ", "放": "fàng", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "不是": "bú shì", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "七": "qī", "一": "yī", "几": "jǐ", "请": "qǐng", "妈妈": "mā ma", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "多少": "duō shao", "孩子": "hái zi", "一个": "yí gè", "两个": "liǎng gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "本": "běn", "书": "shū", "五": "wǔ", "六": "liù", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "会": "huì", "新": "xīn", "真": "zhēn", "去": "qù", "些": "xiē", "哪儿": "nǎ r", "东西": "dōng xi", "非常": "fēi cháng", "怎么": "zěn me", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "前": "qián", "胡医生": "Hú yī shēng", "作": "zuò", "那": "nà", "玩": "wán", "边": "biān", "售货员": "shòu huò yuán", "钱": "qián", "这些": "zhè xiē", "少": "shǎo", "衣服": "yī fu", "件": "jiàn", "这件": "zhè jiàn", "怎么样": "zěn me yàng", "这家": "zhè jiā", "不太": "bú tài", "这个": "zhè ge", "一些": "yì xiē", "水": "shuǐ", "衣": "yī", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "还": "hái", "和": "hé", "没有": "méi yǒu", "岁": "suì", "做": "zuò", "它": "tā", "饭": "fàn", "超市": "chāo shì", "他们": "tā men", "坐": "zuò", "里": "li", "后": "hòu", "上": "shàng", "到": "dào", "学习": "xué xí", "读书": "dú shū", "读": "dú", "友": "yǒu", "朋": "péng", "时候": "shí hou", "知道": "zhī dào", "不知道": "bù zhī dào", "大学": "dà xué", "起床": "qǐ chuáng", "那里": "nà lǐ", "哪里": "nǎ lǐ", "昨天": "zuó tiān", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "学生们": "xué shēng men", "孩子们": "hái zi men", "觉": "jiào", "床": "chuáng", "开": "kāi", "知": "zhī", "高": "gāo", "杨": "Yáng", "工作": "gōng zuò", "同乐": "Tóng lè", "班": "bān", "半": "bàn", "下": "xià", "外": "wài", "漂亮": "piào liang", "工": "gōng", "天气": "tiān qì", "这里": "zhè lǐ", "了": "le", "觉得": "jué de", "冷": "lěng", "雪": "xuě", "来": "lái", "一点儿": "yì diǎn r", "看看": "kàn kan", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "晚饭": "wǎn fàn", "一下": "yí xià", "服务员": "fú wù yuán", "给": "gěi", "太多了": "tài duō le", "中国": "Zhōng guó", "国": "guó", "年": "nián", "都": "dōu", "听": "tīng", "字": "zì", "汉语": "Hàn yǔ", "早": "zǎo", "晚": "wǎn", "下班": "xià bān", "很多": "hěn duō", "一本": "yì běn", "同学们": "tóng xué men", "北京": "Běi jīng", "小时": "xiǎo shí", "时间": "shí jiān", "住": "zhù", "早上": "zǎo shang", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "名字": "míng zi", "名": "míng", "叫": "jiào", "加": "jiā", "黄": "Huáng", "照片": "zhào piàn", "千": "qiān", "一起": "yì qǐ", "事": "shì", "一天": "yì tiān", "游": "yóu", "间": "jiān", "介": "jiè", "思": "si", "就": "jiù", "让": "ràng", "旅游": "lǚ yóu", "介绍": "jiè shào", "有时": "yǒu shí", "意思": "yì si", "过": "guò", "教": "jiào", "但": "dàn", "走": "zǒu", "起": "qǐ", "样": "yàng", "自己": "zì jǐ", "更": "gèng", "快": "kuài", "刘爷爷": "Liú yé ye", "爸": "bà", "泳": "yǒng", "得": "de", "游泳": "yóu yǒng", "比": "bǐ", "但是": "dàn shì", "路": "lù", "错": "cuò", "这件事": "zhè jiàn shì", "别": "bié", "色": "sè", "条": "tiáo", "所以": "suǒ yǐ", "爷爷": "yé ye", "跟": "gēn", "服": "fú", "步": "bù", "从": "cóng", "跑": "pǎo", "运动": "yùn dòng", "近": "jìn", "动": "dòng", "着": "zhe", "进": "jìn", "最": "zuì", "一会儿": "yí huì r", "几天": "jǐ tiān", "儿": "ér", "情": "qíng", "每": "měi", "每天": "měi tiān", "绿": "lǜ", "乐": "lè", "记": "jì", "虽然": "suī rán", "事情": "shì qing", "小时候": "xiǎo shí hou", "多了": "duō le", "记得": "jì de", "看书": "kàn shū", "因为": "yīn wèi", "漂": "piào", "花": "huā", "告诉": "gào su", "它的": "tā de", "小李": "Xiǎo Lǐ", "房": "fáng", "孩": "hái", "起来": "qǐ lái", "有意思": "yǒu yì si", "这样": "zhè yàng", "位": "wèi", "一位": "yí wèi", "房子": "fáng zi", "旁边": "páng biān", "学得": "xué de", "几年": "jǐ nián", "中国人": "Zhōng guó rén", "像": "xiàng", "票": "piào", "为什么": "wèi shén me", "忘": "wàng", "长": "cháng", "一张": "yì zhāng", "张": "zhāng", "机票": "jī piào", "鸟": "niǎo", "以后": "yǐ hòu", "对了": "duì le", "见了": "jiàn le", "多漂亮": "duō piào liang", "十岁": "shí suì", "玩得": "wán de", "颜": "yán", "进去": "jìn qù", "颜色": "yán sè", "太多": "tài duō", "饭馆": "fàn guǎn", "照": "zhào", "子": "zi", "看起来": "kàn qǐ lái", "早就": "zǎo jiù", "一雪": "Yī xuě", "重要": "zhòng yào", "着急": "zháo jí", "遇": "yù", "级": "jí", "方": "fāng", "还有": "hái yǒu", "咱们": "zán men", "挺": "tǐng", "兴趣": "xìng qù", "假期": "jià qī", "特别": "tè bié", "平": "píng", "水平": "shuǐ píng", "以前": "yǐ qián", "什": "shén", "么": "me", "刘": "Liú", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "兴": "xìng", "常": "cháng", "习惯": "xí guàn", "认": "rèn", "到了": "dào le", "告诉我": "gào su wǒ", "片": "piàn", "有时间": "yǒu shí jiān", "小心": "xiǎo xīn", "认真": "rèn zhēn", "作业": "zuò yè", "提高": "tí gāo", "历史": "lì shǐ", "难": "nán", "要求": "yāo qiú", "遇到": "yù dào", "讲": "jiǎng", "市": "shì", "假": "jià", "行": "xíng", "一直": "yì zhí", "自": "zì", "海": "hǎi", "一样": "yí yàng", "急": "jí", "很好": "hěn hǎo", "喜": "xǐ", "欢": "huān", "昨": "zuó", "期": "qī", "汉": "hàn", "为": "wèi", "会议": "huì yì", "同事": "tóng shì", "城市": "chéng shì", "园": "yuán", "冬": "dōng", "春": "chūn", "关": "guān", "需要": "xū yào", "树": "shù", "亮": "liàng", "我家": "wǒ jiā", "公园": "gōng yuán", "春天": "chūn tiān", "冬天": "dōng tiān", "街": "jiē", "地方": "dì fang", "变": "biàn", "变化": "biàn huà", "夏天": "xià tiān", "邻": "lín", "除了": "chú le", "开心": "kāi xīn", "参": "cān", "参加": "cān jiā", "太好了": "tài hǎo le", "一点": "yì diǎn", "邻居": "lín jū", "聊天儿": "liáo tiān r", "然": "rán", "难过": "nán guò", "安": "ān", "必": "bì", "安静": "ān jìng", "必须": "bì xū", "静": "jìng", "节": "jié", "班级": "bān jí", "方便": "fāng biàn", "区": "qū", "小区": "xiǎo qū", "环境": "huán jìng", "搬": "bān", "草": "cǎo", "久": "jiǔ", "以外": "yǐ wài", "选择": "xuǎn zé", "下班后": "xià bān hòu", "黄色的": "huáng sè de",
      "半个": "bàn gè", "座": "zuò", "搬到": "bān dào", "走进去": "zǒu jìn qu", "路上": "lù shang", "最好": "zuì hǎo", "南京人": "Nán jīng rén", "蓝天": "lán tiān", "一段": "yí duàn", "挺好的": "tǐng hǎo de", "过马路": "guò mǎ lù", "树下": "shù xià", "爸妈": "bà mā", "过来": "guò lái", "老城": "lǎo chéng", "老街": "lǎo jiē", "两千年": "liǎng qiān nián", "我得": "wǒ děi", "一点儿一点儿": "yì diǎn r yì diǎn r", "可以说": "kě yǐ shuō", "一条": "yì tiáo", "说对了": "shuō duì le", "问问": "wèn wen", "黄色": "huáng sè", "最长": "zuì cháng", "边上": "biān shang", "几千年": "jǐ qiān nián", "看来": "kàn lái", "河边": "hé biān", "高高的": "gāo gāo de", "绿绿的": "lǜ lǜ de", "开了": "kāi le", "长大": "zhǎng dà", "坐着": "zuò zhe", "听听": "tīng ting", "鸟叫": "niǎo jiào", "河水": "hé shuǐ", "聊聊天儿": "liáo liao tiān r", "不一会儿": "bù yí huì r", "忘了": "wàng le", "一到": "yí dào", "一天一天": "yì tiān yì tiān", "地": "de", "两个两个": "liǎng gè liǎng gè", "一本一本": "yì běn yì běn", "一张一张": "yì zhāng yì zhāng", "一个一个": "yí gè yí gè", "一步一步": "yí bù yí bù", "什么河": "shén me hé", "边吃边聊": "biān chī biān liáo", "过几天": "guò jǐ tiān", "不错": "bú cuò", "草地": "cǎo dì", "外地": "wài dì", "外地人": "wài dì rén", "没时间": "méi shí jiān", "不一样": "bù yí yàng", "有名": "yǒu míng", "西北边": "xī běi biān", "就到了": "jiù dào le", "好玩儿": "hǎo wán r", "聊了": "liáo le", "上海": "Shàng hǎi", "历史上": "lì shǐ shang", "楼": "lóu", "选": "xuǎn", "有关系": "yǒu guān xì", "蓝": "lán", "段": "duàn", "附近": "fù jìn", "马路": "mǎ lù", "平时": "píng shí", "放学": "fàng xué", "游戏": "yóu xì", "老人": "lǎo rén", "根据": "gēn jù", "了解": "liǎo jiě", "可是": "kě shì", "以上": "yǐ shàng", "景点": "jǐng diǎn", "游客": "yóu kè", "聊": "liáo", "河": "hé", "关系": "guān xì", "养": "yǎng", "西北": "xī běi", "经过": "jīng guò", "遇见": "yù jiàn",
    },

    cast: {
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
      tongle: { zh: "杨同乐", vi: "Dương Đồng Lạc", image: "../_cast/assets/img/face-tongle.webp", voice: "zh-CN-YunxiNeural" },
      xiaoming: { zh: "刘小明", vi: "Lưu Tiểu Minh", image: "../_cast/assets/img/face-xiaoming.webp", voice: "zh-CN-YunxiaNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "蓝天小区", tone: "lán tiān xiǎo qū", title: "Khu nhà Trời Xanh", say: "这几年小区根据他们的需要，有了很多变化。", map: "蓝天小区", app: "Văn phòng",
        place: "Ở văn phòng, Vương Nhất Tuyết và Dương Đồng Lạc trò chuyện.", image: img("scene-1"), book: "Sách trang 134 và 135",
        dialogue: [
          ["tongle", "您搬到蓝天小区一段时间了，觉得怎么样？", "Chị chuyển đến khu Trời Xanh được một thời gian rồi, thấy thế nào?"],
          ["yixue", "小区环境挺好的，附近买东西也很方便，过马路就是超市。", "Môi trường khu nhà khá tốt, quanh đó mua đồ cũng tiện, qua đường là siêu thị."],
          ["tongle", "平时孩子们在哪儿玩？", "Bình thường bọn trẻ chơi ở đâu?"],
          ["yixue", "小区里有很多树，孩子们放学后就在树下做游戏。你想买房子吗？", "Trong khu có nhiều cây, bọn trẻ tan học thì chơi dưới gốc cây. Anh muốn mua nhà à?"],
          ["tongle", "是。我想买一个大房子，让我爸妈过来跟我一起住。", "Vâng. Tôi muốn mua căn nhà to, để bố mẹ sang ở cùng."],
          ["yixue", "蓝天小区的老人挺多的，这几年小区根据他们的需要，有了很多变化。", "Khu Trời Xanh có khá nhiều người già, mấy năm nay khu nhà dựa theo nhu cầu của họ mà thay đổi nhiều."],
          ["tongle", "真不错！过几天我去蓝天小区看看。", "Hay thật! Vài hôm nữa tôi đến khu Trời Xanh xem."],
        ],
        words: [
          { zh: "蓝", py: "lán", pos: "tính từ", vi: "xanh da trời, xanh lam", en: "blue", hv: "lam", image: img("w-lan"), ex: [["今天的天真蓝。", "Trời hôm nay xanh thật."]] },
          { zh: "段", py: "duàn", pos: "lượng từ", vi: "đoạn, khoảng (thời gian, đường)", en: "section; period", hv: "đoạn", image: img("w-duan"), ex: [["我学了一段时间汉语。", "Tôi đã học tiếng Trung một thời gian."]] },
          { zh: "附近", py: "fùjìn", pos: "danh từ", vi: "gần đây, quanh đây", en: "nearby", hv: "phụ cận", image: img("w-fujin"), ex: [["我家附近有公园。", "Gần nhà tôi có công viên."]] },
          { zh: "马路", py: "mǎlù", pos: "danh từ", vi: "đường (phố)", en: "road", hv: "mã lộ", image: img("w-malu"), ex: [["过马路要小心。", "Qua đường phải cẩn thận."]] },
          { zh: "平时", py: "píngshí", pos: "danh từ", vi: "bình thường, ngày thường", en: "usually", hv: "bình thời", image: img("w-pingshi"), ex: [["我平时七点起床。", "Bình thường tôi dậy lúc bảy giờ."]] },
          { zh: "放学", py: "fàngxué", pos: "động từ", vi: "tan học", en: "finish school", hv: "phóng học", image: img("w-fangxue"), ex: [["我五点放学。", "Tôi tan học lúc năm giờ."]] },
          { zh: "游戏", py: "yóuxì", pos: "danh từ", vi: "trò chơi", en: "game", hv: "du hí", image: img("w-youxi"), ex: [["孩子们在做游戏。", "Bọn trẻ đang chơi trò chơi."]] },
          { zh: "老人", py: "lǎorén", pos: "danh từ", vi: "người già", en: "elderly people", hv: "lão nhân", image: img("w-laoren"), ex: [["老人喜欢早上运动。", "Người già thích tập thể dục buổi sáng."]] },
          { zh: "根据", py: "gēnjù", pos: "giới từ", vi: "dựa theo, căn cứ vào", en: "according to", hv: "căn cứ", image: img("w-genju"), ex: [["根据天气选择衣服。", "Dựa theo thời tiết mà chọn quần áo."]] },
        ],
        grammar: [
          { title: "根据: dựa theo", formula: ["根据 + điều làm căn cứ", "ai", "làm gì"], image: img("w-genju"),
            vi: "Nói lý do, căn cứ của một việc.",
            arrows: [
              { from: "老师看学生的兴趣，选择了书。", to: "老师根据学生的兴趣，选择了书。", why: "Căn cứ là sở thích." },
              { from: "要求是这样。我们必须参加会议。", to: "根据要求，我们必须参加会议。", why: "根据 đứng đầu câu cũng được." },
              { from: "我选择衣服根据天气。", to: "我根据天气选择衣服。", why: "根据 đứng trước động từ.", fix: true },
            ],
            ex: [["这几年小区根据他们的需要，有了很多变化。", "Mấy năm nay khu nhà dựa theo nhu cầu của họ mà thay đổi nhiều."]],
            build: [["你可以", "bạn có thể"], ["根据", "dựa theo"], ["自己的", "của mình"], ["兴趣", "sở thích"], ["来选择。", "mà chọn"]], buildVi: "Bạn có thể chọn theo sở thích của mình.",
          },
        ],
        strokes: ["蓝", "路"],
      },
      {
        id: "2", time: "课文 2", zh: "半个南京人", tone: "bàn gè Nán jīng rén", title: "Kể về Nam Kinh", say: "那太多了，我得一点儿一点儿给您讲。", map: "半个南京人", app: "Sau giờ làm",
        place: "Ở văn phòng, Vương Nhất Tuyết hỏi Dương Đồng Lạc về Nam Kinh.", image: img("scene-2"), book: "Sách trang 135 đến 137",
        dialogue: [
          ["yixue", "假期我想去南京旅游，但是我不太了解那里。", "Kỳ nghỉ tôi muốn đi Nam Kinh du lịch, nhưng tôi không hiểu lắm về nơi đó."],
          ["tongle", "我虽然不是南京人，可是我是在南京上的大学，可以说是半个南京人。", "Tôi tuy không phải người Nam Kinh, nhưng tôi học đại học ở đó, có thể nói là một nửa người Nam Kinh."],
          ["yixue", "太好了！你快给我介绍一下南京吧。", "Hay quá! Anh mau giới thiệu Nam Kinh cho tôi đi."],
          ["tongle", "南京有两千年以上的历史，有老城、老街，还有很多有名的景点，每年去旅游的游客特别多。", "Nam Kinh có lịch sử hơn hai nghìn năm, có thành cổ, phố cổ, còn có nhiều điểm tham quan nổi tiếng, mỗi năm du khách đến rất đông."],
          ["yixue", "除了这些以外，你再告诉我一些外地人不知道的地方。", "Ngoài mấy chỗ này, anh kể thêm vài nơi mà người nơi khác không biết đi."],
          ["tongle", "那太多了，我得一点儿一点儿给您讲。", "Thế thì nhiều lắm, tôi phải kể từng chút một cho chị."],
          ["yixue", "行，下班后我请你吃晚饭，咱们边吃边聊。", "Được, tan làm tôi mời anh ăn tối, mình vừa ăn vừa trò chuyện."],
        ],
        words: [
          { zh: "了解", py: "liǎojiě", pos: "động từ", vi: "hiểu rõ, biết rõ", en: "understand well", hv: "liễu giải", image: img("w-liaojie"), ex: [["我想了解中国。", "Tôi muốn hiểu về Trung Quốc."]] },
          { zh: "可是", py: "kěshì", pos: "liên từ", vi: "nhưng", en: "but", hv: "khả thị", image: img("w-keshi"), ex: [["我想去，可是没时间。", "Tôi muốn đi nhưng không có thời gian."]] },
          { zh: "以上", py: "yǐshàng", pos: "danh từ", vi: "trở lên, trên (mức)", en: "more than", hv: "dĩ thượng", image: img("w-yishang"), ex: [["十岁以上的孩子可以玩。", "Trẻ từ mười tuổi trở lên được chơi."]] },
          { zh: "有名", py: "yǒumíng", pos: "tính từ", vi: "nổi tiếng", en: "famous", hv: "hữu danh", image: img("w-youming"), ex: [["这家饭馆很有名。", "Quán ăn này rất nổi tiếng."]] },
          { zh: "景点", py: "jǐngdiǎn", pos: "danh từ", vi: "điểm tham quan", en: "scenic spot", hv: "cảnh điểm", image: img("w-jingdian"), ex: [["北京有很多景点。", "Bắc Kinh có nhiều điểm tham quan."]] },
          { zh: "游客", py: "yóukè", pos: "danh từ", vi: "du khách", en: "tourist", hv: "du khách", image: img("w-youke"), ex: [["今天游客很多。", "Hôm nay du khách rất đông."]] },
          { zh: "外地", py: "wàidì", pos: "danh từ", vi: "nơi khác, tỉnh khác", en: "other places", hv: "ngoại địa", image: img("w-waidi"), ex: [["他是从外地来的。", "Anh ấy từ nơi khác đến."]] },
          { zh: "聊", py: "liáo", pos: "động từ", vi: "nói chuyện, tán gẫu", en: "chat", hv: "liêu", image: img("w-liao"), ex: [["我们聊了很久。", "Chúng tôi nói chuyện rất lâu."]] },
        ],
        grammar: [
          { title: "一点儿一点儿: từng chút một", formula: ["một + lượng từ, lặp lại", "（地） + động từ"], image: img("scene-2"),
            vi: "Tả cách làm: từng chút, từng cái, từng ngày.",
            arrows: [
              { from: "我给您讲。", to: "我一点儿一点儿给您讲。", why: "Từng chút một." },
              { from: "他们走进去了。", to: "他们两个两个地走进去了。", why: "Từng đôi một." },
              { from: "她看一本书一本。", to: "她一本一本地看。", why: "Đứng trước động từ, lặp cả lượng từ.", fix: true },
            ],
            ex: [["学生们的汉语水平一天一天地提高了。", "Trình độ tiếng Trung của học sinh nâng lên từng ngày."]],
          },
        ],
        chain: { frame: "别着急，我们___地做。", vi: "Làm từng thứ một", title: "Đừng vội, mình làm ….", items: [["一个一个", "Đừng vội, mình làm từng cái một."], ["一步一步", "Đừng vội, mình làm từng bước một."], ["一点儿一点儿", "Đừng vội, mình làm từng chút một."]] },
        strokes: ["解", "京"],
      },
      {
        id: "3", time: "课文 3", zh: "黄河像妈妈一样", tone: "Huáng hé xiàng mā ma yí yàng", title: "Con sông mang tên màu sắc", say: "在我们中国人看来，黄河像妈妈一样。", map: "黄河像妈妈一样", app: "Ở nhà",
        place: "Ở nhà, Vương Nhất Tuyết và Lưu Tiểu Minh trò chuyện.", image: img("scene-3"), book: "Sách trang 137 đến 139",
        dialogue: [
          ["yixue", "小明，中国有一条大河，它的名字跟颜色有关系，你知道是什么河吗？", "Tiểu Minh, Trung Quốc có một con sông lớn, tên nó liên quan đến màu sắc, con biết là sông gì không?"],
          ["xiaoming", "我知道，是黄河！", "Con biết, là Hoàng Hà!"],
          ["yixue", "你说对了。我再问问你，你知道它为什么叫黄河吗？", "Con nói đúng rồi. Mẹ hỏi thêm nhé, con biết vì sao nó tên là Hoàng Hà không?"],
          ["xiaoming", "因为河水看起来是黄色的，所以叫这个名字。黄河是中国最长的河吗？", "Vì nước sông trông màu vàng nên có tên này. Hoàng Hà là sông dài nhất Trung Quốc hả mẹ?"],
          ["yixue", "不是。黄河虽然不是最长的河，可是在历史上很重要。", "Không. Hoàng Hà tuy không phải sông dài nhất, nhưng rất quan trọng trong lịch sử."],
          ["xiaoming", "这个我知道。很久以前，很多中国人都住在黄河边上。", "Cái này con biết. Ngày xưa, nhiều người Trung Quốc sống bên bờ Hoàng Hà."],
          ["yixue", "对。在我们中国人看来，黄河像妈妈一样，养了我们几千年。", "Đúng. Trong mắt người Trung Quốc mình, Hoàng Hà như người mẹ, nuôi chúng ta mấy nghìn năm."],
        ],
        words: [
          { zh: "河", py: "hé", pos: "danh từ", vi: "sông", en: "river", hv: "hà", image: img("w-he"), ex: [["我家旁边有一条河。", "Cạnh nhà tôi có một con sông."]] },
          { zh: "关系", py: "guānxì", pos: "danh từ", vi: "quan hệ, liên quan", en: "relationship", hv: "quan hệ", image: img("w-guanxi"), ex: [["这件事跟你没有关系。", "Việc này không liên quan đến bạn."]] },
          { zh: "养", py: "yǎng", pos: "động từ", vi: "nuôi", en: "raise; keep", hv: "dưỡng", image: img("w-yang"), ex: [["爷爷喜欢养花。", "Ông thích trồng hoa."]] },
        ],
        grammar: [
          { title: "在……看来: theo (ai) thấy", formula: ["在 + ai + 看来", "ý kiến"], image: img("scene-3"),
            vi: "Nêu ý kiến của một người hay một nhóm.",
            arrows: [
              { from: "我觉得每天读书很好。", to: "在我看来，每天读书是很好的习惯。", why: "Theo tôi." },
              { from: "同事们都说她工作认真。", to: "在同事们看来，她工作非常认真。", why: "Trong mắt đồng nghiệp." },
              { from: "我在看来，时间比钱重要。", to: "在我看来，时间比钱重要。", why: "Người đứng giữa 在 và 看来.", fix: true },
            ],
            ex: [["在我看来，时间比钱更重要。", "Theo tôi, thời gian quan trọng hơn tiền."]],
          },
        ],
        strokes: ["河", "黄"],
      },
      {
        id: "4", time: "课文 4", zh: "河边的树下", tone: "hé biān de shù xià", title: "Con sông hồi nhỏ", say: "难过的事情不一会儿就忘了。", map: "河边的树下", app: "Nhật ký",
        place: "Ở nhà, Vương Nhất Tuyết viết nhật ký.", image: img("scene-4"), book: "Sách trang 139 đến 142", letter: "nhật ký của Vương Nhất Tuyết",
        dialogue: [
          ["yixue", "我小时候住在北京的西北边，有一条非常有名的河经过那里。我家就住在河边。", "Hồi nhỏ tôi sống ở phía tây bắc Bắc Kinh, có một con sông rất nổi tiếng chảy qua đó. Nhà tôi ở ngay bờ sông."],
          ["yixue", "那里有高高的大树和绿绿的草地。春天，河边的花都开了，看起来特别漂亮。", "Ở đó có cây to cao vút và bãi cỏ xanh mướt. Mùa xuân, hoa bên sông nở hết, trông đẹp vô cùng."],
          ["yixue", "还记得小时候，一到夏天我就去河里游泳。", "Tôi còn nhớ hồi nhỏ, cứ đến mùa hè là tôi ra sông bơi."],
          ["yixue", "长大以后，遇到什么不开心的事情，我就去河边的树下坐着，听听鸟叫，看看河水，跟遇见的朋友聊聊天儿，难过的事情不一会儿就忘了。那是我最喜欢的地方。", "Lớn lên, gặp chuyện gì không vui, tôi lại ra ngồi dưới gốc cây bên sông, nghe chim hót, ngắm nước sông, tán gẫu với bạn tình cờ gặp, chuyện buồn chẳng mấy chốc đã quên. Đó là nơi tôi thích nhất."],
        ],
        words: [
          { zh: "西北", py: "xīběi", pos: "danh từ", vi: "tây bắc", en: "northwest", hv: "tây bắc", image: img("w-xibei"), ex: [["西北的冬天很冷。", "Mùa đông ở tây bắc rất lạnh."]] },
          { zh: "经过", py: "jīngguò", pos: "động từ", vi: "đi qua, chảy qua", en: "pass by", hv: "kinh quá", image: img("w-jingguo"), ex: [["我每天经过这个超市。", "Ngày nào tôi cũng đi qua siêu thị này."]] },
          { zh: "草地", py: "cǎodì", pos: "danh từ", vi: "bãi cỏ", en: "meadow", hv: "thảo địa", image: img("w-caodi"), ex: [["孩子们在草地上跑。", "Bọn trẻ chạy trên bãi cỏ."]] },
          { zh: "遇见", py: "yùjiàn", pos: "động từ", vi: "tình cờ gặp", en: "meet by chance", hv: "ngộ kiến", image: img("w-yujian"), ex: [["我在路上遇见了老师。", "Tôi gặp thầy trên đường."]] },
        ],
        grammar: [
        ],
        fill: [
          ["我爷爷喜欢___花，他家有很多漂亮的花。", "养", "Ông tôi thích trồng hoa, nhà ông có nhiều hoa đẹp."],
          ["昨天我在公园___了一位老朋友，聊了很久。", "遇见", "Hôm qua tôi tình cờ gặp một người bạn cũ ở công viên, nói chuyện rất lâu."],
          ["他是从___来的，还不太习惯这里的天气。", "外地", "Anh ấy từ nơi khác đến, chưa quen thời tiết ở đây."],
          ["我早就想去南京旅游了，___一直没时间去。", "可是", "Tôi muốn đi Nam Kinh từ lâu rồi, nhưng mãi không có thời gian."],
          ["你对这座城市___多少？", "了解", "Bạn hiểu về thành phố này được bao nhiêu?"],
        ],
        look: [
          { image: img("look-1"), zh: "她是___，在北京玩得很开心。", a: "游客", vi: "Bạn ấy là du khách, chơi ở Bắc Kinh rất vui." },
          { image: img("look-2"), zh: "在他看来，这个___很有意思。", a: "游戏", vi: "Theo cậu ấy, trò chơi này rất thú vị." },
          { image: img("look-3"), zh: "过___就是超市，很方便。", a: "马路", vi: "Qua đường là siêu thị, rất tiện." },
          { image: img("look-4"), zh: "我们在河边坐着，___就忘了难过的事。", a: "不一会儿", vi: "Chúng tôi ngồi bên sông, chẳng mấy chốc quên chuyện buồn." },
        ],
        pairTitle: "Giới thiệu nơi mình sống",
        pair: [["你是哪里人？那里怎么样？", "Bạn là người ở đâu? Ở đó thế nào?"], ["在我看来，那里的环境非常好。", "Theo mình, môi trường ở đó rất tốt."], ["有有名的景点吗？", "Có điểm tham quan nổi tiếng không?"], ["有！我一个一个给你介绍吧。", "Có chứ! Để mình giới thiệu từng nơi một cho bạn."]],
        strokes: ["草", "经"],
      },
    ],

    walk: {
      intro: "Sáu hòn đá nằm giữa sông. Mỗi câu đúng là một bước sang bờ bên kia.", got: "Vững rồi, bước tiếp!",
      stops: [
        { time: "Cửa hàng quần áo", vi: "Nói chọn quần áo theo thời tiết.", a: "我根据天气选择衣服。", o: ["我选择衣服根据天气。","天气根据我选择衣服。"] },
        { time: "Văn phòng", vi: "Nói sẽ kể từng chút một.", a: "我一点儿一点儿给您讲。", o: ["我给您一点儿讲一点儿。","我讲给您一点儿一点儿。"] },
        { time: "Phố cổ", vi: "Nói mình là một nửa người Nam Kinh.", a: "我是半个南京人。", o: ["我是南京人半个。","我半个是南京人。"] },
        { time: "Bờ sông", vi: "Nêu ý kiến: thời gian quan trọng hơn tiền.", a: "在我看来，时间比钱更重要。", o: ["我在看来，时间比钱更重要。","看来在我，时间更重要比钱。"] },
        { time: "Dưới gốc cây", vi: "Nói chẳng mấy chốc đã quên.", a: "我不一会儿就忘了。", o: ["我就忘了不一会儿。","我一会儿不就忘了。"] },
        { time: "Bản đồ", vi: "Nói tên sông liên quan đến màu sắc.", a: "它的名字跟颜色有关系。", o: ["它的名字有关系跟颜色。","它跟颜色的名字有关系。"] },
      ],
      all: "Qua sông rồi! Bạn cũng là một nửa người Nam Kinh đấy.", some: "Mới bước được {n} hòn đá. Đi lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Nói dựa vào đâu mà chọn.", "我根据自己的兴趣选择。"],
      ["Nói làm từng chút một.", "我一点儿一点儿给你讲。"],
      ["Nêu ý kiến của mình.", "在我看来，这里的环境很好。"],
      ["Giới thiệu một nơi nổi tiếng.", "这个景点很有名，游客很多。"],
      ["Nói chẳng mấy chốc.", "不一会儿，他就来了。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Tôi chọn quần áo theo thời tiết.", a: "我根据天气选择衣服。", o: ["我选择衣服根据天气。","我天气根据选择衣服。"] },
      { id: "q2", l: 1, mode: "listen", say: "附近买东西也很方便，过马路就是超市。", q: "Nghe. Siêu thị ở đâu?", a: "bên kia đường", o: ["rất xa","trong khu nhà"] },
      { id: "q3", l: 1, mode: "order", q: "Bọn trẻ tan học thì chơi dưới gốc cây.", a: ["孩子们","放学后","就在树下","做游戏。"] },
      { id: "q4", l: 1, mode: "mc", q: "我___七点起床，今天六点就起床了。", a: "平时", o: ["附近","根据"] },
      { id: "q5", l: 1, mode: "tone", say: "马路", q: "Nghe và chọn pinyin đúng.", a: "mǎlù", o: ["málǔ","màlú"] },
      { id: "q6", l: 1, mode: "tf", q: "杨同乐想买一个大房子。", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "我学了一___时间汉语。", a: "段", o: ["条","节"] },
      { id: "q8", l: 2, mode: "mc", q: "Để tôi kể từng chút một cho chị.", a: "我一点儿一点儿给您讲。", o: ["我给您讲一点儿一点儿。","我一点儿给您一点儿讲。"] },
      { id: "q9", l: 2, mode: "listen", say: "南京有两千年以上的历史。", q: "Nghe. Nam Kinh có lịch sử bao lâu?", a: "hơn 2000 năm", o: ["hơn 1000 năm","200 năm"] },
      { id: "q10", l: 2, mode: "order", q: "Họ đi vào từng đôi một.", a: ["他们","两个两个地","走","进去了。"] },
      { id: "q11", l: 2, mode: "mc", q: "每年去南京旅游的___特别多。", a: "游客", o: ["邻居","游戏"] },
      { id: "q12", l: 2, mode: "tone", say: "了解", q: "Nghe và chọn pinyin đúng.", a: "liǎojiě", o: ["liáojiè","liàojiē"] },
      { id: "q13", l: 2, mode: "tf", q: "杨同乐是南京人。", a: "Sai", why: "他是在南京上的大学。" },
      { id: "q14", l: 2, mode: "mc", q: "我想去，___没有时间。", a: "可是", o: ["以上","所以"] },
      { id: "q15", l: 3, mode: "mc", q: "Theo tôi, đọc sách mỗi ngày là thói quen tốt.", a: "在我看来，每天读书是很好的习惯。", o: ["我在看来，每天读书是很好的习惯。","在看来我，每天读书是很好的习惯。"] },
      { id: "q16", l: 3, mode: "listen", say: "因为河水看起来是黄色的，所以叫这个名字。", q: "Nghe. Nước sông màu gì?", a: "vàng", o: ["xanh","trắng"] },
      { id: "q17", l: 3, mode: "order", q: "Tên nó liên quan đến màu sắc.", a: ["它的名字","跟","颜色","有关系。"] },
      { id: "q18", l: 3, mode: "mc", q: "爷爷___了很多漂亮的花。", a: "养", o: ["聊","经过"] },
      { id: "q19", l: 3, mode: "tone", say: "黄河", q: "Nghe và chọn pinyin đúng.", a: "Huánghé", o: ["Huànghē","Huǎnghè"] },
      { id: "q20", l: 3, mode: "tf", q: "黄河是中国最长的河。", a: "Sai", why: "黄河不是最长的河。" },
      { id: "q21", l: 3, mode: "mc", q: "中国有一___大河。", a: "条", o: ["段","张"] },
      { id: "q22", l: 4, mode: "mc", q: "Chuyện buồn chẳng mấy chốc đã quên.", a: "难过的事情不一会儿就忘了。", o: ["难过的事情就忘了不一会儿。","不一会儿难过就忘了的事情。"] },
      { id: "q23", l: 4, mode: "listen", say: "一到夏天我就去河里游泳。", q: "Nghe. Mùa hè bạn ấy làm gì?", a: "bơi ở sông", o: ["ngồi dưới cây","đi du lịch"] },
      { id: "q24", l: 4, mode: "order", q: "Tôi tình cờ gặp thầy trên đường.", a: ["我","在路上","遇见了","老师。"] },
      { id: "q25", l: 4, mode: "mc", q: "有一条有名的河___那里。", a: "经过", o: ["遇见","了解"] },
      { id: "q26", l: 4, mode: "tone", say: "草地", q: "Nghe và chọn pinyin đúng.", a: "cǎodì", o: ["cāodí","cáodǐ"] },
      { id: "q27", l: 4, mode: "tf", q: "王一雪小时候住在河边。", a: "Đúng" },
      { id: "q28", l: 4, mode: "mc", q: "孩子们在___上跑。", a: "草地", o: ["西北","景点"] },
    ],

    /* the place, who thinks so, what they think, Vietnamese, picture */
    places: [["草地", "孩子们", "草地最好玩儿", "Theo bọn trẻ, bãi cỏ vui nhất.", "grass"], ["老街", "游客", "老街最漂亮", "Theo du khách, phố cổ đẹp nhất.", "roof"], ["小区", "老人", "小区里最方便", "Theo người già, trong khu nhà tiện nhất.", "home"], ["河边", "妈妈", "河边最安静", "Theo mẹ, bờ sông yên tĩnh nhất.", "tree"], ["景点", "外地人", "这个景点最有名", "Theo người nơi khác, điểm tham quan này nổi tiếng nhất.", "tower"], ["大学", "同乐", "大学是最好的地方", "Theo Đồng Lạc, trường đại học là nơi tuyệt nhất.", "uni"]],
    by: [["天气", "选择衣服", "Chọn quần áo theo thời tiết."], ["兴趣", "选择书", "Chọn sách theo sở thích."], ["时间", "买机票", "Mua vé máy bay theo thời gian."], ["水平", "选择班级", "Chọn lớp theo trình độ."]],
    twice: [["看书", "一本", "Đọc từng cuốn một.", 1], ["走进去", "两个", "Đi vào từng đôi một.", 2], ["选照片", "一张", "Chọn từng tấm ảnh một.", 1], ["学习", "一步", "Học từng bước một.", 1]],
  };
  const U = window.PCA_UNIT;
  U.view = (p) => `在${p[1]}看来，${p[2]}。`; U.bySay = (t) => `我根据${t[0]}${t[1]}。`; U.twiceSay = (t) => `${t[1]}${t[1]}地${t[0]}。`;
  U.extraSay = [...U.places.map(U.view), ...U.by.map(U.bySay), ...U.twice.map(U.twiceSay), "你想去哪儿？", "小区真不错！", "我是半个南京人！", "这是什么河？", "我最喜欢的地方", "在我看来，你学得很好！"];
  /* the river: x in percent at height y (0 to 1), and the shape of the water */
  U.rx = (y) => 50 + 9 * Math.sin(y * 9.4);
  U.river = (w) => { const pts = []; for (let i = -1; i <= 41; i++) pts.push([U.rx(i / 40) * 10, i * 25]); return `<svg class="rv" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><path d="M${pts.map((p) => `${(p[0] - w).toFixed(1)} ${p[1]}`).join("L")}L${pts.reverse().map((p) => `${(p[0] + w).toFixed(1)} ${p[1]}`).join("L")}z"/></svg>`; };
  /* six places, 140 x 110, ground at y = 108 */
  const G = "#1f6b4a", L = "#3f9d63", B = "#d4502a", W = "#ffffff", N = "#35506b", Y = "#f2b632", T = "#8a5a35";
  const tr = (x, s) => `<path d="M${x - 4 * s} 108V${108 - 40 * s}h${8 * s}V108z" fill="${T}"/><circle cx="${x}" cy="${108 - 56 * s}" r="${27 * s}" fill="${G}"/><circle cx="${x + 15 * s}" cy="${108 - 42 * s}" r="${18 * s}" fill="${L}"/>`;
  const I = {
    grass: `<path d="M4 108q8-34 66-34t66 34z" fill="${L}"/><path d="M30 80l6-14 5 14M88 78l6-16 6 17" stroke="${G}" stroke-width="5" fill="none"/><circle cx="66" cy="62" r="13" fill="${B}"/><path d="M55 56q11 8 22 0" stroke="${W}" stroke-width="4" fill="none"/>`,
    roof: `<path d="M14 58h112v50H14z" fill="${W}"/><path d="M2 60q18-4 26-24h84q8 20 26 24z" fill="${N}"/><path d="M40 36q8-3 12-14h36q4 11 12 14z" fill="${N}"/><path d="M58 74h24v34H58z" fill="${B}"/><path d="M24 72h22v18H24zM94 72h22v18H94z" fill="${Y}"/><circle cx="50" cy="66" r="5" fill="${B}"/><circle cx="90" cy="66" r="5" fill="${B}"/>`,
    home: `<path d="M12 30h48v78H12zM66 12h44v96H66z" fill="${W}"/><path d="M66 12h44v9H66zM12 30h48v9H12z" fill="${B}"/><path d="M20 48h12v12H20zM40 48h12v12H40zM20 70h12v12H20zM40 70h12v12H40zM74 30h11v12H74zM92 30h11v12H92zM74 52h11v12H74zM92 52h11v12H92zM74 74h11v12H74zM92 74h11v12H92z" fill="${N}"/>${tr(119, .62)}`,
    tree: `${tr(44, 1.25)}<path d="M84 92h48v7H84zM90 99h6v9h-6zM120 99h6v9h-6zM84 78h48v7H84z" fill="${B}"/>`,
    tower: `<path d="M44 108V84h52v24zM50 84V62h40v22zM55 62V42h30v20z" fill="${W}"/><path d="M34 86l10-10h52l10 10zM40 64l10-10h40l10 10zM46 44l12-14h24l12 14z" fill="${B}"/><path d="M68 30V8h4v22z" fill="${Y}"/><path d="M62 94h16v14H62z" fill="${N}"/>${tr(118, .55)}`,
    uni: `<path d="M8 62h124v46H8z" fill="${W}"/><path d="M36 62L70 34l34 28z" fill="${B}"/><path d="M46 66h7v42h-7zM66 66h8v42h-8zM88 66h7v42h-7z" fill="${Y}"/><path d="M16 72h18v14H16zM106 72h18v14h-18z" fill="${N}"/><path d="M70 34V10h26l-7 7 7 7H74" fill="${G}"/>` };
  U.spot = (k) => `<svg class="sp-i" viewBox="0 0 140 110" aria-hidden="true">${I[k]}</svg>`;
  U.boat = `<svg viewBox="0 0 80 70" aria-hidden="true"><path d="M4 46h72q-6 20-20 20H24Q10 66 4 46z" fill="${T}"/><path d="M4 46h72l-2 7H6z" fill="${B}"/><path d="M40 4v42M44 8q24 12 26 34H44z" fill="${W}" stroke="${T}" stroke-width="3"/><path d="M36 14q-16 12-18 28h18z" fill="${W}"/></svg>`;
})();
