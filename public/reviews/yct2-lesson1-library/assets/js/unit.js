/* YCT 2 (YCT标准教程 2), Lesson 1: 我可以坐这儿吗？ All content of the review page and the presentation. Source: book pages 3–7,
   test scripts and answers at the back of the book. For children of about 6 to 10. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct2-lesson1-library", course: "YCT 2", lesson: "Bài 1", kit: "yct", digits: true,
      title: "我可以坐这儿吗？", titlePy: "wǒ kěyǐ zuò zhèr ma", titleVi: "Tớ ngồi đây được không?", hero: "我可以坐这儿吗？", heroPy: "wǒ kě yǐ zuò zhè r ma",
      line: "Thư viện hôm nay đông quá! Muốn ngồi thì phải hỏi thật lễ phép. Chạm một chiếc ghế để hỏi thử.",
      about: "Xin phép với 可以…吗, mời với 请, nhắc nhau 请不要说话, nói cảm ơn, xin lỗi và đáp lại 不客气, 没关系. Trang làm theo một thư viện buổi tối: sáu chiếc ghế để xin ngồi, biển nhắc trong thư viện, bốn tình huống đóng vai, bài vè và truyện 灰姑娘.",
      theme: "#243b8f", navLabel: "Giá sách của bài", startLabel: "Vào thư viện", home: "../../index.html",
    },
    design: { concept: "a quiet library at dusk where the fairy tales come alive; the landing is a row of six reading chairs to ask for", navigation: "book spines standing on a shelf", signature: "the six chairs: ask 我可以坐这儿吗？ and hear yes or no", fonts: ["Paytone One", "LXGW WenKai GB", "Andika"], palette: ["#243b8f", "#111c4a", "#e9edfb", "#ffb52e", "#c23b63"] },
    hero: { image: img("hero"), focus: "50% 30%" },
    lexicon: {
      /* earlier lessons */ "你好": "nǐ hǎo", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "王": "Wáng", "李": "Lǐ", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "天": "tiān", "一": "yī", "妈妈": "mā ma", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "没": "méi", "书": "shū", "今天": "jīn tiān", "今": "jīn", "会": "huì", "去": "qù", "好的": "hǎo de", "明": "míng", "在": "zài", "学校": "xué xiào", "苹果": "píng guǒ", "女": "nǚ", "男": "nán", "水": "shuǐ", "果": "guǒ", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "爸爸": "bà ba", "做": "zuò", "后": "hòu", "医生": "yī shēng", "读": "dú", "唱": "chàng", "友": "yǒu", "朋": "péng", "医": "yī", "弟弟": "dì di", "睡觉": "shuì jiào", "睡": "shuì", "对": "duì", "说": "shuō", "要": "yào", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "觉": "jiào", "喝": "hē", "可": "kě", "以": "yǐ", "月": "yuè", "请坐": "qǐng zuò", "话": "huà", "她们": "tā men", "同学们": "tóng xué men", "谁": "shéi", "哥哥": "gē ge", "猫": "māo", "小猫": "xiǎo māo", "椅子": "yǐ zi", "狗": "gǒu", "小狗": "xiǎo gǒu", "教": "jiào", "起": "qǐ", "面": "miàn", "爸": "bà", "条": "tiáo", "鱼": "yú", "儿": "ér", "乐": "lè", "孩": "hái", "跳": "tiào", "舞": "wǔ", "长": "cháng", "张": "zhāng", "客气": "kè qi", "子": "zi", "校": "xiào", "姐": "jiě", "练": "liàn", "准": "zhǔn", "星": "xīng", "苹": "píng", "关": "guān", "去吗": "qù ma", "关系": "guān xì", "熊猫": "xióng māo", "熊": "xióng", "喝水": "hē shuǐ", "程": "chéng", "去哪儿": "qù nǎr", "象": "xiàng", "强": "qiáng", "牌": "pái", "牌子": "pái zi", "练一练": "liàn yi liàn", "标准": "biāo zhǔn", "连": "lián", "面条": "miàn tiáo", "演": "yǎn", "芳": "fāng", "丽": "lì", "不说": "bù shuō", "老师好": "lǎo shī hǎo", "唱一唱": "chàng yi chàng", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "伟强": "Wěi qiáng", "伟": "wěi", "乌": "wū", "龟": "guī", "弟": "dì", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "鸭": "yā", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi",
      "可以": "kě yǐ", "不可以": "bù kě yǐ", "坐": "zuò", "请": "qǐng", "不客气": "bú kè qi", "不要": "bú yào", "说话": "shuō huà", "对不起": "duì bu qǐ", "没关系": "méi guān xi", "这儿": "zhè r", "哪儿": "nǎ r", "灰姑娘": "huī gū niang", "跳舞": "tiào wǔ", "穿": "chuān", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "抢椅子": "qiǎng yǐ zi", "连一连": "lián yi lián", "演一演": "yǎn yi yǎn", "吃面条": "chī miàn tiáo", "谢谢": "xiè xie",
    },
    cast: { ...{
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
      teacher: { zh: "老师", vi: "Cô giáo", image: "../_cast/assets/img/face-yct-teacher.webp", voice: "zh-CN-XiaoxiaoNeural" },
    }, gu: { zh: "灰姑娘", vi: "Lọ Lem", voice: "zh-CN-XiaoyiNeural" }, hou: { zh: "后妈", vi: "mẹ kế", voice: "zh-CN-XiaoxiaoNeural" }, xian: { zh: "仙女", vi: "bà tiên", voice: "zh-CN-XiaoxiaoNeural" }, wang: { zh: "王子", vi: "hoàng tử", voice: "zh-CN-YunxiNeural" } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "我可以坐这儿吗", tone: "wǒ kě yǐ zuò zhè r ma", title: "Xin phép ngồi cạnh bạn", say: "我可以坐这儿吗？", place: "Tinh Tinh tìm được một ghế trống cạnh Nguyệt Nguyệt trong thư viện.", image: img("scene-1"), book: "Sách trang 3 và 4",
        dialogue: [["xingxing", "你好，我可以坐这儿吗？", "Chào bạn, tớ ngồi đây được không?"], ["yueyue", "可以。请坐。", "Được chứ. Mời bạn ngồi."], ["xingxing", "谢谢！", "Cảm ơn bạn!"], ["yueyue", "不客气。", "Không có gì."]],
        words: [
          w("可以", "kěyǐ", "động từ", "được, có thể", "may, can", "khả dĩ", "w-keyi", [["可以。", "Được chứ."], ["不可以。", "Không được."]], "Hai tiếng đều thanh 3 nên tiếng đầu đọc lên giọng: ké yǐ."),
          w("坐", "zuò", "động từ", "ngồi", "sit", "tọa", "w-zuo", [["坐这儿", "ngồi đây"]]),
          w("请", "qǐng", "động từ", "mời, xin mời", "please", "thỉnh", "w-qing", [["请坐。", "Mời ngồi."]], "Thêm 请 vào đầu câu là câu nói lễ phép hơn."),
          w("不客气", "bú kèqi", "câu nói", "không có gì, đừng khách sáo", "you're welcome", "bất khách khí", "w-bukeqi", [["谢谢！不客气。", "Cảm ơn! Không có gì."]], "Nói khi có người cảm ơn mình."),
        ],
        grammar: [
          { title: "我可以…吗？ Tớ … được không?", formula: ["我", "可以", "坐这儿", "吗？"], image: img("scene-1"), vi: "Muốn xin phép thì đặt 可以 sau 我 và 吗 ở cuối câu.",
            arrows: [{ from: "我坐这儿。", to: "我可以坐这儿吗？", why: "Thêm 可以 và 吗 là thành câu xin phép." }, { from: "我坐可以这儿吗？", to: "我可以坐这儿吗？", why: "可以 đứng trước động từ.", fix: true }, { from: "我可以坐这儿吗？", to: "我可以喝水吗？", why: "Đổi việc muốn làm." }],
            ex: [["可以。", "Được chứ."], ["不可以。", "Không được."]], build: [["我", "tớ"], ["可以", "được"], ["坐这儿", "ngồi đây"], ["吗？", "không"]], buildVi: "Tớ ngồi đây được không?" },
        ],
        strokes: ["坐", "可"],
      },
      {
        id: "2", time: "读一读 2", zh: "请不要说话", tone: "qǐng bú yào shuō huà", title: "Suỵt! Đừng nói chuyện", say: "请不要说话。", place: "Hai bạn trai nói chuyện to quá. Nguyệt Nguyệt nhắc nhẹ.", image: img("scene-2"), book: "Sách trang 3 và 4",
        dialogue: [["yueyue", "请不要说话。", "Xin đừng nói chuyện."], ["mingming", "好的，对不起。", "Ừ, xin lỗi bạn."], ["yueyue", "没关系。", "Không sao."]],
        words: [
          w("不要", "búyào", "phó từ", "đừng, không được", "don't", "bất yếu", "w-buyao", [["请不要说话。", "Xin đừng nói chuyện."]], "Trước 要, 不 đọc lên giọng: bú."),
          w("说话", "shuōhuà", "động từ", "nói chuyện", "talk", "thuyết thoại", "w-shuohua", [["不说话", "không nói chuyện"], ["谁在说话？", "Ai đang nói chuyện?"]]),
          w("对不起", "duìbuqǐ", "câu nói", "xin lỗi", "sorry", "đối bất khởi", "w-duibuqi", [["老师，对不起！", "Cô ơi, em xin lỗi!"]]),
          w("没关系", "méi guānxi", "câu nói", "không sao", "it's all right", "một quan hệ", "w-meiguanxi", [["对不起。没关系。", "Xin lỗi. Không sao."]], "Nói khi có người xin lỗi mình."),
        ],
        grammar: [
          { title: "请不要 + việc: xin đừng …", formula: ["请", "不要", "说话"], image: img("w-buyao"), vi: "不要 là “đừng”. Thêm 请 ở trước thì nghe nhẹ nhàng hơn.",
            arrows: [{ from: "不要说话！", to: "请不要说话。", why: "Có 请: lễ phép hơn." }, { from: "不要请说话。", to: "请不要说话。", why: "请 luôn đứng đầu.", fix: true }, { from: "请坐。", to: "请不要坐这儿。", why: "Mời ngồi, rồi xin đừng ngồi đây." }],
            ex: [["请不要说话。", "Xin đừng nói chuyện."]], build: [["请", "xin"], ["不要", "đừng"], ["说话。", "nói chuyện"]], buildVi: "Xin đừng nói chuyện." },
        ],
        maker: { zh: "做牌子", vi: "Làm biển nhắc cho thư viện", note: "Chọn được làm hay đừng làm, rồi chọn việc. Đọc to tấm biển của mình.",
          rows: [{ vi: "Biển nói gì?", opts: [["请", "请", "mời"], ["请不要", "请不要", "xin đừng"]] }, { vi: "Việc gì?", opts: [["说话", "说话", "nói chuyện", img("w-shuohua")], ["坐这儿", "坐这儿", "ngồi đây", img("w-zuo")], ["喝水", "喝水", "uống nước", img("p-water")], ["吃苹果", "吃苹果", "ăn táo", img("p-apple")], ["睡觉", "睡觉", "ngủ", img("p-sleep")]] }],
          out: ([a, b]) => [`${a}${b}。`, `${a === "请" ? "Mời" : "Xin đừng"} ${{ 说话: "nói chuyện", 坐这儿: "ngồi đây", 喝水: "uống nước", 吃苹果: "ăn táo", 睡觉: "ngủ" }[b]}.`] },
        game: { zh: "抢椅子", vi: "Trò chơi thiếu một ghế", image: img("game-chairs"), how: ["Có N bạn thì xếp N trừ 1 chiếc ghế thành vòng tròn.", "Nhạc nổi lên thì đi vòng quanh. Nhạc dừng thì ngồi xuống thật nhanh.", "Bạn không có ghế phải hỏi một bạn khác, bạn đó trả lời được hay không được."], say: [["我可以坐这儿吗？", "Tớ ngồi đây được không?"], ["可以，请坐。", "Được, mời ngồi."], ["不可以，对不起。", "Không được, xin lỗi."]] },
        strokes: ["说", "话"],
      },
      {
        id: "3", time: "演一演", zh: "谢谢，不客气", tone: "xiè xie bú kè qi", title: "Câu nói thần kỳ", say: "谢谢！", place: "Mỗi câu lễ phép có một câu đáp. Ghép cho đúng rồi cùng đóng vai.", image: img("scene-3"), book: "Sách trang 5", words: [], strokes: ["谢"],
        grammar: [{ title: "Người ta nói một câu, mình đáp một câu", formula: ["谢谢", "不客气"], join: "→", image: img("w-bukeqi"), vi: "Bốn cặp câu này đi với nhau như chìa khóa và ổ khóa.",
          arrows: [{ from: "谢谢。", to: "不客气。", why: "Được cảm ơn thì đáp: Không có gì." }, { from: "对不起。", to: "没关系。", why: "Được xin lỗi thì đáp: Không sao." }, { from: "再见。", to: "再见。", why: "Tạm biệt thì đáp tạm biệt." }], ex: [["谢谢！不客气。", "Cảm ơn! Không có gì."]] }],
        match: { note: "Đọc câu bên trái, tìm câu đáp hợp nhất.", bank: [["A", null, "没关系。", "Không sao."], ["B", null, "你好。", "Chào em."], ["C", null, "再见。", "Tạm biệt."], ["D", null, "不客气。", "Không có gì."]],
          items: [{ kind: "pick", lines: [["", "老师好。"]], a: "B", vi: "Em chào cô.", why: "Chào thì chào lại." }, { kind: "pick", lines: [["", "谢谢。"]], a: "D", vi: "Cảm ơn.", why: "Đáp lời cảm ơn." }, { kind: "pick", lines: [["", "对不起。"]], a: "A", vi: "Xin lỗi.", why: "Đáp lời xin lỗi." }, { kind: "pick", lines: [["", "再见。"]], a: "C", vi: "Tạm biệt.", why: "Tạm biệt lại." }] },
        cards: { zh: "演一演", vi: "Đóng vai theo hình", note: "Nhìn hình, hai bạn đóng vai. Nói xong hãy mở ra để so.",
          items: [
            { image: img("card-1"), q: "Buổi sáng gặp cô giáo ở cổng trường.", lines: [["a", "老师好！", "Em chào cô ạ!"], ["teacher", "你好！", "Chào em!"]] }, { image: img("card-2"), q: "Trên xe buýt, nhường ghế cho một bà cụ.", lines: [["a", "请坐。", "Mời bà ngồi."], ["teacher", "谢谢！", "Cảm ơn cháu!"], ["a", "不客气。", "Không có gì ạ."]] },
            { image: img("card-3"), q: "Quả bóng bay trúng đầu bạn.", lines: [["b", "对不起！", "Xin lỗi bạn!"], ["a", "没关系。", "Không sao đâu."]] }, { image: img("card-4"), q: "Tan học, chào nhau bên xe buýt của trường.", lines: [["a", "再见！", "Tạm biệt!"], ["b", "再见！", "Tạm biệt!"]] },
          ] },
      },
      {
        id: "4", time: "唱一唱", zh: "灰姑娘", tone: "huī gū niang", title: "Bài vè và truyện Lọ Lem", say: "我可以请你跳舞吗？", place: "Đêm xuống, một cuốn truyện mở ra và Lọ Lem bước ra ngoài.", image: img("scene-4"), book: "Sách trang 5 và 6", grammar: [], strokes: ["请"],
        words: [w("跳舞", "tiàowǔ", "động từ", "nhảy múa", "dance", "khiêu vũ", "w-tiaowu", [["我可以请你跳舞吗？", "Tôi mời em nhảy được không?"]])],
        song: { zh: "谢谢您，对不起", vi: "Vè cảm ơn và xin lỗi", image: img("song-family"), act: "Chia hai đội: một đội nói cảm ơn và xin lỗi, một đội đáp lại.", note: "Nói với bố mẹ dùng 您, nói với anh chị dùng 你. Chia hai đội, một đội nói, một đội đáp.",
          lines: [["爸爸，爸爸，谢谢您。妈妈，妈妈，谢谢您。", "Bố ơi, con cảm ơn bố. Mẹ ơi, con cảm ơn mẹ."], ["哥哥，哥哥，谢谢你。姐姐，姐姐，谢谢你。", "Anh ơi, em cảm ơn anh. Chị ơi, em cảm ơn chị."], ["不客气，不客气。", "Không có gì, không có gì.", "Đội đáp"], ["爸爸，爸爸，对不起。妈妈，妈妈，对不起。", "Bố ơi, con xin lỗi. Mẹ ơi, con xin lỗi."], ["哥哥，哥哥，对不起。姐姐，姐姐，对不起。", "Anh ơi, em xin lỗi. Chị ơi, em xin lỗi."], ["没关系，没关系。", "Không sao, không sao.", "Đội đáp"]] },
        story: { zh: "灰姑娘", vi: "Cô bé Lọ Lem", note: "Đọc truyện rồi đóng vai. Truyện dừng đúng lúc Lọ Lem chạy đi!", ask: "Bạn có biết đoạn kết không? Cùng diễn tiếp cho cả lớp xem.",
          pics: [
            { image: img("story-1"), vi: "Lọ Lem xin đi dự tiệc", lines: [["gu", "我可以去吗？", "Con đi được không ạ?"], ["hou", "不可以。", "Không được."]] }, { image: img("story-2"), vi: "Bà tiên và chiếc váy", lines: [["gu", "我可以穿吗？", "Con mặc được không ạ?"], ["xian", "可以。", "Được chứ."], ["gu", "谢谢你！", "Con cảm ơn bà!"]] },
            { image: img("story-3"), vi: "Hoàng tử mời nhảy", lines: [["wang", "我可以请你跳舞吗？", "Tôi mời em nhảy được không?"], ["gu", "好的。", "Vâng ạ."]] }, { image: img("story-4"), vi: "Lọ Lem chạy đi, rơi một chiếc giày", lines: [["wang", "你去哪儿？", "Em đi đâu thế?"]] },
          ] },
      },
      {
        id: "5", time: "练一练", zh: "你喝水吗", tone: "nǐ hē shuǐ ma", title: "Làm bài trong sách", say: "请坐。", place: "Ngồi vào bàn đọc sách và làm bài kiểm tra trong sách.", image: img("scene-5"), book: "Sách trang 7", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi nhìn hình, đúng hay sai? Câu 5 đến 8: chọn câu đáp A, B, C hay D.", bank: [["A", null, "不，谢谢。", "Không, cảm ơn."], ["B", null, "可以，请坐。", "Được, mời ngồi."], ["C", null, "不客气。", "Không có gì."], ["D", null, "好的，对不起。", "Vâng, xin lỗi."]],
          items: [
            { kind: "tf", lines: [["", "请坐。"]], image: img("test-1"), a: "Sai", vi: "Mời ngồi.", why: "Hai bạn đang giằng nhau một món đồ chơi." }, { kind: "tf", lines: [["", "谢谢妈妈。"]], image: img("test-2"), a: "Đúng", vi: "Con cảm ơn mẹ.", why: "Mẹ đang tặng quà cho con." },
            { kind: "tf", lines: [["", "请不要说话。"]], image: img("test-3"), a: "Đúng", vi: "Xin đừng nói chuyện.", why: "Cô đặt ngón tay lên môi." }, { kind: "tf", lines: [["", "今天吃面条，可以吗？"]], image: img("test-4"), a: "Sai", vi: "Hôm nay ăn mì được không?", why: "Trong hình là đang ăn táo." },
            { kind: "pick", lines: [["", "谢谢。"]], a: "C", vi: "Cảm ơn.", why: "Đáp lời cảm ơn: 不客气。" }, { kind: "pick", lines: [["", "你喝水吗？"]], a: "A", vi: "Bạn uống nước không?", why: "Không uống thì nói: 不，谢谢。" },
            { kind: "pick", lines: [["", "请不要说话。"]], a: "D", vi: "Xin đừng nói chuyện.", why: "Được nhắc thì xin lỗi." }, { kind: "pick", lines: [["", "你好，我可以坐这儿吗？"]], a: "B", vi: "Chào bạn, tớ ngồi đây được không?", why: "Cho ngồi thì nói: 可以，请坐。" },
          ] },
        tricky: [["z", "zuò", "Răng khép, bật hơi rất nhẹ như “chua” không uốn lưỡi, giọng rơi xuống.", "坐"], ["q", "qǐng", "Bật hơi mạnh, gần như “chỉnh” có luồng hơi, giọng xuống rồi lên.", "请"], ["sh", "shuō", "Uốn lưỡi, đọc “sua”, giọng cao và bằng.", "说"], ["x", "xiè", "Lưỡi chạm răng dưới, đọc “xi-ê” liền nhau, giọng rơi.", "谢"]],
      },
    ],
    walk: { intro: "Bà tiên cho sáu cuốn sách biết nói. Nói đúng câu thần kỳ thì được một cuốn.", got: "Được một cuốn sách!", all: "Đủ sáu cuốn! Giá sách đầy rồi!", some: "Được {n} cuốn rồi. Đi lại một vòng để đủ sáu cuốn nhé.",
      stops: [
        { time: "1", vi: "Thấy một ghế trống cạnh bạn. Hỏi thế nào?", a: "我可以坐这儿吗？", o: ["你坐这儿吗？", "请不要说话。"] }, { time: "2", vi: "Bạn hỏi xin ngồi. Mình đồng ý.", a: "可以，请坐。", o: ["不可以。", "没关系。"] }, { time: "3", vi: "Bạn nói 谢谢. Đáp lại.", a: "不客气。", o: ["对不起。", "没关系。"] },
        { time: "4", vi: "Mình lỡ giẫm vào chân bạn.", a: "对不起。", o: ["谢谢。", "不客气。"] }, { time: "5", vi: "Bạn nói 对不起. Đáp lại.", a: "没关系。", o: ["不客气。", "请坐。"] }, { time: "6", vi: "Có người nói chuyện to trong thư viện.", a: "请不要说话。", o: ["请说话。", "请坐。"] },
      ] },
    cando: [["Xin phép ngồi cạnh bạn", "我可以坐这儿吗？"], ["Mời bạn ngồi", "请坐。"], ["Nhắc bạn đừng nói chuyện", "请不要说话。"], ["Đáp lời cảm ơn", "不客气。"], ["Xin lỗi và đáp lời xin lỗi", "没关系。"]],
    questions: [
      mc("1", "Tinh Tinh muốn làm gì?", "坐这儿", ["喝水", "说话"], "Bạn ấy hỏi: 我可以坐这儿吗？"), li("1", "请坐。", "请坐。", ["请说。", "再见。"]), tn("1", "坐", "zuò", ["zuō", "zuǒ"]), or("1", "Xếp câu: Tớ ngồi đây được không?", ["我", "可以", "坐这儿", "吗？"]), tf("1", "Có người nói 谢谢, mình đáp 不客气。", "Đúng", "不客气 là “không có gì”."),
      mc("2", "“Xin đừng nói chuyện” là câu nào?", "请不要说话。", ["请说话。", "我不说话。"]), or("2", "Xếp câu: Xin đừng nói chuyện.", ["请", "不要", "说话。"]), li("2", "没关系", "没关系", ["对不起", "不客气"]), tn("2", "说", "shuō", ["shuó", "shuò"]), mc("2", "Trong bài khóa, ai đang nói chuyện?", "明明", ["月月", "老师"], "Minh Minh nói: 好的，对不起。"),
      mc("3", "Bạn làm rơi bút của mình và nói 对不起。 Mình nói gì?", "没关系。", ["谢谢。", "再见。"]), mc("3", "Nhường ghế cho bà thì nói gì?", "请坐。", ["请不要坐这儿。", "对不起。"]), li("3", "谢谢", "谢谢", ["再见", "请坐"]), tf("3", "Người ta nói 再见, mình đáp 不客气。", "Sai", "Đáp 再见。"), tn("3", "谢", "xiè", ["xiē", "xié"]),
      mc("4", "Mẹ kế trả lời Lọ Lem thế nào?", "不可以。", ["可以。", "好的。"]), or("4", "Xếp câu: Tôi mời em nhảy được không?", ["我", "可以", "请你", "跳舞", "吗？"]), mc("4", "Nói cảm ơn bố mẹ thì dùng từ nào?", "您", ["你", "他"], "您 lễ phép hơn 你."), li("4", "跳舞", "跳舞", ["说话", "学校"]), tf("4", "Bà tiên cho Lọ Lem mặc chiếc váy.", "Đúng", "Bà tiên nói: 可以。"),
      mc("5", "Bạn mời uống nước, mình không uống.", "不，谢谢。", ["不客气。", "对不起。"]), mc("5", "我___坐这儿吗？", "可以", ["请", "不要"], "我可以坐这儿吗？"), li("5", "不客气", "不客气", ["不可以", "没关系"]), tf("5", "“不要” nghĩa là “đừng”.", "Đúng"),
    ],
    seats: [["p-empty", "可以，请坐。", "Được, mời ngồi."], ["p-cat", "不可以，对不起。", "Không được, xin lỗi."], ["p-empty", "可以。请坐。", "Được. Mời ngồi."], ["p-bag", "对不起，不可以。", "Xin lỗi, không được."], ["p-panda", "请坐，请不要说话。", "Mời ngồi, xin đừng nói chuyện."], ["p-empty", "可以，请坐。", "Được, mời ngồi."]],
    extraSay: ["我可以坐这儿吗？", "可以，请坐。", "不可以，对不起。", "可以。请坐。", "对不起，不可以。", "请坐，请不要说话。"],
  };
})();
