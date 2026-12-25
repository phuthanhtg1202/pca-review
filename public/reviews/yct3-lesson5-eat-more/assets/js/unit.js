/* YCT 3 (YCT标准教程 3), Lesson 5: 再吃几个。 All content of the review page and the presentation. Source: book pages 23–27,
   text translation p65, test scripts p68 and answers p70 at the back of the book. For children of about 6 to 10. The unit's own games: play.js.
   From the book: the words, both texts and their two questions, the survey, the chant, the food board game, the bingo idea and the whole test with its answers.
   Written for this page: the Vietnamese, the train theme, the role-play cards, the matching task, the walk and all review questions. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct3-lesson5-eat-more", course: "YCT 3", lesson: "Bài 5", kit: "yct", digits: true,
      title: "再吃几个。", titlePy: "zài chī jǐ ge", titleVi: "Ăn thêm mấy cái nữa đi.", hero: "再吃几个。", heroPy: "zài chī jǐ ge",
      line: "Đoàn tàu nhỏ của bà chở bánh chẻo nóng hổi chạy quanh bàn ăn. Chạm một toa để bà đưa cho Tinh Tinh, xem bụng bạn ấy no đến đâu nhé!",
      about: "Nói mình đói hay no với 饿, 饱, nói món thích nhất với 最爱吃, đưa đồ với 给你 và mời ăn thêm với 再吃几个. Trang làm theo đoàn tàu bánh chẻo trong bếp của bà: sáu toa món ăn cho cái bụng đói, bảng bingo, khảo sát món ăn cả lớp, cờ món ăn và bài vè 我饿了.",
      theme: "#1f7a46", navLabel: "Các toa tàu của bài", startLabel: "Lên tàu", home: "../../index.html",
    },
    design: { concept: "grandma's kitchen where a little toy train carries hot dumplings round the dinner table; the landing is the train and a tummy that fills up", navigation: "train carriages coupled in a row", signature: "six food carriages: tap one, grandma says 给你, the tummy fills until 不吃了，太饱了", fonts: ["Coiny", "LXGW WenKai GB", "Andika"], palette: ["#1f7a46", "#0f3d24", "#eef7ea", "#f2b134", "#d9572b"] },
    hero: { image: img("hero"), focus: "50% 35%" },
    lexicon: {
      /* earlier lessons */ "饺": "jiǎo", "谢谢": "xiè xie", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "老": "lǎo", "师": "shī", "谢": "xiè", "同": "tóng", "见": "jiàn", "小": "xiǎo", "一": "yī", "的": "de", "吗": "ma", "十": "shí", "个": "gè", "去": "qù", "怎么": "zěn me", "看": "kàn", "在": "zài", "售货员": "shòu huò yuán", "女": "nǚ", "男": "nán", "分": "fēn", "果": "guǒ", "中": "zhōng", "他": "tā", "饭": "fàn", "医生": "yī shēng", "读": "dú", "唱": "chàng", "车": "chē", "弟弟": "dì di", "说": "shuō", "要": "yào", "小朋友": "xiǎo péng yǒu", "不想": "bù xiǎng", "姐姐": "jiě jie", "觉": "jiào", "回": "huí", "喝": "hē", "可": "kě", "以": "yǐ", "月": "yuè", "服务员": "fú wù yuán", "年": "nián", "听": "tīng", "火": "huǒ", "她们": "tā men", "太晚了": "tài wǎn le", "哥哥": "gē ge", "妹妹": "mèi mei", "分钟": "fēn zhōng", "钟": "zhōng", "小猫": "xiǎo māo", "小狗": "xiǎo gǒu", "教": "jiào", "起": "qǐ", "样": "yàng", "面": "miàn", "爸": "bà", "得": "de", "色": "sè", "条": "tiáo", "鱼": "yú", "儿": "ér", "孩": "hái", "包": "bāo", "几年": "jǐ nián", "颜": "yán", "真好": "zhēn hǎo", "米": "mǐ", "子": "zi", "级": "jí", "什": "shén", "么": "me", "练": "liàn", "准": "zhǔn", "很好": "hěn hǎo", "星": "xīng", "苹": "píng", "喜": "xǐ", "欢": "huān", "查": "chá", "为": "wèi", "少了": "shǎo le", "太好了": "tài hǎo le", "奶": "nǎi", "吃什么": "chī shén me", "吃了": "chī le", "不吃": "bù chī", "熊猫": "xióng māo", "喝水": "hē shuǐ", "喝什么": "hē shén me", "喝茶": "hē chá", "爱吃": "ài chī", "牛": "niú", "不好看": "bù hǎo kàn", "程": "chéng", "热了": "rè le", "不好吃": "bù hǎo chī", "香": "xiāng", "最爱喝": "zuì ài hē", "标准": "biāo zhǔn", "不好": "bù hǎo", "连": "lián", "面条": "miàn tiáo", "演": "yǎn", "蕉": "jiāo", "晚了": "wǎn le", "太晚": "tài wǎn", "十分": "shí fēn", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "吃面条": "chī miàn tiáo", "怎": "zěn", "骆驼": "luò tuo", "不吃了": "bù chī le", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "好了": "hǎo le", "做的": "zuò de", "做什么": "zuò shén me",
      "饿": "è", "饿了": "è le", "不饿": "bú è", "饿不饿": "è bu è", "想": "xiǎng", "想吃": "xiǎng chī", "想想": "xiǎng xiang", "最": "zuì", "最爱": "zuì ài", "爱": "ài", "给": "gěi", "给你": "gěi nǐ", "给我": "gěi wǒ",
      "面条儿": "miàn tiáo r", "饺子": "jiǎo zi", "再": "zài", "饱": "bǎo", "吃饱": "chī bǎo", "几个": "jǐ ge", "一个": "yí ge", "太": "tài", "了": "le", "好吃": "hǎo chī",
      "奶奶": "nǎi nai", "做": "zuò", "有": "yǒu", "包子": "bāo zi", "米饭": "mǐ fàn", "喜欢": "xǐ huan", "也": "yě", "吧": "ba", "牛奶": "niú nǎi", "茶": "chá", "水": "shuǐ", "苹果": "píng guǒ", "香蕉": "xiāng jiāo",
      "让": "ràng", "年级": "nián jí", "几": "jǐ", "中午": "zhōng wǔ", "怎么样": "zěn me yàng", "觉得": "jué de", "真": "zhēn", "点": "diǎn", "玩": "wán", "十分钟": "shí fēn zhōng", "晚": "wǎn", "回家": "huí jiā", "回家去": "huí jiā qù",
      "少": "shǎo", "颜色": "yán sè", "好看": "hǎo kàn", "热": "rè", "一起": "yì qǐ", "问": "wèn", "为什么": "wèi shén me", "男孩": "nán hái", "男的": "nán de", "女的": "nǚ de", "谢谢您": "xiè xie nín", "什么": "shén me",
      "很": "hěn", "可以": "kě yǐ", "火车": "huǒ chē", "小火车": "xiǎo huǒ chē", "听一听": "tīng yi tīng", "圈一圈": "quān yi quān", "调查": "diào chá", "做调查": "zuò diào chá", "演一演": "yǎn yi yǎn", "连一连": "lián yi lián",
      "唱一唱": "chàng yi chàng", "读一读": "dú yi dú", "练一练": "liàn yi liàn", "玩一玩": "wán yi wán", "大富翁": "dà fù wēng", "同学们": "tóng xué men", "我们": "wǒ men", "爸爸": "bà ba", "妈妈": "mā ma", "吃饭": "chī fàn",
    },
    cast: { ...{
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      baba: { zh: "爸爸", vi: "Bố", image: "../_cast/assets/img/face-yct-baba.webp", voice: "zh-CN-YunjianNeural" },
      mama: { zh: "妈妈", vi: "Mẹ", image: "../_cast/assets/img/face-yct-mama.webp", voice: "zh-CN-XiaoxiaoNeural" },
      teacher: { zh: "老师", vi: "Cô giáo", image: "../_cast/assets/img/face-yct-teacher.webp", voice: "zh-CN-XiaoxiaoNeural" },
    }, nainai: { zh: "奶奶", vi: "Bà", image: img("face-nainai"), voice: "zh-CN-XiaoxiaoNeural" } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "奶奶，我饿了", tone: "nǎi nai wǒ è le", title: "Bà ơi, cháu đói rồi!", say: "奶奶，我饿了。", place: "Tinh Tinh đi học về, chạy ào vào bếp. Bà vừa hấp xong một đĩa bánh chẻo.", image: img("scene-1"), book: "Sách trang 23 và 24",
        dialogue: [["xingxing", "奶奶，我饿了，有面条儿吗？", "Bà ơi, cháu đói rồi, có mì không ạ?"], ["nainai", "奶奶做了饺子，你想吃吗？", "Bà làm bánh chẻo rồi, cháu muốn ăn không?"], ["xingxing", "想吃，我最爱吃奶奶做的饺子。", "Muốn ạ, cháu thích nhất bánh chẻo bà làm."], ["nainai", "好，给你。", "Được, của cháu đây."]],
        words: [
          w("饿", "è", "tính từ", "đói", "hungry", "ngạ", "w-e", [["我饿了。", "Tớ đói rồi."], ["你饿不饿？", "Bạn có đói không?"]], "Thanh 4: đọc dứt khoát, giọng rơi xuống."),
          w("想", "xiǎng", "động từ", "muốn; nghĩ", "to think, to want", "tưởng", "w-xiang", [["想吃", "muốn ăn"], ["你想吃吗？", "Cháu muốn ăn không?"]], "想 vừa là “nghĩ” vừa là “muốn”. 想想 là nghĩ một chút."),
          w("最", "zuì", "phó từ", "nhất", "best, most", "tối", "w-zui", [["最爱吃饺子", "thích ăn bánh chẻo nhất"]]),
          w("给", "gěi", "động từ", "đưa, cho", "to give", "cấp", "w-gei", [["给你。", "Của bạn đây."], ["给我一个苹果。", "Cho tớ một quả táo."]], "Đưa cho ai thì nói 给 rồi đến người đó: 给你, 给我."),
          w("面条儿", "miàntiáor", "danh từ", "mì sợi", "noodles", "diện điều nhi", "w-mian", [["有面条儿吗？", "Có mì không ạ?"]], "儿 đọc dính vào tiếng trước: miàn tiáor."),
          w("饺子", "jiǎozi", "danh từ", "bánh chẻo, sủi cảo", "Chinese dumplings", "giảo tử", "w-jiaozi", [["奶奶做的饺子", "bánh chẻo bà làm"]], "子 đọc nhẹ và ngắn."),
        ],
        grammar: [
          { title: "我最爱吃…: tớ thích ăn … nhất", formula: ["我", "最", "爱吃", "饺子"], image: img("w-zui"), vi: "最 là “nhất”. Đặt 最 trước 爱 để nói món mình thích nhất.",
            arrows: [{ from: "我爱吃饺子。", to: "我最爱吃饺子。", why: "Thêm 最: thích nhất." }, { from: "我爱最吃饺子。", to: "我最爱吃饺子。", why: "最 đứng trước 爱.", fix: true }, { from: "我最爱吃饺子。", to: "我最爱喝牛奶。", why: "Đồ uống thì dùng 喝." }],
            ex: [["我最爱吃面条儿。", "Tớ thích ăn mì nhất."], ["你最爱吃什么？", "Bạn thích ăn gì nhất?"]], build: [["我", "tớ"], ["最", "nhất"], ["爱吃", "thích ăn"], ["饺子。", "bánh chẻo"]], buildVi: "Tớ thích ăn bánh chẻo nhất." },
          { title: "想 + việc: muốn làm gì", formula: ["你", "想", "吃", "吗？"], image: img("w-xiang"), vi: "想 đứng trước việc mình muốn làm. Trả lời 想吃 là muốn, 不想吃 là không muốn.",
            arrows: [{ from: "你吃饺子吗？", to: "你想吃饺子吗？", why: "Thêm 想: có muốn ăn không." }, { from: "你吃想吗？", to: "你想吃吗？", why: "想 đứng trước 吃.", fix: true }, { from: "你想吃吗？", to: "想吃。", why: "Trả lời bằng chính 想吃." }],
            ex: [["想吃。", "Muốn ạ."], ["我不想吃。", "Tớ không muốn ăn."]], build: [["你", "bạn"], ["想", "muốn"], ["吃", "ăn"], ["吗？", "không"]], buildVi: "Bạn muốn ăn không?" },
        ],
        strokes: ["饿", "最"],
      },
      {
        id: "2", time: "读一读 2", zh: "再吃几个", tone: "zài chī jǐ ge", title: "Ăn thêm mấy cái nữa đi", say: "再吃几个。", place: "Đĩa bánh chẻo hết rồi. Tinh Tinh ôm bà cảm ơn, bà lại muốn gắp thêm.", image: img("scene-2"), book: "Sách trang 24",
        dialogue: [["xingxing", "奶奶，谢谢您，饺子太好吃了！", "Cháu cảm ơn bà, bánh chẻo ngon quá!"], ["nainai", "再吃几个。", "Ăn thêm mấy cái nữa đi."], ["xingxing", "不吃了，太饱了。", "Cháu không ăn nữa đâu, no quá rồi."]],
        words: [
          w("再", "zài", "phó từ", "thêm, nữa, lại", "again", "tái", "w-zai", [["再吃一个。", "Ăn thêm một cái nữa."], ["再见！", "Hẹn gặp lại!"]], "Bạn đã gặp 再 trong 再见."),
          w("饱", "bǎo", "tính từ", "no (ăn no)", "full (after eating)", "bão", "w-bao", [["我饱了。", "Tớ no rồi."], ["太饱了。", "No quá."]], "饱 ngược với 饿. Thanh 3: giọng xuống rồi lên."),
        ],
        grammar: [
          { title: "再 + việc: làm thêm nữa", formula: ["再", "吃", "几个"], image: img("w-zai"), vi: "再 là “thêm, nữa”. Đặt 再 trước việc làm để mời làm thêm.",
            arrows: [{ from: "吃几个。", to: "再吃几个。", why: "Thêm 再: ăn thêm nữa." }, { from: "吃再几个。", to: "再吃几个。", why: "再 đứng trước 吃.", fix: true }, { from: "再吃几个。", to: "再吃一个。", why: "几个 là mấy cái, 一个 là một cái." }],
            ex: [["再吃一个饺子吧？", "Ăn thêm một cái bánh chẻo nhé?"], ["再玩十分钟。", "Chơi thêm mười phút nữa."]], build: [["再", "thêm"], ["吃", "ăn"], ["几个。", "mấy cái"]], buildVi: "Ăn thêm mấy cái nữa đi." },
          { title: "太…了: … quá!", formula: ["太", "饱", "了"], image: img("w-bao"), vi: "Kẹp một từ giữa 太 và 了 để nói “quá”: 太饱了 là no quá, 太好吃了 là ngon quá.",
            arrows: [{ from: "饺子很好吃。", to: "饺子太好吃了！", why: "太…了 mạnh hơn 很." }, { from: "太饱。", to: "太饱了。", why: "Đừng quên 了 ở cuối.", fix: true }, { from: "太饱了。", to: "太好了。", why: "Đổi từ ở giữa." }],
            ex: [["不吃了，太饱了。", "Không ăn nữa, no quá rồi."]], build: [["饺子", "bánh chẻo"], ["太", "quá"], ["好吃", "ngon"], ["了！", "(cuối câu)"]], buildVi: "Bánh chẻo ngon quá!" },
        ],
        strokes: ["再", "饱"],
      },
      {
        id: "3", time: "玩一玩", zh: "我最爱吃什么", tone: "wǒ zuì ài chī shén me", title: "Khảo sát và cờ món ăn", say: "你最爱吃什么？", place: "Cả lớp ngồi quanh bàn ăn dài: hỏi nhau món thích nhất rồi chơi cờ món ăn.", image: img("scene-3"), book: "Sách trang 25 và 26", words: [], strokes: ["给"],
        grammar: [{ title: "Người ta nói một câu, mình đáp một câu", formula: ["给你。", "谢谢。"], join: "→", image: img("w-gei"), vi: "Khi được đưa đồ, được mời ăn, được hỏi muốn không, mỗi câu có một câu đáp hợp.",
          arrows: [{ from: "给你。", to: "谢谢。", why: "Được đưa đồ thì cảm ơn." }, { from: "再吃几个。", to: "不吃了，太饱了。", why: "No rồi thì nói không ăn nữa." }, { from: "你想吃吗？", to: "想吃。", why: "Muốn thì đáp 想吃." }], ex: [["给你。谢谢！", "Của bạn đây. Cảm ơn!"]] }],
        match: { zh: "连一连", vi: "Nối câu nói với câu đáp", note: "Đọc câu bên trái, tìm câu đáp hợp nhất.", bank: [["A", null, "谢谢。", "Cảm ơn."], ["B", null, "不吃了，太饱了。", "Không ăn nữa, no quá rồi."], ["C", null, "想吃。", "Muốn ạ."], ["D", null, "有，给你。", "Có, của cháu đây."]],
          items: [{ kind: "pick", lines: [["", "给你。"]], a: "A", vi: "Của bạn đây.", why: "Được đưa đồ thì cảm ơn." }, { kind: "pick", lines: [["", "再吃几个。"]], a: "B", vi: "Ăn thêm mấy cái nữa đi.", why: "No rồi thì từ chối nhẹ nhàng." }, { kind: "pick", lines: [["", "奶奶做了饺子，你想吃吗？"]], a: "C", vi: "Bà làm bánh chẻo rồi, cháu muốn ăn không?", why: "Muốn thì đáp 想吃." }, { kind: "pick", lines: [["", "奶奶，有面条儿吗？"]], a: "D", vi: "Bà ơi, có mì không ạ?", why: "Có thì đưa luôn: 给你." }] },
        game: { zh: "大富翁", vi: "Cờ món ăn (sách trang 26)", image: img("game-board"), how: ["Mỗi nhóm có 5 thẻ 饺子, 5 thẻ 面条儿, 5 thẻ 米饭 và một con xúc xắc.", "Lần lượt gieo xúc xắc rồi đi. Đến ô nào thì đọc to chữ trên ô và làm theo.", "想吃饺子: lấy một thẻ 饺子. 不吃米饭: bạn kia lấy một thẻ 米饭. 太饱了: trả lại một thẻ. 饿了: mất một lượt. 吃饱了: đi thêm 5 bước.", "Ô 我最喜欢吃……: nói một câu thật đúng thì được lấy một thẻ. Hết giờ, ai nhiều thẻ nhất thì thắng."],
          say: [["想吃饺子。", "Muốn ăn bánh chẻo."], ["不吃米饭。", "Không ăn cơm."], ["饿了。", "Đói rồi."], ["吃饱了。", "Ăn no rồi."], ["太饱了。", "No quá."], ["我最喜欢吃面条儿。", "Tớ thích ăn mì nhất."]] },
      },
      {
        id: "4", time: "唱一唱", zh: "我饿了", tone: "wǒ è le", title: "Bài vè cái bụng đói", say: "不吃了，太饱了！", place: "Đoàn tàu chở cơm, mì, bánh chẻo, bánh bao chạy thẳng vào cái bụng tròn của một bạn trai.", image: img("scene-4"), book: "Sách trang 25", grammar: [], strokes: ["想"],
        words: [w("包子", "bāozi", "danh từ", "bánh bao", "steamed bun", "bao tử", "w-baozi", [["饺子包子也喜欢。", "Bánh chẻo, bánh bao cũng thích."]]), w("米饭", "mǐfàn", "danh từ", "cơm", "cooked rice", "mễ phạn", "w-mifan", [["米饭面条儿我最爱。", "Cơm với mì tớ thích nhất."]])],
        song: { zh: "我饿了", vi: "Vè cái bụng đói", image: img("song-train"), act: "Chia hai đội: đội bạn gái hỏi, đội bạn trai trả lời. Câu cuối cả lớp xoa bụng thật to.", note: "Bạn gái nói các câu 1, 2, 5. Bạn trai nói các câu 3, 4, 6.",
          lines: [["我饿了，吃饺子。", "Tớ đói rồi, ăn bánh chẻo.", "Bạn gái"], ["你饿了，吃什么？", "Bạn đói rồi, ăn gì nào?", "Bạn gái"], ["米饭面条儿我最爱，", "Cơm với mì tớ thích nhất,", "Bạn trai"], ["饺子包子也喜欢。", "bánh chẻo, bánh bao cũng thích.", "Bạn trai"], ["再吃一个饺子吧？", "Ăn thêm một cái bánh chẻo nhé?", "Bạn gái"], ["不吃了，太饱了！", "Không ăn nữa, no quá rồi!", "Bạn trai"]] },
        cards: { zh: "演一演", vi: "Đóng vai bữa ăn", note: "Nhìn hình, hai bạn đóng vai. Nói xong hãy mở ra để so.",
          items: [
            { image: img("card-1"), q: "Đi học về, bụng réo ùng ục.", lines: [["b", "妈妈，我饿了，有饺子吗？", "Mẹ ơi, con đói rồi, có bánh chẻo không ạ?"], ["mama", "有，给你。", "Có, của con đây."]] }, { image: img("card-2"), q: "Giờ ra chơi, bạn đưa cho mình một quả táo.", lines: [["a", "给你一个苹果。", "Cho bạn một quả táo."], ["b", "谢谢！", "Cảm ơn bạn!"]] },
            { image: img("card-3"), q: "Bà gắp thêm bánh chẻo vào bát.", lines: [["nainai", "再吃一个。", "Ăn thêm một cái nữa."], ["b", "好，谢谢奶奶！", "Vâng, cháu cảm ơn bà!"]] }, { image: img("card-4"), q: "Ăn hết ba bát mì, bụng căng tròn.", lines: [["baba", "再吃几个饺子吧？", "Ăn thêm mấy cái bánh chẻo nhé?"], ["b", "不吃了，太饱了！", "Con không ăn nữa, no quá rồi!"]] },
          ] },
      },
      {
        id: "5", time: "练一练", zh: "你吃饱了吗", tone: "nǐ chī bǎo le ma", title: "Làm bài trong sách", say: "你吃饱了吗？", place: "Dọn bàn ăn cho gọn rồi làm bài kiểm tra trong sách.", image: img("scene-5"), book: "Sách trang 27", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe hai người nói và câu hỏi, rồi chọn A, B hay C. Câu 5 đến 8: đọc rồi chọn hình A, B, C hay D.", bank: [["A", img("test-a"), null, "bạn gái chống cằm suy nghĩ"], ["B", img("test-b"), null, "cô đưa tờ giấy cho bạn trai"], ["C", img("test-c"), null, "bạn gái ngồi trước đĩa thức ăn, no rồi"], ["D", img("test-d"), null, "hai bạn gái vui vẻ bên bát ăn"]],
          items: [
            { kind: "abc", lines: [["baba", "你吃饱了吗？"], ["yueyue", "吃饱了，爸爸，您做的面条儿真好吃。"], ["teacher", "女的觉得爸爸做的面条儿怎么样？"]], opts: ["很好吃", "太少了", "颜色不好看"], a: "A", vi: "Con ăn no chưa? No rồi ạ, mì bố nấu ngon thật. Hỏi: bạn gái thấy mì bố nấu thế nào?", why: "真好吃 là ngon thật, nên chọn 很好吃." },
            { kind: "abc", lines: [["a", "中午吃饺子怎么样？"], ["b", "我最爱吃饺子了。"], ["teacher", "男的觉得吃饺子怎么样？"]], opts: ["太热了", "太饱了", "太好了"], a: "C", vi: "Trưa ăn bánh chẻo nhé? Tớ thích bánh chẻo nhất. Hỏi: bạn trai thấy ăn bánh chẻo thế nào?", why: "Thích nhất thì là 太好了." },
            { kind: "abc", lines: [["a", "你饿不饿？想吃点什么？"], ["b", "我不饿，给我一个苹果吃。"], ["teacher", "男的要吃什么？"]], opts: ["牛奶", "苹果", "香蕉"], a: "B", vi: "Bạn có đói không? Muốn ăn chút gì không? Tớ không đói, cho tớ một quả táo. Hỏi: bạn trai muốn ăn gì?", why: "给我一个苹果: cho tớ một quả táo." },
            { kind: "abc", lines: [["b", "再玩十分钟。"], ["a", "不玩了，太晚了，回家了。"], ["teacher", "男的让女的做什么？"]], opts: ["说再见", "一起玩", "回家去"], a: "B", vi: "Chơi thêm mười phút nữa đi. Không chơi nữa, muộn quá rồi, về nhà thôi. Hỏi: bạn trai muốn bạn gái làm gì?", why: "Bạn trai muốn chơi thêm, tức là 一起玩." },
            { kind: "pick", lines: [["a", "我们饿了，可以吃吗？"], ["b", "可以。"]], a: "D", vi: "Chúng con đói rồi, ăn được không ạ? Được.", why: "Hai bạn gái đang vui vẻ ăn." }, { kind: "pick", lines: [["a", "给你。"], ["b", "谢谢。"]], a: "B", vi: "Của em đây. Em cảm ơn.", why: "Cô đang đưa tờ giấy cho bạn trai." },
            { kind: "pick", lines: [["a", "他在几年级？"], ["b", "您让我想想。"]], a: "A", vi: "Bạn ấy học lớp mấy? Để cháu nghĩ một chút.", why: "Bạn gái đang chống cằm suy nghĩ." }, { kind: "pick", lines: [["a", "再吃一个！"], ["b", "我吃饱了，不吃了。"]], a: "C", vi: "Ăn thêm một cái nữa! Con no rồi, không ăn nữa.", why: "Bạn gái đã no, đẩy đĩa ra." },
          ] },
        tricky: [["e", "è", "Miệng mở vừa, đọc gần như “ơ” từ trong cổ, giọng rơi mạnh.", "饿"], ["z", "zuì", "Răng khép, đọc “chuây” thật nhẹ không bật hơi, giọng rơi xuống.", "最"], ["x", "xiǎng", "Lưỡi chạm răng dưới, đọc “xi-ảng” liền nhau, giọng xuống rồi lên.", "想"], ["j", "jiǎo", "Đọc “chi-ảo” không bật hơi; 子 phía sau đọc thật nhẹ.", "饺"]],
      },
    ],
    walk: { intro: "Sáu toa tàu bánh chẻo đang chờ ở ga. Nói đúng câu thì một toa vào bếp.", got: "Một toa vào bếp rồi!", all: "Đủ sáu toa! Bánh chẻo đã về đến bàn ăn!", some: "Đã có {n} toa vào bếp. Đi thêm một vòng cho đủ sáu toa nhé.",
      stops: [
        { time: "1", vi: "Đi học về, bụng đói. Nói với bà.", a: "奶奶，我饿了。", o: ["奶奶，我饱了。", "奶奶，给你。"] }, { time: "2", vi: "Hỏi xem nhà có mì không.", a: "有面条儿吗？", o: ["我有面条儿。", "给你面条儿。"] }, { time: "3", vi: "Nói món mình thích nhất là bánh chẻo.", a: "我最爱吃饺子。", o: ["我爱最吃饺子。", "我最爱喝饺子。"] },
        { time: "4", vi: "Đưa đĩa bánh cho bạn.", a: "给你。", o: ["谢谢你。", "再见。"] }, { time: "5", vi: "Mời bạn ăn thêm mấy cái nữa.", a: "再吃几个。", o: ["吃再几个。", "不吃了。"] }, { time: "6", vi: "No quá rồi, không ăn nữa.", a: "不吃了，太饱了。", o: ["不吃了，太饿了。", "再吃一个。"] },
      ] },
    cando: [["Nói mình đói", "我饿了。"], ["Nói món thích nhất", "我最爱吃饺子。"], ["Đưa đồ cho ai đó", "给你。"], ["Mời ăn thêm", "再吃几个。"], ["Nói mình đã no", "不吃了，太饱了。"]],
    questions: [
      mc("1", "Tinh Tinh đói. Bạn ấy hỏi bà có món gì?", "面条儿", ["饺子", "米饭"], "Bạn ấy hỏi: 有面条儿吗？"), mc("1", "他最爱吃什么？ Bạn ấy thích ăn gì nhất?", "奶奶做的饺子", ["面条儿", "米饭"], "想吃，我最爱吃奶奶做的饺子。"), li("1", "饿", "饿", ["饱", "给"]), tn("1", "最", "zuì", ["zuí", "zuǐ"]), or("1", "Xếp câu: Tớ thích ăn bánh chẻo nhất.", ["我", "最", "爱吃", "饺子。"]),
      mc("2", "男孩为什么不吃了？ Vì sao bạn trai không ăn nữa?", "太饱了", ["太饿了", "不好吃"], "不吃了，太饱了。"), or("2", "Xếp câu: Ăn thêm mấy cái nữa đi.", ["再", "吃", "几个。"]), li("2", "太饱了", "太饱了", ["太好了", "太少了"]), tn("2", "饱", "bǎo", ["bāo", "bào"]), tf("2", "“饺子太好吃了” nghĩa là bánh chẻo ngon quá.", "Đúng", "太好吃了: ngon quá."),
      mc("3", "Bà đưa đĩa bánh cho cháu. Bà nói gì?", "给你。", ["谢谢。", "我饿了。"]), mc("3", "Bạn mời 再吃一个吧？ Mình no rồi. Mình nói gì?", "不吃了，太饱了。", ["好，给你。", "我饿了。"]), mc("3", "“Tớ thích uống sữa nhất.”", "我最爱喝牛奶。", ["我最爱吃牛奶。", "我爱最喝牛奶。"], "Đồ uống thì dùng 喝."), tf("3", "Trong cờ món ăn, đến ô 饿了 thì được thêm một thẻ.", "Sai", "饿了: mất một lượt."), li("3", "米饭", "米饭", ["面条儿", "饺子"]),
      mc("4", "Trong bài vè, bạn trai thích món gì nhất?", "米饭面条儿", ["饺子包子", "苹果香蕉"], "米饭面条儿我最爱。"), tf("4", "Bạn trai trong bài vè cũng thích bánh chẻo và bánh bao.", "Đúng", "饺子包子也喜欢。"), or("4", "Xếp câu: Không ăn nữa, no quá rồi!", ["不吃了，", "太", "饱", "了！"]), li("4", "包子", "包子", ["饺子", "面条儿"]), mc("4", "你饿了，吃什么？ Câu này hỏi gì?", "Bạn đói rồi, ăn gì?", ["Bạn no chưa?", "Bạn thích uống gì?"]),
      mc("5", "我___了，有面条儿吗？", "饿", ["饱", "给"], "Đói thì mới hỏi có mì không."), mc("5", "我吃___了，不吃了。", "饱", ["饿", "想"], "No rồi thì không ăn nữa."), li("5", "给你", "给你", ["谢谢", "再见"]), tf("5", "“您让我想想” nghĩa là “Để cháu nghĩ một chút”.", "Đúng", "想想: nghĩ một chút."),
    ],
    train: [["饺子", "bánh chẻo", "f-jiaozi"], ["面条儿", "mì", "f-mian"], ["包子", "bánh bao", "f-baozi"], ["米饭", "cơm", "f-rice"], ["苹果", "táo", "f-apple"], ["香蕉", "chuối", "f-banana"]],
    bingo: [["饿", "đói"], ["想", "muốn"], ["最", "nhất"], ["给", "đưa"], ["再", "thêm"], ["饱", "no"], ["面条儿", "mì"], ["饺子", "bánh chẻo"], ["吃", "ăn"]],
    survey: [["饺子", "bánh chẻo", "f-jiaozi", "吃"], ["面条儿", "mì", "f-mian", "吃"], ["米饭", "cơm", "f-rice", "吃"], ["水", "nước", "d-water", "喝"], ["茶", "trà", "d-tea", "喝"], ["牛奶", "sữa", "d-milk", "喝"]],
    extraSay: ["奶奶，我饿了。", "不吃了，太饱了！", "再吃几个。", "我最爱吃饺子。", "我最爱吃面条儿。", "我最爱吃米饭。", "我最爱喝水。", "我最爱喝茶。", "我最爱喝牛奶。", "我们最爱吃饺子。", "我们最爱吃面条儿。", "我们最爱吃米饭。", "我们最爱喝水。", "我们最爱喝茶。", "我们最爱喝牛奶。", "给你，饺子。", "给你，面条儿。", "给你，包子。", "给你，米饭。", "给你，苹果。", "给你，香蕉。", "谢谢奶奶！饺子太好吃了！", "谢谢奶奶！面条儿太好吃了！", "谢谢奶奶！包子太好吃了！", "谢谢奶奶！米饭太好吃了！", "谢谢奶奶！苹果太好吃了！", "谢谢奶奶！香蕉太好吃了！"],
  };
})();
