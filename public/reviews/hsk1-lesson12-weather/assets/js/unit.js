/* HSK 1 Lesson 12, 昨天下雪了 All content of the review page and the presentation. Source: 新HSK教程 1, pages 86–94. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk1-lesson12-weather", course: "HSK 1", lesson: "Bài 12",
      title: "昨天下雪了", titlePy: "zuó tiān xià xuě le", titleVi: "Hôm qua tuyết rơi",
      hero: "下雪了！", heroPy: "xià xuě le", line: "Tả thời tiết, nói mình thấy trong người thế nào và đi khám bệnh.",
      about: "Nói trời mưa, tuyết rơi, nóng lạnh; dùng 了 cho việc vừa thay đổi, 太…了 để than. Trang có một khung cảnh đổi thời tiết: chọn mưa, tuyết, nắng, trời sẽ đổi theo. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#44546a", navLabel: "Dự báo", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "one hill, five kinds of weather, a coral umbrella", navigation: "a weather forecast strip", signature: "change the weather and hear the sentence", fonts: ["Coiny", "LXGW WenKai GB", "Andika"], palette: ["#44546a", "#1b2432", "#ebf1f5", "#ff9e85", "#ffffff"] },
    hero: { image: img("hero"), focus: "50% 40%" },

    lexicon: {
      /* earlier lessons */ "课文": "kè wén", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "生": "shēng", "同": "tóng", "小": "xiǎo", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "一": "yī", "几": "jǐ", "妈妈": "mā ma", "练习": "liàn xí", "王一雪": "Wáng Yī xuě", "的": "de", "这": "zhè", "吗": "ma", "想": "xiǎng", "十": "shí", "多少": "duō shao", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "两": "liǎng", "书": "shū", "三": "sān", "五": "wǔ", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "新": "xīn", "真": "zhēn", "去": "qù", "非常": "fēi cháng", "怎么": "zěn me", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "胡医生": "Hú yī shēng", "作": "zuò", "小雪": "Xiǎo xuě", "边": "biān", "这儿": "zhè r", "杯子": "bēi zi", "售货员": "shòu huò yuán", "水果": "shuǐ guǒ", "少": "shǎo", "怎么样": "zěn me yàng", "贵": "guì", "好看": "hǎo kàn", "这个": "zhè ge", "果": "guǒ", "我们": "wǒ men", "他": "tā", "星期": "xīng qī", "做": "zuò", "饭": "fàn", "里": "li", "午饭": "wǔ fàn", "上": "shàng", "吃饭": "chī fàn", "医生": "yī shēng", "正在": "zhèng zài", "医": "yī", "弟弟": "dì di", "起床": "qǐ chuáng", "睡觉": "shuì jiào", "睡": "shuì", "昨天": "zuó tiān", "对": "duì", "说": "shuō", "不想": "bù xiǎng", "学生们": "xué shēng men", "觉": "jiào", "床": "chuáng", "一飞": "Yī fēi", "高": "gāo", "胡": "Hú", "杨": "Yáng", "工作": "gōng zuò", "休息": "xiū xi", "上班": "shàng bān", "同乐": "Tóng lè", "日": "rì", "班": "bān", "半": "bàn", "医院": "yī yuàn", "下": "xià", "院": "yuàn", "外": "wài", "漂亮": "piào liang", "工": "gōng", "外边": "wài bian",
      "天气": "tiān qì", "这里": "zhè lǐ", "天": "tiān", "下雨": "xià yǔ", "雨": "yǔ", "了": "le", "有点儿": "yǒu diǎn r", "觉得": "jué de", "冷": "lěng", "不冷": "bù lěng", "冷不冷": "lěng bu lěng", "下雪": "xià xuě", "雪": "xuě", "来": "lái", "公司": "gōng sī", "生病": "shēng bìng", "看病": "kàn bìng", "病": "bìng", "一点儿": "yì diǎn r", "药": "yào", "半天": "bàn tiān", "回": "huí", "回家": "huí jiā", "再": "zài", "喝": "hē", "热": "rè", "热水": "rè shuǐ", "水": "shuǐ", "些": "xiē", "看看": "kàn kan", "不太": "bú tài", "不太好": "bú tài hǎo", "太": "tài", "后": "hòu", "气": "qì", "没来": "méi lái", "两天": "liǎng tiān", "高兴": "gāo xìng",
    },

    cast: {
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
      wang: { zh: "王一飞", vi: "Vương Nhất Phi", image: "../_cast/assets/img/face-wang.webp", voice: "zh-CN-XiaoxiaoNeural" },
      tongle: { zh: "杨同乐", vi: "Dương Đồng Lạc", image: "../_cast/assets/img/face-tongle.webp", voice: "zh-CN-YunxiNeural" },
      hu: { zh: "胡医生", vi: "Bác sĩ Hồ", image: "../_cast/assets/img/face-hu.webp", voice: "zh-CN-YunjianNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "下雨了", tone: "jīn tiān tiān qì zěn me yàng", title: "Bên đó trời thế nào?", say: "今天天气怎么样？", map: "下雨了", app: "Trời mưa",
        place: "Vương Nhất Tuyết gọi điện hỏi thời tiết chỗ Vương Nhất Phi.", image: img("scene-1"), book: "Sách trang 87 và 88",
        dialogue: [
          ["yixue", "今天天气怎么样？", "Hôm nay thời tiết thế nào?"],
          ["wang", "这里的天不太好，下雨了。", "Trời ở đây không đẹp lắm, mưa rồi."],
          ["yixue", "雨大吗？", "Mưa to không?"],
          ["wang", "有点儿大，我觉得很冷。", "Hơi to, chị thấy lạnh lắm."],
        ],
        words: [
          { zh: "天气", py: "tiānqì", pos: "danh từ", vi: "thời tiết", en: "weather", hv: "thiên khí", image: img("w-tianqi"), ex: [["今天天气很好。", "Hôm nay thời tiết rất đẹp."]] },
          { zh: "这里", py: "zhèlǐ", pos: "đại từ", vi: "ở đây", en: "here", image: img("w-zheli"), ex: [["这里很漂亮。", "Ở đây rất đẹp."]], note: "这里 giống 这儿." },
          { zh: "下雨", py: "xiàyǔ", pos: "cụm từ", vi: "trời mưa", en: "rain", hv: "hạ vũ", image: img("w-xiayu"), ex: [["下雨了。", "Trời mưa rồi."]] },
          { zh: "雨", py: "yǔ", pos: "danh từ", vi: "mưa", en: "rain", hv: "vũ", image: img("w-yu"), ex: [["今天雨很大。", "Hôm nay mưa rất to."]] },
          { zh: "了", py: "le", pos: "trợ từ", vi: "rồi (có thay đổi)", en: "shows a change", image: img("w-le"), skip: true, ex: [["十二点了。", "Mười hai giờ rồi."]] },
          { zh: "有点儿", py: "yǒudiǎnr", pos: "phó từ", vi: "hơi, hơi hơi", en: "a bit", image: img("w-youdianr"), ex: [["这个有点儿贵。", "Cái này hơi đắt."]] },
          { zh: "觉得", py: "juéde", pos: "động từ", vi: "cảm thấy, thấy", en: "feel; think", hv: "giác đắc", image: img("w-juede"), ex: [["我觉得很好看。", "Tôi thấy rất đẹp."]], note: "Chữ 觉 đọc jiào trong 睡觉, đọc jué trong 觉得." },
          { zh: "冷", py: "lěng", pos: "tính từ", vi: "lạnh", en: "cold", hv: "lãnh", image: img("w-leng"), ex: [["今天很冷。", "Hôm nay rất lạnh."]] },
        ],
        grammar: [
          { title: "了 ở cuối câu: có gì đó mới", formula: ["việc / tình trạng", "了"], image: img("w-xiayu"),
            vi: "Lúc nãy chưa thế, bây giờ thành thế. Tả trời thì không cần nói ai làm.",
            arrows: [
              { from: "今天是雨。", to: "今天下雨了。", why: "Trời mưa là 下雨, không dùng 是.", fix: true },
              { from: "十二点。", to: "十二点了，吃午饭吧。", why: "Đã đến mười hai giờ rồi, ăn thôi." },
              { from: "弟弟起床了。", to: "弟弟没起床。", why: "Chưa xảy ra thì dùng 没 và bỏ 了." },
            ],
            ex: [["下雪了，真漂亮！", "Tuyết rơi rồi, đẹp quá!"]],
            build: [["十二点", "mười hai giờ"], ["了，", "rồi"], ["吃午饭", "ăn trưa"], ["吧。", "đi thôi"]], buildVi: "Mười hai giờ rồi, ăn trưa thôi." },
        ],
        chain: { frame: "今天天气___。", vi: "Đổi lời tả thời tiết.", title: "Hôm nay trời thế nào?", items: [["很好", "Hôm nay thời tiết rất đẹp.", img("w-tianqi")], ["不太好", "Hôm nay thời tiết không đẹp lắm.", img("w-yu")], ["有点儿冷", "Hôm nay trời hơi lạnh.", img("w-youdianr")], ["非常热", "Hôm nay trời rất nóng.", img("w-re")]] },
        strokes: ["雨", "气"],
      },
      {
        id: "2", time: "课文 2", zh: "太冷了", tone: "tài lěng le", title: "Hôm qua lạnh quá!", say: "昨天太冷了！", map: "太冷了", app: "Lạnh quá",
        place: "Trong thang máy công ty, Vương Nhất Tuyết gặp Dương Đồng Lạc.", image: img("scene-2"), book: "Sách trang 89 và 90",
        dialogue: [
          ["yixue", "昨天下雪了。", "Hôm qua tuyết rơi."],
          ["tongle", "是的，太冷了。", "Vâng, lạnh quá."],
          ["yixue", "你昨天没来公司，生病了？", "Hôm qua em không đến công ty, ốm à?"],
          ["tongle", "对，我昨天去医院看病了。", "Vâng, hôm qua em đi bệnh viện khám."],
        ],
        words: [
          { zh: "下", py: "xià", pos: "động từ", vi: "rơi (mưa, tuyết)", en: "fall", hv: "hạ", image: img("w-xia"), skip: true, say: "下雪", ex: [["昨天下雪了。", "Hôm qua tuyết rơi."]] },
          { zh: "雪", py: "xuě", pos: "danh từ", vi: "tuyết", en: "snow", hv: "tuyết", image: img("w-xue"), ex: [["我喜欢雪。", "Tôi thích tuyết."]], note: "Tên của 王一雪 và 刘小雪 đều có chữ này." },
          { zh: "来", py: "lái", pos: "động từ", vi: "đến, tới", en: "come", hv: "lai", image: img("w-lai"), ex: [["你来我家吧。", "Bạn đến nhà mình đi."]] },
          { zh: "公司", py: "gōngsī", pos: "danh từ", vi: "công ty", en: "company", hv: "công ty", image: img("w-gongsi"), ex: [["我在公司上班。", "Tôi làm ở công ty."]] },
          { zh: "生病", py: "shēngbìng", pos: "động từ", vi: "bị ốm", en: "fall ill", hv: "sinh bệnh", image: img("w-shengbing"), ex: [["他生病了。", "Anh ấy ốm rồi."]] },
          { zh: "看病", py: "kànbìng", pos: "động từ", vi: "đi khám bệnh", en: "see a doctor", hv: "khán bệnh", image: img("w-kanbing"), ex: [["我去医院看病。", "Tôi đi bệnh viện khám."]] },
        ],
        grammar: [
          { title: "太…了: … quá!", formula: ["太", "tính từ", "了"], image: img("w-leng"),
            vi: "Than hay khen đều được, miễn là mức độ rất cao.",
            arrows: [
              { from: "很冷。", to: "太冷了！", why: "Từ “rất lạnh” thành “lạnh quá!”" },
              { from: "这个杯子太小。", to: "这个杯子太小了。", why: "Có 太 thì cuối câu có 了.", fix: true },
              { from: "太好了。", to: "不太好。", why: "不太 thì không có 了: không tốt lắm." },
            ],
            ex: [["我们今天太高兴了！", "Hôm nay chúng tôi vui quá!"]],
            build: [["这个", "cái này"], ["杯子", "cốc"], ["太", "quá"], ["小了。", "nhỏ"]], buildVi: "Cái cốc này nhỏ quá." },
        ],
        strokes: ["雪", "来"],
      },
      {
        id: "3", time: "课文 3", zh: "我病了", tone: "yī shēng wǒ bìng le", title: "Đi khám bác sĩ", say: "医生，我病了。", map: "我病了", app: "Đi khám",
        place: "Hôm qua ở bệnh viện, bác sĩ Hồ khám cho Dương Đồng Lạc.", image: img("scene-3"), book: "Sách trang 90 và 91",
        dialogue: [
          ["tongle", "医生，我病了。", "Bác sĩ ơi, tôi ốm rồi."],
          ["hu", "我看看。你觉得怎么样？", "Để tôi xem. Anh thấy trong người thế nào?"],
          ["tongle", "我很冷。", "Tôi rất lạnh."],
          ["hu", "好的，吃一点儿药，今天休息半天吧。", "Được, uống một ít thuốc, hôm nay nghỉ nửa ngày nhé."],
          ["tongle", "好的。", "Vâng."],
          ["hu", "回家后再喝些热水。", "Về nhà rồi uống thêm chút nước ấm."],
        ],
        words: [
          { zh: "病", py: "bìng", pos: "động từ", vi: "ốm", en: "be sick", hv: "bệnh", image: img("w-bing"), ex: [["妈妈病了。", "Mẹ ốm rồi."]] },
          { zh: "一点儿", py: "yìdiǎnr", pos: "số lượng từ", vi: "một ít", en: "some", image: img("w-yidianr"), ex: [["我吃一点儿水果。", "Tôi ăn một ít hoa quả."]] },
          { zh: "药", py: "yào", pos: "danh từ", vi: "thuốc", en: "medicine", hv: "dược", image: img("w-yao"), ex: [["我不想吃药。", "Tôi không muốn uống thuốc."]], note: "Tiếng Trung nói “ăn thuốc”: 吃药." },
          { zh: "天", py: "tiān", pos: "lượng từ", vi: "ngày", en: "day", hv: "thiên", image: img("w-tian"), say: "两天", skip: true, ex: [["休息两天", "nghỉ hai ngày"]], note: "天 còn nghĩa là trời, thời tiết: 这里的天不太好." },
          { zh: "回", py: "huí", pos: "động từ", vi: "về, quay về", en: "return", hv: "hồi", image: img("w-hui"), say: "回家", ex: [["我五点回家。", "Năm giờ tôi về nhà."]] },
          { zh: "再", py: "zài", pos: "phó từ", vi: "rồi, sau đó mới", en: "then", hv: "tái", image: img("w-zai"), skip: true, ex: [["吃饭后再吃药。", "Ăn cơm xong rồi hãy uống thuốc."]] },
          { zh: "喝", py: "hē", pos: "động từ", vi: "uống", en: "drink", hv: "hát", image: img("w-he"), ex: [["你喝什么？", "Bạn uống gì?"]] },
          { zh: "热", py: "rè", pos: "tính từ", vi: "nóng", en: "hot", hv: "nhiệt", image: img("w-re"), ex: [["今天太热了！", "Hôm nay nóng quá!"]] },
          { zh: "水", py: "shuǐ", pos: "danh từ", vi: "nước", en: "water", hv: "thủy", image: img("w-shui"), ex: [["我想喝水。", "Tôi muốn uống nước."]], note: "Ốm thì 喝热水: người Trung Quốc tin nước ấm tốt cho sức khỏe." },
        ],
        grammar: [
          { title: "有点儿 hay 一点儿?", formula: ["động từ", "一点儿", "đồ vật"], image: img("w-yidianr"),
            vi: "有点儿 đứng trước tính từ, là “hơi”. 一点儿 đứng trước danh từ, là “một ít”.",
            arrows: [
              { from: "一点儿冷。", to: "有点儿冷。", why: "Hơi lạnh: dùng 有点儿.", fix: true },
              { from: "吃有点儿药。", to: "吃一点儿药。", why: "Một ít thuốc: dùng 一点儿.", fix: true },
              { from: "我看。", to: "我看看。", why: "Lặp lại động từ: xem một chút thôi." },
            ],
            ex: [["今天有点儿冷，喝一点儿热水吧。", "Hôm nay hơi lạnh, uống chút nước nóng đi."]],
            build: [["回家后", "về nhà rồi"], ["再", "hãy"], ["喝", "uống"], ["些热水。", "chút nước nóng"]], buildVi: "Về nhà rồi uống thêm chút nước ấm." },
        ],
        strokes: ["回", "喝"],
      },
      {
        id: "4", time: "练习", zh: "怎么样？", tone: "nǐ jué de zěn me yàng", title: "Bạn thấy thế nào?", say: "你觉得怎么样？", map: "怎么样？", app: "Luyện tập",
        place: "Điền từ, nhìn ảnh nói câu, rồi đóng vai bác sĩ và bệnh nhân.", image: img("scene-4"), book: "Sách trang 92 và 93", kind: "sound",
        words: [], grammar: [],
        fill: [
          ["外边正在下___。", "雪", "Bên ngoài đang có tuyết."],
          ["___冷了！", "太", "Lạnh quá!"],
          ["他去公司工作___。", "了", "Anh ấy đến công ty làm việc rồi."],
          ["你觉得___？", "怎么样", "Anh thấy trong người thế nào?"],
          ["你昨天去医院___病了吗？", "看", "Hôm qua bạn đi bệnh viện khám chưa?"],
        ],
        look: [
          { image: img("look-1"), zh: "昨天___。", a: "下雨了", vi: "Hôm qua trời mưa." },
          { image: img("look-2"), zh: "今天___。", a: "天气很好", vi: "Hôm nay thời tiết rất đẹp." },
          { image: img("look-3"), zh: "杨同乐___，他昨天去看病了。", a: "病了", vi: "Dương Đồng Lạc ốm rồi, hôm qua đã đi khám." },
          { image: img("look-4"), zh: "医生对他说：“回家后___。”", a: "喝些热水", vi: "Bác sĩ nói với anh ấy: “Về nhà uống chút nước ấm.”" },
        ],
        pairTitle: "Hai người một cặp: bác sĩ và bệnh nhân",
        pair: [["医生，我病了。", "Bác sĩ ơi, tôi ốm rồi."], ["我看看。你觉得冷不冷？", "Để tôi xem. Anh có thấy lạnh không?"], ["有点儿冷。", "Hơi lạnh ạ."], ["好的，吃一点儿药吧。", "Được, uống một ít thuốc nhé."]],
        strokes: ["病", "热"],
      },
    ],

    walk: {
      intro: "Đi qua sáu ngày, mỗi ngày một kiểu trời. Nói đúng câu thì sang ngày mới.",
      got: "Trời đẹp lên rồi!",
      stops: [
        { time: "Thứ Hai", vi: "Hỏi hôm nay thời tiết thế nào.", a: "今天天气怎么样？", o: ["今天怎么样天气？", "今天几点天气？"] },
        { time: "Thứ Ba", vi: "Báo trời mưa rồi.", a: "下雨了。", o: ["雨下天了。", "天是雨。"] },
        { time: "Thứ Tư", vi: "Than lạnh quá!", a: "太冷了！", o: ["太冷！了吗", "不太冷了！"] },
        { time: "Thứ Năm", vi: "Nói với bác sĩ là mình ốm.", a: "医生，我病了。", o: ["医生，我是病。", "医生，我看病你。"] },
        { time: "Thứ Sáu", vi: "Khuyên uống một ít thuốc.", a: "吃一点儿药吧。", o: ["喝有点儿药吧。", "吃药有点儿吧。"] },
        { time: "Thứ Bảy", vi: "Khuyên về nhà uống chút nước ấm.", a: "回家后喝些热水。", o: ["喝些热水在回家。", "回家些热水喝后。"] },
      ],
      all: "Cả tuần qua rồi. Chủ nhật nắng đẹp!",
      some: "Đã qua {n} ngày. Đi lại một vòng cho đủ sáu ngày nhé.",
    },

    cando: [
      ["Hỏi thời tiết.", "今天天气怎么样？"],
      ["Nói trời mưa, tuyết rơi.", "昨天下雪了。"],
      ["Than hoặc khen “quá”.", "太冷了！"],
      ["Nói mình ốm, thấy thế nào.", "我病了，觉得很冷。"],
      ["Khuyên người ốm.", "喝些热水吧。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Hỏi thời tiết hôm nay.", a: "今天天气怎么样？", o: ["今天天气什么？", "今天多少天气？"] },
      { id: "q2", l: 1, mode: "mc", q: "Trời vừa đổ mưa. Bạn nói gì?", a: "下雨了。", o: ["天是雨。", "雨在下天。"] },
      { id: "q3", l: 1, mode: "listen", say: "有点儿大，我觉得很冷。", q: "Nghe. Người nói thấy thế nào?", a: "lạnh lắm", o: ["nóng quá", "rất vui"] },
      { id: "q4", l: 1, mode: "mc", q: "弟弟起床了吗？ Chưa dậy thì nói gì?", a: "没起床。", o: ["没起床了。", "不起床了。"], why: "Có 没 thì bỏ 了." },
      { id: "q5", l: 1, mode: "order", q: "Mười hai giờ rồi, ăn trưa thôi.", a: ["十二点", "了，", "吃午饭", "吧。"] },
      { id: "q6", l: 1, mode: "tone", say: "天气", q: "Nghe và chọn pinyin đúng.", a: "tiānqì", o: ["tiánqì", "tiānjì"] },
      { id: "q7", l: 1, mode: "tf", q: "这里 và 这儿 cùng nghĩa.", a: "Đúng" },

      { id: "q8", l: 2, mode: "mc", q: "“Lạnh quá!” nói thế nào?", a: "太冷了！", o: ["太冷不！", "很冷太！"] },
      { id: "q9", l: 2, mode: "mc", q: "去医院 để làm gì?", a: "看病", o: ["看书", "生日"] },
      { id: "q10", l: 2, mode: "listen", say: "你昨天没来公司，生病了？", q: "Nghe. Người nói hỏi điều gì?", a: "có phải bị ốm không", o: ["có phải đi chơi không", "mấy giờ đến công ty"] },
      { id: "q11", l: 2, mode: "order", q: "Hôm qua tôi đi bệnh viện khám.", a: ["我", "昨天", "去医院", "看病了。"] },
      { id: "q12", l: 2, mode: "tone", say: "公司", q: "Nghe và chọn pinyin đúng.", a: "gōngsī", o: ["gòngsī", "gōngshī"] },
      { id: "q13", l: 2, mode: "tf", q: "Hôm qua Dương Đồng Lạc đi làm.", a: "Sai", why: "没来公司: không đến công ty." },
      { id: "q14", l: 2, mode: "mc", q: "“Không tốt lắm” là gì?", a: "不太好", o: ["太好了", "不好太"] },

      { id: "q15", l: 3, mode: "mc", q: "“Hơi lạnh” nói thế nào?", a: "有点儿冷", o: ["一点儿冷", "冷有点儿"] },
      { id: "q16", l: 3, mode: "mc", q: "Uống thuốc trong tiếng Trung là gì?", a: "吃药", o: ["做药", "看药"] },
      { id: "q17", l: 3, mode: "listen", say: "今天休息半天吧。", q: "Nghe. Bác sĩ khuyên gì?", a: "nghỉ nửa ngày", o: ["nghỉ hai ngày", "đi làm nửa ngày"] },
      { id: "q18", l: 3, mode: "mc", q: "Trái nghĩa với 冷 là gì?", a: "热", o: ["病", "水"] },
      { id: "q19", l: 3, mode: "tf", q: "我看看 nghĩa là để tôi xem một chút.", a: "Đúng" },
      { id: "q20", l: 3, mode: "order", q: "Về nhà rồi uống thêm chút nước ấm.", a: ["回家后", "再", "喝", "些热水。"] },
      { id: "q21", l: 3, mode: "tone", say: "热水", q: "Nghe và chọn pinyin đúng.", a: "rèshuǐ", o: ["rěshuì", "lèshuǐ"] },
      { id: "q22", l: 3, mode: "listen", say: "医生，我病了。", q: "Nghe. Ai đang nói?", a: "bệnh nhân", o: ["bác sĩ", "người bán hàng"] },

      { id: "q23", l: 4, mode: "mc", q: "你觉得___？ 我很冷。", a: "怎么样", o: ["多少", "几点"] },
      { id: "q24", l: 4, mode: "mc", q: "外边正在下___。", a: "雪", o: ["热", "药"] },
      { id: "q25", l: 4, mode: "listen", say: "昨天天气怎么样？", q: "Nghe và chọn câu trả lời hợp.", a: "昨天下雨了。", o: ["我昨天看病了。", "今天星期三。"] },
      { id: "q26", l: 4, mode: "order", q: "Cái cốc này nhỏ quá.", a: ["这个", "杯子", "太", "小了。"] },
      { id: "q27", l: 4, mode: "tone", say: "觉得", q: "Nghe và chọn pinyin đúng.", a: "juéde", o: ["jiàode", "quéde"] },
      { id: "q28", l: 4, mode: "tf", q: "太…了 chỉ dùng để chê.", a: "Sai", why: "太好了！ là khen." },
    ],

    /* the hill in five kinds of weather: sentence after the day, meaning, button */
    sky: { good: ["天气很好。", "trời đẹp", "天气好"], rain: ["下雨了。", "trời mưa", "下雨"], snow: ["下雪了。", "tuyết rơi", "下雪"], hot: ["太热了！", "nóng quá!", "热"], cold: ["太冷了！", "lạnh quá!", "冷"] },
  };
  const U = window.PCA_UNIT; U.extraSay = Object.values(U.sky).flatMap(([s]) => [`今天${s}`, `昨天${s}`]);
  const SKY = { good: ["#8fd0ee", "look-2"], rain: ["#8b9bae", "w-xiayu"], snow: ["#c3d2df", "hero"], hot: ["#ffcf7d", "w-re"], cold: ["#a9c4d8", "w-leng"] };
  U.skyColor = (k) => SKY[k][0];
  U.weather = (k) => PCA_PIC(SKY[k][1], 1200, 640, { cls: "wx" }); U.skyPic = (k) => SKY[k][1];
})();
