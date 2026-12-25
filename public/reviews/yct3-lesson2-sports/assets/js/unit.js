/* YCT 3 (YCT标准教程 3), Lesson 2: 你喜欢什么运动？ All content of the review page and the presentation. Source: book pages 8–12,
   test script on page 68 and answers on page 70. For children of about 6 to 10.
   From the book: the key sentence, the 8 new words, both "Let's read" talks, the matching task, the rhyme, the story 两个朋友 and the test.
   Written for this page: the sports-day story around them, the kick-or-hit game, the grammar steps, the review walk, the questions and every Vietnamese line. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  const W = (zh, py, pos, vi, en, hv, i, ex, exVi, note) => ({ zh, py, pos, vi, en, hv, image: img(i), ex: [[ex, exVi]], note });
  const to = (from, to, why) => ({ from, to, why }), fix = (from, to, why) => ({ from, to, why, fix: true });
  window.PCA_UNIT = {
    meta: {
      id: "yct3-lesson2-sports", course: "YCT 3", lesson: "Bài 2", kit: ["yct-parts"],
      title: "你喜欢什么运动？", titlePy: "nǐ xǐ huan shén me yùn dòng", titleVi: "Bạn thích môn thể thao nào?",
      hero: "你喜欢什么运动？", heroPy: "nǐ xǐ huan shén me yùn dòng", line: "Hôm nay là ngày hội thể thao của trường. Bơi, bóng rổ, bóng đá… Mỗi phần em làm xong là một tấm huy chương!",
      about: "Nói mình thích môn thể thao nào, dùng 打 cho bóng rổ và 踢 cho bóng đá, rủ bạn với 我和你们一起…，好吗？, đáp 太好了 và 欢迎, đọc bài vè 篮球篮球 và truyện 两个朋友 về gấu trúc cao và mèo con thấp. Trang làm theo ngày hội thể thao: bảng điểm, đường chạy và những tấm huy chương.",
      theme: "#1c6fb8", navLabel: "Các tấm huy chương", startLabel: "Ra sân thôi", home: "../../index.html",
    },
    design: {
      concept: "a school sports day seen from the stands: a big blue scoreboard, striped flags, lanes painted on the ground",
      navigation: "a row of medals on ribbons, one per part; the open one turns gold",
      signature: "kick or hit: a sentence with a missing verb flies in, pick 打, 踢 or 游泳 and the ball goes into the goal",
      fonts: ["Paytone One", "LXGW WenKai GB", "Andika"], palette: ["#1c6fb8", "#0d2f52", "#eaf4fd", "#ff9f1c", "#e8452c", "#7cc542"],
      motifs: ["medals and ribbons", "track lanes", "scoreboards", "balls"],
    },
    hero: { image: img("hero"), focus: "50% 35%" },

    lexicon: {
      /* earlier lessons */ "谢谢": "xiè xie", "你们": "nǐ men", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "王": "Wáng", "李": "Lǐ", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "天": "tiān", "是": "shì", "也": "yě", "一": "yī", "几": "jǐ", "请": "qǐng", "妈妈": "mā ma", "人": "rén", "的": "de", "这": "zhè", "她": "tā", "吗": "ma", "两个": "liǎng gè", "复习": "fù xí", "有": "yǒu", "个": "gè", "没": "méi", "两": "liǎng", "今天": "jīn tiān", "不喜欢": "bù xǐ huan", "今": "jīn", "会": "huì", "新": "xīn", "真": "zhēn", "去": "qù", "明": "míng", "吧": "ba", "在": "zài", "学校": "xué xiào", "玩": "wán", "女": "nǚ", "男": "nán", "分": "fēn", "这个": "zhè ge", "中": "zhōng", "还是": "hái shì", "我们": "wǒ men", "他": "tā", "还": "hái", "和": "hé", "爸爸": "bà ba", "呢": "ne", "不会": "bú huì", "他们": "tā men", "里": "li", "医生": "yī shēng", "读": "dú", "朋友们": "péng you men", "歌": "gē", "友": "yǒu", "朋": "péng", "医": "yī", "弟弟": "dì di", "对": "duì", "说": "shuō", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "高": "gāo", "来": "lái", "热": "rè", "打": "dǎ", "月": "yuè", "中国": "Zhōng guó", "国": "guó", "年": "nián", "字": "zì", "汉语": "Hàn yǔ", "她们": "tā men", "同学们": "tóng xué men", "名字": "míng zi", "名": "míng", "叫": "jiào", "加": "jiā", "哥哥": "gē ge", "妹妹": "mèi mei", "会不会": "huì bu huì", "现在": "xiàn zài", "事": "shì", "钟": "zhōng", "猫": "māo", "狗": "gǒu", "小狗": "xiǎo gǒu", "游": "yóu", "教": "jiào", "啊": "a", "起": "qǐ", "样": "yàng", "爸": "bà", "足": "zú", "泳": "yǒng", "身": "shēn", "鱼": "yú", "动": "dòng", "进": "jìn", "儿": "ér", "乐": "lè", "累": "lèi", "小李": "Xiǎo Lǐ", "房": "fáng", "孩": "hái", "起来": "qǐ lái", "几年": "jǐ nián", "长": "cháng", "张": "zhāng", "奶奶": "nǎi nai", "个子高": "gè zi gāo", "子": "zi", "级": "jí", "什": "shén", "么": "me", "复": "fù", "习": "xí", "校": "xiào", "兴": "xìng", "练": "liàn", "故事": "gù shi", "年级": "nián jí", "准": "zhǔn", "星": "xīng", "现": "xiàn", "喜": "xǐ", "欢": "huān", "汉": "hàn", "同事": "tóng shì", "关": "guān", "我家": "wǒ jiā", "在家": "zài jiā", "体": "tǐ", "每个": "měi gè", "邻": "lín", "参": "cān", "奶": "nǎi", "吃什么": "chī shén me", "邻居": "lín jū", "关系": "guān xì", "熊": "xióng", "真的": "zhēn de", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "阿姨": "ā yí", "叔叔": "shū shu", "运动会": "yùn dòng huì", "程": "chéng", "护": "hù", "热了": "rè le", "护士": "hù shi", "房东": "fáng dōng", "个人": "gè rén", "象": "xiàng", "强": "qiáng", "老虎": "lǎo hǔ", "练一练": "liàn yi liàn", "太大": "tài dà", "猴子": "hóu zi", "标准": "biāo zhǔn", "不对": "bú duì", "芳": "fāng", "太高": "tài gāo", "太累": "tài lèi", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "小故事": "xiǎo gù shi", "伟强": "Wěi qiáng", "伟": "wěi", "对不对": "duì bu duì", "乌": "wū", "龟": "guī", "几年级": "jǐ nián jí", "我们都": "wǒ men dōu", "蜥蜴": "xī yì", "蜈蚣": "wú gōng", "东": "dōng", "弟": "dì", "教程": "jiào chéng", "都在": "dōu zài",
      "运动": "yùn dòng", "游泳": "yóu yǒng", "打篮球": "dǎ lán qiú", "篮球": "lán qiú", "踢足球": "tī zú qiú", "足球": "zú qiú", "踢": "tī", "太": "tài", "每": "měi", "一起": "yì qǐ", "欢迎": "huān yíng",
      "喜欢": "xǐ huan", "每天": "měi tiān", "每个人": "měi ge rén", "太好了": "tài hǎo le", "太高了": "tài gāo le", "太热了": "tài rè le", "太大了": "tài dà le", "太小了": "tài xiǎo le", "真的吗": "zhēn de ma", "没关系": "méi guān xi", "还喜欢": "hái xǐ huan", "都": "dōu", "还有": "hái yǒu",
      "参加": "cān jiā", "身体": "shēn tǐ", "朋友": "péng you", "好朋友": "hǎo péng you", "好朋友们": "hǎo péng you men", "名字里": "míng zi li", "个子": "gè zi", "矮": "ǎi", "高兴": "gāo xìng", "学习": "xué xí", "说汉语": "shuō Hàn yǔ", "王乐": "Wáng Lè", "中国人": "Zhōng guó rén", "分钟": "fēn zhōng", "累不累": "lèi bu lèi", "不累": "bú lèi", "不在": "bú zài", "家里": "jiā li",
      "了": "le", "玩儿": "wán r", "这儿": "zhè r", "新老师": "xīn lǎo shī", "小猫": "xiǎo māo", "熊猫": "xióng māo", "走": "zǒu", "一样": "yí yàng", "球": "qiú", "儿歌": "ér gē", "氵": "shuǐ", "扌": "shǒu",
    },

    cast: {
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: face("yueyue"), voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: face("xingxing"), voice: "zh-CN-YunxiaNeural" },
      mingming: { zh: "明明", vi: "Minh Minh", image: face("yct-mingming"), voice: "zh-CN-YunxiaNeural" },
      panda: { zh: "熊猫", vi: "gấu trúc", image: face("yct-panda"), voice: "zh-CN-YunxiNeural" },
      cat: { zh: "小猫", vi: "mèo con", image: img("face-cat"), voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "读一读 1", zh: "你喜欢什么运动", tone: "nǐ xǐ huan shén me yùn dòng", title: "Cậu thích môn thể thao nào?", say: "你喜欢什么运动？",
        place: "Bên bể bơi của trường, Nguyệt Nguyệt vừa bơi xong. Tinh Tinh ôm quả bóng rổ to đùng chạy tới.", image: img("scene-1"), book: "Sách trang 8 và 9", map: "我喜欢游泳。",
        dialogue: [
          ["xingxing", "你喜欢什么运动？", "Cậu thích môn thể thao nào?"],
          ["yueyue", "我喜欢游泳，还喜欢打篮球。你呢？", "Tớ thích bơi, còn thích chơi bóng rổ nữa. Còn cậu?"],
          ["xingxing", "我也喜欢游泳和打篮球。", "Tớ cũng thích bơi và chơi bóng rổ."],
          ["yueyue", "真的吗？太好了！", "Thật à? Hay quá!"],
        ],
        words: [
          W("运动", "yùn dòng", "danh từ, động từ", "thể thao; vận động", "sport", "vận động", "w-yundong", "你喜欢什么运动？", "Bạn thích môn thể thao nào?", "Giống từ “vận động” trong tiếng Việt."),
          W("游泳", "yóu yǒng", "động từ", "bơi", "to swim", "du vịnh", "w-youyong", "我喜欢游泳。", "Tớ thích bơi.", "Cả hai chữ 游 và 泳 đều có ba giọt nước 氵."),
          W("打篮球", "dǎ lán qiú", "cụm động từ", "chơi bóng rổ", "to play basketball", "đả lam cầu", "w-lanqiu", "我还喜欢打篮球。", "Tớ còn thích chơi bóng rổ.", "Chơi bằng tay thì dùng 打. Chữ 打 có bàn tay 扌 bên trái."),
          W("太", "tài", "phó từ", "quá, thật là", "too; so", "thái", "w-tai", "太好了！", "Hay quá!", "太 đi với 了: 太好了, 太大了, 太高了."),
        ],
        grammar: [
          { title: "Kể hai thứ mình thích: 喜欢…，还喜欢…", formula: ["我喜欢 + 游泳", "还喜欢 + 打篮球"], join: "，", image: img("scene-1"),
            vi: "Nói một thứ mình thích trước, rồi thêm 还喜欢: “còn thích… nữa”.",
            arrows: [to("我喜欢游泳。", "我喜欢游泳，还喜欢打篮球。", "Kể thêm môn thứ hai: 还喜欢…"), fix("我喜欢还打篮球。", "我还喜欢打篮球。", "还 đứng trước 喜欢."), to("我喜欢打篮球。", "我也喜欢打篮球。", "Giống bạn thì nói 也: cũng.")],
            ex: [["我也喜欢游泳。", "Tớ cũng thích bơi."]], build: [["我", "tớ"], ["还", "còn"], ["喜欢", "thích"], ["打篮球。", "chơi bóng rổ"]], buildVi: "Tớ còn thích chơi bóng rổ." },
          { title: "Khen thật to: 太…了！", formula: ["太", "好", "了！"], image: img("w-tai"),
            vi: "Muốn nói “quá!”, đặt 太 ở trước và 了 ở sau, kẹp từ tả vào giữa như bánh mì kẹp.",
            arrows: [to("好", "太好了！", "Hay quá, tốt quá!"), to("大", "太大了！", "To quá!"), fix("太了好！", "太好了！", "了 đứng cuối cùng.")],
            ex: [["这个球太大了！", "Quả bóng này to quá!"]] },
        ],
        chain: { frame: "我喜欢___。", vi: "Nhìn hình, đổi môn thể thao, nói cả câu.", title: "Tớ thích môn này!", items: [["游泳", "Tớ thích bơi.", img("w-youyong")], ["打篮球", "Tớ thích chơi bóng rổ.", img("w-lanqiu")], ["踢足球", "Tớ thích đá bóng.", img("w-zuqiu")], ["运动", "Tớ thích thể thao.", img("w-yundong")]] },
        strokes: ["太", "打"],
      },
      {
        id: "2", time: "读一读 2", zh: "一起踢，好吗", tone: "yì qǐ tī hǎo ma", title: "Cho tớ đá cùng nhé?", say: "我和你们一起踢，好吗？",
        place: "Trên sân cỏ, các bạn đang đá bóng. Minh Minh cao nhất lớp đứng ngoài đường biên, muốn vào chơi cùng.", image: img("scene-2"), book: "Sách trang 8 và 9", map: "欢迎，欢迎！",
        dialogue: [
          ["mingming", "你喜欢踢足球？", "Cậu thích đá bóng à?"],
          ["xingxing", "我喜欢，我们每天都在学校踢足球。", "Tớ thích lắm, ngày nào bọn tớ cũng đá bóng ở trường."],
          ["mingming", "我和你们一起踢，好吗？", "Tớ đá cùng các cậu nhé?"],
          ["xingxing", "欢迎，欢迎！", "Hoan nghênh, hoan nghênh!"],
        ],
        words: [
          W("踢足球", "tī zú qiú", "cụm động từ", "đá bóng", "to play football", "thích túc cầu", "w-zuqiu", "我们一起踢足球吧。", "Mình cùng đá bóng đi.", "Chơi bằng chân thì dùng 踢. Chữ 踢 và 足 đều có hình bàn chân."),
          W("每", "měi", "đại từ", "mỗi", "every", "mỗi", "w-mei", "我每天都运动。", "Ngày nào tớ cũng vận động.", "每天 là mỗi ngày, 每个人 là mỗi người."),
          W("一起", "yì qǐ", "phó từ", "cùng nhau", "together", "nhất khởi", "w-yiqi", "我们一起玩！", "Mình cùng chơi!", "一起 đứng trước việc làm: 一起玩, 一起学习."),
          W("欢迎", "huān yíng", "động từ", "chào đón, hoan nghênh", "to welcome", "hoan nghênh", "w-huanying", "欢迎你！", "Chào mừng bạn!", "Có bạn mới đến thì nói 欢迎, 欢迎！"),
        ],
        grammar: [
          { title: "Ngày nào cũng: 每天都…", formula: ["我们", "每天", "都", "踢足球"], image: img("w-mei"),
            vi: "每天 là “mỗi ngày”. Đằng sau 每天 gần như luôn có 都, giống “ngày nào cũng”.",
            arrows: [to("我们踢足球。", "我们每天都踢足球。", "Thêm 每天都: ngày nào cũng đá."), fix("我们都每天踢足球。", "我们每天都踢足球。", "每天 trước, 都 sau."), to("我每天都游泳。", "我每天都学习。", "Đổi việc làm ở cuối câu.")],
            ex: [["我每天都运动。", "Ngày nào tớ cũng vận động."]], build: [["我们", "chúng tớ"], ["每天", "mỗi ngày"], ["都", "đều"], ["踢足球。", "đá bóng"]], buildVi: "Ngày nào chúng tớ cũng đá bóng." },
          { title: "Rủ bạn: 我和你一起…，好吗？", formula: ["我和你们", "一起", "踢", "好吗？"], image: img("scene-2"),
            vi: "Nói ai với ai trước, rồi 一起 (cùng nhau), rồi việc làm. Thêm 好吗？ ở cuối để hỏi “được không?”.",
            arrows: [to("我们踢足球。", "我们一起踢足球，好吗？", "Thêm 一起 và 好吗？ thành lời rủ."), fix("我踢一起和你们。", "我和你们一起踢。", "Khác tiếng Việt: “cùng các cậu” đứng trước “đá”."), to("一起踢，好吗？", "太好了！", "Đồng ý thật vui: 太好了！")],
            ex: [["我和你一起去，好吗？", "Tớ đi cùng cậu nhé?"]], build: [["我和你们", "tớ và các cậu"], ["一起", "cùng nhau"], ["踢，", "đá bóng"], ["好吗？", "được không"]], buildVi: "Tớ đá cùng các cậu nhé?" },
        ],
        pairTitle: "Hai bạn một cặp, rủ nhau chơi thể thao",
        pair: [["你喜欢什么运动？", "Bạn thích môn thể thao nào?"], ["我喜欢踢足球。", "Tớ thích đá bóng."], ["我们一起踢，好吗？", "Mình cùng đá nhé?"], ["太好了！欢迎，欢迎！", "Hay quá! Hoan nghênh, hoan nghênh!"]],
        strokes: ["每", "足"],
      },
      {
        id: "3", time: "玩一玩", zh: "打篮球，踢足球", tone: "dǎ lán qiú, tī zú qiú", title: "Đánh hay đá?", say: "打篮球，踢足球。",
        place: "Giữa sân, các đội thi nhau ghi bàn, còn đội cổ vũ thì vừa nhảy vừa đọc vè.", image: img("scene-3"), book: "Sách trang 10 và 11", map: "篮球篮球，打打打。",
        words: [], grammar: [],
        match: { vi: "Từ nào đi với từ nào?", pairs: [{ l: "打", r: "篮球", say: "打篮球", vi: "chơi bóng rổ" }, { l: "踢", r: "足球", say: "踢足球", vi: "đá bóng" }, { l: "欢迎", r: "新老师", say: "欢迎新老师！", vi: "Chào mừng thầy cô mới!" }] },
        game: { zh: "打还是踢？", vi: "Đánh hay đá?", lead: "Đọc câu, chọn từ còn thiếu. Chọn đúng là bóng bay vào lưới, đội mình được một điểm!", cls: "on-pale" },
        chant: { zh: "篮球歌", vi: "Bài vè bóng rổ, bóng đá", how: "Đọc 打打打 thì vỗ tay ba cái, đọc 踢踢踢 thì đá chân ba cái. Câu cuối nắm tay nhau.",
          lines: [
            { zh: "篮球篮球，打打打，", vi: "Bóng rổ, bóng rổ, đập đập đập,", image: img("w-lanqiu") }, { zh: "足球足球，踢踢踢。", vi: "bóng đá, bóng đá, đá đá đá.", image: img("w-zuqiu") },
            { zh: "打篮球，踢足球，", vi: "Chơi bóng rổ, đá bóng,", image: img("scene-3") }, { zh: "我们都有好身体。", vi: "chúng mình ai cũng khỏe.", image: img("w-yundong") },
            { zh: "还有游泳、说汉语，", vi: "Còn bơi, còn nói tiếng Trung,", image: img("w-youyong") }, { zh: "每天运动和学习。", vi: "ngày nào cũng tập và học.", image: img("w-mei") },
            { zh: "欢迎你也来参加，", vi: "Mời bạn cũng đến tham gia,", image: img("w-huanying") }, { zh: "好朋友们在一起。", vi: "bạn tốt luôn ở bên nhau.", image: img("w-yiqi") },
          ] },
        strokes: ["球", "一"],
      },
      {
        id: "4", time: "小故事", zh: "两个朋友", tone: "liǎng ge péng you", title: "Truyện: Hai người bạn", say: "好朋友一起玩，真高兴！",
        place: "Gấu trúc cao ơi là cao, mèo con bé tí xíu. Hai bạn chơi bóng rổ với nhau thì sao nhỉ?", image: img("st-6"), book: "Sách trang 11", map: "我们一起去打篮球，好吗？",
        words: [], grammar: [], strokes: ["起", "友"],
        story: { zh: "两个朋友", vi: "Hai người bạn", after: "Đóng vai: hai bạn một cặp, một bạn cao làm gấu trúc, một bạn thấp làm mèo con. Diễn lại hình 3 đến hình 6.",
          panels: [
            { image: img("st-1"), lines: [["", "熊猫和小猫，名字里都有“猫”，他们是好朋友。", "Gấu trúc và mèo con, trong tên đều có chữ 猫, hai bạn là bạn thân."]] },
            { image: img("st-2"), lines: [["", "熊猫个子高，小猫个子矮。", "Gấu trúc cao, mèo con thấp."]] },
            { image: img("st-3"), lines: [["panda", "我们一起去打篮球，好吗？", "Mình cùng đi chơi bóng rổ nhé?"], ["cat", "好啊！", "Được đấy!"]] },
            { image: img("st-4"), lines: [["cat", "太高了……", "Cao quá…"]] },
            { image: img("st-5"), lines: [["panda", "没关系，我们一起来。", "Không sao, mình cùng làm nào."]] },
            { image: img("st-6"), lines: [["cat", "太好了！", "Tuyệt quá!"], ["panda", "好朋友一起玩，真高兴！", "Bạn thân chơi cùng nhau, vui thật!"]] },
          ] },
      },
      {
        id: "5", time: "练一练", zh: "对不对", tone: "duì bu duì", title: "Làm bài kiểm tra trong sách", say: "我每天都运动。",
        place: "Trước khi lên nhận huy chương, cả đội ngồi nghỉ và làm bài kiểm tra trong sách.", image: img("scene-5"), book: "Sách trang 12", map: "太热了，我们去游泳，好吗？",
        words: [], grammar: [], strokes: [],
        listen: { how: "pics", pics: [["A", img("t-a"), "cô bắt tay một bạn học sinh mới"], ["B", img("t-b"), "hai người đội mũ bơi"], ["C", img("t-c"), "bạn trai chơi bóng rổ"], ["D", img("t-d"), "bạn đá bóng"]],
          items: [
            { talk: [["m", "我叫王乐，我是中国人。", "Tớ tên là Vương Lạc, tớ là người Trung Quốc."], ["w", "欢迎你来我们学校学习。", "Chào mừng em đến trường chúng ta học."]], a: "A", why: "Cô bắt tay chào đón học sinh mới: 欢迎你." },
            { talk: [["m", "你喜欢什么运动？", "Bạn thích môn thể thao nào?"], ["w", "我喜欢踢足球。", "Tớ thích đá bóng."]], a: "D", why: "踢足球 là đá bóng." },
            { talk: [["m", "你弟弟在家吗？", "Em trai cậu có nhà không?"], ["w", "不在，他打篮球去了。", "Không, em ấy đi chơi bóng rổ rồi."]], a: "C", why: "打篮球 là chơi bóng rổ." },
            { talk: [["m", "太热了，我们去游泳，好吗？", "Nóng quá, mình đi bơi nhé?"], ["w", "好，我们一起去。", "Được, mình cùng đi."]], a: "B", why: "Hai người đội mũ bơi, chuẩn bị xuống nước." },
          ] },
        read: { how: "pics", pics: [["A", img("t-e"), "bạn gái mở cửa"], ["B", img("t-f"), "bạn trai cầm bóng rổ"], ["C", img("t-g"), "các bạn đang bơi"], ["D", img("t-h"), "bạn trai tập thể dục trên sàn"]],
          items: [
            { talk: [["b", "你去打篮球吗？", "Cậu đi chơi bóng rổ không?"], ["g", "现在？走，一起去。", "Bây giờ à? Đi, mình cùng đi."]], a: "B", why: "Bạn trai cầm bóng rổ rủ đi chơi." },
            { talk: [["w", "游泳累不累？", "Bơi có mệt không?"], ["b", "不累，我们每天都游60分钟。", "Không mệt, ngày nào bọn cháu cũng bơi 60 phút."]], a: "C", why: "Hình C có các bạn đang bơi." },
            { talk: [["g", "请进，欢迎来我家玩儿。", "Mời vào, chào mừng bạn đến nhà tớ chơi."], ["b", "谢谢你。", "Cảm ơn cậu."]], a: "A", why: "Bạn gái đứng ở cửa đón khách." },
            { talk: [["b", "我每天都运动。", "Ngày nào tớ cũng vận động."], ["g", "我也是。", "Tớ cũng thế."]], a: "D", why: "Bạn trai đang tập thể dục." },
          ] },
        tricky: [["q", "qiú, qǐ", "Gần “ch” tiếng Việt nhưng bật hơi mạnh, môi cười.", "球"], ["x", "xǐ huan", "Hơi nhẹ qua kẽ răng, môi cười.", "喜欢"], ["ü", "zú, yùn", "zú là “u” thật; yùn là “ü”, phải chu môi.", "运动"], ["uan", "huān yíng", "Đọc liền “hu-an”, giọng cao và bằng.", "欢迎"]],
      },
    ],

    walk: {
      intro: "Đóng vai Minh Minh trong ngày hội thể thao. Mỗi câu đúng được một tấm huy chương.", got: "Đúng rồi, thêm một tấm huy chương!",
      stops: [
        { time: "Bể bơi", vi: "Gặp bạn mới. Muốn biết bạn thích môn nào, hỏi gì?", a: "你喜欢什么运动？", o: ["你喜欢吃什么？", "你几年级？"] },
        { time: "Sân bóng rổ", vi: "Bạn thích bơi, còn thích cả bóng rổ. Bạn nói thế nào?", a: "我喜欢游泳，还喜欢打篮球。", o: ["我喜欢游泳，还喜欢踢篮球。", "我不喜欢打篮球。"] },
        { time: "Sân cỏ", vi: "Ngày nào các bạn cũng đá bóng. Câu nào đúng?", a: "我们每天都踢足球。", o: ["我们都每天踢足球。", "我们每天都打足球。"] },
        { time: "Đường biên", vi: "Muốn vào đá cùng các bạn. Hỏi thế nào?", a: "我和你们一起踢，好吗？", o: ["我踢一起和你们。", "你们踢足球吗？"] },
        { time: "Đội bóng", vi: "Có bạn mới xin vào đội. Đón bạn thế nào?", a: "欢迎，欢迎！", o: ["再见！", "太累了！"] },
        { time: "Bục trao giải", vi: "Đội mình thắng rồi! Reo lên thế nào?", a: "太好了！", o: ["太高了……", "没关系。"] },
      ],
      all: "Đủ sáu tấm huy chương, vô địch rồi!", some: "Được {n} huy chương. Thi lại một vòng để lấy đủ sáu tấm nhé.",
    },
    cando: [["Hỏi bạn thích môn thể thao nào.", "你喜欢什么运动？"], ["Kể hai môn mình thích.", "我喜欢游泳，还喜欢打篮球。"], ["Nói ngày nào mình cũng làm gì.", "我每天都运动。"], ["Rủ bạn chơi cùng.", "我和你们一起踢，好吗？"], ["Chào đón bạn mới.", "欢迎，欢迎！"]],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Muốn hỏi bạn thích môn thể thao nào, nói gì?", a: "你喜欢什么运动？", o: ["你喜欢什么老师？", "你会不会游泳？"] },
      { id: "q2", l: 1, mode: "listen", say: "我喜欢游泳，还喜欢打篮球。", q: "Nghe. Bạn ấy thích những môn nào?", a: "bơi và bóng rổ", o: ["bơi và bóng đá", "chỉ bóng rổ"] },
      { id: "q3", l: 1, mode: "order", q: "Tớ còn thích chơi bóng rổ.", a: ["我", "还", "喜欢", "打篮球。"] },
      { id: "q4", l: 1, mode: "tone", say: "运动", q: "Nghe và chọn pinyin đúng.", a: "yùndòng", o: ["yúndòng", "yùndōng"] },
      { id: "q5", l: 1, mode: "mc", q: "Quả bóng to quá! Nói thế nào?", a: "太大了！", o: ["太了大！", "大太了！"], why: "太 đứng trước, 了 đứng cuối." },
      { id: "q6", l: 2, mode: "mc", q: "“Đá bóng” là từ nào?", a: "踢足球", o: ["打篮球", "打足球"], why: "Bóng đá chơi bằng chân: 踢." },
      { id: "q7", l: 2, mode: "order", q: "Ngày nào chúng tớ cũng đá bóng.", a: ["我们", "每天", "都", "踢足球。"] },
      { id: "q8", l: 2, mode: "listen", say: "我和你们一起踢，好吗？", q: "Nghe. Bạn ấy muốn gì?", a: "vào đá bóng cùng", o: ["về nhà", "xem đá bóng một mình"] },
      { id: "q9", l: 2, mode: "mc", q: "Bạn mới đến lớp. Nói gì để đón bạn?", a: "欢迎你！", o: ["没关系。", "太累了！"] },
      { id: "q10", l: 2, mode: "tone", say: "一起", q: "Nghe và chọn pinyin đúng.", a: "yìqǐ", o: ["yīqì", "yíqí"] },
      { id: "q11", l: 2, mode: "tf", q: "每天 nghĩa là “hôm nay”.", a: "Sai", why: "每天 là mỗi ngày. Hôm nay là 今天." },
      { id: "q12", l: 3, mode: "mc", q: "Từ nào đi với 篮球？", a: "打", o: ["踢", "吃"] },
      { id: "q13", l: 3, mode: "listen", say: "足球足球，踢踢踢。", q: "Nghe bài vè. Quả bóng nào đây?", a: "bóng đá", o: ["bóng rổ", "bóng bay"] },
      { id: "q14", l: 3, mode: "mc", q: "Đọc tiếp bài vè: 打篮球，踢足球，…", a: "我们都有好身体。", o: ["好朋友们在一起。", "每天运动和学习。"] },
      { id: "q15", l: 3, mode: "tf", q: "踢 dùng cho môn chơi bằng chân.", a: "Đúng", why: "Chữ 踢 có hình bàn chân 足 bên trái." },
      { id: "q16", l: 4, mode: "mc", q: "Trong truyện, ai cao?", a: "熊猫", o: ["小猫", "小狗"] },
      { id: "q17", l: 4, mode: "listen", say: "没关系，我们一起来。", q: "Nghe. Gấu trúc nói gì với mèo con?", a: "Không sao, mình cùng làm.", o: ["Cao quá, về thôi.", "Cậu thấp quá."] },
      { id: "q18", l: 4, mode: "mc", q: "Tên gấu trúc và mèo con đều có chữ nào?", a: "猫", o: ["好", "高"], why: "熊猫 và 小猫 đều có 猫." },
      { id: "q19", l: 4, mode: "order", q: "Mình cùng đi chơi bóng rổ nhé?", a: ["我们", "一起", "去打篮球，", "好吗？"] },
      { id: "q20", l: 4, mode: "tf", q: "Cuối truyện, mèo con buồn vì rổ cao quá.", a: "Sai", why: "Gấu trúc bế mèo con lên, hai bạn ném trúng và rất vui." },
      { id: "q21", l: 5, mode: "listen", say: "太热了，我们去游泳，好吗？", q: "Nghe. Trời nóng, họ rủ nhau làm gì?", a: "đi bơi", o: ["đá bóng", "chơi bóng rổ"] },
      { id: "q22", l: 5, mode: "mc", q: "Có người hỏi 你弟弟在家吗？ Em đi chơi bóng rổ rồi. Đáp thế nào?", a: "不在，他打篮球去了。", o: ["在，他在家。", "他喜欢你。"] },
      { id: "q23", l: 5, mode: "mc", q: "Bạn đến nhà mình chơi. Mở cửa và nói gì?", a: "请进，欢迎来我家玩儿。", o: ["再见！", "我每天都运动。"] },
      { id: "q24", l: 5, mode: "tone", say: "欢迎", q: "Nghe và chọn pinyin đúng.", a: "huānyíng", o: ["huányīng", "huànyíng"] },
    ],
    /* the kick-or-hit game: the sentence, its verb, the meaning */
    kick: [["我喜欢___篮球。", "打", "Tớ thích chơi bóng rổ.", "w-lanqiu"], ["我们每天都___足球。", "踢", "Ngày nào chúng tớ cũng đá bóng.", "w-zuqiu"], ["太热了，去___吧！", "游泳", "Nóng quá, đi bơi thôi!", "w-youyong"], ["弟弟___篮球去了。", "打", "Em trai đi chơi bóng rổ rồi.", "t-c"], ["一起___足球，好吗？", "踢", "Cùng đá bóng nhé?", "scene-2"], ["她们喜欢___。", "游泳", "Các bạn ấy thích bơi.", "t-g"]],
    extraSay: ["我喜欢打篮球。", "太热了，去游泳吧！", "弟弟打篮球去了。", "一起踢足球，好吗？", "她们喜欢游泳。", "打", "踢"],
  };
})();
