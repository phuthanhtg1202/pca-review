/* HSK 4A Lesson 1, 我们来中国学习了. All content of the review page and the presentation. Source: 新HSK教程 4上, pages 1–11. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk4-lesson1-little-city", course: "HSK 4A", lesson: "Bài 1",
      title: "我们来中国学习了", titlePy: "wǒ men lái Zhōng guó xué xí le", titleVi: "Chúng tôi đến Trung Quốc học rồi",
      hero: "我们来中国学习了！", line: "Ngôi trường giống như một thành phố nhỏ. Bạn cần đi đâu?",
      about: "任何, 要是……就……, 随着, 一方面……另一方面……. Trang là một khuôn viên đại học nhìn từ trên cao: chạm vào một toà nhà, đèn sáng lên và câu 要是 chỉ đường. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#c4502f", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "the campus as a small city, brick blocks seen from above on a pale blue ground", navigation: "a street of roofs, one house for each part", signature: "tap a building, its windows light up and 要是 tells you when to go there", fonts: ["Red Rose","LXGW WenKai GB","Andika"], palette: ["#d6e8f0","#c4502f","#1c2a38","#ffd451","#ffffff"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "任": "rèn", "压": "yā", "程": "chéng", "专": "zhuān", "究": "jiū", "将": "jiāng", "不客气": "bú kè qi", "谢谢": "xiè xie", "课文": "kè wén", "心": "xīn", "你们": "nǐ men", "学生": "xué shēng", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "白": "Bái", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "客": "kè", "气": "qì", "再": "zài", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "请": "qǐng", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "孩子": "hái zi", "一个": "yí gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "本": "běn", "书": "shū", "三": "sān", "六": "liù", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "会": "huì", "新": "xīn", "真": "zhēn", "去": "qù", "些": "xiē", "东西": "dōng xi", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "电": "diàn", "影": "yǐng", "学校": "xué xiào", "前": "qián", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "那个": "nà ge", "那": "nà", "售货员": "shòu huò yuán", "这些": "zhè xiē", "少": "shǎo", "便宜": "pián yi", "件": "jiàn", "电影": "diàn yǐng", "这个": "zhè ge", "水": "shuǐ", "果": "guǒ", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "中文": "Zhōng wén", "他": "tā", "还": "hái", "和": "hé", "岁": "suì", "做": "zuò", "饭": "fàn", "超市": "chāo shì", "他们": "tā men", "上课": "shàng kè", "里": "li", "后": "hòu", "上": "shàng", "到": "dào", "吃饭": "chī fàn", "医生": "yī shēng", "学习": "xué xí", "读": "dú", "友": "yǒu", "朋": "péng", "正在": "zhèng zài", "找": "zhǎo", "大学": "dà xué", "大学生": "dà xué shēng", "医": "yī", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "不去": "bú qù", "学生们": "xué shēng men", "觉": "jiào", "开": "kāi", "知": "zhī", "高": "gāo", "工作": "gōng zuò", "班": "bān", "下": "xià", "外": "wài", "工": "gōng", "这里": "zhè lǐ", "下雨": "xià yǔ", "雨": "yǔ", "了": "le", "觉得": "jué de", "来": "lái", "公司": "gōng sī", "回": "huí", "热": "rè", "高兴": "gāo xìng", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "打": "dǎ", "家月": "Jiā yuè", "月": "yuè", "看电影": "kàn diàn yǐng", "问题": "wèn tí", "服务员": "fú wù yuán", "给": "gěi", "天中": "Tiān zhōng", "陈": "Chén", "中国": "Zhōng guó", "国": "guó", "明天": "míng tiān", "年": "nián", "都": "dōu", "听": "tīng", "明年": "míng nián", "晚": "wǎn", "中文课": "zhōng wén kè", "下班": "xià bān", "下午": "xià wǔ", "很多": "hěn duō", "同学们": "tóng xué men", "九": "jiǔ", "时间": "shí jiān", "住": "zhù", "出去": "chū qù", "晚上": "wǎn shang", "时": "shí", "点儿": "diǎn r", "名": "míng", "加": "jiā", "减": "jiǎn", "护照": "hù zhào", "一起": "yì qǐ", "现在": "xiàn zài", "事": "shì", "只": "zhī", "第": "dì", "第一": "dì yī", "游": "yóu", "间": "jiān", "思": "si", "就": "jiù", "让": "ràng", "已经": "yǐ jīng", "有时": "yǒu shí", "懂": "dǒng", "意思": "yì si", "过": "guò", "教": "jiào", "啊": "a", "起": "qǐ", "自己": "zì jǐ", "试": "shì", "更": "gèng", "面": "miàn", "快": "kuài", "准备": "zhǔn bèi", "刘爷爷": "Liú yé ye", "地": "de", "泳": "yǒng", "得": "de", "游泳": "yóu yǒng", "比": "bǐ", "考试": "kǎo shì", "错": "cuò", "题": "tí", "考": "kǎo", "第一名": "dì yī míng", "开始": "kāi shǐ", "身": "shēn", "教室": "jiào shì", "别": "bié", "所以": "suǒ yǐ", "跟": "gēn", "运动": "yùn dòng", "几个": "jǐ gè", "经常": "jīng cháng", "动": "dòng", "着": "zhe", "身体": "shēn tǐ", "很快": "hěn kuài", "儿": "ér", "情": "qíng", "出": "chū", "事情": "shì qing", "正": "zhèng", "楼": "lóu", "多了": "duō le", "网上": "wǎng shang", "网": "wǎng", "累": "lèi", "因为": "yīn wèi", "希望": "xī wàng", "告诉": "gào su", "小李": "Xiǎo Lǐ", "孩": "hái", "有意思": "yǒu yì si", "问问": "wèn wen", "几年": "jǐ nián", "像": "xiàng", "为什么": "wèi shén me", "张": "zhāng", "好像": "hǎo xiàng", "以后": "yǐ hòu", "十岁": "shí suì", "外国": "wài guó", "客气": "kè qi", "太多": "tài duō", "发": "fā", "还可以": "hái kě yǐ", "周": "zhōu", "照": "zhào", "子": "zi", "好找": "hǎo zhǎo", "带": "dài", "方": "fāng", "还有": "hái yǒu", "咱们": "zán men", "办": "bàn", "兴趣": "xìng qù", "先": "xiān", "平": "píng", "水平": "shuǐ píng", "越来越": "yuè lái yuè", "以前": "yǐ qián", "越": "yuè", "游戏": "yóu xì", "什": "shén", "么": "me", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "我的": "wǒ de", "你看": "nǐ kàn", "校": "xiào", "兴": "xìng", "常": "cháng", "成": "chéng", "认": "rèn", "识": "shi", "比赛": "bǐ sài", "成绩": "chéng jì", "把": "bǎ", "有时间": "yǒu shí jiān", "认真": "rèn zhēn", "作业": "zuò yè", "提高": "tí gāo", "历史": "lì shǐ", "办公室": "bàn gōng shì", "市": "shì", "用": "yòng", "今天下午": "jīn tiān xià wǔ", "下周": "xià zhōu", "才": "cái", "自": "zì", "准": "zhǔn", "很好": "hěn hǎo", "现": "xiàn", "喜": "xǐ", "欢": "huān", "司": "sī", "来说": "lái shuō", "为": "wèi", "室": "shì", "或者": "huò zhě", "只能": "zhǐ néng", "别人": "bié rén", "同事": "tóng shì", "愿意": "yuàn yì", "城市": "chéng shì", "机会": "jī huì", "生活": "shēng huó", "或": "huò", "园": "yuán", "选": "xuǎn", "关": "guān", "听说": "tīng shuō", "需要": "xū yào", "体": "tǐ", "刚才": "gāng cái", "变": "biàn", "图": "tú", "热情": "rè qíng", "欢迎": "huān yíng", "爬": "pá", "山": "shān", "开心": "kāi xīn", "参": "cān", "参加": "cān jiā", "太好了": "tài hǎo le", "有人": "yǒu rén", "爬山": "pá shān", "一点": "yì diǎn", "邻居": "lín jū", "文化": "wén huà", "然": "rán", "表": "biǎo", "打算": "dǎ suàn", "纸": "zhǐ", "安": "ān", "安静": "ān jìng", "极": "jí", "校园": "xiào yuán", "静": "jìng", "图书馆": "tú shū guǎn", "然后": "rán hòu", "报纸": "bào zhǐ", "留学生": "liú xué shēng", "解": "jiě", "经": "jīng", "方便": "fāng biàn", "环境": "huán jìng", "选择": "xuǎn zé", "根据": "gēn jù", "了解": "liǎo jiě", "如果": "rú guǒ", "是啊": "shì a", "意": "yì", "留": "liú", "活": "huó", "易": "yì", "健康": "jiàn kāng", "有关": "yǒu guān", "向": "xiàng", "留学": "liú xué", "方向": "fāng xiàng", "迟到": "chí dào", "父母": "fù mǔ", "好朋友": "hǎo péng you", "这几年": "zhè jǐ nián", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "刚": "gāng", "毕业": "bì yè", "饿": "è", "什么都有": "shén me dōu yǒu", "常用": "cháng yòng", "关心": "guān xīn", "体育": "tǐ yù", "护": "hù", "当医生": "dāng yī shēng", "油": "yóu",
      "来到": "lái dào", "语言": "yǔ yán", "九月": "jiǔ yuè", "带好": "dài hǎo", "新通知": "xīn tōng zhī", "三十岁": "sān shí suì", "买东西": "mǎi dōng xi", "更多": "gèng duō", "住在": "zhù zài", "选什么": "xuǎn shén me", "入学通知书": "rù xué tōng zhī shū", "办好": "bàn hǎo", "学生证": "xué shēng zhèng", "下周一": "xià zhōu yī", "试听": "shì tīng", "选课": "xuǎn kè", "两周": "liǎng zhōu", "好几个": "hǎo jǐ gè", "体育馆": "tǐ yù guǎn", "就像": "jiù xiàng", "小城市": "xiǎo chéng shì", "极了": "jí le", "申请到": "shēn qǐng dào", "要是": "yào shi", "不少": "bù shǎo", "没错": "méi cuò", "听说过": "tīng shuō guo", "了解过": "liǎo jiě guo", "一点儿": "yì diǎn r", "随着": "suí zhe", "一年": "yì nián", "越来越多": "yuè lái yuè duō", "上一年": "shàng yì nián", "除了": "chú le", "更快地": "gèng kuài de", "做研究": "zuò yán jiū", "想好": "xiǎng hǎo", "感兴趣": "gǎn xìng qù", "学医": "xué yī", "一名": "yì míng", "回国": "huí guó", "想要": "xiǎng yào", "对他们来说": "duì tā men lái shuō", "为了": "wèi le", "一方面": "yì fāng miàn", "另一方面": "lìng yì fāng miàn", "看懂": "kàn dǒng", "任何人": "rèn hé rén", "第一时间": "dì yī shí jiān", "当老师": "dāng lǎo shī", "当": "dāng", "三年": "sān nián", "出去吃饭": "chū qu chī fàn", "不开心": "bù kāi xīn", "变多": "biàn duō", "学好": "xué hǎo", "饿了": "è le", "不愿意": "bú yuàn yì", "一座": "yí zuò", "这座": "zhè zuò", "不能": "bù néng", "天气": "tiān qì", "热了": "rè le", "发展": "fā zhǎn", "知识": "zhī shi", "专业书": "zhuān yè shū", "上下班": "shàng xià bān", "考研究生": "kǎo yán jiū shēng", "国际公司": "guó jì gōng sī", "几点": "jǐ diǎn", "任何": "rèn hé", "签证": "qiān zhèng", "通知": "tōng zhī", "材料": "cái liào", "入学": "rù xué", "证件": "zhèng jiàn", "证": "zhèng", "申请": "shēn qǐng", "奖学金": "jiǎng xué jīn", "压力": "yā lì", "食堂": "shí táng", "座": "zuò", "表现": "biǎo xiàn", "获得": "huò dé", "减轻": "jiǎn qīng", "经济": "jīng jì", "加油": "jiā yóu", "专业": "zhuān yè", "活动": "huó dòng", "适应": "shì yìng", "课程": "kè chéng", "本科": "běn kē", "硕士": "shuò shì", "研究生": "yán jiū shēng", "博士": "bó shì", "研究": "yán jiū", "通过": "tōng guò", "交流": "jiāo liú", "将来": "jiāng lái", "国际": "guó jì", "方面": "fāng miàn", "教育": "jiào yù", "成为": "chéng wéi", "教师": "jiào shī", "贸易": "mào yì", "另": "lìng",
    },

    cast: {
      teacher: { zh: "老师", vi: "Cô giáo", image: "../_cast/assets/img/face-teacher.webp", voice: "zh-CN-XiaoyiNeural" },
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      tian: { zh: "陈天中", vi: "Trần Thiên Trung", image: "../_cast/assets/img/face-tian.webp", voice: "zh-CN-YunjianNeural" },
      xiaoyu: { zh: "小语", vi: "Tiểu Ngữ", image: "../_cast/assets/img/face-xiaoyu.webp", voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "欢迎来到中国", tone: "huān yíng lái dào Zhōng guó", title: "Làm thủ tục nhập học", say: "你们以后有任何问题都可以来找我。", map: "欢迎来到中国", app: "Văn phòng",
        place: "Ở văn phòng học viện, Bạch Gia Nguyệt và Trần Thiên Trung làm thủ tục nhập học.", image: img("scene-1"), book: "Sách trang 2 và 3",
        dialogue: [
          ["teacher", "你们好，欢迎来到中国留学！请把护照、签证和入学通知书给我。", "Chào các em, chào mừng đến Trung Quốc du học! Đưa cô hộ chiếu, thị thực và giấy báo nhập học nhé."],
          ["jiayue", "好的。这是我们的证件和材料。", "Vâng ạ. Đây là giấy tờ và hồ sơ của bọn em."],
          ["teacher", "办好了，这是你们的学生证，下周一开始上课。先试听两周，然后在网上选课。", "Xong rồi, đây là thẻ sinh viên của các em, thứ hai tuần sau bắt đầu học. Học thử hai tuần trước, sau đó chọn môn trên mạng."],
          ["tian", "谢谢老师。", "Cảm ơn cô ạ."],
          ["teacher", "不客气，你们以后有任何问题都可以来找我。", "Không có gì, sau này có bất cứ vấn đề gì các em cứ đến tìm cô."],
        ],
        words: [
          { zh: "任何", py: "rènhé", pos: "đại từ", vi: "bất kỳ, bất cứ", en: "any", hv: "nhậm hà", image: img("w-renhe"), ex: [["任何人都可以参加。", "Bất kỳ ai cũng có thể tham gia."]] },
          { zh: "签证", py: "qiānzhèng", pos: "danh từ", vi: "thị thực, visa", en: "visa", hv: "thiêm chứng", image: img("w-qianzheng"), ex: [["我去办签证。", "Tôi đi làm thị thực."]] },
          { zh: "通知", py: "tōngzhī", pos: "động từ, danh từ", vi: "thông báo", en: "notify; notice", hv: "thông tri", image: img("w-tongzhi"), ex: [["学校有一个新通知。", "Trường có một thông báo mới."]] },
          { zh: "材料", py: "cáiliào", pos: "danh từ", vi: "hồ sơ, tài liệu", en: "material", hv: "tài liệu", image: img("w-cailiao"), ex: [["请把材料给我。", "Xin đưa hồ sơ cho tôi."]] },
          { zh: "入学", py: "rùxué", pos: "động từ", vi: "nhập học", en: "enter a school", hv: "nhập học", image: img("w-ruxue"), ex: [["我们九月入学。", "Tháng chín chúng tôi nhập học."]] },
          { zh: "证件", py: "zhèngjiàn", pos: "danh từ", vi: "giấy tờ", en: "papers", hv: "chứng kiện", image: img("w-zhengjian"), ex: [["请带好证件。", "Xin mang đủ giấy tờ."]] },
          { zh: "证", py: "zhèng", pos: "danh từ", vi: "thẻ, giấy chứng nhận", en: "certificate", hv: "chứng", image: img("w-zheng"), ex: [["这是我的学生证。", "Đây là thẻ sinh viên của tôi."]] },
        ],
        grammar: [
          { title: "任何……都……: bất cứ … cũng …", formula: ["任何 + danh từ", "都 / 也", "động từ"], image: img("w-renhe"),
            vi: "Nghĩa là dù là gì, dù là ai. Trước danh từ không cần 的.",
            arrows: [
              { from: "你有问题。这个，那个……", to: "有任何问题都可以来找我。", why: "Vấn đề gì cũng được." },
              { from: "他不能迟到。我也不能迟到。", to: "任何人也不能迟到。", why: "Không trừ ai." },
              { from: "任何的人可以来。", to: "任何人都可以来。", why: "Bỏ 的, thêm 都.", fix: true },
            ],
            ex: [["学校有任何通知，我都会第一时间告诉你。", "Trường có bất cứ thông báo gì, tôi đều báo bạn đầu tiên."]],
            build: [["任何人", "bất cứ ai"], ["也", "cũng"], ["不能", "không được"], ["迟到。", "đi muộn"]], buildVi: "Không ai được đi muộn.",
          },
        ],
        strokes: ["任", "证"],
      },
      {
        id: "2", time: "课文 2", zh: "像一座小城市", tone: "xiàng yí zuò xiǎo chéng shì", title: "Dạo quanh trường", say: "要是申请到奖学金，就能减轻不少经济压力。", map: "像一座小城市", app: "Khuôn viên",
        place: "Trong khuôn viên trường, Bạch Gia Nguyệt và Trần Thiên Trung vừa đi dạo vừa nói chuyện.", image: img("scene-2"), book: "Sách trang 3 đến 5",
        dialogue: [
          ["tian", "你看，咱们的校园真大！有图书馆、体育馆、超市，还有好几个食堂。", "Bạn xem, trường mình rộng thật! Có thư viện, nhà thi đấu, siêu thị, còn có mấy nhà ăn nữa."],
          ["jiayue", "是啊，我觉得学校就像一座小城市，什么都有，方便极了。", "Ừ, mình thấy trường giống như một thành phố nhỏ, cái gì cũng có, tiện vô cùng."],
          ["tian", "刚才老师说，咱们可以申请奖学金，你了解过吗？", "Lúc nãy cô giáo nói bọn mình có thể xin học bổng, bạn tìm hiểu chưa?"],
          ["jiayue", "我听说过一点儿，好像成绩好、表现好的学生都有机会获得奖学金。", "Mình có nghe một chút, hình như sinh viên có thành tích tốt, thể hiện tốt đều có cơ hội được học bổng."],
          ["tian", "那太好了，要是申请到奖学金，就能减轻不少经济压力。", "Thế thì tốt quá, nếu xin được học bổng thì giảm được kha khá áp lực kinh tế."],
          ["jiayue", "没错，我们一起加油吧！", "Đúng thế, bọn mình cùng cố gắng nhé!"],
        ],
        words: [
          { zh: "要是", py: "yàoshi", pos: "liên từ", vi: "nếu", en: "if", hv: "yếu thị", image: img("w-yaoshi"), ex: [["要是下雨，我就不去。", "Nếu mưa thì tôi không đi."]] },
          { zh: "申请", py: "shēnqǐng", pos: "động từ", vi: "xin, nộp đơn", en: "apply for", hv: "thân thỉnh", image: img("w-shenqing"), ex: [["我想申请这个工作。", "Tôi muốn xin công việc này."]] },
          { zh: "奖学金", py: "jiǎngxuéjīn", pos: "danh từ", vi: "học bổng", en: "scholarship", hv: "tưởng học kim", image: img("w-jiangxuejin"), ex: [["他获得了奖学金。", "Cậu ấy nhận được học bổng."]] },
          { zh: "压力", py: "yālì", pos: "danh từ", vi: "áp lực", en: "pressure", hv: "áp lực", image: img("w-yali"), ex: [["他工作压力很大。", "Áp lực công việc của anh ấy rất lớn."]] },
          { zh: "食堂", py: "shítáng", pos: "danh từ", vi: "nhà ăn", en: "dining hall", hv: "thực đường", image: img("w-shitang"), ex: [["我们去食堂吃饭吧。", "Mình đi nhà ăn ăn cơm nhé."]] },
          { zh: "座", py: "zuò", pos: "lượng từ", vi: "toà, ngọn, cây (cầu)", en: "(for buildings, hills)", hv: "toạ", image: img("w-zuo"), ex: [["那座山很高。", "Ngọn núi kia rất cao."]] },
          { zh: "表现", py: "biǎoxiàn", pos: "động từ", vi: "thể hiện, biểu hiện", en: "perform; behave", hv: "biểu hiện", image: img("w-biaoxian"), ex: [["他今天表现很好。", "Hôm nay cậu ấy thể hiện rất tốt."]] },
          { zh: "获得", py: "huòdé", pos: "động từ", vi: "giành được, đạt được", en: "win; obtain", hv: "hoạch đắc", image: img("w-huode"), ex: [["她获得了第一名。", "Cô ấy giành được giải nhất."]] },
          { zh: "减轻", py: "jiǎnqīng", pos: "động từ", vi: "giảm nhẹ", en: "lighten", hv: "giảm khinh", image: img("w-jianqing"), ex: [["运动能减轻压力。", "Vận động có thể giảm áp lực."]] },
          { zh: "经济", py: "jīngjì", pos: "danh từ", vi: "kinh tế", en: "economy; finances", hv: "kinh tế", image: img("w-jingji"), ex: [["这几年经济发展很快。", "Mấy năm nay kinh tế phát triển rất nhanh."]] },
          { zh: "加油", py: "jiāyóu", pos: "động từ", vi: "cố lên", en: "cheer up; go for it", hv: "gia du", image: img("w-jiayou"), ex: [["我们给他加油吧！", "Mình cổ vũ cho cậu ấy đi!"]] },
        ],
        grammar: [
          { title: "要是……，就……: nếu … thì …", formula: ["要是 + điều kiện", "người", "就 + kết quả"], image: img("w-yaoshi"),
            vi: "Nghĩa như 如果……就……, hay dùng khi nói chuyện.",
            arrows: [
              { from: "你明天有时间。我们去爬山。", to: "你要是明天有时间，我们就去爬山。", why: "要是 đứng trước hay sau người đều được." },
              { from: "申请到奖学金。压力小一点儿。", to: "要是申请到奖学金，就能减轻压力。", why: "Nếu xin được." },
              { from: "要是下雨，就我不去。", to: "要是下雨，我就不去。", why: "Người đứng trước 就.", fix: true },
            ],
            ex: [["要是她不愿意参加比赛，我们就再问问别人。", "Nếu cô ấy không muốn thi đấu, chúng ta hỏi người khác vậy."]],
          },
        ],
        chain: { frame: "要是___，我们就去看电影。", vi: "Nếu … thì mình đi xem phim.", title: "Nếu … thì sao?", items: [["你有时间", "Nếu bạn rảnh thì mình đi xem phim."], ["你不累", "Nếu bạn không mệt thì mình đi xem phim."], ["明天下雨", "Nếu mai mưa thì mình đi xem phim."]] },
        strokes: ["经", "压"],
      },
      {
        id: "3", time: "课文 3", zh: "外国学生的大学生活", tone: "wài guó xué shēng de dà xué shēng huó", title: "Học và sống ở đại học", say: "随着中国的发展，越来越多的外国学生来到中国的大学学习。", map: "外国学生的大学生活", app: "Lớp học",
        place: "Bài đọc về việc học và cuộc sống của sinh viên nước ngoài ở đại học Trung Quốc.", image: img("scene-3"), book: "Sách trang 5 đến 7", letter: "bài đọc",
        dialogue: [
          ["xiaoyu", "随着中国的发展，越来越多的外国学生来到中国的大学学习。他们可以先上一年的中文课程，然后根据自己的兴趣和需要选择专业。", "Cùng với sự phát triển của Trung Quốc, ngày càng nhiều sinh viên nước ngoài đến học ở các trường đại học Trung Quốc. Họ có thể học một năm khoá tiếng Trung trước, sau đó chọn chuyên ngành theo sở thích và nhu cầu của mình."],
          ["xiaoyu", "除了读本科课程，他们还可以申请读硕士研究生或者博士研究生。", "Ngoài chương trình đại học, họ còn có thể xin học thạc sĩ hoặc tiến sĩ."],
          ["xiaoyu", "在大学里，外国学生可以和中国学生一起学习、做研究、参加校园活动。", "Ở trường, sinh viên nước ngoài có thể cùng sinh viên Trung Quốc học tập, làm nghiên cứu, tham gia hoạt động của trường."],
          ["xiaoyu", "通过这些交流，外国学生能更快地适应中国的大学生活。", "Qua những giao lưu đó, họ thích nghi nhanh hơn với đời sống đại học ở Trung Quốc."],
        ],
        words: [
          { zh: "随着", py: "suízhe", pos: "giới từ", vi: "cùng với, theo", en: "along with", hv: "tuỳ trước", image: img("w-suizhe"), ex: [["随着天气变热，游泳的人多了。", "Trời nóng lên, người đi bơi cũng nhiều hơn."]] },
          { zh: "专业", py: "zhuānyè", pos: "danh từ, tính từ", vi: "chuyên ngành; chuyên nghiệp", en: "major; professional", hv: "chuyên nghiệp", image: img("w-zhuanye"), ex: [["你学什么专业？", "Bạn học chuyên ngành gì?"]] },
          { zh: "活动", py: "huódòng", pos: "danh từ, động từ", vi: "hoạt động", en: "activity", hv: "hoạt động", image: img("w-huodong"), ex: [["今天下午有活动。", "Chiều nay có hoạt động."]] },
          { zh: "适应", py: "shìyìng", pos: "động từ", vi: "thích nghi", en: "adapt to", hv: "thích ứng", image: img("w-shiying"), ex: [["我适应了这里的生活。", "Tôi đã thích nghi với cuộc sống ở đây."]] },
          { zh: "课程", py: "kèchéng", pos: "danh từ", vi: "khoá học, môn học", en: "course", hv: "khoá trình", image: img("w-kecheng"), ex: [["这个课程很有意思。", "Khoá học này rất thú vị."]] },
          { zh: "本科", py: "běnkē", pos: "danh từ", vi: "bậc đại học", en: "undergraduate", hv: "bản khoa", image: img("w-benke"), ex: [["他在读本科。", "Cậu ấy đang học đại học."]] },
          { zh: "硕士", py: "shuòshì", pos: "danh từ", vi: "thạc sĩ", en: "master", hv: "thạc sĩ", image: img("w-shuoshi"), ex: [["她是硕士。", "Chị ấy là thạc sĩ."]] },
          { zh: "研究生", py: "yánjiūshēng", pos: "danh từ", vi: "học viên cao học", en: "postgraduate", hv: "nghiên cứu sinh", image: img("w-yanjiusheng"), ex: [["我想考研究生。", "Tôi muốn thi cao học."]] },
          { zh: "博士", py: "bóshì", pos: "danh từ", vi: "tiến sĩ", en: "doctor (PhD)", hv: "bác sĩ", image: img("w-boshi"), ex: [["他三十岁成为博士。", "Anh ấy ba mươi tuổi thành tiến sĩ."]] },
          { zh: "研究", py: "yánjiū", pos: "động từ", vi: "nghiên cứu", en: "study; research", hv: "nghiên cứu", image: img("w-yanjiu"), ex: [["他研究中国历史。", "Anh ấy nghiên cứu lịch sử Trung Quốc."]] },
          { zh: "通过", py: "tōngguò", pos: "giới từ, động từ", vi: "thông qua; vượt qua", en: "through; pass", hv: "thông qua", image: img("w-tongguo"), ex: [["我通过考试了。", "Tôi thi đỗ rồi."]] },
          { zh: "交流", py: "jiāoliú", pos: "động từ", vi: "giao lưu, trao đổi", en: "exchange", hv: "giao lưu", image: img("w-jiaoliu"), ex: [["我们常用中文交流。", "Chúng tôi thường trao đổi bằng tiếng Trung."]] },
        ],
        grammar: [
          { title: "随着……: cùng với … thì …", formula: ["随着 + sự thay đổi", "chủ ngữ", "越来越 / 也……"], image: img("w-suizhe"),
            vi: "Sau 随着 là một sự thay đổi. Việc thứ nhất đổi thì việc thứ hai cũng đổi theo.",
            arrows: [
              { from: "中文水平提高了。我能看懂报纸了。", to: "随着中文水平的提高，我能看懂报纸了。", why: "Động từ thành danh từ: 水平的提高." },
              { from: "环境越来越好。来的人多了。", to: "随着环境越来越好，来的人也变多了。", why: "Hoặc cả một câu nhỏ." },
              { from: "随着中国，学生越来越多。", to: "随着中国的发展，学生越来越多。", why: "Phải nói cái gì thay đổi.", fix: true },
            ],
            ex: [["随着中文水平的提高，我现在能看懂中文报纸了。", "Trình độ tiếng Trung tăng lên, giờ tôi đọc hiểu được báo tiếng Trung rồi."]],
          },
        ],
        strokes: ["专", "究"],
      },
      {
        id: "4", time: "课文 4", zh: "选什么专业", tone: "xuǎn shén me zhuān yè", title: "Chọn ngành, chọn nghề", say: "来到中国留学，一方面是为了学习语言和知识，另一方面也是为将来的工作和生活做准备。", map: "选什么专业", app: "Thư viện",
        place: "Bài đọc về chọn chuyên ngành và hướng nghề nghiệp.", image: img("scene-4"), book: "Sách trang 7 đến 10", letter: "bài đọc",
        dialogue: [
          ["xiaoyu", "很多外国学生来中国学习以前，就已经想好了自己的发展方向。", "Nhiều sinh viên nước ngoài trước khi đến Trung Quốc học đã nghĩ sẵn hướng phát triển của mình."],
          ["xiaoyu", "有人对经济感兴趣，希望将来在国际公司工作；有人喜欢学医，打算回国后当一名医生；还有人对教育有热情，想要成为一名教师。", "Có người thích kinh tế, mong sau này làm ở công ty quốc tế; có người thích học y, định về nước làm bác sĩ; còn có người say mê giáo dục, muốn trở thành giáo viên."],
          ["xiaoyu", "陈天中想选择跟经济有关的专业，希望通过学习，了解更多国际贸易方面的知识。", "Trần Thiên Trung muốn chọn ngành liên quan đến kinh tế, mong qua việc học hiểu thêm kiến thức về thương mại quốc tế."],
          ["xiaoyu", "安妮以后想做一名中文老师，所以要选择国际中文教育专业。", "Annie sau này muốn làm giáo viên tiếng Trung nên sẽ chọn ngành giáo dục tiếng Trung quốc tế."],
          ["xiaoyu", "对他们来说，来到中国留学，一方面是为了学习语言和知识，另一方面也是为将来的工作和生活做准备。", "Với họ, đến Trung Quốc du học một mặt là để học ngôn ngữ và kiến thức, mặt khác cũng là để chuẩn bị cho công việc và cuộc sống sau này."],
        ],
        words: [
          { zh: "将来", py: "jiānglái", pos: "danh từ", vi: "tương lai, sau này", en: "future", hv: "tương lai", image: img("w-jianglai"), ex: [["你将来想做什么？", "Sau này bạn muốn làm gì?"]] },
          { zh: "国际", py: "guójì", pos: "tính từ, danh từ", vi: "quốc tế", en: "international", hv: "quốc tế", image: img("w-guoji"), ex: [["她在国际公司工作。", "Cô ấy làm ở công ty quốc tế."]] },
          { zh: "方面", py: "fāngmiàn", pos: "danh từ", vi: "phương diện, mặt", en: "aspect", hv: "phương diện", image: img("w-fangmian"), ex: [["这方面的书很多。", "Sách về mặt này rất nhiều."]] },
          { zh: "知识", py: "zhīshi", pos: "danh từ", vi: "kiến thức", en: "knowledge", hv: "tri thức", image: img("w-zhishi"), ex: [["书里有很多知识。", "Trong sách có nhiều kiến thức."]] },
          { zh: "当", py: "dāng", pos: "động từ", vi: "làm (nghề)", en: "work as", hv: "đương", image: img("w-dang"), ex: [["他想当医生。", "Cậu ấy muốn làm bác sĩ."]] },
          { zh: "教育", py: "jiàoyù", pos: "danh từ, động từ", vi: "giáo dục", en: "education; educate", hv: "giáo dục", image: img("w-jiaoyu"), ex: [["父母很关心孩子的教育。", "Bố mẹ rất quan tâm việc giáo dục con."]] },
          { zh: "成为", py: "chéngwéi", pos: "động từ", vi: "trở thành", en: "become", hv: "thành vi", image: img("w-chengwei"), ex: [["我们成为了好朋友。", "Chúng tôi đã trở thành bạn tốt."]] },
          { zh: "教师", py: "jiàoshī", pos: "danh từ", vi: "giáo viên", en: "teacher", hv: "giáo sư", image: img("w-jiaoshi"), ex: [["她是一名教师。", "Cô ấy là một giáo viên."]] },
          { zh: "贸易", py: "màoyì", pos: "danh từ", vi: "thương mại, buôn bán", en: "trade", hv: "mậu dịch", image: img("w-maoyi"), ex: [["他做国际贸易。", "Anh ấy làm thương mại quốc tế."]] },
          { zh: "另", py: "lìng", pos: "đại từ", vi: "khác, kia", en: "another; other", hv: "lánh", image: img("w-ling"), ex: [["我住在另一座楼。", "Tôi ở toà nhà kia."]] },
        ],
        grammar: [
          { title: "一方面……，另一方面……: một mặt …, mặt khác …", formula: ["一方面 + lý do một", "另一方面 + lý do hai"], image: img("w-fangmian"),
            vi: "Nói hai lý do hoặc hai mặt cùng có của một việc.",
            arrows: [
              { from: "便宜。方便。", to: "一方面因为便宜，另一方面因为方便。", why: "Hai lý do." },
              { from: "身体更健康。压力更小。", to: "运动一方面能让身体更健康，另一方面也能减轻压力。", why: "Vế sau hay thêm 也." },
              { from: "一方面便宜，一方另面方便。", to: "一方面便宜，另一方面方便。", why: "Cả cụm là 另一方面.", fix: true },
            ],
            ex: [["他经常在网上买东西，一方面因为便宜，另一方面因为方便。", "Anh ấy hay mua đồ trên mạng, một mặt vì rẻ, mặt khác vì tiện."]],
          },
        ],
        fill: [
          ["她___了三年的奖学金，高兴极了。", "获得", "Cô ấy giành được học bổng ba năm, vui vô cùng."],
          ["咱们晚上别去___吃饭了，我请你出去吃吧。", "食堂", "Tối nay đừng ăn ở nhà ăn nữa, mình mời bạn ra ngoài ăn."],
          ["你___想做什么工作？", "将来", "Sau này bạn muốn làm nghề gì?"],
          ["我想认真___中国的历史和文化。", "研究", "Tôi muốn nghiên cứu kỹ lịch sử và văn hoá Trung Quốc."],
          ["和朋友在一起，做___事情都很有意思。", "任何", "Ở cùng bạn bè, làm việc gì cũng thú vị."],
        ],
        look: [
          { image: img("look-1"), zh: "他正在___奖学金。", a: "申请", vi: "Cậu ấy đang xin học bổng." },
          { image: img("look-2"), zh: "他在看学校的新___。", a: "通知", vi: "Cậu bé đang xem thông báo mới của trường." },
          { image: img("look-3"), zh: "工作太多，他的___很大。", a: "压力", vi: "Nhiều việc quá, áp lực của anh ấy rất lớn." },
          { image: img("look-4"), zh: "毕业以后，她想___一名教师。", a: "成为", vi: "Sau khi tốt nghiệp, cô ấy muốn trở thành giáo viên." },
        ],
        pairTitle: "Gọi video với bạn sắp đi du học",
        pair: [["我明年也想去中国留学，要准备什么？", "Sang năm mình cũng muốn đi Trung Quốc du học, phải chuẩn bị gì?"], ["你要准备护照、签证和入学通知书。", "Bạn phải chuẩn bị hộ chiếu, thị thực và giấy báo nhập học."], ["你为什么选择国际贸易专业？", "Sao bạn chọn ngành thương mại quốc tế?"], ["一方面因为我感兴趣，另一方面将来好找工作。加油！", "Một mặt vì mình thích, mặt khác sau này dễ tìm việc. Cố lên!"]],
        strokes: ["将", "识"],
      },
    ],

    walk: {
      intro: "Bạn là sinh viên mới. Mỗi câu đúng là một toà nhà sáng đèn.", got: "Đèn sáng rồi!",
      stops: [
        { time: "Văn phòng", vi: "Nói đây là giấy tờ và hồ sơ của mình.", a: "这是我的证件和材料。", o: ["我的证件这是和材料。","这和材料是我证件的。"] },
        { time: "Cổng trường", vi: "Nói ai cũng có thể tham gia.", a: "任何人都可以参加。", o: ["都任何人可以参加。","任何的人可以都参加。"] },
        { time: "Nhà ăn", vi: "Rủ bạn: nếu đói thì đi nhà ăn.", a: "要是饿了，我们就去食堂。", o: ["要是饿了，就我们去食堂。","就饿了，我们要是去食堂。"] },
        { time: "Sân bóng", vi: "Nói vận động giảm được áp lực.", a: "运动能减轻压力。", o: ["运动减轻能压力。","压力能减轻运动。"] },
        { time: "Lớp học", vi: "Nói nhờ tiếng Trung khá lên mà đọc được báo.", a: "随着中文水平的提高，我能看懂报纸了。", o: ["随着中文，我能看懂报纸提高了。","中文水平随着，报纸能看懂我了。"] },
        { time: "Thư viện", vi: "Nói hai lý do mua đồ trên mạng.", a: "一方面便宜，另一方面方便。", o: ["一方面便宜，一方另面方便。","另便宜一方面，方便方面。"] },
      ],
      all: "Cả thành phố nhỏ đã sáng đèn. Chào mừng bạn nhập học!", some: "Mới sáng {n} toà nhà. Đi thêm một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Làm thủ tục nhập học.", "这是我的证件和材料。"],
      ["Nói bất cứ ai, bất cứ gì.", "有任何问题都可以来找我。"],
      ["Nói nếu … thì …", "要是下雨，我就不去。"],
      ["Nói việc đổi theo thời gian.", "随着中国的发展，学生越来越多。"],
      ["Nói hai lý do.", "一方面便宜，另一方面方便。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Có bất cứ vấn đề gì cứ đến tìm tôi.", a: "有任何问题都可以来找我。", o: ["有问题任何都可以来找我。","任何的有问题可以来找我。"] },
      { id: "q2", l: 1, mode: "listen", say: "下周一开始上课，先试听两周。", q: "Nghe. Khi nào bắt đầu học?", a: "thứ hai tuần sau", o: ["hôm nay","hai tuần sau"] },
      { id: "q3", l: 1, mode: "order", q: "Không ai được đi muộn.", a: ["任何人","也","不能","迟到。"] },
      { id: "q4", l: 1, mode: "mc", q: "去中国留学，要先办___。", a: "签证", o: ["通知","任何"] },
      { id: "q5", l: 1, mode: "tone", say: "材料", q: "Nghe và chọn pinyin đúng.", a: "cáiliào", o: ["cāiliào","cáiliǎo"] },
      { id: "q6", l: 1, mode: "tf", q: "白家月和陈天中在网上选课。", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "学校有新___，明天不上课。", a: "通知", o: ["证件","材料"] },
      { id: "q8", l: 2, mode: "mc", q: "Nếu mưa thì tôi không đi.", a: "要是下雨，我就不去。", o: ["要是下雨，就我不去。","就下雨，我要是不去。"] },
      { id: "q9", l: 2, mode: "listen", say: "我们去食堂吃饭吧。", q: "Nghe. Họ đi đâu?", a: "nhà ăn", o: ["thư viện","siêu thị"] },
      { id: "q10", l: 2, mode: "order", q: "Vận động có thể giảm áp lực.", a: ["运动","能","减轻","压力。"] },
      { id: "q11", l: 2, mode: "mc", q: "成绩好的学生可以___奖学金。", a: "申请", o: ["表现","加油"] },
      { id: "q12", l: 2, mode: "tone", say: "压力", q: "Nghe và chọn pinyin đúng.", a: "yālì", o: ["yálì","yālí"] },
      { id: "q13", l: 2, mode: "tf", q: "白家月觉得校园很小，不方便。", a: "Sai", why: "她觉得学校像一座小城市，方便极了。" },
      { id: "q14", l: 2, mode: "mc", q: "那___山真高。", a: "座", o: ["件","张"] },
      { id: "q15", l: 3, mode: "mc", q: "Cùng với sự phát triển của Trung Quốc, du học sinh ngày càng nhiều.", a: "随着中国的发展，留学生越来越多。", o: ["随着中国，留学生发展越来越多。","中国的发展随着，留学生越来越多。"] },
      { id: "q16", l: 3, mode: "listen", say: "他们可以先上一年的中文课程。", q: "Nghe. Họ học gì trước?", a: "tiếng Trung", o: ["kinh tế","y"] },
      { id: "q17", l: 3, mode: "order", q: "Chúng tôi thường trao đổi bằng tiếng Trung.", a: ["我们","常","用中文","交流。"] },
      { id: "q18", l: 3, mode: "mc", q: "你在大学学什么___？", a: "专业", o: ["适应","交流"] },
      { id: "q19", l: 3, mode: "tone", say: "活动", q: "Nghe và chọn pinyin đúng.", a: "huódòng", o: ["huòdóng","huōdòng"] },
      { id: "q20", l: 3, mode: "tf", q: "外国学生只能读本科。", a: "Sai", why: "他们还可以读硕士或者博士研究生。" },
      { id: "q21", l: 3, mode: "mc", q: "我已经___了这里的生活。", a: "适应", o: ["活动","课程"] },
      { id: "q22", l: 4, mode: "mc", q: "Một mặt vì rẻ, mặt khác vì tiện.", a: "一方面因为便宜，另一方面因为方便。", o: ["一方面因为便宜，一方另面因为方便。","因为一方面，便宜方便另一方面。"] },
      { id: "q23", l: 4, mode: "listen", say: "他打算回国后当一名医生。", q: "Nghe. Sau khi về nước anh ấy làm gì?", a: "bác sĩ", o: ["giáo viên","mở công ty"] },
      { id: "q24", l: 4, mode: "order", q: "Cô ấy muốn trở thành một giáo viên.", a: ["她","想要","成为","一名教师。"] },
      { id: "q25", l: 4, mode: "mc", q: "他想了解更多国际___方面的知识。", a: "贸易", o: ["将来","另"] },
      { id: "q26", l: 4, mode: "tone", say: "教育", q: "Nghe và chọn pinyin đúng.", a: "jiàoyù", o: ["jiāoyù","jiàoyú"] },
      { id: "q27", l: 4, mode: "tf", q: "安妮以后想做中文老师。", a: "Đúng" },
      { id: "q28", l: 4, mode: "mc", q: "你___想做什么工作？", a: "将来", o: ["教育","方面"] },
    ],

    /* the campus: building, the sentence, Vietnamese */
    campus: [["图书馆", "要是想安静学习，就去图书馆。", "Nếu muốn yên tĩnh học bài thì đến thư viện."], ["体育馆", "要是想运动，就去体育馆。", "Nếu muốn vận động thì đến nhà thi đấu."], ["食堂", "要是饿了，就去食堂。", "Nếu đói thì đến nhà ăn."], ["办公室", "要是有任何问题，就去办公室。", "Nếu có bất cứ vấn đề gì thì đến văn phòng."], ["超市", "要是想买东西，就去超市。", "Nếu muốn mua đồ thì đến siêu thị."], ["教室", "要是上课了，就去教室。", "Nếu vào học rồi thì đến lớp."]],
    grow: [["中国的发展", "留学生越来越多。", "Trung Quốc phát triển, du học sinh ngày càng nhiều."], ["中文水平的提高", "我能看懂报纸了。", "Tiếng Trung khá lên, tôi đọc được báo rồi."], ["天气越来越热", "游泳的人也多了。", "Trời nóng dần, người đi bơi cũng nhiều lên."]],
    sides: [["他在网上买东西", "因为便宜", "因为方便", "Anh ấy mua đồ trên mạng: vì rẻ, và vì tiện."], ["多做运动", "能让身体更健康", "也能减轻压力", "Tập thể thao: khoẻ người, và giảm áp lực."], ["她来中国留学", "是为了学习语言", "也是为了将来的工作", "Cô ấy du học: để học tiếng, và cho công việc sau này."]],
  };
  const U = window.PCA_UNIT;
  U.growSay = (t) => `随着${t[0]}，${t[1]}`;
  U.sideSay = (t) => `${t[0]}，一方面${t[1]}，另一方面${t[2]}。`;
  U.extraSay = [...U.campus.map((r) => r[1]), ...U.grow.map(U.growSay), ...U.sides.map(U.sideSay), "学校就像一座小城市！", "欢迎来到中国！", "校园真大！", "我们一起学习！", "将来做什么？", "我们一起加油！"];
  /* one block of the little city, seen from above: x y of the ground corner, width, depth, height */
  const D = "#1c2a38", iso = (x, y, w, d, h, c, win) => { const a = [x, y], b = [x + w * .87, y - w * .5], e = [x - d * .87, y - d * .5], f = [x + (w - d) * .87, y - (w + d) * .5], up = ([p, q]) => `${p} ${q - h}`, at = ([p, q]) => `${p} ${q}`; const W = []; const nw = Math.max(1, Math.round(w / 34)), nd = Math.max(1, Math.round(d / 34)), nh = Math.max(1, Math.round((h - 10) / 34));
    for (let r = 0; r < nh; r++) { const yy = h - 12 - r * ((h - 8) / nh), hh = Math.min(20, (h - 8) / nh - 9); for (let i = 0; i < nw; i++) { const s = (i + .28) * w / nw, t = s + w / nw * .46; W.push(`M${x + s * .87} ${y - s * .5 - yy}L${x + t * .87} ${y - t * .5 - yy}v${hh}L${x + s * .87} ${y - s * .5 - yy + hh}z`); } for (let i = 0; i < nd; i++) { const s = (i + .28) * d / nd, t = s + d / nd * .46; W.push(`M${x - s * .87} ${y - s * .5 - yy}L${x - t * .87} ${y - t * .5 - yy}v${hh}L${x - s * .87} ${y - s * .5 - yy + hh}z`); } }
    return `<g stroke="${D}" stroke-width="3" stroke-linejoin="round"><path d="M${at(a)}L${at(b)}L${up(b)}L${up(a)}z" fill="${c[0]}"/><path d="M${at(a)}L${at(e)}L${up(e)}L${up(a)}z" fill="${c[1]}"/><path d="M${up(a)}L${up(b)}L${up(f)}L${up(e)}z" fill="${c[2]}"/></g><path class="win" d="${W.join("")}"/>`; };
  const RED = ["#c4502f", "#9c3b20", "#e58a6a"], WHT = ["#f4f7f8", "#c9d6dc", "#ffffff"], TEAL = ["#3e8a93", "#2a676f", "#7cbcc2"], TAN = ["#e3b071", "#bd8747", "#f3d2a2"];
  const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0v-16" stroke="#6b4a2e" stroke-width="6"/><circle cy="-32" r="20" fill="#4f9a5f" stroke="${D}" stroke-width="3"/></g>`;
  U.block = { 0: () => iso(330, 330, 150, 110, 120, RED) + iso(300, 372, 60, 60, 60, RED), 1: () => iso(700, 350, 190, 130, 66, TEAL), 2: () => iso(196, 566, 150, 120, 60, TAN), 3: () => iso(560, 520, 90, 90, 170, WHT), 4: () => iso(830, 575, 120, 100, 64, WHT) + iso(830, 511, 120, 100, 14, RED), 5: () => iso(470, 726, 180, 90, 92, RED) };
  U.city = (on) => `<svg class="ct" viewBox="20 90 960 660" aria-hidden="true"><path d="M-40 420L520 90 1080 420 520 760z" fill="#bcd9c0"/><path d="M130 420L560 170 M300 620L860 300M180 330L760 670M420 200L960 520" stroke="#fff" stroke-width="30" stroke-linecap="round"/>${[0, 1, 3, 2, 4, 5].map((i) => `<g class="bl${on === i ? " is-lit" : ""}" data-b="${i}">${U.block[i]()}</g>`).join("")}${tree(440, 440)}${tree(690, 420, .9)}${tree(60, 470)}${tree(330, 660, .9)}${tree(720, 660)}${tree(930, 440, .9)}${tree(585, 245, .8)}</svg>`;
  /* where each name plate sits, in % of the picture */
  U.plates = [[36, 45], [77, 45], [18, 78], [71, 66], [86, 81], [44, 101]];
})();
