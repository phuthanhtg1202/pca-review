/* HSK 2 Lesson 10, 就要考试了. All content of the review page and the presentation. Source: 新HSK教程 2, pages 84–92. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk2-lesson10-countdown", course: "HSK 2", lesson: "Bài 10",
      title: "就要考试了", titlePy: "jiù yào kǎo shì le", titleVi: "Sắp thi rồi",
      hero: "快要开始了！", heroPy: "kuài yào kāi shǐ le", line: "Soạn cặp đi học, ôn bài trước kỳ thi, và hỏi “cái này hay cái kia”.",
      about: "我的书包你看见了吗, 是你还是我, 快要下雨了. Trang có quyển vở vẽ tay: kéo thời gian từ “chưa” sang “sắp” rồi “rồi”, hình vẽ đổi theo. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#0b6470", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "an open school notebook with ink doodles", navigation: "index tabs on the edge of the notebook", signature: "move time from not yet, to about to, to done; the doodle changes", fonts: ["Shantell Sans", "LXGW WenKai GB", "Andika"], palette: ["#0b6470", "#052f36", "#eef7f7", "#ffab97", "#ffffff"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "谢谢": "xiè xie", "课文": "kè wén", "你们": "nǐ men", "大家": "dà jiā", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "谢": "xiè", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "请": "qǐng", "妈妈": "mā ma", "王一雪": "Wáng Yī xuě", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "两": "liǎng", "本": "běn", "书": "shū", "六": "liù", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "会": "huì", "菜": "cài", "新": "xīn", "真": "zhēn", "去": "qù", "些": "xiē", "哪儿": "nǎ r", "怎么": "zěn me", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "明": "míng", "看": "kàn", "课": "kè", "吧": "ba", "在": "zài", "店": "diàn", "电": "diàn", "影": "yǐng", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "小雪": "Xiǎo xuě", "边": "biān", "售货员": "shòu huò yuán", "这些": "zhè xiē", "水果": "shuǐ guǒ", "商店": "shāng diàn", "件": "jiàn", "这件": "zhè jiàn", "好看": "hǎo kàn", "电影": "diàn yǐng", "这个": "zhè ge", "水": "shuǐ", "果": "guǒ", "我们": "wǒ men", "他": "tā", "还": "hái", "忙": "máng", "和": "hé", "爸爸": "bà ba", "呢": "ne", "星期": "xīng qī", "不会": "bú huì", "做": "zuò", "它": "tā", "饭": "fàn", "他们": "tā men", "坐": "zuò", "里": "li", "后": "hòu", "上": "shàng", "桌子": "zhuō zi", "到": "dào", "桌": "zhuō", "时候": "shí hou", "什么时候": "shén me shí hou", "知道": "zhī dào", "车": "chē", "坐车": "zuò chē", "弟弟": "dì di", "要": "yào", "姐姐": "jiě jie", "学生们": "xué shēng men", "觉": "jiào", "床": "chuáng", "开": "kāi", "知": "zhī", "高": "gāo", "日": "rì", "下": "xià", "雨": "yǔ", "了": "le", "觉得": "jué de", "雪": "xuě", "来": "lái", "公司": "gōng sī", "回": "huí", "回家": "huí jiā", "喝": "hē", "高兴": "gāo xìng", "家月": "Jiā yuè", "月": "yuè", "看电影": "kàn diàn yǐng", "一下": "yí xià", "服务员": "fú wù yuán", "茶": "chá", "二十": "èr shí", "明天": "míng tiān", "看见": "kàn jiàn", "写": "xiě", "字": "zì", "汉字": "Hàn zì", "火": "huǒ", "儿子": "ér zi", "同学们": "tóng xué men", "九": "jiǔ", "时": "shí", "名": "míng", "叫": "jiào", "完": "wán", "现在": "xiàn zài", "事": "shì", "猫": "māo", "小猫": "xiǎo māo", "第": "dì", "第一": "dì yī", "游": "yóu", "思": "si", "打": "dǎ", "就": "jiù", "让": "ràng", "次": "cì", "过": "guò", "教": "jiào", "但": "dàn", "啊": "a", "走": "zǒu", "起": "qǐ", "样": "yàng", "回来": "huí lái", "洗": "xǐ", "自己": "zì jǐ", "拿": "ná", "看过": "kàn guo", "试": "shì", "书包": "shū bāo", "更": "gèng", "面": "miàn", "礼": "lǐ", "快": "kuài", "礼物": "lǐ wù", "准备": "zhǔn bèi", "奶茶": "nǎi chá", "刘爷爷": "Liú yé ye", "爸": "bà", "生日": "shēng rì", "地": "de", "足": "zú", "泳": "yǒng", "往": "wǎng", "篮球": "lán qiú", "打篮球": "dǎ lán qiú", "踢": "tī", "足球": "zú qiú", "踢足球": "tī zú qiú", "球": "qiú", "得": "de", "游泳": "yóu yǒng", "左边": "zuǒ bian", "左": "zuǒ", "右边": "yòu bian", "右": "yòu", "比": "bǐ", "但是": "dàn shì", "路": "lù", "咖啡": "kā fēi", "走路": "zǒu lù",
      "开学": "kāi xué", "门": "mén", "后面": "hòu miàn", "门后面": "mén hòu miàn", "笔": "bǐ", "支": "zhī", "两支": "liǎng zhī", "帮": "bāng", "考试": "kǎo shì", "词": "cí", "本子": "běn zi", "错": "cuò", "题": "tí", "还是": "hái shi", "考": "kǎo", "考得": "kǎo de", "快要": "kuài yào", "就要": "jiù yào", "笑": "xiào", "好好": "hǎo hǎo", "看一看": "kàn yi kàn", "看看": "kàn kan", "做错": "zuò cuò", "写错": "xiě cuò", "好不好": "hǎo bu hǎo", "第一名": "dì yī míng", "洗手": "xǐ shǒu", "洗完": "xǐ wán", "洗好": "xǐ hǎo", "洗得": "xǐ de", "下次": "xià cì", "上次": "shàng cì", "这次": "zhè cì", "懂": "dǒng", "床上": "chuáng shang", "桌子上": "zhuō zi shang", "本子上": "běn zi shang", "一起": "yì qǐ", "准备好": "zhǔn bèi hǎo", "饭菜": "fàn cài", "做好": "zuò hǎo", "都": "dōu", "上学": "shàng xué", "还没": "hái méi", "火车": "huǒ chē", "开始": "kāi shǐ", "下雨": "xià yǔ", "不错": "bú cuò", "学会": "xué huì", "一个月": "yí gè yuè", "二十多个": "èr shí duō gè", "六十多个": "liù shí duō gè", "意思": "yì si", "问": "wèn", "手": "shǒu", "叫一下": "jiào yí xià", "怎么样": "zěn me yàng", "这件事": "zhè jiàn shì", "往左边": "wǎng zuǒ bian", "往右边": "wǎng yòu bian", "一个": "yí gè", "下星期": "xià xīng qī",
    },

    cast: {
      liuming: { zh: "刘明", vi: "Lưu Minh", image: "../_cast/assets/img/face-liuming.webp", voice: "zh-CN-YunyangNeural" },
      xiaoming: { zh: "刘小明", vi: "Lưu Tiểu Minh", image: "../_cast/assets/img/face-xiaoming.webp", voice: "zh-CN-YunxiaNeural" },
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
      xiaoxue: { zh: "刘小雪", vi: "Lưu Tiểu Tuyết", image: "../_cast/assets/img/face-xiaoxue.webp", voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "书包你看见了吗", tone: "wǒ de shū bāo nǐ kàn jiàn le ma", title: "Cặp của con đâu?", say: "我的书包你看见了吗？", map: "书包你看见了吗", app: "Soạn cặp",
        place: "Trong phòng, Lưu Minh giúp Tiểu Minh soạn đồ đi học.", image: img("scene-1"), book: "Sách trang 85 và 86",
        dialogue: [
          ["liuming", "小明，你们明天开学，你准备好了吗？", "Tiểu Minh, mai các con khai giảng, con chuẩn bị xong chưa?"],
          ["xiaoming", "明天就开学啊？爸爸，我的书包你看见了吗？", "Mai khai giảng rồi ạ? Bố ơi, cặp của con bố có thấy không?"],
          ["liuming", "书包在门后面。", "Cặp ở sau cánh cửa."],
          ["xiaoming", "书在哪儿呢？笔呢？", "Sách ở đâu ạ? Còn bút?"],
          ["liuming", "书在床上，笔在桌子上。", "Sách ở trên giường, bút ở trên bàn."],
          ["xiaoming", "太好了！现在都准备好了。", "Tốt quá! Giờ xong hết rồi."],
          ["liuming", "这次爸爸帮你，下次你自己准备，好不好？", "Lần này bố giúp con, lần sau con tự chuẩn bị nhé?"],
          ["xiaoming", "好！", "Vâng ạ!"],
        ],
        words: [
          { zh: "开学", py: "kāixué", pos: "động từ", vi: "khai giảng, vào năm học", en: "school begins", hv: "khai học", image: img("w-kaixue"), ex: [["我们九月开学。", "Chúng tôi khai giảng vào tháng Chín."]] },
          { zh: "门", py: "mén", pos: "danh từ", vi: "cửa", en: "door", hv: "môn", image: img("w-men"), ex: [["请开门。", "Làm ơn mở cửa."]] },
          { zh: "后面", py: "hòumiàn", pos: "danh từ", vi: "phía sau", en: "behind; back", hv: "hậu diện", image: img("w-houmian"), ex: [["小猫在门后面。", "Mèo con ở sau cánh cửa."]] },
          { zh: "笔", py: "bǐ", pos: "danh từ", vi: "bút", en: "pen; pencil", hv: "bút", image: img("w-bi"), ex: [["我想买两支笔。", "Tôi muốn mua hai cây bút."]] },
          { zh: "帮", py: "bāng", pos: "động từ", vi: "giúp", en: "help", hv: "bang", image: img("w-bang"), ex: [["你能帮我吗？", "Bạn giúp tôi được không?"]] },
        ],
        grammar: [
          { title: "我的书包你看见了吗: nêu việc trước", formula: ["cái muốn nói đến", "ai", "làm gì / thế nào"], image: img("w-houmian"),
            vi: "Đưa cái mình muốn nói lên đầu câu, rồi mới nói về nó. Người Trung Quốc nói thế này rất nhiều.",
            arrows: [
              { from: "你看见我的书包了吗？", to: "我的书包你看见了吗？", why: "Đưa 书包 lên trước." },
              { from: "弟弟的手很小。", to: "弟弟手很小。", why: "Nói về em trai: tay nhỏ." },
              { from: "这件事他知道它。", to: "这件事他知道。", why: "Đã nêu ở đầu, không nhắc lại.", fix: true },
            ],
            ex: [["这个电影我看过，很好看。", "Phim này tôi xem rồi, rất hay."]],
            build: [["我的书包", "cặp của con"], ["你", "bố"], ["看见了", "có thấy"], ["吗？", "không"]], buildVi: "Cặp của con bố có thấy không?" },
        ],
        strokes: ["笔", "帮"],
      },
      {
        id: "2", time: "课文 2", zh: "是您还是我", tone: "shì nín zhǔn bèi kǎo shì hái shi wǒ zhǔn bèi kǎo shì", title: "Ai thi đây ạ?", say: "是您准备考试还是我准备考试？", map: "是您还是我", app: "Ôn bài",
        place: "Trong phòng, Vương Nhất Tuyết nói chuyện học với con gái.", image: img("scene-2"), book: "Sách trang 87 và 88",
        dialogue: [
          ["yixue", "小雪，你在做什么呢？", "Tiểu Tuyết, con đang làm gì đấy?"],
          ["xiaoxue", "明天考试，我在看书呢。", "Mai thi, con đang đọc sách ạ."],
          ["yixue", "这些词要好好看看。", "Mấy từ này phải xem cho kỹ."],
          ["xiaoxue", "我看过了，意思也都懂了。", "Con xem rồi, nghĩa cũng hiểu hết rồi."],
          ["yixue", "你的本子呢？本子上做错的题也要看一看。", "Vở của con đâu? Những câu làm sai trong vở cũng phải xem lại."],
          ["xiaoxue", "妈妈，是您准备考试还是我准备考试？", "Mẹ ơi, mẹ chuẩn bị thi hay con chuẩn bị thi ạ?"],
        ],
        words: [
          { zh: "考试", py: "kǎoshì", pos: "động từ, danh từ", vi: "thi; kỳ thi", en: "take an exam; exam", hv: "khảo thí", image: img("w-kaoshi"), ex: [["明天有考试。", "Ngày mai có bài thi."]] },
          { zh: "词", py: "cí", pos: "danh từ", vi: "từ", en: "word", hv: "từ", image: img("w-ci"), ex: [["这个词是什么意思？", "Từ này nghĩa là gì?"]] },
          { zh: "本子", py: "běnzi", pos: "danh từ", vi: "quyển vở", en: "notebook", image: img("w-benzi"), ex: [["我的本子在书包里。", "Vở của tôi ở trong cặp."]] },
          { zh: "错", py: "cuò", pos: "tính từ", vi: "sai", en: "wrong", hv: "thác", image: img("w-cuo"), ex: [["这个字写错了。", "Chữ này viết sai rồi."]] },
          { zh: "题", py: "tí", pos: "danh từ", vi: "câu hỏi, bài tập", en: "question; problem", hv: "đề", image: img("w-ti"), ex: [["这个题我不会。", "Câu này tôi không biết làm."]] },
          { zh: "还是", py: "háishi", pos: "liên từ", vi: "hay là", en: "or (in questions)", image: img("w-haishi"), ex: [["你喝茶还是喝咖啡？", "Bạn uống trà hay cà phê?"]] },
        ],
        grammar: [
          { title: "A 还是 B？: A hay B?", formula: ["(是)", "A", "还是", "B", "？"], image: img("w-haishi"),
            vi: "Hỏi người khác chọn một trong hai. Đã có 还是 thì cuối câu không thêm 吗.",
            arrows: [
              { from: "你喝茶吗？你喝咖啡吗？", to: "你喝茶还是喝咖啡？", why: "Gộp hai câu thành một." },
              { from: "今天去还是明天去？", to: "是今天去还是明天去？", why: "Thêm 是 để hỏi cho rõ." },
              { from: "你喝茶还是咖啡吗？", to: "你喝茶还是咖啡？", why: "Bỏ 吗.", fix: true },
            ],
            ex: [["你更喜欢打篮球、踢足球还是游泳？", "Bạn thích bóng rổ, bóng đá hay bơi hơn?"]],
            build: [["是", "là"], ["您考试", "mẹ thi"], ["还是", "hay"], ["我考试？", "con thi"]], buildVi: "Mẹ thi hay con thi ạ?" },
        ],
        chain: { frame: "你想___？", vi: "Bạn muốn … hay …?", title: "Chọn một trong hai", items: [["喝茶还是喝咖啡", "Bạn muốn uống trà hay uống cà phê?"], ["看书还是看电影", "Bạn muốn đọc sách hay xem phim?"], ["走路还是坐车", "Bạn muốn đi bộ hay đi xe?"]] },
        strokes: ["考", "题"],
      },
      {
        id: "3", time: "课文 3", zh: "快要做好了", tone: "fàn cài kuài yào zuò hǎo le", title: "Cơm sắp xong rồi", say: "饭菜快要做好了。", map: "快要做好了", app: "Đi học về",
        place: "Ở phòng khách, Vương Nhất Tuyết nói chuyện với hai con.", image: img("scene-3"), book: "Sách trang 88 đến 90",
        dialogue: [
          ["xiaoxue", "妈妈，我回来了！", "Mẹ ơi, con về rồi!"],
          ["yixue", "我买了奶茶，就在桌子上，自己去拿吧。", "Mẹ mua trà sữa, ở ngay trên bàn, con tự lấy nhé."],
          ["xiaoxue", "谢谢妈妈！", "Con cảm ơn mẹ!"],
          ["yixue", "今天考试考得怎么样？", "Hôm nay thi thế nào?"],
          ["xiaoxue", "我觉得比上次好。", "Con thấy tốt hơn lần trước."],
          ["yixue", "真不错！饭菜快要做好了，你叫弟弟一起去洗手吧。", "Giỏi quá! Cơm sắp xong rồi, con gọi em cùng đi rửa tay nhé."],
          ["xiaoming", "妈妈，我是第一名，姐姐还没洗完呢。", "Mẹ ơi, con về nhất, chị còn chưa rửa xong."],
          ["yixue", "你洗得真快啊！", "Con rửa nhanh thật đấy!"],
        ],
        words: [
          { zh: "考", py: "kǎo", pos: "động từ", vi: "thi", en: "take an exam", hv: "khảo", image: img("w-kao"), ex: [["你考得怎么样？", "Bạn thi thế nào?"]] },
          { zh: "快要", py: "kuàiyào", pos: "phó từ", vi: "sắp", en: "about to", image: img("w-kuaiyao"), ex: [["快要下雨了。", "Sắp mưa rồi."]] },
        ],
        grammar: [
          { title: "快要……了: sắp … rồi", formula: ["要 / 快 / 快要 / 就要", "việc sắp xảy ra", "了"], image: img("w-kuaiyao"),
            vi: "Bốn cách nói gần như nhau. Khi có thời gian cụ thể như 明天, 下星期 thì dùng 就要……了.",
            arrows: [
              { from: "还没下雨。", to: "快要下雨了。", why: "Chưa mưa, nhưng gần lắm rồi." },
              { from: "我们快要考试了。", to: "我们下星期就要考试了。", why: "Có 下星期 thì dùng 就要." },
              { from: "明天快要考试了。", to: "明天就要考试了。", why: "Có 明天: 就要, không dùng 快要.", fix: true },
            ],
            ex: [["火车快开了，我们快走吧。", "Tàu sắp chạy rồi, mình đi nhanh thôi."]],
            build: [["饭菜", "cơm canh"], ["快要", "sắp"], ["做好", "nấu xong"], ["了。", "rồi"]], buildVi: "Cơm sắp xong rồi." },
        ],
        strokes: ["快", "要"],
      },
      {
        id: "4", time: "课文 4", zh: "他们都笑了", tone: "wǒ wèn wán tā men dōu xiào le", title: "Ai đi học đây?", say: "我问完，他们都笑了。", map: "他们都笑了", app: "Nhật ký",
        place: "Trong phòng, Tiểu Tuyết viết nhật ký.", image: img("scene-4"), book: "Sách trang 90 đến 92", letter: "Đọc nhật ký. Chạm vào từng câu để nghe.",
        dialogue: [
          ["xiaoxue", "快要开学了，爸爸帮弟弟准备书包、本子和笔。", "Sắp khai giảng rồi, bố giúp em chuẩn bị cặp, vở và bút."],
          ["xiaoxue", "我就要考试了，妈妈让我看书、看做错的题。", "Mình sắp thi rồi, mẹ bảo mình đọc sách, xem lại những câu làm sai."],
          ["xiaoxue", "我们上学，爸爸、妈妈比我们还忙。", "Chúng mình đi học mà bố mẹ còn bận hơn chúng mình."],
          ["xiaoxue", "我问他们，是我和弟弟上学还是你们上学？", "Mình hỏi bố mẹ, con với em đi học hay bố mẹ đi học ạ?"],
          ["xiaoxue", "我问完，他们都笑了。", "Mình hỏi xong, bố mẹ đều cười."],
        ],
        words: [
          { zh: "笑", py: "xiào", pos: "động từ", vi: "cười", en: "laugh; smile", hv: "tiếu", image: img("w-xiao"), ex: [["大家都笑了。", "Mọi người đều cười."]] },
        ],
        grammar: [],
        fill: [
          ["看到生日礼物，儿子高兴地___了。", "笑", "Thấy quà sinh nhật, con trai vui vẻ cười."],
          ["小雪，你们什么时候___？你准备好了吗？", "考试", "Tiểu Tuyết, bao giờ các con thi? Con chuẩn bị xong chưa?"],
          ["我们公司___有一个商店。", "后面", "Sau công ty chúng tôi có một cửa hàng."],
          ["你能___我叫一下白家月吗？", "帮", "Bạn gọi Bạch Gia Nguyệt giúp mình được không?"],
          ["这个字写___了，你看看。", "错", "Chữ này viết sai rồi, bạn xem đi."],
        ],
        look: [
          { image: img("look-1"), zh: "往左边走___往右边走？", a: "还是", vi: "Đi bên trái hay đi bên phải?" },
          { image: img("look-2"), zh: "水果我都___了。", a: "洗好", vi: "Hoa quả mình rửa xong cả rồi." },
          { image: img("look-3"), zh: "___下雨了，我们回家吧。", a: "快要", vi: "Sắp mưa rồi, mình về nhà thôi." },
          { image: img("look-4"), zh: "电影___开始了，你到哪儿了？", a: "就要", vi: "Phim sắp chiếu rồi, bạn đến đâu rồi?" },
        ],
        pairTitle: "Hỏi nhau chuyện học",
        pair: [["开学快一个月了，你学会什么了？", "Khai giảng gần một tháng rồi, bạn học được gì rồi?"], ["我学会了六十多个词。你呢？", "Mình học được hơn sáu mươi từ. Còn bạn?"], ["我还会写二十多个汉字。", "Mình còn biết viết hơn hai mươi chữ Hán."], ["真不错！快要考试了，我们一起看书吧。", "Giỏi quá! Sắp thi rồi, mình cùng học đi."]],
        strokes: ["笑", "门"],
      },
    ],

    walk: {
      intro: "Từ tối trước ngày khai giảng đến lúc thi xong. Sáu câu, đánh dấu sáu ô.",
      got: "Đánh dấu một ô!",
      stops: [
        { time: "Tối hôm trước", vi: "Hỏi bố có thấy cặp của mình không.", a: "我的书包你看见了吗？", o: ["我的书包看见你了吗？", "你我的书包看见了吗？"] },
        { time: "Tìm đồ", vi: "Nói cặp ở sau cánh cửa.", a: "书包在门后面。", o: ["书包在后面门。", "门在书包后面。"] },
        { time: "Bàn học", vi: "Nói mai thi rồi.", a: "明天就要考试了。", o: ["明天快要考试了。", "明天考试还是了。"] },
        { time: "Giờ nghỉ", vi: "Hỏi bạn uống trà hay cà phê.", a: "你喝茶还是喝咖啡？", o: ["你喝茶还是喝咖啡吗？", "你还是喝茶喝咖啡？"] },
        { time: "Trời tối sầm", vi: "Nói sắp mưa rồi.", a: "快要下雨了！", o: ["快要下雨！", "下雨快要了！"] },
        { time: "Thi xong", vi: "Hỏi bạn thi thế nào.", a: "你考得怎么样？", o: ["你怎么样考得？", "你得考怎么样？"] },
      ],
      all: "Đủ sáu ô. Bạn đã sẵn sàng đi thi!",
      some: "Được {n} ô rồi. Ôn lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Hỏi ai có thấy đồ của mình không.", "我的书包你看见了吗？"],
      ["Hỏi cái này hay cái kia.", "你喝茶还是喝咖啡？"],
      ["Báo việc sắp xảy ra.", "快要下雨了。"],
      ["Hỏi thi thế nào.", "你考得怎么样？"],
      ["Nhờ bạn giúp.", "你能帮我吗？"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Cặp của con bố có thấy không?", a: "我的书包你看见了吗？", o: ["我的书包看见你了吗？", "你的书包我看见了吗？"] },
      { id: "q2", l: 1, mode: "listen", say: "书在床上，笔在桌子上。", q: "Nghe. Bút ở đâu?", a: "trên bàn", o: ["trên giường", "sau cửa"] },
      { id: "q3", l: 1, mode: "order", q: "Cặp ở sau cánh cửa.", a: ["书包", "在", "门", "后面。"] },
      { id: "q4", l: 1, mode: "mc", q: "Bạn giúp tôi được không?", a: "你能帮我吗？", o: ["你能我帮吗？", "你帮能我吗？"] },
      { id: "q5", l: 1, mode: "tone", say: "开学", q: "Nghe và chọn pinyin đúng.", a: "kāixué", o: ["kāixuě", "kǎixué"] },
      { id: "q6", l: 1, mode: "tf", q: "小明明天开学。", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "Phim này tôi xem rồi.", a: "这个电影我看过。", o: ["这个电影我看过它。", "我这个电影过看。"] },

      { id: "q8", l: 2, mode: "mc", q: "Bạn uống trà hay cà phê?", a: "你喝茶还是喝咖啡？", o: ["你喝茶还是喝咖啡吗？", "你喝茶但是喝咖啡？"] },
      { id: "q9", l: 2, mode: "listen", say: "明天考试，我在看书呢。", q: "Nghe. Vì sao Tiểu Tuyết đọc sách?", a: "mai thi", o: ["mai khai giảng", "mai đi chơi"] },
      { id: "q10", l: 2, mode: "order", q: "Mẹ thi hay con thi ạ?", a: ["是", "您考试", "还是", "我考试？"] },
      { id: "q11", l: 2, mode: "mc", q: "Chữ này viết sai rồi.", a: "这个字写错了。", o: ["这个字错写了。", "这个词写好了。"] },
      { id: "q12", l: 2, mode: "tone", say: "考试", q: "Nghe và chọn pinyin đúng.", a: "kǎoshì", o: ["kǎoshí", "kàoshì"] },
      { id: "q13", l: 2, mode: "tf", q: "小雪不懂这些词的意思。", a: "Sai", why: "她都懂了。" },
      { id: "q14", l: 2, mode: "mc", q: "Viết bài tập vào đâu? 写在___上", a: "本子", o: ["门", "床"] },

      { id: "q15", l: 3, mode: "mc", q: "Sắp mưa rồi.", a: "快要下雨了。", o: ["快要下雨。", "下雨快要了。"] },
      { id: "q16", l: 3, mode: "listen", say: "饭菜快要做好了，你叫弟弟一起去洗手吧。", q: "Nghe. Bây giờ phải làm gì?", a: "rửa tay", o: ["ăn cơm", "đi ngủ"] },
      { id: "q17", l: 3, mode: "order", q: "Tuần sau chúng tôi thi rồi.", a: ["我们", "下星期", "就要", "考试了。"] },
      { id: "q18", l: 3, mode: "mc", q: "明天___考试了。", a: "就要", o: ["快要", "还是"] },
      { id: "q19", l: 3, mode: "tone", say: "快要", q: "Nghe và chọn pinyin đúng.", a: "kuàiyào", o: ["kuāiyào", "kuàiyāo"] },
      { id: "q20", l: 3, mode: "tf", q: "小雪觉得这次考得比上次好。", a: "Đúng" },
      { id: "q21", l: 3, mode: "mc", q: "Bạn thi thế nào?", a: "你考得怎么样？", o: ["你考怎么样得？", "你得考怎么样？"] },

      { id: "q22", l: 4, mode: "mc", q: "Mọi người đều cười.", a: "大家都笑了。", o: ["大家都考了。", "大家笑都了。"] },
      { id: "q23", l: 4, mode: "listen", say: "我们上学，爸爸、妈妈比我们还忙。", q: "Nghe. Ai bận hơn?", a: "bố mẹ", o: ["hai con", "thầy cô"] },
      { id: "q24", l: 4, mode: "order", q: "Bố giúp em chuẩn bị cặp.", a: ["爸爸", "帮弟弟", "准备", "书包。"] },
      { id: "q25", l: 4, mode: "mc", q: "Mở cửa:", a: "开门", o: ["开学", "开始"] },
      { id: "q26", l: 4, mode: "tone", say: "本子", q: "Nghe và chọn pinyin đúng.", a: "běnzi", o: ["bēnzi", "bènzi"] },
      { id: "q27", l: 4, mode: "tf", q: "妈妈帮弟弟准备书包。", a: "Sai", why: "爸爸帮弟弟准备书包。" },
      { id: "q28", l: 4, mode: "mc", q: "Tàu sắp chạy rồi!", a: "火车快开了！", o: ["火车还没开！", "火车开快了！"] },
    ],

    /* event name, then not yet / about to / done */
    events: [
      ["下雨", "mưa", [["还没下雨。", "Trời chưa mưa."], ["快要下雨了！", "Sắp mưa rồi!"], ["下雨了！", "Mưa rồi!"]]],
      ["火车", "tàu", [["火车还没开。", "Tàu chưa chạy."], ["火车快要开了！", "Tàu sắp chạy rồi!"], ["火车开了！", "Tàu chạy rồi!"]]],
      ["饭菜", "cơm", [["饭菜还没做好。", "Cơm chưa nấu xong."], ["饭菜快要做好了！", "Cơm sắp xong rồi!"], ["饭菜做好了！", "Cơm xong rồi!"]]],
      ["考试", "thi", [["还没考试。", "Chưa thi."], ["快要考试了！", "Sắp thi rồi!"], ["考完试了！", "Thi xong rồi!"]]],
    ],
    either: [["w-kaoshi", "w-kaixue", "明天考试还是开学？", "Mai thi hay khai giảng?"], ["w-bi", "w-benzi", "你买笔还是买本子？", "Bạn mua bút hay mua vở?"], ["w-xiao", "w-cuo", "他写错了还是笑了？", "Bạn ấy viết sai hay đang cười?"]],
  };
  const U = window.PCA_UNIT;
  U.extraSay = [...U.events.flatMap((e) => e[2].map((x) => x[0])), ...U.either.map((e) => e[2]), "书包你看见了吗？", "是您还是我？", "准备好了！", "考完试了！"];
  const ink = 'stroke="#0b6470" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"', red = '#ff7f66';
  const cloud = (x, y, k, f) => `<path transform="translate(${x} ${y}) scale(${k})" d="M-70 30a34 34 0 0 1 4-66 46 46 0 0 1 86-14 38 38 0 0 1 50 36 26 26 0 0 1-6 44z" fill="${f}" ${ink.replace('fill="none"', "")}/>`;
  const D = [
    (t) => `${t === 0 ? `<circle cx="150" cy="96" r="42" fill="#ffd9a8" stroke="#0b6470" stroke-width="6"/><path d="M150 28V10M218 96h18M82 96H64M198 48l13-13M102 48L89 35M198 144l13 13" ${ink}/>${cloud(430, 90, .7, "#fff")}` : `${cloud(180, 96, 1.050, t === 1 ? "#d4e4e6" : "#a9c7cb")}${cloud(360, 70, 1.250, t === 1 ? "#c0d6d9" : "#8fb5ba")}${cloud(500, 110, .9, t === 1 ? "#d4e4e6" : "#a9c7cb")}`}${t === 1 ? `<path d="M330 128l-26 48h34l-20 46" stroke="${red}" stroke-width="8" fill="none" stroke-linejoin="round"/>` : ""}${t === 2 ? `<path d="${[...Array(13)].map((_, i) => `M${90 + i * 38} ${150 + (i % 3) * 26}l-12 36M${76 + i * 38} ${240 + (i % 2) * 34}l-12 36`).join("")}" ${ink}/>` : ""}
      <path d="M0 384h620" ${ink}/><g transform="translate(300 384)">${t === 2 ? `<path d="M-92-180a92 78 0 0 1 184 0q-24-18-46 0-23-18-46 0-23-18-46 0-23-18-46 0z" fill="${red}" stroke="#0b6470" stroke-width="6"/><path d="M0-180v96" ${ink}/>` : ""}<circle cy="-104" r="25" fill="#fff" stroke="#0b6470" stroke-width="6"/><path d="M0-78v48M0-30l-17 28M0-30l17 28M0-66l${t === 2 ? "0 -18M0-66l-22 24" : t === 1 ? "-30-26M0-66l30-26" : "-26 20M0-66l26 20"}" ${ink}/><path d="M-8-102h.1M9-102h.1" ${ink}/><path d="${t === 1 ? "M-7-92q7-7 14 0" : "M-8-95q8 9 16 0"}" ${ink}/></g>`,
    (t) => { const x = t === 2 ? 250 : 0; return `<path d="M0 384h620M0 366h620" ${ink}/>${t < 2 ? `<path d="M30 366v-240h26M56 126a34 34 0 1 1 0 .1" ${ink}/>` : ""}<g transform="translate(${x} 0)"><path d="M200 200h250q70 0 104 118v36H200z" fill="#fff" stroke="#0b6470" stroke-width="6" stroke-linejoin="round"/><path d="M200 308h352v46H200z" fill="${red}" stroke="#0b6470" stroke-width="6"/><path d="M226 226h54v50h-54zM302 226h54v50h-54zM462 226l34 50h34" ${ink}/>${t === 0 ? `<path d="M384 226h46v82h-46z" fill="#052f36"/>` : `<path d="M384 226h46v82h-46zM407 226v82" ${ink}/>`}<circle cx="260" cy="356" r="16" fill="#fff" stroke="#0b6470" stroke-width="6"/><circle cx="320" cy="356" r="16" fill="#fff" stroke="#0b6470" stroke-width="6"/><circle cx="480" cy="356" r="16" fill="#fff" stroke="#0b6470" stroke-width="6"/></g>${t === 2 ? `<path d="M30 230h170M70 270h130M20 310h180" ${ink}/>` : `<circle cx="90" cy="126" r="34" fill="#fff" stroke="#0b6470" stroke-width="6"/><path d="M90 126V${t ? 104 : 106}M90 126l${t ? "-8-18" : "18 10"}" ${ink}/>`}${t === 1 ? `<path d="M476 150q14-16 0-30M500 156q24-26 0-54M524 164q34-36 0-78" stroke="${red}" stroke-width="7" fill="none" stroke-linecap="round"/>` : ""}`; },
    (t) => t === 2 ? `<path d="M0 384h620" ${ink}/><path d="M150 300h320q-10 74-90 80H240q-80-6-90-80z" fill="${red}" stroke="#0b6470" stroke-width="6"/><path d="M160 300q30-70 90-50 40-60 100-10 70-30 110 60z" fill="#fff" stroke="#0b6470" stroke-width="6"/><path d="M240 210q-20-24 0-48t0-48M310 194q-20-24 0-48t0-48M380 210q-20-24 0-48t0-48" ${ink}/><path d="M500 372L590 200M520 376L608 210" ${ink}/>` : `<path d="M0 384h620M150 384v-30h320v30" ${ink}/><path d="M170 216h280v106q0 24-24 24H194q-24 0-24-24z" fill="#fff" stroke="#0b6470" stroke-width="6"/><path d="M170 250h-40M450 250h40" ${ink}/>${t ? `<path d="M156 200l298-24M300 184l-3-22h26l3 20" ${ink}/><path d="M210 160q-20-24 0-48t0-48M400 144q-20-24 0-48t0-48" ${ink}/><path d="M150 196l10 14 290-22" stroke="${red}" stroke-width="7" fill="none"/><path d="M220 366q10-26 20 0M300 366q10-30 20 0M380 366q10-26 20 0" stroke="${red}" stroke-width="8" fill="none" stroke-linecap="round"/>` : `<path d="M160 208h300M296 206v-20h28v20" ${ink}/><path d="M40 380q-10-60 20-70t30 70zM60 310l6-22M510 382l60-22-10-24-66 22z" fill="#fff" stroke="#0b6470" stroke-width="6" stroke-linejoin="round"/>`}`,
    (t) => `<path d="M0 384h620M90 384V280h440v104" ${ink}/><path d="M60 280h500" stroke="#0b6470" stroke-width="12" stroke-linecap="round"/><circle cx="520" cy="110" r="58" fill="#fff" stroke="#0b6470" stroke-width="6"/><path d="M520 110V72M520 110l${t === 0 ? "26 20" : t === 1 ? "-14-30" : "0 34"}" ${ink}/><g transform="translate(260 280)"><circle cy="-128" r="42" fill="#fff" stroke="#0b6470" stroke-width="6"/><path d="M-42-134q0-44 42-44t42 44q-30-26-84 0z" fill="#0b6470"/><path d="M-15-126h.1M15-126h.1" stroke="#0b6470" stroke-width="10" stroke-linecap="round"/><path d="${t === 1 ? "M-10-106q10-10 20 0" : "M-14-110q14 16 28 0"}" ${ink}/><path d="M0-86v82${t === 2 ? "M0-70l-70-50M0-70l70-50" : "M0-66l-50 48M0-66l50 48"}" ${ink}/>${t === 1 ? `<path d="M52-150q14 18 0 26-14-8 0-26z" fill="#8fd0da" stroke="#0b6470" stroke-width="4"/>` : ""}</g>${t === 0 ? `<path d="M360 272v-64h70v64zM374 226h42M374 244h42" ${ink}/>` : t === 1 ? `<path d="M350 272v-30h90v30zM356 242v-28h84v28zM350 214v-28h86v28z" fill="#fff" stroke="#0b6470" stroke-width="6"/>` : `<path d="M360 272l12-84h76l-12 84z" fill="#fff" stroke="#0b6470" stroke-width="6"/><path d="M384 226l14 18 30-40" stroke="${red}" stroke-width="9" fill="none" stroke-linecap="round"/>`}`,
  ];
  U.doodle = (e, t) => `<svg class="dd" viewBox="0 -30 620 430" aria-hidden="true">${D[e](t)}</svg>`;
})();
