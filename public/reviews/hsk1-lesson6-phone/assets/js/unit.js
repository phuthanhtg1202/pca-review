/* HSK 1 Lesson 6, 你的手机号是多少？ All content of the review page and the presentation. Source: 新HSK教程 1, pages 35–42. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk1-lesson6-phone", course: "HSK 1", lesson: "Bài 6",
      title: "你的手机号是多少？", titlePy: "nǐ de shǒu jī hào shì duō shao", titleVi: "Số điện thoại của bạn là bao nhiêu?",
      hero: "手机号", heroPy: "shǒu jī hào", line: "Đọc số điện thoại, rủ nhau đi siêu thị, đặt chỗ ăn tối và gọi taxi.",
      about: "Đọc số điện thoại từng chữ số, nói muốn làm gì với 想, đi đâu để làm gì, đi bằng gì. Trang làm theo màn hình điện thoại: bấm phím để nghe từng số, các phần là ứng dụng ở thanh dưới. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#5a2fd6", navLabel: "Các ứng dụng", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a phone: the landing is a keypad that reads every digit aloud", navigation: "a dock of apps at the bottom of the screen", signature: "the lit keypad", fonts: ["Lexend", "LXGW WenKai GB", "Andika"], palette: ["#5a2fd6", "#241155", "#efeaff", "#7cf2ac", "#ffffff"] },
    hero: { image: img("hero"), focus: "50% 40%" },

    lexicon: {
      "手机": "shǒu jī", "手机号": "shǒu jī hào", "电话": "diàn huà", "明天": "míng tiān", "今天": "jīn tiān", "哪儿": "nǎ r", "超市": "chāo shì", "东西": "dōng xi", "牛奶": "niú nǎi", "晚饭": "wǎn fàn", "那边": "nà biān", "包子": "bāo zi", "非常": "fēi cháng", "好吃": "hǎo chī", "米饭": "mǐ fàn", "怎么": "zěn me", "出租车": "chū zū chē", "西安饭店": "Xī ān fàn diàn", "饭店": "fàn diàn", "多少": "duō shao", "星期天": "xīng qī tiān", "星期一": "xīng qī yī", "星期二": "xīng qī èr", "星期六": "xīng qī liù", "休息": "xiū xi", "面条儿": "miàn tiáo r", "饺子": "jiǎo zi", "一些": "yì xiē", "做饭": "zuò fàn", "喜欢": "xǐ huan",
      "哥哥": "gē ge", "姐姐": "jiě jie", "妈妈": "mā ma", "爸爸": "bà ba", "学生": "xué shēng", "老师": "lǎo shī", "同学": "tóng xué", "什么": "shén me", "名字": "míng zi", "你好": "nǐ hǎo", "再见": "zài jiàn", "谢谢": "xiè xie", "我们": "wǒ men", "你们": "nǐ men", "他们": "tā men", "课文": "kè wén", "练习": "liàn xí", "复习": "fù xí", "好的": "hǎo de", "不想": "bù xiǎng", "不去": "bú qù", "一起": "yì qǐ", "不是": "bú shì",
      "李文": "Lǐ Wén", "白家月": "Bái Jiā yuè", "家月": "Jiā yuè", "陈天中": "Chén Tiān zhōng", "王一雪": "Wáng Yī xuě", "刘明": "Liú Míng", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "幺": "yāo",
      "号": "hào", "去": "qù", "想": "xiǎng", "买": "mǎi", "些": "xiē", "吃": "chī", "坐": "zuò", "车": "chē", "机": "jī", "手": "shǒu",
      "我": "wǒ", "你": "nǐ", "您": "nín", "他": "tā", "她": "tā", "是": "shì", "的": "de", "不": "bù", "很": "hěn", "也": "yě", "还": "hái", "这": "zhè", "哪": "nǎ", "人": "rén", "忙": "máng", "吗": "ma", "呢": "ne", "几": "jǐ", "有": "yǒu", "个": "gè", "好": "hǎo", "会": "huì", "做": "zuò", "菜": "cài", "家": "jiā", "和": "hé", "对": "duì",
      "零": "líng", "一": "yī", "二": "èr", "三": "sān", "四": "sì", "五": "wǔ", "六": "liù", "七": "qī", "八": "bā", "九": "jiǔ", "十": "shí",
    },

    cast: {
      liwen: { zh: "李文", vi: "Lý Văn", image: face("liwen"), voice: "zh-CN-YunxiNeural" },
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: face("jiayue"), voice: "zh-CN-XiaoyiNeural" },
      tian: { zh: "陈天中", vi: "Trần Thiên Trung", image: face("tian"), voice: "zh-CN-YunjianNeural" },
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết (mẹ)", image: face("yixue"), voice: "zh-CN-XiaoxiaoNeural" },
      liuming: { zh: "刘明", vi: "Lưu Minh (bố)", image: face("liuming"), voice: "zh-CN-YunyangNeural" },
      xiaoxue: { zh: "刘小雪", vi: "Lưu Tiểu Tuyết", image: face("xiaoxue"), voice: "zh-CN-XiaoyiNeural" },
      xiaoming: { zh: "刘小明", vi: "Lưu Tiểu Minh", image: face("xiaoming"), voice: "zh-CN-YunxiaNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "手机号", icon: "号", app: "Số điện thoại", tone: "shǒu jī hào shì duō shao", title: "Cho mình xin số điện thoại", say: "你的手机号是多少？", map: "手机号",
        place: "Trong khuôn viên trường, Lý Văn xin số điện thoại của Bạch Gia Nguyệt.", image: img("scene-1"), book: "Sách trang 36",
        dialogue: [
          ["liwen", "家月，你的手机号是多少？", "Gia Nguyệt, số điện thoại của cậu là bao nhiêu?"],
          ["jiayue", "我的手机号是33601493190。", "Số của mình là +33 601493190."],
          ["liwen", "我的手机号是8613552721160。", "Số của mình là +86 13552721160."],
          ["jiayue", "好的。", "Được rồi."],
        ],
        words: [
          { zh: "手机", py: "shǒujī", pos: "danh từ", vi: "điện thoại di động", en: "cell phone", hv: "thủ cơ", image: img("w-shouji"), ex: [["这是我的新手机。", "Đây là điện thoại mới của tôi."]] },
          { zh: "电话", py: "diànhuà", pos: "danh từ", vi: "điện thoại, cuộc gọi", en: "telephone; call", hv: "điện thoại", image: img("w-dianhua"), ex: [["你的电话是多少？", "Số điện thoại của bạn là bao nhiêu?"]], note: "Khi hỏi số, nói 手机号 hay 电话 đều được." },
          { zh: "号", py: "hào", pos: "danh từ", vi: "số (điện thoại, phòng…)", en: "number", hv: "hiệu", image: img("w-hao"), say: "手机号", ex: [["我的手机号", "số điện thoại của tôi"]] },
        ],
        grammar: [
          { title: "Đọc số điện thoại từng chữ số", formula: ["我的手机号是", "từng số, từ trái sang"], image: img("w-shouji"),
            vi: "Không gộp thành hàng chục hay hàng trăm. Số 1 đọc là yāo để khỏi nhầm với 七 (qī).",
            arrows: [
              { from: "yī", to: "yāo", why: "Chỉ trong số điện thoại, số phòng, số xe: 1 đọc là yāo." },
              { from: "你的手机号是几？", to: "你的手机号是多少？", why: "Số dài nên hỏi bằng 多少, không dùng 几.", fix: true },
              { from: "你的手机号是多少？", to: "你的电话是多少？", why: "Hai câu cùng nghĩa." },
            ],
            ex: [["我的手机号是13126975002。", "Số của tôi là 13126975002."]],
            build: [["你的", "của bạn"], ["手机号", "số điện thoại"], ["是", "là"], ["多少？", "bao nhiêu"]], buildVi: "Số điện thoại của bạn là bao nhiêu?" },
        ],
        strokes: ["手", "机"],
      },
      {
        id: "2", time: "课文 2", zh: "超市", icon: "买", app: "Siêu thị", tone: "wǒ xiǎng qù chāo shì", title: "Mai bạn đi đâu?", say: "明天你去哪儿？", map: "去超市",
        place: "Tan học, Trần Thiên Trung hỏi Bạch Gia Nguyệt mai đi đâu.", image: img("scene-2"), book: "Sách trang 37 và 38",
        dialogue: [
          ["tian", "家月，明天你去哪儿？", "Gia Nguyệt, mai cậu đi đâu?"],
          ["jiayue", "我想去超市买东西。", "Mình muốn đi siêu thị mua đồ."],
          ["tian", "你去超市买什么？", "Cậu đi siêu thị mua gì?"],
          ["jiayue", "我想买些牛奶。", "Mình muốn mua ít sữa."],
        ],
        words: [
          { zh: "明天", py: "míngtiān", pos: "danh từ", vi: "ngày mai", en: "tomorrow", hv: "minh thiên", image: img("w-mingtian"), ex: [["明天我休息。", "Mai tôi nghỉ."]] },
          { zh: "去", py: "qù", pos: "động từ", vi: "đi (đến)", en: "go to", hv: "khứ", image: img("w-qu"), ex: [["我去超市。", "Tôi đi siêu thị."]], note: "Nơi đến đứng ngay sau 去, không cần từ nào ở giữa." },
          { zh: "哪儿", py: "nǎr", pos: "đại từ", vi: "đâu, ở đâu", en: "where", image: img("w-nar"), ex: [["你去哪儿？", "Bạn đi đâu?"]] },
          { zh: "想", py: "xiǎng", pos: "động từ năng nguyện", vi: "muốn (làm gì)", en: "want; would like", hv: "tưởng", image: img("w-xiang"), ex: [["我想去超市。", "Tôi muốn đi siêu thị."]], note: "Bài 3: 想你 là nhớ bạn. Trước động từ thì 想 là muốn." },
          { zh: "超市", py: "chāoshì", pos: "danh từ", vi: "siêu thị", en: "supermarket", hv: "siêu thị", image: img("w-chaoshi"), ex: [["超市有牛奶。", "Siêu thị có sữa."]] },
          { zh: "买", py: "mǎi", pos: "động từ", vi: "mua", en: "buy", hv: "mãi", image: img("w-mai"), ex: [["你买什么？", "Bạn mua gì?"]] },
          { zh: "东西", py: "dōngxi", pos: "danh từ", vi: "đồ, món đồ", en: "thing", hv: "đông tây", image: img("w-dongxi"), ex: [["我去买东西。", "Tôi đi mua đồ."]] },
          { zh: "些", py: "xiē", pos: "lượng từ", vi: "một ít, vài", en: "some", hv: "ta", image: img("w-xie"), say: "一些", ex: [["买些东西", "mua ít đồ"]], note: "一些 bỏ 一 khi đứng sau động từ." },
          { zh: "牛奶", py: "niúnǎi", pos: "danh từ", vi: "sữa bò", en: "milk", hv: "ngưu nãi", image: img("w-niunai"), ex: [["我想买牛奶。", "Tôi muốn mua sữa."]] },
        ],
        grammar: [
          { title: "想 + động từ: muốn làm gì", formula: ["ai", "想 / 不想", "động từ"], image: img("w-xiang"),
            vi: "想 đứng trước động từ, giống “muốn” trong tiếng Việt.",
            arrows: [
              { from: "我去超市。", to: "我想去超市。", why: "Thêm 想: từ “tôi đi” thành “tôi muốn đi”." },
              { from: "我想休息。", to: "我不想休息。", why: "Không muốn: 不想." },
              { from: "我想你。", to: "我想买牛奶。", why: "Sau 想 là người: nhớ. Sau 想 là động từ: muốn." },
            ],
            ex: [["我哥哥不想休息。", "Anh trai tôi không muốn nghỉ."]] },
          { title: "Đi đâu để làm gì", formula: ["ai", "去", "nơi đến", "việc sẽ làm"], image: img("scene-2"),
            vi: "Việc nào xảy ra trước thì nói trước. Không cần từ nào nghĩa là “để”.",
            arrows: [
              { from: "我去超市。", to: "我去超市买东西。", why: "Nối thẳng việc thứ hai vào sau." },
              { from: "我买东西去超市。", to: "我去超市买东西。", why: "Đi trước, mua sau.", fix: true },
              { from: "我想去超市。", to: "我想去超市买牛奶。", why: "想 đứng trước cả chuỗi việc." },
            ],
            ex: [["你去超市买什么？", "Bạn đi siêu thị mua gì?"]],
            build: [["我", "tôi"], ["想", "muốn"], ["去超市", "đi siêu thị"], ["买", "mua"], ["东西。", "đồ"]], buildVi: "Tôi muốn đi siêu thị mua đồ." },
        ],
        chain: { frame: "我想去超市买___。", vi: "Đổi món cần mua.", title: "Bạn đi siêu thị mua gì?", items: [["牛奶", "Tôi muốn đi siêu thị mua sữa.", img("w-niunai")], ["米饭", "Tôi muốn đi siêu thị mua cơm.", img("w-mifan")], ["饺子", "Tôi muốn đi siêu thị mua sủi cảo.", img("w-dongxi")], ["一些菜", "Tôi muốn đi siêu thị mua ít rau.", img("w-xie")]] },
        strokes: ["去", "买"],
      },
      {
        id: "3", time: "课文 3", zh: "吃晚饭", icon: "吃", app: "Ăn tối", tone: "wǒ men zěn me qù", title: "Chủ nhật ăn tối ở đâu?", say: "我们怎么去？", map: "坐出租车",
        place: "Ở nhà, bốn người bàn chuyện ăn tối cuối tuần.", image: img("scene-3"), book: "Sách trang 38 đến 41",
        dialogue: [
          ["yixue", "星期天我们去哪儿吃晚饭？", "Chủ nhật nhà mình đi đâu ăn tối?"],
          ["liuming", "我还想去西安饭店。", "Anh vẫn muốn đến nhà hàng Tây An."],
          ["xiaoxue", "那边的包子非常好吃，我想吃包子。", "Bánh bao ở đó cực kỳ ngon, con muốn ăn bánh bao."],
          ["xiaoming", "妈妈，我想吃米饭，不想吃包子。", "Mẹ ơi, con muốn ăn cơm, không muốn ăn bánh bao."],
          ["yixue", "好的。我们怎么去？", "Được. Mình đi bằng gì?"],
          ["liuming", "坐出租车去。", "Đi taxi."],
        ],
        words: [
          { zh: "吃", py: "chī", pos: "động từ", vi: "ăn", en: "eat", hv: "ngật", image: img("w-chi"), ex: [["你想吃什么？", "Bạn muốn ăn gì?"]] },
          { zh: "晚饭", py: "wǎnfàn", pos: "danh từ", vi: "bữa tối", en: "dinner", hv: "vãn phạn", image: img("w-wanfan"), ex: [["我们去吃晚饭。", "Chúng ta đi ăn tối."]] },
          { zh: "那边", py: "nàbiān", pos: "đại từ", vi: "bên đó, đằng kia", en: "there", image: img("w-nabian"), ex: [["超市，那边有。", "Siêu thị thì bên kia có."]] },
          { zh: "包子", py: "bāozi", pos: "danh từ", vi: "bánh bao", en: "steamed bun", hv: "bao tử", image: img("w-baozi"), ex: [["我想买两个包子。", "Tôi muốn mua hai cái bánh bao."]] },
          { zh: "非常", py: "fēicháng", pos: "phó từ", vi: "vô cùng, cực kỳ", en: "very; extremely", hv: "phi thường", image: img("w-feichang"), ex: [["我非常喜欢它。", "Tôi vô cùng thích nó."]], note: "Mạnh hơn 很." },
          { zh: "好吃", py: "hǎochī", pos: "tính từ", vi: "ngon", en: "delicious", hv: "hảo ngật", image: img("w-haochi"), ex: [["包子很好吃。", "Bánh bao rất ngon."]], note: "好 + động từ: 好看 là đẹp, 好吃 là ngon." },
          { zh: "米饭", py: "mǐfàn", pos: "danh từ", vi: "cơm trắng", en: "rice", hv: "mễ phạn", image: img("w-mifan"), ex: [["我想吃米饭。", "Tôi muốn ăn cơm."]] },
          { zh: "怎么", py: "zěnme", pos: "đại từ", vi: "thế nào, bằng cách nào", en: "how", hv: "chẩm ma", image: img("w-zenme"), ex: [["你怎么去？", "Bạn đi bằng gì?"]] },
          { zh: "坐", py: "zuò", pos: "động từ", vi: "ngồi, đi (xe)", en: "take; sit", hv: "tọa", image: img("w-zuo"), ex: [["我坐出租车去。", "Tôi đi bằng taxi."]] },
          { zh: "出租车", py: "chūzūchē", pos: "danh từ", vi: "taxi", en: "taxi", hv: "xuất tô xa", image: img("w-chuzuche"), ex: [["她坐出租车去超市。", "Cô ấy đi taxi đến siêu thị."]] },
        ],
        grammar: [
          { title: "怎么 + động từ: bằng cách nào", formula: ["ai", "怎么", "去？"], image: img("w-zenme"),
            vi: "怎么 đứng trước động từ. Trả lời bằng 坐 + xe + 去.",
            arrows: [
              { from: "我们去怎么？", to: "我们怎么去？", why: "Tiếng Việt nói “đi thế nào”, tiếng Trung đặt 怎么 lên trước.", fix: true },
              { from: "怎么去？", to: "坐出租车去。", why: "Thay 怎么 bằng cách đi." },
              { from: "我去超市坐出租车。", to: "我坐出租车去超市。", why: "Lên xe trước rồi mới tới nơi.", fix: true },
            ],
            ex: [["她怎么去超市？", "Cô ấy đi siêu thị bằng gì?"]],
            build: [["我们", "chúng tôi"], ["坐出租车", "đi taxi"], ["去", "đến"], ["西安饭店", "nhà hàng Tây An"], ["吃晚饭。", "ăn tối"]], buildVi: "Chúng tôi đi taxi đến nhà hàng Tây An ăn tối." },
        ],
        strokes: ["吃", "坐"],
      },
      {
        id: "4", time: "练习", zh: "说一说", icon: "说", app: "Kế hoạch", tone: "nǐ xiǎng chī shén me", title: "Lên kế hoạch cho tuần này", say: "你想吃什么？", map: "你想吃什么？",
        place: "Điền từ, nhìn ảnh nói câu, rồi hỏi bạn muốn ăn gì.", image: img("scene-4"), book: "Sách trang 41 và 42", kind: "sound",
        words: [], grammar: [],
        fill: [
          ["我想___超市买牛奶。", "去", "Tôi muốn đi siêu thị mua sữa."],
          ["我们___出租车去西安饭店吃晚饭。", "坐", "Chúng tôi đi taxi đến nhà hàng Tây An ăn tối."],
          ["你想吃什么？我想吃___。", "米饭", "Con muốn ăn gì? Con muốn ăn cơm."],
          ["你的手机号是___？", "多少", "Số điện thoại của bạn là bao nhiêu?"],
          ["我去超市___东西。", "买", "Tôi đi siêu thị mua đồ."],
        ],
        look: [
          { image: img("look-1"), zh: "她的___是多少？", a: "手机号", vi: "Số điện thoại của cô ấy là bao nhiêu?" },
          { image: img("look-2"), zh: "我想去超市___。", a: "买牛奶", vi: "Tôi muốn đi siêu thị mua sữa." },
          { image: img("look-3"), zh: "王一雪想___去超市。", a: "坐出租车", vi: "Vương Nhất Tuyết muốn đi taxi đến siêu thị." },
          { image: img("look-4"), zh: "这些包子非常___。", a: "好吃", vi: "Những cái bánh bao này cực kỳ ngon." },
        ],
        pairTitle: "Hai người một cặp: thứ Hai, thứ Ba, thứ Bảy ăn gì?",
        pair: [["星期一你想吃什么？", "Thứ Hai bạn muốn ăn gì?"], ["我想吃包子，你呢？", "Mình muốn ăn bánh bao, còn bạn?"], ["我想吃面条儿。", "Mình muốn ăn mì."], ["好的，我们去哪儿吃？", "Được, mình đi đâu ăn?"]],
        strokes: ["明", "天"],
      },
    ],

    walk: {
      intro: "Sáu tin nhắn đang chờ. Chọn câu trả lời hoặc câu hỏi đúng để gửi đi.",
      got: "Đã gửi!",
      stops: [
        { time: "Tin 1", vi: "Muốn xin số điện thoại của bạn mới.", a: "你的手机号是多少？", o: ["你的手机号是几岁？", "你是手机吗？"] },
        { time: "Tin 2", vi: "Hỏi bạn mai đi đâu.", a: "明天你去哪儿？", o: ["明天你去什么？", "你是明天吗？"] },
        { time: "Tin 3", vi: "Rủ: mình muốn đi siêu thị mua đồ.", a: "我想去超市买东西。", o: ["我买东西想超市。", "我想超市去东西。"] },
        { time: "Tin 4", vi: "Bạn hỏi: 你想吃什么？", a: "我想吃包子。", o: ["我想坐包子。", "我不买什么。"] },
        { time: "Tin 5", vi: "Hỏi đi bằng gì.", a: "我们怎么去？", o: ["我们去怎么？", "我们多少去？"] },
        { time: "Tin 6", vi: "Trả lời: đi taxi.", a: "坐出租车去。", o: ["去坐出租车吗？", "买出租车吃。"] },
      ],
      all: "Sáu tin đã gửi hết. Hẹn gặp ở nhà hàng Tây An!",
      some: "Đã gửi {n} tin. Đi lại một vòng để gửi đủ sáu tin nhé.",
    },

    cando: [
      ["Hỏi và đọc số điện thoại.", "你的手机号是多少？"],
      ["Nói mình muốn hay không muốn làm gì.", "我不想吃包子。"],
      ["Nói đi đâu để làm gì.", "我去超市买东西。"],
      ["Hỏi và nói đi bằng gì.", "我坐出租车去。"],
      ["Khen món ăn.", "包子非常好吃。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Hỏi số điện thoại của bạn.", a: "你的手机号是多少？", o: ["你的手机号是几？", "你的手机多大？"], why: "Số dài thì hỏi bằng 多少." },
      { id: "q2", l: 1, mode: "mc", q: "Trong số điện thoại, số 1 đọc là gì?", a: "yāo", o: ["yī", "yào"] },
      { id: "q3", l: 1, mode: "listen", say: "13552721160", q: "Nghe và chọn số đúng.", a: "13552721160", o: ["13552727160", "13522751160"] },
      { id: "q4", l: 1, mode: "listen", say: "601493190", q: "Nghe và chọn số đúng.", a: "601493190", o: ["607493790", "601943190"] },
      { id: "q5", l: 1, mode: "order", q: "Số điện thoại của tôi là bao nhiêu nhỉ?", a: ["我的", "手机号", "是", "多少？"] },
      { id: "q6", l: 1, mode: "tone", say: "手机", q: "Nghe và chọn pinyin đúng.", a: "shǒujī", o: ["shōujǐ", "shǒuqī"] },
      { id: "q7", l: 1, mode: "tf", q: "你的电话是多少？ cũng là một cách hỏi số điện thoại.", a: "Đúng" },

      { id: "q8", l: 2, mode: "mc", q: "“Tôi muốn đi siêu thị mua đồ” nói thế nào?", a: "我想去超市买东西。", o: ["我想买东西去超市。", "我去想超市买东西。"], why: "Đi trước, mua sau." },
      { id: "q9", l: 2, mode: "mc", q: "想 trong 我想买牛奶 nghĩa là gì?", a: "muốn", o: ["nhớ", "biết"] },
      { id: "q10", l: 2, mode: "listen", say: "明天你去哪儿？", q: "Nghe và chọn nghĩa đúng.", a: "Mai bạn đi đâu?", o: ["Hôm nay bạn đi đâu?", "Mai bạn mua gì?"] },
      { id: "q11", l: 2, mode: "order", q: "Bạn đi siêu thị mua gì?", a: ["你", "去", "超市", "买", "什么？"] },
      { id: "q12", l: 2, mode: "tone", say: "超市", q: "Nghe và chọn pinyin đúng.", a: "chāoshì", o: ["cāoshì", "chǎoshī"] },
      { id: "q13", l: 2, mode: "tf", q: "Bạch Gia Nguyệt muốn mua sữa.", a: "Đúng", why: "我想买些牛奶。" },
      { id: "q14", l: 2, mode: "mc", q: "“Không muốn đi” nói thế nào?", a: "不想去", o: ["想不去", "没想去吗"] },

      { id: "q15", l: 3, mode: "mc", q: "Hỏi đi bằng gì.", a: "我们怎么去？", o: ["我们去怎么？", "我们哪儿去？"], why: "怎么 đứng trước 去." },
      { id: "q16", l: 3, mode: "mc", q: "Chọn câu đúng.", a: "她坐出租车去超市。", o: ["她去超市坐出租车。", "她出租车坐去超市。"], why: "Lên xe trước, tới nơi sau." },
      { id: "q17", l: 3, mode: "listen", say: "那边的包子非常好吃。", q: "Nghe và chọn nghĩa đúng.", a: "Bánh bao ở đó cực kỳ ngon.", o: ["Cơm ở đó rất ngon.", "Tôi muốn ăn bánh bao."] },
      { id: "q18", l: 3, mode: "mc", q: "好看 là đẹp. Vậy 好吃 là gì?", a: "ngon", o: ["ăn nhiều", "thích ăn"] },
      { id: "q19", l: 3, mode: "tf", q: "Lưu Tiểu Minh muốn ăn bánh bao.", a: "Sai", why: "我想吃米饭，不想吃包子。" },
      { id: "q20", l: 3, mode: "order", q: "Chủ nhật nhà mình đi đâu ăn tối?", a: ["星期天", "我们", "去哪儿", "吃晚饭？"] },
      { id: "q21", l: 3, mode: "tone", say: "出租车", q: "Nghe và chọn pinyin đúng.", a: "chūzūchē", o: ["cūzhūchē", "chūzǔchè"] },
      { id: "q22", l: 3, mode: "mc", q: "Từ nào mạnh hơn 很?", a: "非常", o: ["不太", "还"] },

      { id: "q23", l: 4, mode: "mc", q: "我们___出租车去西安饭店。", a: "坐", o: ["买", "吃"] },
      { id: "q24", l: 4, mode: "mc", q: "你想吃什么？我想吃___。", a: "米饭", o: ["超市", "手机"] },
      { id: "q25", l: 4, mode: "listen", say: "我想去超市买些牛奶。", q: "Nghe. Người nói muốn làm gì?", a: "đi siêu thị mua ít sữa", o: ["đi nhà hàng ăn tối", "ở nhà uống sữa"] },
      { id: "q26", l: 4, mode: "order", q: "Chúng tôi đi taxi đến nhà hàng.", a: ["我们", "坐", "出租车", "去", "饭店。"] },
      { id: "q27", l: 4, mode: "tone", say: "牛奶", q: "Nghe và chọn pinyin đúng.", a: "niúnǎi", o: ["liúnǎi", "niǔnái"] },
      { id: "q28", l: 4, mode: "listen", say: "13126975002", q: "Nghe và chọn số đúng.", a: "13126975002", o: ["13126795002", "13126975020"] },
    ],

    places: [["超市", "siêu thị", [["买东西", "mua đồ"], ["买牛奶", "mua sữa"], ["买包子", "mua bánh bao"]]], ["西安饭店", "nhà hàng Tây An", [["吃晚饭", "ăn tối"], ["吃包子", "ăn bánh bao"], ["吃米饭", "ăn cơm"]]]],
    extraSay: ["零", "幺", "二", "三", "四", "五", "六", "七", "八", "九", "33601493190", "8613552721160", "我想买两个包子。"],
  };
  const U = window.PCA_UNIT; U.lexicon["两个"] = "liǎng gè"; U.lexicon["天"] = "tiān"; U.lexicon["明"] = "míng"; U.lexicon["说"] = "shuō"; U.lexicon["说一说"] = "shuō yi shuō"; U.lexicon["新"] = "xīn"; U.lexicon["没"] = "méi"; U.lexicon["多大"] = "duō dà"; U.lexicon["岁"] = "suì"; U.lexicon["它"] = "tā"; U.lexicon["好看"] = "hǎo kàn"; U.lexicon["看"] = "kàn"; U.lexicon["太"] = "tài";
  U.trip = (p, d, taxi) => `我想${taxi ? "坐出租车" : ""}去${p}${d}。`;
  U.places.forEach(([p, , D]) => D.forEach(([d]) => [0, 1].forEach((t) => U.extraSay.push(U.trip(p, d, t)))));
})();
