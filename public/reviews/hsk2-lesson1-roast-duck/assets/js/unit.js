/* HSK 2 Lesson 1, 她请我们吃了北京烤鸭. All content of the review page and the presentation. Source: 新HSK教程 2, pages 1–9. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk2-lesson1-roast-duck", course: "HSK 2", lesson: "Bài 1",
      title: "她请我们吃了北京烤鸭", titlePy: "tā qǐng wǒ men chī le Běi jīng kǎo yā", titleVi: "Chị ấy mời chúng tôi ăn vịt quay Bắc Kinh",
      hero: "你们是来旅游的吧？", heroPy: "nǐ men shì lái lǚ yóu de ba", line: "Đón bạn ở sân bay, hỏi chuyến đi và nhờ bạn giúp một việc.",
      about: "Đoán bằng 吧, hỏi kỹ một chuyến đi bằng 是……的, nhờ và mời bằng 请, 让, 叫. Trang có bàn xoay thật: chạm vào món nào, bàn quay món đó tới và câu mời ăn đọc lên. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#0d5f52", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a round restaurant table seen from above, half off the page", navigation: "round dishes in a row", signature: "a lazy Susan that brings the dish to you", fonts: ["Yeseva One", "LXGW WenKai GB", "Andika"], palette: ["#0d5f52", "#0a2f2a", "#e6f3ee", "#ffbf47", "#8a4417"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "游": "yóu", "间": "jiān", "帮": "bāng", "介": "jiè", "思": "si", "打": "dǎ", "不客气": "bú kè qi", "谢谢": "xiè xie", "课文": "kè wén", "你们": "nǐ men", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "不是": "bú shì", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "七": "qī", "一": "yī", "几": "jǐ", "妈妈": "mā ma", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "孩子": "hái zi", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "三": "sān", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "新": "xīn", "去": "qù", "手机": "shǒu jī", "哪儿": "nǎ r", "东西": "dōng xi", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "电": "diàn", "影": "yǐng", "学校": "xué xiào", "胡医生": "Hú yī shēng", "作": "zuò", "小雪": "Xiǎo xuě", "售货员": "shòu huò yuán", "苹果": "píng guǒ", "不太": "bú tài", "好吃": "hǎo chī", "电影": "diàn yǐng", "水": "shuǐ", "果": "guǒ", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "喂": "wèi", "还": "hái", "忙": "máng", "和": "hé", "呢": "ne", "做": "zuò", "饭": "fàn", "电话": "diàn huà", "他们": "tā men", "坐": "zuò", "上": "shàng", "到": "dào", "吃饭": "chī fàn", "医生": "yī shēng", "唱": "chàng", "歌": "gē", "友": "yǒu", "朋": "péng", "学中文": "xué Zhōng wén", "时候": "shí hou", "什么时候": "shén me shí hou", "车": "chē", "医": "yī", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "姐姐": "jiě jie", "学生们": "xué shēng men", "床": "chuáng", "开": "kāi", "一飞": "Yī fēi", "胡": "Hú", "杨": "Yáng", "工作": "gōng zuò", "同乐": "Tóng lè", "下": "xià", "院": "yuàn", "工": "gōng", "了": "le", "雪": "xuě", "来": "lái", "回": "huí", "喝": "hē", "不太好": "bú tài hǎo", "没来": "méi lái", "家月": "Jiā yuè", "王老师": "Wáng lǎo shī", "月": "yuè", "看电影": "kàn diàn yǐng", "可以": "kě yǐ", "一下": "yí xià", "服务员": "fú wù yuán", "茶": "chá", "饺子": "jiǎo zi", "米饭": "mǐ fàn", "太多了": "tài duō le", "天中": "Tiān zhōng", "陈": "Chén", "中国": "Zhōng guó", "国": "guó", "很忙": "hěn máng", "明天": "míng tiān", "火车": "huǒ chē", "看见": "kàn jiàn", "都": "dōu", "话": "huà", "听": "tīng", "火": "huǒ", "早": "zǎo", "晚": "wǎn", "很多": "hěn duō", "同学们": "tóng xué men", "北京": "Běi jīng", "飞机": "fēi jī", "时间": "shí jiān", "机场": "jī chǎng", "早上": "zǎo shang", "包子": "bāo zi", "飞": "fēi", "北": "běi", "京": "jīng", "时": "shí", "泰国": "Tài guó", "谁": "shéi", "妹妹": "mèi mei", "电影院": "diàn yǐng yuàn", "事": "shì", "一天": "yì tiān", "第": "dì", "第一": "dì yī", "第二": "dì èr",
      "就": "jiù", "给": "gěi", "让": "ràng", "接": "jiē", "次": "cì", "第一次": "dì yī cì", "第二次": "dì èr cì", "第三次": "dì sān cì", "第几次": "dì jǐ cì", "旅游": "lǚ yóu", "帮忙": "bāng máng", "帮个忙": "bāng gè máng", "不好意思": "bù hǎo yì si", "已经": "yǐ jīng", "那": "nà", "介绍": "jiè shào", "有时": "yǒu shí", "懂": "dǒng", "意思": "yì si", "北京烤鸭": "Běi jīng kǎo yā", "烤鸭": "kǎo yā", "请": "qǐng", "请问": "qǐng wèn", "是的": "shì de", "学生": "xué sheng", "打电话": "dǎ diàn huà", "打个电话": "dǎ gè diàn huà", "这几天": "zhè jǐ tiān", "有事": "yǒu shì", "找": "zhǎo", "叫": "jiào", "中文": "Zhōng wén", "多听": "duō tīng", "多说": "duō shuō", "水果": "shuǐ guǒ", "坐飞机": "zuò fēi jī", "开车": "kāi chē", "怎么": "zěn me", "是谁": "shì shéi", "孩子们": "hái zi men", "回家": "huí jiā", "唱歌": "chàng gē", "好听": "hǎo tīng", "泰国人": "Tài guó rén", "起床": "qǐ chuáng", "火车站": "huǒ chē zhàn", "上课": "shàng kè",
    },

    cast: {
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
      anni: { zh: "安妮", vi: "Annie", image: "../_cast/assets/img/face-anni.webp", voice: "zh-CN-XiaoxiaoNeural" },
      tian: { zh: "陈天中", vi: "Trần Thiên Trung", image: "../_cast/assets/img/face-tian.webp", voice: "zh-CN-YunjianNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "接朋友", tone: "nǐ men jiù shì tā de xué sheng ba", title: "Hai bạn là học sinh của cô ấy phải không?", say: "你们就是她的学生吧？", map: "接朋友", app: "Đón bạn",
        place: "Ở sân bay, Vương Nhất Tuyết đón được Bạch Gia Nguyệt và Annie.", image: img("scene-1"), book: "Sách trang 2 và 3",
        dialogue: [
          ["jiayue", "请问，您是王一飞老师的姐姐吗？", "Xin hỏi, chị là chị của cô Vương Nhất Phi ạ?"],
          ["yixue", "是的，你们就是她的学生吧？", "Đúng rồi, hai em chính là học sinh của em ấy phải không?"],
          ["jiayue", "对。我是白家月，她是安妮。", "Vâng. Em là Bạch Gia Nguyệt, bạn ấy là Annie."],
          ["yixue", "你们好，我叫王一雪。一飞给我打电话了，让我来接你们。", "Chào hai em, chị là Vương Nhất Tuyết. Nhất Phi gọi điện cho chị, nhờ chị đến đón hai em."],
          ["jiayue", "谢谢您。", "Em cảm ơn chị."],
          ["yixue", "不客气。", "Không có gì."],
        ],
        words: [
          { zh: "就", py: "jiù", pos: "phó từ", vi: "chính là, ngay", en: "exactly; precisely", hv: "tựu", image: img("w-jiu"), ex: [["这就是我的学校。", "Đây chính là trường của tôi."]] },
          { zh: "给", py: "gěi", pos: "giới từ", vi: "cho (làm gì cho ai)", en: "to; for", hv: "cấp", image: img("w-gei"), ex: [["我给妈妈打电话。", "Tôi gọi điện cho mẹ."]], note: "给 + người đứng trước động từ: 给我打电话." },
          { zh: "让", py: "ràng", pos: "động từ", vi: "bảo, để cho", en: "let; ask", hv: "nhượng", image: img("w-rang"), ex: [["妈妈让我回家。", "Mẹ bảo tôi về nhà."]] },
          { zh: "接", py: "jiē", pos: "động từ", vi: "đón", en: "meet; pick up", hv: "tiếp", image: img("w-jie"), skip: true, ex: [["她来机场接我。", "Chị ấy ra sân bay đón tôi."]] },
        ],
        grammar: [
          { title: "……吧？: đoán, hỏi lại cho chắc", formula: ["câu mình đoán", "吧", "？"], image: img("w-jiu"),
            vi: "Đã đoán được gần đúng, chỉ hỏi lại cho chắc thì dùng 吧. Chưa biết gì thì dùng 吗.",
            arrows: [
              { from: "你是学生吗？", to: "你是学生吧？", why: "Mình đoán bạn là học sinh." },
              { from: "这是你的手机吗？", to: "这是你的手机吧？", why: "Mình đoán đây là điện thoại của bạn." },
              { from: "你是学生吗吧？", to: "你是学生吧？", why: "Chỉ dùng một chữ, 吗 hoặc 吧.", fix: true },
            ],
            ex: [["陈天中是泰国人吧？", "Trần Thiên Trung là người Thái phải không?"]],
            build: [["你们", "hai em"], ["就是", "chính là"], ["她的学生", "học sinh của em ấy"], ["吧？", "phải không?"]], buildVi: "Hai em chính là học sinh của em ấy phải không?" },
        ],
        strokes: ["让", "给"],
      },
      {
        id: "2", time: "课文 2", zh: "来旅游", tone: "wǒ men shì lái lǚ yóu de", title: "Đến để du lịch", say: "我们是来旅游的。", map: "来旅游", app: "Trên xe",
        place: "Trên xe của Vương Nhất Tuyết, ba người nói chuyện.", image: img("scene-2"), book: "Sách trang 3 đến 5",
        dialogue: [
          ["yixue", "你们是第一次来北京吗？", "Hai em đến Bắc Kinh lần đầu à?"],
          ["jiayue", "是的，我们都是第一次来。", "Vâng, cả hai chúng em đều đến lần đầu."],
          ["yixue", "你们是来学中文的吗？", "Hai em đến để học tiếng Trung à?"],
          ["anni", "不是，我们是来旅游的。", "Không ạ, chúng em đến du lịch."],
          ["yixue", "我这几天都不忙，你们有事就找我。", "Mấy hôm nay chị không bận, có việc gì cứ tìm chị."],
          ["jiayue", "好的，谢谢您。", "Vâng, em cảm ơn chị."],
        ],
        words: [
          { zh: "次", py: "cì", pos: "lượng từ", vi: "lần", en: "time; occurrence", hv: "thứ", image: img("w-ci"), say: "第一次", ex: [["这是我第三次来北京。", "Đây là lần thứ ba tôi đến Bắc Kinh."]], note: "第一次, 第二次, 第三次: lần thứ nhất, thứ hai, thứ ba." },
          { zh: "旅游", py: "lǚyóu", pos: "động từ", vi: "du lịch", en: "travel", hv: "lữ du", image: img("w-lvyou"), ex: [["我想去中国旅游。", "Tôi muốn đi Trung Quốc du lịch."]] },
        ],
        grammar: [
          { title: "是……的: hỏi kỹ một việc đã xảy ra", formula: ["ai", "是", "lúc nào / ở đâu / bằng gì / để làm gì", "động từ", "的"], image: img("w-lvyou"),
            vi: "Việc đã xảy ra rồi, chỉ hỏi hoặc nhấn vào chi tiết: lúc nào, ở đâu, bằng gì, ai làm, để làm gì. Câu phủ định luôn giữ 是: 不是……的.",
            arrows: [
              { from: "我坐飞机来了。", to: "我是坐飞机来的。", why: "Nhấn vào cách đi." },
              { from: "我是来旅游的。", to: "我不是来旅游的。", why: "Phủ định: 不是……的." },
              { from: "你是什么时候来了？", to: "你是什么时候来的？", why: "Có 是 hỏi chi tiết thì cuối câu là 的.", fix: true },
            ],
            ex: [["苹果是在哪儿买的？", "Táo mua ở đâu thế?"]],
            table: [["什么时候？", "我是今天早上到的。"], ["怎么？", "我是坐飞机来的。"], ["在哪儿？", "我是在机场看见她的。"], ["做什么？", "我是来旅游的。"]],
            build: [["我们", "chúng em"], ["是", "là"], ["来旅游", "đến du lịch"], ["的。", "(nhấn mạnh)"]], buildVi: "Chúng em đến du lịch." },
        ],
        strokes: ["次", "游"],
      },
      {
        id: "3", time: "课文 3", zh: "请你帮忙", tone: "wǒ xiǎng qǐng nǐ bāng gè máng", title: "Mình muốn nhờ bạn một việc", say: "我想请你帮个忙。", map: "请你帮忙", app: "Nhờ giúp",
        place: "Trên xe, Bạch Gia Nguyệt nhận điện thoại của Trần Thiên Trung.", image: img("scene-3"), book: "Sách trang 5 và 6",
        dialogue: [
          ["tian", "喂，家月，你明天有时间吗？我想请你帮个忙。", "A lô, Gia Nguyệt, mai bạn rảnh không? Mình muốn nhờ bạn giúp một việc."],
          ["jiayue", "不好意思，天中，我已经到北京了。", "Ngại quá, Thiên Trung, mình đến Bắc Kinh rồi."],
          ["tian", "你是什么时候到的？", "Bạn đến lúc nào thế?"],
          ["jiayue", "我是今天早上到的。你有事可以叫李文帮忙，他还在学校呢。", "Mình đến sáng nay. Có việc bạn nhờ Lý Văn giúp nhé, bạn ấy vẫn ở trường."],
          ["tian", "好的，那我给他打个电话。", "Được, vậy mình gọi cho bạn ấy."],
          ["jiayue", "好，再见！", "Ừ, tạm biệt!"],
        ],
        words: [
          { zh: "帮忙", py: "bāngmáng", pos: "động từ", vi: "giúp, giúp đỡ", en: "help", hv: "bang mang", image: img("w-bangmang"), ex: [["谁可以来帮忙？", "Ai có thể đến giúp?"]], note: "Nói 帮个忙, không nói 帮忙你." },
          { zh: "不好意思", py: "bù hǎoyìsi", pos: "cụm từ", vi: "ngại quá, xin lỗi", en: "sorry; embarrassed", image: img("w-buhaoyisi"), ex: [["不好意思，我来晚了。", "Ngại quá, tôi đến muộn."]] },
          { zh: "已经", py: "yǐjīng", pos: "phó từ", vi: "đã … rồi", en: "already", hv: "dĩ kinh", image: img("w-yijing"), ex: [["我已经吃饭了。", "Tôi ăn cơm rồi."]], note: "已经 thường đi với 了 ở cuối câu." },
          { zh: "那", py: "nà", pos: "liên từ", vi: "vậy thì", en: "then", hv: "na", image: img("w-na"), skip: true, ex: [["那我们明天去吧。", "Vậy mai mình đi nhé."]] },
        ],
        grammar: [
          { title: "请 / 让 / 叫: mời, bảo, gọi ai làm gì", formula: ["ai", "请 / 让 / 叫", "người khác", "việc phải làm"], image: img("w-rang"),
            vi: "Người đứng sau 请, 让, 叫 là người làm việc. 请 lịch sự nhất: mời, nhờ. 让 và 叫: bảo, gọi.",
            arrows: [
              { from: "你帮个忙。", to: "我想请你帮个忙。", why: "Thêm 我想请 là thành lời nhờ lịch sự." },
              { from: "我们说中文。", to: "王老师让我们说中文。", why: "Cô Vương bảo, chúng em nói." },
              { from: "妈妈叫回家孩子们。", to: "妈妈叫孩子们回家。", why: "Người trước, việc sau.", fix: true },
            ],
            ex: [["一飞让我来接你们。", "Nhất Phi nhờ chị đến đón hai em."]],
            build: [["我想", "tôi muốn"], ["请你", "nhờ bạn"], ["帮个忙。", "giúp một việc"]], buildVi: "Mình muốn nhờ bạn giúp một việc." },
        ],
        chain: { frame: "妈妈让我___。", vi: "Mẹ bảo con làm gì?", title: "Mẹ bảo tôi …", items: [["回家", "Mẹ bảo tôi về nhà."], ["学中文", "Mẹ bảo tôi học tiếng Trung."], ["去接妹妹", "Mẹ bảo tôi đi đón em gái."]] },
        strokes: ["帮", "忙"],
      },
      {
        id: "4", time: "课文 4", zh: "北京烤鸭", tone: "tā qǐng wǒ men chī le Běi jīng kǎo yā", title: "Tin nhắn gửi cô Vương", say: "她请我们吃了北京烤鸭。", map: "北京烤鸭", app: "Tin nhắn",
        place: "Ở khách sạn, Bạch Gia Nguyệt nhắn tin cho cô Vương Nhất Phi.", image: img("scene-4"), book: "Sách trang 7 đến 9", letter: "Đọc tin nhắn. Chạm vào từng câu để nghe.",
        dialogue: [
          ["jiayue", "王老师，我们已经到北京了，是您姐姐来接的我们。", "Cô Vương ơi, chúng em đến Bắc Kinh rồi, chị của cô đến đón chúng em."],
          ["jiayue", "她请我们吃了北京烤鸭，还给我们介绍了很多东西。", "Chị ấy mời chúng em ăn vịt quay Bắc Kinh, còn giới thiệu cho chúng em nhiều thứ."],
          ["jiayue", "我们的中文不太好，有时不太懂她的意思。", "Tiếng Trung của chúng em chưa tốt lắm, có lúc chưa hiểu hết ý chị ấy."],
        ],
        words: [
          { zh: "介绍", py: "jièshào", pos: "động từ", vi: "giới thiệu", en: "introduce", hv: "giới thiệu", image: img("w-jieshao"), ex: [["我给你介绍一下。", "Để tôi giới thiệu với bạn."]] },
          { zh: "有时", py: "yǒushí", pos: "phó từ", vi: "có lúc, đôi khi", en: "sometimes", hv: "hữu thời", image: img("w-youshi"), ex: [["我有时去看电影。", "Đôi khi tôi đi xem phim."]] },
          { zh: "懂", py: "dǒng", pos: "động từ", vi: "hiểu", en: "understand", hv: "đổng", image: img("w-dong"), ex: [["你懂中文吗？", "Bạn hiểu tiếng Trung không?"]] },
          { zh: "意思", py: "yìsi", pos: "danh từ", vi: "ý, nghĩa", en: "meaning; idea", hv: "ý tứ", image: img("w-yisi"), ex: [["这是什么意思？", "Cái này nghĩa là gì?"]] },
          { zh: "北京烤鸭", py: "Běijīng Kǎoyā", pos: "tên riêng", vi: "vịt quay Bắc Kinh", en: "Peking Duck", image: img("w-kaoya"), ex: [["北京烤鸭很好吃。", "Vịt quay Bắc Kinh rất ngon."]], note: "Thịt vịt chấm tương, cuốn bánh mỏng với dưa chuột và hành." },
        ],
        grammar: [],
        fill: [
          ["我___去电影院看个电影。", "有时", "Đôi khi tôi đến rạp xem phim."],
          ["上课要多听、多说，你懂我的___吗？", "意思", "Lên lớp phải nghe nhiều, nói nhiều, bạn hiểu ý tôi không?"],
          ["我很喜欢北京，这___是我第三次来北京了。", "已经", "Tôi rất thích Bắc Kinh, đây đã là lần thứ ba tôi đến rồi."],
          ["安妮，我给你___一下，这是李文。", "介绍", "Annie, để mình giới thiệu, đây là Lý Văn."],
          ["今天的工作太多了！你找个人来___吧。", "帮忙", "Hôm nay nhiều việc quá! Bạn tìm người đến giúp đi."],
        ],
        look: [
          { image: img("look-1"), zh: "他们是开车___。", a: "去旅游的", vi: "Họ lái xe đi du lịch." },
          { image: img("look-2"), zh: "妈妈___吃饭。", a: "叫孩子们", vi: "Mẹ gọi các con ăn cơm." },
          { image: img("look-3"), zh: "他们___去的。", a: "是坐飞机", vi: "Họ đi bằng máy bay." },
          { image: img("look-4"), zh: "她___起床的。", a: "是七点", vi: "Cô ấy dậy lúc bảy giờ." },
        ],
        pairTitle: "Hai người một cặp: đón bạn ở ga tàu",
        pair: [["你是第一次来北京吗？", "Bạn đến Bắc Kinh lần đầu à?"], ["不是，已经是第二次来北京了。", "Không, lần này là lần thứ hai rồi."], ["你是来旅游的吧？", "Bạn đến du lịch phải không?"], ["是的。我想请你帮个忙！", "Đúng rồi. Mình muốn nhờ bạn giúp một việc!"]],
        strokes: ["介", "思"],
      },
    ],

    walk: {
      intro: "Một ngày ở Bắc Kinh có sáu lúc phải nói tiếng Trung. Chọn câu đúng để đi tiếp.",
      got: "Mời ngồi vào bàn!",
      stops: [
        { time: "Ở sân bay", vi: "Thấy một chị vẫy tay. Đoán chị là chị của cô Vương.", a: "您是王老师的姐姐吧？", o: ["您是王老师的姐姐了？", "您让王老师的姐姐？"] },
        { time: "Lên xe", vi: "Chị hỏi đến để làm gì. Nói đến du lịch.", a: "我们是来旅游的。", o: ["我们是来旅游了。", "我们来的是旅游。"] },
        { time: "Trên đường", vi: "Nói đây là lần đầu đến Bắc Kinh.", a: "我是第一次来北京。", o: ["我是一次第来北京。", "我来北京第一天。"] },
        { time: "Điện thoại reo", vi: "Bạn nhờ giúp, nhưng mình đã ở Bắc Kinh.", a: "不好意思，我已经到北京了。", o: ["不客气，我已经到北京了。", "不好意思，我还没到北京。"] },
        { time: "Ở nhà hàng", vi: "Kể chị ấy mời ăn vịt quay.", a: "她请我们吃北京烤鸭。", o: ["她请吃我们北京烤鸭。", "我们请北京烤鸭吃她。"] },
        { time: "Nghe chưa hiểu", vi: "Hỏi câu này nghĩa là gì.", a: "这是什么意思？", o: ["这是什么时候？", "这不好意思？"] },
      ],
      all: "Đủ sáu câu. Vịt quay ngon hơn hẳn!",
      some: "Được {n} lúc rồi. Đi lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Đoán và hỏi lại cho chắc.", "你是学生吧？"],
      ["Nói mình đến để làm gì, bằng gì, lúc nào.", "我是坐飞机来的。"],
      ["Nhờ bạn giúp một việc.", "我想请你帮个忙。"],
      ["Từ chối cho lịch sự.", "不好意思，我已经到北京了。"],
      ["Kể ai mời mình ăn gì.", "她请我们吃了北京烤鸭。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Bạn đoán đây là điện thoại của cô ấy. Hỏi sao?", a: "这是你的手机吧？", o: ["这是你的手机呢？", "这是你的手机了？"] },
      { id: "q2", l: 1, mode: "listen", say: "一飞给我打电话了，让我来接你们。", q: "Nghe. Nhất Phi nhờ chị ấy làm gì?", a: "đến đón hai bạn", o: ["gọi điện thoại", "dạy tiếng Trung"] },
      { id: "q3", l: 1, mode: "order", q: "Mẹ gọi điện cho tôi.", a: ["妈妈", "给我", "打", "电话。"] },
      { id: "q4", l: 1, mode: "mc", q: "这___是我的学校。 (chính là)", a: "就", o: ["让", "给"] },
      { id: "q5", l: 1, mode: "tone", say: "让", q: "Nghe và chọn pinyin đúng.", a: "ràng", o: ["ráng", "rǎng"] },
      { id: "q6", l: 1, mode: "tf", q: "你是学生吧？ là câu của người đã đoán được gần đúng.", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "王一雪来机场做什么？", a: "接白家月和安妮", o: ["坐飞机", "接王一飞"] },

      { id: "q8", l: 2, mode: "mc", q: "Chúng tôi đến du lịch.", a: "我们是来旅游的。", o: ["我们是旅游来了。", "我们来是旅游吗。"] },
      { id: "q9", l: 2, mode: "listen", say: "我们都是第一次来。", q: "Nghe. Hai bạn đến Bắc Kinh mấy lần rồi?", a: "đây là lần đầu", o: ["đây là lần thứ hai", "đến nhiều lần rồi"] },
      { id: "q10", l: 2, mode: "order", q: "Tôi đi máy bay đến.", a: ["我", "是", "坐飞机", "来的。"] },
      { id: "q11", l: 2, mode: "mc", q: "Phủ định của 我是来学中文的。", a: "我不是来学中文的。", o: ["我是不来学中文的。", "我没来学中文的。"] },
      { id: "q12", l: 2, mode: "tone", say: "旅游", q: "Nghe và chọn pinyin đúng.", a: "lǚyóu", o: ["lǘyóu", "lǚyǒu"] },
      { id: "q13", l: 2, mode: "tf", q: "王一雪这几天很忙。", a: "Sai", why: "她说：我这几天都不忙。" },
      { id: "q14", l: 2, mode: "mc", q: "Muốn hỏi “Bạn đến bằng gì?”", a: "你是怎么来的？", o: ["你是什么时候来的？", "你是来做什么的？"] },

      { id: "q15", l: 3, mode: "mc", q: "Nhờ bạn giúp một việc, nói lịch sự:", a: "我想请你帮个忙。", o: ["你给我忙。", "我想帮忙你请。"] },
      { id: "q16", l: 3, mode: "listen", say: "不好意思，我已经到北京了。", q: "Nghe. Bây giờ bạn ấy ở đâu?", a: "Bắc Kinh", o: ["ở trường", "trên máy bay"] },
      { id: "q17", l: 3, mode: "order", q: "Mẹ gọi các con về nhà.", a: ["妈妈", "叫", "孩子们", "回家。"] },
      { id: "q18", l: 3, mode: "mc", q: "你是什么时候到的？ Trả lời:", a: "我是今天早上到的。", o: ["我是坐飞机到的。", "我是来旅游的。"] },
      { id: "q19", l: 3, mode: "tone", say: "已经", q: "Nghe và chọn pinyin đúng.", a: "yǐjīng", o: ["yìjīng", "yǐjǐng"] },
      { id: "q20", l: 3, mode: "tf", q: "白家月让陈天中找李文帮忙。", a: "Đúng" },
      { id: "q21", l: 3, mode: "mc", q: "王老师___我们说中文。", a: "让", o: ["是", "给"] },

      { id: "q22", l: 4, mode: "mc", q: "Tôi không hiểu ý chị ấy.", a: "我不懂她的意思。", o: ["我不懂她的介绍人。", "我不好意思她。"] },
      { id: "q23", l: 4, mode: "listen", say: "她请我们吃了北京烤鸭。", q: "Nghe. Ai mời ăn?", a: "chị ấy", o: ["chúng tôi", "không ai mời"] },
      { id: "q24", l: 4, mode: "order", q: "Để tôi giới thiệu với bạn.", a: ["我", "给你", "介绍", "一下。"] },
      { id: "q25", l: 4, mode: "mc", q: "Đôi khi là gì?", a: "有时", o: ["已经", "时间"] },
      { id: "q26", l: 4, mode: "tone", say: "介绍", q: "Nghe và chọn pinyin đúng.", a: "jièshào", o: ["jiěshào", "jièshǎo"] },
      { id: "q27", l: 4, mode: "tf", q: "是王老师来接的白家月。", a: "Sai", why: "是王老师的姐姐来接的。" },
      { id: "q28", l: 4, mode: "mc", q: "这是什么意思？ dùng khi nào?", a: "khi không hiểu một từ", o: ["khi xin lỗi", "khi mời ăn"] },
    ],

    table: [["吃", "北京烤鸭", "vịt quay Bắc Kinh"], ["吃", "饺子", "sủi cảo"], ["喝", "茶", "trà"], ["吃", "米饭", "cơm"], ["吃", "水果", "hoa quả"], ["吃", "包子", "bánh bao"]],
    ask: [["你是什么时候到的？", "Đến lúc nào?", "我是今天早上到的。", "Mình đến sáng nay."], ["你是怎么来的？", "Đến bằng gì?", "我是坐飞机来的。", "Mình đi máy bay."], ["你是来做什么的？", "Đến làm gì?", "我是来旅游的。", "Mình đến du lịch."], ["是谁来接你的？", "Ai đón?", "是王老师的姐姐来接的我。", "Chị của cô Vương đến đón mình."]],
  };
  const U = window.PCA_UNIT;
  U.treat = (i) => `她请我们${U.table[i][0]}了${U.table[i][1]}。`; U.treatVi = (i) => `Chị ấy mời chúng tôi ${U.table[i][0] === "喝" ? "uống" : "ăn"} ${U.table[i][2]}.`;
  U.extraSay = [...U.table.map((_, i) => U.treat(i)), ...U.ask.flatMap((x) => [x[0], x[2]])];
  /* dishes from above */
  const plate = (r = 92) => `<circle r="${r}" fill="#fff"/><circle r="${r - 14}" fill="none" stroke="#bcd9ce" stroke-width="5"/>`, ring = (n, r, f, o = 0) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2 + o; return f((r * Math.cos(a)).toFixed(1), (r * Math.sin(a)).toFixed(1), (a * 180 / Math.PI).toFixed(0)); }).join("");
  U.dish = [
    plate(106) + `<path d="M-66-6C-62-52-8-66 34-48 70-34 74 18 44 42 8 66-58 52-66-6z" fill="#a84a12"/><path d="M-50-8C-46-40-6-52 28-38" fill="none" stroke="#e58a35" stroke-width="12" stroke-linecap="round"/>${[-34, -14, 6, 26].map((x) => `<path d="M${x}-34q14 36 0 74" fill="none" stroke="#7a320a" stroke-width="5"/>`).join("")}<path d="M-62 20c-20 8-30 20-26 30M54 30c14 14 26 16 30 12" fill="none" stroke="#a84a12" stroke-width="15" stroke-linecap="round"/><path d="M-20-74c10-16 28-16 38 0" fill="none" stroke="#2f8a4e" stroke-width="9" stroke-linecap="round"/>`,
    plate() + ring(6, 46, (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${+a + 90})"><path d="M-25 10C-22-20 22-20 25 10 12 18-12 18-25 10z" fill="#fff4da" stroke="#cda868" stroke-width="4"/><path d="M-11-6l2 12M1-9l0 13M12-6l-2 12" stroke="#cda868" stroke-width="3.500"/></g>`) + '<circle r="15" fill="#5a2410"/>',
    `<circle r="84" fill="#fff"/><circle r="66" fill="#c98a2b"/><path d="M-40-20c14-18 38-24 56-16" fill="none" stroke="#efc67a" stroke-width="8" stroke-linecap="round"/><path d="M80-20c40-10 40 44 4 40" fill="none" stroke="#fff" stroke-width="16"/><path d="M10 20q14-12 26 0-12 12-26 0z" fill="#3f7d3a"/>`,
    `<circle r="86" fill="#2556a8"/><circle r="72" fill="#fff"/>${ring(9, 44, (x, y, a) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="6" transform="rotate(${a * 2} ${x} ${y})" fill="#e3e8e6"/>`)}${ring(5, 20, (x, y, a) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="6" transform="rotate(${a * 3} ${x} ${y})" fill="#e3e8e6"/>`)}`,
    plate() + '<circle cx="-26" cy="-22" r="34" fill="#d9342b"/><path d="M-26-46v14" stroke="#5a2410" stroke-width="6" stroke-linecap="round"/><circle cx="36" cy="-20" r="30" fill="#f59a23"/><path d="M36-36v32M22-28l28 16M50-28L22-12" stroke="#ffd38a" stroke-width="4"/><path d="M-50 32c30 30 76 26 96-6-34 8-60 6-84-10z" fill="#ffd94d" stroke="#c99a1c" stroke-width="3"/>',
    `<circle r="92" fill="#d9a45a"/><circle r="78" fill="#f5dcae"/>${ring(16, 85, (x, y) => `<circle cx="${x}" cy="${y}" r="3" fill="#8a4417"/>`)}${ring(3, 36, (x, y) => `<g transform="translate(${x} ${y})"><circle r="32" fill="#fff" stroke="#d8c6a8" stroke-width="3"/><path d="M0 0l0-15M0 0l13 8M0 0l-13 8M0 0l12-9M0 0l-12-9" stroke="#cbb490" stroke-width="3.500" stroke-linecap="round"/></g>`, -1.57)}`,
  ];
  U.susan = (at, tags) => `<svg class="ls" viewBox="-470 -470 940 940" aria-hidden="true"><circle r="466" fill="#8a4417"/><circle r="466" fill="none" stroke="#6d330e" stroke-width="16"/><circle r="372" fill="#a85a24"/><circle r="372" fill="none" stroke="#c97a3c" stroke-width="6"/><g class="ls-w" style="transform:rotate(${-60 * at}deg)">${U.dish.map((d, i) => { const a = (180 + 60 * i) * Math.PI / 180; return `<g transform="translate(${(248 * Math.cos(a)).toFixed(1)} ${(248 * Math.sin(a)).toFixed(1)})"><g class="ls-d" data-d="${i}" style="transform:rotate(${60 * at}deg)">${i === ((at % 6) + 6) % 6 ? '<circle r="120" fill="#ffbf47"/>' : ""}${d}</g></g>`; }).join("")}</g><circle r="86" fill="#8a4417"/><circle r="60" fill="#0d5f52"/><path d="M-26 8c0-28 12-40 26-40s26 12 26 40z" fill="#ffbf47"/><path d="M-32 8h64" stroke="#ffbf47" stroke-width="10" stroke-linecap="round"/></svg>`;
})();
