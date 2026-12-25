/* YCT 2 (YCT标准教程 2), Lesson 4: 书包里有两本书。 All content of the review page and the presentation. Source: book pages 18–22,
   test scripts and answers at the back of the book. For children of about 6 to 10. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct2-lesson4-colours", course: "YCT 2", lesson: "Bài 4", kit: "yct", digits: true,
      title: "书包里有两本书。", titlePy: "shūbāo li yǒu liǎng běn shū", titleVi: "Trong cặp có hai quyển sách.", hero: "书包里有两本书。", heroPy: "shū bāo li yǒu liǎng běn shū",
      line: "Đàn vịt con muốn sang đường. Chạm vào đèn để xem khi nào được đi nhé!",
      about: "Nói màu sắc với 是…色的, hỏi 什么颜色, đếm với 只 và 本, dùng 两 thay cho 二, nói tên con vật với 名字叫. Trang làm theo một ngã tư: đèn xanh đèn đỏ cho đàn vịt con, tô màu bốn con vật, trò 红灯绿灯黄灯 và phòng đồ thất lạc.",
      theme: "#1e1f24", navLabel: "Vạch sang đường", startLabel: "Sang đường thôi", home: "../../index.html",
    },
    design: { concept: "a street corner: traffic lights, a zebra crossing and a family of ducklings waiting to cross", navigation: "the white stripes of a zebra crossing", signature: "a big traffic light that lets the ducklings walk, hurry or wait", fonts: ["Lalezar", "LXGW WenKai GB", "Andika"], palette: ["#1e1f24", "#fff7df", "#d92d20", "#ffc400", "#12823b"] },
    hero: { image: img("hero"), focus: "50% 40%" },
    lexicon: {
      /* earlier lessons */ "谢谢": "xiè xie", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "王": "Wáng", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "马": "mǎ", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "是": "shì", "很": "hěn", "一": "yī", "妈妈": "mā ma", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "有": "yǒu", "个": "gè", "二": "èr", "书": "shū", "三": "sān", "六": "liù", "喜欢": "xǐ huan", "哪儿": "nǎ r", "明": "míng", "在": "zài", "那": "nà", "玩": "wán", "苹果": "píng guǒ", "女": "nǚ", "男": "nán", "这个": "zhè ge", "果": "guǒ", "朋友": "péng you", "我们": "wǒ men", "和": "hé", "爸爸": "bà ba", "呢": "ne", "里": "li", "后": "hòu", "医生": "yī shēng", "读": "dú", "友": "yǒu", "朋": "péng", "医": "yī", "弟弟": "dì di", "对": "duì", "说": "shuō", "要": "yào", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "雪": "xuě", "可": "kě", "以": "yǐ", "月": "yuè", "字": "zì", "她们": "tā men", "一本": "yì běn", "同学们": "tóng xué men", "好玩儿": "hǎo wán r", "对不起": "duì bu qǐ", "名": "míng", "谁": "shéi", "哥哥": "gē ge", "说一说": "shuō yi shuō", "猫": "māo", "小猫": "xiǎo māo", "椅子": "yǐ zi", "狗": "gǒu", "小狗": "xiǎo gǒu", "是谁": "shì shéi", "教": "jiào", "起": "qǐ", "书包": "shū bāo", "面": "miàn", "爸": "bà", "路": "lù", "笔": "bǐ", "支": "zhī", "色": "sè", "条": "tiáo", "爷爷": "yé ye", "鱼": "yú", "儿": "ér", "红": "hóng", "绿": "lǜ", "乐": "lè", "漂": "piào", "孩": "hái", "黑": "hēi", "包": "bāo", "长": "cháng", "张": "zhāng", "小鸟": "xiǎo niǎo", "颜": "yán", "真好": "zhēn hǎo", "子": "zi", "什": "shén", "么": "me", "我的": "wǒ de", "你的": "nǐ de", "姐": "jiě", "练": "liàn", "准": "zhǔn", "星": "xīng", "现": "xiàn", "苹": "píng", "喜": "xǐ", "欢": "huān", "亮": "liàng", "蓝": "lán", "马路": "mǎ lù", "熊猫": "xióng māo", "熊": "xióng", "眼": "yǎn", "睛": "jīng", "两只": "liǎng zhī", "灯": "dēng", "红绿灯": "hóng lǜ dēng", "只是": "zhǐ shì", "程": "chéng", "物": "wù", "个人": "gè rén", "有什么": "yǒu shén me", "象": "xiàng", "强": "qiáng", "公": "gōng", "练一练": "liàn yi liàn", "标准": "biāo zhǔn", "面条": "miàn tiáo", "在这儿": "zài zhè r", "芳": "fāng", "失": "shī", "丽": "lì", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "伟强": "Wěi qiáng", "伟": "wěi", "乌": "wū", "龟": "guī", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "弟": "dì", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "鸭": "yā", "白雪公主": "bái xuě gōng zhǔ",
      "红色": "hóng sè", "黄": "huáng", "铅笔": "qiān bǐ", "铅": "qiān", "黄色": "huáng sè", "绿色": "lǜ sè", "蓝色": "lán sè", "黑色": "hēi sè", "白色": "bái sè", "红色的": "hóng sè de", "黄色的": "huáng sè de", "绿色的": "lǜ sè de", "颜色": "yán sè", "什么颜色": "shén me yán sè", "两本书": "liǎng běn shū", "两本": "liǎng běn", "两个": "liǎng gè", "两": "liǎng", "本": "běn", "一只": "yì zhī", "只": "zhī", "一只猫": "yì zhī māo", "名字": "míng zi", "叫": "jiào", "豆豆": "dòu dou", "漂亮": "piào liang", "眼睛": "yǎn jing", "书包里": "shū bāo li", "这儿": "zhè r", "红灯": "hóng dēng", "绿灯": "lǜ dēng", "黄灯": "huáng dēng", "过马路": "guò mǎ lù", "过": "guò", "可以": "kě yǐ", "不可以": "bù kě yǐ", "小鸭子": "xiǎo yā zi", "鸭子": "yā zi", "鸟": "niǎo", "真好玩儿": "zhēn hǎo wánr", "真": "zhēn", "快": "kuài", "慢": "màn", "停": "tíng", "一二一": "yī èr yī", "老爷爷": "lǎo yé ye", "失物招领": "shī wù zhāo lǐng", "涂颜色": "tú yán sè", "摸颜色": "mō yán sè", "那个": "nà ge", "哪个": "nǎ ge", "谁的": "shéi de", "现在": "xiàn zài", "吧": "ba",
    },
    cast: { ...{
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
    }, guan: { zh: "老爷爷", vi: "Ông trực phòng", voice: "zh-CN-YunjianNeural", image: img("face-guan") }, ya: { zh: "小鸭子", vi: "vịt con", voice: "zh-CN-XiaoyiNeural" }, yama: { zh: "鸭妈妈", vi: "vịt mẹ", voice: "zh-CN-XiaoxiaoNeural" } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "一只是绿色的", tone: "yì zhī shì lǜ sè de", title: "Đôi mắt của Đậu Đậu", say: "一只是绿色的，一只是黄色的。", place: "Nguyệt Nguyệt khoe con mèo của mình. Nhìn kỹ đôi mắt nó nhé!", image: img("scene-1"), book: "Sách trang 18 và 19", letter: "Đọc bài Nguyệt Nguyệt viết. Chạm vào từng câu để nghe.",
        dialogue: [["yueyue", "我有一只猫，名字叫豆豆。", "Tớ có một con mèo, tên là Đậu Đậu."], ["yueyue", "豆豆的眼睛很漂亮，一只是绿色的，一只是黄色的。", "Mắt của Đậu Đậu rất đẹp, một mắt màu xanh lá, một mắt màu vàng."], ["yueyue", "豆豆很喜欢吃鱼。", "Đậu Đậu rất thích ăn cá."]],
        words: [
          w("红色", "hóngsè", "danh từ", "màu đỏ", "red", "hồng sắc", "w-hong", [["红色的苹果", "quả táo màu đỏ"]]),
          w("黄色", "huángsè", "danh từ", "màu vàng", "yellow", "hoàng sắc", "w-huang", [["黄色的铅笔", "bút chì màu vàng"]]),
          w("绿色", "lǜsè", "danh từ", "màu xanh lá", "green", "lục sắc", "w-lv", [["绿色的眼睛", "đôi mắt màu xanh lá"]], "ü tròn môi như huýt sáo."),
          w("只", "zhī", "lượng từ", "con, chiếc", "(for animals)", "chích", "w-zhi", [["一只猫", "một con mèo"], ["一只眼睛", "một con mắt"]], "Dùng để đếm con vật, mắt, tay, chân."),
          w("名字", "míngzi", "danh từ", "tên", "name", "danh tự", "w-mingzi", [["名字叫豆豆", "tên là Đậu Đậu"]], "Tiếng 字 đọc nhẹ."),
          w("漂亮", "piàoliang", "tính từ", "đẹp, xinh", "beautiful", "phiêu lượng", "w-piaoliang", [["很漂亮", "rất đẹp"]], "Tiếng 亮 đọc nhẹ."),
        ],
        grammar: [
          { title: "是 + màu + 的: có màu gì", formula: ["一只", "是", "绿色", "的"], image: img("w-lv"), vi: "Nói màu của một thứ thì đặt màu giữa 是 và 的.",
            arrows: [{ from: "我的书包是红色。", to: "我的书包是红色的。", why: "Nhớ 的 ở cuối.", fix: true }, { from: "书包是红色的。", to: "书包是什么颜色的？", why: "Thay màu bằng 什么颜色 là thành câu hỏi." }],
            ex: [["豆豆的眼睛是什么颜色的？", "Mắt của Đậu Đậu màu gì?"]], build: [["一只", "một mắt"], ["是", "là"], ["绿色", "màu xanh lá"], ["的。", "(màu)"]], buildVi: "Một mắt màu xanh lá." },
        ],
        game: { zh: "摸颜色", vi: "Trò chơi chạm màu", image: img("game-touch"), how: ["Dán các thẻ màu quanh lớp.", "Thầy cô hoặc một bạn hô tên một màu.", "Cả lớp chạy đến chạm thẻ màu đó. Ai chạm trước được hô tiếp."], say: [["红色！", "Màu đỏ!"], ["黄色！", "Màu vàng!"], ["绿色！", "Màu xanh lá!"]] },
        strokes: ["只", "色"],
      },
      {
        id: "2", time: "读一读 2", zh: "书包里有什么", tone: "shū bāo li yǒu shén me", title: "Phòng đồ thất lạc", say: "书包里有什么？", place: "Minh Minh để quên cặp. Ông trực phòng hỏi vài câu trước khi trả.", image: img("scene-2"), book: "Sách trang 18 và 19",
        dialogue: [["guan", "你的书包是什么颜色的？", "Cặp của cháu màu gì?"], ["mingming", "红色的。", "Màu đỏ ạ."], ["guan", "书包里有什么？", "Trong cặp có gì?"], ["mingming", "有两本书。", "Có hai quyển sách ạ."]],
        words: [
          w("颜色", "yánsè", "danh từ", "màu sắc", "colour", "nhan sắc", "w-yanse", [["书包是什么颜色的？", "Cặp màu gì?"]]),
          w("两", "liǎng", "số từ", "hai (khi đếm đồ vật)", "two", "lưỡng", "w-liang", [["两个苹果", "hai quả táo"]], "Đếm 一, 二, 三 thì dùng 二. Đếm đồ vật thì dùng 两."),
          w("本", "běn", "lượng từ", "quyển, cuốn", "(for books)", "bản", "w-ben", [["两本书", "hai quyển sách"]]),
        ],
        grammar: [
          { title: "Số + 只 / 本 / 个 + đồ vật", formula: ["两", "本", "书"], image: img("w-ben"), vi: "Giống tiếng Việt: hai quyển sách, hai con mèo. Chỉ nhớ “hai” là 两.",
            arrows: [{ from: "二本书", to: "两本书", why: "Hai đồ vật thì dùng 两.", fix: true }, { from: "两本书", to: "两只猫", why: "Sách dùng 本, mèo dùng 只." }, { from: "两只猫", to: "两个苹果", why: "Táo dùng 个." }],
            ex: [["书包里有两本书。", "Trong cặp có hai quyển sách."]], build: [["书包里", "trong cặp"], ["有", "có"], ["两本", "hai quyển"], ["书。", "sách"]], buildVi: "Trong cặp có hai quyển sách." },
        ],
        pairTitle: "Hai bạn một cặp: hỏi về cặp sách của nhau", pair: [["你的书包是什么颜色的？", "Cặp của bạn màu gì?"], ["红色的。", "Màu đỏ."], ["书包里有什么？", "Trong cặp có gì?"], ["有两本书和三支铅笔。", "Có hai quyển sách và ba cây bút chì."]],
        strokes: ["两", "本"],
      },
      {
        id: "3", time: "说一说", zh: "什么颜色的", tone: "shén me yán sè de", title: "Tô màu con vật", say: "你的猫是什么颜色的？", place: "Bốn con vật chưa có màu. Tô theo ý mình rồi hỏi bạn.", image: img("scene-3"), book: "Sách trang 20", words: [w("蓝色", "lánsè", "danh từ", "màu xanh dương", "blue", "lam sắc", "w-lan", [["蓝色的鱼", "con cá màu xanh dương"]])], grammar: [], strokes: ["红"],
        pairTitle: "Hai bạn một cặp: con của bạn màu gì?", pair: [["你的小鸟是什么颜色的？", "Con chim của bạn màu gì?"], ["我的小鸟是黄色的。", "Con chim của tớ màu vàng."], ["你的鱼是什么颜色的？", "Con cá của bạn màu gì?"], ["我的鱼是蓝色的。", "Con cá của tớ màu xanh dương."]],
        game: { zh: "谁的？", vi: "Trò chơi của ai?", image: img("game-whose"), how: ["Mỗi bạn bỏ một món đồ của mình vào giỏ.", "Một bạn nhắm mắt lấy ra một món, giơ lên.", "Cả lớp đoán xem món đó của ai. Đoán đúng thì được lấy món tiếp theo."], say: [["这个铅笔是谁的？", "Cây bút chì này của ai?"], ["这个铅笔是月月的。", "Cây bút chì này của Nguyệt Nguyệt."]] },
      },
      {
        id: "4", time: "玩一玩", zh: "过马路", tone: "guò mǎ lù", title: "Truyện vịt con sang đường", say: "现在可以过马路吗？", place: "Vịt mẹ dắt đàn con ra ngã tư. Đèn đổi màu liên tục!", image: img("scene-4"), book: "Sách trang 21", grammar: [], strokes: ["可", "过"],
        words: [w("绿灯", "lǜdēng", "danh từ", "đèn xanh", "green light", "lục đăng", "w-lvdeng", [["现在是绿灯，可以过。", "Bây giờ đèn xanh, được qua."]]), w("过马路", "guò mǎlù", "cụm từ", "sang đường", "cross the road", "quá mã lộ", "w-guomalu", [["现在可以过马路吗？", "Bây giờ sang đường được chưa?"]])],
        story: { zh: "过马路", vi: "Sang đường", note: "Đọc truyện rồi đóng vai. Bốn bạn làm đàn vịt, một bạn làm đèn giao thông.",
          pics: [
            { image: img("story-1"), vi: "Đàn vịt đi đều bước", lines: [["ya", "一二一，一二一。", "Một hai một, một hai một."]] }, { image: img("story-2"), vi: "Đèn xanh", lines: [["ya", "妈妈，现在可以过马路吗？", "Mẹ ơi, bây giờ sang đường được chưa?"], ["yama", "现在是绿灯，可以过。", "Bây giờ là đèn xanh, qua được."]] },
            { image: img("story-3"), vi: "Đèn vàng", lines: [["ya", "现在可以过马路吗？", "Bây giờ sang đường được không?"], ["yama", "现在是黄灯，快！快！", "Bây giờ là đèn vàng, nhanh lên! Nhanh lên!"]] }, { image: img("story-4"), vi: "Đèn đỏ", lines: [["ya", "现在可以过马路吗？", "Bây giờ sang đường được không?"], ["yama", "现在是红灯，不可以过。", "Bây giờ là đèn đỏ, không được qua."]] },
          ] },
        game: { zh: "红灯绿灯黄灯", vi: "Trò chơi đèn đỏ, đèn xanh, đèn vàng", image: img("game-light"), how: ["Cả lớp đứng một hàng ở cuối lớp, một bạn làm đèn đứng ở đầu lớp.", "Hô đèn xanh thì đi chậm. Hô đèn vàng thì đi nhanh.", "Hô đèn đỏ thì đứng im. Ai còn nhúc nhích phải quay về vạch đầu."], say: [["绿灯！", "Đèn xanh!"], ["黄灯！", "Đèn vàng!"], ["红灯！", "Đèn đỏ!"]] },
      },
      {
        id: "5", time: "练一练", zh: "你要什么颜色的", tone: "nǐ yào shén me yán sè de", title: "Làm bài trong sách", say: "你要什么颜色的？", place: "Sang đường an toàn rồi. Ngồi xuống ghế công viên làm bài nhé.", image: img("scene-5"), book: "Sách trang 22", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe hai bạn nói rồi chọn hình. Câu 5 đến 8: chọn từ A, B, C hay D cho chỗ trống.", bank: [["A", null, "黄", "vàng"], ["B", null, "两", "hai"], ["C", null, "漂亮", "đẹp"], ["D", null, "名字", "tên"]],
          items: [
            { kind: "abc", lines: [["a", "你有绿色的铅笔吗？"], ["b", "有，这儿有。"]], pics: [img("test-1a"), img("test-1b"), img("test-1c")], a: "C", vi: "Bạn có bút chì màu xanh lá không? Có, ở đây có.", why: "绿色 là màu xanh lá." }, { kind: "abc", lines: [["a", "你喜欢哪个椅子？"], ["b", "我喜欢红色的那个。"]], pics: [img("test-2a"), img("test-2b"), img("test-2c")], a: "B", vi: "Bạn thích cái ghế nào? Tớ thích cái màu đỏ kia.", why: "Ghế B màu đỏ." },
            { kind: "abc", lines: [["a", "我的铅笔在这儿。"], ["b", "有绿色的吗？"]], pics: [img("test-3a"), img("test-3b"), img("test-3c")], a: "A", vi: "Bút chì của tớ ở đây. Có cây màu xanh lá không?", why: "Hai bạn đang nói về bút chì." }, { kind: "abc", lines: [["a", "你要什么颜色的？"], ["b", "我要黄色的那个。"]], pics: [img("test-4a"), img("test-4b"), img("test-4c")], a: "C", vi: "Bạn muốn cái màu gì? Tớ muốn cái màu vàng kia.", why: "Cái xẻng C màu vàng." },
            { kind: "pick", lines: [["a", "我有___只鸟，喜欢吗？"], ["b", "喜欢，真好玩儿。"]], a: "B", vi: "Tớ có hai con chim, bạn thích không? Thích, vui thật.", why: "Trước 只 là một con số." }, { kind: "pick", lines: [["a", "那个人叫什么___？"], ["b", "对不起，你说谁？"]], a: "D", vi: "Người kia tên là gì? Xin lỗi, bạn nói ai cơ?", why: "叫什么名字: tên là gì." },
            { kind: "pick", lines: [["a", "你的小猫是什么颜色的？"], ["b", "我的小猫是___色的。"]], a: "A", vi: "Mèo con của bạn màu gì? Mèo con của tớ màu vàng.", why: "黄色 là màu vàng." }, { kind: "pick", lines: [["a", "你的眼睛真___。"], ["b", "是吗？谢谢你！"]], a: "C", vi: "Mắt bạn đẹp thật. Thế à? Cảm ơn bạn!", why: "Được khen thì nói cảm ơn." },
          ] },
        tricky: [["ü", "lǜ", "Tròn môi như huýt sáo rồi đọc “luy”, giọng rơi.", "绿"], ["h", "hóng", "Như “khúng” nhẹ hơi, giọng đi lên.", "红"], ["zh", "zhī", "Uốn lưỡi, đọc “trư”, giọng cao và bằng.", "只"], ["l", "liǎng", "Giọng xuống rồi lên.", "两"]],
      },
    ],
    walk: { intro: "Dắt sáu chú vịt con sang đường. Nói đúng một câu thì một chú qua được.", got: "Một chú vịt qua đường!", all: "Cả sáu chú vịt đã sang đường an toàn!", some: "Có {n} chú vịt qua rồi. Đi lại một lượt để dắt đủ sáu chú nhé.",
      stops: [
        { time: "1", vi: "Đèn xanh. Nói với vịt con.", a: "现在是绿灯，可以过。", o: ["现在是红灯，不可以过。", "现在是黄灯，快！快！"] }, { time: "2", vi: "Đèn đỏ rồi!", a: "现在是红灯，不可以过。", o: ["现在是绿灯，可以过。", "一二一，一二一。"] }, { time: "3", vi: "Hỏi cặp của bạn màu gì.", a: "你的书包是什么颜色的？", o: ["你的书包在哪儿？", "你的书包呢？"] },
        { time: "4", vi: "Cặp mình màu đỏ.", a: "我的书包是红色的。", o: ["我的书包是绿色的。", "我是红色的书包。"] }, { time: "5", vi: "Trong cặp có hai quyển sách.", a: "书包里有两本书。", o: ["书包里有二本书。", "书包里有两只书。"] }, { time: "6", vi: "Giới thiệu con mèo của mình.", a: "我有一只猫，名字叫豆豆。", o: ["我有一本猫，名字叫豆豆。", "我是一只猫。"] },
      ] },
    cando: [["Nói màu của đồ vật", "我的书包是红色的。"], ["Hỏi màu gì", "是什么颜色的？"], ["Đếm con vật và sách", "一只猫，两本书"], ["Nói tên con vật nuôi", "名字叫豆豆。"], ["Hỏi sang đường được chưa", "可以过马路吗？"]],
    questions: [
      mc("1", "Mắt của Đậu Đậu màu gì?", "一只绿色，一只黄色", ["两只绿色", "一只红色，一只黄色"]), mc("1", "Đậu Đậu thích ăn gì?", "鱼", ["苹果", "面条"], "豆豆很喜欢吃鱼。"), or("1", "Xếp câu: Một mắt màu xanh lá.", ["一只", "是", "绿色", "的。"]), li("1", "黄色", "黄色", ["红色", "绿色"]), tn("1", "绿", "lǜ", ["lǖ", "lǘ"]),
      mc("2", "Cặp của Minh Minh màu gì?", "红色的", ["绿色的", "黄色的"]), mc("2", "“Hai quyển sách” là gì?", "两本书", ["二本书", "两只书"], "Hai đồ vật dùng 两, sách dùng 本."), or("2", "Xếp câu: Trong cặp có hai quyển sách.", ["书包里", "有", "两本", "书。"]), li("2", "颜色", "颜色", ["眼睛", "红色"]), tn("2", "本", "běn", ["bēn", "bèn"]),
      mc("3", "我的小鸟是蓝色___。", "的", ["吗", "呢"]), mc("3", "Hỏi: Con cá của bạn màu gì?", "你的鱼是什么颜色的？", ["你的鱼呢？", "你的鱼叫什么名字？"]), li("3", "漂亮", "漂亮", ["两本", "名字"]), tn("3", "红", "hóng", ["hōng", "hòng"]), tf("3", "Đếm con mèo thì dùng 本。", "Sai", "Mèo dùng 只: 一只猫。"),
      mc("4", "Đèn vàng, vịt mẹ nói gì?", "快！快！", ["可以过。", "不可以过。"]), mc("4", "Đèn nào thì không được qua?", "红灯", ["绿灯", "黄灯"]), or("4", "Xếp câu: Bây giờ sang đường được chưa?", ["现在", "可以", "过马路", "吗？"]), li("4", "绿灯", "绿灯", ["红灯", "黄灯"]), tf("4", "现在是绿灯，可以过。 Đèn xanh, được qua.", "Đúng"),
      mc("5", "你叫什么___？", "名字", ["颜色", "漂亮"]), mc("5", "我有___只鸟。", "两", ["二", "本"], "Đếm con vật thì dùng 两."), li("5", "红色的那个", "红色的那个", ["黄色的那个", "绿色的那个"]), tf("5", "你的眼睛真漂亮！ là một lời khen.", "Đúng"),
    ],
    light: [["红灯", "现在是红灯，不可以过。", "Đèn đỏ, không được qua.", "red"], ["黄灯", "现在是黄灯，快！快！", "Đèn vàng, nhanh lên!", "yellow"], ["绿灯", "现在是绿灯，可以过。", "Đèn xanh, qua được.", "green"]],
    /* the animals of book page 20: picture of a white animal on a clear ground, coloured by a CSS filter, which leaves the clear ground alone */
    paint: { animals: [["小鸟", "con chim", "p-bird"], ["小狗", "con chó", "p-dog"], ["猫", "con mèo", "p-cat"], ["鱼", "con cá", "p-fish"]], colours: [["红色", "màu đỏ", "#e2402f", "brightness(0.3) sepia(1) saturate(8) hue-rotate(-30deg) brightness(1)"], ["黄色", "màu vàng", "#ffc400", "brightness(0.45) sepia(1) saturate(8) hue-rotate(12deg) brightness(1.4)"], ["绿色", "màu xanh lá", "#1f9d4d", "brightness(0.5) sepia(1) saturate(3) hue-rotate(90deg) brightness(0.8)"], ["蓝色", "màu xanh dương", "#2f7de0", "brightness(0.3) sepia(1) saturate(6) hue-rotate(-180deg) brightness(1.2)"]] },
    extraSay: [...["小鸟", "小狗", "猫", "鱼"].flatMap((a) => [`你的${a}是什么颜色的？`, ...["红色", "黄色", "绿色", "蓝色"].map((c) => `我的${a}是${c}的。`)]), "现在可以过马路吗？", "红灯", "绿灯", "黄灯", "现在是红灯，不可以过。", "现在是黄灯，快！快！", "现在是绿灯，可以过。"],
  };
})();
