/* HSK 2 Lesson 4, 你穿红色的很好看. All content of the review page and the presentation. Source: 新HSK教程 2, pages 29–36. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk2-lesson4-fitting-room", course: "HSK 2", lesson: "Bài 4",
      title: "你穿红色的很好看", titlePy: "nǐ chuān hóng sè de hěn hǎo kàn", titleVi: "Bạn mặc màu đỏ rất đẹp",
      hero: "你试试那条红色的吧。", heroPy: "nǐ shì shi nà tiáo hóng sè de ba", line: "Đi mua sắm: chọn màu, thử đồ và nói vì sao mình thích.",
      about: "Kể việc từng làm bằng 过, nói lý do bằng 因为……所以……, gọi tắt một món bằng 红色的. Trang có phòng thử đồ thật: chọn món, chọn màu, Tiểu Tuyết mặc lên ngay. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#ffc9d2", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a fitting room with an arched mirror; the room takes the colour you choose", navigation: "clothes tags on a rail", signature: "dress Xiaoxue in white, red, green or black", fonts: ["Montserrat Alternates", "LXGW WenKai GB", "Andika"], palette: ["#a8103a", "#3a0716", "#fdeff1", "#9fe3c4", "#ffc9d2"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "进": "jìn", "红": "hóng", "绿": "lǜ", "黑": "hēi", "颜": "yán", "色": "sè", "课文": "kè wén", "你们": "nǐ men", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "见": "jiàn", "小": "xiǎo", "请问": "qǐng wèn", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "请": "qǐng", "妈妈": "mā ma", "王一雪": "Wáng Yī xuě", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "本": "běn", "书": "shū", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "新": "xīn", "真": "zhēn", "去": "qù", "东西": "dōng xi", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "学校": "xué xiào", "胡医生": "Hú yī shēng", "作": "zuò", "小雪": "Xiǎo xuě", "那个": "nà ge", "一家": "yì jiā", "那": "nà", "边": "biān", "这儿": "zhè r", "那儿": "nà r", "杯子": "bēi zi", "售货员": "shòu huò yuán", "那边": "nà biān", "少": "shǎo", "衣服": "yī fu", "件": "jiàn", "一件": "yí jiàn", "这件": "zhè jiàn", "贵": "guì", "穿": "chuān", "这家": "zhè jiā", "不太": "bú tài", "衣": "yī", "中": "zhōng", "还是": "hái shì", "我们": "wǒ men", "他": "tā", "还": "hái", "和": "hé", "爸爸": "bà ba", "呢": "ne", "它": "tā", "里": "li", "上": "shàng", "找": "zhǎo", "昨天": "zuó tiān", "问": "wèn", "说": "shuō", "要": "yào", "学生们": "xué shēng men", "觉": "jiào", "开": "kāi", "上班": "shàng bān", "班": "bān", "外": "wài", "外边": "wài bian", "雨": "yǔ", "了": "le", "有点儿": "yǒu diǎn r", "觉得": "jué de", "冷": "lěng", "雪": "xuě", "来": "lái", "病": "bìng", "回": "huí", "喝": "hē", "不太好": "bú tài hǎo", "没来": "méi lái", "月": "yuè", "可以": "kě yǐ", "问题": "wèn tí", "没问题": "méi wèn tí", "卖": "mài", "服务员": "fú wù yuán", "杯": "bēi", "茶": "chá", "饺子": "jiǎo zi", "天中": "Tiān zhōng", "陈": "Chén", "中国": "Zhōng guó", "国": "guó", "看见": "kàn jiàn", "她们": "tā men", "很多": "hěn duō", "同学们": "tóng xué men", "北京": "Běi jīng", "接": "jiē", "出去": "chū qù", "北": "běi", "京": "jīng", "一月": "yī yuè", "一天": "yì tiān", "椅子": "yǐ zi", "椅子上": "yǐ zi shang", "游": "yóu", "就": "jiù", "让": "ràng", "已经": "yǐ jīng", "教": "jiào", "但": "dàn", "啊": "a", "教室": "jiào shì", "别": "bié", "有雨": "yǒu yǔ", "出": "chū", "这么": "zhè me", "为什么": "wèi shén me", "不错": "bú cuò", "回去": "huí qù",
      "过": "guo", "来过": "lái guo", "去过": "qù guo", "吃过": "chī guo", "穿过": "chuān guo", "看过": "kàn guo", "喝过": "hē guo", "过去": "guò qù", "过来": "guò lái", "商场": "shāng chǎng", "进去": "jìn qù", "条": "tiáo", "裤子": "kù zi", "白色": "bái sè", "因为": "yīn wèi", "试": "shì", "试试": "shì shi", "试了试": "shì le shì", "试一试": "shì yi shì", "红色": "hóng sè", "所以": "suǒ yǐ", "书包": "shū bāo", "绿色": "lǜ sè", "黑色": "hēi sè", "更": "gèng", "颜色": "yán sè", "新开": "xīn kāi", "便宜": "pián yi", "这几天": "zhè jǐ tiān", "商场里": "shāng chǎng li", "点儿": "diǎn r", "哪个": "nǎ ge", "这个": "zhè ge", "看看": "kàn kan", "找找": "zhǎo zhao", "生病": "shēng bìng", "好看": "hǎo kàn", "教室里": "jiào shì li", "没有": "méi yǒu", "两个": "liǎng gè", "漂亮": "piào liang",
    },

    cast: {
      xiaoxue: { zh: "刘小雪", vi: "Lưu Tiểu Tuyết", image: "../_cast/assets/img/face-xiaoxue.webp", voice: "zh-CN-XiaoyiNeural" },
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "来过这家商场吗", tone: "wǒ men lái guo zhè jiā shāng chǎng ma", title: "Mình đến đây bao giờ chưa?", say: "我们来过这家商场吗？", map: "来过吗", app: "Trung tâm mới",
        place: "Trước cửa trung tâm thương mại, hai mẹ con nói chuyện.", image: img("scene-1"), book: "Sách trang 30 và 31",
        dialogue: [
          ["xiaoxue", "妈妈，我们来过这家商场吗？", "Mẹ ơi, mình đến trung tâm này bao giờ chưa?"],
          ["yixue", "没来过，这是新开的。", "Chưa con ạ, chỗ này mới mở."],
          ["xiaoxue", "我们进去看看吧。", "Mình vào xem đi mẹ."],
          ["yixue", "好啊！你想买点儿什么？", "Được chứ! Con muốn mua gì nào?"],
          ["xiaoxue", "我想买条裤子。", "Con muốn mua cái quần."],
          ["yixue", "没问题。", "Không thành vấn đề."],
        ],
        words: [
          { zh: "过", py: "guo", pos: "trợ từ", vi: "đã từng", en: "have done before", hv: "quá", image: img("w-guo"), say: "去过", ex: [["我去过中国。", "Tôi từng đi Trung Quốc."]] },
          { zh: "商场", py: "shāngchǎng", pos: "danh từ", vi: "trung tâm thương mại", en: "shopping mall", hv: "thương trường", image: img("w-shangchang"), ex: [["这家商场很大。", "Trung tâm này rất lớn."]] },
          { zh: "进去", py: "jìnqù", pos: "động từ", vi: "đi vào trong", en: "go in", hv: "tiến khứ", image: img("w-jinqu"), ex: [["外边太冷，进去吧。", "Ngoài lạnh quá, vào trong đi."]] },
          { zh: "条", py: "tiáo", pos: "lượng từ", vi: "cái (vật dài)", en: "measure word for long things", hv: "điều", image: img("w-tiao"), skip: true, ex: [["我买了两条裤子。", "Tôi mua hai cái quần."]], note: "一条裤子, nhưng 一件衣服." },
          { zh: "裤子", py: "kùzi", pos: "danh từ", vi: "quần", en: "trousers", hv: "khố tử", image: img("w-kuzi"), ex: [["这条裤子有点儿大。", "Cái quần này hơi rộng."]] },
        ],
        grammar: [
          { title: "Động từ + 过: đã từng", formula: ["ai", "làm gì", "过", "cái gì"], image: img("w-guo"),
            vi: "Việc từng làm ít nhất một lần, bây giờ không còn làm nữa. Chưa từng: 没 + động từ + 过.",
            arrows: [
              { from: "她去中国。", to: "她去过中国。", why: "Đã từng đi rồi." },
              { from: "她去过中国。", to: "她没去过中国。", why: "Chưa từng: 没……过." },
              { from: "她没去中国过。", to: "她没去过中国。", why: "过 đứng sát động từ.", fix: true },
            ],
            ex: [["陈天中吃过饺子没有？", "Trần Thiên Trung ăn sủi cảo bao giờ chưa?"]],
            build: [["我们", "mình"], ["来过", "từng đến"], ["这家商场", "trung tâm này"], ["吗？", "chưa?"]], buildVi: "Mình đến trung tâm này bao giờ chưa?" },
        ],
        chain: { frame: "你___吗？", vi: "Hỏi xem bạn từng thử chưa", title: "Bạn từng … chưa?", items: [["吃过饺子", "Bạn từng ăn sủi cảo chưa?"], ["喝过中国茶", "Bạn từng uống trà Trung Quốc chưa?"], ["去过北京", "Bạn từng đi Bắc Kinh chưa?"]] },
        strokes: ["条", "进"],
      },
      {
        id: "2", time: "课文 2", zh: "试试红色的吧", tone: "nǐ shì shi nà tiáo hóng sè de ba", title: "Con thử cái màu đỏ đi", say: "你试试那条红色的吧。", map: "试试红色的", app: "Thử quần",
        place: "Trong cửa hàng quần áo. Tiểu Tuyết cầm một cái quần trắng.", image: img("scene-2"), book: "Sách trang 31 đến 33",
        dialogue: [
          ["xiaoxue", "妈妈，我想买这条白色的裤子。", "Mẹ ơi, con muốn mua cái quần trắng này."],
          ["yixue", "你有很多白色的衣服，为什么还买白色的？", "Con có nhiều đồ trắng rồi, sao còn mua màu trắng?"],
          ["xiaoxue", "因为我喜欢白色啊！", "Vì con thích màu trắng mà!"],
          ["yixue", "我觉得这条白色的不太好看，你试试那条红色的吧。", "Mẹ thấy cái trắng này không đẹp lắm, con thử cái đỏ kia đi."],
          ["xiaoxue", "我没穿过红色的，红色的好看吗？", "Con chưa mặc màu đỏ bao giờ, màu đỏ có đẹp không ạ?"],
          ["yixue", "就是因为没穿过，所以要试试啊！", "Chính vì chưa mặc bao giờ nên mới phải thử chứ!"],
        ],
        words: [
          { zh: "白色", py: "báisè", pos: "danh từ", vi: "màu trắng", en: "white", hv: "bạch sắc", image: img("w-baise"), ex: [["我喜欢白色的衣服。", "Tôi thích quần áo màu trắng."]] },
          { zh: "因为", py: "yīnwèi", pos: "liên từ", vi: "bởi vì", en: "because", hv: "nhân vị", image: img("w-yinwei"), skip: true, ex: [["因为我生病了。", "Vì tôi bị ốm."]] },
          { zh: "试", py: "shì", pos: "động từ", vi: "thử", en: "try", hv: "thí", image: img("w-shi"), say: "试试", ex: [["你试试这件吧。", "Bạn thử cái này đi."]] },
          { zh: "红色", py: "hóngsè", pos: "danh từ", vi: "màu đỏ", en: "red", hv: "hồng sắc", image: img("w-hongse"), ex: [["你穿红色很好看。", "Bạn mặc màu đỏ rất đẹp."]] },
          { zh: "所以", py: "suǒyǐ", pos: "liên từ", vi: "cho nên", en: "so", hv: "sở dĩ", image: img("w-suoyi"), skip: true, ex: [["今天有雨，所以我没出去。", "Hôm nay mưa nên tôi không ra ngoài."]] },
        ],
        grammar: [
          { title: "因为……，所以……: vì … nên …", formula: ["因为", "lý do", "，", "所以", "kết quả"], image: img("w-yinwei"),
            vi: "Nói lý do trước, kết quả sau. Tiếng Trung hay dùng đủ cả hai chữ, cũng có thể chỉ dùng một.",
            arrows: [
              { from: "我生病了。", to: "因为我生病了，所以没上班。", why: "Nối lý do với kết quả." },
              { from: "因为有雨，所以没去。", to: "有雨，所以没去。", why: "Bỏ 因为 vẫn đúng." },
              { from: "所以有雨，因为没去。", to: "因为有雨，所以没去。", why: "因为 đi với lý do.", fix: true },
            ],
            ex: [["因为我喜欢白色啊！", "Vì con thích màu trắng mà!"]],
            build: [["因为", "vì"], ["没穿过，", "chưa mặc bao giờ"], ["所以", "nên"], ["要试试。", "phải thử"]], buildVi: "Vì chưa mặc bao giờ nên phải thử." },
        ],
        strokes: ["红", "试"],
      },
      {
        id: "3", time: "课文 3", zh: "绿色的更好看", tone: "lǜ sè de gèng hǎo kàn", title: "Cái màu xanh đẹp hơn", say: "绿色的更好看。", map: "绿色的", app: "Mua cặp",
        place: "Hai mẹ con đứng trước hàng cặp sách.", image: img("scene-3"), book: "Sách trang 33 và 34",
        dialogue: [
          ["xiaoxue", "妈妈，我想买个新书包。", "Mẹ ơi, con muốn mua cái cặp mới."],
          ["yixue", "好，那边卖书包，我们过去看看吧。", "Được, đằng kia bán cặp, mình qua xem đi."],
          ["xiaoxue", "这么多漂亮的书包！", "Nhiều cặp đẹp quá!"],
          ["yixue", "红色的、绿色的、黑色的，你想买哪个？", "Cái đỏ, cái xanh lá, cái đen, con muốn mua cái nào?"],
          ["xiaoxue", "绿色的吧。", "Cái xanh lá ạ."],
          ["yixue", "不错，我也觉得绿色的更好看。", "Được đấy, mẹ cũng thấy cái xanh lá đẹp hơn."],
        ],
        words: [
          { zh: "书包", py: "shūbāo", pos: "danh từ", vi: "cặp sách, ba lô", en: "schoolbag", hv: "thư bao", image: img("w-shubao"), ex: [["我的书包在椅子上。", "Cặp của tôi ở trên ghế."]] },
          { zh: "过去", py: "guòqù", pos: "động từ", vi: "đi qua đó", en: "go over", hv: "quá khứ", image: img("w-guoqu"), ex: [["我们过去看看吧。", "Mình qua đó xem đi."]] },
          { zh: "绿色", py: "lǜsè", pos: "danh từ", vi: "màu xanh lá", en: "green", hv: "lục sắc", image: img("w-lvse"), ex: [["那个绿色的杯子是我的。", "Cái cốc xanh lá kia là của tôi."]] },
          { zh: "黑色", py: "hēisè", pos: "danh từ", vi: "màu đen", en: "black", hv: "hắc sắc", image: img("w-heise"), ex: [["他有一条黑色的裤子。", "Anh ấy có một cái quần đen."]] },
          { zh: "更", py: "gèng", pos: "phó từ", vi: "càng, hơn nữa", en: "even more", hv: "cánh", image: img("w-geng"), ex: [["今天更冷。", "Hôm nay còn lạnh hơn."]] },
        ],
        grammar: [
          { title: "红色的: cái màu đỏ", formula: ["màu / của ai / loại gì", "的"], image: img("w-lvse"),
            vi: "Đã biết đang nói món gì thì bỏ tên món, giữ 的. 红色的书包 → 红色的.",
            arrows: [
              { from: "我要红色的书包。", to: "我要红色的。", why: "Cái màu đỏ." },
              { from: "还是买便宜的衣服吧。", to: "还是买便宜的吧。", why: "Cái rẻ." },
              { from: "我要红色。", to: "我要红色的。", why: "Chọn đồ thì phải có 的.", fix: true },
            ],
            ex: [["爸爸买的在这儿，妈妈买的在那儿。", "Cái bố mua ở đây, cái mẹ mua ở kia."]],
            build: [["我觉得", "mẹ thấy"], ["绿色的", "cái xanh lá"], ["更", "hơn"], ["好看。", "đẹp"]], buildVi: "Mẹ thấy cái xanh lá đẹp hơn." },
        ],
        strokes: ["绿", "黑"],
      },
      {
        id: "4", time: "课文 4", zh: "我也很好看", tone: "wǒ chuān hóng sè de yě hěn hǎo kàn", title: "Nhật ký của Tiểu Tuyết", say: "我穿红色的也很好看。", map: "小雪的一天", app: "Nhật ký",
        place: "Buổi tối, Lưu Tiểu Tuyết viết nhật ký trong phòng.", image: img("scene-4"), book: "Sách trang 35 và 36", letter: "Đọc trang nhật ký. Chạm vào từng câu để nghe.",
        dialogue: [
          ["xiaoxue", "我和妈妈去了一家商场。", "Mình và mẹ đi một trung tâm thương mại."],
          ["xiaoxue", "因为是新开的，所以这几天东西很便宜。", "Vì mới mở nên mấy hôm nay đồ rất rẻ."],
          ["xiaoxue", "商场里的衣服颜色很多。", "Quần áo ở đó có rất nhiều màu."],
          ["xiaoxue", "我没穿过红色的裤子，妈妈让我试了试，我觉得我穿红色的也很好看。", "Mình chưa mặc quần đỏ bao giờ, mẹ bảo mình thử, mình thấy mình mặc màu đỏ cũng rất đẹp."],
        ],
        words: [
          { zh: "颜色", py: "yánsè", pos: "danh từ", vi: "màu sắc", en: "color", hv: "nhan sắc", image: img("w-yanse"), ex: [["你喜欢什么颜色？", "Bạn thích màu gì?"]] },
        ],
        grammar: [],
        fill: [
          ["老师在教室里，你___找她吧。", "进去", "Cô giáo ở trong lớp, bạn vào tìm cô đi."],
          ["你已经有一___黑色的裤子了，别买了。", "条", "Bạn có một cái quần đen rồi, đừng mua nữa."],
          ["我来过这家___，它是一月新开的。", "商场", "Tôi từng đến trung tâm này, nó mới mở hồi tháng Một."],
          ["妈妈，你看见我的___了吗？", "书包", "Mẹ ơi, mẹ có thấy cặp của con không?"],
          ["你想买件什么___的衣服？", "颜色", "Bạn muốn mua áo màu gì?"],
        ],
        look: [
          { image: img("look-1"), zh: "她们___北京。", a: "去过", vi: "Họ từng đi Bắc Kinh." },
          { image: img("look-2"), zh: "这两个书包，我喜欢___，你呢？", a: "红色的", vi: "Hai cái cặp này, tôi thích cái đỏ, còn bạn?" },
          { image: img("look-3"), zh: "___，所以她没去上班。", a: "因为生病了", vi: "Vì bị ốm nên cô ấy không đi làm." },
          { image: img("look-4"), zh: "你看，学校就在那儿，我们___吧。", a: "过去", vi: "Bạn xem, trường ở ngay kia, mình qua đó đi." },
        ],
        pairTitle: "Hai người một cặp: người bán và người mua",
        pair: [["请问，你们有白色的裤子吗？", "Cho hỏi, ở đây có quần trắng không?"], ["有，您看看。红色的也很好看。", "Có ạ, chị xem đi. Cái đỏ cũng rất đẹp."], ["我没穿过红色的。我可以试试吗？", "Tôi chưa mặc màu đỏ bao giờ. Tôi thử được không?"], ["可以！您穿红色的更好看！", "Được ạ! Chị mặc màu đỏ còn đẹp hơn!"]],
        strokes: ["颜", "色"],
      },
    ],

    walk: {
      intro: "Một buổi mua sắm có sáu lần phải nói. Chọn câu đúng để đi tiếp.",
      got: "Mặc đẹp lắm!",
      stops: [
        { time: "Trước cửa", vi: "Nói mình chưa đến trung tâm này bao giờ.", a: "我没来过这家商场。", o: ["我没来这家商场过。", "我不来过这家商场。"] },
        { time: "Rủ mẹ vào", vi: "Mẹ đang đứng cùng con ở ngoài. Rủ mẹ vào.", a: "我们进去看看吧。", o: ["我们过来看看吧。", "我们回去看看吧。"] },
        { time: "Hàng quần", vi: "Nói muốn mua một cái quần.", a: "我想买条裤子。", o: ["我想买件裤子。", "我想买本裤子。"] },
        { time: "Cô bán hàng hỏi", vi: "Đỏ hay đen? Chọn cái đỏ.", a: "我要红色的。", o: ["我要红色。", "我要的红色。"] },
        { time: "Phòng thử đồ", vi: "Khuyên bạn mặc thử xem.", a: "你试试吧。", o: ["你试吧试。", "你试过吧了。"] },
        { time: "Trả tiền", vi: "Vì rẻ nên mua nhiều.", a: "因为便宜，所以买了很多。", o: ["所以便宜，因为买了很多。", "因为买了很多，所以便宜。"] },
      ],
      all: "Đủ sáu câu. Túi đồ đầy, ví vẫn còn!",
      some: "Được {n} chỗ rồi. Đi lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Kể việc từng làm, chưa từng làm.", "我没穿过红色的。"],
      ["Rủ ai đi vào, đi qua xem.", "我们进去看看吧。"],
      ["Nói lý do và kết quả.", "因为便宜，所以买了很多。"],
      ["Chọn món bằng màu.", "我要绿色的。"],
      ["Khen và so sánh nhẹ.", "红色的更好看。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Tôi từng đi Bắc Kinh.", a: "我去过北京。", o: ["我去北京过。", "我过去北京。"] },
      { id: "q2", l: 1, mode: "listen", say: "没来过，这是新开的。", q: "Nghe. Chỗ này thế nào?", a: "mới mở", o: ["từng đến rồi", "đóng cửa rồi"] },
      { id: "q3", l: 1, mode: "order", q: "Mình đến trung tâm này bao giờ chưa?", a: ["我们", "来过", "这家商场", "吗？"] },
      { id: "q4", l: 1, mode: "mc", q: "一___裤子", a: "条", o: ["件", "本"] },
      { id: "q5", l: 1, mode: "tone", say: "商场", q: "Nghe và chọn pinyin đúng.", a: "shāngchǎng", o: ["shāngcháng", "shàngchǎng"] },
      { id: "q6", l: 1, mode: "tf", q: "刘小雪想买条裤子。", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "Tôi chưa ăn sủi cảo bao giờ.", a: "我没吃过饺子。", o: ["我不吃过饺子。", "我没吃饺子过。"] },

      { id: "q8", l: 2, mode: "mc", q: "Bạn thử cái màu đỏ đi.", a: "你试试红色的吧。", o: ["你试红色吧试。", "你红色的试过。"] },
      { id: "q9", l: 2, mode: "listen", say: "因为我喜欢白色啊！", q: "Nghe. Vì sao mua đồ trắng?", a: "vì thích màu trắng", o: ["vì rẻ", "vì mẹ bảo mua"] },
      { id: "q10", l: 2, mode: "order", q: "Vì chưa mặc bao giờ nên phải thử.", a: ["因为", "没穿过，", "所以", "要试试。"] },
      { id: "q11", l: 2, mode: "mc", q: "___我生病了，所以没去上班。", a: "因为", o: ["所以", "还是"] },
      { id: "q12", l: 2, mode: "tone", say: "红色", q: "Nghe và chọn pinyin đúng.", a: "hóngsè", o: ["hōngsè", "hóngsě"] },
      { id: "q13", l: 2, mode: "tf", q: "刘小雪穿过红色的裤子。", a: "Sai", why: "她说：我没穿过红色的。" },
      { id: "q14", l: 2, mode: "mc", q: "今天有雨，___我没出去。", a: "所以", o: ["因为", "但是"] },

      { id: "q15", l: 3, mode: "mc", q: "Tôi muốn cái màu đen.", a: "我要黑色的。", o: ["我要黑色。", "我要的黑色。"] },
      { id: "q16", l: 3, mode: "listen", say: "不错，我也觉得绿色的更好看。", q: "Nghe. Mẹ thấy cái nào đẹp hơn?", a: "cái xanh lá", o: ["cái đỏ", "cái đen"] },
      { id: "q17", l: 3, mode: "order", q: "Đằng kia bán cặp, mình qua xem đi.", a: ["那边", "卖书包，", "我们过去", "看看吧。"] },
      { id: "q18", l: 3, mode: "mc", q: "昨天很冷，今天___冷。 (còn … hơn)", a: "更", o: ["过", "就"] },
      { id: "q19", l: 3, mode: "tone", say: "书包", q: "Nghe và chọn pinyin đúng.", a: "shūbāo", o: ["shúbāo", "shūbào"] },
      { id: "q20", l: 3, mode: "tf", q: "刘小雪想买绿色的书包。", a: "Đúng" },
      { id: "q21", l: 3, mode: "mc", q: "这件太贵了，还是买___吧。", a: "便宜的", o: ["便宜", "贵的"] },

      { id: "q22", l: 4, mode: "mc", q: "Bạn thích màu gì?", a: "你喜欢什么颜色？", o: ["你喜欢颜色什么？", "你颜色喜欢吗？"] },
      { id: "q23", l: 4, mode: "listen", say: "因为是新开的，所以这几天东西很便宜。", q: "Nghe. Đồ mấy hôm nay thế nào?", a: "rất rẻ", o: ["rất đắt", "rất ít"] },
      { id: "q24", l: 4, mode: "order", q: "Mẹ bảo mình thử xem.", a: ["妈妈", "让我", "试了试", "红色的。"] },
      { id: "q25", l: 4, mode: "mc", q: "Màu của lá cây:", a: "绿色", o: ["红色", "黑色"] },
      { id: "q26", l: 4, mode: "tone", say: "颜色", q: "Nghe và chọn pinyin đúng.", a: "yánsè", o: ["yǎnsè", "yánsě"] },
      { id: "q27", l: 4, mode: "tf", q: "商场里的衣服颜色很少。", a: "Sai", why: "衣服颜色很多。" },
      { id: "q28", l: 4, mode: "mc", q: "我去过中国 nghĩa là:", a: "Tôi từng đi Trung Quốc, giờ không ở đó", o: ["Tôi đang ở Trung Quốc", "Tôi sắp đi Trung Quốc"] },
    ],

    items: [["裤子", "条", "cái quần"], ["衣服", "件", "cái áo"], ["书包", "个", "cái cặp"]],
    colors: [["红色", "đỏ", "#cf1f36", "#ffc9d2"], ["白色", "trắng", "#ffffff", "#d8e3ea"], ["绿色", "xanh lá", "#2d8c4e", "#c3e9cf"], ["黑色", "đen", "#2b2630", "#cfcad6"]],
    why: [["因为没穿过，", "Vì chưa mặc bao giờ", "所以要试试。", "nên phải thử."], ["因为她生病了，", "Vì cô ấy ốm", "所以没去上班。", "nên không đi làm."], ["因为东西很便宜，", "Vì đồ rất rẻ", "所以买了很多。", "nên mua rất nhiều."], ["因为没去过他家，", "Vì chưa đến nhà anh ấy bao giờ", "所以让他来接我。", "nên nhờ anh ấy đến đón."]],
  };
  const U = window.PCA_UNIT;
  U.buy = (i, c) => `我想买这${U.items[i][1]}${U.colors[c][0]}的${U.items[i][0]}。`; U.buyVi = (i, c) => `Con muốn mua ${U.items[i][2]} màu ${U.colors[c][1]} này.`; U.short = (c) => `我想买${U.colors[c][0]}的。`;
  U.extraSay = [...U.items.flatMap((_, i) => U.colors.map((__, c) => U.buy(i, c))), ...U.colors.map((_, c) => U.short(c)), ...U.why.map((w) => w[0] + w[2]), ...U.why.map((w) => w[0])];
  /* Xiaoxue in the mirror: st = [trousers, top, bag] as colour numbers */
  U.doll = (st) => { const [p, t, b] = st.map((c) => U.colors[c][2]), L = "#3a0716"; return `<svg class="doll" viewBox="0 0 380 660" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><ellipse cx="190" cy="640" rx="120" ry="12" fill="#3a0716" opacity=".18"/>
    <g data-item="2" class="d-b"><path d="M96 232q-34 10-34 60v92q0 26 26 26h40V226z" fill="${b}" stroke="${L}" stroke-width="5" stroke-linejoin="round"/><path d="M66 330h44v50H66z" fill="${b}" stroke="${L}" stroke-width="4"/></g>
    <path d="M258 96q44 20 34 96-6 34-24 46-4-60-24-90z" fill="#2a1714"/><path d="M170 160h40v50h-40z" fill="#f0c39c"/>
    <path d="M112 372l-8 40q8 16 20 4l10-40zM268 372l8 40q-8 16-20 4l-10-40z" fill="#f0c39c"/>
    <path d="M142 612l-4 22h-24q-14 0-10-12l20-14zM238 612l4 22h24q14 0 10-12l-20-14z" fill="#fff" stroke="${L}" stroke-width="5" stroke-linejoin="round"/>
    <g data-item="0" class="d-p"><path d="M132 382h116l14 230h-52l-20-160-20 160h-52z" fill="${p}" stroke="${L}" stroke-width="5" stroke-linejoin="round"/><path d="M190 402v46M150 396q-2 18-16 20M230 396q2 18 16 20" stroke="${st[0] === 3 ? "#8d8596" : L}" stroke-width="3.500" fill="none"/></g>
    <g data-item="1" class="d-t"><path d="M152 204l38 18 38-18q34 6 42 38l14 134-36 6-8-74v84H140v-84l-8 74-36-6 14-134q8-32 42-38z" fill="${t}" stroke="${L}" stroke-width="5" stroke-linejoin="round"/><path d="M152 204q38 44 76 0" fill="none" stroke="${st[1] === 3 ? "#8d8596" : L}" stroke-width="4"/><path d="M190 300l8 16 18 3-13 12 3 18-16-8-16 8 3-18-13-12 18-3z" fill="${st[1] === 1 ? "#ffc9d2" : "#fff"}"/></g>
    <path d="M124 218q-8 80 2 128M256 218q8 80-2 128" stroke="${b}" stroke-width="13" fill="none"/><path d="M118 218q-8 80 2 128M131 218q-8 80 2 128M249 218q8 80-2 128M262 218q8 80-2 128" stroke="${L}" stroke-width="3" fill="none"/>
    <path d="M128 108q0-70 62-70t62 70q0 72-62 76-62-4-62-76z" fill="#f7d2b0"/><path d="M120 120q-14-96 70-98 84 2 72 98-10-44-40-54-50 30-92 18-6 14-10 36z" fill="#2a1714"/><path d="M254 74q24-6 24 14t-24 14z" fill="#cf1f36"/>
    <ellipse cx="165" cy="118" rx="6" ry="8.500" fill="#2a1714"/><ellipse cx="215" cy="118" rx="6" ry="8.500" fill="#2a1714"/><path d="M152 101q12-7 23-1M205 100q12-6 23 1" stroke="#2a1714" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M172 146q18 18 36 0-18 5-36 0z" fill="#a8103a"/><circle cx="150" cy="138" r="9" fill="#f3a693" opacity=".7"/><circle cx="230" cy="138" r="9" fill="#f3a693" opacity=".7"/></svg>`; };
})();
