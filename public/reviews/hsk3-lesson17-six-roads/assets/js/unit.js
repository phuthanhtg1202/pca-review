/* HSK 3 Lesson 17, 我要多向认真的人学习. All content of the review page and the presentation. Source: 新HSK教程 3, pages 154–162. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk3-lesson17-six-roads", course: "HSK 3", lesson: "Bài 17",
      title: "我要多向认真的人学习", titlePy: "wǒ yào duō xiàng rèn zhēn de rén xué xí", titleVi: "Tôi phải học hỏi người chăm chỉ nhiều hơn",
      hero: "我要多向认真的人学习。", line: "Đứng giữa ngã sáu, bạn sẽ đi hướng nào?",
      about: "向认真的人学习, 你不是喜欢玩电脑吗, 更没想好, 只有……才……. Trang là một ngã sáu: chọn một con đường, mũi tên lớn quay về hướng đó và nói mình đi về phía ai, làm gì. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#f47b20", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "you stand where six roads meet, on a field of tangerine orange", navigation: "signposts cut like arrows, pointing onward", signature: "choose a road, one big white arrow swings round to it", fonts: ["Anybody","LXGW WenKai GB","Andika"], palette: ["#f47b20","#33180a","#ffe45c","#ffffff","#ffc48a"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "继": "jì", "意": "yì", "留": "liú", "活": "huó", "易": "yì", "总": "zǒng", "课文": "kè wén", "大家": "dà jiā", "学生": "xué shēng", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "马": "mǎ", "种": "zhòng", "我": "wǒ", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "请": "qǐng", "妈妈": "mā ma", "练习": "liàn xí", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "孩子": "hái zi", "一个": "yí gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "本": "běn", "书": "shū", "六": "liù", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "会": "huì", "新": "xīn", "真": "zhēn", "去": "qù", "些": "xiē", "手机": "shǒu jī", "哪儿": "nǎ r", "怎么": "zěn me", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "电": "diàn", "影": "yǐng", "学校": "xué xiào", "前": "qián", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "小雪": "Xiǎo xuě", "那个": "nà ge", "那": "nà", "玩": "wán", "边": "biān", "那儿": "nà r", "售货员": "shòu huò yuán", "件": "jiàn", "电影": "diàn yǐng", "这本": "zhè běn", "这个": "zhè ge", "水": "shuǐ", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "中文": "Zhōng wén", "他": "tā", "还": "hái", "忙": "máng", "没有": "méi yǒu", "呢": "ne", "做": "zuò", "他们": "tā men", "里": "li", "后": "hòu", "上": "shàng", "到": "dào", "学习": "xué xí", "友": "yǒu", "朋": "péng", "学中文": "xué Zhōng wén", "时候": "shí hou", "知道": "zhī dào", "找": "zhǎo", "大学": "dà xué", "大学生": "dà xué shēng", "睡": "shuì", "那里": "nà lǐ", "昨天": "zuó tiān", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "不想": "bù xiǎng", "学生们": "xué shēng men", "觉": "jiào", "知": "zhī", "高": "gāo", "工作": "gōng zuò", "休息": "xiū xi", "下": "xià", "工": "gōng", "了": "le", "觉得": "jué de", "雪": "xuě", "来": "lái", "回": "huí", "看看": "kàn kan", "可以": "kě yǐ", "以": "yǐ", "打": "dǎ", "月": "yuè", "看电影": "kàn diàn yǐng", "问题": "wèn tí", "一下": "yí xià", "服务员": "fú wù yuán", "给": "gěi", "陈": "Chén", "中国": "Zhōng guó", "国": "guó", "明天": "míng tiān", "电脑": "diàn nǎo", "看见": "kàn jiàn", "中午": "zhōng wǔ", "有的": "yǒu de", "都": "dōu", "话": "huà", "听": "tīng", "早": "zǎo", "很多": "hěn duō", "请大家": "qǐng dà jiā", "同学们": "tóng xué men", "哪个": "nǎ ge", "北京": "Běi jīng", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "名": "míng", "现在": "xiàn zài", "事": "shì", "一天": "yì tiān", "只": "zhī", "狗": "gǒu", "游": "yóu", "介": "jiè", "就": "jiù", "已经": "yǐ jīng", "介绍": "jiè shào", "懂": "dǒng", "这几天": "zhè jǐ tiān", "过": "guò", "教": "jiào", "但": "dàn", "啊": "a", "走": "zǒu", "样": "yàng", "自己": "zì jǐ", "试": "shì", "更": "gèng", "面": "miàn", "刘爷爷": "Liú yé ye", "爸": "bà", "泳": "yǒng", "踢": "tī", "球": "qiú", "得": "de", "游泳": "yóu yǒng", "左": "zuǒ", "右": "yòu", "比": "bǐ", "但是": "dàn shì", "路": "lù", "考试": "kǎo shì", "词": "cí", "题": "tí", "考": "kǎo", "就要": "jiù yào", "还没": "hái méi", "学会": "xué huì", "身": "shēn", "别": "bié", "休": "xiū", "息": "xi", "条": "tiáo", "所以": "suǒ yǐ", "跟": "gēn", "步": "bù", "从": "cóng", "跑": "pǎo", "运动": "yùn dòng", "跑步": "pǎo bù", "近": "jìn", "经常": "jīng cháng", "动": "dòng", "进": "jìn", "身体": "shēn tǐ", "最": "zuì", "最近": "zuì jìn", "说得": "shuō de", "几天": "jǐ tiān", "踢球": "tī qiú", "儿": "ér", "情": "qíng", "出": "chū", "每": "měi", "每天": "měi tiān", "去过": "qù guo", "等": "děng", "记": "jì", "虽然": "suī rán", "事情": "shì qing", "正": "zhèng", "楼": "lóu", "站": "zhàn", "多了": "duō le", "是个": "shì gè", "网": "wǎng", "累": "lèi", "因为": "yīn wèi", "花": "huā", "上网": "shàng wǎng", "告诉": "gào su", "小李": "Xiǎo Lǐ", "孩": "hái", "这样": "zhè yàng", "前面": "qián miàn", "过去": "guò qù", "多好": "duō hǎo", "没有人": "méi yǒu rén", "为什么": "wèi shén me", "长": "cháng", "出国": "chū guó", "高中": "gāo zhōng", "以后": "yǐ hòu", "不到": "bú dào", "的时候": "de shí hou", "进去": "jìn qù", "子": "zi", "很长": "hěn cháng", "清": "qīng", "努": "nǔ", "方": "fāng", "还有": "hái yǒu", "办": "bàn", "先": "xiān", "平": "píng", "水平": "shuǐ píng", "越": "yuè", "游戏": "yóu xì", "什": "shén", "么": "me", "刘": "Liú", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "我的": "wǒ de", "你的": "nǐ de", "校": "xiào", "常": "cháng", "方法": "fāng fǎ", "成": "chéng", "认": "rèn", "到了": "dào le", "告诉我": "gào su wǒ", "练": "liàn", "把": "bǎ", "不懂": "bù dǒng", "一句": "yí jù", "认真": "rèn zhēn", "清楚": "qīng chu", "作业": "zuò yè", "提高": "tí gāo", "历史": "lì shǐ", "难": "nán", "办公室": "bàn gōng shì", "句": "jù", "努力": "nǔ lì", "法": "fǎ", "市": "shì", "假": "jià", "用": "yòng", "才": "cái", "自": "zì", "海": "hǎi", "急": "jí", "决": "jué", "现": "xiàn", "喜": "xǐ", "欢": "huān", "昨": "zuó", "来说": "lái shuō", "为": "wèi", "会议": "huì yì", "室": "shì", "同事": "tóng shì", "怕": "pà", "城市": "chéng shì", "生活": "shēng huó", "春": "chūn", "选": "xuǎn", "关": "guān", "太阳": "tài yáng", "体": "tǐ", "春天": "chūn tiān", "去吧": "qù ba", "走错": "zǒu cuò", "借": "jiè", "图": "tú", "单": "dān", "简": "jiǎn", "简单": "jiǎn dān", "合适": "hé shì", "决定": "jué dìng", "的话": "de huà", "有名": "yǒu míng", "有人": "yǒu rén", "文化": "wén huà", "然": "rán", "打算": "dǎ suàn", "难过": "nán guò", "结束": "jié shù", "安": "ān", "安静": "ān jìng", "静": "jìng", "被": "bèi", "一个人": "yí gè rén", "图书馆": "tú shū guǎn", "留学生": "liú xué shēng", "网站": "wǎng zhàn", "南": "nán", "解": "jiě", "经": "jīng", "选择": "xuǎn zé", "就到了": "jiù dào le", "有关系": "yǒu guān xì", "了解": "liǎo jiě", "可是": "kě shì", "关系": "guān xì", "这种": "zhè zhǒng", "是啊": "shì a", "奇怪": "qí guài", "真的": "zhēn de", "下个月": "xià gè yuè", "没电": "méi diàn", "锻炼": "duàn liàn",
      "向前走": "xiàng qián zǒu", "意见": "yì jiàn", "成功": "chéng gōng", "一天假": "yì tiān jià", "当": "dāng", "急事": "jí shì", "找不到": "zhǎo bu dào", "哪边": "nǎ biān", "别再": "bié zài", "楼梯那儿": "lóu tī nà r", "怎么回事": "zěn me huí shì", "做错": "zuò cuò", "好几件": "hǎo jǐ jiàn", "件事": "jiàn shì", "想多了": "xiǎng duō le", "常见": "cháng jiàn", "出错": "chū cuò", "有的人": "yǒu de rén", "不会": "bú huì", "西边": "xī biān", "出来": "chū lai", "总是": "zǒng shì", "可我": "kě wǒ", "没想好": "méi xiǎng hǎo", "想好": "xiǎng hǎo", "玩电脑": "wán diàn nǎo", "不是": "bú shì", "说得对": "shuō de duì", "记得": "jì de", "有些": "yǒu xiē", "找找": "zhǎo zhao", "没电了": "méi diàn le", "查一查": "chá yi chá", "几个": "jǐ gè", "马上": "mǎ shàng", "被问到": "bèi wèn dào", "不容易": "bù róng yì", "不同": "bù tóng", "只有": "zhǐ yǒu", "才能": "cái néng", "做出": "zuò chū", "想清楚": "xiǎng qīng chu", "对我来说": "duì wǒ lái shuō", "难题": "nán tí", "跑过去": "pǎo guo qu", "一看见": "yí kàn jiàn", "请假": "qǐng jià", "借书": "jiè shū", "右边": "yòu biān", "多听": "duō tīng", "多说": "duō shuō", "多看": "duō kàn", "多练": "duō liàn", "一句也不": "yí jù yě bù", "有用": "yǒu yòng", "上海": "Shàng hǎi", "西安": "Xī 'ān", "真正": "zhēn zhèng", "健康": "jiàn kāng", "学会了": "xué huì le", "一件": "yí jiàn", "早睡": "zǎo shuì", "早点儿": "zǎo diǎn r", "一定": "yí dìng", "越来越": "yuè lái yuè", "有事": "yǒu shì", "有关": "yǒu guān", "天中": "Tiān zhōng", "家月": "Jiā yuè", "他人": "tā rén", "不聪明": "bù cōng ming", "爸妈": "bà mā", "前天": "qián tiān", "同意": "tóng yì", "国家": "guó jiā", "向": "xiàng", "楼梯": "lóu tī", "害怕": "hài pà", "生气": "shēng qì", "聪明": "cōng míng", "错": "cuò", "认为": "rèn wéi", "到处": "dào chù", "继续": "jì xù", "可": "kě", "屋子": "wū zi", "关机": "guān jī", "留学": "liú xué", "比如": "bǐ rú", "查": "chá", "容易": "róng yì", "回答": "huí dá", "方向": "fāng xiàng",
    },

    cast: {
      xiaoxue: { zh: "刘小雪", vi: "Lưu Tiểu Tuyết", image: "../_cast/assets/img/face-xiaoxue.webp", voice: "zh-CN-XiaoyiNeural" },
      classmate: { zh: "同学", vi: "Bạn cùng lớp", image: "../_cast/assets/img/face-classmate.webp", voice: "zh-CN-YunxiaNeural" },
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      tian: { zh: "陈天中", vi: "Trần Thiên Trung", image: "../_cast/assets/img/face-tian.webp", voice: "zh-CN-YunjianNeural" },
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "向认真的人学习", tone: "xiàng rèn zhēn de rén xué xí", title: "Sợ gặp cô Lý", say: "以后我要多向认真的人学习。", map: "向认真的人学习", app: "Cầu thang",
        place: "Trong toà nhà học, Lưu Tiểu Tuyết và bạn cùng lớp vừa đi vừa nói.", image: img("scene-1"), book: "Sách trang 155 và 156",
        dialogue: [
          ["xiaoxue", "别再向前走了，李老师的办公室已经到了。", "Đừng đi tiếp nữa, đến văn phòng cô Lý rồi."],
          ["classmate", "你进去吧，我在楼梯那儿等你。我害怕见李老师。", "Bạn vào đi, mình đợi bạn ở chỗ cầu thang. Mình sợ gặp cô Lý."],
          ["xiaoxue", "怎么回事？", "Sao thế?"],
          ["classmate", "最近我做错了好几件事，我怕李老师生气。", "Dạo này mình làm sai mấy việc liền, mình sợ cô Lý giận."],
          ["xiaoxue", "你想多了，做错事情是很常见的。", "Bạn nghĩ nhiều quá, làm sai là chuyện thường mà."],
          ["classmate", "我把简单的事情做错了，李老师一定觉得我不认真。", "Việc đơn giản mà mình làm sai, chắc cô Lý thấy mình không chăm chú."],
          ["xiaoxue", "有的人虽然很聪明，但是会在简单的事情中出错，因为他们认为事情简单，就不会认真去做了。", "Có người tuy rất thông minh nhưng lại sai ở việc đơn giản, vì họ cho là việc dễ nên không làm cẩn thận."],
          ["classmate", "你说的就是我，以后我要多向认真的人学习。", "Bạn nói đúng mình rồi, sau này mình phải học hỏi người chăm chỉ nhiều hơn."],
        ],
        words: [
          { zh: "向", py: "xiàng", pos: "giới từ", vi: "về phía, hướng tới", en: "to; toward", hv: "hướng", image: img("w-xiang"), ex: [["向前走，别向左走。", "Đi thẳng, đừng rẽ trái."]] },
          { zh: "楼梯", py: "lóutī", pos: "danh từ", vi: "cầu thang", en: "stairs", hv: "lâu thê", image: img("w-louti"), ex: [["我们走楼梯吧。", "Mình đi thang bộ nhé."]] },
          { zh: "害怕", py: "hàipà", pos: "động từ", vi: "sợ", en: "be afraid", hv: "hại phạ", image: img("w-haipa"), ex: [["她害怕狗。", "Cô ấy sợ chó."]] },
          { zh: "生气", py: "shēngqì", pos: "động từ", vi: "giận, tức giận", en: "get angry", hv: "sinh khí", image: img("w-shengqi"), ex: [["妈妈生气了。", "Mẹ giận rồi."]] },
          { zh: "常见", py: "chángjiàn", pos: "tính từ", vi: "thường gặp", en: "common", hv: "thường kiến", image: img("w-changjian"), ex: [["这种花很常见。", "Loài hoa này rất thường gặp."]] },
          { zh: "聪明", py: "cōngmíng", pos: "tính từ", vi: "thông minh", en: "clever", hv: "thông minh", image: img("w-congming"), ex: [["这个孩子真聪明。", "Đứa bé này thông minh thật."]] },
          { zh: "错", py: "cuò", pos: "danh từ", vi: "lỗi, cái sai", en: "mistake", hv: "thác", image: img("w-cuo"), ex: [["这是我的错。", "Đây là lỗi của tôi."]] },
          { zh: "认为", py: "rènwéi", pos: "động từ", vi: "cho rằng", en: "think; consider", hv: "nhận vi", image: img("w-renwei"), ex: [["我认为你说得对。", "Tôi cho rằng bạn nói đúng."]] },
        ],
        grammar: [
          { title: "向: về phía ai, học ai", formula: ["ai", "向 + hướng / người", "động từ"], image: img("w-xiang"),
            vi: "Hướng đi, hoặc người mà hành động nhắm tới.",
            arrows: [
              { from: "孩子看见妈妈，跑过去。", to: "孩子向妈妈跑过去。", why: "Chạy về phía mẹ." },
              { from: "他很认真。我学习他。", to: "我向他学习。", why: "Học hỏi anh ấy." },
              { from: "我要学习向认真的人。", to: "我要向认真的人学习。", why: "向 + người đứng trước động từ.", fix: true },
            ],
            ex: [["孩子一看见妈妈，就向她跑过去了。", "Đứa bé vừa thấy mẹ liền chạy về phía mẹ."]],
            build: [["我", "tôi"], ["向老师", "với cô giáo"], ["请了", "xin rồi"], ["一天假。", "nghỉ một ngày"]], buildVi: "Tôi xin cô giáo nghỉ một ngày rồi.",
          },
        ],
        strokes: ["向", "怕"],
      },
      {
        id: "2", time: "课文 2", zh: "太阳从西边出来了", tone: "tài yáng cóng xī biān chū lai le", title: "Mặt trời mọc đằng Tây", say: "你不是喜欢玩电脑吗？你可以去看看跟电脑有关系的书。", map: "太阳从西边出来了", app: "Cửa phòng đọc",
        place: "Ở cửa phòng đọc, Bạch Gia Nguyệt gặp Trần Thiên Trung.", image: img("scene-2"), book: "Sách trang 156 đến 158",
        dialogue: [
          ["jiayue", "太阳从西边出来了？这几天怎么总是在图书馆看见你？", "Mặt trời mọc đằng Tây à? Sao mấy hôm nay toàn thấy bạn ở thư viện thế?"],
          ["tian", "这有什么奇怪的？我是来学习的。", "Có gì lạ đâu? Mình đến để học mà."],
          ["jiayue", "你怎么还来图书馆学习？同学们都在到处找工作呢。", "Sao bạn còn đến thư viện học? Các bạn đang đi tìm việc khắp nơi kìa."],
          ["tian", "我不想现在就工作，还想继续学习，我爸妈也同意。可我还没想好学什么，所以来图书馆看看。", "Mình không muốn đi làm ngay, muốn học tiếp, bố mẹ mình cũng đồng ý. Nhưng mình chưa nghĩ ra học gì nên đến thư viện xem."],
          ["jiayue", "你不是喜欢玩电脑吗？你可以去看看跟电脑有关系的书。", "Chẳng phải bạn thích chơi máy tính sao? Bạn xem thử sách liên quan đến máy tính đi."],
          ["tian", "你说得对，我记得那个屋子里有些跟电脑有关的书，我去找找。", "Bạn nói đúng, mình nhớ phòng kia có mấy cuốn về máy tính, để mình đi tìm."],
        ],
        words: [
          { zh: "到处", py: "dàochù", pos: "phó từ", vi: "khắp nơi", en: "everywhere", hv: "đáo xử", image: img("w-daochu"), ex: [["春天到处都是花。", "Mùa xuân khắp nơi đều là hoa."]] },
          { zh: "继续", py: "jìxù", pos: "động từ", vi: "tiếp tục", en: "continue", hv: "kế tục", image: img("w-jixu"), ex: [["休息一下，再继续走。", "Nghỉ một chút rồi đi tiếp."]] },
          { zh: "同意", py: "tóngyì", pos: "động từ", vi: "đồng ý", en: "agree", hv: "đồng ý", image: img("w-tongyi"), ex: [["我同意你的意见。", "Tôi đồng ý với ý kiến của bạn."]] },
          { zh: "可", py: "kě", pos: "liên từ", vi: "nhưng", en: "but", hv: "khả", image: img("w-ke"), ex: [["我想去，可我太忙了。", "Tôi muốn đi nhưng tôi bận quá."]] },
          { zh: "屋子", py: "wūzi", pos: "danh từ", vi: "căn phòng", en: "room", hv: "ốc tử", image: img("w-wuzi"), ex: [["屋子里很安静。", "Trong phòng rất yên tĩnh."]] },
          { zh: "有关", py: "yǒuguān", pos: "động từ", vi: "liên quan, về", en: "have to do with", hv: "hữu quan", image: img("w-youguan"), ex: [["这本书跟电脑有关。", "Cuốn sách này liên quan đến máy tính."]] },
        ],
        grammar: [
          { title: "不是……吗？: chẳng phải … sao?", formula: ["ai", "不是 + điều cả hai biết + 吗"], image: img("scene-2"),
            vi: "Câu hỏi để nhắc lại, hoặc tỏ ra ngạc nhiên. Ý là khẳng định.",
            arrows: [
              { from: "你喜欢玩电脑。我记得。", to: "你不是喜欢玩电脑吗？", why: "Chẳng phải bạn thích sao?" },
              { from: "考试是下个月。", to: "考试不是下个月吗？", why: "Ngạc nhiên." },
              { from: "不是你说今天有事？", to: "你不是说今天有事吗？", why: "不是 đứng sau người, cuối câu có 吗.", fix: true },
            ],
            ex: [["你不是说今天有事吗？为什么来了？", "Chẳng phải bạn nói hôm nay có việc sao? Sao lại đến?"]],
          },
        ],
        strokes: ["继", "意"],
      },
      {
        id: "3", time: "课文 3", zh: "去哪个国家", tone: "qù nǎ ge guó jiā", title: "Đi du học ở đâu?", say: "我还没想好学什么，更没想好去哪个国家。", map: "去哪个国家", app: "Sân trường",
        place: "Ở trong trường, Lý Văn và Trần Thiên Trung trò chuyện.", image: img("scene-3"), book: "Sách trang 158 và 159",
        dialogue: [
          ["liwen", "天中，你的手机怎么关机了？", "Thiên Trung, sao điện thoại bạn tắt máy thế?"],
          ["tian", "我的手机没电了。你找我有事吗？", "Điện thoại mình hết pin. Bạn tìm mình có việc gì à?"],
          ["liwen", "前天我看见家月了，她告诉我你打算继续留学？", "Hôm kia mình gặp Gia Nguyệt, bạn ấy bảo bạn định đi du học tiếp?"],
          ["tian", "是，可是我还没想好学什么，更没想好去哪个国家。", "Ừ, nhưng mình chưa nghĩ ra học gì, càng chưa nghĩ ra đi nước nào."],
          ["liwen", "你可以去中国学中文啊。比如可以去北京、上海这样的大城市，那里有很多好大学，也有很多留学生。", "Bạn có thể sang Trung Quốc học tiếng Trung mà. Ví dụ đến những thành phố lớn như Bắc Kinh, Thượng Hải, ở đó có nhiều trường tốt, cũng nhiều du học sinh."],
          ["tian", "好，那我上网查一查。", "Được, vậy để mình lên mạng tra thử."],
          ["liwen", "我给你介绍几个有用的网站。", "Mình giới thiệu cho bạn mấy trang web hữu ích nhé."],
        ],
        words: [
          { zh: "关机", py: "guānjī", pos: "động từ", vi: "tắt máy", en: "turn off (phone)", hv: "quan cơ", image: img("w-guanji"), ex: [["看电影的时候请关机。", "Khi xem phim xin tắt máy."]] },
          { zh: "前天", py: "qiántiān", pos: "danh từ", vi: "hôm kia", en: "the day before yesterday", hv: "tiền thiên", image: img("w-qiantian"), ex: [["我前天去看他了。", "Hôm kia tôi đi thăm anh ấy."]] },
          { zh: "留学", py: "liúxué", pos: "động từ", vi: "du học", en: "study abroad", hv: "lưu học", image: img("w-liuxue"), ex: [["她想去中国留学。", "Cô ấy muốn đi Trung Quốc du học."]] },
          { zh: "国家", py: "guójiā", pos: "danh từ", vi: "quốc gia, đất nước", en: "country", hv: "quốc gia", image: img("w-guojia"), ex: [["你去过几个国家？", "Bạn đã đến mấy nước rồi?"]] },
          { zh: "比如", py: "bǐrú", pos: "động từ", vi: "ví dụ như", en: "for example", hv: "tỷ như", image: img("w-biru"), ex: [["我喜欢运动，比如跑步、游泳。", "Tôi thích thể thao, ví dụ chạy bộ, bơi lội."]] },
          { zh: "查", py: "chá", pos: "động từ", vi: "tra, tra cứu", en: "look up", hv: "tra", image: img("w-cha"), ex: [["我上网查一查。", "Tôi lên mạng tra thử."]] },
          { zh: "有用", py: "yǒuyòng", pos: "tính từ", vi: "có ích, hữu ích", en: "useful", hv: "hữu dụng", image: img("w-youyong"), ex: [["这个方法很有用。", "Cách này rất hữu ích."]] },
        ],
        grammar: [
          { title: "……，更……: càng … hơn", formula: ["việc một", "更 + việc hai, mức cao hơn"], image: img("w-guojia"),
            vi: "Vế sau tiến thêm một bước.",
            arrows: [
              { from: "要多听。要多说。", to: "要多听多看，更要多说多练。", why: "Nói và luyện còn cần hơn." },
              { from: "我学会了中文。我了解了文化。", to: "我学会了中文，更了解了中国文化。", why: "Tiến thêm một bước." },
              { from: "我没想好学什么，没更想好去哪儿。", to: "我没想好学什么，更没想好去哪儿。", why: "更 đứng trước 没.", fix: true },
            ],
            ex: [["想提高中文水平要多听多看，更要多说多练。", "Muốn giỏi tiếng Trung phải nghe nhiều đọc nhiều, càng phải nói nhiều luyện nhiều."]],
          },
        ],
        chain: { frame: "我喜欢运动，比如___。", vi: "Ví dụ như gì?", title: "Tôi thích thể thao, ví dụ ….", items: [["跑步", "Tôi thích thể thao, ví dụ chạy bộ."], ["游泳", "Tôi thích thể thao, ví dụ bơi lội."], ["踢球", "Tôi thích thể thao, ví dụ đá bóng."]] },
        strokes: ["留", "查"],
      },
      {
        id: "4", time: "课文 4", zh: "真正喜欢什么", tone: "zhēn zhèng xǐ huan shén me", title: "Sau này muốn làm gì?", say: "我认为只有想清楚自己真正喜欢什么，才能做出最合适的选择。", map: "真正喜欢什么", app: "Nhật ký",
        place: "Ở nhà, Trần Thiên Trung viết nhật ký.", image: img("scene-4"), book: "Sách trang 159 đến 162", letter: "nhật ký của Trần Thiên Trung",
        dialogue: [
          ["tian", "大学生活马上就要结束了，我最近经常被问到一个问题：“你以后想做什么？”这个问题真不容易回答。", "Đời sinh viên sắp kết thúc rồi, dạo này tôi hay bị hỏi một câu: “Sau này bạn muốn làm gì?” Câu này thật không dễ trả lời."],
          ["tian", "我也问了几个同学，大家选择的方向都不同。有的想继续在学校学习，有的打算出国留学，还有的决定先找工作。", "Tôi cũng hỏi mấy bạn học, hướng mọi người chọn đều khác nhau. Có bạn muốn học tiếp ở trường, có bạn định ra nước ngoài du học, còn có bạn quyết định tìm việc trước."],
          ["tian", "我认为只有想清楚自己真正喜欢什么，才能做出最合适的选择。", "Tôi cho rằng chỉ khi nghĩ rõ mình thật sự thích gì mới có thể chọn được hướng hợp nhất."],
          ["tian", "对我来说，想清楚“真正喜欢什么”是个难题。", "Với tôi, nghĩ cho rõ “thật sự thích gì” là một câu hỏi khó."],
        ],
        words: [
          { zh: "容易", py: "róngyì", pos: "tính từ", vi: "dễ", en: "easy", hv: "dung dị", image: img("w-rongyi"), ex: [["这个问题很容易。", "Câu hỏi này rất dễ."]] },
          { zh: "回答", py: "huídá", pos: "động từ", vi: "trả lời", en: "answer", hv: "hồi đáp", image: img("w-huida"), ex: [["请回答我的问题。", "Xin trả lời câu hỏi của tôi."]] },
          { zh: "方向", py: "fāngxiàng", pos: "danh từ", vi: "phương hướng", en: "direction", hv: "phương hướng", image: img("w-fangxiang"), ex: [["你走错方向了。", "Bạn đi nhầm hướng rồi."]] },
          { zh: "只有", py: "zhǐyǒu", pos: "liên từ", vi: "chỉ có, chỉ khi", en: "only if", hv: "chỉ hữu", image: img("w-zhiyou"), ex: [["只有努力，才会成功。", "Chỉ có cố gắng mới thành công."]] },
          { zh: "真正", py: "zhēnzhèng", pos: "phó từ", vi: "thật sự", en: "really", hv: "chân chính", image: img("w-zhenzheng"), ex: [["你真正喜欢什么？", "Bạn thật sự thích gì?"]] },
          { zh: "难题", py: "nántí", pos: "danh từ", vi: "câu hỏi khó, bài toán khó", en: "difficult problem", hv: "nan đề", image: img("w-nanti"), ex: [["这是一个难题。", "Đây là một câu hỏi khó."]] },
        ],
        grammar: [
          { title: "只有……，才……: chỉ có … mới …", formula: ["只有 + điều kiện duy nhất", "才 + kết quả"], image: img("w-zhiyou"),
            vi: "Không có điều kiện đó thì không có kết quả.",
            arrows: [
              { from: "每天锻炼。身体会越来越健康。", to: "只有每天锻炼，身体才会越来越健康。", why: "Phải tập mỗi ngày." },
              { from: "多听多说。水平能提高。", to: "只有多听多说，水平才能提高。", why: "Phải nghe nói nhiều." },
              { from: "只有每天练习，你会提高。", to: "只有每天练习，你才会提高。", why: "Vế sau phải có 才.", fix: true },
            ],
            ex: [["只有多听、多说、多看，你的中文水平才能提高。", "Chỉ có nghe nhiều, nói nhiều, đọc nhiều thì tiếng Trung của bạn mới khá lên."]],
          },
        ],
        fill: [
          ["在生活中，因为不认真做错事情是很___的。", "常见", "Trong cuộc sống, làm sai vì không cẩn thận là chuyện thường gặp."],
          ["这个问题我还没想清楚怎么___他。", "回答", "Câu này tôi chưa nghĩ ra trả lời anh ấy thế nào."],
          ["他说的话我一句也不___。", "同意", "Lời anh ấy nói tôi không đồng ý câu nào."],
          ["你为什么___找我？有什么急事？", "到处", "Sao bạn tìm tôi khắp nơi thế? Có việc gì gấp à?"],
          ["中国的很多城市历史都很长，___北京、南京、西安。", "比如", "Nhiều thành phố Trung Quốc có lịch sử lâu đời, ví dụ Bắc Kinh, Nam Kinh, Tây An."],
        ],
        look: [
          { image: img("look-1"), zh: "昨天有一个跟留学___的会议。", a: "有关", vi: "Hôm qua có một buổi họp về du học." },
          { image: img("look-2"), zh: "你不是知道她要去___吗？", a: "留学", vi: "Chẳng phải bạn biết cô ấy sắp đi du học sao?" },
          { image: img("look-3"), zh: "我中午看见她一个人___前走了。", a: "向", vi: "Trưa nay tôi thấy cô ấy đi thẳng một mình." },
          { image: img("look-4"), zh: "他的手机___了，我找不到他。", a: "关机", vi: "Điện thoại anh ấy tắt máy rồi, tôi không tìm được anh ấy." },
        ],
        pairTitle: "Nói về sau này",
        pair: [["你以后想做什么？", "Sau này bạn muốn làm gì?"], ["我还没想好。你不是想当老师吗？", "Mình chưa nghĩ ra. Chẳng phải bạn muốn làm giáo viên sao?"], ["是啊，可是只有努力学习，才能当好老师。", "Ừ, nhưng chỉ có cố gắng học mới làm giáo viên giỏi được."], ["我要多向你学习！", "Mình phải học hỏi bạn nhiều hơn!"]],
        strokes: ["题", "易"],
      },
    ],

    walk: {
      intro: "Sáu tấm biển đang chờ bạn chỉ đường. Mỗi câu đúng là một con đường mở ra.", got: "Đúng hướng rồi!",
      stops: [
        { time: "Hành lang", vi: "Nhắc bạn đừng đi tiếp nữa.", a: "别再向前走了。", o: ["别再走向前面了。","向前别再走了。"] },
        { time: "Lớp học", vi: "Nói mình phải học hỏi người chăm chỉ.", a: "我要多向认真的人学习。", o: ["我要多学习向认真的人。","我向要多认真的人学习。"] },
        { time: "Thư viện", vi: "Hỏi: chẳng phải bạn thích máy tính sao?", a: "你不是喜欢玩电脑吗？", o: ["不是你喜欢玩电脑？","你喜欢不是玩电脑吗？"] },
        { time: "Sân trường", vi: "Nói chưa nghĩ ra học gì, càng chưa biết đi đâu.", a: "我没想好学什么，更没想好去哪儿。", o: ["我没想好学什么，没更想好去哪儿。","我更没想好学什么，去哪儿没想好。"] },
        { time: "Trước máy tính", vi: "Nói chỉ có cố gắng mới tiến bộ.", a: "只有努力，才能提高。", o: ["只有努力，能提高。","才努力，只有能提高。"] },
        { time: "Văn phòng", vi: "Nói mình xin cô giáo nghỉ.", a: "我向老师请假了。", o: ["我请假了向老师。","向我老师请假了。"] },
      ],
      all: "Sáu con đường đều mở. Bạn không lạc được đâu!", some: "Mới mở được {n} con đường. Đi lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Nói đi về hướng nào.", "向前走，就到了。"],
      ["Nói sẽ học hỏi ai.", "我要多向你学习。"],
      ["Nhắc lại điều cả hai biết.", "你不是喜欢玩电脑吗？"],
      ["Nói tiến thêm một bước.", "要多听，更要多说。"],
      ["Nói điều kiện duy nhất.", "只有努力，才能提高。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Tôi phải học hỏi người chăm chỉ.", a: "我要向认真的人学习。", o: ["我要学习向认真的人。","我向要认真的人学习。"] },
      { id: "q2", l: 1, mode: "listen", say: "你进去吧，我在楼梯那儿等你。", q: "Nghe. Bạn ấy đợi ở đâu?", a: "chỗ cầu thang", o: ["trong văn phòng","cổng trường"] },
      { id: "q3", l: 1, mode: "order", q: "Đứa bé chạy về phía mẹ.", a: ["孩子","向妈妈","跑","过去了。"] },
      { id: "q4", l: 1, mode: "mc", q: "做错事情是很___的，别难过。", a: "常见", o: ["聪明","害怕"] },
      { id: "q5", l: 1, mode: "tone", say: "楼梯", q: "Nghe và chọn pinyin đúng.", a: "lóutī", o: ["lòutī","lóutí"] },
      { id: "q6", l: 1, mode: "tf", q: "小雪的同学害怕见李老师。", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "我___你说得对。", a: "认为", o: ["生气","向"] },
      { id: "q8", l: 2, mode: "mc", q: "Chẳng phải bạn thích chơi máy tính sao?", a: "你不是喜欢玩电脑吗？", o: ["不是你喜欢玩电脑？","你喜欢不是玩电脑吗？"] },
      { id: "q9", l: 2, mode: "listen", say: "我不想现在就工作，还想继续学习。", q: "Nghe. Bạn ấy muốn gì?", a: "học tiếp", o: ["đi làm ngay","đi chơi"] },
      { id: "q10", l: 2, mode: "order", q: "Chẳng phải tháng sau mới thi sao?", a: ["考试","不是","下个月","吗？"] },
      { id: "q11", l: 2, mode: "mc", q: "春天来了，___都是花。", a: "到处", o: ["有关","继续"] },
      { id: "q12", l: 2, mode: "tone", say: "同意", q: "Nghe và chọn pinyin đúng.", a: "tóngyì", o: ["tōngyì","tǒngyí"] },
      { id: "q13", l: 2, mode: "tf", q: "陈天中的爸妈不同意他继续学习。", a: "Sai", why: "他爸妈也同意。" },
      { id: "q14", l: 2, mode: "mc", q: "这本书跟电脑___。", a: "有关", o: ["有些","有名"] },
      { id: "q15", l: 3, mode: "mc", q: "Phải nghe nhiều, càng phải nói nhiều.", a: "要多听，更要多说。", o: ["更要多听，要多说。","要多听，要更说多。"] },
      { id: "q16", l: 3, mode: "listen", say: "我的手机没电了。", q: "Nghe. Điện thoại bạn ấy sao rồi?", a: "hết pin", o: ["bị mất","mới mua"] },
      { id: "q17", l: 3, mode: "order", q: "Tôi càng chưa nghĩ ra đi nước nào.", a: ["我","更","没想好","去哪个国家。"] },
      { id: "q18", l: 3, mode: "mc", q: "我喜欢运动，___跑步、游泳。", a: "比如", o: ["可","查"] },
      { id: "q19", l: 3, mode: "tone", say: "国家", q: "Nghe và chọn pinyin đúng.", a: "guójiā", o: ["guǒjiā","guōjià"] },
      { id: "q20", l: 3, mode: "tf", q: "李文给陈天中介绍了几个网站。", a: "Đúng" },
      { id: "q21", l: 3, mode: "mc", q: "不懂的词，我上网___一___。", a: "查", o: ["向","错"] },
      { id: "q22", l: 4, mode: "mc", q: "Chỉ có cố gắng mới tiến bộ.", a: "只有努力，才能提高。", o: ["只有努力，能提高。","才努力，只有提高。"] },
      { id: "q23", l: 4, mode: "listen", say: "大家选择的方向都不同。", q: "Nghe. Hướng mọi người chọn thế nào?", a: "khác nhau", o: ["giống nhau","rất dễ"] },
      { id: "q24", l: 4, mode: "order", q: "Câu này thật không dễ trả lời.", a: ["这个问题","真","不容易","回答。"] },
      { id: "q25", l: 4, mode: "mc", q: "这是一个___，没有人会做。", a: "难题", o: ["方向","国家"] },
      { id: "q26", l: 4, mode: "tone", say: "容易", q: "Nghe và chọn pinyin đúng.", a: "róngyì", o: ["rōngyì","rǒngyí"] },
      { id: "q27", l: 4, mode: "tf", q: "陈天中已经想清楚自己喜欢什么了。", a: "Sai", why: "他觉得这是个难题。" },
      { id: "q28", l: 4, mode: "mc", q: "你___喜欢什么？", a: "真正", o: ["只有","到处"] },
    ],

    /* the road sign, the sentence, Vietnamese, picture */
    roads: [["跑过去", "孩子向妈妈跑过去。", "Đứa bé chạy về phía mẹ.", "heart"], ["请假", "我向老师请假。", "Tôi xin cô giáo nghỉ.", "board"], ["向前走", "向前走，就到了。", "Đi thẳng là tới.", "flag"], ["学习", "我要向认真的人学习。", "Tôi phải học hỏi người chăm chỉ.", "star"], ["借书", "我向朋友借书。", "Tôi mượn sách của bạn.", "books"], ["看", "请大家向右边看。", "Mời mọi người nhìn sang bên phải.", "eye"]],
    isnt: [["你喜欢玩电脑。", "你不是喜欢玩电脑吗？", "Chẳng phải bạn thích chơi máy tính sao?"], ["你今天有事。", "你不是今天有事吗？", "Chẳng phải hôm nay bạn có việc sao?"], ["考试是下个月。", "考试不是下个月吗？", "Chẳng phải tháng sau mới thi sao?"], ["他去留学了。", "他不是去留学了吗？", "Chẳng phải cậu ấy đi du học rồi sao?"]],
    only: [["每天锻炼", "身体", "会健康", "Chỉ có tập mỗi ngày thì người mới khoẻ."], ["多听多说", "中文", "能提高", "Chỉ có nghe nói nhiều thì tiếng Trung mới khá lên."], ["早点儿睡", "明天", "不会累", "Chỉ có ngủ sớm thì mai mới không mệt."], ["认真想", "你", "能回答", "Chỉ có nghĩ kỹ thì bạn mới trả lời được."]],
  };
  const U = window.PCA_UNIT;
  U.onlySay = (t) => `只有${t[0]}，${t[1]}才${t[2]}。`;
  U.extraSay = [...U.roads.map((r) => r[1]), ...U.isnt.map((r) => r[0]), ...U.isnt.map((r) => r[1]), ...U.only.map(U.onlySay), "你想向哪边走？", "别再向前走了！", "怎么总看见你？", "去哪个国家？", "以后想做什么？", "我要多向你学习！"];
  /* six signs, 100 x 100 */
  const N = "#33180a", R = "#e23a2e", Y = "#ffe45c", W = "#ffffff", B = "#2f7fb8", G = "#2f9a5f";
  const I = {
    heart: `<circle cx="38" cy="22" r="15" fill="${N}"/><path d="M14 92V62q0-22 24-22t24 22v30z" fill="${R}"/><path d="M62 58l24-14" stroke="${R}" stroke-width="12" stroke-linecap="round"/><path d="M80 82V66q0-8 8-8t8 8v16z" fill="${B}"/><circle cx="88" cy="50" r="8" fill="${N}"/>`,
    board: `<path d="M6 14h88v56H6z" fill="${G}" stroke="${N}" stroke-width="6"/><path d="M20 34h40M20 48h26" stroke="${W}" stroke-width="6" stroke-linecap="round"/><path d="M28 70L18 94M72 70l10 24" stroke="${N}" stroke-width="7"/>`,
    flag: `<path d="M26 6v88" stroke="${N}" stroke-width="8" stroke-linecap="round"/><path d="M30 10h56L72 30l14 20H30z" fill="${R}"/><path d="M8 94h44" stroke="${N}" stroke-width="8" stroke-linecap="round"/>`,
    star: `<path d="M30 6h40L58 40H42z" fill="${B}"/><circle cx="50" cy="64" r="30" fill="${Y}" stroke="${N}" stroke-width="5"/><path d="M50 44l6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z" fill="${R}"/>`,
    books: `<path d="M8 72h78v20H8z" fill="${B}"/><path d="M16 50h70v20H16z" fill="${R}"/><path d="M10 28h72v20H10z" fill="${G}"/><path d="M20 38h22M26 60h22M18 82h22" stroke="${W}" stroke-width="6"/>`,
    eye: `<path d="M4 52q46-54 92 0-46 54-92 0z" fill="${W}" stroke="${N}" stroke-width="6"/><circle cx="60" cy="52" r="19" fill="${B}"/><circle cx="64" cy="52" r="9" fill="${N}"/>` };
  U.sign = (k) => `<svg class="sg" viewBox="0 0 100 100" aria-hidden="true">${I[k]}</svg>`;
  U.arrow = `<svg class="aw" viewBox="0 0 100 260" aria-hidden="true"><path d="M50 4l46 78H70v172q0 4-4 4H34q-4 0-4-4V82H4z" fill="${W}" stroke="${N}" stroke-width="7" stroke-linejoin="round"/></svg>`;
})();
