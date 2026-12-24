/* HSK 3 Lesson 13, 我的新邻居来自英国. All content of the review page and the presentation. Source: 新HSK教程 3, pages 115–123. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk3-lesson13-door-bells", course: "HSK 3", lesson: "Bài 13",
      title: "我的新邻居来自英国", titlePy: "wǒ de xīn lín jū lái zì Yīng guó", titleVi: "Hàng xóm mới của tôi đến từ nước Anh",
      hero: "我的新邻居来自英国。", line: "Cả dãy nhà đang ở nhà. Gõ một cánh cửa xem ai vừa làm hai việc.",
      about: "一边喝茶，一边聊天儿, 你有时间的话, 把饮料拿出来. Trang là một dãy nhà sáu cánh cửa: gõ cửa nào, cửa đó mở ra và kể người trong nhà vừa làm hai việc. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#c92a2f", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a red street wall with six painted front doors, somebody is busy behind every one", navigation: "an intercom panel, a brass bell button beside every name", signature: "knock, the door swings open and shows two things done at once", fonts: ["Podkova","LXGW WenKai GB","Andika"], palette: ["#c92a2f","#14284b","#e8b04a","#ffffff","#bcd7ea"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "邻": "lín", "图": "tú", "谢谢": "xiè xie", "课文": "kè wén", "心": "xīn", "你们": "nǐ men", "大家": "dà jiā", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "谢": "xiè", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "请": "qǐng", "妈妈": "mā ma", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "两": "liǎng", "书": "shū", "三": "sān", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "会": "huì", "菜": "cài", "新": "xīn", "去": "qù", "手机": "shǒu jī", "怎么": "zěn me", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "课": "kè", "吧": "ba", "在": "zài", "电": "diàn", "影": "yǐng", "房间": "fáng jiān", "胡医生": "Hú yī shēng", "作": "zuò", "那": "nà", "玩": "wán", "边": "biān", "售货员": "shòu huò yuán", "水果": "shuǐ guǒ", "衣服": "yī fu", "件": "jiàn", "贵": "guì", "这家": "zhè jiā", "好吃": "hǎo chī", "电影": "diàn yǐng", "这个": "zhè ge", "水": "shuǐ", "衣": "yī", "果": "guǒ", "中": "zhōng", "还是": "hái shì", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "还": "hái", "和": "hé", "爸爸": "bà ba", "呢": "ne", "做饭": "zuò fàn", "不会": "bú huì", "做": "zuò", "饭": "fàn", "电话": "diàn huà", "他们": "tā men", "坐": "zuò", "里": "li", "后": "hòu", "上": "shàng", "桌子上": "zhuō zi shang", "桌子": "zhuō zi", "到": "dào", "吃饭": "chī fàn", "桌": "zhuō", "学习": "xué xí", "唱": "chàng", "歌": "gē", "电视": "diàn shì", "看电视": "kàn diàn shì", "友": "yǒu", "朋": "péng", "时候": "shí hou", "找": "zhǎo", "开车": "kāi chē", "车": "chē", "坐车": "zuò chē", "弟弟": "dì di", "对": "duì", "说": "shuō", "要": "yào", "不想": "bù xiǎng", "不去": "bú qù", "姐姐": "jiě jie", "打电话": "dǎ diàn huà", "学生们": "xué shēng men", "觉": "jiào", "开": "kāi", "高": "gāo", "杨": "Yáng", "工作": "gōng zuò", "休息": "xiū xi", "同乐": "Tóng lè", "日": "rì", "下": "xià", "外": "wài", "工": "gōng", "天气": "tiān qì", "下雨": "xià yǔ", "雨": "yǔ", "了": "le", "觉得": "jué de", "下雪": "xià xuě", "雪": "xuě", "来": "lái", "回": "huí", "回家": "huí jiā", "喝": "hē", "热": "rè", "看看": "kàn kan", "高兴": "gāo xìng", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "打": "dǎ", "看电影": "kàn diàn yǐng", "服务员": "fú wù yuán", "给": "gěi", "茶": "chá", "中国": "Zhōng guó", "国": "guó", "明天": "míng tiān", "年": "nián", "写": "xiě", "都": "dōu", "话": "huà", "听": "tīng", "字": "zì", "早": "zǎo", "晚": "wǎn", "儿子": "ér zi", "很多": "hěn duō", "请大家": "qǐng dà jiā", "同学们": "tóng xué men", "北京": "Běi jīng", "时间": "shí jiān", "晚上": "wǎn shang", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "名": "míng", "越南": "Yuè nán", "谁": "shéi", "现在": "xiàn zài", "事": "shì", "家里": "jiā li", "只": "zhī", "第": "dì", "第一": "dì yī", "游": "yóu", "间": "jiān", "帮": "bāng", "就": "jiù", "次": "cì", "旅游": "lǚ yóu", "已经": "yǐ jīng", "有时": "yǒu shí", "过": "guò", "教": "jiào", "啊": "a", "走": "zǒu", "起": "qǐ", "样": "yàng", "拿": "ná", "面": "miàn", "礼": "lǐ", "快": "kuài", "准备": "zhǔn bèi", "刘爷爷": "Liú yé ye", "爸": "bà", "生日": "shēng rì", "地": "de", "踢": "tī", "球": "qiú", "得": "de", "路": "lù", "咖啡": "kā fēi", "走路": "zǒu lù", "门": "mén", "笔": "bǐ", "开始": "kāi shǐ", "别": "bié", "休": "xiū", "息": "xi", "送": "sòng", "色": "sè", "跟": "gēn", "服": "fú", "鱼": "yú", "步": "bù", "跑": "pǎo", "跑步": "pǎo bù", "几个": "jǐ gè", "那么": "nà me", "进": "jìn", "舒服": "shū fu", "不舒服": "bù shū fu", "很快": "hěn kuài", "儿": "ér", "情": "qíng", "出": "chū", "每": "měi", "红": "hóng", "去过": "qù guo", "等": "děng", "乐": "lè", "画": "huà", "画画": "huà huà", "记": "jì", "正": "zhèng", "吃的": "chī de", "一次": "yí cì", "快乐": "kuài lè", "看书": "kàn shū", "妻": "qī", "夫": "fu", "希望": "xī wàng", "过得": "guò de", "送给": "sòng gěi", "小李": "Xiǎo Lǐ", "房": "fáng", "位": "wèi", "一位": "yí wèi", "过来": "guò lái", "多好": "duō hǎo", "中国人": "Zhōng guó rén", "张": "zhāng", "见了": "jiàn le", "的时候": "de shí hou", "外国": "wài guó", "颜": "yán", "颜色": "yán sè", "奶奶": "nǎi nai", "客气": "kè qi", "拿出": "ná chū", "蛋糕": "dàn gāo", "肉": "ròu", "饭馆": "fàn guǎn", "周": "zhōu", "子": "zi", "一雪": "Yī xuě", "应该": "yīng gāi", "年轻": "nián qīng", "不见": "bú jiàn", "带": "dài", "清": "qīng", "方": "fāng", "咱们": "zán men", "兴趣": "xìng qù", "特别": "tè bié", "越": "yuè", "游戏": "yóu xì", "什": "shén", "么": "me", "刘": "Liú", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "我的": "wǒ de", "你的": "nǐ de", "你看": "nǐ kàn", "姐": "jiě", "兴": "xìng", "常": "cháng", "把": "bǎ", "有时间": "yǒu shí jiān", "放在": "fàng zài", "感兴趣": "gǎn xìng qù", "小心": "xiǎo xīn", "当然": "dāng rán", "清楚": "qīng chu", "作业": "zuò yè", "法": "fǎ", "净": "jìng", "用": "yòng", "箱": "xiāng", "下周": "xià zhōu", "才": "cái", "自": "zì", "干净": "gān jìng", "决": "jué", "准": "zhǔn", "十二": "shí èr", "声": "shēng", "现": "xiàn", "喜": "xǐ", "欢": "huān", "干": "gàn", "不一样": "bù yí yàng", "声音": "shēng yīn", "同事": "tóng shì", "园": "yuán", "冬": "dōng", "关": "guān", "听说": "tīng shuō", "需要": "xū yào", "天天": "tiān tiān", "该": "gāi", "冰": "bīng", "我家": "wǒ jiā", "公园": "gōng yuán", "冬天": "dōng tiān", "上周": "shàng zhōu", "地方": "dì fang", "刚才": "gāng cái", "单": "dān", "简": "jiǎn", "饮料": "yǐn liào", "热情": "rè qíng", "尝": "cháng", "鸡": "jī", "不用": "bú yòng", "简单": "jiǎn dān", "冰箱": "bīng xiāng", "打扫": "dǎ sǎo", "满": "mǎn", "欢迎": "huān yíng", "除了": "chú le", "爬": "pá", "山": "shān", "音乐": "yīn yuè", "后来": "hòu lái", "听音乐": "tīng yīn yuè", "合适": "hé shì", "决定": "jué dìng", "结婚": "jié hūn", "担": "dān", "担心": "dān xīn", "开心": "kāi xīn", "参": "cān", "界": "jiè", "去吗": "qù ma", "参加": "cān jiā", "世界": "shì jiè", "太好了": "tài hǎo le", "十一": "shí yī", "蛋": "dàn", "糕": "gāo", "奶": "nǎi", "吃什么": "chī shén me", "他们家": "tā men jiā",
      "的话": "de huà", "有名": "yǒu míng", "三十年": "sān shí nián", "一对": "yí duì", "早点儿": "zǎo diǎn r", "放进去": "fàng jìn qu", "两件": "liǎng jiàn", "带过来": "dài guo lai", "有人": "yǒu rén", "在家": "zài jiā", "出来": "chū lai", "进去": "jìn qu", "不客气": "bú kè qi", "不同": "bù tóng", "不常": "bù cháng", "南方菜": "nán fāng cài", "北方菜": "běi fāng cài", "北京菜": "Běi jīng cài", "中国菜": "Zhōng guó cài", "那么多": "nà me duō", "鸡肉": "jī ròu", "一个": "yí gè", "三个人": "sān gè rén", "对了": "duì le", "过生日": "guò shēng rì", "第一次": "dì yī cì", "总是": "zǒng shì", "准备好": "zhǔn bèi hǎo", "都已经": "dōu yǐ jīng", "记得": "jì de", "拿出来": "ná chu lai", "拿过来": "ná guo lai", "放进": "fàng jìn", "冰箱里": "bīng xiāng li", "不见了": "bú jiàn le", "开得": "kāi de", "写得": "xiě de", "做得": "zuò de", "玩得": "wán de", "关小": "guān xiǎo", "一点儿": "yì diǎn r", "踢进去": "tī jìn qu", "打开": "dǎ kāi", "一样": "yí yàng", "画板": "huà bǎn", "画笔": "huà bǐ", "正是": "zhèng shì", "一名": "yì míng", "今晚": "jīn wǎn", "生日会": "shēng rì huì", "红茶": "hóng chá", "红点": "hóng diǎn", "十二点多": "shí èr diǎn duō", "一张": "yì zhāng", "上面": "shàng mian", "每一个": "měi yí gè", "尝尝": "cháng chang", "英国": "Yīng guó", "东方": "dōng fāng", "想吃": "xiǎng chī", "点菜": "diǎn cài", "好吃的": "hǎo chī de", "中文": "Zhōng wén", "英国人": "Yīng guó rén", "一起": "yì qǐ", "一会儿": "yí huì r", "没事": "méi shì", "爬山": "pá shān", "看不清楚": "kàn bù qīng chu", "一点": "yì diǎn", "开门": "kāi mén", "谁啊": "shéi a", "几点": "jǐ diǎn", "外国人": "wài guó rén", "会不会": "huì bu huì", "满意": "mǎn yì", "房子": "fáng zi", "唱歌": "chàng gē", "不应该": "bù yīng gāi", "请客": "qǐng kè", "南方": "nán fāng", "北方": "běi fāng", "做法": "zuò fǎ", "加": "jiā", "做客": "zuò kè", "邻居": "lín jū", "放心": "fàng xīn", "酒": "jiǔ", "放": "fàng", "客人": "kè rén", "晚会": "wǎn huì", "礼物": "lǐ wù", "画家": "huà jiā", "盘子": "pán zi", "一边": "yì biān", "聊天儿": "liáo tiān r", "来自": "lái zì", "夫妻": "fū qī", "直到": "zhí dào", "地图": "dì tú", "点": "diǎn", "感到": "gǎn dào", "文化": "wén huà",
    },

    cast: {
      tongle: { zh: "杨同乐", vi: "Dương Đồng Lạc", image: "../_cast/assets/img/face-tongle.webp", voice: "zh-CN-YunxiNeural" },
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
      colleague: { zh: "同事", vi: "Đồng nghiệp", image: "../_cast/assets/img/face-colleague.webp", voice: "zh-CN-XiaoxiaoNeural" },
      liuming: { zh: "刘明", vi: "Lưu Minh", image: "../_cast/assets/img/face-liuming.webp", voice: "zh-CN-YunyangNeural" },
      xiaoming: { zh: "刘小明", vi: "Lưu Tiểu Minh", image: "../_cast/assets/img/face-xiaoming.webp", voice: "zh-CN-YunxiaNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "今天我请客", tone: "jīn tiān wǒ qǐng kè", title: "Mời đồng nghiệp ăn cơm", say: "你们有时间的话，就来我家做客。", map: "今天我请客", app: "Quán ăn",
        place: "Ở quán ăn, Dương Đồng Lạc mời đồng nghiệp ăn cơm.", image: img("scene-1"), book: "Sách trang 116 và 117",
        dialogue: [
          ["tongle", "今天我请客，你们想吃什么就点什么！", "Hôm nay tôi mời, mọi người thích gì cứ gọi nấy!"],
          ["yixue", "那我就不客气了。听说这家饭馆的鱼做得很特别？", "Vậy tôi không khách sáo đâu. Nghe nói quán này làm món cá đặc biệt lắm?"],
          ["tongle", "对，南方菜跟你们北方菜的做法不同。除了鱼，你们还想吃什么？", "Đúng rồi, món miền Nam nấu khác món miền Bắc của các bạn. Ngoài cá ra, mọi người còn muốn ăn gì?"],
          ["colleague", "我不常吃南方菜，还是你决定吧。", "Tôi ít ăn món miền Nam, anh quyết đi."],
          ["tongle", "好，那再加一个鸡肉，一个……", "Được, vậy thêm một món gà, một món …"],
          ["yixue", "咱们就三个人，别点那么多。", "Mình có ba người thôi, đừng gọi nhiều thế."],
          ["yixue", "对了，下周我儿子过生日，你们有时间的话，就来我家做客，我给你们做北京菜。", "À, tuần sau con trai tôi sinh nhật, mọi người có thời gian thì đến nhà tôi chơi, tôi nấu món Bắc Kinh."],
        ],
        words: [
          { zh: "请客", py: "qǐngkè", pos: "động từ", vi: "mời (ăn), đãi khách", en: "stand treat", hv: "thỉnh khách", image: img("w-qingke"), ex: [["今天我请客。", "Hôm nay tôi mời."]] },
          { zh: "南方", py: "nánfāng", pos: "danh từ", vi: "miền Nam", en: "south", hv: "nam phương", image: img("w-nanfang"), ex: [["南方天气很热。", "Miền Nam trời rất nóng."]] },
          { zh: "北方", py: "běifāng", pos: "danh từ", vi: "miền Bắc", en: "north", hv: "bắc phương", image: img("w-beifang"), ex: [["北方冬天下雪。", "Miền Bắc mùa đông có tuyết."]] },
          { zh: "做法", py: "zuòfǎ", pos: "danh từ", vi: "cách làm, cách nấu", en: "way of doing", hv: "tố pháp", image: img("w-zuofa"), ex: [["这个菜的做法很简单。", "Cách nấu món này rất đơn giản."]] },
          { zh: "不同", py: "bùtóng", pos: "tính từ", vi: "khác nhau", en: "different", hv: "bất đồng", image: img("w-butong"), ex: [["这两件衣服颜色不同。", "Hai cái áo này màu khác nhau."]] },
          { zh: "加", py: "jiā", pos: "động từ", vi: "thêm, cộng", en: "add", hv: "gia", image: img("w-jia"), ex: [["再加一个菜吧。", "Gọi thêm một món nhé."]] },
          { zh: "的话", py: "dehuà", pos: "trợ từ", vi: "nếu … thì (đứng cuối vế)", en: "if", hv: "đích thoại", image: img("w-dehua"), ex: [["下雨的话，我们就不去了。", "Nếu mưa thì mình không đi nữa."]] },
          { zh: "做客", py: "zuòkè", pos: "động từ", vi: "đến chơi nhà, làm khách", en: "be a guest", hv: "tố khách", image: img("w-zuoke"), ex: [["欢迎你来我家做客。", "Mời bạn đến nhà tôi chơi."]] },
        ],
        grammar: [
          { title: "……的话，就……: nếu … thì …", formula: ["việc giả định + 的话", "就 + kết quả"], image: img("w-dehua"),
            vi: "Cách nói thân mật của “nếu”. 的话 đứng cuối vế đầu.",
            arrows: [
              { from: "明天天气好。我去爬山。", to: "明天天气好的话，我就去爬山。", why: "Nếu mai trời đẹp." },
              { from: "你满意。咱们买。", to: "你满意的话，咱们就买。", why: "Nếu bạn vừa ý." },
              { from: "你的话有时间，就来我家。", to: "你有时间的话，就来我家。", why: "的话 đứng cuối vế.", fix: true },
            ],
            ex: [["你们有时间的话，就来我家做客。", "Nếu các bạn có thời gian thì đến nhà tôi chơi."]],
            build: [["明天", "mai"], ["没事", "không bận"], ["的话，", "nếu"], ["就", "thì"], ["一起", "cùng"], ["去公园吧。", "ra công viên nhé"]], buildVi: "Mai không bận thì cùng ra công viên nhé.",
          },
        ],
        strokes: ["客", "加"],
      },
      {
        id: "2", time: "课文 2", zh: "把饮料拿出来", tone: "bǎ yǐn liào ná chu lai", title: "Chuẩn bị đón hàng xóm", say: "我把饮料和酒都放进冰箱里了，客人来了再拿出来。", map: "把饮料拿出来", app: "Trước giờ khách đến",
        place: "Ở nhà, Vương Nhất Tuyết và Lưu Minh chuẩn bị tiệc sinh nhật.", image: img("scene-2"), book: "Sách trang 117 đến 119",
        dialogue: [
          ["yixue", "第一次请新邻居来做客，总是担心有什么没准备好。", "Lần đầu mời hàng xóm mới sang chơi, em cứ lo có gì chưa chuẩn bị xong."],
          ["liuming", "放心吧，我帮你看了，都已经准备好了。", "Yên tâm, anh xem giúp em rồi, xong hết cả rồi."],
          ["yixue", "我记得刚才已经把饮料拿出来了，怎么不见了？", "Em nhớ vừa nãy lấy nước ngọt ra rồi mà, sao biến đâu mất?"],
          ["liuming", "我把饮料和酒都放进冰箱里了，客人来了再拿出来。", "Anh cất nước ngọt với rượu vào tủ lạnh rồi, khách đến thì lấy ra."],
          ["yixue", "音乐的声音合适吗？", "Tiếng nhạc vừa chưa anh?"],
          ["liuming", "你把声音开得太大了，我去关小一点儿。", "Em mở to quá, để anh vặn nhỏ một chút."],
          ["yixue", "好，那我们就等客人来吧。", "Được, vậy mình chờ khách đến thôi."],
        ],
        words: [
          { zh: "邻居", py: "línjū", pos: "danh từ", vi: "hàng xóm", en: "neighbour", hv: "lân cư", image: img("w-linju"), ex: [["我的邻居很热情。", "Hàng xóm của tôi rất nhiệt tình."]] },
          { zh: "放心", py: "fàngxīn", pos: "động từ", vi: "yên tâm", en: "feel at ease", hv: "phóng tâm", image: img("w-fangxin"), ex: [["妈妈，你放心吧。", "Mẹ ơi, mẹ yên tâm nhé."]] },
          { zh: "酒", py: "jiǔ", pos: "danh từ", vi: "rượu", en: "alcoholic drink", hv: "tửu", image: img("w-jiu"), ex: [["我不喝酒。", "Tôi không uống rượu."]] },
          { zh: "放", py: "fàng", pos: "động từ", vi: "đặt, để, cất", en: "put", hv: "phóng", image: img("w-fang"), ex: [["把书放在桌子上。", "Đặt sách lên bàn."]] },
          { zh: "客人", py: "kèrén", pos: "danh từ", vi: "khách", en: "guest", hv: "khách nhân", image: img("w-keren"), ex: [["今天家里有客人。", "Hôm nay nhà có khách."]] },
        ],
        grammar: [
          { title: "把 4: ra vào, to nhỏ", formula: ["ai", "把 + đồ vật", "động từ + 出来/进去, 得 + thế nào"], image: img("scene-2"),
            vi: "Đồ vật đi ra, đi vào, hoặc trở nên to, nhỏ, sạch.",
            arrows: [
              { from: "我拿饮料。饮料出来了。", to: "我把饮料拿出来了。", why: "Lấy ra." },
              { from: "你开声音。声音太大。", to: "你把声音开得太大了。", why: "Mở to quá." },
              { from: "他把球踢了进去吗？", to: "他把球踢进去了吗？", why: "了 đứng cuối câu.", fix: true },
            ],
            ex: [["你把字写得太小了，我看不清楚。", "Bạn viết chữ nhỏ quá, tôi nhìn không rõ."]],
            build: [["请", "xin"], ["把", "đem"], ["水果", "hoa quả"], ["拿出来。", "lấy ra"]], buildVi: "Lấy hoa quả ra giúp nhé.",
          },
        ],
        strokes: ["放", "邻"],
      },
      {
        id: "3", time: "课文 3", zh: "生日快乐！", tone: "shēng rì kuài lè", title: "Tiệc của Tiểu Minh", say: "咱们一边吃蛋糕，一边聊天儿吧。", map: "生日快乐！", app: "Tiệc sinh nhật",
        place: "Ở nhà, Vương Nhất Tuyết và Lưu Minh mở tiệc sinh nhật.", image: img("scene-3"), book: "Sách trang 119 đến 121",
        dialogue: [
          ["yixue", "谢谢你们来参加我儿子的生日晚会，希望大家今晚玩得开心。", "Cảm ơn mọi người đến dự tiệc sinh nhật con trai tôi, mong tối nay ai cũng vui."],
          ["tongle", "小明，生日快乐！我准备了一个小礼物，希望你喜欢！", "Tiểu Minh, chúc mừng sinh nhật! Chú có món quà nhỏ, mong cháu thích!"],
          ["xiaoming", "谢谢您，我可以打开吗？", "Cháu cảm ơn chú, cháu mở ra được không ạ?"],
          ["tongle", "当然可以，你妈妈说你跟姐姐一样，都喜欢画画，对吗？", "Tất nhiên là được, mẹ cháu bảo cháu giống chị, đều thích vẽ, đúng không?"],
          ["xiaoming", "对，我想做一名画家。啊！画板和画笔，这正是我需要的。我太喜欢了。", "Vâng, cháu muốn làm hoạ sĩ. A! Bảng vẽ và bút vẽ, đúng thứ cháu cần. Cháu thích lắm."],
          ["yixue", "我去把盘子拿过来，咱们一边吃蛋糕，一边聊天儿吧。", "Để tôi đi lấy đĩa, mình vừa ăn bánh vừa trò chuyện nhé."],
        ],
        words: [
          { zh: "晚会", py: "wǎnhuì", pos: "danh từ", vi: "tiệc tối, dạ hội", en: "evening party", hv: "vãn hội", image: img("w-wanhui"), ex: [["今天有生日晚会。", "Hôm nay có tiệc sinh nhật buổi tối."]] },
          { zh: "礼物", py: "lǐwù", pos: "danh từ", vi: "quà", en: "gift", hv: "lễ vật", image: img("w-liwu"), ex: [["这是给你的礼物。", "Đây là quà cho bạn."]] },
          { zh: "画家", py: "huàjiā", pos: "danh từ", vi: "hoạ sĩ", en: "painter", hv: "hoạ gia", image: img("w-huajia"), ex: [["他是一位有名的画家。", "Ông ấy là một hoạ sĩ nổi tiếng."]] },
          { zh: "盘子", py: "pánzi", pos: "danh từ", vi: "cái đĩa", en: "plate", hv: "bàn tử", image: img("w-panzi"), ex: [["盘子里有水果。", "Trong đĩa có hoa quả."]] },
          { zh: "一边", py: "yìbiān", pos: "phó từ", vi: "vừa … (vừa …)", en: "at the same time", hv: "nhất biên", image: img("w-yibian"), ex: [["他一边走一边唱歌。", "Cậu ấy vừa đi vừa hát."]] },
          { zh: "聊天儿", py: "liáotiānr", pos: "động từ", vi: "trò chuyện, tán gẫu", en: "chat", hv: "liêu thiên nhi", image: img("w-liaotianr"), ex: [["我喜欢跟朋友聊天儿。", "Tôi thích tán gẫu với bạn."]] },
        ],
        grammar: [
          { title: "一边……，一边……: vừa … vừa …", formula: ["ai", "一边 + việc một", "一边 + việc hai"], image: img("w-yibian"),
            vi: "Hai việc cùng một lúc. Nói gọn: 边……边…….",
            arrows: [
              { from: "我跑步。我也听音乐。", to: "我一边跑步，一边听音乐。", why: "Cùng một lúc." },
              { from: "咱们吃蛋糕。咱们聊天儿。", to: "咱们一边吃蛋糕，一边聊天儿。", why: "Cùng một lúc." },
              { from: "一边他开车，一边打电话。", to: "他一边开车，一边打电话。", why: "Người đứng trước 一边 đầu tiên.", fix: true },
            ],
            ex: [["你不应该边开车边打电话。", "Bạn không nên vừa lái xe vừa gọi điện."]],
          },
        ],
        chain: { frame: "我喜欢一边跑步，一边___。", vi: "Vừa chạy vừa làm gì?", title: "Tôi thích vừa chạy bộ vừa ….", items: [["听音乐", "Tôi thích vừa chạy bộ vừa nghe nhạc."], ["唱歌", "Tôi thích vừa chạy bộ vừa hát."], ["聊天儿", "Tôi thích vừa chạy bộ vừa trò chuyện."]] },
        strokes: ["边", "画"],
      },
      {
        id: "4", time: "课文 4", zh: "来自英国的邻居", tone: "lái zì Yīng guó de lín jū", title: "Hàng xóm từ nước Anh", say: "我的新邻居是来自英国的夫妻。", map: "来自英国的邻居", app: "Nhật ký",
        place: "Ở nhà, Vương Nhất Tuyết viết nhật ký.", image: img("scene-4"), book: "Sách trang 121 đến 123", letter: "nhật ký của Vương Nhất Tuyết",
        dialogue: [
          ["yixue", "我的新邻居是来自英国的夫妻。上周我去他们家做客了。他们做了很多好吃的，还准备了英国的红茶。", "Hàng xóm mới của tôi là hai vợ chồng đến từ nước Anh. Tuần trước tôi sang nhà họ chơi. Họ làm rất nhiều món ngon, còn pha trà đen của Anh."],
          ["yixue", "那天我跟他们一边喝红茶，一边聊天儿，直到十二点多才回家。", "Hôm đó tôi với họ vừa uống trà vừa trò chuyện, mãi đến hơn mười hai giờ mới về."],
          ["yixue", "他们年轻的时候喜欢旅游，他家有一张世界地图，上面每一个红点都是他们去过的地方。", "Hồi trẻ họ thích du lịch, nhà họ có một tấm bản đồ thế giới, mỗi chấm đỏ trên đó là một nơi họ từng đến."],
          ["yixue", "后来，他们感到东方的文化很特别，就开始学习中文。今天是小明的生日，我请他们到我家玩，来看看中国人的家，也尝尝中国菜。", "Về sau họ thấy văn hoá phương Đông rất đặc biệt nên bắt đầu học tiếng Trung. Hôm nay sinh nhật Tiểu Minh, tôi mời họ sang nhà chơi, xem nhà của người Trung Quốc và nếm thử món Trung Quốc."],
        ],
        words: [
          { zh: "来自", py: "láizì", pos: "động từ", vi: "đến từ", en: "come from", hv: "lai tự", image: img("w-laizi"), ex: [["我来自越南。", "Tôi đến từ Việt Nam."]] },
          { zh: "夫妻", py: "fūqī", pos: "danh từ", vi: "vợ chồng", en: "husband and wife", hv: "phu thê", image: img("w-fuqi"), ex: [["他们是夫妻。", "Họ là vợ chồng."]] },
          { zh: "直到", py: "zhídào", pos: "động từ", vi: "mãi đến", en: "until", hv: "trực đáo", image: img("w-zhidao"), ex: [["他工作直到晚上。", "Anh ấy làm việc mãi đến tối."]] },
          { zh: "地图", py: "dìtú", pos: "danh từ", vi: "bản đồ", en: "map", hv: "địa đồ", image: img("w-ditu"), ex: [["我在地图上找北京。", "Tôi tìm Bắc Kinh trên bản đồ."]] },
          { zh: "点", py: "diǎn", pos: "danh từ", vi: "chấm, điểm", en: "dot; spot", hv: "điểm", image: img("w-dian"), ex: [["这个红点是我家。", "Chấm đỏ này là nhà tôi."]] },
          { zh: "感到", py: "gǎndào", pos: "động từ", vi: "cảm thấy", en: "feel", hv: "cảm đáo", image: img("w-gandao"), ex: [["我感到很高兴。", "Tôi cảm thấy rất vui."]] },
          { zh: "东方", py: "dōngfāng", pos: "danh từ", vi: "phương Đông", en: "East", hv: "đông phương", image: img("w-dongfang"), ex: [["我喜欢东方的音乐。", "Tôi thích âm nhạc phương Đông."]] },
          { zh: "文化", py: "wénhuà", pos: "danh từ", vi: "văn hoá", en: "culture", hv: "văn hoá", image: img("w-wenhua"), ex: [["他对中国文化感兴趣。", "Anh ấy quan tâm đến văn hoá Trung Quốc."]] },
        ],
        grammar: [
        ],
        fill: [
          ["我们一边吃饭一边___，时间过得很快。", "聊天儿", "Chúng tôi vừa ăn vừa trò chuyện, thời gian trôi rất nhanh."],
          ["咱们只点了一个鸡肉，再___几个菜吧。", "加", "Mình mới gọi một món gà, gọi thêm mấy món nữa đi."],
          ["玩得太开心了，___十一点我才回家。", "直到", "Vui quá, mãi đến mười một giờ tôi mới về."],
          ["他们都___不同的地方，大家的文化也不一样。", "来自", "Họ đều đến từ những nơi khác nhau, văn hoá cũng khác nhau."],
          ["现在你可以___了，吃的喝的都准备好了。", "放心", "Giờ bạn yên tâm được rồi, đồ ăn đồ uống xong hết rồi."],
        ],
        look: [
          { image: img("look-1"), zh: "我去朋友家___，带了水果和蛋糕。", a: "做客", vi: "Tôi đến nhà bạn chơi, mang theo hoa quả và bánh." },
          { image: img("look-2"), zh: "她___英国，对中国文化很感兴趣。", a: "来自", vi: "Bạn ấy đến từ nước Anh, rất thích văn hoá Trung Quốc." },
          { image: img("look-3"), zh: "我一边看手机，一___做饭。", a: "边", vi: "Tôi vừa xem điện thoại vừa nấu ăn." },
          { image: img("look-4"), zh: "你有时间___，就来我家吃饭。", a: "的话", vi: "Bạn có thời gian thì đến nhà tôi ăn cơm." },
        ],
        pairTitle: "Mời bạn đến nhà chơi",
        pair: [["明天有时间的话，来我家做客吧！", "Mai có thời gian thì đến nhà mình chơi nhé!"], ["太好了！我带什么礼物呢？", "Hay quá! Mình mang quà gì đây?"], ["不用带。咱们一边吃饭，一边聊天儿。", "Không cần mang gì. Mình vừa ăn vừa trò chuyện."], ["那我把蛋糕带过来！", "Vậy mình mang bánh ngọt sang!"]],
        strokes: ["妻", "图"],
      },
    ],

    walk: {
      intro: "Sáu nhà đang chờ bạn đến chơi. Mỗi câu đúng là một cánh cửa mở.", got: "Thêm một cánh cửa mở!",
      stops: [
        { time: "Quán ăn", vi: "Nói hôm nay mình mời.", a: "今天我请客。", o: ["今天我做客。","今天我客人。"] },
        { time: "Bàn ăn", vi: "Nói mai có thời gian thì đến nhà mình.", a: "你有时间的话，就来我家。", o: ["你的话有时间，就来我家。","有时间你就的话，来我家。"] },
        { time: "Tủ lạnh", vi: "Nói đã lấy nước ngọt ra.", a: "我把饮料拿出来了。", o: ["我把拿出来饮料了。","我饮料把拿出来了。"] },
        { time: "Cái loa", vi: "Nói bạn mở to quá.", a: "你把声音开得太大了。", o: ["你把声音太大开得了。","你开得声音把太大了。"] },
        { time: "Bàn bánh ngọt", vi: "Rủ vừa ăn bánh vừa trò chuyện.", a: "咱们一边吃蛋糕，一边聊天儿吧。", o: ["一边咱们蛋糕吃，聊天儿一边吧。","咱们吃一边蛋糕，聊天儿一边吧。"] },
        { time: "Nhà hàng xóm", vi: "Nói hàng xóm đến từ nước Anh.", a: "我的邻居来自英国。", o: ["我的邻居英国来自。","来自我的邻居英国。"] },
      ],
      all: "Sáu cánh cửa đều mở. Ai cũng quen bạn rồi!", some: "Mới mở được {n} cánh cửa. Đi lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Mời bạn đến nhà.", "你有时间的话，就来我家做客。"],
      ["Nói lấy ra, cất vào.", "我把饮料放进冰箱里了。"],
      ["Nói làm hai việc cùng lúc.", "我一边跑步，一边听音乐。"],
      ["Nói mình đến từ đâu.", "我来自越南。"],
      ["Chúc mừng sinh nhật.", "生日快乐！希望你喜欢！"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Nếu mai trời đẹp thì tôi đi leo núi.", a: "明天天气好的话，我就去爬山。", o: ["明天的话天气好，我就去爬山。","的话明天天气好，我就去爬山。"] },
      { id: "q2", l: 1, mode: "listen", say: "我不常吃南方菜，还是你决定吧。", q: "Nghe. Bạn ấy nói gì?", a: "anh quyết đi", o: ["tôi muốn ăn cá","tôi mời"] },
      { id: "q3", l: 1, mode: "order", q: "Có thời gian thì đến nhà tôi chơi.", a: ["你们","有时间的话，","就","来我家做客。"] },
      { id: "q4", l: 1, mode: "mc", q: "今天我___，你们想吃什么就点什么！", a: "请客", o: ["做客","客人"] },
      { id: "q5", l: 1, mode: "tone", say: "南方", q: "Nghe và chọn pinyin đúng.", a: "nánfāng", o: ["nānfáng","nànfāng"] },
      { id: "q6", l: 1, mode: "tf", q: "王一雪下周请大家来家里做客。", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "南方菜和北方菜的做法___。", a: "不同", o: ["不常","不加"] },
      { id: "q8", l: 2, mode: "mc", q: "Tôi lấy nước ngọt ra rồi.", a: "我把饮料拿出来了。", o: ["我把饮料出来拿了。","我拿把饮料出来了。"] },
      { id: "q9", l: 2, mode: "listen", say: "你把声音开得太大了，我去关小一点儿。", q: "Nghe. Anh ấy đi làm gì?", a: "vặn nhỏ tiếng nhạc", o: ["đóng cửa","mở nhạc"] },
      { id: "q10", l: 2, mode: "order", q: "Bạn viết chữ nhỏ quá.", a: ["你","把字","写得","太小了。"] },
      { id: "q11", l: 2, mode: "mc", q: "别担心，你___吧，都准备好了。", a: "放心", o: ["小心","开心"] },
      { id: "q12", l: 2, mode: "tone", say: "邻居", q: "Nghe và chọn pinyin đúng.", a: "línjū", o: ["lǐnjū","línjú"] },
      { id: "q13", l: 2, mode: "tf", q: "饮料和酒在冰箱里。", a: "Đúng" },
      { id: "q14", l: 2, mode: "mc", q: "___来了，快去开门。", a: "客人", o: ["酒","盘子"] },
      { id: "q15", l: 3, mode: "mc", q: "Tôi vừa chạy bộ vừa nghe nhạc.", a: "我一边跑步，一边听音乐。", o: ["一边我跑步，听音乐一边。","我跑步一边，听音乐一边。"] },
      { id: "q16", l: 3, mode: "listen", say: "小明，生日快乐！我准备了一个小礼物。", q: "Nghe. Hôm nay là ngày gì?", a: "sinh nhật Tiểu Minh", o: ["năm mới","ngày nghỉ"] },
      { id: "q17", l: 3, mode: "order", q: "Mình vừa ăn bánh vừa trò chuyện nhé.", a: ["咱们","一边吃蛋糕，","一边","聊天儿吧。"] },
      { id: "q18", l: 3, mode: "mc", q: "小明喜欢画画，想做一名___。", a: "画家", o: ["邻居","客人"] },
      { id: "q19", l: 3, mode: "tone", say: "盘子", q: "Nghe và chọn pinyin đúng.", a: "pánzi", o: ["pānzi","pànzi"] },
      { id: "q20", l: 3, mode: "tf", q: "杨同乐送给小明一个手机。", a: "Sai", why: "他送的是画板和画笔。" },
      { id: "q21", l: 3, mode: "mc", q: "你不应该一边开车，一边___。", a: "打电话", o: ["坐车","走路去"] },
      { id: "q22", l: 4, mode: "mc", q: "Họ đến từ nước Anh.", a: "他们来自英国。", o: ["他们英国来自。","来自他们英国。"] },
      { id: "q23", l: 4, mode: "listen", say: "他家有一张世界地图，上面每一个红点都是他们去过的地方。", q: "Nghe. Chấm đỏ là gì?", a: "nơi họ từng đến", o: ["nhà bạn bè","nơi có tuyết"] },
      { id: "q24", l: 4, mode: "order", q: "Mãi đến hơn mười hai giờ tôi mới về.", a: ["直到","十二点多","我","才回家。"] },
      { id: "q25", l: 4, mode: "mc", q: "他对中国___很感兴趣。", a: "文化", o: ["夫妻","点"] },
      { id: "q26", l: 4, mode: "tone", say: "地图", q: "Nghe và chọn pinyin đúng.", a: "dìtú", o: ["dítú","dìtū"] },
      { id: "q27", l: 4, mode: "tf", q: "新邻居不会说中文，也不想学。", a: "Sai", why: "他们开始学习中文了。" },
      { id: "q28", l: 4, mode: "mc", q: "他们结婚三十年了，是一对好___。", a: "夫妻", o: ["画家","客人"] },
    ],

    /* who, first thing, second thing, Vietnamese, two pictures, door colour */
    doors: [["我们", "喝茶", "聊天儿", "Chúng tôi vừa uống trà vừa trò chuyện.", "tea", "talk"], ["妈妈", "做饭", "听音乐", "Mẹ vừa nấu cơm vừa nghe nhạc.", "pot", "music"], ["弟弟", "吃蛋糕", "看电视", "Em trai vừa ăn bánh vừa xem tivi.", "cake", "tv"], ["姐姐", "画画", "唱歌", "Chị vừa vẽ vừa hát.", "paint", "mic"], ["爸爸", "跑步", "打电话", "Bố vừa chạy bộ vừa gọi điện.", "shoe", "phone"], ["奶奶", "看书", "喝咖啡", "Bà vừa đọc sách vừa uống cà phê.", "book", "cup"]],
    ifs: [["明天下雨", "在家看电影", "Mai mưa", "ở nhà xem phim"], ["你有时间", "来我家做客", "Bạn có thời gian", "đến nhà mình chơi"], ["你不舒服", "早点儿休息", "Bạn mệt", "nghỉ sớm đi"], ["你觉得贵", "别买了", "Bạn thấy đắt", "đừng mua nữa"]],
    moves: [["饮料", "拿出来", "Lấy nước ngọt ra rồi."], ["蛋糕", "放进去", "Cất bánh vào rồi."], ["声音", "开得太大", "Mở tiếng to quá rồi."], ["房间", "打扫得很干净", "Dọn phòng sạch bong rồi."], ["盘子", "拿过来", "Mang đĩa sang đây rồi."]],
  };
  const U = window.PCA_UNIT;
  U.both = (d) => `${d[0]}一边${d[1]}，一边${d[2]}。`; U.ifSay = (t) => `${t[0]}的话，就${t[1]}。`; U.moveSay = (t) => `我把${t[0]}${t[1]}了。`;
  U.extraSay = [...U.doors.map(U.both), ...U.ifs.map(U.ifSay), ...U.moves.map(U.moveSay), "有人在家吗？", "今天我请客！", "客人快来了！", "生日快乐！", "我来自英国。", "欢迎来我家做客！"];
  /* ten small pictures, 100 x 100 */
  const N = "#14284b", R = "#c92a2f", G = "#e8b04a", B = "#5b9bc8", W = "#ffffff";
  const I = {
    tea: `<path d="M18 46h54v14q0 24-27 24T18 60z" fill="${W}" stroke="${N}" stroke-width="5"/><path d="M72 50q16 0 14 12t-18 10" fill="none" stroke="${N}" stroke-width="5"/><path d="M34 34q-6-8 0-16M52 34q-6-8 0-16" stroke="${R}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    talk: `<path d="M8 18h54v34H34L20 66V52H8z" fill="${B}"/><path d="M40 60h28v-26h24v38H82v14L68 72H40z" fill="${R}"/>`,
    pot: `<path d="M18 44h64v26q0 14-14 14H32q-14 0-14-14z" fill="${R}"/><path d="M12 36h76v10H12zM44 24h12v12H44zM4 50h14v9H4zM82 50h14v9H82z" fill="${N}"/>`,
    music: `<path d="M34 22l46-10v52" fill="none" stroke="${N}" stroke-width="8"/><path d="M34 22v52" stroke="${N}" stroke-width="8"/><ellipse cx="25" cy="76" rx="15" ry="11" fill="${R}"/><ellipse cx="71" cy="66" rx="15" ry="11" fill="${R}"/>`,
    cake: `<path d="M12 50h76v34H12z" fill="${G}"/><path d="M12 50h76v10q-9 12-18 0-10 12-20 0-10 12-20 0-9 12-18 0z" fill="${W}"/><path d="M46 28h8v22h-8z" fill="${B}"/><path d="M50 10q9 10 0 16-9-6 0-16z" fill="${R}"/>`,
    tv: `<rect x="8" y="20" width="84" height="56" rx="6" fill="${N}"/><rect x="15" y="27" width="70" height="42" fill="${B}"/><path d="M32 76h36v10H32z" fill="${N}"/><path d="M42 36l18 12-18 12z" fill="${W}"/>`,
    paint: `<path d="M50 14c-26 0-42 16-42 36s18 34 34 34c10 0 6-10 12-14 8-6 34 4 38-20 2-22-18-36-42-36z" fill="${G}"/><circle cx="32" cy="38" r="8" fill="${R}"/><circle cx="54" cy="30" r="8" fill="${B}"/><circle cx="74" cy="42" r="8" fill="${N}"/><circle cx="28" cy="60" r="8" fill="${W}"/>`,
    mic: `<rect x="36" y="8" width="28" height="48" rx="14" fill="${R}"/><path d="M24 42q0 28 26 28t26-28M50 70v18M34 90h32" fill="none" stroke="${N}" stroke-width="7" stroke-linecap="round"/>`,
    shoe: `<path d="M8 34q14 8 24-8l22 26q22 6 34 12 6 4 6 12H8z" fill="${B}"/><path d="M8 76h86v9H8z" fill="${N}"/><path d="M38 42l-9 7M46 50l-9 8" stroke="${W}" stroke-width="5" stroke-linecap="round"/>`,
    phone: `<rect x="30" y="8" width="40" height="84" rx="9" fill="${N}"/><rect x="36" y="18" width="28" height="56" fill="${G}"/><path d="M82 34q8 14 0 28M18 34q-8 14 0 28" stroke="${R}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    book: `<path d="M8 24q22-10 42 4v58q-20-14-42-4zM92 24q-22-10-42 4v58q20-14 42-4z" fill="${W}" stroke="${N}" stroke-width="5" stroke-linejoin="round"/><path d="M18 40q12-4 22 2M18 54q12-4 22 2M82 40q-12-4-22 2M82 54q-12-4-22 2" stroke="${R}" stroke-width="4" fill="none"/>`,
    cup: `<path d="M22 32h52l-7 56H29z" fill="${W}" stroke="${N}" stroke-width="5"/><path d="M25 50h46l-3 20H28z" fill="${G}"/><path d="M18 22h60v11H18z" fill="${N}"/>` };
  U.pic = (k) => `<svg class="ic" viewBox="0 0 100 100" aria-hidden="true">${I[k]}</svg>`;
  U.door = (d, i) => `<span class="dr-in">${U.pic(d[4])}${U.pic(d[5])}</span><span class="dr-d"><i></i><i></i><em></em></span>`;
})();
