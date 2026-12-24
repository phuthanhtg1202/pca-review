/* HSK 2 Lesson 8, 虽然你忘了，但是我记得. All content of the review page and the presentation. Source: 新HSK教程 2, pages 64–72. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk2-lesson8-scales", course: "HSK 2", lesson: "Bài 8",
      title: "虽然你忘了，但是我记得", titlePy: "suī rán nǐ wàng le dàn shì wǒ jì de", titleVi: "Tuy em quên, nhưng anh nhớ",
      hero: "虽然……但是……", heroPy: "suī rán dàn shì", line: "Một buổi đi chơi: chọn đồng hồ, xem phim, ăn tối và một món quà.",
      about: "左边的比右边的好看, 更有意思, 虽然……但是……. Trang có chiếc cân: chạm bên nào thì cân nghiêng bên đó và câu so sánh đổi theo. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#eaecc0", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "one page split in two halves, a brass scale between them", navigation: "small weights on a tray", signature: "tap the side you prefer; the scale tips and 比 speaks", fonts: ["Philosopher", "LXGW WenKai GB", "Andika"], palette: ["#565c10", "#2c3006", "#f7f8e6", "#ffc2d1", "#eaecc0"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "记": "jì", "妻": "qī", "夫": "fu", "米": "mǐ", "谢谢": "xiè xie", "课文": "kè wén", "你好": "nǐ hǎo", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "七": "qī", "一": "yī", "几": "jǐ", "妈妈": "mā ma", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "多少": "duō shao", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "多": "duō", "二": "èr", "两": "liǎng", "百": "bǎi", "本": "běn", "书": "shū", "五": "wǔ", "八": "bā", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "菜": "cài", "新": "xīn", "真": "zhēn", "去": "qù", "些": "xiē", "哪儿": "nǎ r", "东西": "dōng xi", "非常": "fēi cháng", "怎么": "zěn me", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "手": "shǒu", "明": "míng", "看": "kàn", "课": "kè", "吧": "ba", "在": "zài", "店": "diàn", "电": "diàn", "影": "yǐng", "书店": "shū diàn", "胡医生": "Hú yī shēng", "作": "zuò", "那": "nà", "边": "biān", "售货员": "shòu huò yuán", "钱": "qián", "块": "kuài", "少": "shǎo", "一百": "yì bǎi", "贵": "guì", "这家": "zhè jiā", "一百块": "yì bǎi kuài", "这本": "zhè běn", "多少钱": "duō shao qián", "我们": "wǒ men", "他": "tā", "还": "hái", "和": "hé", "爸爸": "bà ba", "做": "zuò", "饭": "fàn", "超市": "chāo shì", "他们": "tā men", "里": "li", "后": "hòu", "上": "shàng", "到": "dào", "吃饭": "chī fàn", "学习": "xué xí", "唱": "chàng", "歌": "gē", "唱歌": "chàng gē", "电视": "diàn shì", "看电视": "kàn diàn shì", "昨天": "zuó tiān", "说": "shuō", "要": "yào", "姐姐": "jiě jie", "学生们": "xué shēng men", "觉": "jiào", "高": "gāo", "工作": "gōng zuò", "日": "rì", "下": "xià", "院": "yuàn", "外": "wài", "漂亮": "piào liang", "工": "gōng", "外边": "wài bian", "这里": "zhè lǐ", "了": "le", "有点儿": "yǒu diǎn r", "冷": "lěng", "不冷": "bù lěng", "雪": "xuě", "回": "huí", "回家": "huí jiā", "喝": "hē", "热": "rè", "月": "yuè", "看电影": "kàn diàn yǐng", "卖": "mài", "服务员": "fú wù yuán", "给": "gěi", "茶": "chá", "二十": "èr shí", "饺子": "jiǎo zi", "牛奶": "niú nǎi", "看见": "kàn jiàn", "写": "xiě", "都": "dōu", "字": "zì", "汉字": "Hàn zì", "晚": "wǎn", "很多": "hěn duō", "同学们": "tóng xué men", "爱": "ài", "名字": "míng zi", "名": "míng", "完": "wán", "哥哥": "gē ge", "妹妹": "mèi mei", "千": "qiān", "几号": "jǐ hào", "号": "hào", "游": "yóu", "思": "si", "打": "dǎ", "就": "jiù", "意思": "yì si", "过": "guò", "教": "jiào", "但": "dàn", "啊": "a", "走": "zǒu", "样": "yàng", "这么": "zhè me", "累": "lèi", "吃完": "chī wán", "绿": "lǜ", "黑": "hēi", "色": "sè", "过去": "guò qù", "条": "tiáo", "裤子": "kù zi", "白色": "bái sè", "因为": "yīn wèi", "所以": "suǒ yǐ", "黑色": "hēi sè", "面": "miàn", "快": "kuài", "爷爷": "yé ye", "奶奶": "nǎi nai", "奶茶": "nǎi chá", "走回": "zǒu huí", "刘爷爷": "Liú yé ye", "爸": "bà", "乐": "lè", "漂": "piào", "生日": "shēng rì", "忘": "wàng", "忘了": "wàng le", "画": "huà", "画笔": "huà bǐ", "快乐": "kuài lè", "鱼": "yú", "肉": "ròu", "过生日": "guò shēng rì", "很快": "hěn kuài", "足": "zú", "步": "bù", "跑": "pǎo", "篮球": "lán qiú", "打篮球": "dǎ lán qiú", "运动": "yùn dòng", "踢": "tī", "足球": "zú qiú", "踢足球": "tī zú qiú", "球": "qiú", "得": "de", "跑步": "pǎo bù", "写汉字": "xiě hàn zì",
      "手表": "shǒu biǎo", "银行": "yín háng", "左边": "zuǒ bian", "左": "zuǒ", "右边": "yòu bian", "右": "yòu", "比": "bǐ", "更": "gèng", "记得": "jì de", "爱情片": "ài qíng piàn", "有意思": "yǒu yì si", "点": "diǎn", "点菜": "diǎn cài", "虽然": "suī rán", "但是": "dàn shì", "花": "huā", "花了": "huā le", "妻子": "qī zi", "丈夫": "zhàng fu", "饭馆": "fàn guǎn", "两块": "liǎng kuài", "一块": "yí kuài", "一些": "yì xiē", "不少": "bù shǎo", "不错": "bú cuò", "不便宜": "bù pián yi", "八千八": "bā qiān bā", "网上": "wǎng shang", "哪个": "nǎ ge", "那个": "nà ge", "这个": "zhè ge", "看个": "kàn gè", "几个": "jǐ gè", "想想": "xiǎng xiang", "看看": "kàn kan", "几月几号": "jǐ yuè jǐ hào", "八月二十七号": "bā yuè èr shí qī hào", "一个": "yí gè", "电影院": "diàn yǐng yuàn", "电影": "diàn yǐng", "买票": "mǎi piào", "票": "piào", "自己": "zì jǐ", "请": "qǐng", "觉得": "jué de", "好喝": "hǎo hē", "好吃": "hǎo chī", "好看": "hǎo kàn", "绿茶": "lǜ chá", "下雪": "xià xuě", "不太": "bú tài", "点儿": "diǎn r", "怎么样": "zěn me yàng", "还是": "hái shi", "便宜": "pián yi", "面条儿": "miàn tiáo r", "他还在": "tā hái zài",
    },

    cast: {
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
      liuming: { zh: "刘明", vi: "Lưu Minh", image: "../_cast/assets/img/face-liuming.webp", voice: "zh-CN-YunyangNeural" },
      xiaoyu: { zh: "小语", vi: "Tiểu Ngữ", image: "../_cast/assets/img/face-xiaoyu.webp", voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "左边的好看", tone: "zuǒ bian de bǐ yòu bian de hǎo kàn", title: "Cái nào đẹp hơn?", say: "左边的比右边的好看。", map: "左边的好看", app: "Chọn đồng hồ",
        place: "Ở trung tâm thương mại, Vương Nhất Tuyết và Lưu Minh xem đồng hồ.", image: img("scene-1"), book: "Sách trang 65 và 66",
        dialogue: [
          ["yixue", "你看，这两块手表怎么样？", "Anh xem, hai cái đồng hồ này thế nào?"],
          ["liuming", "都不错！", "Đều đẹp cả!"],
          ["yixue", "我喜欢左边这个。", "Em thích cái bên trái."],
          ["liuming", "我也觉得左边的比右边的好看。", "Anh cũng thấy cái bên trái đẹp hơn cái bên phải."],
          ["yixue", "你看看要多少钱！", "Anh xem bao nhiêu tiền kìa!"],
          ["liuming", "真不便宜！八千八！", "Không rẻ chút nào! Tám nghìn tám!"],
        ],
        words: [
          { zh: "手表", py: "shǒubiǎo", pos: "danh từ", vi: "đồng hồ đeo tay", en: "wristwatch", hv: "thủ biểu", image: img("w-shoubiao"), ex: [["这块手表很漂亮。", "Cái đồng hồ này rất đẹp."]] },
          { zh: "左边", py: "zuǒbian", pos: "danh từ", vi: "bên trái", en: "left side", hv: "tả biên", image: img("w-zuobian"), ex: [["左边的人是我爸爸。", "Người bên trái là bố tôi."]] },
          { zh: "右边", py: "yòubian", pos: "danh từ", vi: "bên phải", en: "right side", hv: "hữu biên", image: img("w-youbian"), ex: [["书店在银行右边。", "Hiệu sách ở bên phải ngân hàng."]] },
          { zh: "比", py: "bǐ", pos: "giới từ", vi: "so với, hơn", en: "than", hv: "tỉ", image: img("w-bi"), ex: [["今天比昨天冷。", "Hôm nay lạnh hơn hôm qua."]] },
        ],
        grammar: [
          { title: "A 比 B……: A … hơn B", formula: ["A", "比", "B", "tính từ"], image: img("w-bi"),
            vi: "Cái hơn đứng trước 比. Tính từ để trần, không thêm 很.",
            arrows: [
              { from: "姐姐高，妹妹不高。", to: "姐姐比妹妹高。", why: "Gộp lại bằng 比." },
              { from: "昨天不冷，今天冷。", to: "今天比昨天冷。", why: "Bên hơn đứng trước." },
              { from: "今天比昨天很冷。", to: "今天比昨天冷。", why: "Có 比 thì bỏ 很.", fix: true },
            ],
            ex: [["他觉得踢足球比打篮球有意思。", "Anh ấy thấy đá bóng thú vị hơn chơi bóng rổ."]],
            build: [["左边的", "cái bên trái"], ["比", "hơn"], ["右边的", "cái bên phải"], ["好看。", "đẹp"]], buildVi: "Cái bên trái đẹp hơn cái bên phải." },
        ],
        chain: { frame: "我觉得___有意思。", vi: "Mình thấy … thú vị hơn …", title: "Cái nào thú vị hơn?", items: [["看书比看电视", "Mình thấy đọc sách thú vị hơn xem tivi."], ["唱歌比跑步", "Mình thấy hát thú vị hơn chạy bộ."], ["看电影比写汉字", "Mình thấy xem phim thú vị hơn viết chữ Hán."]] },
        strokes: ["左", "右"],
      },
      {
        id: "2", time: "课文 2", zh: "更有意思", tone: "zhè ge diàn yǐng gèng yǒu yì si", title: "Xem phim nào?", say: "这个电影更有意思。", map: "更有意思", app: "Rạp phim",
        place: "Bên ngoài rạp phim, hai vợ chồng chọn phim.", image: img("scene-2"), book: "Sách trang 66 đến 68",
        dialogue: [
          ["liuming", "今天有不少电影，我们看个电影吧。", "Hôm nay có nhiều phim, mình xem một phim đi."],
          ["yixue", "好啊！我们看哪个？", "Được đấy! Mình xem phim nào?"],
          ["liuming", "我记得你喜欢看爱情片，我们看那个爱情片，怎么样？", "Anh nhớ em thích phim tình cảm, mình xem phim tình cảm kia nhé?"],
          ["yixue", "还是看这个吧，我看网上说这个电影比那个爱情片更有意思。", "Xem phim này đi, em thấy trên mạng nói phim này còn hay hơn phim tình cảm kia."],
          ["liuming", "好。我去买票。", "Được. Anh đi mua vé."],
          ["yixue", "到网上买吧，网上买比在这里买便宜。", "Mua trên mạng đi, mua trên mạng rẻ hơn mua ở đây."],
        ],
        words: [
          { zh: "记得", py: "jìde", pos: "động từ", vi: "nhớ", en: "remember", hv: "ký đắc", image: img("w-jide"), ex: [["我记得他的名字。", "Tôi nhớ tên anh ấy."]] },
          { zh: "爱情片", py: "àiqíngpiàn", pos: "danh từ", vi: "phim tình cảm", en: "romantic film", hv: "ái tình phiến", image: img("w-aiqingpian"), ex: [["妈妈爱看爱情片。", "Mẹ thích xem phim tình cảm."]] },
          { zh: "有意思", py: "yǒu yìsi", pos: "cụm từ", vi: "thú vị, hay", en: "interesting", hv: "hữu ý tứ", image: img("w-youyisi"), ex: [["这本书很有意思。", "Quyển sách này rất hay."]] },
        ],
        grammar: [
          { title: "比……更 / 还: còn hơn nữa", formula: ["A", "比", "B", "更 hoặc 还", "tính từ"], image: img("w-aiqingpian"),
            vi: "B đã … rồi, A còn hơn nữa. Trong câu có 比 chỉ thêm 更 hoặc 还, không thêm 很, 非常.",
            arrows: [
              { from: "昨天很热。今天更热。", to: "今天比昨天更热。", why: "Cả hai ngày đều nóng." },
              { from: "牛奶很好喝。", to: "奶茶比牛奶还好喝。", why: "还 giống 更." },
              { from: "这个比那个非常好。", to: "这个比那个更好。", why: "Muốn mạnh thì dùng 更.", fix: true },
            ],
            ex: [["网上买比在这里买便宜。", "Mua trên mạng rẻ hơn mua ở đây."]],
            build: [["这个电影", "phim này"], ["比那个", "so với phim kia"], ["更", "còn"], ["有意思。", "hay"]], buildVi: "Phim này còn hay hơn phim kia." },
        ],
        strokes: ["比", "记"],
      },
      {
        id: "3", time: "课文 3", zh: "但是我记得", tone: "suī rán nǐ wàng le dàn shì wǒ jì de", title: "Tuy em quên, nhưng anh nhớ", say: "虽然你忘了，但是我记得。", map: "但是我记得", app: "Bữa tối",
        place: "Ở nhà hàng, Lưu Minh gọi món.", image: img("scene-3"), book: "Sách trang 68 đến 70",
        dialogue: [
          ["liuming", "您好！就要这几个菜吧，谢谢！", "Chào chị! Cho tôi mấy món này thôi, cảm ơn!"],
          ["yixue", "怎么点这么多菜？", "Sao gọi nhiều món thế?"],
          ["liuming", "你想想，今天是几月几号？", "Em nghĩ xem, hôm nay là ngày mấy tháng mấy?"],
          ["yixue", "八月二十七号。啊！我的生日！", "Hai mươi bảy tháng Tám. A! Sinh nhật em!"],
          ["liuming", "生日快乐！虽然你忘了，但是我记得。看看这是什么？", "Chúc mừng sinh nhật! Tuy em quên nhưng anh nhớ. Xem đây là gì nào?"],
          ["yixue", "手表！吃饭、看电影、买手表，今天花了不少钱吧？", "Đồng hồ! Ăn uống, xem phim, mua đồng hồ, hôm nay tốn không ít tiền nhỉ?"],
          ["liuming", "虽然花了一些钱，但是我们过了一个快乐的生日。", "Tuy tốn một ít tiền, nhưng mình đã có một sinh nhật vui."],
        ],
        words: [
          { zh: "点", py: "diǎn", pos: "động từ", vi: "gọi (món)", en: "order (food)", hv: "điểm", image: img("w-dian"), ex: [["我们点菜吧。", "Mình gọi món đi."]] },
          { zh: "虽然", py: "suīrán", pos: "liên từ", vi: "tuy", en: "although", hv: "tuy nhiên", image: img("w-suiran"), ex: [["虽然很累，但是很快乐。", "Tuy mệt nhưng vui."]] },
          { zh: "但是", py: "dànshì", pos: "liên từ", vi: "nhưng", en: "but", hv: "đãn thị", image: img("w-danshi"), ex: [["外边下雪了，但是不太冷。", "Ngoài trời có tuyết nhưng không lạnh lắm."]] },
          { zh: "花", py: "huā", pos: "động từ", vi: "tiêu, tốn", en: "spend", hv: "hoa", image: img("w-hua"), ex: [["今天我花了一百块。", "Hôm nay tôi tiêu một trăm tệ."]] },
        ],
        grammar: [
          { title: "虽然……，但是……: tuy … nhưng …", formula: ["虽然", "điều có thật", "但是", "điều bất ngờ"], image: img("w-suiran"),
            vi: "Vế sau mới là điều muốn nói. Có thể dùng cả hai chữ, hoặc chỉ một chữ.",
            arrows: [
              { from: "你忘了。我记得。", to: "虽然你忘了，但是我记得。", why: "Hai vế trái nhau." },
              { from: "虽然下雪了，但是不太冷。", to: "下雪了，但是不太冷。", why: "Bỏ 虽然 vẫn được." },
              { from: "虽然很累，所以很快乐。", to: "虽然很累，但是很快乐。", why: "虽然 đi với 但是.", fix: true },
            ],
            ex: [["虽然觉得有点儿累，我还是走回家了。", "Tuy thấy hơi mệt, tôi vẫn đi bộ về nhà."]],
            build: [["虽然", "tuy"], ["你忘了，", "em quên"], ["但是", "nhưng"], ["我记得。", "anh nhớ"]], buildVi: "Tuy em quên, nhưng anh nhớ." },
        ],
        strokes: ["但", "花"],
      },
      {
        id: "4", time: "课文 4", zh: "妻子和丈夫", tone: "qī zi jué de jīn tiān hěn kuài lè", title: "Tiểu Ngữ kể chuyện", say: "妻子觉得今天很快乐。", map: "妻子和丈夫", app: "Kể lại",
        place: "Tiểu Ngữ kể về một ngày của hai vợ chồng.", image: img("scene-4"), book: "Sách trang 70 đến 72", letter: "Đọc câu chuyện. Chạm vào từng câu để nghe.",
        dialogue: [
          ["xiaoyu", "虽然妻子忘了今天是自己的生日，但是丈夫记得。", "Tuy vợ quên hôm nay là sinh nhật mình, nhưng chồng nhớ."],
          ["xiaoyu", "丈夫请妻子去饭馆吃饭、去电影院看电影，还给妻子买了一块非常漂亮的手表。", "Chồng mời vợ đi nhà hàng ăn, đi rạp xem phim, còn mua cho vợ một cái đồng hồ rất đẹp."],
          ["xiaoyu", "妻子觉得今天很快乐。", "Vợ thấy hôm nay rất vui."],
        ],
        words: [
          { zh: "妻子", py: "qīzi", pos: "danh từ", vi: "vợ", en: "wife", hv: "thê tử", image: img("w-qizi"), ex: [["他的妻子是老师。", "Vợ anh ấy là cô giáo."]] },
          { zh: "丈夫", py: "zhàngfu", pos: "danh từ", vi: "chồng", en: "husband", hv: "trượng phu", image: img("w-zhangfu"), ex: [["她丈夫在银行工作。", "Chồng cô ấy làm ở ngân hàng."]] },
          { zh: "饭馆", py: "fànguǎn", pos: "danh từ", vi: "nhà hàng, quán ăn", en: "restaurant", hv: "phạn quán", image: img("w-fanguan"), ex: [["这家饭馆的菜很好吃。", "Món ở quán này rất ngon."]] },
        ],
        grammar: [],
        fill: [
          ["我的___在哪儿？你看见了吗？", "手表", "Đồng hồ của tôi đâu? Bạn có thấy không?"],
          ["我___那个超市卖画笔，我们过去看看。", "记得", "Tôi nhớ siêu thị đó bán bút vẽ, mình qua xem đi."],
          ["我们买了很多东西，___了很多钱。", "花", "Chúng tôi mua nhiều đồ, tốn nhiều tiền."],
          ["我昨天看的那个电影很___。", "有意思", "Bộ phim tôi xem hôm qua rất hay."],
          ["___这个人是你妹妹吗？", "左边", "Người bên trái là em gái bạn à?"],
        ],
        look: [
          { image: img("look-1"), zh: "虽然他___很多菜，但是都吃完了。", a: "点了", vi: "Tuy anh ấy gọi nhiều món, nhưng ăn hết cả." },
          { image: img("look-2"), zh: "虽然很晚了，___他还在学习。", a: "但是", vi: "Tuy đã muộn, nhưng cậu ấy vẫn đang học." },
          { image: img("look-3"), zh: "我觉得黑色的___白色的更好看。", a: "比", vi: "Tôi thấy cái đen còn đẹp hơn cái trắng." },
          { image: img("look-4"), zh: "你做的菜比饭馆的菜___好吃。", a: "还", vi: "Món bạn nấu còn ngon hơn món nhà hàng." },
        ],
        pairTitle: "Đóng vai: gọi món ở nhà hàng",
        pair: [["你好！我们点菜。鱼好吃还是肉好吃？", "Chào chị! Chúng tôi gọi món. Cá ngon hay thịt ngon?"], ["鱼比肉更好吃。", "Cá còn ngon hơn thịt."], ["鱼比肉贵吗？", "Cá đắt hơn thịt à?"], ["虽然有点儿贵，但是大家都爱吃。", "Tuy hơi đắt, nhưng ai cũng thích ăn."]],
        strokes: ["妻", "夫"],
      },
    ],

    walk: {
      intro: "Một buổi đi chơi của hai vợ chồng, từ tiệm đồng hồ đến nhà hàng. Sáu câu cho cân.",
      got: "Cân bằng rồi!",
      stops: [
        { time: "Tiệm đồng hồ", vi: "Khen cái bên trái đẹp hơn.", a: "左边的比右边的好看。", o: ["左边的比右边的很好看。", "比左边的右边的好看。"] },
        { time: "Rạp phim", vi: "Nói phim này còn hay hơn phim kia.", a: "这个比那个更有意思。", o: ["这个比那个非常有意思。", "这个更比那个有意思。"] },
        { time: "Mua vé", vi: "Nói mua trên mạng rẻ hơn.", a: "网上买比这里买便宜。", o: ["网上买便宜比这里买。", "网上比买这里买便宜。"] },
        { time: "Nhà hàng", vi: "Vẫy tay, nói muốn gọi món.", a: "你好！我们点菜。", o: ["你好！我们点钱。", "你好！我们记得菜。"] },
        { time: "Bất ngờ", vi: "Tuy em quên, nhưng anh nhớ.", a: "虽然你忘了，但是我记得。", o: ["虽然你忘了，所以我记得。", "但是你忘了，虽然我记得。"] },
        { time: "Tính tiền", vi: "Kể là đã tiêu không ít tiền.", a: "今天花了不少钱。", o: ["今天点了不少钱。", "今天不少花了钱。"] },
      ],
      all: "Đủ sáu câu. Một buổi tối trọn vẹn!",
      some: "Được {n} câu rồi. Đi lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["So sánh hai thứ.", "左边的比右边的好看。"],
      ["Nói thứ này còn hơn nữa.", "这个电影更有意思。"],
      ["Nói tuy … nhưng ….", "虽然你忘了，但是我记得。"],
      ["Gọi món ở nhà hàng.", "我们点菜。"],
      ["Kể đã tiêu bao nhiêu.", "今天花了不少钱。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Hôm nay lạnh hơn hôm qua.", a: "今天比昨天冷。", o: ["今天比昨天很冷。", "比昨天今天冷。"] },
      { id: "q2", l: 1, mode: "listen", say: "真不便宜！八千八！", q: "Nghe. Đồng hồ bao nhiêu tiền?", a: "8800 tệ", o: ["880 tệ", "8008 tệ"] },
      { id: "q3", l: 1, mode: "order", q: "Cái bên trái đẹp hơn cái bên phải.", a: ["左边的", "比", "右边的", "好看。"] },
      { id: "q4", l: 1, mode: "mc", q: "姐姐一米七，妹妹一米五。Câu nào đúng?", a: "姐姐比妹妹高。", o: ["妹妹比姐姐高。", "姐姐比妹妹小。"] },
      { id: "q5", l: 1, mode: "tone", say: "手表", q: "Nghe và chọn pinyin đúng.", a: "shǒubiǎo", o: ["shòubiǎo", "shǒubiāo"] },
      { id: "q6", l: 1, mode: "tf", q: "王一雪喜欢左边的手表。", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "Hiệu sách ở bên phải ngân hàng.", a: "书店在银行右边。", o: ["书店在银行左边。", "银行右边在书店。"] },

      { id: "q8", l: 2, mode: "mc", q: "昨天很热，今天更热。Nói gọn:", a: "今天比昨天更热。", o: ["今天比昨天很热。", "昨天比今天更热。"] },
      { id: "q9", l: 2, mode: "listen", say: "到网上买吧，网上买比在这里买便宜。", q: "Nghe. Vì sao mua trên mạng?", a: "rẻ hơn", o: ["nhanh hơn", "gần hơn"] },
      { id: "q10", l: 2, mode: "order", q: "Phim này còn hay hơn phim kia.", a: ["这个电影", "比那个", "更", "有意思。"] },
      { id: "q11", l: 2, mode: "mc", q: "Tôi nhớ tên anh ấy.", a: "我记得他的名字。", o: ["我忘了他的名字。", "我觉得他的名字。"] },
      { id: "q12", l: 2, mode: "tone", say: "爱情片", q: "Nghe và chọn pinyin đúng.", a: "àiqíngpiàn", o: ["āiqíngpiàn", "àiqīngpiàn"] },
      { id: "q13", l: 2, mode: "tf", q: "他们要看那个爱情片。", a: "Sai", why: "他们看那个更有意思的电影。" },
      { id: "q14", l: 2, mode: "mc", q: "奶茶比牛奶___好喝。", a: "还", o: ["很", "非常"] },

      { id: "q15", l: 3, mode: "mc", q: "虽然很累，___很快乐。", a: "但是", o: ["所以", "因为"] },
      { id: "q16", l: 3, mode: "listen", say: "吃饭、看电影、买手表，今天花了不少钱吧？", q: "Nghe. Hôm nay họ thế nào?", a: "tiêu nhiều tiền", o: ["không mua gì", "không xem phim"] },
      { id: "q17", l: 3, mode: "order", q: "Tuy em quên, nhưng anh nhớ.", a: ["虽然", "你忘了，", "但是", "我记得。"] },
      { id: "q18", l: 3, mode: "mc", q: "Sao gọi nhiều món thế?", a: "怎么点这么多菜？", o: ["怎么花这么多菜？", "怎么这么点多菜？"] },
      { id: "q19", l: 3, mode: "tone", say: "虽然", q: "Nghe và chọn pinyin đúng.", a: "suīrán", o: ["suírán", "suīrǎn"] },
      { id: "q20", l: 3, mode: "tf", q: "王一雪忘了自己的生日。", a: "Đúng" },
      { id: "q21", l: 3, mode: "mc", q: "Ngoài trời có tuyết nhưng không lạnh lắm.", a: "外边下雪了，但是不太冷。", o: ["外边下雪了，所以不太冷。", "外边不太冷，虽然但是下雪。"] },

      { id: "q22", l: 4, mode: "mc", q: "Vợ và chồng:", a: "妻子和丈夫", o: ["爷爷和奶奶", "哥哥和姐姐"] },
      { id: "q23", l: 4, mode: "listen", say: "丈夫请妻子去饭馆吃饭。", q: "Nghe. Ai mời ai?", a: "chồng mời vợ", o: ["vợ mời chồng", "con mời bố mẹ"] },
      { id: "q24", l: 4, mode: "order", q: "Vợ thấy hôm nay rất vui.", a: ["妻子", "觉得", "今天", "很快乐。"] },
      { id: "q25", l: 4, mode: "mc", q: "Đi đâu để ăn? 我们去___吃饭。", a: "饭馆", o: ["书店", "电影院"] },
      { id: "q26", l: 4, mode: "tone", say: "丈夫", q: "Nghe và chọn pinyin đúng.", a: "zhàngfu", o: ["zhāngfu", "zhǎngfu"] },
      { id: "q27", l: 4, mode: "tf", q: "丈夫给妻子买了一条裤子。", a: "Sai", why: "他给妻子买了一块手表。" },
      { id: "q28", l: 4, mode: "mc", q: "Tuy anh ấy gọi nhiều món, nhưng ăn hết cả.", a: "虽然他点了很多菜，但是都吃完了。", o: ["因为他点了很多菜，但是都吃完了。", "但是他点了很多菜，虽然都吃完了。"] },
    ],

    /* topic, left, right, adjective, [vi left, vi right, vi adjective] */
    pairs: [["手表", "左边的", "右边的", "好看", ["cái bên trái", "cái bên phải", "đẹp"]], ["喝的", "奶茶", "绿茶", "好喝", ["trà sữa", "trà xanh", "ngon"]], ["吃的", "面条儿", "饺子", "好吃", ["mì", "sủi cảo", "ngon"]], ["运动", "踢足球", "打篮球", "有意思", ["đá bóng", "chơi bóng rổ", "thú vị"]]],
  };
  const U = window.PCA_UNIT;
  /* side 0 = left wins, 1 = right wins; more = 更 */
  U.cmp = (t, side, more) => { const p = U.pairs[t]; return `我觉得${p[1 + side]}比${p[2 - side]}${more ? "更" : ""}${p[3]}。`; };
  U.cmpVi = (t, side, more) => { const v = U.pairs[t][4]; return `Mình thấy ${v[side]} ${more ? "còn " : ""}${v[2]} hơn ${v[1 - side]}.`; };
  U.extraSay = [...U.pairs.flatMap((_, t) => [0, 1].flatMap((s) => [0, 1].map((m) => U.cmp(t, s, m)))), ...U.pairs.map((p) => `哪个更${p[3]}？`), "哪个好看？", "虽然下雪了，", "虽然很贵，", "虽然我很累，", "虽然下雪了，但是不太冷。", "虽然很贵，但是很好看。", "虽然我很累，但是很快乐。"];
  const watch = (a, b, sq) => `<path d="M-24-128h48l6 60h-60zM-30 8h60l-6 62h-48z" fill="${b}"/>${sq ? `<rect x="-48" y="-78" width="96" height="96" rx="20" fill="${a}"/><rect x="-36" y="-66" width="72" height="72" rx="12" fill="#fff"/>` : `<circle cy="-30" r="50" fill="${a}"/><circle cy="-30" r="38" fill="#fff"/>`}<path d="M0-30v-24M0-30l18 9" stroke="#2c3006" stroke-width="6" stroke-linecap="round"/>`;
  const I = [
    [`<g transform="translate(0 -72) scale(1.050)">${watch("#d9a521", "#7a3f1d")}</g>`, `<g transform="translate(0 -72) scale(1.050)">${watch("#3f6fa8", "#1f3a5c", true)}</g>`],
    ['<path d="M-44-128h88L32 0h-64z" fill="#fff" opacity=".9"/><path d="M-41-100h82L32-4h-64z" fill="#d9a066"/><path d="M-52-138h104v14H-52z" fill="#fff"/><path d="M6-138l16-52" stroke="#e85d86" stroke-width="13"/><g fill="#3a1f10"><circle cx="-18" cy="-14" r="9"/><circle cx="4" cy="-13" r="9"/><circle cx="22" cy="-18" r="9"/><circle cx="-8" cy="-31" r="9"/><circle cx="14" cy="-34" r="9"/></g>', '<path d="M46-74q44-4 38 30T38-22" fill="none" stroke="#fff" stroke-width="13"/><path d="M-56-92H56q0 88-34 92h-44q-34-4-34-92z" fill="#fff"/><ellipse cy="-90" rx="56" ry="15" fill="#a9c95a"/><path d="M-14-122q-12-14 0-28t0-26M16-122q-12-14 0-28t0-26" stroke="#b5b98a" stroke-width="6" fill="none" stroke-linecap="round"/>'],
    ['<path d="M-86-78H86q-6 66-50 78h-72q-44-12-50-78z" fill="#c4472d"/><path d="M-78-80q10-26 32-14 12-24 34-8 16-22 36-4 26-14 34 6 18 2 20 20z" fill="#f6d989"/><path d="M-60-86q30-20 60 0t60-4M-50-96q30-16 54-2" stroke="#d9a941" stroke-width="5" fill="none"/><circle cx="-24" cy="-98" r="17" fill="#fff"/><circle cx="-24" cy="-98" r="8" fill="#ffb52e"/><path d="M30-90L92-160M42-86L106-150" stroke="#7a3f1d" stroke-width="7" stroke-linecap="round"/>', '<ellipse cy="-12" rx="100" ry="16" fill="#fff"/><ellipse cy="-16" rx="78" ry="9" fill="#dfe2b8"/><g fill="#fff3d9" stroke="#d6b77c" stroke-width="4"><path d="M-84-20q4-44 40-44t40 44z"/><path d="M4-20q4-44 40-44t40 44z"/><path d="M-42-50q4-44 40-44t40 44z"/></g><path d="M-66-40l6-14M-46-44v-16M22-40l6-14M42-44v-16M-24-70l6-14M-4-74v-16" stroke="#d6b77c" stroke-width="4"/>'],
    ['<g transform="translate(0 -58) scale(2.600)"><circle r="22" fill="#fff"/><path d="M0-9l9 7-3 10h-12l-3-10z" fill="#2c3006"/><path d="M0-9v-13M9-2l12-4M6 8l8 12M-6 8l-8 12M-9-2l-12-4" stroke="#2c3006" stroke-width="2.500"/></g>', '<g transform="translate(0 -58) scale(2.400)"><circle r="24" fill="#f08a3a"/><path d="M-24 0h48M0-24v48M-17-17q14 17 0 34M17-17q-14 17 0 34" stroke="#6b2f0a" stroke-width="2.500" fill="none"/></g>'],
  ];
  /* tip: -2..2, negative = left goes down */
  U.tip = (side, more) => (side ? 1 : -1) * (more ? 2 : 1);
  const R = 300; const at = (t) => { const a = t * 6 * Math.PI / 180; return [[500 - R * Math.cos(a), 150 - R * Math.sin(a)], [500 + R * Math.cos(a), 150 + R * Math.sin(a)]]; };
  U.scale = (t, tip) => { const P = at(tip), pan = (i) => `<g class="pn" data-pan="${i}" style="transform:translate(${P[i][0]}px,${P[i][1]}px)"><path d="M0 0L-118 226M0 0L118 226" stroke="#a9781a" stroke-width="5"/><path d="M-138 226h276q-14 46-70 46H-68q-56 0-70-46z" fill="#d9a521"/><path d="M-138 226h276v10h-276z" fill="#f3cd62"/><g class="it" transform="translate(0 226)">${I[t][i]}</g><circle r="11" fill="#a9781a"/><rect x="-140" y="0" width="280" height="280" fill="transparent"/></g>`; return `<svg class="sc" viewBox="0 0 1000 620" aria-hidden="true"><path d="M488 150h24v400h-24z" fill="#a9781a"/><path d="M380 590q10-46 120-46t120 46z" fill="#d9a521"/><path d="M360 586h280v24H360z" fill="#a9781a"/>${pan(0)}${pan(1)}<g class="bm" style="transform:rotate(${tip * 6}deg)"><path d="M190 150q160-34 310-34t310 34q-160 12-310 12t-310-12z" fill="#d9a521"/></g><circle cx="500" cy="142" r="30" fill="#a9781a"/><circle cx="500" cy="142" r="15" fill="#f3cd62"/></svg>`; };
  U.setTip = (box, tip) => { const P = at(tip); box.querySelector(".bm").style.transform = `rotate(${tip * 6}deg)`; box.querySelectorAll(".pn").forEach((g, i) => { g.style.transform = `translate(${P[i][0]}px,${P[i][1]}px)`; }); };
})();
