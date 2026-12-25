/* YCT 2 (YCT标准教程 2), Lesson 7: 今天比昨天热。 All content of the review page and the presentation. Source: book pages 33–37,
   test scripts and answers at the back of the book. For children of about 6 to 10. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct2-lesson7-weather", course: "YCT 2", lesson: "Bài 7", kit: "yct", digits: true,
      title: "今天比昨天热。", titlePy: "jīntiān bǐ zuótiān rè", titleVi: "Hôm nay nóng hơn hôm qua.", hero: "今天比昨天热。", heroPy: "jīn tiān bǐ zuó tiān rè",
      line: "Bắc Kinh và New York, nơi nào nóng hơn? Kéo hai chiếc nhiệt kế để so sánh.",
      about: "Hỏi thời tiết với 怎么样, so sánh với 比, nói ý kiến với 觉得, dùng 不冷也不热 và 好喝. Trang làm theo một cuộc gọi giữa hai thành phố: hai nhiệt kế kéo được, năm bức tranh thời tiết, bảng nhiệt độ ba ngày, bài hát 天气怎么样 và truyện 比一比.",
      theme: "#1b5f9e", navLabel: "Bản tin thời tiết", startLabel: "Gọi điện thôi", home: "../../index.html",
    },
    design: { concept: "a phone call between two cities; the page is split into a cold blue half and a warm orange half", navigation: "a weather forecast strip, one small sky for each part", signature: "two thermometers to drag, one for Beijing and one for New York, and the sentence with 比 follows", fonts: ["Varela Round", "LXGW WenKai GB", "Andika"], palette: ["#1b5f9e", "#0d2f52", "#eaf4fd", "#ffb03a", "#e0602b"] },
    hero: { image: img("hero"), focus: "50% 40%" },
    lexicon: {
      /* earlier lessons */ "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "学": "xué", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "天": "tiān", "很": "hěn", "一": "yī", "几": "jǐ", "妈妈": "mā ma", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "吗": "ma", "太": "tài", "个": "gè", "两": "liǎng", "书": "shū", "三": "sān", "六": "liù", "喜欢": "xǐ huan", "今": "jīn", "去": "qù", "哪儿": "nǎ r", "怎么": "zěn me", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "在": "zài", "店": "diàn", "售货员": "shòu huò yuán", "苹果": "píng guǒ", "好看": "hǎo kàn", "水": "shuǐ", "果": "guǒ", "中": "zhōng", "他": "tā", "和": "hé", "爸爸": "bà ba", "呢": "ne", "饭": "fàn", "读": "dú", "唱": "chàng", "友": "yǒu", "朋": "péng", "弟弟": "dì di", "说": "shuō", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "觉": "jiào", "高": "gāo", "了": "le", "冷不冷": "lěng bu lěng", "喝": "hē", "可": "kě", "月": "yuè", "服务员": "fú wù yuán", "茶": "chá", "牛奶": "niú nǎi", "米饭": "mǐ fàn", "中国": "Zhōng guó", "国": "guó", "她们": "tā men", "同学们": "tóng xué men", "包子": "bāo zi", "北": "běi", "京": "jīng", "谁": "shéi", "哥哥": "gē ge", "说一说": "shuō yi shuō", "小猫": "xiǎo māo", "小狗": "xiǎo gǒu", "教": "jiào", "样": "yàng", "面": "miàn", "爸": "bà", "地": "de", "得": "de", "条": "tiáo", "鱼": "yú", "儿": "ér", "漂": "piào", "包": "bāo", "米": "mǐ", "子": "zi", "方": "fāng", "什": "shén", "么": "me", "我的": "wǒ de", "你的": "nǐ de", "你看": "nǐ kàn", "姐": "jiě", "练": "liàn", "难": "nán", "准": "zhǔn", "很好": "hěn hǎo", "星": "xīng", "几点": "jǐ diǎn", "苹": "píng", "喜": "xǐ", "欢": "huān", "昨": "zuó", "汉": "hàn", "天天": "tiān tiān", "亮": "liàng", "冰": "bīng", "天热": "tiān rè", "地方": "dì fang", "奶": "nǎi", "爸妈": "bà mā", "熊猫": "xióng māo", "爸爸妈妈": "bà ba mā ma", "牛": "niú", "难看": "nán kàn", "商": "shāng", "谁的": "shéi de", "程": "chéng", "个人": "gè rén", "不好吃": "bù hǎo chī", "练一练": "liàn yi liàn", "标准": "biāo zhǔn", "约": "yuē", "不好": "bù hǎo", "果汁": "guǒ zhī", "面条": "miàn tiáo", "看了": "kàn le", "怎么了": "zěn me le", "丽": "lì", "妹": "mèi", "唱一唱": "chàng yi chàng", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "汁": "zhī", "好吃不好吃": "hǎo chī bu hǎo chī", "太冷": "tài lěng", "太难看": "tài nán kàn",
      "冷": "lěng", "热": "rè", "北京": "běi jīng", "纽约": "niǔ yuē", "悉尼": "xī ní", "冰水": "bīng shuǐ", "热水": "rè shuǐ", "热牛奶": "rè niú nǎi", "天气": "tiān qì", "怎么样": "zěn me yàng", "比": "bǐ", "昨天": "zuó tiān", "今天": "jīn tiān", "明天": "míng tiān", "觉得": "jué de", "好喝": "hǎo hē", "好吃": "hǎo chī", "不冷": "bù lěng", "不热": "bú rè", "也": "yě", "也不热": "yě bú rè", "不漂亮": "bú piào liang", "不聪明": "bù cōng ming", "聪明": "cōng ming", "漂亮": "piào liang", "可爱": "kě ài", "爱": "ài", "朋友": "péng you", "比一比": "bǐ yi bǐ", "我们": "wǒ men", "他们": "tā men", "个子": "gè zi", "书包": "shū bāo", "面条儿": "miàn tiáor", "汉语": "hàn yǔ", "这儿": "zhè r", "两个": "liǎng gè", "一样": "yí yàng", "看天气": "kàn tiān qì", "三天的天气": "sān tiān de tiān qì", "哪个": "nǎ ge", "妹妹": "mèi mei", "商店": "shāng diàn", "去了": "qù le", "雪": "xuě", "雨": "yǔ", "两个人": "liǎng gè rén",
    },
    cast: { ...{
      mali: { zh: "玛丽", vi: "Mary", image: "../_cast/assets/img/face-yct-mali.webp", voice: "zh-CN-XiaoyiNeural" },
      david: { zh: "大卫", vi: "David", image: "../_cast/assets/img/face-yct-david.webp", voice: "zh-CN-YunxiaNeural" },
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
    }, mei: { zh: "妹妹", vi: "em út", voice: "zh-CN-XiaoyiNeural" }, ge: { zh: "哥哥和姐姐", vi: "anh và chị", voice: "zh-CN-YunxiNeural" } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "北京天气怎么样", tone: "běi jīng tiān qì zěn me yàng", title: "Cuộc gọi hai thành phố", say: "北京天气怎么样？", place: "Mary ở New York gọi cho David ở Bắc Kinh. Câu đầu tiên là hỏi thời tiết.", image: img("scene-1"), book: "Sách trang 33 và 34",
        dialogue: [["mali", "北京天气怎么样？", "Thời tiết Bắc Kinh thế nào?"], ["david", "很好，不冷也不热。纽约呢？", "Đẹp lắm, không lạnh cũng không nóng. Còn New York?"], ["mali", "纽约今天比昨天热。", "New York hôm nay nóng hơn hôm qua."]],
        words: [
          w("天气", "tiānqì", "danh từ", "thời tiết", "weather", "thiên khí", "w-tianqi", [["天气很好", "thời tiết đẹp"]]),
          w("怎么样", "zěnmeyàng", "đại từ", "thế nào", "how about", "chẩm ma dạng", "w-zenmeyang", [["天气怎么样？", "Thời tiết thế nào?"]]),
          w("冷", "lěng", "tính từ", "lạnh", "cold", "lãnh", "w-leng", [["今天很冷。", "Hôm nay rất lạnh."]]),
          w("热", "rè", "tính từ", "nóng", "hot", "nhiệt", "w-re", [["今天很热。", "Hôm nay rất nóng."]]),
          w("昨天", "zuótiān", "danh từ", "hôm qua", "yesterday", "tạc thiên", "w-zuotian", [["昨天很热。", "Hôm qua rất nóng."], ["我昨天去商店了。", "Hôm qua tớ đã đi cửa hàng."]]),
          w("比", "bǐ", "giới từ", "so với, hơn", "than", "tỷ", "w-bi", [["今天比昨天热。", "Hôm nay nóng hơn hôm qua."]]),
        ],
        grammar: [
          { title: "A 比 B + tính từ: A … hơn B", formula: ["今天", "比", "昨天", "热"], image: img("w-bi"), vi: "Tiếng Việt nói “nóng hơn hôm qua”. Tiếng Trung nói “so với hôm qua” trước, “nóng” đứng cuối.",
            arrows: [{ from: "今天热比昨天。", to: "今天比昨天热。", why: "Tính từ đứng cuối câu.", fix: true }, { from: "今天比昨天很热。", to: "今天比昨天热。", why: "Câu có 比 thì bỏ 很.", fix: true }, { from: "今天比昨天热。", to: "昨天比今天冷。", why: "Đổi chỗ hai ngày thì đổi tính từ." }],
            ex: [["纽约今天比昨天热。", "New York hôm nay nóng hơn hôm qua."]], build: [["今天", "hôm nay"], ["比", "so với"], ["昨天", "hôm qua"], ["热。", "nóng"]], buildVi: "Hôm nay nóng hơn hôm qua." },
        ],
        strokes: ["冷", "比"],
      },
      {
        id: "2", time: "读一读 2", zh: "冰水和热水", tone: "bīng shuǐ hé rè shuǐ", title: "Nước đá hay nước nóng?", say: "我觉得冰水好喝。", place: "Trời nóng thế mà bố mẹ vẫn uống nước nóng. Minh Minh không hiểu nổi!", image: img("scene-2"), book: "Sách trang 33 và 34", letter: "Đọc bài Minh Minh viết. Chạm vào từng câu để nghe.",
        dialogue: [["mingming", "我喜欢喝冰水，爸爸妈妈喜欢喝热水。", "Tớ thích uống nước đá, bố mẹ thích uống nước nóng."], ["mingming", "我觉得冰水比热水好喝，爸爸妈妈觉得热水比冰水好喝。", "Tớ thấy nước đá ngon hơn nước nóng, bố mẹ thấy nước nóng ngon hơn nước đá."], ["mingming", "他们不热吗？", "Bố mẹ không nóng sao?"]],
        words: [
          w("冰水", "bīngshuǐ", "danh từ", "nước đá", "ice water", "băng thủy", "w-bingshui", [["喝冰水", "uống nước đá"]]),
          w("觉得", "juéde", "động từ", "thấy, cảm thấy", "feel, think", "giác đắc", "w-juede", [["觉得很热", "thấy rất nóng"], ["觉得很好", "thấy rất tốt"]], "Tiếng 得 đọc nhẹ."),
          w("好喝", "hǎohē", "tính từ", "ngon (đồ uống)", "tasty (drink)", "hảo hát", "w-haohe", [["很好喝", "uống rất ngon"]], "Đồ ăn thì 好吃, đồ uống thì 好喝."),
        ],
        grammar: [
          { title: "我觉得… Tớ thấy …", formula: ["我", "觉得", "冰水", "好喝"], image: img("w-juede"), vi: "Muốn nói ý kiến của mình thì bắt đầu bằng 我觉得.",
            arrows: [{ from: "冰水好喝。", to: "我觉得冰水好喝。", why: "Thêm 我觉得: đó là ý của tớ." }, { from: "我觉得冰水好喝。", to: "我觉得冰水比热水好喝。", why: "Thêm 比 để so sánh." }],
            ex: [["爸爸觉得热水比冰水好喝。", "Bố thấy nước nóng ngon hơn nước đá."]], build: [["我觉得", "tớ thấy"], ["冰水", "nước đá"], ["比热水", "hơn nước nóng"], ["好喝。", "ngon"]], buildVi: "Tớ thấy nước đá ngon hơn nước nóng." },
        ],
        maker: { zh: "我觉得", vi: "Bạn thấy cái nào ngon hơn?", note: "Chọn hai thứ, đọc câu của mình rồi hỏi bạn có thấy thế không.",
          rows: [{ vi: "Cái ngon hơn", opts: [["苹果", "苹果", "táo", img("p-apple")], ["面条", "面条", "mì", img("p-noodles")], ["米饭", "米饭", "cơm", img("p-rice")], ["包子", "包子", "bánh bao", img("p-bun")]] }, { vi: "Hơn cái nào?", opts: [["面条", "面条", "mì", img("p-noodles")], ["苹果", "苹果", "táo", img("p-apple")], ["米饭", "米饭", "cơm", img("p-rice")], ["包子", "包子", "bánh bao", img("p-bun")]] }],
          out: ([a, b]) => (a === b ? null : [`我觉得${a}比${b}好吃。`, `Tớ thấy ${{ 苹果: "táo", 面条: "mì", 米饭: "cơm", 包子: "bánh bao" }[a]} ngon hơn ${{ 苹果: "táo", 面条: "mì", 米饭: "cơm", 包子: "bánh bao" }[b]}.`]) },
        strokes: ["冰", "水"],
      },
      {
        id: "3", time: "说一说", zh: "今天天气怎么样", tone: "jīn tiān tiān qì zěn me yàng", title: "Bản tin thời tiết", say: "今天天气怎么样？", place: "Hôm nay cả lớp làm người dẫn bản tin. Nhìn trời rồi nói 冷 hay 热!", image: img("scene-3"), book: "Sách trang 35", words: [], grammar: [], strokes: ["天", "气"],
        cards: { zh: "看天气", vi: "Năm bức tranh thời tiết", note: "Một bạn hỏi 今天天气怎么样, một bạn nhìn tranh trả lời.",
          items: [{ image: img("card-1"), q: "Mặt trời đeo kính râm.", lines: [["a", "今天天气怎么样？", "Hôm nay thời tiết thế nào?"], ["b", "今天很热。", "Hôm nay rất nóng."]] }, { image: img("card-2"), q: "Tuyết rơi trắng xóa.", lines: [["a", "今天天气怎么样？", "Hôm nay thời tiết thế nào?"], ["b", "今天很冷。", "Hôm nay rất lạnh."]] }, { image: img("card-3"), q: "Mặt trời ngủ sau đám mây.", lines: [["a", "今天天气怎么样？", "Hôm nay thời tiết thế nào?"], ["b", "今天不冷也不热。", "Hôm nay không lạnh cũng không nóng."]] },
            { image: img("card-4"), q: "Gió thổi vù vù.", lines: [["a", "今天天气怎么样？", "Hôm nay thời tiết thế nào?"], ["b", "今天比昨天冷。", "Hôm nay lạnh hơn hôm qua."]] }, { image: img("card-5"), q: "Mưa rơi tí tách.", lines: [["a", "今天天气怎么样？", "Hôm nay thời tiết thế nào?"], ["b", "今天不热。", "Hôm nay không nóng."]] }] },
      },
      {
        id: "4", time: "唱一唱", zh: "比一比", tone: "bǐ yi bǐ", title: "Bài hát và truyện so sánh", say: "你很可爱，我们爱你！", place: "Em út nhìn anh, nhìn chị rồi buồn thiu. Vì sao nhỉ?", image: img("scene-4"), book: "Sách trang 36", grammar: [], strokes: ["热"],
        words: [w("聪明", "cōngming", "tính từ", "thông minh", "clever", "thông minh", "w-congming", [["哥哥很聪明。", "Anh rất thông minh."]], "Tiếng 明 đọc nhẹ."), w("可爱", "kě'ài", "tính từ", "đáng yêu", "lovely", "khả ái", "w-keai", [["你很可爱。", "Em rất đáng yêu."]])],
        song: { zh: "天气怎么样？", vi: "Bài hát: Thời tiết thế nào?", image: img("song-cities"), act: "Hát đến 冷 thì run cầm cập, hát đến 热 thì quạt tay.", note: "Chia hai đội: một đội hỏi, một đội trả lời. Sáu tiếng cuối hát to dần.",
          lines: [["纽约天气怎么样？天气怎么样？", "Thời tiết New York thế nào? Thế nào?", "Đội hỏi"], ["纽约比北京冷，冷，冷，冷，冷，冷。", "New York lạnh hơn Bắc Kinh, lạnh, lạnh, lạnh, lạnh, lạnh.", "Run cầm cập"], ["悉尼天气怎么样？天气怎么样？", "Thời tiết Sydney thế nào? Thế nào?", "Đội hỏi"], ["悉尼比北京热，热，热，热，热，热。", "Sydney nóng hơn Bắc Kinh, nóng, nóng, nóng, nóng, nóng.", "Quạt tay"]] },
        story: { zh: "比一比", vi: "So sánh", note: "Đọc truyện rồi đóng vai. Hình cuối cả ba ôm nhau nhé!", ask: "Nói với bạn ngồi cạnh một câu khen thật lòng.",
          pics: [{ image: img("story-1"), vi: "Anh làm toán giỏi", lines: [["mei", "哥哥比我聪明。", "Anh thông minh hơn em."]] }, { image: img("story-2"), vi: "Chị soi gương", lines: [["mei", "姐姐比我漂亮。", "Chị xinh hơn em."]] }, { image: img("story-3"), vi: "Em út buồn", lines: [["mei", "我不聪明，也不漂亮。", "Em không thông minh, cũng không xinh."]] }, { image: img("story-4"), vi: "Anh chị ôm em", lines: [["ge", "你很可爱，我们爱你！", "Em rất đáng yêu, anh chị yêu em!"]] }] },
      },
      {
        id: "5", time: "练一练", zh: "谁的手大", tone: "shéi de shǒu dà", title: "Làm bài trong sách", say: "比昨天冷。", place: "Ngoài trời đang mưa, ngồi trong nhà làm bài kiểm tra trong sách.", image: img("scene-5"), book: "Sách trang 37", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi chọn hình. Câu 5 đến 8: đọc rồi chọn hình ở bảng thứ hai.", bank: [["A", img("test-a"), null, "bố cao và con"], ["B", img("test-b"), null, "bạn gái uống sữa"], ["C", img("test-c"), null, "bạn trai ăn mì"], ["D", img("test-d"), null, "bạn gái đeo cặp"]], bank2: [["A", img("test-e"), null, "bạn trai đội mũ len, lạnh"], ["B", img("test-f"), null, "hai đôi bàn tay"], ["C", img("test-g"), null, "một cô uống trà"], ["D", img("test-h"), null, "ngón tay cái giơ lên"]],
          items: [
            { kind: "pick", listen: true, lines: [["", "妹妹爱喝热牛奶。"]], a: "B", vi: "Em gái thích uống sữa nóng.", why: "Bạn gái đang uống sữa." }, { kind: "pick", listen: true, lines: [["", "爸爸的个子比我高。"]], a: "A", vi: "Bố cao hơn tớ.", why: "Hình A có bố và con." }, { kind: "pick", listen: true, lines: [["", "你看，我的书包怎么样？"]], a: "D", vi: "Bạn xem, cặp của tớ thế nào?", why: "Bạn gái đang khoe cặp." }, { kind: "pick", listen: true, lines: [["", "你觉得这儿的面条儿好吃不好吃？"]], a: "C", vi: "Bạn thấy mì ở đây ngon không?", why: "Bạn trai đang ăn mì." },
            { kind: "pick", lines: [["a", "我们两个人谁的手大？"], ["b", "你的手比我的小。"]], a: "B", vi: "Hai đứa mình tay ai to hơn? Tay cậu nhỏ hơn tay tớ.", why: "Hình B có hai đôi tay." }, { kind: "pick", lines: [["a", "今天天气怎么样？"], ["b", "比昨天冷。"]], a: "A", vi: "Hôm nay thời tiết thế nào? Lạnh hơn hôm qua.", why: "Bạn trai đội mũ len." }, { kind: "pick", lines: [["a", "这茶好喝不好喝？"], ["b", "很好喝！"]], a: "C", vi: "Trà này ngon không? Rất ngon!", why: "Cô ấy đang uống trà." }, { kind: "pick", lines: [["a", "我的汉语怎么样？"], ["b", "很好，很好！"]], a: "D", vi: "Tiếng Trung của tớ thế nào? Rất tốt, rất tốt!", why: "Giơ ngón cái là khen." },
          ] },
        tricky: [["r", "rè", "Uốn lưỡi, rung nhẹ như “r” miền Nam, giọng rơi.", "热"], ["l", "lěng", "Giọng xuống rồi lên.", "冷"], ["q", "qì", "Bật hơi mạnh, giọng rơi.", "气"], ["j", "jué", "Tròn môi, đọc “chuyế”, giọng đi lên.", "觉"]],
      },
    ],
    walk: { intro: "Bay qua sáu thành phố. Nói đúng câu thì mây tan, mặt trời ló ra.", got: "Trời nắng rồi!", all: "Cả sáu nơi đều nắng đẹp!", some: "Có {n} nơi nắng rồi. Bay thêm một vòng cho đủ sáu nơi nhé.",
      stops: [
        { time: "1", vi: "Gọi cho bạn ở Bắc Kinh, hỏi thời tiết.", a: "北京天气怎么样？", o: ["北京在哪儿？", "北京几点了？"] }, { time: "2", vi: "Trời đẹp, không lạnh cũng không nóng.", a: "很好，不冷也不热。", o: ["很冷，也很热。", "不好，太冷了。"] }, { time: "3", vi: "Hôm nay nóng hơn hôm qua.", a: "今天比昨天热。", o: ["昨天比今天热。", "今天热比昨天。"] },
        { time: "4", vi: "Mình thấy nước đá ngon hơn.", a: "我觉得冰水比热水好喝。", o: ["我觉得热水比冰水好喝。", "冰水觉得我好喝。"] }, { time: "5", vi: "Tuyết rơi! Nói về hôm nay.", a: "今天很冷。", o: ["今天很热。", "昨天很热。"] }, { time: "6", vi: "Khen em bé.", a: "你很可爱！", o: ["你很冷！", "你太难看了！"] },
      ] },
    cando: [["Hỏi thời tiết", "天气怎么样？"], ["Nói lạnh hay nóng", "不冷也不热。"], ["So sánh hai ngày", "今天比昨天热。"], ["Nói ý kiến của mình", "我觉得很好喝。"], ["Khen người khác", "你很可爱。"]],
    questions: [
      mc("1", "Thời tiết Bắc Kinh thế nào?", "不冷也不热", ["很冷", "很热"]), mc("1", "New York hôm nay thế nào?", "比昨天热", ["比昨天冷", "比北京冷"]), or("1", "Xếp câu: Hôm nay nóng hơn hôm qua.", ["今天", "比", "昨天", "热。"]), li("1", "天气", "天气", ["今天", "昨天"]), tn("1", "热", "rè", ["rē", "ré"]),
      mc("2", "Minh Minh thích uống gì?", "冰水", ["热水", "牛奶"]), mc("2", "Bố thấy nước nào ngon hơn?", "热水", ["冰水", "苹果汁"], "爸爸妈妈觉得热水比冰水好喝。"), or("2", "Xếp câu: Tớ thấy nước đá ngon.", ["我", "觉得", "冰水", "好喝。"]), li("2", "好喝", "好喝", ["好吃", "好看"]), tn("2", "水", "shuǐ", ["shuī", "shuì"]),
      mc("3", "Tuyết rơi, nói thế nào?", "今天很冷。", ["今天很热。", "今天不冷。"]), mc("3", "Hôm qua 20 độ, hôm nay 15 độ.", "今天比昨天冷。", ["今天比昨天热。", "昨天比今天冷。"]), li("3", "怎么样", "怎么样", ["什么", "怎么了"]), tn("3", "冷", "lěng", ["lēng", "léng"]), tf("3", "今天比昨天很热。 là câu đúng.", "Sai", "Có 比 thì bỏ 很."),
      mc("4", "Trong bài hát, nơi nào nóng hơn Bắc Kinh?", "悉尼", ["纽约", "中国"]), mc("4", "Em út nói ai xinh hơn mình?", "姐姐", ["哥哥", "妈妈"], "姐姐比我漂亮。"), li("4", "聪明", "聪明", ["漂亮", "可爱"]), or("4", "Xếp câu: Anh thông minh hơn em.", ["哥哥", "比", "我", "聪明。"]), tf("4", "Anh chị thấy em út đáng yêu.", "Đúng", "你很可爱，我们爱你！"),
      mc("5", "你的手比我的___。", "小", ["热", "好喝"]), mc("5", "这茶好喝不好喝？", "很好喝！", ["很好吃！", "很高！"]), li("5", "比昨天冷", "比昨天冷", ["比昨天热", "比今天冷"]), tf("5", "“爸爸的个子比我高” là bố cao hơn tớ.", "Đúng"),
    ],
    extraSay: ["北京比纽约热。", "北京比纽约冷。", "纽约比北京热。", "纽约比北京冷。", ...["今天比昨天", "明天比今天"].flatMap((x) => [`${x}热。`, `${x}冷。`]), "昨天", "今天", "明天"],
  };
})();
