/* HSK 3 Lesson 7, 那条裙子比短裤更好看. All content of the review page and the presentation. Source: 新HSK教程 3, pages 57–66. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk3-lesson7-flip-book", course: "HSK 3", lesson: "Bài 7",
      title: "那条裙子比短裤更好看", titlePy: "nà tiáo qún zi bǐ duǎn kù gèng hǎo kàn", titleVi: "Cái váy kia đẹp hơn quần soóc",
      hero: "甜极了！", line: "Quyển sách lật hai mảnh. Lật mảnh trên chọn việc, lật mảnh dưới chọn dáng, rồi nghe câu.",
      about: "走着去, 不比……, ……极了, 不但……而且……. Trang là quyển sách lật hai mảnh: ghép dáng đứng, ngồi, đi với việc đang làm. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#ffd42e", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a mix-and-match flip book cut in two strips", navigation: "slices of watermelon", signature: "flip the top strip for the action and the bottom strip for the pose; the two make a sentence with 着", fonts: ["Lemonada","LXGW WenKai GB","Andika"], palette: ["#ffd42e","#d4243d","#0f4d38","#fffdf3","#8fd3b0"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "决": "jué", "瓜": "guā", "而": "ér", "课文": "kè wén", "你好": "nǐ hǎo", "你们": "nǐ men", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "再": "zài", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "妈妈": "mā ma", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "多少": "duō shao", "两个": "liǎng gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "两": "liǎng", "百": "bǎi", "本": "běn", "书": "shū", "三": "sān", "五": "wǔ", "八": "bā", "今天": "jīn tiān", "喜欢": "xǐ huan", "不喜欢": "bù xǐ huan", "今": "jīn", "会": "huì", "新": "xīn", "去": "qù", "些": "xiē", "手机": "shǒu jī", "东西": "dōng xi", "非常": "fēi cháng", "怎么": "zěn me", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "店": "diàn", "电": "diàn", "学校": "xué xiào", "前": "qián", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "小雪": "Xiǎo xuě", "那": "nà", "边": "biān", "售货员": "shòu huò yuán", "钱": "qián", "这些": "zhè xiē", "块": "kuài", "水果": "shuǐ guǒ", "少": "shǎo", "一斤": "yì jīn", "苹果": "píng guǒ", "件": "jiàn", "这件": "zhè jiàn", "元": "yuán", "一百": "yì bǎi", "贵": "guì", "不贵": "bú guì", "穿": "chuān", "这家": "zhè jiā", "好看": "hǎo kàn", "不大": "bú dà", "好吃": "hǎo chī", "这本": "zhè běn", "这个": "zhè ge", "多少钱": "duō shao qián", "水": "shuǐ", "衣": "yī", "果": "guǒ", "中": "zhōng", "我们": "wǒ men", "他": "tā", "还": "hái", "岁": "suì", "做饭": "zuò fàn", "做": "zuò", "它": "tā", "饭": "fàn", "电话": "diàn huà", "他们": "tā men", "坐": "zuò", "里": "li", "上": "shàng", "到": "dào", "唱": "chàng", "歌": "gē", "唱歌": "chàng gē", "电视": "diàn shì", "看电视": "kàn diàn shì", "时候": "shí hou", "什么时候": "shén me shí hou", "车": "chē", "弟弟": "dì di", "昨天": "zuó tiān", "问": "wèn", "说": "shuō", "要": "yào", "姐姐": "jiě jie", "学生们": "xué shēng men", "觉": "jiào", "开": "kāi", "高": "gāo", "下": "xià", "漂亮": "piào liang", "了": "le", "有点儿": "yǒu diǎn r", "觉得": "jué de", "冷": "lěng", "雪": "xuě", "来": "lái", "一点儿": "yì diǎn r", "喝": "hē", "热": "rè", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "打": "dǎ", "家月": "Jiā yuè", "四": "sì", "月": "yuè", "问题": "wèn tí", "卖": "mài", "服务员": "fú wù yuán", "给": "gěi", "二十": "èr shí", "天中": "Tiān zhōng", "年": "nián", "写": "xiě", "都": "dōu", "话": "huà", "听": "tīng", "晚": "wǎn", "同学们": "tóng xué men", "哪个": "nǎ ge", "去年": "qù nián", "今年": "jīn nián", "晚上": "wǎn shang", "十五": "shí wǔ", "时": "shí", "点儿": "diǎn r", "叫": "jiào", "黄": "Huáng", "口": "kǒu", "现在": "xiàn zài", "家里": "jiā li", "游": "yóu", "帮": "bāng", "就": "jiù", "让": "ràng", "已经": "yǐ jīng", "教": "jiào", "但": "dàn", "啊": "a", "走": "zǒu", "起": "qǐ", "样": "yàng", "快": "kuài", "准备": "zhǔn bèi", "刘爷爷": "Liú yé ye", "得": "de", "比": "bǐ", "但是": "dàn shì", "门": "mén", "错": "cuò", "题": "tí", "这么": "zhè me", "送": "sòng", "色": "sè", "商场": "shāng chǎng", "条": "tiáo", "服": "fú", "鱼": "yú", "跑": "pǎo", "几个": "jǐ gè", "门口": "mén kǒu", "着": "zhe", "舒服": "shū fu", "几天": "jǐ tiān", "儿": "ér", "乐": "lè", "站": "zhàn", "网": "wǎng", "漂": "piào", "花": "huā", "小李": "Xiǎo Lǐ", "房": "fáng", "跳": "tiào", "舞": "wǔ", "远": "yuǎn", "起来": "qǐ lái", "跳舞": "tiào wǔ", "票": "piào", "长": "cháng", "一条": "yì tiáo", "想到": "xiǎng dào", "十块钱": "shí kuài qián", "的时候": "de shí hou", "商场里": "shāng chǎng li", "发": "fā", "饭馆": "fàn guǎn", "子": "zi", "短": "duǎn", "发现": "fā xiàn", "带": "dài", "方": "fāng", "行": "xíng", "又": "yòu", "员": "yuán", "双": "shuāng", "尝": "cháng", "用": "yòng", "选": "xuǎn", "方便": "fāng biàn", "打算": "dǎ suàn", "这么多": "zhè me duō", "咱们": "zán men", "换": "huàn", "挺": "tǐng", "自": "zì", "满": "mǎn", "骑": "qí", "一样": "yí yàng", "牛": "niú", "先": "xiān", "满意": "mǎn yì", "看着": "kàn zhe", "鞋": "xié", "音乐": "yīn yuè", "铁": "tiě", "高铁": "gāo tiě", "如果": "rú guǒ", "以前": "yǐ qián", "检票": "jiǎn piào", "准": "zhǔn", "游戏": "yóu xì", "作业": "zuò yè", "亮": "liàng", "很好": "hěn hǎo", "什": "shén", "么": "me", "刘": "Liú", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "我的": "wǒ de", "你的": "nǐ de", "你看": "nǐ kàn", "十二": "shí èr", "校": "xiào", "商": "shāng", "姐": "jiě",
      "夏天": "xià tiān", "冰水": "bīng shuǐ", "两双": "liǎng shuāng", "那条": "nà tiáo", "这条": "zhè tiáo", "这辆": "zhè liàng", "走着去": "zǒu zhe qù", "走着": "zǒu zhe", "坐着": "zuò zhe", "站着": "zhàn zhe", "吃着": "chī zhe", "八岁": "bā suì", "看起来": "kàn qi lai", "长高": "zhǎng gāo", "一家": "yì jiā", "自行车店": "zì xíng chē diàn", "新的": "xīn de", "一起": "yì qǐ", "一下": "yí xià", "不远": "bù yuǎn", "贵多少": "guì duō shao", "四百八十": "sì bǎi bā shí", "四百": "sì bǎi", "不比": "bù bǐ", "还是": "hái shi", "看看": "kàn kan", "那边": "nà bian", "买二送一": "mǎi èr sòng yī", "不甜不要钱": "bù tián bú yào qián", "不甜": "bù tián", "不要": "bú yào", "不错": "bú cuò", "怎么卖": "zěn me mài", "五块": "wǔ kuài", "一公斤": "yì gōng jīn", "尝尝": "cháng chang", "这块": "zhè kuài", "极了": "jí le", "甜极了": "tián jí le", "热极了": "rè jí le", "冰西瓜": "bīng xī guā", "挺甜的": "tǐng tián de", "大点儿的": "dà diǎn r de", "两斤": "liǎng jīn", "五毛": "wǔ máo", "不能": "bù néng", "这几天": "zhè jǐ tiān", "新家": "xīn jiā", "新问题": "xīn wèn tí", "房子": "fáng zi", "是时候": "shì shí hou", "一直": "yì zhí", "网上": "wǎng shàng", "没想到": "méi xiǎng dào", "用着": "yòng zhe", "有的": "yǒu de", "一声": "yì shēng", "好几个": "hǎo jǐ gè", "一雪": "Yī xuě", "写作业": "xiě zuò yè", "好听": "hǎo tīng", "汉语": "Hàn yǔ", "中文": "Zhōng wén", "跑得": "pǎo de", "唱得": "chàng de", "三十块": "sān shí kuài", "一百块": "yì bǎi kuài", "牛奶": "niú nǎi", "打电话": "dǎ diàn huà", "听音乐": "tīng yīn yuè", "衣服": "yī fu", "便宜": "pián yi", "辆": "liàng", "自行车": "zì xíng chē", "旧": "jiù", "矮": "ǎi", "试": "shì", "黄色": "huáng sè", "短裤": "duǎn kù", "大小": "dà xiǎo", "合适": "hé shì", "裙子": "qún zi", "更": "gèng", "决定": "jué dìng", "西瓜": "xī guā", "新鲜": "xīn xiān", "甜": "tián", "公斤": "gōng jīn", "冰": "bīng", "极": "jí", "斤": "jīn", "香蕉": "xiāng jiāo", "一共": "yí gòng", "毛": "máo", "结婚": "jié hūn", "不但": "bú dàn", "而且": "ér qiě", "声": "shēng", "开机": "kāi jī",
    },

    cast: {
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
      liuming: { zh: "刘明", vi: "Lưu Minh", image: "../_cast/assets/img/face-liuming.webp", voice: "zh-CN-YunyangNeural" },
      seller: { zh: "售货员", vi: "Người bán hàng", image: "../_cast/assets/img/face-seller.webp", voice: "zh-CN-XiaoxiaoNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "走着去", tone: "zǒu zhe qù", title: "Mua xe đạp mới", say: "商场不远，咱们可以走着去。", map: "走着去", app: "Xe cũ rồi",
        place: "Ở nhà, Vương Nhất Tuyết và Lưu Minh bàn chuyện đi mua sắm.", image: img("scene-1"), book: "Sách trang 58 và 59",
        dialogue: [
          ["yixue", "这辆自行车是小雪八岁的时候买的，看起来有点儿旧了。", "Xe đạp này mua lúc Tiểu Tuyết tám tuổi, trông hơi cũ rồi."],
          ["liuming", "是啊，她现在长高了，这辆车已经太矮了。", "Ừ, giờ con cao lên rồi, xe này thấp quá rồi."],
          ["yixue", "商场里开了一家自行车店，咱们给她买辆新的吧。", "Trong trung tâm thương mại mới mở tiệm xe đạp, mình mua cho con chiếc mới đi."],
          ["liuming", "好，咱们带小雪一起去，让她试一下。", "Được, mình đưa Tiểu Tuyết đi cùng, để con thử xem."],
          ["yixue", "那今天就去吧！我也想再看看衣服。咱们怎么去？", "Vậy đi hôm nay luôn đi! Em cũng muốn xem thêm quần áo. Mình đi bằng gì?"],
          ["liuming", "商场不远，咱们可以走着去。", "Trung tâm thương mại không xa, mình đi bộ được."],
        ],
        words: [
          { zh: "辆", py: "liàng", pos: "lượng từ", vi: "chiếc (xe)", en: "for vehicles", hv: "lượng", image: img("w-liang"), ex: [["门口有两辆车。", "Trước cửa có hai chiếc xe."]] },
          { zh: "自行车", py: "zìxíngchē", pos: "danh từ", vi: "xe đạp", en: "bicycle", hv: "tự hành xa", image: img("w-zixingche"), ex: [["她骑自行车去学校。", "Bạn ấy đạp xe đến trường."]] },
          { zh: "旧", py: "jiù", pos: "tính từ", vi: "cũ", en: "old", hv: "cựu", image: img("w-jiu"), ex: [["我的手机旧了。", "Điện thoại của tôi cũ rồi."]] },
          { zh: "矮", py: "ǎi", pos: "tính từ", vi: "thấp", en: "low; short", hv: "ải", image: img("w-ai"), ex: [["弟弟比我矮一点儿。", "Em trai thấp hơn tôi một chút."]] },
          { zh: "试", py: "shì", pos: "động từ", vi: "thử", en: "try", hv: "thí", image: img("w-shi"), ex: [["我可以试一下吗？", "Tôi thử một chút được không?"]] },
        ],
        grammar: [
          { title: "động từ + 着 + động từ: đang thế này mà làm việc kia", formula: ["ai", "động từ 1 + 着", "động từ 2"], image: img("scene-1"),
            vi: "着 cho biết dáng hoặc cách khi làm việc thứ hai.",
            arrows: [
              { from: "咱们走去商场。", to: "咱们走着去商场。", why: "Đi bằng cách đi bộ." },
              { from: "弟弟吃苹果，写作业。", to: "弟弟吃着苹果写作业。", why: "Vừa ăn vừa viết bài." },
              { from: "他们坐看着电视。", to: "他们坐着看电视。", why: "着 đứng sau động từ thứ nhất.", fix: true },
            ],
            ex: [["他们坐着看电视。", "Họ ngồi xem tivi."]],
            build: [["弟弟", "em trai"], ["吃着", "đang ăn"], ["苹果", "táo"], ["写作业。", "làm bài tập"]], buildVi: "Em trai vừa ăn táo vừa làm bài tập.",
          },
        ],
        strokes: ["旧", "车"],
      },
      {
        id: "2", time: "课文 2", zh: "裙子不比短裤贵", tone: "qún zi bù bǐ duǎn kù guì", title: "Váy hay quần soóc?", say: "那条裙子比短裤更好看。", map: "裙子不比短裤贵", app: "Chọn quần áo",
        place: "Ở trung tâm thương mại, mua xe đạp xong, Lưu Minh và Vương Nhất Tuyết chọn quần áo.", image: img("scene-2"), book: "Sách trang 59 đến 61",
        dialogue: [
          ["yixue", "你看我穿这条黄色的短裤好看吗？", "Anh xem em mặc cái quần soóc vàng này có đẹp không?"],
          ["liuming", "大小合适，但我觉得那条裙子比短裤更好看。", "Vừa người đấy, nhưng anh thấy cái váy kia đẹp hơn quần soóc."],
          ["yixue", "裙子比短裤贵一点儿。", "Váy đắt hơn quần soóc một chút."],
          ["liuming", "贵多少？", "Đắt hơn bao nhiêu?"],
          ["yixue", "裙子四百八十，短裤四百。", "Váy bốn trăm tám, quần soóc bốn trăm."],
          ["liuming", "裙子不比短裤贵多少，还是买裙子吧，你穿裙子更好看。", "Váy có đắt hơn quần soóc bao nhiêu đâu, mua váy đi, em mặc váy đẹp hơn."],
          ["yixue", "我多看看再决定。你看，那边有买二送一！", "Em xem thêm rồi quyết định. Anh nhìn kìa, đằng kia có mua hai tặng một!"],
        ],
        words: [
          { zh: "黄色", py: "huángsè", pos: "danh từ", vi: "màu vàng", en: "yellow", hv: "hoàng sắc", image: img("w-huangse"), ex: [["黄色的花很漂亮。", "Hoa màu vàng rất đẹp."]] },
          { zh: "短裤", py: "duǎnkù", pos: "danh từ", vi: "quần soóc", en: "shorts", hv: "đoản khố", image: img("w-duanku"), ex: [["夏天我喜欢穿短裤。", "Mùa hè tôi thích mặc quần soóc."]] },
          { zh: "大小", py: "dàxiǎo", pos: "danh từ", vi: "cỡ, kích thước", en: "size", hv: "đại tiểu", image: img("w-daxiao"), ex: [["这两双鞋大小一样。", "Hai đôi giày này cùng cỡ."]] },
          { zh: "合适", py: "héshì", pos: "tính từ", vi: "vừa, hợp", en: "suitable", hv: "hợp thích", image: img("w-heshi"), ex: [["这件衣服很合适。", "Cái áo này rất vừa."]] },
          { zh: "裙子", py: "qúnzi", pos: "danh từ", vi: "váy", en: "skirt", hv: "quần tử", image: img("w-qunzi"), ex: [["妈妈买了一条裙子。", "Mẹ mua một cái váy."]] },
          { zh: "更", py: "gèng", pos: "phó từ", vi: "càng, … hơn nữa", en: "even more", hv: "cánh", image: img("w-geng"), ex: [["今天比昨天更冷。", "Hôm nay còn lạnh hơn hôm qua."]] },
          { zh: "决定", py: "juédìng", pos: "động từ, danh từ", vi: "quyết định", en: "decide; decision", hv: "quyết định", image: img("w-jueding"), ex: [["我决定买这个。", "Tôi quyết định mua cái này."]] },
        ],
        grammar: [
          { title: "A 不比 B …: A cũng chẳng … hơn B", formula: ["A", "不比", "B", "tính từ", "(多少)"], image: img("scene-2"),
            vi: "Hai bên gần như nhau. Hay dùng khi không đồng ý với điều người khác vừa nói.",
            arrows: [
              { from: "裙子四百八十，短裤四百。", to: "裙子不比短裤贵多少。", why: "Có đắt hơn mấy đâu." },
              { from: "他的中文很好，你的也很好。", to: "他的中文不比你好。", why: "Hai người ngang nhau." },
              { from: "裙子比短裤不贵多少。", to: "裙子不比短裤贵多少。", why: "不 đứng trước 比.", fix: true },
            ],
            ex: [["他跑得不比我快多少。", "Cậu ấy chạy cũng chẳng nhanh hơn tôi là bao."]],
            build: [["裙子", "váy"], ["不比", "chẳng hơn"], ["短裤", "quần soóc"], ["贵", "đắt"], ["多少。", "bao nhiêu"]], buildVi: "Váy chẳng đắt hơn quần soóc bao nhiêu.",
          },
        ],
        chain: { frame: "裙子不比短裤___多少。", vi: "Chẳng hơn bao nhiêu", title: "Cái váy chẳng … hơn bao nhiêu", items: [["贵", "Váy chẳng đắt hơn quần soóc bao nhiêu."], ["便宜", "Váy chẳng rẻ hơn quần soóc bao nhiêu."], ["大", "Váy chẳng to hơn quần soóc bao nhiêu."], ["新", "Váy chẳng mới hơn quần soóc bao nhiêu."]] },
        strokes: ["更", "决"],
      },
      {
        id: "3", time: "课文 3", zh: "甜极了", tone: "tián jí le", title: "Mua dưa hấu", say: "您先尝尝这块冰西瓜，甜极了！", map: "甜极了", app: "Quầy hoa quả",
        place: "Ở cửa hàng, Vương Nhất Tuyết đang mua hoa quả.", image: img("scene-3"), book: "Sách trang 61 đến 63",
        dialogue: [
          ["seller", "西瓜又大又新鲜，不甜不要钱！", "Dưa hấu vừa to vừa tươi, không ngọt không lấy tiền!"],
          ["yixue", "西瓜看起来不错，怎么卖？", "Dưa hấu trông ngon đấy, bán thế nào?"],
          ["seller", "五块钱一公斤。来，您先尝尝这块冰西瓜，甜极了！", "Năm tệ một cân. Nào, chị nếm thử miếng dưa hấu lạnh này, ngọt cực kỳ!"],
          ["yixue", "是挺甜的！帮我选个大点儿的，再来两斤香蕉。", "Ngọt thật! Chọn giúp tôi quả to một chút, thêm một cân chuối nữa."],
          ["seller", "一共五十八块五毛。", "Tổng cộng năm mươi tám tệ rưỡi."],
          ["yixue", "我买了这么多，便宜点儿吧。", "Tôi mua nhiều thế này, bớt chút đi."],
          ["seller", "您给我五十五吧，不能再便宜了。", "Chị đưa năm mươi lăm tệ thôi, không bớt thêm được nữa đâu."],
        ],
        words: [
          { zh: "西瓜", py: "xīguā", pos: "danh từ", vi: "dưa hấu", en: "watermelon", hv: "tây qua", image: img("w-xigua"), ex: [["夏天要吃西瓜。", "Mùa hè phải ăn dưa hấu."]] },
          { zh: "新鲜", py: "xīnxiān", pos: "tính từ", vi: "tươi", en: "fresh", hv: "tân tiên", image: img("w-xinxian"), ex: [["这条鱼很新鲜。", "Con cá này rất tươi."]] },
          { zh: "甜", py: "tián", pos: "tính từ", vi: "ngọt", en: "sweet", hv: "điềm", image: img("w-tian"), ex: [["我不喜欢吃太甜的。", "Tôi không thích ăn đồ quá ngọt."]] },
          { zh: "公斤", py: "gōngjīn", pos: "lượng từ", vi: "cân, ki lô gam", en: "kilogram", hv: "công cân", image: img("w-gongjin"), ex: [["苹果十块钱一公斤。", "Táo mười tệ một cân."]] },
          { zh: "冰", py: "bīng", pos: "động từ, danh từ", vi: "ướp lạnh; đá", en: "freeze; ice", hv: "băng", image: img("w-bing"), ex: [["我想喝冰水。", "Tôi muốn uống nước đá."]] },
          { zh: "极", py: "jí", pos: "phó từ", vi: "cực, vô cùng", en: "extremely", hv: "cực", image: img("w-ji"), ex: [["今天热极了。", "Hôm nay nóng kinh khủng."]] },
          { zh: "斤", py: "jīn", pos: "lượng từ", vi: "nửa ki lô gam", en: "half a kilogram", hv: "cân", image: img("w-jin"), ex: [["我买两斤苹果。", "Tôi mua một cân táo."]] },
          { zh: "香蕉", py: "xiāngjiāo", pos: "danh từ", vi: "chuối", en: "banana", hv: "hương tiêu", image: img("w-xiangjiao"), ex: [["香蕉多少钱一斤？", "Chuối bao nhiêu tiền nửa cân?"]] },
          { zh: "一共", py: "yígòng", pos: "phó từ", vi: "tổng cộng", en: "in all", hv: "nhất cộng", image: img("w-yigong"), ex: [["我们一共八个人。", "Chúng tôi tổng cộng tám người."]] },
          { zh: "毛", py: "máo", pos: "lượng từ", vi: "hào (một phần mười tệ)", en: "a tenth of a yuan", hv: "mao", image: img("w-mao"), ex: [["这个五毛钱。", "Cái này năm hào."]] },
        ],
        grammar: [
          { title: "tính từ + 极了: … cực kỳ", formula: ["ai / cái gì", "tính từ / 喜欢", "极了"], image: img("w-ji"),
            vi: "Khen hoặc than hết mức. 极了 đứng cuối, phía trước không dùng 很.",
            arrows: [
              { from: "这块西瓜非常甜。", to: "这块西瓜甜极了。", why: "Ngọt cực kỳ." },
              { from: "这本书我非常喜欢。", to: "这本书我喜欢极了。", why: "Đi được với 喜欢." },
              { from: "今天很热极了。", to: "今天热极了。", why: "Đã có 极了 thì bỏ 很.", fix: true },
            ],
            ex: [["今年夏天热极了。", "Mùa hè năm nay nóng kinh khủng."]],
            build: [["这块", "miếng này"], ["冰西瓜", "dưa hấu lạnh"], ["甜", "ngọt"], ["极了！", "cực kỳ"]], buildVi: "Miếng dưa hấu lạnh này ngọt cực kỳ!",
          },
        ],
        strokes: ["甜", "瓜"],
      },
      {
        id: "4", time: "课文 4", zh: "不但便宜，而且方便", tone: "bú dàn pián yi, ér qiě fāng biàn", title: "Chọn tivi mới", say: "现在的电视不但便宜，而且用着非常方便。", map: "不但便宜，而且方便", app: "Tivi nhỏ quá",
        place: "Ở nhà, Lưu Minh đang xem tivi.", image: img("scene-4"), book: "Sách trang 63 đến 66", letter: "lời kể của Lưu Minh",
        dialogue: [
          ["liuming", "这几天我们在新家坐着看电视的时候，又发现了新问题。房子大了，电视看起来就有点儿小。", "Mấy hôm nay ngồi xem tivi ở nhà mới, chúng tôi lại phát hiện vấn đề mới. Nhà rộng ra thì tivi trông hơi nhỏ."],
          ["liuming", "这个电视是我们结婚时买的，是时候换个新电视了。", "Tivi này mua lúc chúng tôi cưới, đến lúc đổi cái mới rồi."],
          ["liuming", "今天我一直在网上选电视，没想到，现在的电视不但便宜，而且用着非常方便，有的电视叫它一声就能开机。", "Hôm nay tôi chọn tivi trên mạng suốt, không ngờ tivi bây giờ không những rẻ mà còn dùng rất tiện, có cái gọi một tiếng là bật được."],
          ["liuming", "我看了好几个，都很满意，晚上让一雪来决定吧。", "Tôi xem mấy cái liền, cái nào cũng ưng, tối nay để Nhất Tuyết quyết định vậy."],
        ],
        words: [
          { zh: "结婚", py: "jiéhūn", pos: "động từ", vi: "kết hôn", en: "marry", hv: "kết hôn", image: img("w-jiehun"), ex: [["他们去年结婚了。", "Họ cưới năm ngoái."]] },
          { zh: "不但", py: "búdàn", pos: "liên từ", vi: "không những", en: "not only", hv: "bất đãn", image: img("w-budan"), ex: [["她不但会唱歌，而且会跳舞。", "Bạn ấy không những biết hát mà còn biết múa."]] },
          { zh: "而且", py: "érqiě", pos: "liên từ", vi: "mà còn", en: "but also", hv: "nhi thả", image: img("w-erqie"), ex: [["这家饭馆便宜，而且好吃。", "Quán này rẻ mà lại ngon."]] },
          { zh: "声", py: "shēng", pos: "lượng từ, danh từ", vi: "tiếng (gọi), âm thanh", en: "for sounds; sound", hv: "thanh", image: img("w-sheng"), ex: [["你叫他一声吧。", "Bạn gọi anh ấy một tiếng đi."]] },
          { zh: "开机", py: "kāijī", pos: "động từ", vi: "bật máy", en: "power on", hv: "khai cơ", image: img("w-kaiji"), ex: [["我的手机不能开机了。", "Điện thoại của tôi không bật lên được nữa."]] },
        ],
        grammar: [
          { title: "不但……，而且……: không những … mà còn …", formula: ["ai", "不但 + điều 1", "而且 + điều 2"], image: img("w-erqie"),
            vi: "Hai vế cùng một người thì 不但 đứng sau người đó. Khác người thì 不但 đứng đầu câu.",
            arrows: [
              { from: "家月喜欢唱歌，唱得也很好听。", to: "家月不但喜欢唱歌，而且唱得很好听。", why: "Cùng một người." },
              { from: "家月会说汉语，天中也会说汉语。", to: "不但家月会说汉语，而且天中也会说汉语。", why: "Hai người khác nhau." },
              { from: "不但这个电视便宜，而且很方便。", to: "这个电视不但便宜，而且很方便。", why: "Cùng một cái tivi thì 不但 đứng sau.", fix: true },
            ],
            ex: [["高铁不但快，而且很舒服。", "Tàu cao tốc không những nhanh mà còn rất thoải mái."]],
            build: [["现在的电视", "tivi bây giờ"], ["不但", "không những"], ["便宜，", "rẻ"], ["而且", "mà còn"], ["很方便。", "rất tiện"]], buildVi: "Tivi bây giờ không những rẻ mà còn rất tiện.",
          },
        ],
        fill: [
          ["你的手机很___，买个新的吧。", "旧", "Điện thoại của bạn cũ lắm rồi, mua cái mới đi."],
          ["她比我大两岁，但是比我还___一点儿。", "矮", "Chị ấy hơn tôi hai tuổi nhưng còn thấp hơn tôi một chút."],
          ["这条短裤比那条___合适，买这条吧。", "更", "Cái quần soóc này vừa hơn cái kia, mua cái này đi."],
          ["你们两个准备什么时候___？", "结婚", "Hai bạn định bao giờ cưới?"],
          ["苹果八块，香蕉十二块，___二十块。", "一共", "Táo tám tệ, chuối mười hai tệ, tổng cộng hai mươi tệ."],
        ],
        look: [
          { image: img("look-1"), zh: "你觉得哪双鞋更___？", a: "好看", vi: "Bạn thấy đôi giày nào đẹp hơn?" },
          { image: img("look-2"), zh: "今天的西瓜___新鲜，而且很便宜。", a: "不但", vi: "Dưa hấu hôm nay không những tươi mà còn rẻ." },
          { image: img("look-3"), zh: "你叫它一___，电视就开机了。", a: "声", vi: "Bạn gọi nó một tiếng là tivi bật lên." },
          { image: img("look-4"), zh: "妈妈站___做饭，姐姐坐着喝牛奶。", a: "着", vi: "Mẹ đứng nấu cơm, chị ngồi uống sữa." },
        ],
        pairTitle: "Bạn thích mua đồ ở đâu?",
        pair: [["你喜欢在网上买东西吗？", "Bạn thích mua đồ trên mạng không?"], ["喜欢，网上不但便宜，而且方便。", "Thích, trên mạng không những rẻ mà còn tiện."], ["我更喜欢去商场，可以试一下。", "Mình thích đi trung tâm thương mại hơn, được thử."], ["商场不远，咱们走着去吧！", "Trung tâm thương mại không xa, mình đi bộ đi!"]],
        strokes: ["声", "而"],
      },
    ],

    walk: {
      intro: "Một ngày mua sắm. Mỗi câu đúng được một miếng dưa hấu.", got: "Thêm một miếng dưa!",
      stops: [
        { time: "Ở nhà", vi: "Nói đi bộ đến đó được.", a: "咱们可以走着去。", o: ["咱们可以走去着。","咱们着走可以去。"] },
        { time: "Tiệm quần áo", vi: "Nói cái váy kia đẹp hơn.", a: "那条裙子更好看。", o: ["那条裙子好看更。","更那条裙子好看。"] },
        { time: "Xem giá", vi: "Nói váy chẳng đắt hơn bao nhiêu.", a: "裙子不比短裤贵多少。", o: ["裙子比短裤不贵多少。","裙子比不短裤贵多少。"] },
        { time: "Quầy dưa", vi: "Khen dưa ngọt cực kỳ.", a: "西瓜甜极了！", o: ["西瓜很甜极了！","西瓜极了甜！"] },
        { time: "Trả tiền", vi: "Hỏi bớt một chút được không.", a: "便宜点儿吧。", o: ["点儿便宜吧。","贵点儿吧。"] },
        { time: "Xem tivi mới", vi: "Khen vừa rẻ lại còn tiện.", a: "这个电视不但便宜，而且方便。", o: ["不但这个电视便宜，而且方便。","这个电视而且便宜，不但方便。"] },
      ],
      all: "Đủ sáu miếng dưa. Cả nhà ăn thôi!", some: "Mới được {n} miếng dưa. Đi lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Nói vừa ở dáng này vừa làm việc kia.", "他们坐着看电视。"],
      ["So sánh hai món đồ.", "裙子不比短裤贵多少。"],
      ["Khen hết mức.", "这块西瓜甜极了！"],
      ["Hỏi giá, trả giá.", "西瓜怎么卖？便宜点儿吧。"],
      ["Nói không những … mà còn ….", "高铁不但快，而且很舒服。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Mình đi bộ đến đó đi.", a: "咱们走着去吧。", o: ["咱们走去着吧。","咱们着走去吧。"] },
      { id: "q2", l: 1, mode: "listen", say: "这辆自行车是小雪八岁的时候买的。", q: "Nghe. Xe đạp mua lúc Tiểu Tuyết mấy tuổi?", a: "tám tuổi", o: ["mười tuổi","năm tuổi"] },
      { id: "q3", l: 1, mode: "order", q: "Em trai vừa ăn táo vừa làm bài tập.", a: ["弟弟","吃着","苹果","写作业。"] },
      { id: "q4", l: 1, mode: "mc", q: "门口有三___自行车。", a: "辆", o: ["条","斤"] },
      { id: "q5", l: 1, mode: "tone", say: "自行车", q: "Nghe và chọn pinyin đúng.", a: "zìxíngchē", o: ["zǐxíngchē","zìxīngchē"] },
      { id: "q6", l: 1, mode: "tf", q: "他们打算走着去商场。", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "我的手机太___了，想买新的。", a: "旧", o: ["矮","甜"] },
      { id: "q8", l: 2, mode: "mc", q: "Váy chẳng đắt hơn quần soóc bao nhiêu.", a: "裙子不比短裤贵多少。", o: ["裙子比短裤不贵多少。","裙子比短裤贵不多少。"] },
      { id: "q9", l: 2, mode: "listen", say: "裙子四百八十，短裤四百。", q: "Nghe. Váy đắt hơn quần soóc bao nhiêu?", a: "tám mươi tệ", o: ["mười tám tệ","tám tệ"] },
      { id: "q10", l: 2, mode: "order", q: "Hôm nay còn lạnh hơn hôm qua.", a: ["今天","比","昨天","更冷。"] },
      { id: "q11", l: 2, mode: "mc", q: "这件衣服不大也不小，很___。", a: "合适", o: ["新鲜","决定"] },
      { id: "q12", l: 2, mode: "tone", say: "裙子", q: "Nghe và chọn pinyin đúng.", a: "qúnzi", o: ["qūnzi","qùnzi"] },
      { id: "q13", l: 2, mode: "tf", q: "一雪已经买了那条裙子。", a: "Sai", why: "她说：我多看看再决定。" },
      { id: "q14", l: 2, mode: "mc", q: "Cái nào mặc mùa hè?", a: "短裤", o: ["香蕉","自行车"] },
      { id: "q15", l: 3, mode: "mc", q: "Miếng dưa hấu này ngọt cực kỳ.", a: "这块西瓜甜极了。", o: ["这块西瓜很甜极了。","这块西瓜极了甜。"] },
      { id: "q16", l: 3, mode: "listen", say: "您给我五十五吧，不能再便宜了。", q: "Nghe. Trả bao nhiêu tiền?", a: "55 tệ", o: ["58 tệ rưỡi","50 tệ"] },
      { id: "q17", l: 3, mode: "order", q: "Tổng cộng ba mươi tệ.", a: ["这些水果","一共","三十块。"] },
      { id: "q18", l: 3, mode: "mc", q: "一公斤是几斤？", a: "两斤", o: ["一斤","十斤"] },
      { id: "q19", l: 3, mode: "tone", say: "新鲜", q: "Nghe và chọn pinyin đúng.", a: "xīnxiān", o: ["xīnxiǎn","xìnxiān"] },
      { id: "q20", l: 3, mode: "tf", q: "西瓜五块钱一斤。", a: "Sai", why: "五块钱一公斤。" },
      { id: "q21", l: 3, mode: "mc", q: "夏天太热了，我想喝___水。", a: "冰", o: ["毛","声"] },
      { id: "q22", l: 4, mode: "mc", q: "Tàu cao tốc không những nhanh mà còn thoải mái.", a: "高铁不但快，而且很舒服。", o: ["不但高铁快，而且很舒服。","高铁而且快，不但很舒服。"] },
      { id: "q23", l: 4, mode: "listen", say: "这个电视是我们结婚时买的。", q: "Nghe. Tivi mua khi nào?", a: "lúc cưới", o: ["lúc chuyển nhà","hôm nay"] },
      { id: "q24", l: 4, mode: "order", q: "Bạn ấy không những biết hát mà còn biết múa.", a: ["她","不但","会唱歌，","而且","会跳舞。"] },
      { id: "q25", l: 4, mode: "mc", q: "叫电视一声，它就能___。", a: "开机", o: ["结婚","检票"] },
      { id: "q26", l: 4, mode: "tone", say: "结婚", q: "Nghe và chọn pinyin đúng.", a: "jiéhūn", o: ["jiēhūn","jiéhún"] },
      { id: "q27", l: 4, mode: "tf", q: "刘明觉得家里的电视有点儿小。", a: "Đúng" },
      { id: "q28", l: 4, mode: "mc", q: "这家饭馆便宜，___很好吃。", a: "而且", o: ["如果","以前"] },
    ],

    /* the flip book: top strip = what, bottom strip = how */
    acts: [["吃西瓜", "ăn dưa hấu"], ["看电视", "xem tivi"], ["喝牛奶", "uống sữa"], ["打电话", "gọi điện thoại"], ["听音乐", "nghe nhạc"]],
    ways: [["站着", "đứng"], ["坐着", "ngồi"], ["走着", "vừa đi vừa"]],
  };
  const U = window.PCA_UNIT, G = "#0f4d38", R = "#d4243d", Y = "#ffd42e", M = "#8fd3b0", SK = "#f6c9a6", W = "#fffdf3";
  U.mix = (a, w) => [`小雪${U.ways[w][0]}${U.acts[a][0]}。`, `Tiểu Tuyết ${U.ways[w][1]} ${U.acts[a][1]}.`];
  U.extraSay = [...U.acts.flatMap((_, a) => U.ways.map((_, w) => U.mix(a, w)[0])), "走着去吧！", "哪个更好看？", "甜极了！", "又便宜又方便！", "买二送一！", "她在做什么？", "裙子比短裤贵一点儿。", "裙子不比短裤贵多少。", "西瓜比香蕉便宜一点儿。", "西瓜不比香蕉便宜多少。", "这辆车比那辆贵一点儿。", "这辆车不比那辆贵多少。"];
  /* the girl: waist at 320,300. top strip 640 x 300, bottom strip 640 x 260 */
  const arm = (d) => `<path d="${d}" fill="none" stroke="${SK}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/>`, sleeve = (d) => `<path d="${d}" fill="none" stroke="${W}" stroke-width="42" stroke-linecap="round"/>`;
  const slice = (x, y, k, r) => `<g transform="translate(${x} ${y}) rotate(${r || 0}) scale(${k})"><path d="M-70 0a70 70 0 00140 0z" fill="${G}"/><path d="M-62 0a62 62 0 00124 0z" fill="${W}"/><path d="M-55 0a55 55 0 00110 0z" fill="${R}"/><path d="M-26 16v10M0 24v12M26 16v10" stroke="${G}" stroke-width="7" stroke-linecap="round"/></g>`;
  const torso = `<path d="M258 300V214q0-30 32-30h60q32 0 32 30v86z" fill="${W}"/><path d="M304 160h32v34q-16 14-32 0z" fill="${SK}"/>`;
  const head = (mouth) => `<path d="M362 62q66 6 52 104-8 26-22 8 6-54-42-76z" fill="${G}"/><circle cx="320" cy="108" r="60" fill="${SK}"/><path d="M256 116q-10-78 64-78t64 78q-10-34-44-44-30 26-84 44z" fill="${G}"/><circle cx="298" cy="112" r="5.500" fill="${G}"/><circle cx="342" cy="112" r="5.500" fill="${G}"/><circle cx="282" cy="130" r="9" fill="${R}" opacity=".3"/><circle cx="358" cy="130" r="9" fill="${R}" opacity=".3"/>${mouth ? `<path d="M306 134q14 14 28 0" fill="none" stroke="${G}" stroke-width="5" stroke-linecap="round"/>` : ""}`;
  const TOP = [
    `${torso}${head(0)}${sleeve("M272 212l-22 40")}${sleeve("M368 212l22 40")}${arm("M248 256l-14 14 34-70")}${arm("M392 256l14 14-34-70")}${slice(320, 142, 1.250)}`,
    `<path d="M30 60h150v110H30zM92 170h26v24H92zM70 190h70v12H70z" fill="${G}"/><path d="M42 72h126v86H42z" fill="${M}"/><path d="M42 158l42-50 30 32 22-20 32 38z" fill="${R}"/><circle cx="140" cy="94" r="11" fill="${W}"/>${torso}${head(1)}${sleeve("M272 212l-22 38")}${sleeve("M368 212l12 50")}${arm("M248 254l-32-18")}${arm("M382 266l-4 34")}<path d="M206 206l20 10-14 34-20-10z" fill="${R}"/>`,
    `${torso}${head(0)}${sleeve("M272 212l-14 46")}${sleeve("M368 212l22 40")}${arm("M256 266l4 34")}${arm("M392 256l8 10-50-64")}<path d="M296 138h50l-6 74h-38z" fill="${W}" stroke="${G}" stroke-width="5"/><path d="M299 162h44l-5 47h-34z" fill="${M}"/>`,
    `${torso}${head(1)}${sleeve("M272 212l-14 46")}${sleeve("M368 212l26 34")}${arm("M256 266l4 34")}${arm("M396 250l30-10-34-84")}<path d="M376 96l22-6 16 66-22 6z" fill="${R}"/><path d="M430 90q16 24 6 52M452 76q26 38 10 80" fill="none" stroke="${G}" stroke-width="6" stroke-linecap="round"/>`,
    `${torso}${head(1)}<path d="M256 112q-6-84 64-84t64 84" fill="none" stroke="${R}" stroke-width="12"/><path d="M242 92h24v46h-24zM374 92h24v46h-24z" fill="${R}"/>${sleeve("M272 212l-26 30")}${sleeve("M368 212l26 30")}${arm("M242 246l-20 8")}${arm("M398 246l20 8")}<g fill="${G}"><path d="M150 96v52h-8v-52l44-12v48h-8V96z"/><circle cx="138" cy="150" r="12"/><circle cx="174" cy="134" r="12"/><path d="M486 60v46h-8V56z"/><circle cx="474" cy="108" r="12"/></g>`,
  ];
  const skirt = (w) => `<path d="M258 0h124l${w} 96H${258 - w}z" fill="${R}"/><path d="M258 0h124v16H258z" fill="${G}"/>`, shoe = (x, y, r) => `<path transform="translate(${x} ${y}) rotate(${r || 0})" d="M-18-14h30q26 4 28 24h-58z" fill="${G}"/>`, leg = (d) => `<path d="${d}" fill="none" stroke="${SK}" stroke-width="32" stroke-linejoin="round"/>`;
  const LOW = [
    `<path d="M170 232h300v28H170z" fill="${G}" opacity=".16"/>${leg("M294 80v146")}${leg("M346 80v146")}${shoe(292, 236)}${shoe(344, 236)}${skirt(34)}`,
    `<path d="M120 0h400v70H120zM96 60q0-24 26-24t26 24v150H96zM492 60q0-24 26-24t26 24v150h-52z" fill="${M}"/><path d="M148 92h344v84H148z" fill="${G}" opacity=".85"/><path d="M112 206h26v44h-26zM502 206h26v44h-26z" fill="${G}"/><path d="M148 92h344v26H148z" fill="${M}"/>${leg("M288 96v128")}${leg("M352 96v128")}${shoe(286, 236)}${shoe(350, 236)}<path d="M258 0h124l26 76q-88 30-176 0z" fill="${R}"/><path d="M258 0h124v16H258z" fill="${G}"/>`,
    `<path d="M60 244h70M190 244h70M430 244h70M560 244h40" stroke="${G}" stroke-width="8" stroke-linecap="round" opacity=".4"/>${leg("M300 80l-34 74-62 46")}${leg("M344 80l58 72 6 74")}${shoe(196, 208, 50)}${shoe(406, 236)}${skirt(48)}`,
  ];
  U.strip = (top, i) => `<svg viewBox="0 0 640 ${top ? 300 : 260}" preserveAspectRatio="xMidY${top ? "Max" : "Min"} meet" aria-hidden="true">${top ? TOP[i] : LOW[i]}</svg>`;
  /* things with a price */
  U.goods = { skirt: `<svg viewBox="0 0 200 150" aria-hidden="true"><path d="M70 20h60l44 110H26z" fill="${R}"/><path d="M70 12h60v18H70z" fill="${G}"/><path d="M86 40L66 128M114 40l20 88M100 40v88" stroke="${G}" stroke-width="4" opacity=".4"/></svg>`, shorts: `<svg viewBox="0 0 200 150" aria-hidden="true"><path d="M48 20h104l14 104h-54l-12-56-12 56H34z" fill="#fff"/><path d="M52 24h96l13 96h-46l-15-66-15 66H39z" fill="${Y}"/><path d="M48 12h104v18H48z" fill="${G}"/></svg>`, melon: `<svg viewBox="0 0 200 150" aria-hidden="true"><ellipse cx="100" cy="78" rx="80" ry="64" fill="${G}"/><path d="M60 26q-24 52 0 104M100 14v128M140 26q24 52 0 104" fill="none" stroke="${M}" stroke-width="9"/></svg>`, banana: `<svg viewBox="0 0 200 150" aria-hidden="true"><path d="M96 14q-90 40-60 116 60 0 76-112zM104 14q-20 90 30 122 40-44-14-122zM112 16q10 70 74 84 10-56-60-88z" fill="${Y}" stroke="${G}" stroke-width="5" stroke-linejoin="round"/><path d="M92 4h32v18H92z" fill="${G}"/></svg>`, bike: (c) => `<svg viewBox="0 0 200 150" aria-hidden="true"><g fill="none" stroke="${G}" stroke-width="8"><circle cx="48" cy="104" r="36"/><circle cx="152" cy="104" r="36"/></g><path d="M48 104l34-58h54l-40 58zM82 46l14 58M152 104l-20-78h18M70 36h24" fill="none" stroke="${c}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/></svg>` };
})();
