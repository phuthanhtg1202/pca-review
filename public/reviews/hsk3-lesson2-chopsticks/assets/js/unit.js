/* HSK 3 Lesson 2, 你们想吃什么就点什么. All content of the review page and the presentation. Source: 新HSK教程 3, pages 10–18. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk3-lesson2-chopsticks", course: "HSK 3", lesson: "Bài 2",
      title: "你们想吃什么就点什么", titlePy: "nǐ men xiǎng chī shén me jiù diǎn shén me", titleVi: "Các bạn muốn ăn gì thì gọi nấy",
      hero: "想吃什么就点什么！", line: "Đói chưa? Chạm vào món nào, đôi đũa gắp món đó vào bát cho bạn.",
      about: "又饿又渴, 哪个菜都好吃, 想吃什么就点什么. Trang là bàn ăn với đồ sứ hoa lam: chạm vào món, đôi đũa gắp vào bát và nói cả câu. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#2342b5", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a table laid with blue-and-white porcelain", navigation: "blue clouds on a porcelain rim", signature: "a pair of chopsticks brings the dish you tap to the bowl and says you may order whatever you like", fonts: ["Sansita Swashed","LXGW WenKai GB","Andika"], palette: ["#2342b5","#131f5c","#ffffff","#ff8a2b","#eef2fd"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "单": "dān", "方": "fāng", "行": "xíng", "简": "jiǎn", "谢谢": "xiè xie", "课文": "kè wén", "你们": "nǐ men", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "马": "mǎ", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "谢": "xiè", "客": "kè", "气": "qì", "再": "zài", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "请": "qǐng", "妈妈": "mā ma", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "一个": "yí gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "今天": "jīn tiān", "喜欢": "xǐ huan", "不喜欢": "bù xǐ huan", "今": "jīn", "会": "huì", "菜": "cài", "新": "xīn", "真": "zhēn", "去": "qù", "些": "xiē", "手机": "shǒu jī", "哪儿": "nǎ r", "非常": "fēi cháng", "怎么": "zěn me", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "店": "diàn", "电": "diàn", "影": "yǐng", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "那个": "nà ge", "那": "nà", "售货员": "shòu huò yuán", "钱": "qián", "这些": "zhè xiē", "块": "kuài", "水果": "shuǐ guǒ", "少": "shǎo", "便宜": "pián yi", "怎么样": "zěn me yàng", "女": "nǚ", "这家": "zhè jiā", "好看": "hǎo kàn", "不太": "bú tài", "电影": "diàn yǐng", "一块": "yí kuài", "这个": "zhè ge", "水": "shuǐ", "果": "guǒ", "中": "zhōng", "我们": "wǒ men", "他": "tā", "还": "hái", "忙": "máng", "和": "hé", "没有": "méi yǒu", "呢": "ne", "做饭": "zuò fàn", "做": "zuò", "饭": "fàn", "他们": "tā men", "坐": "zuò", "里": "li", "午饭": "wǔ fàn", "上": "shàng", "到": "dào", "吃饭": "chī fàn", "时候": "shí hou", "什么时候": "shén me shí hou", "知道": "zhī dào", "不知道": "bù zhī dào", "问": "wèn", "对": "duì", "要": "yào", "不想": "bù xiǎng", "学生们": "xué shēng men", "觉": "jiào", "知": "zhī", "高": "gāo", "下": "xià", "外": "wài", "漂亮": "piào liang", "这里": "zhè lǐ", "了": "le", "有点儿": "yǒu diǎn r", "觉得": "jué de", "冷": "lěng", "雪": "xuě", "来": "lái", "回": "huí", "喝": "hē", "热": "rè", "看看": "kàn kan", "高兴": "gāo xìng", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "家月": "Jiā yuè", "月": "yuè", "晚饭": "wǎn fàn", "看电影": "kàn diàn yǐng", "问题": "wèn tí", "卖": "mài", "一下": "yí xià", "给": "gěi", "杯": "bēi", "一杯": "yì bēi", "早饭": "zǎo fàn", "面包": "miàn bāo", "茶": "chá", "饺子": "jiǎo zi", "中国": "Zhōng guó", "国": "guó", "年": "nián", "写": "xiě", "都": "dōu", "字": "zì", "汉字": "Hàn zì", "早": "zǎo", "晚": "wǎn", "很多": "hěn duō", "同学们": "tóng xué men", "爱": "ài", "哪个": "nǎ ge", "中国菜": "Zhōng guó cài", "多吃点儿": "duō chī diǎn r", "西安": "Xī ān", "北京": "Běi jīng", "住": "zhù", "晚上": "wǎn shang", "飞": "fēi", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "名字": "míng zi", "名": "míng", "护照": "hù zhào", "谁": "shéi", "面条儿": "miàn tiáo r", "一起": "yì qǐ", "现在": "xiàn zài", "家里": "jiā li", "第": "dì", "第一": "dì yī", "游": "yóu", "就": "jiù", "让": "ràng", "次": "cì", "有时": "yǒu shí", "教": "jiào", "走": "zǒu", "起": "qǐ", "样": "yàng", "自己": "zì jǐ", "拿": "ná", "试": "shì", "面": "miàn", "快": "kuài", "刘爷爷": "Liú yé ye", "地": "de", "得": "de", "咖啡": "kā fēi", "门": "mén", "考试": "kǎo shì", "错": "cuò", "题": "tí", "考": "kǎo", "下次": "xià cì", "别": "bié", "这么": "zhè me", "送": "sòng", "条": "tiáo", "服": "fú", "几个": "jǐ gè", "经常": "jīng cháng", "着": "zhe", "慢": "màn", "最": "zuì", "最好": "zuì hǎo", "吃点儿": "chī diǎn r", "做得": "zuò de", "几天": "jǐ tiān", "儿": "ér", "情": "qíng", "出": "chū", "每": "měi", "每天": "měi tiān", "绿": "lǜ", "等": "děng", "好喝": "hǎo hē", "写汉字": "xiě hàn zì", "绿茶": "lǜ chá", "地铁": "dì tiě", "一次": "yí cì", "写得": "xiě de", "累": "lèi", "因为": "yīn wèi", "漂": "piào", "可能": "kě néng", "孩": "hái", "远": "yuǎn", "上去": "shàng qù", "起来": "qǐ lái", "包": "bāo", "真是": "zhēn shì", "票": "piào", "为什么": "wèi shén me", "一张": "yì zhāng", "出门": "chū mén", "十块钱": "shí kuài qián", "的时候": "de shí hou", "电影票": "diàn yǐng piào", "别客气": "bié kè qi", "肉": "ròu", "真好": "zhēn hǎo", "饭馆": "fàn guǎn", "等一下": "děng yí xià", "照": "zhào", "子": "zi", "看起来": "kàn qǐ lái", "一雪": "Yī xuě", "着急": "zháo jí",
      "一雪姐": "Yī xuě jiě", "我都可以": "wǒ dōu kě yǐ", "点菜": "diǎn cài", "多点点儿": "duō diǎn diǎn r", "点点儿": "diǎn diǎn r", "这么远": "zhè me yuǎn", "还真是": "hái zhēn shi", "又饿又渴": "yòu è yòu kě", "没问题": "méi wèn tí", "服务员": "fú wù yuán", "一双": "yì shuāng", "饭菜": "fàn cài", "记住": "jì zhù", "爱吃": "ài chī", "王姐": "Wáng jiě", "一些": "yì xiē", "慢用": "màn yòng", "尝尝": "cháng chang", "喜不喜欢": "xǐ bu xǐ huan", "鸡肉饭": "jī ròu fàn", "鸡肉": "jī ròu", "拿走": "ná zǒu", "看到": "kàn dào", "选好": "xuǎn hǎo", "这些年": "zhè xiē nián", "国外": "guó wài", "很少": "hěn shǎo", "有时候": "yǒu shí hou", "外面": "wài mian", "快要": "kuài yào", "回到": "huí dào", "吃到": "chī dào", "好几天": "hǎo jǐ tiān", "吃的": "chī de", "女孩儿": "nǚ hái r", "好吃": "hǎo chī", "想不想": "xiǎng bu xiǎng", "第一个": "dì yī gè", "只做": "zhǐ zuò", "只吃": "zhǐ chī", "只想": "zhǐ xiǎng", "不错": "bú cuò", "又便宜又好吃": "yòu pián yi yòu hǎo chī", "菜单": "cài dān", "又": "yòu", "饿": "è", "渴": "kě", "客气": "kè qi", "饮料": "yǐn liào", "好久": "hǎo jiǔ", "服务": "fú wù", "员": "yuán", "双": "shuāng", "筷子": "kuài zi", "勺子": "sháo zi", "碗": "wǎn", "马上": "mǎ shàng", "热情": "rè qíng", "尝": "cháng", "记": "jì", "用": "yòng", "鸡": "jī", "张": "zhāng", "不用": "bú yòng", "选": "xuǎn", "外卖": "wài mài", "方便": "fāng biàn", "蛋糕": "dàn gāo", "只": "zhǐ", "方便面": "fāng biàn miàn", "简单": "jiǎn dān",
    },

    cast: {
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoxiaoNeural" },
      liuming: { zh: "刘明", vi: "Lưu Minh", image: "../_cast/assets/img/face-liuming.webp", voice: "zh-CN-YunyangNeural" },
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
      waiter: { zh: "服务员", vi: "Anh phục vụ", image: "../_cast/assets/img/face-waiter.webp", voice: "zh-CN-YunxiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "我又饿又渴", tone: "wǒ yòu è yòu kě", title: "Gọi món", say: "现在还真是又饿又渴。", map: "我又饿又渴", app: "Gọi món",
        place: "Trong quán ăn, bốn người đang xem thực đơn.", image: img("scene-1"), book: "Sách trang 11 và 12",
        dialogue: [
          ["yixue", "家月、李文，你们看看菜单，想吃点儿什么？", "Gia Nguyệt, Lý Văn, hai em xem thực đơn đi, muốn ăn chút gì?"],
          ["liwen", "谢谢一雪姐，我都可以，你们点吧。", "Cảm ơn chị Nhất Tuyết, em gì cũng được, mọi người gọi đi ạ."],
          ["jiayue", "飞了这么远，现在还真是又饿又渴。", "Bay xa thế, giờ em đúng là vừa đói vừa khát."],
          ["yixue", "那多点点儿，别客气。你们喝什么饮料？", "Vậy gọi nhiều một chút, đừng khách sáo. Hai em uống gì?"],
          ["jiayue", "好久没喝中国茶，也好久没吃饺子了。我想喝绿茶、吃饺子，可以吗？", "Lâu rồi em không uống trà Trung Quốc, cũng lâu rồi không ăn sủi cảo. Em muốn uống trà xanh, ăn sủi cảo, được không ạ?"],
          ["yixue", "没问题。你们看看还想吃什么。", "Được chứ. Hai em xem còn muốn ăn gì nữa."],
        ],
        words: [
          { zh: "菜单", py: "càidān", pos: "danh từ", vi: "thực đơn", en: "menu", hv: "thái đơn", image: img("w-caidan"), ex: [["请给我们一张菜单。", "Cho chúng tôi một tờ thực đơn."]] },
          { zh: "又", py: "yòu", pos: "phó từ", vi: "vừa … vừa …; lại", en: "both … and …", hv: "hựu", image: img("w-you"), ex: [["她又高又漂亮。", "Cô ấy vừa cao vừa xinh."]] },
          { zh: "饿", py: "è", pos: "tính từ", vi: "đói", en: "hungry", hv: "ngạ", image: img("w-e"), ex: [["我饿了，我们吃饭吧。", "Tôi đói rồi, mình ăn cơm đi."]] },
          { zh: "渴", py: "kě", pos: "tính từ", vi: "khát", en: "thirsty", hv: "khát", image: img("w-ke"), ex: [["你渴不渴？喝点儿水吧。", "Bạn có khát không? Uống chút nước đi."]] },
          { zh: "客气", py: "kèqi", pos: "tính từ", vi: "khách sáo", en: "polite", hv: "khách khí", image: img("w-keqi"), ex: [["别客气，多吃点儿。", "Đừng khách sáo, ăn nhiều vào."]] },
          { zh: "饮料", py: "yǐnliào", pos: "danh từ", vi: "đồ uống", en: "drink", hv: "ẩm liệu", image: img("w-yinliao"), ex: [["你想喝什么饮料？", "Bạn muốn uống gì?"]] },
          { zh: "好久", py: "hǎojiǔ", pos: "tính từ", vi: "rất lâu", en: "for a long time", hv: "hảo cửu", image: img("w-haojiu"), ex: [["我好久没看电影了。", "Lâu rồi tôi không xem phim."]] },
        ],
        grammar: [
          { title: "又……又……: vừa … vừa …", formula: ["ai / cái gì", "又 + tính từ", "又 + tính từ"], image: img("w-you"),
            vi: "Hai đặc điểm có cùng lúc. Mỗi tính từ có một 又 đứng trước.",
            arrows: [
              { from: "我很饿，也很渴。", to: "我又饿又渴。", why: "Gộp hai điều lại." },
              { from: "这家的菜很便宜，也很好吃。", to: "这家的菜又便宜又好吃。", why: "Khen hai điều một lúc." },
              { from: "她又很高又很漂亮。", to: "她又高又漂亮。", why: "Có 又 thì bỏ 很.", fix: true },
            ],
            ex: [["他写汉字写得又快又漂亮。", "Anh ấy viết chữ Hán vừa nhanh vừa đẹp."]],
            build: [["这里的饭菜", "món ăn ở đây"], ["又便宜", "vừa rẻ"], ["又好吃。", "vừa ngon"]], buildVi: "Món ăn ở đây vừa rẻ vừa ngon.",
          },
        ],
        chain: { frame: "我现在又___。", vi: "Bây giờ bạn thế nào?", title: "Vừa … vừa …", items: [["饿又渴", "Tôi vừa đói vừa khát."], ["忙又累", "Tôi vừa bận vừa mệt."], ["冷又饿", "Tôi vừa lạnh vừa đói."]] },
        strokes: ["又", "单"],
      },
      {
        id: "2", time: "课文 2", zh: "哪个菜都好吃", tone: "nǎ ge cài dōu hǎo chī", title: "Món nào cũng ngon", say: "哪个菜都好吃。", map: "哪个菜都好吃", app: "Ăn cơm",
        place: "Trong quán, mọi người cùng ăn cơm.", image: img("scene-2"), book: "Sách trang 12 đến 14",
        dialogue: [
          ["yixue", "服务员，再给我们拿一双筷子、一个勺子和一个碗。", "Em ơi, lấy thêm cho chị một đôi đũa, một cái thìa và một cái bát."],
          ["waiter", "好的，请等一下，我马上去拿。", "Vâng, chị đợi một chút, em đi lấy ngay ạ."],
          ["yixue", "这家饭馆的服务很热情，菜也都做得很好吃。你们尝尝，看喜不喜欢这些菜。", "Quán này phục vụ rất nhiệt tình, món nào nấu cũng ngon. Hai em nếm thử xem có thích không."],
          ["jiayue", "哪个菜都好吃。您点的这些菜真不错。", "Món nào cũng ngon. Mấy món chị gọi hay thật."],
          ["yixue", "这里的饭菜又便宜又好吃，我们经常来，服务员都记住我们爱吃的菜了。", "Đồ ăn ở đây vừa rẻ vừa ngon, anh chị hay đến, phục vụ nhớ cả món anh chị thích rồi."],
          ["waiter", "王姐，您经常来吃饭，今天送您一些水果，请慢用。", "Chị Vương, chị hay đến ăn, hôm nay quán tặng chị ít trái cây, mời mọi người dùng ngon miệng."],
        ],
        words: [
          { zh: "服务", py: "fúwù", pos: "động từ", vi: "phục vụ", en: "serve", hv: "phục vụ", image: img("w-fuwu"), ex: [["这家店的服务很好。", "Quán này phục vụ rất tốt."]] },
          { zh: "员", py: "yuán", pos: "hậu tố", vi: "người làm việc gì đó", en: "suffix: person", hv: "viên", image: img("w-yuan"), ex: [["她是服务员。", "Cô ấy là nhân viên phục vụ."]] },
          { zh: "双", py: "shuāng", pos: "lượng từ", vi: "đôi", en: "pair", hv: "song", image: img("w-shuang"), ex: [["我买了一双鞋。", "Tôi mua một đôi giày."]] },
          { zh: "筷子", py: "kuàizi", pos: "danh từ", vi: "đũa", en: "chopsticks", image: img("w-kuaizi"), ex: [["你会用筷子吗？", "Bạn biết dùng đũa không?"]] },
          { zh: "勺子", py: "sháozi", pos: "danh từ", vi: "thìa", en: "spoon", image: img("w-shaozi"), ex: [["我要一个勺子。", "Cho tôi một cái thìa."]] },
          { zh: "碗", py: "wǎn", pos: "danh từ", vi: "cái bát", en: "bowl", hv: "uyển", image: img("w-wan"), ex: [["这个碗真好看。", "Cái bát này đẹp thật."]] },
          { zh: "马上", py: "mǎshàng", pos: "phó từ", vi: "ngay lập tức", en: "immediately", hv: "mã thượng", image: img("w-mashang"), ex: [["我马上就来。", "Tôi đến ngay đây."]] },
          { zh: "热情", py: "rèqíng", pos: "tính từ", vi: "nhiệt tình", en: "warm", hv: "nhiệt tình", image: img("w-reqing"), ex: [["这里的人很热情。", "Người ở đây rất nhiệt tình."]] },
          { zh: "尝", py: "cháng", pos: "động từ", vi: "nếm", en: "taste", hv: "thường", image: img("w-chang"), ex: [["你尝尝我做的菜。", "Bạn nếm thử món tôi nấu nhé."]] },
          { zh: "记", py: "jì", pos: "động từ", vi: "nhớ, ghi", en: "remember", hv: "ký", image: img("w-ji"), ex: [["我记住你的名字了。", "Tôi nhớ tên bạn rồi."]] },
          { zh: "用", py: "yòng", pos: "động từ", vi: "dùng", en: "use", hv: "dụng", image: img("w-yong"), ex: [["他用筷子吃饭。", "Anh ấy ăn cơm bằng đũa."]] },
        ],
        grammar: [
          { title: "哪个都好: cái nào cũng", formula: ["哪 / 哪儿 / 什么 / 谁 / 怎么", "都", "…"], image: img("w-chang"),
            vi: "Từ để hỏi đi với 都 thì không hỏi nữa, mà nghĩa là cái nào, ở đâu, ai cũng vậy.",
            arrows: [
              { from: "这个菜好吃，那个菜也好吃。", to: "哪个菜都好吃。", why: "Món nào cũng vậy." },
              { from: "去北京、去西安，我都可以。", to: "我去哪儿都可以。", why: "Nơi nào cũng được." },
              { from: "我都喜欢吃什么。", to: "我什么都喜欢吃。", why: "什么 đứng trước 都.", fix: true },
            ],
            ex: [["谁都喜欢吃他做的饭。", "Ai cũng thích ăn cơm anh ấy nấu."]],
            build: [["我", "tôi"], ["什么", "cái gì"], ["都", "cũng"], ["喜欢吃。", "thích ăn"]], buildVi: "Món gì tôi cũng thích ăn.",
          },
        ],
        strokes: ["双", "用"],
      },
      {
        id: "3", time: "课文 3", zh: "想吃什么就点什么", tone: "xiǎng chī shén me jiù diǎn shén me", title: "Gọi món trên điện thoại", say: "想吃什么就点什么。", map: "想吃什么就点什么", app: "Trên điện thoại",
        place: "Trong quán, mọi người vừa ăn vừa nói chuyện tiếp.", image: img("scene-3"), book: "Sách trang 14 và 15",
        dialogue: [
          ["jiayue", "这个鸡肉饭太好吃了，我要再来吃一次。", "Cơm gà này ngon quá, em phải đến ăn thêm lần nữa."],
          ["liwen", "你可以拿走这张菜单，看看下次还吃点儿什么。", "Cậu cầm tờ thực đơn này về đi, xem lần sau ăn thêm gì."],
          ["yixue", "不用拿菜单，在手机上就能看到，也可以选好了让他们给你送。", "Không cần cầm thực đơn, xem trên điện thoại cũng được, còn có thể chọn xong rồi bảo quán giao cho."],
          ["jiayue", "他们家还能送外卖？", "Quán này còn giao đồ ăn tận nơi à?"],
          ["yixue", "对，现在很多饭馆都能送外卖，想吃什么就点什么。", "Đúng, giờ nhiều quán giao tận nơi lắm, muốn ăn gì thì gọi nấy."],
          ["jiayue", "那真是太方便了！", "Thế thì tiện quá!"],
        ],
        words: [
          { zh: "鸡", py: "jī", pos: "danh từ", vi: "gà", en: "chicken", hv: "kê", image: img("w-jii"), ex: [["我喜欢吃鸡肉。", "Tôi thích ăn thịt gà."]] },
          { zh: "张", py: "zhāng", pos: "lượng từ", vi: "tờ, tấm, cái (bàn)", en: "measure word for paper", hv: "trương", image: img("w-zhangg"), ex: [["我买了两张电影票。", "Tôi mua hai vé xem phim."]] },
          { zh: "不用", py: "búyòng", pos: "phó từ", vi: "không cần", en: "need not", hv: "bất dụng", image: img("w-buyong"), ex: [["不用着急，还早呢。", "Không cần vội, còn sớm mà."]] },
          { zh: "选", py: "xuǎn", pos: "động từ", vi: "chọn", en: "choose", hv: "tuyển", image: img("w-xuan"), ex: [["你选哪个？", "Bạn chọn cái nào?"]] },
          { zh: "外卖", py: "wàimài", pos: "danh từ", vi: "đồ ăn giao tận nơi", en: "takeout", hv: "ngoại mại", image: img("w-waimai"), ex: [["今天我们点外卖吧。", "Hôm nay mình gọi đồ ăn về nhé."]] },
          { zh: "方便", py: "fāngbiàn", pos: "tính từ", vi: "tiện, thuận tiện", en: "convenient", hv: "phương tiện", image: img("w-fangbian"), ex: [["坐地铁很方便。", "Đi tàu điện ngầm rất tiện."]] },
        ],
        grammar: [
          { title: "想……什么就……什么: muốn gì thì nấy", formula: ["想吃什么", "就", "点什么"], image: img("w-xuan"),
            vi: "Hai từ để hỏi giống nhau chỉ cùng một thứ. Hai người khác nhau thì người thứ hai đứng trước 就.",
            arrows: [
              { from: "你想吃饺子，就点饺子。", to: "你想吃什么就点什么。", why: "Món nào cũng được, tùy bạn." },
              { from: "你觉得这个好看，就买这个。", to: "你觉得哪个好看就买哪个。", why: "Cái nào đẹp thì mua cái ấy." },
              { from: "你想去哪儿，就我们去哪儿。", to: "你想去哪儿，我们就去哪儿。", why: "我们 đứng trước 就.", fix: true },
            ],
            ex: [["你想什么时候来就什么时候来。", "Bạn muốn đến lúc nào thì đến lúc ấy."]],
            build: [["你想", "bạn muốn"], ["吃什么", "ăn gì"], ["就", "thì"], ["点什么。", "gọi nấy"]], buildVi: "Bạn muốn ăn gì thì gọi nấy.",
          },
        ],
        chain: { frame: "你想___。", vi: "Cho bạn chọn thoải mái.", title: "Tùy bạn!", items: [["喝什么就喝什么", "Bạn muốn uống gì thì uống nấy."], ["去哪儿就去哪儿", "Bạn muốn đi đâu thì đi đấy."], ["买哪个就买哪个", "Bạn muốn mua cái nào thì mua cái ấy."], ["什么时候来就什么时候来", "Bạn muốn đến lúc nào thì đến lúc ấy."]] },
        strokes: ["方", "外"],
      },
      {
        id: "4", time: "课文 4", zh: "妈妈做的饭最好吃", tone: "mā ma zuò de fàn zuì hǎo chī", title: "Cơm mẹ nấu", say: "什么都没有妈妈做的饭好吃。", map: "妈妈做的饭最好吃", app: "Nhật ký",
        place: "Ở nhà, Lý Văn viết nhật ký.", image: img("scene-4"), book: "Sách trang 16 đến 18", letter: "Đọc nhật ký. Chạm vào từng câu để nghe.",
        dialogue: [
          ["liwen", "这些年在国外，我很少自己做饭。", "Mấy năm nay ở nước ngoài, mình ít khi tự nấu cơm."],
          ["liwen", "早饭我吃一个面包，有时候吃一块蛋糕，再喝一杯咖啡。午饭和晚饭也都在外面吃。", "Bữa sáng mình ăn một cái bánh mì, có khi ăn một miếng bánh ngọt, uống thêm cốc cà phê. Bữa trưa và bữa tối cũng ăn ở ngoài."],
          ["liwen", "快要考试的时候又忙又累，家里又什么吃的都没有，我可能好几天只吃方便面。", "Lúc sắp thi thì vừa bận vừa mệt, trong nhà lại chẳng có gì ăn, có khi mấy ngày liền mình chỉ ăn mì gói."],
          ["liwen", "现在回到中国了，每天能吃到妈妈做的饭，我真是太高兴了！", "Giờ về Trung Quốc rồi, ngày nào cũng được ăn cơm mẹ nấu, mình vui quá!"],
          ["liwen", "有时候妈妈只做几个简单的菜，我也非常爱吃，因为什么都没有妈妈做的饭好吃。", "Có hôm mẹ chỉ nấu vài món đơn giản, mình cũng rất thích, vì chẳng gì ngon bằng cơm mẹ nấu."],
        ],
        words: [
          { zh: "蛋糕", py: "dàngāo", pos: "danh từ", vi: "bánh ngọt, bánh kem", en: "cake", hv: "đản cao", image: img("w-dangao"), ex: [["我想吃一块蛋糕。", "Tôi muốn ăn một miếng bánh ngọt."]] },
          { zh: "只", py: "zhǐ", pos: "phó từ", vi: "chỉ", en: "only", hv: "chỉ", image: img("w-zhi"), ex: [["我只有十块钱。", "Tôi chỉ có mười tệ."]] },
          { zh: "方便面", py: "fāngbiànmiàn", pos: "danh từ", vi: "mì ăn liền", en: "instant noodles", hv: "phương tiện miến", image: img("w-fangbianmian"), ex: [["晚上我吃方便面。", "Buổi tối tôi ăn mì gói."]] },
          { zh: "简单", py: "jiǎndān", pos: "tính từ", vi: "đơn giản", en: "simple", hv: "giản đơn", image: img("w-jiandan"), ex: [["这个菜做起来很简单。", "Món này nấu rất đơn giản."]] },
        ],
        grammar: [
        ],
        fill: [
          ["我妈妈会做中国菜，下次你们来我家___一下她做的菜。", "尝", "Mẹ tôi biết nấu món Trung Quốc, lần sau các bạn đến nhà tôi nếm thử nhé."],
          ["___上有好几个新菜，你看看我们吃哪个？", "菜单", "Trong thực đơn có mấy món mới, bạn xem mình ăn món nào?"],
          ["我好久没做饭了，在手机上点菜就行，___出门。", "不用", "Lâu rồi tôi không nấu cơm, gọi món trên điện thoại là được, không cần ra ngoài."],
          ["方便面是最___的晚饭。", "简单", "Mì gói là bữa tối đơn giản nhất."],
          ["我还不太会用筷子，请给我一个___。", "勺子", "Tôi chưa biết dùng đũa lắm, cho tôi một cái thìa."],
        ],
        look: [
          { image: img("look-1"), zh: "这是菜单，你们想吃什么就___什么。", a: "点", vi: "Thực đơn đây, các bạn muốn ăn gì thì gọi nấy." },
          { image: img("look-2"), zh: "今天我有点儿累，不想做饭，点个___吧。", a: "外卖", vi: "Hôm nay tôi hơi mệt, không muốn nấu, gọi đồ ăn về đi." },
          { image: img("look-3"), zh: "他们看着___，不知道点什么。", a: "菜单", vi: "Họ nhìn thực đơn mà không biết gọi gì." },
          { image: img("look-4"), zh: "她自己做饭，这些菜看起来又___又好吃。", a: "简单", vi: "Cô ấy tự nấu, mấy món này trông vừa đơn giản vừa ngon." },
        ],
        pairTitle: "Rủ nhau đi ăn",
        pair: [["你饿不饿？", "Bạn đói không?"], ["我又饿又渴！我们吃什么？", "Mình vừa đói vừa khát! Mình ăn gì?"], ["你想吃什么，我们就点什么。", "Bạn muốn ăn gì thì mình gọi nấy."], ["我吃什么都可以。点两碗面条儿吧。", "Mình ăn gì cũng được. Gọi hai bát mì đi."]],
        strokes: ["只", "简"],
      },
    ],

    walk: {
      intro: "Từ lúc xem thực đơn đến lúc về nhà. Sáu câu, gắp đủ sáu món.", got: "Gắp được một món!",
      stops: [
        { time: "Vào quán", vi: "Nói mình vừa đói vừa khát.", a: "我又饿又渴。", o: ["我很又饿又渴。","我饿又渴又。"] },
        { time: "Gọi phục vụ", vi: "Xin thêm một đôi đũa.", a: "请再给我一双筷子。", o: ["请再给我一个筷子双。","请给再我一张筷子。"] },
        { time: "Đang ăn", vi: "Khen món nào cũng ngon.", a: "哪个菜都好吃。", o: ["都哪个菜好吃。","哪个都菜好吃。"] },
        { time: "Mời bạn", vi: "Bảo bạn muốn ăn gì thì gọi nấy.", a: "你想吃什么就点什么。", o: ["你就想吃什么点什么。","你想吃就点什么什么。"] },
        { time: "Tính lần sau", vi: "Khen gọi đồ ăn về nhà tiện quá.", a: "点外卖太方便了！", o: ["点外卖太热情了！","点外卖太客气了！"] },
        { time: "Về nhà", vi: "Nói chẳng gì ngon bằng cơm mẹ nấu.", a: "什么都没有妈妈做的饭好吃。", o: ["妈妈做的饭没有什么都好吃。","什么没有都妈妈做的饭好吃。"] },
      ],
      all: "Bàn đầy sáu món rồi. Mời cả nhà dùng ngon miệng!", some: "Mới có {n} món thôi. Đi lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Nói hai điều cùng lúc.", "我又饿又渴。"],
      ["Khen cái nào cũng tốt.", "哪个菜都好吃。"],
      ["Mời người khác chọn thoải mái.", "你想吃什么就点什么。"],
      ["Gọi thêm đồ ở quán ăn.", "请给我一双筷子和一个碗。"],
      ["Nói lâu rồi chưa làm gì.", "我好久没吃饺子了。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Tôi vừa đói vừa khát.", a: "我又饿又渴。", o: ["我又很饿又很渴。","我饿渴又又。"] },
      { id: "q2", l: 1, mode: "listen", say: "我想喝绿茶、吃饺子，可以吗？", q: "Nghe. Bạn ấy muốn uống gì?", a: "trà xanh", o: ["cà phê","trà sữa"] },
      { id: "q3", l: 1, mode: "order", q: "Lâu rồi tôi không ăn sủi cảo.", a: ["我","好久","没吃","饺子了。"] },
      { id: "q4", l: 1, mode: "mc", q: "我们看看___，点什么菜？", a: "菜单", o: ["饮料","护照"] },
      { id: "q5", l: 1, mode: "tone", say: "客气", q: "Nghe và chọn pinyin đúng.", a: "kèqi", o: ["kěqi","kéqi"] },
      { id: "q6", l: 1, mode: "tf", q: "白家月想喝咖啡。", a: "Sai", why: "她想喝绿茶。" },
      { id: "q7", l: 1, mode: "mc", q: "Đừng khách sáo!", a: "别客气！", o: ["别着急！","别渴！"] },
      { id: "q8", l: 2, mode: "mc", q: "Món nào cũng ngon.", a: "哪个菜都好吃。", o: ["都哪个菜好吃。","哪个菜好吃都。"] },
      { id: "q9", l: 2, mode: "listen", say: "再给我们拿一双筷子、一个勺子和一个碗。", q: "Nghe. Họ cần mấy cái bát?", a: "một cái", o: ["hai cái","ba cái"] },
      { id: "q10", l: 2, mode: "order", q: "Ai cũng thích ăn cơm anh ấy nấu.", a: ["谁","都喜欢","吃","他做的饭。"] },
      { id: "q11", l: 2, mode: "mc", q: "Người Trung Quốc ăn cơm bằng gì?", a: "筷子", o: ["菜单","外卖"] },
      { id: "q12", l: 2, mode: "tone", say: "热情", q: "Nghe và chọn pinyin đúng.", a: "rèqíng", o: ["rèqīng","réqíng"] },
      { id: "q13", l: 2, mode: "tf", q: "这家饭馆的菜又便宜又好吃。", a: "Đúng" },
      { id: "q14", l: 2, mode: "mc", q: "请等一下，我___去拿。", a: "马上", o: ["好久","客气"] },
      { id: "q15", l: 3, mode: "mc", q: "Bạn muốn ăn gì thì gọi nấy.", a: "你想吃什么就点什么。", o: ["你想吃什么点就什么。","你就想吃什么点什么。"] },
      { id: "q16", l: 3, mode: "listen", say: "你想去哪儿，我们就去哪儿。", q: "Nghe. Câu này nghĩa là gì?", a: "Bạn muốn đi đâu thì mình đi đấy.", o: ["Bạn định đi đâu?","Mình không muốn đi đâu."] },
      { id: "q17", l: 3, mode: "order", q: "Bạn thấy cái nào đẹp thì mua cái ấy.", a: ["你觉得","哪个好看","就","买哪个。"] },
      { id: "q18", l: 3, mode: "mc", q: "Không muốn ra ngoài ăn thì gọi gì?", a: "外卖", o: ["菜单","服务"] },
      { id: "q19", l: 3, mode: "tone", say: "方便", q: "Nghe và chọn pinyin đúng.", a: "fāngbiàn", o: ["fángbiàn","fāngbiǎn"] },
      { id: "q20", l: 3, mode: "tf", q: "在手机上也能看到菜单。", a: "Đúng" },
      { id: "q21", l: 3, mode: "mc", q: "___拿菜单，在手机上就能看到。", a: "不用", o: ["马上","好久"] },
      { id: "q22", l: 4, mode: "mc", q: "Chẳng gì ngon bằng cơm mẹ nấu.", a: "什么都没有妈妈做的饭好吃。", o: ["妈妈做的饭都没有什么好吃。","没有什么都妈妈做的饭好吃。"] },
      { id: "q23", l: 4, mode: "listen", say: "我可能好几天只吃方便面。", q: "Nghe. Bạn ấy ăn gì mấy ngày liền?", a: "mì gói", o: ["bánh ngọt","cơm gà"] },
      { id: "q24", l: 4, mode: "order", q: "Tôi chỉ nấu mấy món đơn giản.", a: ["我","只做","几个","简单的菜。"] },
      { id: "q25", l: 4, mode: "mc", q: "我___有十块钱。", a: "只", o: ["又","选"] },
      { id: "q26", l: 4, mode: "tone", say: "简单", q: "Nghe và chọn pinyin đúng.", a: "jiǎndān", o: ["jiàndān","jiǎndàn"] },
      { id: "q27", l: 4, mode: "tf", q: "李文在国外经常自己做饭。", a: "Sai", why: "他很少自己做饭。" },
      { id: "q28", l: 4, mode: "mc", q: "Tôi muốn ăn một miếng bánh ngọt.", a: "我想吃一块蛋糕。", o: ["我想吃一双蛋糕。","我想吃一张蛋糕。"] },
    ],

    /* dishes on the table: Chinese, Vietnamese, verb, 又…又… */
    dishes: [["饺子", "sủi cảo", "吃", "又热又好吃", "vừa nóng vừa ngon"], ["鸡肉饭", "cơm gà", "吃", "又便宜又好吃", "vừa rẻ vừa ngon"], ["面条儿", "mì", "吃", "又简单又好吃", "vừa đơn giản vừa ngon"], ["蛋糕", "bánh kem", "吃", "又大又漂亮", "vừa to vừa đẹp"], ["绿茶", "trà xanh", "喝", "又热又好喝", "vừa nóng vừa ngon"], ["水果", "trái cây", "吃", "又多又便宜", "vừa nhiều vừa rẻ"]],
  };
  const U = window.PCA_UNIT;
  U.want = (i) => { const [z, v, d] = U.dishes[i]; return { a: `你想${d}${z}`, b: `就点${z}！`, zh: `你想${d}${z}，就点${z}！`, vi: `Bạn muốn ${d === "喝" ? "uống" : "ăn"} ${v} thì gọi ${v}!` }; };
  U.both = (i) => { const [z, v, , c, w] = U.dishes[i]; return { zh: `${z}${c}。`, vi: `${v[0].toUpperCase()}${v.slice(1)} ${w}.` }; };
  U.extraSay = [...U.dishes.flatMap((_, i) => [U.want(i).zh, U.both(i).zh]), "又饿又渴！", "哪个都好吃！", "想吃什么就点什么！", "妈妈做的饭！", "请慢用！", "这个菜怎么样？"];
  const B = "#2342b5";
  /* the food itself, 160 × 120, sits on a plate or in the bowl */
  U.food = (i) => [
    `<g fill="#fff3dc" stroke="#d9a860" stroke-width="3">${[[46, 74], [84, 82], [118, 72], [64, 48], [102, 46]].map(([x, y]) => `<path d="M${x - 26} ${y + 10}q4-30 26-30t26 30q-26 12-52 0z"/><path d="M${x - 16} ${y - 2}q4-9 6 6M${x - 4} ${y - 10}q4-3 5 10M${x + 9} ${y - 7}q5 0 3 9" fill="none"/>`).join("")}</g>`,
    `<path d="M22 86q0-52 58-52t58 52z" fill="#fff"/><path d="M40 60l8 4M64 46l6 6M92 44l-3 8M116 60l-8 4M52 78h8M80 66h8M104 78h8" stroke="#d6deef" stroke-width="4" stroke-linecap="round"/><path d="M48 58q8-30 40-28 34 2 34 26-6 14-20 8-10 12-24 4-18 8-30-10z" fill="#c4712b"/><path d="M58 52q10-14 26-14M94 44q12 0 16 8" stroke="#f0ae62" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M30 84q2-16 18-18 0 16-18 18zM132 84q-4-16-20-16 4 16 20 16z" fill="#4f9d3a"/>`,
    `<g fill="none" stroke="#f3c663" stroke-width="8" stroke-linecap="round"><path d="M30 82q14-34 36 0t38 0 28-4"/><path d="M26 66q18-34 40 0t40 0 30-2"/><path d="M40 50q14-22 30 0t34 0 20 2"/><path d="M36 90q30 10 88 0"/></g><circle cx="96" cy="46" r="19" fill="#fff"/><circle cx="96" cy="46" r="9" fill="#ff9d1f"/><path d="M40 48l18-14 4 8-16 14zM60 36l16-8 4 8-16 8z" fill="#4f9d3a"/>`,
    `<path d="M28 62L112 30l24 24v36H28z" fill="#ffe3a6"/><path d="M28 62L112 30l24 24z" fill="#fff"/><path d="M28 74h108v8H28z" fill="#ff7f8f"/><path d="M28 60h108v7H28z" fill="#fff"/><path d="M92 40q-14-18 4-22 22-2 14 18-8 10-18 4z" fill="#e8313f"/><path d="M94 18l6-8 6 8z" fill="#4f9d3a"/>`,
    `<path d="M36 34h82l-8 56q-33 10-66 0z" fill="#e7f3d3" stroke="${B}" stroke-width="4"/><ellipse cx="77" cy="36" rx="41" ry="10" fill="#8dbb4a" stroke="${B}" stroke-width="4"/><path d="M117 44q24-2 20 18t-26 16" fill="none" stroke="${B}" stroke-width="6"/><path d="M62 35q10-8 20 0-10 8-20 0z" fill="#4c7d23"/><path d="M58 18q-8-8 0-16M80 18q-8-8 0-16" stroke="#c3cdea" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    `<circle cx="54" cy="64" r="26" fill="#ff8a2b"/><circle cx="104" cy="62" r="28" fill="#e23b36"/><path d="M104 36q2-14 14-16" stroke="#6b4420" stroke-width="5" fill="none"/><path d="M116 22q14-6 18 4-12 8-18-4z" fill="#4f9d3a"/><path d="M34 80q40 30 88 2-4 20-44 20T34 80z" fill="#ffd84d"/><g fill="#7a3fa8"><circle cx="76" cy="44" r="10"/><circle cx="88" cy="32" r="10"/><circle cx="70" cy="28" r="10"/></g>`,
  ][i];
  const edge = (r, n) => Array.from({ length: n }, (_, k) => { const a = (k / n) * 2 * Math.PI, x = r * Math.cos(a), y = r * .36 * Math.sin(a); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4"/>`; }).join("");
  U.plate = (i) => `<svg viewBox="0 0 220 170" aria-hidden="true"><g transform="translate(110 118)"><ellipse rx="106" ry="42" fill="#fff" stroke="${B}" stroke-width="5"/><g fill="${B}">${edge(91, 26)}</g><ellipse rx="72" ry="26" fill="#eef2fd"/></g><g transform="translate(30 22)">${U.food(i)}</g></svg>`;
  /* the big bowl with a cobalt scroll; the food drops in, held by the chopsticks */
  U.bowl = (i) => `<svg class="bw" viewBox="0 0 760 420" aria-hidden="true"><ellipse cx="380" cy="190" rx="330" ry="58" fill="#c9d5f7"/><g class="in"><g transform="translate(230 14) scale(1.850)">${U.food(i)}</g></g><path d="M50 190a330 58 0 0 0 660 0q-6 190-210 228H260Q56 380 50 190z" fill="#fff"/><path d="M50 190a330 58 0 0 0 660 0l-1 16a330 58 0 0 1-658 0z" fill="${B}"/><g fill="none" stroke="${B}" stroke-width="7" stroke-linecap="round"><path d="M92 296q40-46 74-10t-14 48q-26-4-12-24M196 342q36-52 78-16t-8 52q-30-2-18-26M668 296q-40-46-74-10t14 48q26-4 12-24M564 342q-36-52-78-16t8 52q30-2 18-26"/></g><g transform="translate(380 330)" fill="${B}">${[0, 60, 120, 180, 240, 300].map((a) => `<path d="M0-12q-26-22 0-52 26 30 0 52z" transform="rotate(${a})"/>`).join("")}<circle r="11" fill="#ff8a2b"/></g><g class="ch"><path d="M470 110L760-66l8 12L478 122z" fill="#6b2416"/><path d="M490 132L770-6l6 13L496 145z" fill="#8c3320"/><path d="M690-24l70-42 8 12-70 42zM704 26l66-32 6 13-66 32z" fill="#ff8a2b"/></g></svg>`;
})();
