/* YCT 3 (YCT标准教程 3), Lesson 3: 我在画画儿呢。 All content of the review page and the presentation. Source: book pages 13–17,
   the text translation (p64), test listening script (p68) and test answers (p70) at the back of the book. For children of about 6 to 10.
   Written for this page, not in the book: the Vietnamese, the answers to Let's match (the book has none; the pictures here are drawn to fit them),
   the easels, the detective game with the cake, the grandparents cards, the extra practice questions. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct3-lesson3-drawing", course: "YCT 3", lesson: "Bài 3", kit: "yct", digits: true,
      title: "我在画画儿呢。", titlePy: "wǒ zài huà huàr ne", titleVi: "Tớ đang vẽ tranh.", hero: "我在画画儿呢。", heroPy: "wǒ zài huà huà r ne",
      line: "Xưởng vẽ nhí mở cửa rồi! Sáu giá vẽ còn phủ khăn. Chạm một giá vẽ để hỏi bạn đang vẽ gì.",
      about: "Hỏi và nói ai đang làm gì với 在…呢, xin xem, xin thử với 让我…，好吗, kể ông bà đang hát, múa, chạy bộ. Trang làm theo một xưởng vẽ nhí: sáu giá vẽ phủ khăn để đoán tranh, máy ghép câu vẽ ông bà, trò thám tử tìm ai ăn mất bánh và truyện 爷爷和奶奶.",
      theme: "#7a3fb5", navLabel: "Bảng màu của bài", startLabel: "Vào xưởng vẽ", home: "../../index.html",
    },
    design: { concept: "a children's art studio where the sun and the moon in a painting come alive; the landing is six covered easels to ask about", navigation: "paint dabs on a wooden palette", signature: "the six easels: ask 你在画什么呢？ and the cloth slides off the picture", fonts: ["Fuzzy Bubbles", "LXGW WenKai GB", "Andika"], palette: ["#7a3fb5", "#2a1747", "#f3ecfb", "#ffc233", "#e8553d"] },
    hero: { image: img("hero"), focus: "50% 30%" },
    lexicon: {
      /* earlier lessons */ "谢谢": "xiè xie", "你们": "nǐ men", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "王": "Wáng", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "天": "tiān", "是": "shì", "很": "hěn", "一": "yī", "妈妈": "mā ma", "的": "de", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "个": "gè", "多": "duō", "两": "liǎng", "书": "shū", "六": "liù", "今天": "jīn tiān", "今": "jīn", "去": "qù", "怎么": "zěn me", "好的": "hǎo de", "明": "míng", "看": "kàn", "电": "diàn", "玩": "wán", "售货员": "shòu huò yuán", "女": "nǚ", "男": "nán", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "爸爸": "bà ba", "做": "zuò", "饭": "fàn", "他们": "tā men", "坐": "zuò", "后": "hòu", "上": "shàng", "医生": "yī shēng", "读": "dú", "唱": "chàng", "歌": "gē", "友": "yǒu", "朋": "péng", "医": "yī", "弟弟": "dì di", "睡": "shuì", "说": "shuō", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "觉": "jiào", "雪": "xuě", "来": "lái", "月": "yuè", "服务员": "fú wù yuán", "说话": "shuō huà", "话": "huà", "字": "zì", "早": "zǎo", "她们": "tā men", "晚": "wǎn", "同学们": "tóng xué men", "名": "míng", "哥哥": "gē ge", "妹妹": "mèi mei", "说一说": "shuō yi shuō", "事": "shì", "猫": "māo", "小猫": "xiǎo māo", "狗": "gǒu", "小狗": "xiǎo gǒu", "帮": "bāng", "教": "jiào", "起": "qǐ", "样": "yàng", "面": "miàn", "爸": "bà", "足": "zú", "踢": "tī", "球": "qiú", "得": "de", "条": "tiáo", "服": "fú", "鱼": "yú", "步": "bù", "跑": "pǎo", "动": "dòng", "儿": "ér", "每": "měi", "乐": "lè", "看书": "kàn shū", "漂": "piào", "花": "huā", "孩": "hái", "跳": "tiào", "舞": "wǔ", "起来": "qǐ lái", "包": "bāo", "长": "cháng", "张": "zhāng", "子": "zi", "什": "shén", "么": "me", "姐": "jiě", "认": "rèn", "识": "shi", "练": "liàn", "故事": "gù shi", "自": "zì", "准": "zhǔn", "星": "xīng", "喜": "xǐ", "欢": "huān", "汉": "hàn", "亮": "liàng", "去吗": "qù ma", "蛋": "dàn", "糕": "gāo", "奶": "nǎi", "视": "shì", "吃了": "chī le", "服务": "fú wù", "员": "yuán", "熊猫": "xióng māo", "熊": "xióng", "程": "chéng", "将": "jiāng", "货": "huò", "售": "shòu", "象": "xiàng", "强": "qiáng", "公": "gōng", "练一练": "liàn yi liàn", "标准": "biāo zhǔn", "健": "jiàn", "连": "lián", "玫瑰": "méi gui", "面条": "miàn tiáo", "芳": "fāng", "看什么": "kàn shén me", "丽": "lì", "妹": "mèi", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "小故事": "xiǎo gù shi", "伟强": "Wěi qiáng", "伟": "wěi", "乌": "wū", "龟": "guī", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "弟": "dì", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "画一画": "huà yi huà", "鸭": "yā", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "连一连": "lián yi lián", "怎": "zěn", "骆驼": "luò tuo", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "我看看": "wǒ kàn kan", "画什么": "huà shén me", "丑": "chǒu", "真漂亮": "zhēn piào liang",
      "在": "zài", "呢": "ne", "画": "huà", "画画儿": "huà huà r", "画儿": "huà r", "画画": "huà hua", "让": "ràng", "太阳": "tài yáng", "月亮": "yuè liang", "跑步": "pǎo bù", "爷爷": "yé ye", "奶奶": "nǎi nai", "唱歌": "chàng gē", "跳舞": "tiào wǔ",
      "看看": "kàn kan", "玩玩": "wán wan", "坐坐": "zuò zuo", "想想": "xiǎng xiang", "说说": "shuō shuo", "好吗": "hǎo ma", "做什么": "zuò shén me", "什么": "shén me", "画的是": "huà de shì",
      "跟": "gēn", "一起": "yì qǐ", "早上": "zǎo shang", "晚上": "wǎn shang", "真": "zhēn", "漂亮": "piào liang", "健康": "jiàn kāng", "运动": "yùn dòng", "觉得": "jué de", "怎么样": "zěn me yàng", "喜欢": "xǐ huan", "一起来": "yì qǐ lái",
      "包子": "bāo zi", "面条儿": "miàn tiáo r", "好吃": "hǎo chī", "认识": "rèn shi", "自己": "zì jǐ", "名字": "míng zi", "两个": "liǎng ge", "都": "dōu", "爱": "ài", "还": "hái", "小姐": "xiǎo jiě", "买": "mǎi", "玫瑰花": "méi gui huā",
      "帮助": "bāng zhù", "电视": "diàn shì", "看电视": "kàn diàn shì", "不让": "bú ràng", "每天": "měi tiān", "很多": "hěn duō", "哪个": "nǎ ge", "汉语": "hàn yǔ", "汉语书": "hàn yǔ shū", "比": "bǐ",
      "蛋糕": "dàn gāo", "踢足球": "tī zú qiú", "足球": "zú qiú", "吃饭": "chī fàn", "睡觉": "shuì jiào", "将军": "jiāng jūn", "命令": "mìng lìng", "谁": "shéi", "了": "le", "也": "yě", "和": "hé", "画画儿呢": "huà huà r ne",
    },
    cast: { ...{
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
      mali: { zh: "玛丽", vi: "Mary", image: "../_cast/assets/img/face-yct-mali.webp", voice: "zh-CN-XiaoyiNeural" },
      david: { zh: "大卫", vi: "David", image: "../_cast/assets/img/face-yct-david.webp", voice: "zh-CN-YunxiaNeural" },
      didi: { zh: "弟弟", vi: "Em trai", image: "../_cast/assets/img/face-yct-didi.webp", voice: "zh-CN-YunxiaNeural" },
      teacher: { zh: "老师", vi: "Cô giáo", image: "../_cast/assets/img/face-yct-teacher.webp", voice: "zh-CN-XiaoxiaoNeural" },
    }, yeye: { zh: "爷爷", vi: "Ông", voice: "zh-CN-YunjianNeural" }, nainai: { zh: "奶奶", vi: "Bà", voice: "zh-CN-XiaoxiaoNeural" } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "我在画画儿呢", tone: "wǒ zài huà huà r ne", title: "Bạn đang làm gì thế?", say: "我在画画儿呢。", place: "Trong xưởng vẽ, Tinh Tinh thấy Nguyệt Nguyệt đang đứng bên giá vẽ.", image: img("scene-1"), book: "Sách trang 13 và 14",
        dialogue: [["xingxing", "你在做什么呢？", "Bạn đang làm gì thế?"], ["yueyue", "我在画画儿呢。", "Tớ đang vẽ tranh."], ["xingxing", "让我看看，你画的是什么？", "Để tớ xem nào, bạn vẽ cái gì thế?"], ["yueyue", "太阳和月亮在跑步。", "Mặt trời và mặt trăng đang chạy bộ."]],
        words: [
          w("太阳", "tàiyáng", "danh từ", "mặt trời", "sun", "thái dương", "w-taiyang", [["太阳在跑步。", "Mặt trời đang chạy bộ."]]),
          w("月亮", "yuèliang", "danh từ", "mặt trăng", "moon", "nguyệt lượng", "w-yueliang", [["太阳和月亮", "mặt trời và mặt trăng"]], "Chữ 亮 đọc nhẹ: yuèliang."),
          w("跑步", "pǎobù", "động từ", "chạy bộ", "run, jog", "bào bộ", "w-paobu", [["我在跑步呢。", "Tớ đang chạy bộ."]]),
          w("让", "ràng", "động từ", "để, cho (ai làm gì)", "let", "nhượng", "w-rang", [["让我说。", "Để tớ nói."], ["让我看看。", "Để tớ xem nào."]], "Muốn xin được làm gì thì nói 让我 rồi đến việc đó."),
        ],
        grammar: [
          { title: "在…呢: đang làm gì", formula: ["我", "在", "画画儿", "呢。"], image: img("scene-1"), vi: "Việc đang diễn ra ngay lúc này: đặt 在 trước việc làm và 呢 ở cuối câu.",
            arrows: [{ from: "我画画儿。", to: "我在画画儿呢。", why: "Thêm 在 và 呢: việc đang diễn ra." }, { from: "我画画儿在呢。", to: "我在画画儿呢。", why: "在 đứng trước việc làm.", fix: true }, { from: "你在做什么呢？", to: "我在画画儿呢。", why: "Hỏi và đáp cùng một khuôn." }],
            ex: [["你在做什么呢？", "Bạn đang làm gì thế?"], ["太阳和月亮在跑步。", "Mặt trời và mặt trăng đang chạy bộ."]], build: [["我", "tớ"], ["在", "đang"], ["画画儿", "vẽ tranh"], ["呢。", "(đang)"]], buildVi: "Tớ đang vẽ tranh." },
          { title: "让我 + việc: để tớ …", formula: ["让", "我", "看看"], image: img("w-rang"), vi: "让 là “để, cho”. 让我看看 là xin để mình xem.",
            arrows: [{ from: "我看看。", to: "让我看看。", why: "Thêm 让 ở đầu: xin để mình làm." }, { from: "我让看看。", to: "让我看看。", why: "让 đứng trước 我.", fix: true }, { from: "让我看看。", to: "让我说。", why: "Đổi việc muốn làm." }],
            ex: [["让我看看。", "Để tớ xem nào."], ["让我说。", "Để tớ nói."]], build: [["让", "để"], ["我", "tớ"], ["看看。", "xem nào"]], buildVi: "Để tớ xem nào." },
        ],
        game: { zh: "将军的命令", vi: "Lệnh của tướng quân", image: img("game-general"), how: ["Cô giáo làm tướng quân trước, dùng từ mới ra lệnh cho một bạn.", "Bạn đó làm đúng động tác thì trở thành tướng quân, ra lệnh cho một bạn khác.", "Ai làm sai động tác thì về chỗ, tướng quân chọn bạn khác."], say: [["跑步！", "Chạy bộ!"], ["唱歌！", "Hát!"], ["跳舞！", "Múa!"], ["让我看看你跳舞！", "Cho tớ xem bạn múa nào!"]] },
        strokes: ["画", "让"],
      },
      {
        id: "2", time: "读一读 2", zh: "爷爷唱歌呢", tone: "yé ye chàng gē ne", title: "Ông hát, bà múa", say: "爷爷唱歌呢，奶奶跳舞呢。", place: "Chiều ở công viên, Tinh Tinh và Nguyệt Nguyệt mang giá vẽ ra vẽ các ông các bà.", image: img("scene-2"), book: "Sách trang 14",
        dialogue: [["xingxing", "爷爷、奶奶做什么呢？", "Các ông các bà đang làm gì thế?"], ["yueyue", "爷爷唱歌呢，奶奶跳舞呢。", "Các ông đang hát, các bà đang múa."]],
        words: [
          w("爷爷", "yéye", "danh từ", "ông (bố của bố)", "grandfather", "gia gia", "w-yeye", [["我爷爷", "ông của tớ"]], "Chữ thứ hai đọc nhẹ. Gặp ông cụ ngoài đường cũng gọi 爷爷."),
          w("奶奶", "nǎinai", "danh từ", "bà (mẹ của bố)", "grandmother", "nãi nãi", "w-nainai", [["奶奶跳舞呢。", "Bà đang múa."]]),
          w("唱歌", "chànggē", "động từ", "hát", "sing", "xướng ca", "w-changge", [["爷爷唱歌呢。", "Ông đang hát."]]),
          w("跳舞", "tiàowǔ", "động từ", "nhảy múa", "dance", "khiêu vũ", "w-tiaowu", [["奶奶跳舞呢。", "Bà đang múa."]]),
        ],
        grammar: [
          { title: "Ai + việc + 呢: ai đang làm gì", formula: ["爷爷", "唱歌", "呢。"], image: img("scene-2"), vi: "Không có 在 cũng được: chỉ cần 呢 ở cuối là việc đang diễn ra.",
            arrows: [{ from: "爷爷在唱歌呢。", to: "爷爷唱歌呢。", why: "Bỏ 在 đi vẫn là “đang hát”." }, { from: "爷爷呢唱歌。", to: "爷爷唱歌呢。", why: "呢 luôn ở cuối câu.", fix: true }, { from: "爷爷唱歌呢。", to: "奶奶跳舞呢。", why: "Đổi người, đổi việc." }],
            ex: [["爷爷、奶奶做什么呢？", "Ông bà đang làm gì thế?"], ["爷爷唱歌呢，奶奶跳舞呢。", "Ông đang hát, bà đang múa."]], build: [["奶奶", "bà"], ["跳舞", "múa"], ["呢。", "(đang)"]], buildVi: "Bà đang múa." },
        ],
        maker: { zh: "画一画", vi: "Vẽ một câu", note: "Chọn ai và việc gì, bức tranh sẽ nói thành câu. Đọc to câu của mình.",
          rows: [{ vi: "Ai?", opts: [["爷爷", "爷爷", "ông", img("w-yeye")], ["奶奶", "奶奶", "bà", img("w-nainai")], ["太阳", "太阳", "mặt trời", img("w-taiyang")], ["月亮", "月亮", "mặt trăng", img("w-yueliang")], ["小猫", "小猫", "mèo con", img("p-cat")]] },
            { vi: "Đang làm gì?", opts: [["唱歌", "唱歌", "hát", img("w-changge")], ["跳舞", "跳舞", "múa", img("w-tiaowu")], ["跑步", "跑步", "chạy bộ", img("w-paobu")], ["画画儿", "画画儿", "vẽ tranh", img("p-draw")], ["睡觉", "睡觉", "ngủ", img("p-sleep")]] }],
          out: ([a, b]) => [`${a}在${b}呢。`, `${{ 爷爷: "Ông", 奶奶: "Bà", 太阳: "Mặt trời", 月亮: "Mặt trăng", 小猫: "Mèo con" }[a]} đang ${{ 唱歌: "hát", 跳舞: "múa", 跑步: "chạy bộ", 画画儿: "vẽ tranh", 睡觉: "ngủ" }[b]}.`] },
        strokes: ["唱", "奶"],
      },
      {
        id: "3", time: "连一连", zh: "让我看看，好吗", tone: "ràng wǒ kàn kan, hǎo ma", title: "Để tớ thử với!", say: "让我看看，好吗？", place: "Ai cũng muốn được thử! Xin phép bạn bằng 让我…，好吗？ rồi chơi trò thám tử.", image: img("scene-3"), book: "Sách trang 15", words: [],
        grammar: [
          { title: "让我 + việc nói hai lần + ，好吗？", formula: ["让我", "看看", "，好吗？"], image: img("scene-3"), vi: "Nói việc hai lần (看看, 玩玩, 坐坐) là “thử một chút”. Thêm 好吗 ở cuối là hỏi ý bạn.",
            arrows: [{ from: "让我看看。", to: "让我看看，好吗？", why: "Thêm 好吗: hỏi ý bạn, lễ phép hơn." }, { from: "让我好吗看看？", to: "让我看看，好吗？", why: "好吗 luôn ở cuối câu.", fix: true }, { from: "让我看看，好吗？", to: "让我坐坐，好吗？", why: "Đổi việc: 玩玩, 画画, 坐坐." }],
            ex: [["让我玩玩，好吗？", "Cho tớ chơi một chút được không?"], ["让我坐坐，好吗？", "Cho tớ ngồi thử được không?"]], build: [["让我", "để tớ"], ["玩玩，", "chơi một chút"], ["好吗？", "được không"]], buildVi: "Cho tớ chơi một chút được không?" },
        ],
        match: { zh: "连一连", vi: "Nhìn hình, chọn câu xin phép", note: "Bạn nhỏ trong hình muốn làm gì? Chọn câu A, B, C hay D.", bank: [["A", null, "让我看看，好吗？", "Cho tớ xem với được không?"], ["B", null, "让我玩玩，好吗？", "Cho tớ chơi một chút được không?"], ["C", null, "让我画画，好吗？", "Cho tớ vẽ một chút được không?"], ["D", null, "让我坐坐，好吗？", "Cho tớ ngồi thử được không?"]],
          items: [
            { kind: "pick", lines: [], image: img("match-1"), a: "C", vi: "Cho tớ vẽ một chút được không?", why: "Bạn trai cầm bút vẽ, bạn gái cũng muốn vẽ." }, { kind: "pick", lines: [], image: img("match-2"), a: "B", vi: "Cho tớ chơi một chút được không?", why: "Các bạn đang chơi trò chơi trên máy tính." },
            { kind: "pick", lines: [], image: img("match-3"), a: "D", vi: "Cho tớ ngồi thử được không?", why: "Bạn gái ngồi trong xe đồ chơi, bạn trai muốn ngồi thử." }, { kind: "pick", lines: [], image: img("match-4"), a: "A", vi: "Cho tớ xem với được không?", why: "Bạn gái giấu bức tranh sau lưng, bạn kia muốn xem." },
          ] },
        game: { zh: "谁吃了蛋糕？", vi: "Thám tử nhí: ai ăn mất bánh?", image: img("game-detective"), how: ["Cô giáo làm thám tử. Cô kể: 8 giờ sáng hôm qua, chiếc bánh kem của lớp biến mất!", "Từng bạn đứng lên nói lúc đó mình đang làm gì: 我在…呢。 Nhìn 12 hình trong sách trang 15 để chọn việc.", "Bạn nào nói sai câu hoặc nói trùng việc bạn trước sẽ bị nghi là đã ăn bánh, và lên làm thám tử tiếp."], say: [["你在做什么呢？", "Bạn đang làm gì thế?"], ["我在看电视呢。", "Tớ đang xem tivi."], ["我在睡觉呢。", "Tớ đang ngủ."], ["我在踢足球呢。", "Tớ đang đá bóng."]] },
        strokes: ["看", "玩"],
      },
      {
        id: "4", time: "小故事", zh: "爷爷和奶奶", tone: "yé ye hé nǎi nai", title: "Ông bà và mặt trời, mặt trăng", say: "我们一起来运动！", place: "Bà thích mặt trời, ông thích mặt trăng. Mỗi người tập thể dục một giờ khác nhau.", image: img("scene-4"), book: "Sách trang 16", words: [],
        grammar: [
          { title: "跟…一起 + việc: làm cùng với ai", formula: ["奶奶", "跟太阳", "一起", "跳舞"], image: img("story-2"), vi: "跟 ai 一起 đứng trước việc làm: làm việc đó cùng với ai. 真 + tính từ là khen: thật là …",
            arrows: [{ from: "奶奶跳舞。", to: "奶奶跟太阳一起跳舞。", why: "Thêm 跟太阳一起: múa cùng mặt trời." }, { from: "奶奶跳舞跟太阳一起。", to: "奶奶跟太阳一起跳舞。", why: "跟…一起 đứng trước việc làm.", fix: true }, { from: "奶奶真漂亮。", to: "爷爷真健康。", why: "真 + tính từ: khen ông bà." }],
            ex: [["晚上，爷爷跟月亮一起跑步。", "Buổi tối, ông chạy bộ cùng mặt trăng."], ["奶奶真漂亮。", "Bà thật là đẹp."]], build: [["爷爷", "ông"], ["跟月亮", "với mặt trăng"], ["一起", "cùng"], ["跑步。", "chạy bộ"]], buildVi: "Ông chạy bộ cùng mặt trăng." },
        ],
        story: { zh: "爷爷和奶奶", vi: "Ông và bà", note: "Đọc truyện, rồi một bạn làm bà, một bạn làm ông, cả lớp làm mặt trời và mặt trăng.", ask: "Ông bà của bạn thích làm gì? Kể cho cả lớp nghe nhé.",
          pics: [
            { image: img("story-1"), vi: "Bà thích mặt trời, ông thích mặt trăng", lines: [["", "奶奶喜欢太阳，爷爷喜欢月亮。", "Bà thích mặt trời, ông thích mặt trăng."]] },
            { image: img("story-2"), vi: "Buổi sáng, bà múa cùng mặt trời", lines: [["", "早上，奶奶跟太阳一起跳舞，奶奶真漂亮。", "Buổi sáng, bà múa cùng mặt trời. Bà thật là đẹp."]] },
            { image: img("story-3"), vi: "Buổi tối, ông chạy bộ cùng mặt trăng", lines: [["", "晚上，爷爷跟月亮一起跑步，爷爷真健康。", "Buổi tối, ông chạy bộ cùng mặt trăng. Ông thật là khỏe."]] },
            { image: img("story-4"), vi: "Cả nhà cùng vận động", lines: [["yeye", "我们一起来运动，你们觉得怎么样？", "Mình cùng nhau vận động nhé, các cháu thấy thế nào?"]] },
          ] },
        cards: { zh: "说一说", vi: "Kể về ông bà của bạn", note: "Nhìn hình, một bạn hỏi, một bạn trả lời. Rồi kể về ông bà thật của mình.",
          items: [
            { image: img("card-1"), q: "Bà của Nguyệt Nguyệt thích làm gì?", lines: [["b", "你奶奶喜欢做什么？", "Bà bạn thích làm gì?"], ["a", "我奶奶喜欢唱歌。", "Bà tớ thích hát."]] },
            { image: img("card-2"), q: "Sáng nào ông cũng ra công viên.", lines: [["a", "你爷爷喜欢做什么？", "Ông bạn thích làm gì?"], ["b", "我爷爷每天都跑步。", "Ngày nào ông tớ cũng chạy bộ."]] },
            { image: img("card-3"), q: "Bà đang ngồi vẽ bên cửa sổ.", lines: [["b", "奶奶在做什么呢？", "Bà đang làm gì thế?"], ["a", "奶奶在画画儿呢。", "Bà đang vẽ tranh."]] },
            { image: img("card-4"), q: "Ông nắm tay cháu múa trong sân.", lines: [["a", "你跟爷爷一起做什么？", "Bạn làm gì cùng ông?"], ["b", "我跟爷爷一起跳舞。", "Tớ múa cùng ông."]] },
          ] },
        strokes: ["跑", "步"],
      },
      {
        id: "5", time: "练一练", zh: "你在画什么呢", tone: "nǐ zài huà shén me ne", title: "Làm bài trong sách", say: "你在画什么呢？", place: "Treo tranh lên tường rồi ngồi làm bài kiểm tra trong sách.", image: img("scene-5"), book: "Sách trang 17", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi chọn hình A, B, C hay D. Câu 5 đến 8: nhìn hình, chọn câu đúng A, B hay C.", bank: [["A", img("test-a"), null, "hai người khiêu vũ"], ["B", img("test-b"), null, "bạn gái đang vẽ"], ["C", img("test-c"), null, "mẹ đọc sách cho con"], ["D", img("test-d"), null, "mặt trời và các hành tinh"]],
          items: [
            { kind: "pick", listen: true, lines: [["b", "你在画什么呢？"], ["a", "我在画小猫和小狗。"]], a: "B", vi: "Bạn đang vẽ gì thế? Tớ đang vẽ mèo con và chó con.", why: "Bạn gái đang vẽ." },
            { kind: "pick", listen: true, lines: [["b", "和我一起跳舞，好吗？"], ["a", "好的。"]], a: "A", vi: "Nhảy cùng tôi nhé? Vâng.", why: "Hai người đang khiêu vũ." },
            { kind: "pick", listen: true, lines: [["a", "太阳和月亮哪个大？"], ["b", "太阳大，太阳比月亮大很多。"]], a: "D", vi: "Mặt trời và mặt trăng cái nào to? Mặt trời to, to hơn mặt trăng rất nhiều.", why: "Hình D có mặt trời." },
            { kind: "pick", listen: true, lines: [["a", "看什么书呢？让我也看看。"], ["b", "汉语书。"]], a: "C", vi: "Đang xem sách gì thế? Cho mẹ xem với. Sách tiếng Trung.", why: "Mẹ và con cùng xem sách." },
            { kind: "abc", read: true, lines: [], image: img("test-5"), opts: ["包子比面条儿好吃。", "你认识自己的名字吗？", "她们两个都爱唱歌。"], a: "C", vi: "Hai bạn ấy đều thích hát.", why: "Hai bạn gái đang hát." },
            { kind: "abc", read: true, lines: [], image: img("test-6"), opts: ["您让我再想想。", "我喜欢跳舞，还喜欢唱歌。", "小姐，买玫瑰花吗？"], a: "B", vi: "Tớ thích múa, còn thích hát nữa.", why: "Bạn gái đang múa." },
            { kind: "abc", read: true, lines: [], image: img("test-7"), opts: ["今天的月亮真漂亮。", "谢谢您的帮助！", "他们在看电视。"], a: "A", vi: "Trăng hôm nay đẹp quá.", why: "Hai người chỉ lên mặt trăng." },
            { kind: "abc", read: true, lines: [], image: img("test-8"), opts: ["你和爷爷、奶奶一起去吗？", "奶奶不让我说话。", "我每天都跑步。"], a: "B", vi: "Bà không cho tớ nói chuyện.", why: "Bà đặt ngón tay lên môi." },
          ] },
        tricky: [["r", "ràng", "Uốn lưỡi lên gần vòm miệng, không rung lưỡi, giọng rơi xuống.", "让"], ["ch", "chàng", "Uốn lưỡi và bật hơi, đọc “chang” có luồng hơi, giọng rơi.", "唱"], ["ü", "yuè", "Chúm môi tròn như “uy” rồi sang “ê”, giọng rơi xuống.", "月"], ["p", "pǎo", "Bật hơi mạnh, đọc “pảo” có luồng hơi, giọng xuống rồi lên.", "跑"]],
      },
    ],
    walk: { intro: "Sáu bức tranh còn trắng. Nói đúng câu là tô màu được một bức.", got: "Tô xong một bức tranh!", all: "Đủ sáu bức! Mở triển lãm thôi!", some: "Tô được {n} bức rồi. Đi lại một vòng để tô đủ sáu bức nhé.",
      stops: [
        { time: "1", vi: "Bạn đang bận gì đó. Hỏi bạn đang làm gì.", a: "你在做什么呢？", o: ["你做什么在呢？", "你在什么做呢？"] }, { time: "2", vi: "Mình đang vẽ tranh. Trả lời bạn.", a: "我在画画儿呢。", o: ["我画画儿在呢。", "我在呢画画儿。"] }, { time: "3", vi: "Muốn xem tranh của bạn.", a: "让我看看。", o: ["我让看看。", "看看让我。"] },
        { time: "4", vi: "Ông đang hát.", a: "爷爷唱歌呢。", o: ["奶奶唱歌呢。", "爷爷跳舞呢。"] }, { time: "5", vi: "Bà đang múa.", a: "奶奶跳舞呢。", o: ["奶奶跑步呢。", "爷爷跳舞呢。"] }, { time: "6", vi: "Muốn ngồi thử xe đồ chơi của bạn.", a: "让我坐坐，好吗？", o: ["让我玩玩，好吗？", "让我画画，好吗？"] },
      ] },
    cando: [["Hỏi bạn đang làm gì", "你在做什么呢？"], ["Nói mình đang làm gì", "我在画画儿呢。"], ["Xin xem, xin thử", "让我看看，好吗？"], ["Kể ông bà đang làm gì", "爷爷唱歌呢，奶奶跳舞呢。"], ["Khen ông bà", "奶奶真漂亮。"]],
    questions: [
      mc("1", "Nguyệt Nguyệt đang làm gì?", "画画儿", ["唱歌", "跑步"], "我在画画儿呢。"), li("1", "太阳", "太阳", ["月亮", "跑步"]), tn("1", "月亮", "yuèliang", ["yuēliang", "yuèliàng"]), or("1", "Xếp câu: Tớ đang vẽ tranh.", ["我", "在", "画画儿", "呢。"]), mc("1", "Trong tranh của Nguyệt Nguyệt, mặt trời và mặt trăng đang làm gì?", "在跑步", ["在跳舞", "在唱歌"], "太阳和月亮在跑步。"),
      mc("2", "Các ông đang làm gì?", "唱歌", ["跳舞", "跑步"], "爷爷唱歌呢。"), li("2", "奶奶", "奶奶", ["爷爷", "跑步"]), tn("2", "唱歌", "chànggē", ["chǎnggē", "chànggé"]), or("2", "Xếp câu: Bà đang múa.", ["奶奶", "跳舞", "呢。"]), tf("2", "“爷爷” là bà.", "Sai", "爷爷 là ông, 奶奶 là bà."),
      mc("3", "Muốn chơi đồ chơi của bạn thì nói gì?", "让我玩玩，好吗？", ["让我坐坐，好吗？", "让我看看，好吗？"]), mc("3", "Muốn ngồi thử xe của bạn thì nói gì?", "让我坐坐，好吗？", ["让我画画，好吗？", "让我玩玩，好吗？"]), or("3", "Xếp câu: Cho tớ xem với được không?", ["让", "我", "看看，", "好吗？"]), li("3", "让我看看", "让我看看", ["让我说说", "让我坐坐"]), tf("3", "“让我看看” nghĩa là “Để tớ xem nào”.", "Đúng"),
      mc("4", "Bà thích gì?", "太阳", ["月亮", "跑步"], "奶奶喜欢太阳。"), mc("4", "Buổi tối ông làm gì?", "跑步", ["跳舞", "唱歌"], "晚上，爷爷跟月亮一起跑步。"), tf("4", "Buổi sáng, bà múa cùng mặt trăng.", "Sai", "Bà múa cùng mặt trời: 奶奶跟太阳一起跳舞。"), or("4", "Xếp câu: Ông thật là khỏe.", ["爷爷", "真", "健康。"]), tn("4", "跑步", "pǎobù", ["pāobù", "pǎobú"]),
      mc("5", "你在做什么呢？ Câu trả lời nào đúng?", "我在看书呢。", ["我看书在呢。", "我在呢看书。"]), li("5", "跳舞", "跳舞", ["跑步", "唱歌"]), tf("5", "Bài nghe nói: mặt trời to hơn mặt trăng.", "Đúng", "太阳比月亮大很多。"), mc("5", "Bà đặt ngón tay lên môi. Câu nào hợp?", "奶奶不让我说话。", ["我每天都跑步。", "今天的月亮真漂亮。"]),
    ],
    easels: [["e-sun", "太阳", "mặt trời"], ["e-moon", "月亮", "mặt trăng"], ["e-cat", "小猫", "mèo con"], ["e-dog", "小狗", "chó con"], ["e-yeye", "爷爷", "ông"], ["e-nainai", "奶奶", "bà"]],
    alibi: [["xingxing", "踢足球", "đá bóng", "a-football"], ["yueyue", "唱歌", "hát", "a-sing"], ["mingming", "看电视", "xem tivi", "a-tv"], ["mali", "跳舞", "múa", "a-dance"], ["david", "睡觉", "ngủ", "a-sleep"], ["didi", "吃饭", "ăn cơm", "a-eat"]],
    extraSay: ["你在画什么呢？", "我在画太阳呢。", "我在画月亮呢。", "我在画小猫呢。", "我在画小狗呢。", "我在画爷爷呢。", "我在画奶奶呢。", "我在踢足球呢。", "我在唱歌呢。", "我在看电视呢。", "我在跳舞呢。", "我在睡觉呢。", "我在吃饭呢。", "小猫在吃蛋糕呢！"],
  };
})();
