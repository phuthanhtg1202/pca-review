/* HSK 2 Lesson 3, 我想去西安旅游. All content of the review page and the presentation. Source: 新HSK教程 2, pages 19–28. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk2-lesson3-xian", course: "HSK 2", lesson: "Bài 3",
      title: "我想去西安旅游", titlePy: "wǒ xiǎng qù Xī ān lǚ yóu", titleVi: "Tôi muốn đi du lịch Tây An",
      hero: "你再想一想。", heroPy: "nǐ zài xiǎng yi xiǎng", line: "Kể việc đã xong chưa, rủ nhau đi chơi và nghĩ thử xem đi đâu.",
      about: "Nói kết quả của một việc: 做完, 做好, 来晚. Lặp động từ cho câu nhẹ hơn: 看看, 想一想, 看了看. Trang có đội quân đất nung thật: chọn động từ, từng chiến binh bước ra đứng thành câu. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#933a1f", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "the terracotta army with the Han blue paint it once had", navigation: "a course of clay bricks", signature: "verbs are soldiers: repeat the verb and its twin steps out", fonts: ["Texturina", "LXGW WenKai GB", "Andika"], palette: ["#933a1f", "#2a120a", "#e8f0f6", "#8fd0f5", "#d98e63"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "起": "qǐ", "出": "chū", "样": "yàng", "休": "xiū", "息": "xi", "课文": "kè wén", "你们": "nǐ men", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "我": "wǒ", "吃": "chī", "家": "jiā", "学": "xué", "气": "qì", "再": "zài", "小": "xiǎo", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "七": "qī", "一": "yī", "王一雪": "Wáng Yī xuě", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "两个": "liǎng gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "本": "běn", "书": "shū", "今天": "jīn tiān", "今": "jīn", "菜": "cài", "新": "xīn", "真": "zhēn", "去": "qù", "些": "xiē", "哪儿": "nǎ r", "怎么": "zěn me", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "店": "diàn", "电": "diàn", "学校": "xué xiào", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "小雪": "Xiǎo xuě", "那": "nà", "玩": "wán", "杯子": "bēi zi", "售货员": "shòu huò yuán", "水果": "shuǐ guǒ", "苹果": "píng guǒ", "衣服": "yī fu", "穿": "chuān", "女": "nǚ", "这家": "zhè jiā", "这本": "zhè běn", "这个": "zhè ge", "水": "shuǐ", "衣": "yī", "果": "guǒ", "还是": "hái shì", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "还": "hái", "忙": "máng", "爸爸": "bà ba", "呢": "ne", "做": "zuò", "饭": "fàn", "电话": "diàn huà", "坐": "zuò", "后": "hòu", "上": "shàng", "桌子": "zhuō zi", "吃饭": "chī fàn", "桌": "zhuō", "友": "yǒu", "朋": "péng", "时候": "shí hou", "饭店": "fàn diàn", "找": "zhǎo", "开车": "kāi chē", "车": "chē", "医": "yī", "起床": "qǐ chuáng", "睡": "shuì", "昨天": "zuó tiān", "对": "duì", "说": "shuō", "要": "yào", "学生们": "xué shēng men", "孩子们": "hái zi men", "觉": "jiào", "床": "chuáng", "开": "kāi", "工作": "gōng zuò", "休息": "xiū xi", "上班": "shàng bān", "班": "bān", "医院": "yī yuàn", "下": "xià", "院": "yuàn", "工": "gōng", "天气": "tiān qì", "了": "le", "觉得": "jué de", "冷": "lěng", "雪": "xuě", "来": "lái", "回": "huí", "回家": "huí jiā", "喝": "hē", "没来": "méi lái", "月": "yuè", "一下": "yí xià", "服务员": "fú wù yuán", "给": "gěi", "杯": "bēi", "太多了": "tài duō le", "都": "dōu", "话": "huà", "早": "zǎo", "晚": "wǎn", "太晚了": "tài wǎn le", "下班": "xià bān", "同学们": "tóng xué men", "女朋友": "nǚ péng you", "时": "shí", "谁": "shéi", "游": "yóu", "间": "jiān", "帮": "bāng", "介": "jiè", "就": "jiù", "让": "ràng", "旅游": "lǚ yóu", "帮忙": "bāng máng", "已经": "yǐ jīng", "介绍": "jiè shào", "懂": "dǒng", "过": "guò", "教": "jiào", "公交车": "gōng jiāo chē", "车站": "chē zhàn", "啊": "a", "网上": "wǎng shang", "票": "piào", "过来": "guò lái",
      "回来": "huí lái", "这么": "zhè me", "完": "wán", "做完": "zuò wán", "做好": "zuò hǎo", "一起": "yì qǐ", "出去": "chū qù", "洗": "xǐ", "洗手": "xǐ shǒu", "洗洗手": "xǐ xi shǒu", "洗了洗手": "xǐ le xǐ shǒu", "洗一洗": "xǐ yi xǐ", "自己": "zì jǐ", "拿": "ná", "手": "shǒu", "为什么": "wèi shén me", "不错": "bú cuò", "送": "sòng", "回去": "huí qù", "每": "měi", "每天": "měi tiān", "累": "lèi", "西安": "Xī ān", "想一想": "xiǎng yi xiǎng", "想了想": "xiǎng le xiǎng", "想想": "xiǎng xiang", "想好": "xiǎng hǎo", "看看": "kàn kan", "看一看": "kàn yi kàn", "看了看": "kàn le kàn", "休息休息": "xiū xi xiū xi", "帮帮忙": "bāng bang máng", "帮了帮忙": "bāng le bāng máng", "来晚": "lái wǎn", "送完": "sòng wán", "来电话": "lái diàn huà", "时间": "shí jiān", "对了": "duì le", "怎么样": "zěn me yàng", "早上": "zǎo shang", "这个月": "zhè ge yuè", "睡好": "shuì hǎo", "看懂": "kàn dǒng", "穿好": "chuān hǎo", "吃完": "chī wán", "看完": "kàn wán", "桌子上": "zhuō zi shang", "孩子": "hái zi", "一些": "yì xiē", "只": "zhǐ",
    },

    cast: {
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
      liuming: { zh: "刘明", vi: "Lưu Minh", image: "../_cast/assets/img/face-liuming.webp", voice: "zh-CN-YunyangNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "菜都做好了", tone: "cài dōu zuò hǎo le", title: "Cơm nước xong cả rồi", say: "菜都做好了。", map: "做好了", app: "Về muộn",
        place: "Lưu Minh mở cửa vào nhà. Vương Nhất Tuyết đang đợi.", image: img("scene-1"), book: "Sách trang 20 và 21",
        dialogue: [
          ["yixue", "今天回来这么晚啊！", "Hôm nay anh về muộn thế!"],
          ["liuming", "工作太多了，下班的时候没做完。", "Nhiều việc quá, lúc tan làm vẫn chưa làm xong."],
          ["yixue", "菜都做好了，过来吃饭吧。", "Cơm nước xong cả rồi, lại ăn đi anh."],
          ["liuming", "我想休息一下，喝杯水。", "Anh muốn nghỉ một chút, uống cốc nước."],
          ["yixue", "好的。", "Vâng."],
        ],
        words: [
          { zh: "回来", py: "huílái", pos: "động từ", vi: "về, quay về đây", en: "come back", hv: "hồi lai", image: img("w-huilai"), ex: [["爸爸回来了！", "Bố về rồi!"]] },
          { zh: "这么", py: "zhème", pos: "đại từ", vi: "thế này, đến thế", en: "so; this much", image: img("w-zheme"), ex: [["今天这么冷！", "Hôm nay lạnh thế!"]] },
          { zh: "完", py: "wán", pos: "động từ", vi: "xong, hết", en: "finish", hv: "hoàn", image: img("w-wan"), ex: [["我吃完饭了。", "Tôi ăn cơm xong rồi."]] },
        ],
        grammar: [
          { title: "Động từ + kết quả: 做完, 做好, 来晚", formula: ["làm gì", "kết quả", "了"], image: img("w-wan"),
            vi: "Đặt một chữ chỉ kết quả ngay sau động từ. Chưa xong thì thêm 没 ở trước và bỏ 了.",
            arrows: [
              { from: "我吃饭了。", to: "我吃完饭了。", why: "Ăn, và đã xong." },
              { from: "菜都做好了。", to: "菜还没做好。", why: "没 đứng trước, bỏ 了." },
              { from: "我没吃完饭了。", to: "我没吃完饭。", why: "Có 没 thì không có 了.", fix: true },
            ],
            ex: [["小雪今天来晚了。", "Hôm nay Tiểu Tuyết đến muộn."]],
            table: [["做完", "我做完了。"], ["洗好", "苹果洗好了。"], ["看懂", "我没看懂。"], ["来晚", "他来晚了。"]],
            build: [["下班的时候", "lúc tan làm"], ["没", "chưa"], ["做完。", "làm xong"]], buildVi: "Lúc tan làm vẫn chưa làm xong." },
        ],
        strokes: ["完", "回"],
      },
      {
        id: "2", time: "课文 2", zh: "再想一想", tone: "nà nǐ zài xiǎng yi xiǎng", title: "Em nghĩ thêm xem", say: "那你再想一想。", map: "想一想", app: "Đi đâu chơi",
        place: "Ở phòng khách, hai vợ chồng bàn chuyện đi du lịch.", image: img("scene-2"), book: "Sách trang 21 đến 23",
        dialogue: [
          ["liuming", "我们找个时间去旅游，怎么样？", "Mình tìm lúc nào đi du lịch, em thấy sao?"],
          ["yixue", "好啊，我也很想一起出去玩。", "Hay đấy, em cũng muốn cùng đi chơi lắm."],
          ["liuming", "你想去哪儿？", "Em muốn đi đâu?"],
          ["yixue", "我还没想好呢。", "Em chưa nghĩ ra."],
          ["liuming", "那你再想一想，你想好了，我来买票。", "Vậy em nghĩ thêm xem, nghĩ xong thì anh mua vé."],
        ],
        words: [
          { zh: "一起", py: "yìqǐ", pos: "phó từ", vi: "cùng nhau", en: "together", hv: "nhất khởi", image: img("w-yiqi"), ex: [["我们一起去吧！", "Mình cùng đi nhé!"]] },
          { zh: "出去", py: "chūqù", pos: "động từ", vi: "đi ra ngoài", en: "go out", hv: "xuất khứ", image: img("w-chuqu"), ex: [["天气好，出去玩吧。", "Trời đẹp, ra ngoài chơi đi."]] },
        ],
        grammar: [
          { title: "Lặp động từ: 看看, 想一想, 休息休息", formula: ["想", "(一)", "想"], image: img("w-xiang"),
            vi: "Nói lặp động từ thì câu nhẹ và thoải mái hơn: làm một chút, làm thử. Động từ hai chữ lặp cả hai: 休息休息. Riêng 帮忙 chỉ lặp chữ đầu: 帮帮忙.",
            arrows: [
              { from: "你想。", to: "你想一想。", why: "Nghĩ thử một chút." },
              { from: "我想休息。", to: "我想休息休息。", why: "Hai chữ thì lặp cả hai." },
              { from: "你能过来帮忙帮忙吗？", to: "你能过来帮帮忙吗？", why: "帮忙 chỉ lặp 帮.", fix: true },
            ],
            ex: [["我们去看看吧。", "Mình đi xem thử đi."]],
            build: [["那", "vậy"], ["你再", "em lại"], ["想一想。", "nghĩ thử xem"]], buildVi: "Vậy em nghĩ thêm xem." },
        ],
        chain: { frame: "你___吧。", vi: "Khuyên bạn nhẹ nhàng", title: "Bạn … một chút đi.", items: [["看看", "Bạn xem thử đi."], ["想一想", "Bạn nghĩ thử đi."], ["休息休息", "Bạn nghỉ một chút đi."]] },
        strokes: ["起", "出"],
      },
      {
        id: "3", time: "课文 3", zh: "去西安怎么样", tone: "wǒ men qù Xī ān lǚ yóu", title: "Đi Tây An thì sao?", say: "我们去西安旅游，怎么样？", map: "去西安", app: "Đi Tây An",
        place: "Vẫn ở phòng khách. Trên bàn có đĩa táo vừa rửa.", image: img("scene-3"), book: "Sách trang 23 đến 25",
        dialogue: [
          ["liuming", "吃个苹果吧，我都洗好了。", "Ăn táo đi em, anh rửa cả rồi."],
          ["yixue", "好的。", "Vâng."],
          ["liuming", "就在桌子上，你自己拿。", "Ở ngay trên bàn, em tự lấy nhé."],
          ["yixue", "我去洗洗手。对了，我们去西安旅游，怎么样？", "Em đi rửa tay đã. À, mình đi Tây An du lịch nhé?"],
          ["liuming", "为什么想去西安？", "Sao em muốn đi Tây An?"],
          ["yixue", "我看了看网上的介绍，这个时候去西安很不错！", "Em xem qua trên mạng, đi Tây An lúc này rất tuyệt!"],
        ],
        words: [
          { zh: "洗", py: "xǐ", pos: "động từ", vi: "rửa, giặt", en: "wash", hv: "tẩy", image: img("w-xi"), ex: [["我去洗手。", "Tôi đi rửa tay."]] },
          { zh: "自己", py: "zìjǐ", pos: "đại từ", vi: "tự mình", en: "oneself", hv: "tự kỷ", image: img("w-ziji"), ex: [["孩子自己穿衣服。", "Em bé tự mặc quần áo."]] },
          { zh: "拿", py: "ná", pos: "động từ", vi: "cầm, lấy", en: "take; hold", hv: "nã", image: img("w-na"), ex: [["你去拿两个杯子。", "Bạn đi lấy hai cái cốc."]] },
          { zh: "手", py: "shǒu", pos: "danh từ", vi: "tay", en: "hand", hv: "thủ", image: img("w-shou"), ex: [["我的手很冷。", "Tay tôi lạnh."]] },
          { zh: "为什么", py: "wèi shénme", pos: "cụm từ", vi: "tại sao", en: "why", image: img("w-weishenme"), ex: [["你为什么没来？", "Sao bạn không đến?"]] },
          { zh: "不错", py: "búcuò", pos: "tính từ", vi: "khá tốt, không tồi", en: "not bad", hv: "bất thác", image: img("w-bucuo"), ex: [["这家饭店很不错。", "Nhà hàng này rất ổn."]] },
        ],
        grammar: [
          { title: "Lặp động từ, việc đã qua: 看了看", formula: ["看", "了", "看"], image: img("w-kan"),
            vi: "Việc đã làm rồi: thêm 了 ở giữa. Động từ hai chữ thì dùng 了一下: 休息了一下.",
            arrows: [
              { from: "我看看网上的介绍。", to: "我看了看网上的介绍。", why: "Đã xem qua rồi." },
              { from: "我休息休息。", to: "我休息了一下。", why: "Hai chữ: dùng 了一下." },
              { from: "我看看了。", to: "我看了看。", why: "了 đứng giữa hai chữ 看.", fix: true },
            ],
            ex: [["他昨天来帮了帮忙。", "Hôm qua anh ấy đến giúp một tay."]],
            build: [["我", "em"], ["看了看", "xem qua"], ["网上的", "trên mạng"], ["介绍。", "bài giới thiệu"]], buildVi: "Em xem qua bài giới thiệu trên mạng." },
        ],
        strokes: ["洗", "拿"],
      },
      {
        id: "4", time: "课文 4", zh: "他每天都很累", tone: "tā měi tiān dōu hěn lèi", title: "Ngày nào anh ấy cũng mệt", say: "他每天都很累。", map: "每天都很累", app: "Gọi cho bạn",
        place: "Ở nhà, Vương Nhất Tuyết gọi điện cho bạn thân.", image: img("scene-4"), book: "Sách trang 25 đến 27", letter: "Nghe chị ấy kể. Chạm vào từng câu để nghe.",
        dialogue: [
          ["yixue", "早上，刘明开车送孩子去学校。", "Buổi sáng, Lưu Minh lái xe đưa con đến trường."],
          ["yixue", "送完孩子回家后，医院就来电话了，让他回去上班。", "Đưa con xong về đến nhà thì bệnh viện gọi, bảo anh ấy quay lại làm."],
          ["yixue", "我觉得他这个月每天都很累，真想让他休息休息。", "Mình thấy tháng này ngày nào anh ấy cũng mệt, thật muốn anh ấy nghỉ ngơi một chút."],
        ],
        words: [
          { zh: "送", py: "sòng", pos: "động từ", vi: "đưa đi, tặng", en: "take sb to; give", hv: "tống", image: img("w-song"), ex: [["我送你去车站。", "Tôi đưa bạn ra bến xe."]] },
          { zh: "回去", py: "huíqù", pos: "động từ", vi: "quay về đó", en: "go back", hv: "hồi khứ", image: img("w-huiqu"), ex: [["太晚了，你回去吧。", "Muộn quá rồi, bạn về đi."]], note: "回来: về phía người nói. 回去: rời khỏi người nói." },
          { zh: "每", py: "měi", pos: "đại từ", vi: "mỗi", en: "every", hv: "mỗi", image: img("w-mei"), say: "每天", ex: [["我每天七点起床。", "Ngày nào tôi cũng dậy lúc bảy giờ."]], note: "每天……都……: ngày nào cũng …" },
          { zh: "累", py: "lèi", pos: "tính từ", vi: "mệt", en: "tired", hv: "luỵ", image: img("w-lei"), ex: [["今天太累了！", "Hôm nay mệt quá!"]] },
        ],
        grammar: [],
        fill: [
          ["已经下班了，你为什么还不___？", "回去", "Tan làm rồi, sao bạn còn chưa về?"],
          ["他每天早上都___女朋友去上班。", "送", "Sáng nào anh ấy cũng đưa bạn gái đi làm."],
          ["爸爸___了一些水果给孩子们吃。", "拿", "Bố lấy ít hoa quả cho các con ăn."],
          ["我昨天没睡好，今天很___。", "累", "Hôm qua tôi ngủ không ngon, hôm nay rất mệt."],
          ["我们每天___坐公交车来学校。", "一起", "Ngày nào chúng tôi cũng cùng đi xe buýt đến trường."],
        ],
        look: [
          { image: img("look-1"), zh: "你吃苹果吗？我去给你___。", a: "洗一洗", vi: "Bạn ăn táo không? Tôi đi rửa cho." },
          { image: img("look-2"), zh: "每天回家后他就想___。", a: "休息休息", vi: "Ngày nào về nhà anh ấy cũng muốn nghỉ một chút." },
          { image: img("look-3"), zh: "这本书她还没___。", a: "看完", vi: "Quyển sách này cô ấy chưa đọc xong." },
          { image: img("look-4"), zh: "饭菜___，你们来吃饭吧。", a: "做好了", vi: "Cơm nấu xong rồi, mọi người lại ăn đi." },
        ],
        pairTitle: "Hai người một cặp: đi đâu chơi?",
        pair: [["你想去旅游吗？", "Bạn muốn đi du lịch không?"], ["想啊，我们一起去吧！", "Muốn chứ, mình cùng đi đi!"], ["你想好去哪儿了吗？", "Bạn nghĩ ra đi đâu chưa?"], ["我想了想，去西安怎么样？", "Mình nghĩ rồi, đi Tây An nhé?"]],
        strokes: ["送", "累"],
      },
    ],

    walk: {
      intro: "Từ lúc tan làm đến lúc chốt chuyến đi Tây An. Sáu câu phải nói cho đúng.",
      got: "Lên đường!",
      stops: [
        { time: "Tan làm muộn", vi: "Giải thích: việc chưa làm xong.", a: "工作没做完。", o: ["工作没做完了。", "工作做没完。"] },
        { time: "Về đến nhà", vi: "Gọi cả nhà: cơm nấu xong rồi.", a: "菜都做好了。", o: ["菜都好做了。", "菜都没做好了。"] },
        { time: "Ăn cơm xong", vi: "Rủ cả nhà cùng ra ngoài chơi.", a: "我们一起出去玩吧。", o: ["我们自己出去玩吗？", "我们出去一起玩了。"] },
        { time: "Chưa biết đi đâu", vi: "Bảo người kia nghĩ thêm.", a: "你再想一想。", o: ["你再一想想。", "你想再想好。"] },
        { time: "Mở điện thoại", vi: "Kể đã xem qua giới thiệu trên mạng.", a: "我看了看网上的介绍。", o: ["我看看了网上的介绍。", "我了看看网上的介绍。"] },
        { time: "Chốt chuyến đi", vi: "Hỏi: đi Tây An thì sao?", a: "我们去西安，怎么样？", o: ["我们去西安，为什么？", "我们去西安，什么样？"] },
      ],
      all: "Đủ sáu câu. Hẹn gặp ở chỗ đội quân đất nung!",
      some: "Được {n} câu rồi. Đi lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Nói việc đã xong hay chưa.", "我还没做完呢。"],
      ["Rủ nhau đi chơi.", "我们一起出去玩吧。"],
      ["Bảo ai nghĩ thử, xem thử.", "你再想一想。"],
      ["Kể đã xem qua một thứ.", "我看了看网上的介绍。"],
      ["Hỏi lý do.", "为什么想去西安？"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Tôi ăn cơm xong rồi.", a: "我吃完饭了。", o: ["我完吃饭了。", "我吃饭完吗。"] },
      { id: "q2", l: 1, mode: "listen", say: "工作太多了，下班的时候没做完。", q: "Nghe. Sao anh ấy về muộn?", a: "việc chưa làm xong", o: ["đi ăn với bạn", "không bắt được xe"] },
      { id: "q3", l: 1, mode: "order", q: "Cơm nấu xong cả rồi, lại ăn đi.", a: ["菜都", "做好了，", "过来", "吃饭吧。"] },
      { id: "q4", l: 1, mode: "mc", q: "Phủ định của 小雪来晚了。", a: "小雪没来晚。", o: ["小雪没来晚了。", "小雪来没晚。"] },
      { id: "q5", l: 1, mode: "tone", say: "回来", q: "Nghe và chọn pinyin đúng.", a: "huílái", o: ["huìlái", "huílài"] },
      { id: "q6", l: 1, mode: "tf", q: "刘明今天回来很晚。", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "今天___冷啊！", a: "这么", o: ["什么", "怎么样"] },

      { id: "q8", l: 2, mode: "mc", q: "Bạn nghĩ thử xem.", a: "你想一想。", o: ["你一想想。", "你想好想。"] },
      { id: "q9", l: 2, mode: "listen", say: "我还没想好呢。", q: "Nghe. Cô ấy biết đi đâu chưa?", a: "chưa nghĩ ra", o: ["đi Tây An", "đi Bắc Kinh"] },
      { id: "q10", l: 2, mode: "order", q: "Em cũng muốn cùng đi chơi lắm.", a: ["我也", "很想", "一起", "出去玩。"] },
      { id: "q11", l: 2, mode: "mc", q: "Lặp của 休息:", a: "休息休息", o: ["休休息息", "休一休息"] },
      { id: "q12", l: 2, mode: "tone", say: "一起", q: "Nghe và chọn pinyin đúng.", a: "yìqǐ", o: ["yìqī", "yíqì"] },
      { id: "q13", l: 2, mode: "tf", q: "王一雪去买票。", a: "Sai", why: "刘明说：我来买票。" },
      { id: "q14", l: 2, mode: "mc", q: "Bạn qua giúp một tay được không?", a: "你能过来帮帮忙吗？", o: ["你能过来帮忙帮忙吗？", "你能过来忙帮帮吗？"] },

      { id: "q15", l: 3, mode: "mc", q: "Em xem qua rồi.", a: "我看了看。", o: ["我看看了。", "我了看看。"] },
      { id: "q16", l: 3, mode: "listen", say: "就在桌子上，你自己拿。", q: "Nghe. Anh ấy bảo gì?", a: "tự lấy trên bàn", o: ["để lên bàn", "rửa cái bàn"] },
      { id: "q17", l: 3, mode: "order", q: "Sao em muốn đi Tây An?", a: ["为什么", "想", "去", "西安？"] },
      { id: "q18", l: 3, mode: "mc", q: "对了 trong câu 对了，我们去西安吧 nghĩa là gì?", a: "À, nhớ ra rồi", o: ["Đúng rồi đấy", "Xong rồi"] },
      { id: "q19", l: 3, mode: "tone", say: "自己", q: "Nghe và chọn pinyin đúng.", a: "zìjǐ", o: ["zǐjǐ", "zìjī"] },
      { id: "q20", l: 3, mode: "tf", q: "苹果还没洗好。", a: "Sai", why: "刘明说：我都洗好了。" },
      { id: "q21", l: 3, mode: "mc", q: "这家饭店很___，我们再来吧。", a: "不错", o: ["不好", "不懂"] },

      { id: "q22", l: 4, mode: "mc", q: "Tôi đưa bạn ra bến xe.", a: "我送你去车站。", o: ["我拿你去车站。", "我洗你去车站。"] },
      { id: "q23", l: 4, mode: "listen", say: "医院来电话了，让他回去上班。", q: "Nghe. Bệnh viện gọi để làm gì?", a: "bảo anh ấy quay lại làm", o: ["cho anh ấy nghỉ", "hỏi thăm đứa bé"] },
      { id: "q24", l: 4, mode: "order", q: "Ngày nào anh ấy cũng mệt.", a: ["他", "每天", "都", "很累。"] },
      { id: "q25", l: 4, mode: "mc", q: "Đang ở nhà bạn, muốn về nhà mình:", a: "我要回去了。", o: ["我要回来了。", "我要出来了。"] },
      { id: "q26", l: 4, mode: "tone", say: "每天", q: "Nghe và chọn pinyin đúng.", a: "měitiān", o: ["méitiān", "měitián"] },
      { id: "q27", l: 4, mode: "tf", q: "刘明是开车送孩子去学校的。", a: "Đúng" },
      { id: "q28", l: 4, mode: "mc", q: "Tôi thật muốn anh ấy nghỉ một chút.", a: "我真想让他休息休息。", o: ["我真想他休息让。", "我让真想休息他。"] },
    ],

    verbs: [
      ["看", "xem", [["看", "你看！", "Bạn nhìn kìa!"], ["看 看", "我们去看看吧。", "Mình đi xem thử đi."], ["看 一 看", "你来看一看。", "Bạn lại xem thử này."], ["看 了 看", "我看了看网上的介绍。", "Tôi xem qua trên mạng rồi."]]],
      ["想", "nghĩ", [["想", "我想你。", "Tôi nhớ bạn."], ["想 想", "你想想。", "Bạn nghĩ xem."], ["想 一 想", "你再想一想。", "Bạn nghĩ thêm xem."], ["想 了 想", "我想了想，还是去西安吧。", "Tôi nghĩ rồi, thôi đi Tây An đi."]]],
      ["休息", "nghỉ", [["休息", "你休息吧。", "Bạn nghỉ đi."], ["休息 休息", "我想休息休息。", "Tôi muốn nghỉ một chút."], ["休息 了 一下", "我休息了一下。", "Tôi nghỉ một lát rồi."]]],
      ["帮忙", "giúp", [["帮 忙", "谁来帮忙？", "Ai đến giúp?"], ["帮 帮 忙", "你能过来帮帮忙吗？", "Bạn qua giúp một tay được không?"], ["帮 了 帮 忙", "他昨天来帮了帮忙。", "Hôm qua anh ấy đến giúp một tay."]]],
    ],
  };
  const U = window.PCA_UNIT;
  U.extraSay = U.verbs.flatMap((v) => v[2].map((f) => f[1]));
  const plates = (n, w, y0, h) => Array.from({ length: n }, (_, r) => Array.from({ length: 5 }, (_, c) => `<rect x="${-w / 2 + c * w / 5 + 1.500}" y="${y0 + r * h}" width="${w / 5 - 3}" height="${h - 3}" rx="3"/>`).join("")).join("");
  const man = (t, k) => `<g class="man" style="--i:${k}"><path d="M-46 300h92l-4 24h-84z" fill="#6e2a14"/><path d="M-34 214l-4 88h34l2-84zM34 214l4 88H4l-2-84z" fill="#b5653f"/><path d="M-42 296h40v10h-46q0-8 6-10zM42 296H2v10h46q0-8-6-10z" fill="#5a2210"/><path d="M-58 132q-6 60-14 92 72 26 144 0-8-32-14-92z" fill="#c97b52"/><path d="M-62 74q-30 8-34 48l-4 66 24 6 14-62zM62 74q30 8 34 48l4 66-24 6-14-62z" fill="#b5653f"/><path d="M-64 72q64-28 128 0l-4 120q-60 20-120 0z" fill="#8a4526"/><g fill="#d9936b">${plates(4, 108, 84, 26)}</g><path d="M-34 66q34 26 68 0l-8 20q-26 12-52 0z" fill="#3a7fc1"/><path d="M-13 44h26v26q-13 10-26 0z" fill="#b5653f"/><path d="M-32 10q0-34 32-34t32 34q0 44-32 50-32-6-32-50z" fill="#d9936b"/><path d="M-34 10q-4-44 34-44t34 44q-8-22-34-22t-34 22z" fill="#5a2210"/><path d="M4-34q-4-26 14-28 20 0 14 24-10 10-28 4z" fill="#5a2210"/><path d="M3-40q14 4 27-1" stroke="#3a7fc1" stroke-width="5" fill="none"/><path d="M-20 8q7-5 14 0M6 8q7-5 14 0" stroke="#5a2210" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-13" cy="15" r="2.800" fill="#2a120a"/><circle cx="13" cy="15" r="2.800" fill="#2a120a"/><path d="M0 14l-4 14h7" stroke="#a5542f" stroke-width="3" fill="none"/><path d="M-13 37q6-6 13-2 7-4 13 2" stroke="#5a2210" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-6 45h12" stroke="#a5542f" stroke-width="3" stroke-linecap="round"/>${t ? `<g transform="translate(0 158)"><rect x="-54" y="-54" width="108" height="108" rx="8" fill="#fff" stroke="#2a120a" stroke-width="5"/><text text-anchor="middle" y="${[...t].length > 1 ? 17 : 29}" font-size="${[...t].length > 1 ? 48 : 82}" font-family="LXGW WenKai GB" fill="#2a120a">${t}</text><path d="M-66-10h20v22h-20zM46-10h20v22h-20z" fill="#d9936b" stroke="#5a2210" stroke-width="3"/></g>` : ""}</g>`;
  /* the soldiers of one form stand side by side; 一 and 了 are the small ones */
  U.army = (f) => { const p = f.split(" "), small = (t) => t === "一" || t === "了" || t === "一下", w = p.map((t) => (small(t) ? 150 : 218)), W = w.reduce((a, b) => a + b, 0); let x = 0; return `<svg class="army" viewBox="0 0 ${Math.max(W + 40, 700)} 460" aria-hidden="true"><g transform="translate(${(Math.max(W + 40, 700) - W) / 2} 0)">${p.map((t, k) => { const c = x + w[k] / 2; x += w[k]; return small(t) ? `<g transform="translate(${c} 212) scale(.7)">${man(t, k)}</g>` : `<g transform="translate(${c} 92) scale(1.070)">${man(t, k)}</g>`; }).join("")}</g></svg>`; };
  U.row = () => `<svg class="ranks" viewBox="0 0 1400 330" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${Array.from({ length: 13 }, (_, i) => `<g transform="translate(${i * 116 + 4} 62) scale(.8)">${man("", 0)}</g>`).join("")}</svg>`;
})();
