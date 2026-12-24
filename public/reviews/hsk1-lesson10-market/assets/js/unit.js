/* HSK 1 Lesson 10, 这儿的苹果真便宜！ All content of the review page and the presentation. Source: 新HSK教程 1, pages 70–77. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, seller = { zh: "售货员", vi: "Người bán hàng", image: "../_cast/assets/img/face-seller.webp", voice: "zh-CN-XiaoxiaoNeural" };
  window.PCA_UNIT = {
    meta: {
      id: "hsk1-lesson10-market", course: "HSK 1", lesson: "Bài 10",
      title: "这儿的苹果真便宜！", titlePy: "zhè r de píng guǒ zhēn pián yi", titleVi: "Táo ở đây rẻ thật!",
      hero: "多少钱一斤？", heroPy: "duō shao qián yì jīn", line: "Hỏi giá, trả tiền và khen chê món đồ khi đi chợ.",
      about: "Đọc giá tiền với 块 và 毛, tả đồ vật bằng tính từ, hỏi ý kiến với 怎么样. Trang là một quầy chợ: chạm vào món hàng để nghe giá, rồi tự đếm tiền trả. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#55610f", navLabel: "Các quầy", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a market stall under a striped awning", navigation: "price tags hanging from a rail", signature: "tap goods to hear the price; pay with notes and coins", fonts: ["Rowdies", "LXGW WenKai GB", "Andika"], palette: ["#55610f", "#23290a", "#f2f5de", "#ff9dbb", "#ffffff"] },
    hero: { image: img("hero"), focus: "50% 40%" },

    lexicon: {
      /* earlier lessons */ "课文": "kè wén", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "好": "hǎo", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "小": "xiǎo", "请问": "qǐng wèn", "什么": "shén me", "不是": "bú shì", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "七": "qī", "一": "yī", "几": "jǐ", "请": "qǐng", "妈妈": "mā ma", "练习": "liàn xí", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "多少": "duō shao", "孩子": "hái zi", "一个": "yí gè", "两个": "liǎng gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "两": "liǎng", "百": "bǎi", "零": "líng", "本": "běn", "书": "shū", "三": "sān", "五": "wǔ", "六": "liù", "八": "bā", "今天": "jīn tiān", "喜欢": "xǐ huan", "不喜欢": "bù xǐ huan", "今": "jīn", "会": "huì", "菜": "cài", "新": "xīn", "真": "zhēn", "去": "qù", "些": "xiē", "手机": "shǒu jī", "哪儿": "nǎ r", "东西": "dōng xi", "非常": "fēi cháng", "怎么": "zěn me", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "店": "diàn", "电": "diàn", "影": "yǐng", "房间": "fáng jiān", "学校": "xué xiào", "书店": "shū diàn", "前": "qián", "能": "néng", "胡医生": "Hú yī shēng", "不能": "bù néng", "作": "zuò", "小雪": "Xiǎo xuě", "前边": "qián bian", "那个": "nà ge", "一家": "yì jiā", "那": "nà", "玩": "wán", "边": "biān",
      "这儿": "zhè r", "那儿": "nà r", "杯子": "bēi zi", "售货员": "shòu huò yuán", "这边": "zhè biān", "那边": "nà biān", "钱": "qián", "这些": "zhè xiē", "那些": "nà xiē", "块": "kuài", "水果": "shuǐ guǒ", "少": "shǎo", "不少": "bù shǎo", "斤": "jīn", "一斤": "yì jīn", "苹果": "píng guǒ", "便宜": "pián yi", "不便宜": "bù pián yi", "商店": "shāng diàn", "衣服": "yī fu", "件": "jiàn", "一件": "yí jiàn", "这件": "zhè jiàn", "元": "yuán", "一百": "yì bǎi", "怎么样": "zěn me yàng", "贵": "guì", "不贵": "bú guì", "穿": "chuān", "女": "nǚ", "男": "nán", "女孩子": "nǚ hái zi", "男孩子": "nán hái zi", "毛": "máo", "一毛": "yì máo", "分": "fēn", "这家": "zhè jiā", "好看": "hǎo kàn", "不大": "bú dà", "不太": "bú tài", "好吃": "hǎo chī", "电影": "diàn yǐng", "二百": "èr bǎi", "两百": "liǎng bǎi", "一百块": "yì bǎi kuài", "一百元": "yì bǎi yuán", "一块": "yí kuài", "一块钱": "yí kuài qián", "这本": "zhè běn", "这个": "zhè ge", "一些": "yì xiē", "多少钱": "duō shao qián", "水": "shuǐ", "衣": "yī", "真不少": "zhēn bù shǎo", "果": "guǒ", "角": "jiǎo",
    },

    cast: { ...{
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
      liuming: { zh: "刘明", vi: "Lưu Minh", image: "../_cast/assets/img/face-liuming.webp", voice: "zh-CN-YunyangNeural" },
    }, seller },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "多少钱？", tone: "duō shao qián yí gè", title: "Cái cốc này bao nhiêu tiền?", say: "多少钱一个？", map: "多少钱？", app: "Hỏi giá",
        place: "Vương Nhất Tuyết vào một cửa hàng nhỏ mua cốc.", image: img("scene-1"), book: "Sách trang 71 và 72",
        dialogue: [
          ["yixue", "请问，有杯子吗？", "Xin hỏi, có cốc không ạ?"],
          ["seller", "有，杯子在这边。", "Có, cốc ở bên này."],
          ["yixue", "多少钱一个？", "Bao nhiêu tiền một cái?"],
          ["seller", "这些五块钱一个，那些十块钱一个。", "Loại này năm tệ một cái, loại kia mười tệ một cái."],
          ["yixue", "我买这个吧。", "Tôi lấy cái này nhé."],
        ],
        words: [
          { zh: "杯子", py: "bēizi", pos: "danh từ", vi: "cái cốc", en: "cup", hv: "bôi tử", image: img("w-beizi"), ex: [["我买两个杯子。", "Tôi mua hai cái cốc."]] },
          { zh: "售货员", py: "shòuhuòyuán", pos: "danh từ", vi: "người bán hàng", en: "shop assistant", hv: "thụ hóa viên", image: img("w-shouhuoyuan"), ex: [["她是售货员。", "Cô ấy là người bán hàng."]] },
          { zh: "这边", py: "zhèbiān", pos: "đại từ", vi: "bên này", en: "this side", image: img("w-zhebian"), ex: [["杯子在这边。", "Cốc ở bên này."]] },
          { zh: "钱", py: "qián", pos: "danh từ", vi: "tiền", en: "money", hv: "tiền", image: img("w-qian"), ex: [["多少钱？", "Bao nhiêu tiền?"]] },
          { zh: "这些", py: "zhèxiē", pos: "đại từ", vi: "những cái này", en: "these", image: img("w-zhexie"), ex: [["这些是我的书。", "Những quyển này là sách của tôi."]] },
          { zh: "块", py: "kuài", pos: "lượng từ", vi: "tệ, đồng", en: "yuan (spoken)", hv: "khối", image: img("w-kuai"), say: "一块钱", ex: [["五块钱一个", "năm tệ một cái"]] },
          { zh: "那些", py: "nàxiē", pos: "đại từ", vi: "những cái kia", en: "those", image: img("w-naxie"), ex: [["那些十块钱一个。", "Loại kia mười tệ một cái."]] },
        ],
        grammar: [
          { title: "Đọc giá tiền", formula: ["số", "块 / 元", "số", "毛 / 角"], image: img("w-qian"),
            vi: "Nói chuyện thì dùng 块, 毛. Trên bảng giá viết 元, 角. Một 块 bằng mười 毛. Chữ cuối thường được bỏ.",
            arrows: [
              { from: "三块二毛", to: "三块二", why: "3,2 tệ. Nói gọn, bỏ 毛 ở cuối." },
              { from: "二块钱", to: "两块钱", why: "Hai tệ là 两块.", fix: true },
              { from: "一个五块钱。", to: "五块钱一个。", why: "Hai cách nói đều được, đi chợ hay nói giá trước." },
            ],
            ex: [["这些五块钱一个，那些十块钱一个。", "Loại này năm tệ một cái, loại kia mười tệ một cái."]],
            table: [["¥0,02", "两分", "¥0,2", "两毛"], ["¥3", "三块", "¥3,2", "三块二"], ["¥6,02", "六块零两分", "¥202,2", "二百零二块两毛"]],
            build: [["这些", "loại này"], ["杯子", "cốc"], ["五块钱", "năm tệ"], ["一个。", "một cái"]], buildVi: "Loại cốc này năm tệ một cái." },
        ],
        chain: { frame: "这个杯子___。", vi: "Đổi giá cái cốc.", title: "Bao nhiêu tiền?", items: [["五块钱", "Cái cốc này năm tệ.", img("w-beizi")], ["十块钱", "Cái cốc này mười tệ.", img("w-naxie")], ["三块五", "Cái cốc này ba tệ rưỡi.", img("w-zhexie")], ["两块二", "Cái cốc này hai tệ hai.", img("w-beizi")]] },
        strokes: ["钱", "元"],
      },
      {
        id: "2", time: "课文 2", zh: "水果", tone: "zhè r de píng guǒ zhēn pián yi", title: "Mua hai cân táo", say: "我想买两斤苹果。", map: "买水果", app: "Mua hoa quả",
        place: "Vương Nhất Tuyết mua hoa quả ở chợ.", image: img("scene-2"), book: "Sách trang 72 và 73",
        dialogue: [
          ["yixue", "这儿的水果真不少！", "Hoa quả ở đây nhiều thật!"],
          ["seller", "您想买什么？", "Chị muốn mua gì?"],
          ["yixue", "我想买两斤苹果。", "Tôi muốn mua hai cân táo."],
          ["seller", "苹果三块五一斤。这些七块二，七块钱吧。", "Táo ba tệ rưỡi một cân. Chỗ này bảy tệ hai, lấy bảy tệ thôi."],
          ["yixue", "好的，这儿的苹果真便宜！", "Được, táo ở đây rẻ thật!"],
        ],
        words: [
          { zh: "这儿", py: "zhèr", pos: "đại từ", vi: "ở đây", en: "here", image: img("w-zher"), ex: [["这儿有一家书店。", "Ở đây có một hiệu sách."]] },
          { zh: "水果", py: "shuǐguǒ", pos: "danh từ", vi: "hoa quả", en: "fruit", hv: "thủy quả", image: img("w-shuiguo"), ex: [["我喜欢吃水果。", "Tôi thích ăn hoa quả."]] },
          { zh: "少", py: "shǎo", pos: "tính từ", vi: "ít", en: "few; little", hv: "thiểu", image: img("w-shao"), ex: [["今天人很少。", "Hôm nay ít người."]], note: "不少 là không ít, tức là khá nhiều." },
          { zh: "斤", py: "jīn", pos: "lượng từ", vi: "cân Trung Quốc (nửa ký)", en: "half a kilogram", hv: "cân", image: img("w-jin"), say: "一斤", ex: [["两斤苹果", "hai cân táo, bằng 1 ký"]] },
          { zh: "苹果", py: "píngguǒ", pos: "danh từ", vi: "quả táo", en: "apple", hv: "bình quả", image: img("w-pingguo"), ex: [["这个苹果很好吃。", "Quả táo này rất ngon."]] },
          { zh: "便宜", py: "piányi", pos: "tính từ", vi: "rẻ", en: "cheap", hv: "tiện nghi", image: img("w-pianyi"), ex: [["这个杯子很便宜。", "Cái cốc này rất rẻ."]] },
        ],
        grammar: [
          { title: "Tả đồ vật: không cần 是", formula: ["cái gì", "很 / 真 / 不", "tính từ"], image: img("w-pianyi"),
            vi: "Tính từ đứng ngay sau, thường có 很, 真, 非常 hoặc 不 đi trước.",
            arrows: [
              { from: "苹果是便宜。", to: "苹果很便宜。", why: "Tả tính chất thì bỏ 是.", fix: true },
              { from: "苹果很便宜。", to: "苹果真便宜！", why: "Khen thật lòng: rẻ thật!" },
              { from: "我的房间很大。", to: "我的房间不大。", why: "Phủ định: đổi 很 thành 不." },
            ],
            ex: [["那个苹果好吃。", "Quả táo kia ngon."]],
            build: [["这儿的", "ở đây"], ["苹果", "táo"], ["真", "thật"], ["便宜！", "rẻ"]], buildVi: "Táo ở đây rẻ thật!" },
        ],
        strokes: ["水", "果"],
      },
      {
        id: "3", time: "课文 3", zh: "衣服", tone: "zhè jiàn yī fu zěn me yàng", title: "Mua áo cho con", say: "这件衣服怎么样？", map: "买衣服", app: "Mua quần áo",
        place: "Trong trung tâm thương mại, Lưu Minh và Vương Nhất Tuyết mua quần áo cho con.", image: img("scene-3"), book: "Sách trang 74 đến 76",
        dialogue: [
          ["yixue", "这家商店衣服真多！这件一百元，怎么样？", "Cửa hàng này nhiều quần áo thật! Cái này một trăm tệ, anh thấy sao?"],
          ["liuming", "好看，也不贵。", "Đẹp, cũng không đắt."],
          ["yixue", "小雪能穿，买一件吧。", "Tiểu Tuyết mặc được, mua một cái đi."],
          ["liuming", "好的。小明能穿吗？", "Được. Tiểu Minh mặc được không?"],
          ["yixue", "不能。这些是女孩子穿的衣服，男孩子的衣服在那儿。", "Không được. Đây là quần áo con gái mặc, đồ con trai ở đằng kia."],
          ["liuming", "好的。", "Được."],
        ],
        words: [
          { zh: "商店", py: "shāngdiàn", pos: "danh từ", vi: "cửa hàng", en: "shop", hv: "thương điếm", image: img("w-shangdian"), ex: [["学校前边有一家商店。", "Trước trường có một cửa hàng."]] },
          { zh: "衣服", py: "yīfu", pos: "danh từ", vi: "quần áo", en: "clothes", hv: "y phục", image: img("w-yifu"), ex: [["妈妈去买衣服。", "Mẹ đi mua quần áo."]] },
          { zh: "件", py: "jiàn", pos: "lượng từ", vi: "cái, chiếc (áo)", en: "for clothes", hv: "kiện", image: img("w-jian"), say: "一件", ex: [["两件衣服", "hai cái áo"]] },
          { zh: "元", py: "yuán", pos: "lượng từ", vi: "tệ, nhân dân tệ", en: "yuan", hv: "nguyên", image: img("w-yuan"), say: "一百元", ex: [["这件一百元。", "Cái này một trăm tệ."]] },
          { zh: "怎么样", py: "zěnmeyàng", pos: "đại từ", vi: "thế nào, thấy sao", en: "how is it", image: img("w-zenmeyang"), ex: [["这个电影怎么样？", "Phim này thế nào?"]] },
          { zh: "贵", py: "guì", pos: "tính từ", vi: "đắt", en: "expensive", hv: "quý", image: img("w-gui"), ex: [["这个手机很贵。", "Cái điện thoại này rất đắt."]] },
          { zh: "穿", py: "chuān", pos: "động từ", vi: "mặc, đi (giày)", en: "wear", hv: "xuyên", image: img("w-chuan"), ex: [["我穿这件衣服。", "Tôi mặc cái áo này."]] },
          { zh: "女", py: "nǚ", pos: "tính từ", vi: "nữ", en: "female", hv: "nữ", image: img("w-nv"), say: "女孩子", ex: [["女孩子", "con gái"]] },
          { zh: "男", py: "nán", pos: "tính từ", vi: "nam", en: "male", hv: "nam", image: img("w-nan"), say: "男孩子", ex: [["男孩子", "con trai"]] },
          { zh: "那儿", py: "nàr", pos: "đại từ", vi: "ở kia, đằng kia", en: "there", image: img("w-nar"), ex: [["男孩子的衣服在那儿。", "Đồ con trai ở đằng kia."]], note: "哪儿 thanh ba là “ở đâu”, 那儿 thanh bốn là “ở kia”." },
        ],
        grammar: [
          { title: "…怎么样？ hỏi ý kiến", formula: ["cái gì", "怎么样？"], image: img("w-zenmeyang"),
            vi: "Đặt 怎么样 ở cuối câu để hỏi người khác thấy sao.",
            arrows: [
              { from: "怎么样这个菜？", to: "这个菜怎么样？", why: "Món đồ đứng trước.", fix: true },
              { from: "这本书怎么样？", to: "很好看。", why: "Trả lời bằng một câu tả." },
              { from: "这个菜怎么样？", to: "不太好吃，我不喜欢。", why: "Chê nhẹ nhàng thì dùng 不太." },
            ],
            ex: [["这个杯子怎么样？我很喜欢，也不贵。", "Cái cốc này thế nào? Tôi rất thích, cũng không đắt."]],
            build: [["这件", "cái này"], ["衣服", "áo"], ["一百元，", "một trăm tệ"], ["怎么样？", "thấy sao"]], buildVi: "Cái áo này một trăm tệ, thấy sao?" },
        ],
        strokes: ["衣", "女"],
      },
      {
        id: "4", time: "练习", zh: "买东西", tone: "wǒ xiǎng mǎi dōng xi", title: "Đi mua đồ", say: "我想买东西。", map: "买东西", app: "Luyện tập",
        place: "Điền từ, nhìn ảnh nói câu, rồi một người bán, hai người mua.", image: img("scene-4"), book: "Sách trang 76 và 77", kind: "sound",
        words: [], grammar: [],
        fill: [
          ["请问，这本书___钱？", "多少", "Xin hỏi, quyển sách này bao nhiêu tiền?"],
          ["这个___不便宜。", "杯子", "Cái cốc này không rẻ."],
          ["六十五___钱一个。", "块", "Sáu mươi lăm tệ một cái."],
          ["___苹果很好吃，你买一些吧。", "这些", "Táo này ngon lắm, bạn mua một ít đi."],
          ["这件衣服___？", "怎么样", "Cái áo này thế nào?"],
        ],
        look: [
          { image: img("look-1"), zh: "这儿的苹果___。", a: "真便宜", vi: "Táo ở đây rẻ thật." },
          { image: img("look-2"), zh: "这个电影___？", a: "怎么样", vi: "Phim này thế nào?" },
          { image: img("look-3"), zh: "那些杯子___，也不贵。", a: "很好看", vi: "Những cái cốc kia rất đẹp, cũng không đắt." },
          { image: img("look-4"), zh: "这件衣服真好看，一件___。", a: "一百块", vi: "Cái áo này đẹp thật, một cái một trăm tệ." },
        ],
        pairTitle: "Ba người một nhóm: một người bán, hai người mua",
        pair: [["您想买什么？", "Anh chị muốn mua gì?"], ["这件衣服多少钱？", "Cái áo này bao nhiêu tiền?"], ["八十块钱。怎么样？", "Tám mươi tệ. Thấy sao?"], ["真便宜！我买一件。", "Rẻ thật! Tôi mua một cái."]],
        strokes: ["男", "少"],
      },
    ],

    walk: {
      intro: "Đi một vòng chợ, sáu quầy. Nói đúng câu thì mua được đồ.",
      got: "Mua được rồi!",
      stops: [
        { time: "Quầy cốc", vi: "Hỏi bao nhiêu tiền một cái.", a: "多少钱一个？", o: ["几个多少钱吗？", "一个钱多少个？"] },
        { time: "Quầy táo", vi: "Nói muốn mua hai cân táo.", a: "我想买两斤苹果。", o: ["我想买二苹果斤。", "我想两斤买苹果。"] },
        { time: "Quầy cam", vi: "Khen hoa quả ở đây rẻ thật.", a: "这儿的水果真便宜！", o: ["这儿的水果是便宜真！", "水果这儿的便宜不！"] },
        { time: "Quầy áo", vi: "Hỏi bạn thấy cái áo này thế nào.", a: "这件衣服怎么样？", o: ["怎么样这件衣服？", "这个衣服多少？"] },
        { time: "Quầy trẻ em", vi: "Hỏi Tiểu Minh mặc được không.", a: "小明能穿吗？", o: ["小明会吃吗？", "小明穿能吗？"] },
        { time: "Quầy thu tiền", vi: "Nói đẹp, cũng không đắt.", a: "好看，也不贵。", o: ["好看，不也贵。", "好看，贵也不。"] },
      ],
      all: "Giỏ đầy rồi! Mua sắm thành công.",
      some: "Đã mua ở {n} quầy. Đi thêm một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Hỏi giá một món đồ.", "多少钱一个？"],
      ["Đọc giá tiền.", "三块五一斤。"],
      ["Khen rẻ, chê đắt.", "真便宜！"],
      ["Hỏi người khác thấy sao.", "这件怎么样？"],
      ["Nói muốn mua gì.", "我想买两斤苹果。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Hỏi giá một cái cốc.", a: "多少钱一个？", o: ["几点一个？", "多少一个人？"] },
      { id: "q2", l: 1, mode: "mc", q: "“Hai tệ” nói thế nào?", a: "两块钱", o: ["二块钱", "两个钱"] },
      { id: "q3", l: 1, mode: "listen", say: "三块二", q: "Nghe. Giá bao nhiêu?", a: "3,2 tệ", o: ["32 tệ", "2,3 tệ"] },
      { id: "q4", l: 1, mode: "mc", q: "Trái nghĩa với 这些 là gì?", a: "那些", o: ["这边", "一些"] },
      { id: "q5", l: 1, mode: "order", q: "Loại này năm tệ một cái.", a: ["这些", "五块", "钱", "一个。"] },
      { id: "q6", l: 1, mode: "tone", say: "杯子", q: "Nghe và chọn pinyin đúng.", a: "bēizi", o: ["bèizi", "pēizi"] },
      { id: "q7", l: 1, mode: "tf", q: "Khi nói chuyện, người ta hay dùng 块 hơn 元.", a: "Đúng" },

      { id: "q8", l: 2, mode: "mc", q: "“Táo rất rẻ” nói thế nào?", a: "苹果很便宜。", o: ["苹果是便宜。", "苹果很是便宜的吗。"], why: "Tính từ làm vị ngữ, không cần 是." },
      { id: "q9", l: 2, mode: "mc", q: "两斤 bằng bao nhiêu ký?", a: "1 ký", o: ["2 ký", "4 ký"], why: "Một 斤 bằng nửa ký." },
      { id: "q10", l: 2, mode: "listen", say: "苹果三块五一斤。", q: "Nghe. Một cân táo bao nhiêu?", a: "3,5 tệ", o: ["5,3 tệ", "35 tệ"] },
      { id: "q11", l: 2, mode: "order", q: "Tôi muốn mua hai cân táo.", a: ["我", "想买", "两斤", "苹果。"] },
      { id: "q12", l: 2, mode: "tone", say: "便宜", q: "Nghe và chọn pinyin đúng.", a: "piányi", o: ["biànyí", "piānyí"] },
      { id: "q13", l: 2, mode: "tf", q: "真不少 nghĩa là rất ít.", a: "Sai", why: "Không ít, tức là nhiều." },
      { id: "q14", l: 2, mode: "mc", q: "Phủ định của 我的房间很大。", a: "我的房间不大。", o: ["我的房间不是很。", "我的房间没大。"] },

      { id: "q15", l: 3, mode: "mc", q: "Hỏi bạn thấy cái áo thế nào.", a: "这件衣服怎么样？", o: ["怎么样这件衣服？", "这件衣服什么？"] },
      { id: "q16", l: 3, mode: "mc", q: "一___衣服", a: "件", o: ["本", "斤"], why: "Đếm áo dùng 件." },
      { id: "q17", l: 3, mode: "listen", say: "好看，也不贵。", q: "Nghe và chọn nghĩa đúng.", a: "Đẹp, cũng không đắt.", o: ["Đẹp nhưng đắt quá.", "Rẻ nhưng không đẹp."] },
      { id: "q18", l: 3, mode: "mc", q: "Trái nghĩa với 便宜 là gì?", a: "贵", o: ["少", "多"] },
      { id: "q19", l: 3, mode: "tf", q: "Tiểu Minh mặc được cái áo một trăm tệ.", a: "Sai", why: "Đó là áo con gái." },
      { id: "q20", l: 3, mode: "order", q: "Đồ con trai ở đằng kia.", a: ["男孩子的", "衣服", "在", "那儿。"] },
      { id: "q21", l: 3, mode: "tone", say: "商店", q: "Nghe và chọn pinyin đúng.", a: "shāngdiàn", o: ["shàngdiàn", "sāngdiàn"] },
      { id: "q22", l: 3, mode: "listen", say: "在那儿", q: "Nghe và chọn nghĩa đúng.", a: "ở đằng kia", o: ["ở đâu?", "ở đây"] },

      { id: "q23", l: 4, mode: "mc", q: "六十五___钱一个。", a: "块", o: ["件", "斤"] },
      { id: "q24", l: 4, mode: "mc", q: "这个电影___？很好看。", a: "怎么样", o: ["多少", "哪儿"] },
      { id: "q25", l: 4, mode: "listen", say: "您想买什么？", q: "Nghe và chọn câu trả lời hợp.", a: "我想买苹果。", o: ["我是售货员。", "苹果很好吃。"] },
      { id: "q26", l: 4, mode: "order", q: "Táo ở đây rẻ thật!", a: ["这儿的", "苹果", "真", "便宜！"] },
      { id: "q27", l: 4, mode: "tone", say: "水果", q: "Nghe và chọn pinyin đúng.", a: "shuǐguǒ", o: ["shuìguǒ", "shuǐgǒu"] },
      { id: "q28", l: 4, mode: "listen", say: "两块钱一斤。", q: "Nghe. Hai cân thì bao nhiêu tiền?", a: "4 tệ", o: ["2 tệ", "20 tệ"] },
    ],

    /* the stall: drawing, sentence, meaning, price in mao, price spoken */
    goods: [
      ["apple", "苹果三块五一斤。", "Táo 3,5 tệ một cân.", 35, "三块五"], ["cup", "杯子十块钱一个。", "Cốc 10 tệ một cái.", 100, "十块钱"], ["shirt", "这件衣服一百元。", "Cái áo này 100 tệ.", 1000, "一百块钱"], ["book", "这本书二十八块钱。", "Quyển sách này 28 tệ.", 280, "二十八块钱"], ["fruit", "这些水果七块二。", "Chỗ hoa quả này 7,2 tệ.", 72, "七块二"],
    ],
    money: [["100", 1000, "一百块"], ["20", 200, "二十块"], ["10", 100, "十块"], ["5", 50, "五块"], ["1", 10, "一块"], ["5", 5, "五毛"], ["1", 1, "一毛"]],
  };
  const U = window.PCA_UNIT; U.extraSay = U.goods.flatMap((g) => [g[1], g[4]]).concat(U.money.map((m) => m[2]));
  const P = { apple: '<path d="M60 44C38 26 12 40 14 70c2 28 22 44 46 36 24 8 44-8 46-36 2-30-24-44-46-26z" fill="#d8342f"/><path d="M60 46c0-14 4-24 14-30" fill="none" stroke="#5b3a1e" stroke-width="6" stroke-linecap="round"/><path d="M68 28c6-14 20-16 28-12-4 14-16 18-28 12z" fill="#6f8f1c"/><path d="M28 60c2-8 8-12 14-13" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/>', cup: '<path d="M22 34h64v52c0 12-8 20-20 20H42c-12 0-20-8-20-20z" fill="#2c6fb0"/><path d="M86 46h8c18 0 18 34 0 34h-8" fill="none" stroke="#2c6fb0" stroke-width="10"/><path d="M22 58h64v14H22z" fill="#ff9dbb"/>', shirt: '<path d="M42 18L10 36l10 26 14-6v50h52V56l14 6 10-26-32-18c-6 12-30 12-36 0z" fill="#e2638c"/><path d="M42 18c6 12 30 12 36 0" fill="none" stroke="#23290a" stroke-width="5"/><circle cx="60" cy="72" r="13" fill="#fff"/>', book: '<path d="M22 16h66a8 8 0 0 1 8 8v80H32a10 10 0 0 1-10-10z" fill="#0f6e66"/><path d="M34 88h62v16H34a8 8 0 0 1 0-16z" fill="#fff"/><path d="M40 36h40M40 50h26" stroke="#fff" stroke-width="7" stroke-linecap="round"/>', fruit: '<circle cx="38" cy="56" r="24" fill="#f08a24"/><circle cx="80" cy="54" r="24" fill="#d8342f"/><circle cx="60" cy="42" r="22" fill="#f4c22b"/><path d="M8 62h104l-12 44H20z" fill="#a9683a"/><path d="M14 78h92M18 92h84" stroke="#7d4a25" stroke-width="5"/>' };
  U.drawing = (k) => `<svg viewBox="0 0 120 112" aria-hidden="true">${P[k]}</svg>`;
  U.cash = (i) => { const [n, v] = U.money[i]; return `<span class="cash c${v}">${v > 5 ? `<b>${n}</b> 元` : `<b>${n}</b> 角`}</span>`; };
  U.pay = (sum) => { const out = []; U.money.forEach((m, i) => { while (sum >= m[1]) { out.push(i); sum -= m[1]; } }); return out; };
})();
