/* YCT 3 (YCT标准教程 3), Lesson 5: 再吃几个。 All content of the review page and the presentation. Source: book pages 23–27,
   test script on pages 68 and 69 and answers on page 70. For children of about 6 to 10.
   From the book: the key sentences, the 8 new words, both "Let's read" talks, the survey 我最爱吃/喝, the rhyme, the food board game and the test.
   Written for this page: the kitchen story around them, the grammar steps, the review walk, the questions and every Vietnamese line. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  const W = (zh, py, pos, vi, en, hv, i, ex, exVi, note) => ({ zh, py, pos, vi, en, hv, image: img(i), ex: [[ex, exVi]], note });
  const to = (from, to, why) => ({ from, to, why }), fix = (from, to, why) => ({ from, to, why, fix: true });
  window.PCA_UNIT = {
    meta: {
      id: "yct3-lesson5-dumplings", course: "YCT 3", lesson: "Bài 5", kit: ["yct-parts"],
      title: "再吃几个。", titlePy: "zài chī jǐ ge", titleVi: "Ăn thêm mấy cái nữa đi.",
      hero: "我最爱吃饺子。", heroPy: "wǒ zuì ài chī jiǎo zi", line: "Bà vừa mở nắp nồi hấp, khói thơm bay khắp nhà. Minh Minh đói meo rồi! Em ăn được mấy cái há cảo?",
      about: "Nói đói, no với 我饿了, 太饱了, kể món mình thích nhất với 我最爱吃…, mời ăn thêm với 再吃几个, đưa đồ cho ai với 给你, đọc bài vè 我饿了 và chơi bàn cờ đồ ăn với xúc xắc. Trang làm theo quán há cảo của bà: xửng tre, khói bếp và khăn ca rô.",
      theme: "#a4511b", navLabel: "Các xửng hấp", startLabel: "Mở nắp xửng", home: "../../index.html",
    },
    design: {
      concept: "grandma's dumpling kitchen: bamboo steamers, warm steam, a red checked cloth, soy sauce brown",
      navigation: "a stack of small bamboo steamers side by side; the open one has its lid off and shows dumplings",
      signature: "the food board: roll the die, walk round a table of dishes, win dumplings, noodles and rice, and always say the sentence",
      fonts: ["Itim", "LXGW WenKai GB", "Andika"], palette: ["#a4511b", "#46200a", "#fff6e6", "#ffc24d", "#c8321f", "#6b8e3a"],
      motifs: ["bamboo steamers", "steam curls", "checked cloth", "chopsticks"],
    },
    hero: { image: img("hero"), focus: "50% 35%" },

    lexicon: {
      /* earlier lessons */ "不客气": "bú kè qi", "谢谢": "xiè xie", "心": "xīn", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "李": "Lǐ", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "客": "kè", "气": "qì", "同": "tóng", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "妈妈": "mā ma", "的": "de", "她": "tā", "吗": "ma", "十": "shí", "复习": "fù xí", "有": "yǒu", "个": "gè", "三": "sān", "六": "liù", "真": "zhēn", "去": "qù", "怎么": "zěn me", "明": "míng", "看": "kàn", "点": "diǎn", "在": "zài", "玩": "wán", "少": "shǎo", "女": "nǚ", "男": "nán", "分": "fēn", "好看": "hǎo kàn", "果": "guǒ", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "爸爸": "bà ba", "做": "zuò", "饭": "fàn", "医生": "yī shēng", "读": "dú", "歌": "gē", "友": "yǒu", "朋": "péng", "医": "yī", "弟弟": "dì di", "对": "duì", "说": "shuō", "要": "yào", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "觉": "jiào", "回": "huí", "回家": "huí jiā", "喝": "hē", "热": "rè", "可": "kě", "以": "yǐ", "四": "sì", "月": "yuè", "杯": "bēi", "一杯": "yì bēi", "年": "nián", "都": "dōu", "她们": "tā men", "晚": "wǎn", "同学们": "tóng xué men", "爱": "ài", "哥哥": "gē ge", "妹妹": "mèi mei", "说一说": "shuō yi shuō", "事": "shì", "钟": "zhōng", "猫": "māo", "小猫": "xiǎo māo", "狗": "gǒu", "小狗": "xiǎo gǒu", "教": "jiào", "起": "qǐ", "样": "yàng", "面": "miàn", "爸": "bà", "得": "de", "色": "sè", "条": "tiáo", "鱼": "yú", "步": "bù", "最好": "zuì hǎo", "儿": "ér", "乐": "lè", "累": "lèi", "小李": "Xiǎo Lǐ", "房": "fáng", "孩": "hái", "包": "bāo", "几年": "jǐ nián", "长": "cháng", "张": "zhāng", "颜": "yán", "客气": "kè qi", "真好": "zhēn hǎo", "米": "mǐ", "子": "zi", "级": "jí", "什": "shén", "么": "me", "复": "fù", "习": "xí", "姐": "jiě", "练": "liàn", "年级": "nián jí", "准": "zhǔn", "很好": "hěn hǎo", "星": "xīng", "苹": "píng", "喜": "xǐ", "欢": "huān", "同事": "tóng shì", "十分钟": "shí fēn zhōng", "少了": "shǎo le", "邻": "lín", "奶": "nǎi", "吃什么": "chī shén me", "邻居": "lín jū", "吃了": "chī le", "熊猫": "xióng māo", "熊": "xióng", "喝什么": "hē shén me", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "阿姨": "ā yí", "叔叔": "shū shu", "牛": "niú", "最大": "zuì dà", "程": "chéng", "护": "hù", "饿了": "è le", "热了": "rè le", "护士": "hù shi", "房东": "fáng dōng", "不了": "bu liǎo", "香": "xiāng", "象": "xiàng", "强": "qiáng", "最爱喝": "zuì ài hē", "虎": "hǔ", "老虎": "lǎo hǔ", "练一练": "liàn yi liàn", "猴子": "hóu zi", "标准": "biāo zhǔn", "不好": "bù hǎo", "不对": "bú duì", "面条": "miàn tiáo", "芳": "fāng", "给我": "gěi wǒ", "蕉": "jiāo", "晚了": "wǎn le", "太晚": "tài wǎn", "十分": "shí fēn", "妹": "mèi", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "伟强": "Wěi qiáng", "伟": "wěi", "对不对": "duì bu duì", "乌": "wū", "龟": "guī", "我们都": "wǒ men dōu", "蜥蜴": "xī yì", "蜈蚣": "wú gōng", "东": "dōng", "弟": "dì", "教程": "jiào chéng", "不吃了": "bù chī le", "吃饱了": "chī bǎo le", "最喜欢": "zuì xǐ huan", "最喜欢吃": "zuì xǐ huan chī", "饺": "jiǎo", "再吃几个": "zài chī jǐ ge", "吃面条儿": "chī miàn tiáo r",
      "面条儿": "miàn tiáo r", "饺子": "jiǎo zi", "饿": "è", "想": "xiǎng", "想吃": "xiǎng chī", "最": "zuì", "最爱": "zuì ài", "给": "gěi", "给你": "gěi nǐ", "再": "zài", "饱": "bǎo", "太饱了": "tài bǎo le", "太": "tài", "了": "le", "几个": "jǐ ge", "一个": "yí ge", "不吃": "bù chī", "好吃": "hǎo chī", "饺子包子": "jiǎo zi bāo zi", "包子": "bāo zi",
      "奶奶": "nǎi nai", "谢谢您": "xiè xie nín", "米饭": "mǐ fàn", "水": "shuǐ", "茶": "chá", "牛奶": "niú nǎi", "爱喝": "ài hē", "爱吃": "ài chī", "喜欢": "xǐ huan", "吧": "ba", "几年级": "jǐ nián jí", "怎么样": "zěn me yàng", "中午": "zhōng wǔ", "觉得": "jué de", "想想": "xiǎng xiang", "让": "ràng", "您": "nín", "一点": "yì diǎn", "点什么": "diǎn shén me", "回家去": "huí jiā qù", "太少了": "tài shǎo le", "颜色": "yán sè", "不好看": "bù hǎo kàn", "太热了": "tài rè le", "太好了": "tài hǎo le",
      "分钟": "fēn zhōng", "太晚了": "tài wǎn le", "一起": "yì qǐ", "可以": "kě yǐ", "苹果": "píng guǒ", "香蕉": "xiāng jiāo", "说再见": "shuō zài jiàn", "不饿": "bú è", "饿不饿": "è bu è", "女的": "nǚ de", "男的": "nán de", "儿歌": "ér gē", "明明": "Míng ming", "饣": "shí", "起点": "qǐ diǎn", "终点": "zhōng diǎn", "走": "zǒu", "三步": "sān bù", "四步": "sì bù", "大富翁": "dà fù wēng",
    },

    cast: {
      mingming: { zh: "明明", vi: "Minh Minh", image: face("yct-mingming"), voice: "zh-CN-YunxiaNeural" },
      nainai: { zh: "奶奶", vi: "bà", image: face("yct-nainai"), voice: "zh-CN-XiaoxiaoNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: face("yueyue"), voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: face("xingxing"), voice: "zh-CN-YunxiaNeural" },
    },

    lessons: [
      {
        id: "1", time: "读一读 1", zh: "我最爱吃饺子", tone: "wǒ zuì ài chī jiǎo zi", title: "Cháu thích ăn há cảo nhất", say: "我最爱吃奶奶做的饺子。",
        place: "Đi học về, bụng Minh Minh kêu ọt ọt. Trong bếp, bà đang nặn những chiếc há cảo cuối cùng.", image: img("scene-1"), book: "Sách trang 23 và 24", map: "奶奶，我饿了。",
        dialogue: [["mingming", "奶奶，我饿了，有面条儿吗？", "Bà ơi, cháu đói rồi, có mì không ạ?"], ["nainai", "奶奶做了饺子，你想吃吗？", "Bà làm há cảo rồi, cháu muốn ăn không?"], ["mingming", "想吃，我最爱吃奶奶做的饺子。", "Muốn ạ, cháu thích ăn há cảo bà làm nhất."], ["nainai", "好，给你。", "Được, của cháu đây."]],
        words: [
          W("面条儿", "miàn tiáo r", "danh từ", "mì sợi", "noodles", "miến điều nhi", "w-miantiao", "有面条儿吗？", "Có mì không ạ?", "面 là bột mì, 条 là sợi dài."),
          W("饺子", "jiǎo zi", "danh từ", "há cảo, sủi cảo", "dumplings", "giảo tử", "w-jiaozi", "奶奶做了饺子。", "Bà làm há cảo rồi.", "Bên trái chữ 饺 là 饣: đồ ăn."),
          W("饿", "è", "tính từ", "đói", "hungry", "ngạ", "w-e", "我饿了。", "Tớ đói rồi.", "饿 cũng có 饣 (đồ ăn): đói thì nghĩ đến đồ ăn."),
          W("想", "xiǎng", "động từ", "muốn, nghĩ", "to want; to think", "tưởng", "w-xiang", "你想吃吗？", "Bạn muốn ăn không?", "Chữ 想 có trái tim 心 ở dưới."),
        ],
        grammar: [
          { title: "Đói rồi, no rồi: …了", formula: ["我", "饿", "了"], image: img("w-e"),
            vi: "Thêm 了 để nói “rồi”: lúc nãy chưa đói, bây giờ đói rồi.",
            arrows: [to("我饿。", "我饿了。", "Thêm 了: bây giờ đói rồi."), to("我饿了。", "我不饿。", "Chưa đói thì nói 不饿, không có 了."), fix("我了饿。", "我饿了。", "了 đứng ở cuối.")],
            ex: [["奶奶，我饿了。", "Bà ơi, cháu đói rồi."]] },
          { title: "Thích nhất: 最爱…", formula: ["我", "最爱", "吃", "饺子"], image: img("scene-1"),
            vi: "最 là “nhất”, đứng trước 爱 hoặc 喜欢. Tiếng Việt nói “thích nhất”, tiếng Trung nói “nhất thích”.",
            arrows: [to("我爱吃饺子。", "我最爱吃饺子。", "Thêm 最: thích nhất."), fix("我爱吃饺子最。", "我最爱吃饺子。", "最 đứng trước 爱."), to("我最爱吃饺子。", "我最爱喝牛奶。", "Đồ uống thì đổi 吃 thành 喝.")],
            ex: [["我最爱吃奶奶做的饺子。", "Cháu thích ăn há cảo bà làm nhất."]], build: [["我", "cháu"], ["最爱", "thích nhất"], ["吃", "ăn"], ["饺子。", "há cảo"]], buildVi: "Cháu thích ăn há cảo nhất." },
        ],
        chain: { frame: "我最爱吃___。", vi: "Đổi món, xoa bụng và nói cả câu.", title: "Tớ thích món này nhất!", items: [["饺子", "Tớ thích ăn há cảo nhất.", img("w-jiaozi")], ["面条儿", "Tớ thích ăn mì nhất.", img("w-miantiao")], ["米饭", "Tớ thích ăn cơm nhất.", img("i-rice")], ["包子", "Tớ thích ăn bánh bao nhất.", img("i-bao")]] },
        strokes: ["想", "吃"],
      },
      {
        id: "2", time: "读一读 2", zh: "再吃几个", tone: "zài chī jǐ ge", title: "Ăn thêm mấy cái nữa đi!", say: "再吃几个。",
        place: "Mười phút sau, đĩa há cảo đã vơi hẳn. Bà vui lắm, gắp thêm cho cháu. Nhưng cái bụng của Minh Minh…", image: img("scene-2"), book: "Sách trang 23 và 24", map: "不吃了，太饱了。",
        dialogue: [["mingming", "奶奶，谢谢您，饺子太好吃了！", "Bà ơi, cháu cảm ơn bà, há cảo ngon quá!"], ["nainai", "再吃几个。", "Ăn thêm mấy cái nữa đi."], ["mingming", "不吃了，太饱了。", "Cháu không ăn nữa đâu, no quá rồi."]],
        words: [
          W("最", "zuì", "phó từ", "nhất", "most", "tối", "w-zui", "我最爱吃饺子。", "Tớ thích ăn há cảo nhất.", "最好 là tốt nhất, 最大 là to nhất."),
          W("给", "gěi", "động từ", "cho, đưa cho", "to give", "cấp", "w-gei", "给你！", "Cho bạn này!", "Đưa đồ cho ai, đưa bằng hai tay và nói 给你."),
          W("再", "zài", "phó từ", "lại, thêm nữa", "again; more", "tái", "w-zai", "再吃一个。", "Ăn thêm một cái nữa.", "再见 là “gặp lại”: vẫn chữ 再 này."),
          W("饱", "bǎo", "tính từ", "no", "full", "bão", "w-bao", "我饱了。", "Tớ no rồi.", "饱 và 饿 trái nghĩa nhau, cả hai đều có 饣."),
        ],
        grammar: [
          { title: "Mời thêm nữa: 再…", formula: ["再", "吃", "几个"], image: img("w-zai"),
            vi: "再 đứng trước việc làm, giống “thêm… nữa”. Đằng sau nói thêm bao nhiêu: 一个, 几个.",
            arrows: [to("吃一个。", "再吃一个。", "Thêm 再: ăn thêm một cái nữa."), to("再吃一个。", "再玩十分钟。", "Đổi việc: chơi thêm mười phút."), fix("吃再几个。", "再吃几个。", "再 đứng trước 吃.")],
            ex: [["再喝一杯茶吧。", "Uống thêm một cốc trà đi."]], build: [["再", "thêm"], ["吃", "ăn"], ["几个", "mấy cái"], ["吧。", "nhé, đi"]], buildVi: "Ăn thêm mấy cái nữa đi." },
          { title: "Thôi, không… nữa: 不…了", formula: ["不", "吃", "了"], image: img("w-bao"),
            vi: "Lúc nãy còn ăn, bây giờ thôi: kẹp việc làm vào giữa 不 và 了.",
            arrows: [to("吃了。", "不吃了。", "Không ăn nữa."), to("不吃了。", "不玩了。", "Không chơi nữa."), fix("不了吃。", "不吃了。", "了 đứng cuối câu.")],
            ex: [["不吃了，太饱了！", "Không ăn nữa đâu, no quá rồi!"]] },
        ],
        pairTitle: "Một bạn làm bà mời ăn, một bạn làm cháu",
        pair: [["你饿了吗？想吃什么？", "Cháu đói chưa? Muốn ăn gì?"], ["我饿了，我想吃饺子。", "Cháu đói rồi, cháu muốn ăn há cảo."], ["给你！再吃几个。", "Của cháu đây! Ăn thêm mấy cái nữa đi."], ["不吃了，太饱了！谢谢您。", "Cháu không ăn nữa đâu, no quá rồi! Cháu cảm ơn ạ."]],
        strokes: ["再", "饱"],
      },
      {
        id: "3", time: "说一说", zh: "我最爱吃什么", tone: "wǒ zuì ài chī shén me", title: "Bạn thích món nào nhất?", say: "我最爱吃饺子，最爱喝牛奶。",
        place: "Quán há cảo của bà phát phiếu hỏi: khách thích ăn gì, uống gì nhất? Rồi cả quán cùng đọc vè.", image: img("scene-3"), book: "Sách trang 25", map: "米饭面条儿我最爱。",
        words: [], grammar: [],
        say2: { zh: "最爱", vi: "Món mình thích nhất", lead: "Đi hỏi năm bạn 你最爱吃什么？ và 你最爱喝什么？ rồi đếm xem món nào thắng.", cls: "on-pale",
          frames: [["吃", "我最爱吃___。", "Tớ thích ăn ___ nhất."], ["喝", "我最爱喝___。", "Tớ thích uống ___ nhất."]],
          items: [{ w: "饺子", vi: "há cảo", image: img("w-jiaozi"), f: [0] }, { w: "面条儿", vi: "mì", image: img("w-miantiao"), f: [0] }, { w: "米饭", vi: "cơm", image: img("i-rice"), f: [0] }, { w: "包子", vi: "bánh bao", image: img("i-bao"), f: [0] }, { w: "水", vi: "nước", image: img("i-water"), f: [1] }, { w: "茶", vi: "trà", image: img("i-tea"), f: [1] }, { w: "牛奶", vi: "sữa", image: img("i-milk"), f: [1] }] },
        chant: { zh: "我饿了", vi: "Bài vè đói bụng", how: "Các bạn nữ đọc câu 1, 2, 5; các bạn nam đọc câu 3, 4, 6. Câu cuối ôm bụng thật to!",
          lines: [
            { zh: "我饿了，吃饺子。", vi: "Tớ đói rồi, ăn há cảo.", image: img("w-e") }, { zh: "你饿了，吃什么？", vi: "Cậu đói rồi, ăn gì nào?", image: img("w-xiang") }, { zh: "米饭面条儿我最爱，", vi: "Cơm với mì tớ thích nhất,", image: img("w-miantiao") },
            { zh: "饺子包子也喜欢。", vi: "há cảo, bánh bao cũng thích luôn.", image: img("i-bao") }, { zh: "再吃一个饺子吧？", vi: "Ăn thêm một cái há cảo nhé?", image: img("w-zai") }, { zh: "不吃了，太饱了！", vi: "Không ăn nữa đâu, no quá rồi!", image: img("w-bao") },
          ] },
        strokes: ["饿", "米"],
      },
      {
        id: "4", time: "大富翁", zh: "吃饱了吗", tone: "chī bǎo le ma", title: "Bàn cờ đồ ăn", say: "你吃饱了吗？",
        place: "Trên chiếc khăn ca rô, bà bày một bàn cờ toàn đồ ăn. Lắc xúc xắc, đi vòng quanh bàn, gom thẻ món ăn!", image: img("scene-4"), book: "Sách trang 26", map: "想吃饺子。",
        words: [], grammar: [], strokes: [],
        game: { zh: "吃饱了吗？", vi: "Bàn cờ đồ ăn", lead: "Hai đội thay nhau lắc xúc xắc. Đứng vào ô nào thì đọc to ô đó rồi làm theo. Về tới đích trước không quan trọng: đội có nhiều thẻ món ăn hơn sẽ thắng!", cls: "" },
      },
      {
        id: "5", time: "练一练", zh: "对不对", tone: "duì bu duì", title: "Làm bài kiểm tra trong sách", say: "你吃饱了吗？",
        place: "Dọn bát đĩa xong, cả nhà ngồi quanh bàn. Bà rót trà, còn mình làm bài trong sách.", image: img("scene-5"), book: "Sách trang 27", map: "你饿不饿？想吃点什么？",
        words: [], grammar: [], strokes: [],
        listen: { how: "mc", items: [
          { talk: [["m", "你吃饱了吗？", "Con ăn no chưa?"], ["g", "吃饱了，爸爸，您做的面条儿真好吃。", "Con no rồi, bố ơi, mì bố nấu ngon thật."]], ask: "爸爸做的面条儿怎么样？", askVi: "Mì bố nấu thế nào?", o: ["很好吃", "太少了", "颜色不好看"], a: "很好吃", why: "Bạn ấy nói 真好吃: ngon thật." },
          { talk: [["w", "中午吃饺子怎么样？", "Trưa ăn há cảo thì sao?"], ["m", "我最爱吃饺子了。", "Tôi thích ăn há cảo nhất đấy."]], ask: "男的觉得吃饺子怎么样？", askVi: "Chú thấy ăn há cảo thế nào?", o: ["太热了", "太饱了", "太好了"], a: "太好了", why: "Món thích nhất thì tất nhiên là 太好了." },
          { talk: [["w", "你饿不饿？想吃点什么？", "Con đói không? Muốn ăn chút gì?"], ["b", "我不饿，给我一个苹果吃。", "Con không đói, cho con một quả táo ăn ạ."]], ask: "男的要吃什么？", askVi: "Bạn nam muốn ăn gì?", o: ["牛奶", "苹果", "香蕉"], a: "苹果", why: "给我一个苹果: cho con một quả táo." },
          { talk: [["b", "再玩十分钟。", "Chơi thêm mười phút nữa đi."], ["g", "不玩了，太晚了，回家了。", "Không chơi nữa, muộn quá rồi, về nhà thôi."]], ask: "男的让女的做什么？", askVi: "Bạn nam muốn bạn nữ làm gì?", o: ["说再见", "一起玩", "回家去"], a: "一起玩", why: "再玩十分钟: bạn nam muốn chơi tiếp cùng nhau." },
        ] },
        read: { how: "pics", pics: [["A", img("t-a"), "bạn gái đang suy nghĩ"], ["B", img("t-b"), "bạn trai đưa tờ giấy cho cô"], ["C", img("t-c"), "bạn gái ngán ngẩm nhìn đĩa ăn"], ["D", img("t-d"), "hai bạn gái bên đồ ăn"]],
          items: [
            { talk: [["g", "我们饿了，可以吃吗？", "Bọn cháu đói rồi, ăn được chưa ạ?"], ["w", "可以。", "Được rồi."]], a: "D", why: "Hai bạn gái ngồi trước bàn đồ ăn." },
            { talk: [["b", "给你。", "Của cô đây ạ."], ["w", "谢谢。", "Cảm ơn cháu."]], a: "B", why: "给你 là lúc đưa đồ cho người khác." },
            { talk: [["m", "他在几年级？", "Bạn ấy học lớp mấy?"], ["g", "您让我想想。", "Chú để cháu nghĩ xem."]], a: "A", why: "想想 là nghĩ một chút: bạn gái đang nghĩ." },
            { talk: [["w", "再吃一个！", "Ăn thêm một cái nữa đi!"], ["g", "我吃饱了，不吃了。", "Con no rồi, không ăn nữa đâu."]], a: "C", why: "Bạn gái no rồi, không muốn ăn nữa." },
          ] },
        tricky: [["è", "è", "Miệng hơi mở, đọc như “ơ” giọng nặng xuống, không đọc “e”.", "饿"], ["z", "zuì, zài", "Đầu lưỡi chạm sau răng, không bật hơi.", "最"], ["j", "jiǎo zi", "Gần “ch” tiếng Việt, môi cười, không bật hơi.", "饺子"], ["b", "bǎo", "Như “p” không bật hơi; pǎo bật hơi mạnh lại là chạy!", "饱"]],
      },
    ],

    walk: {
      intro: "Giúp Minh Minh gọi món ở quán của bà. Mỗi câu đúng, bà mở nắp một xửng há cảo.", got: "Đúng rồi, thêm một xửng nóng hổi!",
      stops: [
        { time: "Bốn giờ chiều", vi: "Bụng kêu ọt ọt. Nói với bà thế nào?", a: "奶奶，我饿了。", o: ["奶奶，我饱了。", "奶奶，我了饿。"] },
        { time: "Trong bếp", vi: "Hỏi bà có mì không.", a: "有面条儿吗？", o: ["是面条儿吗？", "有米饭吗？"] },
        { time: "Bàn ăn", vi: "Khen món bà làm là món mình thích nhất.", a: "我最爱吃奶奶做的饺子。", o: ["我爱吃饺子最。", "我最爱喝饺子。"] },
        { time: "Đĩa há cảo", vi: "Bà đưa đĩa há cảo cho cháu. Bà nói gì?", a: "好，给你。", o: ["好，再见。", "不客气。"] },
        { time: "Mười phút sau", vi: "Bà mời ăn thêm mấy cái nữa.", a: "再吃几个。", o: ["吃再几个。", "几个再见。"] },
        { time: "Bụng tròn vo", vi: "No quá rồi, không ăn nữa. Nói thế nào?", a: "不吃了，太饱了。", o: ["再吃一个！", "太饿了！"] },
      ],
      all: "Sáu xửng há cảo đều mở nắp, thơm quá!", some: "Mở được {n} xửng. Làm lại một vòng để mở đủ sáu nhé.",
    },
    cando: [["Nói mình đói rồi.", "我饿了。"], ["Kể món mình thích nhất.", "我最爱吃饺子。"], ["Đưa đồ cho người khác.", "给你！"], ["Mời ăn thêm.", "再吃几个。"], ["Nói mình no rồi.", "不吃了，太饱了。"]],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Bụng đói meo, nói gì?", a: "我饿了。", o: ["我饱了。", "我累了。"] },
      { id: "q2", l: 1, mode: "listen", say: "奶奶做了饺子，你想吃吗？", q: "Nghe. Bà làm món gì?", a: "há cảo", o: ["mì", "bánh bao"] },
      { id: "q3", l: 1, mode: "order", q: "Cháu thích ăn há cảo nhất.", a: ["我", "最爱", "吃", "饺子。"] },
      { id: "q4", l: 1, mode: "tone", say: "饺子", q: "Nghe và chọn pinyin đúng.", a: "jiǎozi", o: ["jiāozi", "jiàozi"] },
      { id: "q5", l: 1, mode: "mc", q: "Hỏi bạn có muốn ăn không.", a: "你想吃吗？", o: ["你吃想吗？", "你饿不饱？"] },
      { id: "q6", l: 1, mode: "tf", q: "Tiếng Trung nói 我爱最吃饺子.", a: "Sai", why: "最 đứng trước 爱: 我最爱吃饺子." },
      { id: "q7", l: 2, mode: "mc", q: "Bà muốn cháu ăn thêm mấy cái. Bà nói gì?", a: "再吃几个。", o: ["再见。", "不吃了。"] },
      { id: "q8", l: 2, mode: "listen", say: "不吃了，太饱了。", q: "Nghe. Vì sao bạn ấy không ăn nữa?", a: "vì no quá rồi", o: ["vì không ngon", "vì muộn quá rồi"] },
      { id: "q9", l: 2, mode: "order", q: "Ăn thêm một cái há cảo nữa đi.", a: ["再", "吃", "一个", "饺子吧。"] },
      { id: "q10", l: 2, mode: "tone", say: "饱", q: "Nghe và chọn pinyin đúng.", a: "bǎo", o: ["bāo", "bào"] },
      { id: "q11", l: 2, mode: "mc", q: "Đưa quyển sách cho bạn bằng hai tay, nói gì?", a: "给你！", o: ["再你！", "想你！"] },
      { id: "q12", l: 2, mode: "tf", q: "饿 và 饱 trái nghĩa nhau.", a: "Đúng", why: "饿 là đói, 饱 là no." },
      { id: "q13", l: 3, mode: "mc", q: "Tớ thích uống sữa nhất. Câu nào đúng?", a: "我最爱喝牛奶。", o: ["我最爱吃牛奶。", "我最喝爱牛奶。"] },
      { id: "q14", l: 3, mode: "listen", say: "米饭面条儿我最爱。", q: "Nghe bài vè. Bạn ấy thích nhất món gì?", a: "cơm và mì", o: ["há cảo và bánh bao", "trà và sữa"] },
      { id: "q15", l: 3, mode: "order", q: "Tớ thích uống trà nhất.", a: ["我", "最爱", "喝", "茶。"] },
      { id: "q16", l: 3, mode: "mc", q: "Đọc tiếp bài vè: 再吃一个饺子吧？…", a: "不吃了，太饱了！", o: ["你饿了，吃什么？", "饺子包子也喜欢。"] },
      { id: "q17", l: 4, mode: "mc", q: "Đứng vào ô 吃饱了. Ô này nói gì?", a: "Ăn no rồi", o: ["Đói rồi", "Không ăn cơm"] },
      { id: "q18", l: 4, mode: "listen", say: "我最喜欢吃面条儿。", q: "Nghe. Bạn ấy lấy thẻ nào?", a: "thẻ mì", o: ["thẻ cơm", "thẻ há cảo"] },
      { id: "q19", l: 4, mode: "mc", q: "想吃饺子 nghĩa là gì?", a: "Muốn ăn há cảo", o: ["Không ăn há cảo", "Ăn thêm há cảo"] },
      { id: "q20", l: 5, mode: "listen", say: "我不饿，给我一个苹果吃。", q: "Nghe. Bạn ấy muốn ăn gì?", a: "một quả táo", o: ["một quả chuối", "một cốc sữa"] },
      { id: "q21", l: 5, mode: "mc", q: "Muốn chơi thêm mười phút nữa. Nói thế nào?", a: "再玩十分钟。", o: ["不玩十分钟。", "十分钟回家。"] },
      { id: "q22", l: 5, mode: "mc", q: "Cô hỏi một câu khó. Muốn xin nghĩ một chút.", a: "您让我想想。", o: ["您给我吃吃。", "我想吃您。"] },
      { id: "q23", l: 5, mode: "tone", say: "最", q: "Nghe và chọn pinyin đúng.", a: "zuì", o: ["zuī", "zuǐ"] },
      { id: "q24", l: 5, mode: "tf", q: "不玩了 nghĩa là “chơi thêm nữa đi”.", a: "Sai", why: "不…了 là thôi, không… nữa." },
    ],
    /* the food board: [square text, meaning, what happens, picture]; kinds: go n, skip, card x, give x, back, any, all */
    board: [["起点", "Xuất phát", "start"], ["想吃饺子", "Lấy một thẻ há cảo", "card:饺子", "w-jiaozi"], ["吃饱了", "Tiến 5 ô", "go:5", "w-bao"], ["我最喜欢吃……", "Nói một câu, lấy một thẻ tùy thích", "any", "w-zui"], ["饿了", "Mất một lượt", "skip", "w-e"], ["想吃面条儿", "Lấy một thẻ mì", "card:面条儿", "w-miantiao"], ["走三步", "Tiến 3 ô", "go:3", "i-chop"], ["不吃米饭", "Đội kia được một thẻ cơm", "give:米饭", "i-rice"], ["一起吃", "Mỗi đội được một thẻ", "all", "scene-3"], ["太饱了", "Trả lại một thẻ", "back", "w-bao"], ["想吃饺子", "Lấy một thẻ há cảo", "card:饺子", "w-jiaozi"], ["走四步", "Lùi 4 ô", "go:-4", "i-chop"], ["我最喜欢吃……", "Nói một câu, lấy một thẻ tùy thích", "any", "w-zui"], ["想吃米饭", "Lấy một thẻ cơm", "card:米饭", "i-rice"], ["饿了", "Mất một lượt", "skip", "w-e"], ["终点", "Đích", "end"]],
    extraSay: ["我想吃饺子。", "我想吃面条儿。", "我想吃米饭。", "我吃饱了。", "我饿了。", "走三步。", "走四步。", "我不吃米饭。", "我们一起吃。", "太饱了！", "我最喜欢吃饺子。", "我最喜欢吃面条儿。", "我最喜欢吃米饭。"],
  };
})();
