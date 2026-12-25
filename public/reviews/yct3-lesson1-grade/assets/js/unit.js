/* YCT 3 (YCT标准教程 3), Lesson 1: 我三年级。 All content of the review page and the presentation. Source: the warm-up on book pages 1–2 and Lesson 1 on pages 3–7,
   test script on page 68 and answers on page 70. For children of about 6 to 10.
   From the book: the warm-up tasks, the key sentences, the 9 new words, both "Let's read" texts, the desk sign, the chant and the test.
   Written for this page: the first-day-of-school story around them, the grammar steps, the extra sentences, the review walk, the questions and every Vietnamese line. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "yct3-lesson1-grade", course: "YCT 3", lesson: "Bài 1", kit: ["yct-parts"],
      title: "我三年级。", titlePy: "wǒ sān nián jí", titleVi: "Tớ học lớp ba.",
      hero: "你几年级？", heroPy: "nǐ jǐ nián jí", line: "Năm học mới bắt đầu rồi! Nguyệt Nguyệt lên lớp ba, còn Tinh Tinh đang đi tìm lớp tiếng Trung của mình.",
      about: "Ôn lại YCT 2, hỏi và nói mình học lớp mấy với 几年级, kể lớp mình có gì với 都 và 还有, giới thiệu cô giáo, thầy giáo, đọc bài vè 一年级、二年级 và tự làm biển tên để bàn. Trang làm theo ngày đầu năm học: bảng phấn xanh, bút chì vàng và biển tên giấy gấp.",
      theme: "#1f5c4d", navLabel: "Hộp bút chì", startLabel: "Vào lớp thôi", home: "../../index.html",
    },
    design: {
      concept: "the first morning of a new school year: a green chalkboard with chalk writing, paper stickers and a folded desk sign that the child fills in",
      navigation: "a wooden pencil box: one pencil per part, the open one is pulled up and yellow",
      signature: "the desk sign maker from the book: name, boy or girl, grade, class and favourite lesson on a folded card, which then reads itself aloud",
      fonts: ["Patrick Hand", "LXGW WenKai GB", "Andika"],
      palette: ["#1f5c4d", "#12352d", "#eef6ee", "#ffc93c", "#ff6f59", "#d9a066"],
      motifs: ["chalk lines", "pencils", "folded paper", "round stickers"],
    },
    hero: { image: img("hero"), focus: "50% 40%" },

    lexicon: {
      /* earlier lessons */ "力": "lì", "你好": "nǐ hǎo", "你们": "nǐ men", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "李": "Lǐ", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "天": "tiān", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "妈妈": "mā ma", "的": "de", "这": "zhè", "她": "tā", "吗": "ma", "多少": "duō shao", "复习": "fù xí", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "两": "liǎng", "书": "shū", "三": "sān", "五": "wǔ", "六": "liù", "八": "bā", "今天": "jīn tiān", "不喜欢": "bù xǐ huan", "今": "jīn", "会": "huì", "去": "qù", "明": "míng", "看": "kàn", "点": "diǎn", "在": "zài", "电": "diàn", "房间": "fáng jiān", "学校": "xué xiào", "作": "zuò", "这儿": "zhè r", "钱": "qián", "少": "shǎo", "苹果": "píng guǒ", "果": "guǒ", "还是": "hái shì", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "和": "hé", "爸爸": "bà ba", "没有": "méi yǒu", "几岁": "jǐ suì", "呢": "ne", "岁": "suì", "不会": "bú huì", "电话": "diàn huà", "他们": "tā men", "坐": "zuò", "上": "shàng", "医生": "yī shēng", "桌": "zhuō", "学习": "xué xí", "读": "dú", "歌": "gē", "电视": "diàn shì", "友": "yǒu", "朋": "péng", "医": "yī", "起床": "qǐ chuáng", "睡觉": "shuì jiào", "睡": "shuì", "昨天": "zuó tiān", "对": "duì", "说": "shuō", "要": "yào", "小朋友": "xiǎo péng yǒu", "觉": "jiào", "床": "chuáng", "院": "yuàn", "天气": "tiān qì", "冷": "lěng", "来": "lái", "喝": "hē", "热": "rè", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "打": "dǎ", "四": "sì", "月": "yuè", "茶": "chá", "明天": "míng tiān", "年": "nián", "说话": "shuō huà", "话": "huà", "字": "zì", "汉语": "Hàn yǔ", "早": "zǎo", "她们": "tā men", "晚": "wǎn", "很多": "hěn duō", "同学们": "tóng xué men", "北京": "Běi jīng", "北": "běi", "京": "jīng", "名字": "míng zi", "名": "míng", "叫": "jiào", "哥哥": "gē ge", "面条儿": "miàn tiáo r", "事": "shì", "只": "zhī", "猫": "māo", "小猫": "xiǎo māo", "狗": "gǒu", "小狗": "xiǎo gǒu", "游": "yóu", "间": "jiān", "教": "jiào", "起": "qǐ", "书包": "shū bāo", "面": "miàn", "爸": "bà", "比": "bǐ", "笔": "bǐ", "词": "cí", "看一看": "kàn yi kàn", "身": "shēn", "色": "sè", "条": "tiáo", "鱼": "yú", "儿": "ér", "绿": "lǜ", "乐": "lè", "画": "huà", "画画": "huà huà", "我们班": "wǒ men bān", "你们班": "nǐ men bān", "小李": "Xiǎo Lǐ", "房": "fáng", "孩": "hái", "包": "bāo", "几年": "jǐ nián", "长": "cháng", "两年": "liǎng nián", "一年": "yì nián", "奶奶": "nǎi nai", "客气": "kè qi", "子": "zi", "级": "jí", "游戏": "yóu xì", "什": "shén", "么": "me", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "我的": "wǒ de", "你的": "nǐ de", "你看": "nǐ kàn", "校": "xiào", "姐": "jiě", "练": "liàn", "片": "piàn", "三年": "sān nián", "六年": "liù nián", "作业": "zuò yè", "准": "zhǔn", "星": "xīng", "几点": "jǐ diǎn", "苹": "píng", "喜": "xǐ", "欢": "huān", "昨": "zuó", "汉": "hàn", "同事": "tóng shì", "天天": "tiān tiān", "体": "tǐ", "邻": "lín", "音乐": "yīn yuè", "邻居": "lín jū", "视": "shì", "熊猫": "xióng māo", "熊": "xióng", "脚": "jiǎo", "八点": "bā diǎn", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "阿姨": "ā yí", "叔叔": "shū shu", "体育": "tǐ yù", "程": "chéng", "护": "hù", "护士": "hù shi", "房东": "fáng dōng", "美": "měi", "香": "xiāng", "象": "xiàng", "强": "qiáng", "老虎": "lǎo hǔ", "明天见": "míng tiān jiàn", "猴子": "hóu zi", "标准": "biāo zhǔn", "不对": "bú duì", "面条": "miàn tiáo", "芳": "fāng", "蕉": "jiāo", "妹": "mèi", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "伟强": "Wěi qiáng", "伟": "wěi", "对不对": "duì bu duì", "乌": "wū", "龟": "guī", "蜥蜴": "xī yì", "蜈蚣": "wú gōng", "东": "dōng", "弟": "dì", "教程": "jiào chéng", "西": "xī", "这是": "zhè shì", "三年级": "sān nián jí",
      "年级": "nián jí", "课": "kè", "都": "dōu", "班": "bān", "张": "Zhāng", "还": "hái", "新": "xīn", "男": "nán", "女": "nǚ",
      "几年级": "jǐ nián jí", "汉语课": "Hàn yǔ kè", "张老师": "Zhāng lǎo shī", "还有": "hái yǒu", "还要": "hái yào", "两个": "liǎng ge", "一个": "yí ge", "这两个": "zhè liǎng ge", "几个": "jǐ ge", "三个": "sān ge",
      "男老师": "nán lǎo shī", "女老师": "nǚ lǎo shī", "新老师": "xīn lǎo shī", "男的": "nán de", "女的": "nǚ de", "新的": "xīn de", "男同学": "nán tóng xué", "女同学": "nǚ tóng xué", "新书包": "xīn shū bāo", "新东西": "xīn dōng xi", "东西": "dōng xi",
      "音乐课": "yīn yuè kè", "体育课": "tǐ yù kè", "美术课": "měi shù kè", "上课": "shàng kè", "看电视": "kàn diàn shì", "画画儿": "huà huà r", "打电话": "dǎ diàn huà",
      "不客气": "bú kè qi", "对不起": "duì bu qǐ", "桌子": "zhuō zi", "椅子": "yǐ zi", "早上": "zǎo shang", "晚上": "wǎn shang", "好吃": "hǎo chī", "好喝": "hǎo hē", "里面": "lǐ miàn", "喜欢": "xǐ huan", "喜欢不喜欢": "xǐ huan bu xǐ huan", "会不会": "huì bu huì", "有没有": "yǒu méi yǒu",
      "绿色": "lǜ sè", "多少钱": "duō shao qián", "包子": "bāo zi", "香蕉": "xiāng jiāo", "不在": "bú zài", "桌子上": "zhuō zi shang", "一个月": "yí ge yuè", "一只": "yì zhī", "了": "le", "妹妹": "mèi mei", "弟弟": "dì di", "姐姐": "jiě jie", "我们都": "wǒ men dōu",
      "热身": "rè shēn", "铅笔": "qiān bǐ", "田": "tián", "里": "lǐ", "名片": "míng piàn", "儿歌": "ér gē", "读一读": "dú yi dú", "练一练": "liàn yi liàn", "说一说": "shuō yi shuō",
    },

    cast: {
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: face("xingxing"), voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: face("yueyue"), voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "热身", zh: "你好，新朋友", tone: "nǐ hǎo", title: "Khởi động: nhớ lại YCT 2", say: "你叫什么名字？",
        place: "Sáng đầu tiên của năm học, cả lớp ngồi thành vòng tròn, làm quen với bạn mới và ôn lại những chữ đã học.", image: img("scene-1"), book: "Sách trang 1 và 2",
        map: "你会不会画画儿？",
        words: [], grammar: [], strokes: [],
        say2: { zh: "看一看", vi: "Trong hình là gì nhỉ?", lead: "Nhìn từng hình, nói thật to bằng tiếng Trung, rồi chạm để nghe xem mình nói đúng chưa.", cls: "on-pale",
          frames: [["词", "___", "___"]],
          items: [
            { w: "脚", vi: "bàn chân", image: img("i-foot") }, { w: "哥哥和弟弟", vi: "anh trai và em trai", image: img("i-brothers") }, { w: "铅笔", vi: "bút chì", image: img("i-pencil") }, { w: "绿色", vi: "màu xanh lá", image: img("i-green") },
            { w: "房间", vi: "căn phòng", image: img("i-room") }, { w: "打电话", vi: "gọi điện thoại", image: img("i-phone") }, { w: "茶", vi: "trà", image: img("i-tea") }, { w: "冷", vi: "lạnh", image: img("i-cold") },
            { w: "说话", vi: "nói chuyện", image: img("i-talk") }, { w: "画画儿", vi: "vẽ tranh", image: img("i-draw") }, { w: "看电视", vi: "xem ti vi", image: img("i-tv") }, { w: "钱", vi: "tiền", image: img("i-money") },
          ] },
        fill: [
          ["___客气！", "不", "Không có gì! (và 对不起: xin lỗi)"], ["桌___", "子", "cái bàn (và 椅子: cái ghế)"], ["早___", "上", "buổi sáng (và 晚上: buổi tối)"], ["小___生", "学", "học sinh tiểu học (và 学习: học tập)"],
          ["___院", "医", "bệnh viện (và 医生: bác sĩ)"], ["里___", "面", "bên trong (và 面条儿: mì)"], ["___吃", "好", "ngon (và 好喝: uống ngon)"], ["昨___", "天", "hôm qua (và 天气: thời tiết)"],
        ],
        look: [
          { image: img("i-weather"), zh: "今天天气很___。", a: "好", vi: "Hôm nay thời tiết rất đẹp." },
          { image: img("i-buns"), zh: "一个包子___？", a: "多少钱", vi: "Một cái bánh bao bao nhiêu tiền?" },
          { image: img("i-pup"), zh: "你家有没有___？", a: "小狗", vi: "Nhà bạn có cún con không?" },
          { image: img("i-home"), zh: "姐姐昨天没有去___。", a: "学校", vi: "Hôm qua chị không đến trường." },
          { image: img("i-train"), zh: "爸爸去北京一个___了。", a: "月", vi: "Bố đi Bắc Kinh được một tháng rồi." },
        ],
        pairTitle: "Hỏi ba bạn trong lớp, mỗi bạn đủ năm câu",
        pair: [["你叫什么名字？", "Bạn tên là gì?"], ["你早上几点起床？", "Buổi sáng mấy giờ bạn dậy?"], ["你晚上几点睡觉？", "Buổi tối mấy giờ bạn đi ngủ?"], ["你喜欢不喜欢看电视？", "Bạn có thích xem ti vi không?"], ["你会不会画画儿？", "Bạn có biết vẽ không?"]],
      },
      {
        id: "2", time: "读一读 1", zh: "你几年级", tone: "nǐ jǐ nián jí", title: "Cậu học lớp mấy?", say: "你几年级？",
        place: "Trước cửa phòng học tiếng Trung, Tinh Tinh đeo ba lô mới, gặp Nguyệt Nguyệt đang ôm sách.", image: img("scene-2"), book: "Sách trang 3 và 4",
        map: "我三年级。",
        dialogue: [
          ["xingxing", "你几年级？", "Cậu học lớp mấy?"],
          ["yueyue", "我三年级。", "Tớ học lớp ba."],
          ["xingxing", "三年级有汉语课吗？", "Lớp ba có tiết tiếng Trung không?"],
          ["yueyue", "有，一年级、二年级和三年级都有汉语课。", "Có, lớp một, lớp hai và lớp ba đều có tiết tiếng Trung."],
        ],
        words: [
          { zh: "年级", py: "nián jí", pos: "danh từ", vi: "lớp, khối lớp", en: "grade", hv: "niên cấp", image: img("w-nianji"), ex: [["我三年级。", "Tớ học lớp ba."]], note: "Số đứng trước 年级: 三年级 là lớp ba. Hỏi thì nói 几年级？" },
          { zh: "课", py: "kè", pos: "danh từ", vi: "tiết học, môn học", en: "class; lesson", hv: "khóa", image: img("w-ke"), ex: [["三年级有汉语课。", "Lớp ba có tiết tiếng Trung."]], note: "Tên môn đứng trước: 汉语课 là tiết tiếng Trung." },
          { zh: "都", py: "dōu", pos: "phó từ", vi: "đều, tất cả", en: "both; all", hv: "đô", image: img("w-dou"), ex: [["我们都有汉语课。", "Chúng tớ đều có tiết tiếng Trung."]], note: "Kể ai trước, rồi mới nói 都: tất cả những người vừa kể." },
        ],
        grammar: [
          { title: "Hỏi và nói lớp mấy: số + 年级", formula: ["我", "三", "年级"], image: img("w-nianji"),
            vi: "Tiếng Trung không cần chữ “học”. Nói 我, rồi số, rồi 年级. Hỏi thì thay số bằng 几.",
            arrows: [
              { from: "我三年级。", to: "你几年级？", why: "Hỏi bạn: thay số bằng 几." },
              { from: "我年级三。", to: "我三年级。", why: "Số đứng trước 年级, ngược với “lớp ba”.", fix: true },
              { from: "我三年级。", to: "我四年级。", why: "Lớp nào thì đổi số đó." },
            ],
            ex: [["我四年级。", "Tớ học lớp bốn."]],
            build: [["你", "cậu"], ["几", "mấy"], ["年级？", "lớp"]], buildVi: "Cậu học lớp mấy?" },
          { title: "… đều có: A 和 B 都有…", formula: ["二年级", "和", "三年级", "都", "有汉语课"], image: img("w-dou"),
            vi: "Kể hết các lớp trước, rồi nói 都 (đều), cuối cùng là 有 (có). Giống “lớp hai và lớp ba đều có”.",
            arrows: [
              { from: "二年级有汉语课。", to: "二年级和三年级都有汉语课。", why: "Hai lớp cùng có: thêm 都 trước 有." },
              { from: "都我们有汉语课。", to: "我们都有汉语课。", why: "都 đứng sau người, trước 有.", fix: true },
              { from: "我们都有汉语课。", to: "我们都没有汉语课。", why: "Tất cả cùng không có: 都没有." },
            ],
            ex: [["我们都有汉语课。", "Chúng tớ đều có tiết tiếng Trung."]],
            build: [["我们", "chúng tớ"], ["都", "đều"], ["有", "có"], ["汉语课。", "tiết tiếng Trung"]], buildVi: "Chúng tớ đều có tiết tiếng Trung." },
        ],
        chain: { frame: "我___。", vi: "Đổi lớp, nói cả câu.", title: "Cậu học lớp mấy?", items: [["一年级", "Tớ học lớp một.", img("i-g1")], ["二年级", "Tớ học lớp hai.", img("i-g2")], ["三年级", "Tớ học lớp ba.", img("i-g3")], ["六年级", "Tớ học lớp sáu.", img("i-g6")]] },
        strokes: ["年", "都"],
      },
      {
        id: "3", time: "读一读 2", zh: "两个张老师", tone: "liǎng ge Zhāng lǎo shī", title: "Lớp tớ có hai thầy cô Trương", say: "我们班有两个张老师。",
        place: "Trên trang web của trường có ảnh lớp mới và hai thầy cô mới. Nguyệt Nguyệt đọc cho cả nhà nghe.", image: img("scene-3"), book: "Sách trang 3 và 4",
        map: "一个是男老师，还有一个是女老师。", letter: "Trang web của trường: chạm từng câu để nghe.",
        dialogue: [
          ["yueyue", "我们班有两个张老师，", "Lớp tớ có hai thầy cô họ Trương,"],
          ["yueyue", "一个是男老师，", "một người là thầy giáo,"],
          ["yueyue", "还有一个是女老师，", "còn một người là cô giáo,"],
          ["yueyue", "他们都是新老师。", "cả hai đều là thầy cô mới."],
        ],
        words: [
          { zh: "班", py: "bān", pos: "danh từ", vi: "lớp (nhóm bạn học cùng)", en: "class", hv: "ban", image: img("w-ban"), ex: [["我们班有两个张老师。", "Lớp tớ có hai thầy cô Trương."]], note: "年级 là khối lớp, 班 là lớp của mình: 三年级一班 là lớp ba, ban một." },
          { zh: "张", py: "Zhāng", pos: "tên riêng", vi: "họ Trương", en: "a family name", hv: "Trương", image: img("w-zhang"), ex: [["他是张老师。", "Thầy ấy là thầy Trương."]], note: "Họ đứng trước 老师: 张老师." },
          { zh: "还", py: "hái", pos: "phó từ", vi: "còn, còn nữa", en: "also; still", hv: "hoàn", image: img("w-hai"), ex: [["还有一个是女老师。", "Còn một người là cô giáo."]], note: "Kể thêm một thứ nữa thì nói 还有." },
          { zh: "新", py: "xīn", pos: "tính từ", vi: "mới", en: "new", hv: "tân", image: img("w-xin"), ex: [["他们都是新老师。", "Họ đều là thầy cô mới."]], note: "新 đứng trước đồ vật hay người: 新书包 là cặp sách mới." },
          { zh: "男", py: "nán", pos: "tính từ", vi: "nam, con trai", en: "male", hv: "nam", image: img("w-nan"), ex: [["一个是男老师。", "Một người là thầy giáo."]], note: "Chữ 男 có 田 (ruộng) ở trên và 力 (sức) ở dưới." },
          { zh: "女", py: "nǚ", pos: "tính từ", vi: "nữ, con gái", en: "female", hv: "nữ", image: img("w-nv"), ex: [["她是女老师。", "Cô ấy là cô giáo."]], note: "Chu môi lại khi đọc nǚ. Chữ 她, 妈, 姐 đều có 女." },
        ],
        grammar: [
          { title: "Kể từng người: 一个是…，还有一个是…", formula: ["一个是…", "还有一个是…"], image: img("w-hai"),
            vi: "Có hai người thì kể một người trước, rồi 还有一个 (còn một người nữa).",
            arrows: [
              { from: "一个是男老师。", to: "一个是男老师，还有一个是女老师。", why: "Kể thêm người thứ hai: 还有一个是…" },
              { from: "有还一个是女老师。", to: "还有一个是女老师。", why: "还 đứng trước 有.", fix: true },
            ],
            ex: [["一个是男老师，还有一个是女老师。", "Một người là thầy, còn một người là cô."]],
            build: [["还有", "còn có"], ["一个", "một người"], ["是", "là"], ["女老师。", "cô giáo"]], buildVi: "Còn một người là cô giáo." },
          { title: "Hai người: 两个, không phải 二个", formula: ["两", "个", "张老师"], image: img("scene-3"),
            vi: "Đếm người, đếm đồ vật thì “hai” là 两. Chữ 二 chỉ dùng khi đếm số hoặc nói 二年级.",
            arrows: [
              { from: "二个老师", to: "两个老师", why: "Có 个 đi sau thì dùng 两.", fix: true },
              { from: "两年级", to: "二年级", why: "Lớp hai là lớp số 2 nên dùng 二.", fix: true },
              { from: "一个老师", to: "两个老师", why: "Thêm một người: 一 thành 两." },
            ],
            ex: [["我们班有两个张老师。", "Lớp tớ có hai thầy cô Trương."]] },
          { title: "都是: đều là", formula: ["他们", "都", "是", "新老师"], image: img("w-xin"),
            vi: "Hai người giống nhau thì nói 他们都是…: họ đều là…",
            arrows: [
              { from: "他们是新老师。", to: "他们都是新老师。", why: "Thêm 都 trước 是: cả hai người." },
              { from: "他们是都新老师。", to: "他们都是新老师。", why: "都 đứng trước 是.", fix: true },
            ],
            ex: [["他们都是新老师。", "Họ đều là thầy cô mới."]],
            build: [["他们", "họ"], ["都", "đều"], ["是", "là"], ["新老师。", "thầy cô mới"]], buildVi: "Họ đều là thầy cô mới." },
        ],
        strokes: ["新", "男", "女"],
      },
      {
        id: "4", time: "说一说", zh: "我的名片", tone: "wǒ de míng piàn", title: "Làm biển tên, đọc bài vè", say: "我们都来学汉语。",
        place: "Giờ thủ công: mỗi bạn gấp một biển tên để bàn, rồi cả lớp vỗ tay đọc bài vè về sáu lớp học.", image: img("scene-4"), book: "Sách trang 5 và 6",
        map: "我是女同学。",
        dialogue: [
          ["yueyue", "你们班有几个老师？", "Lớp cậu có mấy thầy cô?"],
          ["xingxing", "有三个老师。", "Có ba thầy cô."],
          ["yueyue", "是男老师，还是女老师？", "Là thầy hay là cô?"],
          ["xingxing", "一个是男老师，两个是女老师。", "Một thầy, hai cô."],
        ],
        words: [], grammar: [],
        game: { zh: "我的名片", vi: "Biển tên để bàn của mình", lead: "Chọn lớp, chọn môn mình thích. Xong thì bấm “Đọc biển tên”, rồi giới thiệu mình với bạn bên cạnh.", cls: "on-pale" },
        chant: { zh: "我们都来学汉语", vi: "Bài vè lớp học", how: "Chia lớp thành ba nhóm, mỗi nhóm đọc hai câu, vỗ tay theo nhịp. Câu cuối cả lớp cùng đọc thật to.",
          lines: [
            { zh: "一年级、二年级，", vi: "Lớp một, lớp hai,", image: img("i-g1") }, { zh: "都是妹妹和弟弟。", vi: "đều là các em gái, em trai.", image: img("i-g2") },
            { zh: "三年级、四年级，", vi: "Lớp ba, lớp bốn,", image: img("i-g3") }, { zh: "我们都来学汉语。", vi: "chúng mình cùng đến học tiếng Trung.", image: img("w-ke") },
            { zh: "五年级、六年级，", vi: "Lớp năm, lớp sáu,", image: img("i-g6") }, { zh: "还要学很多新东西。", vi: "còn học thêm bao điều mới lạ.", image: img("w-xin") },
          ] },
        strokes: ["级", "班"],
      },
      {
        id: "5", time: "练一练", zh: "对不对", tone: "duì bu duì", title: "Làm bài kiểm tra trong sách", say: "我三年级了，你呢？",
        place: "Cuối ngày, cô phát bài kiểm tra đầu tiên của năm học. Nghe, nhìn hình, rồi đọc.", image: img("scene-5"), book: "Sách trang 7",
        map: "对，这是女的。",
        words: [], grammar: [], strokes: [],
        listen: { how: "tf", items: [
          { talk: [["b", "八点了，我去上课了！", "Tám giờ rồi, tớ đi học đây!"]], image: img("t-1"), a: "Đúng", why: "Kim đồng hồ chỉ đúng tám giờ." },
          { talk: [["w", "对，这是女的。", "Đúng, đây là của nữ."]], image: img("t-2"), a: "Đúng", why: "Hình trên biển là người mặc váy: 女." },
          { talk: [["g", "你看，这是我的新书包！", "Cậu xem, đây là cặp sách mới của tớ!"]], image: img("t-3"), a: "Đúng", why: "Trong hình là một chiếc cặp sách: 书包." },
          { talk: [["b", "我三年级了，你呢？", "Tớ lên lớp ba rồi, còn cậu?"]], image: img("t-4"), a: "Đúng", why: "Hai bạn đang hỏi chuyện nhau qua điện thoại dây." },
        ] },
        read: { how: "pics", pics: [["A", img("t-a"), "hai tay cầm nắm bút chì"], ["B", img("t-b"), "cô giơ hai loại rau quả"], ["C", img("t-c"), "thầy giáo bên bảng trắng"], ["D", img("t-d"), "hai bạn nhỏ ngồi bàn học"]],
          items: [
            { talk: [["b", "你们班也有一个张老师吗？", "Lớp cậu cũng có một thầy cô Trương à?"], ["g", "是，我们班的张老师是男老师。", "Ừ, thầy Trương lớp tớ là thầy giáo."]], a: "C", why: "Hình C có một thầy giáo đứng bên bảng." },
            { talk: [["m", "这两个你都要吗？", "Cả hai cái này chị đều lấy ạ?"], ["w", "都要。", "Lấy cả."]], a: "B", why: "Hai tay cầm hai thứ: lấy cả hai." },
            { talk: [["m", "二年级有汉语课吗？", "Lớp hai có tiết tiếng Trung không?"], ["g", "有，二年级、三年级都有。", "Có, lớp hai, lớp ba đều có."]], a: "D", why: "Hình D có hai bạn, một bạn lớn, một bạn nhỏ, đang ngồi học." },
            { talk: [["b", "你还有铅笔吗？", "Cậu còn bút chì không?"], ["g", "我还有很多。", "Tớ còn nhiều lắm."]], a: "A", why: "Hình A là hai bàn tay đầy bút chì." },
          ] },
        tricky: [
          ["n / l", "nián, liǎng", "n: lưỡi chặn lên, hơi ra mũi. l: hơi ra hai bên lưỡi.", "年级"],
          ["ǚ", "nǚ", "Chu môi tròn như huýt sáo rồi nói “i”.", "女"],
          ["zh", "Zhāng", "Cong lưỡi, gần “tr” tiếng Việt, không bật hơi.", "张"],
          ["x", "xīn", "Môi cười, hơi nhẹ, gần “x” tiếng Việt.", "新"],
        ],
      },
    ],

    walk: {
      intro: "Đóng vai Tinh Tinh, đi một vòng trường trong ngày đầu năm học. Mỗi câu đúng gọt nhọn một cây bút chì.",
      got: "Đúng rồi, thêm một cây bút chì!",
      stops: [
        { time: "Cổng trường", vi: "Gặp Nguyệt Nguyệt. Muốn biết bạn học lớp mấy, hỏi thế nào?", a: "你几年级？", o: ["你几岁？", "你年级几？"] },
        { time: "Hành lang", vi: "Cô hỏi Tinh Tinh học lớp mấy. Tinh Tinh học lớp ba.", a: "我三年级。", o: ["我年级三。", "我三个年级。"] },
        { time: "Phòng tiếng Trung", vi: "Lớp hai và lớp ba cùng có tiết tiếng Trung. Nói thế nào?", a: "二年级和三年级都有汉语课。", o: ["都二年级和三年级有汉语课。", "二年级没有汉语课。"] },
        { time: "Bảng ảnh lớp", vi: "Lớp có một thầy và một cô. Kể xong thầy, kể đến cô thế nào?", a: "还有一个是女老师。", o: ["还有一个是男老师。", "有还一个是女老师。"] },
        { time: "Phòng giáo viên", vi: "Có hai thầy cô họ Trương. Câu nào đúng?", a: "我们班有两个张老师。", o: ["我们班有二个张老师。", "我们班有两张老师。"] },
        { time: "Sân trường", vi: "Hai thầy cô đều mới. Giới thiệu thế nào?", a: "他们都是新老师。", o: ["他们是都新老师。", "他们都是新书包。"] },
      ],
      all: "Đủ sáu cây bút chì nhọn! Sẵn sàng cho cả năm học rồi.", some: "Được {n} cây bút chì. Đi lại một vòng để gọt đủ sáu cây nhé.",
    },
    cando: [["Hỏi bạn học lớp mấy và trả lời.", "你几年级？"], ["Nói mọi người đều có gì.", "我们都有汉语课。"], ["Kể từng người trong nhóm.", "一个是男老师，还有一个是女老师。"], ["Giới thiệu thầy cô mới.", "他们都是新老师。"], ["Đọc thuộc bài vè lớp học.", "还要学很多新东西。"]],

    questions: [
      { id: "q1", l: 1, mode: "order", q: "Cái giường màu xanh lá.", a: ["床", "是", "绿色", "的。"] },
      { id: "q2", l: 1, mode: "order", q: "Táo ngon hơn chuối.", a: ["苹果", "比", "香蕉", "好吃。"] },
      { id: "q3", l: 1, mode: "order", q: "Tớ ngồi đây được không?", a: ["我", "可以", "坐", "这儿", "吗？"] },
      { id: "q4", l: 1, mode: "order", q: "Em trai vẽ một con gấu trúc.", a: ["弟弟", "画了", "一只", "熊猫。"] },
      { id: "q5", l: 1, mode: "order", q: "Cặp sách của cậu không ở trên bàn.", a: ["你的", "书包", "不在", "桌子上。"] },

      { id: "q6", l: 2, mode: "mc", q: "Muốn biết bạn học lớp mấy, hỏi thế nào?", a: "你几年级？", o: ["你叫什么？", "你几点？"] },
      { id: "q7", l: 2, mode: "listen", say: "我三年级。", q: "Nghe và chọn nghĩa đúng.", a: "Tớ học lớp ba.", o: ["Tớ ba tuổi.", "Tớ học lớp bốn."] },
      { id: "q8", l: 2, mode: "order", q: "Chúng tớ đều có tiết tiếng Trung.", a: ["我们", "都", "有", "汉语课。"] },
      { id: "q9", l: 2, mode: "tone", say: "年级", q: "Nghe và chọn pinyin đúng.", a: "niánjí", o: ["niǎnjí", "niánjī"] },
      { id: "q10", l: 2, mode: "mc", q: "“Lớp ba” viết thế nào?", a: "三年级", o: ["年级三", "三个年"], why: "Số đứng trước 年级." },
      { id: "q11", l: 2, mode: "tf", q: "Trong bài, lớp ba không có tiết tiếng Trung.", a: "Sai", why: "一年级、二年级和三年级都有汉语课。" },

      { id: "q12", l: 3, mode: "mc", q: "Lớp Nguyệt Nguyệt có mấy thầy cô họ Trương?", a: "两个", o: ["一个", "三个"] },
      { id: "q13", l: 3, mode: "listen", say: "还有一个是女老师。", q: "Nghe và chọn nghĩa đúng.", a: "Còn một người là cô giáo.", o: ["Còn một người là thầy giáo.", "Một người là cô giáo mới."] },
      { id: "q14", l: 3, mode: "order", q: "Họ đều là thầy cô mới.", a: ["他们", "都", "是", "新老师。"] },
      { id: "q15", l: 3, mode: "mc", q: "Chữ nào là “con gái, nữ”?", a: "女", o: ["男", "新"] },
      { id: "q16", l: 3, mode: "mc", q: "“Hai cô giáo” nói thế nào?", a: "两个老师", o: ["二个老师", "两年老师"], why: "Trước 个 thì dùng 两." },
      { id: "q17", l: 3, mode: "tone", say: "班", q: "Nghe và chọn pinyin đúng.", a: "bān", o: ["bán", "bàn"] },

      { id: "q18", l: 4, mode: "listen", say: "都是妹妹和弟弟。", q: "Nghe bài vè. Đang nói về ai?", a: "các em nhỏ lớp một, lớp hai", o: ["thầy cô mới", "các anh chị lớp sáu"] },
      { id: "q19", l: 4, mode: "mc", q: "Bài vè đọc tiếp thế nào: 三年级、四年级，…", a: "我们都来学汉语。", o: ["都是妹妹和弟弟。", "还要学很多新东西。"] },
      { id: "q20", l: 4, mode: "mc", q: "Bạn nữ giới thiệu mình trên biển tên. Câu nào đúng?", a: "我是女同学。", o: ["我是男同学。", "我是女老师。"] },
      { id: "q21", l: 4, mode: "tf", q: "还有 nghĩa là “còn có”.", a: "Đúng", why: "还 là còn, 有 là có." },

      { id: "q22", l: 5, mode: "listen", say: "八点了，我去上课了！", q: "Nghe. Bạn ấy đi đâu?", a: "đi học", o: ["về nhà", "đi ngủ"] },
      { id: "q23", l: 5, mode: "mc", q: "Bạn hỏi: 你还有铅笔吗？ Mình còn nhiều. Đáp thế nào?", a: "我还有很多。", o: ["我没有铅笔。", "我三年级。"] },
      { id: "q24", l: 5, mode: "tf", q: "新书包 là “cặp sách mới”.", a: "Đúng", why: "新 là mới, 书包 là cặp sách." },
    ],
    extraSay: ["我一年级。", "我二年级。", "我三年级。", "我四年级。", "我五年级。", "我六年级。", "我是男同学。", "我是女同学。", "我喜欢汉语课。", "我喜欢音乐课。", "我喜欢体育课。", "我喜欢美术课。", "一年级", "二年级"],
  };
})();
