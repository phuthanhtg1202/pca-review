/* YCT 3 (YCT标准教程 3), Lesson 12: 复习. All content of the review page and the presentation. Source: book pages 58–60 and the award on page 71.
   For children of about 6 to 10.
   From the book: the 18 pictures and four folders, the 12 drawers with the clapping game, the two diary pictures with 8 differences and the award.
   Written for this page: the diary story around them, the sentences for the drawers and the differences, the sentence notebook of the whole book, the review walk,
   the questions and every Vietnamese line. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  const W = (zh, py, pos, vi, en, hv, i, ex, exVi, note) => ({ zh, py, pos, vi, en, hv, image: img(i), ex: [[ex, exVi]], note });
  const P = (w, vi, i) => ({ w, vi, image: img(i) });
  window.PCA_UNIT = {
    meta: {
      id: "yct3-lesson12-review", course: "YCT 3", lesson: "Bài 12", kit: ["yct-parts"],
      title: "复习", titlePy: "fù xí", titleVi: "Ôn tập",
      hero: "我的日记", heroPy: "wǒ de rì jì", line: "Quyển nhật ký xanh đã gần kín trang. Mở lại từ đầu, xếp hình, mở ngăn kéo, tìm điểm khác nhau, rồi nhận giấy khen nhé!",
      about: "Ôn cả sách: gọi tên và xếp 18 hình vào bốn cặp hồ sơ, mở tủ 12 ngăn kéo rồi chơi vỗ tay đoán từ, tìm 8 điểm khác nhau giữa hai trang nhật ký, nói lại câu mẫu của 11 bài và nhận giấy khen. Trang làm theo quyển nhật ký bìa xanh có kẹp giấy và nhãn đánh dấu.",
      theme: "#3f7d20", navLabel: "Nhãn đánh dấu", startLabel: "Mở nhật ký", home: "../../index.html",
    },
    design: {
      concept: "a child's green diary lying open: ruled paper, washi tape, stuck-in photos, sticky index tabs",
      navigation: "eight sticky index tabs in different heights, the open one is pulled out",
      signature: "four folders to sort 18 pictures, a cabinet of 12 drawers with a clapping game, and spot the 8 differences between two diary pages",
      fonts: ["Signika", "LXGW WenKai GB", "Andika"], palette: ["#3f7d20", "#17320a", "#f4f9ea", "#ffb52e", "#e4572e", "#2f7fb8"],
      motifs: ["ruled paper", "index tabs", "washi tape", "paper clip"],
    },
    hero: { image: img("hero"), focus: "60% 45%" },

    lexicon: {
      /* earlier lessons */ "心": "xīn", "大家": "dà jiā", "李": "Lǐ", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "放": "fàng", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "天": "tiān", "是": "shì", "很": "hěn", "一": "yī", "几": "jǐ", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "想": "xiǎng", "十": "shí", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "今": "jīn", "真": "zhēn", "去": "qù", "哪儿": "nǎ r", "明": "míng", "在": "zài", "电": "diàn", "作": "zuò", "边": "biān", "女": "nǚ", "男": "nán", "分": "fēn", "衣": "yī", "朋友": "péng you", "他": "tā", "做": "zuò", "电话": "diàn huà", "到": "dào", "医生": "yī shēng", "唱": "chàng", "歌": "gē", "友": "yǒu", "朋": "péng", "找": "zhǎo", "医": "yī", "说": "shuō", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "知": "zhī", "日": "rì", "下": "xià", "外": "wài", "雨": "yǔ", "雪": "xuě", "打": "dǎ", "月": "yuè", "年": "nián", "话": "huà", "她们": "tā men", "爱": "ài", "完": "wán", "妹妹": "mèi mei", "事": "shì", "猫": "māo", "小猫": "xiǎo māo", "狗": "gǒu", "小狗": "xiǎo gǒu", "游": "yóu", "教": "jiào", "走": "zǒu", "面": "miàn", "爸": "bà", "生日": "shēng rì", "足": "zú", "泳": "yǒng", "篮球": "lán qiú", "踢": "tī", "足球": "zú qiú", "球": "qiú", "左": "zuǒ", "右": "yòu", "路": "lù", "条": "tiáo", "服": "fú", "鱼": "yú", "步": "bù", "几个": "jǐ gè", "动": "dòng", "最": "zuì", "跑得": "pǎo de", "找到": "zhǎo dào", "情": "qíng", "出": "chū", "乐": "lè", "画": "huà", "画画": "huà huà", "记": "jì", "三岁": "sān suì", "小李": "Xiǎo Lǐ", "房": "fáng", "孩": "hái", "跳": "tiào", "舞": "wǔ", "包": "bāo", "几年": "jǐ nián", "长": "cháng", "张": "zhāng", "子": "zi", "丢": "diū", "什": "shén", "么": "me", "复": "fù", "习": "xí", "业": "yè", "我的": "wǒ de", "姐": "jiě", "到了": "dào le", "三年": "sān nián", "作业": "zuò yè", "年级": "nián jí", "自": "zì", "准": "zhǔn", "十二": "shí èr", "星": "xīng", "现": "xiàn", "喜": "xǐ", "欢": "huān", "同事": "tóng shì", "亮": "liàng", "邻": "lín", "鸡": "jī", "蛋": "dàn", "糕": "gāo", "奶": "nǎi", "不同": "bù tóng", "邻居": "lín jū", "然": "rán", "表": "biǎo", "熊": "xióng", "三个": "sān gè", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "阿姨": "ā yí", "叔叔": "shū shu", "爱吃": "ài chī", "瓜": "guā", "程": "chéng", "护": "hù", "饿了": "è le", "物": "wù", "护士": "hù shi", "房东": "fáng dōng", "优": "yōu", "棒": "bàng", "道": "dào", "象": "xiàng", "强": "qiáng", "虎": "hǔ", "老虎": "lǎo hǔ", "猴子": "hóu zi", "猴": "hóu", "鼓": "gǔ", "面条": "miàn tiáo", "芳": "fāng", "奖": "jiǎng", "妹": "mèi", "男孩": "nán hái", "女孩": "nǚ hái", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "伟强": "Wěi qiáng", "伟": "wěi", "乌": "wū", "龟": "guī", "蜥蜴": "xī yì", "蜈蚣": "wú gōng", "东": "dōng", "弟": "dì", "西": "xī", "这是": "zhè shì", "我们都": "wǒ men dōu", "下雪了": "xià xuě le", "最快": "zuì kuài", "穿了": "chuān le", "阳": "yáng", "爷": "yé", "己": "jǐ", "饺": "jiǎo", "别哭": "bié kū", "下雨了": "xià yǔ le",
      "复习": "fù xí", "我的日记": "wǒ de rì jì", "日记": "rì jì", "游泳": "yóu yǒng", "踢足球": "tī zú qiú", "唱歌": "chàng gē", "打篮球": "dǎ lán qiú", "跳舞": "tiào wǔ", "跑步": "pǎo bù", "笑": "xiào", "快乐": "kuài lè", "哭": "kū", "下雨": "xià yǔ", "下雪": "xià xuě", "月亮": "yuè liang", "太阳": "tài yáng", "蛋糕": "dàn gāo", "鸡蛋": "jī dàn", "西瓜": "xī guā", "饺子": "jiǎo zi", "面条儿": "miàn tiáo r",
      "运动": "yùn dòng", "爱好": "ài hào", "自然": "zì rán", "心情": "xīn qíng", "食物": "shí wù", "天气": "tiān qì",
      "都": "dōu", "还": "hái", "太": "tài", "一起": "yì qǐ", "让": "ràng", "问": "wèn", "穿": "chuān", "送": "sòng", "别": "bié", "把": "bǎ", "知道": "zhī dào", "给": "gěi", "了": "le", "吧": "ba",
      "我们": "wǒ men", "喜欢": "xǐ huan", "最喜欢": "zuì xǐ huan", "一个": "yí ge", "想吃": "xiǎng chī", "今天": "jīn tiān", "冷": "lěng", "妈妈": "mā ma", "爸爸": "bà ba", "做作业": "zuò zuò yè", "老师": "lǎo shī", "几年级": "jǐ nián jí", "三年级": "sān nián jí", "能": "néng", "自己": "zì jǐ", "衣服": "yī fu", "出去": "chū qù", "给我": "gěi wǒ", "是谁": "shì shéi", "谁": "shéi", "打电话": "dǎ diàn huà", "哥哥": "gē ge",
      "左边": "zuǒ bian", "右边": "yòu bian", "奶奶": "nǎi nai", "爷爷": "yé ye", "走路": "zǒu lù", "儿子": "ér zi", "女孩儿": "nǚ hái r", "没穿": "méi chuān", "鞋": "xié", "很多": "hěn duō", "面包": "miàn bāo", "吃了": "chī le", "花": "huā", "没有": "méi yǒu", "熊猫": "xióng māo", "不笑": "bú xiào", "找不同": "zhǎo bù tóng", "说一说": "shuō yi shuō", "分一分": "fēn yi fēn", "找一找": "zhǎo yi zhǎo", "写": "xiě",
      "什么": "shén me", "画画儿": "huà huà r", "喂": "wèi", "您好": "nín hǎo", "再吃几个": "zài chī jǐ ge", "生日快乐": "shēng rì kuài lè", "笑一笑": "xiào yi xiào", "跑得快": "pǎo de kuài", "跑得最快": "pǎo de zuì kuài", "糖": "táng", "弟弟": "dì di", "在做": "zài zuò", "奖状": "jiǎng zhuàng", "同学": "tóng xué", "恭喜": "gōng xǐ", "学完": "xué wán", "标准": "biāo zhǔn", "教程": "jiào chéng", "表现": "biǎo xiàn", "优秀": "yōu xiù", "特": "tè", "颁": "bān", "此": "cǐ", "表示": "biǎo shì", "鼓励": "gǔ lì", "同学们": "tóng xué men", "再见": "zài jiàn", "真棒": "zhēn bàng", "十二个": "shí èr ge", "外面": "wài mian", "怎么": "zěn me", "扌": "shǒu", "明明": "Míng ming", "月月": "Yuè yue", "东西": "dōng xi", "丢了": "diū le", "找到了": "zhǎo dào le", "喝": "hē", "茶": "chá", "饿": "è", "三": "sān", "儿": "ér", "女儿": "nǚ ér", "天冷了": "tiān lěng le", "放哪儿": "fàng nǎr", "词": "cí", "戴": "dài", "门": "mén", "口": "kǒu", "起": "qǐ", "它": "tā", "跑": "pǎo", "快": "kuài", "得": "de", "不知道": "bù zhī dào", "呢": "ne", "有": "yǒu", "岁": "suì", "级": "jí",
    },

    cast: {
      mingming: { zh: "明明", vi: "Minh Minh", image: face("yct-mingming"), voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: face("yueyue"), voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "说一说", zh: "说一说", tone: "shuō yi shuō", title: "Nói tên chín hình đầu", say: "我最喜欢踢足球。",
        place: "Từ quyển nhật ký rơi ra cả chồng ảnh. Chín tấm đầu là lúc chơi, lúc cười và… lúc khóc nhè.", image: img("scene-1"), book: "Sách trang 58", map: "我最喜欢踢足球。",
        words: [], grammar: [], strokes: ["游", "跳"],
        say2: { zh: "我喜欢……", vi: "Chín tấm ảnh đầu", lead: "Nhìn ảnh, nói tên bằng tiếng Trung rồi mới chạm để kiểm tra.", cls: "", frames: [["词", "___", "___"]],
          items: [P("游泳", "bơi", "p-swim"), P("踢足球", "đá bóng", "p-football"), P("笑", "cười", "p-laugh"), P("唱歌", "hát", "p-sing"), P("打篮球", "chơi bóng rổ", "p-basketball"), P("跳舞", "nhảy múa", "p-dance"), P("跑步", "chạy bộ", "p-run"), P("快乐", "vui vẻ", "p-happy"), P("哭", "khóc", "p-cry")] },
      },
      {
        id: "2", time: "分一分", zh: "分一分", tone: "fēn yi fēn", title: "Xếp hình vào bốn cặp hồ sơ", say: "今天下雪了。",
        place: "Thêm chín tấm ảnh nữa: trời mưa, ông trăng, bánh kem… Bàn bừa quá, phải xếp gọn thôi!", image: img("scene-2"), book: "Sách trang 58", map: "今天下雪了。",
        words: [], grammar: [], strokes: ["雨", "亮"],
        say2: { zh: "这是什么？", vi: "Chín tấm ảnh sau", lead: "Nói tên cả chín tấm. Tấm nào ăn được?", cls: "", frames: [["词", "___", "___"]],
          items: [P("蛋糕", "bánh kem", "p-cake"), P("下雨", "mưa", "p-rain"), P("月亮", "mặt trăng", "p-moon"), P("鸡蛋", "trứng gà", "p-egg"), P("西瓜", "dưa hấu", "p-melon"), P("下雪", "tuyết rơi", "p-snow"), P("饺子", "sủi cảo", "p-dumpling"), P("面条儿", "mì sợi", "p-noodle"), P("太阳", "mặt trời", "p-sun")] },
        game: { zh: "放哪儿？", vi: "Mười tám hình, bốn cặp hồ sơ", lead: "Nói tên hình đang cầm trên tay, rồi chạm cặp hồ sơ hợp với nó. Xếp đủ 18 hình là bàn học gọn gàng!", cls: "on-pale" },
      },
      {
        id: "3", time: "找一找", zh: "十二个词", tone: "shí èr ge cí", title: "Tủ mười hai ngăn kéo", say: "把西瓜给我吧。",
        place: "Trong góc phòng có chiếc tủ gỗ mười hai ngăn. Mỗi ngăn cất một từ nhỏ mà câu nào cũng cần.", image: img("scene-3"), book: "Sách trang 59", map: "我们都喜欢踢足球。",
        cabinet: { zh: "十二个词", vi: "Tủ mười hai ngăn kéo", lead: "Mở một ngăn. Bạn đọc câu lên, tới từ bí mật thì vỗ tay một cái. Người đoán nói ra từ đó, rồi chạm để xem đúng không." },
        words: [
          W("都", "dōu", "phó từ", "đều", "all, both", "đô", "w-dou", "我们都喜欢踢足球。", "Chúng tớ đều thích đá bóng.", "都 đứng ngay trước động từ."),
          W("还", "hái", "phó từ", "còn, vẫn", "still, also", "hoàn", "w-hai", "我还想吃一个。", "Tớ còn muốn ăn thêm một cái.", "Đọc hái khi nghĩa là còn, vẫn."),
          W("太", "tài", "phó từ", "quá", "too", "thái", "w-tai", "今天太冷了。", "Hôm nay lạnh quá.", "太 hay đi với 了 ở cuối."),
          W("一起", "yì qǐ", "phó từ", "cùng nhau", "together", "nhất khởi", "w-yiqi", "我们一起唱歌吧。", "Chúng mình cùng hát đi.", "一 đọc yì vì 起 là thanh 3."),
          W("让", "ràng", "động từ", "bảo, để cho", "to let", "nhượng", "w-rang", "妈妈让我做作业。", "Mẹ bảo tớ làm bài tập.", "让 + người + việc phải làm."),
          W("问", "wèn", "động từ", "hỏi", "to ask", "vấn", "w-wen", "老师问我几年级。", "Thầy hỏi tớ học lớp mấy.", "Trong chữ 门 (cửa) có 口 (miệng): đứng ở cửa mà hỏi."),
          W("穿", "chuān", "động từ", "mặc, đi (giày)", "to wear", "xuyên", "w-chuan", "我能自己穿衣服。", "Tớ tự mặc quần áo được.", "Áo, quần, giày đều dùng 穿. Mũ thì dùng 戴."),
          W("送", "sòng", "động từ", "tặng", "to give as a gift", "tống", "w-song", "哥哥送我一个蛋糕。", "Anh tặng tớ một cái bánh kem.", "送 + người + món quà."),
          W("别", "bié", "phó từ", "đừng", "don't", "biệt", "w-bie", "别哭了，笑一笑。", "Đừng khóc nữa, cười lên nào.", "别 đứng trước việc không nên làm."),
          W("把", "bǎ", "giới từ", "(đem, lấy đồ vật)", "(moves the thing forward)", "bả", "w-ba", "把西瓜给我吧。", "Đưa dưa hấu cho tớ nhé.", "Ngay sau 把 là món đồ."),
          W("知道", "zhī dào", "động từ", "biết", "to know", "tri đạo", "w-zhidao", "你知道他是谁吗？", "Bạn biết bạn ấy là ai không?", "Không biết là 不知道."),
          W("给", "gěi", "động từ, giới từ", "cho, đưa cho", "to give; to, for", "cấp", "w-gei", "爸爸给我打电话。", "Bố gọi điện cho tớ.", "给 + người, rồi mới đến việc làm."),
        ],
        grammar: [], strokes: ["给", "别"],
      },
      {
        id: "4", time: "找不同", zh: "找不同", tone: "zhǎo bù tóng", title: "Tám điểm khác nhau", say: "左边下雨了，右边下雪了。",
        place: "Hai trang nhật ký vẽ hai buổi dã ngoại của cả nhà. Nhìn qua giống hệt, nhìn kỹ thì khác tám chỗ!", image: img("d-1"), book: "Sách trang 60", map: "左边下雨了，右边下雪了。",
        words: [], grammar: [], strokes: ["左", "右"],
        diff: { zh: "找不同", vi: "Hai trang nhật ký", lead: "Tìm chỗ khác nhau và nói thành câu với 左边…，右边…. Tìm được thì chạm thẻ để so với câu mẫu.", pics: [[img("d-1"), "左边", "Trang bên trái"], [img("d-2"), "右边", "Trang bên phải"]],
          items: [
            ["Thời tiết", "左边下雨了，右边下雪了。", "Bên trái mưa, bên phải tuyết rơi."], ["Bà", "左边的奶奶在跑步，右边的奶奶在跳舞。", "Bà bên trái đang chạy bộ, bà bên phải đang nhảy múa."], ["Ông", "左边的爷爷在跑步，右边的爷爷在走路。", "Ông bên trái đang chạy, ông bên phải đang đi bộ."], ["Bố", "左边的爸爸把西瓜给妈妈，右边的爸爸把西瓜给儿子。", "Bố bên trái đưa dưa hấu cho mẹ, bố bên phải đưa dưa hấu cho con trai."],
            ["Bạn vẽ tranh", "左边的女孩儿没穿鞋，右边的女孩儿穿了鞋。", "Bạn gái bên trái không đi giày, bạn bên phải có đi giày."], ["Bánh mì", "左边有很多面包，右边的面包都吃了。", "Bên trái có nhiều bánh mì, bên phải ăn hết bánh mì rồi."], ["Khăn trải", "左边有花，右边没有花。", "Khăn bên trái có hoa, bên phải không có hoa."], ["Gấu trúc", "左边的熊猫在笑，右边的熊猫不笑。", "Gấu trúc bên trái đang cười, bên phải không cười."],
          ] },
        pairTitle: "Mỗi bạn chỉ được nhìn một trang nhật ký",
        pair: [["左边下雨了，右边呢？", "Bên trái mưa, bên phải thì sao?"], ["右边下雪了。", "Bên phải tuyết rơi."], ["右边的奶奶在做什么？", "Bà bên phải đang làm gì?"], ["她在跳舞。左边的奶奶在跑步！", "Bà đang nhảy múa. Bà bên trái đang chạy bộ!"]],
      },
      {
        id: "5", time: "奖状", zh: "我的日记", tone: "wǒ de rì jì", title: "Câu mẫu cả sách và giấy khen", say: "我们都真棒！",
        place: "Trang cuối quyển nhật ký. Nói lại mỗi bài một câu, rồi viết tên mình lên tờ giấy khen đỏ chót.", image: img("scene-5"), book: "Sách trang 71", map: "生日快乐！",
        words: [], grammar: [], strokes: [],
        book11: { zh: "我的日记", vi: "Mười một trang, mười một câu", lead: "Đọc câu tiếng Việt, tự nói câu tiếng Trung thật to rồi mới lật trang để kiểm tra.",
          items: [["Tớ học lớp ba.", "我三年级。"], ["Bạn thích môn thể thao nào?", "你喜欢什么运动？"], ["Tớ đang vẽ tranh đây.", "我在画画儿呢。"], ["A lô, xin chào ạ!", "喂，您好！"], ["Ăn thêm mấy cái nữa đi.", "再吃几个。"], ["Em tự mặc được.", "我能自己穿。"], ["Chúc mừng sinh nhật!", "生日快乐！"], ["Tuyết rơi rồi.", "下雪了。"], ["Cười lên nào!", "笑一笑！"], ["Ai chạy nhanh?", "谁跑得快？"], ["Mẹ đưa kẹo cho em trai rồi.", "妈妈把糖给弟弟了。"]] },
        award: { zh: "奖状", vi: "Giấy khen", text: "恭喜你学完《YCT标准教程3》，表现优秀，特颁此奖状表示鼓励。", tvi: "Chúc mừng em đã học xong sách YCT 3 với kết quả xuất sắc. Tặng em tờ giấy khen này để động viên.", lead: "Gõ tên em vào chỗ trống, rồi nhờ bố mẹ chụp lại nhé." },
        tricky: [["sòng, sōng", "sòng", "送 (tặng) giọng rơi mạnh xuống.", "送"], ["gěi", "gěi wǒ", "Hai thanh 3 đi liền: đọc géi wǒ.", "给我"], ["tóng", "tóng xué", "Bật hơi, giọng đi lên; xué chu môi.", "同学"], ["zuǒ, yòu", "zuǒ bian, yòu bian", "左 đầu lưỡi thẳng, 右 giọng đi xuống. 边 đọc nhẹ.", "左边"]],
      },
    ],

    walk: {
      intro: "Lật lại nhật ký từ trang đầu. Mỗi câu đúng, em được dán một nhãn vào quyển sổ.", got: "Đúng rồi, dán thêm một nhãn!",
      stops: [
        { time: "Ngày khai giảng", vi: "Bạn mới hỏi em học lớp mấy. Em học lớp ba.", a: "我三年级。", o: ["我三岁级。", "我有三个年级。"] },
        { time: "Phòng vẽ", vi: "Bạn hỏi em đang làm gì. Em đang vẽ.", a: "我在画画儿呢。", o: ["我画画儿了吗？", "我爱吃画儿。"] },
        { time: "Chuông điện thoại", vi: "Bà gọi đến. Nhấc máy nói gì?", a: "喂，您好！", o: ["再见，您好！", "生日，您好！"] },
        { time: "Bữa sủi cảo", vi: "Mời khách ăn thêm mấy cái nữa.", a: "再吃几个。", o: ["别吃几个。", "太吃几个。"] },
        { time: "Bữa tiệc", vi: "Hôm nay là sinh nhật bạn.", a: "生日快乐！", o: ["我饿了！", "下雪了！"] },
        { time: "Dã ngoại", vi: "Nhờ bạn đưa dưa hấu cho em.", a: "把西瓜给我吧。", o: ["把我给西瓜吧。", "西瓜给把我吧。"] },
      ],
      all: "Đủ sáu nhãn, quyển nhật ký rực rỡ rồi!", some: "Dán được {n} nhãn. Lật lại một vòng cho đủ sáu nhé.",
    },
    cando: [["Gọi tên và xếp 18 hình.", "我最喜欢踢足球。"], ["Dùng 都 nói về cả nhóm.", "我们都喜欢踢足球。"], ["Khuyên bạn đừng khóc.", "别哭了，笑一笑。"], ["So hai bức tranh.", "左边下雨了，右边下雪了。"], ["Nhờ đưa đồ với 把.", "把西瓜给我吧。"]],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "“Đá bóng” là từ nào?", a: "踢足球", o: ["打篮球", "跑步"] },
      { id: "q2", l: 1, mode: "listen", say: "我最喜欢踢足球。", q: "Nghe. Bạn ấy thích gì nhất?", a: "đá bóng", o: ["bơi", "hát"] },
      { id: "q3", l: 1, mode: "tone", say: "游泳", q: "Nghe và chọn pinyin đúng.", a: "yóuyǒng", o: ["yōuyǒng", "yóuyòng"] },
      { id: "q4", l: 1, mode: "mc", q: "Trái nghĩa của 哭 là gì?", a: "笑", o: ["跳舞", "唱歌"] },
      { id: "q5", l: 1, mode: "tf", q: "唱歌 là nhảy múa.", a: "Sai", why: "唱歌 là hát, 跳舞 là nhảy múa." },
      { id: "q6", l: 2, mode: "mc", q: "Từ nào không phải đồ ăn?", a: "月亮", o: ["饺子", "鸡蛋"] },
      { id: "q7", l: 2, mode: "listen", say: "今天下雪了。", q: "Nghe. Hôm nay trời thế nào?", a: "tuyết rơi", o: ["mưa", "nắng"] },
      { id: "q8", l: 2, mode: "tone", say: "西瓜", q: "Nghe và chọn pinyin đúng.", a: "xīguā", o: ["xíguā", "xīguà"] },
      { id: "q9", l: 2, mode: "mc", q: "太阳 và 下雨 xếp vào cặp nào?", a: "Thiên nhiên", o: ["Đồ ăn", "Cảm xúc"] },
      { id: "q10", l: 3, mode: "mc", q: "Điền từ: 我们___喜欢踢足球。", a: "都", o: ["把", "别"] },
      { id: "q11", l: 3, mode: "mc", q: "Điền từ: ___哭了，笑一笑。", a: "别", o: ["让", "还"] },
      { id: "q12", l: 3, mode: "order", q: "Tớ tự mặc quần áo được.", a: ["我", "能", "自己", "穿衣服。"] },
      { id: "q13", l: 3, mode: "listen", say: "妈妈让我做作业。", q: "Nghe. Mẹ bảo bạn ấy làm gì?", a: "làm bài tập", o: ["gọi điện thoại", "mặc quần áo"] },
      { id: "q14", l: 3, mode: "mc", q: "Điền từ: 爸爸___我打电话。", a: "给", o: ["把", "太"] },
      { id: "q15", l: 3, mode: "order", q: "Đưa dưa hấu cho tớ nhé.", a: ["把", "西瓜", "给我", "吧。"] },
      { id: "q16", l: 3, mode: "tf", q: "太冷了 nghĩa là “lạnh quá”.", a: "Đúng", why: "太…了 là quá." },
      { id: "q17", l: 4, mode: "mc", q: "Bên trái có hoa, bên phải không có hoa.", a: "左边有花，右边没有花。", o: ["左边没有花，右边有花。", "左边是花，右边是我。"] },
      { id: "q18", l: 4, mode: "listen", say: "右边的爷爷在走路。", q: "Nghe. Ông bên phải đang làm gì?", a: "đi bộ", o: ["chạy bộ", "nhảy múa"] },
      { id: "q19", l: 4, mode: "order", q: "Bà bên phải đang nhảy múa.", a: ["右边的", "奶奶", "在", "跳舞。"] },
      { id: "q20", l: 4, mode: "mc", q: "右边的面包都吃了 nghĩa là gì?", a: "Bánh mì bên phải ăn hết rồi.", o: ["Bên phải có nhiều bánh mì.", "Bên phải không ai ăn bánh mì."] },
      { id: "q21", l: 5, mode: "mc", q: "Hỏi bạn: cậu thích môn thể thao nào?", a: "你喜欢什么运动？", o: ["你几年级？", "你在做什么呢？"] },
      { id: "q22", l: 5, mode: "listen", say: "妈妈把糖给弟弟了。", q: "Nghe. Bây giờ kẹo ở chỗ ai?", a: "em trai", o: ["mẹ", "bố"] },
      { id: "q23", l: 5, mode: "mc", q: "Con hổ ấy chạy nhanh. Câu nào đúng?", a: "它跑得快。", o: ["它跑快得。", "它得跑快。"] },
      { id: "q24", l: 5, mode: "tone", say: "快乐", q: "Nghe và chọn pinyin đúng.", a: "kuàilè", o: ["kuāilè", "kuàilé"] },
    ],
    /* the four folders */
    folders: [["Thể thao, giải trí", "运动", ["游泳", "踢足球", "唱歌", "打篮球", "跳舞", "跑步"]], ["Thiên nhiên", "自然", ["下雨", "月亮", "下雪", "太阳"]], ["Cảm xúc", "心情", ["笑", "快乐", "哭"]], ["Đồ ăn", "食物", ["蛋糕", "鸡蛋", "西瓜", "饺子", "面条儿"]]],
    extraSay: ["左边下雨了，右边下雪了。", "左边的奶奶在跑步，右边的奶奶在跳舞。", "左边的爷爷在跑步，右边的爷爷在走路。", "左边的爸爸把西瓜给妈妈，右边的爸爸把西瓜给儿子。", "左边的女孩儿没穿鞋，右边的女孩儿穿了鞋。", "左边有很多面包，右边的面包都吃了。", "左边有花，右边没有花。", "左边的熊猫在笑，右边的熊猫不笑。",
      "我三年级。", "你喜欢什么运动？", "我在画画儿呢。", "喂，您好！", "再吃几个。", "我能自己穿。", "生日快乐！", "下雪了。", "笑一笑！", "谁跑得快？", "妈妈把糖给弟弟了。", "恭喜你学完《YCT标准教程3》，表现优秀，特颁此奖状表示鼓励。", "奖状", "真棒！", "运动", "自然", "心情", "食物"],
  };
})();
