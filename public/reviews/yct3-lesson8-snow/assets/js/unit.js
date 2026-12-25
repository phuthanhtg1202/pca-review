/* YCT 3 (YCT标准教程 3), Lesson 8: 下雪了。 All content of the review page and the presentation. Source: book pages 38–42,
   test listening scripts (p69) and answers (p70) at the back of the book. For children of about 6 to 10. The unit's own games: play.js.
   From the book: the words, both texts and their questions, Let's choose and write, the penny bank game, the chant, the mini story 北京, the test and its answers.
   Written for this page: all Vietnamese, the answers of Let's choose and write (the book gives none), the sentence cards, the snow globe, the questions and the walk. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct3-lesson8-snow", course: "YCT 3", lesson: "Bài 8", kit: "yct", digits: true,
      title: "下雪了。", titlePy: "xià xuě le", titleVi: "Tuyết rơi rồi.", hero: "下雪了！", heroPy: "xià xuě le",
      line: "Sáng nay mở cửa sổ ra, cả sân trắng xóa! Lắc quả cầu tuyết, chọn thời tiết rồi nghe nên làm gì.",
      about: "Nói khi trời đổi thời tiết với 下雪了, đoán rồi hỏi lại với 吧, khuyên bạn với 别…了, rủ và nhờ với 吧, phân biệt 出来 và 出去. Trang làm theo một ngày tuyết đầu mùa: quả cầu tuyết bốn thời tiết, trò tô heo đất trong sách, bài vè đắp người tuyết và truyện 北京.",
      theme: "#1d5fa8", navLabel: "Những chiếc găng tay của bài", startLabel: "Ra sân chơi tuyết", home: "../../index.html",
    },
    design: { concept: "the first snow day of winter: a window full of snow, a snow globe to shake, a snowman built one piece at a time", navigation: "knitted mittens hanging on a washing line, one mitten for each part", signature: "the snow globe: pick snow, rain, wind or sun, watch the globe change and hear what to say and what to do", fonts: ["Fuzzy Bubbles", "LXGW WenKai GB", "Andika"], palette: ["#1d5fa8", "#0e2a4f", "#eef5fc", "#ffc93c", "#e2483d"] },
    hero: { image: img("hero"), focus: "50% 35%" },
    lexicon: {
      /* earlier lessons */ "你们": "nǐ men", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "白": "Bái", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "我": "wǒ", "吃": "chī", "大": "dà", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "天": "tiān", "是": "shì", "很": "hěn", "一": "yī", "请": "qǐng", "妈妈": "mā ma", "人": "rén", "的": "de", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "一个": "yí gè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "真": "zhēn", "去": "qù", "手": "shǒu", "看": "kàn", "在": "zài", "作": "zuò", "售货员": "shòu huò yuán", "钱": "qián", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "爸爸": "bà ba", "没有": "méi yǒu", "呢": "ne", "做": "zuò", "坐": "zuò", "里": "li", "医生": "yī shēng", "读": "dú", "朋友们": "péng you men", "唱": "chàng", "友": "yǒu", "朋": "péng", "弟弟": "dì di", "问": "wèn", "说": "shuō", "要": "yào", "小朋友": "xiǎo péng yǒu", "不去": "bú qù", "姐姐": "jiě jie", "开": "kāi", "高": "gāo", "下": "xià", "外": "wài", "不冷": "bù lěng", "来": "lái", "回": "huí", "看看": "kàn kan", "月": "yuè", "服务员": "fú wù yuán", "给": "gěi", "太多了": "tài duō le", "话": "huà", "她们": "tā men", "同学们": "tóng xué men", "北": "běi", "京": "jīng", "谁": "shéi", "哥哥": "gē ge", "妹妹": "mèi mei", "口": "kǒu", "只": "zhī", "小猫": "xiǎo māo", "小狗": "xiǎo gǒu", "让": "ràng", "教": "jiào", "但": "dàn", "面": "miàn", "好好": "hǎo hǎo", "鱼": "yú", "步": "bù", "跑": "pǎo", "动": "dòng", "儿": "ér", "红": "hóng", "多了": "duō le", "来玩": "lái wán", "长": "cháng", "客气": "kè qi", "太多": "tài duō", "个子高": "gè zi gāo", "子": "zi", "什": "shén", "么": "me", "业": "yè", "你看": "nǐ kàn", "姐": "jiě", "练": "liàn", "准": "zhǔn", "星": "xīng", "喜": "xǐ", "欢": "huān", "选": "xuǎn", "关": "guān", "去吧": "qù ba", "不热": "bú rè", "关系": "guān xì", "熊猫": "xióng māo", "眼": "yǎn", "睛": "jīng", "帮我": "bāng wǒ", "作业了": "zuò yè le", "谁的": "shéi de", "程": "chéng", "饿了": "è le", "热了": "rè le", "拍": "pāi", "鼻": "bí", "出去玩": "chū qù wán", "练一练": "liàn yi liàn", "标准": "biāo zhǔn", "不去了": "bú qù le", "妹": "mèi", "不说": "bù shuō", "唱一唱": "chàng yi chàng", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "弟": "dì", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "骆驼": "luò tuo", "去了": "qù le", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "好了": "hǎo le", "太冷": "tài lěng", "也不热": "yě bú rè", "做什么": "zuò shén me",
      "下雪": "xià xuě", "下雪了": "xià xuě le", "下雨": "xià yǔ", "下雨了": "xià yǔ le", "外面": "wài miàn", "里面": "lǐ miàn", "出": "chū", "出去": "chū qù", "出来": "chū lái", "别": "bié", "作业": "zuò yè", "做作业": "zuò zuò yè", "听": "tīng",
      "刮风": "guā fēng", "刮风了": "guā fēng le", "雪人": "xuě rén", "雪": "xuě", "风": "fēng", "雨": "yǔ", "刮": "guā",
      "拍手": "pāi shǒu", "笑": "xiào", "堆": "duī", "堆雪人": "duī xuě rén", "个子": "gè zi", "戴": "dài", "红帽": "hóng mào", "鼻子": "bí zi", "眼睛": "yǎn jing", "开口": "kāi kǒu", "新": "xīn", "两只": "liǎng zhī",
      "跑步": "pǎo bù", "帮": "bāng", "最": "zuì", "太好了": "tài hǎo le", "还": "hái", "吧": "ba", "了": "le", "冷": "lěng", "热": "rè", "很冷": "hěn lěng", "玩": "wán", "玩儿": "wánr", "太阳": "tài yáng", "太阳出来了": "tài yáng chū lái le",
      "北京": "Běi jīng", "白老师": "Bái lǎo shī", "请问": "qǐng wèn", "饿": "è", "她饿了": "tā è le", "运动": "yùn dòng", "但是": "dàn shì", "好好好": "hǎo hǎo hǎo", "回去": "huí qù", "不想": "bù xiǎng", "不说了": "bù shuō le", "没关系": "méi guān xi", "不客气": "bú kè qi",
      "存钱罐": "cún qián guàn", "下面": "xià miàn", "下去": "xià qù", "坐下": "zuò xià", "学生": "xué sheng", "也": "yě", "不冷也不热": "bù lěng yě bú rè", "选一选": "xuǎn yi xuǎn", "说一说": "shuō yi shuō", "说话": "shuō huà",
    },
    cast: { ...{
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      jiejie: { zh: "姐姐", vi: "Chị gái", image: "../_cast/assets/img/face-yct-jiejie.webp", voice: "zh-CN-XiaoyiNeural" },
      didi: { zh: "弟弟", vi: "Em trai", image: "../_cast/assets/img/face-yct-didi.webp", voice: "zh-CN-YunxiaNeural" },
      teacher: { zh: "老师", vi: "Cô giáo", image: "../_cast/assets/img/face-yct-teacher.webp", voice: "zh-CN-XiaoxiaoNeural" },
    } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "下雪了", tone: "xià xuě le", title: "Nhìn kìa, tuyết rơi rồi!", say: "哥哥，你看，下雪了！", place: "Sáng sớm, hai anh em đứng bên cửa sổ. Ngoài sân trắng xóa tuyết.", image: img("scene-1"), book: "Sách trang 38 và 39",
        dialogue: [["yueyue", "哥哥，你看，下雪了！", "Anh ơi, anh nhìn kìa, tuyết rơi rồi!"], ["xingxing", "太好了，我最喜欢下雪了。", "Tuyệt quá, anh thích tuyết rơi nhất."], ["yueyue", "外面很冷吧？", "Ngoài trời lạnh lắm nhỉ?"], ["xingxing", "没关系，我们出去玩！", "Không sao, mình ra ngoài chơi thôi!"]],
        words: [
          w("下雪", "xiàxuě", "động từ", "tuyết rơi", "to snow", "hạ tuyết", "w-xiaxue", [["下雪了！", "Tuyết rơi rồi!"], ["我最喜欢下雪了。", "Tớ thích tuyết rơi nhất."]], "下 ở đây là “rơi xuống”: 下雪 tuyết rơi, 下雨 mưa rơi."),
          w("外面", "wàimiàn", "danh từ", "bên ngoài, ngoài trời", "outside", "ngoại diện", "w-waimian", [["在外面", "ở bên ngoài"], ["外面很冷吧？", "Ngoài trời lạnh lắm nhỉ?"]], "Ngược lại là 里面: bên trong."),
          w("出", "chū", "động từ", "ra, đi ra", "to go out, to come out", "xuất", "w-chu", [["出去", "đi ra (xa người nói)"], ["出来", "đi ra (về phía người nói)"]], "出 hay đi với 去 hoặc 来: 出去, 出来."),
        ],
        grammar: [
          { title: "下雪了！ Có 了: trời vừa đổi khác", formula: ["下雪", "了"], image: img("w-xiaxue"), vi: "Thêm 了 ở cuối câu để nói có điều mới vừa xảy ra: lúc nãy chưa có tuyết, bây giờ có rồi.",
            arrows: [{ from: "下雪。", to: "下雪了！", why: "Có 了: tuyết vừa mới rơi, có điều mới." }, { from: "了下雪！", to: "下雪了！", why: "了 đứng ở cuối.", fix: true }, { from: "下雪了！", to: "下雨了！", why: "Đổi thời tiết: mưa rồi." }],
            ex: [["下雪了！", "Tuyết rơi rồi!"], ["下雨了。", "Mưa rồi."]], build: [["外面", "bên ngoài"], ["下雪", "tuyết rơi"], ["了！", "rồi"]], buildVi: "Bên ngoài tuyết rơi rồi!" },
          { title: "…吧？ Đoán rồi hỏi lại cho chắc", formula: ["外面", "很冷", "吧？"], image: img("scene-1"), vi: "Khi mình đoán là đúng rồi, chỉ hỏi lại cho chắc, thì đặt 吧 ở cuối câu thay cho 吗.",
            arrows: [{ from: "外面很冷吗？", to: "外面很冷吧？", why: "Dùng 吧: mình đã đoán là lạnh, hỏi lại cho chắc." }, { from: "外面吧很冷？", to: "外面很冷吧？", why: "吧 đứng ở cuối câu.", fix: true }, { from: "外面很冷吧？", to: "外面很热吧？", why: "Đổi lạnh thành nóng." }],
            ex: [["外面很冷吧？", "Ngoài trời lạnh lắm nhỉ?"]], build: [["外面", "bên ngoài"], ["很冷", "rất lạnh"], ["吧？", "nhỉ"]], buildVi: "Ngoài trời lạnh lắm nhỉ?" },
        ],
        strokes: ["雪", "外"],
      },
      {
        id: "2", time: "读一读 2", zh: "别出去跑步了", tone: "bié chū qù pǎo bù le", title: "Trời mưa rồi, đừng chạy bộ nữa", say: "别出去跑步了。", place: "Ngoài cửa sổ mưa rơi lộp độp. Chị gái vẫn buộc dây giày định ra ngoài chạy bộ.", image: img("scene-2"), book: "Sách trang 38 và 39",
        dialogue: [["didi", "你听，外面下雨了，你还去跑步吗？", "Chị nghe kìa, ngoài trời mưa rồi, chị vẫn đi chạy bộ à?"], ["jiejie", "去，你呢？", "Đi chứ, còn em?"], ["didi", "别出去跑步了，帮我做作业吧！", "Chị đừng ra ngoài chạy bộ nữa, giúp em làm bài tập đi!"], ["jiejie", "再见！", "Tạm biệt!"]],
        words: [
          w("听", "tīng", "động từ", "nghe", "to listen", "thính", "w-ting", [["你听！", "Bạn nghe kìa!"], ["我不想听。", "Tớ không muốn nghe."]]),
          w("下雨", "xiàyǔ", "động từ", "mưa", "to rain", "hạ vũ", "w-xiayu", [["外面下雨了。", "Ngoài trời mưa rồi."]]),
          w("别", "bié", "phó từ", "đừng", "don't", "biệt", "w-bie", [["别吃", "đừng ăn"], ["别跑", "đừng chạy"]], "别 + việc + 了: đừng … nữa."),
          w("作业", "zuòyè", "danh từ", "bài tập về nhà", "homework", "tác nghiệp", "w-zuoye", [["做作业", "làm bài tập"], ["帮我做作业吧！", "Giúp tớ làm bài tập đi!"]], "Hai tiếng đều thanh 4: zuò yè."),
        ],
        grammar: [
          { title: "别 + việc + 了: đừng … nữa", formula: ["别", "出去跑步", "了"], image: img("scene-2"), vi: "Muốn khuyên ai thôi đừng làm một việc, đặt 别 trước việc đó và 了 ở cuối câu.",
            arrows: [{ from: "你出去跑步。", to: "别出去跑步了。", why: "Thêm 别 và 了: khuyên bạn đừng đi nữa." }, { from: "出去别跑步了。", to: "别出去跑步了。", why: "别 đứng ngay đầu, trước cả việc.", fix: true }, { from: "别出去跑步了。", to: "别说话了。", why: "Đổi việc: đừng nói chuyện nữa." }],
            ex: [["别出去跑步了。", "Đừng ra ngoài chạy bộ nữa."], ["你别说了。", "Bạn đừng nói nữa."]], build: [["别", "đừng"], ["出去", "ra ngoài"], ["跑步", "chạy bộ"], ["了。", "nữa"]], buildVi: "Đừng ra ngoài chạy bộ nữa." },
          { title: "…吧！ Rủ bạn, nhờ bạn", formula: ["帮我", "做作业", "吧！"], image: img("w-zuoye"), vi: "Đặt 吧 ở cuối câu thì lời rủ, lời nhờ nghe nhẹ nhàng, dễ thương hơn.",
            arrows: [{ from: "帮我做作业。", to: "帮我做作业吧！", why: "Thêm 吧: lời nhờ nghe nhẹ nhàng hơn." }, { from: "我们出去玩。", to: "我们出去玩吧！", why: "Thêm 吧: thành lời rủ." }, { from: "吧帮我做作业！", to: "帮我做作业吧！", why: "吧 đứng ở cuối câu.", fix: true }],
            ex: [["帮我做作业吧！", "Giúp tớ làm bài tập đi!"], ["我们出去玩吧！", "Mình ra ngoài chơi đi!"]], build: [["帮我", "giúp tớ"], ["做作业", "làm bài tập"], ["吧！", "đi"]], buildVi: "Giúp tớ làm bài tập đi!" },
        ],
        maker: { zh: "说一说", vi: "Rủ bạn hay khuyên bạn?", note: "Chọn rủ hay khuyên đừng, rồi chọn việc. Đọc to câu của mình.",
          rows: [{ vi: "Rủ hay khuyên?", opts: [["吧", "我们…吧！", "rủ làm"], ["别", "别…了。", "khuyên đừng"]] }, { vi: "Việc gì?", opts: [["出去玩", "出去玩", "ra ngoài chơi", img("w-chu")], ["出去跑步", "出去跑步", "ra ngoài chạy bộ", img("p-run")], ["堆雪人", "堆雪人", "đắp người tuyết", img("w-xueren")], ["做作业", "做作业", "làm bài tập", img("w-zuoye")]] }],
          out: ([a, b]) => { const V = { 出去玩: "ra ngoài chơi", 出去跑步: "ra ngoài chạy bộ", 堆雪人: "đắp người tuyết", 做作业: "làm bài tập" }; return a === "吧" ? [`我们${b}吧！`, `Mình ${V[b]} đi!`] : [`别${b}了。`, `Đừng ${V[b]} nữa.`]; } },
        game: { zh: "存钱罐", vi: "Trò tô heo đất trong sách", image: img("game-bank"), how: ["Cô phát cho mỗi bạn một tờ giấy có nhiều chú heo đất, mỗi chú mang một từ.", "Cô đọc một từ. Bạn nào tìm thấy chú heo có từ đó thì tô màu chú heo ấy.", "Hết giờ, bạn tô được nhiều heo đất nhất thì thắng."], say: [["下雪", "tuyết rơi"], ["外面", "bên ngoài"], ["作业", "bài tập"], ["别", "đừng"]] },
        strokes: ["别", "听"],
      },
      {
        id: "3", time: "选一选", zh: "出来，出去", tone: "chū lái chū qù", title: "Ra hay vào? Nóng hay lạnh?", say: "你出来吧！", place: "Nhìn sáu bức tranh, chọn đúng từ cho mỗi tranh, rồi nói một câu với 吧 hoặc 别.", image: img("scene-3"), book: "Sách trang 40", words: [], strokes: ["出", "面"],
        grammar: [{ title: "出来 hay 出去?", formula: ["出", "来 / 去"], image: img("m-3"), vi: "Cùng là đi ra. 出来: đi ra về phía người đang nói. 出去: đi ra xa người đang nói.",
          arrows: [{ from: "你出去吧！", to: "你出来吧！", why: "Mình ở ngoài sân gọi bạn trong nhà: bạn đi về phía mình, dùng 出来." }, { from: "我们出来玩！", to: "我们出去玩！", why: "Mình đang ở trong nhà, đi ra ngoài: dùng 出去." }, { from: "里面人太多了。", to: "里面人太多了，出来吧。", why: "Câu mẫu trong sách: gọi bạn ra phía mình." }],
          ex: [["太冷了，别去跑步了。", "Lạnh quá, đừng đi chạy bộ nữa."], ["里面人太多了，出来吧。", "Trong đó đông người quá, ra đây đi."]] }],
        match: { zh: "选一选", vi: "Chọn từ cho mỗi tranh", note: "Nhìn tranh rồi chọn số của từ đúng, giống trang 40 trong sách.", bank: [["1", null, "里面", "bên trong"], ["2", null, "冷", "lạnh"], ["3", null, "出来", "đi ra (về phía người nói)"], ["4", null, "出去", "đi ra (xa người nói)"], ["5", null, "热", "nóng"], ["6", null, "外面", "bên ngoài"]],
          items: [{ kind: "pick", image: img("m-1"), lines: [["", "___"]], a: "5", why: "Mặt trời chói chang, bạn ấy toát mồ hôi." }, { kind: "pick", image: img("m-2"), lines: [["", "___"]], a: "1", why: "Chú chó nằm trong chuồng." }, { kind: "pick", image: img("m-3"), lines: [["", "___"]], a: "3", why: "Bạn đứng ngoài cửa, bạn kia đi ra về phía bạn ấy." },
            { kind: "pick", image: img("m-4"), lines: [["", "___"]], a: "2", why: "Mũ len, khăn quàng, bạn ấy run cầm cập." }, { kind: "pick", image: img("m-5"), lines: [["", "___"]], a: "6", why: "Chú chó ngồi bên ngoài chuồng." }, { kind: "pick", image: img("m-6"), lines: [["", "___"]], a: "4", why: "Bạn ấy bị đẩy ra ngoài cửa, đi xa người đẩy." }] },
        cards: { zh: "说一说", vi: "Nói một câu với 吧 hoặc 别", note: "Nhìn tranh, nói một câu có 吧 hoặc 别. Nói xong mở ra để so.",
          items: [
            { image: img("card-1"), q: "Trời lạnh cóng mà bạn định đi chạy bộ.", lines: [["a", "太冷了，别去跑步了。", "Lạnh quá, đừng đi chạy bộ nữa."]] }, { image: img("card-2"), q: "Bạn đứng trong một căn phòng đông nghịt người.", lines: [["b", "里面人太多了，出来吧。", "Trong đó đông người quá, ra đây đi."]] },
            { image: img("card-3"), q: "Nắng gắt giữa trưa, bạn muốn ra sân.", lines: [["a", "太热了，别出去了。", "Nóng quá, đừng ra ngoài nữa."]] }, { image: img("card-4"), q: "Tuyết rơi đầy sân, bạn rủ cả nhà.", lines: [["b", "下雪了，我们出去堆雪人吧！", "Tuyết rơi rồi, mình ra ngoài đắp người tuyết đi!"]] },
          ] },
      },
      {
        id: "4", time: "唱一唱", zh: "雪人", tone: "xuě rén", title: "Bài vè người tuyết và truyện Bắc Kinh", say: "雪人雪人你别跑！", place: "Cả lớp ra sân đắp một người tuyết thật to, rồi nghe kể Bắc Kinh bốn mùa.", image: img("scene-4"), book: "Sách trang 41", grammar: [], strokes: ["雨"],
        words: [
          w("刮风", "guāfēng", "động từ", "có gió, gió thổi", "to be windy", "quát phong", "w-guafeng", [["刮风了。", "Có gió rồi."]]),
          w("雪人", "xuěrén", "danh từ", "người tuyết", "snowman", "tuyết nhân", "w-xueren", [["堆个雪人", "đắp một người tuyết"]]),
        ],
        song: { zh: "外面下雪了", vi: "Vè người tuyết", image: img("song-snowman"), act: "Câu 3 và câu 4: làm động tác đội mũ, gắn mũi, chỉ hai mắt.", note: "Đọc theo nhịp vỗ tay. Đến câu cuối, cả lớp cùng chào người tuyết.",
          lines: [["外面外面下雪了，小朋友们拍手笑。", "Ngoài trời, ngoài trời tuyết rơi rồi, các bạn nhỏ vỗ tay cười."], ["堆个雪人做朋友，看看谁的个子高。", "Đắp một người tuyết làm bạn, xem xem ai cao hơn nào."], ["雪人雪人你别跑，我来给你戴红帽，", "Người tuyết ơi đừng chạy nhé, tớ đội cho bạn mũ đỏ,", "Đội mũ"], ["再做一个长鼻子，两只眼睛真不小。", "Làm thêm một cái mũi dài, hai con mắt thật là to.", "Gắn mũi, chỉ mắt"], ["雪人雪人开口笑，新朋友们，你们好！", "Người tuyết mở miệng cười: các bạn mới ơi, xin chào!", "Cả lớp vẫy tay"]] },
        story: { zh: "北京", vi: "Bắc Kinh bốn mùa", note: "Nghe kể thời tiết Bắc Kinh trong bốn tháng. Tháng nào bạn muốn đến chơi?", ask: "Quê bạn hôm nay thời tiết thế nào? Nói một câu: 今天下雨了。 hay 今天不冷也不热。",
          pics: [
            { image: img("story-1"), vi: "Tháng 4: có gió", lines: [["", "4月的北京，刮风了。", "Bắc Kinh tháng 4, có gió rồi."]] }, { image: img("story-2"), vi: "Tháng 7: mưa", lines: [["", "7月的北京，下雨了。", "Bắc Kinh tháng 7, mưa rồi."]] },
            { image: img("story-3"), vi: "Tháng 10: không lạnh cũng không nóng", lines: [["", "10月的北京，不冷也不热。", "Bắc Kinh tháng 10, không lạnh cũng không nóng."]] }, { image: img("story-4"), vi: "Tháng 1: tuyết rơi", lines: [["", "1月的北京，下雪了。", "Bắc Kinh tháng 1, tuyết rơi rồi."]] },
          ] },
      },
      {
        id: "5", time: "练一练", zh: "你别说了", tone: "nǐ bié shuō le", title: "Làm bài trong sách", say: "你别说了，我不想听。", place: "Vào nhà sưởi ấm, rồi làm bài kiểm tra trong sách.", image: img("scene-5"), book: "Sách trang 42", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi chọn hình A, B, C hay D. Câu 5 đến 8: đọc rồi chọn từ hợp với chỗ trống.", bank: [["A", img("test-a"), null, "bạn nhỏ mặc áo mưa, cầm ô"], ["B", img("test-b"), null, "hai bạn cùng làm bài tập"], ["C", img("test-c"), null, "bạn trai bịt tai lại"], ["D", img("test-d"), null, "bạn nhỏ đi trong tuyết về nhà"]],
          items: [
            { kind: "pick", listen: true, lines: [["b", "你别说了，我不想听。"], ["a", "好好好，不说了。"]], a: "C", vi: "Bạn đừng nói nữa, tớ không muốn nghe. Được rồi, không nói nữa.", why: "不想听: không muốn nghe, nên bịt tai." }, { kind: "pick", listen: true, lines: [["a", "今天雪真大！"], ["b", "是，我们回去吧。"]], a: "D", vi: "Hôm nay tuyết to thật! Ừ, mình về thôi.", why: "Tuyết to, bạn nhỏ đi về nhà." },
            { kind: "pick", listen: true, lines: [["a", "下雨了，别在外面玩了。"], ["b", "没关系。"]], a: "A", vi: "Mưa rồi, đừng chơi ngoài trời nữa. Không sao đâu.", why: "Trời mưa, bạn ấy vẫn ở ngoài với áo mưa và ô." }, { kind: "pick", listen: true, lines: [["a", "太阳出来了，我们出去玩吧。"], ["b", "不，我要做作业。"]], a: "B", vi: "Mặt trời lên rồi, mình ra ngoài chơi đi. Không, tớ phải làm bài tập.", why: "做作业: làm bài tập." },
            { kind: "abc", read: true, lines: [["b", "外面___了，我不想去了。"], ["a", "我也不去了。"]], opts: ["说话", "出来", "下雪"], a: "C", vi: "Ngoài trời tuyết rơi rồi, tớ không muốn đi nữa. Tớ cũng không đi nữa.", why: "外面下雪了: ngoài trời tuyết rơi rồi." }, { kind: "abc", read: true, lines: [["b", "请问，白老师在吗？"], ["a", "___。"]], opts: ["不客气", "她饿了", "她出去了"], a: "C", vi: "Xin hỏi, thầy Bạch có đây không? Thầy ra ngoài rồi.", why: "她出去了: cô ấy ra ngoài rồi." },
            { kind: "abc", read: true, lines: [["b", "___下雨了，你还去跑步吗？"], ["a", "去。"]], opts: ["里面", "太阳", "外面"], a: "C", vi: "Ngoài trời mưa rồi, bạn vẫn đi chạy bộ à? Đi chứ.", why: "外面下雨了: ngoài trời mưa rồi." }, { kind: "abc", read: true, lines: [["b", "今天没有___，我们出去玩儿吧。"], ["a", "但是我有。"]], opts: ["作业", "运动", "外面"], a: "A", vi: "Hôm nay không có bài tập, mình ra ngoài chơi đi. Nhưng tớ có.", why: "没有作业: không có bài tập." },
          ] },
        tricky: [["x", "xuě", "Lưỡi chạm răng dưới, môi tròn như “xuy-ê”, giọng xuống rồi lên.", "雪"], ["ch", "chū", "Uốn lưỡi, bật hơi mạnh, đọc “chu”, giọng cao và bằng.", "出"], ["b", "bié", "Không bật hơi, đọc “biế”, giọng đi lên.", "别"], ["t", "tīng", "Bật hơi mạnh như “thing”, giọng cao và bằng.", "听"]],
      },
    ],
    walk: { intro: "Mỗi câu nói đúng là thêm một phần cho người tuyết: thân, đầu, mắt, mũi, mũ đỏ và khăn quàng.", got: "Thêm một phần cho người tuyết!", all: "Người tuyết xong rồi! Chào bạn mới nhé!", some: "Được {n} phần rồi. Đi lại một vòng để người tuyết đủ sáu phần nhé.",
      stops: [
        { time: "1", vi: "Mở cửa sổ, thấy tuyết đang rơi. Gọi anh trai.", a: "哥哥，你看，下雪了！", o: ["哥哥，你看，下雨了！", "哥哥，你听，刮风了！"] }, { time: "2", vi: "Anh trai rất thích tuyết. Anh nói gì?", a: "太好了，我最喜欢下雪了。", o: ["没关系。", "别出去了。"] }, { time: "3", vi: "Mình đoán ngoài trời lạnh, hỏi lại cho chắc.", a: "外面很冷吧？", o: ["外面很热吧？", "外面下雨吧？"] },
        { time: "4", vi: "Trời mưa mà bạn vẫn định ra ngoài chạy bộ. Khuyên bạn.", a: "别出去跑步了。", o: ["我们出去跑步吧！", "你还去跑步吗？"] }, { time: "5", vi: "Bài tập khó quá. Nhờ chị giúp.", a: "帮我做作业吧！", o: ["别做作业了。", "我没有作业。"] }, { time: "6", vi: "Bạn ở trong nhà, mình ở ngoài sân. Gọi bạn ra chơi.", a: "你出来玩吧！", o: ["你出去玩吧！", "你别出来了。"] },
      ] },
    cando: [["Nói khi trời đổi thời tiết", "下雪了！"], ["Đoán rồi hỏi lại cho chắc", "外面很冷吧？"], ["Khuyên bạn đừng làm gì nữa", "别出去跑步了。"], ["Rủ hoặc nhờ bạn", "帮我做作业吧！"], ["Gọi bạn đi ra về phía mình", "你出来吧！"]],
    questions: [
      mc("1", "Nhìn ra cửa sổ, em gái thấy gì?", "下雪了", ["下雨了", "刮风了"], "妹妹说：哥哥，你看，下雪了！"), mc("1", "哥哥想做什么？", "出去玩", ["做作业", "跑步"], "哥哥说：我们出去玩！"), li("1", "外面", "外面", ["里面", "下面"]), tn("1", "雪", "xuě", ["xuē", "xuè"]), or("1", "Xếp câu: Ngoài trời lạnh lắm nhỉ?", ["外面", "很冷", "吧？"]),
      mc("2", "Bên ngoài trời thế nào?", "下雨了", ["下雪了", "太阳出来了"], "弟弟说：你听，外面下雨了。"), mc("2", "弟弟想让姐姐做什么？", "帮他做作业", ["出去跑步", "说再见"], "弟弟说：帮我做作业吧！"), tf("2", "Cuối cùng chị gái vẫn đi chạy bộ.", "Đúng", "姐姐说：去。Rồi chị nói 再见！"), or("2", "Xếp câu: Đừng ra ngoài chạy bộ nữa.", ["别", "出去", "跑步", "了。"]), tn("2", "听", "tīng", ["tíng", "tǐng"]),
      mc("3", "Bạn nhỏ toát mồ hôi dưới nắng. Chọn từ nào?", "热", ["冷", "外面"]), mc("3", "Chú chó nằm trong chuồng. Chú ở đâu?", "里面", ["外面", "出来"]), mc("3", "Mình đứng ngoài cửa gọi bạn trong nhà. Nói gì?", "你出来吧！", ["你出去吧！", "你别出来了。"], "Bạn đi về phía mình thì dùng 出来."), li("3", "出去", "出去", ["出来", "下去"]), tf("3", "“你别说了” nghĩa là “Bạn đừng nói nữa”.", "Đúng"),
      mc("4", "Tháng 1, Bắc Kinh thế nào?", "下雪了", ["下雨了", "刮风了"], "1月的北京，下雪了。"), mc("4", "Tháng 10, Bắc Kinh thế nào?", "不冷也不热", ["很冷", "下雨了"], "10月的北京，不冷也不热。"), li("4", "雪人", "雪人", ["学生", "下雪"]), tf("4", "Trong bài vè, các bạn đội cho người tuyết một chiếc mũ xanh.", "Sai", "我来给你戴红帽：mũ đỏ."), tn("4", "风", "fēng", ["féng", "fèng"]),
      mc("5", "Bạn nói 你别说了. Bạn không muốn làm gì?", "听", ["说话", "出去"], "我不想听: tớ không muốn nghe."), mc("5", "今天没有___，我们出去玩儿吧。", "作业", ["运动", "外面"], "没有作业: không có bài tập."), li("5", "作业", "作业", ["坐下", "学生"]), tf("5", "“出去” và “出来” nghĩa giống hệt nhau.", "Sai", "出去: đi ra xa người nói. 出来: đi ra về phía người nói."),
    ],
    globe: [["p-snow", "下雪了！", "Tuyết rơi rồi!", "我们出去玩吧！", "Mình ra ngoài chơi đi!", "snow", "Tuyết"], ["p-rain", "下雨了。", "Mưa rồi.", "别出去跑步了。", "Đừng ra ngoài chạy bộ nữa.", "rain", "Mưa"], ["p-wind", "刮风了。", "Có gió rồi.", "外面很冷吧？", "Ngoài trời lạnh lắm nhỉ?", "wind", "Gió"], ["p-sun", "太阳出来了。", "Mặt trời lên rồi.", "我们出去跑步吧！", "Mình ra ngoài chạy bộ đi!", "sun", "Nắng"]],
    coins: [["下雪", "tuyết rơi"], ["下雨", "mưa"], ["刮风", "có gió"], ["听", "nghe"], ["外面", "bên ngoài"], ["出", "ra"], ["别", "đừng"], ["作业", "bài tập"]],
    extraSay: ["下雪了！", "我们出去玩吧！", "下雨了。", "别出去跑步了。", "刮风了。", "外面很冷吧？", "太阳出来了。", "我们出去跑步吧！", "下雪", "下雨", "刮风", "听", "外面", "出", "别", "作业"],
  };
})();
