/* YCT 3 (YCT标准教程 3), Lesson 4: 喂，您好！ All content of the review page and the presentation. Source: book pages 18–22,
   test script on page 68 and answers on page 70. For children of about 6 to 10.
   From the book: the key sentence, the 6 new words, both "Let's read" talks, the matching task, the two-verse rhyme, the find-it game and the test.
   Written for this page: the phone story around them, the call game, the grammar steps, the review walk, the questions and every Vietnamese line. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  const W = (zh, py, pos, vi, en, hv, i, ex, exVi, note) => ({ zh, py, pos, vi, en, hv, image: img(i), ex: [[ex, exVi]], note });
  const to = (from, to, why) => ({ from, to, why }), fix = (from, to, why) => ({ from, to, why, fix: true });
  window.PCA_UNIT = {
    meta: {
      id: "yct3-lesson4-phone", course: "YCT 3", lesson: "Bài 4", kit: ["yct-parts"],
      title: "喂，您好！", titlePy: "wèi nín hǎo", titleVi: "A lô, xin chào ạ!",
      hero: "喂，您好！", heroPy: "wèi nín hǎo", line: "Reng reng reng! Nguyệt Nguyệt gọi tới bệnh viện tìm mẹ, nhưng ở đó có tới hai bác sĩ Hoàng. Nhấc máy lên nào!",
      about: "Gọi điện thoại lễ phép với 喂，您好, nói mình tìm ai với 我找…, hỏi 你找谁 và 你找哪个, xin hỏi với 我有一个问题，可以问您吗, đọc bài vè hai em bé gọi điện và chơi trò tìm đồ. Trang làm theo chiếc điện thoại: màn hình gọi, phím số và danh bạ.",
      theme: "#4b3fbf", navLabel: "Bàn phím điện thoại", startLabel: "Nhấc máy", home: "../../index.html",
    },
    design: {
      concept: "a phone call: a big ringing screen with a caller's face, call waves, chat bubbles on an evening indigo wall",
      navigation: "the keys of a phone, numbered 1 to 8; the open key lights up green like the call button",
      signature: "the call: pick a contact, press the green button, then choose what to say at every ring until the right person answers",
      fonts: ["Comfortaa", "LXGW WenKai GB", "Andika"], palette: ["#4b3fbf", "#1d1650", "#f2f0fd", "#35c98e", "#ff7aa2", "#ffd66b"],
      motifs: ["phone keys", "call waves", "contact cards", "chat bubbles"],
    },
    hero: { image: img("hero"), focus: "40% 35%" },

    lexicon: {
      /* earlier lessons */ "不客气": "bú kè qi", "谢谢": "xiè xie", "你好": "nǐ hǎo", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "李": "Lǐ", "好": "hǎo", "们": "men", "不": "bù", "妈": "mā", "我": "wǒ", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "是": "shì", "很": "hěn", "一": "yī", "几": "jǐ", "请": "qǐng", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "复习": "fù xí", "有": "yǒu", "个": "gè", "两": "liǎng", "六": "liù", "去": "qù", "哪儿": "nǎ r", "明": "míng", "看": "kàn", "课": "kè", "在": "zài", "电": "diàn", "那": "nà", "女": "nǚ", "男": "nán", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "爸爸": "bà ba", "几岁": "jǐ suì", "呢": "ne", "岁": "suì", "做": "zuò", "坐": "zuò", "里": "li", "医生": "yī shēng", "读": "dú", "歌": "gē", "友": "yǒu", "朋": "péng", "医": "yī", "弟弟": "dì di", "对": "duì", "要": "yào", "姐姐": "jiě jie", "下": "xià", "喝": "hē", "可": "kě", "以": "yǐ", "打": "dǎ", "月": "yuè", "请坐": "qǐng zuò", "话": "huà", "她们": "tā men", "同学们": "tóng xué men", "黄": "Huáng", "谁": "shéi", "哥哥": "gē ge", "妹妹": "mèi mei", "事": "shì", "猫": "māo", "小猫": "xiǎo māo", "狗": "gǒu", "小狗": "xiǎo gǒu", "游": "yóu", "教": "jiào", "爸": "bà", "足": "zú", "泳": "yǒng", "球": "qiú", "题": "tí", "色": "sè", "鱼": "yú", "步": "bù", "跑": "pǎo", "进": "jìn", "儿": "ér", "红": "hóng", "乐": "lè", "画": "huà", "画画": "huà huà", "正": "zhèng", "小李": "Xiǎo Lǐ", "房": "fáng", "孩": "hái", "问问": "wèn wen", "长": "cháng", "张": "zhāng", "客气": "kè qi", "子": "zi", "什": "shén", "么": "me", "复": "fù", "习": "xí", "我的": "wǒ de", "练": "liàn", "准": "zhǔn", "很好": "hěn hǎo", "星": "xīng", "喜": "xǐ", "欢": "huān", "同事": "tóng shì", "亮": "liàng", "邻": "lín", "去吗": "qù ma", "奶": "nǎi", "邻居": "lín jū", "视": "shì", "找一找": "zhǎo yi zhǎo", "等等": "děng deng", "熊猫": "xióng māo", "熊": "xióng", "喝什么": "hē shén me", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "阿姨": "ā yí", "叔叔": "shū shu", "红色的": "hóng sè de", "谁的": "shéi de", "程": "chéng", "护": "hù", "护士": "hù shi", "房东": "fáng dōng", "有什么": "yǒu shén me", "象": "xiàng", "强": "qiáng", "老虎": "lǎo hǔ", "练一练": "liàn yi liàn", "猴子": "hóu zi", "标准": "biāo zhǔn", "不对": "bú duì", "在这儿": "zài zhè r", "芳": "fāng", "坐哪儿": "zuò nǎ r", "我很好": "wǒ hěn hǎo", "老师好": "lǎo shī hǎo", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "伟强": "Wěi qiáng", "伟": "wěi", "对不对": "duì bu duì", "乌": "wū", "龟": "guī", "蜥蜴": "xī yì", "蜈蚣": "wú gōng", "东": "dōng", "教程": "jiào chéng", "在哪儿": "zài nǎr", "阳": "yáng", "爷": "yé", "在做": "zài zuò", "谢谢您": "xiè xie nín",
      "喂": "wèi", "您": "nín", "您好": "nín hǎo", "找": "zhǎo", "回": "huí", "回家": "huí jiā", "问题": "wèn tí", "问": "wèn", "请问": "qǐng wèn", "是谁": "shì shéi", "找谁": "zhǎo shéi", "黄医生": "Huáng yī shēng", "张老师": "Zhāng lǎo shī", "两个": "liǎng ge", "哪个": "nǎ ge", "那个": "nà ge", "这儿": "zhè r",
      "可以": "kě yǐ", "在吗": "zài ma", "了": "le", "一个": "yí ge", "小娃娃": "xiǎo wá wa", "正在": "zhèng zài", "打电话": "dǎ diàn huà", "哎": "āi", "哪里": "nǎ lǐ", "画画儿": "huà huà r", "学画画儿": "xué huà huà r", "呀": "ya", "我的家": "wǒ de jiā",
      "电话": "diàn huà", "电视": "diàn shì", "篮球": "lán qiú", "足球": "zú qiú", "游泳": "yóu yǒng", "游泳的人": "yóu yǒng de rén", "爷爷": "yé ye", "奶奶": "nǎi nai", "太阳": "tài yáng", "月亮": "yuè liang", "下课": "xià kè", "小朋友": "xiǎo péng you", "看看": "kàn kan", "让": "ràng", "喜欢": "xǐ huan", "红色": "hóng sè", "跑步": "pǎo bù",
      "不在": "bú zài", "儿歌": "ér gē", "口": "kǒu", "门": "mén", "心": "xīn", "你": "nǐ", "等": "děng", "妈妈": "mā ma",
    },

    cast: {
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: face("yueyue"), voice: "zh-CN-XiaoyiNeural" },
      nurse: { zh: "护士", vi: "cô y tá", image: img("face-nurse"), voice: "zh-CN-XiaoxiaoNeural" },
      teacher: { zh: "老师", vi: "thầy giáo trực văn phòng", image: img("face-man"), voice: "zh-CN-YunxiNeural" },
    },

    lessons: [
      {
        id: "1", time: "读一读 1", zh: "我找我妈妈", tone: "wǒ zhǎo wǒ mā ma", title: "Cháu tìm mẹ cháu ạ", say: "喂，您好！我找我妈妈。",
        place: "Tan học, Nguyệt Nguyệt gọi điện tới bệnh viện chỗ mẹ làm. Cô y tá nhấc máy.", image: img("scene-1"), book: "Sách trang 18 và 19", map: "我找我妈妈。",
        dialogue: [["yueyue", "喂，您好！我找我妈妈。", "A lô, cháu chào cô ạ! Cháu tìm mẹ cháu."], ["nurse", "你妈妈是谁？", "Mẹ cháu là ai?"], ["yueyue", "我妈妈是黄医生。", "Mẹ cháu là bác sĩ Hoàng ạ."], ["nurse", "这儿有两个黄医生，你找哪个？", "Ở đây có hai bác sĩ Hoàng, cháu tìm ai?"]],
        words: [
          W("喂", "wèi", "thán từ", "a lô", "hello (on the phone)", "uy", "w-wei", "喂，您好！", "A lô, xin chào ạ!", "Chữ 喂 có 口 (miệng). Nhấc điện thoại lên là nói 喂."),
          W("您", "nín", "đại từ", "ông, bà, thầy, cô… (lễ phép)", "you (polite)", "nâm", "w-nin", "老师，您好！", "Em chào thầy cô ạ!", "您 là 你 đặt trên trái tim 心: gọi người lớn bằng cả tấm lòng."),
          W("找", "zhǎo", "động từ", "tìm", "to look for", "trảo", "w-zhao", "你找谁？", "Bạn tìm ai?", "Gọi điện muốn gặp ai thì nói 我找…"),
        ],
        grammar: [
          { title: "Gọi điện muốn gặp ai: 我找…", formula: ["喂，您好！", "我找", "黄医生"], image: img("scene-1"),
            vi: "Nhấc máy: 喂. Chào lễ phép: 您好. Rồi nói 我找 + người mình muốn gặp.",
            arrows: [to("我找我妈妈。", "你找谁？", "Hỏi người gọi: thay tên người bằng 谁."), to("我找黄医生。", "你找哪个黄医生？", "Có hai người trùng tên thì hỏi 哪个: người nào."), fix("喂，我找看你妈妈。", "喂，我找你妈妈。", "Chỉ cần 找, không thêm 看.")],
            ex: [["喂，您好！我找张老师。", "A lô, em chào thầy ạ! Em tìm thầy Trương."]], build: [["喂，", "a lô"], ["您好！", "xin chào ạ"], ["我找", "cháu tìm"], ["我妈妈。", "mẹ cháu"]], buildVi: "A lô, xin chào ạ! Cháu tìm mẹ cháu." },
        ],
        chain: { frame: "喂，您好！我找___。", vi: "Đổi người, nói cả câu như đang cầm điện thoại.", title: "A lô, mình tìm ai nhỉ?", items: [["我妈妈", "A lô, cháu tìm mẹ cháu ạ.", img("w-zhao")], ["黄医生", "A lô, cháu tìm bác sĩ Hoàng ạ.", img("i-doctor")], ["张老师", "A lô, em tìm thầy Trương ạ.", img("i-zhang")], ["爷爷", "A lô, cháu tìm ông ạ.", img("g-grandpa")]] },
        strokes: ["您", "找"],
      },
      {
        id: "2", time: "读一读 2", zh: "张老师在吗", tone: "Zhāng lǎo shī zài ma", title: "Thầy Trương có ở đó không ạ?", say: "喂，您好！张老师在吗？",
        place: "Buổi tối làm bài, Nguyệt Nguyệt gặp câu khó quá. Bạn ấy gọi tới văn phòng trường tìm thầy Trương.", image: img("scene-2"), book: "Sách trang 18 và 19", map: "我有一个问题。",
        dialogue: [["yueyue", "喂，您好！张老师在吗？", "A lô, em chào thầy ạ! Thầy Trương có ở đó không ạ?"], ["teacher", "张老师回家了。", "Thầy Trương về nhà rồi."], ["yueyue", "我有一个问题，可以问您吗？", "Em có một câu hỏi, em hỏi thầy được không ạ?"], ["teacher", "可以，什么问题？", "Được chứ, câu hỏi gì thế?"]],
        words: [
          W("回", "huí", "động từ", "về, trở về", "to go back", "hồi", "w-hui", "他回家了。", "Bạn ấy về nhà rồi.", "Chữ 回 là ô nhỏ nằm trong ô lớn, như đang ở trong nhà."),
          W("问题", "wèn tí", "danh từ", "câu hỏi, vấn đề", "question", "vấn đề", "w-wenti", "我有一个问题。", "Em có một câu hỏi.", "Giống từ “vấn đề” trong tiếng Việt."),
          W("问", "wèn", "động từ", "hỏi", "to ask", "vấn", "w-wen", "我可以问您吗？", "Em hỏi thầy cô được không ạ?", "Chữ 问 có cái miệng 口 đứng trong cửa 门: gõ cửa để hỏi."),
        ],
        grammar: [
          { title: "Hỏi có ai ở đó không: …在吗？", formula: ["张老师", "在", "吗？"], image: img("scene-2"),
            vi: "在 là “có ở đó”. Thêm 吗 là thành câu hỏi. Người ấy đi vắng thì đáp 不在.",
            arrows: [to("张老师在。", "张老师在吗？", "Thêm 吗 để hỏi."), to("张老师在吗？", "他不在，他回家了。", "Vắng mặt thì nói 不在, rồi nói đi đâu."), fix("在张老师吗？", "张老师在吗？", "Người đứng trước, 在 đứng sau.")],
            ex: [["喂，奶奶在吗？", "A lô, bà có nhà không ạ?"]] },
          { title: "Xin hỏi thật lễ phép: 可以问您吗？", formula: ["可以", "问", "您", "吗？"], image: img("w-wen"),
            vi: "可以…吗？ là “được không ạ?”. Với người lớn dùng 您, với bạn bè dùng 你.",
            arrows: [to("我问你。", "可以问你吗？", "Thêm 可以…吗 cho lịch sự."), to("可以问你吗？", "可以问您吗？", "Hỏi người lớn thì đổi 你 thành 您."), fix("可以您问吗？", "可以问您吗？", "问 đứng trước, người được hỏi đứng sau.")],
            ex: [["可以，什么问题？", "Được, câu hỏi gì thế?"]], build: [["我有", "em có"], ["一个问题，", "một câu hỏi"], ["可以", "được"], ["问您吗？", "hỏi thầy cô không"]], buildVi: "Em có một câu hỏi, em hỏi thầy cô được không ạ?" },
        ],
        pairTitle: "Quay lưng lại với nhau, giả vờ gọi điện",
        pair: [["喂，您好！张老师在吗？", "A lô, xin chào ạ! Thầy Trương có ở đó không ạ?"], ["不在，他回家了。你有什么问题？", "Không, thầy về nhà rồi. Em có câu hỏi gì?"], ["我有一个问题，可以问您吗？", "Em có một câu hỏi, em hỏi thầy được không ạ?"], ["可以，可以！", "Được, được chứ!"]],
        strokes: ["问", "回"],
      },
      {
        id: "3", time: "打电话", zh: "你找谁", tone: "nǐ zhǎo shéi", title: "Gọi điện nào!", say: "喂，您好！你找谁？",
        place: "Phòng trò chơi biến thành tổng đài điện thoại. Hai em bé đầu dây bên kia đang đọc vè.", image: img("scene-3"), book: "Sách trang 20 và 21", map: "喂喂喂，你在哪里呀？",
        words: [], grammar: [],
        match: { vi: "Nối thành câu nói qua điện thoại", pairs: [{ l: "喂，", r: "您好！", say: "喂，您好！", vi: "A lô, xin chào ạ!" }, { l: "问", r: "问题", say: "问问题", vi: "hỏi câu hỏi" }, { l: "你", r: "找谁？", say: "你找谁？", vi: "Bạn tìm ai?" }] },
        game: { zh: "喂喂喂！", vi: "Cuộc gọi của em", lead: "Chọn một người trong danh bạ rồi bấm gọi. Nghe đầu dây bên kia nói, chọn câu đáp lại cho đúng.", cls: "on-pale" },
        chant: { zh: "打电话", vi: "Bài vè gọi điện thoại", how: "Hai bạn một cặp. Tay làm điện thoại: ngón cái ở tai, ngón út ở miệng.",
          lines: [
            { zh: "两个小娃娃呀，正在打电话呀。", vi: "Hai em bé nhỏ xíu, đang gọi điện thoại nè.", image: img("r-1") }, { zh: "喂喂喂，你在哪里呀？", vi: "A lô a lô, cậu đang ở đâu thế?", image: img("r-2") },
            { zh: "哎哎哎，我在我的家。", vi: "Ơi ơi ơi, tớ đang ở nhà tớ.", image: img("r-3") }, { zh: "两个小娃娃呀，正在打电话呀。", vi: "Hai em bé nhỏ xíu, đang gọi điện thoại nè.", image: img("r-1") },
            { zh: "喂喂喂，你在做什么？", vi: "A lô a lô, cậu đang làm gì đấy?", image: img("r-2") }, { zh: "哎哎哎，我在学画画儿。", vi: "Ơi ơi ơi, tớ đang học vẽ tranh.", image: img("r-4") },
          ] },
        strokes: ["什", "么"],
      },
      {
        id: "4", time: "找一找", zh: "你找什么", tone: "nǐ zhǎo shén me", title: "Tìm đồ giấu trong tranh", say: "你找什么？",
        place: "Một chiếc điện thoại, một ông trăng, một quả bóng… tất cả trốn hết trong căn phòng bừa bộn này rồi!", image: img("scene-4"), book: "Sách trang 21", map: "我找月亮，你呢？",
        words: [], grammar: [], strokes: [],
        say2: { zh: "你找什么？", vi: "Bạn tìm gì? Bạn tìm ai?", lead: "Một bạn hỏi 你找什么？ hoặc 你找谁？ Bạn kia chọn một hình để đáp, rồi cả hai cùng tìm trong bức tranh lớn ở đầu phần.", cls: "on-pale",
          frames: [["我找…", "我找___。", "Tớ tìm ___."], ["你呢？", "我找___，你呢？", "Tớ tìm ___, còn cậu?"]],
          items: [{ w: "电话", vi: "điện thoại", image: img("g-phone") }, { w: "电视", vi: "ti vi", image: img("g-tv") }, { w: "篮球", vi: "bóng rổ", image: img("g-basket") }, { w: "足球", vi: "bóng đá", image: img("g-foot") }, { w: "游泳的人", vi: "người đang bơi", image: img("g-swim") }, { w: "奶奶", vi: "bà", image: img("g-grandma") }, { w: "爷爷", vi: "ông", image: img("g-grandpa") }, { w: "月亮", vi: "mặt trăng", image: img("g-moon") }, { w: "太阳", vi: "mặt trời", image: img("g-sun") }] },
      },
      {
        id: "5", time: "练一练", zh: "对不对", tone: "duì bu duì", title: "Làm bài kiểm tra trong sách", say: "他在找什么呢？让我看看。",
        place: "Gác máy, ngồi vào bàn. Mở sách trang 22 và làm bài kiểm tra.", image: img("scene-5"), book: "Sách trang 22", map: "小朋友，你有什么问题？",
        words: [], grammar: [], strokes: [],
        listen: { how: "tf", items: [
          { talk: [["w", "下课了，回家了。", "Tan học rồi, về nhà thôi."]], image: img("t-1"), a: "Đúng", why: "Cô ôm cặp ngồi vào xe, chuẩn bị về nhà." },
          { talk: [["b", "他在打电话。", "Bạn ấy đang gọi điện thoại."]], image: img("t-2"), a: "Sai", why: "Trong hình, hai bạn đang chơi bóng rổ, không ai gọi điện." },
          { talk: [["w", "小朋友，你有什么问题？", "Bạn nhỏ ơi, cháu có câu hỏi gì thế?"]], image: img("t-3"), a: "Đúng", why: "Cô ngồi xuống ngang tầm để hỏi chuyện em bé." },
          { talk: [["m", "你找谁？", "Cháu tìm ai?"]], image: img("t-4"), a: "Đúng", why: "Chú hé cửa nhìn ra, hỏi xem ai đến." },
        ] },
        read: { how: "pics", pics: [["A", img("t-a"), "bạn gái gọi điện"], ["B", img("t-b"), "chú lục ngăn kéo"], ["C", img("t-c"), "bố và con trước tủ kính"], ["D", img("t-d"), "hai người ở sân bay"]],
          items: [
            { talk: [["w", "他在找什么呢？让我看看。", "Anh ấy đang tìm gì thế? Để tôi xem nào."]], a: "B", why: "找 là tìm: chú đang lục ngăn kéo." },
            { talk: [["m", "喜欢哪一个？", "Con thích cái nào?"], ["b", "我要那个红色的。", "Con muốn cái màu đỏ kia."]], a: "C", why: "Hai bố con đang chọn đồ trước cửa hàng." },
            { talk: [["g", "喂，请问张老师在吗？", "A lô, cho em hỏi thầy Trương có ở đó không ạ?"], ["m", "他去跑步了。", "Thầy đi chạy bộ rồi."]], a: "A", why: "Có 喂 là đang gọi điện thoại." },
            { talk: [["m", "我可以坐这儿吗？", "Tôi ngồi đây được không?"], ["w", "可以，请坐。", "Được, mời anh ngồi."]], a: "D", why: "Ở sân bay, chú hỏi xin ngồi cạnh cô." },
          ] },
        tricky: [["w", "wèi, wèn", "Tròn môi như “u” rồi mở ra: “uây”, không đọc “v”.", "问"], ["zh", "zhǎo", "Cong lưỡi lên vòm miệng, không bật hơi, khác “ch” tiếng Việt.", "找"], ["ín", "nín, nǐ", "nín có âm “n” ở cuối và giọng đi lên; nǐ không có.", "您"], ["uí", "huí jiā", "Đọc liền “huây”, giọng đi lên.", "回家"]],
      },
    ],

    walk: {
      intro: "Đóng vai Nguyệt Nguyệt gọi sáu cuộc điện thoại. Mỗi câu đúng, một phím bật sáng.", got: "Đúng rồi, phím này sáng rồi!",
      stops: [
        { time: "Cuộc gọi 1", vi: "Có người nhấc máy. Câu đầu tiên là gì?", a: "喂，您好！", o: ["再见！", "不客气！"] },
        { time: "Bệnh viện", vi: "Muốn gặp mẹ. Nói thế nào?", a: "我找我妈妈。", o: ["我问我妈妈。", "我妈妈找谁？"] },
        { time: "Cô y tá", vi: "Cô y tá muốn biết cháu tìm ai. Cô hỏi gì?", a: "你找谁？", o: ["你几岁？", "你是谁的？"] },
        { time: "Văn phòng", vi: "Muốn biết thầy Trương có ở đó không.", a: "张老师在吗？", o: ["在张老师吗？", "张老师好吗？"] },
        { time: "Thầy trực", vi: "Thầy Trương về nhà rồi. Câu nào đúng?", a: "他回家了。", o: ["他找家了。", "他在这儿。"] },
        { time: "Câu khó", vi: "Có một câu hỏi, xin phép hỏi thầy.", a: "我有一个问题，可以问您吗？", o: ["我有一个问题，你找谁？", "可以您问我吗？"] },
      ],
      all: "Cả sáu phím sáng rực, gọi đâu cũng được!", some: "Sáng được {n} phím. Gọi lại một vòng cho đủ sáu nhé.",
    },
    cando: [["Nhấc máy và chào lễ phép.", "喂，您好！"], ["Nói mình tìm ai.", "我找我妈妈。"], ["Hỏi có ai ở đó không.", "张老师在吗？"], ["Nói ai đó đã về nhà.", "张老师回家了。"], ["Xin phép hỏi một câu.", "我有一个问题，可以问您吗？"]],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Nhấc điện thoại lên, nói gì trước?", a: "喂，您好！", o: ["你找我吗？", "谢谢！"] },
      { id: "q2", l: 1, mode: "listen", say: "我找黄医生。", q: "Nghe. Bạn ấy muốn gặp ai?", a: "bác sĩ Hoàng", o: ["thầy Hoàng", "mẹ của bạn"] },
      { id: "q3", l: 1, mode: "order", q: "A lô, cháu tìm mẹ cháu ạ.", a: ["喂，", "我找", "我妈妈。"] },
      { id: "q4", l: 1, mode: "tone", say: "您", q: "Nghe và chọn pinyin đúng.", a: "nín", o: ["nǐn", "nìn"] },
      { id: "q5", l: 1, mode: "mc", q: "Chào thầy cô, dùng câu nào lễ phép hơn?", a: "老师，您好！", o: ["老师，你呢？", "老师，喂！"] },
      { id: "q6", l: 1, mode: "tf", q: "你找谁？ nghĩa là “Bạn tìm gì?”.", a: "Sai", why: "谁 là ai. Hỏi đồ vật thì dùng 你找什么？" },
      { id: "q7", l: 2, mode: "mc", q: "Muốn biết thầy Trương có ở đó không, hỏi gì?", a: "张老师在吗？", o: ["张老师去吗？", "在吗张老师？"] },
      { id: "q8", l: 2, mode: "listen", say: "张老师回家了。", q: "Nghe. Thầy Trương đi đâu rồi?", a: "về nhà rồi", o: ["đi chạy bộ rồi", "vào lớp rồi"] },
      { id: "q9", l: 2, mode: "order", q: "Em có một câu hỏi.", a: ["我", "有", "一个", "问题。"] },
      { id: "q10", l: 2, mode: "tone", say: "问题", q: "Nghe và chọn pinyin đúng.", a: "wèntí", o: ["wéntì", "wěntí"] },
      { id: "q11", l: 2, mode: "mc", q: "Chữ nào có cái miệng đứng trong cửa?", a: "问", o: ["回", "找"] },
      { id: "q12", l: 2, mode: "tf", q: "回家 nghĩa là “về nhà”.", a: "Đúng", why: "回 là về, 家 là nhà." },
      { id: "q13", l: 3, mode: "mc", q: "喂，… Câu nào nối tiếp?", a: "您好！", o: ["问题！", "回家！"] },
      { id: "q14", l: 3, mode: "listen", say: "喂喂喂，你在做什么？", q: "Nghe bài vè. Bạn ấy hỏi gì?", a: "Cậu đang làm gì?", o: ["Cậu đang ở đâu?", "Cậu tìm ai?"] },
      { id: "q15", l: 3, mode: "mc", q: "Bạn gọi hỏi 你在哪里呀？ Mình đang ở nhà. Đáp gì?", a: "我在我的家。", o: ["我在学画画儿。", "我找我的家。"] },
      { id: "q16", l: 3, mode: "mc", q: "Tổng đài hỏi 你找谁？ Đáp câu nào hợp?", a: "我找爷爷。", o: ["我找足球。", "我很好。"], why: "谁 hỏi về người nên trả lời một người." },
      { id: "q17", l: 4, mode: "listen", say: "我找月亮。", q: "Nghe. Bạn ấy tìm gì?", a: "mặt trăng", o: ["mặt trời", "quả bóng"] },
      { id: "q18", l: 4, mode: "mc", q: "Thấy bạn lục khắp phòng tìm đồ. Hỏi gì?", a: "你找什么？", o: ["你喝什么？", "你是谁？"] },
      { id: "q19", l: 4, mode: "order", q: "Tớ tìm quả bóng rổ, còn cậu?", a: ["我", "找", "篮球，", "你呢？"] },
      { id: "q20", l: 4, mode: "tone", say: "找", q: "Nghe và chọn pinyin đúng.", a: "zhǎo", o: ["zhāo", "zhào"] },
      { id: "q21", l: 5, mode: "listen", say: "下课了，回家了。", q: "Nghe. Chuyện gì xảy ra?", a: "Tan học, về nhà.", o: ["Vào lớp học bài.", "Đi chơi bóng."] },
      { id: "q22", l: 5, mode: "mc", q: "Muốn ngồi cạnh một cô ở sân bay. Hỏi thế nào?", a: "我可以坐这儿吗？", o: ["我可以找这儿吗？", "你坐哪儿了？"] },
      { id: "q23", l: 5, mode: "mc", q: "请问张老师在吗？ Thầy đi chạy bộ rồi. Đáp gì?", a: "不在，他去跑步了。", o: ["在，请进。", "可以，请坐。"] },
      { id: "q24", l: 5, mode: "tf", q: "Khi nói 请问… là đang hỏi lễ phép.", a: "Đúng", why: "请问 là “xin hỏi, cho em hỏi”." },
    ],
    /* the call game: contact, picture, then three rings [what is heard, meaning, right answer, two wrong ones] */
    calls: [
      ["妈妈", "face-nurse", "Bệnh viện", [["喂，您好！", "A lô, xin chào!", "您好！我找我妈妈。", ["再见！", "您好！我找足球。"]], ["你妈妈是谁？", "Mẹ cháu là ai?", "我妈妈是黄医生。", ["我妈妈回家了吗？", "我是黄医生。"]], ["好，请等等。", "Được, cháu đợi một chút nhé.", "谢谢您！", ["不客气！", "你找谁？"]]]],
      ["张老师", "face-man", "Văn phòng trường", [["喂，您好！你找谁？", "A lô, xin chào! Em tìm ai?", "我找张老师。", ["我找谁？", "我很好。"]], ["张老师回家了。", "Thầy Trương về nhà rồi.", "我有一个问题，可以问您吗？", ["我有一个张老师。", "可以，请坐。"]], ["可以，什么问题？", "Được, câu hỏi gì thế?", "“喂”是什么？", ["我回家了。", "张老师在吗？"]]]],
      ["爷爷", "g-grandpa", "Nhà ông bà", [["喂，你好！你是谁？", "A lô, chào cháu! Cháu là ai?", "爷爷，我是月月！", ["我找月月。", "你是爷爷吗？"]], ["月月，你在哪里呀？", "Nguyệt Nguyệt à, cháu đang ở đâu thế?", "我在我的家。", ["我找我的家。", "我在做什么？"]], ["你在做什么呢？", "Cháu đang làm gì đấy?", "我在学画画儿。", ["我在哪儿？", "你找什么？"]]]],
    ],
    extraSay: ["您好！我找我妈妈。", "我妈妈是黄医生。", "好，请等等。", "谢谢您！", "喂，您好！你找谁？", "我找张老师。", "“喂”是什么？", "喂，你好！你是谁？", "爷爷，我是月月！", "月月，你在哪里呀？", "我在我的家。", "你在做什么呢？", "我在学画画儿。"],
  };
})();
