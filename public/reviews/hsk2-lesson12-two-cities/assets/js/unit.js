/* HSK 2 Lesson 12, 这里比北京冷多了. All content of the review page and the presentation. Source: 新HSK教程 2, pages 102–110. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk2-lesson12-two-cities", course: "HSK 2", lesson: "Bài 12",
      title: "这里比北京冷多了", titlePy: "zhè lǐ bǐ Běi jīng lěng duō le", titleVi: "Ở đây lạnh hơn Bắc Kinh nhiều",
      hero: "今天是个大晴天！", heroPy: "jīn tiān shì gè dà qíng tiān", line: "Gọi điện hỏi thời tiết, so chỗ này với chỗ kia, rồi rủ nhau chạy bộ.",
      about: "冷多了, 昨天比今天下得大, 你跑步跑得比我快. Trang có hai ô cửa sổ nhìn ra hai thành phố: chọn thành phố trên nhiệt kế rồi so xem nơi nào lạnh hơn. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#c9d4ff", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "two windows, two cities, one long thermometer", navigation: "mercury rising through a tube", signature: "pick two cities on the thermometer; the windows change and the sentence says much colder or a little colder", fonts: ["Comfortaa", "LXGW WenKai GB", "Andika"], palette: ["#4450a8", "#1d2456", "#c9d4ff", "#eef1ff", "#ffb86b"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "儿": "ér", "情": "qíng", "课文": "kè wén", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "李": "Lǐ", "白": "Bái", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "家": "jiā", "学": "xué", "气": "qì", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "一": "yī", "几": "jǐ", "妈妈": "mā ma", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "没": "méi", "多": "duō", "两": "liǎng", "书": "shū", "三": "sān", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "会": "huì", "新": "xīn", "真": "zhēn", "去": "qù", "哪儿": "nǎ r", "怎么": "zěn me", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "电": "diàn", "学校": "xué xiào", "前": "qián", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "那个": "nà ge", "那": "nà", "边": "biān", "售货员": "shòu huò yuán", "衣服": "yī fu", "穿": "chuān", "衣": "yī", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "还": "hái", "忙": "máng", "爸爸": "bà ba", "没有": "méi yǒu", "呢": "ne", "做": "zuò", "电话": "diàn huà", "里": "li", "后": "hòu", "上": "shàng", "到": "dào", "唱": "chàng", "歌": "gē", "唱歌": "chàng gē", "友": "yǒu", "朋": "péng", "时候": "shí hou", "找": "zhǎo", "车": "chē", "弟弟": "dì di", "睡": "shuì", "昨天": "zuó tiān", "说": "shuō", "要": "yào", "姐姐": "jiě jie", "学生们": "xué shēng men", "高": "gāo", "休息": "xiū xi", "下": "xià", "外": "wài", "天气": "tiān qì", "雨": "yǔ", "了": "le", "冷": "lěng", "雪": "xuě", "来": "lái", "公司": "gōng sī", "喝": "hē", "热": "rè", "高兴": "gāo xìng", "月": "yuè", "可以": "kě yǐ", "服务员": "fú wù yuán", "给": "gěi", "茶": "chá", "天中": "Tiān zhōng", "明天": "míng tiān", "写": "xiě", "说话": "shuō huà", "话": "huà", "听": "tīng", "字": "zì", "火": "huǒ", "晚": "wǎn", "下午": "xià wǔ", "很多": "hěn duō", "同学们": "tóng xué men", "北京": "Běi jīng", "小时": "xiǎo shí", "出去": "chū qù", "飞": "fēi", "北": "běi", "京": "jīng", "时": "shí", "一起": "yì qǐ", "现在": "xiàn zài", "事": "shì", "游": "yóu", "打": "dǎ", "就": "jiù", "让": "ràng", "次": "cì", "这几天": "zhè jǐ tiān", "有事": "yǒu shì", "过": "guò", "教": "jiào", "但": "dàn", "啊": "a", "走": "zǒu", "起": "qǐ", "样": "yàng", "试": "shì", "面": "miàn", "快": "kuài", "准备": "zhǔn bèi", "刘爷爷": "Liú yé ye", "爸": "bà", "地": "de", "足": "zú", "泳": "yǒng", "踢": "tī", "足球": "zú qiú", "球": "qiú", "得": "de", "游泳": "yóu yǒng", "但是": "dàn shì", "路": "lù", "后面": "hòu miàn", "考试": "kǎo shì", "错": "cuò", "考": "kǎo", "快要": "kuài yào", "休": "xiū", "息": "xi", "跟": "gēn", "服": "fú", "鱼": "yú", "步": "bù", "从": "cóng", "跑": "pǎo", "跑步": "pǎo bù", "动": "dòng", "着": "zhe", "慢": "màn", "没什么": "méi shén me", "踢球": "tī qiú", "出": "chū", "每": "měi", "每天": "měi tiān", "红": "hóng", "绿": "lǜ", "去过": "qù guo", "等": "děng", "好喝": "hǎo hē", "乐": "lè", "画": "huà", "画画": "huà huà", "写汉字": "xiě hàn zì", "记": "jì", "虽然": "suī rán", "绿茶": "lǜ chá",
      "事情": "shì qing", "晴": "qíng", "晴天": "qíng tiān", "大晴天": "dà qíng tiān", "正": "zhèng", "外面": "wài miàn", "阴": "yīn", "阴天": "yīn tiān", "从小": "cóng xiǎo", "地铁": "dì tiě", "楼": "lóu", "楼下": "lóu xià", "站": "zhàn", "两站": "liǎng zhàn", "小时候": "xiǎo shí hou", "好高兴": "hǎo gāo xìng", "喂": "wèi", "一飞": "Yī fēi", "家月": "Jiā yuè", "没什么事": "méi shén me shì", "说说话": "shuō shuo huà", "没课": "méi kè", "有课": "yǒu kè", "那里": "nà lǐ", "这里": "zhè lǐ", "那边": "nà biān", "怎么样": "zěn me yàng", "有点儿": "yǒu diǎn r", "多了": "duō le", "得多": "de duō", "冷多了": "lěng duō le", "热多了": "rè duō le", "外边": "wài bian", "下着雪": "xià zhe xuě", "下着雨": "xià zhe yǔ", "下雪": "xià xuě", "下得": "xià de", "大不大": "dà bu dà", "不大": "bú dà", "没出去过": "méi chū qù guo", "点儿": "diǎn r", "一点儿": "yì diǎn r", "吃的": "chī de", "什么的": "shén me de", "一次": "yí cì", "记得": "jì de", "打电话": "dǎ diàn huà", "网上": "wǎng shang", "上课": "shàng kè", "跑得": "pǎo de", "说得": "shuō de", "写得": "xiě de", "唱得": "chàng de", "来得": "lái de", "睡得": "shuì de", "踢得": "tī de", "慢慢": "màn màn", "等着": "děng zhe", "经常": "jīng cháng", "不错": "bú cuò", "快乐": "kuài lè", "一下": "yí xià", "一会儿": "yí huì r", "前几天": "qián jǐ tiān", "几天": "jǐ tiān", "走路": "zǒu lù", "没走路": "méi zǒu lù", "大": "dà", "少": "shǎo", "早": "zǎo", "爱": "ài", "爱动": "ài dòng", "比": "bǐ", "上海": "Shàng hǎi", "西安": "Xī ān", "哈尔滨": "Hā ěr bīn", "河内": "Hé nèi", "更": "gèng", "好听": "hǎo tīng", "踢足球": "tī zú qiú", "汉字": "Hàn zì", "坐": "zuò", "飞机": "fēi jī", "火车": "huǒ chē", "下雨": "xià yǔ", "看书": "kàn shū", "高多了": "gāo duō le", "好": "hǎo", "好多了": "hǎo duō le", "前边": "qián bian", "个": "gè", "是个": "shì gè",
    },

    cast: {
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      wang: { zh: "王一飞", vi: "cô Vương", image: "../_cast/assets/img/face-wang.webp", voice: "zh-CN-XiaoxiaoNeural" },
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "比北京冷多了", tone: "wǒ zhè lǐ bǐ Běi jīng lěng duō le", title: "Bên cô trời thế nào?", say: "我这里比北京冷多了！", map: "比北京冷多了", app: "Gọi điện",
        place: "Trong phòng, Vương Nhất Tuyết nhận điện thoại của Bạch Gia Nguyệt.", image: img("scene-1"), book: "Sách trang 103 và 104",
        dialogue: [
          ["yixue", "喂，家月，是你啊！有什么事情吗？", "A lô, Gia Nguyệt, là em à! Có việc gì không?"],
          ["jiayue", "没什么事，就想跟您说说话。", "Không có gì ạ, em chỉ muốn nói chuyện với cô."],
          ["yixue", "好啊。你今天没课吗？", "Được chứ. Hôm nay em không có tiết à?"],
          ["jiayue", "下午有课。您那里天气怎么样？", "Chiều em mới có tiết. Chỗ cô thời tiết thế nào ạ?"],
          ["yixue", "北京这几天虽然是晴天，但是有点儿冷。", "Bắc Kinh mấy hôm nay tuy nắng nhưng hơi lạnh."],
          ["jiayue", "我这里比北京冷多了，外边还正下着雪呢！", "Chỗ em lạnh hơn Bắc Kinh nhiều, ngoài kia tuyết còn đang rơi!"],
        ],
        words: [
          { zh: "事情", py: "shìqing", pos: "danh từ", vi: "việc, chuyện", en: "matter; affair", hv: "sự tình", image: img("w-shiqing"), ex: [["我今天事情很多。", "Hôm nay tôi nhiều việc lắm."]] },
          { zh: "晴", py: "qíng", pos: "tính từ", vi: "nắng, quang mây", en: "sunny; clear", hv: "tình", image: img("w-qing"), ex: [["明天是晴天。", "Ngày mai trời nắng."]] },
          { zh: "正", py: "zhèng", pos: "phó từ", vi: "đang, đúng lúc đang", en: "just (doing)", hv: "chính", image: img("w-zheng"), ex: [["他正看书呢。", "Anh ấy đang đọc sách."]] },
        ],
        grammar: [
          { title: "比……冷多了: hơn nhiều", formula: ["A", "比", "B", "tính từ", "多了 / 得多"], image: img("w-qing"),
            vi: "Muốn nói chênh nhau nhiều, thêm 多了 hoặc 得多 sau tính từ. Hai cách như nhau.",
            arrows: [
              { from: "这里比北京冷。", to: "这里比北京冷多了。", why: "Chênh nhiều: thêm 多了." },
              { from: "飞机比火车快多了。", to: "飞机比火车快得多。", why: "得多 cũng là hơn nhiều." },
              { from: "这里比北京很冷。", to: "这里比北京冷得多。", why: "Có 比 thì không dùng 很.", fix: true },
            ],
            ex: [["红茶比绿茶好喝得多。", "Hồng trà ngon hơn trà xanh nhiều."]],
            build: [["我这里", "chỗ em"], ["比北京", "hơn Bắc Kinh"], ["冷", "lạnh"], ["多了。", "nhiều"]], buildVi: "Chỗ em lạnh hơn Bắc Kinh nhiều." },
        ],
        chain: { frame: "今天比昨天___多了。", vi: "Hôm nay … hơn hôm qua nhiều.", title: "Hôm nay so với hôm qua", items: [["冷", "Hôm nay lạnh hơn hôm qua nhiều."], ["热", "Hôm nay nóng hơn hôm qua nhiều."], ["忙", "Hôm nay bận hơn hôm qua nhiều."]] },
        strokes: ["晴", "正"],
      },
      {
        id: "2", time: "课文 2", zh: "昨天比今天下得大", tone: "zuó tiān bǐ jīn tiān xià de dà", title: "Tuyết rơi có to không?", say: "昨天比今天下得大。", map: "昨天比今天下得大", app: "Chị em",
        place: "Ở phòng khách, Vương Nhất Tuyết gọi cho em gái Vương Nhất Phi.", image: img("scene-2"), book: "Sách trang 105 và 106",
        dialogue: [
          ["yixue", "喂，一飞，听家月说你那边下雪了，下得大不大？", "A lô, Nhất Phi, nghe Gia Nguyệt nói chỗ em có tuyết, rơi có to không?"],
          ["wang", "今天不大，昨天比今天下得大。", "Hôm nay không to, hôm qua rơi to hơn hôm nay."],
          ["yixue", "天气不好，你去外面的时候多穿点儿衣服。", "Thời tiết xấu, lúc ra ngoài em mặc thêm áo nhé."],
          ["wang", "这几天我在网上上课，没出去过。", "Mấy hôm nay em dạy trên mạng, chưa ra ngoài lần nào."],
          ["yixue", "那就好，有事记得给我打电话。", "Thế thì tốt, có việc nhớ gọi cho chị."],
          ["wang", "好的。现在不下雪了，我出去买点儿吃的。", "Vâng. Giờ hết tuyết rồi, em ra ngoài mua ít đồ ăn."],
          ["yixue", "一次多买点儿，阴天下雪什么的就少出去吧。", "Mua một lần nhiều vào, trời âm u hay có tuyết thì ít ra ngoài thôi."],
        ],
        words: [
          { zh: "外面", py: "wàimiàn", pos: "danh từ", vi: "bên ngoài", en: "outside", hv: "ngoại diện", image: img("w-waimian"), ex: [["外面很冷。", "Bên ngoài rất lạnh."]] },
          { zh: "阴", py: "yīn", pos: "tính từ", vi: "âm u, nhiều mây", en: "cloudy; overcast", hv: "âm", image: img("w-yin"), ex: [["今天阴天。", "Hôm nay trời âm u."]] },
        ],
        grammar: [
          { title: "比 đi với 得: 比 đứng được hai chỗ", formula: ["A", "比 B", "động từ 得", "thế nào"], image: img("w-waimian"),
            vi: "So cách làm một việc: 比 B đứng trước động từ, hoặc đứng sau 得. Nghĩa không đổi.",
            arrows: [
              { from: "昨天比今天下得大。", to: "昨天下得比今天大。", why: "比今天 dời ra sau 得." },
              { from: "妈妈比我睡得晚。", to: "妈妈睡得比我晚。", why: "Cùng một nghĩa." },
              { from: "妈妈睡比我得晚。", to: "妈妈睡得比我晚。", why: "得 dính liền động từ.", fix: true },
            ],
            ex: [["李文跑得比白家月快。", "Lý Văn chạy nhanh hơn Bạch Gia Nguyệt."]],
            build: [["昨天", "hôm qua"], ["比今天", "hơn hôm nay"], ["下得", "rơi"], ["大。", "to"]], buildVi: "Hôm qua rơi to hơn hôm nay." },
        ],
        strokes: ["外", "阴"],
      },
      {
        id: "3", time: "课文 3", zh: "你跑步跑得比我快", tone: "nǐ pǎo bù pǎo de bǐ wǒ kuài", title: "Đi chạy bộ đi!", say: "你跑步跑得比我快。", map: "跑得比我快", app: "Rủ chạy bộ",
        place: "Trong phòng, Lý Văn gọi điện cho Bạch Gia Nguyệt.", image: img("scene-3"), book: "Sách trang 106 đến 108",
        dialogue: [
          ["liwen", "喂，家月，今天天气不错，我们去跑步吧！", "A lô, Gia Nguyệt, hôm nay trời đẹp, mình đi chạy bộ đi!"],
          ["jiayue", "你跑步跑得比我快，我们能一起跑吗？", "Cậu chạy nhanh hơn mình, mình chạy cùng nhau được không?"],
          ["liwen", "可以的，我慢慢跑，等着你。", "Được mà, mình chạy chậm thôi, chờ cậu."],
          ["jiayue", "好吧。你真爱跑步啊！", "Thôi được. Cậu thích chạy bộ thật đấy!"],
          ["liwen", "我从小就经常跟爸爸跑步，跑步能让人快乐！", "Từ nhỏ mình đã hay chạy với bố, chạy bộ làm người ta vui!"],
          ["jiayue", "好，那我准备一下。", "Được, vậy mình chuẩn bị một chút."],
          ["liwen", "我现在坐地铁去找你，一会儿楼下见。", "Giờ mình đi tàu điện ngầm đến tìm cậu, lát nữa gặp dưới nhà."],
        ],
        words: [
          { zh: "从小", py: "cóngxiǎo", pos: "phó từ", vi: "từ nhỏ", en: "since childhood", hv: "tòng tiểu", image: img("w-congxiao"), ex: [["我从小就喜欢画画儿。", "Từ nhỏ tôi đã thích vẽ."]] },
          { zh: "地铁", py: "dìtiě", pos: "danh từ", vi: "tàu điện ngầm", en: "subway", hv: "địa thiết", image: img("w-ditie"), ex: [["我坐地铁去公司。", "Tôi đi tàu điện ngầm đến công ty."]] },
          { zh: "楼", py: "lóu", pos: "danh từ", vi: "tòa nhà, tầng", en: "building; floor", hv: "lâu", image: img("w-lou"), ex: [["我在楼下等你。", "Tôi đợi bạn ở dưới nhà."]] },
        ],
        grammar: [
          { title: "跑步跑得比我快: có tân ngữ thì sao?", formula: ["A", "động từ + tân ngữ", "động từ 得", "比 B", "thế nào"], image: img("w-ditie"),
            vi: "Có tân ngữ thì nói lại động từ, hoặc đưa tân ngữ lên trước. 跑步, 唱歌, 游泳 cũng phải nói lại chữ đầu.",
            arrows: [
              { from: "他踢足球比我好。", to: "他踢足球踢得比我好。", why: "Nói lại 踢." },
              { from: "家月写汉字写得比天中好。", to: "家月汉字写得比天中好。", why: "Hoặc đưa 汉字 lên trước." },
              { from: "你跑步得比我快。", to: "你跑步跑得比我快。", why: "跑步 phải nói lại 跑.", fix: true },
            ],
            ex: [["她唱歌比我唱得好听。", "Cô ấy hát hay hơn tôi."]],
            build: [["你跑步", "cậu chạy bộ"], ["跑得", "chạy"], ["比我", "hơn mình"], ["快。", "nhanh"]], buildVi: "Cậu chạy nhanh hơn mình." },
        ],
        strokes: ["地", "楼"],
      },
      {
        id: "4", time: "课文 4", zh: "今天是个大晴天", tone: "jīn tiān shì gè dà qíng tiān", title: "Nhật ký ngày nắng", say: "今天是个大晴天。", map: "今天是个大晴天", app: "Nhật ký",
        place: "Trong phòng, Bạch Gia Nguyệt viết nhật ký.", image: img("scene-4"), book: "Sách trang 108 đến 110", letter: "Đọc nhật ký. Chạm vào từng câu để nghe.",
        dialogue: [
          ["jiayue", "前几天天气不好，我没走路，每天坐两站地铁去学校。", "Mấy hôm trước thời tiết xấu, mình không đi bộ, ngày nào cũng đi hai bến tàu điện ngầm đến trường."],
          ["jiayue", "今天是个大晴天，李文让我跟他去外面跑步。", "Hôm nay trời nắng to, Lý Văn rủ mình ra ngoài chạy bộ."],
          ["jiayue", "他小时候经常跑步，跑得比我快，但是他会等我。", "Hồi nhỏ cậu ấy hay chạy bộ, chạy nhanh hơn mình, nhưng cậu ấy sẽ chờ mình."],
          ["jiayue", "跟李文一起跑步，我好高兴啊！", "Chạy bộ cùng Lý Văn, mình vui quá!"],
        ],
        words: [
          { zh: "站", py: "zhàn", pos: "danh từ", vi: "bến, trạm, ga", en: "stop; station", hv: "trạm", image: img("w-zhan"), ex: [["我坐三站就到了。", "Tôi đi ba bến là đến."]] },
          { zh: "小时候", py: "xiǎoshíhou", pos: "danh từ", vi: "hồi nhỏ", en: "childhood", hv: "tiểu thời hậu", image: img("w-xiaoshihou"), ex: [["我小时候不爱吃鱼。", "Hồi nhỏ tôi không thích ăn cá."]] },
          { zh: "好", py: "hǎo", pos: "phó từ", vi: "quá, thật", en: "so; quite", hv: "hảo", image: img("w-hao"), ex: [["今天好冷啊！", "Hôm nay lạnh quá!"]] },
        ],
        grammar: [],
        fill: [
          ["你看，前边的那个人___高啊！", "好", "Bạn xem, người phía trước cao quá!"],
          ["今天的天气没有昨天好，___正下着雨呢。", "外面", "Hôm nay thời tiết không đẹp bằng hôm qua, bên ngoài đang mưa."],
          ["公司这几天___很多，我太忙了。", "事情", "Mấy hôm nay công ty nhiều việc, tôi bận quá."],
          ["我___就爱动，经常跟朋友一起踢球。", "从小", "Từ nhỏ tôi đã thích vận động, hay đá bóng với bạn."],
          ["快要考试了，她___看书呢。", "正", "Sắp thi rồi, cô ấy đang đọc sách."],
        ],
        look: [
          { image: img("look-1"), zh: "___我比弟弟高多了。", a: "小时候", vi: "Hồi nhỏ mình cao hơn em trai nhiều." },
          { image: img("look-2"), zh: "明天的天气会比今天好___。", a: "得多", vi: "Thời tiết ngày mai sẽ đẹp hơn hôm nay nhiều." },
          { image: img("look-3"), zh: "弟弟跑___比姐姐快。", a: "得", vi: "Em trai chạy nhanh hơn chị." },
          { image: img("look-4"), zh: "她___我唱得好听。", a: "比", vi: "Cô ấy hát hay hơn tôi." },
        ],
        pairTitle: "Gọi điện hỏi thời tiết",
        pair: [["喂，你在做什么呢？", "A lô, bạn đang làm gì đấy?"], ["我在家休息呢。你那里天气怎么样？", "Mình đang nghỉ ở nhà. Chỗ bạn thời tiết thế nào?"], ["阴天，比昨天冷多了。", "Trời âm u, lạnh hơn hôm qua nhiều."], ["我这里是大晴天，你来我家吧！", "Chỗ mình nắng to, bạn đến nhà mình đi!"]],
        strokes: ["站", "时"],
      },
    ],

    walk: {
      intro: "Từ cuộc điện thoại ngày tuyết đến buổi chạy bộ ngày nắng. Sáu câu để trời quang.",
      got: "Trời sáng thêm một chút!",
      stops: [
        { time: "Nghe điện thoại", vi: "Hỏi bạn có việc gì không.", a: "有什么事情吗？", o: ["有事情什么吗？", "什么有事情吗？"] },
        { time: "Hỏi thăm", vi: "Hỏi chỗ bạn thời tiết thế nào.", a: "你那里天气怎么样？", o: ["你那里怎么样天气？", "你天气那里怎么样？"] },
        { time: "So hai nơi", vi: "Nói chỗ này lạnh hơn Bắc Kinh nhiều.", a: "这里比北京冷多了。", o: ["这里比北京很冷。", "这里多冷比北京了。"] },
        { time: "Tuyết rơi", vi: "Nói hôm qua rơi to hơn hôm nay.", a: "昨天比今天下得大。", o: ["昨天下比今天得大。", "昨天比今天大得下。"] },
        { time: "Rủ chạy bộ", vi: "Nói bạn chạy nhanh hơn mình.", a: "你跑步跑得比我快。", o: ["你跑步得比我快。", "你比我跑步快得。"] },
        { time: "Dưới nhà", vi: "Nói lát nữa gặp dưới nhà.", a: "一会儿楼下见。", o: ["一会儿下楼看。", "楼下一会儿见着。"] },
      ],
      all: "Đủ sáu câu, trời quang mây tạnh!",
      some: "Được {n} câu rồi. Gọi lại một lần cho trời nắng hẳn nhé.",
    },

    cando: [
      ["Hỏi thời tiết chỗ khác.", "你那里天气怎么样？"],
      ["Nói hơn nhiều.", "这里比北京冷多了。"],
      ["So cách làm một việc.", "昨天比今天下得大。"],
      ["Khen bạn làm giỏi hơn mình.", "你跑步跑得比我快。"],
      ["Hẹn gặp ở dưới nhà.", "一会儿楼下见。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Chỗ này lạnh hơn Bắc Kinh nhiều.", a: "这里比北京冷多了。", o: ["这里比北京很冷。", "北京比这里冷多了。"] },
      { id: "q2", l: 1, mode: "listen", say: "北京这几天虽然是晴天，但是有点儿冷。", q: "Nghe. Bắc Kinh thế nào?", a: "nắng nhưng hơi lạnh", o: ["đang có tuyết", "nắng và nóng"] },
      { id: "q3", l: 1, mode: "order", q: "Máy bay nhanh hơn tàu hỏa nhiều.", a: ["飞机", "比火车", "快", "得多。"] },
      { id: "q4", l: 1, mode: "mc", q: "Hôm nay tôi nhiều việc lắm.", a: "我今天事情很多。", o: ["我今天天气很多。", "我今天很多事情是。"] },
      { id: "q5", l: 1, mode: "tone", say: "事情", q: "Nghe và chọn pinyin đúng.", a: "shìqing", o: ["shíqing", "shǐqing"] },
      { id: "q6", l: 1, mode: "tf", q: "白家月那里正下着雪。", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "Trời quang, có nắng:", a: "晴天", o: ["阴天", "下雪"] },

      { id: "q8", l: 2, mode: "mc", q: "昨天比今天下得大。Nói cách khác:", a: "昨天下得比今天大。", o: ["今天下得比昨天大。", "昨天下比今天得大。"] },
      { id: "q9", l: 2, mode: "listen", say: "现在不下雪了，我出去买点儿吃的。", q: "Nghe. Cô ấy đi làm gì?", a: "mua đồ ăn", o: ["đi dạy", "mua quần áo"] },
      { id: "q10", l: 2, mode: "order", q: "Mẹ ngủ muộn hơn mình.", a: ["妈妈", "比我", "睡得", "晚。"] },
      { id: "q11", l: 2, mode: "mc", q: "Bên ngoài rất lạnh.", a: "外面很冷。", o: ["后面很冷。", "外面很阴。"] },
      { id: "q12", l: 2, mode: "tone", say: "外面", q: "Nghe và chọn pinyin đúng.", a: "wàimiàn", o: ["wáimiàn", "wàimián"] },
      { id: "q13", l: 2, mode: "tf", q: "今天的雪比昨天大。", a: "Sai", why: "昨天比今天下得大。" },
      { id: "q14", l: 2, mode: "mc", q: "Trái nghĩa với 晴:", a: "阴", o: ["冷", "正"] },

      { id: "q15", l: 3, mode: "mc", q: "Cậu chạy nhanh hơn mình.", a: "你跑步跑得比我快。", o: ["你跑步得比我快。", "你跑得步比我快。"] },
      { id: "q16", l: 3, mode: "listen", say: "我现在坐地铁去找你，一会儿楼下见。", q: "Nghe. Bạn ấy đi bằng gì?", a: "tàu điện ngầm", o: ["taxi", "chạy bộ"] },
      { id: "q17", l: 3, mode: "order", q: "Anh ấy đá bóng giỏi hơn tôi.", a: ["他踢足球", "踢得", "比我", "好。"] },
      { id: "q18", l: 3, mode: "mc", q: "Tôi đợi bạn ở dưới nhà.", a: "我在楼下等你。", o: ["我在下楼等你。", "我楼下等你在。"] },
      { id: "q19", l: 3, mode: "tone", say: "地铁", q: "Nghe và chọn pinyin đúng.", a: "dìtiě", o: ["dìtiē", "dǐtiě"] },
      { id: "q20", l: 3, mode: "tf", q: "李文从小就跟爸爸跑步。", a: "Đúng" },
      { id: "q21", l: 3, mode: "mc", q: "我___就喜欢画画儿。", a: "从小", o: ["一会儿", "正"] },

      { id: "q22", l: 4, mode: "mc", q: "Tôi đi ba bến là đến.", a: "我坐三站就到了。", o: ["我坐三楼就到了。", "我三站坐就到了。"] },
      { id: "q23", l: 4, mode: "listen", say: "今天是个大晴天，李文让我跟他去外面跑步。", q: "Nghe. Hôm nay trời thế nào?", a: "nắng to", o: ["âm u", "có tuyết"] },
      { id: "q24", l: 4, mode: "order", q: "Ngày nào mình cũng đi hai bến tàu điện ngầm.", a: ["我", "每天", "坐两站", "地铁。"] },
      { id: "q25", l: 4, mode: "mc", q: "Hôm nay lạnh quá!", a: "今天好冷啊！", o: ["今天冷好啊！", "今天多了冷！"] },
      { id: "q26", l: 4, mode: "tone", say: "小时候", q: "Nghe và chọn pinyin đúng.", a: "xiǎoshíhou", o: ["xiàoshíhou", "xiǎoshìhou"] },
      { id: "q27", l: 4, mode: "tf", q: "李文跑得快，他不等白家月。", a: "Sai", why: "他会等白家月。" },
      { id: "q28", l: 4, mode: "mc", q: "Hồi nhỏ mình cao hơn em trai nhiều.", a: "小时候我比弟弟高多了。", o: ["小时候弟弟比我高多了。", "小时候我比弟弟很高。"] },
    ],

    /* city, Vietnamese name, degrees, weather sentence, its meaning */
    cities: [["哈尔滨", "Cáp Nhĩ Tân", -18, "正下着雪呢。", "Tuyết đang rơi."], ["北京", "Bắc Kinh", 1, "是晴天。", "Trời nắng."], ["西安", "Tây An", 5, "是阴天。", "Trời âm u."], ["上海", "Thượng Hải", 11, "正下着雨呢。", "Trời đang mưa."], ["河内", "Hà Nội", 24, "是大晴天。", "Trời nắng to."]],
    ways: [["昨天", "比今天", "下得", "大。", "Hôm qua (tuyết) rơi to hơn hôm nay."], ["妈妈", "比我", "睡得", "晚。", "Mẹ ngủ muộn hơn mình."], ["李文", "比家月", "跑得", "快。", "Lý Văn chạy nhanh hơn Gia Nguyệt."]],
  };
  const U = window.PCA_UNIT, C = U.cities;
  /* the city picked last speaks first; hot words only for the warmest one */
  U.versus = (a, b) => { const d = Math.abs(C[a][2] - C[b][2]), much = d >= 8, hot = C[a][2] > C[b][2] && C[a][2] > 20; if (!hot && C[a][2] > C[b][2]) [a, b] = [b, a]; return [`${C[a][0]}比${C[b][0]}${hot ? "热" : "冷"}${much ? "多了" : "一点儿"}。`, `${C[a][1]} ${hot ? "nóng" : "lạnh"} hơn ${C[b][1]} ${much ? "nhiều" : "một chút"}.`]; };
  U.way = (i, k) => { const w = U.ways[i]; return k ? w[0] + w[2] + w[1] + w[3] : w[0] + w[1] + w[2] + w[3]; };
  U.extraSay = [...new Set([...C.flatMap((_, a) => C.map((_, b) => a === b ? "" : U.versus(a, b)[0])).filter(Boolean), ...U.ways.flatMap((_, i) => [U.way(i, 0), U.way(i, 1)]), "哪儿更冷？", "冷多了！", "下得大不大？", "去跑步吧！", "大晴天！", "楼下见！"])];
  const sun = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffc43d"/>`;
  const cl = (x, y, k, f) => `<path transform="translate(${x} ${y}) scale(${k})" d="M-70 30a34 34 0 0 1 4-66 46 46 0 0 1 86-14 38 38 0 0 1 50 36 26 26 0 0 1-6 44z" fill="${f}"/>`;
  const drops = (n, f) => [...Array(n)].map((_, i) => f(18 + (i * 97) % 380, 60 + (i * 61) % 200, i)).join("");
  const V = [
    `<path d="M0 0h400v300H0z" fill="#8c9ad6"/>${cl(100, 60, .9, "#b9c4ee")}${cl(300, 44, 1.100, "#a9b6e6")}<g><path d="M130 250V150h140v100z" fill="#5f8a7a"/><path d="M160 150v-30h80v30z" fill="#4b7566"/><path d="M200 34q-6 16-26 30-26 22-14 56h80q12-34-14-56-20-14-26-30z" fill="#3c6457"/><path d="M200 34V16M192 24h16" stroke="#ffc43d" stroke-width="4"/><path d="M182 250v-40a18 18 0 0 1 36 0v40zM146 170h16v30h-16zM238 170h16v30h-16z" fill="#1d2456"/><path d="M168 72q10-20 32-38 22 18 32 38-32-16-64 0z" fill="#fff"/><path d="M124 150h152v9H124z" fill="#fff"/></g><path d="M0 250q100-26 200-6t200-8v64H0z" fill="#fff"/><g fill="#fff">${drops(26, (x, y, i) => `<circle cx="${x}" cy="${y}" r="${3 + i % 4}"/>`)}</g>`,
    `<path d="M0 0h400v300H0z" fill="#9fd8f5"/>${sun(320, 66, 32)}<g transform="translate(200 256) scale(1.500)"><path d="M-80 0v-46H80V0z" fill="#c2331b"/><path d="M-16 0v-22a16 16 0 0 1 32 0V0zM-58 0v-16a9 9 0 0 1 18 0V0zM40 0v-16a9 9 0 0 1 18 0V0z" fill="#3a1010"/><path d="M-88-46H88l-14-18H-74z" fill="#ffc43d"/><path d="M-52-64h104v-18H-52z" fill="#c2331b"/><path d="M-66-82H66l-22-28h-88z" fill="#ffc43d"/></g><path d="M0 254h400v46H0z" fill="#c9cbd8"/>`,
    `<path d="M0 0h400v300H0z" fill="#aeb4c4"/>${cl(90, 60, 1.100, "#8e95a8")}${cl(230, 40, 1.300, "#9ba2b4")}${cl(350, 80, .9, "#8e95a8")}<g transform="translate(200 258) scale(1.500)"><path d="M-76 0l10-46H66L76 0z" fill="#9a8568"/><path d="M-14 0v-20a14 14 0 0 1 28 0V0z" fill="#2b2418"/><path d="M-62-46H62l14-14H-76z" fill="#4f7a62"/><path d="M-44-60h88v-20h-88z" fill="#a8402b"/><path d="M-60-80H60l-26-28h-68z" fill="#4f7a62"/></g><path d="M0 256h400v44H0z" fill="#8a8d7c"/>`,
    `<path d="M0 0h400v300H0z" fill="#7f95b8"/>${cl(90, 44, 1, "#a4b4cf")}${cl(290, 40, 1.300, "#94a6c5")}<g transform="translate(200 258) scale(1.350)"><path d="M0-160V0M-26 0l26-52L26 0" stroke="#7b5cd6" stroke-width="9" fill="none"/><circle cy="-58" r="24" fill="#e2487d"/><circle cy="-108" r="15" fill="#e2487d"/><path d="M44 0v-92h30V0zM80 0v-60h30V0z" fill="#4a67a5"/><path d="M-76 0v-76h34V0zM-116 0v-50h34V0z" fill="#5a78b8"/><path d="M52-80h14M52-62h14M52-44h14M52-26h14M-68-62h18M-68-42h18M-68-22h18" stroke="#ffe08a" stroke-width="6"/></g><path d="M0 256h400v44H0z" fill="#4a5a7c"/><path d="${drops(34, (x, y) => `M${x} ${y - 40}l-7 24`)}" stroke="#dbe9ff" stroke-width="4" stroke-linecap="round"/>`,
    `<path d="M0 0h400v300H0z" fill="#6cc6ef"/>${sun(74, 70, 40)}<path d="M74 16V2M74 138v-14M20 70H6M142 70h-14M36 32L26 22M112 108l10 10M36 108l-10 10M112 32l10-10" stroke="#ffc43d" stroke-width="7" stroke-linecap="round"/><path d="M0 210q200-26 400 0v90H0z" fill="#3f9f8b"/><g transform="translate(230 222)"><ellipse cy="8" rx="100" ry="16" fill="#5fae3c"/><path d="M-46 4v-46h92V4zM-34-46v-40h68v40zM-22-90v-34h44v34z" fill="#c8bd9a"/><path d="M-52-42h104v-7H-52zM-40-86h80v-7h-80zM-28-124h56l-28-26z" fill="#8b8060"/><path d="M-32 4v-24a9 9 0 0 1 18 0V4zM-9 4v-24a9 9 0 0 1 18 0V4zM14 4v-24a9 9 0 0 1 18 0V4zM-20-49v-20a8 8 0 0 1 16 0v20zM4-49v-20a8 8 0 0 1 16 0v20z" fill="#4c452f"/></g><path d="M0 196q40-40 70-10 30-50 70 10-60 26-140 20z" fill="#5fae3c"/>`,
  ];
  U.view = (i) => `<svg class="vw" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${V[i]}</svg>`;
})();
