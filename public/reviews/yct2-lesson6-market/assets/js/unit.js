/* YCT 2 (YCT标准教程 2), Lesson 6: 包子多少钱一个？ All content of the review page and the presentation. Source: book pages 28–32,
   test scripts and answers at the back of the book. For children of about 6 to 10. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct2-lesson6-market", course: "YCT 2", lesson: "Bài 6", kit: "yct", digits: true,
      title: "包子多少钱一个？", titlePy: "bāozi duōshao qián yí gè", titleVi: "Bánh bao bao nhiêu tiền một cái?", hero: "包子多少钱一个？", heroPy: "bāo zi duō shao qián yí gè",
      line: "Chợ mở cửa rồi! Chọn một món, hỏi giá, rồi trả đúng số tiền.",
      about: "Hỏi giá với 多少钱一个, trả lời với 块, gọi món với 我要三个, chê đắt với 太贵了, đếm với 杯, 支. Trang làm theo một khu chợ: quầy hàng có máy tính tiền, sáu tờ tiền 1 đến 100 块, bài vè vỗ tay và truyện mua hoa ngày 14 tháng 2.",
      theme: "#1d6b3a", navLabel: "Các thẻ giá", startLabel: "Đi chợ thôi", home: "../../index.html",
    },
    design: { concept: "a market stall with striped awning; every sentence is a price tag and the notes in your hand pay for it", navigation: "price tags on strings", signature: "the till: ask the price, then pay with notes of 1, 5, 10, 20, 50 and 100 kuai", fonts: ["Sansita Swashed", "LXGW WenKai GB", "Andika"], palette: ["#1d6b3a", "#0f3a20", "#f2f8e6", "#ffcf3f", "#d2452f"] },
    hero: { image: img("hero"), focus: "50% 30%" },
    lexicon: {
      /* earlier lessons */ "篮": "lán", "不客气": "bú kè qi", "谢谢": "xiè xie", "你好": "nǐ hǎo", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "我": "wǒ", "吃": "chī", "大": "dà", "学": "xué", "谢": "xiè", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "天": "tiān", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "请": "qǐng", "妈妈": "mā ma", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "吗": "ma", "太": "tài", "十": "shí", "有": "yǒu", "多": "duō", "二": "èr", "两": "liǎng", "百": "bǎi", "本": "běn", "书": "shū", "三": "sān", "五": "wǔ", "六": "liù", "八": "bā", "今天": "jīn tiān", "今": "jīn", "菜": "cài", "真": "zhēn", "哪儿": "nǎ r", "东西": "dōng xi", "好的": "hǎo de", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "在": "zài", "那": "nà", "少": "shǎo", "苹果": "píng guǒ", "一百": "yì bǎi", "好吃": "hǎo chī", "一百块": "yì bǎi kuài", "一块钱": "yí kuài qián", "这个": "zhè ge", "果": "guǒ", "朋友": "péng you", "我们": "wǒ men", "和": "hé", "爸爸": "bà ba", "坐": "zuò", "读": "dú", "唱": "chàng", "歌": "gē", "友": "yǒu", "朋": "péng", "弟弟": "dì di", "要": "yào", "姐姐": "jiě jie", "冷": "lěng", "回": "huí", "喝": "hē", "四": "sì", "卖": "mài", "二十": "èr shí", "她们": "tā men", "同学们": "tóng xué men", "十五": "shí wǔ", "叫": "jiào", "哥哥": "gē ge", "多大": "duō dà", "小猫": "xiǎo māo", "小狗": "xiǎo gǒu", "教": "jiào", "面": "miàn", "爸": "bà", "笔": "bǐ", "色": "sè", "条": "tiáo", "服": "fú", "鱼": "yú", "儿": "ér", "红": "hóng", "绿": "lǜ", "好喝": "hǎo hē", "多了": "duō le", "花": "huā", "包": "bāo", "十块钱": "shí kuài qián", "绿色": "lǜ sè", "客气": "kè qi", "太多": "tài duō", "真好": "zhēn hǎo", "子": "zi", "什": "shén", "么": "me", "姐": "jiě", "练": "liàn", "准": "zhǔn", "很好": "hěn hǎo", "声": "shēng", "星": "xīng", "几点": "jǐ diǎn", "苹": "píng", "昨": "zuó", "服务": "fú wù", "员": "yuán", "熊猫": "xióng māo", "喝什么": "hē shén me", "喝茶": "hē chá", "五块": "wǔ kuài", "程": "chéng", "算": "suàn", "货": "huò", "售": "shòu", "练一练": "liàn yi liàn", "太大": "tài dà", "标准": "biāo zhǔn", "玫瑰": "méi gui", "面条": "miàn tiáo", "唱一唱": "chàng yi chàng", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "铅": "qiān", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "太冷": "tài lěng",
      "包子": "bāo zi", "钱": "qián", "茶": "chá", "绿茶": "lǜ chá", "买": "mǎi", "多少": "duō shao", "多少钱": "duō shao qián", "块": "kuài", "杯": "bēi", "一个": "yí gè", "两个": "liǎng gè", "三个": "sān gè", "个": "gè", "一杯": "yì bēi", "一支": "yì zhī", "两支": "liǎng zhī", "支": "zhī", "一枝": "yì zhī", "枝": "zhī", "一块": "yí kuài", "两块": "liǎng kuài", "几块": "jǐ kuài", "拍": "pāi", "太贵": "tài guì", "太贵了": "tài guì le", "贵": "guì", "铅笔": "qiān bǐ", "书包": "shū bāo", "玫瑰花": "méi gui huā", "买花": "mǎi huā", "对": "duì", "昨天": "zuó tiān", "月": "yuè", "号": "hào", "吧": "ba", "绿的": "lǜ de", "红的": "hóng de", "那个": "nà ge", "看看": "kàn kan", "售货员": "shòu huò yuán", "服务员": "fú wù yuán", "叔叔": "shū shu", "买东西": "mǎi dōng xi", "回声": "huí shēng", "拍手歌": "pāi shǒu gē", "小朋友": "xiǎo péng you", "请坐": "qǐng zuò", "太多了": "tài duō le", "人民币": "rén mín bì", "了": "le",
    },
    cast: { ...{
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
      baba: { zh: "爸爸", vi: "Bố", image: "../_cast/assets/img/face-yct-baba.webp", voice: "zh-CN-YunjianNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
    }, mai: { zh: "售货员", vi: "Cô bán hàng", voice: "zh-CN-XiaoxiaoNeural", image: img("face-seller") }, fu: { zh: "服务员", vi: "Chị phục vụ", voice: "zh-CN-XiaoyiNeural", image: img("face-waitress") }, hua: { zh: "售货员", vi: "người bán hoa", voice: "zh-CN-XiaoxiaoNeural" }, shu: { zh: "叔叔", vi: "chú mua hoa", voice: "zh-CN-YunjianNeural" } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "多少钱一个", tone: "bāo zi duō shao qián yí gè", title: "Mua bánh bao", say: "包子多少钱一个？", place: "Minh Minh cầm tiền đi mua bánh bao. Mua ba cái lại rẻ hơn!", image: img("scene-1"), book: "Sách trang 28 và 29",
        dialogue: [["mai", "你买什么？", "Cháu mua gì?"], ["mingming", "包子多少钱一个？", "Bánh bao bao nhiêu tiền một cái ạ?"], ["mai", "两块钱一个，五块钱三个。", "Hai đồng một cái, năm đồng ba cái."], ["mingming", "我要三个。谢谢！", "Cháu lấy ba cái. Cháu cảm ơn!"]],
        words: [
          w("买", "mǎi", "động từ", "mua", "buy", "mãi", "w-mai", [["买包子", "mua bánh bao"]], "卖 mài, thanh 4, lại là bán."),
          w("钱", "qián", "danh từ", "tiền", "money", "tiền", "w-qian", [["多少钱？", "Bao nhiêu tiền?"]]),
          w("多少", "duōshao", "đại từ", "bao nhiêu", "how much, how many", "đa thiểu", "w-duoshao", [["多少钱", "bao nhiêu tiền"], ["多少本书", "bao nhiêu quyển sách"]], "Tiếng 少 đọc nhẹ."),
          w("块", "kuài", "lượng từ", "đồng (tiền Trung Quốc)", "kuai (RMB)", "khối", "w-kuai", [["两块钱", "hai đồng"]]),
        ],
        grammar: [
          { title: "…多少钱一个？ … bao nhiêu tiền một cái?", formula: ["包子", "多少钱", "一个？"], image: img("w-duoshao"), vi: "Món hàng đứng đầu, rồi 多少钱, cuối cùng là đếm theo cái gì.",
            arrows: [{ from: "包子多少钱一个？", to: "包子两块钱一个。", why: "Trả lời: thay 多少 bằng số tiền." }, { from: "包子二块钱一个。", to: "包子两块钱一个。", why: "Hai đồng là 两块.", fix: true }, { from: "包子多少钱一个？", to: "绿茶多少钱一杯？", why: "Trà thì đếm theo cốc: 杯." }],
            ex: [["五块钱三个。", "Năm đồng ba cái."]], build: [["包子", "bánh bao"], ["多少", "bao nhiêu"], ["钱", "tiền"], ["一个？", "một cái"]], buildVi: "Bánh bao bao nhiêu tiền một cái?" },
        ],
        game: { zh: "回声", vi: "Trò chơi tiếng vọng", image: img("game-echo"), how: ["Thầy cô nói to một từ.", "Cả lớp lặp lại nhiều lần, từ thật to đến thì thầm như tiếng vọng.", "Khi không còn nghe thấy gì nữa thì sang từ mới."], say: [["多少钱？", "Bao nhiêu tiền?"], ["买！", "Mua!"], ["太贵了！", "Đắt quá!"]] },
        strokes: ["买", "块"],
      },
      {
        id: "2", time: "读一读 2", zh: "太贵了", tone: "tài guì le", title: "Trà gì mà đắt thế!", say: "五十块？太贵了！", place: "Bố vào quán gọi trà xanh. Nghe giá xong bố giật mình.", image: img("scene-2"), book: "Sách trang 28 và 29",
        dialogue: [["baba", "有绿茶吗？", "Có trà xanh không?"], ["fu", "有。", "Có ạ."], ["baba", "多少钱一杯？", "Bao nhiêu tiền một cốc?"], ["fu", "50块。", "50 đồng ạ."], ["baba", "50块？！太贵了！", "50 đồng?! Đắt quá!"]],
        words: [
          w("茶", "chá", "danh từ", "trà", "tea", "trà", "w-cha", [["喝茶", "uống trà"], ["绿茶", "trà xanh"]]),
          w("杯", "bēi", "lượng từ", "cốc, tách", "cup of", "bôi", "w-bei", [["一杯茶", "một tách trà"]]),
          w("太贵了", "tài guì le", "câu nói", "đắt quá", "too expensive", "thái quý", "w-taigui", [["80块？太贵了！", "80 đồng? Đắt quá!"]], "太 … 了 kẹp tính từ ở giữa: 太大了, 太冷了."),
        ],
        grammar: [
          { title: "太…了！ … quá!", formula: ["太", "贵", "了！"], image: img("w-taigui"), vi: "Tính từ đứng giữa 太 và 了.",
            arrows: [{ from: "很贵。", to: "太贵了！", why: "Từ “rất đắt” thành “đắt quá!”" }, { from: "太贵了！", to: "太大了！", why: "Đổi tính từ." }], ex: [["50块？太贵了！", "50 đồng? Đắt quá!"]] },
        ],
        pairTitle: "Hai bạn một cặp: đóng vai gọi món", pair: [["你要什么？", "Bạn muốn gì?"], ["面条多少钱？", "Mì bao nhiêu tiền?"], ["10块。", "10 đồng."], ["我要一个包子和一杯茶。", "Tớ lấy một cái bánh bao và một tách trà."]],
        strokes: ["茶", "太"],
      },
      {
        id: "3", time: "算一算", zh: "人民币", tone: "rén mín bì", title: "Sáu tờ tiền", say: "一百块", place: "Tiền Trung Quốc có tờ 1, 5, 10, 20, 50 và 100 块. Cầm tiền đi chợ thôi!", image: img("scene-3"), book: "Sách trang 30", words: [], grammar: [], strokes: ["钱"],
        pairTitle: "Hai bạn một cặp: hỏi giá đồ trong lớp", pair: [["铅笔多少钱一支？", "Bút chì bao nhiêu tiền một cây?"], ["一块钱一支。", "Một đồng một cây."], ["书包多少钱？", "Cặp sách bao nhiêu tiền?"], ["100块！", "100 đồng!"]],
      },
      {
        id: "4", time: "唱一唱", zh: "你拍一，我拍一", tone: "nǐ pāi yī wǒ pāi yī", title: "Vè vỗ tay và truyện mua hoa", say: "你拍一，我拍一！", place: "Ngày 14 tháng 2, cả phố đi mua hoa. Hoa bỗng đắt gấp đôi!", image: img("scene-4"), book: "Sách trang 30 và 31", grammar: [], strokes: ["花"],
        words: [w("支", "zhī", "lượng từ", "cây (bút)", "(for pencils)", "chi", "w-zhi", [["一支铅笔", "một cây bút chì"]]), w("玫瑰花", "méiguihuā", "danh từ", "hoa hồng", "rose", "mai khôi hoa", "w-meigui", [["一枝玫瑰花", "một bông hoa hồng"]])],
        song: { zh: "拍手歌", vi: "Vè vỗ tay mua bút chì", image: img("song-clap"), act: "Hai bạn đứng đối mặt, vỗ tay mình rồi vỗ tay bạn.", note: "你拍一 thì bạn vỗ, 我拍一 thì mình vỗ. Càng về sau càng nhanh.",
          lines: [["你拍一，我拍一，一支铅笔一块一；", "Bạn vỗ một, tớ vỗ một, một cây bút chì một đồng mốt;"], ["你拍二，我拍二，两支铅笔两块二；", "Bạn vỗ hai, tớ vỗ hai, hai cây bút chì hai đồng hai;"], ["你拍三，我拍三，三支铅笔三块三；", "Bạn vỗ ba, tớ vỗ ba, ba cây bút chì ba đồng ba;"], ["你拍四，我拍四，四支铅笔四块四；", "Bạn vỗ bốn, tớ vỗ bốn, bốn cây bút chì bốn đồng tư;"], ["你拍五，我拍五，五支铅笔五块五！", "Bạn vỗ năm, tớ vỗ năm, năm cây bút chì năm đồng rưỡi!"]] },
        story: { zh: "买花", vi: "Mua hoa", note: "Đọc truyện rồi đóng vai người bán và người mua.", ask: "Vì sao hôm nay hoa đắt hơn hôm qua? Ngày 14 tháng 2 là ngày gì?",
          pics: [
            { image: img("story-1"), vi: "Vào cửa hàng hoa", lines: [["hua", "你好！你买什么？", "Chào anh! Anh mua gì ạ?"]] }, { image: img("story-2"), vi: "Hỏi giá", lines: [["shu", "玫瑰花多少钱一枝？", "Hoa hồng bao nhiêu tiền một bông?"], ["hua", "10块。", "10 đồng."]] },
            { image: img("story-3"), vi: "Sao đắt thế?", lines: [["shu", "太贵了！昨天5块吧？", "Đắt quá! Hôm qua 5 đồng mà?"], ["hua", "对，昨天2月13号，今天2月14号。", "Đúng rồi, hôm qua là 13 tháng 2, hôm nay là 14 tháng 2."]] },
          ] },
      },
      {
        id: "5", time: "练一练", zh: "两个5是多少", tone: "liǎng gè wǔ shì duō shao", title: "Làm bài trong sách", say: "我们有几块钱？", place: "Đếm lại tiền thừa, rồi làm bài kiểm tra trong sách.", image: img("scene-5"), book: "Sách trang 32", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi chọn hình. Câu 5 đến 8: chọn từ cho chỗ trống.", bank: [["A", img("test-a"), "多少", "đếm đồng xu · bao nhiêu"], ["B", img("test-b"), "买", "tách trà có nắp · mua"], ["C", img("test-c"), "块", "tờ 5 đồng · đồng"], ["D", img("test-d"), "茶", "hai chiếc ô · trà"]],
          items: [
            { kind: "pick", listen: true, lines: [["a", "喝茶吗？"], ["b", "好的，谢谢你。"]], a: "B", vi: "Uống trà không? Vâng, cảm ơn bạn.", why: "Hình B là tách trà." }, { kind: "pick", listen: true, lines: [["a", "我要买那个绿的。"], ["b", "那个红的也很好。"]], a: "D", vi: "Tớ muốn mua cái màu xanh kia. Cái màu đỏ kia cũng đẹp.", why: "Có một ô xanh, một ô đỏ." },
            { kind: "pick", listen: true, lines: [["a", "姐姐，我们有几块钱？"], ["b", "5块。"]], a: "C", vi: "Chị ơi, mình có mấy đồng? 5 đồng.", why: "Hình C là tờ 5 đồng." }, { kind: "pick", listen: true, lines: [["a", "那是多少钱？"], ["b", "我看看，一块、两块……"]], a: "A", vi: "Đó là bao nhiêu tiền? Để tớ xem, một đồng, hai đồng…", why: "Bạn trai đang đếm tiền xu." },
            { kind: "pick", lines: [["a", "你___什么？"], ["b", "我买苹果。"]], a: "B", vi: "Bạn mua gì? Tớ mua táo.", why: "Câu trả lời có 买." }, { kind: "pick", lines: [["a", "小朋友，两个5是___？"], ["b", "是10。"]], a: "A", vi: "Bạn nhỏ ơi, hai số 5 là bao nhiêu? Là 10.", why: "Hỏi số lượng: 多少." },
            { kind: "pick", lines: [["a", "这个书包多少钱？"], ["b", "80___。"]], a: "C", vi: "Cái cặp này bao nhiêu tiền? 80 đồng.", why: "Số tiền đi với 块." }, { kind: "pick", lines: [["a", "请坐，你喝什么？喝___？"], ["b", "好的，谢谢！"]], a: "D", vi: "Mời ngồi, bạn uống gì? Uống trà nhé? Vâng, cảm ơn!", why: "喝 đi với đồ uống." },
          ] },
        tricky: [["q", "qián", "Bật hơi mạnh, đọc “chiến” có luồng hơi, giọng đi lên.", "钱"], ["ch", "chá", "Uốn lưỡi, bật hơi, giọng đi lên.", "茶"], ["k", "kuài", "Bật hơi mạnh, giọng rơi.", "块"], ["b", "bēi", "Môi khép, không bật hơi, đọc “pây”, giọng cao và bằng.", "杯"]],
      },
    ],
    walk: { intro: "Chiếc giỏ đang trống. Nói đúng câu thì mua được một món.", got: "Thêm một món vào giỏ!", all: "Giỏ đầy sáu món, đi chợ giỏi quá!", some: "Mua được {n} món rồi. Đi lại một vòng chợ để đủ sáu món nhé.",
      stops: [
        { time: "1", vi: "Hỏi giá bánh bao.", a: "包子多少钱一个？", o: ["包子一个多少？", "包子在哪儿？"] }, { time: "2", vi: "Lấy ba cái.", a: "我要三个。", o: ["我是三个。", "我要三杯。"] }, { time: "3", vi: "Hỏi giá một tách trà.", a: "多少钱一杯？", o: ["多少钱一支？", "几点一杯？"] },
        { time: "4", vi: "80 đồng một cây bút chì! Nói gì?", a: "太贵了！", o: ["真好吃！", "不客气！"] }, { time: "5", vi: "Mình là người bán. Hai đồng một cái.", a: "两块钱一个。", o: ["二块钱一个。", "两个钱一块。"] }, { time: "6", vi: "Hỏi khách mua gì.", a: "你买什么？", o: ["你是什么？", "你叫什么？"] },
      ] },
    cando: [["Hỏi giá", "多少钱一个？"], ["Nói giá", "两块钱一个。"], ["Nói mình lấy mấy cái", "我要三个。"], ["Chê đắt", "太贵了！"], ["Đếm cốc và bút", "一杯茶，一支铅笔"]],
    questions: [
      mc("1", "Ba cái bánh bao bao nhiêu tiền?", "五块", ["两块", "三块"], "五块钱三个。"), mc("1", "Minh Minh mua mấy cái?", "三个", ["一个", "两个"]), or("1", "Xếp câu: Bánh bao bao nhiêu tiền một cái?", ["包子", "多少钱", "一个？"]), li("1", "买", "买", ["喝", "吃"]), tn("1", "买", "mǎi", ["māi", "mài"]),
      mc("2", "Trà xanh bao nhiêu tiền một tách?", "50块", ["5块", "15块"]), mc("2", "Nghe giá xong, bố nói gì?", "太贵了！", ["真好喝！", "谢谢！"]), or("2", "Xếp câu: Bao nhiêu tiền một tách?", ["多少", "钱", "一杯？"]), li("2", "绿茶", "绿茶", ["绿色", "喝茶"]), tn("2", "茶", "chá", ["chā", "chà"]),
      mc("3", "Một tờ 20 và một tờ 5 là bao nhiêu?", "25块", ["15块", "20块"]), mc("3", "Tờ tiền to nhất là tờ nào?", "100块", ["50块", "10块"]), li("3", "两块钱", "两块钱", ["六块钱", "十块钱"]), tn("3", "钱", "qián", ["qiān", "qiǎn"]), tf("3", "Hai đồng là 二块。", "Sai", "Nói 两块."),
      mc("4", "三支铅笔___？", "三块三", ["三块", "四块四"], "Trong bài vè: 三支铅笔三块三。"), mc("4", "Hôm qua hoa hồng bao nhiêu tiền?", "5块", ["10块", "14块"]), li("4", "两支铅笔", "两支铅笔", ["一支铅笔", "四支铅笔"]), or("4", "Xếp câu: Hoa hồng bao nhiêu tiền một bông?", ["玫瑰花", "多少钱", "一枝？"]), tf("4", "Hôm nay trong truyện là ngày 14 tháng 2.", "Đúng"),
      mc("5", "请坐，喝___？", "茶", ["钱", "块"]), mc("5", "我___苹果。 (Tớ mua táo.)", "买", ["多少", "块"]), li("5", "多少钱", "多少钱", ["几点", "多大"]), tf("5", "两个5是10。", "Đúng", "5 cộng 5 là 10."),
    ],
    shop: [["包子", "Bánh bao", "一个", "w-shopbao", 2], ["铅笔", "Bút chì", "一支", "w-zhi", 1], ["苹果", "Táo", "一个", "p-apple", 6], ["绿茶", "Trà xanh", "一杯", "w-cha", 50], ["书包", "Cặp sách", "一个", "p-bag", 80], ["玫瑰花", "Hoa hồng", "一枝", "w-meigui", 15]],
    notes: [[1, "一块"], [5, "五块"], [10, "十块"], [20, "二十块"], [50, "五十块"], [100, "一百块"]],
    extraSay: ["包子多少钱一个？", "两块钱一个。", "铅笔多少钱一支？", "一块钱一支。", "苹果多少钱一个？", "六块钱一个。", "绿茶多少钱一杯？", "五十块钱一杯。", "书包多少钱一个？", "八十块钱一个。", "玫瑰花多少钱一枝？", "十五块钱一枝。", "一块", "五块", "十块", "二十块", "五十块", "一百块", "谢谢！", "太多了！"],
  };
})();
