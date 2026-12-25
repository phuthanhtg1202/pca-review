/* YCT 3 (YCT标准教程 3), Lesson 11: 妈妈把糖给弟弟了。 All content of the review page and the presentation. Source: book pages 53–57,
   test script on page 69 and answers on page 70. For children of about 6 to 10.
   From the book: the key sentences, the 5 new words, both "Let's read" talks, the flower relay with its two teams, the Monkey King mask, the story 野餐 and the test.
   Written for this page: the candy-night story around them, the flower-relay game board, the grammar steps, the review walk, the questions and every Vietnamese line. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  const W = (zh, py, pos, vi, en, hv, i, ex, exVi, note) => ({ zh, py, pos, vi, en, hv, image: img(i), ex: [[ex, exVi]], note });
  const to = (from, to, why) => ({ from, to, why }), fix = (from, to, why) => ({ from, to, why, fix: true });
  const T1 = ["老虎", "猴子", "牛", "狗"], T2 = ["熊猫", "鸟", "鱼", "猫"], pass = (T) => T.flatMap((a) => T.filter((b) => b !== a).map((b) => `${a}把花给${b}。`));
  window.PCA_UNIT = {
    meta: {
      id: "yct3-lesson11-candy", course: "YCT 3", lesson: "Bài 11", kit: ["yct-parts"],
      title: "妈妈把糖给弟弟了。", titlePy: "mā ma bǎ táng gěi dì di le", titleVi: "Mẹ đưa kẹo cho em trai rồi.",
      hero: "把糖给我吧！", heroPy: "bǎ táng gěi wǒ ba", line: "Đêm hóa trang, túi kẹo cứ chuyền từ tay người này sang tay người khác. Cuối cùng kẹo đang ở đâu nhỉ?",
      about: "Nhờ đưa đồ với 把…给我吧, kể đồ đã đưa cho ai với 妈妈把糖给弟弟了, gọi tên 水果, 西瓜, 鸡蛋, 面包, chơi tiếp sức chuyền hoa, tô mặt nạ Tôn Ngộ Không và đọc truyện 野餐. Trang làm theo tiệm kẹo đêm hóa trang: kẹo gói giấy bóng, đèn lồng và những chiếc mặt nạ.",
      theme: "#5f2a91", navLabel: "Lọ kẹo", startLabel: "Mở túi kẹo", home: "../../index.html",
    },
    design: {
      concept: "a candy shop on dress-up night: deep purple, lit jars, wrapped sweets with twisted ends, stripes and paper lanterns",
      navigation: "a string of wrapped sweets; the open one is unwrapped and shines orange",
      signature: "the flower relay: two animal teams, tap who gives the flower and who gets it, the flower jumps and the 把 sentence is said",
      fonts: ["Sriracha", "LXGW WenKai GB", "Andika"], palette: ["#5f2a91", "#2a0f45", "#f8f1ff", "#ff9d2e", "#e83e6b", "#5fc7b8"],
      motifs: ["wrapped sweets", "candy stripes", "paper lanterns", "opera mask"],
    },
    hero: { image: img("hero"), focus: "50% 40%" },

    lexicon: {
      /* earlier lessons */ "汁": "zhī", "谢谢": "xiè xie", "你们": "nǐ men", "大家": "dà jiā", "再见": "zài jiàn", "李": "Lǐ", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "一": "yī", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "想": "xiǎng", "十": "shí", "多少": "duō shao", "复习": "fù xí", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "两": "liǎng", "喜欢": "xǐ huan", "些": "xiē", "哪儿": "nǎ r", "买": "mǎi", "明": "míng", "看": "kàn", "在": "zài", "电": "diàn", "那": "nà", "钱": "qián", "这些": "zhè xiē", "少": "shǎo", "女": "nǚ", "男": "nán", "果": "guǒ", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "还": "hái", "和": "hé", "饭": "fàn", "里": "li", "吃饭": "chī fàn", "医生": "yī shēng", "读": "dú", "友": "yǒu", "朋": "péng", "医": "yī", "说": "shuō", "小朋友": "xiǎo péng yǒu", "知": "zhī", "外": "wài", "来": "lái", "喝": "hē", "月": "yuè", "杯": "bēi", "茶": "chá", "话": "huà", "她们": "tā men", "同学们": "tóng xué men", "爱": "ài", "谁": "shéi", "哥哥": "gē ge", "面条儿": "miàn tiáo r", "事": "shì", "只": "zhī", "小猫": "xiǎo māo", "小狗": "xiǎo gǒu", "是谁": "shì shéi", "教": "jiào", "面": "miàn", "爸": "bà", "色": "sè", "条": "tiáo", "运动": "yùn dòng", "动": "dòng", "最": "zuì", "儿": "ér", "红": "hóng", "绿": "lǜ", "乐": "lè", "小李": "Xiǎo Lǐ", "房": "fáng", "孩": "hái", "包": "bāo", "票": "piào", "长": "cháng", "张": "zhāng", "万": "wàn", "子": "zi", "什": "shén", "么": "me", "复": "fù", "习": "xí", "我的": "wǒ de", "姐": "jiě", "练": "liàn", "故事": "gù shi", "准": "zhǔn", "十二": "shí èr", "星": "xīng", "苹": "píng", "喜": "xǐ", "欢": "huān", "同事": "tóng shì", "邻": "lín", "鸡": "jī", "蛋": "dàn", "糕": "gāo", "奶": "nǎi", "吃什么": "chī shén me", "邻居": "lín jū", "节": "jié", "熊": "xióng", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "阿姨": "ā yí", "叔叔": "shū shu", "瓜": "guā", "程": "chéng", "护": "hù", "护士": "hù shi", "房东": "fáng dōng", "个人": "gè rén", "餐": "cān", "道": "dào", "香": "xiāng", "象": "xiàng", "强": "qiáng", "虎": "hǔ", "练一练": "liàn yi liàn", "空": "kōng", "猴": "hóu", "标准": "biāo zhǔn", "队": "duì", "不对": "bú duì", "面条": "miàn tiáo", "芳": "fāng", "你爸": "nǐ bà", "蕉": "jiāo", "学了": "xué le", "也没有": "yě méi yǒu", "妹": "mèi", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "伟强": "Wěi qiáng", "伟": "wěi", "对不对": "duì bu duì", "乌": "wū", "龟": "guī", "生肖": "shēng xiào", "蜥蜴": "xī yì", "蜈蚣": "wú gōng", "东": "dōng", "弟": "dì", "教程": "jiào chéng", "西": "xī", "最喜欢": "zuì xǐ huan", "在哪儿": "zài nǎr", "最爱": "zuì ài", "给你": "gěi nǐ",
      "水果": "shuǐ guǒ", "糖": "táng", "西瓜": "xī guā", "鸡蛋": "jī dàn", "把": "bǎ", "面包": "miàn bāo", "果汁": "guǒ zhī", "猴子": "hóu zi", "小猴子": "xiǎo hóu zi", "野餐": "yě cān", "给我": "gěi wǒ", "给": "gěi", "给他": "gěi tā", "弟弟": "dì di", "爸爸": "bà ba", "妈妈": "mā ma", "姐姐": "jiě jie", "了": "le", "吧": "ba", "我们的糖": "wǒ men de táng", "那个": "nà ge", "同学": "tóng xué", "在外面": "zài wài mian", "外面": "wài mian", "啊": "a", "都": "dōu", "要": "yào",
      "老虎": "lǎo hǔ", "牛": "niú", "熊猫": "xióng māo", "鸟": "niǎo", "鱼": "yú", "猫": "māo", "狗": "gǒu", "花": "huā", "十二生肖": "shí èr shēng xiào", "十二生肖队": "shí èr shēng xiào duì", "最爱运动队": "zuì ài yùn dòng duì", "孙悟空": "Sūn Wù kōng", "万圣节": "Wàn shèng jié", "也没有了": "yě méi yǒu le", "没有": "méi yǒu", "我的蛋糕": "wǒ de dàn gāo", "蛋糕": "dàn gāo", "你们看": "nǐ men kàn", "猴子妈妈": "hóu zi mā ma", "我们的东西": "wǒ men de dōng xi", "东西": "dōng xi", "还有": "hái yǒu", "喝了": "hē le", "吃了": "chī le", "小故事": "xiǎo gù shi",
      "妹妹": "mèi mei", "也在这": "yě zài zhè", "和她": "hé tā", "说话": "shuō huà", "好的": "hǎo de", "那您": "nà nín", "您": "nín", "电话": "diàn huà", "没买": "méi mǎi", "香蕉": "xiāng jiāo", "对": "duì", "只买了": "zhǐ mǎi le", "两个": "liǎng ge", "来吃饭": "lái chī fàn", "包子": "bāo zi", "来了": "lái le", "这儿": "zhè r", "那我": "nà wǒ", "苹果": "píng guǒ", "多少钱": "duō shao qián", "块": "kuài", "卖": "mài", "少买": "shǎo mǎi", "一些": "yì xiē", "想吃": "xiǎng chī", "一个": "yí ge", "书包": "shū bāo", "里面": "lǐ mian", "再来": "zài lái", "饱": "bǎo", "吃饱了": "chī bǎo le", "近": "jìn", "瘦": "shòu", "给我杯茶": "gěi wǒ bēi chá", "什么": "shén me", "绿色": "lǜ sè", "红色": "hóng sè", "是": "shì", "知道": "zhī dào", "书": "shū", "帽子": "mào zi", "米": "mǐ", "扌": "shǒu", "明明": "Míng ming", "水": "shuǐ", "投票": "tóu piào", "传一传": "chuán yi chuán", "传花": "chuán huā", "呢": "ne", "老师": "lǎo shī", "奶奶": "nǎi nai", "很": "hěn", "也": "yě", "最喜欢吃": "zuì xǐ huan chī",
    },

    cast: {
      mama: { zh: "妈妈", vi: "mẹ", image: face("yct-mama"), voice: "zh-CN-XiaoxiaoNeural" },
      baba: { zh: "爸爸", vi: "bố", image: face("yct-baba"), voice: "zh-CN-YunxiNeural" },
      jiejie: { zh: "姐姐", vi: "chị gái", image: face("yct-jiejie"), voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: face("xingxing"), voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: face("yueyue"), voice: "zh-CN-XiaoyiNeural" },
      mingming: { zh: "明明", vi: "Minh Minh", image: face("yct-mingming"), voice: "zh-CN-YunxiNeural" },
    },

    lessons: [
      {
        id: "1", time: "读一读 1", zh: "把西瓜给我吧", tone: "bǎ xī guā gěi wǒ ba", title: "Đưa dưa hấu cho anh nhé", say: "把西瓜给我吧。",
        place: "Bữa sáng ngày hội. Bàn ăn đầy bánh mì, trứng và một quả dưa hấu to như cái trống.", image: img("scene-1"), book: "Sách trang 53 và 54", map: "我吃面包和鸡蛋。",
        dialogue: [["mama", "你吃什么？", "Anh ăn gì?"], ["baba", "我吃面包和鸡蛋。", "Anh ăn bánh mì với trứng."], ["mama", "要水果吗？", "Anh ăn hoa quả không?"], ["baba", "把西瓜给我吧。", "Đưa dưa hấu cho anh nhé."]],
        words: [
          W("水果", "shuǐ guǒ", "danh từ", "hoa quả, trái cây", "fruit", "thủy quả", "w-shuiguo", "要水果吗？", "Bạn muốn ăn hoa quả không?", "水 là nước, 果 là quả: quả mọng nước."),
          W("西瓜", "xī guā", "danh từ", "dưa hấu", "watermelon", "tây qua", "w-xigua", "把西瓜给我吧。", "Đưa dưa hấu cho tớ nhé.", "Bên ngoài xanh, bên trong đỏ."),
          W("鸡蛋", "jī dàn", "danh từ", "trứng gà", "egg", "kê đản", "w-jidan", "我吃一个鸡蛋。", "Tớ ăn một quả trứng.", "鸡 là gà. Chữ 蛋 này cũng có trong 蛋糕."),
          W("把", "bǎ", "giới từ", "(đem, lấy đồ vật)", "(moves the thing forward)", "bả", "w-ba", "把面包给妈妈。", "Đưa bánh mì cho mẹ.", "Chữ 把 có bàn tay 扌: tay cầm món đồ, rồi mới làm gì đó với nó."),
        ],
        grammar: [
          { title: "Đưa cái này cho ai: 把…给…", formula: ["把", "西瓜", "给", "我"], image: img("w-ba"),
            vi: "Cầm món đồ lên trước: 把西瓜. Rồi đưa cho ai: 给我. Thêm 吧 ở cuối cho nhẹ nhàng.",
            arrows: [to("给我西瓜。", "把西瓜给我吧。", "Đem món đồ lên trước bằng 把."), to("把西瓜给我吧。", "把鸡蛋给妈妈吧。", "Đổi món, đổi người."), fix("把给我西瓜。", "把西瓜给我。", "Sau 把 phải là món đồ ngay.")],
            ex: [["把书给老师吧。", "Đưa sách cho thầy cô đi."]], build: [["把", "đem"], ["西瓜", "dưa hấu"], ["给我", "đưa cho tớ"], ["吧。", "nhé"]], buildVi: "Đưa dưa hấu cho tớ nhé." },
        ],
        chain: { frame: "把___给我吧。", vi: "Đổi món, chìa hai tay ra và nói cả câu.", title: "Đưa cho tớ nhé!", items: [["西瓜", "Đưa dưa hấu cho tớ nhé.", img("w-xigua")], ["面包", "Đưa bánh mì cho tớ nhé.", img("i-bread")], ["鸡蛋", "Đưa trứng cho tớ nhé.", img("w-jidan")], ["果汁", "Đưa nước quả cho tớ nhé.", img("i-juice")]] },
        strokes: ["把", "瓜"],
      },
      {
        id: "2", time: "读一读 2", zh: "弟弟把糖给同学了", tone: "bǎ táng gěi tóng xué le", title: "Kẹo đâu hết rồi?", say: "爸爸，把糖给我吧。",
        place: "Đêm hóa trang 万圣节, chị đội mũ phù thủy đi đòi kẹo. Nhưng túi kẹo của nhà mình đã đi một vòng dài…", image: img("scene-2"), book: "Sách trang 53 và 54", map: "弟弟把我们的糖都给那个同学了。",
        dialogue: [["jiejie", "爸爸，把糖给我吧。", "Bố ơi, đưa kẹo cho con nhé."], ["baba", "妈妈把糖给弟弟了。", "Mẹ đưa kẹo cho em trai rồi."], ["jiejie", "弟弟呢？", "Em trai đâu ạ?"], ["baba", "在外面。啊，弟弟把我们的糖都给那个同学了。", "Ở ngoài kia. Ôi, em con đưa hết kẹo nhà mình cho bạn kia rồi."]],
        words: [
          W("糖", "táng", "danh từ", "kẹo; đường", "candy; sugar", "đường", "w-tang", "妈妈把糖给弟弟了。", "Mẹ đưa kẹo cho em trai rồi.", "Bên trái là 米: ngày xưa kẹo làm từ gạo. táng khác tāng (canh) nhé."),
          W("面包", "miàn bāo", "danh từ", "bánh mì", "bread", "miến bao", "i-bread", "我吃面包和鸡蛋。", "Tớ ăn bánh mì với trứng.", "Từ có trong bài đọc 1. 面 cũng là chữ trong 面条儿."),
          W("果汁", "guǒ zhī", "danh từ", "nước quả", "juice", "quả trấp", "i-juice", "谁喝了我的果汁？", "Ai uống nước quả của tớ rồi?", "Từ có trong truyện. 果 là quả, 汁 là nước ép."),
        ],
        grammar: [
          { title: "Ai đã đưa gì cho ai: …把…给…了", formula: ["妈妈", "把糖", "给弟弟", "了"], image: img("scene-2"),
            vi: "Người làm đứng đầu, rồi 把 + món đồ, 给 + người nhận, cuối cùng là 了: đã đưa xong.",
            arrows: [to("把糖给弟弟。", "妈妈把糖给弟弟了。", "Thêm người làm và 了: đưa rồi."), to("妈妈把糖给弟弟了。", "弟弟把糖给同学了。", "Kẹo đi tiếp một chặng nữa."), fix("妈妈给弟弟把糖了。", "妈妈把糖给弟弟了。", "把 + món đồ đi trước 给 + người.")],
            ex: [["我把水果给奶奶了。", "Tớ đưa hoa quả cho bà rồi."]], build: [["妈妈", "mẹ"], ["把糖", "đem kẹo"], ["给弟弟", "đưa cho em trai"], ["了。", "rồi"]], buildVi: "Mẹ đưa kẹo cho em trai rồi." },
          { title: "Hết sạch: 把…都给…了", formula: ["弟弟", "把我们的糖", "都", "给同学了"], image: img("w-tang"),
            vi: "Đưa hết, không còn cái nào: thêm 都 ngay trước 给.",
            arrows: [to("弟弟把糖给同学了。", "弟弟把糖都给同学了。", "Thêm 都: đưa hết rồi."), fix("弟弟都把给同学糖了。", "弟弟把糖都给同学了。", "把 + đồ, rồi 都, rồi 给."), to("把糖都给我吧！", "不，给你一个。", "Bạn xin hết thì mình chia một cái thôi!")],
            ex: [["猴子把面包都吃了。", "Khỉ ăn hết bánh mì rồi."]] },
        ],
        pairTitle: "Cầm một món đồ thật, chuyền cho nhau",
        pair: [["把糖给我吧。", "Đưa kẹo cho tớ nhé."], ["我把糖给妹妹了。", "Tớ đưa kẹo cho em gái rồi."], ["妹妹呢？", "Em gái đâu?"], ["在外面。她把糖都给同学了！", "Ở ngoài kia. Em ấy đưa hết kẹo cho bạn rồi!"]],
        strokes: ["糖", "给"],
      },
      {
        id: "3", time: "传一传", zh: "老虎把花给猴子", tone: "lǎo hǔ bǎ huā gěi hóu zi", title: "Tiếp sức chuyền hoa", say: "老虎把花给猴子。",
        place: "Cuộc đua tiếp sức lạ nhất thế giới: gậy tiếp sức là một bông hoa! Mỗi lần chuyền phải hô đúng câu.", image: img("scene-3"), book: "Sách trang 55 và 56", map: "老虎把花给猴子。",
        words: [], grammar: [],
        game: { zh: "把花给……", vi: "Hai đội tiếp sức", lead: "Đội Mười hai con giáp đấu với đội Yêu thể thao nhất. Bông hoa đang ở ai, chạm bạn tiếp theo để chuyền, cả đội hô to câu có 把. Chuyền đủ bốn bạn là về đích!", cls: "on-pale" },
        mask: { zh: "孙悟空", vi: "Mặt nạ Tôn Ngộ Không", text: "Trong sách có mặt nạ 孙悟空, chú khỉ thần thông trong truyện Tây Du Ký. Chọn màu rồi chạm vào từng phần để tô. Mặt nạ kinh kịch của Tề Thiên Đại Thánh hay có màu đỏ, vàng và trắng." },
        say2: { zh: "投票", vi: "Bạn thích ăn gì nhất?", lead: "Cả lớp giơ tay chọn món thích nhất. Ai muốn món nào thì nói: 把…给我吧。", cls: "",
          frames: [["我喜欢", "我最喜欢吃___。", "Tớ thích ăn ___ nhất."], ["给我吧", "把___给我吧。", "Đưa ___ cho tớ nhé."]],
          items: [{ w: "西瓜", vi: "dưa hấu", image: img("w-xigua") }, { w: "苹果", vi: "táo", image: img("i-apple") }, { w: "香蕉", vi: "chuối", image: img("i-banana") }, { w: "鸡蛋", vi: "trứng", image: img("w-jidan") }, { w: "面包", vi: "bánh mì", image: img("i-bread") }, { w: "糖", vi: "kẹo", image: img("w-tang") }] },
        strokes: ["果", "花"],
      },
      {
        id: "4", time: "小故事", zh: "野餐", tone: "yě cān", title: "Truyện: Buổi dã ngoại", say: "谁吃了我的蛋糕？",
        place: "Khăn trải trên cỏ, bánh trái bày ra. Ba bạn quay lưng một cái… ơ, đồ ăn đâu hết rồi?", image: img("st-1"), book: "Sách trang 56", map: "你们看，是猴子。",
        words: [], grammar: [], strokes: ["鸡", "包"],
        story: { zh: "野餐", vi: "Buổi dã ngoại", after: "Nói tiếp: em sẽ đưa gì cho khỉ con? 把…给小猴子吧。",
          panels: [
            { image: img("st-1"), lines: [["yueyue", "谁吃了我的蛋糕？", "Ai ăn bánh kem của tớ rồi?"], ["xingxing", "谁喝了我的果汁？", "Ai uống nước quả của tớ rồi?"]] },
            { image: img("st-2"), lines: [["mingming", "我的面包和鸡蛋也没有了。", "Bánh mì và trứng của tớ cũng mất rồi."], ["yueyue", "我的水果也没有了。", "Hoa quả của tớ cũng hết rồi."]] },
            { image: img("st-3"), lines: [["xingxing", "你们看，是猴子，猴子妈妈把我们的东西给小猴子了。", "Các cậu nhìn kìa, là khỉ, khỉ mẹ đưa đồ của mình cho khỉ con rồi."]] },
            { image: img("st-4"), lines: [["mingming", "我还有面包，把面包也给小猴子吧。", "Tớ vẫn còn bánh mì, đưa cả bánh mì cho khỉ con nhé."]] },
          ] },
      },
      {
        id: "5", time: "练一练", zh: "对不对", tone: "duì bu duì", title: "Làm bài kiểm tra trong sách", say: "这些水果多少钱？",
        place: "Tháo mặt nạ, đếm lại kẹo. Trước khi ngủ còn một việc: làm bài trong sách.", image: img("scene-5"), book: "Sách trang 57", map: "什么水果外面是绿色，里面是红色？",
        words: [], grammar: [], strokes: [],
        listen: { how: "pics", pics: [["A", img("t-a"), "em nhỏ ăn dưa hấu"], ["B", img("t-b"), "bánh bao và trứng"], ["C", img("t-c"), "em bé cạnh cô đang gọi điện"], ["D", img("t-d"), "hai tay đầy hoa quả"]],
          items: [
            { talk: [["w", "你妹妹也在这，你要和她说话吗？", "Em gái cháu cũng ở đây, cháu muốn nói chuyện với em không?"], ["m", "好的，那您把电话给她吧。", "Vâng, vậy cô đưa điện thoại cho em giúp cháu."]], a: "C", why: "把电话给她: đưa điện thoại cho em." },
            { talk: [["w", "你爸爸没买香蕉？", "Bố con không mua chuối à?"], ["m", "对，他只买了两个西瓜。", "Vâng, bố chỉ mua hai quả dưa hấu."]], a: "A", why: "Chỉ có dưa hấu: 西瓜." },
            { talk: [["m", "来吃饭吧，有包子，还有鸡蛋。", "Vào ăn cơm đi, có bánh bao, có cả trứng."], ["w", "好，来了！", "Vâng, đến đây!"]], a: "B", why: "包子 là bánh bao, 鸡蛋 là trứng." },
            { talk: [["w", "你吃水果吗？我这儿有水果。", "Bạn ăn hoa quả không? Tớ có đây."], ["m", "谢谢，那我吃苹果吧。", "Cảm ơn, vậy tớ ăn táo nhé."]], a: "D", why: "Hai tay cô ấy đầy hoa quả mời bạn." },
          ] },
        read: { how: "cloze", items: [
          { talk: [["g", "这些水果多少钱？", "Chỗ hoa quả này bao nhiêu tiền?"], ["m", "___。", "100 tệ."]], o: ["100块", "卖西瓜", "少买一些"], a: "100块", why: "Hỏi 多少钱 thì trả lời số tiền." },
          { talk: [["w", "您想吃什么？", "Ông muốn ăn gì ạ?"], ["m", "给我一个___吧。", "Cho tôi một quả trứng nhé."]], o: ["书包", "里面", "鸡蛋"], a: "鸡蛋", why: "Ba lựa chọn, chỉ có trứng là ăn được!" },
          { talk: [["w", "再来一个鸡蛋？", "Thêm một quả trứng nữa nhé?"], ["b", "谢谢，我吃___了，给我杯茶吧。", "Cảm ơn, cháu no rồi, cho cháu cốc trà ạ."]], o: ["近", "瘦", "饱"], a: "饱", why: "吃饱了 là ăn no rồi." },
          { talk: [["g", "什么水果外面是绿色，里面是红色？", "Quả gì bên ngoài xanh, bên trong đỏ?"], ["b", "我知道，是___。", "Tớ biết, là dưa hấu."]], o: ["西瓜", "鸡蛋", "苹果"], a: "西瓜", why: "Câu đố quen thuộc: dưa hấu!" },
        ] },
        tricky: [["táng", "táng", "Bật hơi mạnh, giọng đi lên. Đọc tāng là canh, tǎng là nằm!", "糖"], ["bǎ", "bǎ", "Không bật hơi; giọng xuống rồi lên. bà là bố (爸).", "把"], ["shuǐ", "shuǐ guǒ", "Hai thanh 3 đi liền: đọc shuí guǒ.", "水果"], ["j", "jī dàn", "Môi cười, “ch” nhẹ, không bật hơi.", "鸡蛋"]],
      },
    ],

    walk: {
      intro: "Lần theo túi kẹo! Mỗi câu đúng, em được một viên kẹo gói giấy bóng.", got: "Đúng rồi, thêm một viên kẹo!",
      stops: [
        { time: "Bàn ăn sáng", vi: "Mẹ hỏi bố có ăn hoa quả không.", a: "要水果吗？", o: ["是水果吗？", "水果是谁？"] },
        { time: "Quả dưa hấu", vi: "Nhờ mẹ đưa dưa hấu cho mình.", a: "把西瓜给我吧。", o: ["把给我西瓜吧。", "把我给西瓜吧。"] },
        { time: "Cửa nhà", vi: "Đi xin kẹo bố.", a: "爸爸，把糖给我吧。", o: ["爸爸，把我给糖吧。", "爸爸，你是糖吧？"] },
        { time: "Phòng khách", vi: "Kẹo thì mẹ đưa cho em trai rồi. Bố nói thế nào?", a: "妈妈把糖给弟弟了。", o: ["弟弟把糖给妈妈了。", "妈妈给把糖弟弟了。"] },
        { time: "Ngoài sân", vi: "Ôi, em đưa hết kẹo cho bạn học rồi!", a: "弟弟把糖都给同学了。", o: ["同学把糖都给弟弟了。", "弟弟都糖把给同学了。"] },
        { time: "Bãi cỏ", vi: "Khỉ con đói. Rủ bạn đưa bánh mì cho khỉ con.", a: "把面包给小猴子吧。", o: ["把小猴子给面包吧。", "谁吃了我的面包？"] },
      ],
      all: "Sáu viên kẹo đầy túi, chia bạn mấy viên nào!", some: "Được {n} viên kẹo. Đi lại một vòng cho đầy túi nhé.",
    },
    cando: [["Nhờ đưa cho mình một món đồ.", "把西瓜给我吧。"], ["Kể ai đã đưa gì cho ai.", "妈妈把糖给弟弟了。"], ["Hỏi bạn có muốn hoa quả không.", "要水果吗？"], ["Nói đồ đã đưa hết rồi.", "弟弟把糖都给同学了。"], ["Hỏi ai ăn bánh của mình.", "谁吃了我的蛋糕？"]],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Nhờ đưa dưa hấu cho mình. Câu nào đúng?", a: "把西瓜给我吧。", o: ["把给我西瓜吧。", "西瓜把我给吧。"] },
      { id: "q2", l: 1, mode: "listen", say: "我吃面包和鸡蛋。", q: "Nghe. Bố ăn gì?", a: "bánh mì và trứng", o: ["bánh mì và dưa hấu", "cơm và trứng"] },
      { id: "q3", l: 1, mode: "order", q: "Đưa trứng cho mẹ đi.", a: ["把", "鸡蛋", "给妈妈", "吧。"] },
      { id: "q4", l: 1, mode: "tone", say: "水果", q: "Nghe và chọn pinyin đúng.", a: "shuǐguǒ", o: ["shuìguǒ", "shuǐguò"] },
      { id: "q5", l: 1, mode: "mc", q: "Quả nào bên ngoài xanh, bên trong đỏ?", a: "西瓜", o: ["香蕉", "鸡蛋"] },
      { id: "q6", l: 1, mode: "tf", q: "Ngay sau 把 phải là món đồ.", a: "Đúng", why: "把西瓜…, 把糖…: cầm món đồ lên trước." },
      { id: "q7", l: 2, mode: "mc", q: "Mẹ đưa kẹo cho em trai rồi. Câu nào đúng?", a: "妈妈把糖给弟弟了。", o: ["弟弟把糖给妈妈了。", "妈妈把弟弟给糖了。"] },
      { id: "q8", l: 2, mode: "listen", say: "弟弟把我们的糖都给那个同学了。", q: "Nghe. Bây giờ ai có kẹo?", a: "bạn học của em trai", o: ["em trai", "mẹ"] },
      { id: "q9", l: 2, mode: "order", q: "Tớ đưa kẹo cho em gái rồi.", a: ["我", "把糖", "给妹妹", "了。"] },
      { id: "q10", l: 2, mode: "tone", say: "糖", q: "Nghe và chọn pinyin đúng.", a: "táng", o: ["tāng", "tǎng"] },
      { id: "q11", l: 2, mode: "mc", q: "Đưa hết, không còn cái nào: thêm chữ gì? 弟弟把糖___给同学了。", a: "都", o: ["也", "很"] },
      { id: "q12", l: 2, mode: "tf", q: "弟弟呢？ ở đây nghĩa là “Em trai đâu?”.", a: "Đúng", why: "Người + 呢？ là hỏi người ấy đâu." },
      { id: "q13", l: 3, mode: "mc", q: "Hổ chuyền hoa cho khỉ. Hô câu nào?", a: "老虎把花给猴子。", o: ["猴子把花给老虎。", "老虎把猴子给花。"] },
      { id: "q14", l: 3, mode: "listen", say: "熊猫把花给鸟。", q: "Nghe. Bây giờ hoa ở đâu?", a: "ở chỗ chim", o: ["ở chỗ gấu trúc", "ở chỗ cá"] },
      { id: "q15", l: 3, mode: "mc", q: "孙悟空 là ai?", a: "Tôn Ngộ Không", o: ["Trư Bát Giới", "Khỉ con đi dã ngoại"] },
      { id: "q16", l: 3, mode: "order", q: "Bò chuyền hoa cho chó.", a: ["牛", "把花", "给", "狗。"] },
      { id: "q17", l: 4, mode: "mc", q: "Đồ ăn dã ngoại đi đâu mất?", a: "猴子妈妈给小猴子了。", o: ["明明都吃了。", "爸爸给弟弟了。"] },
      { id: "q18", l: 4, mode: "listen", say: "谁喝了我的果汁？", q: "Nghe. Bạn ấy mất gì?", a: "nước quả", o: ["bánh kem", "hoa quả"] },
      { id: "q19", l: 4, mode: "mc", q: "Minh Minh vẫn còn bánh mì. Bạn ấy làm gì?", a: "把面包也给小猴子。", o: ["把面包都吃了。", "把小猴子给妈妈。"] },
      { id: "q20", l: 4, mode: "tf", q: "我的水果也没有了 nghĩa là “tớ vẫn còn hoa quả”.", a: "Sai", why: "没有了 là hết rồi, không còn nữa." },
      { id: "q21", l: 5, mode: "listen", say: "他只买了两个西瓜。", q: "Nghe. Bố mua gì?", a: "hai quả dưa hấu", o: ["hai quả chuối", "một quả dưa hấu"] },
      { id: "q22", l: 5, mode: "mc", q: "这些水果多少钱？ Câu nào trả lời đúng?", a: "100块。", o: ["100个人。", "我吃饱了。"] },
      { id: "q23", l: 5, mode: "mc", q: "Nhờ cô đưa điện thoại cho em gái.", a: "您把电话给她吧。", o: ["您把她给电话吧。", "您吃电话吧。"] },
      { id: "q24", l: 5, mode: "tone", say: "鸡蛋", q: "Nghe và chọn pinyin đúng.", a: "jīdàn", o: ["jídàn", "jǐdàn"] },
    ],
    /* the relay: two teams, every pass is one sentence */
    teams: [["十二生肖队", "Đội Mười hai con giáp", T1], ["最爱运动队", "Đội Yêu thể thao nhất", T2]],
    animals: { 老虎: ["hổ", "a-tiger"], 猴子: ["khỉ", "a-monkey"], 牛: ["bò", "a-ox"], 狗: ["chó", "a-dog"], 熊猫: ["gấu trúc", "a-panda"], 鸟: ["chim", "a-bird"], 鱼: ["cá", "a-fish"], 猫: ["mèo", "a-cat"] },
    extraSay: [...pass(T1), ...pass(T2), "孙悟空"],
  };
})();
