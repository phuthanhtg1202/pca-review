/* HSK 3 Lesson 6, 高铁上还可以点外卖. All content of the review page and the presentation. Source: 新HSK教程 3, pages 47–56. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk3-lesson6-fast-train", course: "HSK 3", lesson: "Bài 6",
      title: "高铁上还可以点外卖", titlePy: "gāo tiě shàng hái kě yǐ diǎn wài mài", titleVi: "Trên tàu cao tốc còn gọi được đồ ăn",
      hero: "越来越快！", line: "Ngồi cạnh cửa sổ tàu cao tốc. Tăng hay giảm từng thứ rồi nghe xem nó đang thay đổi thế nào.",
      about: "该……了, 如果……就……, 越来越. Trang là toa tàu cao tốc: tăng giảm tốc độ, số khách, thời tiết để nói 越来越. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#c2185b", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a window seat on a high-speed train", navigation: "a row of seats with white headrest covers", signature: "turn speed, passengers and weather up or down; each change is said with 越来越", fonts: ["Kanit","LXGW WenKai GB","Andika"], palette: ["#c2185b","#26323d","#7fd3e8","#eef3f5","#ffc23d"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "铁": "tiě", "安": "ān", "必": "bì", "课文": "kè wén", "心": "xīn", "你们": "nǐ men", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "马": "mǎ", "我": "wǒ", "放": "fàng", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "气": "qì", "再": "zài", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "请": "qǐng", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "一个": "yí gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "书": "shū", "五": "wǔ", "八": "bā", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "会": "huì", "新": "xīn", "去": "qù", "些": "xiē", "手机": "shǒu jī", "哪儿": "nǎ r", "东西": "dōng xi", "非常": "fēi cháng", "怎么": "zěn me", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "电": "diàn", "学校": "xué xiào", "前": "qián", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "那": "nà", "玩": "wán", "这儿": "zhè r", "那儿": "nà r", "售货员": "shòu huò yuán", "钱": "qián", "这些": "zhè xiē", "少": "shǎo", "怎么样": "zěn me yàng", "分": "fēn", "不太": "bú tài", "果": "guǒ", "中": "zhōng", "我们": "wǒ men", "他": "tā", "还": "hái", "忙": "máng", "和": "hé", "星期": "xīng qī", "饭": "fàn", "电话": "diàn huà", "他们": "tā men", "坐": "zuò", "上课": "shàng kè", "里": "li", "后": "hòu", "上": "shàng", "到": "dào", "吃饭": "chī fàn", "时候": "shí hou", "什么时候": "shén me shí hou", "车": "chē", "起床": "qǐ chuáng", "睡": "shuì", "哪里": "nǎ lǐ", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "不去": "bú qù", "打电话": "dǎ diàn huà", "学生们": "xué shēng men", "觉": "jiào", "床": "chuáng", "开": "kāi", "高": "gāo", "休息": "xiū xi", "日": "rì", "班": "bān", "半": "bàn", "下": "xià", "外": "wài", "漂亮": "piào liang", "天气": "tiān qì", "下雨": "xià yǔ", "雨": "yǔ", "了": "le", "觉得": "jué de", "冷": "lěng", "来": "lái", "一点儿": "yì diǎn r", "回": "huí", "回家": "huí jiā", "热": "rè", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "打": "dǎ", "家月": "Jiā yuè", "四": "sì", "月": "yuè", "问题": "wèn tí", "没问题": "méi wèn tí", "卖": "mài", "服务员": "fú wù yuán", "给": "gěi", "二十": "èr shí", "中国": "Zhōng guó", "国": "guó", "明天": "míng tiān", "都": "dōu", "话": "huà", "听": "tīng", "字": "zì", "汉字": "Hàn zì", "早": "zǎo", "晚": "wǎn", "下班": "xià bān", "很多": "hěn duō", "同学们": "tóng xué men", "北京": "Běi jīng", "小时": "xiǎo shí", "时间": "shí jiān", "住": "zhù", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "护照": "hù zhào", "口": "kǒu", "现在": "xiàn zài", "分钟": "fēn zhōng", "家里": "jiā li", "钟": "zhōng", "只": "zhī", "猫": "māo", "小猫": "xiǎo māo", "游": "yóu", "间": "jiān", "帮": "bāng", "就": "jiù", "次": "cì", "帮忙": "bāng máng", "已经": "yǐ jīng", "有时": "yǒu shí", "过": "guò", "教": "jiào", "啊": "a", "走": "zǒu", "起": "qǐ", "样": "yàng", "拿": "ná", "面": "miàn", "快": "kuài", "刘爷爷": "Liú yé ye", "爸": "bà", "生日": "shēng rì", "地": "de", "得": "de", "路": "lù", "门": "mén", "错": "cuò", "题": "tí", "就要": "jiù yào", "这次": "zhè cì", "还没": "hái méi", "开始": "kāi shǐ", "别": "bié", "休": "xiū", "息": "xi", "条": "tiáo", "跟": "gēn", "服": "fú", "从": "cóng", "上海": "Shàng hǎi", "路上": "lù shang", "慢": "màn", "慢一点儿": "màn yì diǎn r", "进": "jìn", "舒服": "shū fu", "几天": "jǐ tiān", "儿": "ér", "出": "chū", "红": "hóng", "绿": "lǜ", "乐": "lè", "地铁": "dì tiě", "站": "zhàn", "吃的": "chī de", "看书": "kàn shū", "累": "lèi", "漂": "piào", "可能": "kě néng", "小李": "Xiǎo Lǐ", "黑": "hēi", "包": "bāo", "过来": "guò lái", "票": "piào", "为什么": "wèi shén me", "忘": "wàng", "出门": "chū mén", "这条": "zhè tiáo", "星期五": "xīng qī wǔ", "见了": "jiàn le", "的时候": "de shí hou", "快点儿": "kuài diǎn r", "发": "fā", "还可以": "hái kě yǐ", "买票": "mǎi piào", "半个": "bàn gè", "半个多小时": "bàn gè duō xiǎo shí", "照": "zhào", "行李箱": "xíng li xiāng", "行李": "xíng li", "应该": "yīng gāi", "带": "dài", "方": "fāng", "又": "yòu", "饿": "è", "服务": "fú wù", "员": "yuán", "马上": "mǎ shàng", "用": "yòng", "选": "xuǎn", "外卖": "wài mài", "方便": "fāng biàn", "卡": "kǎ", "箱": "xiāng", "一层": "yì céng", "还有": "hái yǒu", "咱们": "zán men", "层": "céng", "灯": "dēng", "信用卡": "xìn yòng kǎ", "听说": "tīng shuō", "需要": "xū yào", "忘带": "wàng dài", "天已经黑了": "tiān yǐ jīng hēi le", "海": "hǎi", "一定": "yí dìng", "一样": "yí yàng", "终于": "zhōng yú", "音乐": "yīn yuè",
      "该": "gāi", "高铁票": "gāo tiě piào", "高铁站": "gāo tiě zhàn", "没坐过": "méi zuò guo", "坐过": "zuò guo", "行": "xíng", "早就": "zǎo jiù", "听说过": "tīng shuō guo", "坐上": "zuò shàng", "过了": "guò le", "前面": "qián mian", "看见": "kàn jiàn", "这条路": "zhè tiáo lù", "小心点儿": "xiǎo xīn diǎn r", "一个小时": "yí gè xiǎo shí", "不会": "bú huì", "发现": "fā xiàn", "走过": "zǒu guo", "一次": "yí cì", "再也不": "zài yě bù", "走错": "zǒu cuò", "没走错": "méi zǒu cuò", "一急": "yì jí", "没电": "méi diàn", "越来越": "yuè lái yuè", "常用的": "cháng yòng de", "拿好": "ná hǎo", "不用": "bú yòng", "进站": "jìn zhàn", "检票口": "jiǎn piào kǒu", "二层": "èr céng", "一会儿": "yí huì r", "上去": "shàng qu", "一下": "yí xià", "北京南站": "Běi jīng Nán zhàn", "坐累": "zuò lèi", "没听错": "méi tīng cuò", "选择好": "xuǎn zé hǎo", "拿过来": "ná guo lai", "爸妈": "bà mā", "一起": "yì qǐ", "只需要": "zhǐ xū yào", "车站": "chē zhàn", "到站": "dào zhàn", "下车": "xià chē", "旅游": "lǚ yóu", "不来": "bù lái", "不走": "bù zǒu", "睡觉": "shuì jiào", "不行": "bù xíng", "四点半": "sì diǎn bàn", "过生日": "guò shēng rì", "说要来": "shuō yào lái", "打算": "dǎ suàn", "高铁": "gāo tiě", "路口": "lù kǒu", "小心": "xiǎo xīn", "迟到": "chí dào", "红绿灯": "hóng lǜ dēng", "后来": "hòu lái", "急": "jí", "如果": "rú guǒ", "以前": "yǐ qián", "耳机": "ěr jī", "充电宝": "chōng diàn bǎo", "常用": "cháng yòng", "越": "yuè", "分开": "fēn kāi", "检查": "jiǎn chá", "刷": "shuā", "检票": "jiǎn piào", "电梯": "diàn tī", "放假": "fàng jià", "沙发": "shā fā", "安静": "ān jìng", "选择": "xuǎn zé", "必须": "bì xū",
    },

    cast: {
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      liuming: { zh: "刘明", vi: "Lưu Minh", image: "../_cast/assets/img/face-liuming.webp", voice: "zh-CN-YunyangNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "该买票了", tone: "gāi mǎi piào le", title: "Mua vé đi Thượng Hải", say: "咱们该买去上海的票了。", map: "该买票了", app: "Mua vé",
        place: "Trong quán cà phê, Lý Văn và Bạch Gia Nguyệt nói chuyện.", image: img("scene-1"), book: "Sách trang 48 và 49",
        dialogue: [
          ["liwen", "家月，咱们该买去上海的票了。你打算怎么去上海？", "Gia Nguyệt, đến lúc mình mua vé đi Thượng Hải rồi. Cậu định đi bằng gì?"],
          ["jiayue", "我还没坐过高铁，咱们坐高铁去，怎么样？", "Tớ chưa đi tàu cao tốc bao giờ, mình đi tàu cao tốc nhé?"],
          ["liwen", "没问题，从北京到上海的高铁很多，非常方便。", "Được chứ, tàu cao tốc từ Bắc Kinh đến Thượng Hải nhiều lắm, rất tiện."],
          ["jiayue", "行！怎么买高铁票？", "Được! Mua vé tàu cao tốc thế nào?"],
          ["liwen", "用手机App就能买。给我你的护照，我帮你买。", "Dùng ứng dụng điện thoại là mua được. Đưa tớ hộ chiếu, tớ mua giúp cho."],
          ["jiayue", "早就听说过高铁，终于可以坐上了。", "Nghe nói về tàu cao tốc từ lâu, cuối cùng cũng được đi rồi."],
          ["liwen", "高铁又快又舒服，你一定会喜欢的。", "Tàu cao tốc vừa nhanh vừa thoải mái, chắc chắn cậu sẽ thích."],
        ],
        words: [
          { zh: "该", py: "gāi", pos: "động từ năng nguyện", vi: "nên, đến lúc phải", en: "should", hv: "cai", image: img("w-gai"), ex: [["八点了，该起床了。", "Tám giờ rồi, đến lúc dậy rồi."]] },
          { zh: "打算", py: "dǎsuàn", pos: "động từ, danh từ", vi: "dự định", en: "plan; intention", hv: "đả toán", image: img("w-dasuan"), ex: [["你打算什么时候去？", "Bạn định bao giờ đi?"]] },
          { zh: "高铁", py: "gāotiě", pos: "danh từ", vi: "tàu cao tốc", en: "high-speed train", hv: "cao thiết", image: img("w-gaotie"), ex: [["坐高铁很舒服。", "Đi tàu cao tốc rất thoải mái."]] },
          { zh: "行", py: "xíng", pos: "động từ, tính từ", vi: "được, ổn", en: "be all right", hv: "hành", image: img("w-xing"), ex: [["明天去，行吗？", "Mai đi, được không?"]] },
        ],
        grammar: [
          { title: "该……了: đến lúc phải … rồi", formula: ["(ai)", "该", "làm gì", "了"], image: img("w-gai"),
            vi: "Dùng khi đã đến giờ hoặc đến lượt phải làm việc gì. Cuối câu nhớ có 了.",
            arrows: [
              { from: "八点了，要上课了。", to: "八点了，该上课了。", why: "Đến giờ vào học." },
              { from: "已经很晚了，我要睡觉了。", to: "已经很晚了，我该睡觉了。", why: "Đến lúc đi ngủ." },
              { from: "咱们该买票。", to: "咱们该买票了。", why: "Có 了 mới ra nghĩa đã đến lúc.", fix: true },
            ],
            ex: [["天已经黑了，我该回家了。", "Trời tối rồi, tôi phải về nhà thôi."]],
            build: [["咱们", "mình"], ["该", "đến lúc"], ["买去上海的票", "mua vé đi Thượng Hải"], ["了。", "rồi"]], buildVi: "Đến lúc mình mua vé đi Thượng Hải rồi.",
          },
        ],
        chain: { frame: "很晚了，该___了。", vi: "Đến lúc làm gì?", title: "Đến lúc … rồi", items: [["睡觉", "Muộn rồi, đến lúc ngủ rồi."], ["回家", "Muộn rồi, đến lúc về nhà rồi."], ["吃饭", "Muộn rồi, đến lúc ăn cơm rồi."], ["下班", "Muộn rồi, đến lúc tan làm rồi."]] },
        strokes: ["行", "铁"],
      },
      {
        id: "2", time: "课文 2", zh: "如果没走错就到了", tone: "rú guǒ méi zǒu cuò jiù dào le", title: "Đi nhầm đường", say: "如果没走错，二十分钟以前就到了。", map: "如果没走错就到了", app: "Trên đường",
        place: "Trong xe, Lưu Minh lái xe đưa Bạch Gia Nguyệt và Lý Văn ra ga tàu cao tốc.", image: img("scene-2"), book: "Sách trang 49 đến 51",
        dialogue: [
          ["liuming", "过了前面的路口就到高铁站了。", "Qua ngã tư phía trước là đến ga tàu cao tốc rồi."],
          ["jiayue", "我看见了。马上就到了，这条路车很多，您小心点儿。", "Cháu thấy rồi. Sắp đến rồi, đường này nhiều xe, chú cẩn thận nhé."],
          ["liuming", "好，你们还有一个小时，应该不会迟到的。", "Ừ, các cháu còn một tiếng nữa, chắc không trễ đâu."],
          ["jiayue", "我发现这条路车多，红绿灯也多。", "Cháu thấy đường này nhiều xe, đèn giao thông cũng nhiều."],
          ["liuming", "是啊，这条路我走过一次，后来再也不走了。", "Đúng thế, đường này chú đi một lần, về sau không đi nữa."],
          ["jiayue", "那您今天为什么走了这条路？", "Vậy sao hôm nay chú lại đi đường này ạ?"],
          ["liuming", "我一急就走错了。如果没走错，二十分钟以前就到了。", "Chú vội quá nên đi nhầm. Nếu không đi nhầm thì hai mươi phút trước đã đến rồi."],
        ],
        words: [
          { zh: "路口", py: "lùkǒu", pos: "danh từ", vi: "ngã tư, giao lộ", en: "crossing", hv: "lộ khẩu", image: img("w-lukou"), ex: [["在前面的路口下车。", "Xuống xe ở ngã tư phía trước."]] },
          { zh: "小心", py: "xiǎoxīn", pos: "động từ, tính từ", vi: "cẩn thận", en: "be careful", hv: "tiểu tâm", image: img("w-xiaoxin"), ex: [["小心，前面有车！", "Cẩn thận, phía trước có xe!"]] },
          { zh: "迟到", py: "chídào", pos: "động từ", vi: "đến muộn", en: "be late", hv: "trì đáo", image: img("w-chidao"), ex: [["快点儿，别迟到！", "Nhanh lên, đừng đến muộn!"]] },
          { zh: "红绿灯", py: "hónglǜdēng", pos: "danh từ", vi: "đèn giao thông", en: "traffic lights", hv: "hồng lục đăng", image: img("w-honglvdeng"), ex: [["看，红绿灯在那儿。", "Nhìn kìa, đèn giao thông ở kia."]] },
          { zh: "后来", py: "hòulái", pos: "danh từ", vi: "về sau, sau đó", en: "afterwards", hv: "hậu lai", image: img("w-houlai"), ex: [["后来他去了北京。", "Về sau anh ấy đến Bắc Kinh."]] },
          { zh: "急", py: "jí", pos: "tính từ, động từ", vi: "vội, sốt ruột", en: "urgent; be anxious", hv: "cấp", image: img("w-ji"), ex: [["别急，还有时间。", "Đừng vội, còn thời gian mà."]] },
          { zh: "如果", py: "rúguǒ", pos: "liên từ", vi: "nếu", en: "if", hv: "như quả", image: img("w-ruguo"), ex: [["如果下雨，我就不去了。", "Nếu mưa thì tôi không đi nữa."]] },
          { zh: "以前", py: "yǐqián", pos: "danh từ", vi: "trước đây", en: "earlier times", hv: "dĩ tiền", image: img("w-yiqian"), ex: [["我以前住在这儿。", "Trước đây tôi ở chỗ này."]] },
        ],
        grammar: [
          { title: "如果……，就……: nếu … thì …", formula: ["如果 + điều kiện", "(ai)", "就", "kết quả"], image: img("w-ruguo"),
            vi: "Chủ ngữ của vế sau phải đứng trước 就.",
            arrows: [
              { from: "你需要帮忙，给我打电话。", to: "如果你需要帮忙，就给我打电话。", why: "Nếu cần giúp thì gọi." },
              { from: "有时间，我去上海玩几天。", to: "如果有时间，我就去上海玩几天。", why: "Nếu có thời gian." },
              { from: "如果明天下雨，就我不去了。", to: "如果明天下雨，我就不去了。", why: "我 đứng trước 就.", fix: true },
            ],
            ex: [["如果太累了，就休息一会儿。", "Nếu mệt quá thì nghỉ một lát."]],
            build: [["如果", "nếu"], ["没走错，", "không đi nhầm"], ["二十分钟以前", "hai mươi phút trước"], ["就", "thì"], ["到了。", "đã đến"]], buildVi: "Nếu không đi nhầm thì hai mươi phút trước đã đến rồi.",
          },
        ],
        strokes: ["急", "心"],
      },
      {
        id: "3", time: "课文 3", zh: "人越来越多", tone: "rén yuè lái yuè duō", title: "Vào ga", say: "前面的人越来越多。", map: "人越来越多", app: "Ở ga",
        place: "Ở ga tàu cao tốc, Lý Văn và Bạch Gia Nguyệt xếp hàng kiểm tra an ninh, soát vé.", image: img("scene-3"), book: "Sách trang 51 và 52",
        dialogue: [
          ["jiayue", "李文，我的耳机没电了，你有充电宝吗？", "Lý Văn, tai nghe của tớ hết pin rồi, cậu có sạc dự phòng không?"],
          ["liwen", "有，这些常用的东西我都放在包里了，我给你拿。", "Có, mấy thứ hay dùng tớ để cả trong túi, để tớ lấy cho."],
          ["jiayue", "前面的人越来越多。", "Phía trước người càng lúc càng đông."],
          ["liwen", "对，马上就进高铁站了。咱们一起走，别分开。", "Ừ, sắp vào ga rồi. Mình đi cùng nhau, đừng tách ra."],
          ["jiayue", "好，你检查一下，高铁票都拿好了吗？", "Ừ, cậu kiểm tra lại xem, vé tàu cầm đủ chưa?"],
          ["liwen", "不用拿票，刷护照就能检票进站。", "Không cần cầm vé, quét hộ chiếu là soát vé vào ga được."],
          ["jiayue", "去哪里检票？", "Đi đâu để soát vé?"],
          ["liwen", "检票口在二层，我们一会儿坐电梯上去。", "Cửa soát vé ở tầng hai, lát nữa mình đi thang máy lên."],
        ],
        words: [
          { zh: "耳机", py: "ěrjī", pos: "danh từ", vi: "tai nghe", en: "earphone", hv: "nhĩ cơ", image: img("w-erji"), ex: [["他听音乐的时候用耳机。", "Anh ấy nghe nhạc bằng tai nghe."]] },
          { zh: "充电宝", py: "chōngdiànbǎo", pos: "danh từ", vi: "sạc dự phòng", en: "power bank", hv: "sung điện bảo", image: img("w-chongdianbao"), ex: [["我忘带充电宝了。", "Tôi quên mang sạc dự phòng rồi."]] },
          { zh: "常用", py: "chángyòng", pos: "cụm từ", vi: "hay dùng", en: "commonly used", hv: "thường dụng", image: img("w-changyong"), ex: [["这是常用的汉字。", "Đây là chữ Hán hay dùng."]] },
          { zh: "越", py: "yuè", pos: "phó từ", vi: "càng", en: "the more … the more", hv: "việt", image: img("w-yue"), ex: [["天气越来越冷了。", "Trời càng ngày càng lạnh."]] },
          { zh: "分开", py: "fēnkāi", pos: "động từ", vi: "tách ra, chia ra", en: "separate", hv: "phân khai", image: img("w-fenkai"), ex: [["大的和小的分开放。", "Cái to và cái nhỏ để riêng ra."]] },
          { zh: "检查", py: "jiǎnchá", pos: "động từ", vi: "kiểm tra", en: "check", hv: "kiểm tra", image: img("w-jiancha"), ex: [["请检查一下你的行李。", "Bạn kiểm tra lại hành lý nhé."]] },
          { zh: "刷", py: "shuā", pos: "động từ", vi: "quét, quẹt (thẻ)", en: "scan; swipe", hv: "loát", image: img("w-shua"), ex: [["可以刷卡吗？", "Quẹt thẻ được không?"]] },
          { zh: "检票", py: "jiǎnpiào", pos: "động từ", vi: "soát vé", en: "check tickets", hv: "kiểm phiếu", image: img("w-jianpiao"), ex: [["现在开始检票了。", "Bây giờ bắt đầu soát vé rồi."]] },
          { zh: "电梯", py: "diàntī", pos: "danh từ", vi: "thang máy, thang cuốn", en: "elevator; escalator", hv: "điện thê", image: img("w-dianti"), ex: [["我们坐电梯上去吧。", "Mình đi thang máy lên đi."]] },
        ],
        grammar: [
          { title: "越来越 + tính từ: càng ngày càng …", formula: ["ai / cái gì", "越来越", "tính từ / 喜欢", "(了)"], image: img("w-yue"),
            vi: "Kể một thứ thay đổi dần theo thời gian. Sau 越来越 không dùng 很, 非常.",
            arrows: [
              { from: "以前人不多，现在人很多。", to: "人越来越多。", why: "Càng lúc càng đông." },
              { from: "我以前不太喜欢，现在很喜欢。", to: "我越来越喜欢了。", why: "Đi được với 喜欢." },
              { from: "天气越来越很冷。", to: "天气越来越冷。", why: "Đã có 越来越 thì bỏ 很.", fix: true },
            ],
            ex: [["她越来越高，也越来越漂亮了。", "Em ấy càng ngày càng cao, càng ngày càng xinh."]],
            build: [["前面的人", "người phía trước"], ["越来越", "càng lúc càng"], ["多。", "đông"]], buildVi: "Phía trước người càng lúc càng đông.",
          },
        ],
        strokes: ["越", "开"],
      },
      {
        id: "4", time: "课文 4", zh: "跟坐在家里一样", tone: "gēn zuò zài jiā li yí yàng", title: "Kể chuyện chuyến đi", say: "高铁上又安静又舒服。", map: "跟坐在家里一样", app: "Gọi điện",
        place: "Ở nhà, Bạch Gia Nguyệt gọi điện kể cho Annie nghe về chuyến đi.", image: img("scene-4"), book: "Sách trang 52 đến 56", letter: "lời kể của Gia Nguyệt",
        dialogue: [
          ["jiayue", "这次放假，我去了北京，还去了上海。我是从北京南站坐高铁去的上海。", "Kỳ nghỉ này mình đi Bắc Kinh, còn đi cả Thượng Hải. Mình đi tàu cao tốc từ ga Bắc Kinh Nam đến Thượng Hải."],
          ["jiayue", "我觉得坐在高铁上跟坐在家里的沙发上一样，又安静又舒服。坐累了就站一会儿，饿了就点外卖。", "Mình thấy ngồi trên tàu cao tốc giống như ngồi trên ghế sofa ở nhà, vừa yên tĩnh vừa thoải mái. Ngồi mỏi thì đứng một lát, đói thì gọi đồ ăn."],
          ["jiayue", "对，你没听错，高铁上可以点外卖，只需要选择好车站和想吃的东西，到站时不用下车，服务员就会给你拿过来。", "Đúng, cậu không nghe nhầm đâu, trên tàu gọi đồ ăn được, chỉ cần chọn ga và món muốn ăn, đến ga không cần xuống, nhân viên sẽ mang đến cho cậu."],
          ["jiayue", "现在喜欢坐高铁的人越来越多。我爸妈来中国旅游的时候，必须带他们也坐一次高铁。", "Bây giờ người thích đi tàu cao tốc càng ngày càng nhiều. Lúc bố mẹ mình sang Trung Quốc du lịch, nhất định phải đưa bố mẹ đi một lần."],
        ],
        words: [
          { zh: "放假", py: "fàngjià", pos: "động từ", vi: "nghỉ (lễ, hè)", en: "have a vacation", hv: "phóng giả", image: img("w-fangjia"), ex: [["你们什么时候放假？", "Bao giờ các bạn được nghỉ?"]] },
          { zh: "沙发", py: "shāfā", pos: "danh từ", vi: "ghế sofa", en: "sofa", image: img("w-shafa"), ex: [["小猫在沙发上睡觉。", "Mèo con ngủ trên sofa."]] },
          { zh: "安静", py: "ānjìng", pos: "tính từ", vi: "yên tĩnh", en: "quiet", hv: "an tĩnh", image: img("w-anjing"), ex: [["请安静！", "Xin giữ yên lặng!"]] },
          { zh: "选择", py: "xuǎnzé", pos: "động từ", vi: "lựa chọn", en: "choose", hv: "tuyển trạch", image: img("w-xuanze"), ex: [["你选择哪一个？", "Bạn chọn cái nào?"]] },
          { zh: "必须", py: "bìxū", pos: "phó từ", vi: "bắt buộc phải", en: "must", hv: "tất tu", image: img("w-bixu"), ex: [["明天必须早点儿起床。", "Mai bắt buộc phải dậy sớm."]] },
        ],
        grammar: [
        ],
        fill: [
          ["我没带钱，可以___信用卡吗？", "刷", "Tôi không mang tiền, quẹt thẻ tín dụng được không?"],
          ["不用太早，星期五___买票就可以。", "以前", "Không cần sớm quá, mua vé trước thứ sáu là được."],
          ["前面的路口人很多，你开慢一点儿，别___。", "急", "Ngã tư phía trước đông người, lái chậm thôi, đừng vội."],
          ["她开始的时候说要来，___打电话说不来了。", "后来", "Lúc đầu cô ấy nói sẽ đến, sau đó gọi điện bảo không đến."],
          ["马上就要出门了，你再___一下，护照带了吧？", "检查", "Sắp ra cửa rồi, bạn kiểm tra lại, mang hộ chiếu rồi chứ?"],
        ],
        look: [
          { image: img("look-1"), zh: "现在路上的车___多，咱们可能会迟到。", a: "越来越", vi: "Bây giờ xe trên đường càng lúc càng đông, có khi mình đến muộn mất." },
          { image: img("look-2"), zh: "高铁上不___的东西，我放在行李箱里了。", a: "常用", vi: "Những thứ không hay dùng trên tàu tôi để trong va li rồi." },
          { image: img("look-3"), zh: "还有半个多小时，你___进站了。", a: "该", vi: "Còn hơn nửa tiếng, bạn nên vào ga rồi." },
          { image: img("look-4"), zh: "___饿了，就在高铁上点外卖。", a: "如果", vi: "Nếu đói thì gọi đồ ăn trên tàu." },
        ],
        pairTitle: "Bạn thích đi bằng gì?",
        pair: [["放假你打算去哪儿？", "Được nghỉ bạn định đi đâu?"], ["我打算坐高铁去北京。", "Mình định đi tàu cao tốc đến Bắc Kinh."], ["如果我有时间，就跟你一起去。", "Nếu mình có thời gian thì đi cùng bạn."], ["行！咱们该买票了。", "Được! Đến lúc mình mua vé rồi."]],
        strokes: ["安", "必"],
      },
    ],

    walk: {
      intro: "Từ lúc mua vé đến khi tới Thượng Hải. Mỗi câu đúng sáng một ô cửa toa tàu.", got: "Sáng thêm một ô cửa!",
      stops: [
        { time: "Mua vé", vi: "Nói đến lúc mua vé rồi.", a: "咱们该买票了。", o: ["咱们买票该了。","该咱们票买了。"] },
        { time: "Trong xe", vi: "Nhắc bác tài cẩn thận chút.", a: "您小心点儿。", o: ["您点儿小心。","您小心不。"] },
        { time: "Ngã tư", vi: "Nói nếu không đi nhầm thì đến rồi.", a: "如果没走错，早就到了。", o: ["如果没走错，就早到了吗。","没走错如果，早就到了。"] },
        { time: "Trước ga", vi: "Nói người càng lúc càng đông.", a: "人越来越多。", o: ["人越来越很多。","人越多来越。"] },
        { time: "Cửa soát vé", vi: "Nhắc bạn đi cùng, đừng tách ra.", a: "咱们一起走，别分开。", o: ["咱们一起走，不分开了吗？","咱们别一起走，分开。"] },
        { time: "Trên tàu", vi: "Khen tàu vừa yên tĩnh vừa thoải mái.", a: "高铁上又安静又舒服。", o: ["高铁上安静又又舒服。","高铁上越安静舒服。"] },
      ],
      all: "Đủ sáu ô cửa. Tàu đến ga rồi!", some: "Mới sáng {n} ô cửa. Đi lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Nói đến lúc phải làm gì.", "很晚了，我该回家了。"],
      ["Nói nếu … thì …", "如果下雨，我就不去了。"],
      ["Kể một thứ đang thay đổi dần.", "天气越来越冷了。"],
      ["Đi tàu: mua vé, soát vé, tìm đường.", "检票口在二层。"],
      ["Kể lại một chuyến đi.", "我是坐高铁去的上海。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Tám giờ rồi, đến lúc vào học rồi.", a: "八点了，该上课了。", o: ["八点了，上课该了。","该八点了，上课。"] },
      { id: "q2", l: 1, mode: "listen", say: "用手机App就能买。给我你的护照，我帮你买。", q: "Nghe. Cần đưa gì để mua vé?", a: "hộ chiếu", o: ["tiền","thẻ tín dụng"] },
      { id: "q3", l: 1, mode: "order", q: "Bạn định đi Thượng Hải bằng gì?", a: ["你","打算","怎么","去上海？"] },
      { id: "q4", l: 1, mode: "mc", q: "明天去，___吗？", a: "行", o: ["该","急"] },
      { id: "q5", l: 1, mode: "tone", say: "打算", q: "Nghe và chọn pinyin đúng.", a: "dǎsuàn", o: ["dàsuàn","dǎsuān"] },
      { id: "q6", l: 1, mode: "tf", q: "家月已经坐过高铁了。", a: "Sai", why: "她说：我还没坐过高铁。" },
      { id: "q7", l: 1, mode: "mc", q: "Tàu nào chạy rất nhanh?", a: "高铁", o: ["电梯","地铁"] },
      { id: "q8", l: 2, mode: "mc", q: "Nếu mai mưa thì tôi không đi nữa.", a: "如果明天下雨，我就不去了。", o: ["如果明天下雨，就我不去了。","明天如果就下雨，我不去了。"] },
      { id: "q9", l: 2, mode: "listen", say: "这条路我走过一次，后来再也不走了。", q: "Nghe. Đường này chú ấy đã đi mấy lần trước đó?", a: "một lần", o: ["hai lần","nhiều lần"] },
      { id: "q10", l: 2, mode: "order", q: "Qua ngã tư phía trước là đến.", a: ["过了","前面的路口","就","到了。"] },
      { id: "q11", l: 2, mode: "mc", q: "Ở đâu xe phải dừng khi đèn đỏ?", a: "路口", o: ["沙发","耳机"] },
      { id: "q12", l: 2, mode: "tone", say: "迟到", q: "Nghe và chọn pinyin đúng.", a: "chídào", o: ["chīdào","chídǎo"] },
      { id: "q13", l: 2, mode: "tf", q: "刘明今天走错路了。", a: "Đúng" },
      { id: "q14", l: 2, mode: "mc", q: "快点儿，别___！", a: "迟到", o: ["后来","以前"] },
      { id: "q15", l: 3, mode: "mc", q: "Phía trước người càng lúc càng đông.", a: "前面的人越来越多。", o: ["前面的人越来越很多。","前面越来人越多。"] },
      { id: "q16", l: 3, mode: "listen", say: "不用拿票，刷护照就能检票进站。", q: "Nghe. Vào ga bằng cách nào?", a: "quét hộ chiếu", o: ["đưa vé giấy","quẹt thẻ ngân hàng"] },
      { id: "q17", l: 3, mode: "order", q: "Tôi càng ngày càng thích chỗ này.", a: ["我","越来越","喜欢","这儿","了。"] },
      { id: "q18", l: 3, mode: "mc", q: "我的耳机没电了，你有___吗？", a: "充电宝", o: ["红绿灯","电梯"] },
      { id: "q19", l: 3, mode: "tone", say: "检查", q: "Nghe và chọn pinyin đúng.", a: "jiǎnchá", o: ["jiānchá","jiǎnchà"] },
      { id: "q20", l: 3, mode: "tf", q: "检票口在一层。", a: "Sai", why: "检票口在二层。" },
      { id: "q21", l: 3, mode: "mc", q: "Mình đi cùng nhau, đừng tách ra.", a: "咱们一起走，别分开。", o: ["咱们一起走，别检查。","咱们一起走，别迟到。"] },
      { id: "q22", l: 4, mode: "mc", q: "Trên tàu vừa yên tĩnh vừa thoải mái.", a: "高铁上又安静又舒服。", o: ["高铁上安静又又舒服。","高铁又上安静又舒服。"] },
      { id: "q23", l: 4, mode: "listen", say: "坐累了就站一会儿，饿了就点外卖。", q: "Nghe. Đói thì làm gì?", a: "gọi đồ ăn", o: ["đứng một lát","xuống tàu mua"] },
      { id: "q24", l: 4, mode: "order", q: "Ngồi trên tàu giống như ngồi trên sofa.", a: ["坐在高铁上","跟","坐在沙发上","一样。"] },
      { id: "q25", l: 4, mode: "mc", q: "你___带护照，不带不行。", a: "必须", o: ["安静","选择"] },
      { id: "q26", l: 4, mode: "tone", say: "安静", q: "Nghe và chọn pinyin đúng.", a: "ānjìng", o: ["ánjìng","ānjīng"] },
      { id: "q27", l: 4, mode: "tf", q: "在高铁上点外卖，不用下车。", a: "Đúng" },
      { id: "q28", l: 4, mode: "mc", q: "你们学校什么时候___？", a: "放假", o: ["分开","检票"] },
    ],

    /* what can change: name, down, up, 5 steps each */
    dials: [{ n: "高铁", vi: "Tốc độ", up: ["快", "Tàu càng lúc càng nhanh."], down: ["慢", "Tàu càng lúc càng chậm."] }, { n: "车上的人", vi: "Khách trên tàu", up: ["多", "Người trên tàu càng lúc càng đông."], down: ["少", "Người trên tàu càng lúc càng ít."] }, { n: "天气", vi: "Thời tiết", up: ["热", "Trời càng lúc càng nóng."], down: ["冷", "Trời càng lúc càng lạnh."] }],
  };
  const U = window.PCA_UNIT;
  U.grow = (i, up) => { const d = U.dials[i], x = up ? d.up : d.down; return [`${d.n}越来越${x[0]}。`, x[1]]; };
  U.extraSay = [...U.dials.flatMap((_, i) => [U.grow(i, 1)[0], U.grow(i, 0)[0]]), "该买票了！", "小心点儿！", "别分开！", "又安静又舒服！", "越来越快！", "怎么样了？"];
  const tree = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-5 0h10v44H-5z" fill="#26323d"/><path d="M-34 6L0-70 34 6z" fill="${c}"/></g>`, house = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M0 0h70v50H0z" fill="#fff"/><path d="M-8 2l43-34L78 2z" fill="${c}"/><path d="M12 14h18v18H12zM42 14h16v36H42z" fill="#26323d"/></g>`;
  const land = (g) => `<path d="M0 220q125-90 250-40t250-20 250 30 250 30v180H0z" fill="${g[0]}"/><path d="M0 290q250-50 500-10t500 10v110H0z" fill="${g[1]}"/>${tree(80, 270, 1, g[2])}${tree(150, 288, 1.300, g[2])}${house(260, 262, "#c2185b")}${tree(410, 276, 1.100, g[2])}${tree(560, 284, 1.400, g[2])}${tree(640, 270, .9, g[2])}${house(740, 268, "#ffc23d")}${tree(900, 282, 1.200, g[2])}`;
  const T = [{ s: "#c9d6e2", g: ["#e9f0f4", "#ffffff", "#8fb0b8"] }, { s: "#a9cfe0", g: ["#a9c9b4", "#cfe3d0", "#4f8f7a"] }, { s: "#7fd3e8", g: ["#5fb98a", "#8fd19a", "#23805c"] }, { s: "#8fd8ea", g: ["#7cc06a", "#b5d66b", "#2f8a4c"] }, { s: "#ffd98a", g: ["#e0b84e", "#f0cf6b", "#6f9a3c"] }];
  const HAIR = ["#26323d", "#6b3a1f", "#26323d", "#b9772f", "#26323d", "#7a7f86", "#6b3a1f", "#26323d", "#b9772f", "#26323d"], TOP = ["#ffc23d", "#2f8a8f", "#fff", "#e77b2f", "#4a66b5", "#8fd19a", "#ffc23d", "#2f8a8f", "#fff", "#e77b2f"];
  const SEAT = Array.from({ length: 10 }, (_, i) => 90 + i * 140), ORDER = [4, 6, 3, 8, 5, 2, 7, 1, 9, 0];
  /* a = [speed, people, warmth], 0..4 */
  U.cabin = (a) => { const t = T[a[2]], n = [1, 3, 5, 7, 10][a[1]]; return `<svg class="cb" viewBox="0 0 1440 460" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 0h1440v460H0z" fill="#eef3f5"/><svg x="40" y="24" width="1360" height="290" viewBox="0 90 1360 290" preserveAspectRatio="none"><path d="M0 0h1360v400H0z" fill="${t.s}"/>${a[2] > 1 ? `<circle cx="980" cy="160" r="${20 + a[2] * 12}" fill="#ffc23d"/>` : ""}<g class="ld" style="--d:${a[0]}">${land(t.g)}<g transform="translate(1000)">${land(t.g)}</g><g transform="translate(2000)">${land(t.g)}</g></g>${a[2] < 1 ? `<g fill="#fff">${Array.from({ length: 34 }, (_, i) => `<circle cx="${(i * 173) % 1360}" cy="${100 + (i * 97) % 300}" r="${4 + i % 4}"/>`).join("")}</g>` : ""}${a[0] ? `<g stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8">${Array.from({ length: a[0] * 4 }, (_, i) => `<path d="M${(i % 2 ? 60 : 780) + (i * 97) % 380} ${110 + (i * 61) % 270}h${40 + a[0] * 40}"/>`).join("")}</g>` : ""}</svg><path d="M0 0h1440v340H0zM40 64v210q0 40 40 40h600q40 0 40-40V64q0-40-40-40H80q-40 0-40 40zM750 64v210q0 40 40 40h570q40 0 40-40V64q0-40-40-40H790q-40 0-40 40z" fill="#eef3f5" fill-rule="evenodd"/>${ORDER.slice(0, n).map((i) => `<g transform="translate(${SEAT[i]} 316)"><path d="M-44 90q0-70 44-70t44 70z" fill="${TOP[i]}"/><circle cy="-14" r="33" fill="#f3c4a0"/><path d="M-36-8q-4-44 36-44t36 44q0 26-14 34h-44q-14-8-14-34z" fill="${HAIR[i]}"/></g>`).join("")}${SEAT.map((x) => `<path d="M${x - 58} 460v-80q0-34 34-34h44q34 0 34 34v80z" fill="#c2185b"/><path d="M${x - 34} 346q0-16 16-16h36q16 0 16 16v16h-68z" fill="#fff"/>`).join("")}</svg>`; };
})();
