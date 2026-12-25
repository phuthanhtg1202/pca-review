/* YCT 3 (YCT标准教程 3), Lesson 4: 喂，您好！ All content of the review page and the presentation. Source: book pages 18–22,
   test scripts and answers at the back of the book (pages 68 and 70). For children of about 6 to 10. The unit's own games: play.js.
   From the book: the six new words and their examples, both Let's read texts and their two questions, Let's match, the chant 两个小娃娃,
   the Let's play sentences and its nine hidden things, the test (scripts and answers). Written for this page: the Vietnamese, the answers
   to the two text questions and to Let's match (the book prints none), the phone calls, the role-play cards, the questions and the walk. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct3-lesson4-phone", course: "YCT 3", lesson: "Bài 4", kit: "yct", digits: true,
      title: "喂，您好！", titlePy: "wēi, nín hǎo", titleVi: "A lô, xin chào!", hero: "喂，您好！", heroPy: "wēi, nín hǎo",
      line: "Reng reng! Chiếc điện thoại đồ chơi đang reo. Bấm một nút hình để gọi cho một người, nghe xem người đó đang ở đâu.",
      about: "Nhấc máy chào 喂，您好, nói mình tìm ai với 我找, hỏi ai đó có ở đó không với 在吗 và kể người đó đã 回家了. Trang làm theo chiếc điện thoại đồ chơi: sáu nút gọi cho sáu người, trò lật ô tìm chín hình, bài vè 两个小娃娃 đổi lời và bốn cuộc gọi đóng vai.",
      theme: "#c2410c", navLabel: "Bàn phím của bài", startLabel: "Nhấc máy", home: "../../index.html",
    },
    design: { concept: "a big orange toy telephone in a playroom; every friend has a picture button, and the line goes ring ring", navigation: "the round number keys of a phone", signature: "the toy phone: press a picture, say 喂，您好！我找…… and hear where that person is", fonts: ["Lemonada", "LXGW WenKai GB", "Andika"], palette: ["#c2410c", "#5a1a04", "#fff1e6", "#ffcf33", "#127a7a"] },
    hero: { image: img("hero"), focus: "50% 30%" },
    lexicon: {
      /* earlier lessons */ "谢谢": "xiè xie", "你好": "nǐ hǎo", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "是": "shì", "一": "yī", "请": "qǐng", "妈妈": "mā ma", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "有": "yǒu", "个": "gè", "两": "liǎng", "书": "shū", "去": "qù", "哪儿": "nǎ r", "看": "kàn", "课": "kè", "在": "zài", "电": "diàn", "学校": "xué xiào", "那": "nà", "玩": "wán", "这儿": "zhè r", "售货员": "shòu huò yuán", "女": "nǚ", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "爸爸": "bà ba", "呢": "ne", "做": "zuò", "饭": "fàn", "坐": "zuò", "里": "li", "医生": "yī shēng", "读": "dú", "唱": "chàng", "看电视": "kàn diàn shì", "友": "yǒu", "朋": "péng", "医": "yī", "弟弟": "dì di", "睡": "shuì", "对": "duì", "要": "yào", "姐姐": "jiě jie", "觉": "jiào", "下": "xià", "了": "le", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "打": "dǎ", "月": "yuè", "服务员": "fú wù yuán", "请坐": "qǐng zuò", "话": "huà", "她们": "tā men", "同学们": "tóng xué men", "接": "jiē", "对不起": "duì bu qǐ", "谁": "shéi", "哥哥": "gē ge", "妹妹": "mèi mei", "小猫": "xiǎo māo", "狗": "gǒu", "游": "yóu", "是谁": "shì shéi", "教": "jiào", "起": "qǐ", "爸": "bà", "足": "zú", "泳": "yǒng", "球": "qiú", "题": "tí", "色": "sè", "鱼": "yú", "步": "bù", "跑": "pǎo", "儿": "ér", "红": "hóng", "画": "huà", "画画": "huà huà", "正": "zhèng", "孩": "hái", "问问": "wèn wen", "什": "shén", "么": "me", "我的": "wǒ de", "校": "xiào", "练": "liàn", "不在": "bú zài", "准": "zhǔn", "星": "xīng", "喜": "xǐ", "欢": "huān", "接电话": "jiē diàn huà", "亮": "liàng", "在家": "zài jiā", "奶": "nǎi", "视": "shì", "熊猫": "xióng māo", "阿姨": "ā yí", "红色的": "hóng sè de", "程": "chéng", "护": "hù", "去哪儿": "qù nǎr", "有什么": "yǒu shén me", "标准": "biāo zhǔn", "连": "lián", "演": "yǎn", "你爸": "nǐ bà", "丽": "lì", "你好吗": "nǐ hǎo ma", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "骆驼": "luò tuo", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "我看看": "wǒ kàn kan", "篮": "lán", "做什么": "zuò shén me",
      "喂": "wēi", "您": "nín", "您好": "nín hǎo", "找": "zhǎo", "回": "huí", "回家": "huí jiā", "问": "wèn", "问题": "wèn tí", "问问题": "wèn wèn tí", "问老师": "wèn lǎo shī", "问您": "wèn nín",
      "黄": "Huáng", "黄医生": "Huáng yī shēng", "张": "Zhāng", "张老师": "Zhāng lǎo shī", "哪个": "nǎ ge", "两个": "liǎng ge", "一个": "yí gè", "找谁": "zhǎo shéi", "什么": "shén me", "什么问题": "shén me wèn tí",
      "娃娃": "wá wa", "小娃娃": "xiǎo wá wa", "正在": "zhèng zài", "打电话": "dǎ diàn huà", "电话": "diàn huà", "电视": "diàn shì", "哪里": "nǎ lǐ", "呀": "ya", "哎": "āi", "画画儿": "huà huà r", "学画画儿": "xué huà huà r", "我的家": "wǒ de jiā",
      "篮球": "lán qiú", "打篮球": "dǎ lán qiú", "足球": "zú qiú", "游泳": "yóu yǒng", "奶奶": "nǎi nai", "爷爷": "yé ye", "月亮": "yuè liang", "太阳": "tài yáng", "汪": "wāng", "小狗": "xiǎo gǒu",
      "护士": "hù shi", "叔叔": "shū shu", "护士叔叔": "hù shi shū shu", "下课": "xià kè", "睡觉": "shuì jiào", "看书": "kàn shū", "做饭": "zuò fàn", "让": "ràng", "看看": "kàn kan", "红色": "hóng sè", "那个": "nà ge", "喜欢": "xǐ huan", "跑步": "pǎo bù", "请问": "qǐng wèn",
      "小朋友": "xiǎo péng yǒu", "找一找": "zhǎo yi zhǎo", "编一编": "biān yi biān", "演一演": "yǎn yi yǎn", "读一读": "dú yi dú", "唱一唱": "chàng yi chàng", "练一练": "liàn yi liàn", "连一连": "lián yi lián", "玩一玩": "wán yi wán", "打电话呀": "dǎ diàn huà ya",
    },
    cast: { ...{
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      mali: { zh: "玛丽", vi: "Mary", image: "../_cast/assets/img/face-yct-mali.webp", voice: "zh-CN-XiaoyiNeural" },
      teacher: { zh: "老师", vi: "Cô giáo", image: "../_cast/assets/img/face-yct-teacher.webp", voice: "zh-CN-XiaoxiaoNeural" },
      mama: { zh: "妈妈", vi: "Mẹ", image: "../_cast/assets/img/face-yct-mama.webp", voice: "zh-CN-XiaoxiaoNeural" },
      baba: { zh: "爸爸", vi: "Bố", image: "../_cast/assets/img/face-yct-baba.webp", voice: "zh-CN-YunjianNeural" },
    }, hushi: { zh: "护士叔叔", vi: "Chú y tá", voice: "zh-CN-YunjianNeural" }, shushu: { zh: "叔叔", vi: "Chú", voice: "zh-CN-YunjianNeural" }, yeye: { zh: "爷爷", vi: "Ông", voice: "zh-CN-YunjianNeural" } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "我找我妈妈", tone: "wǒ zhǎo wǒ mā ma", title: "Gọi điện tìm mẹ", say: "喂，您好！我找我妈妈。", place: "Nguyệt Nguyệt ngồi trên ghế sô pha, gọi điện đến bệnh viện tìm mẹ. Chú y tá nhấc máy.", image: img("scene-1"), book: "Sách trang 18 và 19",
        dialogue: [["yueyue", "喂，您好！我找我妈妈。", "A lô, cháu chào chú! Cháu tìm mẹ cháu ạ."], ["hushi", "你妈妈是谁？", "Mẹ cháu là ai?"], ["yueyue", "我妈妈是黄医生。", "Mẹ cháu là bác sĩ Hoàng."], ["hushi", "这儿有两个黄医生，你找哪个？", "Ở đây có hai bác sĩ Hoàng, cháu tìm người nào?"]],
        words: [
          w("喂", "wēi", "thán từ", "a lô (khi gọi điện)", "hello (on the phone)", "úy", "w-wei", [["喂，你好！", "A lô, chào bạn!"]], "Chỉ nói khi nghe hoặc gọi điện thoại. Sách ghi wēi; nhiều người cũng đọc wéi."),
          w("您", "nín", "đại từ", "ông, bà, thầy, cô (nói lễ phép)", "you (polite)", "nâm", "w-nin", [["您好！", "Cháu chào ông ạ!"]], "Nói với người lớn thì dùng 您 thay cho 你."),
          w("找", "zhǎo", "động từ", "tìm", "look for", "trảo", "w-zhao", [["你找谁？", "Bạn tìm ai?"], ["我找我妈妈。", "Tớ tìm mẹ tớ."]]),
        ],
        grammar: [
          { title: "我找 + người: tớ tìm …", formula: ["我", "找", "我妈妈"], image: img("scene-1"), vi: "Gọi điện muốn gặp ai thì nói 我找 rồi nói tên người đó. Hỏi lại thì dùng 你找谁？",
            arrows: [{ from: "我找我妈妈。", to: "你找谁？", why: "Đổi người cần tìm thành 谁 là thành câu hỏi: Bạn tìm ai?" }, { from: "我我妈妈找。", to: "我找我妈妈。", why: "找 đứng trước người cần tìm.", fix: true }, { from: "你找谁？", to: "你找哪个？", why: "Có hai người cùng tên thì hỏi: Bạn tìm người nào?" }],
            ex: [["我找黄医生。", "Cháu tìm bác sĩ Hoàng."], ["你找什么？", "Bạn tìm gì?"]], build: [["我", "tớ"], ["找", "tìm"], ["我妈妈。", "mẹ tớ"]], buildVi: "Tớ tìm mẹ tớ." },
        ],
        strokes: ["找", "您"],
      },
      {
        id: "2", time: "读一读 2", zh: "张老师在吗", tone: "Zhāng lǎo shī zài ma", title: "Cô Trương có ở đó không?", say: "张老师在吗？", place: "Mary có một câu hỏi, bạn ấy gọi điện đến trường tìm cô Trương. Một cô giáo khác nhấc máy.", image: img("scene-2"), book: "Sách trang 18 và 19",
        dialogue: [["mali", "喂，您好！张老师在吗？", "A lô, em chào cô! Cô Trương có ở đó không ạ?"], ["teacher", "张老师回家了。", "Cô Trương về nhà rồi."], ["mali", "我有一个问题，可以问您吗？", "Em có một câu hỏi, em hỏi cô được không ạ?"], ["teacher", "可以，什么问题？", "Được chứ, câu hỏi gì thế em?"]],
        words: [
          w("回", "huí", "động từ", "về, quay về", "return, go back", "hồi", "w-hui", [["回家", "về nhà"], ["张老师回家了。", "Cô Trương về nhà rồi."]]),
          w("问题", "wèntí", "danh từ", "câu hỏi", "question", "vấn đề", "w-wenti", [["我有一个问题。", "Em có một câu hỏi."]]),
          w("问", "wèn", "động từ", "hỏi", "ask", "vấn", "w-wen", [["问老师", "hỏi cô giáo"], ["问问题", "hỏi một câu hỏi"]]),
        ],
        grammar: [
          { title: "… 在吗？ … có ở đó không?", formula: ["张老师", "在", "吗？"], image: img("scene-2"), vi: "Gọi điện hỏi ai đó có ở đó không: nói tên người đó, rồi 在吗？",
            arrows: [{ from: "张老师在。", to: "张老师在吗？", why: "Thêm 吗 là thành câu hỏi." }, { from: "在张老师吗？", to: "张老师在吗？", why: "Người cần tìm đứng đầu câu.", fix: true }, { from: "张老师在吗？", to: "张老师回家了。", why: "Người đó không có ở đây: đã về nhà rồi." }],
            ex: [["妈妈在吗？", "Mẹ có ở nhà không?"], ["张老师回家了。", "Cô Trương về nhà rồi."]], build: [["张老师", "cô Trương"], ["在", "có ở đó"], ["吗？", "không"]], buildVi: "Cô Trương có ở đó không?" },
          { title: "可以问您吗？ Em hỏi cô được không?", formula: ["我", "可以", "问您", "吗？"], image: img("w-wen"), vi: "Muốn hỏi người lớn thì xin phép trước bằng 可以…吗, và dùng 您 cho lễ phép.",
            arrows: [{ from: "我问您。", to: "我可以问您吗？", why: "Thêm 可以 và 吗 là thành câu xin phép." }, { from: "我可以问你吗？", to: "我可以问您吗？", why: "Hỏi cô giáo thì dùng 您 lễ phép hơn." }, { from: "我有一个问题。", to: "可以，什么问题？", why: "Cô đồng ý và hỏi lại: câu hỏi gì?" }],
            ex: [["我有一个问题，可以问您吗？", "Em có một câu hỏi, em hỏi cô được không ạ?"], ["可以，什么问题？", "Được chứ, câu hỏi gì thế?"]] },
        ],
        pairTitle: "Hai bạn một cặp: gọi điện chào nhau", pairNote: "Sách nói: gọi điện chào cô giáo hoặc một người bạn. Cầm tay làm điện thoại rồi nói với nhau.",
        pair: [["喂，您好！我找月月。", "A lô, xin chào! Tớ tìm Nguyệt Nguyệt."], ["我是月月。你好！", "Tớ là Nguyệt Nguyệt đây. Chào bạn!"], ["你在做什么？", "Bạn đang làm gì thế?"], ["我在看书呢。", "Tớ đang đọc sách."]],
        strokes: ["问", "回"],
      },
      {
        id: "3", time: "玩一玩", zh: "你找什么", tone: "nǐ zhǎo shén me", title: "Nối từ và tìm hình trốn", say: "你找什么？", place: "Hai bạn vừa gọi điện vừa chơi: chín món đồ và hai người đang trốn trong căn phòng.", image: img("scene-3"), book: "Sách trang 20 và 21", words: [], grammar: [], strokes: ["喂"],
        match: { zh: "连一连", vi: "Nối thành lời nói", note: "Nhìn chữ ở bên trái, chọn từ đi cùng với nó: A, B hay C?", bank: [["A", null, "找谁", "tìm ai"], ["B", null, "您好", "xin chào"], ["C", null, "问题", "câu hỏi"]],
          items: [{ kind: "pick", lines: [["", "喂"]], a: "B", vi: "A lô", why: "喂，您好！ là câu chào khi nhấc máy." }, { kind: "pick", lines: [["", "问"]], a: "C", vi: "Hỏi", why: "问问题: hỏi một câu hỏi." }, { kind: "pick", lines: [["", "你"]], a: "A", vi: "Bạn", why: "你找谁？ Bạn tìm ai?" }] },
        game: { zh: "找一找", vi: "Tìm hình trốn trong tranh", image: img("game-hunt"), how: ["Hai bạn một cặp, cùng nhìn bức tranh hai bạn nhỏ đang gọi điện cho nhau.", "Một bạn hỏi 你找什么？ hay 你找谁？ Bạn kia chọn một hình trong khung và nói 我找……。你呢？", "Ai chỉ ra hình đó trong tranh trước thì được một điểm. Tìm đủ chín hình là xong."],
          say: [["你找什么？", "Bạn tìm gì?"], ["你找谁？", "Bạn tìm ai?"], ["我找足球。你呢？", "Tớ tìm quả bóng đá. Còn bạn?"], ["我找奶奶。", "Tớ tìm bà."]] },
      },
      {
        id: "4", time: "唱一唱", zh: "两个小娃娃", tone: "liǎng ge xiǎo wá wa", title: "Vè điện thoại lon", say: "喂喂喂，你在哪里呀？", place: "Hai bạn nhỏ nối hai chiếc lon bằng một sợi dây, thế là có điện thoại!", image: img("scene-4"), book: "Sách trang 20", grammar: [], strokes: ["话"],
        words: [
          w("打电话", "dǎ diànhuà", "động từ", "gọi điện thoại", "make a phone call", "đả điện thoại", "w-dadianhua", [["正在打电话呀。", "Đang gọi điện thoại đấy."]]),
          w("娃娃", "wáwa", "danh từ", "em bé, búp bê", "baby, doll", "oa oa", "w-wawa", [["两个小娃娃", "hai em bé nhỏ"]]),
        ],
        song: { zh: "两个小娃娃", vi: "Vè hai em bé gọi điện", image: img("song-cups"), act: "Đứng thành vòng tròn, hát theo cặp. Cô hô “đổi” thì bước sang phải một bước, hát với bạn mới.", note: "Hai bạn nhỏ gọi nhau bằng điện thoại lon. Hát xong, thử đổi chỗ và việc ở cuối câu thành của mình.",
          lines: [["两个小娃娃呀，正在打电话呀。", "Hai em bé nhỏ đang gọi điện thoại đấy."], ["喂喂喂，你在哪里呀？", "A lô a lô, bạn đang ở đâu thế?"], ["哎哎哎，我在我的家。", "Ơi ơi ơi, tớ đang ở nhà tớ."], ["两个小娃娃呀，正在打电话呀。", "Hai em bé nhỏ đang gọi điện thoại đấy."], ["喂喂喂，你在做什么？", "A lô a lô, bạn đang làm gì thế?"], ["哎哎哎，我在学画画儿。", "Ơi ơi ơi, tớ đang học vẽ."]] },
        maker: { zh: "编一编", vi: "Đổi lời bài vè", note: "Chọn câu hỏi, rồi chọn câu trả lời. Hỏi ở đâu thì trả lời một nơi, hỏi làm gì thì trả lời một việc.", no: "Hỏi ở đâu thì chọn một nơi, hỏi làm gì thì chọn một việc nhé.",
          rows: [{ vi: "Hỏi gì?", opts: [["where", "哪里", "ở đâu"], ["what", "做什么", "làm gì"]] }, { vi: "Trả lời", opts: [["我的家", "我的家", "nhà tớ", img("p-home")], ["学校", "学校", "trường", img("p-school")], ["学画画儿", "学画画儿", "học vẽ", img("p-draw")], ["打电话", "打电话", "gọi điện", img("h-dianhua")], ["看书", "看书", "đọc sách", img("p-read")]] }],
          out: ([a, b]) => { const place = ["我的家", "学校"].includes(b); if ((a === "where") !== place) return null; const v = { 我的家: "ở nhà tớ", 学校: "ở trường", 学画画儿: "đang học vẽ", 打电话: "đang gọi điện", 看书: "đang đọc sách" }[b];
            return [`喂喂喂，${a === "where" ? "你在哪里呀" : "你在做什么"}？哎哎哎，我在${b}。`, `A lô a lô, bạn ${a === "where" ? "đang ở đâu" : "đang làm gì"} thế? Ơi ơi ơi, tớ ${v}.`]; } },
        cards: { zh: "演一演", vi: "Bốn cuộc gọi đóng vai", note: "Nhìn hình, hai bạn đóng vai gọi điện. Nói xong hãy mở ra để so.",
          items: [
            { image: img("card-1"), q: "Gọi điện cho cô giáo để hỏi bài.", lines: [["a", "喂，老师，您好！我有一个问题。", "A lô, em chào cô ạ! Em có một câu hỏi."], ["teacher", "好，什么问题？", "Ừ, câu hỏi gì thế em?"]] },
            { image: img("card-2"), q: "Gọi về nhà tìm mẹ, bố nhấc máy.", lines: [["b", "喂，爸爸！我找妈妈。", "A lô, bố ơi! Con tìm mẹ."], ["baba", "妈妈在做饭呢。", "Mẹ đang nấu cơm."]] },
            { image: img("card-3"), q: "Gọi rủ Tinh Tinh đi chơi, mẹ bạn ấy nhấc máy.", lines: [["a", "喂，阿姨好！星星在吗？", "A lô, cháu chào cô! Tinh Tinh có nhà không ạ?"], ["mama", "不在，他去打篮球了。", "Không có, bạn ấy đi chơi bóng rổ rồi."]] },
            { image: img("card-4"), q: "Có một chú gõ cửa nhà mình.", lines: [["b", "叔叔，您找谁？", "Chú ơi, chú tìm ai ạ?"], ["shushu", "我找你爸爸。", "Chú tìm bố cháu."]] },
          ] },
      },
      {
        id: "5", time: "练一练", zh: "你找谁", tone: "nǐ zhǎo shéi", title: "Làm bài trong sách", say: "下课了，回家了。", place: "Đặt điện thoại xuống và làm bài kiểm tra trong sách.", image: img("scene-5"), book: "Sách trang 22", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi nhìn hình, đúng hay sai? Câu 5 đến 8: đọc hai câu nói rồi chọn hình A, B, C hay D.", bank: [["A", img("test-a"), null, "bạn gái đang gọi điện"], ["B", img("test-b"), null, "chú cúi tìm đồ trong ngăn kéo"], ["C", img("test-c"), null, "bố bế con chỉ vào tủ kính"], ["D", img("test-d"), null, "phòng chờ có hàng ghế"]],
          items: [
            { kind: "tf", lines: [["", "下课了，回家了。"]], image: img("test-1"), a: "Đúng", vi: "Tan học rồi, về nhà thôi.", why: "Cô đang cất sách vào cặp để về." }, { kind: "tf", lines: [["", "他在打电话。"]], image: img("test-2"), a: "Sai", vi: "Bạn ấy đang gọi điện.", why: "Hai bạn đang chơi bóng rổ." },
            { kind: "tf", lines: [["", "小朋友，你有什么问题？"]], image: img("test-3"), a: "Đúng", vi: "Bé ơi, con có câu hỏi gì thế?", why: "Cô ngồi xuống hỏi một bé gái." }, { kind: "tf", lines: [["", "你找谁？"]], image: img("test-4"), a: "Đúng", vi: "Bạn tìm ai?", why: "Một chú đứng ở cửa." },
            { kind: "pick", lines: [["a", "他在找什么呢？"], ["b", "让我看看。"]], a: "B", vi: "Chú ấy đang tìm gì thế? Để tớ xem nào.", why: "Chú đang cúi tìm trong ngăn kéo." }, { kind: "pick", lines: [["a", "喜欢哪一个？"], ["b", "我要那个红色的。"]], a: "C", vi: "Con thích cái nào? Con muốn cái màu đỏ kia.", why: "Bé đang chỉ vào tủ kính." },
            { kind: "pick", lines: [["a", "喂，请问张老师在吗？"], ["b", "他去跑步了。"]], a: "A", vi: "A lô, cho hỏi thầy Trương có ở đó không? Thầy ấy đi chạy bộ rồi.", why: "Bạn gái đang gọi điện." }, { kind: "pick", lines: [["a", "我可以坐这儿吗？"], ["b", "可以，请坐。"]], a: "D", vi: "Tôi ngồi đây được không? Được, mời ngồi.", why: "Ở phòng chờ có ghế trống." },
          ] },
        tricky: [["zh", "zhǎo", "Uốn lưỡi lên, đọc gần như “trảo”, giọng xuống rồi lên.", "找"], ["w", "wèn", "Tròn môi rồi mở ra, gần như “uân”, giọng rơi mạnh xuống.", "问"], ["n", "nín", "Gần như “nín” tiếng Việt, nhưng giọng đi lên.", "您"], ["h", "huí", "Âm h hơi khàn từ cổ họng, đọc liền “huây”, giọng đi lên.", "回"]],
      },
    ],
    walk: { intro: "Sáu người bạn đang chờ điện thoại. Nói đúng câu thì cuộc gọi được nối.", got: "Nối máy rồi!", all: "Đủ sáu cuộc gọi! Điện thoại reo vui quá!", some: "Nối được {n} cuộc rồi. Gọi lại một vòng cho đủ sáu nhé.",
      stops: [
        { time: "1", vi: "Điện thoại reo. Nhấc máy nói gì?", a: "喂，您好！", o: ["再见！", "谢谢！"] }, { time: "2", vi: "Gọi đến bệnh viện tìm mẹ.", a: "我找我妈妈。", o: ["我是我妈妈。", "我有妈妈。"] }, { time: "3", vi: "Hỏi cô Trương có ở đó không.", a: "张老师在吗？", o: ["张老师是谁？", "张老师去哪儿？"] },
        { time: "4", vi: "Cô Trương đã về nhà. Nói thế nào?", a: "张老师回家了。", o: ["张老师在家吗？", "张老师有问题。"] }, { time: "5", vi: "Xin phép hỏi cô một câu.", a: "我有一个问题，可以问您吗？", o: ["我有一个问题，你在哪里？", "你有什么问题？"] }, { time: "6", vi: "Có người gõ cửa. Hỏi người đó tìm ai.", a: "你找谁？", o: ["你去哪儿？", "你在做什么？"] },
      ] },
    cando: [["Nhấc máy và chào", "喂，您好！"], ["Nói mình tìm ai", "我找我妈妈。"], ["Hỏi ai đó có ở đó không", "张老师在吗？"], ["Nói ai đó đã về nhà", "张老师回家了。"], ["Xin phép hỏi một câu", "可以问您吗？"]],
    questions: [
      mc("1", "Nguyệt Nguyệt gọi điện tìm ai?", "妈妈", ["老师", "哥哥"], "Bạn ấy nói: 我找我妈妈。"), mc("1", "女孩在做什么？ Bạn gái đang làm gì?", "她在打电话。", ["她在画画儿。", "她在睡觉。"], "Câu hỏi này có trong sách. Bạn ấy đang cầm điện thoại."), li("1", "喂，您好！", "喂，您好！", ["你好吗？", "再见！"]), tn("1", "找", "zhǎo", ["zhāo", "zhào"]), or("1", "Xếp câu: Tớ tìm mẹ tớ.", ["我", "找", "我妈妈。"]),
      mc("2", "张老师去哪儿了？ Cô Trương đi đâu rồi?", "张老师回家了。", ["张老师在学校。", "张老师去游泳了。"], "Câu hỏi này có trong sách. Cô giáo nói: 张老师回家了。"), or("2", "Xếp câu: Cô Trương có ở đó không?", ["张老师", "在", "吗？"]), li("2", "问题", "问题", ["回家", "您好"]), tn("2", "问", "wèn", ["wēn", "wěn"]), tf("2", "Nói với cô giáo thì dùng 您 lễ phép hơn 你.", "Đúng", "您好！ là lời chào lễ phép."),
      mc("3", "喂 đi với từ nào?", "您好", ["问题", "找谁"], "喂，您好！"), mc("3", "问 đi với từ nào?", "问题", ["您好", "找谁"], "问问题: hỏi một câu hỏi."), li("3", "找谁", "找谁", ["您好", "问题"]), mc("3", "Muốn hỏi bạn đang tìm người nào, dùng câu nào?", "你找谁？", ["你找什么？", "你在哪里？"], "Tìm người: 你找谁？ Tìm đồ: 你找什么？"), tf("3", "Tìm quả bóng đá thì hỏi 你找谁？", "Sai", "Tìm đồ vật thì hỏi 你找什么？"),
      mc("4", "Hai em bé trong bài vè đang làm gì?", "打电话", ["画画儿", "打篮球"], "两个小娃娃呀，正在打电话呀。"), li("4", "打电话", "打电话", ["看电视", "学画画儿"]), or("4", "Xếp câu: Bạn đang ở đâu thế?", ["你", "在", "哪里", "呀？"]), tf("4", "“我在我的家” nghĩa là: Tớ đang ở trường.", "Sai", "我的家 là nhà tớ."), tn("4", "话", "huà", ["huā", "huá"]),
      mc("5", "Có người gõ cửa nhà mình. Hỏi gì?", "你找谁？", ["你在哪里？", "你有问题吗？"]), mc("5", "Điện thoại reo, mình nhấc máy và nói:", "喂，您好！", ["再见！", "对不起！"]), li("5", "他在打电话。", "他在打电话。", ["他在打篮球。", "他在看电视。"]), tf("5", "“张老师回家了” nghĩa là cô Trương đã về nhà.", "Đúng"),
    ],
    calls: [
      ["c-doctor", "喂，您好！我找黄医生。", "这儿有两个黄医生，你找哪个？", "A lô, cháu chào chú! Cháu tìm bác sĩ Hoàng.", "Ở đây có hai bác sĩ Hoàng, cháu tìm người nào?", "hushi"],
      ["c-teacher", "喂，您好！张老师在吗？", "张老师回家了。", "A lô, em chào cô! Cô Trương có ở đó không ạ?", "Cô Trương về nhà rồi.", "teacher"],
      ["c-grandpa", "喂，爷爷，您好！", "你好！我在睡觉呢。", "A lô, cháu chào ông ạ!", "Chào cháu! Ông đang ngủ đây.", "yeye"],
      ["c-home", "喂，妈妈！哥哥在吗？", "不在，他去打篮球了。", "A lô, mẹ ơi! Anh có nhà không ạ?", "Không có, anh đi chơi bóng rổ rồi.", "mama"],
      ["c-friend", "喂，你好！我找星星。", "我是星星。我在看书呢。", "A lô, chào bạn! Tớ tìm Tinh Tinh.", "Tớ là Tinh Tinh đây. Tớ đang đọc sách.", "xingxing"],
      ["c-puppy", "喂？我找小狗。", "汪汪汪！", "A lô? Tớ tìm cún con.", "Gâu gâu gâu!", ""],
    ],
    hunt: [["电话", "cái điện thoại", "h-dianhua"], ["电视", "cái ti vi", "h-dianshi"], ["篮球", "quả bóng rổ", "h-lanqiu"], ["足球", "quả bóng đá", "h-zuqiu"], ["游泳", "bạn đang bơi", "h-youyong"], ["奶奶", "bà", "h-nainai", 1], ["爷爷", "ông", "h-yeye", 1], ["月亮", "mặt trăng", "h-yueliang"], ["太阳", "mặt trời", "h-taiyang"]],
    extraSay: ["你找什么？", "你找谁？", ...["电话", "电视", "篮球", "足球", "游泳", "奶奶", "爷爷", "月亮", "太阳"].map((a) => `我找${a}。`)],
  };
  const U = window.PCA_UNIT; U.extraSay.push(...U.calls.flatMap((c) => [c[1], c[2]])); /* the toy phone says both sides of each call */
})();
