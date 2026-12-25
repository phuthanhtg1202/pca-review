/* YCT 3 (YCT标准教程 3), Lesson 3: 我在画画儿呢。 All content of the review page and the presentation. Source: book pages 13–17,
   test script on page 68 and answers on page 70. For children of about 6 to 10.
   From the book: the key sentences, the 8 new words, both "Let's read" talks, the matching pictures, the detective game, the story 爷爷和奶奶 and the test.
   Written for this page: the art-class story around them, the cake case, the grammar steps, the review walk, the questions and every Vietnamese line. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  const W = (zh, py, pos, vi, en, hv, i, ex, exVi, note) => ({ zh, py, pos, vi, en, hv, image: img(i), ex: [[ex, exVi]], note });
  const to = (from, to, why) => ({ from, to, why }), fix = (from, to, why) => ({ from, to, why, fix: true });
  window.PCA_UNIT = {
    meta: {
      id: "yct3-lesson3-drawing", course: "YCT 3", lesson: "Bài 3", kit: ["yct-parts"],
      title: "我在画画儿呢。", titlePy: "wǒ zài huà huà r ne", titleVi: "Tớ đang vẽ tranh đây.",
      hero: "你在做什么呢？", heroPy: "nǐ zài zuò shén me ne", line: "Nguyệt Nguyệt đang vẽ mặt trời và mặt trăng chạy bộ. Vào xưởng vẽ xem ai đang làm gì nhé!",
      about: "Hỏi và nói ai đang làm gì với 在…呢, xin xem một chút với 让我看看, gọi tên 太阳, 月亮, 爷爷, 奶奶, 唱歌, 跳舞, 跑步, đọc truyện 爷爷和奶奶 và phá án “Ai ăn bánh kem?”. Trang làm theo xưởng vẽ của lớp: khung vải, vệt màu và những đốm sơn.",
      theme: "#c62a52", navLabel: "Các đốm màu", startLabel: "Cầm cọ lên", home: "../../index.html",
    },
    design: {
      concept: "the school's paint room: white canvases on easels, wet brush strokes, colour splashes on a raspberry apron",
      navigation: "blobs of paint on a wooden palette, each part its own colour; the open blob grows and gets a white ring",
      signature: "the cake case: six people say what they were doing at eight o'clock; listen, look at each picture and find the one who is fibbing",
      fonts: ["Shantell Sans", "LXGW WenKai GB", "Andika"], palette: ["#c62a52", "#4a0f22", "#fff4f0", "#ffd23f", "#0fa3b1", "#7a4dd8", "#6abf4b"],
      motifs: ["paint blobs", "brush strokes", "canvas edges", "sun and moon"],
    },
    hero: { image: img("hero"), focus: "50% 35%" },

    lexicon: {
      /* earlier lessons */ "谢谢": "xiè xie", "你们": "nǐ men", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "李": "Lǐ", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "天": "tiān", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "妈妈": "mā ma", "的": "de", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "一个": "yí gè", "复习": "fù xí", "个": "gè", "多": "duō", "两": "liǎng", "书": "shū", "六": "liù", "八": "bā", "今天": "jīn tiān", "今": "jīn", "去": "qù", "怎么": "zěn me", "买": "mǎi", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "在": "zài", "电": "diàn", "玩": "wán", "女": "nǚ", "男": "nán", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "还": "hái", "和": "hé", "爸爸": "bà ba", "呢": "ne", "做": "zuò", "饭": "fàn", "电话": "diàn huà", "他们": "tā men", "坐": "zuò", "上": "shàng", "医生": "yī shēng", "读": "dú", "唱": "chàng", "歌": "gē", "电视": "diàn shì", "友": "yǒu", "朋": "péng", "医": "yī", "弟弟": "dì di", "睡": "shuì", "对": "duì", "说": "shuō", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "觉": "jiào", "日": "rì", "来": "lái", "热": "rè", "打": "dǎ", "月": "yuè", "牛奶": "niú nǎi", "年": "nián", "写": "xiě", "都": "dōu", "话": "huà", "字": "zì", "汉语": "Hàn yǔ", "早": "zǎo", "晚": "wǎn", "很多": "hěn duō", "同学们": "tóng xué men", "爱": "ài", "名": "míng", "谁": "shéi", "哥哥": "gē ge", "妹妹": "mèi mei", "事": "shì", "猫": "māo", "小猫": "xiǎo māo", "狗": "gǒu", "小狗": "xiǎo gǒu", "帮": "bāng", "教": "jiào", "起": "qǐ", "样": "yàng", "面": "miàn", "爸": "bà", "篮球": "lán qiú", "踢": "tī", "足球": "zú qiú", "球": "qiú", "得": "de", "比": "bǐ", "色": "sè", "条": "tiáo", "鱼": "yú", "步": "bù", "跑": "pǎo", "动": "dòng", "儿": "ér", "每": "měi", "乐": "lè", "画": "huà", "漂": "piào", "花": "huā", "小李": "Xiǎo Lǐ", "房": "fáng", "孩": "hái", "跳": "tiào", "舞": "wǔ", "起来": "qǐ lái", "包": "bāo", "几年": "jǐ nián", "长": "cháng", "张": "zhāng", "颜": "yán", "颜色": "yán sè", "子": "zi", "级": "jí", "什": "shén", "么": "me", "复": "fù", "习": "xí", "你看": "nǐ kàn", "姐": "jiě", "认": "rèn", "识": "shi", "练": "liàn", "故事": "gù shi", "年级": "nián jí", "自": "zì", "准": "zhǔn", "星": "xīng", "喜": "xǐ", "欢": "huān", "昨": "zuó", "汉": "hàn", "同事": "tóng shì", "亮": "liàng", "邻": "lín", "去吗": "qù ma", "蛋": "dàn", "糕": "gāo", "奶": "nǎi", "邻居": "lín jū", "视": "shì", "吃了": "chī le", "熊猫": "xióng māo", "熊": "xióng", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "阿姨": "ā yí", "叔叔": "shū shu", "牛": "niú", "程": "chéng", "护": "hù", "护士": "hù shi", "房东": "fáng dōng", "父": "fù", "象": "xiàng", "强": "qiáng", "老虎": "lǎo hǔ", "练一练": "liàn yi liàn", "猴子": "hóu zi", "标准": "biāo zhǔn", "健": "jiàn", "玫瑰": "méi gui", "不对": "bú duì", "面条": "miàn tiáo", "芳": "fāng", "看什么": "kàn shén me", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "伟强": "Wěi qiáng", "伟": "wěi", "对不对": "duì bu duì", "乌": "wū", "龟": "guī", "几年级": "jǐ nián jí", "蜥蜴": "xī yì", "蜈蚣": "wú gōng", "东": "dōng", "弟": "dì", "教程": "jiào chéng", "阳": "yáng", "爷": "yé", "己": "jǐ", "在做": "zài zuò", "还喜欢": "hái xǐ huan", "谢谢您": "xiè xie nín",
      "太阳": "tài yáng", "月亮": "yuè liang", "跑步": "pǎo bù", "爷爷": "yé ye", "奶奶": "nǎi nai", "唱歌": "chàng gē", "跳舞": "tiào wǔ", "让": "ràng", "画画儿": "huà huà r", "画的是": "huà de shì",
      "看看": "kàn kan", "坐坐": "zuò zuo", "玩玩": "wán wan", "想想": "xiǎng xiang", "玩儿": "wán r", "吃饭": "chī fàn", "写字": "xiě zì", "打篮球": "dǎ lán qiú", "踢足球": "tī zú qiú", "睡觉": "shuì jiào", "看电视": "kàn diàn shì", "上课": "shàng kè", "打电话": "dǎ diàn huà",
      "漂亮": "piào liang", "健康": "jiàn kāng", "一起": "yì qǐ", "运动": "yùn dòng", "觉得": "jué de", "怎么样": "zěn me yàng", "跟": "gēn", "真": "zhēn", "早上": "zǎo shang", "晚上": "wǎn shang", "了": "le", "两个": "liǎng ge", "她们": "tā men",
      "画画": "huà huà", "说话": "shuō huà", "好的": "hǎo de", "大很多": "dà hěn duō", "哪个": "nǎ ge", "每天": "měi tiān", "帮助": "bāng zhù", "面条儿": "miàn tiáo r", "包子": "bāo zi", "玫瑰花": "méi gui huā", "小姐": "xiǎo jiě", "名字": "míng zi", "认识": "rèn shi", "自己": "zì jǐ", "好吃": "hǎo chī",
      "昨天": "zuó tiān", "八点": "bā diǎn", "蛋糕": "dàn gāo", "是谁": "shì shéi", "喜欢": "xǐ huan", "足": "zú", "口": "kǒu", "讠": "yán", "小故事": "xiǎo gù shi",
    },

    cast: {
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: face("xingxing"), voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: face("yueyue"), voice: "zh-CN-XiaoyiNeural" },
      mama: { zh: "妈妈", vi: "mẹ", image: face("yct-mama"), voice: "zh-CN-XiaoxiaoNeural" },
      nainai: { zh: "奶奶", vi: "bà nội", image: face("yct-nainai"), voice: "zh-CN-XiaoxiaoNeural" },
    },

    lessons: [
      {
        id: "1", time: "读一读 1", zh: "你在做什么呢", tone: "nǐ zài zuò shén me ne", title: "Cậu đang làm gì đấy?", say: "你在做什么呢？",
        place: "Trong xưởng vẽ, Nguyệt Nguyệt đứng trước khung vải, tay dính đầy màu. Tinh Tinh tò mò ngó vào.", image: img("scene-1"), book: "Sách trang 13 và 14", map: "我在画画儿呢。",
        dialogue: [["xingxing", "你在做什么呢？", "Cậu đang làm gì đấy?"], ["yueyue", "我在画画儿呢。", "Tớ đang vẽ tranh đây."], ["xingxing", "让我看看，你画的是什么？", "Cho tớ xem nào, cậu vẽ gì thế?"], ["yueyue", "太阳和月亮在跑步。", "Mặt trời và mặt trăng đang chạy bộ."]],
        words: [
          W("太阳", "tài yáng", "danh từ", "mặt trời", "sun", "thái dương", "w-taiyang", "我画了一个太阳。", "Tớ vẽ một mặt trời.", "Chữ 阳 có 日 (mặt trời) bên phải."),
          W("月亮", "yuè liang", "danh từ", "mặt trăng", "moon", "nguyệt lượng", "w-yueliang", "今天的月亮真漂亮。", "Trăng hôm nay đẹp thật.", "月 là trăng, cũng là tháng. Tên 月月 có hai mặt trăng!"),
          W("跑步", "pǎo bù", "động từ", "chạy bộ", "to run", "bào bộ", "w-paobu", "太阳和月亮在跑步。", "Mặt trời và mặt trăng đang chạy bộ.", "Chữ 跑 có 足 (chân) bên trái."),
          W("让", "ràng", "động từ", "để cho, cho phép", "to let", "nhượng", "w-rang", "让我看看！", "Cho tớ xem nào!", "让我 + việc làm: “để tớ…”."),
        ],
        grammar: [
          { title: "Đang làm gì: 在 + việc làm + 呢", formula: ["我", "在", "画画儿", "呢"], image: img("scene-1"),
            vi: "在 đứng trước việc làm, giống chữ “đang”. 呢 ở cuối câu, giống “đây” hoặc “đấy”.",
            arrows: [to("我画画儿。", "我在画画儿呢。", "Thêm 在 và 呢: đang vẽ ngay bây giờ."), fix("我画画儿在呢。", "我在画画儿呢。", "在 đứng trước việc làm."), to("我在画画儿呢。", "你在做什么呢？", "Hỏi bạn: thay việc làm bằng 做什么.")],
            ex: [["我在写字呢。", "Tớ đang viết chữ đây."]], build: [["我", "tớ"], ["在", "đang"], ["画画儿", "vẽ tranh"], ["呢。", "đây"]], buildVi: "Tớ đang vẽ tranh đây." },
          { title: "Cho tớ xem nào: 让我看看", formula: ["让我", "看看"], image: img("w-rang"),
            vi: "让我 là “để tớ”. Việc làm nói hai lần (看看, 玩玩) thì nghe nhẹ nhàng hơn: xem một chút, chơi một chút.",
            arrows: [to("让我看。", "让我看看。", "Nói hai lần: xem một chút thôi."), to("让我看看。", "让我玩玩，好吗？", "Đổi việc làm, thêm 好吗？ cho lễ phép."), fix("我让看看。", "让我看看。", "让 đứng đầu, rồi đến 我.")],
            ex: [["让我想想。", "Để tớ nghĩ xem nào."]], build: [["让我", "để tớ"], ["看看，", "xem một chút"], ["好吗？", "được không"]], buildVi: "Cho tớ xem một chút nhé?" },
        ],
        strokes: ["让", "在"],
      },
      {
        id: "2", time: "读一读 2", zh: "爷爷唱歌，奶奶跳舞", tone: "yé ye chàng gē", title: "Ông hát, bà múa", say: "爷爷唱歌呢，奶奶跳舞呢。",
        place: "Chiều Chủ nhật ở công viên, có tiếng nhạc rộn ràng. Mẹ và Nguyệt Nguyệt đi tìm ông bà.", image: img("scene-2"), book: "Sách trang 13 và 14", map: "爷爷唱歌呢，奶奶跳舞呢。",
        dialogue: [["mama", "爷爷、奶奶做什么呢？", "Ông bà đang làm gì thế?"], ["yueyue", "爷爷唱歌呢，奶奶跳舞呢。", "Ông đang hát, bà đang múa ạ."]],
        words: [
          W("爷爷", "yé ye", "danh từ", "ông nội, ông", "grandfather", "gia gia", "w-yeye", "爷爷唱歌呢。", "Ông đang hát.", "Phía trên chữ 爷 là 父: cha."),
          W("奶奶", "nǎi nai", "danh từ", "bà nội, bà", "grandmother", "nãi nãi", "w-nainai", "奶奶跳舞呢。", "Bà đang múa.", "Chữ 奶 có 女: người nữ. 牛奶 là sữa bò, cũng chữ này."),
          W("唱歌", "chàng gē", "động từ", "hát", "to sing", "xướng ca", "w-changge", "我喜欢唱歌。", "Tớ thích hát.", "Chữ 唱 có 口 (miệng): hát bằng miệng."),
          W("跳舞", "tiào wǔ", "động từ", "nhảy múa", "to dance", "khiêu vũ", "w-tiaowu", "和我一起跳舞，好吗？", "Nhảy cùng tớ nhé?", "Chữ 跳 có 足 (chân), giống 跑 và 踢."),
        ],
        grammar: [
          { title: "Nói gọn: chỉ cần 呢 ở cuối", formula: ["爷爷", "唱歌", "呢"], image: img("scene-2"),
            vi: "Khi nói nhanh, bỏ 在 đi cũng được. Còn 呢 ở cuối là vẫn hiểu “đang”.",
            arrows: [to("爷爷在唱歌呢。", "爷爷唱歌呢。", "Bỏ 在, câu ngắn hơn mà nghĩa vẫn thế."), to("爷爷唱歌呢。", "奶奶跳舞呢。", "Đổi người, đổi việc."), fix("呢奶奶跳舞。", "奶奶跳舞呢。", "呢 luôn đứng cuối câu.")],
            ex: [["弟弟睡觉呢。", "Em trai đang ngủ."]], build: [["奶奶", "bà"], ["跳舞", "múa"], ["呢。", "đang… đấy"]], buildVi: "Bà đang múa đấy." },
        ],
        chain: { frame: "奶奶___呢。", vi: "Đổi việc, nói cả câu.", title: "Bà đang làm gì nhỉ?", items: [["跳舞", "Bà đang múa.", img("w-tiaowu")], ["唱歌", "Bà đang hát.", img("i-sing")], ["跑步", "Bà đang chạy bộ.", img("i-run")], ["看电视", "Bà đang xem ti vi.", img("i-tv")]] },
        pairTitle: "Đi tìm người nhà: một bạn hỏi, một bạn vừa diễn vừa đáp",
        pair: [["爷爷做什么呢？", "Ông đang làm gì thế?"], ["爷爷唱歌呢。", "Ông đang hát."], ["让我看看！", "Cho tớ xem nào!"], ["你在做什么呢？", "Còn cậu đang làm gì đấy?"]],
        strokes: ["月", "唱"],
      },
      {
        id: "3", time: "玩一玩", zh: "谁吃了蛋糕", tone: "shéi chī le dàn gāo", title: "Phá án: ai ăn bánh kem?", say: "你在做什么呢？",
        place: "Chiếc bánh kem của lớp vẽ biến mất từ tám giờ tối qua! Mời các thám tử nhí vào cuộc.", image: img("scene-3"), book: "Sách trang 15", map: "昨天八点，我在睡觉呢。",
        words: [], grammar: [],
        match: { vi: "Bạn ấy muốn làm gì?", lead: "Nhìn hình bên trái, tìm câu xin phép hợp với nó.", pairs: [
          { img: img("m-1"), lvi: "bạn nhìn giá vẽ", r: "让我画画，好吗？", say: "让我画画，好吗？", vi: "Cho tớ vẽ với nhé?" }, { img: img("m-2"), lvi: "các bạn quanh máy tính", r: "让我看看，好吗？", say: "让我看看，好吗？", vi: "Cho tớ xem với nhé?" },
          { img: img("m-3"), lvi: "chiếc ô tô đồ chơi", r: "让我坐坐，好吗？", say: "让我坐坐，好吗？", vi: "Cho tớ ngồi thử nhé?" }, { img: img("m-4"), lvi: "bộ đồ chơi pha trà", r: "让我玩玩，好吗？", say: "让我玩玩，好吗？", vi: "Cho tớ chơi với nhé?" }] },
        game: { zh: "谁吃了蛋糕？", vi: "Vụ án chiếc bánh kem", lead: "Tám giờ tối qua, ai đó ăn hết bánh. Chạm từng người để nghe họ kể mình đang làm gì. Nhìn hình thật kỹ: ai nói một đằng, hình vẽ một nẻo?", cls: "on-pale" },
        say2: { zh: "昨天八点", vi: "Lúc tám giờ tối qua, mình đang…", lead: "Một bạn làm thám tử, hỏi cả lớp: 昨天八点，你在做什么呢？ Mỗi bạn chọn một hình để trả lời.", cls: "",
          frames: [["我", "我在___呢。", "Tớ đang ___."], ["你", "你在___吗？", "Cậu đang ___ à?"]],
          items: [{ w: "吃饭", vi: "ăn cơm", image: img("i-eat") }, { w: "唱歌", vi: "hát", image: img("i-sing") }, { w: "跳舞", vi: "nhảy múa", image: img("w-tiaowu") }, { w: "写字", vi: "viết chữ", image: img("i-write") }, { w: "打篮球", vi: "chơi bóng rổ", image: img("i-ball") }, { w: "踢足球", vi: "đá bóng", image: img("i-kick") },
            { w: "睡觉", vi: "ngủ", image: img("i-sleep") }, { w: "玩儿", vi: "chơi", image: img("i-play") }, { w: "看电视", vi: "xem ti vi", image: img("i-tv") }, { w: "跑步", vi: "chạy bộ", image: img("i-run") }, { w: "上课", vi: "học bài trên lớp", image: img("i-class") }, { w: "打电话", vi: "gọi điện thoại", image: img("i-phone") }] },
        strokes: [],
      },
      {
        id: "4", time: "小故事", zh: "爷爷和奶奶", tone: "yé ye hé nǎi nai", title: "Truyện: Ông và bà", say: "我们一起来运动，你们觉得怎么样？",
        place: "Bà thích mặt trời, ông thích mặt trăng. Buổi sáng và buổi tối, công viên nhà mình vui lắm!", image: img("st-4"), book: "Sách trang 16", map: "奶奶喜欢太阳，爷爷喜欢月亮。",
        words: [], grammar: [], strokes: ["爷", "奶"],
        story: { zh: "爷爷和奶奶", vi: "Ông và bà", after: "Kể về ông bà của mình: 我爷爷喜欢…，我奶奶喜欢…",
          panels: [
            { image: img("st-1"), lines: [["", "奶奶喜欢太阳，", "Bà thích mặt trời,"], ["", "爷爷喜欢月亮。", "ông thích mặt trăng."]] },
            { image: img("st-2"), lines: [["", "早上，奶奶跟太阳一起跳舞，", "Buổi sáng, bà nhảy múa cùng mặt trời,"], ["", "奶奶真漂亮。", "bà đẹp thật."]] },
            { image: img("st-3"), lines: [["", "晚上，爷爷跟月亮一起跑步，", "Buổi tối, ông chạy bộ cùng mặt trăng,"], ["", "爷爷真健康。", "ông khỏe thật."]] },
            { image: img("st-4"), lines: [["nainai", "我们一起来运动，你们觉得怎么样？", "Chúng ta cùng vận động đi, các cháu thấy thế nào?"]] },
          ] },
      },
      {
        id: "5", time: "练一练", zh: "对不对", tone: "duì bu duì", title: "Làm bài kiểm tra trong sách", say: "太阳和月亮哪个大？",
        place: "Tranh đã khô, cọ đã rửa. Cả lớp ngồi giữa phòng tranh làm bài kiểm tra trong sách.", image: img("scene-5"), book: "Sách trang 17", map: "你在画什么呢？",
        words: [], grammar: [], strokes: [],
        listen: { how: "pics", pics: [["A", img("t-a"), "hai người khiêu vũ"], ["B", img("t-b"), "bạn gái đang vẽ"], ["C", img("t-c"), "cô đọc sách cùng em nhỏ"], ["D", img("t-d"), "các hành tinh"]],
          items: [
            { talk: [["m", "你在画什么呢？", "Con đang vẽ gì đấy?"], ["g", "我在画小猫和小狗。", "Con đang vẽ mèo con và cún con."]], a: "B", why: "Hình B là bạn gái đang vẽ." },
            { talk: [["m", "和我一起跳舞，好吗？", "Nhảy cùng tôi nhé?"], ["w", "好的。", "Vâng."]], a: "A", why: "Hình A có hai người khiêu vũ." },
            { talk: [["b", "太阳和月亮哪个大？", "Mặt trời và mặt trăng, cái nào to hơn ạ?"], ["w", "太阳大，太阳比月亮大很多。", "Mặt trời to hơn, to hơn mặt trăng rất nhiều."]], a: "D", why: "Nói về mặt trời, mặt trăng thì tìm hình các hành tinh." },
            { talk: [["b", "看什么书呢？让我也看看。", "Đang đọc sách gì thế? Cho con xem với."], ["w", "汉语书。", "Sách tiếng Trung."]], a: "C", why: "Hình C có cô và em nhỏ cùng đọc sách." },
          ] },
        read: { how: "sent", items: [
          { image: img("t-5"), o: ["包子比面条儿好吃。", "你认识自己的名字吗？", "她们两个都爱唱歌。"], a: "她们两个都爱唱歌。", vi: "Hai bạn ấy đều thích hát.", why: "Hai bạn gái cầm micro đang hát." },
          { image: img("t-6"), o: ["您让我再想想。", "我喜欢跳舞，还喜欢唱歌。", "小姐，买玫瑰花吗？"], a: "我喜欢跳舞，还喜欢唱歌。", vi: "Tớ thích nhảy, còn thích hát nữa.", why: "Bạn gái đội mũ, mặc váy, đang nhảy." },
          { image: img("t-7"), o: ["今天的月亮真漂亮。", "谢谢您的帮助！", "他们在看电视。"], a: "今天的月亮真漂亮。", vi: "Trăng hôm nay đẹp thật.", why: "Trên trời có mặt trăng: 月亮." },
          { image: img("t-8"), o: ["你和爷爷、奶奶一起去吗？", "奶奶不让我说话。", "我每天都跑步。"], a: "奶奶不让我说话。", vi: "Bà không cho cháu nói chuyện.", why: "Bà đặt ngón tay lên môi: suỵt!" },
        ] },
        tricky: [["r", "ràng", "Cong lưỡi, hơi rung nhẹ, không đọc thành “z” hay “l”.", "让"], ["ch", "chàng gē", "Cong lưỡi và bật hơi mạnh, khác “zh”.", "唱歌"], ["yue", "yuè liang", "Chu môi đọc “uê” liền một hơi, không đọc “duê”.", "月亮"], ["t", "tài, tiào", "Bật hơi mạnh như “th”. Đặt tay trước miệng sẽ thấy gió.", "太阳"]],
      },
    ],

    walk: {
      intro: "Đóng vai Tinh Tinh đi một vòng xưởng vẽ và công viên. Mỗi câu đúng thêm một đốm màu lên bảng pha màu.", got: "Đúng rồi, thêm một đốm màu!",
      stops: [
        { time: "Xưởng vẽ", vi: "Nguyệt Nguyệt đang cúi xuống làm gì đó. Hỏi thế nào?", a: "你在做什么呢？", o: ["你喜欢什么呢？", "你做在什么呢？"] },
        { time: "Khung vải", vi: "Nguyệt Nguyệt đang vẽ. Bạn ấy đáp thế nào?", a: "我在画画儿呢。", o: ["我画画儿在呢。", "我在睡觉呢。"] },
        { time: "Bức tranh", vi: "Tinh Tinh muốn xem tranh. Nói gì?", a: "让我看看！", o: ["我让看看！", "让你看看！"] },
        { time: "Bầu trời", vi: "Trong tranh, mặt trời và mặt trăng đang chạy. Nói thế nào?", a: "太阳和月亮在跑步。", o: ["太阳和月亮在睡觉。", "太阳和月亮跑步在。"] },
        { time: "Công viên", vi: "Ông đang hát. Nói cho mẹ biết.", a: "爷爷唱歌呢。", o: ["爷爷跳舞呢。", "呢爷爷唱歌。"] },
        { time: "Sân nhảy", vi: "Muốn mời bà nhảy cùng. Nói gì?", a: "和我一起跳舞，好吗？", o: ["让我坐坐，好吗？", "奶奶在看电视吗？"] },
      ],
      all: "Đủ sáu màu, vẽ được cả cầu vồng rồi!", some: "Được {n} đốm màu. Đi lại một vòng để đủ sáu màu nhé.",
    },
    cando: [["Hỏi bạn đang làm gì.", "你在做什么呢？"], ["Nói mình đang làm gì.", "我在画画儿呢。"], ["Xin xem một chút.", "让我看看！"], ["Kể ông bà đang làm gì.", "爷爷唱歌呢，奶奶跳舞呢。"], ["Khen mặt trăng đẹp.", "今天的月亮真漂亮。"]],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Muốn biết bạn đang làm gì, hỏi thế nào?", a: "你在做什么呢？", o: ["你喜欢什么？", "你几年级？"] },
      { id: "q2", l: 1, mode: "listen", say: "我在画画儿呢。", q: "Nghe và chọn nghĩa đúng.", a: "Tớ đang vẽ tranh đây.", o: ["Tớ thích vẽ tranh.", "Tớ đang viết chữ đây."] },
      { id: "q3", l: 1, mode: "order", q: "Tớ đang viết chữ đây.", a: ["我", "在", "写字", "呢。"] },
      { id: "q4", l: 1, mode: "tone", say: "月亮", q: "Nghe và chọn pinyin đúng.", a: "yuèliang", o: ["yuéliang", "yuēliàng"] },
      { id: "q5", l: 1, mode: "mc", q: "“Cho tớ xem nào” là câu nào?", a: "让我看看。", o: ["我让看看。", "看看让我。"], why: "让 đứng đầu, rồi đến 我." },
      { id: "q6", l: 1, mode: "tf", q: "太阳 là mặt trăng.", a: "Sai", why: "太阳 là mặt trời, 月亮 là mặt trăng." },
      { id: "q7", l: 2, mode: "mc", q: "“Bà đang múa” nói thế nào?", a: "奶奶跳舞呢。", o: ["奶奶唱歌呢。", "爷爷跳舞呢。"] },
      { id: "q8", l: 2, mode: "listen", say: "爷爷唱歌呢。", q: "Nghe. Ai đang làm gì?", a: "ông đang hát", o: ["bà đang hát", "ông đang múa"] },
      { id: "q9", l: 2, mode: "order", q: "Nhảy cùng tớ nhé?", a: ["和我", "一起", "跳舞，", "好吗？"] },
      { id: "q10", l: 2, mode: "tone", say: "跳舞", q: "Nghe và chọn pinyin đúng.", a: "tiàowǔ", o: ["tiáowǔ", "tiàowù"] },
      { id: "q11", l: 2, mode: "mc", q: "Chữ nào có hình cái miệng 口, vì ta hát bằng miệng?", a: "唱", o: ["跳", "跑"] },
      { id: "q12", l: 3, mode: "mc", q: "Thấy bạn chơi đồ chơi hay quá. Xin chơi cùng thế nào?", a: "让我玩玩，好吗？", o: ["让我想想，好吗？", "你在睡觉吗？"] },
      { id: "q13", l: 3, mode: "listen", say: "我在看电视呢。", q: "Nghe. Bạn ấy đang làm gì?", a: "xem ti vi", o: ["gọi điện thoại", "chạy bộ"] },
      { id: "q14", l: 3, mode: "mc", q: "Thám tử hỏi: 昨天八点，你在做什么呢？ Đáp thế nào?", a: "我在睡觉呢。", o: ["我八点睡觉吗？", "我是老师。"] },
      { id: "q15", l: 3, mode: "tf", q: "打电话 nghĩa là “gọi điện thoại”.", a: "Đúng", why: "电话 là điện thoại." },
      { id: "q16", l: 4, mode: "mc", q: "Trong truyện, ai thích mặt trời?", a: "奶奶", o: ["爷爷", "妈妈"] },
      { id: "q17", l: 4, mode: "listen", say: "晚上，爷爷跟月亮一起跑步。", q: "Nghe. Ông chạy bộ lúc nào?", a: "buổi tối", o: ["buổi sáng", "buổi trưa"] },
      { id: "q18", l: 4, mode: "order", q: "Bà thích mặt trời.", a: ["奶奶", "喜欢", "太阳。"] },
      { id: "q19", l: 4, mode: "mc", q: "Khen ông khỏe thật, nói thế nào?", a: "爷爷真健康。", o: ["爷爷真漂亮。", "爷爷真热。"] },
      { id: "q20", l: 5, mode: "listen", say: "太阳比月亮大很多。", q: "Nghe. Cái nào to hơn?", a: "mặt trời", o: ["mặt trăng", "bằng nhau"] },
      { id: "q21", l: 5, mode: "mc", q: "Bà đặt ngón tay lên môi. Câu nào hợp?", a: "奶奶不让我说话。", o: ["奶奶让我唱歌。", "奶奶在跑步呢。"] },
      { id: "q22", l: 5, mode: "mc", q: "Ngẩng nhìn trời đêm, khen thế nào?", a: "今天的月亮真漂亮。", o: ["今天的太阳真大。", "今天真热。"] },
      { id: "q23", l: 5, mode: "tone", say: "让", q: "Nghe và chọn pinyin đúng.", a: "ràng", o: ["ráng", "rǎng"] },
      { id: "q24", l: 5, mode: "tf", q: "她们两个都爱唱歌 nghĩa là cả hai bạn ấy đều thích hát.", a: "Đúng", why: "两个 là hai người, 都 là đều." },
    ],
    /* the cake case: name, what they say, meaning, picture; the last flag is the one who is fibbing */
    suspects: [["爷爷", "我在唱歌呢。", "Ông đang hát.", "c-1"], ["奶奶", "我在跳舞呢。", "Bà đang nhảy múa.", "c-2"], ["姐姐", "我在打电话呢。", "Chị đang gọi điện thoại.", "c-3"], ["弟弟", "我在睡觉呢。", "Em đang ngủ mà.", "c-4", 1], ["明明", "我在踢足球呢。", "Tớ đang đá bóng.", "c-5"], ["月月", "我在画画儿呢。", "Tớ đang vẽ tranh.", "c-6"]],
    extraSay: ["昨天八点，你在做什么呢？", "弟弟吃了蛋糕！", "昨天八点，我在睡觉呢。"],
  };
})();
