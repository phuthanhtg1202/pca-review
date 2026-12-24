/* HSK 3 Lesson 10, 你明天再把书还给我. All content of the review page and the presentation. Source: 新HSK教程 3, pages 86–94. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk3-lesson10-tidy-up", course: "HSK 3", lesson: "Bài 10",
      title: "你明天再把书还给我", titlePy: "nǐ míng tiān zài bǎ shū huán gěi wǒ", titleVi: "Ngày mai em trả sách cho cô nhé",
      hero: "你明天再把书还给我。", line: "Đồ học rơi khắp sàn. Chọn một món, rồi chạm vào chỗ muốn cất.",
      about: "把书放在桌子上, 把书还给老师, 在学习上. Trang là góc học bừa bộn: chọn món đồ, chạm vào chỗ cất, món đồ tự bay về chỗ và câu 把 hiện ra. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#21463d", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a messy study corner: every sentence puts one thing in its place", navigation: "seven sharpened pencils in a row", signature: "pick a thing, touch a place, it flies there and the 把 sentence is said", fonts: ["Gluten","LXGW WenKai GB","Andika"], palette: ["#ffc4cf","#21463d","#ff7d1f","#ffffff","#ffe9ec"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "清": "qīng", "遇": "yù", "级": "jí", "努": "nǔ", "谢谢": "xiè xie", "课文": "kè wén", "心": "xīn", "你们": "nǐ men", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "放": "fàng", "大": "dà", "家": "jiā", "学": "xué", "老": "lǎo", "师": "shī", "谢": "xiè", "同": "tóng", "再": "zài", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "请": "qǐng", "妈妈": "mā ma", "练习": "liàn xí", "王一雪": "Wáng Yī xuě", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "想": "xiǎng", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "百": "bǎi", "本": "běn", "书": "shū", "三": "sān", "五": "wǔ", "六": "liù", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "会": "huì", "新": "xīn", "真": "zhēn", "去": "qù", "些": "xiē", "手机": "shǒu jī", "哪儿": "nǎ r", "非常": "fēi cháng", "怎么": "zěn me", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "影": "yǐng", "学校": "xué xiào", "前": "qián", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "小雪": "Xiǎo xuě", "那": "nà", "售货员": "shòu huò yuán", "这些": "zhè xiē", "一百": "yì bǎi", "怎么样": "zěn me yàng", "分": "fēn", "这本": "zhè běn", "这个": "zhè ge", "水": "shuǐ", "中": "zhōng", "还是": "hái shì", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "还": "hái", "忙": "máng", "没有": "méi yǒu", "呢": "ne", "做": "zuò", "他们": "tā men", "坐": "zuò", "里": "li", "后": "hòu", "上": "shàng", "桌子": "zhuō zi", "到": "dào", "桌": "zhuō", "学习": "xué xí", "友": "yǒu", "朋": "péng", "时候": "shí hou", "知道": "zhī dào", "大学": "dà xué", "弟弟": "dì di", "起床": "qǐ chuáng", "昨天": "zuó tiān", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "姐姐": "jiě jie", "学生们": "xué shēng men", "觉": "jiào", "床": "chuáng", "开": "kāi", "知": "zhī", "高": "gāo", "工作": "gōng zuò", "半": "bàn", "下": "xià", "外": "wài", "工": "gōng", "这里": "zhè lǐ", "了": "le", "有点儿": "yǒu diǎn r", "觉得": "jué de", "雪": "xuě", "来": "lái", "回": "huí", "回家": "huí jiā", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "家月": "Jiā yuè", "月": "yuè", "问题": "wèn tí", "一下": "yí xià", "服务员": "fú wù yuán", "给": "gěi", "中国": "Zhōng guó", "国": "guó", "明天": "míng tiān", "年": "nián", "写": "xiě", "话": "huà", "听": "tīng", "字": "zì", "汉语": "Hàn yǔ", "明年": "míng nián", "小学": "xiǎo xué", "晚": "wǎn", "请大家": "qǐng dà jiā", "同学们": "tóng xué men", "去年": "qù nián", "今年": "jīn nián", "北京": "Běi jīng", "时间": "shí jiān", "晚上": "wǎn shang", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "名字": "míng zi", "认识": "rèn shi", "名": "míng", "完": "wán", "五百": "wǔ bǎi", "数": "shù", "一起": "yì qǐ", "现在": "xiàn zài", "事": "shì", "椅子": "yǐ zi", "第": "dì", "游": "yóu", "间": "jiān", "帮": "bāng", "介": "jiè", "思": "si", "就": "jiù", "次": "cì", "介绍": "jiè shào", "有时": "yǒu shí", "懂": "dǒng", "意思": "yì si", "过": "guò", "教": "jiào", "起": "qǐ", "样": "yàng", "拿": "ná", "看过": "kàn guo", "试": "shì", "书包": "shū bāo", "礼": "lǐ", "快": "kuài", "礼物": "lǐ wù", "刘爷爷": "Liú yé ye", "地": "de", "得": "de", "比": "bǐ", "路": "lù", "门": "mén", "笔": "bǐ", "考试": "kǎo shì", "词": "cí", "本子": "běn zi", "错": "cuò", "题": "tí", "考": "kǎo", "就要": "jiù yào", "下次": "xià cì", "开始": "kāi shǐ", "别": "bié", "送": "sòng", "所以": "suǒ yǐ", "那么": "nà me", "近": "jìn", "路上": "lù shang", "最": "zuì", "最近": "zuì jìn", "说得": "shuō de", "很快": "hěn kuài", "儿": "ér", "每": "měi", "每天": "měi tiān", "记": "jì", "多了": "duō le", "写得": "xiě de", "花": "huā", "希望": "xī wàng", "告诉": "gào su", "拿给": "ná gěi", "小李": "Xiǎo Lǐ", "黑": "hēi", "包": "bāo", "喜欢上": "xǐ huan shàng", "高中": "gāo zhōng", "以后": "yǐ hòu", "做完": "zuò wán", "的时候": "de shí hou", "真好": "zhēn hǎo", "照": "zhào", "子": "zi", "重要": "zhòng yào", "带": "dài", "帮助": "bāng zhù", "方": "fāng", "又": "yòu", "初": "chū", "还有": "hái yǒu", "初中": "chū zhōng", "咱们": "zán men", "挺": "tǐng", "办": "bàn", "兴趣": "xìng qù", "假期": "jià qī", "特别": "tè bié", "别的": "bié de", "先": "xiān", "平": "píng", "终于": "zhōng yú", "拍照": "pāi zhào", "水平": "shuǐ píng", "越来越": "yuè lái yuè", "以前": "yǐ qián", "越": "yuè", "检查": "jiǎn chá", "游戏": "yóu xì", "什": "shén", "么": "me", "刘": "Liú", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "我的": "wǒ de", "你的": "nǐ de", "你看": "nǐ kàn", "校": "xiào", "姐": "jiě", "写作业": "xiě zuò yè", "兴": "xìng", "一点儿也不": "yì diǎn r yě bù", "常": "cháng", "习惯": "xí guàn", "方法": "fāng fǎ", "成": "chéng", "认": "rèn", "识": "shi", "到了": "dào le", "得分": "dé fēn", "告诉我": "gào su wǒ", "为了": "wèi le", "练": "liàn", "比赛": "bǐ sài", "好多": "hǎo duō", "影响": "yǐng xiǎng", "成绩": "chéng jì", "片": "piàn", "不在": "bú zài",
      "把": "bǎ", "帽子": "mào zi", "有时间": "yǒu shí jiān", "故事": "gù shi", "新词": "xīn cí", "怎么办": "zěn me bàn", "收": "shōu", "作业本": "zuò yè běn", "不会": "bú huì", "不懂": "bù dǒng", "看不懂": "kàn bù dǒng", "不明白": "bù míng bai", "不难": "bù nán", "不能": "bù néng", "没有什么": "méi yǒu shén me", "没什么": "méi shén me", "记笔记": "jì bǐ jì", "记得": "jì de", "记在": "jì zài", "黑板上": "hēi bǎn shàng", "本子上": "běn zi shàng", "桌子上": "zhuō zi shàng", "椅子上": "yǐ zi shàng", "书包里": "shū bāo li", "书上": "shū shàng", "课上": "kè shàng", "学习上": "xué xí shàng", "工作上": "gōng zuò shàng", "比赛中": "bǐ sài zhōng", "假期中": "jià qī zhōng", "影响下": "yǐng xiǎng xià", "帮助下": "bāng zhù xià", "听课": "tīng kè", "说得对": "shuō de duì", "一遍": "yí biàn", "试试": "shì shi", "考得": "kǎo de", "做错": "zuò cuò", "好几个": "hǎo jǐ gè", "几个": "jǐ gè", "别想": "bié xiǎng", "问问": "wèn wen", "不好意思": "bù hǎo yì si", "坐下": "zuò xià", "哪个": "nǎ ge", "第五页": "dì wǔ yè", "讲过": "jiǎng guo", "几句话": "jǐ jù huà", "懂了": "dǒng le", "一点儿": "yì diǎn r", "做一做": "zuò yi zuò", "还给": "huán gěi", "送给": "sòng gěi", "带给": "dài gěi", "放在": "fàng zài", "放到": "fàng dào", "写在": "xiě zài", "忙不忙": "máng bu máng", "考上": "kǎo shàng", "就得": "jiù děi", "不错": "bú cuò", "看看": "kàn kan", "照片": "zhào piàn", "照的": "zhào de", "三年": "sān nián", "六年": "liù nián", "一半": "yí bàn", "汉字": "hàn zì", "感兴趣": "gǎn xìng qù", "一个": "yí gè", "小心": "xiǎo xīn", "不会做": "bú huì zuò", "当然": "dāng rán", "上课": "shàng kè", "最高": "zuì gāo", "收好": "shōu hǎo", "都": "dōu", "差不多": "chà bu duō", "考差了": "kǎo chà le", "一次": "yí cì", "一句": "yí jù", "数学": "shù xué", "认真": "rèn zhēn", "笔记": "bǐ jì", "清楚": "qīng chu", "黑板": "hēi bǎn", "作业": "zuò yè", "遍": "biàn", "提高": "tí gāo", "历史": "lì shǐ", "难": "nán", "要求": "yāo qiú", "差": "chà", "复习": "fù xí", "外语": "wài yǔ", "遇到": "yù dào", "办公室": "bàn gōng shì", "页": "yè", "对话": "duì huà", "明白": "míng bai", "讲": "jiǎng", "句": "jù", "句子": "jù zi", "年级": "nián jí", "后年": "hòu nián", "一般": "yì bān", "努力": "nǔ lì",
    },

    cast: {
      xiaoxue: { zh: "刘小雪", vi: "Lưu Tiểu Tuyết", image: "../_cast/assets/img/face-xiaoxue.webp", voice: "zh-CN-XiaoyiNeural" },
      classmate: { zh: "同学", vi: "Bạn cùng lớp", image: "../_cast/assets/img/face-classmate.webp", voice: "zh-CN-YunxiaNeural" },
      li: { zh: "李老师", vi: "Cô Lý", image: "../_cast/assets/img/face-li.webp", voice: "zh-CN-XiaoxiaoNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "学习方法", tone: "xué xí fāng fǎ", title: "Hỏi cách học", say: "我会把这些题都记在本子上。", map: "学习方法", app: "Trong lớp học",
        place: "Trong lớp, Lưu Tiểu Tuyết và bạn cùng lớp nói chuyện về cách học.", image: img("scene-1"), book: "Sách trang 87 và 88",
        dialogue: [
          ["classmate", "你的数学越来越好，能不能介绍一下学习方法？", "Toán của cậu càng ngày càng giỏi, giới thiệu cách học được không?"],
          ["xiaoxue", "没有什么特别的方法，认真听课，认真记笔记。", "Chẳng có cách gì đặc biệt, chăm chú nghe giảng, chăm chỉ ghi chép."],
          ["classmate", "我看过你的笔记，记得非常清楚。", "Tớ xem vở ghi của cậu rồi, ghi rất rõ ràng."],
          ["xiaoxue", "老师写在黑板上的题都很重要，所以我会把这些题都记在本子上。", "Bài thầy cô viết trên bảng đều rất quan trọng, nên tớ ghi hết các bài đó vào vở."],
          ["classmate", "你说得对。我没有记笔记的习惯。", "Cậu nói đúng. Tớ không có thói quen ghi chép."],
          ["xiaoxue", "笔记挺重要的，我每天写作业以前，都要看一遍。", "Vở ghi quan trọng lắm, ngày nào trước khi làm bài tập tớ cũng xem lại một lượt."],
          ["classmate", "这个方法真好！我以后也试试，希望能提高成绩。", "Cách này hay thật! Sau này tớ cũng thử, mong nâng được điểm."],
        ],
        words: [
          { zh: "数学", py: "shùxué", pos: "danh từ", vi: "môn toán", en: "mathematics", hv: "số học", image: img("w-shuxue"), ex: [["我喜欢上数学课。", "Tôi thích học giờ toán."]] },
          { zh: "认真", py: "rènzhēn", pos: "tính từ", vi: "chăm chú, nghiêm túc", en: "conscientious", hv: "nhận chân", image: img("w-renzhen"), ex: [["她学习很认真。", "Bạn ấy học rất nghiêm túc."]] },
          { zh: "笔记", py: "bǐjì", pos: "danh từ", vi: "ghi chép, vở ghi", en: "notes", hv: "bút kí", image: img("w-biji"), ex: [["上课要记笔记。", "Đi học phải ghi chép."]] },
          { zh: "清楚", py: "qīngchu", pos: "tính từ, động từ", vi: "rõ ràng; hiểu rõ", en: "clear; know", hv: "thanh sở", image: img("w-qingchu"), ex: [["我看不清楚。", "Tôi nhìn không rõ."]] },
          { zh: "黑板", py: "hēibǎn", pos: "danh từ", vi: "bảng đen", en: "blackboard", hv: "hắc bản", image: img("w-heiban"), ex: [["请看黑板。", "Mời nhìn lên bảng."]] },
          { zh: "把", py: "bǎ", pos: "giới từ", vi: "(đưa đồ vật ra trước động từ)", en: "puts the object before the verb", hv: "bả", image: img("w-ba"), ex: [["把手机放在桌子上。", "Đặt điện thoại lên bàn."]] },
          { zh: "作业", py: "zuòyè", pos: "danh từ", vi: "bài tập về nhà", en: "homework", hv: "tác nghiệp", image: img("w-zuoye"), ex: [["你写完作业了吗？", "Bạn làm xong bài tập chưa?"]] },
          { zh: "遍", py: "biàn", pos: "lượng từ", vi: "lượt, lần (từ đầu đến cuối)", en: "once through", hv: "biến", image: img("w-bian"), ex: [["请再说一遍。", "Xin nói lại một lần nữa."]] },
          { zh: "提高", py: "tígāo", pos: "động từ", vi: "nâng cao", en: "improve", hv: "đề cao", image: img("w-tigao"), ex: [["我想提高汉语水平。", "Tôi muốn nâng cao trình độ tiếng Trung."]] },
        ],
        grammar: [
          { title: "把 1: đưa đồ đến chỗ nào", formula: ["ai", "把 + đồ vật", "động từ + 在/到 + chỗ"], image: img("w-ba"),
            vi: "Đồ vật đã biết rõ, sau động từ phải nói nó về đâu.",
            arrows: [
              { from: "我放手机。手机在桌子上。", to: "我把手机放在桌子上了。", why: "Đặt điện thoại lên bàn." },
              { from: "书不在书包里。", to: "我没把书放在书包里。", why: "没, 不, 会, 能 đứng trước 把." },
              { from: "你把名字不能写在这里。", to: "你不能把名字写在这里。", why: "不能 đứng trước 把.", fix: true },
            ],
            ex: [["老师把作业本放到桌子上了。", "Cô giáo đặt vở bài tập lên bàn rồi."]],
            build: [["我会", "tôi sẽ"], ["把", "đem"], ["这些题", "những bài này"], ["都", "đều"], ["记在", "ghi vào"], ["本子上。", "vở"]], buildVi: "Tôi sẽ ghi hết những bài này vào vở.",
          },
        ],
        chain: { frame: "我把___放在书包里了。", vi: "Cất đồ vào cặp", title: "Tôi cất … vào cặp rồi.", items: [["手机", "Tôi cất điện thoại vào cặp rồi."], ["本子", "Tôi cất vở vào cặp rồi."], ["笔", "Tôi cất bút vào cặp rồi."]] },
        strokes: ["把", "清"],
      },
      {
        id: "2", time: "课文 2", zh: "在学习上", tone: "zài xué xí shàng", title: "Sau giờ thi", say: "在学习上，遇到什么问题都可以问我。", map: "在学习上", app: "Sau buổi thi",
        place: "Trong lớp, Lưu Tiểu Tuyết và bạn nói về bài thi hôm qua.", image: img("scene-2"), book: "Sách trang 88 đến 90",
        dialogue: [
          ["classmate", "小雪，昨天的考试，你考得怎么样？", "Tiểu Tuyết, bài thi hôm qua cậu làm thế nào?"],
          ["xiaoxue", "我觉得历史有点儿难，你呢？", "Tớ thấy môn sử hơi khó, còn cậu?"],
          ["classmate", "数学考试我没看清楚要求，做错了好几个题，考得挺差的。", "Bài thi toán tớ không đọc kĩ yêu cầu, làm sai mấy câu liền, thi khá tệ."],
          ["xiaoxue", "明天还有考试呢，别想那么多了，先复习外语吧。", "Mai còn thi nữa mà, đừng nghĩ nhiều, ôn ngoại ngữ trước đi."],
          ["classmate", "外语作业里有几个问题，我可以问问你吗？", "Bài tập ngoại ngữ có mấy chỗ tớ muốn hỏi, hỏi cậu được không?"],
          ["xiaoxue", "当然可以。在学习上，遇到什么问题都可以问我。", "Tất nhiên là được. Chuyện học hành, gặp vấn đề gì cũng cứ hỏi tớ."],
          ["xiaoxue", "不好意思，这几个题我也不会。咱们还是一起去办公室问问李老师吧。", "Ngại quá, mấy câu này tớ cũng không biết. Mình cùng lên văn phòng hỏi cô Lý đi."],
        ],
        words: [
          { zh: "历史", py: "lìshǐ", pos: "danh từ", vi: "lịch sử", en: "history", hv: "lịch sử", image: img("w-lishi"), ex: [["我对中国历史感兴趣。", "Tôi thích lịch sử Trung Quốc."]] },
          { zh: "难", py: "nán", pos: "tính từ", vi: "khó", en: "difficult", hv: "nan", image: img("w-nan"), ex: [["汉字难不难？", "Chữ Hán có khó không?"]] },
          { zh: "要求", py: "yāoqiú", pos: "danh từ, động từ", vi: "yêu cầu", en: "requirement; require", hv: "yêu cầu", image: img("w-yaoqiu"), ex: [["老师要求我们写五百个字。", "Cô yêu cầu chúng tôi viết năm trăm chữ."]] },
          { zh: "差", py: "chà", pos: "tính từ, động từ", vi: "kém; thiếu", en: "poor; be short of", hv: "sai", image: img("w-cha"), ex: [["我的字写得很差。", "Chữ tôi viết rất xấu."]] },
          { zh: "复习", py: "fùxí", pos: "động từ", vi: "ôn tập", en: "review", hv: "phục tập", image: img("w-fuxi"), ex: [["今天晚上我要复习。", "Tối nay tôi phải ôn bài."]] },
          { zh: "外语", py: "wàiyǔ", pos: "danh từ", vi: "ngoại ngữ", en: "foreign language", hv: "ngoại ngữ", image: img("w-waiyu"), ex: [["你会说几门外语？", "Bạn biết nói mấy ngoại ngữ?"]] },
          { zh: "当然", py: "dāngrán", pos: "phó từ", vi: "tất nhiên", en: "certainly", hv: "đương nhiên", image: img("w-dangran"), ex: [["我当然知道。", "Tất nhiên tôi biết."]] },
          { zh: "遇到", py: "yùdào", pos: "động từ", vi: "gặp phải, tình cờ gặp", en: "encounter", hv: "ngộ đáo", image: img("w-yudao"), ex: [["我在路上遇到了老师。", "Trên đường tôi gặp thầy giáo."]] },
          { zh: "办公室", py: "bàngōngshì", pos: "danh từ", vi: "văn phòng", en: "office", hv: "biện công thất", image: img("w-bangongshi"), ex: [["老师在办公室。", "Cô ở văn phòng."]] },
        ],
        grammar: [
          { title: "在……上 / 中 / 下", formula: ["在 + việc", "上 / 中 / 下", "làm gì"], image: img("w-yudao"),
            vi: "上: về mặt nào. 中: trong lúc nào. 下: nhờ điều gì.",
            arrows: [
              { from: "学习的问题", to: "在学习上，你可以问我。", why: "Về mặt học tập." },
              { from: "比赛的时候", to: "在比赛中，他得分最高。", why: "Trong trận đấu." },
              { from: "老师帮助我", to: "在老师的帮助下，我的成绩提高很快。", why: "Nhờ thầy cô giúp đỡ." },
            ],
            ex: [["在假期中，我认识了几个新朋友。", "Trong kì nghỉ, tôi quen mấy người bạn mới."]],
            build: [["在", "ở"], ["学习上，", "về mặt học tập"], ["遇到", "gặp"], ["什么问题", "vấn đề gì"], ["都", "đều"], ["可以", "có thể"], ["问我。", "hỏi tôi"]], buildVi: "Về học tập, gặp vấn đề gì cũng có thể hỏi tôi.",
          },
        ],
        strokes: ["难", "遇"],
      },
      {
        id: "3", time: "课文 3", zh: "把书还给我", tone: "bǎ shū huán gěi wǒ", title: "Lên hỏi cô Lý", say: "明天再把书还给我。", map: "把书还给我", app: "Văn phòng cô Lý",
        place: "Trong văn phòng cô Lý, Lưu Tiểu Tuyết và bạn hỏi bài.", image: img("scene-3"), book: "Sách trang 90 đến 92",
        dialogue: [
          ["classmate", "李老师，书上有几个问题，我们想问问您。", "Thưa cô Lý, trong sách có mấy chỗ, bọn em muốn hỏi cô ạ."],
          ["li", "好，坐下说吧，哪个题不会？", "Được, ngồi xuống nói đi, câu nào không làm được?"],
          ["classmate", "书上第五页的这个对话我看不懂，小雪也不明白。", "Đoạn hội thoại ở trang năm em đọc không hiểu, Tiểu Tuyết cũng không hiểu."],
          ["li", "我课上讲过这几句话，再给你们讲一遍。", "Mấy câu này cô giảng trên lớp rồi, cô giảng lại cho các em một lượt."],
          ["classmate", "我终于懂了。这些句子一点儿也不难。", "Cuối cùng em cũng hiểu. Mấy câu này chẳng khó tí nào."],
          ["xiaoxue", "我也明白了，谢谢您，李老师。", "Em cũng hiểu rồi ạ, cảm ơn cô Lý."],
          ["li", "我这本书上还有几个练习，你们回家也做一做，明天再把书还给我。", "Quyển sách này của cô còn mấy bài luyện, các em về nhà cũng làm đi, mai trả sách cho cô."],
        ],
        words: [
          { zh: "页", py: "yè", pos: "lượng từ", vi: "trang", en: "page", hv: "hiệt", image: img("w-ye"), ex: [["这本书有一百页。", "Quyển sách này có một trăm trang."]] },
          { zh: "对话", py: "duìhuà", pos: "danh từ, động từ", vi: "hội thoại, đối thoại", en: "conversation; converse", hv: "đối thoại", image: img("w-duihua"), ex: [["请大家听一遍对话。", "Mời cả lớp nghe hội thoại một lượt."]] },
          { zh: "明白", py: "míngbai", pos: "động từ, tính từ", vi: "hiểu; rõ ràng", en: "understand; clear", hv: "minh bạch", image: img("w-mingbai"), ex: [["你明白了吗？", "Bạn hiểu chưa?"]] },
          { zh: "讲", py: "jiǎng", pos: "động từ", vi: "giảng, nói, kể", en: "explain; tell", hv: "giảng", image: img("w-jiang"), ex: [["妈妈给我讲故事。", "Mẹ kể chuyện cho tôi."]] },
          { zh: "句", py: "jù", pos: "lượng từ", vi: "câu (đếm câu nói)", en: "for sentences", hv: "cú", image: img("w-ju"), ex: [["我会说几句汉语。", "Tôi biết nói vài câu tiếng Trung."]] },
          { zh: "句子", py: "jùzi", pos: "danh từ", vi: "câu", en: "sentence", hv: "cú tử", image: img("w-juzi"), ex: [["这个句子是什么意思？", "Câu này nghĩa là gì?"]] },
        ],
        grammar: [
          { title: "把 2: đưa đồ cho ai", formula: ["ai", "把 + đồ vật", "động từ + 给 + người"], image: img("scene-3"),
            vi: "Đồ vật chuyển sang tay người khác: 还给, 送给, 带给.",
            arrows: [
              { from: "你明天还书。我是老师。", to: "你明天把书还给我。", why: "Trả sách cho tôi." },
              { from: "这是礼物，我送她。", to: "我把礼物送给她了。", why: "Tặng quà cho bạn ấy." },
              { from: "请你把这本书带老师。", to: "请你把这本书带给老师。", why: "Phải có 给 trước người nhận.", fix: true },
            ],
            ex: [["请你把这本书带给老师。", "Nhờ bạn mang quyển sách này cho cô giáo."]],
            build: [["你", "em"], ["明天", "ngày mai"], ["再", "hãy"], ["把书", "đem sách"], ["还给", "trả cho"], ["我。", "cô"]], buildVi: "Ngày mai em hãy trả sách cho cô.",
          },
        ],
        chain: { frame: "我把___送给她了。", vi: "Tặng gì cho bạn?", title: "Tôi tặng … cho bạn ấy rồi.", items: [["花", "Tôi tặng hoa cho bạn ấy rồi."], ["礼物", "Tôi tặng quà cho bạn ấy rồi."], ["照片", "Tôi tặng ảnh cho bạn ấy rồi."]] },
        strokes: ["明", "讲"],
      },
      {
        id: "4", time: "课文 4", zh: "我非常努力", tone: "wǒ fēi cháng nǔ lì", title: "Thư gửi chị Gia Nguyệt", say: "为了考上好高中，我现在非常努力。", map: "我非常努力", app: "Ở nhà",
        place: "Ở nhà, Lưu Tiểu Tuyết viết thư điện tử cho chị Gia Nguyệt.", image: img("scene-4"), book: "Sách trang 92 đến 94", letter: "thư của Lưu Tiểu Tuyết",
        dialogue: [
          ["xiaoxue", "家月姐姐：你最近怎么样？忙不忙？", "Chị Gia Nguyệt: Dạo này chị thế nào? Có bận không?"],
          ["xiaoxue", "我现在上初中二年级，学习越来越忙，后年就要考高中了。中国的学校一般是小学六年，初中三年，高中三年。", "Em đang học lớp tám, càng ngày càng bận, năm sau nữa là thi vào cấp ba rồi. Trường học ở Trung Quốc thường là tiểu học sáu năm, cấp hai ba năm, cấp ba ba năm."],
          ["xiaoxue", "妈妈说想考上好大学，就得上一个好高中；为了考上好高中，初中就得有一个不错的成绩，所以我现在非常努力。", "Mẹ bảo muốn đỗ đại học tốt thì phải học trường cấp ba tốt; để đỗ cấp ba tốt thì cấp hai phải có thành tích khá, nên bây giờ em rất cố gắng."],
          ["xiaoxue", "家月姐姐，你知道吗？在你的影响下，我也开始喜欢拍照了。下次你再来北京，我给你看看我照的照片。", "Chị Gia Nguyệt, chị biết không? Nhờ chị mà em cũng bắt đầu thích chụp ảnh. Lần sau chị đến Bắc Kinh, em cho chị xem ảnh em chụp."],
        ],
        words: [
          { zh: "年级", py: "niánjí", pos: "danh từ", vi: "khối lớp", en: "grade", hv: "niên cấp", image: img("w-nianji"), ex: [["我弟弟上三年级。", "Em trai tôi học lớp ba."]] },
          { zh: "后年", py: "hòunián", pos: "danh từ", vi: "năm sau nữa", en: "the year after next", hv: "hậu niên", image: img("w-hounian"), ex: [["后年我就上大学了。", "Năm sau nữa tôi vào đại học rồi."]] },
          { zh: "一般", py: "yìbān", pos: "tính từ, phó từ", vi: "bình thường; thường", en: "general; usually", hv: "nhất ban", image: img("w-yiban"), ex: [["我一般六点起床。", "Tôi thường dậy lúc sáu giờ."]] },
          { zh: "努力", py: "nǔlì", pos: "tính từ, động từ", vi: "chăm chỉ, cố gắng", en: "hard-working", hv: "nỗ lực", image: img("w-nuli"), ex: [["他工作很努力。", "Anh ấy làm việc rất chăm chỉ."]] },
        ],
        grammar: [
        ],
        fill: [
          ["我再说一___，请大家认真听。", "遍", "Tôi nói lại một lượt nữa, mời cả lớp chú ý nghe."],
          ["老师上课说什么我没听___，你再告诉我一下吧。", "清楚", "Trên lớp cô nói gì tôi nghe không rõ, bạn nói lại cho tôi với."],
          ["今天的作业没写完，老师___写五百个字。", "要求", "Bài tập hôm nay chưa làm xong, cô yêu cầu viết năm trăm chữ."],
          ["你有什么___外语水平的好方法吗？", "提高", "Bạn có cách nào hay để nâng cao trình độ ngoại ngữ không?"],
          ["做完以后，我又___地检查了一遍。", "认真", "Làm xong, tôi lại kiểm tra cẩn thận một lượt."],
        ],
        look: [
          { image: img("look-1"), zh: "他___汉字写在本子上，有时间就看看。", a: "把", vi: "Cậu ấy viết chữ Hán vào vở, có thời gian là xem." },
          { image: img("look-2"), zh: "在老师的帮助___，我越来越喜欢历史课了。", a: "下", vi: "Nhờ thầy giúp, tôi càng ngày càng thích giờ sử." },
          { image: img("look-3"), zh: "你可以把作业拿___我，我帮你看看。", a: "给", vi: "Bạn đưa bài tập cho tôi, tôi xem giúp." },
          { image: img("look-4"), zh: "这个句子有点儿___，好多同学没听明白。", a: "难", vi: "Câu này hơi khó, nhiều bạn nghe không hiểu." },
        ],
        pairTitle: "Bạn học ngoại ngữ thế nào?",
        pair: [["你有什么学外语的好方法？", "Bạn có cách học ngoại ngữ nào hay?"], ["我把新词都写在本子上，每天看一遍。", "Mình viết hết từ mới vào vở, ngày nào cũng xem một lượt."], ["遇到不明白的句子怎么办？", "Gặp câu không hiểu thì làm sao?"], ["当然是去问老师！", "Tất nhiên là đi hỏi cô!"]],
        strokes: ["努", "级"],
      },
    ],

    walk: {
      intro: "Dọn góc học. Mỗi câu đúng là một món về đúng chỗ.", got: "Cất thêm được một món!",
      stops: [
        { time: "Bàn học", vi: "Nói đã đặt điện thoại lên bàn.", a: "我把手机放在桌子上了。", o: ["我放在桌子上把手机了。","我把手机桌子上放在了。"] },
        { time: "Cặp sách", vi: "Nói chưa cất sách vào cặp.", a: "我没把书放在书包里。", o: ["我把书没放在书包里。","我把没书放在书包里。"] },
        { time: "Trong lớp", vi: "Xin cô nói lại một lượt.", a: "请再说一遍。", o: ["请一遍再说。","请说一遍再。"] },
        { time: "Sau buổi thi", vi: "Nói về học tập thì cứ hỏi mình.", a: "在学习上，你可以问我。", o: ["在学习下，你可以问我。","上在学习，你可以问我。"] },
        { time: "Văn phòng", vi: "Nói cuối cùng đã hiểu.", a: "我终于明白了。", o: ["我明白终于了。","终于我了明白。"] },
        { time: "Trả sách", vi: "Nói mai em trả sách cho cô.", a: "我明天把书还给您。", o: ["我明天还给把书您。","我明天把书您还给。"] },
      ],
      all: "Sáu món đều về chỗ. Góc học gọn gàng rồi!", some: "Mới cất được {n} món. Đi lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Nói đặt đồ ở đâu.", "我把书放在桌子上了。"],
      ["Nói đưa đồ cho ai.", "我把礼物送给她了。"],
      ["Nhờ nói lại một lượt.", "请再讲一遍。"],
      ["Nói nhờ ai mà tiến bộ.", "在老师的帮助下，我提高很快。"],
      ["Kể chuyện học hành.", "后年我就要考高中了。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Tôi đặt điện thoại lên bàn rồi.", a: "我把手机放在桌子上了。", o: ["我手机把放在桌子上了。","我把放手机在桌子上了。"] },
      { id: "q2", l: 1, mode: "listen", say: "没有什么特别的方法，认真听课，认真记笔记。", q: "Nghe. Bạn ấy học thế nào?", a: "nghe giảng và ghi chép", o: ["thức khuya làm bài","nhờ anh trai dạy"] },
      { id: "q3", l: 1, mode: "order", q: "Em sẽ ghi hết các bài này vào vở.", a: ["我会","把","这些题","都记在","本子上。"] },
      { id: "q4", l: 1, mode: "mc", q: "我没听清楚，请你再说一___。", a: "遍", o: ["页","句子"] },
      { id: "q5", l: 1, mode: "tone", say: "数学", q: "Nghe và chọn pinyin đúng.", a: "shùxué", o: ["shūxué","shùxuē"] },
      { id: "q6", l: 1, mode: "tf", q: "同学有记笔记的习惯。", a: "Sai", why: "他说：我没有记笔记的习惯。" },
      { id: "q7", l: 1, mode: "mc", q: "老师把题写在___上。", a: "黑板", o: ["数学","清楚"] },
      { id: "q8", l: 2, mode: "mc", q: "Nhờ cô giáo giúp, tôi tiến bộ rất nhanh.", a: "在老师的帮助下，我提高很快。", o: ["在老师的帮助上，我提高很快。","老师在帮助下，我提高很快。"] },
      { id: "q9", l: 2, mode: "listen", say: "我觉得历史有点儿难，你呢？", q: "Nghe. Bạn ấy thấy môn nào khó?", a: "lịch sử", o: ["toán","ngoại ngữ"] },
      { id: "q10", l: 2, mode: "order", q: "Về học tập, bạn có thể hỏi tôi.", a: ["在学习上，","你","可以","问我。"] },
      { id: "q11", l: 2, mode: "mc", q: "明天有外语考试，我今天晚上要___。", a: "复习", o: ["遇到","要求"] },
      { id: "q12", l: 2, mode: "tone", say: "要求", q: "Nghe và chọn pinyin đúng.", a: "yāoqiú", o: ["yàoqiú","yāoqiù"] },
      { id: "q13", l: 2, mode: "tf", q: "同学的数学考得挺差的。", a: "Đúng" },
      { id: "q14", l: 2, mode: "mc", q: "你能帮我一下吗？——___可以。", a: "当然", o: ["一般","终于"] },
      { id: "q15", l: 3, mode: "mc", q: "Ngày mai em trả sách cho cô.", a: "你明天再把书还给我。", o: ["你明天再还给把书我。","你把明天再书还给我。"] },
      { id: "q16", l: 3, mode: "listen", say: "书上第五页的这个对话我看不懂。", q: "Nghe. Đoạn hội thoại ở trang mấy?", a: "trang 5", o: ["trang 7","trang 15"] },
      { id: "q17", l: 3, mode: "order", q: "Tôi tặng quà cho bạn ấy rồi.", a: ["我","把礼物","送给","她了。"] },
      { id: "q18", l: 3, mode: "mc", q: "李老师又给我们___了一遍。", a: "讲", o: ["差","遇到"] },
      { id: "q19", l: 3, mode: "tone", say: "明白", q: "Nghe và chọn pinyin đúng.", a: "míngbai", o: ["mìngbai","míngbái"] },
      { id: "q20", l: 3, mode: "tf", q: "李老师讲完以后，他们都明白了。", a: "Đúng" },
      { id: "q21", l: 3, mode: "mc", q: "请你把这本书带___老师。", a: "给", o: ["在","把"] },
      { id: "q22", l: 4, mode: "mc", q: "Dạo này em rất cố gắng.", a: "我现在非常努力。", o: ["我现在努力非常。","我非常现在努力。"] },
      { id: "q23", l: 4, mode: "listen", say: "我现在上初中二年级，学习越来越忙。", q: "Nghe. Bạn ấy học khối nào?", a: "cấp hai, năm thứ hai", o: ["tiểu học, năm thứ sáu","cấp ba, năm thứ nhất"] },
      { id: "q24", l: 4, mode: "order", q: "Lần sau chị đến, em cho chị xem ảnh.", a: ["下次","你再来，","我给你","看照片。"] },
      { id: "q25", l: 4, mode: "mc", q: "今年2026年，___是2028年。", a: "后年", o: ["明年","去年"] },
      { id: "q26", l: 4, mode: "tone", say: "努力", q: "Nghe và chọn pinyin đúng.", a: "nǔlì", o: ["nùlì","núlì"] },
      { id: "q27", l: 4, mode: "tf", q: "小雪开始喜欢拍照了。", a: "Đúng" },
      { id: "q28", l: 4, mode: "mc", q: "你弟弟上几___？", a: "年级", o: ["办公室","对话"] },
    ],

    things: [["本子", "quyển vở"], ["手机", "điện thoại"], ["笔", "cây bút"], ["帽子", "cái mũ"]],
    spots: [["桌子上", "lên bàn"], ["椅子上", "lên ghế"], ["书包里", "vào cặp"], ["老师", "cho cô giáo"]],
  };
  const U = window.PCA_UNIT;
  U.put = (t, p) => { const a = U.things[t], b = U.spots[p]; return p === 3 ? [`我把${a[0]}拿给老师了。`, `Tôi đưa ${a[1]} cho cô giáo rồi.`] : [`我把${a[0]}放在${b[0]}了。`, `Tôi cất ${a[1]} ${b[1]} rồi.`]; };
  U.scopes = [["学习", "上", "在学习上", "về mặt học tập"], ["比赛", "中", "在比赛中", "trong trận đấu"], ["假期", "中", "在假期中", "trong kì nghỉ"], ["老师的帮助", "下", "在老师的帮助下", "nhờ cô giúp đỡ"], ["朋友的影响", "下", "在朋友的影响下", "nhờ ảnh hưởng của bạn"]];
  U.extraSay = [...U.things.flatMap((_, t) => U.spots.map((_, p) => U.put(t, p)[0])), ...U.scopes.map((s) => s[2]), "放在哪儿？", "这个方法真好！", "你考得怎么样？", "我终于懂了！", "你最近忙不忙？", "都放好了！"];
  /* the study corner, 900 x 430. every thing is a group moved by its own place */
  const AT = [[190, 214], [382, 250], [566, 272], [776, 262]], FLOOR = [[90, 408], [330, 408], [430, 420], [720, 408]], W = [58, 27, 32, 42];
  U.at = (i, p) => { const f = p === null; return `transform:translate(${f ? FLOOR[i][0] : AT[p][0] + (i - 1.5) * W[p]}px,${f ? FLOOR[i][1] : AT[p][1]}px) rotate(${f ? [-10, 74, -64, 10][i] : p === 2 ? [-3, 4, 0, 6][i] : 0}deg)`; };
  U.room = (at) => `<svg class="rm" viewBox="0 0 900 430" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path d="M-1800 350h4500v600h-4500z" fill="#ee9fae"/><path d="M30 214h270v20h-270zM48 234h16v138h-16zM266 234h16v138h-16z" fill="#21463d"/><path d="M330 250h118v16h-118zM330 110h14v262h-14zM434 266h14v106h-14z" fill="#8a4b20"/><path d="M344 128h12v90h-12z" fill="#b8713a"/><path d="M900 236h-60q-14 0-28 12l-24 14h-88q-18 2-16 12t18 10l70 4q22 16 60 16h68z" fill="#f2c3a0"/><path d="M856 226h2000v88h-2000z" fill="#8d97a3"/>${[
      '<path d="M-32-44h60v44h-60z" fill="#ff7d1f"/><path d="M-32-44h10v44h-10z" fill="#c94f00"/><path d="M-12-32h30v10h-30z" fill="#fff"/>',
      '<rect x="-17" y="-58" width="34" height="58" rx="6" fill="#23343f"/><rect x="-12" y="-51" width="24" height="42" rx="2" fill="#9fdcf2"/>',
      '<path d="M-6-66h12v52l-6 14-6-14z" fill="#7a4fd0"/><path d="M-6-66h12v9h-12z" fill="#ff7d1f"/><path d="M-6-14h12l-6 14z" fill="#ffe0b8"/>',
      '<path d="M-26-6q0-34 26-34t26 34z" fill="#e0304e"/><path d="M-26-8h64q-4 9-20 8h-44z" fill="#a81a35"/>'].map((d, i) => `<g class="th" data-th="${i}" style="${U.at(i, at[i])}">${d}</g>`).join("")}<path d="M480 254q0-10 16-10h132q16 0 16 10v104q0 16-16 16H496q-16 0-16-16z" fill="#3b7fc4"/><path d="M510 300h104v52h-104z" fill="#2a629e"/><path d="M556 292h12v18h-12z" fill="#ffd34d"/></svg>`;
})();
