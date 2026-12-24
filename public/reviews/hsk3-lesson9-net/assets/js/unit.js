/* HSK 3 Lesson 9, 打不好没关系. All content of the review page and the presentation. Source: 新HSK教程 3, pages 76–85. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk3-lesson9-net", course: "HSK 3", lesson: "Bài 9",
      title: "打不好没关系", titlePy: "dǎ bù hǎo méi guān xi", titleVi: "Chơi không giỏi cũng không sao",
      hero: "打不好没关系！", line: "Sân đất nện, lưới ở giữa. Đặt 得 vào lưới thì bóng qua, đặt 不 thì bóng mắc lại.",
      about: "为了……, 接得住/接不住, 越看越着急. Trang là sân bóng có lưới ở giữa: chọn 得 thì bóng bay qua, chọn 不 thì bóng mắc lưới. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#c14f28", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a clay court seen from the side, the net stands in the middle of the word", navigation: "flip score cards on two rings", signature: "put 得 or 不 in the net: the ball flies over or drops", fonts: ["Protest Strike","LXGW WenKai GB","Andika"], palette: ["#c14f28","#d8ee3f","#33170f","#ffffff","#f4d9c6"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "参": "cān", "紧": "jǐn", "成": "chéng", "界": "jiè", "课文": "kè wén", "心": "xīn", "你们": "nǐ men", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "妈妈": "mā ma", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "一个": "yí gè", "两个": "liǎng gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "本": "běn", "书": "shū", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "会": "huì", "新": "xīn", "去": "qù", "非常": "fēi cháng", "怎么": "zěn me", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "电": "diàn", "影": "yǐng", "学校": "xué xiào", "前": "qián", "胡医生": "Hú yī shēng", "作": "zuò", "售货员": "shòu huò yuán", "穿": "chuān", "男": "nán", "毛": "máo", "分": "fēn", "不太": "bú tài", "电影": "diàn yǐng", "这本": "zhè běn", "这个": "zhè ge", "果": "guǒ", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "还": "hái", "和": "hé", "没有": "méi yǒu", "呢": "ne", "不会": "bú huì", "做": "zuò", "电话": "diàn huà", "他们": "tā men", "坐": "zuò", "里": "li", "后": "hòu", "上": "shàng", "到": "dào", "医生": "yī shēng", "学习": "xué xí", "友": "yǒu", "朋": "péng", "时候": "shí hou", "正在": "zhèng zài", "医": "yī", "昨天": "zuó tiān", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "不想": "bù xiǎng", "学生们": "xué shēng men", "觉": "jiào", "开": "kāi", "高": "gāo", "工作": "gōng zuò", "班": "bān", "下": "xià", "漂亮": "piào liang", "工": "gōng", "天气": "tiān qì", "雨": "yǔ", "了": "le", "有点儿": "yǒu diǎn r", "觉得": "jué de", "来": "lái", "生病": "shēng bìng", "病": "bìng", "喝": "hē", "看看": "kàn kan", "高兴": "gāo xìng", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "打": "dǎ", "家月": "Jiā yuè", "月": "yuè", "问题": "wèn tí", "服务员": "fú wù yuán", "太多了": "tài duō le", "天中": "Tiān zhōng", "陈": "Chén", "中国": "Zhōng guó", "国": "guó", "明天": "míng tiān", "年": "nián", "都": "dōu", "说话": "shuō huà", "话": "huà", "听": "tīng", "字": "zì", "汉语": "Hàn yǔ", "早": "zǎo", "晚": "wǎn", "很多": "hěn duō", "同学们": "tóng xué men", "爱": "ài", "北京": "Běi jīng", "飞机": "fēi jī", "小时": "xiǎo shí", "接": "jiē", "住": "zhù", "飞": "fēi", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "对不起": "duì bu qǐ", "没关系": "méi guān xi", "认识": "rèn shi", "名": "míng", "加": "jiā", "完": "wán", "谁": "shéi", "一起": "yì qǐ", "现在": "xiàn zài", "事": "shì", "下课": "xià kè", "只": "zhī", "第": "dì", "第一": "dì yī", "游": "yóu", "思": "si", "就": "jiù", "让": "ràng", "次": "cì", "已经": "yǐ jīng", "懂": "dǒng", "意思": "yì si", "坐飞机": "zuò fēi jī", "是谁": "shì shéi", "过": "guò", "教": "jiào", "但": "dàn", "啊": "a", "走": "zǒu", "起": "qǐ", "自己": "zì jǐ", "拿": "ná", "试": "shì", "快": "kuài", "准备": "zhǔn bèi", "刘爷爷": "Liú yé ye", "地": "de", "足": "zú", "踢": "tī", "足球": "zú qiú", "球": "qiú", "比": "bǐ", "但是": "dàn shì", "考试": "kǎo shì", "题": "tí", "考": "kǎo", "第一名": "dì yī míng", "这次": "zhè cì", "开始": "kāi shǐ", "身": "shēn", "教室": "jiào shì", "别": "bié", "所以": "suǒ yǐ", "跟": "gēn", "服": "fú", "步": "bù", "从": "cóng", "跑": "pǎo", "运动": "yùn dòng", "跑步": "pǎo bù", "近": "jìn", "动": "dòng", "着": "zhe", "进": "jìn", "身体": "shēn tǐ", "最": "zuì", "最近": "zuì jìn", "舒服": "shū fu", "不舒服": "bù shū fu", "想不想": "xiǎng bu xiǎng", "回去": "huí qù", "做得": "zuò de", "游得": "yóu de", "跑得": "pǎo de", "儿": "ér", "每": "měi", "每天": "měi tiān", "虽然": "suī rán", "正": "zhèng", "多了": "duō le", "踢得": "tī de", "网": "wǎng", "累": "lèi", "漂": "piào", "告诉": "gào su", "我们班": "wǒ men bān", "过得": "guò de", "十个": "shí gè", "小李": "Xiǎo Lǐ", "有意思": "yǒu yì si", "位": "wèi", "一位": "yí wèi", "学得": "xué de", "喜欢上": "xǐ huan shàng", "教室里": "jiào shì lǐ", "忘": "wàng", "长": "cháng", "张": "zhāng", "进去": "jìn qù", "奶奶": "nǎi nai", "太多": "tài duō", "周": "zhōu", "着急": "zháo jí", "短": "duǎn", "不见": "bú jiàn", "方": "fāng", "饮料": "yǐn liào", "服务": "fú wù", "员": "yuán", "箱": "xiāng", "打算": "dǎ suàn", "下个月": "xià gè yuè", "这么多": "zhè me duō", "咱们": "zán men", "关": "guān", "冰箱": "bīng xiāng", "听说": "tīng shuō", "自": "zì", "别忘了": "bié wàng le", "兴趣": "xìng qù", "特别": "tè bié", "先": "xiān", "运动鞋": "yùn dòng xié", "锻炼": "duàn liàn", "鞋": "xié", "急": "jí", "如果": "rú guǒ", "以前": "yǐ qián", "越": "yuè", "分开": "fēn kāi", "准": "zhǔn", "游戏": "yóu xì", "作业": "zuò yè", "亮": "liàng", "很好": "hěn hǎo", "什": "shén", "么": "me", "刘": "Liú", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "我的": "wǒ de", "你的": "nǐ de", "你看": "nǐ kàn", "校": "xiào", "合适": "hé shì", "冰": "bīng", "兴": "xìng", "打得": "dǎ de", "开了": "kāi le", "常": "cháng", "胖": "pàng", "羽毛球": "yǔ máo qiú", "关心": "guān xīn", "腿": "tuǐ", "认": "rèn", "识": "shi", "谁的": "shéi de", "到了": "dào le", "去吗": "qù ma",
      "得": "de", "不买": "bù mǎi", "练字": "liàn zì", "练球": "liàn qiú", "过得去": "guò de qù", "地方": "dì fang", "总是": "zǒng shì", "得到": "dé dào", "得分": "dé fēn", "打不好": "dǎ bù hǎo", "打得好": "dǎ de hǎo", "接不住": "jiē bú zhù", "接得住": "jiē de zhù", "踢不进去": "tī bú jìn qù", "踢得进去": "tī de jìn qù", "看得懂": "kàn de dǒng", "看不懂": "kàn bù dǒng", "听得见": "tīng de jiàn", "听不见": "tīng bú jiàn", "做得完": "zuò de wán", "做不完": "zuò bù wán", "学得会": "xué de huì", "学不会": "xué bú huì", "看不见": "kàn bú jiàn", "接住": "jiē zhù", "打好": "dǎ hǎo", "踢进去": "tī jìn qù", "看懂": "kàn dǒng", "听见": "tīng jiàn", "做完": "zuò wán", "忘了": "wàng le", "还你": "huán nǐ", "过来": "guò lai", "跑过来": "pǎo guo lai", "快过来": "kuài guò lai", "接了": "jiē le", "几个": "jǐ gè", "一直": "yì zhí", "到时候": "dào shí hou", "好多年": "hǎo duō nián", "不是": "bú shì", "不好意思": "bù hǎo yì si", "想得": "xiǎng de", "锻炼身体": "duàn liàn shēn tǐ", "练练": "liàn lian", "下周": "xià zhōu", "一下": "yí xià", "怎么回事": "zěn me huí shì", "老球员": "lǎo qiú yuán", "新球员": "xīn qiú yuán", "球员": "qiú yuán", "第一次": "dì yī cì", "这么": "zhè me", "重要": "zhòng yào", "越看": "yuè kàn", "不看": "bú kàn", "告诉我": "gào su wǒ", "最爱看": "zuì ài kàn", "世界上": "shì jiè shàng", "最大": "zuì dà", "第一位": "dì yī wèi", "米": "mǐ", "短跑": "duǎn pǎo", "奥运会": "Ào yùn huì", "刘长春": "Liú Cháng chūn", "考上": "kǎo shàng", "大学": "dà xué", "早点儿": "zǎo diǎn r", "不高兴": "bù gāo xìng", "一次": "yí cì", "一回": "yì huí", "这回": "zhè huí", "只有": "zhǐ yǒu", "两个小时": "liǎng gè xiǎo shí", "十多个": "shí duō gè", "球场上": "qiú chǎng shàng", "不太好": "bú tài hǎo", "校园": "xiào yuán", "卡": "kǎ", "球场": "qiú chǎng", "为了": "wèi le", "运动会": "yùn dòng huì", "男生": "nán shēng", "练": "liàn", "参加": "cān jiā", "网球": "wǎng qiú", "比赛": "bǐ sài", "练习": "liàn xí", "好多": "hǎo duō", "几乎": "jī hū", "只是": "zhǐ shì", "啤酒": "pí jiǔ", "回": "huí", "紧张": "jǐn zhāng", "主要": "zhǔ yào", "受到": "shòu dào", "影响": "yǐng xiǎng", "体育": "tǐ yù", "世界": "shì jiè", "运动员": "yùn dòng yuán", "成绩": "chéng jì",
    },

    cast: {
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      tian: { zh: "陈天中", vi: "Trần Thiên Trung", image: "../_cast/assets/img/face-tian.webp", voice: "zh-CN-YunjianNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "为了运动会", tone: "wèi le yùn dòng huì", title: "Trả thẻ cho bạn", say: "为了准备运动会，我们每天都练球。", map: "为了运动会", app: "Trước thư viện",
        place: "Trước cửa thư viện, Lý Văn chạy về phía Bạch Gia Nguyệt.", image: img("scene-1"), book: "Sách trang 77 và 78",
        dialogue: [
          ["liwen", "家月，对不起，我昨天忘了还你校园卡了。", "Gia Nguyệt, xin lỗi, hôm qua tớ quên trả cậu thẻ sinh viên."],
          ["jiayue", "没关系。你怎么这么快就过来了？", "Không sao. Sao cậu đến nhanh thế?"],
          ["liwen", "我正在球场打球呢，接了你的电话就跑过来了。", "Tớ đang đánh bóng ở sân, nghe điện thoại của cậu là chạy sang luôn."],
          ["jiayue", "听说为了准备运动会，你们几个男生每天都练球。", "Nghe nói để chuẩn bị cho hội thao, mấy bạn nam các cậu ngày nào cũng tập bóng."],
          ["liwen", "是啊！你打算参加运动会吗？", "Đúng rồi! Cậu có định tham gia hội thao không?"],
          ["jiayue", "我想参加网球比赛，最近一直在练习。", "Tớ muốn thi đấu quần vợt, dạo này vẫn luyện suốt."],
          ["liwen", "好，到时候我去看你的比赛。", "Được, đến lúc đó tớ đi xem cậu thi đấu."],
        ],
        words: [
          { zh: "校园", py: "xiàoyuán", pos: "danh từ", vi: "khuôn viên trường", en: "campus", hv: "hiệu viên", image: img("w-xiaoyuan"), ex: [["我们的校园很漂亮。", "Khuôn viên trường chúng tôi rất đẹp."]] },
          { zh: "卡", py: "kǎ", pos: "danh từ", vi: "thẻ", en: "card", hv: "ca", image: img("w-ka"), ex: [["这张卡是谁的？", "Thẻ này của ai?"]] },
          { zh: "球场", py: "qiúchǎng", pos: "danh từ", vi: "sân bóng", en: "court", hv: "cầu trường", image: img("w-qiuchang"), ex: [["球场上有很多人。", "Trên sân bóng có rất nhiều người."]] },
          { zh: "为了", py: "wèile", pos: "giới từ", vi: "để, vì (mục đích)", en: "for", hv: "vị liễu", image: img("w-weile"), ex: [["为了身体好，我每天跑步。", "Để khoẻ mạnh, tôi chạy bộ mỗi ngày."]] },
          { zh: "运动会", py: "yùndònghuì", pos: "danh từ", vi: "hội thao", en: "sports meet", hv: "vận động hội", image: img("w-yundonghui"), ex: [["学校下个月开运动会。", "Tháng sau trường mở hội thao."]] },
          { zh: "男生", py: "nánshēng", pos: "danh từ", vi: "học sinh nam, bạn nam", en: "boy student", hv: "nam sinh", image: img("w-nansheng"), ex: [["我们班有十个男生。", "Lớp tôi có mười bạn nam."]] },
          { zh: "练", py: "liàn", pos: "động từ", vi: "tập, luyện", en: "practice", hv: "luyện", image: img("w-lian"), ex: [["他每天练字。", "Ngày nào cậu ấy cũng luyện chữ."]] },
          { zh: "参加", py: "cānjiā", pos: "động từ", vi: "tham gia", en: "take part in", hv: "tham gia", image: img("w-canjia"), ex: [["你参加不参加？", "Bạn có tham gia không?"]] },
          { zh: "网球", py: "wǎngqiú", pos: "danh từ", vi: "quần vợt", en: "tennis", hv: "võng cầu", image: img("w-wangqiu"), ex: [["我不会打网球。", "Tôi không biết đánh quần vợt."]] },
          { zh: "比赛", py: "bǐsài", pos: "danh từ, động từ", vi: "trận đấu, thi đấu", en: "match", hv: "tỉ tái", image: img("w-bisai"), ex: [["比赛几点开始？", "Trận đấu mấy giờ bắt đầu?"]] },
          { zh: "练习", py: "liànxí", pos: "động từ, danh từ", vi: "luyện tập; bài tập", en: "practice; exercise", hv: "luyện tập", image: img("w-lianxi"), ex: [["说汉语要多练习。", "Nói tiếng Trung phải luyện nhiều."]] },
        ],
        grammar: [
          { title: "为了……，……: để … thì …", formula: ["为了 + mục đích", "ai", "làm gì"], image: img("w-weile"),
            vi: "Mục đích nói trước, việc làm nói sau.",
            arrows: [
              { from: "他要考上大学，每天学习。", to: "为了考上大学，他每天学习。", why: "Để thi đỗ đại học." },
              { from: "我想早点儿到家，坐飞机回去。", to: "为了早点儿到家，我坐飞机回去。", why: "Để về nhà sớm." },
              { from: "为了我每天跑步，身体好。", to: "为了身体好，我每天跑步。", why: "Sau 为了 là mục đích, không phải việc làm.", fix: true },
            ],
            ex: [["为了参加比赛，家月每天练习。", "Để tham gia thi đấu, ngày nào Gia Nguyệt cũng luyện tập."]],
            build: [["为了", "để"], ["准备", "chuẩn bị"], ["运动会，", "hội thao"], ["他们", "họ"], ["每天练球。", "ngày nào cũng tập bóng"]], buildVi: "Để chuẩn bị cho hội thao, ngày nào họ cũng tập bóng.",
          },
        ],
        strokes: ["参", "练"],
      },
      {
        id: "2", time: "课文 2", zh: "打不好没关系", tone: "dǎ bù hǎo méi guān xi", title: "Rủ bạn đánh cầu lông", say: "不是比赛，打不好没关系。", map: "打不好没关系", app: "Trong trường",
        place: "Trong khuôn viên trường, Lý Văn và Bạch Gia Nguyệt nói chuyện.", image: img("scene-2"), book: "Sách trang 78 đến 80",
        dialogue: [
          ["liwen", "家月，你跟我们一起打羽毛球吧？", "Gia Nguyệt, cậu đánh cầu lông cùng bọn tớ nhé?"],
          ["jiayue", "我好多年没打羽毛球了，几乎忘了怎么打了。", "Bao nhiêu năm tớ không đánh cầu lông rồi, gần như quên cách đánh rồi."],
          ["liwen", "不是比赛，打不好没关系。", "Có phải thi đấu đâu, đánh không hay cũng không sao."],
          ["jiayue", "这么多同学一起打，如果总是接不住球，就太不好意思了。", "Nhiều bạn cùng đánh thế, nếu cứ đỡ hụt mãi thì ngại lắm."],
          ["liwen", "你想得太多了！大家打球只是为了锻炼身体。", "Cậu nghĩ nhiều quá! Mọi người đánh chỉ để rèn luyện sức khoẻ thôi."],
          ["jiayue", "我先自己练练吧，下周再跟你们一起打。", "Để tớ tự tập trước đã, tuần sau đánh cùng các cậu."],
          ["liwen", "我在教天中打羽毛球，你可以过来跟我们一起练。", "Tớ đang dạy Thiên Trung đánh cầu lông, cậu qua tập cùng bọn tớ được đấy."],
        ],
        words: [
          { zh: "好多", py: "hǎoduō", pos: "số từ", vi: "rất nhiều, bao nhiêu là", en: "a lot of", hv: "hảo đa", image: img("w-haoduo"), ex: [["教室里有好多人。", "Trong lớp có bao nhiêu là người."]] },
          { zh: "几乎", py: "jīhū", pos: "phó từ", vi: "hầu như, gần như", en: "almost", hv: "cơ hồ", image: img("w-jihu"), ex: [["他几乎每天都来。", "Hầu như ngày nào anh ấy cũng đến."]] },
          { zh: "只是", py: "zhǐshì", pos: "phó từ, liên từ", vi: "chỉ là", en: "just; only", hv: "chỉ thị", image: img("w-zhishi"), ex: [["我只是看看。", "Tôi chỉ xem thôi."]] },
        ],
        grammar: [
          { title: "接得住, 接不住: làm được, làm không được", formula: ["động từ", "得 / 不", "kết quả"], image: img("scene-2"),
            vi: "Chen 得 vào giữa là làm được. Chen 不 vào giữa là làm không được.",
            arrows: [
              { from: "接住", to: "接得住，接不住", why: "Đỡ được, đỡ không được." },
              { from: "看懂", to: "看得懂，看不懂", why: "Đọc hiểu, đọc không hiểu." },
              { from: "我不听见你说话。", to: "我听不见你说话。", why: "不 đứng ở giữa, trước 见.", fix: true },
            ],
            ex: [["这本书你看得懂看不懂？", "Quyển sách này bạn đọc có hiểu không?"]],
            build: [["如果", "nếu"], ["总是", "cứ mãi"], ["接不住", "đỡ không được"], ["球，", "bóng"], ["就太不好意思了。", "thì ngại quá"]], buildVi: "Nếu cứ đỡ hụt bóng mãi thì ngại quá.",
          },
        ],
        chain: { frame: "今天的___，你做得完吗？", vi: "Làm hết được không?", title: "… hôm nay bạn làm hết được không?", items: [["作业", "Bài tập hôm nay bạn làm hết được không?"], ["工作", "Công việc hôm nay bạn làm hết được không?"], ["练习", "Bài luyện tập hôm nay bạn làm hết được không?"]] },
        strokes: ["住", "几"],
      },
      {
        id: "3", time: "课文 3", zh: "越看越着急", tone: "yuè kàn yuè zháo jí", title: "Xem bóng đá", say: "今天的足球比赛我越看越着急。", map: "越看越着急", app: "Trước tivi",
        place: "Ở nhà Lý Văn, Lý Văn, Bạch Gia Nguyệt và Trần Thiên Trung cùng xem tivi.", image: img("scene-3"), book: "Sách trang 80 và 81",
        dialogue: [
          ["tian", "足球比赛已经开始了，快过来看吧！", "Trận bóng đá bắt đầu rồi, mau lại xem đi!"],
          ["liwen", "你们先看，冰箱里有啤酒和饮料，我去拿一下。", "Các cậu xem trước đi, tủ lạnh có bia và nước ngọt, tớ đi lấy."],
          ["jiayue", "今天怎么回事？总是踢不进去！", "Hôm nay sao thế nhỉ? Đá mãi không vào!"],
          ["tian", "几个老球员生病了，新球员第一次参加这么重要的比赛，太紧张了。", "Mấy cầu thủ cũ bị ốm, cầu thủ mới lần đầu đá trận quan trọng thế này, căng thẳng quá."],
          ["liwen", "是啊，主要的球员没参加比赛，所以大家也都受到影响了。", "Ừ, cầu thủ chủ chốt không đá, nên mọi người đều bị ảnh hưởng."],
          ["jiayue", "越看越着急。我不看了，你们告诉我得分吧。", "Càng xem càng sốt ruột. Tớ không xem nữa, các cậu báo tỉ số cho tớ nhé."],
        ],
        words: [
          { zh: "啤酒", py: "píjiǔ", pos: "danh từ", vi: "bia", en: "beer", hv: "ti tửu", image: img("w-pijiu"), ex: [["他不喝啤酒。", "Anh ấy không uống bia."]] },
          { zh: "回", py: "huí", pos: "lượng từ", vi: "việc, chuyện; lần", en: "for happenings", hv: "hồi", image: img("w-hui"), ex: [["这是怎么回事？", "Chuyện này là thế nào?"]] },
          { zh: "紧张", py: "jǐnzhāng", pos: "tính từ", vi: "căng thẳng, hồi hộp", en: "nervous", hv: "khẩn trương", image: img("w-jinzhang"), ex: [["考试以前我很紧张。", "Trước khi thi tôi rất hồi hộp."]] },
          { zh: "主要", py: "zhǔyào", pos: "tính từ", vi: "chính, chủ yếu", en: "main", hv: "chủ yếu", image: img("w-zhuyao"), ex: [["这是主要的问题。", "Đây là vấn đề chính."]] },
          { zh: "受到", py: "shòudào", pos: "động từ", vi: "bị, nhận được", en: "be subjected to", hv: "thụ đáo", image: img("w-shoudao"), ex: [["他受到了老师的关心。", "Cậu ấy được thầy quan tâm."]] },
          { zh: "影响", py: "yǐngxiǎng", pos: "danh từ, động từ", vi: "ảnh hưởng", en: "effect; affect", hv: "ảnh hưởng", image: img("w-yingxiang"), ex: [["别影响他学习。", "Đừng làm ảnh hưởng nó học."]] },
          { zh: "得分", py: "défēn", pos: "động từ, danh từ", vi: "ghi điểm; điểm số", en: "score", hv: "đắc phân", image: img("w-defen"), ex: [["我们得分了！", "Chúng ta ghi điểm rồi!"]] },
        ],
        grammar: [
          { title: "越 A 越 B: càng A càng B", formula: ["越 + A", "越 + B"], image: img("w-yingxiang"),
            vi: "A tăng thì B tăng theo. Hai vế có thể cùng một người hoặc hai người.",
            arrows: [
              { from: "我看比赛，我着急。", to: "比赛我越看越着急。", why: "Càng xem càng sốt ruột." },
              { from: "妈妈说，他不高兴。", to: "妈妈越说，他越不高兴。", why: "Hai người khác nhau." },
              { from: "我想认识中国朋友，越很多越好。", to: "我想认识中国朋友，越多越好。", why: "Sau 越 không dùng 很.", fix: true },
            ],
            ex: [["这个电影越看越有意思。", "Phim này càng xem càng hay."]],
            build: [["今天的", "hôm nay"], ["足球比赛", "trận bóng đá"], ["我", "tôi"], ["越看", "càng xem"], ["越着急。", "càng sốt ruột"]], buildVi: "Trận bóng hôm nay tôi càng xem càng sốt ruột.",
          },
        ],
        strokes: ["紧", "张"],
      },
      {
        id: "4", time: "课文 4", zh: "世界认识了中国", tone: "shì jiè rèn shi le Zhōng guó", title: "Kể về Olympic", say: "他让世界认识了中国。", map: "世界认识了中国", app: "Bài nói",
        place: "Ở nhà, Lý Văn chuẩn bị bài nói.", image: img("scene-4"), book: "Sách trang 81 đến 85", letter: "bài nói của Lý Văn",
        dialogue: [
          ["liwen", "我喜欢看体育比赛，最爱看的就是奥运会。奥运会是世界上影响最大的体育比赛。", "Tôi thích xem thi đấu thể thao, thích nhất chính là Thế vận hội. Thế vận hội là cuộc thi thể thao có ảnh hưởng lớn nhất thế giới."],
          ["liwen", "从1896年到2024年，每次奥运会都有非常多的运动员参加。", "Từ năm 1896 đến năm 2024, lần Thế vận hội nào cũng có rất nhiều vận động viên tham gia."],
          ["liwen", "第一位参加奥运会的中国运动员是刘长春，他1932年参加了100米和200米短跑比赛。", "Vận động viên Trung Quốc đầu tiên dự Thế vận hội là Lưu Trường Xuân, năm 1932 ông thi chạy ngắn 100 mét và 200 mét."],
          ["liwen", "虽然他没有得到好成绩，但是他让世界认识了中国。", "Tuy ông không đạt thành tích tốt, nhưng ông đã giúp thế giới biết đến Trung Quốc."],
        ],
        words: [
          { zh: "体育", py: "tǐyù", pos: "danh từ", vi: "thể thao, thể dục", en: "sports", hv: "thể dục", image: img("w-tiyu"), ex: [["我喜欢上体育课。", "Tôi thích học giờ thể dục."]] },
          { zh: "世界", py: "shìjiè", pos: "danh từ", vi: "thế giới", en: "world", hv: "thế giới", image: img("w-shijie"), ex: [["世界上有很多有意思的地方。", "Trên thế giới có rất nhiều nơi thú vị."]] },
          { zh: "运动员", py: "yùndòngyuán", pos: "danh từ", vi: "vận động viên", en: "athlete", hv: "vận động viên", image: img("w-yundongyuan"), ex: [["他想做运动员。", "Cậu ấy muốn làm vận động viên."]] },
          { zh: "得到", py: "dédào", pos: "động từ", vi: "đạt được, nhận được", en: "get", hv: "đắc đáo", image: img("w-dedao"), ex: [["她得到了第一名。", "Bạn ấy được hạng nhất."]] },
          { zh: "成绩", py: "chéngjì", pos: "danh từ", vi: "thành tích, kết quả", en: "result; achievement", hv: "thành tích", image: img("w-chengji"), ex: [["这次考试他成绩很好。", "Lần thi này cậu ấy kết quả rất tốt."]] },
          { zh: "奥运会", py: "Àoyùnhuì", pos: "tên riêng", vi: "Thế vận hội Olympic", en: "Olympic Games", hv: "Áo vận hội", image: img("w-aoyunhui"), ex: [["2008年奥运会在北京。", "Thế vận hội 2008 ở Bắc Kinh."]] },
        ],
        grammar: [
        ],
        fill: [
          ["我的腿不舒服，所以没___这次网球比赛。", "参加", "Chân tôi khó chịu nên không tham gia giải quần vợt lần này."],
          ["运动员们为了得到好___，每天要练十多个小时。", "成绩", "Để đạt thành tích tốt, các vận động viên mỗi ngày phải tập hơn mười tiếng."],
          ["受到天气的___，今天的比赛要晚两个小时开始。", "影响", "Do ảnh hưởng của thời tiết, trận đấu hôm nay bắt đầu muộn hai tiếng."],
          ["打羽毛球___我的兴趣，我不是运动员。", "只是", "Đánh cầu lông chỉ là sở thích của tôi, tôi không phải vận động viên."],
          ["她___每天都游，现在游得特别快。", "几乎", "Hầu như ngày nào bạn ấy cũng bơi, giờ bơi rất nhanh."],
        ],
        look: [
          { image: img("look-1"), zh: "___参加比赛，我们下课后都去球场练习。", a: "为了", vi: "Để tham gia thi đấu, tan học chúng tôi đều ra sân tập." },
          { image: img("look-2"), zh: "打不好没关系，你的身体___练越好。", a: "越", vi: "Đánh không hay cũng không sao, người bạn càng tập càng khoẻ." },
          { image: img("look-3"), zh: "大家都很___，一个球也没踢进去。", a: "紧张", vi: "Mọi người đều hồi hộp, chưa quả nào vào." },
          { image: img("look-4"), zh: "字太小了，奶奶看不___。", a: "见", vi: "Chữ nhỏ quá, bà nhìn không thấy." },
        ],
        pairTitle: "Bạn thích môn thể thao nào?",
        pair: [["你喜欢什么运动？", "Bạn thích môn thể thao nào?"], ["我喜欢打网球，越打越喜欢。", "Mình thích quần vợt, càng chơi càng thích."], ["我也想学，可是总是接不住球。", "Mình cũng muốn học, nhưng cứ đỡ hụt bóng."], ["打不好没关系，咱们一起练！", "Chơi không giỏi cũng không sao, mình cùng tập!"]],
        strokes: ["成", "界"],
      },
    ],

    walk: {
      intro: "Một ngày ở hội thao. Mỗi câu đúng ghi được một điểm.", got: "Ghi thêm một điểm!",
      stops: [
        { time: "Trước thư viện", vi: "Nói để chuẩn bị hội thao nên ngày nào cũng tập.", a: "为了准备运动会，我每天练习。", o: ["我每天练习，为了会运动。","准备为了运动会，我每天练习。"] },
        { time: "Bên sân", vi: "An ủi bạn đánh không hay cũng không sao.", a: "打不好没关系。", o: ["不打好没关系。","打好不没关系。"] },
        { time: "Trên sân", vi: "Nói quả bóng này đỡ không được.", a: "这个球我接不住。", o: ["这个球我不接住。","这个球我接住不。"] },
        { time: "Trước tivi", vi: "Nói càng xem càng sốt ruột.", a: "我越看越着急。", o: ["我越着急看越。","我越看很着急。"] },
        { time: "Trận đấu", vi: "Báo tin đội mình ghi điểm.", a: "我们得分了！", o: ["我们分得了！","我们分开了！"] },
        { time: "Lễ trao giải", vi: "Nói bạn ấy đạt thành tích tốt.", a: "她得到了好成绩。", o: ["她成绩得到了好。","她受到了成绩好。"] },
      ],
      all: "Đủ sáu điểm. Đội mình thắng rồi!", some: "Mới được {n} điểm. Đi lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Nói làm việc này để làm gì.", "为了身体好，我每天跑步。"],
      ["Nói làm được hay không được.", "这个球我接不住。"],
      ["An ủi bạn.", "打不好没关系。"],
      ["Nói càng … càng ….", "比赛我越看越着急。"],
      ["Giới thiệu một cuộc thi thể thao.", "奥运会是影响最大的体育比赛。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Để về nhà sớm, tôi đi máy bay.", a: "为了早点儿到家，我坐飞机。", o: ["我为了坐飞机，早点儿到家。","早点儿到家为了，我坐飞机。"] },
      { id: "q2", l: 1, mode: "listen", say: "我想参加网球比赛，最近一直在练习。", q: "Nghe. Bạn ấy muốn thi môn gì?", a: "quần vợt", o: ["cầu lông","bóng đá"] },
      { id: "q3", l: 1, mode: "order", q: "Ngày nào họ cũng tập bóng để chuẩn bị hội thao.", a: ["为了","准备运动会，","他们","每天练球。"] },
      { id: "q4", l: 1, mode: "mc", q: "我们班有十个男生，他们都喜欢去___打球。", a: "球场", o: ["啤酒","成绩"] },
      { id: "q5", l: 1, mode: "tone", say: "比赛", q: "Nghe và chọn pinyin đúng.", a: "bǐsài", o: ["bìsài","bǐsāi"] },
      { id: "q6", l: 1, mode: "tf", q: "李文昨天忘了还校园卡。", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "你想不想___这个比赛？", a: "参加", o: ["受到","得分"] },
      { id: "q8", l: 2, mode: "mc", q: "Quả bóng này tôi đỡ không được.", a: "这个球我接不住。", o: ["这个球我不接住。","这个球我接得住。"] },
      { id: "q9", l: 2, mode: "listen", say: "我先自己练练吧，下周再跟你们一起打。", q: "Nghe. Khi nào bạn ấy đánh cùng?", a: "tuần sau", o: ["hôm nay","ngày mai"] },
      { id: "q10", l: 2, mode: "order", q: "Quyển sách này bạn đọc có hiểu không?", a: ["这本书","你","看得懂","看不懂？"] },
      { id: "q11", l: 2, mode: "mc", q: "你说什么？我听___见。", a: "不", o: ["没","别"] },
      { id: "q12", l: 2, mode: "tone", say: "几乎", q: "Nghe và chọn pinyin đúng.", a: "jīhū", o: ["jǐhū","jīhù"] },
      { id: "q13", l: 2, mode: "tf", q: "他们打羽毛球是为了参加比赛。", a: "Sai", why: "大家打球只是为了锻炼身体。" },
      { id: "q14", l: 2, mode: "mc", q: "我___看看，不买。", a: "只是", o: ["几乎","好多"] },
      { id: "q15", l: 3, mode: "mc", q: "Phim này càng xem càng hay.", a: "这个电影越看越有意思。", o: ["这个电影越看很有意思。","这个电影看越越有意思。"] },
      { id: "q16", l: 3, mode: "listen", say: "冰箱里有啤酒和饮料，我去拿一下。", q: "Nghe. Bạn ấy đi đâu lấy đồ?", a: "tủ lạnh", o: ["cửa hàng","nhà bếp của mẹ"] },
      { id: "q17", l: 3, mode: "order", q: "Mẹ càng nói, nó càng không vui.", a: ["妈妈","越说，","他","越不高兴。"] },
      { id: "q18", l: 3, mode: "mc", q: "明天有考试，我有点儿___。", a: "紧张", o: ["主要","合适"] },
      { id: "q19", l: 3, mode: "tone", say: "影响", q: "Nghe và chọn pinyin đúng.", a: "yǐngxiǎng", o: ["yīngxiǎng","yǐngxiàng"] },
      { id: "q20", l: 3, mode: "tf", q: "家月觉得比赛很有意思，一直在看。", a: "Sai", why: "她说：越看越着急，我不看了。" },
      { id: "q21", l: 3, mode: "mc", q: "我们踢进去一个球，___了！", a: "得分", o: ["影响","紧张"] },
      { id: "q22", l: 4, mode: "mc", q: "Ông ấy giúp thế giới biết đến Trung Quốc.", a: "他让世界认识了中国。", o: ["他世界让认识了中国。","他让中国世界认识了。"] },
      { id: "q23", l: 4, mode: "listen", say: "我喜欢看体育比赛，最爱看的就是奥运会。", q: "Nghe. Bạn ấy thích xem nhất cái gì?", a: "Thế vận hội", o: ["bóng rổ","hội thao của trường"] },
      { id: "q24", l: 4, mode: "order", q: "Bạn ấy đạt thành tích rất tốt.", a: ["她","得到了","很好的","成绩。"] },
      { id: "q25", l: 4, mode: "mc", q: "他跑得特别快，是一位___。", a: "运动员", o: ["医生","服务员"] },
      { id: "q26", l: 4, mode: "tone", say: "世界", q: "Nghe và chọn pinyin đúng.", a: "shìjiè", o: ["shíjiè","shìjiē"] },
      { id: "q27", l: 4, mode: "tf", q: "刘长春1932年参加了奥运会。", a: "Đúng" },
      { id: "q28", l: 4, mode: "mc", q: "今天有___课，别忘了穿运动鞋。", a: "体育", o: ["世界","成绩"] },
    ],

    /* the ball at the net: verb, result, sentence before and after, Vietnamese yes / no */
    shots: [["接", "住", "这个球我", "Quả này tôi đỡ được.", "Quả này tôi đỡ không được."], ["踢", "进去", "这个球他", "Quả này cậu ấy đá vào được.", "Quả này cậu ấy đá không vào."], ["打", "好", "羽毛球我", "Cầu lông tôi đánh hay được.", "Cầu lông tôi đánh không hay."], ["看", "懂", "这本书我", "Quyển sách này tôi đọc hiểu.", "Quyển sách này tôi đọc không hiểu."], ["听", "见", "你说话我", "Bạn nói tôi nghe thấy.", "Bạn nói tôi nghe không thấy."], ["做", "完", "作业我", "Bài tập tôi làm hết được.", "Bài tập tôi làm không hết."]],
  };
  const U = window.PCA_UNIT;
  U.shot = (i, ok) => { const s = U.shots[i]; return [`${s[2]}${s[0]}${ok ? "得" : "不"}${s[1]}。`, s[ok ? 3 : 4]]; };
  U.extraSay = [...U.shots.flatMap((_, i) => [U.shot(i, 1)[0], U.shot(i, 0)[0]]), "一起练球吧！", "打不好没关系！", "越看越着急！", "我最爱看奥运会！", "我们得分了！", "过得去吗？", "越练越好。", "越走越累。", "越吃越胖。", "雨越下越大。"];
  /* the court from the side: 1200 x 420, net at x 600. classes move the ball */
  U.court = () => `<svg class="ct" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 0h1200v300H0z" fill="#d56a3f"/><path d="M0 300h1200v120H0z" fill="#a83f1c"/><path d="M0 300h1200v10H0zM0 372h1200v7H0z" fill="#fff"/><path d="M150 300l-70 79h12l72-79zM1050 300l70 79h-12l-72-79z" fill="#fff"/><g stroke="#fff" stroke-width="2.500" opacity=".75">${Array.from({ length: 5 }, (_, i) => `<path d="M${580 + i * 10} 150v170"/>`).join("")}${Array.from({ length: 17 }, (_, i) => `<path d="M578 ${152 + i * 10}h44"/>`).join("")}</g><path d="M574 138h52v16h-52z" fill="#fff"/><path d="M596 130h8v200h-8z" fill="#33170f"/></svg><i class="ball"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="28" fill="#d8ee3f"/><path d="M8 14q18 16 0 34M52 14q-18 16 0 34" fill="none" stroke="#fff" stroke-width="4"/></svg></i>`;
})();
