/* HSK 1 Lesson 9, 我明天上午在学校学习 All content of the review page and the presentation. Source: 新HSK教程 1, pages 61–69. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, N = ["一", "二", "三", "四", "五", "六", "七", "八"];
  window.PCA_UNIT = {
    meta: {
      id: "hsk1-lesson9-bookshelf", course: "HSK 1", lesson: "Bài 9",
      title: "我明天上午在学校学习", titlePy: "wǒ míng tiān shàng wǔ zài xué xiào xué xí", titleVi: "Sáng mai tôi học ở trường",
      hero: "第一本", heroPy: "dì yī běn", line: "Chỉ đường tới rạp phim, trả sách cho đúng người và kể cuối tuần làm gì.",
      about: "Nói ở đâu có gì với 有 và 是, đặt thời gian trước nơi chốn, đếm thứ tự với 第. Trang là một giá sách: mỗi phần là một quyển, chạm vào gáy sách để nghe 第一本, 第二本. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#6a3b1f", navLabel: "Giá sách", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a wooden bookshelf; the lesson is an open book on it", navigation: "book spines", signature: "pull a book out and hear which one it is", fonts: ["Bevan", "LXGW WenKai GB", "Andika"], palette: ["#6a3b1f", "#2a1609", "#e3f3f1", "#62d6c6", "#ffffff"] },
    hero: { image: img("hero"), focus: "50% 40%" },

    lexicon: {
      /* earlier lessons */ "谢谢": "xiè xie", "课文": "kè wén", "你好": "nǐ hǎo", "学生": "xué shēng", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "我": "wǒ", "吃": "chī", "家": "jiā", "生": "shēng", "谢": "xiè", "客": "kè", "气": "qì", "同": "tóng", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "不是": "bú shì", "陈天中": "Chén Tiān zhōng", "天中": "Tiān zhōng", "天": "tiān", "中": "zhōng", "白家月": "Bái Jiā yuè", "家月": "Jiā yuè", "李文": "Lǐ Wén", "陈": "Chén", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "七": "qī", "一": "yī", "几": "jǐ", "杨": "Yáng", "我们": "wǒ men", "练习": "liàn xí", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "还": "hái", "吗": "ma", "对": "duì", "四": "sì", "和": "hé", "孩子": "hái zi", "一个": "yí gè", "两本": "liǎng běn", "复习": "fù xí", "刘明": "Liú Míng", "有": "yǒu", "个": "gè", "呢": "ne", "没": "méi", "二": "èr", "两": "liǎng", "书": "shū", "说一说": "shuō yi shuō", "三": "sān", "五": "wǔ", "六": "liù", "八": "bā", "说": "shuō", "今天": "jīn tiān", "明天": "míng tiān", "星期": "xīng qī", "星期天": "xīng qī tiān", "做饭": "zuò fàn", "上班": "shàng bān", "好看": "hǎo kàn", "喜欢": "xǐ huan", "同乐": "Tóng lè", "今": "jīn", "月": "yuè", "做": "zuò", "新": "xīn", "去": "qù", "饭": "fàn", "班": "bān", "哪儿": "nǎ r", "超市": "chāo shì", "好吃": "hǎo chī", "饭店": "fàn diàn", "星期六": "xīng qī liù", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "坐": "zuò", "明": "míng", "看": "kàn", "点": "diǎn", "上午": "shàng wǔ", "中午": "zhōng wǔ", "下午": "xià wǔ", "晚上": "wǎn shang", "课": "kè", "吧": "ba", "电影院": "diàn yǐng yuàn", "电影": "diàn yǐng", "上课": "shàng kè", "在": "zài", "里": "li", "家里": "jiā li", "店": "diàn", "后": "hòu", "午饭": "wǔ fàn", "上": "shàng", "下": "xià", "电": "diàn", "影": "yǐng", "院": "yuàn", "看电影": "kàn diàn yǐng", "房间": "fáng jiān", "外": "wài", "房间外": "fáng jiān wài", "只": "zhī", "一只": "yì zhī", "猫": "māo", "小猫": "xiǎo māo", "桌子": "zhuō zi", "漂亮": "piào liang", "学校": "xué xiào", "书店": "shū diàn", "前": "qián", "胡医生": "Hú yī shēng", "桌": "zhuō", "作": "zuò",
      "前边": "qián bian", "外边": "wài bian", "听": "tīng", "里边": "lǐ bian", "后边": "hòu bian", "那个": "nà ge", "这个": "zhè ge", "一家": "yì jiā", "椅子": "yǐ zi", "椅子上": "yǐ zi shang", "桌子上": "zhuō zi shang", "本": "běn", "一本": "yì běn", "那": "nà", "第": "dì", "第一": "dì yī", "第二": "dì èr", "第一本": "dì yī běn", "学习": "xué xí", "中文": "Zhōng wén", "中文书": "Zhōng wén shū", "谁": "shéi", "不客气": "bú kè qi", "白天": "bái tiān", "读书": "dú shū", "读": "dú", "朋友": "péng you", "朋友们": "péng you men", "孩子们": "hái zi men", "唱": "chàng", "歌": "gē", "唱歌": "chàng gē", "好听": "hǎo tīng", "电视": "diàn shì", "看电视": "kàn diàn shì", "狗": "gǒu", "小狗": "xiǎo gǒu", "玩": "wán", "杨同乐": "Yáng Tóng lè", "安妮": "Ān nī", "小店": "xiǎo diàn", "没有": "méi yǒu", "友": "yǒu", "朋": "péng", "学中文": "xué Zhōng wén", "边": "biān", "学": "xué",
    },

    cast: {
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      tian: { zh: "陈天中", vi: "Trần Thiên Trung", image: "../_cast/assets/img/face-tian.webp", voice: "zh-CN-YunjianNeural" },
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
      tongle: { zh: "杨同乐", vi: "Dương Đồng Lạc", image: "../_cast/assets/img/face-tongle.webp", voice: "zh-CN-YunxiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "前边", tone: "xué xiào qián bian yǒu diàn yǐng yuàn", title: "Trước trường có gì?", say: "学校前边有一家电影院。", map: "学校前边", app: "Trước trường",
        place: "Trong khuôn viên trường, Lý Văn và Bạch Gia Nguyệt hẹn đi xem phim.", image: img("scene-1"), book: "Sách trang 62 và 63",
        dialogue: [
          ["liwen", "学校前边有一家电影院。", "Phía trước trường có một rạp chiếu phim."],
          ["jiayue", "对。我们晚上去那个电影院看电影吧。", "Đúng rồi. Tối mình ra rạp đó xem phim nhé."],
          ["liwen", "好！我们七点在电影院外边见，好吗？", "Được! Bảy giờ gặp nhau bên ngoài rạp, được không?"],
          ["jiayue", "好的，晚上七点见！", "Được, bảy giờ tối gặp!"],
        ],
        words: [
          { zh: "前边", py: "qiánbian", pos: "danh từ", vi: "phía trước", en: "front", hv: "tiền biên", image: img("w-qianbian"), ex: [["学校前边", "phía trước trường"]], note: "Chữ sau ở đây đọc nhẹ: qiánbian." },
          { zh: "家", py: "jiā", pos: "lượng từ", vi: "(đếm cửa hàng, công ty)", en: "for shops, companies", hv: "gia", image: img("w-jia"), say: "一家", skip: true, ex: [["一家超市", "một siêu thị"], ["一家书店", "một hiệu sách"]] },
          { zh: "那个", py: "nàge", pos: "đại từ", vi: "cái đó, cái kia", en: "that", image: img("w-nage"), ex: [["那个人是谁？", "Người kia là ai?"]], note: "Khi nói nhanh nhiều người đọc là nèige." },
          { zh: "外边", py: "wàibian", pos: "danh từ", vi: "bên ngoài", en: "outside", hv: "ngoại biên", image: img("w-waibian"), ex: [["我在外边。", "Tôi ở bên ngoài."]] },
        ],
        grammar: [
          { title: "Ở đâu có gì: 有 và 是", formula: ["nơi chốn", "有 / 是", "cái gì"], image: img("w-qianbian"),
            vi: "Nơi chốn đứng đầu câu. 有 là “có”, còn 是 là “chính là”, khi biết chắc chỗ đó là gì.",
            arrows: [
              { from: "有一家电影院学校前边。", to: "学校前边有一家电影院。", why: "Nơi chốn đứng đầu, không cần 在.", fix: true },
              { from: "桌子上有一只小猫。", to: "桌子上没有小猫。", why: "Không có thì bỏ luôn 一只." },
              { from: "电影院前边是一家超市。", to: "电影院前边不是超市。", why: "Không phải thì dùng 不是, cũng bỏ 一家." },
            ],
            ex: [["电影院前边是一家超市。", "Trước rạp phim là một siêu thị."]],
            build: [["学校", "trường"], ["前边", "phía trước"], ["有", "có"], ["一家", "một"], ["电影院。", "rạp chiếu phim"]], buildVi: "Phía trước trường có một rạp chiếu phim." },
          { title: "Giờ trước, nơi sau", formula: ["ai", "khi nào", "在 ở đâu", "làm gì"], image: img("w-waibian"),
            vi: "Có cả thời gian lẫn nơi chốn thì thời gian luôn đứng trước.",
            arrows: [
              { from: "我们在电影院外边七点见。", to: "我们七点在电影院外边见。", why: "Bảy giờ trước, bên ngoài rạp sau.", fix: true },
              { from: "安妮学中文下午在家里。", to: "安妮下午在家里学中文。", why: "Việc làm đứng cuối câu.", fix: true },
              { from: "我在学校吃午饭。", to: "我明天中午在学校吃午饭。", why: "Thêm thời gian vào trước 在." },
            ],
            ex: [["我们七点在电影院外边见。", "Bảy giờ mình gặp nhau bên ngoài rạp."]] },
        ],
        chain: { frame: "学校前边有一家___。", vi: "Đổi tòa nhà trước trường.", title: "Trước trường có gì?", items: [["电影院", "Trước trường có một rạp chiếu phim.", img("w-nage")], ["超市", "Trước trường có một siêu thị.", img("look-4")], ["书店", "Trước trường có một hiệu sách.", img("w-shu")], ["饭店", "Trước trường có một nhà hàng.", img("w-jia")]] },
        strokes: ["边", "那"],
      },
      {
        id: "2", time: "课文 2", zh: "第二本", tone: "zhè shì wǒ de dì èr běn shū", title: "Quyển sách này của ai?", say: "那是谁的书？", map: "谁的书？", app: "Sách của ai?",
        place: "Tan học, Bạch Gia Nguyệt thấy một quyển sách bỏ quên trên ghế.", image: img("scene-2"), book: "Sách trang 63 đến 65",
        dialogue: [
          ["jiayue", "椅子上有一本中文书，那是谁的书？", "Trên ghế có một quyển sách tiếng Trung, sách của ai thế?"],
          ["tian", "是我的书，谢谢。这是我的第二本中文书。", "Sách của mình, cảm ơn cậu. Đây là quyển sách tiếng Trung thứ hai của mình."],
          ["jiayue", "不客气。你明天上午在哪儿？", "Không có gì. Sáng mai cậu ở đâu?"],
          ["tian", "我明天上午在学校学习。", "Sáng mai mình học ở trường."],
        ],
        words: [
          { zh: "椅子", py: "yǐzi", pos: "danh từ", vi: "cái ghế", en: "chair", hv: "ỷ tử", image: img("w-yizi"), ex: [["椅子下有一只小狗。", "Dưới ghế có một con chó nhỏ."]] },
          { zh: "上", py: "shang", pos: "danh từ", vi: "bên trên", en: "on", hv: "thượng", image: img("w-shang"), say: "椅子上", skip: true, ex: [["椅子上", "trên ghế"]], note: "Sau danh từ, 上 đọc nhẹ: yǐzi shang." },
          { zh: "本", py: "běn", pos: "lượng từ", vi: "quyển (đếm sách)", en: "for books", hv: "bản", image: img("w-ben"), say: "一本", ex: [["两本书", "hai quyển sách"]] },
          { zh: "书", py: "shū", pos: "danh từ", vi: "sách", en: "book", hv: "thư", image: img("w-shu"), ex: [["这是谁的书？", "Đây là sách của ai?"]] },
          { zh: "那", py: "nà", pos: "đại từ", vi: "kia, đó", en: "that", hv: "na", image: img("w-na"), ex: [["那是我的椅子。", "Kia là ghế của tôi."]] },
          { zh: "第", py: "dì", pos: "tiền tố", vi: "thứ (nhất, hai…)", en: "marks an ordinal number", hv: "đệ", image: img("w-di"), say: "第一", ex: [["第一个学生", "học sinh đầu tiên"]] },
          { zh: "学习", py: "xuéxí", pos: "động từ", vi: "học, học tập", en: "study", hv: "học tập", image: img("w-xuexi"), ex: [["我在家里学习中文。", "Tôi học tiếng Trung ở nhà."]] },
        ],
        grammar: [
          { title: "第: thứ mấy", formula: ["第", "số", "lượng từ", "danh từ"], image: img("w-di"),
            vi: "Số đếm nói có bao nhiêu, thêm 第 thì nói đứng thứ mấy.",
            arrows: [
              { from: "一本书", to: "第一本书", why: "Từ “một quyển” thành “quyển thứ nhất”." },
              { from: "两本书", to: "第二本书", why: "Đếm thì 两, nói thứ tự thì 二." },
              { from: "第二书", to: "第二本书", why: "Vẫn phải có lượng từ 本.", fix: true },
            ],
            ex: [["这是我的第二本中文书。", "Đây là quyển sách tiếng Trung thứ hai của tôi."]],
            build: [["这是", "đây là"], ["我的", "của tôi"], ["第二", "thứ hai"], ["本", "quyển"], ["中文书。", "sách tiếng Trung"]], buildVi: "Đây là quyển sách tiếng Trung thứ hai của tôi." },
        ],
        strokes: ["本", "书"],
      },
      {
        id: "3", time: "课文 3", zh: "星期六", tone: "nǐ xīng qī liù zuò shén me", title: "Thứ Bảy bạn làm gì?", say: "你星期六做什么？", map: "星期六", app: "Thứ Bảy làm gì?",
        place: "Giờ nghỉ ở văn phòng, Vương Nhất Tuyết và Dương Đồng Lạc nói chuyện cuối tuần.", image: img("scene-3"), book: "Sách trang 65 và 66",
        dialogue: [
          ["yixue", "明天星期六，你做什么？", "Mai là thứ Bảy, em làm gì?"],
          ["tongle", "我白天在家里读书，晚上和朋友们去外边唱歌。", "Ban ngày em đọc sách ở nhà, buổi tối đi hát với bạn bè."],
          ["yixue", "你唱歌很好听。", "Em hát hay lắm."],
          ["tongle", "谢谢！您星期六做什么？", "Cảm ơn chị! Thứ Bảy chị làm gì?"],
          ["yixue", "我在家里做饭、看电视，和孩子们、小狗玩。", "Chị ở nhà nấu cơm, xem ti vi, chơi với bọn trẻ và con chó nhỏ."],
          ["tongle", "我也有一只小狗。", "Em cũng có một con chó nhỏ."],
        ],
        words: [
          { zh: "做", py: "zuò", pos: "động từ", vi: "làm", en: "do", hv: "tố", image: img("w-zuo"), ex: [["你做什么？", "Bạn làm gì?"]], note: "Đọc giống 坐 (ngồi) của Bài 6." },
          { zh: "白天", py: "báitiān", pos: "danh từ", vi: "ban ngày", en: "daytime", hv: "bạch thiên", image: img("w-baitian"), ex: [["我白天上班。", "Ban ngày tôi đi làm."]] },
          { zh: "读书", py: "dúshū", pos: "động từ", vi: "đọc sách; đi học", en: "read; study", hv: "độc thư", image: img("w-dushu"), ex: [["我喜欢读书。", "Tôi thích đọc sách."]] },
          { zh: "和", py: "hé", pos: "giới từ", vi: "với, cùng", en: "with", hv: "hòa", image: img("w-he"), skip: true, ex: [["我和朋友去超市。", "Tôi đi siêu thị với bạn."]] },
          { zh: "朋友", py: "péngyou", pos: "danh từ", vi: "bạn bè", en: "friend", hv: "bằng hữu", image: img("w-pengyou"), ex: [["她是我的好朋友。", "Cô ấy là bạn thân của tôi."]] },
          { zh: "唱", py: "chàng", pos: "động từ", vi: "hát", en: "sing", hv: "xướng", image: img("w-chang"), say: "唱歌", ex: [["我们去唱歌吧。", "Mình đi hát đi."]] },
          { zh: "歌", py: "gē", pos: "danh từ", vi: "bài hát", en: "song", hv: "ca", image: img("w-ge"), ex: [["这个歌很好听。", "Bài hát này rất hay."]] },
          { zh: "好听", py: "hǎotīng", pos: "tính từ", vi: "hay (nghe hay)", en: "pleasant to hear", hv: "hảo thính", image: img("w-haoting"), ex: [["她唱歌很好听。", "Cô ấy hát rất hay."]], note: "好看 nhìn đẹp, 好吃 ăn ngon, 好听 nghe hay." },
          { zh: "电视", py: "diànshì", pos: "danh từ", vi: "ti vi", en: "television", hv: "điện thị", image: img("w-dianshi"), ex: [["孩子们看电视。", "Bọn trẻ xem ti vi."]] },
          { zh: "狗", py: "gǒu", pos: "danh từ", vi: "con chó", en: "dog", hv: "cẩu", image: img("w-gou"), ex: [["我有一只小狗。", "Tôi có một con chó nhỏ."]] },
          { zh: "玩", py: "wán", pos: "động từ", vi: "chơi", en: "play", hv: "ngoạn", image: img("w-wan"), ex: [["我和小狗玩。", "Tôi chơi với chó con."]], note: "Người Bắc Kinh hay thêm âm cuối r: wánr." },
        ],
        grammar: [
          { title: "和 + ai + làm gì", formula: ["ai", "和", "người đi cùng", "làm gì"], image: img("w-he"),
            vi: "和 ở Bài 4 nối hai danh từ. Ở đây 和 là “với, cùng”, đứng trước động từ.",
            arrows: [
              { from: "我去唱歌和朋友们。", to: "我和朋友们去唱歌。", why: "Đi với ai thì nói trước.", fix: true },
              { from: "我和朋友去唱歌。", to: "我晚上和朋友去唱歌。", why: "Thời gian vẫn đứng trước cả 和." },
              { from: "我和小狗。", to: "我和小狗玩。", why: "Thêm việc cùng làm vào cuối." },
            ],
            ex: [["我和孩子们在家里玩。", "Tôi chơi với bọn trẻ ở nhà."]],
            build: [["我", "tôi"], ["晚上", "buổi tối"], ["和朋友们", "với bạn bè"], ["去外边", "ra ngoài"], ["唱歌。", "hát"]], buildVi: "Buổi tối tôi ra ngoài hát với bạn bè." },
        ],
        strokes: ["朋", "友"],
      },
      {
        id: "4", time: "练习", zh: "说一说", tone: "wǒ zài jiā li dú shū", title: "Cuối tuần của mình", say: "星期天你做什么？", map: "星期天", app: "Luyện tập",
        place: "Điền từ, nhìn ảnh nói câu, rồi hỏi cuối tuần của bạn.", image: img("scene-4"), book: "Sách trang 67 và 68", kind: "sound",
        words: [], grammar: [],
        fill: [
          ["___上有一只小猫。", "椅子", "Trên ghế có một con mèo nhỏ."],
          ["房间外___一只小狗。", "是", "Ngoài phòng là một con chó nhỏ."],
          ["她___在家里学习。", "今天上午", "Sáng nay cô ấy học ở nhà."],
          ["你唱歌很___。", "好听", "Bạn hát rất hay."],
          ["我下午还___上课。", "在学校", "Buổi chiều tôi còn học ở trường."],
        ],
        look: [
          { image: img("look-1"), zh: "桌子上___。", a: "有一本书", vi: "Trên bàn có một quyển sách." },
          { image: img("look-2"), zh: "孩子们下午___玩。", a: "在家里", vi: "Buổi chiều bọn trẻ chơi ở nhà." },
          { image: img("look-3"), zh: "___只小狗是我的。", a: "第一", vi: "Con chó thứ nhất là của tôi." },
          { image: img("look-4"), zh: "学校外边___。", a: "是一家小店", vi: "Bên ngoài trường là một cửa hàng nhỏ." },
        ],
        pairTitle: "Hai người một cặp: cuối tuần bạn làm gì?",
        pair: [["星期天你做什么？", "Chủ nhật bạn làm gì?"], ["我白天在家里读书。", "Ban ngày mình đọc sách ở nhà."], ["晚上呢？", "Còn buổi tối?"], ["我和朋友去看电影。", "Mình đi xem phim với bạn."]],
        strokes: ["学", "玩"],
      },
    ],

    walk: {
      intro: "Sáu quyển sách bị xếp nhầm chỗ. Nói đúng câu thì sách về lại giá.",
      got: "Sách về đúng chỗ!",
      stops: [
        { time: "Quyển 1", vi: "Nói trước trường có một rạp chiếu phim.", a: "学校前边有一家电影院。", o: ["前边学校在一家电影院。", "一家电影院有学校前边。"] },
        { time: "Quyển 2", vi: "Hẹn bảy giờ gặp ngoài rạp.", a: "我们七点在电影院外边见。", o: ["我们在电影院外边七点见。", "我们见七点电影院外边。"] },
        { time: "Quyển 3", vi: "Hỏi quyển sách kia của ai.", a: "那是谁的书？", o: ["那是谁书的？", "谁是那本的？"] },
        { time: "Quyển 4", vi: "Nói đây là quyển thứ hai của mình.", a: "这是我的第二本书。", o: ["这是我的第两本书。", "这是我的二第书。"] },
        { time: "Quyển 5", vi: "Khen bạn hát hay.", a: "你唱歌很好听。", o: ["你唱歌很好吃。", "你好听唱歌很。"] },
        { time: "Quyển 6", vi: "Nói tối đi hát với bạn bè.", a: "我晚上和朋友们去唱歌。", o: ["我晚上去唱歌和朋友们。", "我和晚上朋友们唱歌去。"] },
      ],
      all: "Giá sách gọn gàng rồi. Chọn một quyển mang về nhé!",
      some: "Đã xếp {n} quyển. Đi lại một vòng để đủ sáu quyển nhé.",
    },

    cando: [
      ["Nói ở đâu có gì.", "学校前边有一家书店。"],
      ["Hỏi đồ của ai.", "那是谁的书？"],
      ["Nói thứ mấy.", "这是第二本书。"],
      ["Nói khi nào, ở đâu, làm gì.", "我明天上午在学校学习。"],
      ["Kể cuối tuần làm gì với ai.", "我和朋友们去唱歌。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "“Trước trường có một rạp phim” nói thế nào?", a: "学校前边有一家电影院。", o: ["有一家电影院在前边学校。", "前边学校是电影院一家。"], why: "Nơi chốn đứng đầu câu." },
      { id: "q2", l: 1, mode: "mc", q: "一___超市", a: "家", o: ["只", "本"], why: "Đếm cửa hàng dùng 家." },
      { id: "q3", l: 1, mode: "listen", say: "我们七点在电影院外边见。", q: "Nghe. Họ gặp nhau ở đâu?", a: "bên ngoài rạp phim", o: ["bên trong rạp phim", "trước siêu thị"] },
      { id: "q4", l: 1, mode: "mc", q: "Câu nào đúng?", a: "桌子上没有小猫。", o: ["桌子上没有一只小猫。", "桌子上不有小猫。"], why: "Phủ định thì bỏ số lượng, và có là 没有." },
      { id: "q5", l: 1, mode: "order", q: "Trước rạp phim là một siêu thị.", a: ["电影院", "前边", "是", "一家超市。"] },
      { id: "q6", l: 1, mode: "tone", say: "外边", q: "Nghe và chọn pinyin đúng.", a: "wàibian", o: ["wáibian", "wàipian"] },
      { id: "q7", l: 1, mode: "tf", q: "Thời gian đứng trước nơi chốn trong câu tiếng Trung.", a: "Đúng" },

      { id: "q8", l: 2, mode: "mc", q: "Hỏi quyển sách kia của ai.", a: "那是谁的书？", o: ["那是什么书？", "谁是那书？"] },
      { id: "q9", l: 2, mode: "mc", q: "“Quyển thứ hai” là gì?", a: "第二本", o: ["第两本", "两本"], why: "Thứ tự dùng 二, không dùng 两." },
      { id: "q10", l: 2, mode: "listen", say: "椅子上有一本中文书。", q: "Nghe. Quyển sách ở đâu?", a: "trên ghế", o: ["dưới ghế", "trên bàn"] },
      { id: "q11", l: 2, mode: "order", q: "Sáng mai tôi học ở trường.", a: ["我", "明天上午", "在学校", "学习。"] },
      { id: "q12", l: 2, mode: "tone", say: "学习", q: "Nghe và chọn pinyin đúng.", a: "xuéxí", o: ["xuéxì", "xuěxí"] },
      { id: "q13", l: 2, mode: "tf", q: "Quyển sách trên ghế là của Bạch Gia Nguyệt.", a: "Sai", why: "Trần Thiên Trung nói: 是我的书。" },
      { id: "q14", l: 2, mode: "mc", q: "上 trong 椅子上 đọc thế nào?", a: "đọc nhẹ, shang", o: ["thanh một, shāng", "thanh ba, shǎng"] },

      { id: "q15", l: 3, mode: "mc", q: "“Tôi đi hát với bạn bè” nói thế nào?", a: "我和朋友们去唱歌。", o: ["我去唱歌和朋友们。", "我朋友们和去唱歌。"] },
      { id: "q16", l: 3, mode: "mc", q: "Khen giọng hát dùng từ nào?", a: "好听", o: ["好吃", "好看"] },
      { id: "q17", l: 3, mode: "listen", say: "我白天在家里读书。", q: "Nghe và chọn nghĩa đúng.", a: "Ban ngày tôi đọc sách ở nhà.", o: ["Buổi tối tôi xem ti vi ở nhà.", "Ban ngày tôi học ở trường."] },
      { id: "q18", l: 3, mode: "tf", q: "Dương Đồng Lạc cũng có một con chó nhỏ.", a: "Đúng", why: "我也有一只小狗。" },
      { id: "q19", l: 3, mode: "mc", q: "Trái nghĩa với 白天 là gì?", a: "晚上", o: ["明天", "上午"] },
      { id: "q20", l: 3, mode: "order", q: "Tối tôi chơi với chó con.", a: ["我", "晚上", "和小狗", "玩。"] },
      { id: "q21", l: 3, mode: "tone", say: "朋友", q: "Nghe và chọn pinyin đúng.", a: "péngyou", o: ["pēngyou", "béngyou"] },
      { id: "q22", l: 3, mode: "mc", q: "看___", a: "电视", o: ["歌", "朋"] },

      { id: "q23", l: 4, mode: "mc", q: "你唱歌很___。", a: "好听", o: ["好的", "漂亮吗"] },
      { id: "q24", l: 4, mode: "mc", q: "这是我的第一___书。", a: "本", o: ["只", "家"] },
      { id: "q25", l: 4, mode: "listen", say: "星期天你做什么？", q: "Nghe và chọn câu trả lời hợp.", a: "我和朋友去看电影。", o: ["今天星期天。", "我是学生。"] },
      { id: "q26", l: 4, mode: "order", q: "Mai Annie học tiếng Trung ở nhà.", a: ["安妮", "明天", "在家里", "学中文。"] },
      { id: "q27", l: 4, mode: "tone", say: "电视", q: "Nghe và chọn pinyin đúng.", a: "diànshì", o: ["diànsì", "tiànshì"] },
      { id: "q28", l: 4, mode: "listen", say: "第三本", q: "Nghe. Quyển thứ mấy?", a: "thứ ba", o: ["thứ hai", "thứ tư"] },
    ],

    when: ["星期六白天", "今天晚上", "明天上午"], do: [["在学校学习", "học ở trường"], ["在家里读书", "đọc sách ở nhà"], ["和朋友去外边唱歌", "đi hát với bạn"], ["在家里看电视", "xem ti vi ở nhà"]], whenVi: ["Ban ngày thứ Bảy", "Tối nay", "Sáng mai"],
    nth: N, extraSay: ["这是第几本书？"].concat(N.flatMap((n) => [`第${n}本`, `这是第${n}本书。`])),
  };
  const U = window.PCA_UNIT; U.when.forEach((w) => U.do.forEach(([d]) => U.extraSay.push(`我${w}${d}。`)));
})();
