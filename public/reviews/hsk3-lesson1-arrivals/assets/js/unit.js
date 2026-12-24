/* HSK 3 Lesson 1, 我们去机场接你们. All content of the review page and the presentation. Source: 新HSK教程 3, pages 1–9. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk3-lesson1-arrivals", course: "HSK 3", lesson: "Bài 1",
      title: "我们去机场接你们", titlePy: "wǒ men qù jī chǎng jiē nǐ men", titleVi: "Chúng tôi ra sân bay đón các bạn",
      hero: "接到你们了！", line: "Bạn đón ai? Chọn màu áo, chọn mái tóc, đám đông sẽ thưa dần cho đến khi còn đúng một người.",
      about: "看上去, 看起来, 在哪儿看到过, 穿着黑衣服的短头发的年轻人. Trang là sảnh đón khách ở sân bay: tả từng nét để tìm ra một người trong đám đông. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#c6e34f", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "an airport arrivals hall with a crowd of eight travellers", navigation: "signs hanging from the ceiling", signature: "describe the person step by step; each clue makes the crowd step back until one is left", fonts: ["Kodchasan","LXGW WenKai GB","Andika"], palette: ["#23305e","#141b3c","#c6e34f","#ff6a4d","#f5f9e2"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "照": "zhào", "子": "zi", "谢谢": "xiè xie", "课文": "kè wén", "你们": "nǐ men", "学生": "xué shēng", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "不是": "bú shì", "陈天中": "Chén Tiān zhōng", "天": "tiān", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "请": "qǐng", "妈妈": "mā ma", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "十": "shí", "多少": "duō shao", "孩子": "hái zi", "一个": "yí gè", "两个": "liǎng gè", "复习": "fù xí", "刘明": "Liú Míng", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "书": "shū", "六": "liù", "八": "bā", "菜": "cài", "新": "xīn", "真": "zhēn", "去": "qù", "些": "xiē", "手机": "shǒu jī", "哪儿": "nǎ r", "东西": "dōng xi", "非常": "fēi cháng", "怎么": "zěn me", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "店": "diàn", "电": "diàn", "影": "yǐng", "前": "qián", "胡医生": "Hú yī shēng", "作": "zuò", "那个": "nà ge", "一家": "yì jiā", "那": "nà", "这儿": "zhè r", "那儿": "nà r", "售货员": "shòu huò yuán", "这些": "zhè xiē", "少": "shǎo", "商店": "shāng diàn", "衣服": "yī fu", "件": "jiàn", "这件": "zhè jiàn", "穿": "chuān", "好吃": "hǎo chī", "电影": "diàn yǐng", "这个": "zhè ge", "衣": "yī", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "还": "hái", "和": "hé", "爸爸": "bà ba", "没有": "méi yǒu", "呢": "ne", "星期": "xīng qī", "饭": "fàn", "电话": "diàn huà", "他们": "tā men", "坐": "zuò", "里": "li", "后": "hòu", "上": "shàng", "到": "dào", "友": "yǒu", "朋": "péng", "时候": "shí hou", "找": "zhǎo", "车": "chē", "昨天": "zuó tiān", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "姐姐": "jiě jie", "学生们": "xué shēng men", "觉": "jiào", "高": "gāo", "杨": "Yáng", "同乐": "Tóng lè", "下": "xià", "漂亮": "piào liang", "了": "le", "觉得": "jué de", "雪": "xuě", "来": "lái", "一点儿": "yì diǎn r", "没来": "méi lái", "高兴": "gāo xìng", "以": "yǐ", "家月": "Jiā yuè", "王老师": "Wáng lǎo shī", "四": "sì", "月": "yuè", "看电影": "kàn diàn yǐng", "一下": "yí xià", "服务员": "fú wù yuán", "给": "gěi", "中国": "Zhōng guó", "国": "guó", "年": "nián", "火车": "huǒ chē", "写": "xiě", "话": "huà", "字": "zì", "火": "huǒ", "早": "zǎo", "晚": "wǎn", "下午": "xià wǔ", "很多": "hěn duō", "同学们": "tóng xué men", "哪个": "nǎ ge", "中国菜": "Zhōng guó cài", "北京": "Běi jīng", "飞机": "fēi jī", "小时": "xiǎo shí", "时间": "shí jiān", "机场": "jī chǎng", "出去": "chū qù", "晚上": "wǎn shang", "飞": "fēi", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "名字": "míng zi", "名": "míng", "叫": "jiào", "谁": "shéi", "号": "hào", "一起": "yì qǐ", "事": "shì", "游": "yóu", "间": "jiān", "就": "jiù", "已经": "yǐ jīng", "有时": "yǒu shí", "火车站": "huǒ chē zhàn", "过": "guò", "教": "jiào", "但": "dàn", "啊": "a", "走": "zǒu", "起": "qǐ", "样": "yàng", "拿": "ná", "面": "miàn", "快": "kuài", "刘爷爷": "Liú yé ye", "爸": "bà", "足": "zú", "踢": "tī", "足球": "zú qiú", "踢足球": "tī zú qiú", "球": "qiú", "得": "de", "比": "bǐ", "但是": "dàn shì", "路": "lù", "错": "cuò", "还没": "hái méi", "这件事": "zhè jiàn shì", "身": "shēn", "别": "bié", "色": "sè", "条": "tiáo", "所以": "suǒ yǐ", "跟": "gēn", "服": "fú", "几个": "jǐ gè", "近": "jìn", "头": "tóu", "着": "zhe", "慢": "màn", "最": "zuì", "最近": "zuì jìn", "吃点儿": "chī diǎn r", "裤子": "kù zi", "很慢": "hěn màn", "很快": "hěn kuài", "儿": "ér", "出": "chū", "红": "hóng", "绿": "lǜ", "乐": "lè", "虽然": "suī rán", "多了": "duō le", "吃的": "chī de", "累": "lèi", "漂": "piào", "花": "huā", "里面": "lǐ miàn", "孩": "hái", "黑": "hēi", "上去": "shàng qù", "起来": "qǐ lái", "这样": "zhè yàng", "包": "bāo", "前面": "qián miàn", "过去": "guò qù", "中国人": "Zhōng guó rén", "票": "piào", "张": "zhāng", "机票": "jī piào", "这条": "zhè tiáo", "见了": "jiàn le", "的时候": "de shí hou", "车站": "chē zhàn", "一雪姐": "Yī xuě jiě", "好吃的": "hǎo chī de", "发": "fā", "花了": "huā le",
      "长头发": "cháng tóu fa", "很长": "hěn cháng", "白衣服": "bái yī fu", "红衣服": "hóng yī fu", "绿衣服": "lǜ yī fu", "杨同乐": "Yáng Tóng lè", "白家月": "Bái Jiā yuè", "看上去": "kàn shàng qù", "看起来": "kàn qǐ lái", "有点儿": "yǒu diǎn r", "一米八": "yì mǐ bā", "下个星期": "xià gè xīng qī", "哪天": "nǎ tiān", "长得": "zhǎng de", "行李箱": "xíng li xiāng", "是不是": "shì bu shì", "什么样": "shén me yàng", "黑色": "hēi sè", "白色": "bái sè", "上面": "shàng mian", "写着": "xiě zhe", "电话号码": "diàn huà hào mǎ", "看到过": "kàn dào guo", "拿错": "ná cuò", "不少": "bù shǎo", "拿着": "ná zhe", "问问": "wèn wen", "早就": "zǎo jiù", "看见": "kàn jiàn", "好找": "hǎo zhǎo", "一些": "yì xiē", "高个子": "gāo gè zi", "个子": "gè zi", "穿着": "chuān zhe", "黑衣服": "hēi yī fu", "年轻人": "nián qīng rén", "后面": "hòu mian", "十几个小时": "shí jǐ gè xiǎo shí", "路上": "lù shang", "过得": "guò de", "走出": "zǒu chū", "找到": "zhǎo dào", "出来": "chū lái", "一雪": "Yī xuě", "照片上": "zhào piàn shang", "头发": "tóu fa", "帮": "bāng", "以为": "yǐ wéi", "像": "xiàng", "长": "zhǎng", "身高": "shēn gāo", "米": "mǐ", "瘦": "shòu", "接": "jiē", "行李": "xíng li", "丢": "diū", "箱子": "xiāng zi", "号码": "hào mǎ", "好像": "hǎo xiàng", "重要": "zhòng yào", "着急": "zháo jí", "护照": "hù zhào", "服务台": "fú wù tái", "应该": "yīng gāi", "站": "zhàn", "中间": "zhōng jiān", "短": "duǎn", "年轻": "nián qīng", "发现": "fā xiàn", "不见": "bú jiàn", "带": "dài", "帮助": "bāng zhù", "照片": "zhào piàn",
    },

    cast: {
      liuming: { zh: "刘明", vi: "Lưu Minh", image: "../_cast/assets/img/face-liuming.webp", voice: "zh-CN-YunyangNeural" },
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "他们看上去有点儿像", tone: "tā men kàn shàng qù yǒu diǎn r xiàng", title: "Ai trong ảnh thế này?", say: "他们看上去有点儿像。", map: "他们看上去有点儿像", app: "Tấm ảnh",
        place: "Ở nhà, Lưu Minh và Vương Nhất Tuyết ngồi trên ghế sofa xem điện thoại.", image: img("scene-1"), book: "Sách trang 2 và 3",
        dialogue: [
          ["liuming", "这是杨同乐吗？他怎么跟白家月在一起？", "Đây là Dương Đồng Lạc à? Sao cậu ấy lại ở cùng Bạch Gia Nguyệt?"],
          ["yixue", "他不是杨同乐，他叫李文，是白家月的好朋友。", "Không phải Dương Đồng Lạc, cậu ấy là Lý Văn, bạn thân của Bạch Gia Nguyệt."],
          ["liuming", "我还以为是同乐呢，他们看上去有点儿像。", "Anh cứ tưởng là Đồng Lạc, hai cậu trông hơi giống nhau."],
          ["yixue", "是长得有点儿像，但是他比同乐高，身高有一米八。", "Đúng là trông hơi giống, nhưng cậu ấy cao hơn Đồng Lạc, cao đến mét tám."],
          ["liuming", "看起来也比同乐瘦一点儿。", "Trông cũng gầy hơn Đồng Lạc một chút."],
          ["yixue", "下个星期家月和李文要来北京，我去机场接他们。", "Tuần sau Gia Nguyệt và Lý Văn đến Bắc Kinh, em ra sân bay đón."],
          ["liuming", "他们哪天到北京？我跟你一起去机场接他们吧。", "Hôm nào họ đến? Anh đi cùng em ra sân bay đón họ nhé."],
        ],
        words: [
          { zh: "以为", py: "yǐwéi", pos: "động từ", vi: "tưởng là", en: "think (wrongly)", hv: "dĩ vi", image: img("w-yiwei"), ex: [["我以为你是中国人。", "Tôi cứ tưởng bạn là người Trung Quốc."]], note: "以为 thường dùng khi mình nghĩ nhầm." },
          { zh: "像", py: "xiàng", pos: "động từ", vi: "giống", en: "be like", hv: "tượng", image: img("w-xiang"), ex: [["你长得真像你爸爸。", "Bạn trông giống bố thật."]] },
          { zh: "长", py: "zhǎng", pos: "động từ", vi: "lớn lên, trông (thế nào)", en: "grow; look", hv: "trưởng", image: img("w-zhang"), say: "长得很高", ex: [["他长得很高。", "Anh ấy cao lớn."]] },
          { zh: "身高", py: "shēngāo", pos: "danh từ", vi: "chiều cao", en: "height", hv: "thân cao", image: img("w-shengao"), ex: [["你身高多少？", "Bạn cao bao nhiêu?"]] },
          { zh: "米", py: "mǐ", pos: "lượng từ", vi: "mét", en: "meter", hv: "mễ", image: img("w-mi"), ex: [["我身高一米六。", "Tôi cao một mét sáu."]] },
          { zh: "瘦", py: "shòu", pos: "tính từ", vi: "gầy", en: "thin", hv: "sấu", image: img("w-shou"), ex: [["你最近瘦了。", "Dạo này bạn gầy đi."]] },
          { zh: "接", py: "jiē", pos: "động từ", vi: "đón", en: "meet; pick up", hv: "tiếp", image: img("w-jie"), ex: [["我去接孩子。", "Tôi đi đón con."]] },
        ],
        grammar: [
          { title: "看上去 / 看起来: trông có vẻ", formula: ["ai / cái gì", "看上去 / 看起来", "thế nào"], image: img("w-xiang"),
            vi: "Nhìn bên ngoài rồi đoán thì dùng 看上去 hoặc 看起来. Hai cách nói như nhau.",
            arrows: [
              { from: "他们有点儿像。", to: "他们看上去有点儿像。", why: "Mình chỉ nhìn rồi nói." },
              { from: "这些菜很好吃。", to: "这些菜看起来很好吃。", why: "Chưa ăn, mới nhìn." },
              { from: "老师年轻看上去。", to: "老师看上去很年轻。", why: "看上去 đứng trước tính từ.", fix: true },
            ],
            ex: [["你看起来很累。", "Trông bạn mệt lắm."]],
            build: [["那个老师", "cô giáo ấy"], ["看上去", "trông"], ["很", "rất"], ["年轻。", "trẻ"]], buildVi: "Cô giáo ấy trông rất trẻ.",
          },
        ],
        chain: { frame: "你看起来___。", vi: "Đổi điều mình nhìn thấy.", title: "Trông bạn thế nào?", items: [["很高兴", "Trông bạn rất vui."], ["很累", "Trông bạn rất mệt."], ["有点儿瘦", "Trông bạn hơi gầy."], ["很年轻", "Trông bạn rất trẻ."]] },
        strokes: ["米", "长"],
      },
      {
        id: "2", time: "课文 2", zh: "我好像在哪儿看到过", tone: "wǒ hǎo xiàng zài nǎ r kàn dào guo", title: "Vali đâu mất rồi?", say: "我好像在哪儿看到过这个箱子。", map: "我好像在哪儿看到过", app: "Vali",
        place: "Ở sân bay, Lý Văn và Bạch Gia Nguyệt đứng chờ lấy hành lý.", image: img("scene-2"), book: "Sách trang 3 đến 5",
        dialogue: [
          ["jiayue", "我的行李怎么还没出来？是不是丢了？", "Sao hành lý của mình mãi chưa ra? Hay là mất rồi?"],
          ["liwen", "你的行李箱是什么样的？", "Vali của cậu trông thế nào?"],
          ["jiayue", "是一个黑色的箱子，上面写着我的名字和电话号码。", "Là cái vali màu đen, trên đó có ghi tên và số điện thoại của mình."],
          ["liwen", "我好像在哪儿看到过这个箱子，是不是有人拿错了？", "Hình như mình thấy cái vali này ở đâu rồi, hay có người cầm nhầm?"],
          ["jiayue", "我们快找谁问一下吧，箱子里有不少重要的东西。", "Mau tìm ai đó hỏi đi, trong vali có nhiều đồ quan trọng lắm."],
          ["liwen", "别着急，我们拿着护照和机票，去服务台问问吧。", "Đừng lo, mình cầm hộ chiếu với vé máy bay ra quầy dịch vụ hỏi nhé."],
        ],
        words: [
          { zh: "行李", py: "xíngli", pos: "danh từ", vi: "hành lý", en: "luggage", hv: "hành lý", image: img("w-xingli"), ex: [["你的行李多吗？", "Hành lý của bạn có nhiều không?"]] },
          { zh: "丢", py: "diū", pos: "động từ", vi: "mất, làm mất", en: "lose", hv: "đu", image: img("w-diu"), ex: [["我的手机丢了。", "Tôi mất điện thoại rồi."]] },
          { zh: "箱子", py: "xiāngzi", pos: "danh từ", vi: "vali, thùng", en: "case; trunk", hv: "tương tử", image: img("w-xiangzi"), ex: [["这个箱子真大。", "Cái vali này to thật."]] },
          { zh: "号码", py: "hàomǎ", pos: "danh từ", vi: "số (điện thoại, phòng)", en: "number", hv: "hiệu mã", image: img("w-haoma"), ex: [["你的电话号码是多少？", "Số điện thoại của bạn là bao nhiêu?"]] },
          { zh: "好像", py: "hǎoxiàng", pos: "phó từ", vi: "hình như", en: "seemingly", image: img("w-haoxiang"), ex: [["他好像不在家。", "Hình như anh ấy không có nhà."]] },
          { zh: "重要", py: "zhòngyào", pos: "tính từ", vi: "quan trọng", en: "important", hv: "trọng yếu", image: img("w-zhongyao"), ex: [["这件事很重要。", "Việc này rất quan trọng."]] },
          { zh: "着急", py: "zháojí", pos: "tính từ", vi: "sốt ruột, lo lắng", en: "worried", hv: "trước cấp", image: img("w-zhaoji"), ex: [["别着急，还有时间。", "Đừng sốt ruột, vẫn còn thời gian."]] },
          { zh: "护照", py: "hùzhào", pos: "danh từ", vi: "hộ chiếu", en: "passport", hv: "hộ chiếu", image: img("w-huzhao"), ex: [["请给我看一下您的护照。", "Cho tôi xem hộ chiếu của anh."]] },
          { zh: "服务台", py: "fúwùtái", pos: "danh từ", vi: "quầy dịch vụ", en: "service desk", hv: "phục vụ đài", image: img("w-fuwutai"), ex: [["服务台在前面。", "Quầy dịch vụ ở phía trước."]] },
        ],
        grammar: [
          { title: "哪儿, 谁, 什么, 哪天: không phải để hỏi", formula: ["好像 / 找 / 吃点儿", "哪儿 / 谁 / 什么"], image: img("w-haoxiang"),
            vi: "Các từ để hỏi cũng dùng cho người, nơi, vật mình không nhớ rõ hoặc không cần nói rõ.",
            arrows: [
              { from: "我在那儿看到过。", to: "我好像在哪儿看到过。", why: "Không nhớ rõ là ở đâu." },
              { from: "我们找他问一下。", to: "我们找谁问一下吧。", why: "Hỏi ai cũng được." },
              { from: "你吃点儿饭再走吧。", to: "你吃点儿什么再走吧。", why: "Ăn gì cũng được." },
            ],
            ex: [["我们哪天一起去踢足球吧。", "Hôm nào mình cùng đi đá bóng nhé."]],
            build: [["我好像", "hình như tôi"], ["在哪儿", "ở đâu đó"], ["看到过", "từng thấy"], ["这个箱子。", "cái vali này"]], buildVi: "Hình như tôi thấy cái vali này ở đâu rồi.",
          },
        ],
        strokes: ["丢", "号"],
      },
      {
        id: "3", time: "课文 3", zh: "短头发的年轻人", tone: "duǎn tóu fa de nián qīng rén", title: "Người nào là Lý Văn?", say: "那个穿着黑衣服的短头发的年轻人？", map: "短头发的年轻人", app: "Đón người",
        place: "Ở sảnh đến, Lưu Minh và Vương Nhất Tuyết chờ đón bạn.", image: img("scene-3"), book: "Sách trang 5 đến 7",
        dialogue: [
          ["liuming", "飞机早就到了，你看见白家月他们了吗？", "Máy bay đến lâu rồi, em thấy nhóm Bạch Gia Nguyệt chưa?"],
          ["yixue", "没有，他们应该快出来了。", "Chưa, chắc họ sắp ra rồi."],
          ["liuming", "我们站到中间去吧，这样他们好找一些。", "Mình ra đứng ở giữa đi, như thế họ dễ tìm hơn."],
          ["yixue", "你看那个高个子的人是李文吗？", "Anh nhìn xem, người cao cao kia có phải Lý Văn không?"],
          ["liuming", "你说的是哪个？那个穿着黑衣服的短头发的年轻人？", "Em nói người nào? Cậu thanh niên tóc ngắn mặc áo đen kia à?"],
          ["yixue", "对，那个人就是李文！你看，家月在他后面呢。", "Đúng, người đó chính là Lý Văn! Anh nhìn kìa, Gia Nguyệt ở sau cậu ấy."],
        ],
        words: [
          { zh: "应该", py: "yīnggāi", pos: "động từ năng nguyện", vi: "nên; chắc là", en: "should", hv: "ưng cai", image: img("w-yinggai"), ex: [["他应该到家了。", "Chắc anh ấy về đến nhà rồi."]] },
          { zh: "站", py: "zhàn", pos: "động từ", vi: "đứng", en: "stand", hv: "trạm", image: img("w-zhan"), ex: [["请站在这儿。", "Mời đứng ở đây."]] },
          { zh: "中间", py: "zhōngjiān", pos: "danh từ", vi: "ở giữa", en: "middle", hv: "trung gian", image: img("w-zhongjian"), ex: [["我坐在中间。", "Tôi ngồi ở giữa."]] },
          { zh: "短", py: "duǎn", pos: "tính từ", vi: "ngắn", en: "short (in length)", hv: "đoản", image: img("w-duan"), ex: [["这条裤子太短了。", "Cái quần này ngắn quá."]] },
          { zh: "头发", py: "tóufa", pos: "danh từ", vi: "tóc", en: "hair", hv: "đầu phát", image: img("w-toufa"), ex: [["她的头发很长。", "Tóc cô ấy rất dài."]] },
          { zh: "年轻", py: "niánqīng", pos: "tính từ", vi: "trẻ", en: "young", hv: "niên khinh", image: img("w-nianqing"), ex: [["你妈妈真年轻！", "Mẹ bạn trẻ thật!"]] },
        ],
        grammar: [
          { title: "Nhiều nét tả xếp trước một người", formula: ["那个", "穿着……的", "短头发的", "人"], image: img("w-toufa"),
            vi: "Muốn tả kỹ thì xếp các nét trước danh từ: nơi chốn, đang làm gì, rồi mới đến đặc điểm. Mỗi nét có một 的.",
            arrows: [
              { from: "那个人短头发。", to: "那个短头发的人", why: "Nét tả đứng trước 人." },
              { from: "那个短头发的人", to: "那个穿着黑衣服的短头发的人", why: "Thêm việc đang làm vào trước." },
              { from: "我那件白色的新买的衣服", to: "我那件新买的白色的衣服", why: "Màu sắc đứng sát danh từ hơn.", fix: true },
            ],
            ex: [["昨天和家月一起看电影的两个人是我的朋友。", "Hai người xem phim cùng Gia Nguyệt hôm qua là bạn tôi."]],
            build: [["那个", "người … kia"], ["穿着黑衣服的", "mặc áo đen"], ["短头发的", "tóc ngắn"], ["年轻人", "thanh niên"]], buildVi: "cậu thanh niên tóc ngắn mặc áo đen kia",
          },
        ],
        strokes: ["站", "短"],
      },
      {
        id: "4", time: "课文 4", zh: "昨天我到北京了", tone: "zuó tiān wǒ dào Běi jīng le", title: "Đêm đầu ở Bắc Kinh", say: "昨天我到北京了。", map: "昨天我到北京了", app: "Nhật ký",
        place: "Trong phòng khách sạn, Lý Văn viết nhật ký.", image: img("scene-4"), book: "Sách trang 7 đến 9", letter: "Đọc nhật ký. Chạm vào từng câu để nghe.",
        dialogue: [
          ["liwen", "昨天我到北京了。", "Hôm qua mình đến Bắc Kinh rồi."],
          ["liwen", "虽然路上花了十几个小时，但是跟家月坐在一起，我觉得时间过得很快。", "Tuy đi đường mất hơn mười tiếng, nhưng ngồi cùng Gia Nguyệt nên mình thấy thời gian trôi rất nhanh."],
          ["liwen", "到机场的时候，家月发现行李箱不见了，我带她去服务台，帮助她找到了行李箱。", "Lúc đến sân bay, Gia Nguyệt phát hiện vali biến mất, mình đưa cậu ấy ra quầy dịch vụ, giúp cậu ấy tìm được vali."],
          ["liwen", "走出机场的时候，已经八点多了，我们一出来就看见了王老师的姐姐，她看起来比照片上年轻。", "Ra khỏi sân bay đã hơn tám giờ, vừa ra là thấy ngay chị của cô Vương, chị ấy trông trẻ hơn trong ảnh."],
          ["liwen", "晚上，一雪姐带我们去吃了一家很好吃的中国菜。", "Buổi tối, chị Nhất Tuyết đưa chúng mình đi ăn một quán đồ Trung Quốc rất ngon."],
        ],
        words: [
          { zh: "发现", py: "fāxiàn", pos: "động từ", vi: "phát hiện, nhận ra", en: "discover; find", hv: "phát hiện", image: img("w-faxian"), ex: [["我发现他没来。", "Tôi nhận ra anh ấy không đến."]] },
          { zh: "不见", py: "bújiàn", pos: "động từ", vi: "biến mất, không thấy đâu", en: "be lost", hv: "bất kiến", image: img("w-bujian"), ex: [["我的书不见了。", "Quyển sách của tôi biến đâu mất rồi."]] },
          { zh: "带", py: "dài", pos: "động từ", vi: "dẫn, mang theo", en: "take; bring", hv: "đới", image: img("w-dai"), ex: [["我带你去吧。", "Để tôi đưa bạn đi."]] },
          { zh: "帮助", py: "bāngzhù", pos: "động từ", vi: "giúp đỡ", en: "help", hv: "bang trợ", image: img("w-bangzhu"), ex: [["谢谢您的帮助。", "Cảm ơn anh đã giúp đỡ."]] },
          { zh: "照片", py: "zhàopiàn", pos: "danh từ", vi: "tấm ảnh", en: "photo", hv: "chiếu phiến", image: img("w-zhaopian"), ex: [["这张照片真漂亮。", "Tấm ảnh này đẹp thật."]] },
        ],
        grammar: [
        ],
        fill: [
          ["服务台___在前面，我们过去问问吧。", "应该", "Chắc quầy dịch vụ ở phía trước, mình qua hỏi nhé."],
          ["他已经到了，我们快出去___他吧。", "接", "Anh ấy đến rồi, mình mau ra đón đi."],
          ["我的护照不见了，是不是在机场___了？", "丢", "Hộ chiếu của tôi không thấy đâu, hay là mất ở sân bay rồi?"],
          ["我___了两个行李箱和一个大包，所以走得非常慢。", "带", "Tôi mang hai cái vali và một túi to nên đi rất chậm."],
          ["我___这个是你，你们长得太像了。", "以为", "Tôi cứ tưởng người này là bạn, hai người giống nhau quá."],
        ],
        look: [
          { image: img("look-1"), zh: "下午我去机场___朋友。", a: "接", vi: "Chiều nay tôi ra sân bay đón bạn." },
          { image: img("look-2"), zh: "我的行李箱___了，里面有很多重要的东西。", a: "不见", vi: "Vali của tôi biến mất rồi, bên trong có nhiều đồ quan trọng." },
          { image: img("look-3"), zh: "前面___着四个人。", a: "站", vi: "Phía trước có bốn người đang đứng." },
          { image: img("look-4"), zh: "那个穿着白衣服的___的人是小文。", a: "长头发", vi: "Người tóc dài mặc áo trắng kia là Tiểu Văn." },
        ],
        pairTitle: "Một bạn ở sân bay, một bạn ra đón",
        pair: [["我到机场了！你在哪儿？", "Mình đến sân bay rồi! Bạn ở đâu?"], ["我站在中间。你穿着什么衣服？", "Mình đứng ở giữa. Bạn mặc áo gì?"], ["我穿着黑衣服，拿着一个大箱子。", "Mình mặc áo đen, cầm một cái vali to."], ["我看见你了！你比照片上年轻。", "Mình thấy bạn rồi! Bạn trông trẻ hơn trong ảnh."]],
        strokes: ["发", "照"],
      },
    ],

    walk: {
      intro: "Từ tấm ảnh ở nhà đến cửa ra sân bay. Sáu câu, đón đủ sáu người.", got: "Đón được một người!",
      stops: [
        { time: "Ở nhà", vi: "Nói hai người trong ảnh trông hơi giống nhau.", a: "他们看上去有点儿像。", o: ["他们有点儿像看上去。","他们看去上像有点儿。"] },
        { time: "Băng chuyền", vi: "Hỏi có phải hành lý bị mất rồi không.", a: "行李是不是丢了？", o: ["行李不是丢是了？","是不是丢行李箱子？"] },
        { time: "Nhớ lại", vi: "Nói hình như mình thấy cái vali này ở đâu rồi.", a: "我好像在哪儿看到过这个箱子。", o: ["我看到过好像哪儿这个箱子。","这个箱子在哪儿好像我？"] },
        { time: "Quầy dịch vụ", vi: "An ủi bạn: đừng sốt ruột.", a: "别着急！", o: ["别重要！","很着急！"] },
        { time: "Cửa ra", vi: "Hỏi có phải bạn tóc ngắn mặc áo đen không.", a: "是那个穿着黑衣服的短头发的人吗？", o: ["是那个人穿着黑衣服短头发的吗？","是短头发黑衣服穿着的那个人吗？"] },
        { time: "Gặp nhau", vi: "Nói chị ấy trông rất trẻ.", a: "她看起来很年轻。", o: ["她年轻看起来。","她看很年轻起来。"] },
      ],
      all: "Đón đủ cả sáu người. Về nhà thôi!", some: "Đón được {n} người rồi. Đi lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Nói ai đó trông thế nào.", "他们看上去有点儿像。"],
      ["Nói hình như thấy ở đâu rồi.", "我好像在哪儿看到过。"],
      ["Tả một người trong đám đông.", "那个穿着黑衣服的短头发的年轻人。"],
      ["Báo mất đồ ở sân bay.", "我的行李箱不见了。"],
      ["Ra sân bay đón bạn.", "我去机场接你们。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Hai người đó trông hơi giống nhau.", a: "他们看上去有点儿像。", o: ["他们像看上去有点儿。","他们看有点儿上去像。"] },
      { id: "q2", l: 1, mode: "listen", say: "他比同乐高，身高有一米八。", q: "Nghe. Lý Văn cao bao nhiêu?", a: "một mét tám", o: ["một mét bảy","một mét sáu"] },
      { id: "q3", l: 1, mode: "order", q: "Trông cũng gầy hơn Đồng Lạc một chút.", a: ["看起来","也","比同乐","瘦一点儿。"] },
      { id: "q4", l: 1, mode: "mc", q: "我___你是老师，你是学生啊！", a: "以为", o: ["应该","发现"] },
      { id: "q5", l: 1, mode: "tone", say: "身高", q: "Nghe và chọn pinyin đúng.", a: "shēngāo", o: ["shēngǎo","shéngāo"] },
      { id: "q6", l: 1, mode: "tf", q: "李文比杨同乐高。", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "下个星期我们去机场___他们。", a: "接", o: ["丢","像"] },
      { id: "q8", l: 2, mode: "mc", q: "Hình như tôi thấy cái vali này ở đâu rồi.", a: "我好像在哪儿看到过这个箱子。", o: ["我在哪儿好像这个箱子看到过。","我看到过哪儿好像这个箱子。"] },
      { id: "q9", l: 2, mode: "listen", say: "是一个黑色的箱子，上面写着我的名字和电话号码。", q: "Nghe. Vali màu gì?", a: "màu đen", o: ["màu trắng","màu đỏ"] },
      { id: "q10", l: 2, mode: "order", q: "Bạn ăn chút gì rồi hãy đi.", a: ["你","吃点儿","什么","再走吧。"] },
      { id: "q11", l: 2, mode: "mc", q: "Mất vali ở sân bay thì đến đâu hỏi?", a: "服务台", o: ["火车站","商店"] },
      { id: "q12", l: 2, mode: "tone", say: "护照", q: "Nghe và chọn pinyin đúng.", a: "hùzhào", o: ["hūzhào","hùzháo"] },
      { id: "q13", l: 2, mode: "tf", q: "白家月的箱子里没有重要的东西。", a: "Sai", why: "箱子里有不少重要的东西。" },
      { id: "q14", l: 2, mode: "mc", q: "Đừng sốt ruột!", a: "别着急！", o: ["别丢了！","别重要！"] },
      { id: "q15", l: 3, mode: "mc", q: "cậu thanh niên tóc ngắn mặc áo đen kia", a: "那个穿着黑衣服的短头发的年轻人", o: ["那个年轻人的短头发穿着黑衣服","那个短头发穿着的黑衣服年轻人"] },
      { id: "q16", l: 3, mode: "listen", say: "我们站到中间去吧，这样他们好找一些。", q: "Nghe. Họ ra đứng ở đâu?", a: "ở giữa", o: ["ở phía sau","bên cạnh"] },
      { id: "q17", l: 3, mode: "order", q: "Cái áo trắng mới mua của tôi ở đâu?", a: ["我那件","新买的","白色的衣服","在哪儿？"] },
      { id: "q18", l: 3, mode: "mc", q: "她的___很长。", a: "头发", o: ["中间","护照"] },
      { id: "q19", l: 3, mode: "tone", say: "年轻", q: "Nghe và chọn pinyin đúng.", a: "niánqīng", o: ["niànqīng","niánqǐng"] },
      { id: "q20", l: 3, mode: "tf", q: "家月在李文后面。", a: "Đúng" },
      { id: "q21", l: 3, mode: "mc", q: "飞机到了，他们___快出来了。", a: "应该", o: ["以为","着急"] },
      { id: "q22", l: 4, mode: "mc", q: "Vali của tôi biến mất rồi.", a: "我的行李箱不见了。", o: ["我的行李箱见不了。","我不见行李箱的了。"] },
      { id: "q23", l: 4, mode: "listen", say: "走出机场的时候，已经八点多了。", q: "Nghe. Lúc ra khỏi sân bay là mấy giờ?", a: "hơn tám giờ", o: ["đúng tám giờ","gần bảy giờ"] },
      { id: "q24", l: 4, mode: "order", q: "Chị Nhất Tuyết đưa chúng mình đi ăn món Trung Quốc.", a: ["一雪姐","带我们","去吃","中国菜。"] },
      { id: "q25", l: 4, mode: "mc", q: "Tấm ảnh này đẹp thật!", a: "这张照片真漂亮！", o: ["这张护照真漂亮！","这个号码真漂亮！"] },
      { id: "q26", l: 4, mode: "tone", say: "发现", q: "Nghe và chọn pinyin đúng.", a: "fāxiàn", o: ["fǎxiàn","fāxiǎn"] },
      { id: "q27", l: 4, mode: "tf", q: "李文觉得时间过得很慢。", a: "Sai", why: "他觉得时间过得很快。" },
      { id: "q28", l: 4, mode: "mc", q: "谢谢您的___！", a: "帮助", o: ["发现","以为"] },
    ],

    /* the crowd: clothes, hair, then how each traveller looks (skin, trousers, height, thing in hand) */
    tops: [["黑", "áo đen", "#1a1a22"], ["白", "áo trắng", "#ffffff"], ["红", "áo đỏ", "#e8402a"], ["绿", "áo xanh lá", "#0f7a55"]],
    hairs: [["短", "tóc ngắn"], ["长", "tóc dài"]],
  };
  const U = window.PCA_UNIT;
  U.who = (t, h) => { const a = t < 0 ? "" : `穿着${U.tops[t][0]}衣服的`, b = h < 0 ? "" : `${U.hairs[h][0]}头发的`; const p = [["那个", "người … kia"], ...(a ? [[a, "mặc " + U.tops[t][1]]] : []), ...(b ? [[b, U.hairs[h][1]]] : []), ["人", ""]];
    return { parts: p.map((x) => x[0]), zh: p.map((x) => x[0]).join(""), vi: `người${h < 0 ? "" : ` ${U.hairs[h][1]}`}${t < 0 ? "" : ` mặc ${U.tops[t][1]}`} kia` }; };
  U.extraSay = [-1, 0, 1, 2, 3].flatMap((t) => [-1, 0, 1].map((h) => U.who(t, h).zh)).concat("你接谁？", "看起来很像！", "别着急！", "是那个人！", "到北京了！", "接到你们了！");
  /* one traveller, drawn in flat shapes: 160 wide, feet at y 400 */
  const S = ["#f0c39c", "#c98a5e", "#8d5a3a", "#f6d2b3"], P = ["#3a4a8c", "#6b4b2a", "#23305e", "#8b8f9c"];
  U.person = (t, h) => { const i = t * 2 + h, sk = S[(i * 3 + 1) % 4], c = U.tops[t][2], tr = P[(i + t) % 4], k = [1, .93, 1.05, .97, .9, 1.02, 1.04, .95][i], hc = ["#17131f", "#4a2a18", "#17131f", "#2a1a12", "#6b3a1c", "#17131f", "#17131f", "#3a2114"][i], sh = t === 1 ? "#d9dce6" : "rgba(0,0,0,.18)";
    const back = h ? `<path d="M46 52Q44 8 80 8t34 44l6 78q-40 16-80 0z" fill="${hc}"/>` : "", top = h ? `<path d="M50 60Q50 20 80 20q30 0 30 40-4-18-20-24-16 14-40 24z" fill="${hc}"/>` : [`<path d="M49 56Q44 12 82 12q34 0 30 44l-6-14q-26 2-44-12-6 12-13 26z" fill="${hc}"/>`, `<path d="M50 54q-8-20 6-34 20-16 44-4 18 12 10 38l-6-16q-10 2-20-8-14 12-28 8z" fill="${hc}"/>`][i % 4 ? 1 : 0];
    const bag = [`<path d="M124 268v-44h20v44" fill="none" stroke="#141b3c" stroke-width="5"/><rect x="108" y="266" width="50" height="120" rx="9" fill="#ff6a4d"/><path d="M122 280v92M134 280v92M146 280v92" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>`, "", `<path d="M30 226q-14 6-14 30" fill="none" stroke="#141b3c" stroke-width="5"/><rect x="2" y="250" width="46" height="52" rx="8" fill="#ffd13b"/>`, `<rect x="108" y="196" width="34" height="24" rx="3" fill="#8c2f39" transform="rotate(-12 125 208)"/>`, "", `<path d="M124 268v-44h20v44" fill="none" stroke="#141b3c" stroke-width="5"/><rect x="108" y="266" width="50" height="120" rx="9" fill="#23305e"/>`, `<path d="M112 210q26-8 34 6l-8 8z" fill="#fff"/>`, ""][i];
    return `<svg class="man" viewBox="0 0 160 410" style="--k:${k}" aria-hidden="true"><ellipse cx="80" cy="400" rx="56" ry="8" fill="#141b3c" fill-opacity=".18"/>${back}<path d="M54 236h52l4 156H86l-6-116-6 116H50z" fill="${tr}"/><path d="M46 388h30v12H40q0-10 6-12zM84 388h30q6 2 6 12H84z" fill="#141b3c"/><path d="M68 84h24v30H68z" fill="${sk}"/><path d="M42 122q6-16 26-18 12 12 24 0 20 2 26 18l8 62q2 24-6 40l-14-2V252H54v-30l-14 2q-8-16-6-40z" fill="${c}"/><path d="M54 150v72M106 150v72" stroke="${sh}" stroke-width="4"/><circle cx="46" cy="230" r="10" fill="${sk}"/><circle cx="114" cy="230" r="10" fill="${sk}"/><path d="M52 50q0-26 28-26t28 26v14q0 32-28 32T52 64z" fill="${sk}"/><circle cx="69" cy="62" r="3.600" fill="#141b3c"/><circle cx="91" cy="62" r="3.600" fill="#141b3c"/><path d="M71 77q9 8 18 0" fill="none" stroke="#141b3c" stroke-width="3.400" stroke-linecap="round"/>${top}${bag}</svg>`; };
  U.crowd = (t, h, tag = "span") => U.tops.flatMap((_, a) => [0, 1].map((b) => { const on = (t < 0 || t === a) && (h < 0 || h === b); return `<${tag} class="pp${on ? "" : " is-back"}${on && t >= 0 && h >= 0 ? " is-it" : ""}"${tag === "button" ? ` type="button" data-man="${a}-${b}" aria-label="${U.who(a, b).vi}"` : ""}>${U.person(a, b)}</${tag}>`; })).join("");
})();
