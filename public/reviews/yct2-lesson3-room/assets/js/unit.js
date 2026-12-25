/* YCT 2 (YCT标准教程 2), Lesson 3: 你的铅笔呢？ All content of the review page and the presentation. Source: book pages 13–17,
   test scripts and answers at the back of the book. For children of about 6 to 10. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct2-lesson3-room", course: "YCT 2", lesson: "Bài 3", kit: "yct", digits: true,
      title: "你的铅笔呢？", titlePy: "nǐ de qiānbǐ ne", titleVi: "Bút chì của bạn đâu?", hero: "你的铅笔呢？", heroPy: "nǐ de qiān bǐ ne",
      line: "Phòng bừa quá, đồ đạc trốn hết rồi! Chạm vào từng chỗ để tìm.",
      about: "Hỏi đồ vật ở đâu với …呢 và 在哪儿, trả lời với 在…上, 在…里, kể phòng có gì và không có gì với 有, 没有. Trang làm theo một căn phòng bừa bộn: trò tìm đồ trốn, xếp phòng của mình, trò trên dưới trái phải, truyện 找东西 và phòng bảy chú lùn.",
      theme: "#0b6e6e", navLabel: "Các ngăn tủ", startLabel: "Vào phòng", home: "../../index.html",
    },
    design: { concept: "a messy child's bedroom where the things play hide and seek; you find them by naming the place", navigation: "drawers of a chest, each with a knob", signature: "hide and seek: look on the table, on the chair, on the bed, in the schoolbag", fonts: ["Baloo 2", "LXGW WenKai GB", "Andika"], palette: ["#0b6e6e", "#0a3d40", "#e8f6f3", "#ffb84d", "#d9573a"] },
    hero: { image: img("hero"), focus: "50% 30%" },
    lexicon: {
      /* earlier lessons */ "你们": "nǐ men", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "王": "Wáng", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "是": "shì", "很": "hěn", "七": "qī", "一": "yī", "妈妈": "mā ma", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "有": "yǒu", "没": "méi", "多": "duō", "书": "shū", "东西": "dōng xi", "明": "míng", "看": "kàn", "在": "zài", "电": "diàn", "钱": "qián", "苹果": "píng guǒ", "女": "nǚ", "男": "nán", "果": "guǒ", "朋友": "péng you", "我们": "wǒ men", "和": "hé", "爸爸": "bà ba", "里": "li", "后": "hòu", "医生": "yī shēng", "桌": "zhuō", "读": "dú", "唱": "chàng", "友": "yǒu", "朋": "péng", "找": "zhǎo", "医": "yī", "弟弟": "dì di", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "这里": "zhè lǐ", "雪": "xuě", "月": "yuè", "她们": "tā men", "很多": "hěn duō", "同学们": "tóng xué men", "接": "jiē", "哥哥": "gē ge", "猫": "māo", "小猫": "xiǎo māo", "狗": "gǒu", "小狗": "xiǎo gǒu", "间": "jiān", "教": "jiào", "爸": "bà", "笔": "bǐ", "教室": "jiào shì", "爷爷": "yé ye", "鱼": "yú", "儿": "ér", "乐": "lè", "画": "huà", "看书": "kàn shū", "房": "fáng", "孩": "hái", "包": "bāo", "眼睛": "yǎn jing", "教室里": "jiào shì lǐ", "长": "cháng", "张": "zhāng", "上床": "shàng chuáng", "子": "zi", "什": "shén", "么": "me", "我的": "wǒ de", "你的": "nǐ de", "姐": "jiě", "练": "liàn", "不在": "bú zài", "收": "shōu", "书上": "shū shàng", "准": "zhǔn", "星": "xīng", "苹": "píng", "室": "shì", "视": "shì", "熊猫": "xióng māo", "熊": "xióng", "眼": "yǎn", "睛": "jīng", "向": "xiàng", "程": "chéng", "有什么": "yǒu shén me", "象": "xiàng", "鼻": "bí", "强": "qiáng", "鼻子": "bí zi", "公": "gōng", "左右": "zuǒ yòu", "镜": "jìng", "练一练": "liàn yi liàn", "标准": "biāo zhǔn", "芳": "fāng", "电视上": "diàn shì shang", "有房": "yǒu fáng", "丽": "lì", "唱一唱": "chàng yi chàng", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "伟强": "Wěi qiáng", "伟": "wěi", "乌": "wū", "龟": "guī", "龙": "lóng", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "弟": "dì", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "画一画": "huà yi huà", "鸭": "yā", "铅": "qiān", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye",
      "铅笔": "qiān bǐ", "书包": "shū bāo", "房间": "fáng jiān", "电视": "diàn shì", "桌子": "zhuō zi", "椅子": "yǐ zi", "床": "chuáng", "桌子上": "zhuō zi shang", "椅子上": "yǐ zi shang", "床上": "chuáng shang", "鼻子上": "bí zi shang", "书包里": "shū bāo li", "房间里": "fáng jiān li", "里面": "lǐ miàn", "上边": "shàng bian", "下边": "xià bian", "左边": "zuǒ bian", "右边": "yòu bian", "矮": "ǎi", "小矮人": "xiǎo ǎi rén", "呢": "ne", "哪儿": "nǎ r", "上": "shàng", "下": "xià", "左": "zuǒ", "右": "yòu", "向上看": "xiàng shàng kàn", "向下看": "xiàng xià kàn", "向左看": "xiàng zuǒ kàn", "向右看": "xiàng yòu kàn", "钱包": "qián bāo", "眼镜": "yǎn jìng", "找东西": "zhǎo dōng xi", "没有": "méi yǒu", "白雪公主": "bái xuě gōng zhǔ", "捉迷藏": "zhuō mí cáng", "看电视": "kàn diàn shì", "接龙": "jiē lóng", "都": "dōu", "个": "ge", "面": "miàn", "边": "biān",
    },
    cast: { ...{
      didi: { zh: "弟弟", vi: "Em trai", image: "../_cast/assets/img/face-yct-didi.webp", voice: "zh-CN-YunxiaNeural" },
      jiejie: { zh: "姐姐", vi: "Chị gái", image: "../_cast/assets/img/face-yct-jiejie.webp", voice: "zh-CN-XiaoyiNeural" },
      mama: { zh: "妈妈", vi: "Mẹ", image: "../_cast/assets/img/face-yct-mama.webp", voice: "zh-CN-XiaoxiaoNeural" },
      baba: { zh: "爸爸", vi: "Bố", image: "../_cast/assets/img/face-yct-baba.webp", voice: "zh-CN-YunjianNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
    }, xue: { zh: "白雪公主", vi: "Bạch Tuyết", voice: "zh-CN-XiaoxiaoNeural", image: img("face-baixue") } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "你的铅笔呢", tone: "nǐ de qiān bǐ ne", title: "Bút chì đâu rồi?", say: "你的铅笔呢？", place: "Hai chị em ngồi vẽ. Em trai cần một cây bút chì.", image: img("scene-1"), book: "Sách trang 13 và 14",
        dialogue: [["didi", "姐姐，你的铅笔呢？", "Chị ơi, bút chì của chị đâu?"], ["jiejie", "在我的书包里。", "Ở trong cặp của chị."], ["didi", "你的书包在哪儿？", "Cặp của chị ở đâu ạ?"], ["jiejie", "在桌子上。", "Ở trên bàn."]],
        words: [
          w("铅笔", "qiānbǐ", "danh từ", "bút chì", "pencil", "duyên bút", "w-qianbi", [["你的铅笔呢？", "Bút chì của bạn đâu?"]]),
          w("书包", "shūbāo", "danh từ", "cặp sách", "schoolbag", "thư bao", "w-shubao", [["我的书包", "cặp sách của tớ"]]),
          w("桌子", "zhuōzi", "danh từ", "cái bàn", "table", "trác tử", "w-zhuozi", [["桌子上", "trên bàn"]], "Tiếng 子 đọc nhẹ."),
          w("里面", "lǐmiàn", "danh từ", "bên trong", "inside", "lý diện", "w-limian", [["在里面", "ở bên trong"], ["书包里", "trong cặp"]], "Đứng sau đồ vật thì chỉ cần 里, đọc nhẹ."),
          w("上边", "shàngbian", "danh từ", "bên trên", "on, above", "thượng biên", "w-shangbian", [["在上边", "ở bên trên"], ["桌子上", "trên bàn"]], "Đứng sau đồ vật thì chỉ cần 上, đọc nhẹ."),
        ],
        grammar: [
          { title: "…呢？ … đâu rồi?", formula: ["你的铅笔", "呢？"], image: img("w-qianbi"), vi: "Tìm một món đồ thì nói tên món đồ rồi thêm 呢.",
            arrows: [{ from: "你的铅笔在哪儿？", to: "你的铅笔呢？", why: "Hai câu cùng nghĩa, câu sau ngắn hơn." }, { from: "你的铅笔呢？", to: "你的书包呢？", why: "Đổi món đồ." }], ex: [["妈妈，我的铅笔呢？", "Mẹ ơi, bút chì của con đâu?"]] },
          { title: "在 + đồ vật + 上 / 里", formula: ["我的书包", "在", "桌子", "上"], image: img("w-shangbian"), vi: "Tiếng Việt nói “trên bàn”. Tiếng Trung nói “bàn” trước, “trên” sau.",
            arrows: [{ from: "书包在上桌子。", to: "书包在桌子上。", why: "上 đứng sau 桌子.", fix: true }, { from: "铅笔在桌子上。", to: "铅笔在书包里。", why: "Ở trên thì 上, ở trong thì 里." }],
            ex: [["我的书包在桌子上。", "Cặp của tớ ở trên bàn."]], build: [["我的", "của tớ"], ["书包", "cặp"], ["在", "ở"], ["桌子", "bàn"], ["上。", "trên"]], buildVi: "Cặp của tớ ở trên bàn." },
        ],
        game: { zh: "接龙", vi: "Trò chơi gọi tên tiếp sức", image: img("game-relay"), how: ["Mỗi bạn cầm một thẻ từ, giơ lên cho cả lớp thấy.", "Bạn cầm thẻ bút chì gọi tên mình hai lần rồi gọi một thẻ khác.", "Bạn bị gọi tên phải tiếp ngay. Ai chậm thì ra ngoài một lượt."], say: [["铅笔，铅笔，桌子！", "Bút chì, bút chì, cái bàn!"], ["桌子，桌子，书包！", "Cái bàn, cái bàn, cặp sách!"]] },
        pairTitle: "Hai bạn một cặp: hỏi đồ dùng của nhau", pair: [["你的铅笔呢？", "Bút chì của bạn đâu?"], ["在书包里。", "Ở trong cặp."], ["你的书包在哪儿？", "Cặp của bạn ở đâu?"], ["在椅子上。", "Ở trên ghế."]],
        strokes: ["上", "里"],
      },
      {
        id: "2", time: "读一读 2", zh: "小矮人的房间", tone: "xiǎo ǎi rén de fáng jiān", title: "Phòng của bảy chú lùn", say: "这是七个小矮人的房间。", place: "Bạch Tuyết dẫn các bạn vào thăm phòng của bảy chú lùn. Cái gì cũng bé xíu!", image: img("scene-2"), book: "Sách trang 13 và 14",
        dialogue: [["xue", "你们看，这是七个小矮人的房间，里面有小床、小桌子和小椅子。", "Các em xem này, đây là phòng của bảy chú lùn, bên trong có giường nhỏ, bàn nhỏ và ghế nhỏ."], ["yueyue", "电视在哪儿呢？", "Thế tivi ở đâu ạ?"], ["xue", "房间里面没有电视。", "Trong phòng không có tivi."]],
        words: [
          w("房间", "fángjiān", "danh từ", "căn phòng", "room", "phòng gian", "w-fangjian", [["我的房间", "phòng của tớ"]]),
          w("床", "chuáng", "danh từ", "cái giường", "bed", "sàng", "w-chuang", [["小床", "giường nhỏ"]]),
          w("椅子", "yǐzi", "danh từ", "cái ghế", "chair", "ỷ tử", "w-yizi", [["椅子上", "trên ghế"]], "Tiếng 子 đọc nhẹ."),
          w("电视", "diànshì", "danh từ", "tivi", "television", "điện thị", "w-dianshi", [["看电视", "xem tivi"]]),
          w("矮", "ǎi", "tính từ", "thấp, lùn", "short", "ải", "w-ai", [["小矮人", "chú lùn"]]),
        ],
        grammar: [
          { title: "房间里有… / 没有…", formula: ["房间里", "有", "小床"], image: img("w-fangjian"), vi: "Nơi chốn đứng đầu câu, rồi đến 有. Không có thì nói 没有, không nói 不有.",
            arrows: [{ from: "房间里有电视。", to: "房间里没有电视。", why: "Có đổi thành không có." }, { from: "房间里不有电视。", to: "房间里没有电视。", why: "有 luôn đi với 没.", fix: true }, { from: "房间里有床。", to: "房间里有床、桌子和椅子。", why: "Kể nhiều thứ, 和 đứng trước thứ cuối." }],
            ex: [["房间里有小床、小桌子和小椅子。", "Trong phòng có giường nhỏ, bàn nhỏ và ghế nhỏ."]], build: [["房间", "phòng"], ["里", "trong"], ["没有", "không có"], ["电视。", "tivi"]], buildVi: "Trong phòng không có tivi." },
        ],
        pairTitle: "Hai bạn một cặp: kể về lớp học của mình", pair: [["教室里有什么？", "Trong lớp học có gì?"], ["有桌子和椅子。", "Có bàn và ghế."], ["有床吗？", "Có giường không?"], ["没有床。", "Không có giường."]],
        strokes: ["有", "子"],
      },
      {
        id: "3", time: "画一画", zh: "我的房间", tone: "wǒ de fáng jiān", title: "Xếp phòng của mình", say: "我的书包在桌子上。", place: "Phòng của mình thì mình xếp. Đặt đồ vào chỗ rồi giới thiệu.", image: img("scene-3"), book: "Sách trang 15", words: [], grammar: [], strokes: ["在"],
        maker: { zh: "我的房间", vi: "Vẽ phòng của mình", note: "Chọn một món đồ và một chỗ để. Đọc câu, rồi vẽ đúng như thế vào vở.",
          rows: [{ vi: "Món đồ nào?", opts: [["书包", "书包", "cặp sách", img("w-shubao")], ["铅笔", "铅笔", "bút chì", img("w-qianbi")], ["苹果", "苹果", "quả táo", img("p-apple")], ["书", "书", "quyển sách", img("p-book")], ["猫", "猫", "con mèo", img("p-cat")]] }, { vi: "Ở đâu?", opts: [["桌子上", "桌子上", "trên bàn"], ["椅子上", "椅子上", "trên ghế"], ["床上", "床上", "trên giường"], ["电视上", "电视上", "trên tivi"]] }],
          out: ([a, b]) => [`${a}在${b}。`, `${{ 书包: "Cặp sách", 铅笔: "Bút chì", 苹果: "Quả táo", 书: "Quyển sách", 猫: "Con mèo" }[a]} ở ${{ 桌子上: "trên bàn", 椅子上: "trên ghế", 床上: "trên giường", 电视上: "trên tivi" }[b]}.`] },
      },
      {
        id: "4", time: "唱一唱", zh: "上下左右", tone: "shàng xià zuǒ yòu", title: "Vè trên dưới và truyện tìm đồ", say: "上，下，左，右！", place: "Cả nhà ai cũng tìm đồ. Còn bố thì tìm kính ở khắp nơi!", image: img("scene-4"), book: "Sách trang 15 và 16", grammar: [], strokes: ["左", "右"],
        words: [w("左边", "zuǒbian", "danh từ", "bên trái", "left side", "tả biên", "w-zuo", [["在左边", "ở bên trái"]]), w("右边", "yòubian", "danh từ", "bên phải", "right side", "hữu biên", "w-you", [["在右边", "ở bên phải"]]), w("眼镜", "yǎnjìng", "danh từ", "kính mắt", "glasses", "nhãn kính", "w-yanjing", [["我的眼镜呢？", "Kính của tôi đâu?"]], "眼睛 yǎnjing là con mắt, 眼镜 yǎnjìng là cái kính.")],
        song: { zh: "上下左右", vi: "Vè trên dưới trái phải", image: img("song-updown"), act: "Vừa đọc vừa chỉ tay và quay đầu theo hướng.", note: "Đọc đến hướng nào thì chỉ tay hướng đó, đọc 向…看 thì quay đầu nhìn.",
          lines: [["上，下，左，右，上，下，左，右，", "Trên, dưới, trái, phải, trên, dưới, trái, phải,", "Chỉ tay"], ["在上边，在下边，在左边，在右边，", "ở bên trên, ở bên dưới, ở bên trái, ở bên phải,", "Chỉ tay"], ["向上看，向下看，向左看，向右看。", "nhìn lên trên, nhìn xuống dưới, nhìn sang trái, nhìn sang phải.", "Quay đầu"]] },
        story: { zh: "找东西", vi: "Tìm đồ", note: "Đọc truyện rồi đóng vai. Kính của bố ở đâu nhỉ?",
          pics: [
            { image: img("story-1"), vi: "Tìm bút chì", lines: [["didi", "妈妈，我的铅笔呢？", "Mẹ ơi, bút chì của con đâu?"], ["mama", "在书包里。", "Ở trong cặp."]] }, { image: img("story-2"), vi: "Tìm cặp sách", lines: [["didi", "我的书包呢？", "Cặp của con đâu ạ?"], ["mama", "在椅子上。", "Ở trên ghế."]] },
            { image: img("story-3"), vi: "Tìm ví tiền", lines: [["baba", "我的钱包呢？", "Ví của anh đâu?"], ["mama", "在房间里。", "Ở trong phòng."]] }, { image: img("story-4"), vi: "Tìm kính", lines: [["baba", "我的眼镜呢？", "Kính của anh đâu?"], ["mama", "在你的鼻子上。", "Ở trên mũi anh."]] },
          ] },
      },
      {
        id: "5", time: "练一练", zh: "猫在桌子上", tone: "māo zài zhuō zi shang", title: "Làm bài trong sách", say: "猫在桌子上。", place: "Dọn phòng xong, ngồi vào bàn làm bài kiểm tra trong sách.", image: img("scene-5"), book: "Sách trang 17", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi chọn hình A, B, C hay D. Câu 5 đến 8: đọc rồi nhìn hình, đúng hay sai?", bank: [["A", img("test-a"), null, "ống đựng nhiều bút chì"], ["B", img("test-b"), null, "cái hộp rỗng"], ["C", img("test-c"), null, "cặp sách"], ["D", img("test-d"), null, "bạn trai nhìn con mèo trên bàn"]],
          items: [
            { kind: "pick", listen: true, lines: [["", "这里面没有苹果。"]], a: "B", vi: "Trong này không có táo.", why: "Hộp rỗng, không có gì." }, { kind: "pick", listen: true, lines: [["", "我的书在书包里。"]], a: "C", vi: "Sách của tớ ở trong cặp.", why: "书包 là cặp sách." },
            { kind: "pick", listen: true, lines: [["", "我弟弟有很多铅笔。"]], a: "A", vi: "Em trai tớ có rất nhiều bút chì.", why: "Ống đầy bút chì." }, { kind: "pick", listen: true, lines: [["", "猫在桌子上。"]], a: "D", vi: "Con mèo ở trên bàn.", why: "Con mèo ngồi trên bàn." },
            { kind: "tf", read: true, lines: [["", "看电视"]], image: img("test-5"), a: "Sai", vi: "Xem tivi", why: "Trong hình là đang đọc sách." }, { kind: "tf", read: true, lines: [["", "桌子和椅子"]], image: img("test-6"), a: "Đúng", vi: "Bàn và ghế", why: "Hình có bàn và ghế." },
            { kind: "tf", read: true, lines: [["", "在上边"]], image: img("test-7"), a: "Sai", vi: "Ở bên trên", why: "Ngón tay chỉ xuống dưới." }, { kind: "tf", read: true, lines: [["", "在里面"]], image: img("test-8"), a: "Đúng", vi: "Ở bên trong", why: "Bạn gái ngồi trong thùng." },
          ] },
        tricky: [["q", "qiān", "Bật hơi mạnh, đọc như “chiên” có luồng hơi, giọng cao và bằng.", "铅"], ["zh", "zhuō", "Uốn lưỡi, đọc “trua”, giọng cao và bằng.", "桌"], ["ch", "chuáng", "Uốn lưỡi và bật hơi, giọng đi lên.", "床"], ["sh", "shū", "Uốn lưỡi, đọc “su”, giọng cao và bằng.", "书"]],
      },
    ],
    walk: { intro: "Sáu ngăn tủ đang trống. Nói đúng câu thì cất được một món vào ngăn.", got: "Cất gọn một món!", all: "Đủ sáu ngăn, phòng gọn gàng rồi!", some: "Cất được {n} món rồi. Đi lại một vòng để cất đủ sáu món nhé.",
      stops: [
        { time: "1", vi: "Không thấy bút chì của mình. Hỏi mẹ.", a: "妈妈，我的铅笔呢？", o: ["妈妈，我的书包呢？", "妈妈，你的铅笔呢？"] }, { time: "2", vi: "Bút chì ở trong cặp.", a: "铅笔在书包里。", o: ["铅笔在书包上。", "书包在铅笔里。"] }, { time: "3", vi: "Cặp ở trên bàn.", a: "书包在桌子上。", o: ["书包在上桌子。", "桌子在书包上。"] },
        { time: "4", vi: "Bạn hỏi tivi ở đâu. Phòng không có tivi.", a: "房间里没有电视。", o: ["房间里有电视。", "房间里不有电视。"] }, { time: "5", vi: "Kể trong phòng có gì.", a: "房间里有床和椅子。", o: ["床和椅子里有房间。", "房间在床里。"] }, { time: "6", vi: "Kính ở trên mũi bố!", a: "眼镜在鼻子上。", o: ["鼻子在眼镜上。", "眼镜在书包里。"] },
      ] },
    cando: [["Hỏi món đồ đâu rồi", "你的铅笔呢？"], ["Nói đồ ở trên bàn", "在桌子上。"], ["Nói đồ ở trong cặp", "在书包里。"], ["Kể phòng có gì, không có gì", "房间里没有电视。"], ["Nói trên, dưới, trái, phải", "上，下，左，右"]],
    questions: [
      mc("1", "Bút chì của chị ở đâu?", "在书包里", ["在桌子上", "在椅子上"], "姐姐 nói: 在我的书包里。"), mc("1", "Cặp của chị ở đâu?", "在桌子上", ["在房间里", "在床上"]), or("1", "Xếp câu: Cặp của tớ ở trên bàn.", ["我的", "书包", "在", "桌子", "上。"]), li("1", "铅笔", "铅笔", ["书包", "桌子"]), tn("1", "上", "shàng", ["shāng", "shǎng"]),
      mc("2", "Trong phòng của bảy chú lùn không có gì?", "电视", ["小床", "小椅子"], "房间里面没有电视。"), or("2", "Xếp câu: Trong phòng không có tivi.", ["房间", "里", "没有", "电视。"]), li("2", "椅子", "椅子", ["桌子", "鼻子"]), tn("2", "床", "chuáng", ["chuāng", "chuàng"]), tf("2", "“Không có” là 不有。", "Sai", "Nói 没有."),
      mc("3", "“Quyển sách ở trên giường” là câu nào?", "书在床上。", ["床在书上。", "书在上床。"]), mc("3", "你的书包___？", "呢", ["吗", "里"]), li("3", "在椅子上", "在椅子上", ["在桌子上", "在床上"]), or("3", "Xếp câu: Con mèo ở trên tivi.", ["猫", "在", "电视", "上。"]), tn("3", "在", "zài", ["zāi", "zǎi"]),
      mc("4", "Kính của bố ở đâu?", "在鼻子上", ["在书包里", "在桌子上"], "妈妈 nói: 在你的鼻子上。"), mc("4", "Ví của bố ở đâu?", "在房间里", ["在椅子上", "在书包里"]), li("4", "左边", "左边", ["右边", "上边"]), tn("4", "右", "yòu", ["yōu", "yóu"]), tf("4", "向下看 là nhìn lên trên.", "Sai", "向下看 là nhìn xuống dưới."),
      mc("5", "这里面___苹果。 (hộp rỗng)", "没有", ["有", "在"], "Hộp rỗng thì 没有."), mc("5", "“Rất nhiều bút chì” là gì?", "很多铅笔", ["小铅笔", "我的铅笔"]), li("5", "看电视", "看电视", ["看书", "看猫"]), tf("5", "在里面 là ở bên trong.", "Đúng"),
    ],
    hide: { things: [["铅笔", "Bút chì", "w-qianbi"], ["书", "Quyển sách", "p-book"], ["苹果", "Quả táo", "p-apple"], ["猫", "Con mèo", "p-cat"]], places: [["桌子上", "trên bàn", "w-zhuozi"], ["椅子上", "trên ghế", "w-yizi"], ["床上", "trên giường", "w-chuang"], ["书包里", "trong cặp", "w-shubao"]] },
    points: [["向上看", "nhìn lên trên", "↑"], ["向左看", "nhìn sang trái", "←"], ["向右看", "nhìn sang phải", "→"], ["向下看", "nhìn xuống dưới", "↓"]],
    extraSay: [...["铅笔", "书", "苹果", "猫"].flatMap((a) => [`${a}呢？`, ...["桌子上", "椅子上", "床上", "书包里"].flatMap((b) => [`${a}在${b}！`, `${a}不在${b}。`])]), "向上看", "向下看", "向左看", "向右看"],
  };
})();
