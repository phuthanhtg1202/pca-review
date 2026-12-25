/* HSK 4A Lesson 3, 手机扫一下. All content of the review page and the presentation. Source: 新HSK教程 4上, pages 23–34. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk4-lesson3-scan-frame", course: "HSK 4A", lesson: "Bài 3",
      title: "手机扫一下", titlePy: "shǒu jī sǎo yí xià", titleVi: "Quét điện thoại một cái",
      hero: "手机扫一下！", line: "Đưa khung quét đến một món đồ xem sao.",
      about: "×是×，不过……, 不仅……还……, 甚至, 于是. Trang là một mặt bàn đầy đồ: chạm vào món nào, khung quét trượt đến món đó và điện thoại nói ra một câu. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#8fe8c4", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a table of everyday things seen through a phone's scan frame", navigation: "plain words, the current one sits inside four scan corners", signature: "the scan frame glides to the thing you tap, a line sweeps, and the phone reads a sentence", fonts: ["Jura","LXGW WenKai GB","Andika"], palette: ["#8fe8c4","#22146b","#ff4d86","#fff3a6","#ffffff"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "直": "zhí", "购": "gòu", "递": "dì", "于": "yú", "议": "yì", "处": "chù", "保": "bǎo", "护": "hù", "课文": "kè wén", "心": "xīn", "大家": "dà jiā", "学生": "xué shēng", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "马": "mǎ", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "请问": "qǐng wèn", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "请": "qǐng", "妈妈": "mā ma", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "一个": "yí gè", "两个": "liǎng gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "本": "běn", "书": "shū", "六": "liù", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "会": "huì", "菜": "cài", "新": "xīn", "真": "zhēn", "去": "qù", "些": "xiē", "东西": "dōng xi", "怎么": "zěn me", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "店": "diàn", "电": "diàn", "影": "yǐng", "房间": "fáng jiān", "学校": "xué xiào", "书店": "shū diàn", "前": "qián", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "一家": "yì jiā", "那": "nà", "边": "biān", "这儿": "zhè r", "售货员": "shòu huò yuán", "这边": "zhè biān", "那边": "nà biān", "钱": "qián", "这些": "zhè xiē", "少": "shǎo", "便宜": "pián yi", "衣服": "yī fu", "件": "jiàn", "这件": "zhè jiàn", "贵": "guì", "好吃": "hǎo chī", "电影": "diàn yǐng", "这个": "zhè ge", "一些": "yì xiē", "衣": "yī", "中": "zhōng", "我们": "wǒ men", "中文": "Zhōng wén", "他": "tā", "还": "hái", "忙": "máng", "和": "hé", "爸爸": "bà ba", "呢": "ne", "不会": "bú huì", "它": "tā", "饭": "fàn", "超市": "chāo shì", "他们": "tā men", "坐": "zuò", "里": "li", "后": "hòu", "午饭": "wǔ fàn", "上": "shàng", "桌子": "zhuō zi", "到": "dào", "医生": "yī shēng", "桌": "zhuō", "唱": "chàng", "歌": "gē", "唱歌": "chàng gē", "时候": "shí hou", "正在": "zhèng zài", "找": "zhǎo", "车": "chē", "大学": "dà xué", "医": "yī", "昨天": "zuó tiān", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "不去": "bú qù", "学生们": "xué shēng men", "觉": "jiào", "开": "kāi", "高": "gāo", "工作": "gōng zuò", "半": "bàn", "下": "xià", "院": "yuàn", "工": "gōng", "这里": "zhè lǐ", "了": "le", "有点儿": "yǒu diǎn r", "觉得": "jué de", "来": "lái", "公司": "gōng sī", "看病": "kàn bìng", "病": "bìng", "回": "huí", "喝": "hē", "看看": "kàn kan", "没来": "méi lái", "两天": "liǎng tiān", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "打": "dǎ", "家月": "Jiā yuè", "月": "yuè", "一下": "yí xià", "服务员": "fú wù yuán", "给": "gěi", "面包": "miàn bāo", "茶": "chá", "天中": "Tiān zhōng", "陈": "Chén", "中国": "Zhōng guó", "国": "guó", "很忙": "hěn máng", "明天": "míng tiān", "电脑": "diàn nǎo", "都": "dōu", "字": "zì", "早": "zǎo", "晚": "wǎn", "下午": "xià wǔ", "很多": "hěn duō", "同学们": "tóng xué men", "北京": "Běi jīng", "小时": "xiǎo shí", "家人": "jiā rén", "机场": "jī chǎng", "接": "jiē", "住": "zhù", "早上": "zǎo shang", "晚上": "wǎn shang", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "没关系": "méi guān xi", "认识": "rèn shi", "姓": "xìng", "名": "míng", "口": "kǒu", "号": "hào", "一起": "yì qǐ", "现在": "xiàn zài", "电影院": "diàn yǐng yuàn", "只": "zhī", "游": "yóu", "间": "jiān", "帮": "bāng", "思": "si", "就": "jiù", "让": "ràng", "次": "cì", "已经": "yǐ jīng", "意思": "yì si", "过": "guò", "教": "jiào", "走": "zǒu", "起": "qǐ", "自己": "zì jǐ", "拿": "ná", "更": "gèng", "面": "miàn", "礼": "lǐ", "快": "kuài", "礼物": "lǐ wù", "刘爷爷": "Liú yé ye", "爸": "bà", "地": "de", "往": "wǎng", "球": "qiú", "得": "de", "左": "zuǒ", "右": "yòu", "比": "bǐ", "路": "lù", "咖啡": "kā fēi", "门": "mén", "笔": "bǐ", "支": "zhī", "还没": "hái méi", "开始": "kāi shǐ", "身": "shēn", "别": "bié", "息": "xi", "送": "sòng", "商场": "shāng chǎng", "条": "tiáo", "服": "fú", "从": "cóng", "门口": "mén kǒu", "离": "lí", "近": "jìn", "经常": "jīng cháng", "动": "dòng", "进": "jìn", "身体": "shēn tǐ", "最": "zuì", "最近": "zuì jìn", "回去": "huí qù", "很快": "hěn kuài", "儿": "ér", "出": "chū", "地铁": "dì tiě", "楼": "lóu", "网上": "wǎng shang", "网": "wǎng", "累": "lèi", "花": "huā", "告诉": "gào su", "小李": "Xiǎo Lǐ", "房": "fáng", "跳": "tiào", "舞": "wǔ", "远": "yuǎn", "有意思": "yǒu yì si", "包": "bāo", "前面": "qián miàn", "房子": "fáng zi", "跳舞": "tiào wǔ", "过去": "guò qù", "真是": "zhēn shì", "中国人": "Zhōng guó rén", "票": "piào", "忘": "wàng", "忘了": "wàng le", "姓名": "xìng míng", "张": "zhāng", "这条": "zhè tiáo", "怎么走": "zěn me zǒu", "的时候": "de shí hou", "酒店": "jiǔ diàn", "发": "fā", "打开": "dǎ kāi", "还可以": "hái kě yǐ", "银行": "yín háng", "饭馆": "fàn guǎn", "周": "zhōu", "半个": "bàn gè", "子": "zi", "很长": "hěn cháng", "发现": "fā xiàn", "带": "dài", "帮助": "bāng zhù", "清": "qīng", "方": "fāng", "还有": "hái yǒu", "办": "bàn", "游戏": "yóu xì", "么": "me", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "我的": "wǒ de", "你的": "nǐ de", "校": "xiào", "常": "cháng", "习惯": "xí guàn", "认": "rèn", "识": "shi", "到了": "dào le", "比赛": "bǐ sài", "不在": "bú zài", "把": "bǎ", "帮助下": "bāng zhù xià", "一遍": "yí biàn", "清楚": "qīng chu", "作业": "zuò yè", "遍": "biàn", "法": "fǎ", "市": "shì", "行": "xíng", "用": "yòng", "今天下午": "jīn tiān xià wǔ", "才": "cái", "自": "zì", "铁": "tiě", "决": "jué", "很好": "hěn hǎo", "才能": "cái néng", "现": "xiàn", "喜": "xǐ", "欢": "huān", "司": "sī", "昨": "zuó", "汉": "hàn", "封": "fēng", "或者": "huò zhě", "别人": "bié rén", "同事": "tóng shì", "生活": "shēng huó", "或": "huò", "园": "yuán", "选": "xuǎn", "关": "guān", "需要": "xū yào", "而": "ér", "而且": "ér qiě", "体": "tǐ", "开了": "kāi le", "变": "biàn", "常常": "cháng cháng", "图": "tú", "决定": "jué dìng", "担": "dān", "担心": "dān xīn", "奶": "nǎi", "有人": "yǒu rén", "酒": "jiǔ", "地图": "dì tú", "文化": "wén huà", "信": "xìn", "马上": "mǎ shàng", "卡": "kǎ", "只有": "zhǐ yǒu", "安": "ān", "极": "jí", "目": "mù", "一个人": "yí gè rén", "极了": "jí le", "图书馆": "tú shū guǎn", "留学生": "liú xué shēng", "南": "nán", "解": "jiě", "经": "jīng", "方便": "fāng biàn", "区": "qū", "小区": "xiǎo qū", "选择": "xuǎn zé", "就到了": "jiù dào le", "段": "duàn", "马路": "mǎ lù", "了解": "liǎo jiě", "关系": "guān xì", "服务": "fú wù", "员": "yuán", "帮我": "bāng wǒ", "周末": "zhōu mò", "动物": "dòng wù", "全": "quán", "意": "yì", "留": "liú", "活": "huó", "易": "yì", "总": "zǒng", "锻炼": "duàn liàn", "当": "dāng", "学会了": "xué huì le", "国家": "guó jiā", "向": "xiàng", "留学": "liú xué", "容易": "róng yì", "迟到": "chí dào", "更好": "gèng hǎo", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "刚": "gāng", "很少": "hěn shǎo", "饿": "è", "好用": "hǎo yòng", "花园": "huā yuán", "一封": "yì fēng", "这条路": "zhè tiáo lù", "路口": "lù kǒu", "商": "shāng", "锻炼身体": "duàn liàn shēn tǐ", "不认识": "bú rèn shi", "明天见": "míng tiān jiàn",
      "手机": "shǒu jī", "生活新体验": "shēng huó xīn tǐ yàn", "取票": "qǔ piào", "迷路": "mí lù", "扫一下": "sǎo yí xià", "扫": "sǎo", "往前走": "wǎng qián zǒu", "不要": "bú yào", "过马路": "guò mǎ lù", "右转": "yòu zhuǎn", "左转": "zuǒ zhuǎn", "转": "zhuǎn", "太大": "tài dà", "大是大": "dà shì dà", "正南正北": "zhèng nán zhèng běi", "正东正西": "zhèng dōng zhèng xī", "好找": "hǎo zhǎo", "找到": "zhǎo dào", "目的地": "mù dì dì", "地名": "dì míng", "还不认识": "hái bú rèn shi", "微信": "Wēi xìn", "支付宝": "Zhī fù bǎo", "里边": "lǐ bian", "汉字": "Hàn zì", "不仅": "bù jǐn", "不光": "bù guāng", "一台": "yì tái", "一点": "yì diǎn", "一点儿": "yì diǎn r", "送到": "sòng dào", "学会": "xué huì", "不少": "bù shǎo", "快递员": "kuài dì yuán", "我得": "wǒ děi", "几乎": "jī hū", "现金": "xiàn jīn", "寄快递": "jì kuài dì", "等等": "děng děng", "送货": "sòng huò", "不高": "bù gāo", "甚至": "shèn zhì", "动动": "dòng dong", "买到": "mǎi dào", "想要": "xiǎng yào", "乱花钱": "luàn huā qián", "管住": "guǎn zhù", "不乱": "bú luàn", "怎么才能": "zěn me cái néng", "订票": "dìng piào", "手机号": "shǒu jī hào", "身份证号": "shēn fèn zhèng hào", "得到": "dé dào", "能否": "néng fǒu", "说出": "shuō chū", "给出": "gěi chū", "比如": "bǐ rú", "随便": "suí biàn", "发自己": "fā zì jǐ", "车票": "chē piào", "机票": "jī piào", "很好地": "hěn hǎo de", "网络安全法": "wǎng luò ān quán fǎ", "个人信息保护法": "gè rén xìn xī bǎo hù fǎ", "便宜是便宜": "pián yi shì pián yi", "方便是方便": "fāng biàn shì fāng biàn", "好吃是好吃": "hǎo chī shì hǎo chī", "累是累": "lèi shì lèi", "太远": "tài yuǎn", "想出": "xiǎng chū", "办法": "bàn fǎ", "奶茶": "nǎi chá", "卖": "mài", "高铁": "gāo tiě", "速度": "sù dù", "看清楚": "kàn qīng chu", "开过去": "kāi guò qù", "球场": "qiú chǎng", "从小": "cóng xiǎo", "当医生": "dāng yī shēng", "学医": "xué yī", "感冒": "gǎn mào", "病好后": "bìng hǎo hòu", "办入住": "bàn rù zhù", "信用卡": "xìn yòng kǎ", "半个小时": "bàn gè xiǎo shí", "也没来": "yě méi lái", "太贵": "tài guì", "有点儿贵": "yǒu diǎn r guì", "大家庭": "dà jiā tíng", "长": "cháng", "换": "huàn", "桌子上": "zhuō zi shang", "右边": "yòu bian", "中午": "zhōng wǔ", "太累": "tài lèi", "早早": "zǎo zǎo", "打车": "dǎ chē", "正好": "zhèng hǎo", "熟悉": "shú xi", "直接": "zhí jiē", "十字路口": "shí zì lù kǒu", "正": "zhèng", "扫码": "sǎo mǎ", "结账": "jié zhàng", "订": "dìng", "下载": "xià zài", "进行": "jìn xíng", "支付": "zhī fù", "软件": "ruǎn jiàn", "购物": "gòu wù", "快递": "kuài dì", "网购": "wǎng gòu", "改变": "gǎi biàn", "乱": "luàn", "寄": "jì", "等": "děng", "货": "huò", "手指": "shǒu zhǐ", "管": "guǎn", "于是": "yú shì", "提供": "tí gōng", "保护": "bǎo hù", "身份证": "shēn fèn zhèng", "个人": "gè rén", "密码": "mì mǎ", "技术": "jì shù", "法律": "fǎ lǜ", "手段": "shǒu duàn", "保证": "bǎo zhèng", "网络": "wǎng luò",
    },

    cast: {
      tian: { zh: "陈天中", vi: "Trần Thiên Trung", image: "../_cast/assets/img/face-tian.webp", voice: "zh-CN-YunjianNeural" },
      classmate: { zh: "同学", vi: "Bạn cùng lớp", image: "../_cast/assets/img/face-classmate.webp", voice: "zh-CN-YunxiaNeural" },
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      xiaoyu: { zh: "小语", vi: "Tiểu Ngữ", image: "../_cast/assets/img/face-xiaoyu.webp", voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "问路", tone: "wèn lù", title: "Hỏi đường", say: "北京大是大，不过这边的路基本上都是正南正北、正东正西的，很好找。", map: "问路", app: "Bản đồ",
        place: "Trần Thiên Trung ra khỏi trường thì bị lạc, bèn hỏi đường một bạn học.", image: img("scene-1"), book: "Sách trang 24 và 25",
        dialogue: [
          ["tian", "请问，花园小区怎么走？", "Cho hỏi, khu Hoa Viên đi thế nào?"],
          ["classmate", "你往前走，到十字路口不要过马路，直接右转就到小区门口了。正好我也去那边，一起走吧。", "Bạn đi thẳng, đến ngã tư đừng sang đường, rẽ phải luôn là đến cổng khu nhà. Vừa hay mình cũng đi về phía đó, cùng đi nhé."],
          ["tian", "好的。我刚来中国，不熟悉路。北京真是太大了。", "Được. Mình vừa đến Trung Quốc, chưa thuộc đường. Bắc Kinh to thật đấy."],
          ["classmate", "北京大是大，不过这边的路基本上都是正南正北、正东正西的，很好找。你也可以用手机地图，很容易就能找到目的地。", "Bắc Kinh to thì to thật, có điều đường ở đây hầu như đều thẳng nam bắc, thẳng đông tây, dễ tìm lắm. Bạn cũng có thể dùng bản đồ điện thoại, rất dễ tìm ra nơi cần đến."],
          ["tian", "嗯，不过很多中文地名我还不认识。", "Ừ, có điều nhiều tên địa danh tiếng Trung mình chưa đọc được."],
          ["classmate", "没关系，你很快就会熟悉的。", "Không sao, bạn sẽ quen nhanh thôi."],
        ],
        words: [
          { zh: "转", py: "zhuǎn", pos: "động từ", vi: "rẽ; chuyển", en: "turn; change", hv: "chuyển", image: img("w-zhuan"), ex: [["在前面右转。", "Phía trước rẽ phải."]] },
          { zh: "正好", py: "zhènghǎo", pos: "phó từ, tính từ", vi: "vừa hay; vừa vặn", en: "just right; just in time", hv: "chính hảo", image: img("w-zhenghao"), ex: [["这件衣服正好。", "Cái áo này vừa vặn."]] },
          { zh: "熟悉", py: "shúxi", pos: "động từ", vi: "quen thuộc, biết rõ", en: "know well", hv: "thục tất", image: img("w-shuxi"), ex: [["我很熟悉这条路。", "Tôi rất thuộc con đường này."]] },
          { zh: "目的地", py: "mùdìdì", pos: "danh từ", vi: "nơi đến", en: "destination", hv: "mục đích địa", image: img("w-mudidi"), ex: [["我们到目的地了。", "Chúng ta đến nơi rồi."]] },
          { zh: "直接", py: "zhíjiē", pos: "tính từ", vi: "trực tiếp, thẳng", en: "direct", hv: "trực tiếp", image: img("w-zhijie"), ex: [["你直接去找他吧。", "Bạn đến thẳng chỗ cậu ấy đi."]] },
          { zh: "十字路口", py: "shízìlùkǒu", pos: "cụm từ", vi: "ngã tư", en: "crossroads", hv: "thập tự lộ khẩu", image: img("w-lukou"), ex: [["十字路口有一家银行。", "Ở ngã tư có một ngân hàng."]] },
          { zh: "正", py: "zhèng", pos: "tính từ", vi: "thẳng, chính", en: "straight", hv: "chính", image: img("w-zheng"), ex: [["学校在正南边。", "Trường ở chính phía nam."]] },
        ],
        grammar: [
          { title: "×是×，不过 / 就是……: … thì … thật, có điều …", formula: ["tính từ 是 tính từ", "不过 / 就是 + điều khác"], image: img("w-zhuan"),
            vi: "Nhận là đúng, rồi nói thêm chỗ chưa được. Lặp lại cùng một từ hai bên 是.",
            arrows: [
              { from: "北京很大。路很好找。", to: "北京大是大，不过路很好找。", why: "To thì to thật." },
              { from: "房子很便宜。离公司太远了。", to: "房子便宜是便宜，就是离公司太远了。", why: "就是 nhẹ hơn, chỉ có một điều." },
              { from: "房子便宜是，不过很远。", to: "房子便宜是便宜，不过很远。", why: "Lặp đủ hai lần.", fix: true },
            ],
            ex: [["我们想是想了，就是没想出更好的办法。", "Chúng tôi nghĩ thì có nghĩ, chỉ là chưa ra cách nào hay hơn."]],
            build: [["网购", "mua mạng"], ["方便", "tiện"], ["是方便，", "thì tiện"], ["就是", "chỉ là"], ["有点儿贵。", "hơi đắt"]], buildVi: "Mua mạng tiện thì tiện thật, chỉ là hơi đắt.",
          },
        ],
        strokes: ["转", "直"],
      },
      {
        id: "2", time: "课文 2", zh: "学会用手机", tone: "xué huì yòng shǒu jī", title: "Dùng điện thoại ở Trung Quốc", say: "现在我不仅会扫码结账，还会用手机在网上购物了。", map: "学会用手机", app: "Nhà ăn",
        place: "Tan học buổi trưa, Bạch Gia Nguyệt và Trần Thiên Trung gặp nhau ở nhà ăn, vừa ăn vừa nói chuyện.", image: img("scene-2"), book: "Sách trang 26 và 27",
        dialogue: [
          ["tian", "前两天和李文喝咖啡时，他帮我下载了微信和支付宝，教我认识里边的汉字，还教我用手机进行支付。", "Mấy hôm trước uống cà phê với Lý Văn, cậu ấy tải giúp mình WeChat và Alipay, dạy mình nhận chữ Hán trong đó, còn dạy mình thanh toán bằng điện thoại."],
          ["jiayue", "他也教了我怎么用这两个软件。", "Cậu ấy cũng dạy mình cách dùng hai phần mềm này."],
          ["tian", "现在我不仅会扫码结账，还会用手机在网上购物了。昨天我就在网上订了一台电脑，今天下午一点送到。", "Giờ mình không những biết quét mã thanh toán, mà còn biết mua sắm trên mạng bằng điện thoại. Hôm qua mình đặt một chiếc máy tính trên mạng, một giờ chiều nay giao đến."],
          ["jiayue", "学会了这些，我们在中国生活真是方便了不少。", "Học được mấy thứ này, bọn mình sống ở Trung Quốc tiện hơn hẳn."],
          ["tian", "对。快递员要到了，我得马上回去！家月，明天见！", "Đúng. Người giao hàng sắp đến, mình phải về ngay! Gia Nguyệt, mai gặp nhé!"],
          ["jiayue", "好的，天中，再见。", "Ừ, Thiên Trung, tạm biệt."],
        ],
        words: [
          { zh: "不仅", py: "bùjǐn", pos: "liên từ", vi: "không những", en: "not only", hv: "bất cận", image: img("w-bujin"), ex: [["他不仅会唱歌，还会跳舞。", "Cậu ấy không những biết hát mà còn biết nhảy."]] },
          { zh: "扫码", py: "sǎomǎ", pos: "động từ", vi: "quét mã", en: "scan a code", hv: "tảo mã", image: img("w-saoma"), ex: [["请您扫码。", "Mời anh quét mã."]] },
          { zh: "结账", py: "jiézhàng", pos: "động từ", vi: "thanh toán, tính tiền", en: "settle the bill", hv: "kết trướng", image: img("w-jiezhang"), ex: [["服务员，结账！", "Phục vụ ơi, tính tiền!"]] },
          { zh: "订", py: "dìng", pos: "động từ", vi: "đặt (hàng, vé, bàn)", en: "order; book", hv: "đính", image: img("w-ding"), ex: [["我订了两张票。", "Tôi đặt hai vé rồi."]] },
          { zh: "下载", py: "xiàzài", pos: "động từ", vi: "tải xuống", en: "download", hv: "hạ tải", image: img("w-xiazai"), ex: [["我在下载电影。", "Tôi đang tải phim."]] },
          { zh: "进行", py: "jìnxíng", pos: "động từ", vi: "tiến hành", en: "carry out", hv: "tiến hành", image: img("w-jinxing"), ex: [["比赛正在进行。", "Trận đấu đang diễn ra."]] },
          { zh: "支付", py: "zhīfù", pos: "động từ", vi: "thanh toán, chi trả", en: "pay", hv: "chi phó", image: img("w-zhifu"), ex: [["我用手机支付。", "Tôi thanh toán bằng điện thoại."]] },
          { zh: "软件", py: "ruǎnjiàn", pos: "danh từ", vi: "phần mềm", en: "software", hv: "nhuyễn kiện", image: img("w-ruanjian"), ex: [["这个软件很好用。", "Phần mềm này rất dễ dùng."]] },
          { zh: "购物", py: "gòuwù", pos: "động từ", vi: "mua sắm", en: "shopping", hv: "cấu vật", image: img("w-gouwu"), ex: [["她喜欢去商场购物。", "Cô ấy thích đi mua sắm ở trung tâm thương mại."]] },
          { zh: "快递", py: "kuàidì", pos: "danh từ", vi: "hàng chuyển phát nhanh", en: "express delivery", hv: "khoái đệ", image: img("w-kuaidi"), ex: [["你的快递到了。", "Hàng của bạn đến rồi."]] },
        ],
        grammar: [
          { title: "不仅 / 不光……，还 / 而且……: không những … mà còn …", formula: ["người", "不仅 + việc một", "还 / 而且 + việc hai"], image: img("w-bujin"),
            vi: "Cùng một người thì người đứng trước 不仅. Vế sau thêm một bước.",
            arrows: [
              { from: "我会扫码结账。我会网上购物。", to: "我不仅会扫码结账，还会网上购物。", why: "Biết một rồi biết thêm." },
              { from: "老师教我们中文。她带我们了解文化。", to: "老师不光教我们中文，而且带我们了解文化。", why: "不光 dùng khi nói chuyện." },
              { from: "我不仅会唱歌，会跳舞。", to: "我不仅会唱歌，还会跳舞。", why: "Vế sau cần 还 hoặc 而且.", fix: true },
            ],
            ex: [["现在很多书店不仅卖书，还卖咖啡和奶茶。", "Bây giờ nhiều hiệu sách không những bán sách mà còn bán cà phê và trà sữa."]],
          },
        ],
        strokes: ["购", "递"],
      },
      {
        id: "3", time: "课文 3", zh: "生活新体验", tone: "shēng huó xīn tǐ yàn", title: "Trải nghiệm mới", say: "在中国网购，不仅选择多、价格不高，而且送货很快，很多留学生甚至改变了自己的购物习惯。", map: "生活新体验", app: "Quán ăn",
        place: "Bài đọc về việc thanh toán và mua sắm bằng điện thoại.", image: img("scene-3"), book: "Sách trang 28 và 29", letter: "bài đọc",
        dialogue: [
          ["xiaoyu", "白家月和陈天中刚到北京时就发现，中国人在饭馆或超市结账时，几乎都用手机支付，只有他们用现金结账。", "Mới đến Bắc Kinh, Bạch Gia Nguyệt và Trần Thiên Trung đã nhận ra người Trung Quốc khi tính tiền ở quán ăn hay siêu thị hầu như đều trả bằng điện thoại, chỉ có hai người trả tiền mặt."],
          ["xiaoyu", "在李文的帮助下，白家月和陈天中也都学会了用手机支付、网购、寄快递等等。", "Nhờ Lý Văn giúp, hai người cũng học được cách trả bằng điện thoại, mua hàng trên mạng, gửi chuyển phát nhanh, vân vân."],
          ["xiaoyu", "在中国网购，不仅选择多、价格不高，而且送货很快，很多留学生甚至改变了自己的购物习惯。", "Mua hàng mạng ở Trung Quốc không những nhiều lựa chọn, giá không cao, mà giao hàng còn rất nhanh, nhiều du học sinh thậm chí đã thay đổi thói quen mua sắm."],
          ["xiaoyu", "不过，由于网购太方便了，动动手指就能买到想要的东西，他们也开始担心自己在网购时会乱花钱。怎么才能管住自己不乱花钱呢？", "Có điều, do mua mạng tiện quá, động ngón tay là mua được thứ mình muốn, họ cũng bắt đầu lo mình sẽ tiêu tiền lung tung. Làm sao để giữ mình không tiêu lung tung đây?"],
        ],
        words: [
          { zh: "甚至", py: "shènzhì", pos: "liên từ", vi: "thậm chí", en: "even", hv: "thậm chí", image: img("w-shenzhi"), ex: [["他很忙，甚至周末也工作。", "Anh ấy rất bận, thậm chí cuối tuần cũng làm việc."]] },
          { zh: "网购", py: "wǎnggòu", pos: "động từ", vi: "mua hàng trên mạng", en: "shop online", hv: "võng cấu", image: img("w-wanggou"), ex: [["我常常网购。", "Tôi hay mua hàng trên mạng."]] },
          { zh: "改变", py: "gǎibiàn", pos: "động từ", vi: "thay đổi", en: "change", hv: "cải biến", image: img("w-gaibian"), ex: [["手机改变了我们的生活。", "Điện thoại đã thay đổi cuộc sống của chúng ta."]] },
          { zh: "乱", py: "luàn", pos: "phó từ, tính từ", vi: "lung tung; bừa bộn", en: "messy; at random", hv: "loạn", image: img("w-luan"), ex: [["他的房间很乱。", "Phòng cậu ấy rất bừa."]] },
          { zh: "现金", py: "xiànjīn", pos: "danh từ", vi: "tiền mặt", en: "cash", hv: "hiện kim", image: img("w-xianjin"), ex: [["我没带现金。", "Tôi không mang tiền mặt."]] },
          { zh: "寄", py: "jì", pos: "động từ", vi: "gửi", en: "send; mail", hv: "ký", image: img("w-ji"), ex: [["我给妈妈寄了一封信。", "Tôi gửi cho mẹ một lá thư."]] },
          { zh: "等", py: "děng", pos: "trợ từ", vi: "vân vân", en: "etc.", hv: "đẳng", image: img("w-deng"), ex: [["桌子上有书、笔等。", "Trên bàn có sách, bút, vân vân."]] },
          { zh: "货", py: "huò", pos: "danh từ", vi: "hàng hoá", en: "goods", hv: "hoá", image: img("w-huo"), ex: [["货已经到了。", "Hàng đã đến rồi."]] },
          { zh: "手指", py: "shǒuzhǐ", pos: "danh từ", vi: "ngón tay", en: "finger", hv: "thủ chỉ", image: img("w-shouzhi"), ex: [["她的手指很长。", "Ngón tay cô ấy rất dài."]] },
          { zh: "管", py: "guǎn", pos: "động từ", vi: "quản, trông", en: "control; look after", hv: "quản", image: img("w-guan"), ex: [["妈妈不让爸爸管我。", "Mẹ không cho bố quản tôi."]] },
        ],
        grammar: [
          { title: "……，甚至……: thậm chí …", formula: ["điều một、điều hai", "甚至 + điều bất ngờ nhất"], image: img("w-shenzhi"),
            vi: "Đứng trước điều khó ngờ nhất, sau những điều bình thường hơn.",
            arrows: [
              { from: "小区有花园、球场。还有超市！", to: "小区有花园、球场，甚至还有超市。", why: "Có cả siêu thị nữa cơ." },
              { from: "他周末也工作。", to: "他很忙，甚至周末也工作。", why: "甚至……也 / 都……" },
              { from: "甚至他很忙，周末工作。", to: "他很忙，甚至周末也工作。", why: "甚至 đứng ngay trước điều bất ngờ.", fix: true },
            ],
            ex: [["高铁速度真快，甚至还没看清楚，它就已经开过去了。", "Tàu cao tốc nhanh thật, thậm chí còn chưa kịp nhìn rõ nó đã chạy qua rồi."]],
          },
        ],
        strokes: ["现", "货"],
      },
      {
        id: "4", time: "课文 4", zh: "保护个人信息", tone: "bǎo hù gè rén xìn xi", title: "Bảo vệ thông tin cá nhân", say: "于是，有人在网上说出了自己的担心，很快就有人给出了一些建议。", map: "保护个人信息", app: "Mật khẩu",
        place: "Bài đọc về cách giữ thông tin cá nhân khi dùng điện thoại.", image: img("scene-4"), book: "Sách trang 30 đến 33", letter: "bài đọc",
        dialogue: [
          ["xiaoyu", "网上购物或者订票时，我们经常需要提供姓名、手机号、身份证号等个人信息。", "Khi mua sắm hoặc đặt vé trên mạng, chúng ta thường phải cung cấp họ tên, số điện thoại, số căn cước và các thông tin cá nhân khác."],
          ["xiaoyu", "在提供这些信息时，我们也会担心：我的个人信息能否得到保护？", "Lúc đó chúng ta cũng lo: thông tin của mình có được bảo vệ không?"],
          ["xiaoyu", "于是，有人在网上说出了自己的担心，很快就有人给出了一些建议。比如，别把密码随便告诉别人，不在网上发自己的车票、机票信息……", "Thế là có người nói ra nỗi lo ấy trên mạng, và rất nhanh có người đưa ra lời khuyên. Ví dụ, đừng tuỳ tiện cho người khác biết mật khẩu, đừng đăng thông tin vé tàu, vé máy bay của mình lên mạng…"],
          ["xiaoyu", "现在，很多国家也通过技术、法律等手段来保证个人信息安全。", "Hiện nay nhiều nước cũng dùng công nghệ, pháp luật và các biện pháp khác để bảo đảm an toàn thông tin cá nhân."],
          ["xiaoyu", "比如中国的网络安全法、个人信息保护法等就很好地保护了人们的个人信息。", "Ví dụ Luật An ninh mạng, Luật Bảo vệ thông tin cá nhân của Trung Quốc đã bảo vệ tốt thông tin của mọi người."],
        ],
        words: [
          { zh: "于是", py: "yúshì", pos: "liên từ", vi: "thế là, bèn", en: "so; then", hv: "vu thị", image: img("w-yushi"), ex: [["我饿了，于是去买面包。", "Tôi đói, thế là đi mua bánh mì."]] },
          { zh: "提供", py: "tígōng", pos: "động từ", vi: "cung cấp", en: "provide", hv: "đề cung", image: img("w-tigong"), ex: [["学校提供午饭。", "Trường cung cấp bữa trưa."]] },
          { zh: "保护", py: "bǎohù", pos: "động từ", vi: "bảo vệ", en: "protect", hv: "bảo hộ", image: img("w-baohu"), ex: [["我们要保护动物。", "Chúng ta phải bảo vệ động vật."]] },
          { zh: "随便", py: "suíbiàn", pos: "tính từ, động từ", vi: "tuỳ tiện; tuỳ ý", en: "casual; as you like", hv: "tuỳ tiện", image: img("w-suibian"), ex: [["你随便坐吧。", "Bạn cứ ngồi tự nhiên."]] },
          { zh: "身份证", py: "shēnfènzhèng", pos: "danh từ", vi: "căn cước, chứng minh thư", en: "ID card", hv: "thân phận chứng", image: img("w-shenfenzheng"), ex: [["请给我看看身份证。", "Cho tôi xem căn cước."]] },
          { zh: "个人", py: "gèrén", pos: "danh từ", vi: "cá nhân", en: "individual", hv: "cá nhân", image: img("w-geren"), ex: [["这是我个人的想法。", "Đây là ý kiến cá nhân tôi."]] },
          { zh: "能否", py: "néngfǒu", pos: "động từ", vi: "có thể … hay không", en: "whether … can", hv: "năng phủ", image: img("w-nengfou"), ex: [["您能否再说一遍？", "Ngài có thể nói lại lần nữa không?"]] },
          { zh: "密码", py: "mìmǎ", pos: "danh từ", vi: "mật khẩu", en: "password", hv: "mật mã", image: img("w-mima"), ex: [["我忘了密码。", "Tôi quên mật khẩu rồi."]] },
          { zh: "技术", py: "jìshù", pos: "danh từ", vi: "kỹ thuật, công nghệ", en: "technology", hv: "kỹ thuật", image: img("w-jishu"), ex: [["他的技术很好。", "Tay nghề của anh ấy rất tốt."]] },
          { zh: "法律", py: "fǎlǜ", pos: "danh từ", vi: "pháp luật", en: "law", hv: "pháp luật", image: img("w-falv"), ex: [["她在大学学法律。", "Cô ấy học luật ở đại học."]] },
          { zh: "手段", py: "shǒuduàn", pos: "danh từ", vi: "biện pháp, cách thức", en: "means", hv: "thủ đoạn", image: img("w-shouduan"), ex: [["我们有很多手段。", "Chúng tôi có nhiều biện pháp."]] },
          { zh: "保证", py: "bǎozhèng", pos: "động từ, danh từ", vi: "bảo đảm", en: "ensure; guarantee", hv: "bảo chứng", image: img("w-baozheng"), ex: [["我保证不迟到。", "Tôi bảo đảm không đi muộn."]] },
          { zh: "网络", py: "wǎngluò", pos: "danh từ", vi: "mạng", en: "network", hv: "võng lạc", image: img("w-wangluo"), ex: [["这里网络很快。", "Mạng ở đây rất nhanh."]] },
        ],
        grammar: [
          { title: "……，于是……: …, thế là …", formula: ["việc trước", "于是 + việc theo sau"], image: img("w-yushi"),
            vi: "Việc thứ hai xảy ra ngay sau và do việc thứ nhất mà có.",
            arrows: [
              { from: "她从小想当医生。她选择了学医。", to: "她从小就想当医生，于是上大学时选择了学医。", why: "Kể việc nọ nối việc kia." },
              { from: "最近总感冒。他开始锻炼身体。", to: "最近总感冒，于是他开始锻炼身体。", why: "于是 đứng trước hoặc sau người." },
              { from: "于是我饿了，去买面包。", to: "我饿了，于是去买面包。", why: "于是 ở đầu vế sau.", fix: true },
            ],
            ex: [["她从小就想当医生，于是上大学时就选择了学医。", "Từ nhỏ cô ấy đã muốn làm bác sĩ, thế là vào đại học liền chọn học y."]],
          },
        ],
        chain: { frame: "路太远了，于是我们___。", vi: "Đường xa quá, thế là chúng tôi …", title: "Rồi sao nữa?", items: [["打车去", "Đường xa quá, thế là chúng tôi bắt taxi đi."], ["坐地铁去", "Đường xa quá, thế là chúng tôi đi tàu điện ngầm."], ["决定不去了", "Đường xa quá, thế là chúng tôi quyết định không đi nữa."]] },
        fill: [
          ["从这儿走到十字路口，再向左___，就是超市了。", "转", "Từ đây đi đến ngã tư, rẽ trái là siêu thị."],
          ["我们到电影院的时候，电影___开始了。", "正好", "Lúc chúng tôi đến rạp thì phim vừa bắt đầu."],
          ["他们没来，___我就一个人去图书馆了。", "于是", "Họ không đến, thế là tôi đi thư viện một mình."],
          ["我用___结账可以吗？", "现金", "Tôi trả tiền mặt được không?"],
          ["您好，办入住需要您___身份证。", "提供", "Xin chào, nhận phòng cần anh cung cấp căn cước."],
        ],
        look: [
          { image: img("look-1"), zh: "他正在用手机___。", a: "结账", vi: "Anh ấy đang trả tiền bằng điện thoại." },
          { image: img("look-2"), zh: "他忘了自己的___。", a: "密码", vi: "Anh ấy quên mật khẩu của mình." },
          { image: img("look-3"), zh: "她在机场用___取票。", a: "身份证", vi: "Cô ấy lấy vé bằng căn cước ở sân bay." },
          { image: img("look-4"), zh: "快递员正在送___。", a: "货", vi: "Người giao hàng đang giao hàng." },
        ],
        pairTitle: "Tranh luận nhỏ: điện thoại lợi hay hại?",
        pair: [["你觉得手机带来的好处多吗？", "Bạn thấy điện thoại đem lại nhiều lợi ích không?"], ["多！不仅可以购物，还可以扫码结账。", "Nhiều! Không những mua sắm được mà còn quét mã trả tiền được."], ["方便是方便，不过很容易乱花钱。", "Tiện thì tiện thật, có điều dễ tiêu tiền lung tung."], ["那我们要管住自己，还要保护好密码。", "Vậy phải biết giữ mình, còn phải giữ kỹ mật khẩu nữa."]],
        strokes: ["保", "护"],
      },
    ],

    walk: {
      intro: "Điện thoại còn sáu mã chưa quét. Mỗi câu đúng là quét xong một mã.", got: "Quét được rồi!",
      stops: [
        { time: "Ngã tư", vi: "Bảo bạn đến ngã tư thì rẽ phải.", a: "到十字路口右转。", o: ["右转到十字路口去的。","十字路口到右转了。"] },
        { time: "Trên đường", vi: "Nói Bắc Kinh to thì to thật, nhưng đường dễ tìm.", a: "北京大是大，不过路很好找。", o: ["北京大是，不过路很好找。","不过北京大是大，路好找。"] },
        { time: "Quán cà phê", vi: "Nói mình biết quét mã, còn biết mua mạng.", a: "我不仅会扫码，还会网购。", o: ["我不仅会扫码，会网购。","不仅我扫码还会，网购会。"] },
        { time: "Cổng khu nhà", vi: "Khen khu nhà: có vườn, thậm chí có siêu thị.", a: "小区有花园，甚至还有超市。", o: ["甚至小区有花园，超市还。","小区甚至，有花园还超市。"] },
        { time: "Trên mạng", vi: "Dặn bạn đừng cho người khác biết mật khẩu.", a: "别把密码随便告诉别人。", o: ["别随便把别人告诉密码。","把密码别告诉随便别人。"] },
        { time: "Nhà ga", vi: "Nói lạc đường, thế là mở bản đồ.", a: "我迷路了，于是打开地图。", o: ["于是我迷路了，打开地图。","我于是地图，迷路打开了。"] },
      ],
      all: "Quét đủ sáu mã. Bạn sống ở Trung Quốc được rồi đấy!", some: "Mới quét {n} mã. Quét thêm một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Hỏi đường và chỉ đường.", "到十字路口右转就到了。"],
      ["Nhận là đúng rồi nói thêm.", "便宜是便宜，就是太远了。"],
      ["Kể hai điều mình làm được.", "我不仅会扫码，还会网购。"],
      ["Nói điều bất ngờ nhất.", "甚至还有一个超市。"],
      ["Kể việc nối tiếp nhau.", "我饿了，于是去买面包。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Rẻ thì rẻ thật, có điều xa quá.", a: "便宜是便宜，不过太远了。", o: ["便宜是，不过太远了。","不过便宜是便宜，太远了。"] },
      { id: "q2", l: 1, mode: "listen", say: "到十字路口不要过马路，直接右转。", q: "Nghe. Đến ngã tư thì đi thế nào?", a: "rẽ phải", o: ["sang đường","rẽ trái"] },
      { id: "q3", l: 1, mode: "order", q: "Tôi rất thuộc con đường này.", a: ["我","很","熟悉","这条路。"] },
      { id: "q4", l: 1, mode: "mc", q: "我也去那边，___一起走吧。", a: "正好", o: ["直接","目的地"] },
      { id: "q5", l: 1, mode: "tone", say: "直接", q: "Nghe và chọn pinyin đúng.", a: "zhíjiē", o: ["zhījié","zhíjiè"] },
      { id: "q6", l: 1, mode: "tf", q: "陈天中刚来中国，不熟悉路。", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "用手机地图，很快就能找到___。", a: "目的地", o: ["十字路口","正好"] },
      { id: "q8", l: 2, mode: "mc", q: "Cậu ấy không những biết hát mà còn biết nhảy.", a: "他不仅会唱歌，还会跳舞。", o: ["他不仅会唱歌，会跳舞。","不仅他还会唱歌跳舞。"] },
      { id: "q9", l: 2, mode: "listen", say: "昨天我在网上订了一台电脑。", q: "Nghe. Người nói đặt mua gì?", a: "máy tính", o: ["điện thoại","vé tàu"] },
      { id: "q10", l: 2, mode: "order", q: "Tôi thanh toán bằng điện thoại.", a: ["我","用手机","进行","支付。"] },
      { id: "q11", l: 2, mode: "mc", q: "服务员，我们吃好了，___！", a: "结账", o: ["下载","软件"] },
      { id: "q12", l: 2, mode: "tone", say: "购物", q: "Nghe và chọn pinyin đúng.", a: "gòuwù", o: ["gōuwù","gòuwú"] },
      { id: "q13", l: 2, mode: "tf", q: "陈天中不会用手机支付。", a: "Sai", why: "他不仅会扫码结账，还会在网上购物。" },
      { id: "q14", l: 2, mode: "mc", q: "你的___到了，请下楼拿一下。", a: "快递", o: ["支付","购物"] },
      { id: "q15", l: 3, mode: "mc", q: "Anh ấy rất bận, thậm chí cuối tuần cũng làm việc.", a: "他很忙，甚至周末也工作。", o: ["甚至他很忙，周末工作。","他甚至很忙周末，也工作。"] },
      { id: "q16", l: 3, mode: "listen", say: "只有他们用现金结账。", q: "Nghe. Họ trả bằng gì?", a: "tiền mặt", o: ["điện thoại","thẻ"] },
      { id: "q17", l: 3, mode: "order", q: "Điện thoại đã thay đổi cuộc sống của chúng ta.", a: ["手机","改变了","我们的","生活。"] },
      { id: "q18", l: 3, mode: "mc", q: "我想给家人___一些礼物。", a: "寄", o: ["管","乱"] },
      { id: "q19", l: 3, mode: "tone", say: "改变", q: "Nghe và chọn pinyin đúng.", a: "gǎibiàn", o: ["gāibiàn","gǎibiān"] },
      { id: "q20", l: 3, mode: "tf", q: "留学生担心网购时会乱花钱。", a: "Đúng" },
      { id: "q21", l: 3, mode: "mc", q: "网购送___很快，今天买明天到。", a: "货", o: ["等","手指"] },
      { id: "q22", l: 4, mode: "mc", q: "Tôi đói, thế là đi mua bánh mì.", a: "我饿了，于是去买面包。", o: ["于是我饿了，去买面包。","我饿了去买于是面包。"] },
      { id: "q23", l: 4, mode: "listen", say: "别把密码随便告诉别人。", q: "Nghe. Không nên nói gì cho người khác?", a: "mật khẩu", o: ["họ tên","địa chỉ"] },
      { id: "q24", l: 4, mode: "order", q: "Chúng ta phải bảo vệ thông tin cá nhân.", a: ["我们","要","保护","个人信息。"] },
      { id: "q25", l: 4, mode: "mc", q: "订票时要___姓名和手机号。", a: "提供", o: ["保护","能否"] },
      { id: "q26", l: 4, mode: "tone", say: "法律", q: "Nghe và chọn pinyin đúng.", a: "fǎlǜ", o: ["fālǜ","fǎlǚ"] },
      { id: "q27", l: 4, mode: "tf", q: "在网上发自己的机票信息很安全。", a: "Sai", why: "有人建议不要在网上发车票、机票信息。" },
      { id: "q28", l: 4, mode: "mc", q: "我___明天不迟到。", a: "保证", o: ["网络","技术"] },
    ],

    /* the table: thing, sentence, Vietnamese */
    things: [["咖啡", "扫码结账，方便极了。", "Quét mã trả tiền, tiện vô cùng."], ["快递", "昨天网购，今天就送到了。", "Hôm qua mua mạng, hôm nay đã giao đến."], ["地图", "看手机地图，就能找到目的地。", "Xem bản đồ điện thoại là tìm được nơi cần đến."], ["车票", "我不仅订了车票，还订了酒店。", "Tôi không những đặt vé tàu mà còn đặt khách sạn."], ["身份证", "办入住需要提供身份证。", "Nhận phòng cần đưa căn cước."], ["现金", "现金方便是方便，不过很少用了。", "Tiền mặt tiện thì tiện, có điều ít dùng rồi."]],
    shis: [["北京很大", "北京大是大", "路很好找", "Bắc Kinh to thì to thật, có điều đường dễ tìm."], ["网购很方便", "网购方便是方便", "很容易乱花钱", "Mua mạng tiện thì tiện thật, có điều dễ tiêu lung tung."], ["这个菜好吃", "这个菜好吃是好吃", "太贵了", "Món này ngon thì ngon thật, có điều đắt quá."], ["工作很累", "工作累是累", "很有意思", "Việc mệt thì mệt thật, có điều rất thú vị."]],
    evens: [["小区里有花园", "还有球场", "甚至还有一个超市", "Khu nhà có vườn hoa, có sân bóng, thậm chí còn có cả siêu thị."], ["他早上工作", "晚上工作", "甚至周末也工作", "Anh ấy làm buổi sáng, buổi tối, thậm chí cả cuối tuần."], ["手机能买东西", "能订票", "甚至能看病", "Điện thoại mua đồ được, đặt vé được, thậm chí khám bệnh được."]],
  };
  const U = window.PCA_UNIT;
  U.shiSay = (t) => `${t[1]}，不过${t[2]}。`;
  U.evenSay = (t) => `${t[0]}，${t[1]}，${t[2]}。`;
  U.extraSay = [...U.things.map((r) => r[1]), ...U.shis.map((t) => `${t[0]}。`), ...U.shis.map(U.shiSay), ...U.evens.map(U.evenSay), "手机扫一下！", "请问，怎么走？", "扫码结账！", "动动手指！", "保护好密码！", "我会用手机了！"];
  /* six things on the table, each drawn inside a 260 × 220 box */
  const D = "#22146b", G = `stroke="${D}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  U.thing = [
    `<g ${G}><ellipse cx="130" cy="188" rx="92" ry="16" fill="#fff"/><path d="M62 66h128l-14 104a14 14 0 0 1-14 12H90a14 14 0 0 1-14-12z" fill="#fff"/><path d="M188 88h16a24 24 0 0 1 0 54h-22" fill="none"/><ellipse cx="126" cy="66" rx="64" ry="14" fill="#7a3b1e"/><path d="M104 40q-10-12 0-24M140 40q-10-12 0-24" fill="none"/></g>`,
    `<g ${G}><path d="M130 24l96 42v92l-96 44-96-44V66z" fill="#f0b46a"/><path d="M130 110l96-44M130 110L34 66M130 110v92" fill="none"/><path d="M82 45l96 43v34l-24 10V99L58 56z" fill="#ff4d86"/></g>`,
    `<g ${G}><path d="M30 60l66-26 68 26 66-26v128l-66 26-68-26-66 26z" fill="#fff"/><path d="M96 34v128M164 60v128" fill="none"/><path d="M44 146q40-60 76-34t58-40" fill="none" stroke="#ff4d86" stroke-dasharray="2 13" stroke-width="8"/><path d="M196 88c-24-26-24-56 0-56s24 30 0 56z" fill="#ff4d86"/><circle cx="196" cy="54" r="6" fill="#fff"/></g>`,
    `<g ${G} transform="rotate(-8 130 110)"><path d="M24 56h212v34a20 20 0 0 0 0 40v34H24v-34a20 20 0 0 0 0-40z" fill="#fff3a6"/><path d="M178 60v100" stroke-dasharray="4 12" fill="none"/><path d="M48 92h96M48 124h64" fill="none" stroke-width="9"/></g>`,
    `<g ${G}><rect x="26" y="42" width="208" height="136" rx="16" fill="#fff"/><rect x="154" y="66" width="60" height="82" fill="#8fe8c4"/><circle cx="184" cy="94" r="14" fill="${D}"/><path d="M164 146q0-28 20-28t20 28z" fill="${D}"/><path d="M48 76h82M48 106h62M48 138h82" fill="none" stroke-width="9"/></g>`,
    `<g ${G}><rect x="34" y="60" width="166" height="92" rx="6" fill="#ff9dbd" transform="rotate(-10 117 106)"/><rect x="46" y="74" width="166" height="92" rx="6" fill="#ff4d86"/><circle cx="129" cy="120" r="24" fill="#fff"/><circle cx="206" cy="172" r="24" fill="#fff3a6"/><circle cx="206" cy="172" r="12" fill="none"/></g>`];
  U.frame = `<span class="qr"><i></i></span>`;
})();
