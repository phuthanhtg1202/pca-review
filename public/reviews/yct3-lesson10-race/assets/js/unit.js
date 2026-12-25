/* YCT 3 (YCT标准教程 3), Lesson 10: 谁跑得快？ All content of the review page and the presentation. Source: book pages 48–52,
   test script on page 69 and answers on page 70. For children of about 6 to 10.
   From the book: the key sentences, the 8 new words, both "Let's read" talks, the matching task, the song 两只老虎, the story 谁跑得最快？ and the test.
   Written for this page: the tiger-race story around them, the race game, the grammar steps, the review walk, the questions and every Vietnamese line. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  const W = (zh, py, pos, vi, en, hv, i, ex, exVi, note) => ({ zh, py, pos, vi, en, hv, image: img(i), ex: [[ex, exVi]], note });
  const to = (from, to, why) => ({ from, to, why }), fix = (from, to, why) => ({ from, to, why, fix: true });
  window.PCA_UNIT = {
    meta: {
      id: "yct3-lesson10-race", course: "YCT 3", lesson: "Bài 10", kit: ["yct-parts"],
      title: "谁跑得快？", titlePy: "shéi pǎo de kuài", titleVi: "Ai chạy nhanh?",
      hero: "谁跑得快？", heroPy: "shéi pǎo de kuài", line: "Đường đua đã kẻ vạch. Hổ béo, hổ gầy, khỉ và gấu trúc đứng vào làn. Em cá con nào về nhất?",
      about: "Khen và so tốc độ với 跑得快, 吃得多, hỏi ai về nhất với 谁跑第一, nói 些, 知道, 不知道, tả con vật béo gầy, hát bài 两只老虎 và đọc truyện ba con hổ khoe giày. Trang làm theo đường chạy: làn số 1 đến số 8, cờ ca rô và bục nhận giải.",
      theme: "#b83c06", navLabel: "Tám làn chạy", startLabel: "Vào vạch", home: "../../index.html",
    },
    design: {
      concept: "a stadium race seen from above: tiger-orange track, white lane lines, big numbers, a checked finish flag",
      navigation: "eight lanes with giant numbers; the open lane is the winner's, with a checked edge",
      signature: "the race: tap Start, four animals run at random speeds, then answer 谁第一？ 谁跑得慢？ about this very race",
      fonts: ["Protest Strike", "LXGW WenKai GB", "Andika"], palette: ["#b83c06", "#2b1408", "#fff4ea", "#ffc517", "#167a4a", "#1f6fb5"],
      motifs: ["lane lines", "lane numbers", "checked flag", "tiger stripes"],
    },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "不客气": "bú kè qi", "你们": "nǐ men", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "李": "Lǐ", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "客": "kè", "气": "qì", "同": "tóng", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "天": "tiān", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "的": "de", "这": "zhè", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "一个": "yí gè", "复习": "fù xí", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "两": "liǎng", "三": "sān", "会": "huì", "真": "zhēn", "去": "qù", "怎么": "zěn me", "机": "jī", "明": "míng", "看": "kàn", "点": "diǎn", "在": "zài", "电": "diàn", "那": "nà", "块": "kuài", "穿": "chuān", "女": "nǚ", "男": "nán", "好吃": "hǎo chī", "水": "shuǐ", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "还": "hái", "爸爸": "bà ba", "呢": "ne", "不会": "bú huì", "做": "zuò", "上": "shàng", "医生": "yī shēng", "读": "dú", "唱": "chàng", "歌": "gē", "唱歌": "chàng gē", "电视": "diàn shì", "友": "yǒu", "朋": "péng", "医": "yī", "起床": "qǐ chuáng", "对": "duì", "说": "shuō", "要": "yào", "小朋友": "xiǎo péng yǒu", "觉": "jiào", "床": "chuáng", "知": "zhī", "高": "gāo", "下": "xià", "了": "le", "冷": "lěng", "雪": "xuě", "喝": "hē", "四": "sì", "都": "dōu", "汉语": "Hàn yǔ", "她们": "tā men", "晚": "wǎn", "同学们": "tóng xué men", "九": "jiǔ", "飞": "fēi", "谁": "shéi", "妹妹": "mèi mei", "事": "shì", "只": "zhī", "猫": "māo", "小猫": "xiǎo māo", "第": "dì", "小狗": "xiǎo gǒu", "游": "yóu", "是谁": "shì shéi", "教": "jiào", "但": "dàn", "走": "zǒu", "起": "qǐ", "样": "yàng", "爸": "bà", "泳": "yǒng", "比": "bǐ", "色": "sè", "步": "bù", "运动": "yùn dòng", "动": "dòng", "很快": "hěn kuài", "儿": "ér", "出": "chū", "红": "hóng", "乐": "lè", "画": "huà", "画画": "huà huà", "多了": "duō le", "得多": "de duō", "唱得": "chàng de", "快乐": "kuài lè", "小李": "Xiǎo Lǐ", "房": "fáng", "孩": "hái", "跳": "tiào", "舞": "wǔ", "长": "cháng", "张": "zhāng", "红色": "hóng sè", "奶奶": "nǎi nai", "客气": "kè qi", "这只": "zhè zhī", "个子高": "gè zi gāo", "子": "zi", "什": "shén", "么": "me", "复": "fù", "习": "xí", "我的": "wǒ de", "你看": "nǐ kàn", "校": "xiào", "姐": "jiě", "练": "liàn", "故事": "gù shi", "准": "zhǔn", "很好": "hěn hǎo", "星": "xīng", "昨": "zuó", "汉": "hàn", "为": "wèi", "同事": "tóng shì", "邻": "lín", "蛋": "dàn", "糕": "gāo", "奶": "nǎi", "邻居": "lín jū", "然": "rán", "视": "shì", "吃了": "chī le", "鞋": "xié", "朵": "duo", "耳": "ěr", "不吃": "bù chī", "熊": "xióng", "饱": "bǎo", "真的": "zhēn de", "当": "dāng", "得很快": "de hěn kuài", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "阿姨": "ā yí", "叔叔": "shū shu", "饿": "è", "最多": "zuì duō", "红色的": "hóng sè de", "程": "chéng", "护": "hù", "护士": "hù shi", "房东": "fáng dōng", "道": "dào", "象": "xiàng", "强": "qiáng", "虎": "hǔ", "练一练": "liàn yi liàn", "猴": "hóu", "标准": "biāo zhǔn", "不对": "bú duì", "芳": "fāng", "晚了": "wǎn le", "太晚": "tài wǎn", "妹": "mèi", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "伟强": "Wěi qiáng", "伟": "wěi", "对不对": "duì bu duì", "乌": "wū", "龟": "guī", "蜥蜴": "xī yì", "蜈蚣": "wú gōng", "东": "dōng", "弟": "dì", "教程": "jiào chéng", "男的": "nán de", "那我": "nà wǒ", "下雪了": "xià xuě le", "跑得快": "pǎo de kuài", "跑得最快": "pǎo de zuì kuài", "说汉语": "shuō Hàn yǔ", "吃蛋糕": "chī dàn gāo",
      "老虎": "lǎo hǔ", "第一": "dì yī", "第二": "dì èr", "第三": "dì sān", "第四": "dì sì", "第几": "dì jǐ", "胖": "pàng", "瘦": "shòu", "些": "xiē", "这些": "zhè xiē", "那些": "nà xiē", "一些": "yì xiē", "跑得": "pǎo de", "吃得": "chī de", "说得": "shuō de", "下得": "xià de", "看得": "kàn de", "飞得": "fēi de", "游得": "yóu de", "游泳游得": "yóu yǒng yóu de", "得": "de", "快": "kuài", "慢": "màn", "知道": "zhī dào", "不知道": "bù zhī dào", "知道吗": "zhī dào ma",
      "胖的": "pàng de", "瘦的": "shòu de", "那只": "nà zhī", "一只": "yì zhī", "两只": "liǎng zhī", "两只老虎": "liǎng zhī lǎo hǔ", "真的吗": "zhēn de ma", "最": "zuì", "最快": "zuì kuài", "最胖": "zuì pàng", "但是": "dàn shì", "觉得": "jué de", "能": "néng", "跑": "pǎo", "这些天": "zhè xiē tiān", "都在": "dōu zài", "下雪": "xià xuě", "不大": "bú dà", "熊猫": "xióng māo", "猴子": "hóu zi", "很多": "hěn duō",
      "没有": "méi yǒu", "耳朵": "ěr duo", "尾巴": "wěi ba", "真奇怪": "zhēn qí guài", "奇怪": "qí guài", "三个": "sān ge", "当然": "dāng rán", "为什么": "wèi shén me", "穿了": "chuān le", "运动鞋": "yùn dòng xié", "我的鞋": "wǒ de xié", "鞋上": "xié shang", "飞机": "fēi jī", "不胖不瘦": "bú pàng bú shòu",
      "慢一些": "màn yì xiē", "好的": "hǎo de", "对不起": "duì bu qǐ", "中午": "zhōng wǔ", "太多了": "tài duō le", "太多": "tài duō", "晚上": "wǎn shang", "不吃了": "bù chī le", "出去": "chū qù", "走走": "zǒu zou", "九点": "jiǔ diǎn", "怎么还": "zěn me hái", "不起床": "bù qǐ chuáng", "昨晚": "zuó wǎn", "看电视": "kàn diàn shì", "太晚了": "tài wǎn le", "跳舞": "tiào wǔ", "画画儿": "huà huà r", "来": "lái", "块儿": "kuài r", "蛋糕": "dàn gāo", "吧": "ba", "太胖了": "tài pàng le", "不能": "bù néng", "再": "zài", "想喝水": "xiǎng hē shuǐ", "喝水": "hē shuǐ", "吃饱了": "chī bǎo le", "吃多了": "chī duō le", "饿了": "è le", "觉得冷": "jué de lěng", "跑得慢": "pǎo de màn", "怎么了": "zěn me le", "什么": "shén me",
      "哥哥": "gē ge", "游泳": "yóu yǒng", "怎么样": "zěn me yàng", "学校": "xué xiào", "姐姐": "jiě jie", "弟弟": "dì di", "个子": "gè zi", "瘦了": "shòu le", "小老虎": "xiǎo lǎo hǔ", "看什么": "kàn shén me", "也不知道": "yě bù zhī dào", "狗": "gǒu", "鸟": "niǎo", "牛": "niú", "鱼": "yú", "女的": "nǚ de", "月": "yuè", "疒": "nè", "忄": "xīn", "儿歌": "ér gē", "小故事": "xiǎo gù shi", "妈妈": "mā ma", "唱歌唱得": "chàng gē chàng de", "说汉语说得": "shuō Hàn yǔ shuō de", "跑步": "pǎo bù", "一、二、三": "yī èr sān", "它": "tā", "学得": "xué de",
    },

    cast: {
      monkey: { zh: "猴子", vi: "khỉ", image: face("yct-monkey"), voice: "zh-CN-YunxiaNeural" },
      panda: { zh: "熊猫", vi: "gấu trúc", image: face("yct-panda"), voice: "zh-CN-YunxiNeural" },
      thin: { zh: "瘦老虎", vi: "hổ gầy", image: img("face-thin"), voice: "zh-CN-YunxiaNeural" },
      fat: { zh: "胖老虎", vi: "hổ béo", image: img("face-fat"), voice: "zh-CN-YunxiNeural" },
      mid: { zh: "老虎", vi: "hổ vừa vừa", image: img("face-mid"), voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "读一读 1", zh: "这些老虎谁跑得快", tone: "zhè xiē lǎo hǔ", title: "Đàn hổ này, ai chạy nhanh?", say: "这些老虎谁跑得快？",
        place: "Trên khán đài, khỉ và gấu trúc ăn bắp rang, chỉ trỏ đàn hổ đang khởi động dưới sân.", image: img("scene-1"), book: "Sách trang 48 và 49", map: "你觉得谁能跑第一？",
        dialogue: [["monkey", "这些老虎谁跑得快？", "Trong đàn hổ này, ai chạy nhanh?"], ["panda", "不知道。你觉得谁能跑第一？", "Tớ không biết. Cậu nghĩ ai về nhất?"], ["monkey", "瘦的那只。", "Con gầy kia kìa."]],
        words: [
          W("老虎", "lǎo hǔ", "danh từ", "con hổ", "tiger", "lão hổ", "w-laohu", "这些老虎跑得快。", "Những con hổ này chạy nhanh.", "Hổ non cũng gọi là 小老虎, không bỏ chữ 老."),
          W("些", "xiē", "lượng từ", "những, một vài", "some", "ta", "w-xie", "这些老虎。", "Những con hổ này.", "这些 là những… này, 那些 là những… kia, 一些 là một ít."),
          W("得", "de", "trợ từ", "(nối việc làm với lời nhận xét)", "(describes how)", "đắc", "w-de", "他跑得快。", "Bạn ấy chạy nhanh.", "得 đứng ngay sau việc làm, đọc nhẹ."),
          W("快", "kuài", "tính từ", "nhanh", "fast", "khoái", "w-kuai", "谁跑得快？", "Ai chạy nhanh?", "快 cũng là chữ trong 快乐: vui vẻ. Trái nghĩa là 慢: chậm."),
        ],
        grammar: [
          { title: "Làm thế nào: 跑得快", formula: ["老虎", "跑", "得", "快"], image: img("w-de"),
            vi: "Muốn khen chê một việc, đặt 得 ngay sau việc đó, rồi đến lời nhận xét: nhanh, chậm, nhiều, tốt.",
            arrows: [to("老虎跑。", "老虎跑得快。", "Thêm 得 và lời nhận xét."), fix("老虎跑快。", "老虎跑得快。", "Đừng quên 得 ở giữa."), to("跑得快。", "吃得多。", "Đổi việc làm: ăn nhiều.")],
            ex: [["你汉语说得很好。", "Bạn nói tiếng Trung rất tốt."]], build: [["这只老虎", "con hổ này"], ["跑", "chạy"], ["得", "(thế nào?)"], ["很快。", "rất nhanh"]], buildVi: "Con hổ này chạy rất nhanh." },
          { title: "Những… này, những… kia: 这些, 那些", formula: ["这些", "老虎", "很胖"], image: img("w-xie"),
            vi: "Một con: 这只老虎. Nhiều con: 这些老虎. Có 些 rồi thì không dùng 只 nữa.",
            arrows: [to("这只老虎很胖。", "这些老虎很胖。", "Từ một con thành nhiều con."), to("这些老虎。", "那些熊猫。", "Ở xa thì dùng 那些."), fix("这些只老虎。", "这些老虎。", "Đã có 些 thì bỏ 只.")],
            ex: [["那些熊猫很瘦。", "Những con gấu trúc kia rất gầy."]] },
        ],
        chain: { frame: "他___。", vi: "Nhìn hình, khen cả câu.", title: "Bạn ấy giỏi thật!", items: [["跑得快", "Bạn ấy chạy nhanh.", img("w-kuai")], ["吃得多", "Bạn ấy ăn nhiều.", img("i-eat")], ["游得很好", "Bạn ấy bơi rất giỏi.", img("t-b")], ["说得很好", "Bạn ấy nói rất hay.", img("i-speak")]] },
        strokes: ["老", "快"],
      },
      {
        id: "2", time: "读一读 2", zh: "胖的第一", tone: "pàng de dì yī", title: "Con béo về nhất!", say: "瘦的第三，胖的第一。",
        place: "Cờ ca rô phất xuống! Bụi còn mù mịt, khỉ dụi mắt: con nào đứng trên bục cao nhất thế kia?", image: img("scene-2"), book: "Sách trang 48 và 49", map: "那只瘦老虎是第一吗？",
        dialogue: [["panda", "那只瘦老虎是第一吗？", "Con hổ gầy kia về nhất à?"], ["monkey", "瘦的第三，胖的第一。", "Con gầy về thứ ba, con béo về nhất."], ["panda", "真的吗？", "Thật á?"], ["monkey", "那只老虎最胖，但是跑得最快。", "Con hổ ấy béo nhất, nhưng chạy nhanh nhất."]],
        words: [
          W("第一", "dì yī", "số từ", "thứ nhất", "first", "đệ nhất", "w-diyi", "他是第一。", "Bạn ấy về nhất.", "Thêm 第 trước số: 第二 thứ hai, 第三 thứ ba."),
          W("胖", "pàng", "tính từ", "béo, mập", "fat", "bàng", "w-pang", "胖的第一。", "Con béo về nhất.", "Chỉ dùng tả con vật hoặc nhân vật truyện. Chê bạn béo là bất lịch sự đấy!"),
          W("瘦", "shòu", "tính từ", "gầy", "thin", "sấu", "w-shou", "瘦的那只。", "Con gầy kia.", "Trái nghĩa của 瘦 là 胖."),
          W("知道", "zhī dào", "động từ", "biết", "to know", "tri đạo", "w-zhidao", "你知道吗？", "Bạn biết không?", "Không biết: 不知道. Biết làm (bơi, vẽ) thì dùng 会."),
        ],
        grammar: [
          { title: "Con béo, con gầy: 胖的, 瘦的", formula: ["胖", "的", "第一"], image: img("scene-2"),
            vi: "Nói rồi thì khỏi nhắc lại 老虎. Chỉ cần từ tả + 的: “con béo”, “con gầy”.",
            arrows: [to("胖老虎第一。", "胖的第一。", "Bỏ 老虎, giữ 的."), to("胖的第一。", "瘦的第三。", "Đổi con, đổi thứ hạng."), fix("胖第一。", "胖的第一。", "Phải có 的 mới thành “con béo”.")],
            ex: [["我要红色的。", "Tớ muốn cái màu đỏ."]] },
          { title: "Nhất: 跑得最快", formula: ["那只老虎", "最胖", "但是", "跑得最快"], image: img("w-diyi"),
            vi: "最 đứng trước từ tả. Có 得 thì 最 đứng sau 得: chạy nhanh nhất là 跑得最快.",
            arrows: [to("跑得快。", "跑得最快。", "Thêm 最: nhanh nhất."), fix("最跑得快。", "跑得最快。", "最 đứng sau 得."), to("它最胖。", "它最胖，但是跑得最快。", "Nối hai vế trái ngược bằng 但是.")],
            ex: [["谁吃得最多？", "Ai ăn nhiều nhất?"]], build: [["那只老虎", "con hổ kia"], ["最胖，", "béo nhất"], ["但是", "nhưng"], ["跑得最快。", "chạy nhanh nhất"]], buildVi: "Con hổ kia béo nhất nhưng chạy nhanh nhất." },
        ],
        pairTitle: "Làm bình luận viên: một bạn hỏi, một bạn đáp",
        pair: [["你觉得谁能跑第一？", "Bạn nghĩ ai về nhất?"], ["胖的那只。", "Con béo kia."], ["真的吗？它跑得快吗？", "Thật á? Nó chạy nhanh không?"], ["你看，它跑得最快！", "Nhìn kìa, nó chạy nhanh nhất!"]],
        strokes: ["得", "知"],
      },
      {
        id: "3", time: "跑一跑", zh: "两只老虎", tone: "liǎng zhī lǎo hǔ", title: "Vào đường đua", say: "两只老虎，两只老虎，",
        place: "Trống giong cờ mở! Trước khi xuất phát, cả sân vận động cùng hát bài hai con hổ.", image: img("scene-3"), book: "Sách trang 50 và 51", map: "跑得快，跑得快，",
        words: [], grammar: [],
        match: { vi: "Nối hai nửa câu có 但是", pairs: [{ l: "这些老虎很胖，", r: "但是跑得最快。", say: "这些老虎很胖，但是跑得最快。", vi: "Những con hổ này rất béo, nhưng chạy nhanh nhất." }, { l: "这些天都在下雪，", r: "但是下得不大。", say: "这些天都在下雪，但是下得不大。", vi: "Mấy hôm nay tuyết rơi suốt, nhưng rơi không nhiều." }, { l: "那些熊猫很瘦，", r: "但是吃得很多。", say: "那些熊猫很瘦，但是吃得很多。", vi: "Những con gấu trúc kia rất gầy, nhưng ăn rất nhiều." }] },
        game: { zh: "谁跑得快？", vi: "Bốn làn chạy", lead: "Trước khi bấm, mỗi bạn chọn một con vật và hô to: 我觉得…能跑第一！ Chạy xong, trả lời ba câu hỏi về cuộc đua vừa rồi.", cls: "on-pale" },
        chant: { zh: "两只老虎", vi: "Bài hát hai con hổ", how: "Hát theo điệu “Kìa con bướm vàng”. Câu 3 và 4 chạy tại chỗ, câu 5 bịt tai, câu 6 sờ đuôi, câu 7 lắc đầu.",
          lines: [{ zh: "两只老虎，两只老虎，", vi: "Hai con hổ, hai con hổ,", image: img("r-1") }, { zh: "跑得快，跑得快，", vi: "chạy thật nhanh, chạy thật nhanh,", image: img("r-2") }, { zh: "一只没有耳朵，", vi: "một con không có tai,", image: img("r-3") }, { zh: "一只没有尾巴，", vi: "một con không có đuôi,", image: img("r-4") }, { zh: "真奇怪，真奇怪。", vi: "lạ thật là lạ, lạ thật là lạ.", image: img("r-5") }] },
        strokes: ["只", "虎"],
      },
      {
        id: "4", time: "小故事", zh: "谁跑得最快", tone: "shéi pǎo de zuì kuài", title: "Truyện: Ai chạy nhanh nhất?", say: "我们三个谁跑得最快？",
        place: "Ba con hổ cãi nhau trước giờ thi. Con gầy khoe đôi giày mới, trên giày có… máy bay!", image: img("st-3"), book: "Sách trang 51", map: "飞机飞得最快，当然我是第一。",
        words: [], grammar: [], strokes: ["第", "飞"],
        story: { zh: "谁跑得最快？", vi: "Ai chạy nhanh nhất?", after: "Kể tiếp hình thứ năm: kết quả thế nào? 谁是第一？为什么？",
          panels: [
            { image: img("st-1"), lines: [["mid", "我们三个谁跑得最快？", "Ba đứa mình, ai chạy nhanh nhất?"], ["thin", "当然是我。", "Tất nhiên là tớ."]] },
            { image: img("st-2"), lines: [["fat", "为什么？", "Vì sao?"], ["thin", "我穿了运动鞋。", "Tớ đi giày thể thao."]] },
            { image: img("st-3"), lines: [["fat", "我也穿了运动鞋。", "Tớ cũng đi giày thể thao mà."], ["thin", "我的鞋上有“飞机”。", "Trên giày của tớ có “máy bay”."]] },
            { image: img("st-4"), lines: [["thin", "飞机飞得最快，当然我是第一。", "Máy bay bay nhanh nhất, tất nhiên tớ về nhất."]] },
          ] },
      },
      {
        id: "5", time: "练一练", zh: "对不对", tone: "duì bu duì", title: "Làm bài kiểm tra trong sách", say: "你能跑慢一些吗？",
        place: "Khởi động xong đầu óc cũng nhanh hơn. Ngồi xuống bãi cỏ giữa sân, làm bài trong sách.", image: img("scene-5"), book: "Sách trang 52", map: "你哥哥游泳游得怎么样？",
        words: [], grammar: [], strokes: [],
        listen: { how: "mc", items: [
          { talk: [["m", "你能跑慢一些吗？", "Bạn chạy chậm lại một chút được không?"], ["w", "好的，对不起。", "Được, tớ xin lỗi."]], ask: "女的怎么样？", askVi: "Bạn nữ thế nào?", o: ["跑得慢", "跑得快", "不知道"], a: "跑得快", why: "Phải nhờ chạy chậm lại, nghĩa là đang chạy rất nhanh." },
          { talk: [["m", "我中午吃得太多，晚上不吃了。", "Trưa tớ ăn nhiều quá, tối không ăn nữa."], ["w", "那我们出去走走？", "Vậy mình ra ngoài đi dạo nhé?"]], ask: "男的怎么了？", askVi: "Bạn nam làm sao thế?", o: ["饿了", "吃多了", "觉得冷"], a: "吃多了", why: "吃得太多: ăn nhiều quá." },
          { talk: [["m", "九点了，你怎么还不起床？", "Chín giờ rồi, sao con vẫn chưa dậy?"], ["w", "我昨晚看电视看得太晚了。", "Tối qua con xem ti vi muộn quá."]], ask: "女的昨晚做什么了？", askVi: "Tối qua bạn nữ làm gì?", o: ["跳舞", "看电视", "画画儿"], a: "看电视", why: "看电视看得太晚: xem ti vi đến muộn." },
          { talk: [["m", "来，吃块儿蛋糕吧。", "Nào, ăn miếng bánh đi."], ["w", "不，我太胖了，我不能再吃蛋糕了。", "Không, tôi béo quá, không ăn thêm bánh được nữa."]], ask: "女的怎么不吃蛋糕？", askVi: "Sao cô ấy không ăn bánh?", o: ["想喝水", "吃饱了", "太胖了"], a: "太胖了", why: "Cô ấy nói 我太胖了." },
        ] },
        read: { how: "pics", pics: [["A", img("t-a"), "các bạn gái đứng cân"], ["B", img("t-b"), "người bơi bướm"], ["C", img("t-c"), "chị cao, em thấp"], ["D", img("t-d"), "hổ con"]],
          items: [
            { talk: [["m", "你哥哥游泳游得怎么样？", "Anh cậu bơi thế nào?"], ["b", "在我们学校是第一。", "Ở trường tớ, anh ấy là số một."]], a: "B", why: "Hỏi về bơi: 游泳." },
            { talk: [["g", "姐姐比弟弟个子高。", "Chị cao hơn em."], ["b", "但是弟弟比姐姐跑得快。", "Nhưng em chạy nhanh hơn chị."]], a: "C", why: "Hình C có chị cao và em thấp." },
            { talk: [["g", "姐姐，你胖了吗？", "Chị ơi, chị béo lên à?"], ["w", "没有，我瘦了一些。", "Không, chị gầy đi một chút."]], a: "A", why: "Đứng lên cân để biết béo lên hay gầy đi." },
            { talk: [["b", "那只小老虎在看什么呢？", "Con hổ con kia đang nhìn gì thế?"], ["g", "我也不知道。", "Tớ cũng không biết."]], a: "D", why: "小老虎 là hổ con." },
          ] },
        tricky: [["de", "pǎo de kuài", "得 đọc nhẹ, ngắn, miệng gần như không mở.", "跑得快"], ["zh", "zhī dào", "Cong lưỡi, âm “i” đọc gần như “ư”.", "知道"], ["sh", "shòu", "Cong lưỡi, rồi “âu” rơi giọng xuống.", "瘦"], ["p", "pàng, pǎo", "Bật hơi thật mạnh: thổi bay được tờ giấy trước miệng.", "胖"]],
      },
    ],

    walk: {
      intro: "Em là bình luận viên. Mỗi câu nói đúng, con hổ của em vượt lên một chặng.", got: "Đúng rồi, vượt thêm một chặng!",
      stops: [
        { time: "Khán đài", vi: "Hỏi bạn xem đàn hổ này con nào chạy nhanh.", a: "这些老虎谁跑得快？", o: ["这些老虎谁跑快得？", "这只老虎是谁？"] },
        { time: "Vạch xuất phát", vi: "Bạn hỏi mà mình không biết. Đáp gì?", a: "不知道。", o: ["不会。", "不客气。"] },
        { time: "Vòng 1", vi: "Hỏi bạn đoán ai về nhất.", a: "你觉得谁能跑第一？", o: ["你觉得谁能吃一个？", "你第一能跑谁？"] },
        { time: "Vòng 2", vi: "Con hổ béo chạy nhanh nhất. Hô thế nào?", a: "胖老虎跑得最快！", o: ["胖老虎最跑得快！", "胖老虎跑得最慢！"] },
        { time: "Vạch đích", vi: "Con gầy về thứ ba, con béo về nhất.", a: "瘦的第三，胖的第一。", o: ["瘦的第一，胖的第三。", "瘦第三，胖第一的。"] },
        { time: "Bục trao giải", vi: "Bạn không tin nổi. Bạn kêu lên thế nào?", a: "真的吗？", o: ["好吃吗？", "再见！"] },
      ],
      all: "Đủ sáu chặng, em về nhất!", some: "Được {n} chặng. Chạy lại một vòng để về đích nhé.",
    },
    cando: [["Hỏi ai chạy nhanh.", "谁跑得快？"], ["Nói mình không biết.", "不知道。"], ["Nói ai về nhất, ai về thứ ba.", "瘦的第三，胖的第一。"], ["Khen ai làm gì giỏi nhất.", "他跑得最快。"], ["Hát bài hai con hổ.", "两只老虎，两只老虎，"]],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Hỏi: ai chạy nhanh?", a: "谁跑得快？", o: ["谁跑快得？", "谁快得跑？"] },
      { id: "q2", l: 1, mode: "listen", say: "你觉得谁能跑第一？", q: "Nghe. Bạn ấy hỏi gì?", a: "Cậu nghĩ ai về nhất?", o: ["Cậu chạy nhanh không?", "Cậu thích con nào?"] },
      { id: "q3", l: 1, mode: "order", q: "Con hổ này chạy rất nhanh.", a: ["这只老虎", "跑", "得", "很快。"] },
      { id: "q4", l: 1, mode: "tone", say: "老虎", q: "Nghe và chọn pinyin đúng.", a: "lǎohǔ", o: ["láohú", "lǎohù"] },
      { id: "q5", l: 1, mode: "mc", q: "“Những con hổ này” nói thế nào?", a: "这些老虎", o: ["这些只老虎", "这只老虎"], why: "Có 些 thì không dùng 只." },
      { id: "q6", l: 1, mode: "tf", q: "他跑快 là câu đúng.", a: "Sai", why: "Phải có 得: 他跑得快." },
      { id: "q7", l: 2, mode: "mc", q: "“Con béo về nhất” là câu nào?", a: "胖的第一。", o: ["胖第一的。", "第一的胖。"] },
      { id: "q8", l: 2, mode: "listen", say: "瘦的第三，胖的第一。", q: "Nghe. Con gầy về thứ mấy?", a: "thứ ba", o: ["thứ nhất", "thứ hai"] },
      { id: "q9", l: 2, mode: "order", q: "Con hổ kia béo nhất nhưng chạy nhanh nhất.", a: ["那只老虎最胖，", "但是", "跑得", "最快。"] },
      { id: "q10", l: 2, mode: "tone", say: "知道", q: "Nghe và chọn pinyin đúng.", a: "zhīdào", o: ["zhídào", "zhǐdào"] },
      { id: "q11", l: 2, mode: "mc", q: "Trái nghĩa của 胖 là gì?", a: "瘦", o: ["快", "高"] },
      { id: "q12", l: 2, mode: "tf", q: "“Không biết” là 不知道.", a: "Đúng", why: "知道 là biết, thêm 不 là không biết." },
      { id: "q13", l: 3, mode: "mc", q: "那些熊猫很瘦，… Nối tiếp thế nào?", a: "但是吃得很多。", o: ["但是下得不大。", "但是很瘦。"] },
      { id: "q14", l: 3, mode: "listen", say: "一只没有尾巴，", q: "Nghe bài hát. Con hổ này không có gì?", a: "đuôi", o: ["tai", "chân"] },
      { id: "q15", l: 3, mode: "mc", q: "Hát tiếp: 两只老虎，两只老虎，…", a: "跑得快，跑得快，", o: ["真奇怪，真奇怪。", "吃得多，吃得多，"] },
      { id: "q16", l: 3, mode: "order", q: "Tuyết rơi, nhưng rơi không nhiều.", a: ["下雪了，", "但是", "下得", "不大。"] },
      { id: "q17", l: 4, mode: "mc", q: "Vì sao hổ gầy nghĩ mình về nhất?", a: "鞋上有“飞机”。", o: ["它最胖。", "它没有鞋。"] },
      { id: "q18", l: 4, mode: "listen", say: "我也穿了运动鞋。", q: "Nghe. Bạn ấy cũng đi gì?", a: "giày thể thao", o: ["máy bay", "dép"] },
      { id: "q19", l: 4, mode: "mc", q: "Cái gì bay nhanh nhất trong truyện?", a: "飞机", o: ["老虎", "熊猫"] },
      { id: "q20", l: 4, mode: "tf", q: "当然是我 nghĩa là “tất nhiên là tớ”.", a: "Đúng", why: "当然 là tất nhiên." },
      { id: "q21", l: 5, mode: "listen", say: "我昨晚看电视看得太晚了。", q: "Nghe. Vì sao bạn ấy dậy muộn?", a: "vì xem ti vi khuya", o: ["vì vẽ tranh khuya", "vì ăn nhiều quá"] },
      { id: "q22", l: 5, mode: "mc", q: "Em bé chạy nhanh quá, sợ ngã. Bảo em thế nào?", a: "你能跑慢一些吗？", o: ["你能跑快一些吗？", "你跑得第一吗？"] },
      { id: "q23", l: 5, mode: "mc", q: "你哥哥游泳游得怎么样？ Câu nào trả lời đúng?", a: "他游得很快。", o: ["他游很快。", "他很游得快。"] },
      { id: "q24", l: 5, mode: "tone", say: "第一", q: "Nghe và chọn pinyin đúng.", a: "dìyī", o: ["díyī", "dìyí"] },
    ],
    runners: [["胖老虎", "hổ béo", "face-fat"], ["瘦老虎", "hổ gầy", "face-thin"], ["猴子", "khỉ", "i-monkey"], ["熊猫", "gấu trúc", "i-panda"]],
    extraSay: ["谁第一？", "谁跑得最慢？", "谁第二？", "谁第三？", "一、二、三，跑！", "真的吗？", "他游得很快。", "你们学得最快！再见！"].concat(["胖老虎", "瘦老虎", "猴子", "熊猫"].flatMap((x) => [`${x}第一。`, `${x}第二。`, `${x}第三。`, `${x}跑得最慢。`])),
  };
})();
