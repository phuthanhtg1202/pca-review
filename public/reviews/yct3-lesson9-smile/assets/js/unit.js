/* YCT 3 (YCT标准教程 3), Lesson 9: 笑一笑！ All content of the review page and the presentation. Source: book pages 43–47,
   text translations p66, test scripts p69 and answers p70 at the back of the book. For children of about 6 to 10. The unit's own games: play.js.
   From the book: the five words, both texts, Let's match, the antonyms game, the chant, the mini story, the test and its answers.
   Written for this page: the Vietnamese, the extra words 找不到 and 着急 (taken from the chant and the story), the room to search,
   the extra opposite pairs (冷/热, 高/矮), the practice questions, the day walk and the answers to Let's match (the book prints none). */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct3-lesson9-smile", course: "YCT 3", lesson: "Bài 9", kit: "yct", digits: true,
      title: "笑一笑！", titlePy: "Xiào yi xiào!", titleVi: "Cười lên nào!", hero: "笑一笑！", heroPy: "xiào yi xiào",
      line: "Gấu trúc bông trốn đâu mất rồi! Chạm từng chỗ trong phòng để tìm. Tìm thấy thì bạn nhỏ cười ngay.",
      about: "Hỏi 你怎么哭了, hỏi mất gì với 什么东西丢了, nói đã tìm thấy với 找到了 và dỗ bạn 别哭，笑一笑. Trang làm theo căn phòng đồ chơi bừa bộn: chạm từng chỗ để tìm đồ bị mất, trò tìm từ ngược nghĩa 哭—笑, bài vè gấu trúc nhỏ đi học và truyện 弟弟丢了.",
      theme: "#be185d", navLabel: "Hộp đồ chơi", startLabel: "Vào phòng tìm đồ", home: "../../index.html",
    },
    design: { concept: "a messy toy room where a lost toy panda hides, raspberry walls and sunshine yellow", navigation: "toy blocks, one for each part", signature: "tap places in the room to look for what is lost; when it is found, the crying face turns into a smile", fonts: ["Grandstander", "LXGW WenKai GB", "Andika"], palette: ["#be185d", "#5c0a2e", "#fff1f6", "#ffd23f", "#5ab4e0"] },
    hero: { image: img("hero"), focus: "50% 40%" },
    /* the room to search: places (word, Vietnamese, x %, y % on p-room) and the things that get lost */
    room: {
      spots: [["床上", "trên giường", 72, 47], ["床下边", "dưới gầm giường", 70, 84], ["桌子上", "trên bàn", 20, 44], ["椅子下边", "dưới ghế", 33, 85], ["书包里", "trong cặp sách", 50, 76], ["门后边", "sau cánh cửa", 91, 38]],
      lost: [["熊猫", "gấu trúc bông", "p-panda"], ["书", "quyển sách", "p-book"], ["铅笔", "bút chì", "p-pencil"], ["鞋", "chiếc giày", "p-shoe"]],
    },
    /* opposites: the book's three (哭—笑, 大—小, 东西丢了—东西找到了) and two of ours */
    opposites: [["哭", "khóc", "笑", "cười"], ["大", "to", "小", "nhỏ"], ["东西丢了", "mất đồ", "东西找到了", "tìm thấy đồ"], ["冷", "lạnh", "热", "nóng"], ["高", "cao", "矮", "thấp"]],
    lexicon: {
      /* earlier lessons */ "东": "dōng", "大家": "dà jiā", "同学": "tóng xué", "再见": "zài jiàn", "王": "Wáng", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "同": "tóng", "见": "jiàn", "什么": "shén me", "天": "tiān", "是": "shì", "很": "hěn", "一": "yī", "几": "jǐ", "妈妈": "mā ma", "的": "de", "这": "zhè", "哪": "nǎ", "吗": "ma", "太": "tài", "有": "yǒu", "没": "méi", "多": "duō", "两": "liǎng", "三": "sān", "喜欢": "xǐ huan", "真": "zhēn", "去": "qù", "哪儿": "nǎ r", "买": "mǎi", "明": "míng", "看": "kàn", "课": "kè", "在": "zài", "那": "nà", "玩": "wán", "边": "biān", "售货员": "shòu huò yuán", "女": "nǚ", "男": "nán", "衣": "yī", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "和": "hé", "爸爸": "bà ba", "几岁": "jǐ suì", "岁": "suì", "饭": "fàn", "坐": "zuò", "里": "li", "后": "hòu", "上": "shàng", "吃饭": "chī fàn", "医生": "yī shēng", "桌": "zhuō", "读": "dú", "唱": "chàng", "友": "yǒu", "朋": "péng", "后边": "hòu bian", "医": "yī", "说": "shuō", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "下": "xià", "了": "le", "雪": "xuě", "高兴": "gāo xìng", "月": "yuè", "服务员": "fú wù yuán", "年": "nián", "话": "huà", "她们": "tā men", "同学们": "tóng xué men", "哥哥": "gē ge", "妹妹": "mèi mei", "只": "zhī", "猫": "māo", "小猫": "xiǎo māo", "小狗": "xiǎo gǒu", "教": "jiào", "起": "qǐ", "拿": "ná", "快": "kuài", "爸": "bà", "比": "bǐ", "笔": "bǐ", "词": "cí", "色": "sè", "爷爷": "yé ye", "服": "fú", "鱼": "yú", "着": "zhe", "很快": "hěn kuài", "儿": "ér", "出": "chū", "绿": "lǜ", "乐": "lè", "孩": "hái", "包": "bāo", "几年": "jǐ nián", "张": "zhāng", "不到": "bú dào", "真好": "zhēn hǎo", "子": "zi", "级": "jí", "什": "shén", "么": "me", "你的": "nǐ de", "你看": "nǐ kàn", "校": "xiào", "姐": "jiě", "兴": "xìng", "到了": "dào le", "练": "liàn", "不在": "bú zài", "自": "zì", "急": "jí", "准": "zhǔn", "星": "xīng", "喜": "xǐ", "欢": "huān", "的话": "de huà", "想吃": "xiǎng chī", "服务": "fú wù", "员": "yuán", "熊": "xióng", "爱吃": "ài chī", "程": "chéng", "买东西": "mǎi dōng xi", "香": "xiāng", "货": "huò", "售": "shòu", "象": "xiàng", "鼻": "bí", "强": "qiáng", "公": "gōng", "虎": "hǔ", "练一练": "liàn yi liàn", "标准": "biāo zhǔn", "连": "lián", "芳": "fāng", "很大": "hěn dà", "蕉": "jiāo", "丽": "lì", "妹": "mèi", "唱一唱": "chàng yi chàng", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "伟强": "Wěi qiáng", "伟": "wěi", "乌": "wū", "龟": "guī", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "弟": "dì", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "鸭": "yā", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "连一连": "lián yi lián", "怎": "zěn", "骆驼": "luò tuo", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "好了": "hǎo le", "铅": "qiān", "找东西": "zhǎo dōng xi", "丑": "chǒu", "西": "xī", "买什么": "mǎi shén me",
      "哭": "kū", "笑": "xiào", "东西": "dōng xi", "丢": "diū", "到": "dào", "丢了": "diū le", "找": "zhǎo", "找到": "zhǎo dào", "找到了": "zhǎo dào le", "找一找": "zhǎo yi zhǎo", "笑一笑": "xiào yi xiào", "哭一哭": "kū yi kū", "吃一吃": "chī yi chī", "比一比": "bǐ yi bǐ", "看到": "kàn dào", "看见": "kàn jiàn", "见到": "jiàn dào", "找不到": "zhǎo bu dào",
      "别": "bié", "别哭": "bié kū", "别哭了": "bié kū le", "别笑了": "bié xiào le", "着急": "zháo jí", "别着急": "bié zháo jí", "帮": "bāng", "一起": "yì qǐ", "那儿": "nà r", "这儿": "zhè r", "在这儿": "zài zhè r", "在那儿": "zài nà r", "不在这儿": "bú zài zhè r", "这里": "zhè lǐ", "太好了": "tài hǎo le", "吧": "ba", "怎么": "zěn me", "哭了": "kū le", "笑了": "xiào le",
      "什么东西": "shén me dōng xi", "熊猫": "xióng māo", "小熊猫": "xiǎo xióng māo", "我的": "wǒ de", "学校": "xué xiào", "高高兴兴": "gāo gāo xìng xìng", "跑": "pǎo", "又": "yòu", "跳": "tiào", "老师": "lǎo shī", "问": "wèn", "您好": "nín hǎo", "坐下": "zuò xià", "拿出": "ná chū", "书包": "shū bāo", "小书包": "xiǎo shū bāo", "书包里": "shū bāo lǐ", "咦": "yí", "书": "shū", "铅笔": "qiān bǐ", "都": "dōu", "朋友们": "péng you men", "好朋友": "hǎo péng you", "哈哈": "hā hā", "哈哈笑": "hā hā xiào",
      "老虎": "lǎo hǔ", "小老虎": "xiǎo lǎo hǔ", "弟弟": "dì di", "不是": "bú shì", "那不是": "nà bú shì", "绿色": "lǜ sè", "绿色的": "lǜ sè de", "真的": "zhēn de", "反义词": "fǎn yì cí", "衣服": "yī fu", "鞋": "xié",
      "床": "chuáng", "床上": "chuáng shang", "床下边": "chuáng xià bian", "桌子": "zhuō zi", "桌子上": "zhuō zi shang", "椅子": "yǐ zi", "椅子下边": "yǐ zi xià bian", "门": "mén", "门后边": "mén hòu bian", "下边": "xià bian", "上课": "shàng kè",
      "两只": "liǎng zhī", "几只": "jǐ zhī", "那只": "nà zhī", "三岁": "sān suì", "本": "běn", "几年级": "jǐ nián jí", "年级": "nián jí", "没有": "méi yǒu", "再": "zài", "很多": "hěn duō", "他们": "tā men", "她": "tā", "爱": "ài", "饺子": "jiǎo zi", "谁": "shéi", "能": "néng", "自己": "zì jǐ", "穿": "chuān", "鼻子": "bí zi", "很长": "hěn cháng", "长": "cháng", "狗": "gǒu", "丢的": "diū de", "快乐": "kuài lè", "说的话": "shuō de huà", "好笑": "hǎo xiào", "看什么": "kàn shén me", "呢": "ne", "不想": "bù xiǎng", "想": "xiǎng", "香蕉": "xiāng jiāo",
      "冷": "lěng", "热": "rè", "高": "gāo", "矮": "ǎi", "大": "dà", "小": "xiǎo", "饿": "è", "想吃饭": "xiǎng chī fàn", "去哪儿": "qù nǎ r",
    },
    cast: { ...{
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
    }, laohu: { zh: "老虎", vi: "Hổ", voice: "zh-CN-YunjianNeural" }, xiongmao: { zh: "熊猫", vi: "Gấu trúc", voice: "zh-CN-XiaoyiNeural" } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "我的熊猫丢了", tone: "wǒ de xióng māo diū le", title: "Sao bạn khóc thế?", say: "你怎么哭了？", place: "Tinh Tinh ngồi trên giường khóc to. Nguyệt Nguyệt chạy vào hỏi.", image: img("scene-1"), book: "Sách trang 43 và 44",
        dialogue: [["yueyue", "你怎么哭了？", "Sao bạn khóc thế?"], ["xingxing", "我的东西丢了。", "Tớ bị mất đồ rồi."], ["yueyue", "什么东西丢了？", "Mất cái gì thế?"], ["xingxing", "我的熊猫丢了。", "Gấu trúc bông của tớ mất rồi."]],
        words: [
          w("哭", "kū", "động từ", "khóc", "to cry", "khốc", "w-ku", [["别哭", "đừng khóc"], ["你怎么哭了？", "Sao bạn khóc thế?"]]),
          w("东西", "dōngxi", "danh từ", "đồ, đồ vật", "thing", "đông tây", "w-dongxi", [["买东西", "mua đồ"], ["找东西", "tìm đồ"]], "Tiếng 西 đọc nhẹ."),
          w("丢", "diū", "động từ", "làm mất, bị mất", "to lose", "đu", "w-diu", [["东西丢了", "mất đồ rồi"]]),
        ],
        grammar: [
          { title: "Mất gì rồi?", formula: ["我的", "熊猫", "丢", "了"], image: img("w-diu"), vi: "Đồ bị mất đứng trước, 丢了 đứng sau. Hỏi mất gì thì thay đồ đó bằng 什么东西.",
            arrows: [{ from: "我的东西丢了。", to: "什么东西丢了？", why: "Hỏi mất gì thì dùng 什么东西." }, { from: "你哭了。", to: "你怎么哭了？", why: "Hỏi vì sao thì thêm 怎么." }, { from: "我的熊猫丢。", to: "我的熊猫丢了。", why: "Mất rồi thì nhớ thêm 了.", fix: true }],
            ex: [["我的熊猫丢了。", "Gấu trúc bông của tớ mất rồi."]], build: [["我的", "của tớ"], ["熊猫", "gấu trúc"], ["丢", "mất"], ["了。", "rồi"]], buildVi: "Gấu trúc của tớ mất rồi." },
        ],
        strokes: ["哭", "丢"],
      },
      {
        id: "2", time: "读一读 2", zh: "找到了", tone: "zhǎo dào le", title: "Cùng tìm nào!", say: "笑一笑吧！", place: "Hai bạn bò khắp phòng để tìm. Ơ, cái gì đen trắng dưới gầm giường kia?", image: img("scene-2"), book: "Sách trang 44",
        dialogue: [["yueyue", "别哭，我们一起找一找。", "Đừng khóc, chúng mình cùng tìm nhé."], ["xingxing", "看，我的熊猫在那儿！", "Nhìn kìa, gấu trúc của tớ ở đằng kia!"], ["yueyue", "太好了！找到了，笑一笑吧！", "Tuyệt quá! Tìm thấy rồi, cười lên nào!"]],
        words: [
          w("笑", "xiào", "động từ", "cười", "to smile, to laugh", "tiếu", "w-xiao", [["笑一笑", "cười lên nào"], ["哈哈笑", "cười ha ha"]]),
          w("到", "dào", "trợ từ", "thấy, được (đã có kết quả)", "(after a verb) result", "đáo", "w-dao", [["找到", "tìm thấy"], ["看到", "nhìn thấy"]], "Đứng sau động từ: việc đã có kết quả."),
          w("别", "bié", "phó từ", "đừng", "don't", "biệt", "w-bie", [["别哭", "đừng khóc"]], "Đã học ở bài 8, ôn lại."),
        ],
        grammar: [
          { title: "找到了: tìm thấy rồi", formula: ["找", "到", "了"], image: img("w-dao"), vi: "找 là đi tìm, chưa chắc đã thấy. 找到 là tìm thấy rồi: 到 đứng sau động từ để nói việc đã có kết quả.",
            arrows: [{ from: "我们找一找。", to: "找到了！", why: "找 là đang tìm, 找到 là thấy rồi." }, { from: "你看。", to: "我看到了！", why: "看 là nhìn, 看到 là nhìn thấy." }, { from: "你哭。", to: "别哭！", why: "Khuyên bạn đừng làm gì thì đặt 别 phía trước." }],
            ex: [["太好了！找到了，笑一笑吧！", "Tuyệt quá! Tìm thấy rồi, cười lên nào!"]], build: [["我", "tớ"], ["找到", "tìm thấy"], ["我的熊猫", "gấu trúc của tớ"], ["了。", "rồi"]], buildVi: "Tớ tìm thấy gấu trúc của tớ rồi." },
        ],
        strokes: ["笑", "到"],
      },
      {
        id: "3", time: "玩一玩", zh: "反义词", tone: "fǎn yì cí", title: "Nối câu và từ ngược nghĩa", say: "别哭了，笑一笑。", place: "Khóc thì ngược lại là cười. Mất đồ thì ngược lại là tìm thấy. Ai nhanh tay nhất?", image: img("scene-3"), book: "Sách trang 43 và 45", words: [], grammar: [], strokes: ["东"],
        match: { zh: "连一连", vi: "Nối câu với câu", note: "Đọc câu bên trái, tìm câu đi tiếp hợp nhất.", bank: [["A", null, "我的熊猫丢了。", "Gấu trúc của tớ mất rồi."], ["B", null, "笑一笑。", "Cười lên nào."], ["C", null, "我找到了！", "Tớ tìm thấy rồi!"]],
          items: [{ kind: "pick", lines: [["", "别哭了。"]], a: "B", vi: "Đừng khóc nữa.", why: "Đừng khóc nữa, cười lên nào." }, { kind: "pick", lines: [["", "什么东西丢了？"]], a: "A", vi: "Mất cái gì thế?", why: "Hỏi mất gì thì trả lời đồ bị mất." }, { kind: "pick", lines: [["", "我们找一找。"]], a: "C", vi: "Chúng mình tìm thử đi.", why: "Tìm một lúc thì tìm thấy." }] },
        game: { zh: "反义词", vi: "Trò chơi từ ngược nghĩa", image: img("game-opposite"), how: ["Mỗi bạn cầm vài tấm thẻ từ.", "Cô giáo nói to một từ, ví dụ: 哭.", "Bạn nào cầm từ ngược nghĩa thì giơ thẻ lên và nói to: 笑!", "Giơ đúng và nhanh nhất thì được một ngôi sao."], say: [["哭，笑。", "Khóc, cười."], ["大，小。", "To, nhỏ."], ["东西丢了，东西找到了。", "Mất đồ, tìm thấy đồ."]] },
      },
      {
        id: "4", time: "唱一唱", zh: "小熊猫", tone: "xiǎo xióng māo", title: "Bài vè gấu trúc nhỏ và truyện em trai bị lạc", say: "找到了，找到了！", place: "Gấu trúc nhỏ đến lớp thì mất sách và bút chì. Các bạn ơi, giúp tìm với!", image: img("scene-4"), book: "Sách trang 45 và 46", grammar: [], strokes: ["找"],
        words: [w("找不到", "zhǎo bu dào", "cụm từ", "tìm không thấy", "can't find", "trảo bất đáo", "w-zhaobudao", [["东西丢了找不到", "đồ mất rồi tìm không thấy"]], "Tiếng 不 đọc nhẹ."), w("着急", "zháojí", "tính từ", "sốt ruột, lo lắng", "worried", "trước cấp", "w-zhaoji", [["别着急", "đừng lo"]])],
        song: { zh: "小熊猫", vi: "Bài vè: Gấu trúc nhỏ", image: img("song-panda"), act: "Đọc vè và làm động tác theo từng câu.", note: "Đọc chậm trước, rồi nhanh dần. Câu 咦？ thì nghiêng đầu thật ngạc nhiên.",
          lines: [["小熊猫，去学校，高高兴兴跑又跳，", "Gấu trúc nhỏ đi đến trường, vui vui vẻ vẻ vừa chạy vừa nhảy,", "Chạy tại chỗ rồi nhảy lên"], ["见到老师问您好，坐下拿出小书包。", "gặp cô giáo thì chào ạ, ngồi xuống lấy cặp sách nhỏ ra.", "Cúi chào rồi ngồi xuống"], ["咦？", "Ơ?", "Nghiêng đầu ngạc nhiên"], ["书和铅笔都丢了，东西丢了找不到。", "Sách và bút chì đều mất rồi, đồ mất rồi tìm không thấy.", "Giả vờ khóc"], ["别哭别哭你别哭，我们帮你找一找。", "Đừng khóc, đừng khóc, bạn đừng khóc, chúng tớ giúp bạn tìm nhé.", "Vỗ vai bạn bên cạnh"], ["找到了，找到了，好朋友们哈哈笑。", "Tìm thấy rồi, tìm thấy rồi, các bạn tốt cười ha ha.", "Giơ tay cười thật to"]] },
        story: { zh: "弟弟丢了", vi: "Em trai bị lạc", note: "Đọc truyện rồi đóng vai: một bạn làm hổ, một bạn làm gấu trúc.", ask: "Vì sao lúc đầu em gấu trúc lại có màu xanh lá? Kể lại bằng tiếng Việt, rồi nói câu 我的弟弟找到了！",
          pics: [{ image: img("story-1"), vi: "Hổ thấy gấu trúc đang khóc", lines: [["laohu", "熊猫，你怎么哭了？", "Gấu trúc ơi, sao bạn khóc thế?"], ["xiongmao", "我弟弟丢了。", "Em trai tớ bị lạc rồi."]] }, { image: img("story-2"), vi: "Hổ rủ gấu trúc đi tìm", lines: [["laohu", "别着急，我帮你找一找。", "Đừng lo, tớ giúp bạn tìm nhé."]] }, { image: img("story-3"), vi: "Một chú gấu trúc xanh lá trong rừng trúc", lines: [["laohu", "那不是你弟弟吗？", "Kia chẳng phải em trai bạn sao?"], ["xiongmao", "不是，我弟弟不是绿色的。", "Không phải, em tớ đâu có màu xanh lá."]] }, { image: img("story-4"), vi: "Trời mưa, lá trôi đi hết", lines: [["xiongmao", "真的是弟弟！我的弟弟找到了！", "Đúng là em trai thật! Tìm thấy em tớ rồi!"]] }] },
      },
      {
        id: "5", time: "练一练", zh: "你的东西在哪儿", tone: "nǐ de dōng xi zài nǎr", title: "Làm bài trong sách", say: "你的东西在哪儿？", place: "Tìm thấy đồ rồi. Bây giờ ngồi vào bàn làm bài kiểm tra trong sách.", image: img("scene-5"), book: "Sách trang 47", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe câu hỏi rồi chọn câu trả lời. Câu 5 đến 8: nhìn hình, chọn câu hợp với hình.",
          items: [
            { kind: "abc", lines: [["", "你怎么哭了？"]], opts: ["我的熊猫丢了。", "他笑了。", "找到了。"], a: "A", vi: "Sao bạn khóc thế?", why: "我的熊猫丢了: gấu trúc của tớ mất rồi." }, { kind: "abc", lines: [["", "那儿有几只熊猫？"]], opts: ["两只", "三岁", "9本"], a: "A", vi: "Ở đó có mấy con gấu trúc?", why: "两只: hai con." }, { kind: "abc", lines: [["", "你看见我的衣服了吗？"]], opts: ["几年级？", "没有，你再找一找。", "我们一起去。"], a: "B", vi: "Bạn có thấy quần áo của tớ không?", why: "没有，你再找一找: không thấy, bạn tìm lại xem." }, { kind: "abc", lines: [["", "你的东西在哪儿？"]], opts: ["上课", "很多", "下边"], a: "C", vi: "Đồ của bạn ở đâu?", why: "下边: ở bên dưới." },
            { kind: "abc", read: true, lines: [], image: img("test-5"), opts: ["他们都笑了。", "你爱吃饺子吗？", "我们比一比，看谁能自己穿。"], a: "A", vi: "Họ đều cười rồi.", why: "Hai bạn trong hình đang cười." }, { kind: "abc", read: true, lines: [], image: img("test-6"), opts: ["熊猫在那儿。", "我的鼻子很长。", "这是你丢的那只狗吧？"], a: "C", vi: "Đây là con chó bạn bị lạc phải không?", why: "Chú đưa chú chó con cho bạn nhỏ." }, { kind: "abc", read: true, lines: [], image: img("test-7"), opts: ["她很快乐。", "他说的话真好笑。", "你怎么哭了？"], a: "C", vi: "Sao bạn khóc thế?", why: "Bạn gái đang dụi mắt khóc." }, { kind: "abc", read: true, lines: [], image: img("test-8"), opts: ["那只小老虎在看什么呢？", "看这里，笑一笑。", "不，我不想吃香蕉。"], a: "B", vi: "Nhìn vào đây, cười lên nào.", why: "Bạn gái đang cầm máy ảnh chụp hình." },
          ] },
        tricky: [["x", "xiào", "Lưỡi chạm răng dưới, đọc “xi-eo” liền nhau, giọng rơi.", "笑"], ["k", "kū", "Bật hơi mạnh, tròn môi, giọng cao và bằng.", "哭"], ["d", "diū", "Đọc “đi-u” liền nhau, giọng cao và bằng.", "丢"], ["zh", "zhǎo", "Uốn lưỡi, không bật hơi, giọng xuống rồi lên.", "找"]],
      },
    ],
    walk: { intro: "Sáu góc phòng, sáu món đồ bị mất. Nói đúng câu thì tìm thấy một món.", got: "Tìm thấy rồi!", all: "Tìm đủ cả sáu món rồi, cười lên nào!", some: "Bạn tìm thấy {n} món. Đi thêm một vòng nữa nhé.",
      stops: [
        { time: "1", vi: "Bạn đang khóc. Hỏi xem vì sao.", a: "你怎么哭了？", o: ["你几岁了？", "你去哪儿？"] }, { time: "2", vi: "Bạn bị mất đồ. Hỏi mất cái gì.", a: "什么东西丢了？", o: ["你买什么东西？", "东西在这儿。"] }, { time: "3", vi: "Gấu trúc bông của bạn mất rồi.", a: "我的熊猫丢了。", o: ["我的熊猫在这儿。", "我喜欢熊猫。"] },
        { time: "4", vi: "Rủ bạn cùng đi tìm.", a: "我们一起找一找。", o: ["我们一起吃饭。", "你自己找。"] }, { time: "5", vi: "Thấy rồi! Chỉ cho bạn xem.", a: "看，我的熊猫在那儿！", o: ["我的熊猫丢了。", "熊猫在学校。"] }, { time: "6", vi: "Tìm thấy rồi. Bảo bạn cười lên.", a: "找到了，笑一笑吧！", o: ["别笑了！", "你怎么哭了？"] },
      ] },
    cando: [["Hỏi vì sao bạn khóc", "你怎么哭了？"], ["Hỏi mất gì", "什么东西丢了？"], ["Nói đồ bị mất", "我的熊猫丢了。"], ["Rủ cùng tìm", "我们一起找一找。"], ["Nói đã tìm thấy", "找到了！"]],
    questions: [
      mc("1", "Vì sao bạn trai khóc?", "我的熊猫丢了", ["他想吃饭", "他的书包丢了"], "我的熊猫丢了。"), mc("1", "Hỏi “mất cái gì thế?”", "什么东西丢了？", ["你怎么哭了？", "你的东西在哪儿？"]), or("1", "Xếp câu: Gấu trúc của tớ mất rồi.", ["我的", "熊猫", "丢", "了。"]), li("1", "哭", "哭", ["笑", "丢"]), tn("1", "丢", "diū", ["diú", "diù"]),
      mc("2", "Bạn gái bảo bạn trai làm gì?", "笑一笑", ["哭一哭", "吃一吃"], "太好了！找到了，笑一笑吧！"), mc("2", "Tìm thấy rồi: 找___了！", "到", ["东西", "哭"]), or("2", "Xếp câu: Đừng khóc, chúng mình cùng tìm.", ["别哭，", "我们", "一起", "找一找。"]), li("2", "笑一笑", "笑一笑", ["找一找", "比一比"]), tn("2", "笑", "xiào", ["xiāo", "xiǎo"]),
      mc("3", "Ngược nghĩa với 哭 là gì?", "笑", ["丢", "大"]), mc("3", "Ngược nghĩa với 东西丢了 là gì?", "东西找到了", ["东西很多", "东西在那儿"]), mc("3", "我们找一找。 Câu đi tiếp hợp nhất là gì?", "我找到了！", ["我的熊猫丢了。", "笑一笑。"]), tf("3", "Ngược nghĩa với 大 là 小.", "Đúng", "大: to. 小: nhỏ."), li("3", "找到了", "找到了", ["丢了", "哭了"]),
      mc("4", "Trong bài vè, gấu trúc nhỏ mất gì?", "书和铅笔", ["小书包", "老师"], "书和铅笔都丢了。"), mc("4", "Vì sao gấu trúc nói 不是?", "弟弟不是绿色的", ["弟弟很大", "弟弟在学校"], "我弟弟不是绿色的。"), tf("4", "Hổ giúp gấu trúc tìm em trai.", "Đúng", "别着急，我帮你找一找。"), li("4", "着急", "着急", ["找到", "老师"]), tn("4", "找", "zhǎo", ["zhāo", "zhào"]),
      mc("5", "你怎么哭了？", "我的熊猫丢了。", ["他笑了。", "找到了。"]), mc("5", "你的东西在哪儿？", "下边", ["上课", "很多"]), li("5", "看这里，笑一笑。", "看这里，笑一笑。", ["他们都笑了。", "你怎么哭了？"]), tf("5", "“他们都笑了” là họ đều khóc.", "Sai", "笑: cười. 哭: khóc."),
    ],
    extraSay: ["什么东西丢了？", "不在这儿。", "太好了！找到了，笑一笑吧！", ...["熊猫", "书", "铅笔", "鞋"].flatMap((x) => [`我的${x}丢了。`, `看，我的${x}在那儿！`]), ...["床上", "床下边", "桌子上", "椅子下边", "书包里", "门后边"].map((x) => `在${x}吗？`), "哭", "笑", "大", "小", "东西丢了", "东西找到了", "冷", "热", "高", "矮"],
  };
})();
