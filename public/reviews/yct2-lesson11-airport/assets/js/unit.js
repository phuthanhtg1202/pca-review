/* YCT 2 (YCT标准教程 2), Lesson 11: 我来北京一年了。 All content of the review page and the presentation. Source: book pages 53–57,
   test scripts and answers at the back of the book. For children of about 6 to 10. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct2-lesson11-airport", course: "YCT 2", lesson: "Bài 11", kit: "yct", digits: true,
      title: "我来北京一年了。", titlePy: "Wǒ lái Běijīng yì nián le", titleVi: "Tớ đến Bắc Kinh được một năm rồi.", hero: "我来北京一年了。", heroPy: "wǒ lái běi jīng yì nián le",
      line: "Đồng hồ sân bay chỉ mấy giờ? Quay kim rồi nghe đọc giờ.",
      about: "Đọc giờ có số lẻ như 三点零五, nói làm việc gì bao lâu với 分钟, 小时, 年, kể điều đã thay đổi sau một năm. Trang làm theo sân bay: đồng hồ quay kim, trò nói to nói thầm, thời gian biểu Chủ nhật và chú mèo trước, sau một năm.",
      theme: "#17468f", navLabel: "Thẻ lên máy bay", startLabel: "Làm thủ tục", home: "../../index.html",
    },
    design: { concept: "waiting at the airport under a big clock", navigation: "boarding passes with a torn edge", signature: "turn the hands of the airport clock and the time is read out in Chinese", fonts: ["Red Rose", "LXGW WenKai GB", "Andika"], palette: ["#17468f", "#0a234c", "#eef3fb", "#ff7a3d", "#ffd166"] },
    hero: { image: img("hero"), focus: "50% 40%" },
    sunday: [["早上", "运动两个小时", "Buổi sáng", "tập thể thao hai tiếng", 2, "story-1"], ["中午", "睡一个小时", "Buổi trưa", "ngủ một tiếng", 1, "story-2"], ["下午", "看一个小时电视", "Buổi chiều", "xem tivi một tiếng", 1, "story-3"], ["晚上", "看半个小时书", "Buổi tối", "đọc sách nửa tiếng", 0.5, "story-4"]],
    lexicon: {
      /* earlier lessons */ "大家": "dà jiā", "学生": "xué shēng", "老师": "lǎo shī", "同学": "tóng xué", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "天": "tiān", "很": "hěn", "七": "qī", "一": "yī", "几": "jǐ", "妈妈": "mā ma", "的": "de", "哪": "nǎ", "吗": "ma", "十": "shí", "一个": "yí gè", "两个": "liǎng gè", "个": "gè", "多": "duō", "二": "èr", "两": "liǎng", "书": "shū", "三": "sān", "五": "wǔ", "六": "liù", "八": "bā", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "会": "huì", "去": "qù", "怎么": "zěn me", "机": "jī", "明": "míng", "看": "kàn", "在": "zài", "电": "diàn", "前": "qián", "那": "nà", "售货员": "shòu huò yuán", "怎么样": "zěn me yàng", "分": "fēn", "不大": "bú dà", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "和": "hé", "爸爸": "bà ba", "几岁": "jǐ suì", "呢": "ne", "岁": "suì", "星期": "xīng qī", "做饭": "zuò fàn", "做": "zuò", "它": "tā", "饭": "fàn", "里": "li", "上": "shàng", "读": "dú", "看电视": "kàn diàn shì", "友": "yǒu", "朋": "péng", "说": "shuō", "小朋友": "xiǎo péng yǒu", "觉": "jiào", "高": "gāo", "下": "xià", "了": "le", "可": "kě", "以": "yǐ", "打": "dǎ", "四": "sì", "月": "yuè", "服务员": "fú wù yuán", "写": "xiě", "话": "huà", "字": "zì", "早": "zǎo", "她们": "tā men", "晚": "wǎn", "同学们": "tóng xué men", "九": "jiǔ", "今年": "jīn nián", "十五": "shí wǔ", "北": "běi", "京": "jīng", "时": "shí", "名": "míng", "哥哥": "gē ge", "妹妹": "mèi mei", "星期几": "xīng qī jǐ", "事": "shì", "钟": "zhōng", "猫": "māo", "房间里": "fáng jiān li", "小狗": "xiǎo gǒu", "间": "jiān", "过": "guò", "教": "jiào", "样": "yàng", "爸": "bà", "比": "bǐ", "门": "mén", "笔": "bǐ", "鱼": "yú", "头": "tóu", "动": "dòng", "儿": "ér", "画": "huà", "画画": "huà huà", "大不大": "dà bu dà", "漂": "piào", "十点": "shí diǎn", "房": "fáng", "长": "cháng", "两年": "liǎng nián", "客气": "kè qi", "发": "fā", "半个": "bàn gè", "个子高": "gè zi gāo", "子": "zi", "很长": "hěn cháng", "什": "shén", "么": "me", "习": "xí", "我的": "wǒ de", "你的": "nǐ de", "校": "xiào", "姐": "jiě", "练": "liàn", "故事": "gù shi", "讲": "jiǎng", "准": "zhǔn", "十二": "shí èr", "声": "shēng", "星": "xīng", "现": "xiàn", "喜": "xǐ", "欢": "huān", "期": "qī", "汉": "hàn", "亮": "liàng", "变": "biàn", "十一": "shí yī", "一点": "yì diǎn", "视": "shì", "十二点": "shí èr diǎn", "爸妈": "bà mā", "熊猫": "xióng māo", "爸爸妈妈": "bà ba mā ma", "八点": "bā diǎn", "刻": "kè", "长时间": "cháng shí jiān", "谁的": "shéi de", "程": "chéng", "场": "chǎng", "七点": "qī diǎn", "九点": "jiǔ diǎn", "练一练": "liàn yi liàn", "标准": "biāo zhǔn", "五分钟": "wǔ fēn zhōng", "很大": "hěn dà", "丽": "lì", "十分": "shí fēn", "画画儿": "huà huà r", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "弟": "dì", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "铅": "qiān", "骆驼": "luò tuo",
      "来": "lái", "北京": "běi jīng", "一年": "yì nián", "年": "nián", "零": "líng", "零五": "líng wǔ", "点": "diǎn", "几点": "jǐ diǎn", "两点": "liǎng diǎn", "玩": "wán", "分钟": "fēn zhōng", "八分钟": "bā fēn zhōng", "学习": "xué xí", "汉语": "hàn yǔ", "用": "yòng", "打电话": "dǎ diàn huà", "电话": "diàn huà", "以前": "yǐ qián", "现在": "xiàn zài", "会用": "huì yòng", "个子": "gè zi", "头发": "tóu fa", "长了": "cháng le", "高了": "gāo le", "朋友们": "péng you men", "漂亮": "piào liang", "可以": "kě yǐ", "那儿": "nà r", "小时": "xiǎo shí", "一个小时": "yí gè xiǎo shí", "两个小时": "liǎng gè xiǎo shí", "半个小时": "bàn gè xiǎo shí", "运动": "yùn dòng", "星期天": "xīng qī tiān", "早上": "zǎo shang", "中午": "zhōng wǔ", "下午": "xià wǔ", "晚上": "wǎn shang", "电视": "diàn shì", "房间": "fáng jiān", "六零七": "liù líng qī", "椅子": "yǐ zi", "不客气": "bú kè qi", "再见": "zài jiàn", "星期一": "xīng qī yī", "弟弟": "dì di", "姐姐": "jiě jie", "学校": "xué xiào", "来学校": "lái xué xiào", "铅笔": "qiān bǐ", "写字": "xiě zì", "名字": "míng zi", "我的猫": "wǒ de māo", "小猫": "xiǎo māo", "大了": "dà le", "很小": "hěn xiǎo", "大声小声": "dà shēng xiǎo shēng", "大声": "dà shēng", "小声": "xiǎo shēng", "机场": "jī chǎng", "半": "bàn", "一刻": "yí kè", "不会说": "bú huì shuō", "不会": "bú huì", "以前很小": "yǐ qián hěn xiǎo", "一个月": "yí gè yuè", "多长时间": "duō cháng shí jiān", "我的星期天": "wǒ de xīng qī tiān", "时间": "shí jiān", "睡觉": "shuì jiào", "睡": "shuì", "变了": "biàn le", "几个": "jǐ gè", "哪个": "nǎ ge", "八岁": "bā suì", "十分钟": "shí fēn zhōng", "谁": "shéi",
    },
    cast: { ...{
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
      mama: { zh: "妈妈", vi: "Mẹ", image: "../_cast/assets/img/face-yct-mama.webp", voice: "zh-CN-XiaoxiaoNeural" },
      mali: { zh: "玛丽", vi: "Mary", image: "../_cast/assets/img/face-yct-mali.webp", voice: "zh-CN-XiaoyiNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
    }, xiaodi: { zh: "弟弟", vi: "Cậu bé", voice: "zh-CN-YunxiaNeural" } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "三点零五了", tone: "sān diǎn líng wǔ le", title: "Mấy giờ rồi mẹ?", say: "三点零五了。", place: "Chờ máy bay lâu quá! Minh Minh thấy khu vui chơi ở đằng kia.", image: img("scene-1"), book: "Sách trang 53 và 54",
        dialogue: [["mingming", "妈妈，几点了？", "Mẹ ơi, mấy giờ rồi ạ?"], ["mama", "三点零五了。", "Ba giờ năm phút rồi."], ["mingming", "我可以去那儿玩十分钟吗？", "Con ra kia chơi mười phút được không ạ?"], ["mama", "可以。", "Được chứ."]],
        words: [
          w("零", "líng", "số từ", "không, lẻ", "zero", "linh", "w-ling", [["三点零五", "ba giờ năm phút"], ["六零七房间", "phòng 607"]]),
          w("玩", "wán", "động từ", "chơi", "to play", "ngoạn", "w-wan", [["玩十分钟", "chơi mười phút"], ["去朋友家玩", "đến nhà bạn chơi"]]),
          w("分钟", "fēnzhōng", "danh từ", "phút", "minute", "phân chung", "w-fenzhong", [["十分钟", "mười phút"]]),
        ],
        grammar: [
          { title: "Giờ lẻ dưới mười phút: thêm 零", formula: ["三点", "零", "五", "了"], image: img("w-ling"), vi: "Từ phút 1 đến phút 9 thì đọc thêm 零 ở giữa. Từ phút 10 thì không cần.",
            arrows: [{ from: "三点五了。", to: "三点零五了。", why: "Phút dưới mười phải có 零.", fix: true }, { from: "三点零十分。", to: "三点十分。", why: "Từ mười phút trở lên thì bỏ 零.", fix: true }, { from: "三点。", to: "三点了。", why: "Thêm 了: đã ba giờ rồi." }],
            ex: [["现在八点零三了。", "Bây giờ là tám giờ ba phút rồi."]], build: [["现在", "bây giờ"], ["三点", "ba giờ"], ["零五", "năm phút"], ["了。", "rồi"]], buildVi: "Bây giờ là ba giờ năm phút rồi." },
          { title: "Làm gì bao lâu", formula: ["我", "玩", "十分钟"], image: img("w-fenzhong"), vi: "Thời gian đứng sau động từ, giống “chơi mười phút” của tiếng Việt.",
            arrows: [{ from: "我十分钟玩。", to: "我玩十分钟。", why: "Nói việc trước, nói bao lâu sau.", fix: true }, { from: "我玩十分钟。", to: "我可以玩十分钟吗？", why: "Xin phép thì thêm 可以 và 吗." }],
            ex: [["我可以去那儿玩十分钟吗？", "Con ra kia chơi mười phút được không?"]], build: [["我可以", "con có thể"], ["去那儿", "ra kia"], ["玩", "chơi"], ["十分钟吗？", "mười phút không"]], buildVi: "Con ra kia chơi mười phút được không?" },
        ],
        strokes: ["零", "玩"],
      },
      {
        id: "2", time: "读一读 2", zh: "我来北京一年了", tone: "wǒ lái běi jīng yì nián le", title: "Một năm ở Bắc Kinh", say: "我喜欢学习汉语。", place: "Mary gọi điện bằng tiếng Trung! Một năm trước bạn ấy chưa biết nói câu nào.", image: img("scene-2"), book: "Sách trang 53 và 54", letter: "Đọc bài Mary viết. Chạm vào từng câu để nghe.",
        dialogue: [["mali", "我和爸爸妈妈来北京一年了。", "Tớ và bố mẹ đến Bắc Kinh được một năm rồi."], ["mali", "我喜欢学习汉语，现在会用汉语打电话了。", "Tớ thích học tiếng Trung, bây giờ biết gọi điện bằng tiếng Trung rồi."], ["mali", "我的个子高了，头发长了，朋友们说我比以前漂亮了！", "Tớ cao lên, tóc dài ra, các bạn nói tớ xinh hơn trước!"]],
        words: [
          w("来", "lái", "động từ", "đến", "to come", "lai", "w-lai", [["来北京", "đến Bắc Kinh"], ["来学校", "đến trường"]]),
          w("年", "nián", "danh từ", "năm", "year", "niên", "w-nian", [["一年", "một năm"]]),
          w("学习", "xuéxí", "động từ", "học", "to study", "học tập", "w-xuexi", [["学习汉语", "học tiếng Trung"]]),
          w("汉语", "Hànyǔ", "danh từ", "tiếng Trung", "Chinese", "Hán ngữ", "w-hanyu", [["说汉语", "nói tiếng Trung"], ["汉语名字", "tên tiếng Trung"]]),
          w("用", "yòng", "động từ", "dùng, bằng", "to use", "dụng", "w-yong", [["用铅笔写字", "viết chữ bằng bút chì"]]),
          w("打电话", "dǎ diànhuà", "cụm từ", "gọi điện thoại", "to phone", "đả điện thoại", "w-dadianhua", [["用汉语打电话", "gọi điện bằng tiếng Trung"]]),
        ],
        grammar: [
          { title: "……一年了: đã được một năm", formula: ["我", "来北京", "一年", "了"], image: img("w-nian"), vi: "Nói một việc đã được bao lâu thì đặt thời gian ở cuối, rồi thêm 了.",
            arrows: [{ from: "我来北京。", to: "我来北京一年了。", why: "Thêm bao lâu ở cuối câu." }, { from: "我一年来北京了。", to: "我来北京一年了。", why: "一年 đứng sau 来北京.", fix: true }],
            ex: [["我学习汉语一年了。", "Tớ học tiếng Trung được một năm rồi."]], build: [["我", "tớ"], ["来北京", "đến Bắc Kinh"], ["一年", "một năm"], ["了。", "rồi"]], buildVi: "Tớ đến Bắc Kinh được một năm rồi." },
        ],
        strokes: ["来", "年"],
      },
      {
        id: "3", time: "玩一玩", zh: "大声小声", tone: "dà shēng xiǎo shēng", title: "Nói to, nói thầm", say: "你大声，我小声。", place: "Loa sân bay nói to thì mình nói thầm. Loa nói thầm thì mình hét lên!", image: img("scene-3"), book: "Sách trang 53 và 55", words: [], grammar: [], strokes: ["用", "电"],
        game: { zh: "大声小声", vi: "Trò chơi nói to nói thầm", image: img("game-shout"), how: ["Thầy cô hét to một từ, cả lớp nói thầm từ đó.", "Thầy cô nói thầm một từ, cả lớp hét to từ đó.", "Ai làm nhầm thì lên thay thầy cô."], say: [["打电话！", "Gọi điện thoại!"], ["学习汉语！", "Học tiếng Trung!"], ["玩十分钟！", "Chơi mười phút!"]] },
        cards: { zh: "我的猫", vi: "Chú mèo của tớ", note: "Một năm trước mèo bé tí. Một năm sau thì sao? Hỏi rồi trả lời.",
          items: [{ image: img("card-cat1"), q: "Năm 2015: mèo con nằm gọn trong chiếc giày.", lines: [["a", "你的猫以前大不大？", "Mèo của bạn trước đây to không?"], ["b", "不大，它以前很小。", "Không to, trước đây nó rất nhỏ."]] }, { image: img("card-cat2"), q: "Năm 2016: mèo nằm hết cả ghế.", lines: [["a", "你的猫现在怎么样？", "Mèo của bạn bây giờ thế nào?"], ["b", "它比以前大了。", "Nó to hơn trước rồi."]] }] },
      },
      {
        id: "4", time: "讲故事", zh: "我的星期天", tone: "wǒ de xīng qī tiān", title: "Chủ nhật của tớ", say: "我睡一个小时。", place: "Chủ nhật không phải ra sân bay. Cậu bé làm gì cả ngày?", image: img("scene-4"), book: "Sách trang 56", grammar: [], strokes: ["小", "时"],
        words: [w("小时", "xiǎoshí", "danh từ", "tiếng, giờ đồng hồ", "hour", "tiểu thời", "w-xiaoshi", [["两个小时", "hai tiếng"], ["半个小时", "nửa tiếng"]]), w("运动", "yùndòng", "động từ", "tập thể thao", "to do sport", "vận động", "w-yundong", [["运动两个小时", "tập thể thao hai tiếng"]])],
        story: { zh: "我的星期天", vi: "Chủ nhật của tớ", note: "Đọc truyện, rồi kể Chủ nhật của bạn cho cả lớp nghe.", ask: "Chủ nhật của bạn thế nào? Kể ba việc, mỗi việc làm bao lâu.",
          pics: [{ image: img("story-1"), vi: "Buổi sáng", lines: [["xiaodi", "早上，我和爸爸运动两个小时。", "Buổi sáng, tớ và bố tập thể thao hai tiếng."]] }, { image: img("story-2"), vi: "Buổi trưa", lines: [["xiaodi", "中午，我睡一个小时。", "Buổi trưa, tớ ngủ một tiếng."]] }, { image: img("story-3"), vi: "Buổi chiều", lines: [["xiaodi", "下午，我看一个小时电视。", "Buổi chiều, tớ xem tivi một tiếng."]] }, { image: img("story-4"), vi: "Buổi tối", lines: [["xiaodi", "晚上，我看半个小时书。", "Buổi tối, tớ đọc sách nửa tiếng."]] }] },
      },
      {
        id: "5", time: "练一练", zh: "你在做什么呢", tone: "nǐ zài zuò shén me ne", title: "Làm bài trong sách", say: "现在几点了？", place: "Còn ít phút nữa lên máy bay. Làm nhanh bài kiểm tra trong sách nhé.", image: img("scene-5"), book: "Sách trang 57", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe câu hỏi rồi chọn câu trả lời. Câu 5 đến 8: đọc rồi chọn hình.", bank: [["A", img("test-a"), null, "đồng hồ chỉ 9 giờ"], ["B", img("test-b"), null, "bạn trai gọi điện thoại đồ chơi"], ["C", img("test-c"), null, "bạn trai và chị cao hơn"], ["D", img("test-d"), null, "cô tóc dài"]],
          items: [
            { kind: "abc", lines: [["", "现在几点了？"]], opts: ["再见", "星期一", "两点零七"], a: "C", vi: "Bây giờ mấy giờ rồi?", why: "两点零七: hai giờ bảy phút." }, { kind: "abc", lines: [["", "我可以玩十分钟吗？"]], opts: ["几个椅子", "不客气", "可以"], a: "C", vi: "Tớ chơi mười phút được không?", why: "可以: được." }, { kind: "abc", lines: [["", "你在做什么呢？"]], opts: ["八分钟", "打电话", "来北京"], a: "B", vi: "Bạn đang làm gì thế?", why: "打电话: gọi điện thoại." }, { kind: "abc", lines: [["", "你弟弟在哪个房间？"]], opts: ["他在六零七", "他在房间里", "他今年八岁了"], a: "A", vi: "Em trai bạn ở phòng nào?", why: "六零七: phòng 607." },
            { kind: "pick", lines: [["a", "现在几点了？"], ["b", "九点。"]], a: "A", vi: "Bây giờ mấy giờ rồi? Chín giờ.", why: "Đồng hồ chỉ chín giờ." }, { kind: "pick", lines: [["a", "我的头发长吗？"], ["b", "很长。"]], a: "D", vi: "Tóc tớ dài không? Rất dài.", why: "Cô ấy tóc dài." }, { kind: "pick", lines: [["a", "你会用汉语打电话吗？"], ["b", "会。"]], a: "B", vi: "Bạn biết gọi điện bằng tiếng Trung không? Biết.", why: "Bạn trai đang cầm điện thoại." }, { kind: "pick", lines: [["a", "谁的个子高？"], ["b", "姐姐的个子比弟弟高。"]], a: "C", vi: "Ai cao hơn? Chị cao hơn em trai.", why: "Hai chị em đứng cạnh nhau." },
          ] },
        tricky: [["f", "fēn", "Đọc “phân”, giọng cao và bằng.", "分"], ["zh", "zhōng", "Uốn lưỡi, đọc “trung”, giọng cao và bằng.", "钟"], ["n", "nián", "Giọng đi lên. Đừng đọc thành “lián”.", "年"], ["ü", "yǔ", "Tròn môi như thổi sáo, giọng xuống rồi lên.", "语"]],
      },
    ],
    walk: { intro: "Đi qua sáu cửa trong sân bay. Nói đúng câu thì cửa mở.", got: "Cửa mở rồi!", all: "Lên máy bay thôi!", some: "Bạn đã qua {n} cửa. Đi thêm một vòng cho đủ sáu cửa nhé.",
      stops: [
        { time: "1", vi: "Hỏi mấy giờ rồi.", a: "现在几点了？", o: ["你几岁了？", "今天星期几？"] }, { time: "2", vi: "Đồng hồ chỉ 3:05.", a: "三点零五了。", o: ["三点五了。", "五点零三了。"] }, { time: "3", vi: "Xin mẹ cho chơi mười phút.", a: "我可以玩十分钟吗？", o: ["我可以十分钟玩吗？", "我玩了十分钟。"] },
        { time: "4", vi: "Bạn đến Bắc Kinh được một năm rồi.", a: "我来北京一年了。", o: ["我一年来北京了。", "我去北京一个月了。"] }, { time: "5", vi: "Khoe bạn biết gọi điện bằng tiếng Trung.", a: "我会用汉语打电话了。", o: ["我不会打电话。", "我用铅笔写字。"] }, { time: "6", vi: "Bạn ngủ trưa một tiếng.", a: "中午，我睡一个小时。", o: ["中午，我睡一年。", "早上，我睡十分钟。"] },
      ] },
    cando: [["Hỏi giờ", "几点了？"], ["Đọc giờ lẻ", "三点零五了。"], ["Xin phép làm gì bao lâu", "我可以玩十分钟吗？"], ["Nói đã được bao lâu", "我来北京一年了。"], ["Kể điều mình biết làm", "我会用汉语打电话了。"]],
    questions: [
      mc("1", "Bây giờ mấy giờ? (bài 1)", "三点零五", ["五点零三", "三点十五"]), mc("1", "Minh Minh muốn chơi bao lâu?", "十分钟", ["一个小时", "五分钟"]), or("1", "Xếp câu: Tớ chơi mười phút.", ["我", "玩", "十", "分钟。"]), li("1", "分钟", "分钟", ["小时", "几点"]), tn("1", "玩", "wán", ["wān", "wàn"]),
      mc("2", "Mary đến Bắc Kinh bao lâu rồi?", "一年", ["一个月", "两年"]), mc("2", "Bây giờ Mary biết làm gì?", "用汉语打电话", ["用汉语做饭", "用铅笔画画儿"]), or("2", "Xếp câu: Tớ học tiếng Trung được một năm rồi.", ["我", "学习汉语", "一年", "了。"]), li("2", "学习", "学习", ["学校", "学生"]), tn("2", "来", "lái", ["lāi", "lài"]),
      mc("3", "Mèo to lên, nói thế nào?", "它比以前大了。", ["它以前很大。", "它现在很小。"]), mc("3", "Đồng hồ chỉ 8:03.", "八点零三", ["三点零八", "八点三十"]), li("3", "打电话", "打电话", ["看电视", "学汉语"]), or("3", "Xếp câu: Tớ viết chữ bằng bút chì.", ["我", "用", "铅笔", "写字。"]), tf("3", "10:05 đọc là 十点零五.", "Đúng"),
      mc("4", "Buổi sáng, cậu bé làm gì?", "运动", ["睡觉", "看电视"]), mc("4", "Cậu bé đọc sách bao lâu?", "半个小时", ["一个小时", "两个小时"], "晚上，我看半个小时书。"), li("4", "一个小时", "一个小时", ["十分钟", "半个小时"]), tf("4", "Buổi trưa, cậu bé ngủ hai tiếng.", "Sai", "中午，我睡一个小时。"), tn("4", "时", "shí", ["shī", "shì"]),
      mc("5", "你在做什么呢？", "打电话。", ["八分钟。", "两点零七。"]), mc("5", "你弟弟在哪个房间？", "他在六零七。", ["他八岁了。", "不客气。"]), li("5", "两点零七", "两点零七", ["七点零二", "两点十七"]), tf("5", "“姐姐的个子比弟弟高” là chị cao hơn em trai.", "Đúng"),
    ],
    extraSay: [...["一", "两", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"].flatMap((h) => [`${h}点`, `${h}点了。`]), ...Array.from({ length: 59 }, (_, i) => { const D = "零一二三四五六七八九", m = i + 1; return m < 10 ? `零${D[m]}了。` : `${m < 20 ? "十" : `${D[Math.floor(m / 10)]}十`}${m % 10 ? D[m % 10] : ""}分了。`; }), "三点零五了。", "一点零五了。", "八点零三了。", "十点零五了。", "十二点零二了。", "早上，运动两个小时。", "中午，睡一个小时。", "下午，看一个小时电视。", "晚上，看半个小时书。"],
  };
})();
