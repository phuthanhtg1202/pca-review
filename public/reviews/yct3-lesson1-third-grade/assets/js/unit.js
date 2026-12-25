/* YCT 3 (YCT标准教程 3), Warm-up and Lesson 1: 我三年级。 All content of the review page and the presentation. Source: book pages 1–7,
   the translation on page 64, the test script on page 68 and the answers on page 70. For children of about 6 to 10. The unit's own games: play.js.
   Written here, not in the book: the twelve words of the warm-up listening (the book prints no script for it), the answers of the warm-up
   arranging task, the Vietnamese, the extra questions and the walk. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct3-lesson1-third-grade", course: "YCT 3", lesson: "Bài 1", kit: "yct", digits: true,
      title: "我三年级。", titlePy: "wǒ sān niánjí", titleVi: "Tớ học lớp ba.", hero: "我三年级。", heroPy: "wǒ sān nián jí",
      line: "Năm học mới bắt đầu! Ngôi trường có sáu cánh cửa, mỗi cửa là một khối lớp. Chạm một cánh cửa để nghe các bạn trong đó nói gì.",
      about: "Làm quen lại sau YCT 2 (hỏi tên, giờ dậy, giờ ngủ, sở thích), hỏi và nói học lớp mấy với 几年级, nói cả hai đều có với 都, kể còn một người nữa với 还有, gọi thầy giáo, cô giáo với 男, 女. Trang làm theo ngày đầu năm học: sáu cánh cửa lớp từ lớp một đến lớp sáu, trò nghe và chạm mười hai hình, thẻ tên đặt trên bàn, bài vè 一年级、二年级 và bài kiểm tra trong sách.",
      theme: "#0a78a8", navLabel: "Các cửa lớp của bài", startLabel: "Vào trường", home: "../../index.html",
    },
    design: { concept: "the first morning of a new school year: a bright school building with six classroom doors, one for each grade", navigation: "classroom doors in a corridor, each with a grade plate", signature: "the six grade doors: tap one and hear who is inside and what they learn", fonts: ["Grandstander", "LXGW WenKai GB", "Andika"], palette: ["#0a78a8", "#06344a", "#e4f3fa", "#ffc93c", "#e2553f"] },
    hero: { image: img("hero"), focus: "50% 30%" },
    lexicon: {
      /* earlier lessons */ "椅": "yǐ", "大家": "dà jiā", "同学": "tóng xué", "们": "men", "你": "nǐ", "不": "bù", "我": "wǒ", "吃": "chī", "生": "shēng", "老": "lǎo", "师": "shī", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "不是": "bú shì", "天": "tiān", "一": "yī", "妈妈": "mā ma", "的": "de", "这": "zhè", "吗": "ma", "有": "yǒu", "没": "méi", "多": "duō", "二": "èr", "书": "shū", "三": "sān", "五": "wǔ", "六": "liù", "八": "bā", "不喜欢": "bù xǐ huan", "今": "jīn", "会": "huì", "在": "zài", "电": "diàn", "售货员": "shòu huò yuán", "少": "shǎo", "果": "guǒ", "我们": "wǒ men", "他": "tā", "不会": "bú huì", "做": "zuò", "电话": "diàn huà", "里": "li", "桌": "zhuō", "读": "dú", "唱": "chàng", "找": "zhǎo", "医": "yī", "睡": "shuì", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "小朋友": "xiǎo péng yǒu", "觉": "jiào", "开": "kāi", "知": "zhī", "院": "yuàn", "喝": "hē", "热": "rè", "可": "kě", "以": "yǐ", "打": "dǎ", "四": "sì", "服务员": "fú wù yuán", "年": "nián", "话": "huà", "听": "tīng", "字": "zì", "早": "zǎo", "她们": "tā men", "晚": "wǎn", "北": "běi", "京": "jīng", "名": "míng", "哥哥": "gē ge", "猫": "māo", "小猫": "xiǎo māo", "狗": "gǒu", "教": "jiào", "起": "qǐ", "面": "miàn", "爸": "bà", "门": "mén", "笔": "bǐ", "身": "shēn", "色": "sè", "条": "tiáo", "鱼": "yú", "几个": "jǐ gè", "儿": "ér", "绿": "lǜ", "画画": "huà huà", "三岁": "sān suì", "孩": "hái", "包": "bāo", "几年": "jǐ nián", "一年": "yì nián", "客气": "kè qi", "子": "zi", "级": "jí", "什": "shén", "么": "me", "习": "xí", "我的": "wǒ de", "你的": "nǐ de", "校": "xiào", "姐": "jiě", "练": "liàn", "做一做": "zuò yi zuò", "三年": "sān nián", "六年": "liù nián", "准": "zhǔn", "星": "xīng", "苹": "píng", "喜": "xǐ", "欢": "huān", "昨": "zuó", "汉": "hàn", "天天": "tiān tiān", "开门": "kāi mén", "视": "shì", "找一找": "zhǎo yi zhǎo", "熊": "xióng", "三个": "sān gè", "程": "chéng", "道": "dào", "香": "xiāng", "练一练": "liàn yi liàn", "标准": "biāo zhǔn", "排": "pái", "蕉": "jiāo", "妹": "mèi", "唱一唱": "chàng yi chàng", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "问一问": "wèn yi wèn", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "弟": "dì", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "画一画": "huà yi huà", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "骆驼": "luò tuo", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "铅": "qiān", "叫什么": "jiào shén me", "绿色的": "lǜ sè de", "排一排": "pái yi pái", "西": "xī",
      "年级": "nián jí", "几年级": "jǐ nián jí", "一年级": "yī nián jí", "二年级": "èr nián jí", "三年级": "sān nián jí", "四年级": "sì nián jí", "五年级": "wǔ nián jí", "六年级": "liù nián jí", "课": "kè", "汉语": "Hàn yǔ", "汉语课": "Hàn yǔ kè", "上课": "shàng kè", "都": "dōu", "班": "bān", "我们班": "wǒ men bān", "张": "Zhāng", "张老师": "Zhāng lǎo shī", "还": "hái", "还有": "hái yǒu", "还要": "hái yào", "新": "xīn", "新的": "xīn de", "新老师": "xīn lǎo shī", "男": "nán", "女": "nǚ", "男老师": "nán lǎo shī", "女老师": "nǚ lǎo shī", "男孩": "nán hái", "女孩": "nǚ hái", "男的": "nán de", "女的": "nǚ de",
      "有没有": "yǒu méi yǒu", "两个": "liǎng gè", "一个": "yí gè", "两": "liǎng", "个": "gè", "他们": "tā men", "妹妹": "mèi mei", "东西": "dōng xi", "新东西": "xīn dōng xi", "很多": "hěn duō", "来": "lái", "学": "xué", "学汉语": "xué Hàn yǔ", "铅笔": "qiān bǐ", "书包": "shū bāo", "新书包": "xīn shū bāo", "八点": "bā diǎn", "你看": "nǐ kàn", "看": "kàn", "这两个": "zhè liǎng gè", "都要": "dōu yào", "你们": "nǐ men", "你们班": "nǐ men bān", "也": "yě", "是": "shì", "和": "hé", "呢": "ne", "几": "jǐ", "了": "le",
      "叫": "jiào", "名字": "míng zi", "什么": "shén me", "早上": "zǎo shang", "晚上": "wǎn shang", "点": "diǎn", "几点": "jǐ diǎn", "起床": "qǐ chuáng", "睡觉": "shuì jiào", "喜欢": "xǐ huan", "喜欢不喜欢": "xǐ huan bu xǐ huan", "电视": "diàn shì", "看电视": "kàn diàn shì", "会不会": "huì bu huì", "画画儿": "huà huàr", "画儿": "huàr", "画": "huà",
      "对不起": "duì bu qǐ", "不客气": "bú kè qi", "椅子": "yǐ zi", "桌子": "zhuō zi", "桌子上": "zhuō zi shang", "小学": "xiǎo xué", "学生": "xué sheng", "学习": "xué xí", "医院": "yī yuàn", "医生": "yī shēng", "里面": "lǐ miàn", "面条": "miàn tiáo", "好吃": "hǎo chī", "好喝": "hǎo hē", "昨天": "zuó tiān", "天气": "tiān qì", "今天": "jīn tiān",
      "床": "chuáng", "绿色": "lǜ sè", "比": "bǐ", "苹果": "píng guǒ", "香蕉": "xiāng jiāo", "包子": "bāo zi", "多少": "duō shao", "钱": "qián", "多少钱": "duō shao qián", "可以": "kě yǐ", "这儿": "zhè r", "坐": "zuò", "小狗": "xiǎo gǒu", "家": "jiā", "没有": "méi yǒu", "熊猫": "xióng māo", "弟弟": "dì di", "只": "zhī", "一只": "yì zhī", "姐姐": "jiě jie", "学校": "xué xiào", "去": "qù", "不在": "bú zài", "上": "shàng", "爸爸": "bà ba", "月": "yuè", "一个月": "yí gè yuè", "北京": "Běi jīng",
      "走": "zǒu", "打电话": "dǎ diàn huà", "茶": "chá", "冷": "lěng", "说话": "shuō huà", "很好": "hěn hǎo", "好": "hǎo", "很": "hěn", "老师": "lǎo shī", "同学们": "tóng xué men", "再见": "zài jiàn", "又": "yòu", "见面": "jiàn miàn", "知道": "zhī dào", "不知道": "bù zhī dào", "岁": "suì", "几岁": "jǐ suì",
    },
    cast: {
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      teacher: { zh: "老师", vi: "Cô giáo", image: "../_cast/assets/img/face-yct-teacher.webp", voice: "zh-CN-XiaoxiaoNeural" },
    },
    lessons: [
      {
        id: "1", time: "热身", zh: "我们又见面了", tone: "wǒ men yòu jiàn miàn le", title: "Làm quen lại sau YCT 2", say: "你叫什么名字？", place: "Sân trường buổi sáng đầu năm. Các bạn gặp lại nhau sau kỳ nghỉ, nhớ lại những câu đã học ở YCT 2.", image: img("scene-1"), book: "Sách trang 1 và 2", words: [], grammar: [], strokes: [],
        maker: { zh: "问一问", vi: "Phỏng vấn bạn mới", note: "Chọn hỏi ai và hỏi gì, đọc câu hỏi to lên rồi để bạn bên cạnh trả lời. Đây là bảng làm quen ở trang 1 của sách.",
          rows: [{ vi: "Hỏi ai?", opts: [["你", "你", "bạn"], ["你哥哥", "你哥哥", "anh của bạn"], ["你妹妹", "你妹妹", "em gái của bạn"]] },
            { vi: "Hỏi gì?", opts: [["name", "名字", "tên", img("h-name")], ["up", "起床", "giờ dậy", img("h-up")], ["sleep", "睡觉", "giờ ngủ", img("h-chuang")], ["tv", "电视", "xem ti vi", img("h-dianshi")], ["draw", "画画儿", "vẽ tranh", img("h-huahua")]] }],
          out: ([a, b]) => { const Q = { name: ["叫什么名字？", "tên là gì?"], up: ["早上几点起床？", "buổi sáng mấy giờ dậy?"], sleep: ["晚上几点睡觉？", "buổi tối mấy giờ đi ngủ?"], tv: ["喜欢不喜欢看电视？", "có thích xem ti vi không?"], draw: ["会不会画画儿？", "có biết vẽ tranh không?"] }[b], V = { 你: "Bạn", 你哥哥: "Anh của bạn", 你妹妹: "Em gái của bạn" }[a]; return [`${a}${Q[0]}`, `${V} ${Q[1]}`]; } },
        match: { zh: "找一找", vi: "Tìm chữ còn thiếu", note: "Mỗi ô trống ghép được với chữ ở trên và ở dưới (hoặc trái và phải). Chọn chữ đúng trong tám chữ A đến H.", bank: [["A", null, "上", "trên"], ["B", null, "面", "mặt, mì"], ["C", null, "天", "ngày, trời"], ["D", null, "学", "học"], ["E", null, "医", "y, chữa bệnh"], ["F", null, "子", "tiếng đệm sau danh từ"], ["G", null, "不", "không"], ["H", null, "好", "tốt, ngon"]],
          items: [
            { kind: "pick", lines: [["", "对___起"]], a: "G", vi: "xin lỗi", why: "不 cũng đứng trước 客气: 不客气 (không có gì)." }, { kind: "pick", lines: [["", "椅___"]], a: "F", vi: "cái ghế", why: "子 cũng đi sau 桌: 桌子 (cái bàn)." },
            { kind: "pick", lines: [["", "晚___"]], a: "A", vi: "buổi tối", why: "上 cũng đi sau 早: 早上 (buổi sáng)." }, { kind: "pick", lines: [["", "小___生"]], a: "D", vi: "học sinh tiểu học", why: "学 ghép được 小学, 学生 và 学习." },
            { kind: "pick", lines: [["", "___院"]], a: "E", vi: "bệnh viện", why: "医 cũng đứng trước 生: 医生 (bác sĩ)." }, { kind: "pick", lines: [["", "里___"]], a: "B", vi: "bên trong", why: "面 cũng đứng trước 条: 面条 (mì sợi)." },
            { kind: "pick", lines: [["", "___吃"]], a: "H", vi: "ngon", why: "好 cũng đứng trước 喝: 好喝 (uống ngon)." }, { kind: "pick", lines: [["", "昨___"]], a: "C", vi: "hôm qua", why: "天 cũng đứng trước 气: 天气 (thời tiết)." },
          ] },
        hear: { note: "Nghe một từ rồi chạm vào hình đúng. Mười hai hình là đồ vật và việc làm đã học ở YCT 1 và YCT 2.",
          items: [["h-zou", "走", "đi bộ"], ["h-zuo", "坐", "ngồi"], ["h-qianbi", "铅笔", "bút chì"], ["h-lvse", "绿色", "màu xanh lá"], ["h-chuang", "床", "cái giường"], ["h-dianhua", "打电话", "gọi điện thoại"], ["h-cha", "茶", "trà"], ["h-leng", "冷", "lạnh"], ["h-shuohua", "说话", "nói chuyện"], ["h-huahua", "画画儿", "vẽ tranh"], ["h-dianshi", "电视", "ti vi"], ["h-qian", "钱", "tiền"]] },
      },
      {
        id: "2", time: "读一读 1", zh: "你几年级", tone: "nǐ jǐ nián jí", title: "Bạn học lớp mấy?", say: "你几年级？", place: "Ở cầu thang cạnh phòng học tiếng Trung, Tinh Tinh gặp một bạn mới.", image: img("scene-2"), book: "Sách trang 3 và 4",
        dialogue: [["xingxing", "你几年级？", "Bạn học lớp mấy?"], ["yueyue", "我三年级。", "Tớ học lớp ba."], ["xingxing", "三年级有汉语课吗？", "Lớp ba có giờ tiếng Trung không?"], ["yueyue", "有，一年级、二年级和三年级都有汉语课。", "Có, lớp một, lớp hai và lớp ba đều có giờ tiếng Trung."]],
        words: [
          w("年级", "niánjí", "danh từ", "lớp, khối lớp", "grade", "niên cấp", "w-nianji", [["几年级", "lớp mấy"], ["三年级", "lớp ba"]], "Số đứng trước: 三年级 là lớp ba."),
          w("课", "kè", "danh từ", "tiết học, giờ học", "class, lesson", "khóa", "w-ke", [["汉语课", "giờ tiếng Trung"], ["上课", "vào học"]]),
          w("都", "dōu", "phó từ", "đều, cả", "both, all", "đô", "w-dou", [["都有", "đều có"], ["都是", "đều là"]], "都 luôn đứng trước động từ: 都有, 都是."),
        ],
        grammar: [
          { title: "你几年级？ Bạn học lớp mấy?", formula: ["你", "几", "年级？"], image: img("scene-2"), vi: "Hỏi lớp thì dùng 几年级. Trả lời: thay 几 bằng con số.",
            arrows: [{ from: "你几岁？", to: "你几年级？", why: "Hỏi tuổi dùng 岁, hỏi lớp dùng 年级." }, { from: "我年级三。", to: "我三年级。", why: "Con số đứng trước 年级.", fix: true }, { from: "你几年级？", to: "我三年级。", why: "Thay 几 bằng số lớp của mình." }],
            ex: [["我三年级。", "Tớ học lớp ba."], ["我妹妹一年级。", "Em gái tớ học lớp một."]], build: [["你", "bạn"], ["几", "mấy"], ["年级？", "lớp"]], buildVi: "Bạn học lớp mấy?" },
          { title: "……都有 Đều có", formula: ["一年级和三年级", "都", "有", "汉语课"], image: img("w-dou"), vi: "Hai lớp giống nhau thì gộp lại một câu và thêm 都 trước 有.",
            arrows: [{ from: "一年级有汉语课。三年级有汉语课。", to: "一年级和三年级都有汉语课。", why: "Giống nhau thì gộp lại, thêm 都." }, { from: "一年级和三年级有都汉语课。", to: "一年级和三年级都有汉语课。", why: "都 đứng trước 有.", fix: true }, { from: "三年级有汉语课吗？", to: "三年级有没有汉语课？", why: "Hai cách hỏi: …吗？ hoặc 有没有." }],
            ex: [["我们都有汉语课。", "Chúng tớ đều có giờ tiếng Trung."]], build: [["一年级和三年级", "lớp một và lớp ba"], ["都", "đều"], ["有", "có"], ["汉语课。", "giờ tiếng Trung"]], buildVi: "Lớp một và lớp ba đều có giờ tiếng Trung." },
        ],
        strokes: ["年", "课"],
      },
      {
        id: "3", time: "读一读 2", zh: "我们班的新老师", tone: "wǒ men bān de xīn lǎo shī", title: "Thầy cô mới của lớp", say: "我们班有两个张老师。", place: "Trên trang web của trường có lời chào hai thầy cô mới. Nguyệt Nguyệt đọc cho cả lớp nghe.", image: img("scene-3"), book: "Sách trang 4 và 5",
        dialogue: [["yueyue", "我们班有两个张老师。", "Lớp tớ có hai thầy cô họ Trương."], ["yueyue", "一个是男老师，还有一个是女老师。", "Một người là thầy giáo, còn một người là cô giáo."], ["yueyue", "他们都是新老师。", "Hai thầy cô đều là thầy cô mới."]],
        words: [
          w("班", "bān", "danh từ", "lớp (lớp học của mình)", "class", "ban", "w-ban", [["我们班", "lớp chúng tớ"]]),
          w("张", "Zhāng", "họ", "họ Trương", "Zhang (a surname)", "Trương", "w-zhang", [["张老师", "thầy (cô) Trương"]]),
          w("还", "hái", "phó từ", "còn, thêm", "also, too", "hoàn", "w-hai", [["还有", "còn có"], ["还要", "còn phải"]], "Ở đây 还 đọc là hái."),
          w("新", "xīn", "tính từ", "mới", "new", "tân", "w-xin", [["新老师", "thầy cô mới"], ["新的", "cái mới"]]),
          w("男", "nán", "tính từ", "nam, con trai", "male", "nam", "w-nan", [["男老师", "thầy giáo"]]),
          w("女", "nǚ", "tính từ", "nữ, con gái", "female", "nữ", "w-nv", [["女老师", "cô giáo"]]),
        ],
        grammar: [
          { title: "一个是……，还有一个是…… Một người là…, còn một người là…", formula: ["一个是", "男老师", "还有一个是", "女老师"], image: img("scene-3"), vi: "Có hai người hay hai thứ thì kể từng cái: cái thứ nhất với 一个是, cái thứ hai với 还有一个是.",
            arrows: [{ from: "我们班有两个张老师。", to: "一个是男老师，还有一个是女老师。", why: "Có hai người thì kể từng người." }, { from: "还有一个是女老师，一个是男老师。", to: "一个是男老师，还有一个是女老师。", why: "一个是 nói trước, 还有一个是 nói sau.", fix: true }, { from: "他们是新老师。", to: "他们都是新老师。", why: "Cả hai đều mới: thêm 都." }],
            ex: [["一个是哥哥，还有一个是姐姐。", "Một người là anh, còn một người là chị."]], build: [["一个是", "một người là"], ["男老师，", "thầy giáo"], ["还有一个是", "còn một người là"], ["女老师。", "cô giáo"]], buildVi: "Một người là thầy giáo, còn một người là cô giáo." },
        ],
        maker: { zh: "做一做", vi: "Làm thẻ tên đặt trên bàn", note: "Gấp đôi một tờ giấy thành thẻ đứng. Chọn lớp của em và em là bạn trai hay bạn gái, rồi đọc to câu giới thiệu trên thẻ.",
          rows: [{ vi: "Em học lớp mấy?", opts: [["一年级", "一年级", "lớp 1"], ["二年级", "二年级", "lớp 2"], ["三年级", "三年级", "lớp 3"], ["四年级", "四年级", "lớp 4"], ["五年级", "五年级", "lớp 5"], ["六年级", "六年级", "lớp 6"]] }, { vi: "Em là", opts: [["男孩", "男孩", "bạn trai"], ["女孩", "女孩", "bạn gái"]] }],
          stage: ([g, s], y) => `<div class="tent"><img src="${y.src(s === "男孩" ? "w-nan" : "w-nv")}" alt=""><span>${y.zh(g)}</span><small>${y.zh("汉语课")}</small></div>`,
          out: ([g, s]) => [`我${g}，我是${s}，我有汉语课。`, `Tớ học ${{ 一年级: "lớp một", 二年级: "lớp hai", 三年级: "lớp ba", 四年级: "lớp bốn", 五年级: "lớp năm", 六年级: "lớp sáu" }[g]}, tớ là ${s === "男孩" ? "bạn trai" : "bạn gái"}, tớ có giờ tiếng Trung.`] },
        game: { zh: "画一画", vi: "Vẽ lớp của em", image: img("game-draw"), how: ["Vẽ các bạn và thầy cô của lớp em vào một khung tranh.", "Giơ tranh lên và giới thiệu lớp em với cả lớp.", "Các bạn nghe rồi hỏi lại một câu, ví dụ: 你们班有几个老师？"], say: [["我们班有两个老师。", "Lớp tớ có hai thầy cô."], ["一个是男老师，还有一个是女老师。", "Một người là thầy giáo, còn một người là cô giáo."], ["我们都有汉语课。", "Chúng tớ đều có giờ tiếng Trung."]] },
        strokes: ["班", "新"],
      },
      {
        id: "4", time: "唱一唱", zh: "一年级、二年级", tone: "yī nián jí èr nián jí", title: "Bài vè sáu khối lớp", say: "三年级、四年级，我们都来学汉语。", place: "Đi một vòng quanh trường: cổng trường, phòng học và phòng thí nghiệm.", image: img("scene-4"), book: "Sách trang 6", words: [], grammar: [], strokes: ["男", "女"],
        song: { zh: "一年级、二年级", vi: "Vè các khối lớp", image: img("song-school"), act: "Chia ba nhóm: nhóm nhỏ, nhóm giữa, nhóm lớn. Mỗi nhóm đứng lên đọc câu của mình.", note: "Đọc theo nhịp, vỗ tay ở mỗi khối lớp. Lớp một, lớp hai là em; lớp ba, lớp bốn học tiếng Trung; lớp năm, lớp sáu còn học thêm nhiều thứ mới.",
          lines: [["一年级、二年级，都是妹妹和弟弟。", "Lớp một, lớp hai, đều là các em gái và em trai.", "Nhóm nhỏ"], ["三年级、四年级，我们都来学汉语。", "Lớp ba, lớp bốn, chúng tớ đều đến học tiếng Trung.", "Nhóm giữa"], ["五年级、六年级，还要学很多新东西。", "Lớp năm, lớp sáu, còn phải học rất nhiều thứ mới.", "Nhóm lớn"]] },
      },
      {
        id: "5", time: "练一练", zh: "我三年级了", tone: "wǒ sān nián jí le", title: "Làm bài trong sách", say: "我三年级了，你呢？", place: "Ngồi vào bàn học và làm bài kiểm tra trong sách.", image: img("scene-5"), book: "Sách trang 7", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi nhìn hình, đúng hay sai? Câu 5 đến 8: đọc hai câu rồi chọn hình A, B, C hay D.", bank: [["A", img("test-a"), null, "bàn tay cầm nhiều bút chì màu"], ["B", img("test-b"), null, "cô gái cầm hai món đồ, mỗi tay một món"], ["C", img("test-c"), null, "lớp học có thầy giáo đứng trên bục"], ["D", img("test-d"), null, "hai bạn nhỏ ngồi trong lớp giơ tay"]],
          items: [
            { kind: "tf", lines: [["", "八点了，我去上课了！"]], image: img("test-1"), a: "Đúng", vi: "Tám giờ rồi, tớ đi học đây!", why: "Đồng hồ chỉ tám giờ." }, { kind: "tf", lines: [["", "对，这是女的。"]], image: img("test-2"), a: "Đúng", vi: "Đúng, đây là con gái.", why: "Hình là một người nữ." },
            { kind: "tf", lines: [["", "你看，这是我的新书包！"]], image: img("test-3"), a: "Sai", vi: "Nhìn này, đây là cặp sách mới của tớ!", why: "Chiếc cặp trong hình đã cũ, có cả miếng vá." }, { kind: "tf", lines: [["", "我三年级了，你呢？"]], image: img("test-4"), a: "Đúng", vi: "Tớ lên lớp ba rồi, còn bạn?", why: "Hai bạn đang nói chuyện qua điện thoại ống lon." },
            { kind: "pick", lines: [["", "你们班也有一个张老师吗？"], ["", "是，我们班的张老师是男老师。"]], a: "C", vi: "Lớp bạn cũng có một thầy cô họ Trương à? Ừ, thầy Trương lớp tớ là thầy giáo.", why: "Hình C có thầy giáo." },
            { kind: "pick", lines: [["", "这两个你都要吗？"], ["", "都要。"]], a: "B", vi: "Hai cái này bạn đều lấy à? Lấy cả hai.", why: "Cô gái cầm cả hai món." },
            { kind: "pick", lines: [["", "二年级有汉语课吗？"], ["", "有，二年级、三年级都有。"]], a: "D", vi: "Lớp hai có giờ tiếng Trung không? Có, lớp hai và lớp ba đều có.", why: "Hai bạn nhỏ đang học trong lớp." },
            { kind: "pick", lines: [["", "你还有铅笔吗？"], ["", "我还有很多。"]], a: "A", vi: "Bạn còn bút chì không? Tớ còn nhiều lắm.", why: "Bàn tay cầm rất nhiều bút." },
          ] },
        tricky: [["n", "nián", "Đầu lưỡi chạm lợi trên, đọc “niên”, giọng đi lên.", "年"], ["j", "jí", "Giống “chi” nhưng không bật hơi, giọng đi lên.", "级"], ["zh", "Zhāng", "Uốn lưỡi, đọc “trang”, giọng cao và bằng.", "张"], ["ü", "nǚ", "Môi tròn như huýt sáo rồi đọc “i”, giọng xuống rồi lên.", "女"]],
      },
    ],
    walk: { intro: "Sáu cánh cửa lớp đang đóng. Trả lời đúng một câu thì một cửa mở ra.", got: "Một cửa lớp đã mở!", all: "Cả sáu cửa đều mở! Chào mừng năm học mới!", some: "Đã mở {n} cửa. Đi lại một vòng để mở đủ sáu cửa nhé.",
      stops: [
        { time: "1", vi: "Muốn biết bạn mới học lớp mấy. Hỏi thế nào?", a: "你几年级？", o: ["你几岁？", "你叫什么？"] }, { time: "2", vi: "Em học lớp ba. Trả lời thế nào?", a: "我三年级。", o: ["我年级三。", "我三岁。"] }, { time: "3", vi: "Lớp một và lớp hai đều có giờ tiếng Trung.", a: "一年级和二年级都有汉语课。", o: ["一年级和二年级有都汉语课。", "一年级和二年级有汉语课吗？"] },
        { time: "4", vi: "Lớp có hai thầy cô: một thầy, một cô.", a: "一个是男老师，还有一个是女老师。", o: ["一个是男老师，一个还有是女老师。", "两个都是女老师。"] }, { time: "5", vi: "Hai thầy cô đều mới đến.", a: "他们都是新老师。", o: ["他们是都新老师。", "他们不是新老师。"] }, { time: "6", vi: "Hỏi lớp ba có giờ tiếng Trung không, dùng 有没有.", a: "三年级有没有汉语课？", o: ["三年级有汉语课没？", "三年级没有汉语课吗有？"] },
      ] },
    cando: [["Hỏi bạn học lớp mấy", "你几年级？"], ["Nói mình học lớp mấy", "我三年级。"], ["Nói hai lớp đều có giờ tiếng Trung", "一年级和二年级都有汉语课。"], ["Kể một thầy, một cô", "一个是男老师，还有一个是女老师。"], ["Đọc bài vè các khối lớp", "三年级、四年级，我们都来学汉语。"]],
    questions: [
      mc("1", "“你早上几点起床？” hỏi gì?", "Mấy giờ dậy", ["Mấy giờ đi ngủ", "Tên là gì"], "起床 là thức dậy, 早上 là buổi sáng."), li("1", "画画儿", "画画儿", ["电视", "铅笔"]), or("1", "Xếp câu: Hôm nay thời tiết rất đẹp.", ["今天", "天气", "很", "好。"]), or("1", "Xếp câu: Tớ ngồi đây được không?", ["我", "可以", "坐", "这儿", "吗？"]), mc("1", "Chữ nào ghép được với cả 椅 và 桌?", "子", ["上", "面"], "椅子 là cái ghế, 桌子 là cái bàn."),
      mc("2", "Nguyệt Nguyệt học lớp mấy?", "三年级", ["一年级", "二年级"], "Bạn ấy nói: 我三年级。"), li("2", "年级", "年级", ["汉语", "老师"]), tn("2", "课", "kè", ["kē", "kě"]), or("2", "Xếp câu: Bạn học lớp mấy?", ["你", "几", "年级？"]), mc("2", "三年级有没有汉语课？", "有", ["没有", "不知道"], "一年级、二年级和三年级都有汉语课。"),
      mc("3", "Lớp của Nguyệt Nguyệt có mấy thầy cô họ Trương?", "两个", ["一个", "三个"], "我们班有两个张老师。"), li("3", "新老师", "新老师", ["男老师", "女老师"]), tn("3", "还", "hái", ["huán", "hāi"]), mc("3", "“女老师” là ai?", "cô giáo", ["thầy giáo", "bạn gái"], "女 là nữ."), or("3", "Xếp câu: Hai thầy cô đều là thầy cô mới.", ["他们", "都", "是", "新老师。"]),
      mc("4", "Theo bài vè, lớp một và lớp hai là ai?", "妹妹和弟弟", ["哥哥和姐姐", "老师"], "一年级、二年级，都是妹妹和弟弟。"), tf("4", "Theo bài vè, lớp ba và lớp bốn đều đến học tiếng Trung.", "Đúng", "三年级、四年级，我们都来学汉语。"), li("4", "东西", "东西", ["学习", "汉语"]), mc("4", "五年级、六年级，___要学很多新东西。", "还", ["都", "新"], "还要 là còn phải."), tn("4", "都", "dōu", ["dòu", "dǒu"]),
      tf("5", "“这两个你都要吗？” – “都要。” nghĩa là lấy cả hai.", "Đúng", "都要 là đều lấy."), mc("5", "Bạn còn bút chì không? Tiếng Trung là câu nào?", "你还有铅笔吗？", ["你有新铅笔吗？", "你都有铅笔吗？"]), li("5", "书包", "书包", ["上课", "铅笔"]), mc("5", "我们班的张老师是___老师。Thầy Trương là thầy giáo.", "男", ["女", "新"], "男老师 là thầy giáo."),
    ],
    doors: [["g-1", "一年级", "一年级、二年级，都是妹妹和弟弟。", "Lớp một, lớp hai, đều là các em nhỏ."], ["g-2", "二年级", "我二年级，我妹妹一年级。", "Tớ học lớp hai, em gái tớ học lớp một."], ["g-3", "三年级", "我三年级，我们都有汉语课。", "Tớ học lớp ba, chúng tớ đều có giờ tiếng Trung."], ["g-4", "四年级", "三年级、四年级，我们都来学汉语。", "Lớp ba, lớp bốn, chúng tớ đều đến học tiếng Trung."], ["g-5", "五年级", "我五年级，我们班有两个新老师。", "Tớ học lớp năm, lớp tớ có hai thầy cô mới."], ["g-6", "六年级", "五年级、六年级，还要学很多新东西。", "Lớp năm, lớp sáu, còn phải học rất nhiều thứ mới."]],
    extraSay: ["你几年级？", "我二年级，我妹妹一年级。", "我三年级，我们都有汉语课。", "我五年级，我们班有两个新老师。", "走", "坐", "铅笔", "绿色", "床", "打电话", "茶", "冷", "说话", "画画儿", "电视", "钱", "汉语课", "天气", "今天天气很好。", "床是绿色的。", "苹果比香蕉好吃。", "包子多少钱一个？", "我可以坐这儿吗？", "你家有没有小狗？", "弟弟画了一只熊猫。", "姐姐昨天没有去学校。", "你的书包不在桌子上。", "爸爸去北京一个月了。"],
    arrange: [["今天天气很好。", "Hôm nay thời tiết rất đẹp.", ["天气", "今天", "很", "好"]], ["床是绿色的。", "Cái giường màu xanh lá.", ["是", "绿色", "床", "的"]], ["苹果比香蕉好吃。", "Táo ngon hơn chuối.", ["比", "好吃", "苹果", "香蕉"], ["香蕉比苹果好吃。"]], ["包子多少钱一个？", "Bánh bao bao nhiêu tiền một cái?", ["多少", "个", "包子", "钱", "一"]], ["我可以坐这儿吗？", "Tớ ngồi đây được không?", ["可以", "这儿", "我", "坐", "吗"]], ["你家有没有小狗？", "Nhà bạn có chó con không?", ["小狗", "家", "有", "你", "没有"], ["你家有小狗没有？"]], ["弟弟画了一只熊猫。", "Em trai vẽ một con gấu trúc.", ["熊猫", "弟弟", "只", "画", "了", "一"]], ["姐姐昨天没有去学校。", "Hôm qua chị không đi học.", ["学校", "姐姐", "没有", "去", "昨天"], ["昨天姐姐没有去学校。"]], ["你的书包不在桌子上。", "Cặp sách của bạn không ở trên bàn.", ["书包", "的", "你", "不", "桌子", "上", "在"]], ["爸爸去北京一个月了。", "Bố đi Bắc Kinh một tháng rồi.", ["去", "爸爸", "一", "个", "月", "北京", "了"]]],
  };
})();
