/* HSK 3 Lesson 4, 这家宾馆跟别的都不一样. All content of the review page and the presentation. Source: 新HSK教程 3, pages 29–37. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk3-lesson4-grassland", course: "HSK 3", lesson: "Bài 4",
      title: "这家宾馆跟别的都不一样", titlePy: "zhè jiā bīn guǎn gēn bié de dōu bù yí yàng", titleVi: "Khách sạn này không giống những chỗ khác",
      hero: "草原，我们来了！", line: "Khách sạn lều giữa thảo nguyên. Ngoài cửa có gì? Chạm để gọi từng con vật ra, hoặc cho đi chỗ khác.",
      about: "一点儿也不冷, 跟别的都不一样, 除了……以外. Trang là khách sạn lều trên thảo nguyên lúc chập tối: thêm bớt bò, dê, ngựa, trăng để nói 除了. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#2f9e57", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a yurt hotel on the grassland at nightfall", navigation: "hotel keys hanging on a rail", signature: "add or remove sheep, cows, horses and the moon; the sentence with 除了 always tells what is out there", fonts: ["Arima","LXGW WenKai GB","Andika"], palette: ["#0f3d4c","#0a2a36","#2f9e57","#ffe07a","#f0592a"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "自": "zì", "草": "cǎo", "相": "xiàng", "干": "gān", "满": "mǎn", "课文": "kè wén", "你们": "nǐ men", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "李": "Lǐ", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "老": "lǎo", "师": "shī", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "请": "qǐng", "妈妈": "mā ma", "王一雪": "Wáng Yī xuě", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "书": "shū", "三": "sān", "五": "wǔ", "六": "liù", "八": "bā", "今天": "jīn tiān", "喜欢": "xǐ huan", "不喜欢": "bù xǐ huan", "今": "jīn", "会": "huì", "新": "xīn", "真": "zhēn", "去": "qù", "哪儿": "nǎ r", "东西": "dōng xi", "非常": "fēi cháng", "怎么": "zěn me", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "电": "diàn", "影": "yǐng", "房间": "fáng jiān", "学校": "xué xiào", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "那个": "nà ge", "那": "nà", "玩": "wán", "边": "biān", "售货员": "shòu huò yuán", "水果": "shuǐ guǒ", "衣服": "yī fu", "件": "jiàn", "这件": "zhè jiàn", "怎么样": "zěn me yàng", "贵": "guì", "分": "fēn", "这家": "zhè jiā", "电影": "diàn yǐng", "这个": "zhè ge", "水": "shuǐ", "衣": "yī", "果": "guǒ", "中": "zhōng", "我们": "wǒ men", "他": "tā", "还": "hái", "忙": "máng", "和": "hé", "没有": "méi yǒu", "呢": "ne", "星期": "xīng qī", "饭": "fàn", "他们": "tā men", "坐": "zuò", "里": "li", "上": "shàng", "到": "dào", "唱": "chàng", "歌": "gē", "时候": "shí hou", "找": "zhǎo", "车": "chē", "弟弟": "dì di", "对": "duì", "要": "yào", "学生们": "xué shēng men", "觉": "jiào", "床": "chuáng", "一飞": "Yī fēi", "高": "gāo", "杨": "Yáng", "工作": "gōng zuò", "休息": "xiū xi", "同乐": "Tóng lè", "半": "bàn", "下": "xià", "外": "wài", "漂亮": "piào liang", "工": "gōng", "这里": "zhè lǐ", "了": "le", "觉得": "jué de", "冷": "lěng", "来": "lái", "喝": "hē", "热": "rè", "看看": "kàn kan", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "月": "yuè", "一下": "yí xià", "服务员": "fú wù yuán", "给": "gěi", "茶": "chá", "中国": "Zhōng guó", "国": "guó", "明天": "míng tiān", "星期六": "xīng qī liù", "火车": "huǒ chē", "写": "xiě", "都": "dōu", "字": "zì", "汉字": "Hàn zì", "火": "huǒ", "早": "zǎo", "晚": "wǎn", "上午": "shàng wǔ", "很多": "hěn duō", "同学们": "tóng xué men", "飞机": "fēi jī", "小时": "xiǎo shí", "机场": "jī chǎng", "住": "zhù", "飞": "fēi", "时": "shí", "点儿": "diǎn r", "没关系": "méi guān xi", "姓": "xìng", "叫": "jiào", "现在": "xiàn zài", "分钟": "fēn zhōng", "一天": "yì tiān", "钟": "zhōng", "只": "zhī", "第": "dì", "第一": "dì yī", "游": "yóu", "间": "jiān", "介": "jiè", "思": "si", "就": "jiù", "让": "ràng", "次": "cì", "旅游": "lǚ yóu", "已经": "yǐ jīng", "介绍": "jiè shào", "意思": "yì si", "是的": "shì de", "过": "guò", "教": "jiào", "但": "dàn", "啊": "a", "走": "zǒu", "起": "qǐ", "样": "yàng", "拿": "ná", "看过": "kàn guo", "面": "miàn", "快": "kuài", "准备": "zhǔn bèi", "刘爷爷": "Liú yé ye", "得": "de", "但是": "dàn shì", "路": "lù", "咖啡": "kā fēi", "门": "mén", "笔": "bǐ", "下次": "xià cì", "这次": "zhè cì", "别": "bié", "休": "xiū", "息": "xi", "服": "fú", "从": "cóng", "离": "lí", "着": "zhe", "儿": "ér", "情": "qíng", "出": "chū", "每": "měi", "每天": "měi tiān", "等": "děng", "乐": "lè", "是个": "shì gè", "累": "lèi", "漂": "piào", "十点": "shí diǎn", "房": "fáng", "跳": "tiào", "舞": "wǔ", "远": "yuǎn", "黑": "hēi", "包": "bāo", "位": "wèi", "不远": "bù yuǎn", "票": "piào", "忘": "wàng", "想到": "xiǎng dào", "的时候": "de shí hou", "太多": "tài duō", "蛋糕": "dàn gāo", "肉": "ròu", "真好": "zhēn hǎo", "坏": "huài", "坏了": "huài le", "等一下": "děng yí xià", "早就": "zǎo jiù", "行李": "xíng li", "着急": "zháo jí", "带": "dài", "行": "xíng", "又": "yòu", "好久": "hǎo jiǔ", "服务": "fú wù", "热情": "rè qíng", "用": "yòng", "选": "xuǎn", "箱": "xiāng", "累坏了": "lèi huài le", "还有": "hái yǒu", "咱们": "zán men", "层": "céng", "关": "guān", "搬家": "bān jiā", "才": "cái", "搬": "bān",
      "跟": "gēn", "这匹马": "zhè pǐ mǎ", "玩玩": "wán wan", "几天": "jǐ tiān", "住几天": "zhù jǐ tiān", "有点儿": "yǒu diǎn r", "一点儿": "yì diǎn r", "海边": "hǎi biān", "骑马": "qí mǎ", "羊肉": "yáng ròu", "有意思": "yǒu yì si", "出去": "chū qù", "机票": "jī piào", "买好": "mǎi hǎo", "选好": "xuǎn hǎo", "看见": "kàn jiàn", "出门": "chū mén", "一出门": "yì chū mén", "别忘了": "bié wàng le", "忘带": "wàng dài", "忘了": "wàng le", "拿上": "ná shang", "不用": "bú yòng", "不会": "bú huì", "一刻": "yí kè", "十点一刻": "shí diǎn yí kè", "新买的": "xīn mǎi de", "不好意思": "bù hǎo yì si", "久等": "jiǔ děng", "小李": "Xiǎo Lǐ", "姓李": "xìng Lǐ", "行李箱": "xíng li xiāng", "自己": "zì jǐ", "一层": "yì céng", "休息休息": "xiū xi xiū xi", "两位": "liǎng wèi", "第一天": "dì yī tiān", "没想到": "méi xiǎng dào", "路上": "lù shang", "天已经黑了": "tiān yǐ jīng hēi le", "起床": "qǐ chuáng", "又大又干净": "yòu dà yòu gān jìng", "一件": "yí jiàn", "一个": "yí gè", "一只": "yì zhī", "不想": "bù xiǎng", "不冷": "bù lěng", "不贵": "bú guì", "不一样": "bù yí yàng", "一样高": "yí yàng gāo", "一样大": "yí yàng dà", "唱歌": "chàng gē", "跳舞": "tiào wǔ", "只有": "zhǐ yǒu", "外面": "wài mian", "什么都有": "shén me dōu yǒu", "什么也没有": "shén me yě méi yǒu", "都不会": "dōu bú huì", "三十分钟": "sān shí fēn zhōng", "晚饭": "wǎn fàn", "手机": "shǒu jī", "兴趣": "xìng qù", "假期": "jià qī", "海": "hǎi", "草原": "cǎo yuán", "主意": "zhǔ yi", "骑": "qí", "马": "mǎ", "羊": "yáng", "月亮": "yuè liang", "一定": "yí dìng", "刻": "kè", "起飞": "qǐ fēi", "宾馆": "bīn guǎn", "特别": "tè bié", "别的": "bié de", "一样": "yí yàng", "牛": "niú", "相机": "xiàng jī", "欢迎": "huān yíng", "司机": "sī jī", "晚点": "wǎn diǎn", "久": "jiǔ", "除了": "chú le", "以外": "yǐ wài", "先": "xiān", "一直": "yì zhí", "干净": "gān jìng", "满意": "mǎn yì",
    },

    cast: {
      tongle: { zh: "杨同乐", vi: "Dương Đồng Lạc", image: "../_cast/assets/img/face-tongle.webp", voice: "zh-CN-YunxiNeural" },
      wang: { zh: "王一飞", vi: "cô Vương", image: "../_cast/assets/img/face-wang.webp", voice: "zh-CN-XiaoxiaoNeural" },
      driver: { zh: "小李", vi: "Tiểu Lý", image: "../_cast/assets/img/face-driver.webp", voice: "zh-CN-YunjianNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "草原一点儿也不冷", tone: "cǎo yuán yì diǎn r yě bù lěng", title: "Đi đâu chơi?", say: "草原一点儿也不冷。", map: "草原一点儿也不冷", app: "Kỳ nghỉ",
        place: "Trong phòng khách nhà Vương Nhất Phi, Dương Đồng Lạc và cô nói chuyện.", image: img("scene-1"), book: "Sách trang 30 và 31",
        dialogue: [
          ["tongle", "这个假期咱们去哪儿玩玩吧。", "Kỳ nghỉ này mình đi đâu chơi đi."],
          ["wang", "好啊，你想去哪儿，咱们就去哪儿。", "Được đấy, anh muốn đi đâu thì mình đi đấy."],
          ["tongle", "你喜欢海，找个海边住几天，怎么样？", "Em thích biển mà, tìm chỗ gần biển ở mấy ngày, thế nào?"],
          ["wang", "现在去海边有点儿冷。", "Bây giờ ra biển thì hơi lạnh."],
          ["tongle", "那去草原吧？草原一点儿也不冷。", "Thế đi thảo nguyên nhé? Thảo nguyên không lạnh chút nào."],
          ["wang", "这个主意好！我好久没骑马了。", "Ý này hay! Lâu lắm rồi em chưa cưỡi ngựa."],
          ["tongle", "对，在草原上骑马、吃羊肉、看月亮，一定很有意思。", "Đúng rồi, trên thảo nguyên cưỡi ngựa, ăn thịt cừu, ngắm trăng, chắc chắn rất thú vị."],
        ],
        words: [
          { zh: "假期", py: "jiàqī", pos: "danh từ", vi: "kỳ nghỉ", en: "vacation", hv: "giả kỳ", image: img("w-jiaqi"), ex: [["这个假期我想去旅游。", "Kỳ nghỉ này tôi muốn đi du lịch."]] },
          { zh: "海", py: "hǎi", pos: "danh từ", vi: "biển", en: "sea", hv: "hải", image: img("w-hai"), ex: [["我喜欢看海。", "Tôi thích ngắm biển."]] },
          { zh: "草原", py: "cǎoyuán", pos: "danh từ", vi: "thảo nguyên", en: "grassland", hv: "thảo nguyên", image: img("w-caoyuan"), ex: [["草原真漂亮！", "Thảo nguyên đẹp thật!"]] },
          { zh: "主意", py: "zhǔyi", pos: "danh từ", vi: "ý kiến, ý hay", en: "idea", hv: "chủ ý", image: img("w-zhuyi"), ex: [["这是个好主意。", "Đây là một ý hay."]] },
          { zh: "骑", py: "qí", pos: "động từ", vi: "cưỡi, đi (xe đạp, ngựa)", en: "ride", hv: "kỵ", image: img("w-qi"), ex: [["我骑自行车去学校。", "Tôi đi xe đạp đến trường."]] },
          { zh: "马", py: "mǎ", pos: "danh từ", vi: "ngựa", en: "horse", hv: "mã", image: img("w-ma"), ex: [["这匹马很高。", "Con ngựa này rất cao."]] },
          { zh: "羊", py: "yáng", pos: "danh từ", vi: "cừu, dê", en: "sheep; goat", hv: "dương", image: img("w-yang"), ex: [["草原上有很多羊。", "Trên thảo nguyên có nhiều cừu."]] },
          { zh: "月亮", py: "yuèliang", pos: "danh từ", vi: "mặt trăng", en: "moon", image: img("w-yueliang"), ex: [["今天的月亮真大。", "Trăng hôm nay to thật."]] },
          { zh: "一定", py: "yídìng", pos: "phó từ", vi: "nhất định, chắc chắn", en: "certainly", hv: "nhất định", image: img("w-yiding"), ex: [["我明天一定来。", "Mai tôi nhất định đến."]] },
        ],
        grammar: [
          { title: "一……也/都 + 不/没: không … chút nào", formula: ["一 + lượng từ / 一点儿", "也 / 都", "不 / 没"], image: img("w-caoyuan"),
            vi: "Muốn nói không có gì hết, đặt 一 (hoặc 一点儿) lên trước, rồi 也 hoặc 都, rồi mới phủ định.",
            arrows: [
              { from: "她不想买衣服。", to: "她一件衣服都不想买。", why: "Một bộ cũng không." },
              { from: "草原不冷。", to: "草原一点儿也不冷。", why: "Với tính từ dùng 一点儿." },
              { from: "我没看过一个中国电影也。", to: "我一个中国电影也没看过。", why: "一个中国电影 phải đứng trước 也没.", fix: true },
            ],
            ex: [["他们一点儿也没着急。", "Họ không sốt ruột chút nào."]],
            build: [["我", "tôi"], ["一点儿东西", "một chút đồ"], ["也", "cũng"], ["不想吃。", "không muốn ăn"]], buildVi: "Tôi chẳng muốn ăn chút gì.",
          },
        ],
        chain: { frame: "今天一点儿也不___。", vi: "Đổi tính từ.", title: "Không … chút nào", items: [["冷", "Hôm nay không lạnh chút nào."], ["热", "Hôm nay không nóng chút nào."], ["忙", "Hôm nay không bận chút nào."], ["累", "Hôm nay không mệt chút nào."]] },
        strokes: ["羊", "马"],
      },
      {
        id: "2", time: "课文 2", zh: "跟别的都不一样", tone: "gēn bié de dōu bù yí yàng", title: "Khách sạn đặc biệt", say: "这家宾馆跟别的都不一样。", map: "跟别的都不一样", app: "Khách sạn",
        place: "Trong phòng khách, Dương Đồng Lạc và Vương Nhất Phi nói chuyện.", image: img("scene-2"), book: "Sách trang 31 đến 33",
        dialogue: [
          ["tongle", "出去玩的机票买好了吗？", "Vé máy bay đi chơi mua xong chưa?"],
          ["wang", "买好了。星期六上午十点一刻起飞。", "Mua rồi. Mười giờ mười lăm sáng thứ bảy cất cánh."],
          ["tongle", "宾馆也选好了吗？", "Khách sạn cũng chọn xong rồi à?"],
          ["wang", "是的，这家宾馆很特别，跟别的都不一样，一出门就能看见牛和羊！", "Vâng, khách sạn này đặc biệt lắm, không giống những chỗ khác, vừa ra cửa là thấy bò với cừu!"],
          ["tongle", "太好了！你看看要带什么东西？", "Tuyệt quá! Em xem cần mang những gì?"],
          ["wang", "我们不用带太多东西，别忘了拿上新买的相机。", "Mình không cần mang nhiều đồ đâu, đừng quên cầm cái máy ảnh mới mua."],
          ["tongle", "一定不会忘带的。我现在就去准备行李。", "Chắc chắn không quên đâu. Giờ anh đi chuẩn bị hành lý luôn."],
        ],
        words: [
          { zh: "刻", py: "kè", pos: "lượng từ", vi: "khắc, mười lăm phút", en: "quarter", hv: "khắc", image: img("w-ke"), ex: [["现在八点一刻。", "Bây giờ là tám giờ mười lăm."]] },
          { zh: "起飞", py: "qǐfēi", pos: "động từ", vi: "cất cánh", en: "take off", hv: "khởi phi", image: img("w-qifei"), ex: [["飞机几点起飞？", "Máy bay mấy giờ cất cánh?"]] },
          { zh: "宾馆", py: "bīnguǎn", pos: "danh từ", vi: "khách sạn", en: "hotel", hv: "tân quán", image: img("w-binguan"), ex: [["我们住这家宾馆。", "Chúng tôi ở khách sạn này."]] },
          { zh: "特别", py: "tèbié", pos: "tính từ, phó từ", vi: "đặc biệt; vô cùng", en: "special; especially", hv: "đặc biệt", image: img("w-tebie"), ex: [["这件衣服很特别。", "Bộ quần áo này rất đặc biệt."]] },
          { zh: "别的", py: "biéde", pos: "đại từ", vi: "cái khác, người khác", en: "other", image: img("w-biede"), ex: [["你还想要别的吗？", "Bạn còn muốn gì khác không?"]] },
          { zh: "一样", py: "yíyàng", pos: "tính từ", vi: "giống nhau, như nhau", en: "the same", hv: "nhất dạng", image: img("w-yiyang"), ex: [["我们的包一样。", "Túi của chúng tôi giống nhau."]] },
          { zh: "牛", py: "niú", pos: "danh từ", vi: "bò", en: "cattle", hv: "ngưu", image: img("w-niu"), ex: [["牛在吃草。", "Bò đang ăn cỏ."]] },
          { zh: "相机", py: "xiàngjī", pos: "danh từ", vi: "máy ảnh", en: "camera", hv: "tướng cơ", image: img("w-xiangji"), ex: [["这是我的新相机。", "Đây là máy ảnh mới của tôi."]] },
        ],
        grammar: [
          { title: "A 跟 B 一样 / 不一样: giống, khác", formula: ["A", "跟", "B", "(不)一样", "(tính từ)"], image: img("w-yiyang"),
            vi: "Muốn nói giống ở điểm nào thì thêm tính từ sau 一样. Phủ định đặt 不 ngay trước 一样.",
            arrows: [
              { from: "他的手机，我的手机", to: "他的手机跟我的一样。", why: "Hai cái giống nhau." },
              { from: "这个房间大，那个房间也大。", to: "这个房间跟那个房间一样大。", why: "Giống ở độ lớn." },
              { from: "这家宾馆不跟别的一样。", to: "这家宾馆跟别的不一样。", why: "不 đứng sát 一样.", fix: true },
            ],
            ex: [["弟弟跟我一样高。", "Em trai cao bằng tôi."]],
            build: [["这家宾馆", "khách sạn này"], ["跟", "với"], ["别的", "chỗ khác"], ["都不一样。", "đều không giống"]], buildVi: "Khách sạn này không giống những chỗ khác.",
          },
        ],
        strokes: ["牛", "相"],
      },
      {
        id: "3", time: "课文 3", zh: "除了行李箱以外", tone: "chú le xíng li xiāng yǐ wài", title: "Gặp tài xế", say: "除了这个行李箱以外，还有别的东西吗？", map: "除了行李箱以外", app: "Sân bay",
        place: "Ở sân bay, Dương Đồng Lạc và Vương Nhất Phi gặp anh tài xế đã đặt trước.", image: img("scene-3"), book: "Sách trang 33 và 34",
        dialogue: [
          ["driver", "欢迎你们！我是你们的司机，我姓李，叫我小李就可以。", "Chào mừng anh chị! Em là tài xế của anh chị, em họ Lý, cứ gọi em là Tiểu Lý."],
          ["tongle", "您好！不好意思，飞机晚点了，让您久等了。", "Chào anh! Ngại quá, máy bay trễ giờ, để anh đợi lâu rồi."],
          ["driver", "没关系。除了这个行李箱以外，还有别的东西吗？", "Không sao ạ. Ngoài cái va li này còn đồ gì khác không?"],
          ["tongle", "还有一个包，我自己拿就可以。", "Còn một cái túi, tôi tự cầm là được."],
          ["driver", "车在一层，请跟我来。", "Xe ở tầng một, mời anh chị theo em."],
          ["wang", "我们住的宾馆离机场远吗？", "Khách sạn chúng tôi ở có xa sân bay không?"],
          ["driver", "不远，三十分钟就能到。两位到了可以先休息休息，晚饭的时候我叫你们。", "Không xa, ba mươi phút là đến. Đến nơi anh chị nghỉ ngơi trước đã, đến bữa tối em gọi."],
        ],
        words: [
          { zh: "欢迎", py: "huānyíng", pos: "động từ", vi: "chào mừng, hoan nghênh", en: "welcome", hv: "hoan nghênh", image: img("w-huanying"), ex: [["欢迎你来我家。", "Chào mừng bạn đến nhà tôi."]] },
          { zh: "司机", py: "sījī", pos: "danh từ", vi: "tài xế", en: "driver", hv: "tư cơ", image: img("w-siji"), ex: [["司机在车里等我们。", "Tài xế đợi chúng tôi trong xe."]] },
          { zh: "晚点", py: "wǎndiǎn", pos: "động từ", vi: "trễ giờ (tàu, máy bay)", en: "be late", hv: "vãn điểm", image: img("w-wandian"), ex: [["火车晚点了。", "Tàu hỏa trễ giờ rồi."]] },
          { zh: "久", py: "jiǔ", pos: "tính từ", vi: "lâu", en: "long (time)", hv: "cửu", image: img("w-jiu"), ex: [["你等了多久？", "Bạn đợi bao lâu rồi?"]] },
          { zh: "除了", py: "chúle", pos: "giới từ", vi: "trừ, ngoài", en: "besides; except", hv: "trừ liễu", image: img("w-chule"), ex: [["除了他，大家都来了。", "Trừ cậu ấy, mọi người đều đến rồi."]] },
          { zh: "以外", py: "yǐwài", pos: "danh từ", vi: "ngoài ra", en: "other than", hv: "dĩ ngoại", image: img("w-yiwai"), ex: [["除了书以外，我还买了笔。", "Ngoài sách ra tôi còn mua bút."]] },
          { zh: "先", py: "xiān", pos: "phó từ", vi: "trước, trước tiên", en: "first", hv: "tiên", image: img("w-xian"), ex: [["你先吃，我等一下。", "Bạn ăn trước đi, tôi đợi một lát."]] },
        ],
        grammar: [
          { title: "除了……以外: trừ ra hay ngoài ra", formula: ["除了 A 以外", "都 → trừ A", "还 / 也 → thêm A"], image: img("w-chule"),
            vi: "Nhìn từ phía sau: có 都 thì A bị loại ra, có 还 hoặc 也 thì A cũng được tính. 以外 bỏ đi được.",
            arrows: [
              { from: "大家都在玩手机，我没玩。", to: "除了我以外，大家都在玩手机。", why: "都: tôi không chơi." },
              { from: "他喜欢唱歌，也喜欢跳舞。", to: "除了唱歌以外，他也喜欢跳舞。", why: "也: thích cả hai." },
              { from: "除了这个汉字，别的汉字我会写。", to: "除了这个汉字，别的汉字我都会写。", why: "Trừ ra thì phải có 都.", fix: true },
            ],
            ex: [["除了咖啡以外，妈妈还喜欢喝茶。", "Ngoài cà phê mẹ còn thích uống trà."]],
            build: [["除了", "ngoài"], ["这个行李箱", "cái va li này"], ["以外，", "ra"], ["还有", "còn có"], ["别的东西吗？", "đồ khác không"]], buildVi: "Ngoài cái va li này còn đồ gì khác không?",
          },
        ],
        strokes: ["先", "久"],
      },
      {
        id: "4", time: "课文 4", zh: "旅游的第一天", tone: "lǚ yóu de dì yī tiān", title: "Nhật ký ngày đầu", say: "今天是我们旅游的第一天。", map: "旅游的第一天", app: "Nhật ký",
        place: "Trong phòng khách sạn, Vương Nhất Phi đang viết nhật ký.", image: img("scene-4"), book: "Sách trang 35 đến 37", letter: "nhật ký",
        dialogue: [
          ["wang", "今天是我们旅游的第一天。我们很早就起床去机场了，没想到飞机晚点了。", "Hôm nay là ngày đầu chuyến du lịch của chúng tôi. Chúng tôi dậy từ sớm ra sân bay, không ngờ máy bay trễ giờ."],
          ["wang", "我们到的时候，天已经黑了，但是司机小李一直在机场等我们，一点儿也没着急。", "Lúc chúng tôi đến trời đã tối, nhưng tài xế Tiểu Lý vẫn luôn đợi ở sân bay, không sốt ruột chút nào."],
          ["wang", "他特别热情，路上给我们介绍了很多东西，还准备了水果。", "Anh ấy vô cùng nhiệt tình, trên đường giới thiệu cho chúng tôi rất nhiều thứ, còn chuẩn bị cả trái cây."],
          ["wang", "宾馆的房间跟我想的一样漂亮，又大又干净，我非常满意。", "Phòng khách sạn đẹp đúng như tôi nghĩ, vừa rộng vừa sạch, tôi rất hài lòng."],
        ],
        words: [
          { zh: "一直", py: "yìzhí", pos: "phó từ", vi: "luôn, suốt", en: "all along", hv: "nhất trực", image: img("w-yizhi"), ex: [["他一直在等你。", "Anh ấy vẫn luôn đợi bạn."]] },
          { zh: "干净", py: "gānjìng", pos: "tính từ", vi: "sạch sẽ", en: "clean", hv: "can tịnh", image: img("w-ganjing"), ex: [["这个房间很干净。", "Căn phòng này rất sạch."]] },
          { zh: "满意", py: "mǎnyì", pos: "động từ", vi: "hài lòng", en: "be satisfied", hv: "mãn ý", image: img("w-manyi"), ex: [["老师对我很满意。", "Thầy cô rất hài lòng về tôi."]] },
        ],
        grammar: [
        ],
        fill: [
          ["已经八点一___了，快起床吧。", "刻", "Đã tám giờ mười lăm rồi, dậy mau đi."],
          ["飞机晚点了，小李在机场等了很___。", "久", "Máy bay trễ giờ, Tiểu Lý đợi ở sân bay rất lâu."],
          ["我对这里的服务非常___，下次还会再来。", "满意", "Tôi rất hài lòng về phục vụ ở đây, lần sau sẽ lại đến."],
          ["我们这次住的宾馆很___，跟别的都不一样。", "特别", "Khách sạn lần này rất đặc biệt, không giống chỗ khác."],
          ["我们搬家了，___你来我们的新家玩。", "欢迎", "Chúng tôi chuyển nhà rồi, mời bạn đến nhà mới chơi."],
        ],
        look: [
          { image: img("look-1"), zh: "每天除了工作，___是工作，累坏了！", a: "还", vi: "Ngày nào ngoài làm việc vẫn là làm việc, mệt quá!" },
          { image: img("look-2"), zh: "咱们去草原吧，这个___真好！", a: "主意", vi: "Mình đi thảo nguyên đi, ý này hay thật!" },
          { image: img("look-3"), zh: "从这个房间能看见___，太漂亮了！", a: "海", vi: "Từ phòng này nhìn thấy biển, đẹp quá!" },
          { image: img("look-4"), zh: "我们的飞机___了三个多小时。", a: "晚点", vi: "Máy bay của chúng tôi trễ hơn ba tiếng." },
        ],
        pairTitle: "Kỳ nghỉ này đi đâu?",
        pair: [["这个假期你想去哪儿玩？", "Kỳ nghỉ này bạn muốn đi đâu chơi?"], ["我想去海边，你呢？", "Mình muốn ra biển, còn bạn?"], ["除了海边以外，我还想去草原。", "Ngoài biển ra mình còn muốn đi thảo nguyên."], ["好主意！草原一定很漂亮。", "Ý hay! Thảo nguyên chắc chắn rất đẹp."]],
        strokes: ["干", "满"],
      },
    ],

    walk: {
      intro: "Từ nhà ra thảo nguyên, sáu chặng. Mỗi câu đúng gọi được một con cừu về lều.", got: "Một con cừu nữa về rồi!",
      stops: [
        { time: "Ở nhà", vi: "Khen một ý hay.", a: "这个主意好！", o: ["这好主意个！","主意这个好！"] },
        { time: "Chọn chỗ chơi", vi: "Nói thảo nguyên không lạnh chút nào.", a: "草原一点儿也不冷。", o: ["草原也不冷一点儿。","草原不一点儿也冷。"] },
        { time: "Đặt phòng", vi: "Nói khách sạn này không giống những chỗ khác.", a: "这家宾馆跟别的都不一样。", o: ["这家宾馆不跟别的都一样。","这家宾馆都别的不一样跟。"] },
        { time: "Sân bay", vi: "Xin lỗi vì để người ta đợi lâu.", a: "不好意思，让您久等了。", o: ["不好意思，您让久等了。","不好意思，您等久让了。"] },
        { time: "Lấy hành lý", vi: "Hỏi ngoài va li này còn đồ khác không.", a: "除了这个行李箱以外，还有别的东西吗？", o: ["除了这个行李箱以外，都有别的东西吗？","这个行李箱除了以外，还有别的东西吗？"] },
        { time: "Vào phòng", vi: "Nói mình rất hài lòng.", a: "我非常满意。", o: ["我非常很满意。","我满意非常。"] },
      ],
      all: "Đủ sáu con cừu. Ngủ ngon nhé!", some: "Mới gọi được {n} con cừu. Đi lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Nói không có gì, không chút nào.", "我一点儿也不冷。"],
      ["So sánh giống và khác.", "弟弟跟我一样高。"],
      ["Nói trừ ra hoặc thêm vào với 除了.", "除了我以外，大家都来了。"],
      ["Bàn chuyến đi chơi.", "这个假期咱们去哪儿玩？"],
      ["Khen chỗ ở.", "房间又大又干净，我非常满意。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Thảo nguyên không lạnh chút nào.", a: "草原一点儿也不冷。", o: ["草原不冷一点儿也。","草原也一点儿不冷吗。"] },
      { id: "q2", l: 1, mode: "listen", say: "这个主意好！我好久没骑马了。", q: "Nghe. Đã lâu cô ấy chưa làm gì?", a: "cưỡi ngựa", o: ["ra biển","ăn thịt cừu"] },
      { id: "q3", l: 1, mode: "order", q: "Tôi chưa xem phim Trung Quốc nào.", a: ["我","一个","中国电影","也","没看过。"] },
      { id: "q4", l: 1, mode: "mc", q: "我好久没___马了。", a: "骑", o: ["坐","走"] },
      { id: "q5", l: 1, mode: "tone", say: "草原", q: "Nghe và chọn pinyin đúng.", a: "cǎoyuán", o: ["cāoyuán","cǎoyuàn"] },
      { id: "q6", l: 1, mode: "tf", q: "王一飞想去海边住几天。", a: "Sai", why: "她觉得现在去海边有点儿冷。" },
      { id: "q7", l: 1, mode: "mc", q: "Con nào có lông trắng xù?", a: "羊", o: ["马","牛"] },
      { id: "q8", l: 2, mode: "mc", q: "Em trai cao bằng tôi.", a: "弟弟跟我一样高。", o: ["弟弟一样我高。","弟弟跟我高一样。"] },
      { id: "q9", l: 2, mode: "listen", say: "星期六上午十点一刻起飞。", q: "Nghe. Máy bay cất cánh lúc nào?", a: "thứ bảy, 10 giờ 15", o: ["thứ bảy, 10 giờ","chủ nhật, 10 giờ 15"] },
      { id: "q10", l: 2, mode: "order", q: "Phòng này rộng bằng phòng kia.", a: ["这个房间","跟","那个房间","一样","大。"] },
      { id: "q11", l: 2, mode: "mc", q: "8:15", a: "八点一刻", o: ["八点半","八点五分"] },
      { id: "q12", l: 2, mode: "tone", say: "宾馆", q: "Nghe và chọn pinyin đúng.", a: "bīnguǎn", o: ["bǐnguǎn","bīnguān"] },
      { id: "q13", l: 2, mode: "tf", q: "这家宾馆一出门就能看见牛和羊。", a: "Đúng" },
      { id: "q14", l: 2, mode: "mc", q: "别忘了拿上新买的___。", a: "相机", o: ["司机","飞机"] },
      { id: "q15", l: 3, mode: "mc", q: "Ngoài hát ra anh ấy cũng thích nhảy.", a: "除了唱歌以外，他也喜欢跳舞。", o: ["除了唱歌以外，他都不喜欢跳舞。","唱歌除了以外，他也喜欢跳舞。"] },
      { id: "q16", l: 3, mode: "listen", say: "除了我以外，大家都在玩手机。", q: "Nghe. Ai không chơi điện thoại?", a: "tôi", o: ["mọi người","không ai cả"] },
      { id: "q17", l: 3, mode: "order", q: "Trừ chữ này, những chữ khác tôi đều biết viết.", a: ["除了","这个汉字，","别的汉字","我都","会写。"] },
      { id: "q18", l: 3, mode: "mc", q: "Để anh đợi lâu rồi.", a: "让您久等了。", o: ["您让久等了。","您等我久。"] },
      { id: "q19", l: 3, mode: "tone", say: "欢迎", q: "Nghe và chọn pinyin đúng.", a: "huānyíng", o: ["huányíng","huānyǐng"] },
      { id: "q20", l: 3, mode: "tf", q: "宾馆离机场很远。", a: "Sai", why: "三十分钟就能到。" },
      { id: "q21", l: 3, mode: "mc", q: "你们___休息休息，晚饭的时候我叫你们。", a: "先", o: ["久","才"] },
      { id: "q22", l: 4, mode: "mc", q: "Anh ấy vẫn luôn đợi chúng tôi ở sân bay.", a: "他一直在机场等我们。", o: ["他在一直机场等我们。","他等我们一直机场在。"] },
      { id: "q23", l: 4, mode: "listen", say: "宾馆的房间又大又干净，我非常满意。", q: "Nghe. Căn phòng thế nào?", a: "rộng và sạch", o: ["nhỏ nhưng đẹp","cũ và lạnh"] },
      { id: "q24", l: 4, mode: "order", q: "Phòng khách sạn đẹp đúng như tôi nghĩ.", a: ["宾馆的房间","跟","我想的","一样","漂亮。"] },
      { id: "q25", l: 4, mode: "mc", q: "房间很___，我很喜欢。", a: "干净", o: ["晚点","一直"] },
      { id: "q26", l: 4, mode: "tone", say: "满意", q: "Nghe và chọn pinyin đúng.", a: "mǎnyì", o: ["mānyì","mǎnyí"] },
      { id: "q27", l: 4, mode: "tf", q: "他们到的时候天已经黑了。", a: "Đúng" },
      { id: "q28", l: 4, mode: "mc", q: "他给我们准备了___。", a: "水果", o: ["蛋糕","羊肉"] },
    ],

    /* what can be out there; the sentence comes from how many are there */
    out: [["羊", "cừu"], ["牛", "bò"], ["马", "ngựa"], ["月亮", "mặt trăng"]],
  };
  const U = window.PCA_UNIT;
  U.see = (s) => { const on = U.out.filter((_, i) => s[i]), off = U.out.filter((_, i) => !s[i]), n = on.length;
    return n === 4 ? ["外面什么都有！", "Ngoài kia có đủ cả!"] : n === 3 ? [`除了${off[0][0]}以外，别的都有。`, `Trừ ${off[0][1]} ra, những thứ khác đều có.`] : n === 2 ? [`除了${on[0][0]}以外，还有${on[1][0]}。`, `Ngoài ${on[0][1]} ra còn có ${on[1][1]}.`] : n === 1 ? [`外面只有${on[0][0]}。`, `Ngoài kia chỉ có ${on[0][1]}.`] : ["外面什么也没有。", "Ngoài kia chẳng có gì."]; };
  U.states = Array.from({ length: 16 }, (_, k) => [0, 1, 2, 3].map((i) => k >> i & 1));
  U.extraSay = [...U.states.map((s) => U.see(s)[0]), "一点儿也不冷！", "跟别的都不一样！", "还有别的东西吗？", "旅游的第一天！", "草原，我们来了！", "外面有什么？", "请跟我来！"];
  const sheep = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-24 14h7v26h-7zM12 14h7v26h-7z" fill="#3b2b25"/><path d="M-40-2q-6-16 10-20 6-14 20-8 12-10 22 0 16-2 16 12 10 10-2 20-4 12-18 8-10 8-20 1-14 6-20-3-10 0-8-10z" fill="#fff7ea"/><path d="M28-12q18-6 22 8 2 14-12 14-14-2-10-22z" fill="#3b2b25"/><path d="M30-12q-10-2-12 6 8 4 14 0z" fill="#3b2b25"/><circle cx="42" cy="-3" r="2.600" fill="#fff"/></g>`;
  const cow = `<g transform="translate(420 386)"><path d="M-66 30h12v52h-12zM-40 34h12v48h-12zM26 34h12v48H26zM52 30h12v52H52z" fill="#6b3418"/><path d="M-78-24q0-16 18-16H56q22 0 22 20v34q0 26-26 26h-104q-26 0-26-26z" fill="#a9562c"/><path d="M-50-40h44q6 28-18 30-26 2-26-30zM20 40q-4-26 20-28 22 0 24 22-6 6-14 6z" fill="#fff7ea"/><path d="M-78-22q-14 20-8 50" fill="none" stroke="#6b3418" stroke-width="5" stroke-linecap="round"/><path d="M66-50q30-10 42 10l10 32q0 14-16 14H86q-18-8-20-26z" fill="#a9562c"/><path d="M100-14h20q4 20-12 20-14-2-8-20z" fill="#f3c7ae"/><path d="M72-48q-8-14 2-22M98-52q10-10 6-22" fill="none" stroke="#fff7ea" stroke-width="6" stroke-linecap="round"/><circle cx="94" cy="-28" r="4" fill="#2a1710"/></g>`;
  const horse = `<g transform="translate(630 340)"><path d="M-62 30h12l-4 74h-12zM-38 34h12l2 70h-12zM22 34h12l-2 70H20zM44 28h12l6 76H50z" fill="#4c2716"/><path d="M-72-14q4-18 26-16l64 2 22-12 22-52 24 6-12 68q-2 34-26 44l-80 6q-36-2-40-46z" fill="#7a3f22"/><path d="M60-84l14-22 10 16 32 26q8 10-2 20-10 6-22-2l-14-8-18 10z" fill="#7a3f22"/><path d="M76-104q-26 6-32 30l-14 44 14 2q8-30 26-46zM-70-12q-26 6-22 58l12-4q-2-30 14-40z" fill="#2a1710"/><circle cx="86" cy="-72" r="4" fill="#fff"/></g>`;
  /* the yurt hotel and whatever is outside */
  U.view = (s) => `<svg class="yv" viewBox="0 0 1000 480" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g class="m${s[3] ? "" : " is-away"}"><circle cx="560" cy="110" r="66" fill="#ffe07a"/><circle cx="538" cy="94" r="11" fill="#f2cc58"/><circle cx="582" cy="128" r="15" fill="#f2cc58"/></g><path d="M0 330q160-70 330-30t330-20 340 20v180H0z" fill="#1f7a47"/><path d="M0 390q220-60 480-20t520-30v140H0z" fill="#2f9e57"/><g transform="translate(846 360)"><path d="M-128-52q128-112 256 0z" fill="#fff7ea"/><path d="M-118-52h236v106h-236z" fill="#f4e3c4"/><path d="M-118-52h236v14h-236z" fill="#f0592a"/><path d="M-24-20h48v74h-48z" fill="#f0592a"/><path d="M-90-20h38v34h-38zM52-20h38v34H52z" fill="#ffe07a"/><path d="M-14-106h28v12h-28z" fill="#f0592a"/><circle cx="14" cy="20" r="4" fill="#ffe07a"/></g><g class="a${s[0] ? "" : " is-away"}">${sheep(80, 372, 1.150)}${sheep(210, 412, 1.350)}${sheep(226, 340)}</g><g class="a${s[1] ? "" : " is-away"}">${cow}</g><g class="a${s[2] ? "" : " is-away"}">${horse}</g></svg>`;
})();
