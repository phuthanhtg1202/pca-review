/* YCT 2 (YCT标准教程 2), Lesson 10: 你怎么了？ All content of the review page and the presentation. Source: book pages 48–52,
   test scripts and answers at the back of the book. For children of about 6 to 10. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct2-lesson10-doctor", course: "YCT 2", lesson: "Bài 10", kit: "yct", digits: true,
      title: "你怎么了？", titlePy: "Nǐ zěnme le?", titleVi: "Bạn bị sao thế?", hero: "你怎么了？", heroPy: "nǐ zěn me le",
      line: "Gấu bông bị đau! Chạm chỗ đau, dán băng cá nhân là hết.",
      about: "Hỏi 你怎么了, nói chỗ đau với 疼, nói điều đã thay đổi với 不……了. Trang làm theo phòng khám gấu bông: chạm tay, chân, tai để dán băng, thanh trượt trước và sau của sâu thành bướm, bốn tấm tranh nối câu và truyện 好朋友.",
      theme: "#0f766e", navLabel: "Băng cá nhân", startLabel: "Vào phòng khám", home: "../../index.html",
    },
    design: { concept: "a clinic for a teddy bear, with a butterfly garden behind it", navigation: "a row of sticking plasters", signature: "tap where the teddy hurts, stick on a plaster, and it does not hurt any more", fonts: ["Signika", "LXGW WenKai GB", "Andika"], palette: ["#0f766e", "#0b3b3a", "#e6f7f3", "#ff9db0", "#f6c453"] },
    hero: { image: img("hero"), focus: "50% 40%" },
    ache: [["手", "tay", 21, 56], ["脚", "chân", 34, 88], ["头", "đầu", 48, 13], ["耳朵", "tai", 74, 14], ["鼻子", "mũi", 50, 35], ["肚子", "bụng", 52, 62]],
    before: [["以前是毛毛虫，现在是小蝴蝶了。", "Trước là sâu, giờ là bướm nhỏ rồi.", "b-worm", "b-butterfly"], ["以前很小，现在很大了。", "Trước rất nhỏ, giờ rất to rồi.", "b-puppy", "b-bigdog"], ["以前头发短，现在头发长了。", "Trước tóc ngắn, giờ tóc dài rồi.", "b-short", "b-long"], ["以前不会写字，现在会了。", "Trước không biết viết chữ, giờ biết rồi.", "b-scribble", "b-write"]],
    lexicon: {
      /* earlier lessons */ "怎": "zěn", "你好": "nǐ hǎo", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "谢": "xiè", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "天": "tiān", "是": "shì", "很": "hěn", "一": "yī", "几": "jǐ", "请": "qǐng", "妈妈": "mā ma", "的": "de", "哪": "nǎ", "她": "tā", "吗": "ma", "想": "xiǎng", "有": "yǒu", "没": "méi", "多": "duō", "今天": "jīn tiān", "今": "jīn", "会": "huì", "去": "qù", "买": "mǎi", "手": "shǒu", "明": "míng", "看": "kàn", "在": "zài", "电": "diàn", "前": "qián", "售货员": "shòu huò yuán", "怎么样": "zěn me yàng", "毛": "máo", "好吃": "hǎo chī", "中": "zhōng", "朋友": "péng you", "他": "tā", "还": "hái", "和": "hé", "爸爸": "bà ba", "几岁": "jǐ suì", "岁": "suì", "饭": "fàn", "里": "li", "吃饭": "chī fàn", "读": "dú", "电视": "diàn shì", "看电视": "kàn diàn shì", "友": "yǒu", "朋": "péng", "医": "yī", "弟弟": "dì di", "说": "shuō", "要": "yào", "小朋友": "xiǎo péng yǒu", "觉": "jiào", "床": "chuáng", "院": "yuàn", "了": "le", "回": "huí", "喝": "hē", "可": "kě", "以": "yǐ", "月": "yuè", "服务员": "fú wù yuán", "茶": "chá", "天中": "Tiān zhōng", "写": "xiě", "说话": "shuō huà", "话": "huà", "字": "zì", "她们": "tā men", "同学们": "tóng xué men", "飞": "fēi", "认识": "rèn shi", "哥哥": "gē ge", "妹妹": "mèi mei", "说一说": "shuō yi shuō", "事": "shì", "小猫": "xiǎo māo", "小狗": "xiǎo gǒu", "是谁": "shì shéi", "教": "jiào", "起": "qǐ", "样": "yàng", "得": "de", "比": "bǐ", "鱼": "yú", "头疼": "tóu téng", "儿": "ér", "多了": "duō le", "漂": "piào", "长": "cháng", "发": "fā", "米": "mǐ", "子": "zi", "什": "shén", "么": "me", "我的": "wǒ de", "你的": "nǐ de", "校": "xiào", "姐": "jiě", "认": "rèn", "识": "shi", "练": "liàn", "好多": "hǎo duō", "故事": "gù shi", "讲": "jiǎng", "准": "zhǔn", "星": "xīng", "现": "xiàn", "关": "guān", "亮": "liàng", "变": "biàn", "奶": "nǎi", "想吃": "xiǎng chī", "视": "shì", "吃了": "chī le", "喝了": "hē le", "关系": "guān xì", "朵": "duo", "耳": "ěr", "不吃": "bù chī", "熊猫": "xióng māo", "熊": "xióng", "喝茶": "hē chá", "牛": "niú", "程": "chéng", "去哪儿": "qù nǎr", "鼻": "bí", "变了": "biàn le", "练一练": "liàn yi liàn", "标准": "biāo zhǔn", "不好": "bù hǎo", "连": "lián", "很大": "hěn dà", "你好吗": "nǐ hǎo ma", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "你姐姐": "nǐ jiě jie", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "连一连": "lián yi lián", "骆驼": "luò tuo", "长了": "cháng le", "大了": "dà le", "很小": "hěn xiǎo", "以前很小": "yǐ qián hěn xiǎo", "去了": "qù le", "没吃": "méi chī", "看医生": "kàn yī shēng",
      "脚": "jiǎo", "医院": "yī yuàn", "医生": "yī shēng", "怎么了": "zěn me le", "怎么样了": "zěn me yàng le", "怎么": "zěn me", "疼": "téng", "不疼": "bù téng", "不疼了": "bù téng le", "现在": "xiàn zài", "起床": "qǐ chuáng", "不去": "bú qù", "学校": "xué xiào", "可以": "kě yǐ", "家里": "jiā li", "没有": "méi yǒu", "牛奶": "niú nǎi", "不吃了": "bù chī le", "不喝了": "bù hē le", "明天": "míng tiān", "以前": "yǐ qián", "毛毛虫": "máo mao chóng", "小蝴蝶": "xiǎo hú dié", "蝴蝶": "hú dié", "会飞": "huì fēi", "漂亮": "piào liang", "还是": "hái shi", "好朋友": "hǎo péng you", "你们": "nǐ men", "我们": "wǒ men", "不认识": "bú rèn shi", "姐姐": "jiě jie", "好多了": "hǎo duō le", "耳朵": "ěr duo", "鼻子": "bí zi", "肚子": "dù zi", "头": "tóu", "头发": "tóu fa", "短": "duǎn", "没关系": "méi guān xi", "觉得": "jué de", "不好吃": "bù hǎo chī", "请喝茶": "qǐng hē chá", "中午": "zhōng wǔ", "米饭": "mǐ fàn", "明明": "Míng ming", "不会": "bú huì", "写字": "xiě zì", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "哪儿": "nǎ r", "看看": "kàn kan", "我看看": "wǒ kàn kan", "哪儿疼": "nǎ r téng", "以前和现在": "yǐ qián hé xiàn zài", "谁": "shéi", "回家": "huí jiā", "好了": "hǎo le", "没事": "méi shì", "哪儿变了": "nǎ r biàn le", "不去了": "bú qù le", "谢谢": "xiè xie",
    },
    cast: { ...{
      mama: { zh: "妈妈", vi: "Mẹ", image: "../_cast/assets/img/face-yct-mama.webp", voice: "zh-CN-XiaoxiaoNeural" },
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
    }, die: { zh: "蝴蝶", vi: "Bướm", voice: "zh-CN-XiaoyiNeural" }, feng: { zh: "蜜蜂", vi: "Ong", voice: "zh-CN-YunxiaNeural" }, yi: { zh: "蚂蚁", vi: "Kiến", voice: "zh-CN-YunxiNeural" }, yisheng: { zh: "医生", vi: "Bác sĩ", voice: "zh-CN-XiaoxiaoNeural" } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "我脚疼", tone: "wǒ jiǎo téng", title: "Dậy đi con, trễ học rồi!", say: "你怎么了？", place: "Sáng thứ Hai, Minh Minh trùm chăn không chịu dậy. Bạn ấy bị sao vậy?", image: img("scene-1"), book: "Sách trang 48 và 49",
        dialogue: [["mama", "明明，起床！", "Minh Minh, dậy đi con!"], ["mingming", "妈妈，我今天不去学校了，可以吗？", "Mẹ ơi, hôm nay con không đi học nữa, được không ạ?"], ["mama", "你怎么了？", "Con bị sao thế?"], ["mingming", "我脚疼！", "Con đau chân!"]],
        words: [
          w("怎么了", "zěnme le", "cụm từ", "bị sao thế, có chuyện gì", "what's wrong", "chẩm ma liễu", "w-zenmele", [["手怎么了？", "Tay bị sao thế?"]], "Tiếng 么 và 了 đọc nhẹ."),
          w("疼", "téng", "tính từ", "đau", "to hurt", "đông", "w-teng", [["很疼", "rất đau"], ["不疼", "không đau"]]),
          w("脚", "jiǎo", "danh từ", "bàn chân", "foot", "cước", "w-jiao", [["我脚疼。", "Tớ đau chân."]]),
        ],
        grammar: [
          { title: "Đau ở đâu?", formula: ["我", "脚", "疼"], image: img("w-jiao"), vi: "Tiếng Việt nói “đau chân”. Tiếng Trung nói chỗ đau trước, 疼 đứng sau.",
            arrows: [{ from: "我疼脚。", to: "我脚疼。", why: "Chỗ đau đứng trước 疼.", fix: true }, { from: "你手疼。", to: "你怎么了？", why: "Chưa biết bạn bị gì thì hỏi 怎么了." }],
            ex: [["我手很疼。", "Tớ đau tay lắm."]], build: [["我", "tớ"], ["脚", "chân"], ["很", "rất"], ["疼。", "đau"]], buildVi: "Tớ đau chân lắm." },
        ],
        strokes: ["疼", "脚"],
      },
      {
        id: "2", time: "读一读 2", zh: "现在不疼了", tone: "xiàn zài bù téng le", title: "Khỏi nhanh quá vậy?", say: "我脚不疼了！", place: "Mẹ vừa nhắc đến bệnh viện, Minh Minh bật dậy ngay.", image: img("scene-2"), book: "Sách trang 48 và 49",
        dialogue: [["mama", "我们去看医生。", "Mẹ con mình đi khám bác sĩ."], ["mingming", "妈妈，我不去医院，我去学校。", "Mẹ ơi, con không đi bệnh viện, con đi học ạ."], ["mama", "去学校？你脚不疼了？", "Đi học à? Con hết đau chân rồi à?"], ["mingming", "不疼了！", "Hết đau rồi ạ!"]],
        words: [
          w("医院", "yīyuàn", "danh từ", "bệnh viện", "hospital", "y viện", "w-yiyuan", [["去医院", "đi bệnh viện"]]),
          w("医生", "yīshēng", "danh từ", "bác sĩ", "doctor", "y sinh", "w-yisheng", [["看医生", "đi khám bác sĩ"]]),
          w("现在", "xiànzài", "danh từ", "bây giờ", "now", "hiện tại", "w-xianzai", [["现在不疼了。", "Bây giờ hết đau rồi."]]),
        ],
        grammar: [
          { title: "不……了: không … nữa", formula: ["我", "脚", "不", "疼", "了"], image: img("w-xianzai"), vi: "了 ở cuối câu cho biết có thay đổi: trước đau, bây giờ hết đau rồi.",
            arrows: [{ from: "我手疼。", to: "现在我手不疼了。", why: "Trước đau, bây giờ hết đau." }, { from: "我吃。", to: "我不吃了。", why: "No rồi, không ăn nữa." }, { from: "我今天去学校。", to: "我今天不去学校了。", why: "Đổi ý, không đi nữa." }],
            ex: [["现在我手不疼了。", "Bây giờ tay tớ hết đau rồi."]], build: [["现在", "bây giờ"], ["我脚", "chân tớ"], ["不疼", "không đau"], ["了。", "nữa"]], buildVi: "Bây giờ chân tớ không đau nữa." },
        ],
        strokes: ["医", "院"],
      },
      {
        id: "3", time: "说一说", zh: "哪儿变了", tone: "nǎ r biàn le", title: "Trước thế này, giờ thế kia", say: "我不吃了。", place: "No rồi, hết sữa rồi, khỏi rồi. Tìm câu đúng cho từng bức tranh.", image: img("scene-3"), book: "Sách trang 50", words: [], grammar: [], strokes: ["了"],
        match: { zh: "连一连", vi: "Nối tranh với câu", note: "Nhìn tranh rồi chọn câu bạn ấy đang nói.", bank: [["A", null, "家里没有牛奶了。", "Nhà hết sữa rồi."], ["B", null, "我不吃了。", "Tớ không ăn nữa."], ["C", null, "我脚不疼了。", "Chân tớ hết đau rồi."], ["D", null, "我明天不去学校了。", "Ngày mai tớ không đi học nữa."]],
          items: [{ kind: "pick", image: img("match-1"), lines: [["", "___"]], a: "B", why: "Bạn ấy no quá rồi." }, { kind: "pick", image: img("match-2"), lines: [["", "___"]], a: "D", why: "Lịch cho biết mai được nghỉ." }, { kind: "pick", image: img("match-3"), lines: [["", "___"]], a: "A", why: "Tủ lạnh không còn sữa." }, { kind: "pick", image: img("match-4"), lines: [["", "___"]], a: "C", why: "Bạn ấy lại chạy được rồi." }] },
        cards: { zh: "在医院", vi: "Ở phòng khám, rồi sao nữa?", note: "Ba bức tranh kể một câu chuyện. Tranh cuối để bạn nghĩ tiếp.",
          items: [{ image: img("card-1"), q: "Bạn nhỏ gặp bác sĩ.", lines: [["yisheng", "你怎么了？", "Cháu bị sao thế?"], ["b", "医生，我手疼。", "Bác sĩ ơi, cháu đau tay."]] }, { image: img("card-2"), q: "Bác sĩ khám cho bạn.", lines: [["yisheng", "我看看。没关系。", "Để cô xem nào. Không sao đâu."], ["b", "谢谢医生。", "Cháu cảm ơn bác sĩ."]] }, { image: img("card-3"), q: "Vài ngày sau. Chuyện gì xảy ra? Bạn kể đi!", lines: [["yisheng", "你的手怎么样了？", "Tay cháu thế nào rồi?"], ["b", "现在我手不疼了！", "Bây giờ tay cháu hết đau rồi!"]] }] },
      },
      {
        id: "4", time: "讲故事", zh: "好朋友", tone: "hǎo péng you", title: "Sâu và những người bạn", say: "你会飞了！", place: "Một cô bướm lạ bay đến. Ong và kiến không nhận ra bạn cũ.", image: img("scene-4"), book: "Sách trang 51", grammar: [], strokes: ["会", "飞"],
        words: [w("以前", "yǐqián", "danh từ", "trước đây", "before", "dĩ tiền", "w-yiqian", [["以前是毛毛虫", "trước đây là sâu"]]), w("蝴蝶", "húdié", "danh từ", "con bướm", "butterfly", "hồ điệp", "w-hudie", [["小蝴蝶", "bướm nhỏ"]]), w("飞", "fēi", "động từ", "bay", "to fly", "phi", "w-fei", [["你会飞了！", "Bạn biết bay rồi!"]])],
        story: { zh: "好朋友", vi: "Bạn tốt", note: "Ba bạn đóng ba vai: bướm, ong, kiến. Bướm nhớ vẫy cánh!", ask: "Bạn đã thay đổi thế nào? Nói một câu: 以前……，现在……了。",
          pics: [{ image: img("story-1"), vi: "Bướm bay đến chào", lines: [["die", "你们好！", "Chào các bạn!"], ["feng", "你是谁？", "Bạn là ai?"], ["yi", "我们不认识你！", "Chúng tớ không quen bạn!"]] }, { image: img("story-2"), vi: "Bướm kể chuyện ngày xưa", lines: [["die", "我以前是毛毛虫，现在是小蝴蝶了！", "Trước đây tớ là sâu, bây giờ là bướm nhỏ rồi!"]] }, { image: img("story-3"), vi: "Ong và kiến reo lên", lines: [["feng", "你会飞了！", "Bạn biết bay rồi!"], ["yi", "你比以前漂亮了！", "Bạn đẹp hơn trước rồi!"]] }, { image: img("story-4"), vi: "Ba bạn ôm nhau", lines: [["die", "以前我们是好朋友，现在还是好朋友！", "Trước đây chúng mình là bạn tốt, bây giờ vẫn là bạn tốt!"]] }] },
      },
      {
        id: "5", time: "练一练", zh: "你的脚怎么样了", tone: "nǐ de jiǎo zěn me yàng le", title: "Làm bài trong sách", say: "你的脚怎么样了？", place: "Khỏi rồi thì ngồi dậy làm bài kiểm tra trong sách thôi.", image: img("scene-5"), book: "Sách trang 52", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi chọn hình. Câu 5 đến 8: chọn từ cho chỗ trống.", bank: [["A", null, "怎么", "sao"], ["B", null, "不", "không"], ["C", null, "了", "rồi"], ["D", null, "可以", "được"]],
          items: [
            { kind: "abc", lines: [["a", "你姐姐去哪儿了？"], ["b", "她去医院了。"]], pics: [img("test-1a"), img("test-1b"), img("test-1c")], a: "C", vi: "Chị bạn đi đâu rồi? Chị ấy đi bệnh viện rồi.", why: "Hình C là phòng khám." }, { kind: "abc", lines: [["a", "你的脚怎么样了？"], ["b", "好多了，谢谢你。"]], pics: [img("test-2a"), img("test-2b"), img("test-2c")], a: "A", vi: "Chân bạn thế nào rồi? Đỡ nhiều rồi, cảm ơn bạn.", why: "Bàn chân còn quấn băng." }, { kind: "abc", lines: [["a", "医生，我的耳朵好了吗？"], ["b", "我看看。"]], pics: [img("test-3a"), img("test-3b"), img("test-3c")], a: "B", vi: "Bác sĩ ơi, tai cháu khỏi chưa? Để tôi xem.", why: "Bác sĩ đang khám tai." }, { kind: "abc", lines: [["a", "他怎么了？"], ["b", "没关系，他觉得不好吃。"]], pics: [img("test-4a"), img("test-4b"), img("test-4c")], a: "A", vi: "Bé sao thế? Không sao, bé thấy không ngon.", why: "Em bé không chịu ăn." },
            { kind: "pick", lines: [["a", "妈妈，家里没有牛奶___。"], ["b", "我明天去买。"]], a: "C", vi: "Mẹ ơi, nhà hết sữa rồi. Mai mẹ đi mua." }, { kind: "pick", lines: [["a", "请喝茶。"], ["b", "___喝了，我现在要去学校。"]], a: "B", vi: "Mời uống trà. Tôi không uống nữa, bây giờ tôi phải đến trường." }, { kind: "pick", lines: [["a", "姐姐，你的手___了？"], ["b", "没关系。"]], a: "A", vi: "Chị ơi, tay chị sao thế? Không sao." }, { kind: "pick", lines: [["a", "今天中午吃米饭，___吗？"], ["b", "可以。"]], a: "D", vi: "Trưa nay ăn cơm được không? Được." },
          ] },
        tricky: [["t", "téng", "Bật hơi mạnh, giọng đi lên.", "疼"], ["j", "jiǎo", "Đọc gần như “chẻo”, giọng xuống rồi lên.", "脚"], ["y", "yuàn", "Tròn môi, đọc “duyên” không có “d”, giọng rơi.", "院"], ["z", "zěn", "Đầu lưỡi sau răng, không uốn, giọng xuống rồi lên.", "怎"]],
      },
    ],
    walk: { intro: "Đi thăm sáu phòng trong bệnh viện gấu bông. Nói đúng câu thì bạn gấu khỏe lại.", got: "Bạn gấu khỏe rồi!", all: "Cả sáu bạn gấu đều khỏe!", some: "Có {n} bạn gấu khỏe rồi. Đi thêm một vòng nữa nhé.",
      stops: [
        { time: "1", vi: "Bạn khóc. Hỏi xem bạn bị sao.", a: "你怎么了？", o: ["你几岁了？", "你去哪儿？"] }, { time: "2", vi: "Bạn đau chân.", a: "我脚疼。", o: ["我疼脚。", "我手疼。"] }, { time: "3", vi: "Rủ bạn đi khám bác sĩ.", a: "我们去看医生。", o: ["我们去看电视。", "我不去医院。"] },
        { time: "4", vi: "Bây giờ hết đau rồi.", a: "现在不疼了。", o: ["现在很疼。", "以前不疼。"] }, { time: "5", vi: "No quá, không ăn nữa.", a: "我不吃了。", o: ["我不疼了。", "我吃了。"] }, { time: "6", vi: "Khen bạn bướm.", a: "你比以前漂亮了！", o: ["你以前很漂亮！", "我们不认识你！"] },
      ] },
    cando: [["Hỏi bạn bị sao", "你怎么了？"], ["Nói chỗ đau", "我脚疼。"], ["Nói đã hết đau", "现在不疼了。"], ["Nói không làm nữa", "我不吃了。"], ["Kể trước và nay", "现在是小蝴蝶了。"]],
    questions: [
      mc("1", "Minh Minh nói mình bị sao?", "脚疼", ["手疼", "头疼"]), mc("1", "Thấy bạn khóc, bạn hỏi gì?", "你怎么了？", ["你好吗？", "你是谁？"]), or("1", "Xếp câu: Tớ đau chân lắm.", ["我", "脚", "很", "疼。"]), li("1", "怎么了", "怎么了", ["怎么样", "什么"]), tn("1", "疼", "téng", ["tēng", "tèng"]),
      mc("2", "Vì sao Minh Minh không đi bệnh viện?", "脚不疼了", ["脚很疼", "想吃饭"]), mc("2", "现在我手不疼___。", "了", ["吗", "没"]), or("2", "Xếp câu: Bây giờ hết đau rồi.", ["现在", "不", "疼", "了。"]), li("2", "医院", "医院", ["医生", "学校"]), tn("2", "脚", "jiǎo", ["jiāo", "jiào"]),
      mc("3", "Tủ lạnh trống, nói thế nào?", "家里没有牛奶了。", ["我不吃了。", "我脚不疼了。"]), mc("3", "No rồi, nói thế nào?", "我不吃了。", ["我没吃。", "我要吃。"]), li("3", "不吃了", "不吃了", ["不去了", "不喝了"]), or("3", "Xếp câu: Mai tớ không đi học nữa.", ["我", "明天", "不去", "学校了。"]), tf("3", "“不疼了” là vẫn còn đau.", "Sai", "不疼了: hết đau rồi."),
      mc("4", "Bướm trước đây là gì?", "毛毛虫", ["蚂蚁", "蜜蜂"]), mc("4", "Bây giờ bướm biết làm gì?", "会飞了", ["会写字了", "会说话了"], "你会飞了！"), li("4", "以前", "以前", ["现在", "今天"]), tf("4", "Ba bạn vẫn là bạn tốt.", "Đúng", "现在还是好朋友！"), tn("4", "飞", "fēi", ["féi", "fèi"]),
      mc("5", "姐姐，你的手___了？", "怎么", ["可以", "不"]), mc("5", "你的脚怎么样了？", "好多了，谢谢你。", ["我去医院。", "不好吃。"]), li("5", "好多了", "好多了", ["不疼了", "好朋友"]), tf("5", "“不喝了” là không uống nữa.", "Đúng"),
    ],
    extraSay: [...["手", "脚", "头", "耳朵", "鼻子", "肚子"].flatMap((x) => [`我${x}疼。`, `${x}不疼了！`]), "以前是毛毛虫，现在是小蝴蝶了。", "以前很小，现在很大了。", "以前头发短，现在头发长了。", "以前不会写字，现在会了。"],
  };
})();
