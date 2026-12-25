/* YCT 3 (YCT标准教程 3), Lesson 6: 我能自己穿。 All content of the review page and the presentation. Source: book pages 28–32,
   test script on page 69 and answers on page 70. For children of about 6 to 10.
   From the book: the key sentences, the 6 new words, both "Let's read" talks, the matching task, the colour-and-say task, the story 我在穿鞋呢！ and the test.
   Written for this page: the busy-morning story around them, the hundred-shoes game, the grammar steps, the review walk, the questions and every Vietnamese line. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  const W = (zh, py, pos, vi, en, hv, i, ex, exVi, note) => ({ zh, py, pos, vi, en, hv, image: img(i), ex: [[ex, exVi]], note });
  const to = (from, to, why) => ({ from, to, why }), fix = (from, to, why) => ({ from, to, why, fix: true });
  window.PCA_UNIT = {
    meta: {
      id: "yct3-lesson6-clothes", course: "YCT 3", lesson: "Bài 6", kit: ["yct-parts"],
      title: "我能自己穿。", titlePy: "wǒ néng zì jǐ chuān", titleVi: "Em tự mặc được.",
      hero: "我能自己穿！", heroPy: "wǒ néng zì jǐ chuān", line: "Bảy giờ sáng rồi! Áo ở đâu, giày ở đâu? Em tự mặc được chứ? Còn bạn rết thì phải xỏ tới một trăm chiếc giày…",
      about: "Nói mình tự làm được với 我能自己…, đề nghị giúp với 我帮你，好不好？, hỏi đồ ở đâu, hỏi xin dùng đồ với 我能穿你的鞋吗？, đọc truyện thằn lằn chờ rết xỏ giày. Trang làm theo dây phơi quần áo: những chiếc tất, chiếc áo kẹp bằng kẹp gỗ.",
      theme: "#0b757d", navLabel: "Dây phơi quần áo", startLabel: "Dậy thôi", home: "../../index.html",
    },
    design: {
      concept: "a sunny washing line: shirts, socks and trousers pegged up in the wind, buttons and stitches, teal sky",
      navigation: "eight pieces of clothing pegged on one line; the open one swings and turns orange",
      signature: "a hundred shoes: say what you can do yourself or not yet; every sentence said puts one more shoe on the centipede",
      fonts: ["Gluten", "LXGW WenKai GB", "Andika"], palette: ["#0b757d", "#06343c", "#e9f8f6", "#ff8f4c", "#ffd84d", "#d9447a"],
      motifs: ["clothes pegs", "stitches", "buttons", "little shoes"],
    },
    hero: { image: img("hero"), focus: "50% 60%" },

    lexicon: {
      /* earlier lessons */ "不客气": "bú kè qi", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "李": "Lǐ", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "是": "shì", "很": "hěn", "七": "qī", "一": "yī", "的": "de", "哪": "nǎ", "她": "tā", "吗": "ma", "十": "shí", "复习": "fù xí", "百": "bǎi", "三": "sān", "去": "qù", "哪儿": "nǎ r", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "在": "zài", "学校": "xué xiào", "边": "biān", "一百": "yì bǎi", "男": "nán", "分": "fēn", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "还": "hái", "和": "hé", "爸爸": "bà ba", "呢": "ne", "做": "zuò", "饭": "fàn", "上": "shàng", "医生": "yī shēng", "桌": "zhuō", "读": "dú", "友": "yǒu", "朋": "péng", "医": "yī", "弟弟": "dì di", "睡": "shuì", "对": "duì", "说": "shuō", "要": "yào", "小朋友": "xiǎo péng yǒu", "觉": "jiào", "床": "chuáng", "来": "lái", "回": "huí", "可": "kě", "以": "yǐ", "月": "yuè", "写": "xiě", "字": "zì", "早": "zǎo", "同学们": "tóng xué men", "早上": "zǎo shang", "谁": "shéi", "说一说": "shuō yi shuō", "事": "shì", "钟": "zhōng", "只": "zhī", "猫": "māo", "小猫": "xiǎo māo", "里边": "lǐ bian", "椅子上": "yǐ zi shang", "狗": "gǒu", "小狗": "xiǎo gǒu", "是谁": "shì shéi", "教": "jiào", "起": "qǐ", "洗": "xǐ", "爸": "bà", "比": "bǐ", "服": "fú", "鱼": "yú", "步": "bù", "跑": "pǎo", "儿": "ér", "乐": "lè", "小李": "Xiǎo Lǐ", "房": "fáng", "孩": "hái", "长": "cháng", "张": "zhāng", "奶奶": "nǎi nai", "客气": "kè qi", "子": "zi", "什": "shén", "么": "me", "复": "fù", "习": "xí", "你看": "nǐ kàn", "校": "xiào", "姐": "jiě", "练": "liàn", "故事": "gù shi", "自": "zì", "准": "zhǔn", "星": "xīng", "喜": "xǐ", "欢": "huān", "同事": "tóng shì", "十分钟": "shí fēn zhōng", "邻": "lín", "去吗": "qù ma", "奶": "nǎi", "邻居": "lín jū", "熊猫": "xióng māo", "熊": "xióng", "帮我": "bāng wǒ", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "阿姨": "ā yí", "叔叔": "shū shu", "程": "chéng", "护": "hù", "护士": "hù shi", "房东": "fáng dōng", "象": "xiàng", "强": "qiáng", "七点": "qī diǎn", "老虎": "lǎo hǔ", "练一练": "liàn yi liàn", "猴子": "hóu zi", "标准": "biāo zhǔn", "不好": "bù hǎo", "不对": "bú duì", "芳": "fāng", "很大": "hěn dà", "十分": "shí fēn", "妹": "mèi", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "伟强": "Wěi qiáng", "伟": "wěi", "对不对": "duì bu duì", "乌": "wū", "龟": "guī", "东": "dōng", "弟": "dì", "教程": "jiào chéng", "我的鞋": "wǒ de xié", "己": "jǐ", "在做": "zài zuò",
      "衣服": "yī fu", "帮": "bāng", "帮你": "bāng nǐ", "帮助": "bāng zhù", "穿": "chuān", "能": "néng", "不能": "bù néng", "能不能": "néng bu néng", "自己": "zì jǐ", "鞋": "xié", "起床": "qǐ chuáng", "了": "le", "好不好": "hǎo bu hǎo", "妹妹": "mèi mei", "姐姐": "jiě jie", "在哪儿": "zài nǎr", "桌子": "zhuō zi", "下边": "xià bian", "椅子": "yǐ zi", "我的": "wǒ de", "你的": "nǐ de", "大": "dà", "脚": "jiǎo", "可以": "kě yǐ",
      "睡觉": "shuì jiào", "回家": "huí jiā", "去学校": "qù xué xiào", "跑步": "pǎo bù", "一起": "yì qǐ", "想": "xiǎng", "找": "zhǎo", "还要": "hái yào", "分钟": "fēn zhōng", "三十分钟": "sān shí fēn zhōng", "妈妈": "mā ma", "做事": "zuò shì", "喜欢": "xǐ huan", "她们": "tā men", "哥哥": "gē ge", "看见": "kàn jiàn", "衣": "yī", "水": "shuǐ", "女": "nǚ", "日": "rì", "白": "bái", "让": "ràng", "里": "lǐ", "太": "tài", "下": "xià",
      "蜥蜴": "xī yì", "蜈蚣": "wú gōng", "小故事": "xiǎo gù shi", "喂": "wèi", "吃饭": "chī fàn", "洗手": "xǐ shǒu", "写字": "xiě zì", "衤": "yī", "革": "gé", "太好了": "tài hǎo le", "会": "huì", "谢谢": "xiè xie", "穿好": "chuān hǎo",
    },

    cast: {
      jiejie: { zh: "姐姐", vi: "chị gái", image: face("yct-jiejie"), voice: "zh-CN-XiaoxiaoNeural" },
      meimei: { zh: "妹妹", vi: "em gái", image: face("yct-meimei"), voice: "zh-CN-XiaoyiNeural" },
      lizard: { zh: "蜥蜴", vi: "thằn lằn", image: img("face-lizard"), voice: "zh-CN-YunxiNeural" },
      centi: { zh: "蜈蚣", vi: "rết", image: img("face-centi"), voice: "zh-CN-YunxiaNeural" },
    },

    lessons: [
      {
        id: "1", time: "读一读 1", zh: "我能自己穿", tone: "wǒ néng zì jǐ chuān", title: "Em tự mặc được!", say: "不，我能自己穿。",
        place: "Bảy giờ sáng, nắng chiếu vào phòng. Chị cầm chiếc áo đi tới giường gọi em dậy.", image: img("scene-1"), book: "Sách trang 28 và 29", map: "我帮你，好不好？",
        dialogue: [["jiejie", "妹妹，起床了！我帮你穿衣服，好不好？", "Em ơi, dậy thôi! Chị giúp em mặc quần áo nhé, được không?"], ["meimei", "不，我能自己穿。", "Không ạ, em tự mặc được."], ["jiejie", "太好了！", "Giỏi quá!"]],
        words: [
          W("衣服", "yī fu", "danh từ", "quần áo", "clothes", "y phục", "w-yifu", "我帮你穿衣服。", "Chị giúp em mặc quần áo.", "衣 vẽ hình một chiếc áo có cổ và hai tay áo."),
          W("帮", "bāng", "động từ", "giúp", "to help", "bang", "w-bang", "我帮你。", "Để tớ giúp cậu.", "Nói đủ là 帮助: giúp đỡ."),
          W("穿", "chuān", "động từ", "mặc, đi, xỏ", "to wear; to put on", "xuyên", "w-chuan", "我能自己穿。", "Em tự mặc được.", "Tiếng Việt “mặc” áo, “đi” giày. Tiếng Trung đều là 穿."),
        ],
        grammar: [
          { title: "Đề nghị giúp: 我帮你…，好不好？", formula: ["我帮你", "穿衣服", "好不好？"], image: img("w-bang"),
            vi: "Nói sẽ giúp ai làm gì, rồi hỏi 好不好 ở cuối: “được không?”. 好不好 là 好 và 不好 ghép lại.",
            arrows: [to("我帮你。", "我帮你，好不好？", "Thêm 好不好 để hỏi ý bạn."), to("我帮你穿衣服。", "我帮你穿鞋。", "Đổi việc cần giúp."), fix("我穿衣服帮你。", "我帮你穿衣服。", "帮 + ai đứng trước, việc làm đứng sau.")],
            ex: [["谢谢，我自己可以。", "Cảm ơn, tớ tự làm được."]], build: [["我帮你", "chị giúp em"], ["穿衣服，", "mặc quần áo"], ["好不好？", "được không"]], buildVi: "Chị giúp em mặc quần áo nhé, được không?" },
          { title: "Tự mình làm được: 我能自己…", formula: ["我", "能", "自己", "穿"], image: img("scene-1"),
            vi: "能 là “có thể, làm được”. 自己 là “tự mình”. Hai từ này đứng trước việc làm.",
            arrows: [to("我自己穿。", "我能自己穿。", "Thêm 能: làm được."), fix("我能穿自己。", "我能自己穿。", "自己 đứng trước việc làm, khác tiếng Việt."), to("我能自己穿。", "我不能自己穿。", "Chưa làm được thì thêm 不.")],
            ex: [["我能自己写字。", "Em tự viết chữ được."]], build: [["我", "em"], ["能", "có thể"], ["自己", "tự mình"], ["穿衣服。", "mặc quần áo"]], buildVi: "Em tự mặc quần áo được." },
        ],
        chain: { frame: "我能自己___。", vi: "Đổi việc, vừa làm động tác vừa nói.", title: "Em tự làm được!", items: [["穿衣服", "Em tự mặc quần áo được.", img("i-dress")], ["吃饭", "Em tự ăn cơm được.", img("i-eat")], ["洗手", "Em tự rửa tay được.", img("i-wash")], ["写字", "Em tự viết chữ được.", img("i-write")]] },
        strokes: ["自", "己"],
      },
      {
        id: "2", time: "读一读 2", zh: "你的鞋在哪儿", tone: "nǐ de xié zài nǎr", title: "Giày của chị ở đâu ạ?", say: "姐姐，你的鞋在哪儿？",
        place: "Em gái mặc xong áo rồi, giờ lại muốn đi thử đôi giày cao gót của chị!", image: img("scene-2"), book: "Sách trang 28 và 29", map: "我能穿你的鞋吗？",
        dialogue: [["meimei", "姐姐，你的鞋在哪儿？", "Chị ơi, giày của chị ở đâu ạ?"], ["jiejie", "在桌子下边。", "Ở dưới gầm bàn."], ["meimei", "我能穿你的鞋吗？", "Em đi giày của chị được không ạ?"], ["jiejie", "不能。我的鞋大，你的脚小。", "Không được. Giày chị to, chân em bé."]],
        words: [
          W("能", "néng", "động từ", "có thể, được", "can; may", "năng", "w-neng", "我能穿你的鞋吗？", "Em đi giày của chị được không?", "能不能 là hỏi “có được không”."),
          W("自己", "zì jǐ", "đại từ", "tự mình", "oneself", "tự kỷ", "w-ziji", "我自己穿。", "Em tự mặc.", "Người Trung Quốc hay chỉ vào mũi để nói “mình”: chữ 自 ngày xưa vẽ cái mũi."),
          W("鞋", "xié", "danh từ", "giày, dép", "shoes", "hài", "w-xie", "你的鞋在哪儿？", "Giày của bạn ở đâu?", "Bên trái chữ 鞋 là 革: da thuộc, ngày xưa giày làm bằng da."),
        ],
        grammar: [
          { title: "Hỏi xin: 我能…吗？", formula: ["我", "能", "穿你的鞋", "吗？"], image: img("scene-2"),
            vi: "能…吗？ còn dùng để xin phép: “… được không ạ?”. Đồng ý thì đáp 能 hoặc 可以, không thì đáp 不能.",
            arrows: [to("我穿你的鞋。", "我能穿你的鞋吗？", "Thêm 能 và 吗 để xin phép."), to("我能穿你的鞋吗？", "不能。", "Không được thì nói 不能."), fix("能我穿你的鞋吗？", "我能穿你的鞋吗？", "Người đứng trước 能.")],
            ex: [["我能穿你的衣服吗？", "Em mặc áo của chị được không ạ?"]], build: [["我", "em"], ["能", "được"], ["穿", "đi"], ["你的鞋吗？", "giày của chị không"]], buildVi: "Em đi giày của chị được không ạ?" },
          { title: "Đồ của ai, ở đâu: 你的…在…", formula: ["我的鞋", "在", "桌子下边"], image: img("w-xie"),
            vi: "Nói đồ vật trước, rồi 在, rồi chỗ của nó. Tiếng Trung nói cái bàn trước, “dưới” sau: 桌子下边.",
            arrows: [to("鞋在哪儿？", "鞋在桌子下边。", "Hỏi 哪儿, đáp bằng một chỗ."), fix("鞋在下边桌子。", "鞋在桌子下边。", "桌子 trước, 下边 sau."), to("在桌子下边。", "在椅子下边。", "Đổi chỗ để đồ.")],
            ex: [["衣服在椅子上。", "Quần áo ở trên ghế."]] },
        ],
        pairTitle: "Một bạn làm em bé, một bạn làm anh chị",
        pair: [["起床了！我帮你穿鞋，好不好？", "Dậy thôi! Anh chị giúp em đi giày nhé?"], ["不，我能自己穿。我的鞋在哪儿？", "Không ạ, em tự đi được. Giày của em ở đâu?"], ["在椅子下边。", "Ở dưới gầm ghế."], ["我能穿你的鞋吗？", "Em đi giày của anh chị được không?"]],
        strokes: ["衣", "穿"],
      },
      {
        id: "3", time: "说一说", zh: "我能，我不能", tone: "wǒ néng, wǒ bù néng", title: "Em làm được, em chưa làm được", say: "我能自己穿衣服。",
        place: "Phòng thay đồ của lớp mở cửa. Việc nào em tự làm được, việc nào còn cần giúp?", image: img("scene-3"), book: "Sách trang 30", map: "我能自己穿鞋。",
        words: [], grammar: [],
        match: { vi: "Nối câu hỏi với câu trả lời", pairs: [{ l: "我能穿你的衣服吗？", r: "不能。", say: "我能穿你的衣服吗？不能。", vi: "Em mặc áo của chị được không? Không được." }, { l: "你的鞋在哪儿？", r: "在桌子下边。", say: "你的鞋在哪儿？在桌子下边。", vi: "Giày của bạn ở đâu? Ở dưới gầm bàn." }, { l: "我帮你，好不好？", r: "谢谢，我自己可以。", say: "我帮你，好不好？谢谢，我自己可以。", vi: "Tớ giúp cậu nhé? Cảm ơn, tớ tự làm được." }] },
        game: { zh: "一百只鞋", vi: "Một trăm chiếc giày", lead: "Bạn rết đang chờ đi giày. Nhìn việc trong hình, chọn “làm được” hoặc “chưa làm được” rồi đọc to cả câu. Mỗi câu, rết xỏ thêm một chiếc!", cls: "on-pale" },
        strokes: ["能", "不"],
      },
      {
        id: "4", time: "小故事", zh: "我在穿鞋呢", tone: "wǒ zài chuān xié ne", title: "Truyện: Tớ đang đi giày mà!", say: "我在穿鞋呢！",
        place: "Thằn lằn rủ rết đi chạy bộ. Chờ mãi, chờ mãi… Rết đang làm gì mà lâu thế?", image: img("st-3"), book: "Sách trang 31", map: "好了吗？",
        words: [], grammar: [], strokes: ["鞋", "帮"],
        story: { zh: "我在穿鞋呢！", vi: "Tớ đang đi giày mà!", after: "Đố bạn: rết có 100 chân, mỗi phút đi được 5 chiếc giày. Phải chờ bao lâu?",
          panels: [
            { image: img("st-1"), lines: [["lizard", "喂，我要去跑步，你想和我一起去吗？", "A lô, tớ sắp đi chạy bộ, cậu muốn đi cùng không?"], ["centi", "想去。", "Muốn chứ."], ["lizard", "好，我去找你。", "Được, tớ qua nhà cậu."]] },
            { image: img("st-2"), lines: [["lizard", "好了吗？", "Xong chưa?"], ["centi", "还要三十分钟。", "Còn ba mươi phút nữa."]] },
            { image: img("st-3"), lines: [["lizard", "你在做什么？在睡觉吗？", "Cậu đang làm gì đấy? Đang ngủ à?"], ["centi", "我在穿鞋呢！", "Tớ đang đi giày mà!"]] },
            { image: img("st-4"), lines: [["lizard", "我帮你穿，好不好？", "Tớ giúp cậu đi nhé?"], ["centi", "不，我能自己穿。", "Không, tớ tự đi được."]] },
          ] },
      },
      {
        id: "5", time: "练一练", zh: "对不对", tone: "duì bu duì", title: "Làm bài kiểm tra trong sách", say: "我会自己穿衣服了。",
        place: "Quần áo gọn gàng, giày buộc chặt. Ngồi vào bàn làm bài trong sách nào.", image: img("scene-5"), book: "Sách trang 32", map: "你看见我的鞋了吗？",
        words: [], grammar: [], strokes: [],
        listen: { how: "tf", items: [
          { talk: [["g", "我会自己穿衣服了。", "Tớ biết tự mặc quần áo rồi."]], image: img("t-1"), a: "Đúng", why: "Bạn gái đang tự cài khuy áo." },
          { talk: [["w", "他可以帮助妈妈做事了。", "Bạn ấy giúp được mẹ làm việc rồi."]], image: img("t-2"), a: "Đúng", why: "Bạn trai đang quét nhà cùng mẹ." },
          { talk: [["m", "她们喜欢穿妈妈的鞋。", "Các bạn ấy thích đi giày của mẹ."]], image: img("t-3"), a: "Sai", why: "Trong hình cả ba bạn đều đi chân đất." },
          { talk: [["b", "哥哥的鞋比我的鞋大。", "Giày của anh to hơn giày của tớ."]], image: img("t-4"), a: "Đúng", why: "Có một đôi giày to và một đôi giày bé." },
        ] },
        read: { how: "cloze", items: [
          { talk: [["b", "你看见我的鞋了吗？", "Cậu có thấy giày của tớ không?"], ["g", "在椅子___边。", "Ở dưới gầm ghế."]], o: ["里", "太", "下"], a: "下", why: "下边 là phía dưới." },
          { talk: [["w", "起床了，来，穿___服。", "Dậy thôi, nào, mặc quần áo."], ["b", "妈妈，我自己穿。", "Mẹ ơi, con tự mặc."]], o: ["水", "衣", "女"], a: "衣", why: "衣服 là quần áo." },
          { talk: [["m", "你和谁一起去？", "Con đi cùng ai?"], ["b", "我___己去。", "Con đi một mình."]], o: ["自", "白", "日"], a: "自", why: "自己 là tự mình. Nhìn kỹ: 自 có hai gạch ở trong, 白 và 日 chỉ có một." },
          { talk: [["g", "你___帮我穿吗？", "Cậu giúp tớ mặc được không?"], ["b", "你自己穿。", "Cậu tự mặc đi."]], o: ["让", "能", "脚"], a: "能", why: "能…吗？ là “được không?”." },
        ] },
        tricky: [["ch", "chuān", "Cong lưỡi, bật hơi mạnh, môi tròn lại.", "穿"], ["néng", "néng", "“eng” đọc như “âng”, giọng đi lên.", "能"], ["z", "zì jǐ", "Âm “i” sau z đọc gần như “ư”; còn “i” sau j đọc rõ là “i”.", "自己"], ["xié", "xié", "Hơi nhẹ qua kẽ răng rồi “iê”, giọng đi lên.", "鞋"]],
      },
    ],

    walk: {
      intro: "Buổi sáng tự lập! Mỗi câu đúng, kẹp thêm một món đồ khô thơm lên dây phơi.", got: "Đúng rồi, kẹp thêm một chiếc áo!",
      stops: [
        { time: "7:00", vi: "Gọi em dậy và hỏi em có cần giúp mặc áo không.", a: "起床了！我帮你穿衣服，好不好？", o: ["起床了！你帮我穿衣服，好不好？", "睡觉了！我帮你吃饭，好不好？"] },
        { time: "7:02", vi: "Em muốn tự mặc. Em nói gì?", a: "我能自己穿。", o: ["我能穿自己。", "我不能自己穿。"] },
        { time: "7:05", vi: "Không thấy giày đâu. Hỏi thế nào?", a: "我的鞋在哪儿？", o: ["我的鞋是谁？", "我的鞋好不好？"] },
        { time: "7:06", vi: "Giày ở dưới gầm bàn.", a: "在桌子下边。", o: ["在下边桌子。", "在桌子里边。"] },
        { time: "7:10", vi: "Xin đi thử giày của chị.", a: "我能穿你的鞋吗？", o: ["能我穿你的鞋吗？", "你能穿我的鞋吗？"] },
        { time: "7:12", vi: "Bạn muốn giúp, mà mình tự làm được. Đáp thế nào cho lịch sự?", a: "谢谢，我自己可以。", o: ["不能，再见。", "不客气，我帮你。"] },
      ],
      all: "Sáu món đồ phơi khô thơm phức, sẵn sàng đi học!", some: "Kẹp được {n} món. Làm lại một vòng cho kín dây phơi nhé.",
    },
    cando: [["Hỏi bạn có cần giúp không.", "我帮你，好不好？"], ["Nói mình tự làm được.", "我能自己穿。"], ["Hỏi đồ ở đâu.", "你的鞋在哪儿？"], ["Nói đồ ở dưới gầm bàn.", "在桌子下边。"], ["Xin dùng đồ của người khác.", "我能穿你的鞋吗？"]],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Muốn giúp em mặc áo, hỏi thế nào?", a: "我帮你穿衣服，好不好？", o: ["我穿你的衣服，好不好？", "你帮我穿衣服，好不好？"] },
      { id: "q2", l: 1, mode: "listen", say: "不，我能自己穿。", q: "Nghe. Em bé nói gì?", a: "Em tự mặc được.", o: ["Chị giúp em với.", "Em không muốn dậy."] },
      { id: "q3", l: 1, mode: "order", q: "Em tự mặc quần áo được.", a: ["我", "能", "自己", "穿衣服。"] },
      { id: "q4", l: 1, mode: "tone", say: "衣服", q: "Nghe và chọn pinyin đúng.", a: "yīfu", o: ["yífu", "yìfu"] },
      { id: "q5", l: 1, mode: "tf", q: "Tiếng Trung nói “đi giày” cũng dùng 穿.", a: "Đúng", why: "穿衣服, 穿鞋 đều dùng 穿." },
      { id: "q6", l: 1, mode: "mc", q: "Câu nào đúng?", a: "我能自己穿。", o: ["我能穿自己。", "自己我能穿。"], why: "自己 đứng trước việc làm." },
      { id: "q7", l: 2, mode: "mc", q: "Giày ở dưới gầm bàn. Nói thế nào?", a: "鞋在桌子下边。", o: ["鞋在下边桌子。", "桌子在鞋下边。"] },
      { id: "q8", l: 2, mode: "listen", say: "我能穿你的鞋吗？", q: "Nghe. Em bé muốn gì?", a: "đi giày của chị", o: ["mua giày mới", "giúp chị đi giày"] },
      { id: "q9", l: 2, mode: "order", q: "Chị ơi, giày của chị ở đâu?", a: ["姐姐，", "你的鞋", "在", "哪儿？"] },
      { id: "q10", l: 2, mode: "tone", say: "自己", q: "Nghe và chọn pinyin đúng.", a: "zìjǐ", o: ["zǐjì", "zìjī"] },
      { id: "q11", l: 2, mode: "mc", q: "Vì sao em không đi được giày của chị?", a: "姐姐的鞋大，妹妹的脚小。", o: ["姐姐的鞋小，妹妹的脚大。", "姐姐的鞋在椅子下边。"] },
      { id: "q12", l: 2, mode: "tf", q: "不能 nghĩa là “được, đồng ý”.", a: "Sai", why: "不能 là không được." },
      { id: "q13", l: 3, mode: "mc", q: "我帮你，好不好？ Mình tự làm được. Đáp gì?", a: "谢谢，我自己可以。", o: ["在桌子下边。", "你的鞋很大。"] },
      { id: "q14", l: 3, mode: "listen", say: "我不能自己去学校。", q: "Nghe. Bạn ấy chưa tự làm được việc gì?", a: "tự đi đến trường", o: ["tự đi ngủ", "tự mặc áo"] },
      { id: "q15", l: 3, mode: "order", q: "Tớ chưa tự về nhà được.", a: ["我", "不能", "自己", "回家。"] },
      { id: "q16", l: 3, mode: "mc", q: "你的鞋在哪儿？ Câu nào trả lời đúng?", a: "在椅子下边。", o: ["不能。", "我自己穿。"] },
      { id: "q17", l: 4, mode: "mc", q: "Thằn lằn rủ rết đi đâu?", a: "去跑步", o: ["去学校", "去睡觉"] },
      { id: "q18", l: 4, mode: "listen", say: "还要三十分钟。", q: "Nghe. Rết cần thêm bao lâu?", a: "ba mươi phút", o: ["ba phút", "mười ba phút"] },
      { id: "q19", l: 4, mode: "mc", q: "Rết đang làm gì mà lâu thế?", a: "我在穿鞋呢！", o: ["我在睡觉呢！", "我在吃饭呢！"] },
      { id: "q20", l: 4, mode: "tf", q: "Cuối truyện, thằn lằn đi giày giúp rết.", a: "Sai", why: "Rết nói: 不，我能自己穿." },
      { id: "q21", l: 5, mode: "listen", say: "哥哥的鞋比我的鞋大。", q: "Nghe. Giày của ai to hơn?", a: "của anh", o: ["của tớ", "bằng nhau"] },
      { id: "q22", l: 5, mode: "mc", q: "Chữ nào điền vào: 穿___服？", a: "衣", o: ["水", "女"] },
      { id: "q23", l: 5, mode: "tone", say: "能", q: "Nghe và chọn pinyin đúng.", a: "néng", o: ["nēng", "nèng"] },
      { id: "q24", l: 5, mode: "mc", q: "你和谁一起去？ Tớ tự đi. Đáp gì?", a: "我自己去。", o: ["我和自己去。", "我去你家。"] },
    ],
    /* the shoe game: things to do, meaning, picture (the first six are the book's) */
    shoes: [["穿衣服", "mặc quần áo", "i-dress"], ["穿鞋", "đi giày", "i-shoe"], ["睡觉", "đi ngủ", "i-sleep"], ["回家", "về nhà", "i-home"], ["去学校", "đi đến trường", "i-school"], ["吃饭", "ăn cơm", "i-eat"], ["洗手", "rửa tay", "i-wash"], ["写字", "viết chữ", "i-write"]],
    extraSay: ["穿衣服", "穿鞋", "睡觉", "回家", "去学校", "吃饭", "洗手", "写字"].flatMap((x) => [`我能自己${x}。`, `我不能自己${x}。`]).concat("我穿好鞋了！"),
  };
})();
