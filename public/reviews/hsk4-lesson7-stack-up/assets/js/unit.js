/* HSK 4A Lesson 7, 在工作中学习. All content of the review page and the presentation. Source: 新HSK教程 4上, pages 71–82. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk4-lesson7-stack-up", course: "HSK 4A", lesson: "Bài 7",
      title: "在工作中学习", titlePy: "zài gōng zuò zhōng xué xí", titleVi: "Học ngay trong công việc",
      hero: "先把基础打好！", line: "Xây từng tầng: nền tảng trước, cơ hội sau.",
      about: "在……方面, 既然……就……, 拿……来说, 使. Trang là công trường: chạm vào từng khối, cần cẩu đặt khối ấy lên, người thợ đứng cao dần. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#ff6a13", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a building site, a crane stacks six blocks of working life", navigation: "steps that climb from left to right, you stand on the orange one", signature: "tap a block, the crane lowers it, the tower grows and the worker stands higher", fonts: ["Montagu Slab","LXGW WenKai GB","Andika"], palette: ["#e6ecef","#0d3b47","#ff6a13","#9fd6e8","#ffffff"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "者": "zhě", "产": "chǎn", "困": "kùn", "优": "yōu", "社": "shè", "课文": "kè wén", "心": "xīn", "你们": "nǐ men", "大家": "dà jiā", "学生": "xué shēng", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "我": "wǒ", "放": "fàng", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "客": "kè", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "不是": "bú shì", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "请": "qǐng", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "孩子": "hái zi", "一个": "yí gè", "两个": "liǎng gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "百": "bǎi", "本": "běn", "书": "shū", "三": "sān", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "会": "huì", "菜": "cài", "新": "xīn", "真": "zhēn", "去": "qù", "些": "xiē", "东西": "dōng xi", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "明": "míng", "看": "kàn", "课": "kè", "吧": "ba", "在": "zài", "店": "diàn", "影": "yǐng", "前": "qián", "能": "néng", "胡医生": "Hú yī shēng", "不能": "bù néng", "作": "zuò", "一家": "yì jiā", "那": "nà", "玩": "wán", "售货员": "shòu huò yuán", "钱": "qián", "这些": "zhè xiē", "块": "kuài", "少": "shǎo", "一百": "yì bǎi", "分": "fēn", "这家": "zhè jiā", "这本": "zhè běn", "这个": "zhè ge", "果": "guǒ", "中": "zhōng", "还是": "hái shì", "朋友": "péng you", "我们": "wǒ men", "中文": "Zhōng wén", "他": "tā", "还": "hái", "忙": "máng", "和": "hé", "爸爸": "bà ba", "没有": "méi yǒu", "做": "zuò", "饭": "fàn", "超市": "chāo shì", "他们": "tā men", "坐": "zuò", "后": "hòu", "上": "shàng", "到": "dào", "吃饭": "chī fàn", "医生": "yī shēng", "学习": "xué xí", "友": "yǒu", "朋": "péng", "学中文": "xué Zhōng wén", "时候": "shí hou", "找": "zhǎo", "大学": "dà xué", "大学生": "dà xué shēng", "医": "yī", "昨天": "zuó tiān", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "不要": "bú yào", "学生们": "xué shēng men", "觉": "jiào", "开": "kāi", "知": "zhī", "高": "gāo", "杨": "Yáng", "工作": "gōng zuò", "休息": "xiū xi", "上班": "shàng bān", "同乐": "Tóng lè", "班": "bān", "下": "xià", "外": "wài", "工": "gōng", "下雨": "xià yǔ", "雨": "yǔ", "了": "le", "觉得": "jué de", "雪": "xuě", "来": "lái", "公司": "gōng sī", "一点儿": "yì diǎn r", "高兴": "gāo xìng", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "打": "dǎ", "四": "sì", "月": "yuè", "问题": "wèn tí", "服务员": "fú wù yuán", "米饭": "mǐ fàn", "中国": "Zhōng guó", "国": "guó", "很忙": "hěn máng", "年": "nián", "有的": "yǒu de", "写": "xiě", "都": "dōu", "字": "zì", "中学": "zhōng xué", "下午": "xià wǔ", "很多": "hěn duō", "同学们": "tóng xué men", "爱": "ài", "北京": "Běi jīng", "时间": "shí jiān", "出去": "chū qù", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "加": "jiā", "完": "wán", "现在": "xiàn zài", "分钟": "fēn zhōng", "事": "shì", "一天": "yì tiān", "钟": "zhōng", "只": "zhī", "第": "dì", "第一": "dì yī", "游": "yóu", "间": "jiān", "帮": "bāng", "介": "jiè", "思": "si", "就": "jiù", "让": "ràng", "次": "cì", "已经": "yǐ jīng", "介绍": "jiè shào", "意思": "yì si", "过": "guò", "教": "jiào", "但": "dàn", "起": "qǐ", "样": "yàng", "自己": "zì jǐ", "看过": "kàn guo", "更": "gèng", "面": "miàn", "快": "kuài", "准备": "zhǔn bèi", "刘爷爷": "Liú yé ye", "爸": "bà", "地": "de", "往": "wǎng", "得": "de", "比": "bǐ", "但是": "dàn shì", "门": "mén", "错": "cuò", "题": "tí", "就要": "jiù yào", "准备好": "zhǔn bèi hǎo", "开始": "kāi shǐ", "身": "shēn", "别": "bié", "休": "xiū", "息": "xi", "这么": "zhè me", "跟": "gēn", "步": "bù", "跑": "pǎo", "跑步": "pǎo bù", "上海": "Shàng hǎi", "经常": "jīng cháng", "动": "dòng", "着": "zhe", "进": "jìn", "身体": "shēn tǐ", "最": "zuì", "做得": "zuò de", "几天": "jǐ tiān", "找到": "zhǎo dào", "儿": "ér", "情": "qíng", "出": "chū", "每": "měi", "每天": "měi tiān", "等": "děng", "乐": "lè", "记": "jì", "虽然": "suī rán", "正": "zhèng", "外面": "wài miàn", "多了": "duō le", "网上": "wǎng shang", "来得": "lái de", "网": "wǎng", "因为": "yīn wèi", "拿来": "ná lái", "花": "huā", "可能": "kě néng", "告诉": "gào su", "小李": "Xiǎo Lǐ", "孩": "hái", "下来": "xià lái", "有意思": "yǒu yì si", "这样": "zhè yàng", "位": "wèi", "这位": "zhè wèi", "一位": "yí wèi", "拿着": "ná zhe", "第一天": "dì yī tiān", "长": "cháng", "出门": "chū mén", "以后": "yǐ hòu", "的时候": "de shí hou", "发": "fā", "真好": "zhēn hǎo", "米": "mǐ", "花了": "huā le", "周": "zhōu", "买到": "mǎi dào", "子": "zi", "年轻人": "nián qīng rén", "一雪": "Yī xuě", "行李": "xíng li", "重要": "zhòng yào", "年轻": "nián qīng", "发现": "fā xiàn", "帮助": "bāng zhù", "清": "qīng", "遇": "yù", "方": "fāng", "又": "yòu", "别的": "bié de", "先": "xiān", "游戏": "yóu xì", "什": "shén", "么": "me", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "我的": "wǒ de", "你的": "nǐ de", "写作业": "xiě zuò yè", "兴": "xìng", "常": "cháng", "习惯": "xí guàn", "方法": "fāng fǎ", "成": "chéng", "认": "rèn", "识": "shi", "到了": "dào le", "好多": "hǎo duō", "影响": "yǐng xiǎng", "不在": "bú zài", "把": "bǎ", "坐下": "zuò xià", "三年": "sān nián", "认真": "rèn zhēn", "清楚": "qīng chu", "作业": "zuò yè", "遍": "biàn", "提高": "tí gāo", "难": "nán", "差": "chà", "明白": "míng bai", "讲": "jiǎng", "法": "fǎ", "市": "shì", "用": "yòng", "箱": "xiāng", "下周": "xià zhōu", "换": "huàn", "才": "cái", "自": "zì", "海": "hǎi", "一样": "yí yàng", "邮": "yóu", "总是": "zǒng shì", "急": "jí", "决": "jué", "准": "zhǔn", "很好": "hěn hǎo", "现": "xiàn", "喜": "xǐ", "欢": "huān", "司": "sī", "昨": "zuó", "查": "chá", "为": "wèi", "经理": "jīng lǐ", "解决": "jiě jué", "同事": "tóng shì", "机会": "jī huì", "生活": "shēng huó", "选": "xuǎn", "关": "guān", "需要": "xū yào", "比较": "bǐ jiào", "不但": "bú dàn", "注": "zhù", "在家": "zài jiā", "体": "tǐ", "十分钟": "shí fēn zhōng", "每个": "měi gè", "白了": "bái le", "刚才": "gāng cái", "变": "biàn", "常常": "cháng cháng", "关注": "guān zhù", "单": "dān", "简": "jiǎn", "简单": "jiǎn dān", "后来": "hòu lái", "决定": "jué dìng", "参": "cān", "参加": "cān jiā", "不同": "bù tóng", "一点": "yì diǎn", "南方": "nán fāng", "北方": "běi fāng", "邻居": "lín jū", "然": "rán", "信": "xìn", "视": "shì", "打算": "dǎ suàn", "安": "ān", "等等": "děng deng", "留学生": "liú xué shēng", "南": "nán", "解": "jiě", "经": "jīng", "方便": "fāng biàn", "久": "jiǔ", "选择": "xuǎn zé", "外地": "wài dì", "段": "duàn", "根据": "gēn jù", "了解": "liǎo jiě", "如果": "rú guǒ", "周末": "zhōu mò", "其实": "qí shí", "继": "jì", "意": "yì", "留": "liú", "活": "huó", "总": "zǒng", "锻炼": "duàn liàn", "出错": "chū cuò", "健康": "jiàn kāng", "聪明": "cōng míng", "认为": "rèn wéi", "继续": "jì xù", "留学": "liú xué", "比如": "bǐ rú", "更好": "gèng hǎo", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "刚": "gāng", "完成": "wán chéng", "发展": "fā zhǎn", "爱吃": "ài chī", "很少": "hěn shǎo", "拿上": "ná shang", "过了": "guò le", "低": "dī", "关心": "guān xīn", "注意": "zhù yì", "主要": "zhǔ yào", "任": "rèn", "程": "chéng", "专": "zhuān", "更多": "gèng duō", "知识": "zhī shi", "材料": "cái liào", "专业": "zhuān yè", "活动": "huó dòng", "交流": "jiāo liú", "购": "gòu", "于": "yú", "进行": "jìn xíng", "购物": "gòu wù", "管": "guǎn", "于是": "yú shì", "个人": "gè rén", "联": "lián", "流": "liú", "物": "wù", "及": "jí", "提": "tí", "重": "zhòng", "往往": "wǎng wǎng", "联系": "lián xì", "交": "jiāo", "方式": "fāng shì", "算": "suàn", "既": "jì", "按": "àn", "安排": "ān pái", "年龄": "nián líng", "面对": "miàn duì", "护士": "hù shi", "家庭": "jiā tíng", "地址": "dì zhǐ", "有什么": "yǒu shén me", "按时": "àn shí", "情况": "qíng kuàng", "性别": "xìng bié", "性": "xìng", "强": "qiáng",
      "嗯": "èn", "与": "yǔ", "消息": "xiāo xi", "打扰": "dǎ rǎo", "发到": "fā dào", "邮箱": "yóu xiāng", "需要改的": "xū yào gǎi de", "改": "gǎi", "写得": "xiě de", "不错": "bú cuò", "地点": "dì diǎn", "不太够": "bú tài gòu", "够": "gòu", "一些": "yì xiē", "网店": "wǎng diàn", "行": "xíng", "细心": "xì xīn", "真正": "zhēn zhèng", "想法": "xiǎng fǎ", "遇到": "yù dào", "及时": "jí shí", "市场": "shì chǎng", "调查": "diào chá", "计划书": "jì huà shū", "方面": "fāng miàn", "内容": "nèi róng", "客户": "kè hù", "任务": "rèn wu", "杨哥": "Yáng gē", "出差": "chū chāi", "采访": "cǎi fǎng", "看法": "kàn fǎ", "便于": "biàn yú", "既然": "jì rán", "获得": "huò dé", "有用": "yǒu yòng", "同意": "tóng yì", "这么做": "zhè me zuò", "谈成": "tán chéng", "谈": "tán", "一笔": "yì bǐ", "笔": "bǐ", "生意": "shēng yi", "困难": "kùn nan", "拿": "ná", "来说": "lái shuō", "优缺点": "yōu quē diǎn", "优点": "yōu diǎn", "缺点": "quē diǎn", "说得": "shuō de", "实际": "shí jì", "效果": "xiào guǒ", "并不": "bìng bù", "理想": "lǐ xiǎng", "都一样": "dōu yí yàng", "不一样": "bù yí yàng", "关注点": "guān zhù diǎn", "几次": "jǐ cì", "一下就": "yí xià jiù", "一下子": "yí xià zi", "想一想": "xiǎng yi xiǎng", "换工作": "huàn gōng zuò", "下一份": "xià yí fèn", "一份": "yí fèn", "份": "fèn", "比较长": "bǐ jiào cháng", "积累": "jī lěi", "使": "shǐ", "受到": "shòu dào", "进入": "jìn rù", "社会": "shè huì", "高低": "gāo dī", "管理": "guǎn lǐ", "学会": "xué huì", "有效": "yǒu xiào", "基础": "jī chǔ", "打好": "dǎ hǎo", "能力": "néng lì", "今后": "jīn hòu", "才会": "cái huì", "变得": "biàn de", "更加": "gèng jiā", "适应": "shì yìng", "不出门": "bù chū mén", "南北方": "nán běi fāng", "写错": "xiě cuò", "还来": "hái lái", "不好意思": "bù hǎo yì si", "改一下": "gǎi yí xià", "两个月": "liǎng gè yuè", "一百块": "yì bǎi kuài", "不长": "bù cháng", "一大笔": "yí dà bǐ", "工资": "gōng zī", "有点儿": "yǒu diǎn r", "不太": "bú tài", "重视": "zhòng shì", "累": "lèi", "一步": "yí bù", "别着急": "bié zháo jí", "着急": "zháo jí", "放到": "fàng dào", "休息一下": "xiū xi yí xià", "一起": "yì qǐ", "好多了": "hǎo duō le", "一遍": "yí biàn", "只有": "zhǐ yǒu", "计划": "jì huà", "经验": "jīng yàn", "提前": "tí qián", "产品": "chǎn pǐn", "点": "diǎn", "一下": "yí xià",
    },

    cast: {
      colleague: { zh: "同事", vi: "Đồng nghiệp", image: "../_cast/assets/img/face-colleague.webp", voice: "zh-CN-XiaoxiaoNeural" },
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
      tongle: { zh: "杨同乐", vi: "Dương Đồng Lạc", image: "../_cast/assets/img/face-tongle.webp", voice: "zh-CN-YunxiNeural" },
      xiaoyu: { zh: "小语", vi: "Tiểu Ngữ", image: "../_cast/assets/img/face-xiaoyu.webp", voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "打扰您一下", tone: "dǎ rǎo nín yí xià", title: "Báo cáo với giám đốc", say: "做调查的时候要细心，注意了解客户真正的想法。", map: "打扰您一下", app: "Phòng giám đốc",
        place: "Trong phòng làm việc của Vương Nhất Tuyết, đồng nghiệp báo cáo công việc với cô.", image: img("scene-1"), book: "Sách trang 72 và 73",
        dialogue: [
          ["colleague", "经理，打扰您一下。市场调查的计划书我昨天发到您邮箱了。在内容方面，您觉得有需要改的吗？", "Giám đốc, em làm phiền chị một chút. Hôm qua em gửi bản kế hoạch khảo sát thị trường vào hộp thư của chị rồi. Về mặt nội dung, chị thấy có chỗ nào cần sửa không ạ?"],
          ["yixue", "我看过了，写得不错，就是调查的地点只有超市，不太够。", "Chị xem rồi, viết tốt lắm, chỉ là địa điểm khảo sát mới có siêu thị, chưa đủ lắm."],
          ["colleague", "好的，那我再加一些网店。", "Vâng, vậy em thêm một số cửa hàng mạng nữa."],
          ["yixue", "行。做调查的时候要细心，注意了解客户真正的想法。", "Được. Lúc khảo sát phải cẩn thận, chú ý tìm hiểu suy nghĩ thật sự của khách hàng."],
          ["colleague", "明白了，我会认真准备，按时完成任务。", "Em hiểu rồi, em sẽ chuẩn bị kỹ và hoàn thành nhiệm vụ đúng hạn."],
          ["yixue", "嗯，如果遇到什么问题，及时跟我联系。", "Ừ, nếu gặp vấn đề gì thì liên hệ với chị kịp thời nhé."],
        ],
        words: [
          { zh: "打扰", py: "dǎrǎo", pos: "động từ", vi: "làm phiền", en: "bother; disturb", hv: "đả nhiễu", image: img("w-darao"), ex: [["不好意思，打扰您了。", "Xin lỗi, làm phiền anh rồi."]] },
          { zh: "市场", py: "shìchǎng", pos: "danh từ", vi: "thị trường; chợ", en: "market", hv: "thị trường", image: img("w-shichang"), ex: [["我们去菜市场买菜。", "Chúng tôi đi chợ mua rau."]] },
          { zh: "调查", py: "diàochá", pos: "động từ", vi: "khảo sát, điều tra", en: "survey", hv: "điều tra", image: img("w-diaocha"), ex: [["他在做市场调查。", "Anh ấy đang khảo sát thị trường."]] },
          { zh: "计划", py: "jìhuà", pos: "danh từ, động từ", vi: "kế hoạch; dự định", en: "plan", hv: "kế hoạch", image: img("w-jihua"), ex: [["你周末有什么计划？", "Cuối tuần bạn có kế hoạch gì?"]] },
          { zh: "内容", py: "nèiróng", pos: "danh từ", vi: "nội dung", en: "content", hv: "nội dung", image: img("w-neirong"), ex: [["这本书的内容很有意思。", "Nội dung cuốn sách này rất hay."]] },
          { zh: "改", py: "gǎi", pos: "động từ", vi: "sửa, đổi", en: "change; correct", hv: "cải", image: img("w-gai"), ex: [["这个字错了，请改一下。", "Chữ này sai rồi, xin sửa lại."]] },
          { zh: "细心", py: "xìxīn", pos: "tính từ", vi: "cẩn thận, tỉ mỉ", en: "careful", hv: "tế tâm", image: img("w-xixin"), ex: [["她做事很细心。", "Cô ấy làm việc rất cẩn thận."]] },
          { zh: "客户", py: "kèhù", pos: "danh từ", vi: "khách hàng", en: "customer", hv: "khách hộ", image: img("w-kehu"), ex: [["我下午要见一位客户。", "Chiều nay tôi phải gặp một khách hàng."]] },
          { zh: "真正", py: "zhēnzhèng", pos: "tính từ, phó từ", vi: "thật sự", en: "real; really", hv: "chân chính", image: img("w-zhenzheng"), ex: [["他是我真正的朋友。", "Cậu ấy là người bạn thật sự của tôi."]] },
          { zh: "想法", py: "xiǎngfǎ", pos: "danh từ", vi: "suy nghĩ, ý tưởng", en: "opinion; idea", hv: "tưởng pháp", image: img("w-xiangfa"), ex: [["我有一个新想法。", "Tôi có một ý tưởng mới."]] },
          { zh: "任务", py: "rènwu", pos: "danh từ", vi: "nhiệm vụ", en: "task", hv: "nhiệm vụ", image: img("w-renwu"), ex: [["今天的任务完成了。", "Nhiệm vụ hôm nay hoàn thành rồi."]] },
          { zh: "及时", py: "jíshí", pos: "phó từ, tính từ", vi: "kịp thời", en: "in time", hv: "cập thời", image: img("w-jishi"), ex: [["医生来得很及时。", "Bác sĩ đến rất kịp thời."]] },
        ],
        grammar: [
          { title: "在……方面: về mặt …", formula: ["在", "lĩnh vực", "方面"], image: img("w-neirong"),
            vi: "Khoanh vùng điều sắp nói tới.",
            arrows: [
              { from: "内容有需要改的吗？", to: "在内容方面，您觉得有需要改的吗？", why: "Chỉ hỏi về nội dung." },
              { from: "他才来中国两个月。生活还不太习惯。", to: "他才来中国两个月，在生活方面，还不太习惯。", why: "Chỉ nói về chuyện sinh hoạt." },
              { from: "内容在方面，写得很好。", to: "在内容方面，写得很好。", why: "Lĩnh vực đứng giữa 在 và 方面.", fix: true },
            ],
            ex: [["在时间安排方面，你可以再想一想。", "Về mặt sắp xếp thời gian, bạn có thể nghĩ thêm."]],
          },
        ],
        chain: { frame: "在___方面，他很有经验。", vi: "Về mặt …, anh ấy rất có kinh nghiệm.", title: "Giỏi mặt nào?", items: [["工作", "Về mặt công việc, anh ấy rất có kinh nghiệm."], ["学习", "Về mặt học tập, anh ấy rất có kinh nghiệm."], ["管理", "Về mặt quản lý, anh ấy rất có kinh nghiệm."]] },
        strokes: ["改", "市"],
      },
      {
        id: "2", time: "课文 2", zh: "既然要出差", tone: "jì rán yào chū chāi", title: "Chuẩn bị đi công tác", say: "既然出差时间不长，就要安排好时间，多获得有用的信息。", map: "既然要出差", app: "Văn phòng",
        place: "Ở công ty, đồng nghiệp xin lời khuyên của Dương Đồng Lạc.", image: img("scene-2"), book: "Sách trang 74 và 75",
        dialogue: [
          ["colleague", "杨哥，经理让我下周去上海出差，做市场调查，你有这方面的经验吗？", "Anh Dương ơi, giám đốc cử em tuần sau đi Thượng Hải công tác, khảo sát thị trường, anh có kinh nghiệm mảng này không?"],
          ["tongle", "你要去几天？主要调查什么内容？", "Em đi mấy ngày? Chủ yếu khảo sát nội dung gì?"],
          ["colleague", "去四天，打算采访一些客户，了解他们对新产品的看法。", "Bốn ngày ạ, em định phỏng vấn một số khách hàng, tìm hiểu ý kiến của họ về sản phẩm mới."],
          ["tongle", "那你要提前准备好问题，便于和客户交流。", "Vậy em phải chuẩn bị sẵn câu hỏi trước để tiện trao đổi với khách."],
          ["colleague", "好的，我已经准备了一些问题。", "Vâng, em đã chuẩn bị một số câu hỏi rồi."],
          ["tongle", "很好。既然出差时间不长，就要安排好时间，多获得有用的信息。", "Tốt lắm. Đã đi công tác không lâu thì phải sắp xếp tốt thời gian, thu được nhiều thông tin có ích."],
        ],
        words: [
          { zh: "既然", py: "jìrán", pos: "liên từ", vi: "đã … (thì)", en: "now that; since", hv: "ký nhiên", image: img("w-jiran"), ex: [["既然来了，就多玩儿几天吧。", "Đã đến rồi thì chơi thêm mấy hôm đi."]] },
          { zh: "出差", py: "chūchāi", pos: "động từ", vi: "đi công tác", en: "go on a business trip", hv: "xuất sai", image: img("w-chuchai"), ex: [["爸爸去北京出差了。", "Bố đi Bắc Kinh công tác rồi."]] },
          { zh: "经验", py: "jīngyàn", pos: "danh từ", vi: "kinh nghiệm", en: "experience", hv: "kinh nghiệm", image: img("w-jingyan"), ex: [["她很有工作经验。", "Cô ấy rất có kinh nghiệm làm việc."]] },
          { zh: "提前", py: "tíqián", pos: "động từ", vi: "làm trước, sớm hơn", en: "in advance", hv: "đề tiền", image: img("w-tiqian"), ex: [["请提前十分钟到。", "Xin đến sớm mười phút."]] },
          { zh: "采访", py: "cǎifǎng", pos: "động từ", vi: "phỏng vấn", en: "interview", hv: "thái phỏng", image: img("w-caifang"), ex: [["记者采访了一位老师。", "Phóng viên đã phỏng vấn một thầy giáo."]] },
          { zh: "产品", py: "chǎnpǐn", pos: "danh từ", vi: "sản phẩm", en: "product", hv: "sản phẩm", image: img("w-chanpin"), ex: [["这是我们的新产品。", "Đây là sản phẩm mới của chúng tôi."]] },
          { zh: "看法", py: "kànfǎ", pos: "danh từ", vi: "quan điểm, ý kiến", en: "opinion", hv: "khán pháp", image: img("w-kanfa"), ex: [["说说你的看法吧。", "Hãy nói ý kiến của bạn đi."]] },
          { zh: "便于", py: "biànyú", pos: "động từ", vi: "tiện cho, để dễ", en: "be convenient for", hv: "tiện vu", image: img("w-bianyu"), ex: [["写下来便于复习。", "Viết ra để dễ ôn tập."]] },
        ],
        grammar: [
          { title: "既然……，就……: đã … thì …", formula: ["既然 + điều đã rõ", "就 + kết luận"], image: img("w-jiran"),
            vi: "Điều đứng sau 既然 là chuyện đã biết, từ đó rút ra nên làm gì.",
            arrows: [
              { from: "大家都同意。我们这么做吧。", to: "既然大家都同意，我们就这么做吧。", why: "就 đứng sau chủ ngữ." },
              { from: "你们已经决定了。不要再改了。", to: "既然你们已经决定了，就不要再改了。", why: "Đã quyết thì đừng đổi." },
              { from: "既然大家都同意，就我们这么做吧。", to: "既然大家都同意，我们就这么做吧。", why: "我们 đứng trước 就.", fix: true },
            ],
            ex: [["既然出差时间不长，就要安排好时间，多获得有用的信息。", "Đã đi công tác không lâu thì phải sắp xếp tốt thời gian, thu được nhiều thông tin có ích."]],
          },
        ],
        strokes: ["差", "产"],
      },
      {
        id: "3", time: "课文 3", zh: "不同客户，不同方法", tone: "bù tóng kè hù, bù tóng fāng fǎ", title: "Mỗi khách một cách", say: "其实，不同年龄、不同性别的客户对产品的关注点是不一样的。", map: "不同客户，不同方法", app: "Bàn đàm phán",
        place: "Bài đọc về một đồng nghiệp của Dương Đồng Lạc.", image: img("scene-3"), book: "Sách trang 75 đến 77", letter: "bài đọc",
        dialogue: [
          ["xiaoyu", "前段时间，杨同乐的同事谈成了一笔不错的生意。刚开始，这位同事也遇到了一些困难。", "Thời gian trước, đồng nghiệp của Dương Đồng Lạc chốt được một vụ làm ăn khá tốt. Lúc đầu, người đồng nghiệp này cũng gặp vài khó khăn."],
          ["xiaoyu", "拿和客户交流来说，虽然她能把产品的优缺点说得很清楚，但实际效果并不理想。", "Lấy chuyện trao đổi với khách mà nói, tuy cô nói rất rõ ưu nhược điểm của sản phẩm nhưng hiệu quả thực tế không như ý."],
          ["xiaoyu", "杨同乐告诉她，这是因为她介绍的方式都一样。其实，不同年龄、不同性别的客户对产品的关注点是不一样的。", "Dương Đồng Lạc bảo cô, đó là vì cách cô giới thiệu lúc nào cũng giống nhau. Thật ra khách ở độ tuổi, giới tính khác nhau quan tâm những điểm khác nhau."],
          ["xiaoyu", "于是，这位同事又认真地进行了几次市场调查，了解不同客户的想法。", "Thế là người đồng nghiệp lại nghiêm túc khảo sát thị trường vài lần, tìm hiểu suy nghĩ của từng loại khách."],
          ["xiaoyu", "后来她在面对不同客户时，能根据他们的情况介绍产品，效果一下就好了很多。", "Về sau khi gặp các khách khác nhau, cô biết giới thiệu sản phẩm theo tình hình của họ, hiệu quả tốt lên hẳn ngay."],
        ],
        words: [
          { zh: "困难", py: "kùnnan", pos: "danh từ, tính từ", vi: "khó khăn", en: "difficulty; difficult", hv: "khốn nan", image: img("w-kunnan"), ex: [["我们一起解决困难。", "Chúng ta cùng giải quyết khó khăn."]] },
          { zh: "效果", py: "xiàoguǒ", pos: "danh từ", vi: "hiệu quả", en: "effect", hv: "hiệu quả", image: img("w-xiaoguo"), ex: [["这个方法效果很好。", "Cách này hiệu quả rất tốt."]] },
          { zh: "优点", py: "yōudiǎn", pos: "danh từ", vi: "ưu điểm", en: "advantage", hv: "ưu điểm", image: img("w-youdian"), ex: [["细心是她的优点。", "Cẩn thận là ưu điểm của cô ấy."]] },
          { zh: "缺点", py: "quēdiǎn", pos: "danh từ", vi: "khuyết điểm, nhược điểm", en: "disadvantage; weakness", hv: "khuyết điểm", image: img("w-quedian"), ex: [["每个人都有缺点。", "Ai cũng có khuyết điểm."]] },
          { zh: "谈", py: "tán", pos: "động từ", vi: "nói chuyện, bàn", en: "discuss; talk", hv: "đàm", image: img("w-tan"), ex: [["我们坐下来谈吧。", "Chúng ta ngồi xuống nói chuyện đi."]] },
          { zh: "笔", py: "bǐ", pos: "lượng từ", vi: "khoản, món (tiền, làm ăn)", en: "(for sums, deals)", hv: "bút", image: img("w-bi"), ex: [["他花了一大笔钱。", "Anh ấy đã tiêu một khoản tiền lớn."]] },
          { zh: "生意", py: "shēngyi", pos: "danh từ", vi: "việc làm ăn, buôn bán", en: "business", hv: "sinh ý", image: img("w-shengyi"), ex: [["这家店生意很好。", "Cửa hàng này buôn bán rất đắt khách."]] },
          { zh: "实际", py: "shíjì", pos: "tính từ, danh từ", vi: "thực tế", en: "actual; reality", hv: "thực tế", image: img("w-shiji"), ex: [["实际情况不是这样的。", "Tình hình thực tế không phải như vậy."]] },
          { zh: "点", py: "diǎn", pos: "danh từ", vi: "điểm", en: "point", hv: "điểm", image: img("w-dian"), ex: [["这一点很重要。", "Điểm này rất quan trọng."]] },
          { zh: "一下", py: "yíxià", pos: "phó từ", vi: "ngay, một cái là", en: "all at once", hv: "nhất hạ", image: img("w-yixia"), ex: [["他一下就明白了。", "Cậu ấy hiểu ra ngay."]] },
        ],
        grammar: [
          { title: "拿……来说: lấy … mà nói", formula: ["ý chung", "拿", "ví dụ", "来说"], image: img("w-kunnan"),
            vi: "Nêu một mặt hay một ví dụ cụ thể để giải thích.",
            arrows: [
              { from: "现在生活很方便。比如购物。", to: "现在的生活很方便。拿购物来说，不出门就能买到东西。", why: "Mua sắm là ví dụ." },
              { from: "南北方的生活习惯不同。比如吃饭。", to: "南北方的生活习惯不同。拿吃饭来说，南方人更爱吃米饭。", why: "Nêu mặt cụ thể." },
              { from: "拿来说购物，现在很方便。", to: "拿购物来说，现在很方便。", why: "Ví dụ đứng giữa 拿 và 来说.", fix: true },
            ],
            ex: [["拿和客户交流来说，虽然她能把产品的优缺点说得很清楚，但实际效果并不理想。", "Lấy chuyện trao đổi với khách mà nói, tuy cô ấy nói rất rõ ưu nhược điểm của sản phẩm nhưng hiệu quả thực tế không như ý."]],
          },
        ],
        strokes: ["困", "优"],
      },
      {
        id: "4", time: "课文 4", zh: "工作的选择与发展", tone: "gōng zuò de xuǎn zé yǔ fā zhǎn", title: "Đổi việc hay làm tiếp?", say: "只有把这些基础打好，提高工作能力，今后才会有更好的发展机会。", map: "工作的选择与发展", app: "Ngã rẽ",
        place: "Bài đọc bàn về chọn việc và phát triển nghề nghiệp.", image: img("scene-4"), book: "Sách trang 77 đến 79", letter: "bài đọc",
        dialogue: [
          ["xiaoyu", "有的年轻人经常换工作，总觉得下一份工作会更好。但是，适应新工作往往需要比较长的时间。", "Có người trẻ hay đổi việc, cứ nghĩ công việc sau sẽ tốt hơn. Nhưng để quen việc mới thường cần thời gian khá dài."],
          ["xiaoyu", "如果总是换工作，不但很难积累经验，还可能会使自己的发展受到影响。", "Nếu cứ đổi việc mãi, không những khó tích luỹ kinh nghiệm mà còn có thể khiến sự phát triển của bản thân bị ảnh hưởng."],
          ["xiaoyu", "我认为，年轻人刚进入社会时，不能只关心工资的高低，更要重视学习。", "Tôi cho rằng khi mới bước vào xã hội, người trẻ không nên chỉ quan tâm lương cao hay thấp mà càng phải coi trọng việc học."],
          ["xiaoyu", "比如，学习课本中没有的专业知识，了解公司的管理方式，学会和同事有效交流，等等。", "Ví dụ học kiến thức chuyên môn không có trong sách, tìm hiểu cách quản lý của công ty, học cách trao đổi hiệu quả với đồng nghiệp, v.v."],
          ["xiaoyu", "只有把这些基础打好，提高工作能力，今后才会有更好的发展机会。", "Chỉ khi xây tốt những nền tảng này, nâng cao năng lực làm việc, sau này mới có cơ hội phát triển tốt hơn."],
        ],
        words: [
          { zh: "使", py: "shǐ", pos: "động từ", vi: "khiến, làm cho", en: "cause; make", hv: "sử", image: img("w-shi"), ex: [["这个消息使我很高兴。", "Tin này khiến tôi rất vui."]] },
          { zh: "积累", py: "jīlěi", pos: "động từ", vi: "tích luỹ", en: "accumulate", hv: "tích luỹ", image: img("w-jilei"), ex: [["工作能积累经验。", "Đi làm giúp tích luỹ kinh nghiệm."]] },
          { zh: "基础", py: "jīchǔ", pos: "danh từ", vi: "nền tảng, cơ sở", en: "foundation", hv: "cơ sở", image: img("w-jichu"), ex: [["学中文要先打好基础。", "Học tiếng Trung phải xây nền tảng trước."]] },
          { zh: "能力", py: "nénglì", pos: "danh từ", vi: "năng lực", en: "ability", hv: "năng lực", image: img("w-nengli"), ex: [["他的工作能力很强。", "Năng lực làm việc của anh ấy rất giỏi."]] },
          { zh: "份", py: "fèn", pos: "lượng từ", vi: "phần; (công việc)", en: "portion; (for jobs)", hv: "phần", image: img("w-fen"), ex: [["我找到了一份新工作。", "Tôi tìm được một công việc mới."]] },
          { zh: "进入", py: "jìnrù", pos: "động từ", vi: "bước vào", en: "enter", hv: "tiến nhập", image: img("w-jinru"), ex: [["请不要进入。", "Xin đừng vào."]] },
          { zh: "社会", py: "shèhuì", pos: "danh từ", vi: "xã hội", en: "society", hv: "xã hội", image: img("w-shehui"), ex: [["他刚进入社会。", "Cậu ấy mới bước vào xã hội."]] },
          { zh: "管理", py: "guǎnlǐ", pos: "động từ", vi: "quản lý", en: "manage", hv: "quản lý", image: img("w-guanli"), ex: [["她管理一家大公司。", "Cô ấy quản lý một công ty lớn."]] },
          { zh: "今后", py: "jīnhòu", pos: "danh từ", vi: "từ nay về sau", en: "in future", hv: "kim hậu", image: img("w-jinhou"), ex: [["今后请多帮助。", "Từ nay mong được giúp đỡ nhiều."]] },
        ],
        grammar: [
          { title: "A 使 B ……: A khiến B …", formula: ["nguyên nhân", "使", "người / vật", "thay đổi"], image: img("w-shi"),
            vi: "Một việc làm cho ai hay cái gì thay đổi. Thường dùng khi viết.",
            arrows: [
              { from: "有了新方法。工作更简单了。", to: "这个新方法使工作变得更加简单了。", why: "Nguyên nhân đứng đầu." },
              { from: "他总是换工作。他的发展受到影响。", to: "总是换工作，会使自己的发展受到影响。", why: "Cả một việc cũng làm nguyên nhân được." },
              { from: "这个消息我使很高兴。", to: "这个消息使我很高兴。", why: "使 đứng trước người.", fix: true },
            ],
            ex: [["参加这些交流活动使留学生更快适应了大学生活。", "Tham gia những hoạt động giao lưu này giúp du học sinh quen với cuộc sống đại học nhanh hơn."]],
          },
        ],
        fill: [
          ["发现问题以后，我们要___解决。", "及时", "Phát hiện vấn đề rồi thì chúng ta phải giải quyết kịp thời."],
          ["我刚才把家庭地址写错了，可以___一下吗？", "改", "Lúc nãy tôi viết sai địa chỉ nhà, sửa một chút được không?"],
          ["老师把学习材料放到了网上，___学生们复习。", "便于", "Thầy đưa tài liệu lên mạng để học sinh dễ ôn tập."],
          ["刚开始的时候别太着急，先把___打好。", "基础", "Lúc mới bắt đầu đừng quá sốt ruột, xây tốt nền tảng trước."],
          ["您讲得真好，讲完我___就明白了。", "一下", "Thầy giảng hay quá, giảng xong là em hiểu ngay."],
        ],
        look: [
          { image: img("look-1"), zh: "他在认真地做市场___。", a: "调查", vi: "Anh ấy đang nghiêm túc khảo sát thị trường." },
          { image: img("look-2"), zh: "他们很高兴，工作___提高了。", a: "能力", vi: "Họ rất vui, năng lực làm việc đã nâng lên." },
          { image: img("look-3"), zh: "这个孩子写作业很___。", a: "细心", vi: "Em bé này làm bài tập rất cẩn thận." },
          { image: img("look-4"), zh: "他拿着行李去外地___。", a: "出差", vi: "Anh ấy mang hành lý đi nơi khác công tác." },
        ],
        pairTitle: "Phỏng vấn xin việc",
        pair: [["你在哪方面有经验？", "Bạn có kinh nghiệm ở mặt nào?"], ["在市场调查方面，我有三年经验。", "Về khảo sát thị trường, tôi có ba năm kinh nghiệm."], ["你觉得自己有什么优点？", "Bạn thấy mình có ưu điểm gì?"], ["我很细心。拿上一份工作来说，我每次都提前完成任务。", "Tôi rất cẩn thận. Lấy công việc trước mà nói, lần nào tôi cũng hoàn thành nhiệm vụ sớm."], ["很好！既然你有经验，就下周来上班吧。", "Tốt lắm! Bạn đã có kinh nghiệm thì tuần sau đi làm nhé."]],
        strokes: ["使", "社"],
      },
    ],

    walk: {
      intro: "Ngày đầu đi làm. Mỗi câu đúng xếp thêm được một tầng.", got: "Cao quá!",
      stops: [
        { time: "Trước cửa phòng", vi: "Xin lỗi vì làm phiền giám đốc.", a: "经理，打扰您一下。", o: ["经理，您一下打扰。","经理，一下您打扰。"] },
        { time: "Bàn họp", vi: "Hỏi về mặt nội dung có cần sửa gì không.", a: "在内容方面，有需要改的吗？", o: ["在方面内容，有需要改的吗？","内容在方面，需要有改的吗？"] },
        { time: "Ghế bên cạnh", vi: "Đồng nghiệp đã quyết rồi. Khuyên đừng đổi nữa.", a: "既然决定了，就不要再改了。", o: ["就决定了，既然不要再改了。","既然决定了，不要就再改了。"] },
        { time: "Phòng khách", vi: "Lấy chuyện mua sắm làm ví dụ.", a: "拿购物来说，现在很方便。", o: ["拿来说购物，现在很方便。","购物拿来说，现在方便很。"] },
        { time: "Bảng tin", vi: "Nói tin này khiến mình rất vui.", a: "这个消息使我很高兴。", o: ["这个消息我使很高兴。","使这个消息我很高兴。"] },
        { time: "Cuối ngày", vi: "Nói phải xây nền tảng trước.", a: "要先把基础打好。", o: ["要先打好把基础。","把先基础要打好。"] },
      ],
      all: "Toà nhà đủ sáu tầng rồi. Nền tảng của bạn vững lắm!", some: "Mới xây {n} tầng. Làm thêm một ca cho đủ sáu nhé.",
    },

    cando: [
      ["Nói về một mặt nào đó.", "在内容方面，写得很好。"],
      ["Rút ra kết luận từ chuyện đã rõ.", "既然来了，就多玩儿几天吧。"],
      ["Nêu ví dụ cụ thể.", "拿购物来说，现在很方便。"],
      ["Nói điều gì khiến mình thay đổi.", "这个消息使我很高兴。"],
      ["Kể ưu điểm của mình.", "我很细心，这是我的优点。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Về mặt nội dung, viết rất tốt.", a: "在内容方面，写得很好。", o: ["内容在方面，写得很好。","在方面内容，写得很好。"] },
      { id: "q2", l: 1, mode: "listen", say: "如果遇到什么问题，及时跟我联系。", q: "Nghe. Gặp vấn đề thì làm gì?", a: "liên hệ ngay", o: ["tự giải quyết","viết vào sổ"] },
      { id: "q3", l: 1, mode: "order", q: "Tôi có một ý tưởng mới.", a: ["我","有","一个","新想法。"] },
      { id: "q4", l: 1, mode: "mc", q: "这个字写错了，请___一下。", a: "改", o: ["计划","调查"] },
      { id: "q5", l: 1, mode: "tone", say: "市场", q: "Nghe và chọn pinyin đúng.", a: "shìchǎng", o: ["shíchǎng","shìchāng"] },
      { id: "q6", l: 1, mode: "tf", q: "经理觉得只在超市调查就够了。", a: "Sai", why: "经理说地点只有超市，不太够。" },
      { id: "q7", l: 1, mode: "mc", q: "她做事很___，很少出错。", a: "细心", o: ["打扰","真正"] },
      { id: "q8", l: 2, mode: "mc", q: "Đã đến rồi thì chơi thêm mấy hôm đi.", a: "既然来了，就多玩儿几天吧。", o: ["就来了，既然多玩儿几天吧。","既然来了，多玩儿就几天吧。"] },
      { id: "q9", l: 2, mode: "listen", say: "我下周要去上海出差，做市场调查。", q: "Nghe. Tuần sau người ấy đi đâu?", a: "Thượng Hải", o: ["Bắc Kinh","Hà Nội"] },
      { id: "q10", l: 2, mode: "order", q: "Xin đến sớm mười phút.", a: ["请","提前","十分钟","到。"] },
      { id: "q11", l: 2, mode: "mc", q: "写下来___复习。", a: "便于", o: ["既然","采访"] },
      { id: "q12", l: 2, mode: "tone", say: "产品", q: "Nghe và chọn pinyin đúng.", a: "chǎnpǐn", o: ["chānpǐn","chǎnpīn"] },
      { id: "q13", l: 2, mode: "tf", q: "杨同乐让同事提前准备好问题。", a: "Đúng" },
      { id: "q14", l: 2, mode: "mc", q: "爸爸常常去外地___，不在家。", a: "出差", o: ["经验","看法"] },
      { id: "q15", l: 3, mode: "mc", q: "Lấy chuyện mua sắm mà nói, bây giờ rất tiện.", a: "拿购物来说，现在很方便。", o: ["拿来说购物，现在很方便。","购物来拿说，现在很方便。"] },
      { id: "q16", l: 3, mode: "listen", say: "这家店生意很好，每天都有很多客户。", q: "Nghe. Cửa hàng này thế nào?", a: "rất đắt khách", o: ["sắp đóng cửa","mới mở hôm nay"] },
      { id: "q17", l: 3, mode: "order", q: "Cách này hiệu quả rất tốt.", a: ["这个","方法","效果","很好。"] },
      { id: "q18", l: 3, mode: "mc", q: "细心是她的___，大家都喜欢她。", a: "优点", o: ["缺点","困难"] },
      { id: "q19", l: 3, mode: "tone", say: "实际", q: "Nghe và chọn pinyin đúng.", a: "shíjì", o: ["shìjí","shījì"] },
      { id: "q20", l: 3, mode: "tf", q: "不同的客户，关注点都一样。", a: "Sai", why: "不同年龄、不同性别的客户，关注点不一样。" },
      { id: "q21", l: 3, mode: "mc", q: "他很聪明，老师说一遍，他___就明白了。", a: "一下", o: ["实际","一笔"] },
      { id: "q22", l: 4, mode: "mc", q: "Tin này khiến tôi rất vui.", a: "这个消息使我很高兴。", o: ["这个消息我使很高兴。","使这个消息我很高兴。"] },
      { id: "q23", l: 4, mode: "listen", say: "年轻人不能只关心工资，更要重视学习。", q: "Nghe. Người trẻ nên coi trọng điều gì hơn?", a: "việc học", o: ["tiền lương","nghỉ ngơi"] },
      { id: "q24", l: 4, mode: "order", q: "Tôi tìm được một công việc mới.", a: ["我","找到了","一份","新工作。"] },
      { id: "q25", l: 4, mode: "mc", q: "学中文要先打好___。", a: "基础", o: ["社会","今后"] },
      { id: "q26", l: 4, mode: "tone", say: "能力", q: "Nghe và chọn pinyin đúng.", a: "nénglì", o: ["nènglí","nénglī"] },
      { id: "q27", l: 4, mode: "tf", q: "总是换工作，很难积累经验。", a: "Đúng" },
      { id: "q28", l: 4, mode: "mc", q: "她___一家大公司，每天很忙。", a: "管理", o: ["进入","积累"] },
    ],

    /* six blocks from the ground up: word, sentence, Vietnamese */
    blocks6: [["基础", "先把基础打好。", "Xây tốt nền tảng trước."], ["任务", "按时完成任务。", "Hoàn thành nhiệm vụ đúng hạn."], ["困难", "遇到困难，及时联系。", "Gặp khó khăn thì liên hệ kịp thời."], ["经验", "在工作中积累经验。", "Tích luỹ kinh nghiệm trong công việc."], ["能力", "工作能力提高了！", "Năng lực làm việc nâng lên rồi!"], ["机会", "今后会有更好的机会！", "Sau này sẽ có cơ hội tốt hơn!"]],
    since: [["既然大家都累了，……", "就休息一下吧。", "就多做一点儿吧。"], ["既然外面下雨，……", "我们就别出去了。", "我们就去跑步吧。"], ["既然你有经验，……", "就教教我吧。", "就别来上班了。"]],
    makes: [["新方法", "工作", "工作更简单了", "Cách mới khiến công việc đơn giản hơn."], ["这个消息", "我", "我很高兴", "Tin này khiến tôi rất vui."], ["锻炼", "身体", "身体更健康了", "Tập luyện khiến cơ thể khoẻ hơn."]],
    debate: [["多换几份工作，能找到最喜欢的工作。", "Đổi vài công việc mới tìm được việc thích nhất."], ["一份工作做得久，能积累更多经验。", "Làm một việc lâu tích luỹ được nhiều kinh nghiệm hơn."]],
  };
  const U = window.PCA_UNIT;
  U.makeSay = (t) => `${t[0]}使${t[2]}。`;
  U.extraSay = [...U.blocks6.map((r) => r[1]), ...U.since.flatMap((r) => [r[0].replace("，……", "，"), r[1], r[2]]), ...U.makes.map(U.makeSay), ...U.debate.map((r) => r[0]), "换工作，还是继续做？", "你想先学什么？", "打扰您一下！", "提前准备好！", "谈成了！", "打好基础！", "先把基础打好！"];
  const D = "#0d3b47", G = `stroke="${D}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`, C = ["#0d6f80", "#ff6a13", "#9fd6e8", "#ffffff", "#ff6a13", "#9fd6e8"], T = ["#fff", "#0d3b47", D, D, D, D];
  /* the site: tower crane at the right, blocks stand on the ground line at y 640 */
  U.site = () => { const mast = Array.from({ length: 10 }, (_, i) => `<path d="M650 ${640 - i * 58}l44-58M694 ${640 - i * 58}l-44-58" />`).join("");
    return `<svg class="st7" viewBox="0 0 800 680" aria-hidden="true"><g fill="#d3dee3"><path d="M30 640V430h74v210zM120 640V500h60v140zM510 640V470h84v170zM720 640V540h60v100z"/></g><g fill="none" stroke="#ff6a13" stroke-width="7"><path d="M650 640V62M694 640V62"/>${mast}<path d="M130 62H780M210 62L672 14 760 62" /></g><path d="M628 62h88v46h-88z" fill="#fff" ${G}/><path d="M738 66h40v52h-40z" fill="${D}"/><path d="M0 643h800" stroke="${D}" stroke-width="9"/><clipPath id="ck7"><path d="M0 62h800v620H0z"/></clipPath><g clip-path="url(#ck7)"><g class="hook"><path d="M320 -500V104" stroke="${D}" stroke-width="5"/><path d="M320 104v14a12 12 0 1 1-12 12" fill="none" ${G}/></g></g><path d="M298 58h44v16h-44z" fill="${D}"/>${U.blocks6.map((b, i) => { const y = 640 - (i + 1) * 74, x = 190 + [0, 10, -8, 6, -6, 4][i]; return `<g class="bk" data-b="${i}"><rect x="${x}" y="${y}" width="260" height="72" rx="6" fill="${C[i]}" ${G}/><text x="${x + 130}" y="${y + 53}" text-anchor="middle" font-size="50" fill="${T[i]}">${b[0]}</text></g>`; }).join("")}<g class="man"><g transform="translate(320 640)"><path d="M-14 0v-30h28V0M-22-30c0-26 8-34 22-34s22 8 22 34z" fill="${D}" ${G}/><circle cx="0" cy="-80" r="17" fill="#ffd9bf" ${G}/><path d="M-22-84a22 20 0 0 1 44 0z" fill="#ff6a13" ${G}/><path d="M22-50l20-22" fill="none" ${G}/></g></g></svg>`; };
})();
