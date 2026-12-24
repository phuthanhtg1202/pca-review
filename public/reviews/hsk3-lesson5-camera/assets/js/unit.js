/* HSK 3 Lesson 5, 这样的照片才好看. All content of the review page and the presentation. Source: 新HSK教程 3, pages 38–46. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk3-lesson5-camera", course: "HSK 3", lesson: "Bài 5",
      title: "这样的照片才好看", titlePy: "zhè yàng de zhào piàn cái hǎo kàn", titleVi: "Ảnh thế này mới đẹp",
      hero: "张张都好看！", line: "Trên núi hôm nay trời đẹp. Chọn một chỗ để ngắm, máy sẽ chụp và kể xem vừa có ai, có gì đi tới.",
      about: "好得很, 张张都好看, 树上飞来了几只鸟, 吃了早饭就去. Trang là một buổi leo núi chụp ảnh: đưa ống ngắm đến từng chỗ, tấm ảnh hiện ra cùng câu tả. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#ff6f52", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a photo walk on a hill, seen through a camera", navigation: "camera modes in a row", signature: "the viewfinder glides to a spot, a photo comes out with its sentence", fonts: ["Chakra Petch","LXGW WenKai GB","Andika"], palette: ["#4a1f7a","#2b1048","#ff6f52","#ffd23f","#f4ecfb"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "平": "píng", "邮": "yóu", "课文": "kè wén", "你们": "nǐ men", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "老": "lǎo", "师": "shī", "气": "qì", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "七": "qī", "一": "yī", "几": "jǐ", "请": "qǐng", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "孩子": "hái zi", "一个": "yí gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "本": "běn", "书": "shū", "五": "wǔ", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "菜": "cài", "新": "xīn", "去": "qù", "些": "xiē", "手机": "shǒu jī", "非常": "fēi cháng", "怎么": "zěn me", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "影": "yǐng", "房间": "fáng jiān", "学校": "xué xiào", "前": "qián", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "那个": "nà ge", "那": "nà", "边": "biān", "售货员": "shòu huò yuán", "这些": "zhè xiē", "水果": "shuǐ guǒ", "苹果": "píng guǒ", "衣服": "yī fu", "件": "jiàn", "这件": "zhè jiàn", "怎么样": "zěn me yàng", "贵": "guì", "穿": "chuān", "分": "fēn", "好看": "hǎo kàn", "电影": "diàn yǐng", "这本": "zhè běn", "这个": "zhè ge", "水": "shuǐ", "衣": "yī", "果": "guǒ", "中": "zhōng", "我们": "wǒ men", "他": "tā", "还": "hái", "忙": "máng", "和": "hé", "爸爸": "bà ba", "呢": "ne", "星期": "xīng qī", "做": "zuò", "它": "tā", "饭": "fàn", "电话": "diàn huà", "超市": "chāo shì", "他们": "tā men", "里": "li", "后": "hòu", "上": "shàng", "到": "dào", "吃饭": "chī fàn", "时候": "shí hou", "知道": "zhī dào", "不知道": "bù zhī dào", "车": "chē", "睡觉": "shuì jiào", "睡": "shuì", "昨天": "zuó tiān", "对": "duì", "要": "yào", "不要": "bú yào", "学生们": "xué shēng men", "觉": "jiào", "开": "kāi", "知": "zhī", "一飞": "Yī fēi", "高": "gāo", "下": "xià", "漂亮": "piào liang", "天气": "tiān qì", "这里": "zhè lǐ", "下雨": "xià yǔ", "雨": "yǔ", "了": "le", "觉得": "jué de", "冷": "lěng", "雪": "xuě", "来": "lái", "回": "huí", "回家": "huí jiā", "热": "rè", "看看": "kàn kan", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "打": "dǎ", "家月": "Jiā yuè", "月": "yuè", "看电影": "kàn diàn yǐng", "服务员": "fú wù yuán", "给": "gěi", "中国": "Zhōng guó", "国": "guó", "很忙": "hěn máng", "明天": "míng tiān", "看见": "kàn jiàn", "写": "xiě", "都": "dōu", "话": "huà", "听": "tīng", "汉语": "Hàn yǔ", "早": "zǎo", "晚": "wǎn", "下午": "xià wǔ", "很多": "hěn duō", "同学们": "tóng xué men", "中国菜": "Zhōng guó cài", "飞机": "fēi jī", "小时": "xiǎo shí", "星期天": "xīng qī tiān", "飞": "fēi", "时": "shí", "点儿": "diǎn r", "叫": "jiào", "完": "wán", "谁": "shéi", "一起": "yì qǐ", "现在": "xiàn zài", "分钟": "fēn zhōng", "下课": "xià kè", "钟": "zhōng", "只": "zhī", "猫": "māo", "小猫": "xiǎo māo", "房间里": "fáng jiān li", "学校里": "xué xiào li", "狗": "gǒu", "游": "yóu", "间": "jiān", "帮": "bāng", "思": "si", "就": "jiù", "次": "cì", "已经": "yǐ jīng", "意思": "yì si", "打个电话": "dǎ gè diàn huà", "是谁": "shì shéi", "过": "guò", "教": "jiào", "但": "dàn", "啊": "a", "走": "zǒu", "起": "qǐ", "样": "yàng", "拿": "ná", "面": "miàn", "礼": "lǐ", "礼物": "lǐ wù", "准备": "zhǔn bèi", "刘爷爷": "Liú yé ye", "爸": "bà", "得": "de", "比": "bǐ", "但是": "dàn shì", "门": "mén", "笑": "xiào", "准备好": "zhǔn bèi hǎo", "身": "shēn", "别": "bié", "送": "sòng", "服": "fú", "从": "cóng", "跑": "pǎo", "运动": "yùn dòng", "几个": "jǐ gè", "经常": "jīng cháng", "动": "dòng", "着": "zhe", "身体": "shēn tǐ", "舒服": "shū fu", "回去": "huí qù", "儿": "ér", "出": "chū", "每": "měi", "每天": "měi tiān", "去过": "qù guo", "等": "děng", "乐": "lè", "晴": "qíng", "阴": "yīn", "阴天": "yīn tiān", "楼": "lóu", "站": "zhàn", "多了": "duō le", "高多了": "gāo duō le", "累": "lèi", "漂": "piào", "里面": "lǐ miàn", "告诉": "gào su", "过得": "guò de", "五个多小时": "wǔ gè duō xiǎo shí", "小李": "Xiǎo Lǐ", "房": "fáng", "孩": "hái", "起来": "qǐ lái", "有意思": "yǒu yì si", "这样": "zhè yàng", "过去": "guò qù", "过来": "guò lái", "票": "piào", "张": "zhāng", "鸟": "niǎo", "走过": "zǒu guo", "的时候": "de shí hou", "这个月": "zhè ge yuè", "出来": "chū lái", "发": "fā", "等一下": "děng yí xià", "子": "zi", "一雪": "Yī xuě", "应该": "yīng gāi", "带": "dài", "又": "yòu", "双": "shuāng", "尝": "cháng", "用": "yòng", "箱": "xiāng", "还有": "hái yǒu", "咱们": "zán men", "挺": "tǐng", "才": "cái", "相": "xiàng", "主意": "zhǔ yi", "晚点": "wǎn diǎn",
      "这个星期": "zhè gè xīng qī", "好得很": "hǎo de hěn", "热得很": "rè de hěn", "累得很": "lèi de hěn", "难过得很": "nán guò de hěn", "贵得很": "guì de hěn", "多得很": "duō de hěn", "忙得很": "máng de hěn", "好看得很": "hǎo kàn de hěn", "爬山": "pá shān", "照片": "zhào piàn", "运动鞋": "yùn dòng xié", "穿上": "chuān shang", "拿上": "ná shang", "吃的": "chī de", "要不要": "yào bu yào", "一雪姐": "Yī xuě jiě", "好主意": "hǎo zhǔ yi", "张张": "zhāng zhāng", "个个": "gè gè", "天天": "tiān tiān", "件件": "jiàn jiàn", "大笑": "dà xiào", "看起来": "kàn qǐ lai", "有点儿": "yǒu diǎn r", "那时候": "nà shí hou", "几张": "jǐ zhāng", "一下": "yí xià", "这边": "zhè biān", "那边": "nà biān", "没有": "méi yǒu", "站在": "zhàn zài", "中间": "zhōng jiān", "走过去": "zǒu guo qu", "走过来": "zǒu guo lai", "开过来": "kāi guo lai", "下来": "xià lai", "飞来": "fēi lái", "跑下来": "pǎo xia lai", "看着": "kàn zhe", "不用": "bú yòng", "干什么": "gàn shén me", "几只": "jǐ zhī", "它们": "tā men", "没电": "méi diàn", "看到": "kàn dào", "有没有": "yǒu méi yǒu", "音乐会": "yīn yuè huì", "门票": "mén piào", "七点多": "qī diǎn duō", "听完": "tīng wán", "尝尝": "cháng chang", "一张": "yì zhāng", "一封": "yì fēng", "两个": "liǎng gè", "后边": "hòu bian", "前面": "qián mian", "楼上": "lóu shàng", "山上": "shān shàng", "树上": "shù shàng", "小狗": "xiǎo gǒu", "一只": "yì zhī", "不好看": "bù hǎo kàn", "不感兴趣": "bù gǎn xìng qù", "早饭": "zǎo fàn", "下了课": "xià le kè", "兴趣": "xìng qù", "一直": "yì zhí", "总是": "zǒng shì", "终于": "zhōng yú", "爬": "pá", "山": "shān", "锻炼": "duàn liàn", "照": "zhào", "鞋": "xié", "大衣": "dà yī", "拍照": "pāi zhào", "感兴趣": "gǎn xìng qù", "照相": "zhào xiàng", "难看": "nán kàn", "比较": "bǐ jiào", "水平": "shuǐ píng", "太阳": "tài yáng", "树": "shù", "干": "gàn", "电": "diàn", "收到": "shōu dào", "封": "fēng", "邮件": "yóu jiàn", "难过": "nán guò", "哈哈": "hā hā", "音乐": "yīn yuè", "会": "huì", "结束": "jié shù",
    },

    cast: {
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoxiaoNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "天气好得很", tone: "tiān qì hǎo de hěn", title: "Đi leo núi thôi!", say: "现在天气好得很！", map: "天气好得很", app: "Trời nắng",
        place: "Trên phố, Bạch Gia Nguyệt và Lý Văn vừa đi dạo vừa nói chuyện.", image: img("scene-1"), book: "Sách trang 39 và 40",
        dialogue: [
          ["jiayue", "这个星期总是阴天，今天终于晴了。", "Tuần này trời cứ âm u suốt, hôm nay cuối cùng cũng nắng."],
          ["liwen", "现在天气好得很！我们去爬山怎么样？", "Bây giờ trời đẹp quá! Mình đi leo núi nhé?"],
          ["jiayue", "好啊！又能锻炼身体，又能照好看的照片。", "Được đấy! Vừa rèn luyện sức khỏe, vừa chụp được ảnh đẹp."],
          ["liwen", "那我带点儿水和吃的，咱们现在就去？", "Vậy tớ mang ít nước với đồ ăn, mình đi luôn nhé?"],
          ["jiayue", "我回去穿上运动鞋，拿上大衣。要不要叫一雪姐一起去？", "Tớ về đi giày thể thao, lấy áo khoác. Có rủ chị Nhất Tuyết đi cùng không?"],
          ["liwen", "好主意。给她打个电话吧。", "Ý hay đấy. Gọi điện cho chị ấy đi."],
        ],
        words: [
          { zh: "总是", py: "zǒngshì", pos: "phó từ", vi: "luôn, lúc nào cũng", en: "always", hv: "tổng thị", image: img("w-zongshi"), ex: [["他总是很忙。", "Anh ấy lúc nào cũng bận."]] },
          { zh: "终于", py: "zhōngyú", pos: "phó từ", vi: "cuối cùng (cũng)", en: "finally", hv: "chung vu", image: img("w-zhongyu"), ex: [["你终于来了！", "Cuối cùng bạn cũng đến!"]] },
          { zh: "爬", py: "pá", pos: "động từ", vi: "leo, trèo", en: "climb", hv: "ba", image: img("w-pa"), ex: [["小猫会爬树。", "Mèo con biết trèo cây."]] },
          { zh: "山", py: "shān", pos: "danh từ", vi: "núi", en: "mountain", hv: "sơn", image: img("w-shan"), ex: [["山上有很多树。", "Trên núi có nhiều cây."]] },
          { zh: "锻炼", py: "duànliàn", pos: "động từ", vi: "rèn luyện", en: "exercise", hv: "đoán luyện", image: img("w-duanlian"), ex: [["我每天锻炼身体。", "Ngày nào tôi cũng tập thể dục."]] },
          { zh: "照", py: "zhào", pos: "động từ", vi: "chụp (ảnh)", en: "take a picture", hv: "chiếu", image: img("w-zhao"), ex: [["请给我们照一张照片。", "Chụp giúp chúng tôi một tấm ảnh."]] },
          { zh: "鞋", py: "xié", pos: "danh từ", vi: "giày", en: "shoe", hv: "hài", image: img("w-xie"), ex: [["这双鞋很舒服。", "Đôi giày này rất êm chân."]] },
          { zh: "大衣", py: "dàyī", pos: "danh từ", vi: "áo khoác dài", en: "overcoat", hv: "đại y", image: img("w-dayi"), ex: [["今天冷，穿上大衣吧。", "Hôm nay lạnh, mặc áo khoác vào đi."]] },
        ],
        grammar: [
          { title: "tính từ + 得很: … lắm, quá trời", formula: ["ai / cái gì", "tính từ", "得很"], image: img("w-shan"),
            vi: "Nói miệng để nhấn mạnh mức độ. 好得很 mạnh hơn 很好.",
            arrows: [
              { from: "现在天气很好。", to: "现在天气好得很。", why: "Trời đẹp lắm luôn." },
              { from: "房间里面很热。", to: "房间里面热得很。", why: "Nóng lắm." },
              { from: "爬山很累得很。", to: "爬山累得很。", why: "Có 得很 thì bỏ 很 phía trước.", fix: true },
            ],
            ex: [["他这个月忙得很。", "Tháng này anh ấy bận lắm."]],
            build: [["超市里的水果", "trái cây trong siêu thị"], ["多", "nhiều"], ["得很。", "lắm"]], buildVi: "Trái cây trong siêu thị nhiều lắm.",
          },
        ],
        chain: { frame: "今天___得很。", vi: "Đổi tính từ.", title: "Hôm nay thế nào?", items: [["热", "Hôm nay nóng lắm."], ["冷", "Hôm nay lạnh lắm."], ["忙", "Hôm nay bận lắm."], ["累", "Hôm nay mệt lắm."]] },
        strokes: ["山", "鞋"],
      },
      {
        id: "2", time: "课文 2", zh: "张张都好看", tone: "zhāng zhāng dōu hǎo kàn", title: "Xem ảnh trên xe", say: "这些照片张张都非常好看。", map: "张张都好看", app: "Trên taxi",
        place: "Trong taxi, Vương Nhất Tuyết và Bạch Gia Nguyệt nói chuyện.", image: img("scene-2"), book: "Sách trang 40 đến 42",
        dialogue: [
          ["jiayue", "这些照片是谁给您照的？张张都非常好看。", "Mấy tấm ảnh này ai chụp cho chị vậy? Tấm nào cũng đẹp."],
          ["yixue", "一飞。她对拍照一直很感兴趣，经常给我照相。", "Nhất Phi đấy. Em ấy trước giờ rất thích chụp ảnh, hay chụp cho chị."],
          ["jiayue", "我喜欢您大笑的这张，看起来很漂亮。", "Em thích tấm chị cười to này, trông rất đẹp."],
          ["yixue", "我觉得这张有点儿难看，那时候我不知道她在给我照相。", "Chị thấy tấm này hơi xấu, lúc đó chị không biết em ấy đang chụp."],
          ["jiayue", "这样的照片才好看。我也喜欢拍照，爬山的时候我给您照几张照片吧。", "Ảnh thế này mới đẹp chứ. Em cũng thích chụp ảnh, lúc leo núi em chụp cho chị mấy tấm nhé."],
          ["yixue", "好，我可以比较一下你们两个谁的水平高。", "Được, để chị so xem hai đứa ai chụp giỏi hơn."],
        ],
        words: [
          { zh: "拍照", py: "pāizhào", pos: "động từ", vi: "chụp ảnh", en: "take a picture", hv: "phách chiếu", image: img("w-paizhao"), ex: [["这里可以拍照吗？", "Ở đây chụp ảnh được không?"]] },
          { zh: "感兴趣", py: "gǎnxìngqù", pos: "cụm từ", vi: "thấy hứng thú", en: "be interested in", hv: "cảm hứng thú", image: img("w-ganxingqu"), ex: [["我对汉语很感兴趣。", "Tôi rất hứng thú với tiếng Trung."]] },
          { zh: "照相", py: "zhàoxiàng", pos: "động từ", vi: "chụp hình", en: "take a picture", hv: "chiếu tướng", image: img("w-zhaoxiang"), ex: [["我们一起照相吧。", "Mình cùng chụp hình đi."]] },
          { zh: "难看", py: "nánkàn", pos: "tính từ", vi: "xấu, khó coi", en: "ugly", hv: "nan khán", image: img("w-nankan"), ex: [["这件衣服有点儿难看。", "Bộ này hơi xấu."]] },
          { zh: "比较", py: "bǐjiào", pos: "động từ, phó từ", vi: "so sánh; khá, tương đối", en: "compare; relatively", hv: "tỉ giảo", image: img("w-bijiao"), ex: [["我比较喜欢这双鞋。", "Tôi thích đôi giày này hơn."]] },
          { zh: "水平", py: "shuǐpíng", pos: "danh từ", vi: "trình độ", en: "level", hv: "thủy bình", image: img("w-shuiping"), ex: [["你的汉语水平很高。", "Trình độ tiếng Trung của bạn rất cao."]] },
        ],
        grammar: [
          { title: "Lượng từ lặp lại: tấm nào cũng, cái nào cũng", formula: ["张张 / 个个 / 天天", "都", "…"], image: img("w-bijiao"),
            vi: "Lặp lượng từ để nói mọi thứ trong nhóm đều vậy. Phía sau thường có 都.",
            arrows: [
              { from: "每张照片都非常好看。", to: "这些照片张张都非常好看。", why: "Tấm nào cũng đẹp." },
              { from: "每天都下雨。", to: "天天都下雨。", why: "Ngày nào cũng mưa." },
              { from: "这些苹果每个个都很大。", to: "这些苹果个个都很大。", why: "Đã lặp thì bỏ 每.", fix: true },
            ],
            ex: [["他家的孩子个个都很高。", "Con nhà họ đứa nào cũng cao."]],
            build: [["这些衣服", "mấy bộ quần áo này"], ["件件", "bộ nào"], ["都", "cũng"], ["好看。", "đẹp"]], buildVi: "Mấy bộ quần áo này bộ nào cũng đẹp.",
          },
        ],
        strokes: ["相", "平"],
      },
      {
        id: "3", time: "课文 3", zh: "树上飞来了几只鸟", tone: "shù shàng fēi lái le jǐ zhī niǎo", title: "Đứng ở đâu cho đẹp?", say: "树上飞来了几只鸟。", map: "树上飞来了几只鸟", app: "Trên núi",
        place: "Trên núi, Vương Nhất Tuyết và Bạch Gia Nguyệt vừa đi vừa nói chuyện.", image: img("scene-3"), book: "Sách trang 42 và 43",
        dialogue: [
          ["yixue", "家月，这里挺漂亮的，咱们在这里拍照吧。", "Gia Nguyệt, chỗ này khá đẹp, mình chụp ở đây đi."],
          ["jiayue", "这边没有太阳，咱们去那边吧。", "Bên này không có nắng, mình sang bên kia đi."],
          ["yixue", "好。你觉得我站在这些树中间怎么样？", "Ừ. Em thấy chị đứng giữa mấy cái cây này thế nào?"],
          ["jiayue", "挺好的。等一下，后边走过去两个人。", "Khá đẹp ạ. Đợi chút, phía sau có hai người đi qua."],
          ["yixue", "我准备好了，你照的时候告诉我。", "Chị sẵn sàng rồi, lúc nào chụp thì bảo chị."],
          ["jiayue", "你不用看着我，想干什么都可以。", "Chị không cần nhìn em đâu, muốn làm gì cũng được."],
          ["yixue", "树上飞来了几只鸟，我就看它们吧。", "Có mấy con chim bay đến trên cây, chị nhìn chúng vậy."],
          ["jiayue", "啊，手机没电了。", "Ôi, điện thoại hết pin rồi."],
        ],
        words: [
          { zh: "太阳", py: "tàiyáng", pos: "danh từ", vi: "mặt trời, nắng", en: "sun", hv: "thái dương", image: img("w-taiyang"), ex: [["太阳出来了。", "Mặt trời ra rồi."]] },
          { zh: "树", py: "shù", pos: "danh từ", vi: "cây", en: "tree", hv: "thụ", image: img("w-shu"), ex: [["学校里有很多树。", "Trong trường có nhiều cây."]] },
          { zh: "干", py: "gàn", pos: "động từ", vi: "làm", en: "do", hv: "cán", image: img("w-gan"), ex: [["你在干什么？", "Bạn đang làm gì?"]] },
          { zh: "电", py: "diàn", pos: "danh từ", vi: "điện, pin", en: "electricity", hv: "điện", image: img("w-dian"), ex: [["我的手机没电了。", "Điện thoại tôi hết pin rồi."]] },
        ],
        grammar: [
          { title: "Nơi chốn + động từ + ai, cái gì: có … xuất hiện, biến mất", formula: ["nơi chốn", "走过去 / 飞来了", "số lượng + ai, cái gì"], image: img("w-shu"),
            vi: "Kể có ai, vật gì vừa hiện ra hay đi mất: nói chỗ trước, người hoặc vật để cuối câu.",
            arrows: [
              { from: "两个人从后边走过去。", to: "后边走过去两个人。", why: "Phía sau có hai người đi qua." },
              { from: "几只鸟飞来了。", to: "树上飞来了几只鸟。", why: "Trên cây có chim bay đến." },
              { from: "前面走过来那个人。", to: "前面走过来一个人。", why: "Người, vật cuối câu là thứ mới nhắc lần đầu.", fix: true },
            ],
            ex: [["楼上下来了几个人。", "Trên lầu có mấy người đi xuống."]],
            build: [["前面", "phía trước"], ["开过来", "chạy tới"], ["很多车。", "nhiều xe"]], buildVi: "Phía trước có nhiều xe chạy tới.",
          },
        ],
        strokes: ["太", "电"],
      },
      {
        id: "4", time: "课文 4", zh: "你的拍照水平比她高", tone: "nǐ de pāi zhào shuǐ píng bǐ tā gāo", title: "Tin nhắn cảm ơn", say: "你的拍照水平比她高！", map: "你的拍照水平比她高", app: "Tin nhắn",
        place: "Trong quán cà phê, Vương Nhất Tuyết nhắn tin cho Bạch Gia Nguyệt.", image: img("scene-4"), book: "Sách trang 43 đến 46", letter: "tin nhắn",
        dialogue: [
          ["yixue", "家月，我收到了你的那封邮件，也看到了你给我照的照片，张张都很漂亮。", "Gia Nguyệt, chị nhận được email của em rồi, cũng xem ảnh em chụp cho chị rồi, tấm nào cũng đẹp."],
          ["yixue", "我已经告诉了一飞，你的拍照水平比她高，她难过得很，哈哈。", "Chị đã nói với Nhất Phi là em chụp giỏi hơn em ấy, em ấy buồn lắm, ha ha."],
          ["yixue", "不知道你对中国的音乐有没有兴趣？我送你一张明天下午音乐会的门票。", "Không biết em có hứng thú với nhạc Trung Quốc không? Chị tặng em một vé buổi hòa nhạc chiều mai."],
          ["yixue", "音乐会七点多结束，你听完了音乐会就来我家吃饭，尝尝我做的中国菜。你觉得怎么样？", "Buổi nhạc hơn bảy giờ kết thúc, nghe xong em đến nhà chị ăn cơm, nếm thử món Trung Quốc chị nấu. Em thấy sao?"],
        ],
        words: [
          { zh: "收到", py: "shōudào", pos: "động từ", vi: "nhận được", en: "receive", hv: "thu đáo", image: img("w-shoudao"), ex: [["我收到了你的礼物。", "Tôi nhận được quà của bạn rồi."]] },
          { zh: "封", py: "fēng", pos: "lượng từ", vi: "bức, lá (thư, email)", en: "(for letters)", hv: "phong", image: img("w-feng"), ex: [["我写了一封邮件。", "Tôi đã viết một email."]] },
          { zh: "邮件", py: "yóujiàn", pos: "danh từ", vi: "email, thư", en: "email", hv: "bưu kiện", image: img("w-youjian"), ex: [["我给老师发邮件。", "Tôi gửi email cho thầy."]] },
          { zh: "难过", py: "nánguò", pos: "tính từ", vi: "buồn", en: "sad", hv: "nan quá", image: img("w-nanguo"), ex: [["别难过，我帮你。", "Đừng buồn, tôi giúp bạn."]] },
          { zh: "哈哈", py: "hāhā", pos: "từ tượng thanh", vi: "ha ha", en: "haha", image: img("w-haha"), ex: [["哈哈，太有意思了！", "Ha ha, thú vị quá!"]] },
          { zh: "音乐", py: "yīnyuè", pos: "danh từ", vi: "âm nhạc", en: "music", hv: "âm nhạc", image: img("w-yinyue"), ex: [["我喜欢听音乐。", "Tôi thích nghe nhạc."]] },
          { zh: "兴趣", py: "xìngqù", pos: "danh từ", vi: "hứng thú, sở thích", en: "interest", hv: "hứng thú", image: img("w-xingqu"), ex: [["你有什么兴趣？", "Bạn có sở thích gì?"]] },
          { zh: "会", py: "huì", pos: "danh từ", vi: "buổi họp, buổi gặp mặt", en: "gathering; party", hv: "hội", image: img("w-hui"), ex: [["明天有一个音乐会。", "Mai có một buổi hòa nhạc."]] },
          { zh: "结束", py: "jiéshù", pos: "động từ", vi: "kết thúc", en: "finish", hv: "kết thúc", image: img("w-jieshu"), ex: [["电影几点结束？", "Phim mấy giờ hết?"]] },
        ],
        grammar: [
          { title: "……了……就……: làm xong … là … ngay", formula: ["việc 1 + 了", "(cái gì)", "就", "việc 2"], image: img("w-jieshu"),
            vi: "Hai việc nối liền nhau. Nếu việc thứ hai cũng xảy ra rồi thì thêm 了 ở cuối câu.",
            arrows: [
              { from: "我吃早饭，我去学校。", to: "我吃了早饭就去学校。", why: "Ăn sáng xong là đi học." },
              { from: "昨天我们下课，我们回家了。", to: "昨天我们下了课就回家了。", why: "Chuyện đã xảy ra: thêm 了 cuối câu." },
              { from: "你听完音乐会了就来我家。", to: "你听完了音乐会就来我家。", why: "了 đứng ngay sau động từ thứ nhất.", fix: true },
            ],
            ex: [["爸爸每次上了飞机就睡觉。", "Lần nào bố lên máy bay là ngủ."]],
            build: [["我", "tôi"], ["下了课", "tan học xong"], ["就", "là"], ["去吃饭。", "đi ăn"]], buildVi: "Tôi tan học xong là đi ăn.",
          },
        ],
        fill: [
          ["他的拍照___比我高多了。", "水平", "Trình độ chụp ảnh của anh ấy cao hơn tôi nhiều."],
          ["我___了一封学校的邮件。", "收到", "Tôi nhận được một email của trường."],
          ["明天又是星期天，我不知道应该___什么。", "干", "Mai lại là chủ nhật, tôi không biết nên làm gì."],
          ["他们的飞机___到了，晚点了五个多小时。", "终于", "Máy bay của họ cuối cùng cũng đến, trễ hơn năm tiếng."],
          ["我在看电影呢，还有十分钟就___了。", "结束", "Tôi đang xem phim, còn mười phút nữa là hết."],
        ],
        look: [
          { image: img("look-1"), zh: "我也对这本书很___了。", a: "感兴趣", vi: "Tôi cũng rất hứng thú với quyển sách này rồi." },
          { image: img("look-2"), zh: "这些照片___都好看得很。", a: "张张", vi: "Mấy tấm ảnh này tấm nào cũng đẹp lắm." },
          { image: img("look-3"), zh: "邮箱里收到一___新邮件。", a: "封", vi: "Trong hộp thư có một email mới." },
          { image: img("look-4"), zh: "天气好得很，他们去___山了。", a: "爬", vi: "Trời đẹp lắm, họ đi leo núi rồi." },
        ],
        pairTitle: "Bạn thích làm gì lúc rảnh?",
        pair: [["你对什么感兴趣？", "Bạn hứng thú với cái gì?"], ["我对拍照很感兴趣，你呢？", "Mình rất thích chụp ảnh, còn bạn?"], ["我喜欢爬山，累得很，但是很有意思。", "Mình thích leo núi, mệt lắm nhưng rất vui."], ["好，下了课就一起去吧！", "Được, tan học xong mình cùng đi nhé!"]],
        strokes: ["会", "乐"],
      },
    ],

    walk: {
      intro: "Từ ngày nắng đến buổi hòa nhạc. Sáu câu, chụp đủ sáu tấm ảnh.", got: "Thêm một tấm ảnh đẹp!",
      stops: [
        { time: "Trên phố", vi: "Khen trời đẹp lắm.", a: "天气好得很！", o: ["天气很好得！","天气得很好很！"] },
        { time: "Rủ bạn", vi: "Nói leo núi vừa khỏe người vừa chụp được ảnh.", a: "又能锻炼身体，又能照照片。", o: ["又能身体锻炼，又能照片照。","能又锻炼身体，照片又能。"] },
        { time: "Trong taxi", vi: "Khen tấm ảnh nào cũng đẹp.", a: "这些照片张张都好看。", o: ["这些照片每张张好看。","这些张张照片好看都。"] },
        { time: "Trên núi", vi: "Kể trên cây có mấy con chim bay đến.", a: "树上飞来了几只鸟。", o: ["几只鸟树上飞来了。","飞来了树上鸟几只。"] },
        { time: "Lúc chụp", vi: "Báo điện thoại hết pin.", a: "我的手机没电了。", o: ["我的手机不电了。","我的手机电没有了吗？"] },
        { time: "Về nhà", vi: "Hẹn nghe nhạc xong là đến nhà ăn cơm.", a: "听完了音乐会就来我家吃饭。", o: ["听完音乐会就了来我家吃饭。","就听完了音乐会来我家吃饭。"] },
      ],
      all: "Đủ sáu tấm. Tấm nào cũng đẹp!", some: "Mới chụp được {n} tấm. Đi lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Nhấn mạnh rất, lắm.", "今天天气好得很。"],
      ["Nói cái nào cũng vậy.", "这些照片张张都好看。"],
      ["Kể có ai, có gì vừa hiện ra.", "后边走过去两个人。"],
      ["Nói xong việc này là làm việc kia.", "我吃了早饭就去学校。"],
      ["Nói về sở thích.", "我对拍照很感兴趣。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Hôm nay trời đẹp lắm.", a: "今天天气好得很。", o: ["今天天气很好得很。","今天天气得很好。"] },
      { id: "q2", l: 1, mode: "listen", say: "这个星期总是阴天，今天终于晴了。", q: "Nghe. Hôm nay trời thế nào?", a: "nắng", o: ["âm u","mưa"] },
      { id: "q3", l: 1, mode: "order", q: "Leo núi vừa vui vừa rèn luyện được sức khỏe.", a: ["爬山","又","有意思","又能","锻炼身体。"] },
      { id: "q4", l: 1, mode: "mc", q: "我回去穿上运动___。", a: "鞋", o: ["山","照"] },
      { id: "q5", l: 1, mode: "tone", say: "终于", q: "Nghe và chọn pinyin đúng.", a: "zhōngyú", o: ["zhòngyú","zhōngyǔ"] },
      { id: "q6", l: 1, mode: "tf", q: "他们想叫一雪姐一起去爬山。", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "Cuối cùng bạn cũng đến!", a: "你终于来了！", o: ["你总是来了！","你比较来了！"] },
      { id: "q8", l: 2, mode: "mc", q: "Mấy quả táo này quả nào cũng to.", a: "这些苹果个个都很大。", o: ["这些苹果每个个很大。","这些苹果都个个大。"] },
      { id: "q9", l: 2, mode: "listen", say: "我喜欢您大笑的这张，看起来很漂亮。", q: "Nghe. Cô ấy thích tấm ảnh nào?", a: "tấm cười to", o: ["tấm leo núi","tấm đang ngủ"] },
      { id: "q10", l: 2, mode: "order", q: "Em ấy rất hứng thú với chụp ảnh.", a: ["她","对","拍照","很","感兴趣。"] },
      { id: "q11", l: 2, mode: "mc", q: "Trái nghĩa với 好看", a: "难看", o: ["难过","看见"] },
      { id: "q12", l: 2, mode: "tone", say: "水平", q: "Nghe và chọn pinyin đúng.", a: "shuǐpíng", o: ["shuīpíng","shuǐpìng"] },
      { id: "q13", l: 2, mode: "tf", q: "这些照片是家月照的。", a: "Sai", why: "是一飞给她照的。" },
      { id: "q14", l: 2, mode: "mc", q: "我想___一下，看看哪双鞋好。", a: "比较", o: ["感兴趣","收到"] },
      { id: "q15", l: 3, mode: "mc", q: "Phía sau có hai người đi qua.", a: "后边走过去两个人。", o: ["两个人后边走去过。","后边两个走过人去。"] },
      { id: "q16", l: 3, mode: "listen", say: "啊，手机没电了。", q: "Nghe. Có chuyện gì?", a: "điện thoại hết pin", o: ["mất điện thoại","trời mưa"] },
      { id: "q17", l: 3, mode: "order", q: "Phía trước có nhiều xe chạy tới.", a: ["前面","开过来","很多","车。"] },
      { id: "q18", l: 3, mode: "mc", q: "你在___什么？", a: "干", o: ["电","树"] },
      { id: "q19", l: 3, mode: "tone", say: "太阳", q: "Nghe và chọn pinyin đúng.", a: "tàiyáng", o: ["tāiyáng","tàiyàng"] },
      { id: "q20", l: 3, mode: "tf", q: "树上飞来了几只鸟。", a: "Đúng" },
      { id: "q21", l: 3, mode: "mc", q: "Bên này không có nắng.", a: "这边没有太阳。", o: ["这边没有树。","这边没有电。"] },
      { id: "q22", l: 4, mode: "mc", q: "Tôi tan học xong là về nhà.", a: "我下了课就回家。", o: ["我下课就了回家。","我就下了课回家。"] },
      { id: "q23", l: 4, mode: "listen", say: "音乐会七点多结束。", q: "Nghe. Buổi hòa nhạc kết thúc lúc nào?", a: "hơn bảy giờ", o: ["trước bảy giờ","mười giờ"] },
      { id: "q24", l: 4, mode: "order", q: "Tôi nhận được một email của bạn.", a: ["我","收到了","你的","一封","邮件。"] },
      { id: "q25", l: 4, mode: "mc", q: "她___得很，我们去看看她吧。", a: "难过", o: ["结束","兴趣"] },
      { id: "q26", l: 4, mode: "tone", say: "音乐", q: "Nghe và chọn pinyin đúng.", a: "yīnyuè", o: ["yínyuè","yīnyuē"] },
      { id: "q27", l: 4, mode: "tf", q: "一雪觉得一飞的拍照水平比家月高。", a: "Sai", why: "家月的水平比一飞高。" },
      { id: "q28", l: 4, mode: "mc", q: "我写了一___邮件。", a: "封", o: ["张","只"] },
    ],

    /* five places to point the camera at: name, sentence, meaning, part of the scene */
    spots: [["山上", "山上跑下来一只小狗。", "Trên núi có một chú chó chạy xuống.", 150, 66], ["后边", "后边走过去两个人。", "Phía sau có hai người đi qua.", 395, 190], ["树上", "树上飞来了几只鸟。", "Trên cây có mấy con chim bay đến.", 610, 60], ["楼上", "楼上下来了几个人。", "Trên lầu có mấy người đi xuống.", 780, 130], ["前面", "前面开过来很多车。", "Phía trước có nhiều xe chạy tới.", 560, 300]],
  };
  const U = window.PCA_UNIT;
  U.extraSay = [...U.spots.map((s) => s[1]), "好得很！", "张张都好看！", "等一下！", "尝尝我做的菜！", "你看到了什么？", "想干什么都可以！"];
  const man = (x, y, c, h, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-9 34h8v34h-8zM3 34h8v34H3z" fill="#2b1048"/><path d="M-14 6q0-10 14-10t15 10v32h-29z" fill="${c}"/><circle cy="-16" r="11" fill="#f3bd98"/><path d="M-12-16q0-14 13-14 12 0 11 13-8-6-24 1z" fill="${h}"/></g>`;
  const car = (x, y, c, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-52 0h14l14-22h42l18 22h16q6 0 6 8v16h-110z" fill="${c}"/><path d="M-26 0l9-15h13V0zM2 0v-15h13l12 15z" fill="#f4ecfb"/><circle cx="-28" cy="24" r="11" fill="#2b1048"/><circle cx="32" cy="24" r="11" fill="#2b1048"/><circle cx="-28" cy="24" r="4" fill="#fff"/><circle cx="32" cy="24" r="4" fill="#fff"/></g>`;
  const bird = (x, y, k = 1, c = "#2b1048") => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-22-4l12-3q12-8 22 0 6 8-4 14-14 6-22-4z" fill="${c}"/><path d="M12-2l10 3-10 3z" fill="#ffd23f"/><path d="M-6-4q-4-18-18-20 2 16 10 22z" fill="#7a45b5"/><circle cx="6" cy="-2" r="2" fill="#fff"/></g>`;
  /* the hill, 1000 x 480 */
  const world = `<path d="M0 0h1000v480H0z" fill="#ff8b6b"/><circle cx="470" cy="120" r="62" fill="#ffd23f"/><path d="M-20 330L170 70q22-26 46 0l210 260z" fill="#7a45b5"/><path d="M260 330l130-150q16-16 32 0l150 150z" fill="#935fce"/><path d="M170 70q22-26 46 0l34 42-32 12-22-14-24 20-28-14z" fill="#f4ecfb"/><path d="M0 318q300-50 1000 0v162H0z" fill="#4a1f7a"/><path d="M0 344q500-52 1000-4v34Q480 330 0 384z" fill="#c9a5ec"/><path d="M0 408h1000v72H0z" fill="#2b1048"/><path d="M20 440h70v7H20zM170 440h70v7h-70zM320 440h70v7h-70zM470 440h70v7h-70zM620 440h70v7h-70zM770 440h70v7h-70zM920 440h70v7h-70z" fill="#ffd23f"/><path d="M700 200h22v150h-22z" fill="#2b1048"/><circle cx="712" cy="150" r="72" fill="#ffd23f"/><circle cx="660" cy="188" r="46" fill="#ffc21a"/><circle cx="762" cy="190" r="48" fill="#ffc21a"/><path d="M822 96h178v262H822z" fill="#f4ecfb"/><path d="M836 116h44v40h-44zM940 116h44v40h-44zM836 178h36v40h-36z" fill="#7a45b5"/><path d="M886 122h42v66h-42z" fill="#2b1048"/><path d="M800 358v-28h26v-28h26v-28h26v-28h26v-28h26v-30h70v170z" fill="#ff6f52"/><path d="M892 188h108v8H892z" fill="#2b1048"/><g transform="translate(236 176)"><path d="M-26 10l-14 16M-14 14l-8 20M14 12l16 14M20 6l20 10" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M-30-6q26-14 50-6l16-14 18 8 8 12-14 6-12 8q-34 14-60 0-10-6-6-14z" fill="#fff"/><path d="M36-24l-2 18 10-6z" fill="#ff6f52"/><circle cx="48" cy="-14" r="2.600" fill="#2b1048"/></g>${man(470, 278, "#ff6f52", "#2b1048", 1.050)}${man(512, 280, "#ffd23f", "#6b2a12", 1)}${bird(670, 112, 1.100)}${bird(724, 88)}${bird(744, 148, 1.200)}${bird(640, 54, .9)}${man(944, 128, "#4a1f7a", "#2b1048", .82)}${man(884, 176, "#ffd23f", "#2b1048", .82)}${man(836, 232, "#7a45b5", "#6b2a12", .82)}${car(610, 424, "#ff6f52", 1.100)}${car(750, 424, "#ffd23f", 1.100)}${car(470, 424, "#f4ecfb")}${car(880, 424, "#935fce")}`;
  U.hill = (i) => `<svg class="hill" viewBox="0 40 1000 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${world}${i === undefined ? "" : `<g class="vf" style="transform:translate(${U.spots[i][3]}px,${U.spots[i][4]}px)"><path d="M0 44V0h44M176 0h44v44M220 121v44h-44M44 165H0v-44" fill="none" stroke="#fff" stroke-width="9"/><circle cx="110" cy="82" r="5" fill="#fff"/></g>`}</svg>`;
  U.shot = (i) => `<svg class="ph" viewBox="${U.spots[i][3]} ${U.spots[i][4]} 220 165" aria-hidden="true">${world}</svg>`;
})();
