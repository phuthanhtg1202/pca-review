/* HSK 3 Lesson 16, 我听说有的熊猫出国了. All content of the review page and the presentation. Source: 新HSK教程 3, pages 144–153. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk3-lesson16-restless-panda", course: "HSK 3", lesson: "Bài 16",
      title: "我听说有的熊猫出国了", titlePy: "wǒ tīng shuō yǒu de xióng māo chū guó le", titleVi: "Nghe nói có gấu trúc ra nước ngoài rồi",
      hero: "我听说有的熊猫出国了。", line: "Chú gấu trúc này một lát thế này, một lát thế kia. Chọn đi!",
      about: "一会儿吃竹子，一会儿睡觉, 关于大熊猫, 一般来说, 早关门一个小时. Trang là một chú gấu trúc thật to: chọn hai việc, nó làm lần lượt việc này rồi việc kia. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#20262b", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "one enormous black-and-white panda that cannot keep still", navigation: "one long bamboo stalk, every joint is a part of the lesson", signature: "pick a pair, the panda does the first thing, then the second, in turn", fonts: ["Itim","LXGW WenKai GB","Andika"], palette: ["#20262b","#ffffff","#dfeaec","#7db53c","#f0567a"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "谢谢": "xiè xie", "课文": "kè wén", "你们": "nǐ men", "大家": "dà jiā", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "种": "zhòng", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "谢": "xiè", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "不是": "bú shì", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "七": "qī", "一": "yī", "几": "jǐ", "妈妈": "mā ma", "练习": "liàn xí", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "孩子": "hái zi", "一个": "yí gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "本": "běn", "书": "shū", "三": "sān", "五": "wǔ", "六": "liù", "八": "bā", "今天": "jīn tiān", "喜欢": "xǐ huan", "不喜欢": "bù xǐ huan", "今": "jīn", "会": "huì", "新": "xīn", "真": "zhēn", "去": "qù", "手机": "shǒu jī", "哪儿": "nǎ r", "东西": "dōng xi", "非常": "fēi cháng", "怎么": "zěn me", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "电": "diàn", "影": "yǐng", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "小雪": "Xiǎo xuě", "那": "nà", "玩": "wán", "边": "biān", "售货员": "shòu huò yuán", "少": "shǎo", "分": "fēn", "电影": "diàn yǐng", "这本": "zhè běn", "这个": "zhè ge", "水": "shuǐ", "果": "guǒ", "中": "zhōng", "还是": "hái shì", "我们": "wǒ men", "他": "tā", "还": "hái", "忙": "máng", "和": "hé", "爸爸": "bà ba", "呢": "ne", "做": "zuò", "它": "tā", "他们": "tā men", "里": "li", "后": "hòu", "上": "shàng", "到": "dào", "学习": "xué xí", "时候": "shí hou", "知道": "zhī dào", "找": "zhǎo", "是不是": "shì bu shì", "医": "yī", "弟弟": "dì di", "起床": "qǐ chuáng", "睡觉": "shuì jiào", "睡": "shuì", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "姐姐": "jiě jie", "学生们": "xué shēng men", "觉": "jiào", "床": "chuáng", "开": "kāi", "知": "zhī", "班": "bān", "半": "bàn", "医院": "yī yuàn", "下": "xià", "院": "yuàn", "外": "wài", "漂亮": "piào liang", "天气": "tiān qì", "下雨": "xià yǔ", "雨": "yǔ", "了": "le", "觉得": "jué de", "冷": "lěng", "雪": "xuě", "来": "lái", "生病": "shēng bìng", "病": "bìng", "喝": "hē", "热": "rè", "没来": "méi lái", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "四": "sì", "问题": "wèn tí", "服务员": "fú wù yuán", "给": "gěi", "中国": "Zhōng guó", "国": "guó", "明天": "míng tiān", "年": "nián", "看见": "kàn jiàn", "都": "dōu", "听": "tīng", "字": "zì", "早": "zǎo", "它们": "tā men", "晚": "wǎn", "很多": "hěn duō", "同学们": "tóng xué men", "爱": "ài", "北京": "Běi jīng", "小时": "xiǎo shí", "家人": "jiā rén", "时间": "shí jiān", "早上": "zǎo shang", "晚上": "wǎn shang", "北": "běi", "京": "jīng", "时": "shí", "名字": "míng zi", "名": "míng", "叫": "jiào", "照片": "zhào piàn", "哥哥": "gē ge", "妹妹": "mèi mei", "两本": "liǎng běn", "一起": "yì qǐ", "现在": "xiàn zài", "分钟": "fēn zhōng", "一天": "yì tiān", "钟": "zhōng", "只": "zhī", "猫": "māo", "小猫": "xiǎo māo", "第": "dì", "第一": "dì yī", "狗": "gǒu", "小狗": "xiǎo gǒu", "游": "yóu", "间": "jiān", "帮": "bāng", "介": "jiè", "就": "jiù", "次": "cì", "旅游": "lǚ yóu", "已经": "yǐ jīng", "介绍": "jiè shào", "教": "jiào", "但": "dàn", "啊": "a", "起": "qǐ", "样": "yàng", "面": "miàn", "礼": "lǐ", "快": "kuài", "礼物": "lǐ wù", "刘爷爷": "Liú yé ye", "爸": "bà", "球": "qiú", "得": "de", "比": "bǐ", "但是": "dàn shì", "咖啡": "kā fēi", "门": "mén", "错": "cuò", "题": "tí", "还没": "hái méi", "身": "shēn", "别": "bié", "所以": "suǒ yǐ", "跟": "gēn", "服": "fú", "几个": "jǐ gè", "离": "lí", "疼": "téng", "动": "dòng", "着": "zhe", "慢": "màn", "进": "jìn", "最": "zuì", "舒服": "shū fu", "没什么": "méi shén me", "找到": "zhǎo dào", "很快": "hěn kuài", "儿": "ér", "出": "chū", "每": "měi", "每天": "měi tiān", "红": "hóng", "等": "děng", "站": "zhàn", "多了": "duō le", "吃的": "chī de", "一次": "yí cì", "是个": "shì gè", "漂": "piào", "花": "huā", "可能": "kě néng", "告诉": "gào su", "它的": "tā de", "早一个小时": "zǎo yí gè xiǎo shí", "小李": "Xiǎo Lǐ", "孩": "hái", "跳": "tiào", "下来": "xià lái", "上去": "shàng qù", "起来": "qǐ lái", "真是": "zhēn shì", "像": "xiàng", "为什么": "wèi shén me", "忘": "wàng", "忘了": "wàng le", "长": "cháng", "一张": "yì zhāng", "鸟": "niǎo", "小鸟": "xiǎo niǎo", "以后": "yǐ hòu", "一年": "yì nián", "见了": "jiàn le", "的时候": "de shí hou", "万": "wàn", "真多": "zhēn duō", "肉": "ròu", "真好": "zhēn hǎo", "周": "zhōu", "半个": "bàn gè", "照": "zhào", "子": "zi", "长得": "zhǎng de", "十几个小时": "shí jǐ gè xiǎo shí", "一雪": "Yī xuě", "应该": "yīng gāi", "不见": "bú jiàn", "带": "dài", "又": "yòu", "咱们": "zán men", "兴趣": "xìng qù", "特别": "tè bié", "平": "píng", "拍照": "pāi zhào", "游戏": "yóu xì", "什": "shén", "么": "me", "刘": "Liú", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "我的": "wǒ de", "你的": "nǐ de", "你看": "nǐ kàn", "姐": "jiě", "兴": "xìng", "常": "cháng", "认": "rèn", "到了": "dào le", "告诉我": "gào su wǒ", "练": "liàn", "比赛": "bǐ sài", "片": "piàn", "把": "bǎ", "感兴趣": "gǎn xìng qù", "当然": "dāng rán", "作业": "zuò yè", "历史": "lì shǐ", "要求": "yāo qiú", "外语": "wài yǔ", "讲": "jiǎng", "净": "jìng", "一样": "yí yàng", "干净": "gān jìng", "决": "jué", "声": "shēng", "现": "xiàn", "喜": "xǐ", "欢": "huān", "干": "gàn", "来说": "lái shuō", "为": "wèi", "开会": "kāi huì", "声音": "shēng yīn", "同事": "tóng shì", "离开": "lí kāi", "生活": "shēng huó", "园": "yuán", "冬": "dōng", "选": "xuǎn", "关": "guān", "听说": "tīng shuō", "需要": "xū yào", "树": "shù", "该": "gāi", "亮": "liàng", "冬天": "dōng tiān", "十分钟": "shí fēn zhōng", "变": "biàn", "夏天": "xià tiān", "邻": "lín", "除了": "chú le", "爬": "pá", "山": "shān", "决定": "jué dìng", "界": "jiè", "世界": "shì jiè", "有名": "yǒu míng", "不见了": "bú jiàn le", "爬山": "pá shān", "开门": "kāi mén", "邻居": "lín jū", "客人": "kè rén", "然": "rán", "相": "xiàng", "相机": "xiàng jī", "照相": "zhào xiàng", "极": "jí", "忙得很": "máng de hěn", "极了": "jí le", "吃了": "chī le", "经": "jīng", "久": "jiǔ", "以外": "yǐ wài", "选择": "xuǎn zé", "爸妈": "bà mā", "没时间": "méi shí jiān", "平时": "píng shí", "游客": "yóu kè", "关系": "guān xì", "养": "yǎng", "服务": "fú wù", "员": "yuán", "双": "shuāng", "鞋": "xié", "如果": "rú guǒ", "朵": "duo", "耳": "ěr", "这种": "zhè zhǒng", "不吃": "bù chī", "熊猫": "xióng māo", "竹": "zhú", "熊": "xióng", "眼": "yǎn", "睛": "jīng", "爸爸妈妈": "bà ba mā ma",
      "这只": "zhè zhī", "全班": "quán bān", "保护": "bǎo hù", "糖": "táng", "同意": "tóng yì", "八个": "bā gè", "五个": "wǔ gè", "八点十分": "bā diǎn shí fēn", "七点十分": "qī diǎn shí fēn", "少看": "shǎo kàn", "四本": "sì běn", "十几个": "shí jǐ gè", "关门": "guān mén", "开一次花": "kāi yí cì huā", "每年": "měi nián", "帮我": "bāng wǒ", "那只": "nà zhī", "一只": "yì zhī", "两只": "liǎng zhī", "几只": "jǐ zhī", "只吃": "zhǐ chī", "只有": "zhǐ yǒu", "多久": "duō jiǔ", "一年多": "yì nián duō", "第一天": "dì yī tiān", "变得": "biàn de", "又脏又小": "yòu zāng yòu xiǎo", "又干净又漂亮": "yòu gān jìng yòu piào liang", "一会儿": "yí huì r", "脚边": "jiǎo biān", "身上": "shēn shang", "照顾得": "zhào gù de", "认得": "rèn de", "问得": "wèn de", "猫熊": "māo xióng", "不感兴趣": "bù gǎn xìng qù", "全世界": "quán shì jiè", "有的": "yǒu de", "出国": "chū guó", "我得": "wǒ děi", "慢慢": "màn màn", "十万个": "shí wàn gè", "爬上去": "pá shang qu", "跳下来": "tiào xia lai", "可爱极了": "kě ài jí le", "没吃饱": "méi chī bǎo", "站起来": "zhàn qi lai", "张着": "zhāng zhe", "找吃的": "zhǎo chī de", "没动": "méi dòng", "看不见": "kàn bú jiàn", "一般来说": "yì bān lái shuō", "一般": "yì bān", "次觉": "cì jiào", "照一张": "zhào yì zhāng", "里面": "lǐ miàn", "大人": "dà ren", "熊猫馆": "xióng māo guǎn", "带着": "dài zhe", "七点半": "qī diǎn bàn", "一个小时": "yí gè xiǎo shí", "第一次": "dì yī cì", "不错": "bú cuò", "张开": "zhāng kāi", "没找到": "méi zhǎo dào", "竹子": "zhú zi", "进来": "jìn lai", "出去": "chū qu", "晚到": "wǎn dào", "多吃": "duō chī", "早关门": "zǎo guān mén", "别养了": "bié yǎng le", "半天": "bàn tiān", "看着": "kàn zhe", "躺下": "tǎng xià", "玩儿球": "wán r qiú", "喝水": "hē shuǐ", "笑": "xiào", "哭": "kū", "是啊": "shì a", "三个": "sān gè", "早起": "zǎo qǐ", "晚睡": "wǎn shuì", "耳朵": "ěr duo", "眼睛": "yǎn jing", "半个小时": "bàn gè xiǎo shí", "帮忙": "bāng máng", "四只": "sì zhī", "一本": "yì běn", "脏": "zāng", "可爱": "kě ài", "脚": "jiǎo", "照顾": "zhào gù", "好像": "hǎo xiàng", "周末": "zhōu mò", "动物园": "dòng wù yuán", "动物": "dòng wù", "大熊猫": "dà xióng māo", "奇怪": "qí guài", "其实": "qí shí", "国宝": "guó bǎo", "全": "quán", "野生": "yě shēng", "关于": "guān yú", "饱": "bǎo", "张": "zhāng", "嘴": "zuǐ", "身边": "shēn biān", "脸": "liǎn", "喜爱": "xǐ ài",
    },

    cast: {
      xiaoxue: { zh: "刘小雪", vi: "Lưu Tiểu Tuyết", image: "../_cast/assets/img/face-xiaoxue.webp", voice: "zh-CN-XiaoyiNeural" },
      waitress: { zh: "服务员", vi: "Cô phục vụ", image: "../_cast/assets/img/face-waitress.webp", voice: "zh-CN-XiaoyiNeural" },
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
      xiaoming: { zh: "刘小明", vi: "Lưu Tiểu Minh", image: "../_cast/assets/img/face-xiaoming.webp", voice: "zh-CN-YunxiaNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "一会儿睡觉，一会儿爬", tone: "yí huì r shuì jiào, yí huì r pá", title: "Chú mèo ở tiệm", say: "它还特别可爱，一会儿在你脚边睡觉，一会儿在你身上爬。", map: "一会儿睡觉，一会儿爬", app: "Tiệm thú cưng",
        place: "Ở tiệm thú cưng, Vương Nhất Tuyết và các con xem động vật.", image: img("scene-1"), book: "Sách trang 145 và 146",
        dialogue: [
          ["xiaoxue", "这只小猫你们养了多久了？", "Con mèo nhỏ này mọi người nuôi bao lâu rồi ạ?"],
          ["waitress", "已经一年多了。第一天看见它的时候，它又脏又小。", "Hơn một năm rồi. Ngày đầu gặp nó, nó vừa bẩn vừa bé."],
          ["xiaoxue", "现在它变得又干净又漂亮了。", "Bây giờ nó sạch sẽ, xinh đẹp rồi."],
          ["waitress", "是啊。它还特别可爱，一会儿在你脚边睡觉，一会儿在你身上爬。", "Ừ. Nó còn rất đáng yêu, lúc thì ngủ bên chân em, lúc thì trèo lên người em."],
          ["xiaoxue", "你们把它照顾得真好。", "Mọi người chăm nó khéo thật."],
          ["waitress", "它就好像我们的孩子，我们照顾它，它也认得我们了。", "Nó như con của bọn chị vậy, bọn chị chăm nó, nó cũng nhận ra bọn chị rồi."],
          ["xiaoxue", "妈妈，我们家也养一只小猫吧。", "Mẹ ơi, nhà mình cũng nuôi một con mèo đi."],
          ["yixue", "咱们没时间照顾，还是别养了，我周末带你们去北京动物园看动物吧。", "Nhà mình không có thời gian chăm, thôi đừng nuôi, cuối tuần mẹ đưa các con đi vườn thú Bắc Kinh xem động vật nhé."],
        ],
        words: [
          { zh: "脏", py: "zāng", pos: "tính từ", vi: "bẩn", en: "dirty", hv: "tang", image: img("w-zang"), ex: [["这双鞋太脏了。", "Đôi giày này bẩn quá."]] },
          { zh: "可爱", py: "kě'ài", pos: "tính từ", vi: "đáng yêu", en: "cute", hv: "khả ái", image: img("w-keai"), ex: [["这只小狗真可爱。", "Con chó nhỏ này đáng yêu thật."]] },
          { zh: "一会儿", py: "yíhuìr", pos: "phó từ", vi: "lúc thì … (lúc thì …)", en: "now … now …", hv: "nhất hội nhi", image: img("w-yihuir"), ex: [["他一会儿哭，一会儿笑。", "Nó lúc khóc, lúc cười."]] },
          { zh: "脚", py: "jiǎo", pos: "danh từ", vi: "bàn chân", en: "foot", hv: "cước", image: img("w-jiao"), ex: [["我的脚很疼。", "Chân tôi đau quá."]] },
          { zh: "照顾", py: "zhàogù", pos: "động từ", vi: "chăm sóc", en: "take care of", hv: "chiếu cố", image: img("w-zhaogu"), ex: [["她照顾生病的妹妹。", "Cô ấy chăm em gái bị ốm."]] },
          { zh: "好像", py: "hǎoxiàng", pos: "động từ", vi: "giống như, hình như", en: "seem; be like", hv: "hảo tượng", image: img("w-haoxiang"), ex: [["好像要下雨了。", "Hình như sắp mưa."]] },
          { zh: "认得", py: "rènde", pos: "động từ", vi: "nhận ra, biết", en: "recognise", hv: "nhận đắc", image: img("w-rende"), ex: [["你还认得我吗？", "Bạn còn nhận ra tôi không?"]] },
          { zh: "周末", py: "zhōumò", pos: "danh từ", vi: "cuối tuần", en: "weekend", hv: "chu mạt", image: img("w-zhoumo"), ex: [["周末我们去爬山。", "Cuối tuần chúng tôi đi leo núi."]] },
          { zh: "动物园", py: "dòngwùyuán", pos: "danh từ", vi: "vườn thú", en: "zoo", hv: "động vật viên", image: img("w-dongwuyuan"), ex: [["动物园里有大熊猫。", "Trong vườn thú có gấu trúc."]] },
          { zh: "动物", py: "dòngwù", pos: "danh từ", vi: "động vật", en: "animal", hv: "động vật", image: img("w-dongwu"), ex: [["你喜欢什么动物？", "Bạn thích con vật gì?"]] },
        ],
        grammar: [
          { title: "一会儿……，一会儿……: lúc thì … lúc thì …", formula: ["ai", "一会儿 + việc một", "一会儿 + việc hai"], image: img("w-yihuir"),
            vi: "Hai việc hoặc hai tình trạng thay nhau trong thời gian ngắn.",
            arrows: [
              { from: "它睡觉。它在你身上爬。", to: "它一会儿睡觉，一会儿在你身上爬。", why: "Thay nhau." },
              { from: "天气很冷，又很热。", to: "天气一会儿冷，一会儿热。", why: "Dùng với tính từ cũng được." },
              { from: "一会儿他进来，出去一会儿。", to: "他一会儿进来，一会儿出去。", why: "一会儿 đứng trước mỗi việc.", fix: true },
            ],
            ex: [["他一会儿进来，一会儿出去，忙得很。", "Anh ấy lúc vào lúc ra, bận lắm."]],
            build: [["大熊猫", "gấu trúc"], ["一会儿", "lúc thì"], ["爬上去，", "trèo lên"], ["一会儿", "lúc thì"], ["跳下来。", "nhảy xuống"]], buildVi: "Gấu trúc lúc thì trèo lên, lúc thì nhảy xuống.",
          },
        ],
        strokes: ["爱", "脚"],
      },
      {
        id: "2", time: "课文 2", zh: "十万个为什么", tone: "shí wàn gè wèi shén me", title: "Mười vạn câu hỏi vì sao", say: "关于这个问题，我得慢慢给你讲。", map: "十万个为什么", app: "Vườn thú",
        place: "Ở vườn thú, Vương Nhất Tuyết và các con vừa đi vừa trò chuyện.", image: img("scene-2"), book: "Sách trang 147 và 148",
        dialogue: [
          ["xiaoming", "妈妈，大熊猫这个名字很奇怪，它们跟猫有什么关系？", "Mẹ ơi, tên “đại hùng miêu” lạ quá, chúng có liên quan gì đến mèo?"],
          ["yixue", "这个问题问得好，它们跟猫没什么关系，其实应该叫大猫熊。", "Con hỏi hay lắm, chúng chẳng liên quan gì đến mèo, thực ra phải gọi là “đại miêu hùng”."],
          ["xiaoming", "大熊猫为什么只吃竹子不吃肉？", "Sao gấu trúc chỉ ăn trúc mà không ăn thịt?"],
          ["yixue", "它们跟人一样，也可以吃肉，但是对肉不感兴趣。", "Chúng giống người, cũng ăn được thịt, nhưng không thích thịt."],
          ["xiaoming", "大熊猫为什么是中国的国宝？", "Sao gấu trúc là quốc bảo của Trung Quốc?"],
          ["yixue", "全世界只有中国有野生大熊猫，中国是大熊猫的家。", "Cả thế giới chỉ Trung Quốc có gấu trúc hoang dã, Trung Quốc là nhà của gấu trúc."],
          ["xiaoming", "我听说有的熊猫出国了，它们去哪儿了？", "Con nghe nói có gấu trúc ra nước ngoài rồi, chúng đi đâu thế?"],
          ["yixue", "关于这个问题，我得慢慢给你讲。", "Về câu này, mẹ phải từ từ kể cho con."],
          ["xiaoxue", "弟弟，你真是“十万个为什么”。", "Em trai ơi, em đúng là “mười vạn câu hỏi vì sao”."],
        ],
        words: [
          { zh: "大熊猫", py: "dàxióngmāo", pos: "danh từ", vi: "gấu trúc lớn", en: "giant panda", hv: "đại hùng miêu", image: img("w-daxiongmao"), ex: [["大熊猫喜欢睡觉。", "Gấu trúc thích ngủ."]] },
          { zh: "奇怪", py: "qíguài", pos: "tính từ", vi: "lạ, kỳ lạ", en: "strange", hv: "kỳ quái", image: img("w-qiguai"), ex: [["这个声音很奇怪。", "Âm thanh này lạ quá."]] },
          { zh: "其实", py: "qíshí", pos: "phó từ", vi: "thực ra", en: "actually", hv: "kỳ thực", image: img("w-qishi"), ex: [["其实我不喜欢喝咖啡。", "Thực ra tôi không thích uống cà phê."]] },
          { zh: "竹子", py: "zhúzi", pos: "danh từ", vi: "cây trúc, tre", en: "bamboo", hv: "trúc tử", image: img("w-zhuzi"), ex: [["竹子长得很快。", "Tre lớn rất nhanh."]] },
          { zh: "国宝", py: "guóbǎo", pos: "danh từ", vi: "quốc bảo", en: "national treasure", hv: "quốc bảo", image: img("w-guobao"), ex: [["大熊猫是中国的国宝。", "Gấu trúc là quốc bảo của Trung Quốc."]] },
          { zh: "全", py: "quán", pos: "tính từ", vi: "cả, toàn bộ", en: "whole", hv: "toàn", image: img("w-quan"), ex: [["全班同学都来了。", "Cả lớp đều đến."]] },
          { zh: "野生", py: "yěshēng", pos: "tính từ", vi: "hoang dã", en: "wild", hv: "dã sinh", image: img("w-yesheng"), ex: [["我们要保护野生动物。", "Chúng ta phải bảo vệ động vật hoang dã."]] },
          { zh: "关于", py: "guānyú", pos: "giới từ", vi: "về (chuyện gì)", en: "about", hv: "quan vu", image: img("w-guanyu"), ex: [["这是一本关于动物的书。", "Đây là cuốn sách về động vật."]] },
        ],
        grammar: [
          { title: "关于: về chuyện gì", formula: ["关于 + chuyện gì", "ai", "làm gì"], image: img("w-guanyu"),
            vi: "Mở đầu câu để nêu đề tài, hoặc đứng trước 的.",
            arrows: [
              { from: "这个问题，我慢慢给你讲。", to: "关于这个问题，我慢慢给你讲。", why: "Nêu đề tài." },
              { from: "这本书介绍动物。", to: "这是一本关于动物的书。", why: "关于……的 + danh từ." },
              { from: "我明天告诉大家关于比赛的时间。", to: "关于比赛的时间，我明天告诉大家。", why: "Đứng đầu câu cho rõ đề tài.", fix: true },
            ],
            ex: [["关于他的要求，我们还要开会以后再决定。", "Về yêu cầu của anh ấy, chúng tôi còn phải họp rồi mới quyết."]],
          },
        ],
        chain: { frame: "这是一本关于___的书。", vi: "Sách về gì?", title: "Đây là cuốn sách về ….", items: [["动物", "Đây là cuốn sách về động vật."], ["历史", "Đây là cuốn sách về lịch sử."], ["大熊猫", "Đây là cuốn sách về gấu trúc."]] },
        strokes: ["竹", "全"],
      },
      {
        id: "3", time: "课文 3", zh: "熊猫的一天", tone: "xióng māo de yì tiān", title: "Một ngày của gấu trúc", say: "一般来说，熊猫每天要睡很多次觉。", map: "熊猫的一天", app: "Nhà gấu trúc",
        place: "Ở nhà gấu trúc, Vương Nhất Tuyết và các con ngắm gấu trúc.", image: img("scene-3"), book: "Sách trang 148 đến 150",
        dialogue: [
          ["xiaoxue", "这只大熊猫一会儿爬上去，一会儿跳下来，可爱极了！", "Con gấu trúc này lúc trèo lên, lúc nhảy xuống, đáng yêu quá!"],
          ["yixue", "它好像还没吃饱，站起来张着嘴找吃的呢。", "Hình như nó chưa no, đứng lên há miệng tìm đồ ăn kìa."],
          ["xiaoxue", "它身边那只熊猫半天没动，是不是在睡觉呢？", "Con bên cạnh nó nãy giờ không nhúc nhích, có phải đang ngủ không?"],
          ["yixue", "我看不见它的脸，可能是吧。一般来说，熊猫每天要睡很多次觉。", "Mẹ không thấy mặt nó, chắc là thế. Thường thì gấu trúc mỗi ngày ngủ rất nhiều giấc."],
          ["xiaoxue", "对，除了睡觉以外，很多时间都在吃东西。", "Vâng, ngoài ngủ ra, phần lớn thời gian là ăn."],
          ["xiaoming", "大熊猫的生活真舒服啊！", "Cuộc sống của gấu trúc sướng thật!"],
          ["xiaoxue", "妈妈，您帮我和这两只大熊猫照一张照片吧。", "Mẹ ơi, mẹ chụp cho con với hai con gấu trúc này một tấm đi."],
        ],
        words: [
          { zh: "饱", py: "bǎo", pos: "tính từ", vi: "no", en: "full", hv: "bão", image: img("w-bao"), ex: [["我吃饱了。", "Tôi ăn no rồi."]] },
          { zh: "张", py: "zhāng", pos: "động từ", vi: "mở, há", en: "open", hv: "trương", image: img("w-zhang"), ex: [["小鸟张着嘴。", "Chim non há miệng."]] },
          { zh: "嘴", py: "zuǐ", pos: "danh từ", vi: "miệng", en: "mouth", hv: "chủy", image: img("w-zui"), ex: [["他的嘴里有糖。", "Trong miệng nó có kẹo."]] },
          { zh: "身边", py: "shēnbiān", pos: "danh từ", vi: "bên cạnh (người)", en: "one's side", hv: "thân biên", image: img("w-shenbian"), ex: [["小狗在我身边。", "Con chó nhỏ ở bên cạnh tôi."]] },
          { zh: "半天", py: "bàntiān", pos: "số lượng từ", vi: "cả buổi, mãi", en: "quite a while", hv: "bán thiên", image: img("w-bantian"), ex: [["我等了半天。", "Tôi đợi mãi."]] },
          { zh: "脸", py: "liǎn", pos: "danh từ", vi: "mặt", en: "face", hv: "kiểm", image: img("w-lian"), ex: [["你的脸很红。", "Mặt bạn đỏ quá."]] },
        ],
        grammar: [
          { title: "一般来说: thường thì, nói chung", formula: ["一般来说", "điều thường đúng"], image: img("scene-3"),
            vi: "Thường đứng đầu câu.",
            arrows: [
              { from: "学习外语需要多练习。", to: "一般来说，学习外语需要多练习。", why: "Đúng trong phần lớn trường hợp." },
              { from: "这种树每年开一次花。", to: "一般来说，这种树每年开一次花。", why: "Đúng với đa số." },
              { from: "熊猫每天一般来说要睡很多次觉？", to: "一般来说，熊猫每天要睡很多次觉。", why: "Đặt ở đầu câu.", fix: true },
            ],
            ex: [["一般来说，我周末八点起床。", "Thường thì cuối tuần tôi dậy lúc tám giờ."]],
          },
        ],
        strokes: ["嘴", "饱"],
      },
      {
        id: "4", time: "课文 4", zh: "早关门一个小时", tone: "zǎo guān mén yí gè xiǎo shí", title: "Một ngày ở vườn thú", say: "冬天比夏天早关门一个小时。", map: "早关门一个小时", app: "Nhật ký",
        place: "Ở nhà, Vương Nhất Tuyết viết nhật ký.", image: img("scene-4"), book: "Sách trang 150 đến 153", letter: "nhật ký của Vương Nhất Tuyết",
        dialogue: [
          ["yixue", "今天我带小雪和小明去动物园玩了。北京动物园是中国很有名的动物园，里面有非常多的动物，当然，大人和孩子最喜爱的还是大熊猫。", "Hôm nay tôi đưa Tiểu Tuyết và Tiểu Minh đi vườn thú chơi. Vườn thú Bắc Kinh rất nổi tiếng ở Trung Quốc, bên trong có vô số động vật, tất nhiên, người lớn và trẻ con thích nhất vẫn là gấu trúc."],
          ["yixue", "每天有很多游客去熊猫馆，他们带着相机去给可爱的大熊猫拍照。", "Ngày nào cũng có nhiều du khách đến nhà gấu trúc, họ mang máy ảnh đến chụp những chú gấu trúc đáng yêu."],
          ["yixue", "动物园早上七点半开门，晚上七点关门，冬天比夏天游客少，所以也比平时早关门一个小时。", "Vườn thú mở cửa lúc bảy rưỡi sáng, đóng cửa lúc bảy giờ tối, mùa đông ít khách hơn mùa hè nên cũng đóng cửa sớm hơn bình thường một tiếng."],
          ["yixue", "如果第一次来北京旅游，跟家人一起去北京动物园是个不错的选择。", "Nếu lần đầu đến Bắc Kinh du lịch, cùng gia đình đi vườn thú Bắc Kinh là một lựa chọn không tồi."],
        ],
        words: [
          { zh: "大人", py: "dàren", pos: "danh từ", vi: "người lớn", en: "adult", hv: "đại nhân", image: img("w-daren"), ex: [["大人和孩子都喜欢它。", "Người lớn và trẻ con đều thích nó."]] },
          { zh: "喜爱", py: "xǐ'ài", pos: "động từ", vi: "yêu thích", en: "love; be fond of", hv: "hỷ ái", image: img("w-xiai"), ex: [["大家都喜爱大熊猫。", "Ai cũng yêu thích gấu trúc."]] },
        ],
        grammar: [
          { title: "So sánh 11: nhiều, ít, sớm, muộn hơn bao nhiêu", formula: ["A 比 B", "早/晚/多/少 + động từ", "bao nhiêu"], image: img("scene-4"),
            vi: "早, 晚, 多, 少 đứng trước động từ, số lượng đứng sau.",
            arrows: [
              { from: "夏天七点关门。冬天六点关门。", to: "冬天比夏天早关门一个小时。", why: "Sớm hơn một tiếng." },
              { from: "弟弟吃了五个。哥哥吃了八个。", to: "哥哥比弟弟多吃了三个。", why: "Nhiều hơn ba cái." },
              { from: "我比他到晚了十分钟。", to: "我比他晚到了十分钟。", why: "晚 đứng trước động từ.", fix: true },
            ],
            ex: [["我比他晚到了十分钟。", "Tôi đến muộn hơn cậu ấy mười phút."]],
          },
        ],
        fill: [
          ["这个电影介绍了怎么___离开爸爸妈妈的小动物。", "照顾", "Phim này giới thiệu cách chăm sóc những con vật nhỏ phải xa bố mẹ."],
          ["这只大熊猫没吃___，你看它还在找吃的东西呢。", "饱", "Con gấu trúc này chưa no, bạn xem nó vẫn đang tìm đồ ăn kìa."],
          ["我的手机不见了，我找了___也没找到。", "半天", "Điện thoại tôi mất rồi, tìm mãi không thấy."],
          ["我忘了名字，是一本___动物的书。", "关于", "Tôi quên tên rồi, là một cuốn sách về động vật."],
          ["我___它，这是我邻居家的小猫。", "认得", "Tôi nhận ra nó, đây là con mèo nhà hàng xóm."],
        ],
        look: [
          { image: img("look-1"), zh: "她在动物医院___生病的小猫。", a: "照顾", vi: "Cô ấy chăm mèo ốm ở bệnh viện thú y." },
          { image: img("look-2"), zh: "两只熊猫吃了___，可能吃饱了。", a: "半天", vi: "Hai con gấu trúc ăn cả buổi rồi, chắc no rồi." },
          { image: img("look-3"), zh: "这是一个有名的___。", a: "动物园", vi: "Đây là một vườn thú nổi tiếng." },
          { image: img("look-4"), zh: "小猫张开___要吃的。", a: "嘴", vi: "Mèo con há miệng đòi ăn." },
        ],
        pairTitle: "Ở vườn thú",
        pair: [["你看，那只大熊猫一会儿吃，一会儿睡。", "Bạn xem, con gấu trúc kia lúc ăn lúc ngủ."], ["一般来说，它们每天吃十几个小时。", "Thường thì mỗi ngày chúng ăn mười mấy tiếng."], ["关于熊猫，你知道的真多！", "Về gấu trúc, bạn biết nhiều thật!"], ["其实都是妈妈告诉我的。", "Thực ra đều là mẹ mình kể đấy."]],
        strokes: ["喜", "园"],
      },
    ],

    walk: {
      intro: "Sáu cây trúc non đang chờ chú gấu trúc. Mỗi câu đúng là một cây.", got: "Rộp rộp! Nó ăn rồi!",
      stops: [
        { time: "Tiệm thú cưng", vi: "Nói mèo lúc ngủ lúc trèo.", a: "它一会儿睡觉，一会儿爬。", o: ["一会儿它睡觉，爬一会儿。","它睡觉一会儿，爬一会儿。"] },
        { time: "Cổng vườn thú", vi: "Nói hình như sắp mưa.", a: "好像要下雨了。", o: ["要下雨好像了。","下雨了要好像。"] },
        { time: "Trên đường", vi: "Mở đầu: về câu hỏi này …", a: "关于这个问题，我慢慢给你讲。", o: ["这个问题关于，我慢慢给你讲。","我关于慢慢给你讲这个问题。"] },
        { time: "Nhà gấu trúc", vi: "Nói thường thì gấu trúc ngủ nhiều giấc.", a: "一般来说，熊猫每天睡很多次觉。", o: ["熊猫一般每天来说睡很多次觉。","熊猫来说一般，每天睡很多次觉。"] },
        { time: "Lúc ra về", vi: "Nói mùa đông đóng cửa sớm hơn một tiếng.", a: "冬天比夏天早关门一个小时。", o: ["冬天比夏天关门早一个小时了。","冬天早关门比夏天一个小时。"] },
        { time: "Về đến nhà", vi: "Nói mình đến muộn hơn mười phút.", a: "我比他晚到了十分钟。", o: ["我比他到晚了十分钟。","我晚到了比他十分钟。"] },
      ],
      all: "Sáu cây trúc hết sạch. Nó no lắm rồi!", some: "Mới được {n} cây trúc. Đi lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Kể hai việc thay nhau.", "它一会儿吃，一会儿睡。"],
      ["Nói về một đề tài.", "关于这个问题，我慢慢给你讲。"],
      ["Nói điều thường đúng.", "一般来说，我周末八点起床。"],
      ["So sánh sớm muộn, nhiều ít.", "我比他晚到了十分钟。"],
      ["Khen con vật đáng yêu.", "这只大熊猫可爱极了！"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Anh ấy lúc vào lúc ra.", a: "他一会儿进来，一会儿出去。", o: ["一会儿他进来，出去一会儿。","他进来一会儿，出去一会儿了。"] },
      { id: "q2", l: 1, mode: "listen", say: "第一天看见它的时候，它又脏又小。", q: "Nghe. Ngày đầu con mèo thế nào?", a: "vừa bẩn vừa bé", o: ["vừa sạch vừa đẹp","vừa béo vừa to"] },
      { id: "q3", l: 1, mode: "order", q: "Mọi người chăm nó khéo thật.", a: ["你们","把它","照顾得","真好。"] },
      { id: "q4", l: 1, mode: "mc", q: "天气___要下雨了。", a: "好像", o: ["认得","关于"] },
      { id: "q5", l: 1, mode: "tone", say: "可爱", q: "Nghe và chọn pinyin đúng.", a: "kě'ài", o: ["kè'ái","kē'ǎi"] },
      { id: "q6", l: 1, mode: "tf", q: "王一雪同意养小猫。", a: "Sai", why: "她说没时间照顾。" },
      { id: "q7", l: 1, mode: "mc", q: "___我带你们去动物园。", a: "周末", o: ["半天","一会儿"] },
      { id: "q8", l: 2, mode: "mc", q: "Đây là cuốn sách về động vật.", a: "这是一本关于动物的书。", o: ["这是一本动物关于的书。","关于动物这是一本的书。"] },
      { id: "q9", l: 2, mode: "listen", say: "它们跟人一样，也可以吃肉，但是对肉不感兴趣。", q: "Nghe. Gấu trúc với thịt thế nào?", a: "ăn được nhưng không thích", o: ["không ăn được","rất thích"] },
      { id: "q10", l: 2, mode: "order", q: "Cả thế giới chỉ Trung Quốc có gấu trúc hoang dã.", a: ["全世界","只有","中国","有野生大熊猫。"] },
      { id: "q11", l: 2, mode: "mc", q: "大家觉得他喜欢咖啡，___他不喜欢。", a: "其实", o: ["关于","好像"] },
      { id: "q12", l: 2, mode: "tone", say: "竹子", q: "Nghe và chọn pinyin đúng.", a: "zhúzi", o: ["zhǔzi","zhūzi"] },
      { id: "q13", l: 2, mode: "tf", q: "大熊猫跟猫没什么关系。", a: "Đúng" },
      { id: "q14", l: 2, mode: "mc", q: "大熊猫是中国的___。", a: "国宝", o: ["礼物","客人"] },
      { id: "q15", l: 3, mode: "mc", q: "Thường thì học ngoại ngữ cần luyện nhiều.", a: "一般来说，学习外语需要多练习。", o: ["学习外语来说一般，需要多练习。","一般学习来说外语，需要多练习。"] },
      { id: "q16", l: 3, mode: "listen", say: "它好像还没吃饱，站起来张着嘴找吃的呢。", q: "Nghe. Gấu trúc đang làm gì?", a: "tìm đồ ăn", o: ["ngủ","chụp ảnh"] },
      { id: "q17", l: 3, mode: "order", q: "Nó lúc trèo lên, lúc nhảy xuống.", a: ["它","一会儿爬上去，","一会儿","跳下来。"] },
      { id: "q18", l: 3, mode: "mc", q: "我等了___，他还没来。", a: "半天", o: ["身边","一般"] },
      { id: "q19", l: 3, mode: "tone", say: "身边", q: "Nghe và chọn pinyin đúng.", a: "shēnbiān", o: ["shénbiān","shěnbiàn"] },
      { id: "q20", l: 3, mode: "tf", q: "刘小雪想跟大熊猫照相。", a: "Đúng" },
      { id: "q21", l: 3, mode: "mc", q: "我吃___了，谢谢！", a: "饱", o: ["张","脸"] },
      { id: "q22", l: 4, mode: "mc", q: "Tôi đến muộn hơn cậu ấy mười phút.", a: "我比他晚到了十分钟。", o: ["我比他到晚了十分钟。","我晚比他到了十分钟。"] },
      { id: "q23", l: 4, mode: "listen", say: "动物园早上七点半开门，晚上七点关门。", q: "Nghe. Mấy giờ mở cửa?", a: "7 giờ 30", o: ["7 giờ","6 giờ 30"] },
      { id: "q24", l: 4, mode: "order", q: "Anh ăn nhiều hơn em ba cái.", a: ["哥哥","比弟弟","多","吃了三个。"] },
      { id: "q25", l: 4, mode: "mc", q: "大人和孩子最___的还是大熊猫。", a: "喜爱", o: ["奇怪","认得"] },
      { id: "q26", l: 4, mode: "tone", say: "喜爱", q: "Nghe và chọn pinyin đúng.", a: "xǐ'ài", o: ["xì'ái","xī'ǎi"] },
      { id: "q27", l: 4, mode: "tf", q: "冬天动物园晚关门一个小时。", a: "Sai", why: "冬天早关门一个小时。" },
      { id: "q28", l: 4, mode: "mc", q: "今天我七点到，他七点十分到。他比我___到了十分钟。", a: "晚", o: ["早","多"] },
    ],

    /* two things in turn, Vietnamese, two poses */
    turns: [["吃竹子", "睡觉", "Gấu trúc lúc ăn trúc, lúc ngủ.", "eat", "sleep"], ["爬上去", "跳下来", "Gấu trúc lúc trèo lên, lúc nhảy xuống.", "climb", "jump"], ["张开嘴", "看着你", "Gấu trúc lúc há miệng, lúc nhìn bạn.", "open", "look"], ["玩儿球", "喝水", "Gấu trúc lúc chơi bóng, lúc uống nước.", "ball", "drink"], ["站起来", "躺下", "Gấu trúc lúc đứng lên, lúc nằm xuống.", "stand", "lie"], ["笑", "哭", "Gấu trúc lúc cười, lúc khóc.", "laugh", "cry"]],
    body: [["耳朵", "tai", 292, 66], ["眼睛", "mắt", 250, 148], ["脸", "mặt", 110, 178], ["嘴", "miệng", 200, 206], ["脚", "bàn chân", 122, 392]],
    diffs: [["冬天六点关门，夏天七点关门。", "冬天比夏天早关门一个小时。", "Mùa đông đóng cửa sớm hơn mùa hè một tiếng."], ["哥哥吃了八个，弟弟吃了五个。", "哥哥比弟弟多吃了三个。", "Anh ăn nhiều hơn em ba cái."], ["他八点到，我八点十分到。", "我比他晚到了十分钟。", "Tôi đến muộn hơn cậu ấy mười phút."], ["我看了两本书，姐姐看了四本。", "我比姐姐少看了两本。", "Tôi đọc ít hơn chị hai cuốn."]],
  };
  const U = window.PCA_UNIT;
  U.turnSay = (t) => `大熊猫一会儿${t[0]}，一会儿${t[1]}。`;
  U.extraSay = [...U.turns.map(U.turnSay), ...U.body.map((b) => b[0]), ...U.diffs.map((d) => d[0]), ...U.diffs.map((d) => d[1]), "大熊猫在做什么？", "小猫真可爱！", "为什么呢？", "熊猫真舒服啊！", "动物园关门了", "周末去看大熊猫吧！"];
  /* the panda, 400 x 430; a pose picks eyes, mouth, arms, things and a movement */
  const N = "#20262b", W = "#ffffff", G = "#7db53c", D = "#4f8a20", P = "#f0567a", B = "#4ba3c7";
  const EYE = { open: `<circle cx="154" cy="148" r="12" fill="${W}"/><circle cx="246" cy="148" r="12" fill="${W}"/><circle cx="157" cy="150" r="6" fill="${N}"/><circle cx="243" cy="150" r="6" fill="${N}"/>`, shut: `<path d="M140 150q14 12 28 0M232 150q14 12 28 0" stroke="${W}" stroke-width="6" fill="none" stroke-linecap="round"/>`, happy: `<path d="M140 154q14-16 28 0M232 154q14-16 28 0" stroke="${W}" stroke-width="6" fill="none" stroke-linecap="round"/>` };
  const MOUTH = { calm: `<path d="M200 186v10q-14 14-26 4M200 196q14 14 26 4" stroke="${N}" stroke-width="6" fill="none" stroke-linecap="round"/>`, open: `<ellipse cx="200" cy="211" rx="24" ry="21" fill="${N}"/><path d="M182 218q18-14 36 0-6 14-18 14t-18-14z" fill="${P}"/>`, laugh: `<path d="M166 194h68q-4 36-34 36t-34-36z" fill="${N}"/><path d="M180 218q20-12 40 0-8 12-20 12t-20-12z" fill="${P}"/>`, sad: `<path d="M180 214q20-20 40 0" stroke="${N}" stroke-width="7" fill="none" stroke-linecap="round"/>` };
  const arm = (l, r) => `<path d="M106 268L${l}M294 268L${r}" stroke="${N}" stroke-width="58" stroke-linecap="round"/>`, DOWN = arm("86 336", "314 336");
  const stick = (a) => `<g transform="${a}"><path d="M-74 0h148" stroke="${G}" stroke-width="15" stroke-linecap="round"/><path d="M-26-8V8M26-8V8" stroke="${D}" stroke-width="5"/><path d="M70 0q18-30 44-26-8 26-44 26zM70 0q26 8 32 30-26-2-32-30z" fill="${D}"/></g>`;
  const POSE = {
    eat: ["open", "open", arm("86 336", "252 250") + stick("translate(232 226) rotate(-14)"), ""], sleep: ["shut", "calm", DOWN, "rotate(9 200 400)", `<path d="M326 62h26l-26 30h26M364 14h20l-20 22h20" stroke="${B}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`],
    climb: ["open", "calm", arm("52 196", "60 292"), "translate(26 -34) rotate(5 200 300)", "", `<path d="M58-40v520" stroke="${G}" stroke-width="30"/><path d="M42 60h32M42 190h32M42 320h32" stroke="${D}" stroke-width="7"/>`], jump: ["happy", "laugh", arm("50 190", "350 190"), "translate(0 -46)", "", `<ellipse cx="200" cy="418" rx="86" ry="10" fill="#b9cdd1"/>`],
    open: ["open", "open", DOWN, ""], look: ["open", "calm", DOWN, "translate(0 6)"], ball: ["happy", "laugh", arm("140 322", "260 322") + `<circle cx="200" cy="318" r="47" fill="${P}"/><path d="M155 306q45 26 90 0M200 271v94" stroke="${W}" stroke-width="7" fill="none"/>`, ""], drink: ["shut", "calm", arm("86 336", "246 256") + `<path d="M172 196h56l-7 62h-42z" fill="${B}"/><path d="M172 196h56l-2 14h-52z" fill="${W}"/>`, ""],
    stand: ["open", "laugh", arm("60 210", "340 210"), "translate(0 -22)"], lie: ["shut", "calm", DOWN, "translate(30 96) rotate(-72 200 250) scale(.86)"], laugh: ["happy", "laugh", DOWN, ""], cry: ["shut", "sad", DOWN, "translate(0 6)", `<path d="M138 178q-14 22 0 30 14-8 0-30zM262 178q-14 22 0 30 14-8 0-30z" fill="${B}"/><path d="M120 224q-10 16 0 22 10-6 0-22zM282 222q-10 16 0 22 10-6 0-22z" fill="${B}"/>`] };
  U.panda = (k) => { const [e, m, a, t, top = "", back = ""] = POSE[k]; return `<svg class="pd" viewBox="0 -40 420 480" role="img" aria-label="Gấu trúc">${back}<g transform="${t}"><ellipse cx="200" cy="312" rx="124" ry="104" fill="${W}"/><path d="M82 286q18-62 118-62t118 62q-60-30-118-30T82 286z" fill="${N}"/><ellipse cx="122" cy="392" rx="50" ry="36" fill="${N}"/><ellipse cx="278" cy="392" rx="50" ry="36" fill="${N}"/><ellipse cx="122" cy="396" rx="22" ry="15" fill="${P}"/><ellipse cx="278" cy="396" rx="22" ry="15" fill="${P}"/><circle cx="108" cy="68" r="40" fill="${N}"/><circle cx="292" cy="68" r="40" fill="${N}"/><ellipse cx="200" cy="148" rx="126" ry="104" fill="${W}"/><ellipse cx="150" cy="150" rx="31" ry="39" transform="rotate(24 150 150)" fill="${N}"/><ellipse cx="250" cy="150" rx="31" ry="39" transform="rotate(-24 250 150)" fill="${N}"/>${EYE[e]}<ellipse cx="200" cy="178" rx="17" ry="11" fill="${N}"/><circle cx="106" cy="192" r="15" fill="${P}" opacity=".45"/><circle cx="294" cy="192" r="15" fill="${P}" opacity=".45"/>${MOUTH[m]}${a}${top}</g></svg>`; };
})();
