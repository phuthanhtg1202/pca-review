/* HSK 3 Lesson 8, 今天我出院了. All content of the review page and the presentation. Source: 新HSK教程 3, pages 67–75. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk3-lesson8-pill-box", course: "HSK 3", lesson: "Bài 8",
      title: "今天我出院了", titlePy: "jīn tiān wǒ chū yuàn le", titleVi: "Hôm nay tôi ra viện rồi",
      hero: "好好休息！", line: "Hộp thuốc của Thiên Trung. Chọn một loại thuốc, chạm vào nắp để bỏ vào, rồi nghe xem uống lúc nào.",
      about: "不能再胖下去了, 游完泳以后, 已经两年了, 睡前/饭后. Trang là hộp thuốc năm nắp: bỏ thuốc vào đúng lúc trước hay sau bữa ăn. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#d9ebe2", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a pill box with five coloured lids, on a hospital bedside table", navigation: "the lids of the pill box", signature: "drop a medicine under a lid; the page says when to take it, before or after what", fonts: ["K2D","LXGW WenKai GB","Andika"], palette: ["#d9ebe2","#143642","#b3402a","#f6b73c","#7b6fc4"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "注": "zhù", "担": "dān", "突": "tū", "谢谢": "xiè xie", "课文": "kè wén", "心": "xīn", "你们": "nǐ men", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "我": "wǒ", "放": "fàng", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "气": "qì", "再": "zài", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "不是": "bú shì", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "孩子": "hái zi", "一个": "yí gè", "两个": "liǎng gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "书": "shū", "三": "sān", "五": "wǔ", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "会": "huì", "新": "xīn", "真": "zhēn", "去": "qù", "哪儿": "nǎ r", "怎么": "zěn me", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "机": "jī", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "店": "diàn", "电": "diàn", "影": "yǐng", "学校": "xué xiào", "书店": "shū diàn", "前": "qián", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "那": "nà", "玩": "wán", "售货员": "shòu huò yuán", "水果": "shuǐ guǒ", "少": "shǎo", "斤": "jīn", "怎么样": "zěn me yàng", "毛": "máo", "好吃": "hǎo chī", "电影": "diàn yǐng", "这个": "zhè ge", "水": "shuǐ", "果": "guǒ", "中": "zhōng", "我们": "wǒ men", "他": "tā", "还": "hái", "忙": "máng", "星期": "xīng qī", "不会": "bú huì", "做": "zuò", "饭": "fàn", "他们": "tā men", "里": "li", "后": "hòu", "午饭": "wǔ fàn", "上": "shàng", "吃饭": "chī fàn", "医生": "yī shēng", "读": "dú", "时候": "shí hou", "什么时候": "shén me shí hou", "知道": "zhī dào", "车": "chē", "医": "yī", "起床": "qǐ chuáng", "睡觉": "shuì jiào", "睡": "shuì", "昨天": "zuó tiān", "问": "wèn", "说": "shuō", "要": "yào", "学生们": "xué shēng men", "觉": "jiào", "床": "chuáng", "知": "zhī", "高": "gāo", "休息": "xiū xi", "班": "bān", "半": "bàn", "医院": "yī yuàn", "下": "xià", "院": "yuàn", "天气": "tiān qì", "下雨": "xià yǔ", "雨": "yǔ", "了": "le", "有点儿": "yǒu diǎn r", "冷": "lěng", "来": "lái", "生病": "shēng bìng", "病": "bìng", "一点儿": "yì diǎn r", "药": "yào", "回": "huí", "回家": "huí jiā", "喝": "hē", "热": "rè", "两天": "liǎng tiān", "高兴": "gāo xìng", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "打": "dǎ", "月": "yuè", "晚饭": "wǎn fàn", "看电影": "kàn diàn yǐng", "问题": "wèn tí", "没问题": "méi wèn tí", "服务员": "fú wù yuán", "给": "gěi", "早饭": "zǎo fàn", "茶": "chá", "太多了": "tài duō le", "天中": "Tiān zhōng", "陈": "Chén", "中国": "Zhōng guó", "国": "guó", "明天": "míng tiān", "年": "nián", "都": "dōu", "话": "huà", "听": "tīng", "早": "zǎo", "晚": "wǎn", "太晚了": "tài wǎn le", "下班": "xià bān", "下午": "xià wǔ", "很多": "hěn duō", "同学们": "tóng xué men", "今年": "jīn nián", "飞机": "fēi jī", "小时": "xiǎo shí", "时间": "shí jiān", "接": "jiē", "住": "zhù", "晚上": "wǎn shang", "飞": "fēi", "时": "shí", "点儿": "diǎn r", "没关系": "méi guān xi", "完": "wán", "黄": "Huáng", "口": "kǒu", "星期一": "xīng qī yī", "一起": "yì qǐ", "下课": "xià kè", "只": "zhī", "猫": "māo", "小猫": "xiǎo māo", "医院里": "yī yuàn li", "第": "dì", "第一": "dì yī", "狗": "gǒu", "小狗": "xiǎo gǒu", "游": "yóu", "间": "jiān", "就": "jiù", "让": "ràng", "次": "cì", "旅游": "lǚ yóu", "已经": "yǐ jīng", "有时": "yǒu shí", "过": "guò", "教": "jiào", "但": "dàn", "啊": "a", "走": "zǒu", "起": "qǐ", "样": "yàng", "回来": "huí lái", "洗": "xǐ", "自己": "zì jǐ", "试": "shì", "面": "miàn", "快": "kuài", "刘爷爷": "Liú yé ye", "泳": "yǒng", "球": "qiú", "游泳": "yóu yǒng", "但是": "dàn shì", "路": "lù", "开学": "kāi xué", "门": "mén", "后面": "hòu miàn", "考试": "kǎo shì", "错": "cuò", "题": "tí", "考": "kǎo", "身": "shēn", "别": "bié", "休": "xiū", "息": "xi", "这么": "zhè me", "送": "sòng", "吃完": "chī wán", "色": "sè", "爷爷": "yé ye", "服": "fú", "步": "bù", "跑": "pǎo", "运动": "yùn dòng", "跑步": "pǎo bù", "几个": "jǐ gè", "近": "jìn", "头": "tóu", "疼": "téng", "头疼": "tóu téng", "动": "dòng", "身体": "shēn tǐ", "最": "zuì", "舒服": "shū fu", "好多了": "hǎo duō le", "回去": "huí qù", "白色": "bái sè", "儿": "ér", "出": "chū", "每": "měi", "每天": "měi tiān", "红": "hóng", "记": "jì", "多了": "duō le", "累": "lèi", "因为": "yīn wèi", "希望": "xī wàng", "可能": "kě néng", "告诉": "gào su", "一个小时": "yí gè xiǎo shí", "小李": "Xiǎo Lǐ", "孩": "hái", "黑": "hēi", "上去": "shàng qù", "起来": "qǐ lái", "来玩": "lái wán", "像": "xiàng", "长": "cháng", "出门": "chū mén", "好像": "hǎo xiàng", "的时候": "de shí hou", "红色": "hóng sè", "奶奶": "nǎi nai", "太多": "tài duō", "祝": "zhù", "发": "fā", "这只": "zhè zhī", "真好": "zhēn hǎo", "多长时间": "duō cháng shí jiān", "子": "zi", "很长": "hěn cháng", "下个星期": "xià gè xīng qī", "重要": "zhòng yào", "方": "fāng", "咱们": "zán men", "关": "guān", "才": "cái", "需要": "xū yào", "自": "zì", "特别": "tè bié", "除了": "chú le", "先": "xiān", "平": "píng", "锻炼": "duàn liàn", "水平": "shuǐ píng", "安": "ān", "路口": "lù kǒu", "如果": "rú guǒ", "以前": "yǐ qián", "检查": "jiǎn chá", "而": "ér", "游戏": "yóu xì", "作业": "zuò yè", "很好": "hěn hǎo", "什": "shén", "么": "me", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "我的": "wǒ de", "你的": "nǐ de", "你看": "nǐ kàn", "校": "xiào", "夏天": "xià tiān", "辆": "liàng", "黄色": "huáng sè", "结婚": "jié hūn", "而且": "ér qiě", "兴": "xìng", "星": "xīng", "朵": "duo", "耳": "ěr",
      "得": "děi", "澡": "zǎo", "后面的": "hòu mian de", "长时间": "cháng shí jiān", "只下了": "zhǐ xià le", "早睡早起": "zǎo shuì zǎo qǐ", "打完球": "dǎ wán qiú", "觉得": "jué de", "打得": "dǎ de", "跑得": "pǎo de", "玩得": "wán de", "记得": "jì de", "还得": "hái děi", "你得": "nǐ děi", "种": "zhǒng", "一种": "yì zhǒng", "几种": "jǐ zhǒng", "这种": "zhè zhǒng", "其他几种": "qí tā jǐ zhǒng", "看见": "kàn jiàn", "跑一个小时步": "pǎo yí gè xiǎo shí bù", "不错": "bú cuò", "十多斤": "shí duō jīn", "不能": "bù néng", "下去": "xià qu", "不健康": "bú jiàn kāng", "不怎么样": "bù zěn me yàng", "教你": "jiāo nǐ", "我教": "wǒ jiāo", "看上去": "kàn shàng qu", "不舒服": "bù shū fu", "游完泳": "yóu wán yǒng", "一直": "yì zhí", "是不是": "shì bu shì", "发低烧": "fā dī shāo", "一下": "yí xià", "睡一觉": "shuì yí jiào", "休息休息": "xiū xi xiū xi", "一定": "yí dìng", "几个星期": "jǐ gè xīng qī", "看起来": "kàn qi lai", "一点儿也不": "yì diǎn r yě bù", "很少": "hěn shǎo", "上次": "shàng cì", "过去": "guò qu", "两年": "liǎng nián", "有时候": "yǒu shí hou", "做完": "zuò wán", "才能": "cái néng", "的话": "de huà", "好好": "hǎo hǎo", "有人": "yǒu rén", "开了": "kāi le", "睡前": "shuì qián", "一次": "yí cì", "三次": "sān cì", "饭后": "fàn hòu", "饭前": "fàn qián", "早饭后": "zǎo fàn hòu", "早饭前": "zǎo fàn qián", "午饭后": "wǔ fàn hòu", "晚饭后": "wǎn fàn hòu", "出院前": "chū yuàn qián", "心里": "xīn li", "记在": "jì zài", "下了": "xià le", "两次": "liǎng cì", "考完试": "kǎo wán shì", "下班后": "xià bān hòu", "第一个": "dì yī gè", "读下去": "dú xià qu", "三个多星期": "sān gè duō xīng qī", "两个月": "liǎng gè yuè", "病好了": "bìng hǎo le", "红色的": "hóng sè de", "白色的": "bái sè de", "黄色的": "huáng sè de", "不吃": "bù chī", "放心": "fàng xīn", "洗完": "xǐ wán", "半年": "bàn nián", "不想": "bù xiǎng", "不来": "bù lái", "住下去": "zhù xià qu", "说下去": "shuō xià qu", "最近": "zuì jìn", "常": "cháng", "体育馆": "tǐ yù guǎn", "习惯": "xí guàn", "胖": "pàng", "健康": "jiàn kāng", "以后": "yǐ hòu", "羽毛球": "yǔ máo qiú", "耳朵": "ěr duo", "感冒": "gǎn mào", "发烧": "fā shāo", "低": "dī", "关心": "guān xīn", "注意": "zhù yì", "突然": "tū rán", "住院": "zhù yuàn", "担心": "dān xīn", "腿": "tuǐ", "病人": "bìng rén", "差不多": "chà bu duō", "开心": "kāi xīn", "出院": "chū yuàn", "开": "kāi", "方法": "fāng fǎ", "其他": "qí tā",
    },

    cast: {
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
      tian: { zh: "陈天中", vi: "Trần Thiên Trung", image: "../_cast/assets/img/face-tian.webp", voice: "zh-CN-YunjianNeural" },
      anni: { zh: "安妮", vi: "Annie", image: "../_cast/assets/img/face-anni.webp", voice: "zh-CN-XiaoxiaoNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "不能再胖下去了", tone: "bù néng zài pàng xià qu le", title: "Ở phòng thể thao", say: "我今年胖了十多斤，不能再胖下去了。", map: "不能再胖下去了", app: "Tập thể thao",
        place: "Ở nhà thể thao của trường, Lý Văn gặp Trần Thiên Trung.", image: img("scene-1"), book: "Sách trang 68 và 69",
        dialogue: [
          ["liwen", "天中，最近常看见你来体育馆。", "Thiên Trung, dạo này hay thấy cậu đến nhà thể thao."],
          ["tian", "我每天下午都来跑一个小时步。", "Chiều nào tớ cũng đến chạy một tiếng."],
          ["liwen", "你的运动习惯真不错。", "Thói quen vận động của cậu hay thật."],
          ["tian", "因为我今年胖了十多斤，不能再胖下去了，有点儿不健康。", "Vì năm nay tớ béo lên hơn năm cân, không thể béo tiếp được nữa, hơi không khoẻ."],
          ["liwen", "我下课以后常去打羽毛球，你也来玩吧。", "Tan học tớ hay đi đánh cầu lông, cậu cũng đến chơi đi."],
          ["tian", "我知道，但是你们的水平太高了，我打得不怎么样。", "Tớ biết, nhưng các cậu giỏi quá, tớ đánh chẳng ra gì."],
          ["liwen", "没关系，我可以教你。", "Không sao, tớ dạy cho."],
        ],
        words: [
          { zh: "最近", py: "zuìjìn", pos: "danh từ", vi: "dạo này, gần đây", en: "lately", hv: "tối cận", image: img("w-zuijin"), ex: [["你最近忙吗？", "Dạo này bạn có bận không?"]] },
          { zh: "常", py: "cháng", pos: "phó từ", vi: "hay, thường", en: "often", hv: "thường", image: img("w-chang"), ex: [["我常去那家书店。", "Tôi hay đến hiệu sách đó."]] },
          { zh: "体育馆", py: "tǐyùguǎn", pos: "danh từ", vi: "nhà thể thao", en: "gymnasium", hv: "thể dục quán", image: img("w-tiyuguan"), ex: [["体育馆在学校后面。", "Nhà thể thao ở phía sau trường."]] },
          { zh: "习惯", py: "xíguàn", pos: "danh từ, động từ", vi: "thói quen; quen", en: "habit; be used to", hv: "tập quán", image: img("w-xiguan"), ex: [["早睡早起是好习惯。", "Ngủ sớm dậy sớm là thói quen tốt."]] },
          { zh: "胖", py: "pàng", pos: "tính từ", vi: "béo, mập", en: "fat", image: img("w-pang"), ex: [["这只小猫真胖！", "Con mèo con này mập thật!"]] },
          { zh: "健康", py: "jiànkāng", pos: "tính từ", vi: "khoẻ mạnh", en: "healthy", hv: "kiện khang", image: img("w-jiankang"), ex: [["祝您身体健康！", "Chúc ông mạnh khoẻ!"]] },
          { zh: "以后", py: "yǐhòu", pos: "danh từ", vi: "sau khi, sau này", en: "after", hv: "dĩ hậu", image: img("w-yihou"), ex: [["下课以后我们去吃饭。", "Tan học xong mình đi ăn."]] },
          { zh: "羽毛球", py: "yǔmáoqiú", pos: "danh từ", vi: "cầu lông", en: "badminton", hv: "vũ mao cầu", image: img("w-yumaoqiu"), ex: [["你会打羽毛球吗？", "Bạn biết đánh cầu lông không?"]] },
        ],
        grammar: [
          { title: "… 下去: tiếp tục như thế nữa", formula: ["động từ / tính từ", "下去"], image: img("scene-1"),
            vi: "Việc đang xảy ra và còn kéo dài tiếp. Muốn dừng thì nói 不能再……下去了.",
            arrows: [
              { from: "我胖了十多斤，不能再胖了。", to: "我不能再胖下去了。", why: "Không để béo tiếp nữa." },
              { from: "她读完了第一个问题，后面的你读。", to: "后面的你读下去。", why: "Đọc tiếp đi." },
              { from: "天气不能再下去热了。", to: "天气不能再热下去了。", why: "下去 đứng sau tính từ.", fix: true },
            ],
            ex: [["如果再热下去，就不能出门了。", "Nếu còn nóng nữa thì không ra khỏi nhà được."]],
            build: [["我", "tôi"], ["不能再", "không thể … nữa"], ["胖", "béo"], ["下去", "tiếp"], ["了。", "(rồi)"]], buildVi: "Tôi không thể béo tiếp được nữa.",
          },
        ],
        strokes: ["常", "习"],
      },
      {
        id: "2", time: "课文 2", zh: "游完泳以后", tone: "yóu wán yǒng yǐ hòu", title: "Đau tai", say: "昨天游完泳以后，耳朵一直有点儿疼。", map: "游完泳以后", app: "Bị cảm",
        place: "Trong lớp, Annie hỏi thăm Trần Thiên Trung.", image: img("scene-2"), book: "Sách trang 69 đến 71",
        dialogue: [
          ["anni", "你怎么了？看上去有点儿不舒服。", "Cậu sao thế? Trông có vẻ không khoẻ."],
          ["tian", "昨天游完泳以后，耳朵一直有点儿疼。", "Hôm qua bơi xong, tai cứ hơi đau suốt."],
          ["anni", "是不是感冒了？发烧吗？", "Có phải bị cảm không? Có sốt không?"],
          ["tian", "好像发低烧了。", "Hình như sốt nhẹ rồi."],
          ["anni", "我送你去医院，让医生检查一下吧。", "Tớ đưa cậu đến bệnh viện, để bác sĩ khám xem."],
          ["tian", "我先回去睡一觉，可能休息休息就好了。", "Tớ về ngủ một giấc đã, chắc nghỉ một chút là khỏi."],
          ["anni", "好吧，如果下午还发烧，就一定要去看医生。", "Thôi được, nếu chiều vẫn sốt thì nhất định phải đi khám."],
          ["tian", "谢谢关心，我会注意的。", "Cảm ơn cậu quan tâm, tớ sẽ chú ý."],
        ],
        words: [
          { zh: "耳朵", py: "ěrduo", pos: "danh từ", vi: "tai", en: "ear", hv: "nhĩ đoá", image: img("w-erduo"), ex: [["小狗的耳朵很大。", "Tai con chó con rất to."]] },
          { zh: "感冒", py: "gǎnmào", pos: "động từ, danh từ", vi: "cảm, bị cảm", en: "catch a cold", hv: "cảm mạo", image: img("w-ganmao"), ex: [["天冷了，别感冒了。", "Trời lạnh rồi, đừng để bị cảm."]] },
          { zh: "发烧", py: "fāshāo", pos: "động từ", vi: "sốt", en: "have a fever", hv: "phát thiêu", image: img("w-fashao"), ex: [["孩子昨天晚上发烧了。", "Tối qua con bị sốt."]] },
          { zh: "低", py: "dī", pos: "tính từ", vi: "thấp", en: "low", hv: "đê", image: img("w-di"), ex: [["飞机飞得很低。", "Máy bay bay rất thấp."]] },
          { zh: "关心", py: "guānxīn", pos: "động từ", vi: "quan tâm", en: "be concerned about", hv: "quan tâm", image: img("w-guanxin"), ex: [["老师很关心我们。", "Cô giáo rất quan tâm chúng tôi."]] },
          { zh: "注意", py: "zhùyì", pos: "động từ", vi: "chú ý", en: "pay attention to", hv: "chú ý", image: img("w-zhuyi"), ex: [["过路口的时候要注意车。", "Qua ngã tư phải chú ý xe."]] },
        ],
        grammar: [
          { title: "Động từ hai mảnh: chen 完 vào giữa", formula: ["游 / 考 / 洗", "完 / 了两次", "泳 / 试 / 澡"], image: img("scene-2"),
            vi: "游泳, 考试, 下雨, 跑步 tách ra được. Phần thêm vào đứng ở giữa.",
            arrows: [
              { from: "昨天游泳，游完了", to: "昨天游完泳", why: "完 vào giữa 游 và 泳." },
              { from: "今年下雨，两次", to: "今年下了两次雨", why: "Số lần cũng vào giữa." },
              { from: "我跑步一个小时。", to: "我跑一个小时步。", why: "Thời gian cũng vào giữa.", fix: true },
            ],
            ex: [["考完试以后，咱们去旅游吧。", "Thi xong mình đi du lịch đi."]],
            build: [["昨天", "hôm qua"], ["游完泳", "bơi xong"], ["以后，", "sau khi"], ["耳朵", "tai"], ["有点儿疼。", "hơi đau"]], buildVi: "Hôm qua bơi xong, tai hơi đau.",
          },
        ],
        chain: { frame: "___以后，我们去吃饭。", vi: "Xong việc gì?", title: "… xong thì mình đi ăn", items: [["下课", "Tan học xong mình đi ăn."], ["考完试", "Thi xong mình đi ăn."], ["游完泳", "Bơi xong mình đi ăn."], ["打完球", "Đánh bóng xong mình đi ăn."]] },
        strokes: ["关", "注"],
      },
      {
        id: "3", time: "课文 3", zh: "已经两年了", tone: "yǐ jīng liǎng nián le", title: "Nằm viện", say: "我上次来医院已经过去差不多两年了。", map: "已经两年了", app: "Trong phòng bệnh",
        place: "Ở phòng bệnh, Annie đến thăm Trần Thiên Trung.", image: img("scene-3"), book: "Sách trang 71 và 72",
        dialogue: [
          ["anni", "你怎么突然住院了？大家都很担心你。", "Sao cậu đột nhiên nằm viện thế? Mọi người đều lo cho cậu."],
          ["tian", "我的腿疼了几个星期了，医生说需要住院做检查。", "Chân tớ đau mấy tuần rồi, bác sĩ bảo phải nằm viện để kiểm tra."],
          ["anni", "你看起来一点儿也不像病人。", "Trông cậu chẳng giống bệnh nhân chút nào."],
          ["tian", "是啊，我很少生病。我上次来医院已经过去差不多两年了。", "Ừ, tớ ít khi ốm. Lần trước vào viện cách đây gần hai năm rồi."],
          ["anni", "你每天跑步，有时候还去游泳，是不是运动太多了？", "Ngày nào cậu cũng chạy bộ, có lúc còn đi bơi, có phải vận động nhiều quá không?"],
          ["tian", "医生也这么说，但是还得做完检查才能知道。", "Bác sĩ cũng nói thế, nhưng còn phải kiểm tra xong mới biết được."],
          ["anni", "别担心！听医生的话，好好休息，你的腿一定能好。", "Đừng lo! Nghe lời bác sĩ, nghỉ cho tốt, chân cậu nhất định sẽ khỏi."],
          ["tian", "谢谢。有人来看我，我就开心多了。", "Cảm ơn. Có người đến thăm là tớ vui hơn nhiều rồi."],
        ],
        words: [
          { zh: "突然", py: "tūrán", pos: "tính từ", vi: "đột nhiên", en: "sudden", hv: "đột nhiên", image: img("w-turan"), ex: [["天突然黑了。", "Trời đột nhiên tối."]] },
          { zh: "住院", py: "zhùyuàn", pos: "động từ", vi: "nằm viện", en: "be in hospital", hv: "trú viện", image: img("w-zhuyuan"), ex: [["爷爷住院三天了。", "Ông nằm viện ba ngày rồi."]] },
          { zh: "担心", py: "dānxīn", pos: "động từ", vi: "lo lắng", en: "worry", hv: "đảm tâm", image: img("w-danxin"), ex: [["别担心，没问题！", "Đừng lo, không sao đâu!"]] },
          { zh: "腿", py: "tuǐ", pos: "danh từ", vi: "chân (đùi và cẳng)", en: "leg", hv: "thoái", image: img("w-tui"), ex: [["她的腿很长。", "Chân bạn ấy rất dài."]] },
          { zh: "病人", py: "bìngrén", pos: "danh từ", vi: "bệnh nhân", en: "patient", hv: "bệnh nhân", image: img("w-bingren"), ex: [["医院里病人很多。", "Trong bệnh viện nhiều bệnh nhân."]] },
          { zh: "差不多", py: "chàbuduō", pos: "phó từ, tính từ", vi: "gần như, xấp xỉ", en: "almost; similar", hv: "sai bất đa", image: img("w-chabuduo"), ex: [["我们两个差不多高。", "Hai chúng tôi cao xấp xỉ nhau."]] },
          { zh: "得", py: "děi", pos: "động từ năng nguyện", vi: "phải, cần phải", en: "need; have to", hv: "đắc", image: img("w-dei"), ex: [["太晚了，我得走了。", "Muộn quá rồi, tôi phải đi đây."]] },
          { zh: "开心", py: "kāixīn", pos: "tính từ", vi: "vui", en: "happy", hv: "khai tâm", image: img("w-kaixin"), ex: [["今天玩得真开心！", "Hôm nay chơi vui thật!"]] },
        ],
        grammar: [
          { title: "Đã bao lâu rồi kể từ lúc đó", formula: ["việc đã xong", "已经", "khoảng thời gian", "了"], image: img("w-chabuduo"),
            vi: "Có những việc làm một cái là xong (đến, về, cưới, khai giảng). Thời gian phía sau kể từ lúc đó đến nay.",
            arrows: [
              { from: "她两个月以前回家了。", to: "她回家两个月了。", why: "Về được hai tháng rồi." },
              { from: "三个多星期以前开学了。", to: "开学已经三个多星期了。", why: "Khai giảng hơn ba tuần rồi." },
              { from: "他们已经两年结婚了。", to: "他们已经结婚两年了。", why: "Thời gian đứng sau động từ.", fix: true },
            ],
            ex: [["我来中国已经半年了。", "Tôi đến Trung Quốc được nửa năm rồi."]],
            build: [["我", "tôi"], ["上次", "lần trước"], ["来医院", "vào viện"], ["已经", "đã"], ["差不多", "gần"], ["两年了。", "hai năm rồi"]], buildVi: "Lần trước tôi vào viện cách đây gần hai năm rồi.",
          },
        ],
        strokes: ["担", "突"],
      },
      {
        id: "4", time: "课文 4", zh: "睡前吃一次", tone: "shuì qián chī yí cì", title: "Ra viện", say: "有一种药需要每天睡前吃一次。", map: "睡前吃一次", app: "Về nhà",
        place: "Ở nhà, Trần Thiên Trung uống thuốc và nghỉ ngơi.", image: img("scene-4"), book: "Sách trang 72 đến 75", letter: "lời kể của Thiên Trung",
        dialogue: [
          ["tian", "今天我出院了。出院前，医生给我开了几种药，而且告诉了我吃药的方法。", "Hôm nay tôi ra viện. Trước khi ra viện, bác sĩ kê cho tôi mấy loại thuốc, còn dặn tôi cách uống."],
          ["tian", "有一种药需要每天睡前吃一次，其他几种每天吃三次，饭后吃。", "Có một loại mỗi ngày uống một lần trước khi ngủ, mấy loại khác mỗi ngày uống ba lần, uống sau bữa ăn."],
          ["tian", "除了吃药，医生还说最重要的是多休息。我都记在心里了，回家以后一定会多注意。", "Ngoài uống thuốc, bác sĩ còn nói quan trọng nhất là nghỉ nhiều. Tôi ghi nhớ cả rồi, về nhà nhất định sẽ chú ý hơn."],
          ["tian", "希望我的腿能快一点儿好。", "Mong chân tôi mau khỏi."],
        ],
        words: [
          { zh: "出院", py: "chūyuàn", pos: "động từ", vi: "ra viện", en: "leave hospital", hv: "xuất viện", image: img("w-chuyuan"), ex: [["奶奶明天可以出院了。", "Mai bà được ra viện rồi."]] },
          { zh: "开", py: "kāi", pos: "động từ", vi: "kê (thuốc)", en: "prescribe", hv: "khai", image: img("w-kai"), ex: [["医生给我开了一点儿药。", "Bác sĩ kê cho tôi ít thuốc."]] },
          { zh: "种", py: "zhǒng", pos: "lượng từ", vi: "loại", en: "kind; type", hv: "chủng", image: img("w-zhong"), ex: [["这种水果很好吃。", "Loại quả này rất ngon."]] },
          { zh: "方法", py: "fāngfǎ", pos: "danh từ", vi: "cách, phương pháp", en: "method", hv: "phương pháp", image: img("w-fangfa"), ex: [["这个方法真好。", "Cách này hay thật."]] },
          { zh: "其他", py: "qítā", pos: "đại từ", vi: "cái khác, người khác", en: "other", hv: "kỳ tha", image: img("w-qita"), ex: [["其他人都去哪儿了？", "Những người khác đi đâu hết rồi?"]] },
          { zh: "心里", py: "xīnli", pos: "danh từ", vi: "trong lòng", en: "mind; heart", hv: "tâm lý", image: img("w-xinli"), ex: [["我心里很高兴。", "Trong lòng tôi rất vui."]] },
        ],
        grammar: [
          { title: "……前 / ……后: trước khi, sau khi", formula: ["lúc / việc", "(以)前 / (以)后", "làm gì"], image: img("scene-4"),
            vi: "Tiếng Việt nói trước khi ngủ. Tiếng Trung nói ngủ trước: 睡前.",
            arrows: [
              { from: "睡觉以前吃这种药。", to: "这种药睡前吃。", why: "Uống trước khi ngủ." },
              { from: "下班了，我们一起去看电影。", to: "我们下班后一起去看电影。", why: "Tan làm xong." },
              { from: "这种药以后吃饭吃。", to: "这种药吃饭以后吃。", why: "以后 đứng sau 吃饭.", fix: true },
            ],
            ex: [["出院前，医生给我开了几种药。", "Trước khi ra viện, bác sĩ kê cho tôi mấy loại thuốc."]],
            build: [["这种药", "thuốc này"], ["每天", "mỗi ngày"], ["睡前", "trước khi ngủ"], ["吃一次。", "uống một lần"]], buildVi: "Thuốc này mỗi ngày uống một lần trước khi ngủ.",
          },
        ],
        fill: [
          ["李医生特别___病人。", "关心", "Bác sĩ Lý đặc biệt quan tâm bệnh nhân."],
          ["医生说你下个星期___回来检查一下。", "得", "Bác sĩ nói tuần sau bạn phải quay lại kiểm tra."],
          ["您一直很健康，有什么好的锻炼___吗？", "方法", "Bác lúc nào cũng khoẻ, có cách tập nào hay không ạ?"],
          ["我下个星期一不来，___时间都在。", "其他", "Thứ hai tuần sau tôi không đến, những lúc khác đều có mặt."],
          ["我昨天晚上___头疼、发烧，吃完药好多了。", "突然", "Tối qua tôi đột nhiên đau đầu, sốt, uống thuốc xong đỡ nhiều rồi."],
        ],
        look: [
          { image: img("look-1"), zh: "别___，你爷爷身体很健康，不会有问题。", a: "担心", vi: "Đừng lo, ông bạn rất khoẻ, không sao đâu." },
          { image: img("look-2"), zh: "他每天起床___都要锻炼一个小时。", a: "以后", vi: "Ngày nào dậy xong ông cũng tập một tiếng." },
          { image: img("look-3"), zh: "医生说你明天可以___，我去接你。", a: "出院", vi: "Bác sĩ nói mai bạn được ra viện, tôi đến đón." },
          { image: img("look-4"), zh: "雨不能再下___了，我想出门。", a: "下去", vi: "Mưa đừng có mưa tiếp nữa, tôi muốn ra ngoài." },
        ],
        pairTitle: "Bạn không khoẻ à?",
        pair: [["你怎么了？哪儿不舒服？", "Bạn sao thế? Khó chịu ở đâu?"], ["我头疼，好像感冒了。", "Mình đau đầu, hình như bị cảm."], ["吃药了吗？得去看医生。", "Uống thuốc chưa? Phải đi khám đấy."], ["吃了。谢谢关心，我会注意的。", "Uống rồi. Cảm ơn bạn quan tâm, mình sẽ chú ý."]],
        strokes: ["药", "院"],
      },
    ],

    walk: {
      intro: "Thiên Trung từ phòng tập đến ngày ra viện. Mỗi câu đúng được một viên thuốc.", got: "Thêm một viên thuốc!",
      stops: [
        { time: "Phòng tập", vi: "Nói không thể béo tiếp nữa.", a: "我不能再胖下去了。", o: ["我不能再下去胖了。","我不能胖再下去了。"] },
        { time: "Bể bơi", vi: "Nói bơi xong thì tai đau.", a: "游完泳以后，耳朵有点儿疼。", o: ["游泳完以后，耳朵有点儿疼。","以后游完泳，耳朵有点儿疼。"] },
        { time: "Lớp học", vi: "Cảm ơn bạn đã hỏi thăm.", a: "谢谢关心，我会注意的。", o: ["谢谢担心，我会突然的。","谢谢注意，我关心的。"] },
        { time: "Phòng bệnh", vi: "Nói vào viện hai ngày rồi.", a: "我住院两天了。", o: ["我两天住院了。","我住两天院以前。"] },
        { time: "Bác sĩ dặn", vi: "Nói thuốc uống trước khi ngủ.", a: "这种药睡前吃。", o: ["这种药前睡吃。","这种药吃前睡。"] },
        { time: "Cổng bệnh viện", vi: "Dặn bạn nghỉ cho tốt.", a: "好好休息，别担心。", o: ["休息好好，别担心。","好好担心，别休息。"] },
      ],
      all: "Đủ sáu viên. Thiên Trung khoẻ rồi!", some: "Mới được {n} viên. Đi lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Nói không thể tiếp tục như thế nữa.", "我不能再胖下去了。"],
      ["Kể chỗ nào không khoẻ.", "我发烧了，耳朵也疼。"],
      ["Nói xong việc này rồi làm việc kia.", "考完试以后，我们去旅游。"],
      ["Nói đã bao lâu rồi.", "我来中国已经半年了。"],
      ["Dặn uống thuốc lúc nào.", "这种药每天睡前吃一次。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Không thể béo tiếp được nữa.", a: "不能再胖下去了。", o: ["不能再下去胖了。","不能胖下再去了。"] },
      { id: "q2", l: 1, mode: "listen", say: "我每天下午都来跑一个小时步。", q: "Nghe. Bạn ấy chạy bao lâu?", a: "một tiếng", o: ["nửa tiếng","hai tiếng"] },
      { id: "q3", l: 1, mode: "order", q: "Tan học xong tôi hay đi đánh cầu lông.", a: ["下课以后","我","常去","打羽毛球。"] },
      { id: "q4", l: 1, mode: "mc", q: "早睡早起是好___。", a: "习惯", o: ["方法","关心"] },
      { id: "q5", l: 1, mode: "tone", say: "健康", q: "Nghe và chọn pinyin đúng.", a: "jiànkāng", o: ["jiānkāng","jiànkǎng"] },
      { id: "q6", l: 1, mode: "tf", q: "天中的羽毛球打得很好。", a: "Sai", why: "他说自己打得不怎么样。" },
      { id: "q7", l: 1, mode: "mc", q: "我们在___打羽毛球。", a: "体育馆", o: ["医院","耳朵"] },
      { id: "q8", l: 2, mode: "mc", q: "Bơi xong tôi hơi mệt.", a: "游完泳以后，我有点儿累。", o: ["游泳完以后，我有点儿累。","以后游完泳，我有点儿累。"] },
      { id: "q9", l: 2, mode: "listen", say: "我先回去睡一觉，可能休息休息就好了。", q: "Nghe. Bạn ấy định làm gì trước?", a: "về ngủ", o: ["đi bệnh viện","đi bơi"] },
      { id: "q10", l: 2, mode: "order", q: "Mùa hè năm nay chỉ mưa hai lần.", a: ["今年夏天","只","下了","两次雨。"] },
      { id: "q11", l: 2, mode: "mc", q: "他头疼，身体很热，可能___了。", a: "发烧", o: ["关心","健康"] },
      { id: "q12", l: 2, mode: "tone", say: "感冒", q: "Nghe và chọn pinyin đúng.", a: "gǎnmào", o: ["gānmào","gǎnmáo"] },
      { id: "q13", l: 2, mode: "tf", q: "天中昨天去游泳了。", a: "Đúng" },
      { id: "q14", l: 2, mode: "mc", q: "过路口的时候要___车。", a: "注意", o: ["感冒","习惯"] },
      { id: "q15", l: 3, mode: "mc", q: "Tôi đến Trung Quốc được nửa năm rồi.", a: "我来中国已经半年了。", o: ["我已经半年来中国了。","我来已经中国半年了。"] },
      { id: "q16", l: 3, mode: "listen", say: "我的腿疼了几个星期了，医生说需要住院做检查。", q: "Nghe. Bạn ấy đau ở đâu?", a: "chân", o: ["tai","đầu"] },
      { id: "q17", l: 3, mode: "order", q: "Khai giảng đã hơn ba tuần rồi.", a: ["开学","已经","三个多星期","了。"] },
      { id: "q18", l: 3, mode: "mc", q: "太晚了，我___回家了。", a: "得", o: ["种","低"] },
      { id: "q19", l: 3, mode: "tone", say: "突然", q: "Nghe và chọn pinyin đúng.", a: "tūrán", o: ["túrán","tūrǎn"] },
      { id: "q20", l: 3, mode: "tf", q: "天中常常生病。", a: "Sai", why: "他说：我很少生病。" },
      { id: "q21", l: 3, mode: "mc", q: "有人来看我，我很___。", a: "开心", o: ["担心","发烧"] },
      { id: "q22", l: 4, mode: "mc", q: "Thuốc này uống trước khi ngủ.", a: "这种药睡前吃。", o: ["这种药前睡吃。","这种药吃睡前。"] },
      { id: "q23", l: 4, mode: "listen", say: "其他几种每天吃三次，饭后吃。", q: "Nghe. Uống lúc nào?", a: "sau bữa ăn", o: ["trước bữa ăn","trước khi ngủ"] },
      { id: "q24", l: 4, mode: "order", q: "Trước khi ra viện, bác sĩ kê thuốc cho tôi.", a: ["出院前，","医生","给我","开了药。"] },
      { id: "q25", l: 4, mode: "mc", q: "医生告诉我吃药的___。", a: "方法", o: ["习惯","病人"] },
      { id: "q26", l: 4, mode: "tone", say: "出院", q: "Nghe và chọn pinyin đúng.", a: "chūyuàn", o: ["chùyuàn","chūyuǎn"] },
      { id: "q27", l: 4, mode: "tf", q: "医生说最重要的是多休息。", a: "Đúng" },
      { id: "q28", l: 4, mode: "mc", q: "你喜欢喝哪___茶？", a: "种", o: ["辆","斤"] },
    ],

    /* the pill box: when (label, Vietnamese, lid colour, ink on it) and the medicines */
    lids: [["早饭前", "trước bữa sáng", "#f9d65c", "#143642"], ["早饭后", "sau bữa sáng", "#f6a63c", "#143642"], ["午饭后", "sau bữa trưa", "#c94f32", "#fff"], ["晚饭后", "sau bữa tối", "#6a5db8", "#fff"], ["睡前", "trước khi ngủ", "#234a73", "#fff"]],
    pills: [["红色的药", "Thuốc đỏ", "#d93a2b", "#f08a7e"], ["白色的药", "Thuốc trắng", "#ffffff", "#cfe0e6"], ["黄色的药", "Thuốc vàng", "#ffc928", "#ffe89a"]],
  };
  const U = window.PCA_UNIT;
  U.dose = (p, l, on) => (on ? [`${U.pills[p][0]}${U.lids[l][0]}吃。`, `${U.pills[p][1]} uống ${U.lids[l][1]}.`] : [`${U.lids[l][0]}不吃${U.pills[p][0]}。`, `${U.lids[l][1][0].toUpperCase() + U.lids[l][1].slice(1)} không uống ${U.pills[p][1].toLowerCase()}.`]);
  U.extraSay = [...U.pills.flatMap((_, p) => U.lids.flatMap((_, l) => [U.dose(p, l, 1)[0], U.dose(p, l, 0)[0]])), "别胖下去了！", "你怎么了？", "别担心！", "睡前吃！", "好好休息！", "什么时候吃？", "多长时间了？", "他们结婚三年了。", "他来中国半年了。", "她回家两个月了。", "爷爷住院五天了。"];
  /* one medicine: round tablet, capsule, oval */
  U.pill = (i, x, y, k, r) => { const [, , a, b] = U.pills[i], ink = "#143642"; return `<g transform="translate(${x} ${y}) rotate(${r || 0}) scale(${k || 1})" stroke="${ink}" stroke-width="3">${[`<circle r="24" fill="${a}"/><path d="M-13-13L13 13" stroke="${b}" stroke-width="5"/>`, `<rect x="-36" y="-17" width="72" height="34" rx="17" fill="${a}"/><path d="M0-17h19a17 17 0 010 34H0z" fill="${b}"/>`, `<ellipse rx="33" ry="20" fill="${a}"/><path d="M0-20v40" stroke="${b}" stroke-width="5"/>`][i]}</g>`; };
  U.pillIcon = (i) => `<svg viewBox="-42 -30 84 60" aria-hidden="true">${U.pill(i, 0, 0, 1)}</svg>`;
  /* one compartment, 200 x 330: hinge at the top, lid opens upwards */
  U.cell = (l, has) => `<svg viewBox="0 26 200 306" aria-hidden="true"><path d="M8 120h184v178q0 24-24 24H32q-24 0-24-24z" fill="#fff" stroke="#143642" stroke-width="4"/><path d="M22 134h156v158q0 16-16 16H38q-16 0-16-16z" fill="#c5dcd3"/><path d="M22 134h156v22H22z" fill="#143642" opacity=".14"/>${has.map((on, i) => (on ? U.pill(i, [66, 118, 96][i], [196, 226, 274][i], 1.150, [0, -22, 12][i]) : "")).join("")}<g class="lid"><path d="M8 120h184v178q0 24-24 24H32q-24 0-24-24z" fill="${U.lids[l][2]}" stroke="#143642" stroke-width="4"/><path d="M30 142h140v24H30z" fill="#fff" opacity=".28"/><path d="M70 300h60v30H70z" fill="${U.lids[l][2]}" stroke="#143642" stroke-width="4"/></g></svg>`;
})();
