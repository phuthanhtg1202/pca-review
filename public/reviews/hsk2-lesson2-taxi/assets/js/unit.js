/* HSK 2 Lesson 2, 还是打车去北大吧. All content of the review page and the presentation. Source: 新HSK教程 2, pages 10–18. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk2-lesson2-taxi", course: "HSK 2", lesson: "Bài 2",
      title: "还是打车去北大吧", titlePy: "hái shi dǎ chē qù Běi dà ba", titleVi: "Thôi mình bắt taxi đến Bắc Đại đi",
      hero: "我们还是打车去吧。", heroPy: "wǒ men hái shi dǎ chē qù ba", line: "Hỏi đường, chọn cách đi hợp nhất và kể về một ngôi trường.",
      about: "Chọn cách tốt hơn bằng 还是……吧, nói số ước chừng bằng 多, tả một thứ bằng cả một câu ngắn với 的. Trang có con đường thật: chọn lý do, chiếc xe hợp lý chạy tới. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#ffd21f", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a yellow taxi day in Beijing: one long road across the page", navigation: "taxi roof signs above a chequered band", signature: "tap a reason and the right way to travel drives in", fonts: ["Exo 2", "LXGW WenKai GB", "Andika"], palette: ["#ffd21f", "#123a6b", "#0b2140", "#edf2f8", "#e2482d"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      "张": "zhāng",
      /* earlier lessons */ "过": "guò", "教": "jiào", "谢谢": "xiè xie", "课文": "kè wén", "学生": "xué shēng", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "白": "Bái", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "再": "zài", "小": "xiǎo", "请问": "qǐng wèn", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "请": "qǐng", "妈妈": "mā ma", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "多少": "duō shao", "两个": "liǎng gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "两": "liǎng", "百": "bǎi", "三": "sān", "五": "wǔ", "今天": "jīn tiān", "今": "jīn", "菜": "cài", "新": "xīn", "真": "zhēn", "去": "qù", "手机": "shǒu jī", "哪儿": "nǎ r", "东西": "dōng xi", "怎么": "zěn me", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "电": "diàn", "影": "yǐng", "房间": "fáng jiān", "学校": "xué xiào", "前": "qián", "胡医生": "Hú yī shēng", "作": "zuò", "那": "nà", "玩": "wán", "边": "biān", "这儿": "zhè r", "那儿": "nà r", "杯子": "bēi zi", "售货员": "shòu huò yuán", "钱": "qián", "块": "kuài", "少": "shǎo", "苹果": "píng guǒ", "衣服": "yī fu", "件": "jiàn", "这件": "zhè jiàn", "贵": "guì", "不贵": "bú guì", "好看": "hǎo kàn", "好吃": "hǎo chī", "电影": "diàn yǐng", "两百": "liǎng bǎi", "这个": "zhè ge", "多少钱": "duō shao qián", "衣": "yī", "果": "guǒ", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "中文": "Zhōng wén", "他": "tā", "还": "hái", "忙": "máng", "和": "hé", "呢": "ne", "岁": "suì", "做": "zuò", "饭": "fàn", "他们": "tā men", "坐": "zuò", "上课": "shàng kè", "里": "li", "上": "shàng", "到": "dào", "学习": "xué xí", "友": "yǒu", "朋": "péng", "学中文": "xué Zhōng wén", "找": "zhǎo", "车": "chē", "大学": "dà xué", "问": "wèn", "说": "shuō", "要": "yào", "不想": "bù xiǎng", "学生们": "xué shēng men", "知": "zhī", "下": "xià", "院": "yuàn", "外": "wài", "漂亮": "piào liang", "雨": "yǔ", "了": "le", "来": "lái", "家月": "Jiā yuè", "四": "sì", "月": "yuè", "看电影": "kàn diàn yǐng", "问题": "wèn tí", "卖": "mài", "一下": "yí xià", "服务员": "fú wù yuán", "给": "gěi", "杯": "bēi", "早饭": "zǎo fàn", "二十": "èr shí", "国": "guó", "有的": "yǒu de", "说话": "shuō huà", "话": "huà", "早": "zǎo", "她们": "tā men", "晚": "wǎn", "很多": "hěn duō", "同学们": "tóng xué men", "北京": "Běi jīng", "时间": "shí jiān", "接": "jiē", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "千": "qiān", "现在": "xiàn zài", "电影院": "diàn yǐng yuàn", "第": "dì", "第一": "dì yī", "游": "yóu", "帮": "bāng", "打": "dǎ", "就": "jiù", "让": "ràng", "次": "cì", "第一次": "dì yī cì", "帮个忙": "bāng gè máng", "有时": "yǒu shí",
      "公交车": "gōng jiāo chē", "但": "dàn", "车站": "chē zhàn", "远": "yuǎn", "打车": "dǎ chē", "还是": "hái shi", "北京大学": "Běi jīng Dà xué", "北大": "Běi dà", "啊": "a", "万": "wàn", "名": "míng", "网上": "wǎng shang", "外国": "wài guó", "间": "jiān", "教室": "jiào shì", "票": "piào", "电影票": "diàn yǐng piào", "别": "bié", "过来": "guò lái", "有点儿": "yǒu diǎn r", "没问题": "méi wèn tí", "天啊": "tiān a", "四万": "sì wàn", "三千": "sān qiān", "不到": "bú dào", "想不想": "xiǎng bu xiǎng", "那边": "nà biān", "有雨": "yǒu yǔ", "学校里": "xué xiào li", "教室里": "jiào shì li", "里边": "lǐ bian", "前边": "qián bian", "外边": "wài bian", "知道": "zhī dào", "便宜": "pián yi", "再过来": "zài guò lái", "真多": "zhēn duō", "新来": "xīn lái", "走": "zǒu", "太晚了": "tài wǎn le", "明天": "míng tiān",
    },

    cast: {
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      waiter: { zh: "服务员", vi: "Anh phục vụ", image: "../_cast/assets/img/face-waiter.webp", voice: "zh-CN-YunxiNeural" },
      anni: { zh: "安妮", vi: "Annie", image: "../_cast/assets/img/face-anni.webp", voice: "zh-CN-XiaoxiaoNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "还是打车去吧", tone: "wǒ men hái shi dǎ chē qù ba", title: "Thôi mình bắt taxi đi", say: "我们还是打车去吧。", map: "还是打车", app: "Chọn cách đi",
        place: "Ở quầy lễ tân khách sạn, Bạch Gia Nguyệt và Annie hỏi đường.", image: img("scene-1"), book: "Sách trang 11 và 12",
        dialogue: [
          ["jiayue", "请问，这儿有到北京大学的公交车吗？", "Cho hỏi, ở đây có xe buýt đến Đại học Bắc Kinh không?"],
          ["waiter", "有，但车站有点儿远。", "Có, nhưng bến xe hơi xa."],
          ["jiayue", "这儿好打车吗？", "Ở đây có dễ bắt taxi không?"],
          ["waiter", "好打车。", "Dễ ạ."],
          ["jiayue", "谢谢。安妮，我们还是打车去吧。", "Cảm ơn. Annie, thôi mình bắt taxi đi."],
          ["anni", "好，没问题。", "Được, không vấn đề gì."],
        ],
        words: [
          { zh: "公交车", py: "gōngjiāochē", pos: "danh từ", vi: "xe buýt", en: "bus", hv: "công giao xa", image: img("w-gongjiaoche"), ex: [["我坐公交车去学校。", "Tôi đi xe buýt đến trường."]] },
          { zh: "但", py: "dàn", pos: "liên từ", vi: "nhưng", en: "but", hv: "đãn", image: img("w-dan"), ex: [["这件衣服好看，但很贵。", "Cái áo này đẹp nhưng đắt."]] },
          { zh: "车站", py: "chēzhàn", pos: "danh từ", vi: "bến xe, nhà ga", en: "stop; station", hv: "xa trạm", image: img("w-chezhan"), ex: [["车站在前边。", "Bến xe ở phía trước."]] },
          { zh: "远", py: "yuǎn", pos: "tính từ", vi: "xa", en: "far", hv: "viễn", image: img("w-yuan"), ex: [["我家有点儿远。", "Nhà tôi hơi xa."]] },
          { zh: "打车", py: "dǎchē", pos: "động từ", vi: "bắt taxi", en: "take a taxi", hv: "đả xa", image: img("w-dache"), ex: [["我们打车去吧。", "Mình bắt taxi đi."]], note: "这儿好打车: ở đây dễ bắt taxi. 好 ở đây nghĩa là dễ." },
          { zh: "还是", py: "háishi", pos: "phó từ", vi: "thôi thì … (tốt hơn)", en: "had better", hv: "hoàn thị", image: img("w-haishi"), ex: [["我们还是明天去吧。", "Thôi mai mình đi."]] },
          { zh: "北京大学", py: "Běijīng Dàxué", pos: "tên riêng", vi: "Đại học Bắc Kinh", en: "Peking University", hv: "Bắc Kinh đại học", image: img("w-beida"), skip: true, ex: [["北京大学很漂亮。", "Đại học Bắc Kinh rất đẹp."]], note: "Người Trung Quốc gọi tắt là 北大." },
        ],
        grammar: [
          { title: "还是……吧: chọn cách tốt hơn", formula: ["ai", "还是", "cách tốt hơn", "吧"], image: img("w-haishi"),
            vi: "Cân nhắc rồi, thấy cách này hơn thì nói 还是……吧. Lời khuyên nghe nhẹ nhàng.",
            arrows: [
              { from: "车站有点儿远。", to: "我们还是打车去吧。", why: "Bến xa nên bắt taxi." },
              { from: "打车太贵了。", to: "我们还是坐公交车去吧。", why: "Taxi đắt nên đi xe buýt." },
              { from: "还是我们打车去吧。", to: "我们还是打车去吧。", why: "还是 đứng sau người.", fix: true },
            ],
            ex: [["你第一次去北京，还是找个人接你吧。", "Bạn đi Bắc Kinh lần đầu, nên tìm người đón đi."]],
            build: [["我们", "mình"], ["还是", "thôi thì"], ["打车去", "đi taxi"], ["吧。", "đi"]], buildVi: "Thôi mình bắt taxi đi." },
        ],
        strokes: ["远", "还"],
      },
      {
        id: "2", time: "课文 2", zh: "四万多名学生", tone: "yǒu sì wàn duō míng xué sheng ne", title: "Hơn bốn mươi nghìn sinh viên", say: "北京大学有四万多名学生呢！", map: "四万多名", app: "Ở trường",
        place: "Hai bạn đi dạo trong Đại học Bắc Kinh.", image: img("scene-2"), book: "Sách trang 12 đến 14",
        dialogue: [
          ["jiayue", "学校里人真多啊！", "Trong trường đông người thật!"],
          ["anni", "是啊，北京大学有四万多名学生呢！", "Ừ, Đại học Bắc Kinh có hơn bốn mươi nghìn sinh viên đấy!"],
          ["jiayue", "你是怎么知道的？", "Sao bạn biết?"],
          ["anni", "是网上说的，网上还说北京大学有三千多名外国学生。", "Trên mạng nói đấy, trên mạng còn nói trường có hơn ba nghìn sinh viên nước ngoài."],
          ["jiayue", "我也想来这儿学习。", "Mình cũng muốn đến đây học."],
          ["anni", "那边就有一间教室，我们去看一下吧。", "Bên kia có một phòng học, mình vào xem đi."],
        ],
        words: [
          { zh: "啊", py: "a", pos: "trợ từ", vi: "(cuối câu) thật, đấy", en: "particle", hv: "a", image: img("w-a"), say: "是啊", ex: [["人真多啊！", "Đông người thật!"]] },
          { zh: "万", py: "wàn", pos: "số từ", vi: "mười nghìn, vạn", en: "ten thousand", hv: "vạn", image: img("w-wan"), ex: [["这个手机一万块钱。", "Điện thoại này mười nghìn tệ."]], note: "四万 = 4 × 10.000 = 40.000." },
          { zh: "名", py: "míng", pos: "lượng từ", vi: "(người) tên, vị", en: "measure word for people", hv: "danh", image: img("w-ming"), ex: [["学校有二十名老师。", "Trường có 20 giáo viên."]] },
          { zh: "网上", py: "wǎngshang", pos: "danh từ", vi: "trên mạng", en: "online", hv: "võng thượng", image: img("w-wangshang"), ex: [["我在网上买东西。", "Tôi mua đồ trên mạng."]] },
          { zh: "外国", py: "wàiguó", pos: "danh từ", vi: "nước ngoài", en: "foreign country", hv: "ngoại quốc", image: img("w-waiguo"), ex: [["他有很多外国朋友。", "Anh ấy có nhiều bạn nước ngoài."]] },
          { zh: "间", py: "jiān", pos: "lượng từ", vi: "(phòng) gian", en: "measure word for rooms", hv: "gian", image: img("w-jian"), skip: true, ex: [["我家有三间房间。", "Nhà tôi có ba phòng."]] },
          { zh: "教室", py: "jiàoshì", pos: "danh từ", vi: "phòng học", en: "classroom", hv: "giáo thất", image: img("w-jiaoshi"), ex: [["教室里有二十多个学生。", "Trong lớp có hơn hai mươi học sinh."]] },
        ],
        grammar: [
          { title: "多: hơn, nhiều hơn một chút", formula: ["số tròn", "多", "lượng từ", "danh từ"], image: img("w-wan"),
            vi: "Số tròn chục trở lên: 多 đứng ngay sau số. Số lẻ: 多 đứng sau lượng từ, như 五块多钱.",
            arrows: [
              { from: "二十个学生", to: "二十多个学生", why: "Hơn hai mươi học sinh." },
              { from: "五块钱", to: "五块多钱", why: "Hơn năm tệ, 多 đứng sau 块." },
              { from: "二十个多学生", to: "二十多个学生", why: "Số tròn thì 多 đứng trước 个.", fix: true },
            ],
            ex: [["这两个苹果五块多钱。", "Hai quả táo này hơn năm tệ."]],
            build: [["北京大学", "Đại học Bắc Kinh"], ["有", "có"], ["四万多名", "hơn bốn mươi nghìn"], ["学生。", "sinh viên"]], buildVi: "Đại học Bắc Kinh có hơn bốn mươi nghìn sinh viên." },
        ],
        strokes: ["万", "外"],
      },
      {
        id: "3", time: "课文 3", zh: "他们卖的电影票", tone: "tā men mài de diàn yǐng piào", title: "Vé phim họ bán", say: "他们卖的电影票也很便宜。", map: "电影票", app: "Rạp phim",
        place: "Trong trường có một rạp chiếu phim. Hai bạn đứng xem giá vé.", image: img("scene-3"), book: "Sách trang 14 đến 16",
        dialogue: [
          ["anni", "家月，你看，学校里有家电影院！", "Gia Nguyệt, xem kìa, trong trường có rạp phim!"],
          ["jiayue", "是啊，电影院还不小。", "Ừ nhỉ, rạp cũng không nhỏ."],
          ["anni", "他们卖的电影票也很便宜。", "Vé phim họ bán cũng rẻ lắm."],
          ["jiayue", "天啊！有的还不到二十块钱。", "Trời ơi! Có vé chưa đến hai mươi tệ."],
          ["anni", "那你想不想去看个电影？", "Vậy bạn có muốn đi xem phim không?"],
          ["jiayue", "还是别看电影了，北京大学就很好看！", "Thôi đừng xem phim, Đại học Bắc Kinh đã đẹp lắm rồi!"],
        ],
        words: [
          { zh: "票", py: "piào", pos: "danh từ", vi: "vé", en: "ticket", hv: "phiếu", image: img("w-piao"), ex: [["我买了两张电影票。", "Tôi mua hai vé xem phim."]] },
          { zh: "别", py: "bié", pos: "phó từ", vi: "đừng", en: "don't", hv: "biệt", image: img("w-bie"), ex: [["别说话！", "Đừng nói chuyện!"]], note: "别……了: thôi đừng … nữa." },
        ],
        grammar: [
          { title: "Cả câu ngắn + 的 + danh từ", formula: ["ai làm gì", "的", "danh từ"], image: img("w-piao"),
            vi: "Muốn tả một thứ: đặt “ai làm gì” ở trước, thêm 的, rồi mới đến tên thứ đó. Ngược với tiếng Việt.",
            arrows: [
              { from: "他们卖电影票。", to: "他们卖的电影票很便宜。", why: "Vé phim họ bán thì rẻ." },
              { from: "朋友给我杯子。", to: "这是朋友给我的杯子。", why: "Cái cốc bạn tặng tôi." },
              { from: "菜你做很好吃。", to: "你做的菜很好吃。", why: "Phần tả đứng trước, có 的.", fix: true },
            ],
            ex: [["现在学中文的学生很多。", "Bây giờ học sinh học tiếng Trung rất nhiều."]],
            build: [["他们", "họ"], ["卖的", "bán"], ["电影票", "vé phim"], ["很便宜。", "rất rẻ"]], buildVi: "Vé phim họ bán rất rẻ." },
        ],
        chain: { frame: "这是___。", vi: "Cái này của ai làm, ai mua?", title: "Đây là …", items: [["我买的苹果", "Đây là táo tôi mua."], ["妈妈做的菜", "Đây là món mẹ nấu."], ["朋友给我的杯子", "Đây là cái cốc bạn tặng tôi."]] },
        strokes: ["票", "别"],
      },
      {
        id: "4", time: "课文 4", zh: "北京大学很漂亮", tone: "Běi jīng Dà xué hěn piào liang", title: "Tin nhắn từ cổng trường", say: "北京大学很漂亮。", map: "北京大学", app: "Tin nhắn",
        place: "Ở cổng trường, Bạch Gia Nguyệt nhắn tin cho Trần Thiên Trung.", image: img("scene-4"), book: "Sách trang 16 đến 18", letter: "Đọc tin nhắn. Chạm vào từng câu để nghe.",
        dialogue: [
          ["jiayue", "北京大学很大，有四万多名学生。", "Đại học Bắc Kinh rất rộng, có hơn bốn mươi nghìn sinh viên."],
          ["jiayue", "学校很漂亮，里边还有家电影院，电影票也不贵。", "Trường rất đẹp, bên trong còn có rạp phim, vé cũng không đắt."],
          ["jiayue", "我们有时间还想再过来看个电影。", "Có thời gian bọn mình còn muốn quay lại xem phim."],
        ],
        words: [
          { zh: "过来", py: "guòlái", pos: "động từ", vi: "đến đây, qua đây", en: "come over", hv: "quá lai", image: img("w-guolai"), ex: [["你过来看一下。", "Bạn qua đây xem này."]] },
        ],
        grammar: [],
        fill: [
          ["你家太远了，我们是___过来的。", "打车", "Nhà bạn xa quá, bọn mình đi taxi tới."],
          ["那是一___大教室，我们明天去那儿上课。", "间", "Đó là một phòng học lớn, mai chúng tôi học ở đó."],
          ["他让我去接他的朋友，___我太忙了。", "但", "Anh ấy nhờ tôi đón bạn, nhưng tôi bận quá."],
          ["请问，去北京大学的___在哪儿？", "车站", "Cho hỏi, bến xe đi Đại học Bắc Kinh ở đâu?"],
          ["家月，我想请你___帮个忙。", "过来", "Gia Nguyệt, mình muốn nhờ bạn qua đây giúp một việc."],
        ],
        look: [
          { image: img("look-1"), zh: "今天不忙，你___在家吃早饭吧。", a: "还是", vi: "Hôm nay không bận, bạn cứ ăn sáng ở nhà đi." },
          { image: img("look-2"), zh: "这件衣服___。", a: "两百多块钱", vi: "Cái áo này hơn hai trăm tệ." },
          { image: img("look-3"), zh: "他在学习，我们___去找他玩了。", a: "还是别", vi: "Bạn ấy đang học, thôi đừng đến rủ chơi nữa." },
          { image: img("look-4"), zh: "新来的这个老师___岁。", a: "二十多", vi: "Cô giáo mới đến hơn hai mươi tuổi." },
        ],
        pairTitle: "Hai người một cặp: hỏi đường đến rạp phim",
        pair: [["请问，这儿有到电影院的公交车吗？", "Cho hỏi, ở đây có xe buýt đến rạp phim không?"], ["有，但车站有点儿远。", "Có, nhưng bến xe hơi xa."], ["打车去要多少钱？", "Đi taxi hết bao nhiêu?"], ["二十多块钱。你还是打车去吧。", "Hơn hai mươi tệ. Bạn nên đi taxi."]],
        strokes: ["过", "间"],
      },
    ],

    walk: {
      intro: "Từ khách sạn đến Đại học Bắc Kinh. Sáu lần phải chọn, sáu câu tiếng Trung.",
      got: "Lên xe thôi!",
      stops: [
        { time: "Ở quầy lễ tân", vi: "Hỏi có xe buýt đến Đại học Bắc Kinh không.", a: "这儿有到北京大学的公交车吗？", o: ["这儿有到公交车的北京大学吗？", "北京大学有公交车的票吗？"] },
        { time: "Bến xe hơi xa", vi: "Rủ bạn bắt taxi cho tiện.", a: "我们还是打车去吧。", o: ["我们打车还是去吗？", "我们还是车站去吧。"] },
        { time: "Đến cổng trường", vi: "Kêu lên vì trường đông người.", a: "学校里人真多啊！", o: ["学校里人真远啊！", "学校里人别多啊！"] },
        { time: "Kể cho bạn", vi: "Trường có hơn bốn mươi nghìn sinh viên.", a: "这儿有四万多名学生。", o: ["这儿有四万名多学生。", "这儿有四千多名学生。"] },
        { time: "Trước rạp phim", vi: "Khen vé họ bán rẻ.", a: "他们卖的票很便宜。", o: ["他们的票卖很便宜。", "票他们卖很便宜的。"] },
        { time: "Trong phòng học", vi: "Có người đang học. Nhắc bạn đừng nói chuyện.", a: "别说话了。", o: ["还说话了。", "但说话了。"] },
      ],
      all: "Đủ sáu câu. Đến Bắc Đại đúng giờ!",
      some: "Được {n} chặng rồi. Đi lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Hỏi xe đến một nơi.", "这儿有到北大的公交车吗？"],
      ["Chọn cách tốt hơn.", "我们还是打车去吧。"],
      ["Nói số ước chừng.", "二十多个学生"],
      ["Tả một thứ bằng một câu ngắn.", "你做的菜很好吃。"],
      ["Bảo ai đừng làm gì.", "别看电影了。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Bến xe xa quá. Rủ bạn đi taxi:", a: "我们还是打车去吧。", o: ["我们还是坐公交车去吧。", "我们打车还是去吧。"] },
      { id: "q2", l: 1, mode: "listen", say: "有，但车站有点儿远。", q: "Nghe. Bến xe thế nào?", a: "hơi xa", o: ["rất gần", "không có bến xe"] },
      { id: "q3", l: 1, mode: "order", q: "Thôi mai mình đi.", a: ["我们", "还是", "明天去", "吧。"] },
      { id: "q4", l: 1, mode: "mc", q: "这儿好打车吗？ hỏi gì?", a: "Ở đây có dễ bắt taxi không?", o: ["Taxi ở đây có đẹp không?", "Ở đây có bến xe buýt không?"] },
      { id: "q5", l: 1, mode: "tone", say: "公交车", q: "Nghe và chọn pinyin đúng.", a: "gōngjiāochē", o: ["gōngjiàochē", "gòngjiāochē"] },
      { id: "q6", l: 1, mode: "tf", q: "白家月和安妮坐公交车去北京大学。", a: "Sai", why: "她们打车去。" },
      { id: "q7", l: 1, mode: "mc", q: "这件衣服好看，___很贵。", a: "但", o: ["还是", "吧"] },

      { id: "q8", l: 2, mode: "mc", q: "Hơn hai mươi học sinh:", a: "二十多个学生", o: ["二十个多学生", "多二十个学生"] },
      { id: "q9", l: 2, mode: "listen", say: "北京大学有三千多名外国学生。", q: "Nghe. Có bao nhiêu sinh viên nước ngoài?", a: "hơn 3.000", o: ["hơn 40.000", "đúng 3.000"] },
      { id: "q10", l: 2, mode: "order", q: "Trong lớp có hơn hai mươi học sinh.", a: ["教室里", "有", "二十多个", "学生。"] },
      { id: "q11", l: 2, mode: "mc", q: "四万 là bao nhiêu?", a: "40.000", o: ["4.000", "400.000"] },
      { id: "q12", l: 2, mode: "tone", say: "教室", q: "Nghe và chọn pinyin đúng.", a: "jiàoshì", o: ["jiāoshì", "jiàoshí"] },
      { id: "q13", l: 2, mode: "tf", q: "安妮是在网上知道的。", a: "Đúng" },
      { id: "q14", l: 2, mode: "mc", q: "Hơn năm tệ:", a: "五块多钱", o: ["五多块钱", "多五块钱"] },

      { id: "q15", l: 3, mode: "mc", q: "Vé phim họ bán rất rẻ.", a: "他们卖的电影票很便宜。", o: ["电影票他们卖的很便宜。", "他们卖电影票的很便宜。"] },
      { id: "q16", l: 3, mode: "listen", say: "有的电影票还不到二十块钱。", q: "Nghe. Có vé giá bao nhiêu?", a: "chưa đến 20 tệ", o: ["hơn 20 tệ", "đúng 20 tệ"] },
      { id: "q17", l: 3, mode: "order", q: "Đây là cái cốc bạn tặng tôi.", a: ["这是", "朋友", "给我的", "杯子。"] },
      { id: "q18", l: 3, mode: "mc", q: "Đừng nói chuyện!", a: "别说话！", o: ["不说话吧？", "没说话！"] },
      { id: "q19", l: 3, mode: "tone", say: "票", q: "Nghe và chọn pinyin đúng.", a: "piào", o: ["piáo", "piāo"] },
      { id: "q20", l: 3, mode: "tf", q: "白家月现在想看电影。", a: "Sai", why: "她说：还是别看电影了。" },
      { id: "q21", l: 3, mode: "mc", q: "天啊！ nói khi nào?", a: "khi ngạc nhiên", o: ["khi chào", "khi xin lỗi"] },

      { id: "q22", l: 4, mode: "mc", q: "Bạn qua đây xem này.", a: "你过来看一下。", o: ["你网上看一下。", "你别看一下。"] },
      { id: "q23", l: 4, mode: "listen", say: "我们有时间还想再过来看个电影。", q: "Nghe. Hai bạn muốn làm gì?", a: "quay lại xem phim", o: ["học tiếng Trung", "mua vé cho bạn"] },
      { id: "q24", l: 4, mode: "order", q: "Trường rất đẹp, vé cũng không đắt.", a: ["学校很漂亮，", "电影票", "也", "不贵。"] },
      { id: "q25", l: 4, mode: "mc", q: "一___大教室", a: "间", o: ["名", "次"] },
      { id: "q26", l: 4, mode: "tone", say: "车站", q: "Nghe và chọn pinyin đúng.", a: "chēzhàn", o: ["chézhàn", "chēzhān"] },
      { id: "q27", l: 4, mode: "tf", q: "北京大学有四万多名外国学生。", a: "Sai", why: "是四万多名学生。" },
      { id: "q28", l: 4, mode: "mc", q: "Người Trung Quốc gọi tắt 北京大学 là gì?", a: "北大", o: ["京大", "北学"] },
    ],

    ways: [["车站有点儿远。", "Bến xe hơi xa.", "我们还是打车去吧。", "Thôi mình bắt taxi đi.", "taxi"], ["打车太贵了。", "Taxi đắt quá.", "我们还是坐公交车去吧。", "Thôi mình đi xe buýt.", "bus"], ["北大不远。", "Bắc Đại không xa.", "我们还是走过去吧。", "Thôi mình đi bộ qua.", "walk"], ["今天有雨。", "Hôm nay mưa.", "我们还是明天去吧。", "Thôi mai mình đi.", "rain"]],
    nums: [["20", "二十多个学生", "hơn 20 học sinh"], ["200", "两百多块钱", "hơn 200 tệ"], ["3.000", "三千多名外国学生", "hơn 3.000 sinh viên nước ngoài"], ["40.000", "四万多名学生", "hơn 40.000 sinh viên"]],
  };
  const U = window.PCA_UNIT;
  U.extraSay = [...U.ways.flatMap((w) => [w[0], w[2]]), ...U.nums.map((n) => n[1])];
  U.road = (k) => PCA_PIC({ taxi: "w-dache", bus: "w-gongjiaoche", walk: "d-zou", rain: "d-yu" }[k], 720, 480, { cls: "rd" });
})();
