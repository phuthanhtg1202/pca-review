/* HSK 2 Lesson 15, 我想再去一次中国. All content of the review page and the presentation. Source: 新HSK教程 2, pages 130–138. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk2-lesson15-suitcase", course: "HSK 2", lesson: "Bài 15",
      title: "我想再去一次中国", titlePy: "wǒ xiǎng zài qù yí cì Zhōng guó", titleVi: "Tôi muốn đi Trung Quốc thêm một lần",
      hero: "再去一次！", heroPy: "zài qù yí cì", line: "Bạn đã đi những đâu, mấy lần? Chạm vào từng thành phố để dán nhãn lên vali.",
      about: "去过一次, 再吃一次烤鸭, 有一年没回国. Trang là chiếc vali lớn: chạm vào thành phố để dán thêm nhãn và nghe câu 我去过……次. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#8ee3c8", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a big suitcase covered with city stickers", navigation: "a strip of tickets with punched edges", signature: "tap a city; each tap sticks one more label and says how many times", fonts: ["Signika", "LXGW WenKai GB", "Andika"], palette: ["#3f3650", "#2a2338", "#8ee3c8", "#ffd84d", "#eefaf5"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "像": "xiàng", "课文": "kè wén", "你好": "nǐ hǎo", "学生": "xué shēng", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "同": "tóng", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "七": "qī", "一": "yī", "几": "jǐ", "请": "qǐng", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "多少": "duō shao", "一个": "yí gè", "复习": "fù xí", "刘明": "Liú Míng", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "三": "sān", "五": "wǔ", "六": "liù", "八": "bā", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "新": "xīn", "真": "zhēn", "去": "qù", "东西": "dōng xi", "怎么": "zěn me", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "电": "diàn", "影": "yǐng", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "小雪": "Xiǎo xuě", "那个": "nà ge", "那": "nà", "玩": "wán", "那儿": "nà r", "售货员": "shòu huò yuán", "钱": "qián", "块": "kuài", "少": "shǎo", "贵": "guì", "女": "nǚ", "电影": "diàn yǐng", "这个": "zhè ge", "多少钱": "duō shao qián", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "中文": "Zhōng wén", "他": "tā", "还": "hái", "和": "hé", "几岁": "jǐ suì", "呢": "ne", "岁": "suì", "星期": "xīng qī", "做": "zuò", "电话": "diàn huà", "他们": "tā men", "里": "li", "上": "shàng", "到": "dào", "医生": "yī shēng", "友": "yǒu", "朋": "péng", "时候": "shí hou", "什么时候": "shén me shí hou", "找": "zhǎo", "医": "yī", "对": "duì", "说": "shuō", "要": "yào", "有没有": "yǒu méi yǒu", "学生们": "xué shēng men", "开": "kāi", "一飞": "Yī fēi", "高": "gāo", "胡": "Hú", "杨": "Yáng", "同乐": "Tóng lè", "班": "bān", "半": "bàn", "下": "xià", "漂亮": "piào liang", "下雨": "xià yǔ", "雨": "yǔ", "了": "le", "雪": "xuě", "来": "lái", "回": "huí", "喝": "hē", "高兴": "gāo xìng", "月": "yuè", "一下": "yí xià", "服务员": "fú wù yuán", "给": "gěi", "茶": "chá", "天中": "Tiān zhōng", "陈": "Chén", "国": "guó", "明天": "míng tiān", "年": "nián", "写": "xiě", "都": "dōu", "话": "huà", "很多": "hěn duō", "请大家": "qǐng dà jiā", "同学们": "tóng xué men", "今年": "jīn nián", "飞机": "fēi jī", "接": "jiē", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "姓": "xìng", "名": "míng", "完": "wán", "千": "qiān", "现在": "xiàn zài", "事": "shì", "家里": "jiā li", "猫": "māo", "狗": "gǒu", "游": "yóu", "介": "jiè", "打": "dǎ", "就": "jiù", "让": "ràng", "介绍": "jiè shào", "过": "guò", "教": "jiào", "啊": "a", "走": "zǒu", "起": "qǐ", "样": "yàng", "试": "shì", "准备": "zhǔn bèi", "刘爷爷": "Liú yé ye", "球": "qiú", "门": "mén", "错": "cuò", "题": "tí", "考": "kǎo", "就要": "jiù yào", "送": "sòng", "爷爷": "yé ye", "服": "fú", "没去": "méi qù", "情": "qíng", "出": "chū", "每": "měi", "每天": "měi tiān", "乐": "lè", "记": "jì", "网": "wǎng", "可": "kě", "因为": "yīn wèi", "漂": "piào", "可能": "kě néng", "没错": "méi cuò", "十个": "shí gè", "票": "piào", "为什么": "wèi shén me", "忘": "wàng", "忘了": "wàng le", "长": "cháng", "两年": "liǎng nián",
      "姓名": "xìng míng", "一张": "yì zhāng", "张": "zhāng", "出国": "chū guó", "门票": "mén piào", "高中": "gāo zhōng", "出门": "chū mén", "路": "lù", "机场": "jī chǎng", "机票": "jī piào", "飞": "fēi", "好像": "hǎo xiàng", "鸟": "niǎo", "小鸟": "xiǎo niǎo", "颐和园": "Yí hé Yuán", "次": "cì", "一次": "yí cì", "两次": "liǎng cì", "三次": "sān cì", "几次": "jǐ cì", "这次": "zhè cì", "那次": "nà cì", "考试": "kǎo shì", "开始": "kāi shǐ", "大家": "dà jiā", "写上": "xiě shàng", "写好": "xiě hǎo", "以后": "yǐ hòu", "后": "hòu", "做题": "zuò tí", "做完": "zuò wán", "对了": "duì le", "考完试": "kǎo wán shì", "虽然": "suī rán", "但是": "dàn shì", "但": "dàn", "不错": "bú cuò", "经常": "jīng cháng", "旅游": "lǚ yóu", "北京": "Běi jīng", "上海": "Shàng hǎi", "西安": "Xī ān", "法国": "Fǎ guó", "中国": "Zhōng guó", "北京大学": "Běi jīng Dà xué", "大学": "dà xué", "烤鸭": "kǎo yā", "奶茶": "nǎi chá", "事情": "shì qing", "网上": "wǎng shang", "买好": "mǎi hǎo", "上班": "shàng bān", "好好": "hǎo hāo", "介绍介绍": "jiè shào jiè shào", "一条": "yì tiáo", "这条": "zhè tiáo", "条": "tiáo", "多个朋友多条路": "duō gè péng you duō tiáo lù", "一年": "yì nián", "半年": "bàn nián", "半年多": "bàn nián duō", "一个月": "yí gè yuè", "一个星期": "yí gè xīng qī", "每个星期": "měi gè xīng qī", "不到": "bú dào", "回国": "huí guó", "回去": "huí qù", "回过": "huí guo", "怎么忘了": "zěn me wàng le", "便宜": "pián yi", "有点儿": "yǒu diǎn r", "想到": "xiǎng dào", "想家": "xiǎng jiā", "过年": "guò nián", "回家": "huí jiā", "家月": "Jiā yuè", "星期五": "xīng qī wǔ", "六月": "liù yuè", "飞到": "fēi dào", "飞回": "fēi huí", "一起": "yì qǐ", "去过": "qù guo", "没去过": "méi qù guo", "来过": "lái guo", "吃过": "chī guo", "喝过": "hē guo", "看过": "kàn guo", "找过": "zhǎo guo", "见了": "jiàn le", "走过": "zǒu guo", "杨同乐": "Yáng Tóng lè", "这么": "zhè me", "十块钱": "shí kuài qián", "多漂亮": "duō piào liang", "看看": "kàn kan", "怎么走": "zěn me zǒu", "五十个": "wǔ shí gè", "八千块钱": "bā qiān kuài qián", "十岁": "shí suì", "踢": "tī", "踢球": "tī qiú", "这儿": "zhè r", "哪儿": "nǎ r", "怎么样": "zěn me yàng", "打电话": "dǎ diàn huà", "记得": "jì de", "你们": "nǐ men", "大学生": "dà xué shēng", "女儿": "nǚ ér", "儿子": "ér zi", "儿": "ér", "可以": "kě yǐ", "吃得": "chī de", "玩得": "wán de", "这里": "zhè lǐ", "还是": "hái shi", "的时候": "de shí hou", "再": "zài", "得": "de", "没有": "méi yǒu", "只": "zhī", "那只": "nà zhī",
    },

    cast: {
      wang: { zh: "王一飞", vi: "cô Vương", image: "../_cast/assets/img/face-wang.webp", voice: "zh-CN-XiaoxiaoNeural" },
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      tian: { zh: "陈天中", vi: "Trần Thiên Trung", image: "../_cast/assets/img/face-tian.webp", voice: "zh-CN-YunjianNeural" },
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "很想再去一次", tone: "suī rán qù guo yí cì dàn shì hěn xiǎng zài qù yí cì", title: "Thi xong rồi!", say: "虽然去过一次，但是很想再去一次。", map: "很想再去一次", app: "Thi xong",
        place: "Trong lớp, các bạn đang làm bài thi.", image: img("scene-1"), book: "Sách trang 131 và 132",
        dialogue: [
          ["wang", "考试就要开始了，请大家写上姓名，写好后就可以做题了。", "Sắp bắt đầu thi rồi, mời các em ghi họ tên, ghi xong là làm bài được."],
          ["jiayue", "老师，我做完了。", "Cô ơi, em làm xong rồi."],
          ["tian", "老师，我也做完了。", "Cô ơi, em cũng làm xong rồi."],
          ["wang", "对了，你们考完试想做什么？", "À này, thi xong các em muốn làm gì?"],
          ["jiayue", "我很想去中国，虽然去过一次，但是很想再去一次。", "Em rất muốn đi Trung Quốc, tuy đi một lần rồi nhưng rất muốn đi thêm lần nữa."],
          ["wang", "不错，到中国后你就可以经常说中文了。", "Hay đấy, sang Trung Quốc là em được nói tiếng Trung thường xuyên rồi."],
        ],
        words: [
          { zh: "姓名", py: "xìngmíng", pos: "danh từ", vi: "họ tên", en: "full name", hv: "tính danh", image: img("w-xingming"), ex: [["请在这里写上您的姓名。", "Mời anh ghi họ tên vào đây."]] },
        ],
        grammar: [
          { title: "去过一次: đi mấy lần", formula: ["ai", "động từ + 过 / 了", "số + 次", "nơi chốn / tên người"], image: img("scene-1"),
            vi: "Số lần đứng ngay sau động từ. Với tên nơi hoặc tên người thì đặt trước hay sau số lần đều được.",
            arrows: [
              { from: "安妮去过北京。", to: "安妮去过一次北京。", why: "Thêm số lần sau 去过." },
              { from: "李文见了两次杨同乐。", to: "李文见了杨同乐两次。", why: "Tên người: hai cách đều đúng." },
              { from: "我两次去过北京。", to: "我去过两次北京。", why: "Số lần không đứng trước động từ.", fix: true },
            ],
            ex: [["我很想再去一次。", "Tôi rất muốn đi thêm một lần nữa."]],
            build: [["我想", "tôi muốn"], ["再去", "đi thêm"], ["一次", "một lần"], ["中国。", "Trung Quốc"]], buildVi: "Tôi muốn đi Trung Quốc thêm một lần." },
        ],
        chain: { frame: "我去过___上海。", vi: "Tôi đã đi Thượng Hải … lần.", title: "Đi mấy lần rồi?", items: [["一次", "Tôi đã đi Thượng Hải một lần."], ["两次", "Tôi đã đi Thượng Hải hai lần."], ["三次", "Tôi đã đi Thượng Hải ba lần."]] },
        strokes: ["次", "名"],
      },
      {
        id: "2", time: "课文 2", zh: "再吃一次烤鸭", tone: "wǒ xiǎng zài chī yí cì kǎo yā", title: "Kế hoạch đi Bắc Kinh", say: "因为我想再吃一次烤鸭。", map: "再吃一次烤鸭", app: "Kế hoạch",
        place: "Trong quán cà phê, Lý Văn và Bạch Gia Nguyệt nói chuyện.", image: img("scene-2"), book: "Sách trang 132 đến 134",
        dialogue: [
          ["jiayue", "考完试了，我现在可以出国旅游了。", "Thi xong rồi, giờ mình đi du lịch nước ngoài được rồi."],
          ["liwen", "你要去哪儿？", "Cậu định đi đâu?"],
          ["jiayue", "我要再去一次北京。", "Mình đi Bắc Kinh thêm một lần nữa."],
          ["liwen", "为什么还去北京？", "Sao lại đi Bắc Kinh nữa?"],
          ["jiayue", "因为我想再吃一次烤鸭，再喝一次奶茶，再去北京大学看一次电影……", "Vì mình muốn ăn vịt quay lần nữa, uống trà sữa lần nữa, lại đến Đại học Bắc Kinh xem phim…"],
          ["liwen", "你想做的事情很多啊！", "Cậu muốn làm nhiều việc thế!"],
          ["jiayue", "是啊，你看，我还在网上买好颐和园的门票了呢。", "Ừ, cậu xem, mình còn mua sẵn vé vào Di Hòa Viên trên mạng rồi này."],
          ["liwen", "我的高中同学就在颐和园上班，可以让他给你好好介绍介绍。", "Bạn cấp ba của mình làm ở Di Hòa Viên đấy, để cậu ấy giới thiệu kỹ cho cậu."],
          ["jiayue", "太好了！出门旅游，多个朋友多条路。", "Tuyệt quá! Đi xa, thêm một người bạn là thêm một con đường."],
        ],
        words: [
          { zh: "出国", py: "chūguó", pos: "động từ", vi: "ra nước ngoài", en: "go abroad", hv: "xuất quốc", image: img("w-chuguo"), ex: [["她没出过国。", "Cô ấy chưa từng ra nước ngoài."]] },
          { zh: "门票", py: "ménpiào", pos: "danh từ", vi: "vé vào cửa", en: "entrance ticket", hv: "môn phiếu", image: img("w-menpiao"), ex: [["门票多少钱一张？", "Vé vào cửa bao nhiêu tiền một tấm?"]] },
          { zh: "高中", py: "gāozhōng", pos: "danh từ", vi: "cấp ba", en: "high school", hv: "cao trung", image: img("w-gaozhong"), ex: [["他是我的高中同学。", "Cậu ấy là bạn học cấp ba của tôi."]] },
          { zh: "出门", py: "chūmén", pos: "động từ", vi: "ra khỏi nhà, đi xa", en: "leave home", hv: "xuất môn", image: img("w-chumen"), ex: [["我每天七点出门。", "Ngày nào tôi cũng ra khỏi nhà lúc bảy giờ."]] },
          { zh: "路", py: "lù", pos: "danh từ", vi: "con đường", en: "road; way", hv: "lộ", image: img("w-lu"), ex: [["这条路很长。", "Con đường này rất dài."]] },
        ],
        grammar: [
          { title: "吃一次烤鸭, 找他一次: vật đứng sau, 他 đứng trước", formula: ["động từ", "số + 次", "đồ vật, việc"], image: img("w-menpiao"),
            vi: "Đồ ăn, phim, đồ vật thì đứng sau số lần. Còn 我, 你, 他, 这儿, 那儿 thì đứng trước số lần.",
            arrows: [
              { from: "我想吃烤鸭。再一次。", to: "我想再吃一次烤鸭。", why: "Đồ ăn ra sau 一次." },
              { from: "我想找他。一次。", to: "我想找他一次。", why: "他 đứng trước 一次." },
              { from: "安妮来过两次这儿。", to: "安妮来过这儿两次。", why: "这儿 đứng trước 两次.", fix: true },
            ],
            ex: [["我每个星期给家里打两次电话。", "Tuần nào tôi cũng gọi điện về nhà hai lần."]],
            build: [["我想", "mình muốn"], ["再吃", "ăn thêm"], ["一次", "một lần"], ["烤鸭。", "vịt quay"]], buildVi: "Mình muốn ăn vịt quay thêm một lần." },
        ],
        strokes: ["出", "路"],
      },
      {
        id: "3", time: "课文 3", zh: "有一年没回国了", tone: "nǐ yǒu yì nián méi huí guó le ba", title: "Vé máy bay", say: "你有一年没回国了吧？", map: "有一年没回国了", app: "Vé máy bay",
        place: "Trong quán cà phê, Lý Văn và Bạch Gia Nguyệt nói chuyện tiếp.", image: img("scene-3"), book: "Sách trang 134 đến 136",
        dialogue: [
          ["jiayue", "李文，你有一年没回国了吧？", "Lý Văn, cậu phải một năm rồi chưa về nước nhỉ?"],
          ["liwen", "不到一年。我六月的时候回去了一次。", "Chưa đến một năm. Hồi tháng sáu mình có về một lần."],
          ["jiayue", "我怎么忘了？还是我送你去的机场呢。", "Sao mình lại quên nhỉ? Chính mình đưa cậu ra sân bay mà."],
          ["liwen", "是啊。", "Ừ."],
          ["jiayue", "我记得你那次的机票很便宜。", "Mình nhớ vé máy bay lần đó của cậu rất rẻ."],
          ["liwen", "没错，可能因为那个时候去北京的人不多吧。", "Đúng rồi, chắc vì hồi đó ít người đi Bắc Kinh."],
          ["jiayue", "这次的机票虽然有点儿贵，但想到就要飞北京了，我还是很高兴的。", "Vé lần này tuy hơi đắt, nhưng nghĩ đến sắp bay đi Bắc Kinh là mình vẫn vui lắm."],
        ],
        words: [
          { zh: "机场", py: "jīchǎng", pos: "danh từ", vi: "sân bay", en: "airport", hv: "cơ trường", image: img("w-jichang"), ex: [["我去机场接朋友。", "Tôi ra sân bay đón bạn."]] },
          { zh: "机票", py: "jīpiào", pos: "danh từ", vi: "vé máy bay", en: "air ticket", hv: "cơ phiếu", image: img("w-jipiao"), ex: [["机票买好了吗？", "Mua vé máy bay xong chưa?"]] },
          { zh: "飞", py: "fēi", pos: "động từ", vi: "bay", en: "fly", hv: "phi", image: img("w-fei"), ex: [["我明天飞上海。", "Ngày mai tôi bay đi Thượng Hải."]] },
        ],
        grammar: [
          { title: "有一年: đã được chừng ấy", formula: ["ai / cái gì", "有", "số lượng", "(没……) 了 / 吗"], image: img("w-jipiao"),
            vi: "有 + số lượng nghĩa là đạt đến con số đó: chừng một năm, được mười tuổi, có đến tám nghìn.",
            arrows: [
              { from: "你一年没回国。", to: "你有一年没回国了吧？", why: "Đoán chừng một năm." },
              { from: "你女儿今年几岁？", to: "你女儿今年有十岁了吗？", why: "Đoán đã được mười tuổi chưa." },
              { from: "我没给家里打电话有一个月。", to: "我有一个月没给家里打电话了。", why: "Khoảng thời gian đứng trước 没.", fix: true },
            ],
            ex: [["飞北京的机票有八千块钱吗？", "Vé bay đi Bắc Kinh có đến tám nghìn tệ không?"]],
            build: [["你", "cậu"], ["有一年", "được một năm"], ["没回国", "chưa về nước"], ["了吧？", "rồi nhỉ"]], buildVi: "Cậu phải một năm rồi chưa về nước nhỉ?" },
        ],
        strokes: ["飞", "机"],
      },
      {
        id: "4", time: "课文 4", zh: "我们好像小鸟", tone: "wǒ men hǎo xiàng xiǎo niǎo", title: "Cùng bay về", say: "家月说我们好像小鸟。", map: "我们好像小鸟", app: "Nhật ký",
        place: "Trong phòng, Lý Văn viết nhật ký.", image: img("scene-4"), book: "Sách trang 136 đến 138", letter: "Đọc nhật ký. Chạm vào từng câu để nghe.",
        dialogue: [
          ["liwen", "我六月的时候回过一次北京，现在有半年多没回去了，我有点儿想家。", "Hồi tháng sáu mình có về Bắc Kinh một lần, giờ hơn nửa năm chưa về, mình hơi nhớ nhà."],
          ["liwen", "就要过年了，我要回家过年。", "Sắp Tết rồi, mình sẽ về nhà ăn Tết."],
          ["liwen", "家月这次也要去北京，我们都是星期五的飞机。", "Lần này Gia Nguyệt cũng đi Bắc Kinh, hai đứa đều bay thứ sáu."],
          ["liwen", "家月说我们好像小鸟，一起飞到北京，再一起飞回这里。", "Gia Nguyệt bảo chúng mình giống như chim nhỏ, cùng bay đến Bắc Kinh rồi lại cùng bay về đây."],
        ],
        words: [
          { zh: "好像", py: "hǎoxiàng", pos: "động từ", vi: "giống như, hình như", en: "be like; seem", image: img("w-haoxiang"), ex: [["今天好像要下雨。", "Hôm nay hình như sắp mưa."]] },
          { zh: "鸟", py: "niǎo", pos: "danh từ", vi: "con chim", en: "bird", hv: "điểu", image: img("w-niao"), ex: [["那只小鸟真漂亮！", "Con chim nhỏ kia đẹp thật!"]] },
        ],
        grammar: [],
        fill: [
          ["你看，那只小___多漂亮啊！", "鸟", "Nhìn kìa, con chim nhỏ kia đẹp biết bao!"],
          ["我记得这里的___不到十块钱，现在怎么这么贵了？", "门票", "Tôi nhớ vé vào cửa ở đây chưa đến mười tệ, sao giờ đắt thế?"],
          ["儿子就要___上大学了，你给他准备了什么东西啊？", "出国", "Con trai sắp ra nước ngoài học đại học, bạn chuẩn bị gì cho cháu?"],
          ["你买的是什么时候的___？", "机票", "Bạn mua vé máy bay lúc nào?"],
          ["请您说一下他的___，我看看有没有这个人。", "姓名", "Xin cho biết họ tên anh ấy, để tôi xem có người này không."],
        ],
        look: [
          { image: img("look-1"), zh: "她一个星期___三次法国。", a: "飞", vi: "Cô ấy một tuần bay đi Pháp ba lần." },
          { image: img("look-2"), zh: "你的___同学有五十个人吗？", a: "高中", vi: "Bạn cấp ba của bạn có đến năm mươi người không?" },
          { image: img("look-3"), zh: "我走过这条到机场的___。", a: "路", vi: "Tôi từng đi con đường ra sân bay này." },
          { image: img("look-4"), zh: "他们喜欢踢球，每个星期踢___。", a: "两次", vi: "Các bạn ấy thích đá bóng, mỗi tuần đá hai lần." },
        ],
        pairTitle: "Kể chuyến đi của mình",
        pair: [["你去过北京吗？", "Bạn đi Bắc Kinh bao giờ chưa?"], ["去过两次。我吃过烤鸭，也去过颐和园。", "Đi hai lần rồi. Mình ăn vịt quay rồi, cũng đến Di Hòa Viên rồi."], ["玩得怎么样？", "Đi chơi thế nào?"], ["玩得很高兴，我想再去一次！", "Chơi vui lắm, mình muốn đi thêm một lần nữa!"]],
        strokes: ["鸟", "像"],
      },
    ],

    walk: {
      intro: "Từ phòng thi ra đến sân bay. Sáu câu, dán đủ sáu nhãn lên vali.",
      got: "Thêm một nhãn dán!",
      stops: [
        { time: "Phòng thi", vi: "Nhắc các bạn ghi họ tên.", a: "请大家写上姓名。", o: ["请大家姓名写上了。", "大家请上写姓名。"] },
        { time: "Quán cà phê", vi: "Nói mình muốn đi Trung Quốc thêm một lần.", a: "我想再去一次中国。", o: ["我想一次再去中国。", "我再想去中国一次过。"] },
        { time: "Món ngon", vi: "Nói mình muốn ăn vịt quay lần nữa.", a: "我想再吃一次烤鸭。", o: ["我想再吃烤鸭一次过。", "我想一次再吃烤鸭。"] },
        { time: "Mua vé", vi: "Hỏi vé máy bay mua xong chưa.", a: "机票买好了吗？", o: ["机票好买了吗？", "买机票好像吗？"] },
        { time: "Nhớ nhà", vi: "Nói nửa năm rồi mình chưa về nhà.", a: "我有半年没回家了。", o: ["我没回家有半年。", "我半年有没回家了。"] },
        { time: "Sân bay", vi: "Nói chúng mình giống như chim nhỏ.", a: "我们好像小鸟。", o: ["我们小鸟好像。", "好像我们小鸟是。"] },
      ],
      all: "Vali đủ sáu nhãn. Lên đường thôi!",
      some: "Được {n} nhãn rồi. Đi lại một chuyến cho đủ sáu nhé.",
    },

    cando: [
      ["Nói đã đi đâu mấy lần.", "我去过两次北京。"],
      ["Nói muốn làm lại một lần nữa.", "我想再吃一次烤鸭。"],
      ["Nói đã bao lâu chưa làm gì.", "我有一年没回国了。"],
      ["Nói chuyện vé và sân bay.", "机票买好了吗？"],
      ["Nói giống như cái gì.", "我们好像小鸟。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Tôi đã đi Bắc Kinh hai lần.", a: "我去过两次北京。", o: ["我两次去过北京。", "我去两次过北京。"] },
      { id: "q2", l: 1, mode: "listen", say: "我很想去中国，虽然去过一次，但是很想再去一次。", q: "Nghe. Bạn ấy đã đi Trung Quốc mấy lần?", a: "một lần", o: ["hai lần", "chưa đi"] },
      { id: "q3", l: 1, mode: "order", q: "Tôi muốn đi thêm một lần nữa.", a: ["我", "想", "再去", "一次。"] },
      { id: "q4", l: 1, mode: "mc", q: "Trước khi làm bài thi, ghi gì?", a: "姓名", o: ["门票", "机场"] },
      { id: "q5", l: 1, mode: "tone", say: "姓名", q: "Nghe và chọn pinyin đúng.", a: "xìngmíng", o: ["xīngmíng", "xìngmìng"] },
      { id: "q6", l: 1, mode: "tf", q: "到中国后可以经常说中文。", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "安妮去过一___北京。", a: "次", o: ["个", "条"] },

      { id: "q8", l: 2, mode: "mc", q: "Tôi muốn tìm anh ấy một lần.", a: "我想找他一次。", o: ["我想找一次他。", "我想一次找他。"] },
      { id: "q9", l: 2, mode: "listen", say: "我的高中同学就在颐和园上班。", q: "Nghe. Ai làm ở Di Hòa Viên?", a: "bạn cấp ba", o: ["bạn đại học", "anh trai"] },
      { id: "q10", l: 2, mode: "order", q: "Mình muốn uống trà sữa thêm một lần.", a: ["我想", "再喝", "一次", "奶茶。"] },
      { id: "q11", l: 2, mode: "mc", q: "Vào công viên cần mua gì?", a: "门票", o: ["机票", "姓名"] },
      { id: "q12", l: 2, mode: "tone", say: "出门", q: "Nghe và chọn pinyin đúng.", a: "chūmén", o: ["chùmén", "chūměn"] },
      { id: "q13", l: 2, mode: "tf", q: "白家月没去过北京。", a: "Sai", why: "她要再去一次北京。" },
      { id: "q14", l: 2, mode: "mc", q: "这条___很长。", a: "路", o: ["票", "次"] },

      { id: "q15", l: 3, mode: "mc", q: "Bạn chừng một năm chưa về nước nhỉ?", a: "你有一年没回国了吧？", o: ["你没回国有一年了吧？", "你一年有没回国了吧？"] },
      { id: "q16", l: 3, mode: "listen", say: "我记得你那次的机票很便宜。", q: "Nghe. Vé lần đó thế nào?", a: "rất rẻ", o: ["hơi đắt", "hết vé"] },
      { id: "q17", l: 3, mode: "order", q: "Tôi một tháng rồi chưa gọi điện về nhà.", a: ["我", "有一个月", "没给家里", "打电话了。"] },
      { id: "q18", l: 3, mode: "mc", q: "Đi máy bay thì đến đâu?", a: "机场", o: ["高中", "颐和园"] },
      { id: "q19", l: 3, mode: "tone", say: "机场", q: "Nghe và chọn pinyin đúng.", a: "jīchǎng", o: ["jīchàng", "jíchǎng"] },
      { id: "q20", l: 3, mode: "tf", q: "李文有两年没回国了。", a: "Sai", why: "不到一年，他六月回去了一次。" },
      { id: "q21", l: 3, mode: "mc", q: "你女儿今年___十岁了吗？", a: "有", o: ["在", "飞"] },

      { id: "q22", l: 4, mode: "mc", q: "Chúng mình giống như chim nhỏ.", a: "我们好像小鸟。", o: ["我们小鸟好像。", "我们有小鸟。"] },
      { id: "q23", l: 4, mode: "listen", say: "我们都是星期五的飞机。", q: "Nghe. Họ bay hôm nào?", a: "thứ sáu", o: ["thứ bảy", "chủ nhật"] },
      { id: "q24", l: 4, mode: "order", q: "Mình sẽ về nhà ăn Tết.", a: ["我", "要", "回家", "过年。"] },
      { id: "q25", l: 4, mode: "mc", q: "Con gì biết bay?", a: "鸟", o: ["狗", "猫"] },
      { id: "q26", l: 4, mode: "tone", say: "好像", q: "Nghe và chọn pinyin đúng.", a: "hǎoxiàng", o: ["hàoxiàng", "hǎoxiāng"] },
      { id: "q27", l: 4, mode: "tf", q: "李文要回家过年。", a: "Đúng" },
      { id: "q28", l: 4, mode: "mc", q: "Hôm nay hình như sắp mưa.", a: "今天好像要下雨。", o: ["今天要下雨好像。", "今天好下雨像要。"] },
    ],

    cities: [["北京", "Bắc Kinh"], ["上海", "Thượng Hải"], ["西安", "Tây An"], ["法国", "nước Pháp"]],
    /* verb, object, object in Vietnamese with verb, goes before the count? */
    acts: [["吃过", "烤鸭", "ăn vịt quay", 0], ["喝过", "奶茶", "uống trà sữa", 0], ["看过", "中国电影", "xem phim Trung Quốc", 0], ["找过", "他", "tìm anh ấy", 1], ["来过", "这儿", "đến đây", 1]],
  };
  const U = window.PCA_UNIT, N = ["", "一次", "两次", "三次"], V = ["", "một lần", "hai lần", "ba lần"];
  U.been = (c, n) => (n ? [`我去过${N[n]}${U.cities[c][0]}。`, `Mình đã đi ${U.cities[c][1]} ${V[n]}.`] : [`我没去过${U.cities[c][0]}。`, `Mình chưa đi ${U.cities[c][1]} bao giờ.`]);
  U.act = (a, n) => { const [v, o, vi, pre] = U.acts[a]; const p = pre ? [v, o, N[n]] : [v, N[n], o]; return { parts: p, at: pre ? 2 : 1, zh: `我${p.join("")}。`, vi: `Mình đã ${vi} ${V[n]}.` }; };
  U.extraSay = [...U.cities.flatMap((_, c) => [0, 1, 2, 3].map((n) => U.been(c, n)[0])), ...U.acts.flatMap((_, a) => [1, 2, 3].map((n) => U.act(a, n).zh)), "再去一次！", "再吃一次！", "有一年了！", "好像小鸟！", "你去过几次？"];
  const K = "#2a2338";
  /* each city has its own label shape and landmark */
  U.label = (c) => `<svg class="lb" viewBox="-80 -80 160 160" aria-hidden="true">${[
    `<circle r="76" fill="#fff"/><circle r="69" fill="#ff6f59"/><path d="M-69 0A69 69 0 0 0 69 0z" fill="#ffd84d"/><path d="M-50 28h100v10H-50zM-42 16h84v12h-84z" fill="#fff"/><path d="M-26-6h52v22h-52z" fill="${K}"/><path d="M-10-2h20v18h-20z" fill="#fff"/><path d="M-40-6Q-14-12-12-24h24q2 12 26 18z" fill="#2d6fd2"/><path d="M-28-24q18-5 20-15h16q2 10 20 15z" fill="#2d6fd2"/><path d="M-18-39q14-6 18-19 4 13 18 19z" fill="#2d6fd2"/><circle cy="-60" r="5" fill="#ffd84d"/>`,
    `<path d="M0-78L68-39V39L0 78-68 39V-39z" fill="#fff"/><path d="M0-69L60-34.500V34.500L0 69-60 34.500V-34.500z" fill="#5b4bd6"/><path d="M-60 26L0 60.500 60 26v8.500L0 69-60 34.500z" fill="#8ee3c8"/><path d="M-3-62h6v24h-6z" fill="#fff"/><circle cy="-32" r="9" fill="#ff9fc2"/><path d="M-4-24h8V30h-8z" fill="#fff"/><circle cy="14" r="18" fill="#ff9fc2"/><path d="M-8 28L-22 50M8 28L22 50M0 30v22" stroke="#fff" stroke-width="6"/><path d="M-46 26V2h15v36zM46 26V-8H32v46z" fill="#ffd84d"/>`,
    `<path d="M-68-72H68V72H-68z" fill="#fff"/><path d="M-60-64H60V64H-60z" fill="#ffd84d"/><path d="M-60 40H60v24H-60z" fill="#d9572f"/><path d="M-30 14h60v28h-60zM-24-8h48v18h-48zM-18-28h36v16h-36z" fill="#a5482c"/><path d="M-40 14h80l-8-7h-64zM-33-8h66l-7-7h-52zM-26-28h52L0-50z" fill="${K}"/><path d="M-7 24h14v18H-7z" fill="#ffd84d"/><circle cx="40" cy="-44" r="11" fill="#d9572f"/>`,
    `<path d="M-72-56Q0-86 72-56V56Q0 86-72 56z" fill="#fff"/><path d="M-64-50Q0-76 64-50V50Q0 76-64 50z" fill="#ff9fc2"/><path d="M-6-58h12L10-8h-20zM-14-4h28l8 26h-44zM-26 27h52l14 34H20Q14 40 0 40t-20 21h-20z" fill="${K}"/><path d="M36-40q10-10 18 0 8 12-18 26-26-14-18-26 8-10 18 0z" transform="translate(12 6) scale(.62)" fill="#fff"/>`,
  ][c]}</svg>`;
})();
