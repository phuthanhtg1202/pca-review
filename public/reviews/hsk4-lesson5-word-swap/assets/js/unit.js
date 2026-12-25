/* HSK 4A Lesson 5, “不怕辣”和“怕不辣”. All content of the review page and the presentation. Source: 新HSK教程 4上, pages 47–58. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk4-lesson5-word-swap", course: "HSK 4A", lesson: "Bài 5",
      title: "“不怕辣”和“怕不辣”", titlePy: "“bú pà là” hé “pà bú là”", titleVi: "“Không sợ cay” và “sợ không cay”",
      hero: "不怕辣！", line: "Cùng ba chữ, đổi chỗ là đổi nghĩa. Bạn ăn cay cỡ nào?",
      about: "至少, 够, 各×各的, 等. Trang có ba chữ 不, 怕, 辣: chạm để đổi chỗ, nghĩa đổi theo và quả ớt đỏ dần lên. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#d9201a", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "the chilli plant, leaf green ground, one long chilli that turns red", navigation: "a row of chillies with green caps, one for each part", signature: "three big characters swap places, the meaning changes and the chilli gets redder", fonts: ["Sriracha","LXGW WenKai GB","Andika"], palette: ["#c8ea9a","#3c0b10","#d9201a","#3f8f3a","#ffffff"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "按": "àn", "尊": "zūn", "课文": "kè wén", "心": "xīn", "你们": "nǐ men", "大家": "dà jiā", "学生": "xué shēng", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "种": "zhòng", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "请问": "qǐng wèn", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "请": "qǐng", "妈妈": "mā ma", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "两个": "liǎng gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "两": "liǎng", "百": "bǎi", "书": "shū", "三": "sān", "六": "liù", "八": "bā", "今天": "jīn tiān", "喜欢": "xǐ huan", "不喜欢": "bù xǐ huan", "今": "jīn", "会": "huì", "菜": "cài", "新": "xīn", "真": "zhēn", "去": "qù", "哪儿": "nǎ r", "非常": "fēi cháng", "怎么": "zěn me", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "房间": "fáng jiān", "前": "qián", "能": "néng", "胡医生": "Hú yī shēng", "不能": "bù néng", "作": "zuò", "那": "nà", "玩": "wán", "边": "biān", "售货员": "shòu huò yuán", "钱": "qián", "少": "shǎo", "苹果": "píng guǒ", "贵": "guì", "穿": "chuān", "分": "fēn", "不太": "bú tài", "好吃": "hǎo chī", "两百": "liǎng bǎi", "这个": "zhè ge", "水": "shuǐ", "果": "guǒ", "中": "zhōng", "还是": "hái shì", "朋友": "péng you", "我们": "wǒ men", "中文": "Zhōng wén", "他": "tā", "还": "hái", "忙": "máng", "和": "hé", "爸爸": "bà ba", "没有": "méi yǒu", "呢": "ne", "做": "zuò", "饭": "fàn", "他们": "tā men", "坐": "zuò", "里": "li", "后": "hòu", "上": "shàng", "到": "dào", "吃饭": "chī fàn", "桌": "zhuō", "友": "yǒu", "朋": "péng", "时候": "shí hou", "什么时候": "shén me shí hou", "车": "chē", "睡": "shuì", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "不要": "bú yào", "学生们": "xué shēng men", "觉": "jiào", "开": "kāi", "高": "gāo", "半": "bàn", "下": "xià", "雨": "yǔ", "了": "le", "觉得": "jué de", "冷": "lěng", "雪": "xuě", "来": "lái", "回": "huí", "喝": "hē", "热": "rè", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "家月": "Jiā yuè", "四": "sì", "月": "yuè", "服务员": "fú wù yuán", "请坐": "qǐng zuò", "给": "gěi", "杯": "bēi", "茶": "chá", "饺子": "jiǎo zi", "太多了": "tài duō le", "天中": "Tiān zhōng", "陈": "Chén", "中国": "Zhōng guó", "国": "guó", "明天": "míng tiān", "年": "nián", "火车": "huǒ chē", "写": "xiě", "都": "dōu", "听": "tīng", "字": "zì", "火": "huǒ", "很多": "hěn duō", "请大家": "qǐng dà jiā", "同学们": "tóng xué men", "爱": "ài", "中国菜": "Zhōng guó cài", "小时": "xiǎo shí", "家人": "jiā rén", "时间": "shí jiān", "出去": "chū qù", "时": "shí", "点儿": "diǎn r", "名": "míng", "加": "jiā", "完": "wán", "谁": "shéi", "口": "kǒu", "一起": "yì qǐ", "现在": "xiàn zài", "分钟": "fēn zhōng", "家里": "jiā li", "钟": "zhōng", "只": "zhī", "游": "yóu", "间": "jiān", "帮": "bāng", "思": "si", "就": "jiù", "次": "cì", "已经": "yǐ jīng", "有时": "yǒu shí", "懂": "dǒng", "意思": "yì si", "是的": "shì de", "火车站": "huǒ chē zhàn", "过": "guò", "教": "jiào", "但": "dàn", "走": "zǒu", "起": "qǐ", "样": "yàng", "回来": "huí lái", "自己": "zì jǐ", "更": "gèng", "面": "miàn", "礼": "lǐ", "快": "kuài", "礼物": "lǐ wù", "准备": "zhǔn bèi", "刘爷爷": "Liú yé ye", "爸": "bà", "往": "wǎng", "得": "de", "比": "bǐ", "但是": "dàn shì", "门": "mén", "笑": "xiào", "下次": "xià cì", "还没": "hái méi", "开始": "kāi shǐ", "身": "shēn", "这么": "zhè me", "吃完": "chī wán", "条": "tiáo", "跟": "gēn", "服": "fú", "鱼": "yú", "疼": "téng", "着": "zhe", "慢": "màn", "身体": "shēn tǐ", "最": "zuì", "舒服": "shū fu", "吃点儿": "chī diǎn r", "说得": "shuō de", "儿": "ér", "出": "chū", "每": "měi", "每天": "měi tiān", "红": "hóng", "好喝": "hǎo hē", "虽然": "suī rán", "正": "zhèng", "站": "zhàn", "多了": "duō le", "网上": "wǎng shang", "慢慢": "màn màn", "网": "wǎng", "希望": "xī wàng", "上面": "shàng miàn", "可能": "kě néng", "告诉": "gào su", "小李": "Xiǎo Lǐ", "房": "fáng", "起来": "qǐ lái", "有意思": "yǒu yì si", "位": "wèi", "像": "xiàng", "长": "cháng", "以后": "yǐ hòu", "一条": "yì tiáo", "不到": "bú dào", "吃过": "chī guo", "的时候": "de shí hou", "车站": "chē zhàn", "真多": "zhēn duō", "客气": "kè qi", "太多": "tài duō", "肉": "ròu", "爱好": "ài hào", "米": "mǐ", "周": "zhōu", "半个": "bàn gè", "照": "zhào", "子": "zi", "年轻人": "nián qīng rén", "一雪": "Yī xuě", "中间": "zhōng jiān", "年轻": "nián qīng", "级": "jí", "又": "yòu", "办": "bàn", "先": "xiān", "平": "píng", "水平": "shuǐ píng", "越来越": "yuè lái yuè", "以前": "yǐ qián", "越": "yuè", "游戏": "yóu xì", "什": "shén", "么": "me", "刘": "Liú", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "我的": "wǒ de", "你的": "nǐ de", "校": "xiào", "常": "cháng", "习惯": "xí guàn", "认": "rèn", "到了": "dào le", "把": "bǎ", "说得对": "shuō de duì", "懂了": "dǒng le", "差不多": "chà bu duō", "作业": "zuò yè", "差": "chà", "办公室": "bàn gōng shì", "行": "xíng", "用": "yòng", "换": "huàn", "层": "céng", "自": "zì", "海": "hǎi", "一样": "yí yàng", "准": "zhǔn", "很好": "hěn hǎo", "十二": "shí èr", "现": "xiàn", "苹": "píng", "喜": "xǐ", "欢": "huān", "都行": "dōu xíng", "来说": "lái shuō", "为": "wèi", "室": "shì", "或者": "huò zhě", "同事": "tóng shì", "或": "huò", "春": "chūn", "选": "xuǎn", "听说": "tīng shuō", "比较": "bǐ jiào", "而": "ér", "而且": "ér qiě", "体": "tǐ", "不多": "bù duō", "变": "biàn", "图": "tú", "尝": "cháng", "鸡": "jī", "合适": "hé shì", "担": "dān", "担心": "dān xīn", "有名": "yǒu míng", "有人": "yǒu rén", "不同": "bù tóng", "尝尝": "cháng chang", "想吃": "xiǎng chī", "一点": "yì diǎn", "邻居": "lín jū", "客人": "kè rén", "然": "rán", "表": "biǎo", "视": "shì", "相": "xiàng", "只有": "zhǐ yǒu", "安": "ān", "安静": "ān jìng", "静": "jìng", "十二点": "shí èr diǎn", "节": "jié", "图书馆": "tú shū guǎn", "留学生": "liú xué shēng", "最后": "zuì hòu", "经": "jīng", "座": "zuò", "聊": "liáo", "如果": "rú guǒ", "这种": "zhè zhǒng", "不吃": "bù chī", "每年": "měi nián", "帮我": "bāng wǒ", "多吃": "duō chī", "周末": "zhōu mò", "其实": "qí shí", "全": "quán", "意": "yì", "留": "liú", "健康": "jiàn kāng", "认为": "rèn wéi", "留学": "liú xué", "比如": "bǐ rú", "喝茶": "hē chá", "全家": "quán jiā", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "春节": "Chūn jié", "爱吃": "ài chī", "碗": "wǎn", "羊肉": "yáng ròu", "羊": "yáng", "不甜": "bù tián", "裙子": "qún zi", "程": "chéng", "专": "zhuān", "更多": "gèng duō", "表现": "biǎo xiàn", "适应": "shì yìng", "于": "yú", "转": "zhuǎn", "甚至": "shèn zhì", "结账": "jié zhàng", "于是": "yú shì", "物": "wù", "馆": "guǎn", "顺": "shùn", "愉": "yú", "餐": "cān", "重": "zhòng", "往往": "wǎng wǎng", "雨停了": "yǔ tíng le", "停了": "tíng le", "停": "tíng", "算": "suàn", "愉快": "yú kuài", "鼠": "shǔ",
      "排队": "pái duì", "盐": "yán", "口味": "kǒu wèi", "不怕辣": "bú pà là", "怕不辣": "pà bú là", "辣不怕": "là bú pà", "不怕": "bú pà", "怕": "pà", "不辣": "bú là", "辣不辣": "là bu là", "辣是辣": "là shì là", "辣": "là", "辣的": "là de", "吃辣": "chī là", "两个月": "liǎng gè yuè", "没吃过": "méi chī guo", "水煮鱼": "shuǐ zhǔ yú", "油煮鱼": "yóu zhǔ yú", "看起来": "kàn qǐ lái", "更像": "gèng xiàng", "不像": "bú xiàng", "煮熟": "zhǔ shú", "做熟": "zuò shú", "熟": "shú", "倒上": "dào shàng", "倒水": "dào shuǐ", "倒": "dào", "辣椒油": "là jiāo yóu", "那一层": "nà yì céng", "一层": "yì céng", "一道": "yí dào", "这道": "zhè dào", "道": "dào", "多吃点儿": "duō chī diǎn r", "不要客气": "bú yào kè qi", "为你": "wèi nǐ", "不太敢": "bú tài gǎn", "不敢": "bù gǎn", "敢不敢": "gǎn bu gǎn", "肚子": "dù zi", "一换": "yí huàn", "变了": "biàn le", "够高的": "gòu gāo de", "够不够": "gòu bu gòu", "够": "gòu", "听懂": "tīng dǒng", "达不到": "dá bú dào", "达到": "dá dào", "不能算": "bù néng suàn", "只是": "zhǐ shì", "聚在一起": "jù zài yì qǐ", "辣子鸡": "là zi jī", "松鼠鳜鱼": "sōng shǔ guì yú", "红烧羊肉": "hóng shāo yáng ròu", "凉菜": "liáng cài", "凉了": "liáng le", "贵州": "Guì zhōu", "四川人": "Sì chuān rén", "酸汤米线": "suān tāng mǐ xiàn", "酸汤": "suān tāng", "边吃边聊": "biān chī biān liáo", "请客": "qǐng kè", "各付各的": "gè fù gè de", "各忙各的": "gè máng gè de", "各看各的": "gè kàn gè de", "各吃各的": "gè chī gè de", "各买各的": "gè mǎi gè de", "各回各的": "gè huí gè de", "各做各的": "gè zuò gè de", "各玩各的": "gè wán gè de", "各": "gè", "付完钱": "fù wán qián", "付钱": "fù qián", "转给": "zhuǎn gěi", "笑着": "xiào zhe", "坐得": "zuò de", "随意": "suí yì", "正式": "zhèng shì", "重视": "zhòng shì", "大小": "dà xiǎo", "坐下": "zuò xia", "坐下后": "zuò xia hòu", "老人": "lǎo rén", "照顾": "zhào gù", "尊重": "zūn zhòng", "两百名": "liǎng bǎi míng", "我校": "wǒ xiào", "见过面": "jiàn guo miàn", "聊过": "liáo guo", "熟悉": "shú xi", "加一点儿糖": "jiā yì diǎn r táng", "一点儿": "yì diǎn r", "糖": "táng", "甜": "tián", "开走": "kāi zǒu", "写完": "xiě wán", "十多分钟": "shí duō fēn zhōng", "有点儿": "yǒu diǎn r", "一瓶": "yì píng", "太咸": "tài xián", "太辣": "tài là", "一会儿": "yí huì r", "还给": "huán gěi", "八小时": "bā xiǎo shí", "一次": "yí cì", "不舒服": "bù shū fu", "半个小时": "bàn gè xiǎo shí", "不一样": "bù yí yàng", "十分钟": "shí fēn zhōng", "长大": "zhǎng dà", "换一换": "huàn yi huàn", "门口": "mén kǒu", "至少": "zhì shǎo", "专门": "zhuān mén", "中餐": "zhōng cān", "煮": "zhǔ", "油": "yóu", "辣椒": "là jiāo", "敢": "gǎn", "顺序": "shùn xù", "相同": "xiāng tóng", "不够": "bú gòu", "付": "fù", "聚餐": "jù cān", "酸": "suān", "聚": "jù", "午餐": "wǔ cān", "咸": "xián", "凉": "liáng", "汤": "tāng", "等": "děng", "座位": "zuò wèi", "普通": "pǔ tōng", "安排": "ān pái", "按照": "àn zhào", "年龄": "nián líng", "面对": "miàn duì", "主人": "zhǔ rén",
    },

    cast: {
      liuming: { zh: "刘明", vi: "Lưu Minh", image: "../_cast/assets/img/face-liuming.webp", voice: "zh-CN-YunyangNeural" },
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
      xiaoyu: { zh: "小语", vi: "Tiểu Ngữ", image: "../_cast/assets/img/face-xiaoyu.webp", voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "尝尝水煮鱼", tone: "cháng chang shuǐ zhǔ yú", title: "Nếm thử cá nấu ớt", say: "家月，你来中国至少两个月了，习惯吃中餐了吗？", map: "尝尝水煮鱼", app: "Bàn ăn",
        place: "Ở nhà Lưu Minh và Vương Nhất Tuyết, hai vợ chồng mời Bạch Gia Nguyệt và Lý Văn ăn cơm.", image: img("scene-1"), book: "Sách trang 48 đến 50",
        dialogue: [
          ["liuming", "家月，你来中国至少两个月了，习惯吃中餐了吗？", "Gia Nguyệt, em đến Trung Quốc ít nhất hai tháng rồi, quen ăn món Trung chưa?"],
          ["jiayue", "习惯了，而且我很喜欢吃中国菜。", "Em quen rồi ạ, mà em còn rất thích món Trung Quốc."],
          ["yixue", "你还没吃过水煮鱼吧？这是我专门为你做的。", "Em chưa ăn cá \"nấu nước\" bao giờ nhỉ? Món này chị làm riêng cho em đấy."],
          ["jiayue", "看起来不像水煮鱼，更像“油煮鱼”。", "Trông không giống cá nấu nước, giống \"cá nấu dầu\" hơn ạ."],
          ["yixue", "这道菜是先用水把鱼煮熟，最后再倒上辣椒油，其实只有最上面那一层是油。你尝尝，对你来说辣不辣？", "Món này luộc chín cá bằng nước trước, cuối cùng mới rưới dầu ớt lên, thật ra chỉ có lớp trên cùng là dầu. Em nếm đi, có cay với em không?"],
          ["jiayue", "辣是辣，但是非常好吃！", "Cay thì cay thật, nhưng ngon lắm ạ!"],
          ["yixue", "那你多吃点儿，不要客气。", "Vậy ăn nhiều vào, đừng khách sáo."],
        ],
        words: [
          { zh: "辣", py: "là", pos: "tính từ", vi: "cay", en: "spicy", hv: "lạt", image: img("w-la"), ex: [["这个菜太辣了！", "Món này cay quá!"]] },
          { zh: "至少", py: "zhìshǎo", pos: "phó từ", vi: "ít nhất", en: "at least", hv: "chí thiểu", image: img("w-zhishao"), ex: [["他每天至少睡八小时。", "Mỗi ngày cậu ấy ngủ ít nhất tám tiếng."]] },
          { zh: "专门", py: "zhuānmén", pos: "phó từ, tính từ", vi: "riêng, chuyên", en: "on purpose; special", hv: "chuyên môn", image: img("w-zhuanmen"), ex: [["这是专门为你准备的。", "Cái này chuẩn bị riêng cho bạn."]] },
          { zh: "熟", py: "shú", pos: "tính từ", vi: "chín; quen", en: "cooked; familiar", hv: "thục", image: img("w-shu"), ex: [["鱼煮熟了。", "Cá luộc chín rồi."]] },
          { zh: "中餐", py: "zhōngcān", pos: "danh từ", vi: "món Trung Quốc", en: "Chinese meal", hv: "trung xan", image: img("w-zhongcan"), ex: [["我喜欢吃中餐。", "Tôi thích ăn món Trung Quốc."]] },
          { zh: "煮", py: "zhǔ", pos: "động từ", vi: "luộc, nấu", en: "boil", hv: "chử", image: img("w-zhu"), ex: [["妈妈在煮饺子。", "Mẹ đang luộc sủi cảo."]] },
          { zh: "油", py: "yóu", pos: "danh từ", vi: "dầu", en: "oil", hv: "du", image: img("w-you"), ex: [["家里没有油了。", "Nhà hết dầu rồi."]] },
          { zh: "道", py: "dào", pos: "lượng từ", vi: "món (ăn)", en: "(for dishes)", hv: "đạo", image: img("w-dao"), ex: [["我们点了三道菜。", "Chúng tôi gọi ba món."]] },
          { zh: "倒", py: "dào", pos: "động từ", vi: "rót, đổ", en: "pour", hv: "đảo", image: img("w-dao2"), ex: [["请帮我倒杯水。", "Rót giúp tôi cốc nước."]] },
          { zh: "辣椒", py: "làjiāo", pos: "danh từ", vi: "ớt", en: "chili pepper", hv: "lạt tiêu", image: img("w-lajiao"), ex: [["这种辣椒很小，但是很辣。", "Loại ớt này nhỏ nhưng rất cay."]] },
        ],
        grammar: [
          { title: "至少……: ít nhất …", formula: ["至少 + số lượng"], image: img("w-zhishao"),
            vi: "Không ít hơn số ấy, có thể còn nhiều hơn.",
            arrows: [
              { from: "你来中国两个多月了。", to: "你来中国至少两个月了。", why: "Hai tháng hoặc hơn." },
              { from: "每年来两百名留学生，有时更多。", to: "每年至少有两百名留学生。", why: "至少 đứng trước 有 hoặc trước số." },
              { from: "他睡八小时至少。", to: "他至少睡八小时。", why: "至少 không đứng cuối câu.", fix: true },
            ],
            ex: [["我们虽然没有见过面，但至少在网上聊过很多次，也算比较熟悉了。", "Tuy chưa gặp mặt nhưng ít nhất chúng tôi đã nói chuyện trên mạng nhiều lần, coi như khá quen rồi."]],
            build: [["他", "cậu ấy"], ["每天", "mỗi ngày"], ["至少", "ít nhất"], ["睡八小时。", "ngủ tám tiếng"]], buildVi: "Mỗi ngày cậu ấy ngủ ít nhất tám tiếng.",
          },
        ],
        strokes: ["辣", "熟"],
      },
      {
        id: "2", time: "课文 2", zh: "不怕辣，怕不辣", tone: "bú pà là, pà bú là", title: "Đổi chỗ là đổi nghĩa", say: "中文真有意思，相同的字，顺序一换，意思就变了。", map: "不怕辣，怕不辣", app: "Ba chữ",
        place: "Vừa ăn vừa trò chuyện ở nhà Lưu Minh và Vương Nhất Tuyết.", image: img("scene-2"), book: "Sách trang 50 và 51",
        dialogue: [
          ["yixue", "我听李文说，你现在也爱吃辣了？", "Chị nghe Lý Văn nói giờ em cũng thích ăn cay rồi?"],
          ["jiayue", "是的，来中国以后，我越来越喜欢吃辣了。", "Vâng, từ khi đến Trung Quốc em ngày càng thích ăn cay."],
          ["yixue", "我们以前不太敢吃辣，吃完可能会肚子不舒服，不过现在也慢慢适应了。", "Trước đây nhà chị không dám ăn cay lắm, ăn xong có khi khó chịu bụng, nhưng giờ cũng dần quen rồi."],
          ["liuming", "对，我们现在都不怕辣了。家月，你是“不怕辣”还是“怕不辣”？", "Đúng, giờ nhà mình đều không sợ cay nữa. Gia Nguyệt, em \"không sợ cay\" hay \"sợ không cay\"?"],
          ["jiayue", "中文真有意思，相同的字，顺序一换，意思就变了。", "Tiếng Trung hay thật, cùng những chữ ấy, đổi thứ tự là đổi nghĩa."],
          ["liwen", "你的中文水平够高的，这都听懂了！你说得对，“不怕辣”是说不怕吃辣的菜，“怕不辣”是担心菜还不够辣呢。", "Tiếng Trung của cậu giỏi thật, thế mà cũng hiểu! Cậu nói đúng, \"không sợ cay\" là không sợ ăn món cay, \"sợ không cay\" là lo món chưa đủ cay."],
          ["jiayue", "我还达不到“怕不辣”的水平，甚至也不能算“不怕辣”，只是喜欢吃辣。", "Em chưa đạt đến trình \"sợ không cay\", thậm chí cũng chưa tính là \"không sợ cay\", chỉ là thích ăn cay thôi ạ."],
        ],
        words: [
          { zh: "够", py: "gòu", pos: "phó từ, động từ", vi: "đủ; thật là", en: "enough; really", hv: "cú", image: img("w-gou"), ex: [["四个菜够了。", "Bốn món là đủ rồi."]] },
          { zh: "敢", py: "gǎn", pos: "động từ", vi: "dám", en: "dare", hv: "cảm", image: img("w-gan"), ex: [["我不敢吃辣。", "Tôi không dám ăn cay."]] },
          { zh: "顺序", py: "shùnxù", pos: "danh từ", vi: "thứ tự", en: "order", hv: "thuận tự", image: img("w-shunxu"), ex: [["请按顺序坐。", "Xin ngồi theo thứ tự."]] },
          { zh: "达到", py: "dádào", pos: "động từ", vi: "đạt đến", en: "reach; achieve", hv: "đạt đáo", image: img("w-dadao"), ex: [["她达到了四级水平。", "Cô ấy đạt trình độ cấp bốn."]] },
          { zh: "肚子", py: "dùzi", pos: "danh từ", vi: "bụng", en: "belly", hv: "đỗ tử", image: img("w-duzi"), ex: [["我肚子疼。", "Tôi đau bụng."]] },
          { zh: "相同", py: "xiāngtóng", pos: "tính từ", vi: "giống nhau", en: "same", hv: "tương đồng", image: img("w-xiangtong"), ex: [["我们的爱好相同。", "Sở thích của chúng tôi giống nhau."]] },
          { zh: "不够", py: "búgòu", pos: "phó từ, động từ", vi: "không đủ, chưa đủ", en: "not enough", hv: "bất cú", image: img("w-bugou"), ex: [["时间不够了。", "Không đủ thời gian nữa rồi."]] },
        ],
        grammar: [
          { title: "够: đủ; thật là …", formula: ["够 + tính từ + 的 / (不)够 + tính từ"], image: img("w-gou"),
            vi: "够……的 là khen \"… thật đấy\". 够, 不够 là đủ hay chưa đủ.",
            arrows: [
              { from: "你的中文水平很高！", to: "你的中文水平够高的！", why: "Khen khi trò chuyện." },
              { from: "菜不太甜。再加一点儿糖。", to: "还不够甜，再加一点儿糖吧。", why: "Chưa đủ ngọt." },
              { from: "四个菜够的了？", to: "四个菜够不够？", why: "Hỏi: 够不够.", fix: true },
            ],
            ex: [["明天请家月和李文来家里吃饭，四个菜够不够？", "Mai mời Gia Nguyệt và Lý Văn đến nhà ăn cơm, bốn món có đủ không?"]],
          },
        ],
        strokes: ["够", "敢"],
      },
      {
        id: "3", time: "课文 3", zh: "周末聚餐", tone: "zhōu mò jù cān", title: "Bữa trưa cuối tuần", say: "结账时，李文想请客，但大家觉得还是各付各的更合适。", map: "周末聚餐", app: "Nhà hàng",
        place: "Ở nhà hàng, Bạch Gia Nguyệt, Trần Thiên Trung, Lý Văn và Annie ăn trưa cùng nhau.", image: img("scene-3"), book: "Sách trang 52 và 53", letter: "bài đọc",
        dialogue: [
          ["xiaoyu", "周末，白家月、陈天中、李文和安妮聚在一起吃午餐。白家月想吃辣的，要了辣子鸡；陈天中爱吃甜的，想尝尝松鼠鳜鱼；", "Cuối tuần, Bạch Gia Nguyệt, Trần Thiên Trung, Lý Văn và Annie tụ tập ăn trưa. Bạch Gia Nguyệt muốn ăn cay, gọi gà xào ớt; Trần Thiên Trung thích ngọt, muốn nếm cá quế hình sóc;"],
          ["xiaoyu", "李文更喜欢吃咸的，选了红烧羊肉和一道凉菜；安妮听说贵州酸汤很有名，点了酸汤米线。他们边吃边聊，非常愉快。", "Lý Văn thích ăn mặn hơn, chọn thịt cừu kho và một món nguội; Annie nghe nói canh chua Quý Châu nổi tiếng nên gọi bún canh chua. Họ vừa ăn vừa trò chuyện, rất vui."],
          ["xiaoyu", "结账时，李文想请客，但大家觉得还是各付各的更合适。于是，李文付完钱后，大家把钱转给了他，还笑着说下次再一起聚餐。", "Lúc tính tiền, Lý Văn muốn mời, nhưng mọi người thấy ai trả phần nấy vẫn hợp hơn. Thế là Lý Văn trả xong, mọi người chuyển tiền cho cậu, còn cười bảo lần sau lại tụ tập ăn nữa."],
        ],
        words: [
          { zh: "各", py: "gè", pos: "phó từ, đại từ", vi: "mỗi, ai … nấy", en: "each", hv: "các", image: img("w-ge"), ex: [["我们各有各的爱好。", "Chúng tôi mỗi người một sở thích."]] },
          { zh: "付", py: "fù", pos: "động từ", vi: "trả (tiền)", en: "pay", hv: "phó", image: img("w-fu"), ex: [["我来付钱吧。", "Để tôi trả tiền."]] },
          { zh: "聚餐", py: "jùcān", pos: "động từ", vi: "ăn uống tụ tập", en: "dine together", hv: "tụ xan", image: img("w-jucan"), ex: [["我们周末聚餐。", "Cuối tuần chúng tôi ăn uống tụ tập."]] },
          { zh: "酸", py: "suān", pos: "tính từ", vi: "chua", en: "sour", hv: "toan", image: img("w-suan"), ex: [["这个苹果很酸。", "Quả táo này rất chua."]] },
          { zh: "聚", py: "jù", pos: "động từ", vi: "tụ họp", en: "get together", hv: "tụ", image: img("w-ju"), ex: [["春节全家人聚在一起。", "Tết cả nhà tụ họp bên nhau."]] },
          { zh: "午餐", py: "wǔcān", pos: "danh từ", vi: "bữa trưa", en: "lunch", hv: "ngọ xan", image: img("w-wucan"), ex: [["午餐十二点开始。", "Bữa trưa bắt đầu lúc mười hai giờ."]] },
          { zh: "咸", py: "xián", pos: "tính từ", vi: "mặn", en: "salty", hv: "hàm", image: img("w-xian"), ex: [["汤有点儿咸。", "Canh hơi mặn."]] },
          { zh: "凉", py: "liáng", pos: "tính từ", vi: "nguội, mát", en: "cold; cool", hv: "lương", image: img("w-liang"), ex: [["菜凉了，快吃吧。", "Đồ ăn nguội rồi, ăn nhanh đi."]] },
          { zh: "汤", py: "tāng", pos: "danh từ", vi: "canh, súp", en: "soup", hv: "thang", image: img("w-tang"), ex: [["妈妈做的汤很好喝。", "Canh mẹ nấu rất ngon."]] },
        ],
        grammar: [
          { title: "各×各的: ai … việc nấy", formula: ["người", "各 động từ 各的", "(danh từ)"], image: img("w-ge"),
            vi: "Mỗi người tự làm phần mình, không ảnh hưởng nhau.",
            arrows: [
              { from: "你付你的。我付我的。", to: "我们各付各的。", why: "Ai trả phần nấy." },
              { from: "大家都看自己的书。", to: "大家各看各的书。", why: "Thêm danh từ ở cuối cũng được." },
              { from: "我们各付钱各的。", to: "我们各付各的钱。", why: "Danh từ đứng sau 各的.", fix: true },
            ],
            ex: [["在图书馆里，大家都很安静，各看各的书。", "Trong thư viện mọi người đều yên lặng, ai đọc sách người nấy."]],
          },
        ],
        strokes: ["各", "酸"],
      },
      {
        id: "4", time: "课文 4", zh: "餐桌上的座位", tone: "cān zhuō shàng de zuò wèi", title: "Ngồi ở đâu?", say: "如果聚餐时有老人，年轻人要等老人坐下后再坐。", map: "餐桌上的座位", app: "Bàn tròn",
        place: "Bài đọc về cách xếp chỗ ngồi trên bàn ăn Trung Quốc.", image: img("scene-4"), book: "Sách trang 54 và 55", letter: "bài đọc",
        dialogue: [
          ["xiaoyu", "今天吃饭的时候，大家坐得比较随意。李文告诉白家月，在中国，正式聚餐和普通聚餐不同，", "Hôm nay lúc ăn mọi người ngồi khá tự do. Lý Văn kể với Bạch Gia Nguyệt rằng ở Trung Quốc, tiệc trang trọng khác với bữa ăn bình thường,"],
          ["xiaoyu", "正式聚餐时人们比较重视座位的安排，比如可以按照年龄大小来安排，年龄比较大的客人往往会坐在中间或者面对门口的座位。", "trong tiệc trang trọng người ta khá coi trọng việc xếp chỗ, ví dụ xếp theo tuổi tác, khách lớn tuổi thường ngồi giữa hoặc ngồi chỗ đối diện cửa."],
          ["xiaoyu", "大家坐下时，主人会请客人先坐。如果聚餐时有老人，年轻人要等老人坐下后再坐。", "Lúc ngồi xuống, chủ nhà mời khách ngồi trước. Nếu có người già, người trẻ phải đợi người già ngồi xuống rồi mới ngồi."],
          ["xiaoyu", "白家月听后觉得很有意思，她认为这么做是照顾客人、尊重老人的表现。", "Bạch Gia Nguyệt nghe xong thấy rất thú vị, cô cho rằng làm vậy thể hiện sự quan tâm đến khách và tôn trọng người già."],
        ],
        words: [
          { zh: "等", py: "děng", pos: "giới từ", vi: "đợi đến khi", en: "till", hv: "đẳng", image: img("w-deng"), ex: [["等雨停了，我们再走。", "Đợi mưa tạnh rồi mình hãy đi."]] },
          { zh: "尊重", py: "zūnzhòng", pos: "động từ", vi: "tôn trọng", en: "respect", hv: "tôn trọng", image: img("w-zunzhong"), ex: [["我们要尊重老人。", "Chúng ta phải tôn trọng người già."]] },
          { zh: "座位", py: "zuòwèi", pos: "danh từ", vi: "chỗ ngồi", en: "seat", hv: "toạ vị", image: img("w-zuowei"), ex: [["这个座位有人吗？", "Chỗ này có ai ngồi chưa?"]] },
          { zh: "正式", py: "zhèngshì", pos: "tính từ", vi: "trang trọng, chính thức", en: "formal", hv: "chính thức", image: img("w-zhengshi"), ex: [["他穿得很正式。", "Anh ấy ăn mặc rất trang trọng."]] },
          { zh: "随意", py: "suíyì", pos: "tính từ", vi: "tuỳ ý, thoải mái", en: "as one pleases", hv: "tuỳ ý", image: img("w-suiyi"), ex: [["大家随意坐。", "Mọi người cứ ngồi thoải mái."]] },
          { zh: "普通", py: "pǔtōng", pos: "tính từ", vi: "bình thường, phổ thông", en: "ordinary", hv: "phổ thông", image: img("w-putong"), ex: [["这是一条普通的裙子。", "Đây là một chiếc váy bình thường."]] },
          { zh: "重视", py: "zhòngshì", pos: "động từ", vi: "coi trọng", en: "attach importance to", hv: "trọng thị", image: img("w-zhongshi"), ex: [["他很重视健康。", "Anh ấy rất coi trọng sức khoẻ."]] },
          { zh: "安排", py: "ānpái", pos: "động từ", vi: "sắp xếp", en: "arrange", hv: "an bài", image: img("w-anpai"), ex: [["我来安排时间。", "Để tôi sắp xếp thời gian."]] },
          { zh: "按照", py: "ànzhào", pos: "giới từ", vi: "theo, căn cứ theo", en: "according to", hv: "án chiếu", image: img("w-anzhao"), ex: [["请按照顺序排队。", "Xin xếp hàng theo thứ tự."]] },
          { zh: "年龄", py: "niánlíng", pos: "danh từ", vi: "tuổi tác", en: "age", hv: "niên linh", image: img("w-nianling"), ex: [["我们年龄差不多。", "Chúng tôi trạc tuổi nhau."]] },
          { zh: "面对", py: "miànduì", pos: "động từ", vi: "đối diện", en: "face", hv: "diện đối", image: img("w-miandui"), ex: [["我的房间面对大海。", "Phòng tôi nhìn ra biển."]] },
          { zh: "主人", py: "zhǔrén", pos: "danh từ", vi: "chủ nhà", en: "host", hv: "chủ nhân", image: img("w-zhuren"), ex: [["主人请我们喝茶。", "Chủ nhà mời chúng tôi uống trà."]] },
        ],
        grammar: [
          { title: "等……再 / 就……: đợi … rồi mới …", formula: ["等 + việc hoặc lúc", "người", "再 / 就 + việc sau"], image: img("w-deng"),
            vi: "Đặt mốc: phải đến lúc ấy thì việc sau mới xảy ra.",
            arrows: [
              { from: "老人先坐下。年轻人再坐。", to: "年轻人要等老人坐下后再坐。", why: "Chờ xong việc một." },
              { from: "我写完作业。我跟你出去玩。", to: "等我写完作业，再跟你出去玩。", why: "等 đứng đầu câu." },
              { from: "我写完作业等，跟你出去玩。", to: "等我写完作业，再跟你出去玩。", why: "等 đứng trước việc phải chờ.", fix: true },
            ],
            ex: [["等我们到火车站的时候，火车已经开走了。", "Đợi đến lúc chúng tôi tới ga thì tàu đã chạy mất rồi."]],
          },
        ],
        chain: { frame: "等___，我们再吃饭。", vi: "Đợi … rồi mình hãy ăn.", title: "Đợi đến khi nào?", items: [["爸爸回来", "Đợi bố về rồi mình hãy ăn."], ["客人都到了", "Đợi khách đến đủ rồi mình hãy ăn."], ["鱼煮熟了", "Đợi cá chín rồi mình hãy ăn."]] },
        fill: [
          ["这道菜看起来太辣了，我不___吃。", "敢", "Món này trông cay quá, tôi không dám ăn."],
          ["这是我___为你准备的礼物，希望你喜欢。", "专门", "Đây là món quà tôi chuẩn bị riêng cho bạn, mong bạn thích."],
          ["请问，这个___有人吗？", "座位", "Xin hỏi, chỗ này có ai ngồi chưa?"],
          ["你们怎么还不吃？一会儿菜都___了。", "凉", "Sao mọi người còn chưa ăn? Lát nữa đồ ăn nguội hết."],
          ["人们越来越___身体健康了。", "重视", "Mọi người ngày càng coi trọng sức khoẻ."],
        ],
        look: [
          { image: img("look-1"), zh: "今天的___真多！", a: "午餐", vi: "Bữa trưa hôm nay nhiều món thật!" },
          { image: img("look-2"), zh: "这道菜看起来很___。", a: "辣", vi: "Món này trông rất cay." },
          { image: img("look-3"), zh: "天冷的时候，喝碗热___很舒服。", a: "汤", vi: "Trời lạnh, uống bát canh nóng rất dễ chịu." },
          { image: img("look-4"), zh: "年轻人请老人坐___的座位。", a: "面对门口", vi: "Người trẻ mời người già ngồi chỗ đối diện cửa." },
        ],
        pairTitle: "Mời bạn Trung Quốc đến nhà ăn cơm",
        pair: [["你敢吃辣吗？", "Bạn dám ăn cay không?"], ["敢！我不怕辣，怕不辣。", "Dám! Mình không sợ cay, chỉ sợ không cay."], ["那四个菜够不够？", "Vậy bốn món có đủ không?"], ["够了！等大家都到了，我们再开始吃吧。", "Đủ rồi! Đợi mọi người đến đủ rồi mình hãy bắt đầu ăn."]],
        strokes: ["尊", "座"],
      },
    ],

    walk: {
      intro: "Bữa tiệc có sáu món. Mỗi câu đúng là được nếm một món.", got: "Ngon quá!",
      stops: [
        { time: "Ngoài cửa", vi: "Hỏi bạn đã quen ăn món Trung chưa.", a: "你习惯吃中餐了吗？", o: ["你吃中餐习惯吗了？","中餐习惯吃你了吗？"] },
        { time: "Trong bếp", vi: "Nói mỗi ngày mình ngủ ít nhất tám tiếng.", a: "我每天至少睡八小时。", o: ["我每天睡八小时至少。","至少我八小时每天睡。"] },
        { time: "Bàn ăn", vi: "Nếm canh và nói chưa đủ ngọt.", a: "还不够甜。", o: ["还够不甜。","不还甜够。"] },
        { time: "Quầy tính tiền", vi: "Đề nghị ai trả phần nấy.", a: "我们各付各的吧。", o: ["我们各的付各吧。","我们付各各的吧。"] },
        { time: "Phòng tiệc", vi: "Mời người già ngồi trước rồi mình mới ngồi.", a: "等老人坐下后，我们再坐。", o: ["我们再坐，老人坐下等后。","老人等坐下后再，我们坐。"] },
        { time: "Lúc chia tay", vi: "Nói mình không sợ cay.", a: "我不怕辣。", o: ["我辣怕不。","我怕辣不。"] },
      ],
      all: "Nếm đủ sáu món rồi. Bạn đúng là không sợ cay!", some: "Mới nếm {n} món. Ăn thêm một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Nói con số thấp nhất.", "我来中国至少两个月了。"],
      ["Khen giỏi thật đấy.", "你的中文水平够高的！"],
      ["Tả mùi vị món ăn.", "这道菜又酸又辣。"],
      ["Chia tiền sau bữa ăn.", "我们各付各的吧。"],
      ["Nói đợi việc này rồi mới việc kia.", "等老人坐下后，我们再坐。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Cậu ấy ngủ ít nhất tám tiếng.", a: "他至少睡八小时。", o: ["他睡八小时至少。","至少他八小时睡。"] },
      { id: "q2", l: 1, mode: "listen", say: "这道菜是我专门为你做的。", q: "Nghe. Món này nấu cho ai?", a: "nấu riêng cho bạn", o: ["nấu cho cả nhà","mua ở quán"] },
      { id: "q3", l: 1, mode: "order", q: "Tôi thích ăn món Trung Quốc.", a: ["我","很喜欢","吃","中餐。"] },
      { id: "q4", l: 1, mode: "mc", q: "先用水把鱼___熟，再倒上辣椒油。", a: "煮", o: ["倒","道"] },
      { id: "q5", l: 1, mode: "tone", say: "辣椒", q: "Nghe và chọn pinyin đúng.", a: "làjiāo", o: ["lājiào","làjiáo"] },
      { id: "q6", l: 1, mode: "tf", q: "白家月觉得水煮鱼不好吃。", a: "Sai", why: "她说辣是辣，但是非常好吃。" },
      { id: "q7", l: 1, mode: "mc", q: "家里没有___了，你去买一瓶吧。", a: "油", o: ["熟","辣"] },
      { id: "q8", l: 2, mode: "mc", q: "Tiếng Trung của bạn giỏi thật đấy!", a: "你的中文水平够高的！", o: ["你的中文水平高够的！","够你的中文水平高！"] },
      { id: "q9", l: 2, mode: "listen", say: "我们以前不太敢吃辣。", q: "Nghe. Trước đây họ thế nào?", a: "không dám ăn cay lắm", o: ["rất thích ăn cay","không thích ăn cá"] },
      { id: "q10", l: 2, mode: "order", q: "Sở thích của chúng tôi giống nhau.", a: ["我们","的爱好","相同。"] },
      { id: "q11", l: 2, mode: "mc", q: "“怕不辣”是说：___。", a: "担心菜不够辣", o: ["不敢吃辣的菜","不喜欢辣椒"] },
      { id: "q12", l: 2, mode: "tone", say: "顺序", q: "Nghe và chọn pinyin đúng.", a: "shùnxù", o: ["shúnxù","shùnxū"] },
      { id: "q13", l: 2, mode: "tf", q: "同样的字，顺序换了，意思也会变。", a: "Đúng" },
      { id: "q14", l: 2, mode: "mc", q: "时间不___了，我们快走吧。", a: "够", o: ["敢","达到"] },
      { id: "q15", l: 3, mode: "mc", q: "Mình ai trả phần nấy nhé.", a: "我们各付各的吧。", o: ["我们各的付各吧。","各我们付的各吧。"] },
      { id: "q16", l: 3, mode: "listen", say: "安妮点了酸汤米线。", q: "Nghe. Annie gọi món gì?", a: "bún canh chua", o: ["gà xào ớt","thịt cừu kho"] },
      { id: "q17", l: 3, mode: "order", q: "Tết cả nhà tụ họp bên nhau.", a: ["春节","全家人","聚在","一起。"] },
      { id: "q18", l: 3, mode: "mc", q: "这个汤盐太多了，很___。", a: "咸", o: ["酸","凉"] },
      { id: "q19", l: 3, mode: "tone", say: "聚餐", q: "Nghe và chọn pinyin đúng.", a: "jùcān", o: ["jūcān","jùcàn"] },
      { id: "q20", l: 3, mode: "tf", q: "最后李文请大家吃饭，大家没给钱。", a: "Sai", why: "大家把钱转给了李文，各付各的。" },
      { id: "q21", l: 3, mode: "mc", q: "快吃吧，菜都___了。", a: "凉", o: ["付","聚"] },
      { id: "q22", l: 4, mode: "mc", q: "Đợi tôi làm xong bài rồi đi chơi với bạn.", a: "等我写完作业，再跟你出去玩。", o: ["我写完作业等，跟你出去玩。","我等跟你出去玩，再写完作业。"] },
      { id: "q23", l: 4, mode: "listen", say: "主人会请客人先坐。", q: "Nghe. Ai ngồi trước?", a: "khách", o: ["chủ nhà","trẻ em"] },
      { id: "q24", l: 4, mode: "order", q: "Chúng ta phải tôn trọng người già.", a: ["我们","要","尊重","老人。"] },
      { id: "q25", l: 4, mode: "mc", q: "这个___有人吗？我可以坐吗？", a: "座位", o: ["年龄","主人"] },
      { id: "q26", l: 4, mode: "tone", say: "安排", q: "Nghe và chọn pinyin đúng.", a: "ānpái", o: ["ánpāi","ānpài"] },
      { id: "q27", l: 4, mode: "tf", q: "年龄大的客人往往坐在面对门口的座位。", a: "Đúng" },
      { id: "q28", l: 4, mode: "mc", q: "今天是朋友聚会，大家坐得很___。", a: "随意", o: ["正式","重视"] },
    ],

    /* the same three characters: order, meaning, a sentence, Vietnamese, heat 1–3 */
    swaps: [["不怕辣", "không sợ cay", "四川人说：“不怕辣！”", "Người Tứ Xuyên nói: cay cũng ăn được.", 1], ["辣不怕", "cay cũng chẳng sợ", "多辣都行，辣不怕！", "Cay cỡ nào cũng được, cay chẳng sợ!", 2], ["怕不辣", "sợ không cay", "这个菜够辣吗？我怕不辣！", "Món này đủ cay chưa? Tôi chỉ sợ không cay!", 3]],
    eachs: [["结账的时候", "各付各的", "Lúc tính tiền: ai trả phần nấy."], ["到了办公室", "各忙各的", "Đến văn phòng: ai bận việc nấy."], ["在图书馆里", "各看各的书", "Trong thư viện: ai đọc sách người nấy."], ["口味不一样", "各吃各的", "Khẩu vị khác nhau: ai ăn món nấy."]],
    seats: [["年龄大的客人坐在哪儿？", "年龄大的客人坐在面对门口的座位。", "Khách lớn tuổi ngồi chỗ đối diện cửa.", [0, 1, 7]], ["谁先坐？", "主人请客人先坐。", "Chủ nhà mời khách ngồi trước.", [0, 1, 7, 2, 6]], ["年轻人什么时候坐？", "年轻人等老人坐下后再坐。", "Người trẻ đợi người già ngồi xuống rồi mới ngồi.", [0, 1, 2, 3, 4, 5, 6, 7]]],
  };
  const U = window.PCA_UNIT;
  U.eachSay = (t) => `${t[0]}，${t[1]}。`;
  U.extraSay = [...U.swaps.map((r) => r[0]), ...U.swaps.map((r) => r[2]), ...U.eachs.map(U.eachSay), ...U.seats.flatMap((r) => [r[0], r[1]]), "你怕不怕辣？", "多吃点儿！", "不怕辣！", "各付各的！", "请坐！", "下次再聚餐！"];
  /* one long chilli; the red fills it from the tip as the heat goes up */
  U.chilli = (h) => { const P = "M96 92C70 170 120 268 300 318C470 364 700 330 868 214C884 203 878 188 860 192C700 226 540 214 420 166C330 130 290 66 214 48C160 36 112 48 96 92Z";
    return `<svg class="ch" viewBox="0 0 960 380" aria-hidden="true"><defs><clipPath id="chp"><path d="${P}"/></clipPath></defs><path d="${P}" fill="#8cc152"/><g clip-path="url(#chp)"><rect class="hot" x="0" y="0" width="960" height="380" fill="#d9201a" style="transform:scaleX(${[.06, .4, .68, 1][h]})"/><path d="M170 96C230 180 400 262 640 250" stroke="#fff" stroke-opacity=".45" stroke-width="20" fill="none" stroke-linecap="round"/></g><path d="${P}" fill="none" stroke="#3c0b10" stroke-width="7" stroke-linejoin="round"/><path d="M96 98C116 126 150 96 172 112C186 90 216 92 222 52C190 34 176 30 160 34C150 10 118-2 84 8C78 10 78 22 86 24C106 26 118 36 122 46C108 56 98 74 96 98Z" fill="#3f8f3a" stroke="#3c0b10" stroke-width="7" stroke-linejoin="round"/></svg>`; };
  /* the round table from above: seat 0 faces the door */
  U.table = (on, st) => { const c = Array.from({ length: 8 }, (_, i) => { const a = (i * 45 - 90) * Math.PI / 180; return [300 + 178 * Math.cos(a), 236 + 178 * Math.sin(a)]; });
    return `<svg class="tb8" viewBox="0 0 600 560" aria-hidden="true"><path d="M14 500h206M380 500h206" stroke="#3c0b10" stroke-width="16" stroke-linecap="round"/><path d="M220 500a160 160 0 0 1 113-153" stroke="#3c0b10" stroke-width="5" fill="none" stroke-dasharray="4 12" stroke-linecap="round"/>${c.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="42" fill="${on.includes(i) ? ([0, 1, 7].includes(i) ? "#d9201a" : "#ffcf3f") : "#fff"}" stroke="#3c0b10" stroke-width="6"/>`).join("")}<circle cx="300" cy="236" r="128" fill="#fff" stroke="#3c0b10" stroke-width="7"/><circle cx="300" cy="236" r="78" fill="#fdf1c9" stroke="#3c0b10" stroke-width="4"/>${[[300, 200, "#d9201a"], [262, 256, "#3f8f3a"], [340, 256, "#f0a33a"]].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="25" fill="${f}" stroke="#3c0b10" stroke-width="4"/>`).join("")}</svg>`; };
})();
