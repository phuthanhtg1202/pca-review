/* HSK 2 Lesson 7, 他篮球打得很好. All content of the review page and the presentation. Source: 新HSK教程 2, pages 56–63. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk2-lesson7-basketball", course: "HSK 2", lesson: "Bài 7",
      title: "他篮球打得很好", titlePy: "tā lán qiú dǎ de hěn hǎo", titleVi: "Bạn ấy chơi bóng rổ rất hay",
      hero: "一下课就跑！", heroPy: "yí xià kè jiù pǎo", line: "Rủ bạn chơi bóng, nói mình thích môn gì và chơi thế nào.",
      about: "一下课就往外跑, 踢得怎么样, 游泳游得不快. Trang có sân thể thao: chọn môn, chọn mức, xem bạn ấy ném, đá, chạy, bơi. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#1746b8", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a painted sports court under floodlights", navigation: "running lanes with white lines", signature: "choose a sport and a level; the shot goes in, hits the rim or misses", fonts: ["Big Shoulders Display", "LXGW WenKai GB", "Andika"], palette: ["#1746b8", "#0a1f56", "#eaf0ff", "#ff9142", "#ffffff"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "足": "zú", "步": "bù", "泳": "yǒng", "课文": "kè wén", "你们": "nǐ men", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "家": "jiā", "学": "xué", "气": "qì", "同": "tóng", "小": "xiǎo", "什么": "shén me", "不是": "bú shì", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "妈妈": "mā ma", "王一雪": "Wáng Yī xuě", "的": "de", "这": "zhè", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "六": "liù", "八": "bā", "喜欢": "xǐ huan", "不喜欢": "bù xǐ huan", "会": "huì", "新": "xīn", "去": "qù", "怎么": "zěn me", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "机": "jī", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "电": "diàn", "影": "yǐng", "学校": "xué xiào", "前": "qián", "胡医生": "Hú yī shēng", "作": "zuò", "那": "nà", "玩": "wán", "边": "biān", "售货员": "shòu huò yuán", "那边": "nà biān", "电影": "diàn yǐng", "这个": "zhè ge", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "中文": "Zhōng wén", "他": "tā", "还": "hái", "爸爸": "bà ba", "呢": "ne", "岁": "suì", "星期": "xīng qī", "饭": "fàn", "电话": "diàn huà", "他们": "tā men", "上课": "shàng kè", "里": "li", "上": "shàng", "到": "dào", "吃饭": "chī fàn", "唱": "chàng", "歌": "gē", "电视": "diàn shì", "看电视": "kàn diàn shì", "友": "yǒu", "朋": "péng", "学中文": "xué Zhōng wén", "时候": "shí hou", "什么时候": "shén me shí hou", "弟弟": "dì di", "睡觉": "shuì jiào", "睡": "shuì", "昨天": "zuó tiān", "问": "wèn", "说": "shuō", "学生们": "xué shēng men", "觉": "jiào", "开": "kāi", "高": "gāo", "下": "xià", "外": "wài", "漂亮": "piào liang", "天气": "tiān qì", "这里": "zhè lǐ", "了": "le", "来": "lái", "回": "huí", "回家": "huí jiā", "热": "rè", "不太好": "bú tài hǎo", "高兴": "gāo xìng", "可以": "kě yǐ", "问题": "wèn tí", "一下": "yí xià", "服务员": "fú wù yuán", "天中": "Tiān zhōng", "陈": "Chén", "星期六": "xīng qī liù", "写": "xiě", "都": "dōu", "话": "huà", "字": "zì", "汉字": "Hàn zì", "早": "zǎo", "晚": "wǎn", "下午": "xià wǔ", "同学们": "tóng xué men", "九": "jiǔ", "爱": "ài", "北京": "Běi jīng", "飞机": "fēi jī", "时间": "shí jiān", "不早": "bù zǎo", "早上": "zǎo shang", "星期天": "xīng qī tiān", "飞": "fēi", "北": "běi", "京": "jīng", "时": "shí", "谁": "shéi", "现在": "xiàn zài", "下课": "xià kè", "一天": "yì tiān", "狗": "gǒu", "小狗": "xiǎo gǒu", "间": "jiān", "就": "jiù", "有时": "yǒu shí", "是谁": "shì shéi", "过": "guò", "教": "jiào", "但": "dàn", "别": "bié", "过来": "guò lái", "走": "zǒu", "起": "qǐ", "样": "yàng", "每": "měi", "每天": "měi tiān", "来晚": "lái wǎn", "来电话": "lái diàn huà", "看过": "kàn guo", "快": "kuài", "跟": "gēn", "刘爷爷": "Liú yé ye", "爸": "bà", "漂": "piào", "画": "huà", "画画": "huà huà", "鱼": "yú", "什么的": "shén me de", "很快": "hěn kuài",
      "从": "cóng", "往": "wǎng", "往外跑": "wǎng wài pǎo", "往前走": "wǎng qián zǒu", "跑": "pǎo", "打": "dǎ", "篮球": "lán qiú", "打篮球": "dǎ lán qiú", "运动": "yùn dòng", "踢": "tī", "足球": "zú qiú", "踢足球": "tī zú qiú", "球": "qiú", "踢球": "tī qiú", "得": "de", "跑步": "pǎo bù", "游泳": "yóu yǒng", "游": "yóu", "爱好": "ài hào", "开始": "kāi shǐ", "一下课": "yí xià kè", "一到": "yí dào", "一有": "yì yǒu", "一有时间": "yì yǒu shí jiān", "一回家": "yì huí jiā", "没错": "méi cuò", "没问题": "méi wèn tí", "说好了": "shuō hǎo le", "快不快": "kuài bu kuài", "早不早": "zǎo bu zǎo", "不快": "bú kuài", "不错": "bú cuò", "不太": "bú tài", "是不是": "shì bu shì", "小学": "xiǎo xué", "一起": "yì qǐ", "回来": "huí lái", "唱歌": "chàng gē", "唱得": "chàng de", "怎么样": "zěn me yàng", "还可以": "hái kě yǐ", "同学": "tóng xué", "朋友们": "péng you men", "写汉字": "xiě hàn zì", "好看": "hǎo kàn", "下飞机": "xià fēi jī", "来晚了": "lái wǎn le", "也很快": "yě hěn kuài",
    },

    cast: {
      anni: { zh: "安妮", vi: "Annie", image: "../_cast/assets/img/face-anni.webp", voice: "zh-CN-XiaoxiaoNeural" },
      tian: { zh: "陈天中", vi: "Trần Thiên Trung", image: "../_cast/assets/img/face-tian.webp", voice: "zh-CN-YunjianNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "一下课就跑", tone: "nǐ zěn me yí xià kè jiù wǎng wài pǎo", title: "Vừa tan học là chạy", say: "你怎么一下课就往外跑？", map: "一下课就跑", app: "Tan học",
        place: "Trong lớp học, Annie và Trần Thiên Trung nói chuyện.", image: img("scene-1"), book: "Sách trang 57 và 58",
        dialogue: [
          ["tian", "安妮，你是什么时候从北京回来的？", "Annie, bạn từ Bắc Kinh về lúc nào thế?"],
          ["anni", "昨天下午。天中，你怎么一下课就往外跑？", "Chiều hôm qua. Thiên Trung, sao vừa tan học bạn đã chạy ra ngoài thế?"],
          ["tian", "我跟同学说好了，一起去打篮球。", "Mình hẹn với bạn học rồi, cùng đi chơi bóng rổ."],
          ["anni", "我也想跟你们一起玩。", "Mình cũng muốn chơi cùng các bạn."],
          ["tian", "没问题，走吧。", "Được thôi, đi nào."],
        ],
        words: [
          { zh: "从", py: "cóng", pos: "giới từ", vi: "từ", en: "from", hv: "tòng", image: img("w-cong"), ex: [["我从学校来。", "Tôi từ trường đến."]] },
          { zh: "往", py: "wǎng", pos: "giới từ", vi: "về phía", en: "towards", hv: "vãng", image: img("w-wang"), ex: [["你往前走。", "Bạn đi về phía trước."]] },
          { zh: "跑", py: "pǎo", pos: "động từ", vi: "chạy", en: "run", hv: "bào", image: img("w-pao"), ex: [["小狗跑过来了。", "Chó con chạy lại đây rồi."]] },
          { zh: "打", py: "dǎ", pos: "động từ", vi: "chơi (bóng), đánh", en: "play; hit", hv: "đả", image: img("w-da"), ex: [["你会打球吗？", "Bạn biết chơi bóng không?"]] },
          { zh: "篮球", py: "lánqiú", pos: "danh từ", vi: "bóng rổ", en: "basketball", hv: "lam cầu", image: img("w-lanqiu"), ex: [["我们去打篮球吧。", "Mình đi chơi bóng rổ đi."]] },
        ],
        grammar: [
          { title: "一……就……: vừa … là …", formula: ["一", "việc trước", "就", "việc sau"], image: img("w-pao"),
            vi: "Việc sau đến ngay khi việc trước vừa xong. Cả 一 và 就 đều đứng trước động từ.",
            arrows: [
              { from: "我回家。我吃饭。", to: "我一回家就吃饭。", why: "Hai việc sát nhau." },
              { from: "我到家。妈妈打来电话。", to: "我一到家，妈妈就打来电话了。", why: "Hai người, hai chủ ngữ." },
              { from: "一我下课就跑。", to: "我一下课就跑。", why: "Người đứng trước 一.", fix: true },
            ],
            ex: [["一到星期六，他就跟同学去打篮球。", "Cứ đến thứ Bảy là anh ấy đi chơi bóng rổ với bạn."]],
            build: [["他", "anh ấy"], ["一下课", "vừa tan học"], ["就", "là"], ["往外跑。", "chạy ra ngoài"]], buildVi: "Anh ấy vừa tan học là chạy ra ngoài." },
        ],
        chain: { frame: "我一回家就___。", vi: "Mình vừa về nhà là …", title: "Vừa về nhà là làm gì?", items: [["吃饭", "Mình vừa về nhà là ăn cơm."], ["睡觉", "Mình vừa về nhà là đi ngủ."], ["看电视", "Mình vừa về nhà là xem tivi."]] },
        strokes: ["跑", "球"],
      },
      {
        id: "2", time: "课文 2", zh: "踢得怎么样", tone: "nǐ tī de zěn me yàng", title: "Bạn đá thế nào?", say: "你踢得怎么样？", map: "踢得怎么样", app: "Thích môn gì",
        place: "Trong sân trường, hai bạn vừa đi vừa nói chuyện.", image: img("scene-2"), book: "Sách trang 58 đến 60",
        dialogue: [
          ["anni", "天中，你是不是很喜欢打篮球？", "Thiên Trung, bạn thích chơi bóng rổ lắm đúng không?"],
          ["tian", "没错。", "Đúng thế."],
          ["anni", "你还喜欢什么运动？", "Bạn còn thích môn thể thao nào nữa?"],
          ["tian", "我还喜欢踢足球，一到星期天就跟朋友们去踢球。", "Mình còn thích đá bóng, cứ đến Chủ nhật là đi đá với bạn bè."],
          ["anni", "你踢得怎么样？", "Bạn đá thế nào?"],
          ["tian", "我踢得还可以。", "Mình đá cũng tạm được."],
        ],
        words: [
          { zh: "运动", py: "yùndòng", pos: "danh từ, động từ", vi: "thể thao; tập thể thao", en: "sports; exercise", hv: "vận động", image: img("w-yundong"), ex: [["我每天都运动。", "Ngày nào tôi cũng tập thể thao."]] },
          { zh: "踢", py: "tī", pos: "động từ", vi: "đá", en: "kick", image: img("w-ti"), ex: [["他踢了一下球。", "Anh ấy đá quả bóng một cái."]] },
          { zh: "足球", py: "zúqiú", pos: "danh từ", vi: "bóng đá", en: "football", hv: "túc cầu", image: img("w-zuqiu"), ex: [["弟弟爱踢足球。", "Em trai thích đá bóng."]] },
          { zh: "球", py: "qiú", pos: "danh từ", vi: "quả bóng", en: "ball", hv: "cầu", image: img("w-qiu"), ex: [["这个球是谁的？", "Quả bóng này của ai?"]] },
          { zh: "得", py: "de", pos: "trợ từ", vi: "(làm) … thế nào", en: "particle before a complement", hv: "đắc", image: img("w-de"), ex: [["他唱得很好。", "Anh ấy hát rất hay."]] },
        ],
        grammar: [
          { title: "踢得很好: làm thế nào?", formula: ["động từ", "得", "很好 / 不快 / 怎么样"], image: img("w-ti"),
            vi: "Sau động từ thêm 得, rồi nói làm việc đó thế nào. Muốn phủ định thì đặt 不 trước tính từ.",
            arrows: [
              { from: "他跑得很快。", to: "他跑得不快。", why: "不 đứng ngay trước 快." },
              { from: "你跑得快吗？", to: "你跑得快不快？", why: "Hai cách hỏi như nhau." },
              { from: "他不跑得快。", to: "他跑得不快。", why: "不 không đứng trước động từ.", fix: true },
            ],
            ex: [["他们玩得很高兴。", "Họ chơi rất vui."]],
            build: [["你", "bạn"], ["踢", "đá"], ["得", "(được)"], ["怎么样？", "thế nào"]], buildVi: "Bạn đá thế nào?" },
        ],
        strokes: ["踢", "足"],
      },
      {
        id: "3", time: "课文 3", zh: "游泳游得不快", tone: "wǒ yóu yǒng yóu de bú kuài", title: "Bơi được, nhưng không nhanh", say: "我游泳游得不快。", map: "游得不快", app: "Chạy và bơi",
        place: "Trong sân trường, câu chuyện thể thao còn tiếp.", image: img("scene-3"), book: "Sách trang 60 và 61",
        dialogue: [
          ["tian", "你篮球打得怎么样？", "Bạn chơi bóng rổ thế nào?"],
          ["anni", "打得还可以。", "Chơi cũng tạm được."],
          ["tian", "跑步呢？你跑得快不快？", "Còn chạy bộ? Bạn chạy nhanh không?"],
          ["anni", "我跑得不快，也不太喜欢跑步。", "Mình chạy không nhanh, cũng không thích chạy bộ lắm."],
          ["tian", "那你喜欢游泳吗？", "Thế bạn thích bơi không?"],
          ["anni", "喜欢，但我游泳游得不快。", "Thích, nhưng mình bơi không nhanh."],
        ],
        words: [
          { zh: "跑步", py: "pǎobù", pos: "động từ", vi: "chạy bộ", en: "go running", hv: "bào bộ", image: img("w-paobu"), ex: [["爸爸每天早上跑步。", "Sáng nào bố cũng chạy bộ."]] },
          { zh: "游泳", py: "yóuyǒng", pos: "động từ", vi: "bơi lội", en: "swim", hv: "du vịnh", image: img("w-youyong"), ex: [["天气很热，我们去游泳吧。", "Trời nóng quá, mình đi bơi đi."]] },
          { zh: "游", py: "yóu", pos: "động từ", vi: "bơi", en: "swim", hv: "du", image: img("w-you"), ex: [["小鱼游得很快。", "Con cá nhỏ bơi rất nhanh."]] },
        ],
        grammar: [
          { title: "篮球打得好, 游泳游得快", formula: ["môn / việc", "động từ", "得", "thế nào"], image: img("w-youyong"),
            vi: "得 phải đứng ngay sau động từ. Có tên môn thì đưa tên môn lên trước, hoặc nói lại động từ.",
            arrows: [
              { from: "他打篮球。打得很好。", to: "他篮球打得很好。", why: "Đưa 篮球 lên trước 打." },
              { from: "她写汉字。写得很好看。", to: "她写汉字写得很好看。", why: "Hoặc nói lại 写." },
              { from: "他游泳得很快。", to: "他游泳游得很快。", why: "得 phải theo sau 游.", fix: true },
            ],
            ex: [["你足球踢得怎么样？", "Bạn đá bóng thế nào?"]],
            build: [["我", "mình"], ["游泳", "bơi lội"], ["游得", "bơi được"], ["不快。", "không nhanh"]], buildVi: "Mình bơi không nhanh." },
        ],
        strokes: ["游", "步"],
      },
      {
        id: "4", time: "课文 4", zh: "我的爱好", tone: "wǒ de ài hào shì yùn dòng", title: "Sở thích của mình", say: "我的爱好是运动。", map: "我的爱好", app: "Nhật ký",
        place: "Trong phòng, Trần Thiên Trung viết nhật ký.", image: img("scene-4"), book: "Sách trang 62 và 63", letter: "Đọc nhật ký. Chạm vào từng câu để nghe.",
        dialogue: [
          ["tian", "我的爱好是运动。", "Sở thích của mình là thể thao."],
          ["tian", "从上小学开始，我每天都跟爸爸去运动。", "Từ khi vào tiểu học, ngày nào mình cũng đi tập với bố."],
          ["tian", "现在我篮球打得很好，足球踢得不错，游泳游得也很快。", "Bây giờ mình chơi bóng rổ rất hay, đá bóng khá tốt, bơi cũng rất nhanh."],
          ["tian", "我一有时间就去运动。", "Cứ có thời gian là mình đi tập."],
        ],
        words: [
          { zh: "爱好", py: "àihào", pos: "danh từ", vi: "sở thích", en: "hobby", hv: "ái hiếu", image: img("w-aihao"), ex: [["你有什么爱好？", "Bạn có sở thích gì?"]] },
          { zh: "开始", py: "kāishǐ", pos: "động từ", vi: "bắt đầu", en: "start", hv: "khai thủy", image: img("w-kaishi"), ex: [["电影八点开始。", "Phim bắt đầu lúc tám giờ."]] },
        ],
        grammar: [],
        fill: [
          ["你看过她___吗？游得怎么样？", "游泳", "Bạn xem cô ấy bơi chưa? Bơi thế nào?"],
          ["我们九点___上课，你别来晚了。", "开始", "Chín giờ mình bắt đầu học, bạn đừng đến muộn."],
          ["你___跑得快不快？", "跑步", "Bạn chạy bộ có nhanh không?"],
          ["你喜欢什么___？足球、篮球什么的都喜欢。", "运动", "Bạn thích môn thể thao nào? Bóng đá, bóng rổ, mình thích cả."],
          ["我___八岁就开始学中文了。", "从", "Mình bắt đầu học tiếng Trung từ năm tám tuổi."],
        ],
        look: [
          { image: img("look-1"), zh: "她喜欢画画，画___很好。", a: "得", vi: "Cô ấy thích vẽ, vẽ rất đẹp." },
          { image: img("look-2"), zh: "她___有时间就去游泳。", a: "一", vi: "Cứ có thời gian là em ấy đi bơi." },
          { image: img("look-3"), zh: "我的___是唱歌。", a: "爱好", vi: "Sở thích của tôi là hát." },
          { image: img("look-4"), zh: "你们从这里___前走，那边很漂亮。", a: "往", vi: "Các bạn đi thẳng từ đây, bên kia rất đẹp." },
        ],
        pairTitle: "Hỏi một vòng: chơi môn gì, chơi thế nào",
        pair: [["你有什么爱好？", "Bạn có sở thích gì?"], ["我喜欢运动，一到星期天就去打篮球。", "Mình thích thể thao, cứ Chủ nhật là đi chơi bóng rổ."], ["你篮球打得怎么样？", "Bạn chơi bóng rổ thế nào?"], ["打得还可以。你呢？", "Cũng tạm được. Còn bạn?"]],
        strokes: ["爱", "开"],
      },
    ],

    walk: {
      intro: "Một ngày trên sân, từ lúc tan học đến lúc về nhà. Sáu câu ghi đủ sáu điểm.",
      got: "Ghi điểm!",
      stops: [
        { time: "Tan học", vi: "Nói cứ tan học là mình đi chơi bóng.", a: "我一下课就去打球。", o: ["一我下课就去打球。", "我就下课一去打球。"] },
        { time: "Chỉ đường", vi: "Sân bóng ở phía trước. Bảo bạn đi thẳng.", a: "往前走。", o: ["从前走。", "跑前往。"] },
        { time: "Trên sân", vi: "Hỏi bạn chơi bóng rổ thế nào.", a: "你篮球打得怎么样？", o: ["你打篮球得怎么样？", "你篮球得打怎么样？"] },
        { time: "Khiêm tốn", vi: "Trả lời: cũng tạm được.", a: "打得还可以。", o: ["还可以得打。", "打还得可以。"] },
        { time: "Ở hồ bơi", vi: "Nói mình bơi không nhanh.", a: "我游泳游得不快。", o: ["我不游泳得快。", "我游泳得不快。"] },
        { time: "Về nhà", vi: "Giới thiệu sở thích của mình.", a: "我的爱好是运动。", o: ["我的运动是爱好。", "我是运动的爱好。"] },
      ],
      all: "Sáu trên sáu! Đội mình thắng rồi!",
      some: "Được {n} điểm rồi. Vào sân lần nữa cho đủ sáu nhé.",
    },

    cando: [
      ["Kể việc xảy ra ngay sau việc khác.", "我一下课就去打球。"],
      ["Hỏi ai đó chơi thế nào.", "你踢得怎么样？"],
      ["Trả lời khiêm tốn.", "打得还可以。"],
      ["Nói mình làm gì nhanh hay chậm.", "我游泳游得不快。"],
      ["Giới thiệu sở thích.", "我的爱好是运动。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Anh ấy vừa tan học là chạy ra ngoài.", a: "他一下课就往外跑。", o: ["一他下课就往外跑。", "他就下课一往外跑。"] },
      { id: "q2", l: 1, mode: "listen", say: "我跟同学说好了，一起去打篮球。", q: "Nghe. Bạn ấy đi đâu?", a: "đi chơi bóng rổ", o: ["đi bơi", "về nhà"] },
      { id: "q3", l: 1, mode: "order", q: "Mình cũng muốn chơi cùng các bạn.", a: ["我也想", "跟你们", "一起", "玩。"] },
      { id: "q4", l: 1, mode: "mc", q: "Tôi từ trường đến.", a: "我从学校来。", o: ["我往学校来。", "我来从学校。"] },
      { id: "q5", l: 1, mode: "tone", say: "篮球", q: "Nghe và chọn pinyin đúng.", a: "lánqiú", o: ["lànqiú", "lánqiù"] },
      { id: "q6", l: 1, mode: "tf", q: "安妮是昨天下午回来的。", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "Đi về phía trước:", a: "往前走", o: ["从前走", "前往跑"] },

      { id: "q8", l: 2, mode: "mc", q: "Bạn đá thế nào?", a: "你踢得怎么样？", o: ["你得踢怎么样？", "你怎么样踢得？"] },
      { id: "q9", l: 2, mode: "listen", say: "一到星期天就跟朋友们去踢球。", q: "Nghe. Đi đá bóng vào ngày nào?", a: "Chủ nhật", o: ["thứ Bảy", "thứ Sáu"] },
      { id: "q10", l: 2, mode: "order", q: "Bạn còn thích môn thể thao nào?", a: ["你", "还喜欢", "什么", "运动？"] },
      { id: "q11", l: 2, mode: "mc", q: "Anh ấy chạy không nhanh.", a: "他跑得不快。", o: ["他不跑得快。", "他跑不得快。"] },
      { id: "q12", l: 2, mode: "tone", say: "运动", q: "Nghe và chọn pinyin đúng.", a: "yùndòng", o: ["yúndòng", "yùndōng"] },
      { id: "q13", l: 2, mode: "tf", q: "陈天中不喜欢踢足球。", a: "Sai", why: "他喜欢踢足球。" },
      { id: "q14", l: 2, mode: "mc", q: "___足球", a: "踢", o: ["打", "游"] },

      { id: "q15", l: 3, mode: "mc", q: "Anh ấy bơi rất nhanh.", a: "他游泳游得很快。", o: ["他游泳得很快。", "他游得泳很快。"] },
      { id: "q16", l: 3, mode: "listen", say: "我跑得不快，也不太喜欢跑步。", q: "Nghe. Annie chạy thế nào?", a: "không nhanh", o: ["rất nhanh", "tạm được"] },
      { id: "q17", l: 3, mode: "order", q: "Bạn chơi bóng rổ thế nào?", a: ["你", "篮球", "打得", "怎么样？"] },
      { id: "q18", l: 3, mode: "mc", q: "Cô ấy viết chữ Hán rất đẹp.", a: "她写汉字写得很好看。", o: ["她写汉字得很好看。", "她汉字得写很好看。"] },
      { id: "q19", l: 3, mode: "tone", say: "游泳", q: "Nghe và chọn pinyin đúng.", a: "yóuyǒng", o: ["yǒuyǒng", "yóuyòng"] },
      { id: "q20", l: 3, mode: "tf", q: "安妮喜欢游泳。", a: "Đúng" },
      { id: "q21", l: 3, mode: "mc", q: "你跑得快不快？Trả lời: tạm được.", a: "还可以。", o: ["没问题。", "没错得。"] },

      { id: "q22", l: 4, mode: "mc", q: "Cứ có thời gian là mình đi tập.", a: "我一有时间就去运动。", o: ["我就有时间一去运动。", "一我有时间就去运动。"] },
      { id: "q23", l: 4, mode: "listen", say: "从上小学开始，我每天都跟爸爸去运动。", q: "Nghe. Bạn ấy tập với ai?", a: "bố", o: ["bạn học", "thầy giáo"] },
      { id: "q24", l: 4, mode: "order", q: "Bây giờ mình chơi bóng rổ rất hay.", a: ["现在", "我篮球", "打得", "很好。"] },
      { id: "q25", l: 4, mode: "mc", q: "Bạn có sở thích gì?", a: "你有什么爱好？", o: ["你有什么开始？", "你爱好什么有？"] },
      { id: "q26", l: 4, mode: "tone", say: "开始", q: "Nghe và chọn pinyin đúng.", a: "kāishǐ", o: ["kǎishǐ", "kāishì"] },
      { id: "q27", l: 4, mode: "tf", q: "陈天中足球踢得不好。", a: "Sai", why: "他足球踢得不错。" },
      { id: "q28", l: 4, mode: "mc", q: "Phim bắt đầu lúc tám giờ.", a: "电影八点开始。", o: ["电影开始八点。", "八点电影得开始。"] },
    ],

    sports: [
      ["打篮球", "他篮球打得", "Bạn ấy chơi bóng rổ", [["很好", "rất hay"], ["还可以", "tạm được"], ["不太好", "không hay lắm"]]],
      ["踢足球", "他足球踢得", "Bạn ấy đá bóng", [["很好", "rất hay"], ["还可以", "tạm được"], ["不太好", "không hay lắm"]]],
      ["跑步", "他跑步跑得", "Bạn ấy chạy", [["很快", "rất nhanh"], ["还可以", "tạm được"], ["不快", "không nhanh"]]],
      ["游泳", "他游泳游得", "Bạn ấy bơi", [["很快", "rất nhanh"], ["还可以", "tạm được"], ["不快", "không nhanh"]]],
    ],
  };
  const U = window.PCA_UNIT;
  U.sp = (s, l) => `${U.sports[s][1]}${U.sports[s][3][l][0]}。`; U.spVi = (s, l) => `${U.sports[s][2]} ${U.sports[s][3][l][1]}.`;
  U.extraSay = U.sports.flatMap((x, s) => [`${x[1]}怎么样？`, ...x[3].map((_, l) => U.sp(s, l))]);
  const man = (shirt, hair, pose) => `<path d="${pose === "run" ? "M0-62L-34-30-58-44M0-62L30-36 18-4" : pose === "kick" ? "M-6-62L-16-4M6-62L46-26" : "M-10-62l-4 58M10-62l4 58"}" stroke="#0a1f56" stroke-width="17" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M-22-132q22-14 44 0l5 76h-54z" fill="${shirt}"/><path d="${pose === "shoot" ? "M-16-122l28-44 14-20M16-122l22-34 6-26" : pose === "run" ? "M-14-120l-26 24 16 20M14-120l32 10 12-24" : "M-18-122l-24 34M18-122l26 28"}" stroke="#eab98d" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="0" cy="-162" r="25" fill="#f3c8a2"/><path d="M-27-162q-2-32 27-32t27 30q-12-12-24-14-12 12-30 16z" fill="${hair}"/><circle cx="4" cy="-158" r="3" fill="#0a1f56"/><circle cx="17" cy="-158" r="3" fill="#0a1f56"/><path d="M6-147q6 4 11 0" stroke="#a5402d" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const swimmer = (cap) => `<path d="M-120 6q50-20 100-4" stroke="#f3c8a2" stroke-width="22" stroke-linecap="round"/><path d="M-14 0q20-60 54-22" stroke="#f3c8a2" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="8" cy="-6" r="24" fill="#f3c8a2"/><path d="M-16-10a24 24 0 0 1 48 0z" fill="${cap}"/><path d="M-140 16q24-14 48 0t48 0 48 0 48 0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  const ballB = '<circle r="24" fill="#ff9142"/><path d="M-24 0h48M0-24v48M-17-17q14 17 0 34M17-17q-14 17 0 34" stroke="#7a3208" stroke-width="3" fill="none"/>', ballF = '<circle r="22" fill="#fff"/><path d="M0-9l9 7-3 10h-12l-3-10z" fill="#0a1f56"/><path d="M0-9v-13M9-2l12-4M6 8l8 12M-6 8l-8 12M-9-2l-12-4" stroke="#0a1f56" stroke-width="3"/>';
  const race = [[770, 620, 400], [[560, 480], [770, 480], [770, 620]]];
  /* moves of the thing that moves: [x, y, time share] */
  U.move = (s, l) => s === 0 ? [[[196, 262, 0], [330, 110, .22], [500, 50, .45], [650, 90, .62], [706, 196, .75], [706, 330, .86], [706, 476, 1]], [[196, 262, 0], [330, 110, .2], [480, 70, .38], [610, 110, .5], [676, 180, .6], [706, 120, .72], [706, 196, .82], [706, 476, 1]], [[196, 262, 0], [310, 170, .3], [430, 190, .55], [540, 330, .8], [590, 476, 1]]][l] : s === 1 ? [[[236, 478, 0], [500, 330, .5], [806, 300, 1]], [[236, 478, 0], [450, 420, .4], [664, 380, .7], [640, 440, .82], [770, 478, 1]], [[236, 478, 0], [460, 260, .5], [660, 110, .8], [860, 60, 1]]][l] : [[110, s === 2 ? 440 : 330, 0], [race[0][l], s === 2 ? 440 : 330, 1]];
  U.rivals = (l) => race[1][l];
  U.court = (s, l) => { const end = U.move(s, l).at(-1), at = (x, y) => `style="transform:translate(${x}px,${y}px)"`; const line = 'stroke="#fff" fill="none" stroke-width="7"';
    if (s === 0) return `<svg class="ct" viewBox="0 0 900 540" aria-hidden="true"><path d="M0 500h900v40H0z" fill="#ff9142"/><path d="M60 520h780" ${line}/><path d="M806 500V120" stroke="#c7d6ff" stroke-width="16"/><path d="M764 90h14v150h-14z" fill="#fff"/><path d="M666 206h100" stroke="#ff5a1f" stroke-width="9"/><path d="M672 210l14 70h40l14-70M690 210l18 70M722 210l-18 70" stroke="#fff" stroke-width="4" fill="none"/><g transform="translate(150 500) scale(1.250)">${man("#fff", "#1c1412", "shoot")}</g><g class="mv" ${at(...end)}>${ballB}</g><path d="M666 206h100" stroke="#ff5a1f" stroke-width="9" stroke-dasharray="40 200"/></svg>`;
    if (s === 1) return `<svg class="ct" viewBox="0 0 900 540" aria-hidden="true"><path d="M0 500h900v40H0z" fill="#46a35a"/><path d="M680 500V270h190v230M680 270l30 34v196M710 304h160" ${line}/><path d="M720 310v190M750 310v190M780 310v190M810 310v190M840 310v190M710 340h160M710 375h160M710 410h160M710 445h160M710 480h160" stroke="#c7d6ff" stroke-width="2.500"/><g transform="translate(170 500) scale(1.250)">${man("#ff9142", "#1c1412", "kick")}</g><g class="mv" ${at(...end)}>${ballF}</g></svg>`;
    const y = s === 2 ? [250, 345, 440] : [170, 250, 330], r = U.rivals(l), lanes = s === 2 ? `<path d="M0 230h900v240H0z" fill="#c9502a"/><path d="M0 230h900M0 310h900M0 390h900M0 470h900" ${line}/><path d="M800 232v236" stroke="#fff" stroke-width="22" stroke-dasharray="18 18"/><path d="M0 470h900v70H0z" fill="#46a35a"/>` : `<path d="M0 90h900v320H0z" fill="#4db8ea"/><path d="M0 130h900M0 210h900M0 290h900M0 370h900" stroke="#fff" stroke-width="7" stroke-dasharray="26 16"/><path d="M830 90h70v320h-70z" fill="#c7d6ff"/><path d="M0 74h900v18H0zM0 408h900v18H0z" fill="#c7d6ff"/>`;
    const who = (i) => s === 2 ? man(i === 2 ? "#fff" : i ? "#ffcf4d" : "#9fc0ff", i === 1 ? "#6b3b1e" : "#1c1412", "run") : swimmer(i === 2 ? "#ff9142" : i ? "#ffcf4d" : "#0a1f56");
    return `<svg class="ct" viewBox="0 0 900 540" aria-hidden="true">${lanes}${[0, 1].map((i) => `<g class="rv" ${at(r[i], y[i])}>${who(i)}</g>`).join("")}<g class="mv" ${at(end[0], end[1])}><g>${who(2)}</g></g></svg>`; };
  U.play = (box, s, l) => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; const m = box.querySelector(".mv"); if (!m || !m.animate) return; const K = (x, y, o) => ({ transform: `translate(${x}px,${y}px)`, offset: o }); m.animate(U.move(s, l).map((p) => K(...p)), { duration: s < 2 ? 1500 : 1900, easing: "linear" }); if (s > 1) { const y = s === 2 ? [250, 345] : [170, 250]; box.querySelectorAll(".rv").forEach((g, i) => g.animate([K(110, y[i], 0), K(U.rivals(l)[i], y[i], 1)], { duration: 1900, easing: "linear" })); } };
})();
