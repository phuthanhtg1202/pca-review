/* YCT 3 (YCT标准教程 3), Lesson 9: 笑一笑！ All content of the review page and the presentation. Source: book pages 43–47,
   test script on page 69 and answers on page 70. For children of about 6 to 10.
   From the book: the key sentences, the 5 new words, both "Let's read" talks, the opposites game, the matching task, the rhyme, the story 弟弟丢了 and the test.
   Written for this page: the lost-toy story around them, the lost-and-found game, the grammar steps, the review walk, the questions and every Vietnamese line. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  const W = (zh, py, pos, vi, en, hv, i, ex, exVi, note) => ({ zh, py, pos, vi, en, hv, image: img(i), ex: [[ex, exVi]], note });
  const to = (from, to, why) => ({ from, to, why }), fix = (from, to, why) => ({ from, to, why, fix: true });
  window.PCA_UNIT = {
    meta: {
      id: "yct3-lesson9-smile", course: "YCT 3", lesson: "Bài 9", kit: ["yct-parts"],
      title: "笑一笑！", titlePy: "xiào yi xiào", titleVi: "Cười lên nào!",
      hero: "笑一笑！", heroPy: "xiào yi xiào", line: "Em trai khóc nhè vì gấu trúc bông biến mất. Mình cùng lục khắp nhà tìm, tìm được rồi thì phải cười một cái thật tươi nhé!",
      about: "Hỏi thăm bạn đang khóc với 你怎么哭了？, nói mất đồ với 我的东西丢了, dỗ bạn 别哭, rủ tìm giúp với 找一找, reo lên 找到了, đọc bài vè 小熊猫 và truyện 弟弟丢了. Trang làm theo những mặt cười: mỗi phần làm xong là một mặt mếu hóa mặt cười.",
      theme: "#8a5a00", navLabel: "Những mặt cười", startLabel: "Đi tìm nào", home: "../../index.html",
    },
    design: {
      concept: "one huge yellow face on the page that turns from a pout into a smile; round shapes, thick friendly outlines",
      navigation: "eight round faces; unopened ones pout a little, the open one laughs",
      signature: "lost and found: each crying child says what is gone, open the boxes on the shelf until 找到了, then the child laughs",
      fonts: ["Pangolin", "LXGW WenKai GB", "Andika"], palette: ["#8a5a00", "#33240a", "#fffbe8", "#ffd426", "#2a9d8f", "#ff6b57"],
      motifs: ["smiley faces", "tear drops", "cardboard boxes", "magnifying glass"],
    },
    hero: { image: img("hero"), focus: "60% 40%" },

    lexicon: {
      /* earlier lessons */ "大家": "dà jiā", "同学": "tóng xué", "再见": "zài jiàn", "李": "Lǐ", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "同": "tóng", "见": "jiàn", "是": "shì", "很": "hěn", "一": "yī", "几": "jǐ", "妈妈": "mā ma", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "复习": "fù xí", "有": "yǒu", "没": "méi", "多": "duō", "两": "liǎng", "书": "shū", "三": "sān", "真": "zhēn", "去": "qù", "哪儿": "nǎ r", "买": "mǎi", "明": "míng", "看": "kàn", "课": "kè", "那": "nà", "玩": "wán", "边": "biān", "女": "nǚ", "男": "nán", "好吃": "hǎo chī", "衣": "yī", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "和": "hé", "爸爸": "bà ba", "呢": "ne", "岁": "suì", "他们": "tā men", "坐": "zuò", "里": "li", "上": "shàng", "医生": "yī shēng", "读": "dú", "朋友们": "péng you men", "歌": "gē", "友": "yǒu", "朋": "péng", "找": "zhǎo", "医": "yī", "那里": "nà lǐ", "对": "duì", "说": "shuō", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "高": "gāo", "下": "xià", "来": "lái", "看看": "kàn kan", "高兴": "gāo xìng", "月": "yuè", "年": "nián", "话": "huà", "听": "tīng", "她们": "tā men", "同学们": "tóng xué men", "爱": "ài", "谁": "shéi", "哥哥": "gē ge", "妹妹": "mèi mei", "两本": "liǎng běn", "事": "shì", "只": "zhī", "猫": "māo", "小猫": "xiǎo māo", "狗": "gǒu", "小狗": "xiǎo gǒu", "帮": "bāng", "是谁": "shì shéi", "教": "jiào", "起": "qǐ", "拿": "ná", "快": "kuài", "爸": "bà", "足": "zú", "球": "qiú", "比": "bǐ", "笔": "bǐ", "别": "bié", "色": "sè", "服": "fú", "鱼": "yú", "着": "zhe", "很快": "hěn kuài", "儿": "ér", "出": "chū", "绿": "lǜ", "乐": "lè", "小李": "Xiǎo Lǐ", "房": "fáng", "孩": "hái", "包": "bāo", "几年": "jǐ nián", "张": "zhāng", "不到": "bú dào", "绿色": "lǜ sè", "找找": "zhǎo zhao", "奶奶": "nǎi nai", "真好": "zhēn hǎo", "子": "zi", "很长": "hěn cháng", "级": "jí", "什": "shén", "么": "me", "复": "fù", "习": "xí", "你的": "nǐ de", "你看": "nǐ kàn", "校": "xiào", "姐": "jiě", "兴": "xìng", "到了": "dào le", "练": "liàn", "故事": "gù shi", "年级": "nián jí", "自": "zì", "急": "jí", "准": "zhǔn", "星": "xīng", "同事": "tóng shì", "邻": "lín", "奶": "nǎi", "的话": "de huà", "想吃": "xiǎng chī", "邻居": "lín jū", "竹": "zhú", "熊": "xióng", "没找到": "méi zhǎo dào", "好朋友": "hǎo péng you", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "阿姨": "ā yí", "叔叔": "shū shu", "爱吃": "ài chī", "饿": "è", "哈哈": "hā hā", "谁的": "shéi de", "程": "chéng", "护": "hù", "饿了": "è le", "护士": "hù shi", "房东": "fáng dōng", "香": "xiāng", "象": "xiàng", "鼻": "bí", "强": "qiáng", "虎": "hǔ", "练一练": "liàn yi liàn", "猴子": "hóu zi", "标准": "biāo zhǔn", "不对": "bú duì", "什么东西": "shén me dōng xi", "芳": "fāng", "很大": "hěn dà", "笑了": "xiào le", "蕉": "jiāo", "妹": "mèi", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "伟强": "Wěi qiáng", "伟": "wěi", "对不对": "duì bu duì", "乌": "wū", "龟": "guī", "蜥蜴": "xī yì", "蜈蚣": "wú gōng", "东": "dōng", "弟": "dì", "教程": "jiào chéng", "西": "xī", "来了": "lái le", "饺": "jiǎo", "己": "jǐ", "去学校": "qù xué xiào",
      "哭": "kū", "笑": "xiào", "笑一笑": "xiào yi xiào", "找一找": "zhǎo yi zhǎo", "东西": "dōng xi", "丢": "diū", "丢了": "diū le", "到": "dào", "找到": "zhǎo dào", "找到了": "zhǎo dào le", "看到": "kàn dào", "买东西": "mǎi dōng xi", "找东西": "zhǎo dōng xi", "了": "le", "怎么": "zěn me", "我的": "wǒ de", "熊猫": "xióng māo", "别哭": "bié kū", "一起": "yì qǐ", "在那儿": "zài nàr", "那儿": "nàr", "太好了": "tài hǎo le", "大": "dà", "小": "xiǎo", "什么": "shén me",
      "高高兴兴": "gāo gāo xìng xìng", "跑": "pǎo", "跳": "tiào", "又": "yòu", "见到": "jiàn dào", "问": "wèn", "您好": "nín hǎo", "坐下": "zuò xià", "拿出": "ná chū", "小书包": "xiǎo shū bāo", "书包": "shū bāo", "咦": "yí", "铅笔": "qiān bǐ", "都": "dōu", "找不到": "zhǎo bú dào", "好朋友们": "hǎo péng you men", "哈哈笑": "hā hā xiào", "帮你": "bāng nǐ", "帮我": "bāng wǒ", "小熊猫": "xiǎo xióng māo", "学校": "xué xiào", "老师": "lǎo shī",
      "弟弟": "dì di", "老虎": "lǎo hǔ", "别着急": "bié zháo jí", "着急": "zháo jí", "不是": "bú shì", "绿色的": "lǜ sè de", "真的": "zhēn de", "小故事": "xiǎo gù shi", "几只": "jǐ zhī", "两只": "liǎng zhī", "三岁": "sān suì", "本": "běn", "看见": "kàn jiàn", "衣服": "yī fu", "几年级": "jǐ nián jí", "没有": "méi yǒu", "再": "zài", "在哪儿": "zài nǎr", "上课": "shàng kè", "很多": "hěn duō", "下边": "xià bian", "饺子": "jiǎo zi", "比一比": "bǐ yi bǐ", "看谁": "kàn shéi", "能": "néng", "自己": "zì jǐ", "穿": "chuān", "长": "cháng", "鼻子": "bí zi", "吧": "ba", "那只": "nà zhī", "快乐": "kuài lè", "说的话": "shuō de huà", "好笑": "hǎo xiào", "小老虎": "xiǎo lǎo hǔ", "看什么": "kàn shén me", "这里": "zhè lǐ", "不想": "bù xiǎng", "香蕉": "xiāng jiāo", "这是": "zhè shì", "你丢的": "nǐ diū de",
      "看一看": "kàn yi kàn", "听一听": "tīng yi tīng", "足球": "zú qiú", "帽子": "mào zi", "鞋": "xié", "儿歌": "ér gē", "在": "zài", "口": "kǒu", "不哭": "bù kū", "椅子": "yǐ zi",
    },

    cast: {
      jiejie: { zh: "姐姐", vi: "chị gái", image: face("yct-jiejie"), voice: "zh-CN-XiaoxiaoNeural" },
      didi: { zh: "弟弟", vi: "em trai", image: face("yct-didi"), voice: "zh-CN-YunxiaNeural" },
      panda: { zh: "熊猫", vi: "gấu trúc", image: face("yct-panda"), voice: "zh-CN-YunxiaNeural" },
      tiger: { zh: "老虎", vi: "hổ", image: img("face-tiger"), voice: "zh-CN-YunxiNeural" },
    },

    lessons: [
      {
        id: "1", time: "读一读 1", zh: "你怎么哭了", tone: "nǐ zěn me kū le", title: "Sao em lại khóc?", say: "你怎么哭了？",
        place: "Trong phòng đồ chơi, em trai ngồi giữa đống gấu bông, nước mắt lã chã. Thiếu mất ai rồi?", image: img("scene-1"), book: "Sách trang 43 và 44", map: "我的东西丢了。",
        dialogue: [["jiejie", "你怎么哭了？", "Sao em lại khóc?"], ["didi", "我的东西丢了。", "Em mất đồ rồi."], ["jiejie", "什么东西丢了？", "Mất cái gì thế?"], ["didi", "我的熊猫丢了。", "Gấu trúc của em mất rồi."]],
        words: [
          W("哭", "kū", "động từ", "khóc", "to cry", "khốc", "w-ku", "你怎么哭了？", "Sao cậu lại khóc?", "Nhìn chữ 哭: hai con mắt 口口, và một giọt nước mắt nhỏ bên dưới."),
          W("东西", "dōng xi", "danh từ", "đồ vật, thứ", "thing", "đông tây", "w-dongxi", "我去买东西。", "Tớ đi mua đồ.", "东 là đông, 西 là tây. Ghép lại thành “đồ vật”, và 西 đọc nhẹ."),
          W("丢", "diū", "động từ", "mất, làm mất", "to lose", "đâu", "w-diu", "我的书丢了。", "Sách của tớ mất rồi.", "丢 thường đi với 了: 丢了."),
          W("熊猫", "xióng māo", "danh từ", "gấu trúc", "panda", "hùng miêu", "g-panda", "我的熊猫丢了。", "Gấu trúc của tớ mất rồi.", "Từ ôn lại. 熊 là gấu, 猫 là mèo: con gấu có mặt giống mèo."),
        ],
        grammar: [
          { title: "Hỏi thăm: 你怎么…了？", formula: ["你", "怎么", "哭", "了？"], image: img("scene-1"),
            vi: "Thấy bạn khác mọi ngày, hỏi “sao lại… thế?”: 怎么 đứng trước việc đã xảy ra.",
            arrows: [to("你哭了。", "你怎么哭了？", "Thêm 怎么: sao lại khóc?"), to("你怎么哭了？", "你怎么笑了？", "Đổi việc: sao lại cười?"), fix("怎么你哭了吗？", "你怎么哭了？", "Có 怎么 rồi thì không dùng 吗.")],
            ex: [["你怎么来了？", "Sao cậu lại đến đây?"]], build: [["你", "cậu"], ["怎么", "sao lại"], ["哭", "khóc"], ["了？", "rồi, thế"]], buildVi: "Sao cậu lại khóc thế?" },
          { title: "Mất đồ rồi: 我的…丢了", formula: ["我的", "熊猫", "丢了"], image: img("w-diu"),
            vi: "Nói đồ của ai trước, rồi 丢了. Tiếng Trung không nói “tôi bị mất”.",
            arrows: [to("我的熊猫丢了。", "什么东西丢了？", "Hỏi mất gì: thay món đồ bằng 什么东西."), to("我的熊猫丢了。", "我的书丢了。", "Đổi món đồ."), fix("我丢了的熊猫。", "我的熊猫丢了。", "Món đồ đứng trước, 丢了 đứng cuối.")],
            ex: [["弟弟的铅笔丢了。", "Bút chì của em trai mất rồi."]] },
        ],
        chain: { frame: "我的___丢了。", vi: "Đổi món đồ, làm mặt mếu và nói cả câu.", title: "Hu hu, mất rồi!", items: [["熊猫", "Gấu trúc của tớ mất rồi.", img("g-panda")], ["铅笔", "Bút chì của tớ mất rồi.", img("g-pencil")], ["帽子", "Mũ của tớ mất rồi.", img("g-hat")], ["足球", "Bóng đá của tớ mất rồi.", img("g-ball")]] },
        strokes: ["哭", "东"],
      },
      {
        id: "2", time: "读一读 2", zh: "找到了，笑一笑", tone: "zhǎo dào le, xiào yi xiào", title: "Tìm thấy rồi, cười lên nào!", say: "找到了，笑一笑吧！",
        place: "Chị cầm đèn pin, em bò dưới gầm giường. Khoan đã, có hai cái tai đen thò ra sau rèm kìa!", image: img("scene-2"), book: "Sách trang 43 và 44", map: "我们一起找一找。",
        dialogue: [["jiejie", "别哭，我们一起找一找。", "Đừng khóc, mình cùng tìm xem nào."], ["didi", "看，我的熊猫在那儿！", "Nhìn kìa, gấu trúc của em ở đằng kia!"], ["jiejie", "太好了！找到了，笑一笑吧！", "Tuyệt quá! Tìm thấy rồi, cười lên nào!"]],
        words: [
          W("笑", "xiào", "động từ", "cười", "to laugh; to smile", "tiếu", "w-xiao", "笑一笑！", "Cười lên nào!", "Trên đầu chữ 笑 là hai cây trúc 竹 cong cong như hai con mắt đang cười."),
          W("到", "dào", "bổ ngữ", "được, thấy (đã xong)", "(done, reached)", "đáo", "w-dao", "找到了！", "Tìm thấy rồi!", "看 là nhìn, 看到 là nhìn thấy. 找 là tìm, 找到 là tìm thấy."),
        ],
        grammar: [
          { title: "Làm một chút: 找一找, 笑一笑", formula: ["找", "一", "找"], join: "", image: img("scene-2"),
            vi: "Nói việc làm hai lần, nhét 一 vào giữa: làm một chút, thử một cái. Nghe rất nhẹ nhàng.",
            arrows: [to("我们找。", "我们找一找。", "Tìm thử xem nào."), to("笑。", "笑一笑！", "Cười một cái nào!"), to("看一看。", "看看。", "Bỏ 一 đi cũng được: 看看, 找找.")],
            ex: [["听一听，看一看。", "Nghe thử, nhìn thử xem."]], build: [["我们", "mình"], ["一起", "cùng nhau"], ["找一找", "tìm thử xem"], ["吧。", "đi"]], buildVi: "Mình cùng tìm thử xem nào." },
          { title: "Tìm thấy hay chưa: 找到了, 没找到", formula: ["我", "找到", "了！"], image: img("w-dao"),
            vi: "到 đứng ngay sau 找 hoặc 看: việc đã có kết quả. Chưa thấy thì nói 没找到. Tìm mãi không ra thì nói 找不到.",
            arrows: [to("我找了。", "我找到了！", "Thêm 到: tìm thấy rồi!"), to("我找到了。", "我没找到。", "Chưa thấy: 没 ở trước, bỏ 了."), fix("我找了到。", "我找到了。", "到 dính liền sau 找.")],
            ex: [["我看到你的熊猫了。", "Tớ nhìn thấy gấu trúc của cậu rồi."]] },
        ],
        pairTitle: "Một bạn mếu, một bạn dỗ",
        pair: [["你怎么哭了？什么东西丢了？", "Sao cậu khóc? Mất cái gì thế?"], ["我的书包丢了。", "Cặp sách của tớ mất rồi."], ["别哭，我们一起找一找。", "Đừng khóc, mình cùng tìm xem nào."], ["看，在那儿！找到了！", "Nhìn kìa, ở đằng kia! Tìm thấy rồi!"]],
        strokes: ["笑", "到"],
      },
      {
        id: "3", time: "玩一玩", zh: "哭和笑", tone: "kū hé xiào", title: "Tìm đồ thất lạc", say: "别哭了，笑一笑。",
        place: "Góc “Đồ thất lạc” của trường chất đầy hộp. Bốn bạn đang xếp hàng, bạn nào cũng mếu máo.", image: img("scene-3"), book: "Sách trang 45", map: "东西丢了找不到。",
        words: [], grammar: [],
        match: { vi: "Nối hai câu đi với nhau", pairs: [{ l: "别哭了。", r: "笑一笑。", say: "别哭了，笑一笑。", vi: "Đừng khóc nữa, cười lên nào." }, { l: "什么东西丢了？", r: "我的熊猫丢了。", say: "什么东西丢了？我的熊猫丢了。", vi: "Mất cái gì thế? Gấu trúc của tớ mất rồi." }, { l: "我们找一找。", r: "我找到了！", say: "我们找一找。我找到了！", vi: "Mình tìm xem nào. Tớ tìm thấy rồi!" }] },
        game: { zh: "找到了！", vi: "Góc đồ thất lạc", lead: "Nghe xem bạn nhỏ mất gì, rồi mở từng chiếc hộp trên kệ. Mở đúng hộp, cả lớp hô thật to: 找到了！", cls: "on-pale" },
        chant: { zh: "小熊猫", vi: "Bài vè gấu trúc nhỏ", how: "Hai câu đầu nhảy tại chỗ. Tới 咦？ thì tròn mắt. Ba câu cuối dỗ bạn bên cạnh rồi cùng cười thật to.",
          lines: [
            { zh: "小熊猫，去学校，高高兴兴跑又跳，", vi: "Gấu trúc nhỏ đi đến trường, vui vẻ vừa chạy vừa nhảy,", image: img("r-1") }, { zh: "见到老师问您好，坐下拿出小书包。", vi: "gặp cô giáo thì chào cô, ngồi xuống lấy cặp nhỏ ra.", image: img("r-2") },
            { zh: "咦？", vi: "Ơ?", image: img("r-3") }, { zh: "书和铅笔都丢了，东西丢了找不到。", vi: "Sách và bút chì mất rồi, tìm hoài mà chẳng thấy đâu.", image: img("r-3") },
            { zh: "别哭别哭你别哭，我们帮你找一找。", vi: "Đừng khóc, đừng khóc, bạn ơi, chúng tớ giúp bạn đi tìm.", image: img("r-4") }, { zh: "找到了，找到了，好朋友们哈哈笑。", vi: "Thấy rồi, tìm thấy rồi nè, bạn bè cùng cười ha ha.", image: img("r-5") },
          ] },
        strokes: ["西", "丢"],
      },
      {
        id: "4", time: "小故事", zh: "弟弟丢了", tone: "dì di diū le", title: "Truyện: Mất em rồi!", say: "熊猫，你怎么哭了？",
        place: "Gấu trúc ngồi khóc bên bờ suối: em trai đi đâu mất rồi! Hổ liền đi tìm giúp.", image: img("st-3"), book: "Sách trang 46", map: "我的弟弟找到了！",
        words: [], grammar: [], strokes: ["弟", "找"],
        story: { zh: "弟弟丢了", vi: "Mất em rồi!", after: "Đố bạn: vì sao em gấu trúc lại màu xanh? Nhìn kỹ hình 3 và hình 4 nhé.",
          panels: [
            { image: img("st-1"), lines: [["tiger", "熊猫，你怎么哭了？", "Gấu trúc, sao cậu lại khóc?"], ["panda", "我弟弟丢了。", "Em trai tớ đi lạc rồi."]] },
            { image: img("st-2"), lines: [["tiger", "别着急，我帮你找一找。", "Đừng lo, tớ giúp cậu tìm."]] },
            { image: img("st-3"), lines: [["tiger", "那不是你弟弟吗？", "Kia chẳng phải em cậu sao?"], ["panda", "不是，我弟弟不是绿色的。", "Không phải, em tớ không phải màu xanh."]] },
            { image: img("st-4"), lines: [["panda", "真的是弟弟！我的弟弟找到了！", "Đúng là em rồi! Tìm thấy em trai tớ rồi!"]] },
          ] },
      },
      {
        id: "5", time: "练一练", zh: "对不对", tone: "duì bu duì", title: "Làm bài kiểm tra trong sách", say: "那儿有几只熊猫？",
        place: "Gấu trúc bông ngồi trên bàn xem hai chị em làm bài. Không ai khóc nữa!", image: img("scene-5"), book: "Sách trang 47", map: "看这里，笑一笑。",
        words: [], grammar: [], strokes: [],
        listen: { how: "reply", items: [
          { talk: [["w", "你怎么哭了？", "Sao con lại khóc?"]], o: ["我的熊猫丢了。", "他笑了。", "找到了。"], a: "我的熊猫丢了。", vi: "Gấu trúc của con mất rồi.", why: "Hỏi vì sao khóc: vì mất gấu trúc." },
          { talk: [["m", "那儿有几只熊猫？", "Đằng kia có mấy con gấu trúc?"]], o: ["两只", "三岁", "9本"], a: "两只", vi: "Hai con", why: "几只 hỏi số con vật. 岁 là tuổi, 本 là quyển." },
          { talk: [["b", "你看见我的衣服了吗？", "Cậu có thấy áo của tớ không?"]], o: ["几年级？", "没有，你再找一找。", "我们一起去。"], a: "没有，你再找一找。", vi: "Không, cậu tìm lại xem.", why: "Không thấy thì bảo bạn tìm thêm." },
          { talk: [["w", "你的东西在哪儿？", "Đồ của con ở đâu?"]], o: ["上课", "很多", "下边"], a: "下边", vi: "Ở bên dưới", why: "在哪儿 hỏi chỗ: 下边." },
        ] },
        read: { how: "sent", items: [
          { image: img("t-5"), o: ["他们都笑了。", "你爱吃饺子吗？", "我们比一比，看谁能自己穿。"], a: "他们都笑了。", vi: "Các bạn ấy đều cười.", why: "Hai bạn học sinh đang cười tươi." },
          { image: img("t-6"), o: ["熊猫在那儿。", "我的鼻子很长。", "这是你丢的那只狗吧？"], a: "这是你丢的那只狗吧？", vi: "Đây là con chó cháu bị lạc phải không?", why: "Chú trao lại chú chó cho bạn nhỏ." },
          { image: img("t-7"), o: ["她很快乐。", "他说的话真好笑。", "你怎么哭了？"], a: "你怎么哭了？", vi: "Sao cháu lại khóc?", why: "Bạn gái đang khóc." },
          { image: img("t-8"), o: ["那只小老虎在看什么呢？", "看这里，笑一笑。", "不，我不想吃香蕉。"], a: "看这里，笑一笑。", vi: "Nhìn vào đây, cười lên nào.", why: "Bạn nhỏ cầm máy ảnh chụp hình." },
        ] },
        tricky: [["k", "kū", "Bật hơi thật mạnh: “khu”, không đọc “cu”.", "哭"], ["x", "xiào", "Hơi nhẹ qua kẽ răng, môi đã cười sẵn rồi!", "笑"], ["diū", "diū le", "Đọc liền “tiêu” với âm “i-ou”, giọng cao đều.", "丢了"], ["xi", "dōng xi", "西 trong 东西 đọc nhẹ và ngắn.", "东西"]],
      },
    ],

    walk: {
      intro: "Sáu mặt mếu đang chờ em dỗ. Mỗi câu đúng, một mặt mếu hóa mặt cười.", got: "Đúng rồi, bạn này cười rồi!",
      stops: [
        { time: "Phòng đồ chơi", vi: "Thấy em ngồi khóc. Hỏi thế nào?", a: "你怎么哭了？", o: ["你怎么笑了？", "你哭怎么吗？"] },
        { time: "Đống gấu bông", vi: "Em nói bị mất đồ. Hỏi xem mất cái gì.", a: "什么东西丢了？", o: ["什么东西好吃？", "谁的东西很大？"] },
        { time: "Gầm giường", vi: "Rủ em cùng tìm thử xem.", a: "别哭，我们一起找一找。", o: ["别找，我们一起哭一哭。", "我们一起丢了。"] },
        { time: "Sau tấm rèm", vi: "Thấy hai cái tai đen! Reo lên thế nào?", a: "看，在那儿！找到了！", o: ["看，在那儿！丢了！", "找不到了！"] },
        { time: "Trước gương", vi: "Bảo em cười một cái.", a: "笑一笑吧！", o: ["哭一哭吧！", "跑一跑吧！"] },
        { time: "Lớp học", vi: "Bạn cùng bàn mất bút chì. Bạn ấy nói gì?", a: "我的铅笔丢了。", o: ["我丢了的铅笔。", "我的铅笔笑了。"] },
      ],
      all: "Sáu mặt cười toe toét, không ai khóc nhè nữa!", some: "Dỗ được {n} bạn. Làm lại một vòng cho cả sáu cùng cười nhé.",
    },
    cando: [["Hỏi bạn sao lại khóc.", "你怎么哭了？"], ["Nói mình mất đồ.", "我的东西丢了。"], ["Rủ bạn cùng tìm.", "别哭，我们一起找一找。"], ["Reo lên khi tìm thấy.", "太好了！找到了！"], ["Bảo bạn cười lên.", "笑一笑！"]],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Bạn đang khóc. Hỏi thăm thế nào?", a: "你怎么哭了？", o: ["你怎么高了？", "你几年级？"] },
      { id: "q2", l: 1, mode: "listen", say: "我的熊猫丢了。", q: "Nghe. Bạn ấy mất gì?", a: "gấu trúc bông", o: ["cặp sách", "bút chì"] },
      { id: "q3", l: 1, mode: "order", q: "Đồ của tớ mất rồi.", a: ["我的", "东西", "丢", "了。"] },
      { id: "q4", l: 1, mode: "tone", say: "东西", q: "Nghe và chọn pinyin đúng.", a: "dōngxi", o: ["dǒngxi", "dòngxi"] },
      { id: "q5", l: 1, mode: "mc", q: "Hỏi xem bạn mất cái gì.", a: "什么东西丢了？", o: ["丢了什么东西吗你？", "东西是谁？"] },
      { id: "q6", l: 1, mode: "tf", q: "Trong chữ 哭 có hai chữ 口, giống hai con mắt.", a: "Đúng", why: "Hai 口 là mắt, dấu chấm là giọt nước mắt." },
      { id: "q7", l: 2, mode: "mc", q: "Tìm thấy rồi! Tiếng Trung reo thế nào?", a: "找到了！", o: ["找了到！", "丢到了！"] },
      { id: "q8", l: 2, mode: "listen", say: "别哭，我们一起找一找。", q: "Nghe. Chị nói gì với em?", a: "Đừng khóc, mình cùng tìm.", o: ["Đừng tìm nữa, về nhà thôi.", "Em cười lên nào."] },
      { id: "q9", l: 2, mode: "order", q: "Nhìn kìa, gấu trúc của em ở đằng kia!", a: ["看，", "我的熊猫", "在", "那儿！"] },
      { id: "q10", l: 2, mode: "tone", say: "笑", q: "Nghe và chọn pinyin đúng.", a: "xiào", o: ["xiǎo", "xiāo"], why: "xiǎo là 小 (nhỏ), còn xiào là 笑 (cười)." },
      { id: "q11", l: 2, mode: "mc", q: "“Nhìn thấy” là từ nào?", a: "看到", o: ["看一看", "找到"] },
      { id: "q12", l: 2, mode: "tf", q: "找一找 nghĩa là “tìm thử xem”.", a: "Đúng", why: "Động từ nói hai lần là làm một chút." },
      { id: "q13", l: 3, mode: "mc", q: "Trái nghĩa của 哭 là gì?", a: "笑", o: ["丢", "找"] },
      { id: "q14", l: 3, mode: "mc", q: "Trái nghĩa của 东西丢了 là gì?", a: "东西找到了", o: ["东西很大", "东西哭了"] },
      { id: "q15", l: 3, mode: "listen", say: "书和铅笔都丢了。", q: "Nghe bài vè. Gấu trúc nhỏ mất gì?", a: "sách và bút chì", o: ["cặp và mũ", "bóng và giày"] },
      { id: "q16", l: 3, mode: "order", q: "Chúng tớ giúp bạn tìm xem nào.", a: ["我们", "帮你", "找一找。"] },
      { id: "q17", l: 4, mode: "mc", q: "Vì sao gấu trúc khóc?", a: "弟弟丢了。", o: ["熊猫饿了。", "老虎哭了。"] },
      { id: "q18", l: 4, mode: "listen", say: "不是，我弟弟不是绿色的。", q: "Nghe. Gấu trúc bảo em mình không phải màu gì?", a: "màu xanh lá", o: ["màu đỏ", "màu đen"] },
      { id: "q19", l: 4, mode: "tf", q: "Con vật màu xanh trong truyện chính là em trai gấu trúc.", a: "Đúng", why: "Em dính đầy lá cây, nước rửa sạch thì nhận ra ngay." },
      { id: "q20", l: 4, mode: "mc", q: "Bạn đang cuống lên. Dỗ bạn thế nào?", a: "别着急，我帮你。", o: ["别帮我，我着急。", "你怎么笑了？"] },
      { id: "q21", l: 5, mode: "listen", say: "你看见我的衣服了吗？", q: "Nghe. Bạn ấy đang tìm gì?", a: "áo", o: ["giày", "sách"] },
      { id: "q22", l: 5, mode: "mc", q: "那儿有几只熊猫？", a: "两只。", o: ["两岁。", "两本。"] },
      { id: "q23", l: 5, mode: "mc", q: "Cầm máy ảnh chụp cho bạn. Nói gì?", a: "看这里，笑一笑。", o: ["看那里，哭一哭。", "你怎么哭了？"] },
      { id: "q24", l: 5, mode: "tone", say: "丢了", q: "Nghe và chọn pinyin đúng.", a: "diūle", o: ["diǔle", "diùle"] },
    ],
    /* lost and found: the thing, its Vietnamese name, its picture */
    lost: [["熊猫", "gấu trúc bông", "g-panda"], ["铅笔", "bút chì", "g-pencil"], ["帽子", "mũ", "g-hat"], ["足球", "bóng đá", "g-ball"], ["书包", "cặp sách", "g-bag"], ["鞋", "giày", "g-shoes"]],
    extraSay: ["熊猫", "铅笔", "帽子", "足球", "书包", "鞋"].map((x) => `我的${x}丢了。`).concat("找到了！", "不是。", "别哭了。", "大和小。"),
  };
})();
