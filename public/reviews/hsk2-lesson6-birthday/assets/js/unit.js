/* HSK 2 Lesson 6, 小雪，生日快乐！ All content of the review page and the presentation. Source: 新HSK教程 2, pages 46–54. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk2-lesson6-birthday", course: "HSK 2", lesson: "Bài 6",
      title: "小雪，生日快乐！", titlePy: "Xiǎo xuě shēng rì kuài lè", titleVi: "Tiểu Tuyết, chúc mừng sinh nhật!",
      hero: "生日快乐！", heroPy: "shēng rì kuài lè", line: "Chọn quà, đặt bánh, thổi nến và vui hết một ngày.",
      about: "大大的蛋糕, 鱼啊肉啊什么的, 高高兴兴地玩. Trang có chiếc bánh sinh nhật: chọn cỡ, chọn màu, chạm nến để thổi. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#e4d4fa", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a birthday table with one cake", navigation: "bunting flags on a string", signature: "dress the cake with doubled adjectives and blow out its candles", fonts: ["Fuzzy Bubbles", "LXGW WenKai GB", "Andika"], palette: ["#5b2a86", "#2a1040", "#f6effd", "#ffd84d", "#e4d4fa"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      "祝": "zhù", "头": "tóu", "张": "zhāng",
      /* earlier lessons */ "乐": "lè", "发": "fā", "服": "fú", "漂": "piào", "谢谢": "xiè xie", "课文": "kè wén", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "白": "Bái", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "客": "kè", "气": "qì", "再": "zài", "小": "xiǎo", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "一": "yī", "请": "qǐng", "妈妈": "mā ma", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "太": "tài", "想": "xiǎng", "十": "shí", "孩子": "hái zi", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "书": "shū", "今天": "jīn tiān", "喜欢": "xǐ huan", "不喜欢": "bù xǐ huan", "今": "jīn", "菜": "cài", "新": "xīn", "真": "zhēn", "去": "qù", "非常": "fēi cháng", "怎么": "zěn me", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "电": "diàn", "影": "yǐng", "胡医生": "Hú yī shēng", "作": "zuò", "小雪": "Xiǎo xuě", "一家": "yì jiā", "那": "nà", "玩": "wán", "杯子": "bēi zi", "售货员": "shòu huò yuán", "水果": "shuǐ guǒ", "衣服": "yī fu", "件": "jiàn", "一件": "yí jiàn", "怎么样": "zěn me yàng", "穿": "chuān", "女": "nǚ", "好吃": "hǎo chī", "电影": "diàn yǐng", "这个": "zhè ge", "水": "shuǐ", "衣": "yī", "果": "guǒ", "我们": "wǒ men", "他": "tā", "还": "hái", "忙": "máng", "和": "hé", "爸爸": "bà ba", "呢": "ne", "做": "zuò", "饭": "fàn", "他们": "tā men", "后": "hòu", "上": "shàng", "桌子上": "zhuō zi shang", "桌子": "zhuō zi", "到": "dào", "吃饭": "chī fàn", "桌": "zhuō", "睡觉": "shuì jiào", "睡": "shuì", "说": "shuō", "要": "yào", "姐姐": "jiě jie", "学生们": "xué shēng men", "孩子们": "hái zi men", "觉": "jiào", "开": "kāi", "高": "gāo", "休息": "xiū xi", "上班": "shàng bān", "日": "rì", "班": "bān", "下": "xià", "漂亮": "piào liang", "了": "le", "觉得": "jué de", "雪": "xuě", "来": "lái", "回": "huí", "回家": "huí jiā", "看看": "kàn kan", "高兴": "gāo xìng", "服务员": "fú wù yuán", "给": "gěi", "杯": "bēi", "早饭": "zǎo fàn", "饺子": "jiǎo zi", "很忙": "hěn máng", "明天": "míng tiān", "电脑": "diàn nǎo", "都": "dōu", "字": "zì", "早": "zǎo", "上学": "shàng xué", "晚": "wǎn", "下班": "xià bān", "上午": "shàng wǔ", "同学们": "tóng xué men", "爱": "ài", "家人": "jiā rén", "出去": "chū qù", "名字": "míng zi", "名": "míng", "完": "wán", "黄": "Huáng", "妹妹": "mèi mei", "只": "zhī", "猫": "māo", "小猫": "xiǎo māo", "狗": "gǒu", "游": "yóu", "打": "dǎ", "就": "jiù", "让": "ràng", "是的": "shì de", "教": "jiào", "但": "dàn", "啊": "a", "教室": "jiào shì", "别": "bié", "过来": "guò lái", "起": "qǐ", "出": "chū", "样": "yàng", "休": "xiū", "息": "xi", "送": "sòng", "累": "lèi", "吃完": "chī wán", "红": "hóng", "绿": "lǜ", "黑": "hēi", "色": "sè", "条": "tiáo", "白色": "bái sè", "黑色": "hēi sè", "面": "miàn", "礼": "lǐ", "快": "kuài", "礼物": "lǐ wù", "准备": "zhǔn bèi", "客气": "kè qi", "刘爷爷": "Liú yé ye", "爸": "bà",
      "生日": "shēng rì", "忘": "wàng", "忘了": "wàng le", "画": "huà", "画画": "huà huà", "画笔": "huà bǐ", "蛋糕": "dàn gāo", "生日蛋糕": "shēng rì dàn gāo", "快乐": "kuài lè", "打开": "dǎ kāi", "长": "cháng", "鱼": "yú", "肉": "ròu", "过": "guò", "过生日": "guò shēng rì", "地": "de", "床": "chuáng", "上床": "shàng chuáng", "舒服": "shū fu", "什么的": "shén me de", "大大的": "dà dà de", "小小的": "xiǎo xiǎo de", "高高的": "gāo gāo de", "长长的": "cháng cháng de", "红红的": "hóng hóng de", "白白的": "bái bái de", "黄黄的": "huáng huáng de", "绿绿的": "lǜ lǜ de", "漂漂亮亮": "piào piào liàng liàng", "高高兴兴": "gāo gāo xìng xìng", "舒舒服服": "shū shū fú fú", "早早": "zǎo zǎo", "面条儿": "miàn tiáo r", "点儿": "diǎn r", "女儿": "nǚ ér", "喜欢不喜欢": "xǐ huan bu xǐ huan", "睡一觉": "shuì yí jiào", "一家人": "yì jiā rén", "一天": "yì tiān", "叫": "jiào", "回家后": "huí jiā hòu", "不上学": "bú shàng xué", "这只": "zhè zhī", "弟弟": "dì di", "真好": "zhēn hǎo", "晚点儿": "wǎn diǎn r", "一个": "yí gè", "好吃的": "hǎo chī de", "很快": "hěn kuài", "起床": "qǐ chuáng", "晚饭": "wǎn fàn",
    },

    cast: {
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
      liuming: { zh: "刘明", vi: "Lưu Minh", image: "../_cast/assets/img/face-liuming.webp", voice: "zh-CN-YunyangNeural" },
      xiaoxue: { zh: "刘小雪", vi: "Lưu Tiểu Tuyết", image: "../_cast/assets/img/face-xiaoxue.webp", voice: "zh-CN-XiaoyiNeural" },
      xiaoming: { zh: "刘小明", vi: "Lưu Tiểu Minh", image: "../_cast/assets/img/face-xiaoming.webp", voice: "zh-CN-YunxiaNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "大大的蛋糕", tone: "wǒ zài gěi tā mǎi gè dà dà de shēng rì dàn gāo", title: "Mua quà gì đây?", say: "我再给她买个大大的生日蛋糕。", map: "大大的蛋糕", app: "Chọn quà",
        place: "Ở nhà, Lưu Minh và Vương Nhất Tuyết bàn chuyện sinh nhật con gái.", image: img("scene-1"), book: "Sách trang 47 và 48",
        dialogue: [
          ["yixue", "明天就是女儿的生日了。", "Mai là sinh nhật con gái rồi."],
          ["liuming", "你不说，我还真忘了。我们给她准备个什么礼物呢？", "Em không nói thì anh quên thật. Mình chuẩn bị quà gì cho con đây?"],
          ["yixue", "她喜欢画画，你觉得画笔怎么样？", "Con thích vẽ, anh thấy bút vẽ thế nào?"],
          ["liuming", "就送画笔吧！", "Tặng bút vẽ đi!"],
          ["yixue", "那我明天上午就去买。", "Vậy sáng mai em đi mua."],
          ["liuming", "好的！我再给她买个大大的生日蛋糕。", "Được! Anh mua thêm cho con một cái bánh sinh nhật thật to."],
        ],
        words: [
          { zh: "生日", py: "shēngrì", pos: "danh từ", vi: "sinh nhật", en: "birthday", hv: "sinh nhật", image: img("w-shengri"), ex: [["今天是我的生日。", "Hôm nay là sinh nhật tôi."]] },
          { zh: "忘", py: "wàng", pos: "động từ", vi: "quên", en: "forget", hv: "vong", image: img("w-wang"), ex: [["我忘了他的名字。", "Tôi quên tên anh ấy rồi."]] },
          { zh: "画", py: "huà", pos: "động từ, danh từ", vi: "vẽ; bức tranh", en: "draw; painting", hv: "họa", image: img("w-hua"), ex: [["妹妹在画画。", "Em gái đang vẽ tranh."]] },
          { zh: "画笔", py: "huàbǐ", pos: "danh từ", vi: "bút vẽ", en: "colour pen; paintbrush", hv: "họa bút", image: img("w-huabi"), ex: [["我想买画笔。", "Tôi muốn mua bút vẽ."]] },
          { zh: "蛋糕", py: "dàngāo", pos: "danh từ", vi: "bánh ngọt", en: "cake", hv: "đản cao", image: img("w-dangao"), ex: [["这个蛋糕很好吃。", "Cái bánh này rất ngon."]] },
        ],
        grammar: [
          { title: "大大的, 漂漂亮亮的: nói đôi cho hay", formula: ["大 → 大大", "漂亮 → 漂漂亮亮", "的"], image: img("w-dangao"),
            vi: "Nói tính từ hai lần thì nghe mạnh hơn và trìu mến hơn. Từ hai chữ AB thì thành AABB.",
            arrows: [
              { from: "一个大蛋糕", to: "一个大大的蛋糕", why: "To thật to, nghe thích hơn." },
              { from: "她很漂亮。", to: "她漂漂亮亮的。", why: "Hai chữ: AABB, cuối có 的." },
              { from: "很大大的蛋糕", to: "大大的蛋糕", why: "Đã nói đôi thì bỏ 很.", fix: true },
            ],
            ex: [["这只猫小小的，真让人喜欢。", "Con mèo này nhỏ xíu, thích quá."]],
            build: [["我", "anh"], ["再给她", "thêm cho con"], ["买个", "mua một cái"], ["大大的蛋糕。", "bánh thật to"]], buildVi: "Anh mua thêm cho con một cái bánh thật to." },
        ],
        chain: { frame: "我想要一个___蛋糕！", vi: "Mình muốn cái bánh …", title: "Cái bánh trong mơ", items: [["大大的", "Mình muốn một cái bánh thật to!"], ["高高的", "Mình muốn một cái bánh thật cao!"], ["红红的", "Mình muốn một cái bánh đỏ rực!"]] },
        strokes: ["画", "忘"],
      },
      {
        id: "2", time: "课文 2", zh: "生日快乐", tone: "Xiǎo xuě shēng rì kuài lè", title: "Mở quà", say: "小雪，生日快乐！", map: "生日快乐", app: "Mở quà",
        place: "Ở phòng khách, cả nhà chúc mừng Tiểu Tuyết.", image: img("scene-2"), book: "Sách trang 48 đến 50",
        dialogue: [
          ["liuming", "小雪，生日快乐！", "Tiểu Tuyết, chúc mừng sinh nhật!"],
          ["xiaoming", "姐姐，生日快乐！", "Chị ơi, chúc mừng sinh nhật!"],
          ["yixue", "小雪，这是爸爸、妈妈送你的礼物。", "Tiểu Tuyết, đây là quà bố mẹ tặng con."],
          ["liuming", "你打开看看喜欢不喜欢。", "Con mở ra xem có thích không."],
          ["xiaoxue", "画笔！我很喜欢！", "Bút vẽ! Con thích lắm!"],
          ["yixue", "那你想画点儿什么？", "Thế con muốn vẽ gì?"],
          ["xiaoxue", "画我们的家！有爸爸、妈妈、弟弟，还有黑色的狗、白色的猫什么的。", "Vẽ nhà mình! Có bố, mẹ, em trai, còn có chó đen, mèo trắng các thứ nữa."],
          ["xiaoming", "那我要画一个穿白色衣服的姐姐。", "Thế em sẽ vẽ một chị gái mặc áo trắng."],
        ],
        words: [
          { zh: "快乐", py: "kuàilè", pos: "tính từ", vi: "vui vẻ", en: "happy", hv: "khoái lạc", image: img("w-kuaile"), ex: [["祝你生日快乐！", "Chúc bạn sinh nhật vui vẻ!"]] },
          { zh: "打开", py: "dǎkāi", pos: "động từ", vi: "mở ra", en: "open", hv: "đả khai", image: img("w-dakai"), ex: [["请打开书。", "Mời mở sách ra."]] },
        ],
        grammar: [
          { title: "……什么的: vân vân, các thứ", formula: ["A、B、C", "什么的"], image: img("w-dakai"),
            vi: "Kể vài thứ rồi thêm 什么的 ở cuối, nghĩa là còn nhiều thứ tương tự nữa.",
            arrows: [
              { from: "鱼、肉、水果", to: "鱼、肉、水果什么的", why: "Còn nữa, không kể hết." },
              { from: "鱼、肉什么的", to: "鱼啊肉啊什么的", why: "Thêm 啊 nghe thân mật hơn." },
              { from: "什么的书、电脑", to: "书、电脑什么的", why: "什么的 luôn đứng cuối.", fix: true },
            ],
            ex: [["桌子上有电脑、杯子、书什么的。", "Trên bàn có máy tính, cốc, sách các thứ."]],
            build: [["我爱吃", "tôi thích ăn"], ["鱼、", "cá"], ["肉、水果", "thịt, hoa quả"], ["什么的。", "các thứ"]], buildVi: "Tôi thích ăn cá, thịt, hoa quả các thứ." },
        ],
        strokes: ["乐", "开"],
      },
      {
        id: "3", time: "课文 3", zh: "高高兴兴地玩", tone: "guò shēng rì zhēn hǎo a", title: "Mì dài và bánh to", say: "过生日真好啊！", map: "高高兴兴地玩", app: "Bữa tiệc",
        place: "Ở phòng khách, cả nhà ăn mừng sinh nhật Tiểu Tuyết.", image: img("scene-3"), book: "Sách trang 50 đến 52",
        dialogue: [
          ["liuming", "小雪，看看今天有什么好吃的。", "Tiểu Tuyết, xem hôm nay có món gì ngon nào."],
          ["xiaoxue", "长长的面条儿，大大的蛋糕。", "Mì dài thật dài, bánh to thật to."],
          ["liuming", "你看，还有鱼啊肉啊什么的，都是你喜欢吃的。", "Con xem, còn cá, thịt các thứ, toàn món con thích."],
          ["xiaoxue", "谢谢爸爸、妈妈！", "Con cảm ơn bố mẹ!"],
          ["yixue", "快去叫弟弟过来吃饭吧，吃完饭我们还要出去玩呢。", "Mau gọi em lại ăn cơm đi, ăn xong nhà mình còn đi chơi nữa."],
          ["xiaoxue", "过生日真好啊！", "Sinh nhật thích thật!"],
          ["yixue", "是的，过生日就要吃好吃的，还要高高兴兴地玩。", "Đúng rồi, sinh nhật là phải ăn ngon, còn phải chơi thật vui."],
        ],
        words: [
          { zh: "长", py: "cháng", pos: "tính từ", vi: "dài", en: "long", hv: "trường", image: img("w-chang"), ex: [["她的头发很长。", "Tóc cô ấy rất dài."]] },
          { zh: "鱼", py: "yú", pos: "danh từ", vi: "cá", en: "fish", hv: "ngư", image: img("w-yu"), ex: [["我爱吃鱼。", "Tôi thích ăn cá."]] },
          { zh: "肉", py: "ròu", pos: "danh từ", vi: "thịt", en: "meat", hv: "nhục", image: img("w-rou"), ex: [["他不吃肉。", "Anh ấy không ăn thịt."]] },
          { zh: "过", py: "guò", pos: "động từ", vi: "đón, trải qua", en: "spend time; celebrate", hv: "quá", image: img("w-guo"), ex: [["我在家过生日。", "Tôi đón sinh nhật ở nhà."]] },
          { zh: "地", py: "de", pos: "trợ từ", vi: "một cách", en: "adverbial particle", image: img("w-de"), ex: [["他们高高兴兴地玩。", "Họ chơi rất vui vẻ."]] },
        ],
        grammar: [
          { title: "高高兴兴地玩: làm một cách …", formula: ["cách làm", "地", "động từ"], image: img("w-de"),
            vi: "地 đọc là de. Nó nối cách làm với hành động đứng sau.",
            arrows: [
              { from: "他很高兴。他说……", to: "他高兴地说……", why: "Gộp thành một câu." },
              { from: "老师到了教室。", to: "老师早早地到了教室。", why: "Đến như thế nào? Từ sớm." },
              { from: "高高兴兴的玩", to: "高高兴兴地玩", why: "Trước động từ thì viết 地.", fix: true },
            ],
            table: [["的", "快乐的一天"], ["地", "快乐地玩"]],
            ex: [["爸爸很快地吃完早饭，就去上班了。", "Bố ăn sáng thật nhanh rồi đi làm."]],
            build: [["我们", "chúng mình"], ["高高兴兴", "thật vui"], ["地", "(một cách)"], ["过生日。", "đón sinh nhật"]], buildVi: "Chúng mình đón sinh nhật thật vui." },
        ],
        strokes: ["长", "鱼"],
      },
      {
        id: "4", time: "课文 4", zh: "快乐的一天", tone: "zhè shì hěn kuài lè de yì tiān", title: "Nhật ký của mẹ", say: "这是很忙、很累，但很快乐的一天。", map: "快乐的一天", app: "Nhật ký",
        place: "Trong phòng, Vương Nhất Tuyết viết nhật ký.", image: img("scene-4"), book: "Sách trang 52 đến 54", letter: "Đọc nhật ký. Chạm vào từng câu để nghe.",
        dialogue: [
          ["yixue", "今天是女儿的生日。", "Hôm nay là sinh nhật con gái."],
          ["yixue", "我们买了蛋糕，做了面条儿，还做了鱼啊肉啊什么的。", "Nhà mình mua bánh, nấu mì, còn làm cá, thịt các thứ."],
          ["yixue", "吃完晚饭，一家人去看了个电影。", "Ăn tối xong, cả nhà đi xem một bộ phim."],
          ["yixue", "回家后，孩子们早早地就上床了。", "Về nhà, bọn trẻ lên giường từ sớm."],
          ["yixue", "明天不上学，他们说要舒舒服服地睡一觉，让我们晚点儿叫他们起床。", "Mai không đi học, chúng bảo muốn ngủ một giấc thật thoải mái, dặn bố mẹ gọi dậy muộn một chút."],
          ["yixue", "这是很忙、很累，但很快乐的一天。", "Đây là một ngày rất bận, rất mệt, nhưng rất vui."],
        ],
        words: [
          { zh: "床", py: "chuáng", pos: "danh từ", vi: "giường", en: "bed", hv: "sàng", image: img("w-chuang"), ex: [["小猫在床上睡觉。", "Mèo con ngủ trên giường."]] },
          { zh: "舒服", py: "shūfu", pos: "tính từ", vi: "thoải mái, dễ chịu", en: "comfortable", hv: "thư phục", image: img("w-shufu"), ex: [["这张床很舒服。", "Cái giường này rất dễ chịu."]] },
        ],
        grammar: [],
        fill: [
          ["明天十点去小雪家，你别___了。", "忘", "Mai mười giờ đến nhà Tiểu Tuyết, bạn đừng quên nhé."],
          ["衣服在___上，你看看想穿哪一件？", "床", "Quần áo ở trên giường, con xem muốn mặc cái nào?"],
          ["看，这是我妹妹___的，漂亮不漂亮？", "画", "Xem này, em gái mình vẽ đấy, đẹp không?"],
          ["这是送你的礼物，快___看看。", "打开", "Đây là quà tặng bạn, mở ra xem đi."],
          ["今天我过了一个非常___的生日。", "快乐", "Hôm nay tôi có một sinh nhật rất vui."],
        ],
        look: [
          { image: img("look-1"), zh: "大家高高兴兴地给他___。", a: "过生日", vi: "Mọi người vui vẻ mừng sinh nhật anh ấy." },
          { image: img("look-2"), zh: "桌子上有电脑、杯子___。", a: "什么的", vi: "Trên bàn có máy tính, cốc các thứ." },
          { image: img("look-3"), zh: "爸爸给他做了___面条儿。", a: "长长的", vi: "Bố nấu cho ông món mì thật dài." },
          { image: img("look-4"), zh: "下班了，他___在家休息。", a: "舒舒服服地", vi: "Tan làm rồi, anh ấy thoải mái nghỉ ở nhà." },
        ],
        pairTitle: "Đóng vai: sinh nhật bạn mình",
        pair: [["生日快乐！这是送你的礼物，快打开看看。", "Chúc mừng sinh nhật! Quà tặng bạn này, mở ra xem đi."], ["谢谢！是画笔，我太喜欢了！", "Cảm ơn! Là bút vẽ, mình thích lắm!"], ["你想吃什么？", "Bạn muốn ăn gì?"], ["蛋糕啊面条儿啊什么的，我都爱吃。", "Bánh, mì các thứ, mình đều thích ăn."]],
        strokes: ["床", "服"],
      },
    ],

    walk: {
      intro: "Một ngày sinh nhật, từ chọn quà đến giờ đi ngủ. Sáu câu cho đủ vui.",
      got: "Thêm một ngọn nến!",
      stops: [
        { time: "Hôm trước", vi: "Suýt quên. Nói mình quên thật.", a: "我真忘了。", o: ["我真画了。", "我忘真了。"] },
        { time: "Ở tiệm bánh", vi: "Đặt một cái bánh thật to.", a: "我要一个大大的蛋糕。", o: ["我要一个很大大的蛋糕。", "我要大大一个蛋糕。"] },
        { time: "Bạn đến cửa", vi: "Chúc mừng người có sinh nhật.", a: "生日快乐！", o: ["快乐生日！", "生日客气！"] },
        { time: "Tặng quà", vi: "Bảo bạn mở ra xem.", a: "快打开看看！", o: ["快开打看看！", "快看打开！"] },
        { time: "Bàn tiệc", vi: "Kể món: cá, thịt các thứ.", a: "有鱼啊肉啊什么的。", o: ["有什么的鱼啊肉啊。", "有鱼肉什么啊。"] },
        { time: "Chơi xong", vi: "Kể rằng cả nhà chơi rất vui.", a: "我们高高兴兴地玩了一天。", o: ["我们高高兴兴的玩了一天。", "我们玩了高高兴兴地一天。"] },
      ],
      all: "Đủ sáu ngọn nến. Ước đi rồi thổi!",
      some: "Được {n} ngọn nến rồi. Đi lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Chúc mừng sinh nhật.", "生日快乐！"],
      ["Tả một món cho thật hấp dẫn.", "大大的蛋糕，长长的面条儿。"],
      ["Kể vài thứ rồi nói “các thứ”.", "鱼啊肉啊什么的。"],
      ["Nói làm việc gì một cách thế nào.", "我们高高兴兴地玩。"],
      ["Mời bạn mở quà.", "你打开看看。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "一个大蛋糕 nói đôi cho hay:", a: "一个大大的蛋糕", o: ["一个大大蛋糕", "一个很大大的蛋糕"] },
      { id: "q2", l: 1, mode: "listen", say: "她喜欢画画，你觉得画笔怎么样？", q: "Nghe. Họ định tặng gì?", a: "bút vẽ", o: ["bức tranh", "quần áo"] },
      { id: "q3", l: 1, mode: "order", q: "Mai là sinh nhật con gái rồi.", a: ["明天", "就是", "女儿的", "生日了。"] },
      { id: "q4", l: 1, mode: "mc", q: "Tôi quên tên anh ấy rồi.", a: "我忘了他的名字。", o: ["我忙了他的名字。", "我忘他的了名字。"] },
      { id: "q5", l: 1, mode: "tone", say: "蛋糕", q: "Nghe và chọn pinyin đúng.", a: "dàngāo", o: ["dāngāo", "dàngào"] },
      { id: "q6", l: 1, mode: "tf", q: "刘明要买生日蛋糕。", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "漂亮 nói đôi là:", a: "漂漂亮亮", o: ["漂亮漂亮", "漂漂亮"] },

      { id: "q8", l: 2, mode: "mc", q: "Chúc mừng sinh nhật!", a: "生日快乐！", o: ["快乐生日！", "生日高兴！"] },
      { id: "q9", l: 2, mode: "listen", say: "那我要画一个穿白色衣服的姐姐。", q: "Nghe. Em trai vẽ ai?", a: "chị gái", o: ["bố", "mẹ"] },
      { id: "q10", l: 2, mode: "order", q: "Con mở ra xem có thích không.", a: ["你", "打开", "看看", "喜欢不喜欢。"] },
      { id: "q11", l: 2, mode: "mc", q: "Trên bàn có sách, cốc các thứ.", a: "桌子上有书、杯子什么的。", o: ["桌子上有什么的书、杯子。", "桌子上什么的有书、杯子。"] },
      { id: "q12", l: 2, mode: "tone", say: "快乐", q: "Nghe và chọn pinyin đúng.", a: "kuàilè", o: ["kuāilè", "kuàilē"] },
      { id: "q13", l: 2, mode: "tf", q: "小雪不喜欢画笔。", a: "Sai", why: "她很喜欢画笔。" },
      { id: "q14", l: 2, mode: "mc", q: "小雪想画什么？", a: "他们的家", o: ["蛋糕和鱼", "她的老师"] },

      { id: "q15", l: 3, mode: "mc", q: "他们高高兴兴___玩。", a: "地", o: ["的", "了"] },
      { id: "q16", l: 3, mode: "listen", say: "吃完饭我们还要出去玩呢。", q: "Nghe. Ăn xong thì làm gì?", a: "đi chơi", o: ["đi ngủ", "vẽ tranh"] },
      { id: "q17", l: 3, mode: "order", q: "Cô giáo đến lớp từ sớm.", a: ["老师", "早早地", "到了", "教室。"] },
      { id: "q18", l: 3, mode: "mc", q: "Sinh nhật ở Trung Quốc thường ăn món gì cho sống lâu?", a: "长长的面条儿", o: ["大大的鱼", "小小的饺子"] },
      { id: "q19", l: 3, mode: "tone", say: "长", q: "Nghe và chọn pinyin đúng.", a: "cháng", o: ["chāng", "chàng"] },
      { id: "q20", l: 3, mode: "tf", q: "今天的菜都是小雪喜欢吃的。", a: "Đúng" },
      { id: "q21", l: 3, mode: "mc", q: "Tôi đón sinh nhật ở nhà.", a: "我在家过生日。", o: ["我在家做生日。", "我过生日在家。"] },

      { id: "q22", l: 4, mode: "mc", q: "Tôi muốn ngủ một giấc thật thoải mái.", a: "我想舒舒服服地睡一觉。", o: ["我想舒服舒服地睡一觉。", "我想睡一觉舒舒服服地。"] },
      { id: "q23", l: 4, mode: "listen", say: "吃完晚饭，一家人去看了个电影。", q: "Nghe. Cả nhà đi đâu?", a: "đi xem phim", o: ["đi ăn mì", "đi mua bánh"] },
      { id: "q24", l: 4, mode: "order", q: "Bọn trẻ lên giường từ sớm.", a: ["孩子们", "早早地", "就", "上床了。"] },
      { id: "q25", l: 4, mode: "mc", q: "Con mèo ngủ ở đâu? 小猫在___上睡觉。", a: "床", o: ["肉", "鱼"] },
      { id: "q26", l: 4, mode: "tone", say: "舒服", q: "Nghe và chọn pinyin đúng.", a: "shūfu", o: ["shùfu", "shúfu"] },
      { id: "q27", l: 4, mode: "tf", q: "孩子们明天要早点儿起床。", a: "Sai", why: "明天不上学，他们要晚点儿起床。" },
      { id: "q28", l: 4, mode: "mc", q: "Một ngày rất bận, rất mệt, nhưng rất vui.", a: "很忙、很累，但很快乐的一天。", o: ["很忙、很累，但很快乐地一天。", "很快乐，但一天很忙的累。"] },
    ],

    sizes: [["大大的", "to thật to", 1, 1], ["小小的", "nhỏ xinh", .56, .62], ["高高的", "cao thật cao", .72, 1.42]],
    colors: [["红红的", "đỏ", "#d9304c", "#a81c35"], ["黄黄的", "vàng", "#ffcf33", "#dfa700"], ["绿绿的", "xanh lá", "#58b368", "#3b8b4b"], ["白白的", "trắng", "#ffffff", "#dcd3ea"]],
  };
  const U = window.PCA_UNIT;
  U.say = (s, c) => `一个${U.sizes[s][0]}、${U.colors[c][0]}蛋糕！`; U.vi = (s, c) => `Một cái bánh ${U.colors[c][1]}, ${U.sizes[s][1]}!`;
  U.extraSay = ["我爱吃鱼、肉、蛋糕什么的。", "她喜欢画笔啊画啊礼物啊什么的。", ...U.sizes.flatMap((_, s) => U.colors.map((__, c) => U.say(s, c))), "生日快乐！"];
  /* the cake: size, colour, lit candles; base line at y=470 */
  U.cake = (s, c, lit = [1, 1, 1], tap) => { const [, , wx, hy] = U.sizes[s], [, , a, b] = U.colors[c], w = 460 * wx, h = 230 * hy, T = 470 - h, tw = w * .62, th = h * .42, TT = T - th, drip = (x0, W, y, d) => { let p = `M${x0} ${y}h${W}`, n = Math.max(4, Math.round(W / 62)), k = W / n; for (let i = 0; i < n; i++) { const q = d * [1, .6, 1.250, .75][i % 4]; p += `v${q}a${k / 2} ${k / 2} 0 0 1${-k} 0v${-q}`; } return `${p}z`; };
    const cx = 400, can = [-1, 0, 1].map((i, k) => { const x = cx + i * tw * .3; return `<g ${tap ? `class="cd" data-candle="${k}"` : ""}><path d="M${x - 7} ${TT - 74}h14v78h-14z" fill="${["#5b2a86", "#2f9bd6", "#5b2a86"][k]}"/><path d="M${x - 7} ${TT - 50}l14-12M${x - 7} ${TT - 22}l14-12" stroke="#fff" stroke-width="5"/><path d="M${x} ${TT - 74}v-10" stroke="#2a1040" stroke-width="3"/>${lit[k] ? `<path class="fl" d="M${x} ${TT - 122}q18 24 0 40q-18-16 0-40z" fill="#ff9d1f"/><path d="M${x} ${TT - 106}q8 13 0 22q-8-9 0-22z" fill="#fff3a8"/>` : `<path d="M${x} ${TT - 90}q-12-12 0-22t0-22" stroke="#9a86b3" stroke-width="4" fill="none" stroke-linecap="round"/>`}<rect x="${x - tw * .15}" y="${TT - 130}" width="${tw * .3}" height="134" fill="transparent"/></g>`; }).join("");
    return `<svg class="ck" viewBox="0 0 800 520" aria-hidden="true"><ellipse cx="400" cy="478" rx="${w * .5 + 84}" ry="30" fill="#fff"/><ellipse cx="400" cy="472" rx="${w * .5 + 58}" ry="20" fill="#cbb6e6"/><path d="M${cx - w / 2} ${T + 14}q0-14 14-14h${w - 28}q14 0 14 14V470H${cx - w / 2}z" fill="#f4c98e"/><path d="M${cx - w / 2} ${T + h * .52}h${w}v${h * .12}h${-w}z" fill="#fff6e3"/><path d="${drip(cx - w / 2, w, T, h * .2)}" fill="${a}"/><path d="M${cx - w / 2} ${T + 14}q0-14 14-14h${w - 28}q14 0 14 14z" fill="${b}"/>
      <path d="M${cx - tw / 2} ${TT + 12}q0-12 12-12h${tw - 24}q12 0 12 12V${T}H${cx - tw / 2}z" fill="#f4c98e"/><path d="${drip(cx - tw / 2, tw, TT, th * .24)}" fill="${a}"/><path d="M${cx - tw / 2} ${TT + 12}q0-12 12-12h${tw - 24}q12 0 12 12z" fill="${b}"/>
      ${[...Array(7)].map((_, i) => `<circle cx="${cx - w / 2 + w * (i + .5) / 7}" cy="466" r="${Math.min(20, w / 17)}" fill="${c === 3 ? "#ffd84d" : "#fff"}"/>`).join("")}${can}</svg>`; };
})();
