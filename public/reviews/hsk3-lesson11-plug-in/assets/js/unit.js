/* HSK 3 Lesson 11, 看来我没办法解决这个问题. All content of the review page and the presentation. Source: 新HSK教程 3, pages 95–103. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk3-lesson11-plug-in", course: "HSK 3", lesson: "Bài 11",
      title: "看来我没办法解决这个问题", titlePy: "kàn lái wǒ méi bàn fǎ jiě jué zhè ge wèn tí", titleVi: "Xem ra tôi không có cách giải quyết vấn đề này",
      hero: "看来我没办法解决这个问题。", line: "Cắm một dây vào màn hình. Thấy dấu hiệu, đoán ra chuyện gì.",
      about: "看来, 还是 hay 或者, 把工作做完, 对我来说. Trang là phòng họp trước giờ bắt đầu: cắm từng sợi dây, màn hình sáng lên và nói điều mình đoán ra. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#2fbdb0", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a meeting room just before the talk: plug in a clue, the big screen lights up with the conclusion", navigation: "a power strip, the open part has its lamp on", signature: "pick a cable, it runs to the screen, the screen lights and says 看来", fonts: ["Bai Jamjuree","LXGW WenKai GB","Andika"], palette: ["#2fbdb0","#2d1b3d","#ff5a4f","#fff4c2","#ffffff"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "法": "fǎ", "净": "jìng", "市": "shì", "假": "jià", "课文": "kè wén", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "种": "zhòng", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "请": "qǐng", "妈妈": "mā ma", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "想": "xiǎng", "十": "shí", "孩子": "hái zi", "一个": "yí gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "两": "liǎng", "本": "běn", "三": "sān", "六": "liù", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "会": "huì", "新": "xīn", "去": "qù", "些": "xiē", "哪儿": "nǎ r", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "机": "jī", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "电": "diàn", "学校": "xué xiào", "前": "qián", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "小雪": "Xiǎo xuě", "那": "nà", "玩": "wán", "边": "biān", "杯子": "bēi zi", "售货员": "shòu huò yuán", "这些": "zhè xiē", "少": "shǎo", "不少": "bù shǎo", "苹果": "píng guǒ", "衣服": "yī fu", "件": "jiàn", "这个": "zhè ge", "衣": "yī", "果": "guǒ", "我们": "wǒ men", "他": "tā", "还": "hái", "忙": "máng", "和": "hé", "没有": "méi yǒu", "呢": "ne", "星期": "xīng qī", "做": "zuò", "饭": "fàn", "电话": "diàn huà", "他们": "tā men", "坐": "zuò", "里": "li", "后": "hòu", "上": "shàng", "到": "dào", "吃饭": "chī fàn", "学习": "xué xí", "时候": "shí hou", "什么时候": "shén me shí hou", "找": "zhǎo", "车": "chē", "昨天": "zuó tiān", "问": "wèn", "说": "shuō", "要": "yào", "有没有": "yǒu méi yǒu", "不想": "bù xiǎng", "打电话": "dǎ diàn huà", "学生们": "xué shēng men", "觉": "jiào", "开": "kāi", "杨": "Yáng", "工作": "gōng zuò", "同乐": "Tóng lè", "班": "bān", "下": "xià", "外": "wài", "工": "gōng", "下雨": "xià yǔ", "雨": "yǔ", "了": "le", "觉得": "jué de", "雪": "xuě", "来": "lái", "公司": "gōng sī", "回": "huí", "喝": "hē", "没来": "méi lái", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "打": "dǎ", "问题": "wèn tí", "一下": "yí xià", "服务员": "fú wù yuán", "给": "gěi", "杯": "bēi", "茶": "chá", "很忙": "hěn máng", "明天": "míng tiān", "电脑": "diàn nǎo", "星期六": "xīng qī liù", "写": "xiě", "都": "dōu", "话": "huà", "听": "tīng", "字": "zì", "汉语": "Hàn yǔ", "早": "zǎo", "晚": "wǎn", "下班": "xià bān", "上午": "shàng wǔ", "下午": "xià wǔ", "同学们": "tóng xué men", "北京": "Běi jīng", "家人": "jiā rén", "接": "jiē", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "名字": "míng zi", "名": "míng", "完": "wán", "星期一": "xīng qī yī", "一起": "yì qǐ", "现在": "xiàn zài", "事": "shì", "家里": "jiā li", "一天": "yì tiān", "只": "zhī", "第": "dì", "第一": "dì yī", "狗": "gǒu", "游": "yóu", "思": "si", "就": "jiù", "次": "cì", "已经": "yǐ jīng", "意思": "yì si", "过": "guò", "教": "jiào", "但": "dàn", "走": "zǒu", "起": "qǐ", "样": "yàng", "回来": "huí lái", "洗": "xǐ", "自己": "zì jǐ", "试": "shì", "更": "gèng", "面": "miàn", "礼": "lǐ", "礼物": "lǐ wù", "准备": "zhǔn bèi", "刘爷爷": "Liú yé ye", "地": "de", "得": "de", "比": "bǐ", "但是": "dàn shì", "路": "lù", "咖啡": "kā fēi", "走路": "zǒu lù", "笔": "bǐ", "错": "cuò", "题": "tí", "就要": "jiù yào", "这次": "zhè cì", "开始": "kāi shǐ", "别": "bié", "休": "xiū", "这么": "zhè me", "所以": "suǒ yǐ", "跟": "gēn", "服": "fú", "跑": "pǎo", "几个": "jǐ gè", "离": "lí", "近": "jìn", "着": "zhe", "最": "zuì", "最好": "zuì hǎo", "最近": "zuì jìn", "舒服": "shū fu", "不舒服": "bù shū fu", "儿": "ér", "出": "chū", "每": "měi", "每天": "měi tiān", "乐": "lè", "记": "jì", "虽然": "suī rán", "正": "zhèng", "外面": "wài miàn", "阴天": "yīn tiān", "地铁": "dì tiě", "多了": "duō le", "是个": "shì gè", "因为": "yīn wèi", "夫": "fu", "可能": "kě néng", "没有问题": "méi yǒu wèn tí", "丈夫": "zhàng fu", "十点": "shí diǎn", "小李": "Xiǎo Lǐ", "孩": "hái", "下去": "xià qù", "有意思": "yǒu yì si", "张": "zhāng", "见了": "jiàn le", "的时候": "de shí hou", "坏": "huài", "周": "zhōu", "子": "zi", "下个星期": "xià gè xīng qī", "一雪": "Yī xuě", "重要": "zhòng yào", "着急": "zháo jí", "短": "duǎn", "不见": "bú jiàn", "帮助": "bāng zhù", "清": "qīng", "咱们": "zán men", "办": "bàn", "别的": "bié de", "先": "xiān", "以前": "yǐ qián", "检查": "jiǎn chá", "游戏": "yóu xì", "什": "shén", "么": "me", "刘": "Liú", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "我的": "wǒ de", "你的": "nǐ de", "你看": "nǐ kàn", "校": "xiào", "把": "bǎ", "笔记": "bǐ jì", "清楚": "qīng chu", "作业": "zuò yè", "办公室": "bàn gōng shì", "行": "xíng", "看到": "kàn dào", "用": "yòng", "箱": "xiāng", "今天下午": "jīn tiān xià wǔ", "下周": "xià zhōu", "这么多": "zhè me duō", "一直": "yì zhí", "换": "huàn", "层": "céng", "才": "cái", "自": "zì", "海": "hǎi", "一样": "yí yàng", "干净": "gān jìng", "邮": "yóu", "总是": "zǒng shì", "邮件": "yóu jiàn", "铁": "tiě", "急": "jí", "电梯": "diàn tī", "决": "jué", "准": "zhǔn", "很好": "hěn hǎo", "十二": "shí èr", "声": "shēng", "星": "xīng", "才能": "cái néng", "到时候": "dào shí hou", "现": "xiàn", "几点": "jǐ diǎn", "两点": "liǎng diǎn", "苹": "píng", "喜": "xǐ", "欢": "huān", "司": "sī", "昨": "zuó", "期": "qī", "查": "chá", "汉": "hàn",
      "看来": "kàn lái", "短信": "duǎn xìn", "三层": "sān céng", "都行": "dōu xíng", "一边": "yì biān", "说话": "shuō huà", "没办法": "méi bàn fǎ", "会议室": "huì yì shì", "第一会议室": "dì yī huì yì shì", "不在": "bú zài", "不开会": "bù kāi huì", "换到": "huàn dào", "正要": "zhèng yào", "早点儿": "zǎo diǎn r", "过去": "guò qu", "接好": "jiē hǎo", "开机": "kāi jī", "看看": "kàn kan", "看不见": "kàn bú jiàn", "听不见": "tīng bú jiàn", "听得见": "tīng de jiàn", "听不清楚": "tīng bù qīng chu", "看见": "kàn jiàn", "哪里": "nǎ li", "出问题": "chū wèn tí", "有点儿": "yǒu diǎn r", "帮帮忙": "bāng bang máng", "帮忙": "bāng máng", "老张": "Lǎo Zhāng", "干不完": "gàn bù wán", "干": "gàn", "一会儿": "yí huì r", "发到": "fā dào", "做完": "zuò wán", "做不完": "zuò bù wán", "不着急": "bù zháo jí", "吃完": "chī wán", "十二点多": "shí èr diǎn duō", "几天": "jǐ tiān", "前几天": "qián jǐ tiān", "好几个": "hǎo jǐ gè", "不愿意": "bú yuàn yì", "这样": "zhè yàng", "还小": "hái xiǎo", "对": "duì", "来说": "lái shuō", "一种": "yì zhǒng", "洗干净": "xǐ gān jìng", "说错": "shuō cuò", "说清楚": "shuō qīng chu", "走下去": "zǒu xia qu", "坏了": "huài le", "阴": "yīn", "不会": "bú huì", "不一样": "bù yí yàng", "打车": "dǎ chē", "为": "wèi", "为什么": "wèi shén me", "为了": "wèi le", "做饭": "zuò fàn", "还没": "hái méi", "上海": "Shàng hǎi", "想好": "xiǎng hǎo", "封": "fēng", "帮": "bāng", "什么样": "shén me yàng", "还是": "hái shi", "不能": "bù néng", "没接电话": "méi jiē diàn huà", "接电话": "jiē diàn huà", "会议": "huì yì", "经理": "jīng lǐ", "开会": "kāi huì", "后天": "hòu tiān", "地点": "dì diǎn", "室": "shì", "发": "fā", "笔记本电脑": "bǐ jì běn diàn nǎo", "或者": "huò zhě", "声音": "shēng yīn", "办法": "bàn fǎ", "解决": "jiě jué", "只能": "zhǐ néng", "别人": "bié rén", "请假": "qǐng jià", "同事": "tóng shì", "休假": "xiū jià", "怕": "pà", "邮箱": "yóu xiāng", "愿意": "yuàn yì", "城市": "chéng shì", "离开": "lí kāi", "机会": "jī huì", "生活": "shēng huó", "或": "huò",
    },

    cast: {
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
      tongle: { zh: "杨同乐", vi: "Dương Đồng Lạc", image: "../_cast/assets/img/face-tongle.webp", voice: "zh-CN-YunxiNeural" },
      liuming: { zh: "刘明", vi: "Lưu Minh", image: "../_cast/assets/img/face-liuming.webp", voice: "zh-CN-YunyangNeural" },
      xiaoxue: { zh: "刘小雪", vi: "Lưu Tiểu Tuyết", image: "../_cast/assets/img/face-xiaoxue.webp", voice: "zh-CN-XiaoyiNeural" },
      xiaoming: { zh: "刘小明", vi: "Lưu Tiểu Minh", image: "../_cast/assets/img/face-xiaoming.webp", voice: "zh-CN-YunxiaNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "会议几点开始？", tone: "huì yì jǐ diǎn kāi shǐ", title: "Dời buổi họp", say: "会议室的电脑或者自己的电脑都可以。", map: "会议几点开始？", app: "Văn phòng",
        place: "Trong văn phòng, Vương Nhất Tuyết và Dương Đồng Lạc bàn công việc.", image: img("scene-1"), book: "Sách trang 96 và 97",
        dialogue: [
          ["yixue", "会议下午几点开始？", "Cuộc họp chiều nay mấy giờ bắt đầu?"],
          ["tongle", "今天下午经理不在，不开会了。", "Chiều nay giám đốc không có ở đây, không họp nữa."],
          ["yixue", "那什么时候开会？", "Vậy bao giờ họp?"],
          ["tongle", "后天上午十点，会议地点换到第一会议室。我正要给大家发邮件。", "Mười giờ sáng ngày kia, chỗ họp đổi sang phòng họp số một. Tôi đang định gửi thư cho mọi người."],
          ["yixue", "开会的时候，我们用会议室的电脑还是自己的笔记本电脑？", "Lúc họp mình dùng máy tính của phòng họp hay máy tính xách tay của mình?"],
          ["tongle", "会议室的电脑或者自己的电脑都可以。", "Máy của phòng họp hoặc máy của mình đều được."],
          ["yixue", "那到时候咱们早点儿过去，你帮我把电脑接好吧。", "Vậy hôm đó mình qua sớm một chút, anh giúp tôi nối máy tính nhé."],
        ],
        words: [
          { zh: "会议", py: "huìyì", pos: "danh từ", vi: "cuộc họp", en: "meeting", hv: "hội nghị", image: img("w-huiyi"), ex: [["会议两点开始。", "Cuộc họp bắt đầu lúc hai giờ."]] },
          { zh: "经理", py: "jīnglǐ", pos: "danh từ", vi: "giám đốc, quản lý", en: "manager", hv: "kinh lí", image: img("w-jingli"), ex: [["经理在办公室。", "Giám đốc ở trong văn phòng."]] },
          { zh: "开会", py: "kāihuì", pos: "động từ", vi: "họp", en: "have a meeting", hv: "khai hội", image: img("w-kaihui"), ex: [["我们每天开会。", "Ngày nào chúng tôi cũng họp."]] },
          { zh: "后天", py: "hòutiān", pos: "danh từ", vi: "ngày kia", en: "the day after tomorrow", hv: "hậu thiên", image: img("w-houtian"), ex: [["后天是星期六。", "Ngày kia là thứ bảy."]] },
          { zh: "地点", py: "dìdiǎn", pos: "danh từ", vi: "địa điểm", en: "place", hv: "địa điểm", image: img("w-didian"), ex: [["会议的地点在哪儿？", "Địa điểm họp ở đâu?"]] },
          { zh: "室", py: "shì", pos: "danh từ", vi: "phòng", en: "room", hv: "thất", image: img("w-shi"), ex: [["会议室在三层。", "Phòng họp ở tầng ba."]] },
          { zh: "发", py: "fā", pos: "động từ", vi: "gửi", en: "send", hv: "phát", image: img("w-fa"), ex: [["我给你发短信。", "Tôi nhắn tin cho bạn."]] },
          { zh: "笔记本电脑", py: "bǐjìběndiànnǎo", pos: "danh từ", vi: "máy tính xách tay", en: "laptop", hv: "bút kí bản điện não", image: img("w-bijiben"), ex: [["这是我的笔记本电脑。", "Đây là máy tính xách tay của tôi."]] },
          { zh: "或者", py: "huòzhě", pos: "liên từ", vi: "hoặc", en: "or", hv: "hoặc giả", image: img("w-huozhe"), ex: [["喝茶或者咖啡都可以。", "Uống trà hoặc cà phê đều được."]] },
        ],
        grammar: [
          { title: "还是 hay 或者?", formula: ["还是 trong câu hỏi", "或者 trong câu kể"], image: img("w-huozhe"),
            vi: "Hỏi để chọn dùng 还是. Kể ra cái nào cũng được dùng 或者.",
            arrows: [
              { from: "你喝茶？你喝咖啡？", to: "你喝茶还是咖啡？", why: "Câu hỏi, chờ người kia chọn." },
              { from: "茶可以，咖啡也可以。", to: "茶或者咖啡都可以。", why: "Câu kể, cái nào cũng được." },
              { from: "你坐地铁或者打车？", to: "你坐地铁还是打车？", why: "Câu hỏi không dùng 或者.", fix: true },
            ],
            ex: [["你可以坐地铁或者打车去学校。", "Bạn có thể đi tàu điện ngầm hoặc gọi xe đến trường."]],
            build: [["我们", "chúng ta"], ["今天去", "hôm nay đi"], ["还是", "hay"], ["后天去？", "ngày kia đi"]], buildVi: "Chúng ta đi hôm nay hay ngày kia?",
          },
        ],
        strokes: ["发", "或"],
      },
      {
        id: "2", time: "课文 2", zh: "看来我没办法", tone: "kàn lái wǒ méi bàn fǎ", title: "Máy tính hỏng rồi", say: "看来我没办法解决这个问题，只能找别人来帮帮忙了。", map: "看来我没办法", app: "Phòng họp",
        place: "Trong phòng họp, Vương Nhất Tuyết và Dương Đồng Lạc chuẩn bị trước giờ họp.", image: img("scene-2"), book: "Sách trang 97 đến 99",
        dialogue: [
          ["yixue", "电脑接好了吗？", "Nối máy tính xong chưa?"],
          ["tongle", "已经接好了，您开机看看有没有问题。", "Nối xong rồi, chị mở máy xem có vấn đề gì không."],
          ["yixue", "现在什么都看不见。", "Bây giờ chẳng thấy gì cả."],
          ["tongle", "我检查一下哪里出问题了……您再试一下。", "Để tôi kiểm tra xem trục trặc ở đâu… Chị thử lại xem."],
          ["yixue", "看见了，但是听不见声音。", "Thấy rồi, nhưng không nghe thấy tiếng."],
          ["tongle", "现在呢？", "Giờ thì sao?"],
          ["yixue", "听得见声音，但是声音有点儿小，听不清楚。", "Nghe thấy tiếng rồi, nhưng hơi nhỏ, nghe không rõ."],
          ["tongle", "看来我没办法解决这个问题，只能找别人来帮帮忙了。", "Xem ra tôi không có cách giải quyết vấn đề này, chỉ còn cách nhờ người khác giúp thôi."],
        ],
        words: [
          { zh: "声音", py: "shēngyīn", pos: "danh từ", vi: "âm thanh, tiếng", en: "sound", hv: "thanh âm", image: img("w-shengyin"), ex: [["外面有声音。", "Bên ngoài có tiếng động."]] },
          { zh: "看来", py: "kànlái", pos: "động từ", vi: "xem ra, có vẻ", en: "it seems", hv: "khán lai", image: img("w-kanlai"), ex: [["看来他很忙。", "Xem ra anh ấy rất bận."]] },
          { zh: "办法", py: "bànfǎ", pos: "danh từ", vi: "cách", en: "way; approach", hv: "biện pháp", image: img("w-banfa"), ex: [["我有一个好办法。", "Tôi có một cách hay."]] },
          { zh: "解决", py: "jiějué", pos: "động từ", vi: "giải quyết", en: "solve", hv: "giải quyết", image: img("w-jiejue"), ex: [["问题解决了。", "Vấn đề được giải quyết rồi."]] },
          { zh: "只能", py: "zhǐnéng", pos: "cụm từ", vi: "chỉ có thể, đành", en: "can only", hv: "chỉ năng", image: img("w-zhineng"), ex: [["没有车，我们只能走路。", "Không có xe, chúng tôi đành đi bộ."]] },
          { zh: "别人", py: "biérén", pos: "đại từ", vi: "người khác", en: "other people", hv: "biệt nhân", image: img("w-bieren"), ex: [["他喜欢帮助别人。", "Anh ấy thích giúp người khác."]] },
        ],
        grammar: [
          { title: "看来: xem ra", formula: ["dấu hiệu", "看来 + điều đoán ra"], image: img("scene-2"),
            vi: "Nói dấu hiệu nhìn thấy trước, rồi 看来 với điều mình đoán.",
            arrows: [
              { from: "这么晚了。他今天不会来。", to: "这么晚了，看来他今天不会来了。", why: "Nhìn giờ mà đoán." },
              { from: "电梯坏了。咱们走下去。", to: "电梯坏了，看来咱们只能走下去了。", why: "Thang máy hỏng mà đoán." },
              { from: "看来下雨我了。", to: "看来要下雨了。", why: "Sau 看来 là một câu đầy đủ.", fix: true },
            ],
            ex: [["他一直没接电话，看来他很忙。", "Anh ấy mãi không nghe máy, xem ra anh ấy rất bận."]],
            build: [["看来", "xem ra"], ["我", "tôi"], ["没办法", "không có cách"], ["解决", "giải quyết"], ["这个问题。", "vấn đề này"]], buildVi: "Xem ra tôi không có cách giải quyết vấn đề này.",
          },
        ],
        strokes: ["声", "法"],
      },
      {
        id: "3", time: "课文 3", zh: "把工作做完", tone: "bǎ gōng zuò zuò wán", title: "Nhiều việc quá", say: "吃完饭，我跟您一起把这些工作做完。", map: "把工作做完", app: "Giờ trưa",
        place: "Trong văn phòng, Vương Nhất Tuyết và Dương Đồng Lạc nói chuyện.", image: img("scene-3"), book: "Sách trang 99 và 100",
        dialogue: [
          ["yixue", "同乐，你看见老张了吗？", "Đồng Lạc, anh có thấy anh Trương không?"],
          ["tongle", "老张没来。他说家里有点儿事，所以请假了。", "Anh Trương không đến. Anh ấy bảo nhà có chút việc nên xin nghỉ rồi."],
          ["yixue", "好几个同事都休假了，开会前这么多工作我怕干不完。", "Mấy đồng nghiệp nghỉ phép cả rồi, bao nhiêu việc trước buổi họp tôi sợ làm không xong."],
          ["tongle", "十二点多了，咱们先去吃饭吧。吃完饭，我跟您一起把这些工作做完。", "Hơn mười hai giờ rồi, mình đi ăn trước đi. Ăn xong tôi cùng chị làm cho hết chỗ việc này."],
          ["yixue", "你先去吃，我想再干一会儿。明天开会前要发到公司的邮箱里。", "Anh đi ăn trước đi, tôi muốn làm thêm một lúc. Trước buổi họp ngày mai phải gửi vào hộp thư công ty."],
          ["tongle", "您没看到邮件吗？经理还没回来呢，下周才能开会。", "Chị chưa đọc thư à? Giám đốc vẫn chưa về, tuần sau mới họp được."],
          ["yixue", "那不着急了。走，吃饭去。", "Vậy thì không vội nữa. Đi, ăn cơm thôi."],
        ],
        words: [
          { zh: "请假", py: "qǐngjià", pos: "động từ", vi: "xin nghỉ", en: "ask for leave", hv: "thỉnh giả", image: img("w-qingjia"), ex: [["我想请假一天。", "Tôi muốn xin nghỉ một ngày."]] },
          { zh: "同事", py: "tóngshì", pos: "danh từ", vi: "đồng nghiệp", en: "colleague", hv: "đồng sự", image: img("w-tongshi"), ex: [["她是我的同事。", "Cô ấy là đồng nghiệp của tôi."]] },
          { zh: "休假", py: "xiūjià", pos: "động từ", vi: "nghỉ phép", en: "take a vacation", hv: "hưu giả", image: img("w-xiujia"), ex: [["我下个星期休假。", "Tuần sau tôi nghỉ phép."]] },
          { zh: "怕", py: "pà", pos: "động từ", vi: "sợ", en: "be afraid of", hv: "phạ", image: img("w-pa"), ex: [["我怕狗。", "Tôi sợ chó."]] },
          { zh: "邮箱", py: "yóuxiāng", pos: "danh từ", vi: "hộp thư", en: "mailbox", hv: "bưu tương", image: img("w-youxiang"), ex: [["你的邮箱是什么？", "Địa chỉ hộp thư của bạn là gì?"]] },
        ],
        grammar: [
          { title: "把 3: làm cho xong, cho sạch", formula: ["ai", "把 + đồ vật", "động từ + kết quả"], image: img("scene-3"),
            vi: "Làm gì với đồ vật và kết quả ra sao: 做完, 洗干净, 接好.",
            arrows: [
              { from: "妈妈洗衣服。衣服干净了。", to: "妈妈把衣服洗干净了。", why: "Giặt cho sạch." },
              { from: "我们做工作。工作完了。", to: "我们把工作做完了。", why: "Làm cho xong." },
              { from: "他还没把电脑接。", to: "他还没把电脑接好。", why: "Phải nói kết quả: 好, 完, 干净.", fix: true },
            ],
            ex: [["他还没把笔记本电脑接好呢。", "Anh ấy vẫn chưa nối xong máy tính xách tay."]],
            build: [["我跟您", "tôi với chị"], ["一起", "cùng"], ["把", "đem"], ["这些工作", "chỗ việc này"], ["做完。", "làm xong"]], buildVi: "Tôi cùng chị làm cho hết chỗ việc này.",
          },
        ],
        chain: { frame: "我把___洗干净了。", vi: "Giặt gì, rửa gì?", title: "Tôi rửa sạch … rồi.", items: [["衣服", "Tôi giặt sạch quần áo rồi."], ["苹果", "Tôi rửa sạch táo rồi."], ["杯子", "Tôi rửa sạch cốc rồi."]] },
        strokes: ["怕", "休"],
      },
      {
        id: "4", time: "课文 4", zh: "对我来说", tone: "duì wǒ lái shuō", title: "Có đi Thượng Hải không?", say: "对我来说，生活也很重要。", map: "对我来说", app: "Nhật ký",
        place: "Ở nhà, Vương Nhất Tuyết viết nhật ký.", image: img("scene-4"), book: "Sách trang 100 đến 103", letter: "nhật ký của Vương Nhất Tuyết",
        dialogue: [
          ["yixue", "前几天，上海的同事来北京了。一起吃饭时，他们跟我说最近有不少同事去上海工作了，问我愿意不愿意也去上海。", "Mấy hôm trước, đồng nghiệp ở Thượng Hải đến Bắc Kinh. Lúc ăn cơm, họ bảo dạo này nhiều đồng nghiệp sang Thượng Hải làm, hỏi tôi có muốn đi không."],
          ["yixue", "我是这样想的：现在丈夫和孩子都在北京，刘明的工作很忙，小雪和小明也还小，我去别的城市工作就要离开他们。", "Tôi nghĩ thế này: chồng con đều ở Bắc Kinh, Lưu Minh thì bận, Tiểu Tuyết và Tiểu Minh còn nhỏ, tôi đi thành phố khác làm là phải xa họ."],
          ["yixue", "虽然去上海可能会有更好的机会，但是对我来说，生活也很重要，我不愿意为工作或学习离开家人。", "Tuy đi Thượng Hải có thể có cơ hội tốt hơn, nhưng với tôi, cuộc sống cũng rất quan trọng, tôi không muốn vì công việc hay học hành mà xa gia đình."],
        ],
        words: [
          { zh: "愿意", py: "yuànyì", pos: "động từ năng nguyện", vi: "bằng lòng, muốn", en: "be willing", hv: "nguyện ý", image: img("w-yuanyi"), ex: [["你愿意帮我吗？", "Bạn có bằng lòng giúp tôi không?"]] },
          { zh: "城市", py: "chéngshì", pos: "danh từ", vi: "thành phố", en: "city", hv: "thành thị", image: img("w-chengshi"), ex: [["我喜欢这个城市。", "Tôi thích thành phố này."]] },
          { zh: "离开", py: "líkāi", pos: "động từ", vi: "rời, xa", en: "leave", hv: "li khai", image: img("w-likai"), ex: [["我明天离开北京。", "Ngày mai tôi rời Bắc Kinh."]] },
          { zh: "机会", py: "jīhuì", pos: "danh từ", vi: "cơ hội", en: "opportunity", hv: "cơ hội", image: img("w-jihui"), ex: [["这是一个好机会。", "Đây là một cơ hội tốt."]] },
          { zh: "生活", py: "shēnghuó", pos: "danh từ, động từ", vi: "cuộc sống; sống", en: "life; live", hv: "sinh hoạt", image: img("w-shenghuo"), ex: [["我很喜欢现在的生活。", "Tôi rất thích cuộc sống bây giờ."]] },
          { zh: "为", py: "wèi", pos: "giới từ", vi: "vì, cho", en: "for", hv: "vị", image: img("w-wei"), ex: [["我为你准备了礼物。", "Tôi chuẩn bị quà cho bạn."]] },
          { zh: "或", py: "huò", pos: "liên từ", vi: "hoặc", en: "or", hv: "hoặc", image: img("w-huo"), ex: [["请给我打电话或发短信。", "Hãy gọi điện hoặc nhắn tin cho tôi."]] },
        ],
        grammar: [
          { title: "对……来说: đối với …", formula: ["对 + ai + 来说", "điều người đó thấy"], image: img("scene-4"),
            vi: "Nói điều này đúng với ai, theo ý của ai.",
            arrows: [
              { from: "她觉得学汉语很有意思。", to: "对她来说，学汉语很有意思。", why: "Với cô ấy." },
              { from: "孩子玩也是学习。", to: "对孩子来说，玩也是一种学习。", why: "Với trẻ con." },
              { from: "对来说我，家人最重要。", to: "对我来说，家人最重要。", why: "Người đứng giữa 对 và 来说.", fix: true },
            ],
            ex: [["对我来说，家人比工作更重要。", "Với tôi, gia đình quan trọng hơn công việc."]],
          },
        ],
        fill: [
          ["这是同事们___你准备的礼物。", "为", "Đây là quà các đồng nghiệp chuẩn bị cho bạn."],
          ["下班以前我得把这封邮件___给大家。", "发", "Trước khi tan làm tôi phải gửi thư này cho mọi người."],
          ["每次开会我都不说话，因为我总是___说错话。", "怕", "Lần nào họp tôi cũng không nói vì tôi luôn sợ nói sai."],
          ["这次去上海开会是个好___。", "机会", "Lần này đi Thượng Hải họp là một cơ hội tốt."],
          ["这么多工作今天做不完了，___明天再说。", "只能", "Bao nhiêu việc thế này hôm nay không làm hết, đành để mai tính."],
        ],
        look: [
          { image: img("look-1"), zh: "___他没办法解决这个问题。", a: "看来", vi: "Xem ra anh ấy không có cách giải quyết." },
          { image: img("look-2"), zh: "这个机会很好，你___去上海吗？", a: "愿意", vi: "Cơ hội này rất tốt, bạn có muốn đi Thượng Hải không?" },
          { image: img("look-3"), zh: "他一边接电话，一边___邮件。", a: "发", vi: "Anh ấy vừa nghe điện thoại vừa gửi thư." },
          { image: img("look-4"), zh: "我把衣服洗干___了。", a: "净", vi: "Tôi giặt sạch quần áo rồi." },
        ],
        pairTitle: "Với bạn, công việc thế nào là tốt?",
        pair: [["对你来说，什么样的工作最好？", "Với bạn, công việc thế nào là tốt nhất?"], ["对我来说，能帮助别人的工作最好。", "Với mình, việc giúp được người khác là tốt nhất."], ["你愿意去别的城市工作吗？", "Bạn có muốn đi thành phố khác làm không?"], ["不愿意，家人更重要。", "Không, gia đình quan trọng hơn."]],
        strokes: ["市", "机"],
      },
    ],

    walk: {
      intro: "Chuẩn bị buổi họp. Mỗi câu đúng là một sợi dây được cắm.", got: "Cắm thêm được một dây!",
      stops: [
        { time: "Quầy nước", vi: "Hỏi bạn uống trà hay cà phê.", a: "你喝茶还是咖啡？", o: ["你喝茶或者咖啡？","你还是喝茶咖啡？"] },
        { time: "Bên máy tính", vi: "Nói trà hoặc cà phê đều được.", a: "茶或者咖啡都可以。", o: ["茶还是咖啡都可以。","或者茶咖啡都可以。"] },
        { time: "Bên cửa sổ", vi: "Trời âm u. Nói xem ra sắp mưa.", a: "看来要下雨了。", o: ["下雨看来要了。","看来下雨要了。"] },
        { time: "Bàn làm việc", vi: "Nói đã làm xong việc.", a: "我把工作做完了。", o: ["我把做完工作了。","我把工作做了完。"] },
        { time: "Phòng giám đốc", vi: "Xin nghỉ một ngày.", a: "我想请假一天。", o: ["我想假一天请。","我请想假一天。"] },
        { time: "Giờ nghỉ", vi: "Nói với mình gia đình quan trọng nhất.", a: "对我来说，家人最重要。", o: ["对来说我，家人最重要。","我对来说，家人最重要。"] },
      ],
      all: "Sáu dây đều cắm xong. Màn hình sáng rồi!", some: "Mới cắm được {n} dây. Đi lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Hỏi chọn cái nào.", "你喝茶还是咖啡？"],
      ["Nói cái nào cũng được.", "茶或者咖啡都可以。"],
      ["Nhìn dấu hiệu mà đoán.", "天阴了，看来要下雨了。"],
      ["Nói đã làm xong việc gì.", "我把工作做完了。"],
      ["Nói điều quan trọng với mình.", "对我来说，家人最重要。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Bạn đi tàu điện ngầm hay gọi xe?", a: "你坐地铁还是打车？", o: ["你坐地铁或者打车？","你还是坐地铁打车？"] },
      { id: "q2", l: 1, mode: "listen", say: "后天上午十点，会议地点换到第一会议室。", q: "Nghe. Khi nào họp?", a: "sáng ngày kia", o: ["chiều nay","sáng mai"] },
      { id: "q3", l: 1, mode: "order", q: "Máy phòng họp hoặc máy của mình đều được.", a: ["会议室的电脑","或者","自己的电脑","都可以。"] },
      { id: "q4", l: 1, mode: "mc", q: "我正要给大家___邮件。", a: "发", o: ["开会","怕"] },
      { id: "q5", l: 1, mode: "tone", say: "会议", q: "Nghe và chọn pinyin đúng.", a: "huìyì", o: ["huíyì","huìyī"] },
      { id: "q6", l: 1, mode: "tf", q: "今天下午经理不在。", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "今天是星期一，___是星期三。", a: "后天", o: ["明天","昨天"] },
      { id: "q8", l: 2, mode: "mc", q: "Xem ra hôm nay anh ấy không đến.", a: "看来他今天不会来了。", o: ["他看来今天了不会来。","看他来今天不会来了。"] },
      { id: "q9", l: 2, mode: "listen", say: "看见了，但是听不见声音。", q: "Nghe. Máy tính bị sao?", a: "không có tiếng", o: ["không có hình","không mở được"] },
      { id: "q10", l: 2, mode: "order", q: "Thang máy hỏng rồi, đành đi bộ xuống.", a: ["电梯坏了，","我们","只能","走下去。"] },
      { id: "q11", l: 2, mode: "mc", q: "这个问题我不会，只能问___。", a: "别人", o: ["声音","办法"] },
      { id: "q12", l: 2, mode: "tone", say: "解决", q: "Nghe và chọn pinyin đúng.", a: "jiějué", o: ["jiéjuě","jiějuē"] },
      { id: "q13", l: 2, mode: "tf", q: "同乐把声音的问题解决了。", a: "Sai", why: "他说：看来我没办法解决这个问题。" },
      { id: "q14", l: 2, mode: "mc", q: "别着急，我有一个好___。", a: "办法", o: ["别人","声音"] },
      { id: "q15", l: 3, mode: "mc", q: "Mẹ giặt sạch quần áo rồi.", a: "妈妈把衣服洗干净了。", o: ["妈妈把洗干净衣服了。","妈妈洗把衣服干净了。"] },
      { id: "q16", l: 3, mode: "listen", say: "老张没来。他说家里有点儿事，所以请假了。", q: "Nghe. Vì sao anh Trương nghỉ?", a: "nhà có việc", o: ["bị ốm","đi du lịch"] },
      { id: "q17", l: 3, mode: "order", q: "Tôi cùng chị làm hết chỗ việc này.", a: ["我跟您一起","把","这些工作","做完。"] },
      { id: "q18", l: 3, mode: "mc", q: "我不舒服，今天想___。", a: "请假", o: ["同事","邮箱"] },
      { id: "q19", l: 3, mode: "tone", say: "同事", q: "Nghe và chọn pinyin đúng.", a: "tóngshì", o: ["tōngshì","tóngshí"] },
      { id: "q20", l: 3, mode: "tf", q: "明天公司要开会。", a: "Sai", why: "经理还没回来，下周才能开会。" },
      { id: "q21", l: 3, mode: "mc", q: "我___狗，看见狗就跑。", a: "怕", o: ["发","休假"] },
      { id: "q22", l: 4, mode: "mc", q: "Với cô ấy, học tiếng Trung rất thú vị.", a: "对她来说，学汉语很有意思。", o: ["对来说她，学汉语很有意思。","她来说对，学汉语很有意思。"] },
      { id: "q23", l: 4, mode: "listen", say: "我不愿意为工作或学习离开家人。", q: "Nghe. Chị ấy không muốn gì?", a: "xa gia đình", o: ["làm việc","học thêm"] },
      { id: "q24", l: 4, mode: "order", q: "Đây là một cơ hội rất tốt.", a: ["这是","一个","很好的","机会。"] },
      { id: "q25", l: 4, mode: "mc", q: "上海是一个很大的___。", a: "城市", o: ["机会","生活"] },
      { id: "q26", l: 4, mode: "tone", say: "愿意", q: "Nghe và chọn pinyin đúng.", a: "yuànyì", o: ["yuányì","yuànyí"] },
      { id: "q27", l: 4, mode: "tf", q: "王一雪不想去上海工作。", a: "Đúng" },
      { id: "q28", l: 4, mode: "mc", q: "同学们___老师准备了一个礼物。", a: "为", o: ["或","把"] },
    ],

    clues: [["外面天阴得很。", "Ngoài trời âm u lắm.", "看来要下雨了。", "Xem ra sắp mưa rồi.", "阴天"], ["电梯坏了。", "Thang máy hỏng rồi.", "看来咱们只能走下去了。", "Xem ra mình đành đi bộ xuống.", "电梯"], ["他一直没接电话。", "Anh ấy mãi không nghe máy.", "看来他很忙。", "Xem ra anh ấy rất bận.", "电话"], ["听不见声音。", "Không nghe thấy tiếng.", "看来电脑没接好。", "Xem ra máy tính chưa nối xong.", "声音"], ["好几个同事没来。", "Mấy đồng nghiệp không đến.", "看来今天不开会了。", "Xem ra hôm nay không họp.", "同事"]],
    either: [["你喝茶", "咖啡？", 0, "Bạn uống trà hay cà phê?"], ["茶", "咖啡都可以。", 1, "Trà hoặc cà phê đều được."], ["我们今天去", "后天去？", 0, "Mình đi hôm nay hay ngày kia?"], ["今天", "后天去都行。", 1, "Hôm nay hoặc ngày kia đi đều được."], ["你坐地铁", "打车？", 0, "Bạn đi tàu điện ngầm hay gọi xe?"], ["你可以坐地铁", "打车。", 1, "Bạn có thể đi tàu điện ngầm hoặc gọi xe."]],
    results: [["衣服", "洗", "干净", "Giặt sạch quần áo rồi."], ["工作", "做", "完", "Làm xong việc rồi."], ["电脑", "接", "好", "Nối xong máy tính rồi."], ["问题", "说", "清楚", "Nói rõ vấn đề rồi."], ["名字", "写", "错", "Viết sai tên rồi."]],
  };
  const U = window.PCA_UNIT;
  U.orSay = (t) => t[0] + (t[2] ? "或者" : "还是") + t[1]; U.reSay = (t) => `我把${t[0]}${t[1]}${t[2]}了。`;
  U.extraSay = [...U.clues.flatMap((c) => [c[0], c[2]]), ...U.either.map(U.orSay), ...U.results.map(U.reSay), "会议几点开始？", "什么都看不见！", "走，吃饭去！", "你愿意去上海吗？", "接好了！"];
  /* one drawing for each clue, 200 x 150, ink lines and flat colours */
  const D = '#2d1b3d', C = '#ff5a4f', T = '#2fbdb0', W = '#ffffff';
  const PIC = [
    `<path d="M58 88a26 26 0 0 1 6-51 34 34 0 0 1 64-4 28 28 0 0 1 12 55z" fill="#8f86a3"/><path d="M70 104l-8 24M100 104l-8 24M130 104l-8 24" stroke="${T}" stroke-width="8" stroke-linecap="round"/>`,
    `<path d="M54 18h92v120H54z" fill="#8f86a3"/><path d="M62 28h36v110H62zM104 28h34v110h-34z" fill="${W}"/><path d="M50 30l100 96M150 30L50 126" stroke="${C}" stroke-width="12" stroke-linecap="round"/>`,
    `<rect x="70" y="14" width="60" height="122" rx="10" fill="${D}"/><rect x="77" y="26" width="46" height="88" fill="${T}"/><path d="M52 50q-14 24 0 48M148 50q14 24 0 48M36 38q-22 36 0 72M164 38q22 36 0 72" fill="none" stroke="${C}" stroke-width="7" stroke-linecap="round"/>`,
    `<path d="M38 58h28l36-30v94l-36-30H38z" fill="${D}"/><path d="M122 56l38 38M160 56l-38 38" stroke="${C}" stroke-width="11" stroke-linecap="round"/>`,
    `<path d="M20 92h160v12H20z" fill="${D}"/><path d="M34 104h10v34H34zM156 104h10v34h-10z" fill="${D}"/><path d="M36 40h30v44H36zM86 40h30v44H86zM136 40h30v44h-30z" fill="${C}"/>`];
  U.pic = (i) => `<svg class="cp" viewBox="0 0 200 150" aria-hidden="true">${PIC[i]}</svg>`;
})();
