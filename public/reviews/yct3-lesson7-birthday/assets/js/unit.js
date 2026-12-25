/* YCT 3 (YCT标准教程 3), Lesson 7: 生日快乐！ All content of the review page and the presentation. Source: book pages 33–37,
   test script on page 69 and answers on page 70. For children of about 6 to 10.
   From the book: the key sentences, the 9 new words, both "Let's read" talks, the 吧 / 但是 pair talk, the birthday song, the Chinese birthday customs and the test.
   Written for this page: the secret-party story around them, the present game, the grammar steps, the review walk, the questions and every Vietnamese line. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  const W = (zh, py, pos, vi, en, hv, i, ex, exVi, note) => ({ zh, py, pos, vi, en, hv, image: img(i), ex: [[ex, exVi]], note });
  const to = (from, to, why) => ({ from, to, why }), fix = (from, to, why) => ({ from, to, why, fix: true });
  window.PCA_UNIT = {
    meta: {
      id: "yct3-lesson7-birthday", course: "YCT 3", lesson: "Bài 7", kit: ["yct-parts"],
      title: "生日快乐！", titlePy: "shēng rì kuài lè", titleVi: "Chúc mừng sinh nhật!",
      hero: "生日快乐！", heroPy: "shēng rì kuài lè", line: "Suỵt! Mai là sinh nhật mẹ, hai chị em đang bí mật chuẩn bị. Làm bánh thì chưa biết, nhưng vẽ bánh thì giỏi lắm!",
      about: "Chúc mừng sinh nhật, rủ nhau làm việc với …吧, nói “không… nhưng…” với 不…，但是…, tặng quà với 送 và 给, hát bài 生日快乐歌, tìm hiểu mì trường thọ, mười hai con giáp và lễ thôi nôi của Trung Quốc. Trang làm theo chiếc bánh sinh nhật nhiều tầng và những cây nến.",
      theme: "#b5176b", navLabel: "Những cây nến", startLabel: "Thắp nến nào", home: "../../index.html",
    },
    design: {
      concept: "a secret birthday party: a tall layer cake with dripping icing, candles, ribbons and paper flowers in magenta",
      navigation: "a row of birthday candles; the open part is the lit one",
      signature: "the present maker: pick a person, pick a present, a ribbon ties itself and the sentence is said: 我送妈妈花",
      fonts: ["Lemonada", "LXGW WenKai GB", "Andika"], palette: ["#b5176b", "#4a0a30", "#fff1f7", "#ffd166", "#35b5a2", "#ff7a59"],
      motifs: ["candles", "dripping icing", "ribbons", "sprinkles"],
    },
    hero: { image: img("hero"), focus: "50% 30%" },

    lexicon: {
      /* earlier lessons */ "根": "gēn", "蜡": "là", "不客气": "bú kè qi", "谢谢": "xiè xie", "大家": "dà jiā", "再见": "zài jiàn", "李": "Lǐ", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "天": "tiān", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "复习": "fù xí", "个": "gè", "没": "méi", "二": "èr", "三": "sān", "六": "liù", "今天": "jīn tiān", "今": "jīn", "怎么": "zěn me", "买": "mǎi", "明": "míng", "看": "kàn", "在": "zài", "电": "diàn", "那": "nà", "怎么样": "zěn me yàng", "女": "nǚ", "男": "nán", "这个": "zhè ge", "水": "shuǐ", "果": "guǒ", "中": "zhōng", "还是": "hái shì", "我们": "wǒ men", "他": "tā", "还": "hái", "和": "hé", "做": "zuò", "电话": "diàn huà", "上": "shàng", "医生": "yī shēng", "读": "dú", "歌": "gē", "友": "yǒu", "朋": "péng", "医": "yī", "昨天": "zuó tiān", "对": "duì", "要": "yào", "小朋友": "xiǎo péng yǒu", "觉": "jiào", "日": "rì", "班": "bān", "来": "lái", "可": "kě", "以": "yǐ", "打": "dǎ", "四": "sì", "月": "yuè", "中国": "Zhōng guó", "国": "guó", "话": "huà", "她们": "tā men", "晚": "wǎn", "同学们": "tóng xué men", "爱": "ài", "晚上": "wǎn shang", "没关系": "méi guān xi", "谁": "shéi", "哥哥": "gē ge", "妹妹": "mèi mei", "号": "hào", "现在": "xiàn zài", "事": "shì", "猫": "māo", "狗": "gǒu", "是谁": "shì shéi", "过": "guò", "教": "jiào", "但": "dàn", "起": "qǐ", "样": "yàng", "面": "miàn", "礼": "lǐ", "快": "kuài", "爸": "bà", "球": "qiú", "得": "de", "比": "bǐ", "条": "tiáo", "鱼": "yú", "几个": "jǐ gè", "最": "zuì", "儿": "ér", "每": "měi", "乐": "lè", "画画": "huà huà", "漂": "piào", "小李": "Xiǎo Lǐ", "房": "fáng", "孩": "hái", "跳": "tiào", "舞": "wǔ", "包": "bāo", "张": "zhāng", "客气": "kè qi", "真好": "zhēn hǎo", "不快": "bú kuài", "周": "zhōu", "子": "zi", "越": "yuè", "什": "shén", "么": "me", "复": "fù", "习": "xí", "我的": "wǒ de", "你的": "nǐ de", "姐": "jiě", "练": "liàn", "不会做": "bú huì zuò", "自": "zì", "准": "zhǔn", "很好": "hěn hǎo", "十二": "shí èr", "星": "xīng", "现": "xiàn", "昨": "zuó", "汉": "hàn", "同事": "tóng shì", "关": "guān", "亮": "liàng", "邻": "lín", "山": "shān", "蛋": "dàn", "糕": "gāo", "奶": "nǎi", "邻居": "lín jū", "吃了": "chī le", "南": "nán", "关系": "guān xì", "不吃": "bù chī", "熊猫": "xióng māo", "熊": "xióng", "饱": "bǎo", "李叔叔": "Lǐ shū shu", "张阿姨": "Zhāng ā yí", "阿姨": "ā yí", "叔叔": "shū shu", "饿": "è", "程": "chéng", "护": "hù", "饿了": "è le", "物": "wù", "护士": "hù shi", "房东": "fáng dōng", "不好吃": "bù hǎo chī", "人生": "rén shēng", "象": "xiàng", "强": "qiáng", "老虎": "lǎo hǔ", "练一练": "liàn yi liàn", "猴子": "hóu zi", "标准": "biāo zhǔn", "不好": "bù hǎo", "送你": "sòng nǐ", "不对": "bú duì", "面条": "miàn tiáo", "芳": "fāng", "给我": "gěi wǒ", "妹": "mèi", "画画儿": "huà huà r", "唱一唱": "chàng yi chàng", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "四号": "sì hào", "伟强": "Wěi qiáng", "伟": "wěi", "对不对": "duì bu duì", "乌": "wū", "龟": "guī", "生肖": "shēng xiào", "蜥蜴": "xī yì", "蜈蚣": "wú gōng", "东": "dōng", "弟": "dì", "教程": "jiào chéng", "这是": "zhè shì", "不吃了": "bù chī le", "在哪儿": "zài nǎr", "给他": "gěi tā", "爷": "yé", "己": "jǐ",
      "礼物": "lǐ wù", "花": "huā", "蛋糕": "dàn gāo", "生日": "shēng rì", "送": "sòng", "给": "gěi", "吧": "ba", "但是": "dàn shì", "快乐": "kuài lè", "生日快乐": "shēng rì kuài lè", "明天": "míng tiān", "妈妈": "mā ma", "爸爸": "bà ba", "爷爷": "yé ye", "奶奶": "nǎi nai", "姐姐": "jiě jie", "弟弟": "dì di", "老师": "lǎo shī", "朋友": "péng you", "一个": "yí ge", "不会": "bú huì", "会": "huì", "画": "huà", "太漂亮了": "tài piào liang le", "漂亮": "piào liang", "可以": "kě yǐ", "了": "le",
      "祝": "zhù", "每天": "měi tiān", "生日快乐歌": "shēng rì kuài lè gē", "长寿面": "cháng shòu miàn", "十二生肖": "shí èr shēng xiào", "抓周": "zhuā zhōu", "寿比南山": "shòu bǐ nán shān", "面条儿": "miàn tiáo r", "中国人": "Zhōng guó rén", "越南人": "Yuè nán rén", "一起": "yì qǐ", "唱歌": "chàng gē", "跳舞": "tiào wǔ", "唱": "chàng", "好吃": "hǎo chī", "不好看": "bù hǎo kàn", "好看": "hǎo kàn", "打电话": "dǎ diàn huà", "来吧": "lái ba",
      "想要": "xiǎng yào", "不饿": "bú è", "没吃饱": "méi chī bǎo", "想吃": "xiǎng chī", "几号": "jǐ hào", "哪天": "nǎ tiān", "那天": "nà tiān", "小狗": "xiǎo gǒu", "玩": "wán", "不快乐": "bú kuài lè", "怎么了": "zěn me le", "水果": "shuǐ guǒ", "谁送": "shéi sòng", "我们班": "wǒ men bān", "同学": "tóng xué", "真": "zhēn", "哪儿": "nǎr", "不是": "bú shì", "自己": "zì jǐ", "让": "ràng", "看看": "kàn kan", "最爱": "zuì ài", "汉语": "Hàn yǔ", "说": "shuō", "女的": "nǚ de", "男的": "nán de", "觉得": "jué de", "什么": "shén me", "都": "dōu", "辶": "chuò", "艹": "cǎo", "吃面条儿": "chī miàn tiáo r", "吃蛋糕": "chī dàn gāo", "书": "shū", "包子": "bāo zi", "篮球": "lán qiú", "小猫": "xiǎo māo", "寿": "shòu", "长": "cháng", "过生日": "guò shēng rì", "越南": "Yuè nán",
    },

    cast: {
      jiejie: { zh: "姐姐", vi: "chị gái", image: face("yct-jiejie"), voice: "zh-CN-XiaoyiNeural" },
      didi: { zh: "弟弟", vi: "em trai", image: face("yct-didi"), voice: "zh-CN-YunxiaNeural" },
      mama: { zh: "妈妈", vi: "mẹ", image: face("yct-mama"), voice: "zh-CN-XiaoxiaoNeural" },
    },

    lessons: [
      {
        id: "1", time: "读一读 1", zh: "我们给妈妈做一个蛋糕吧", tone: "wǒ men gěi mā ma", title: "Mình làm bánh cho mẹ đi!", say: "我们给妈妈做一个蛋糕吧。",
        place: "Buổi tối, hai chị em chui vào lều chăn, thì thầm bàn chuyện sinh nhật mẹ.", image: img("scene-1"), book: "Sách trang 33 và 34", map: "明天是妈妈的生日。",
        dialogue: [["jiejie", "明天是妈妈的生日。我们送她什么礼物？", "Mai là sinh nhật mẹ. Mình tặng mẹ quà gì nhỉ?"], ["didi", "我们给妈妈做一个蛋糕吧。", "Mình làm một cái bánh kem cho mẹ đi."], ["jiejie", "你会做蛋糕吗？", "Em biết làm bánh kem không?"], ["didi", "不会，但是我会画蛋糕。", "Không ạ, nhưng em biết vẽ bánh kem."]],
        words: [
          W("生日", "shēng rì", "danh từ", "sinh nhật", "birthday", "sinh nhật", "w-shengri", "明天是妈妈的生日。", "Mai là sinh nhật mẹ.", "Đọc theo âm Hán Việt là hiểu ngay: sinh nhật!"),
          W("礼物", "lǐ wù", "danh từ", "món quà", "present", "lễ vật", "w-liwu", "送你一个礼物。", "Tặng bạn một món quà.", "“Lễ vật”: nhận bằng hai tay nhé."),
          W("送", "sòng", "động từ", "tặng", "to give as a present", "tống", "w-song", "我们送她什么礼物？", "Mình tặng mẹ quà gì?", "送 + ai + cái gì: 送妈妈花."),
          W("蛋糕", "dàn gāo", "danh từ", "bánh kem, bánh ngọt", "cake", "đản cao", "w-dangao", "这个蛋糕很好吃。", "Cái bánh này rất ngon.", "蛋 là trứng, 糕 là bánh: bánh làm từ trứng."),
          W("但是", "dàn shì", "liên từ", "nhưng", "but", "đãn thị", "w-danshi", "不会，但是我会画蛋糕。", "Không, nhưng em biết vẽ bánh.", "Trước 但是 có dấu phẩy, giống “, nhưng”."),
        ],
        grammar: [
          { title: "Rủ nhau làm: …吧", formula: ["我们", "给妈妈", "做一个蛋糕", "吧"], image: img("scene-1"),
            vi: "Thêm 吧 ở cuối câu là rủ rê: “… đi, … nhé”. 给妈妈 là “cho mẹ”, đứng trước việc làm.",
            arrows: [to("我们唱歌。", "我们唱歌吧。", "Thêm 吧: mình hát đi!"), to("我们做蛋糕吧。", "我们给妈妈做蛋糕吧。", "Làm cho ai: 给 + người đứng trước 做."), fix("我们做蛋糕给妈妈吧。", "我们给妈妈做蛋糕吧。", "Khác tiếng Việt: “cho mẹ” nói trước “làm bánh”.")],
            ex: [["给爸爸打电话吧。", "Gọi điện cho bố đi."]], build: [["我们", "mình"], ["给妈妈", "cho mẹ"], ["做一个蛋糕", "làm một cái bánh"], ["吧。", "đi"]], buildVi: "Mình làm một cái bánh cho mẹ đi." },
          { title: "Không… nhưng…: 不…，但是…", formula: ["我不会做蛋糕", "但是", "我会画蛋糕"], join: "，", image: img("w-danshi"),
            vi: "Nói điều chưa được trước, rồi 但是, rồi nói điều hay ho phía sau.",
            arrows: [to("我不会唱歌。", "我不会唱歌，但是我会跳舞。", "Thêm 但是 và một điều mình làm được."), to("蛋糕好吃。", "蛋糕好吃，但是不好看。", "Khen rồi chê một chút."), fix("但是我会画，我不会做。", "我不会做，但是我会画。", "但是 đứng ở nửa câu sau.")],
            ex: [["这个蛋糕好吃，但是不好看。", "Cái bánh này ngon nhưng không đẹp."]] },
        ],
        strokes: ["生", "日"],
      },
      {
        id: "2", time: "读一读 2", zh: "妈妈，生日快乐", tone: "mā ma, shēng rì kuài lè", title: "Mẹ ơi, chúc mừng sinh nhật!", say: "妈妈，生日快乐！",
        place: "Sáng hôm sau, mẹ vừa mở cửa phòng thì hoa giấy bay đầy trời. Em trai không rời mắt khỏi chiếc bánh.", image: img("scene-2"), book: "Sách trang 33 và 34", map: "这是我们送您的花。",
        dialogue: [["jiejie", "妈妈，生日快乐！这是我们送您的花。", "Mẹ ơi, chúc mừng sinh nhật mẹ! Đây là hoa chúng con tặng mẹ."], ["mama", "太漂亮了，谢谢。", "Đẹp quá, cảm ơn các con."], ["didi", "妈妈，现在可以吃蛋糕吗？", "Mẹ ơi, giờ ăn bánh được chưa ạ?"]],
        words: [
          W("快乐", "kuài lè", "tính từ", "vui vẻ", "happy", "khoái lạc", "w-kuaile", "生日快乐！", "Chúc mừng sinh nhật!", "Thêm 快乐 vào ngày lễ là thành lời chúc."),
          W("花", "huā", "danh từ", "hoa", "flower", "hoa", "w-hua", "这是我们送您的花。", "Đây là hoa chúng con tặng mẹ.", "Trên đầu chữ 花 có 艹: cây cỏ."),
          W("给", "gěi", "giới từ, động từ", "cho", "for; to give", "cấp", "w-gei", "我给妈妈做蛋糕。", "Tớ làm bánh cho mẹ.", "给他打电话: gọi điện cho bạn ấy."),
          W("吧", "ba", "trợ từ", "đi, nhé (rủ rê)", "let's", "ba", "w-ba", "我们一起唱歌吧！", "Mình cùng hát đi!", "吧 đọc nhẹ, không có thanh."),
        ],
        grammar: [
          { title: "Tặng ai cái gì: 送 + ai + quà", formula: ["我", "送", "妈妈", "花"], image: img("scene-2"),
            vi: "Nói ai tặng, 送, người nhận, rồi món quà. Giống hệt tiếng Việt!",
            arrows: [to("我送花。", "我送妈妈花。", "Thêm người nhận ngay sau 送."), to("我送妈妈花。", "这是我送妈妈的花。", "Món quà tớ tặng mẹ: thêm 的 trước món quà."), fix("我送花妈妈。", "我送妈妈花。", "Người nhận trước, quà sau.")],
            ex: [["送你一个礼物！", "Tặng bạn một món quà!"]], build: [["这是", "đây là"], ["我们", "chúng con"], ["送您的", "tặng mẹ"], ["花。", "hoa"]], buildVi: "Đây là hoa chúng con tặng mẹ." },
        ],
        chain: { frame: "我送___一个礼物。", vi: "Đổi người nhận, vừa nói vừa đưa hai tay.", title: "Tớ tặng ai nhỉ?", items: [["妈妈", "Tớ tặng mẹ một món quà.", img("p-mama")], ["爸爸", "Tớ tặng bố một món quà.", img("p-baba")], ["奶奶", "Tớ tặng bà một món quà.", img("p-nainai")], ["老师", "Tớ tặng cô giáo một món quà.", img("p-laoshi")]] },
        pairTitle: "Bạn rủ, mình thú nhận chưa biết làm",
        pair: [["来，一起唱歌吧！", "Nào, cùng hát đi!"], ["但是我不会唱。", "Nhưng tớ không biết hát."], ["一起跳舞吧！", "Cùng nhảy đi!"], ["我不会跳舞，但是我会画画儿。", "Tớ không biết nhảy, nhưng tớ biết vẽ."]],
        strokes: ["花", "乐"],
      },
      {
        id: "3", time: "唱一唱", zh: "祝你生日快乐", tone: "zhù nǐ shēng rì kuài lè", title: "Hát mừng và gói quà", say: "祝你生日快乐，",
        place: "Đèn tắt, nến sáng. Cả nhà vỗ tay hát, còn bàn bên kia chất đầy quà chờ thắt nơ.", image: img("scene-3"), book: "Sách trang 34 và 35", map: "祝你每天快乐！",
        words: [], grammar: [],
        chant: { zh: "生日快乐歌", vi: "Bài hát mừng sinh nhật", how: "Hát theo điệu bài mừng sinh nhật ai cũng biết. Lần hai, thay 妈妈 bằng tên một bạn có sinh nhật tháng này.",
          lines: [{ zh: "祝你生日快乐，", vi: "Chúc bạn sinh nhật vui vẻ,", image: img("w-dangao") }, { zh: "祝你生日快乐，", vi: "chúc bạn sinh nhật vui vẻ,", image: img("w-hua") }, { zh: "祝妈妈生日快乐，", vi: "chúc mẹ sinh nhật vui vẻ,", image: img("p-mama") }, { zh: "祝你每天快乐！", vi: "chúc mẹ ngày nào cũng vui!", image: img("w-kuaile") }] },
        game: { zh: "送礼物", vi: "Bàn gói quà", lead: "Chọn một người và một món quà. Nơ thắt xong thì đọc to câu tặng quà. Tặng đủ sáu người nhé!", cls: "on-pale" },
        strokes: ["礼", "送"],
      },
      {
        id: "4", time: "中国生日", zh: "中国人过生日", tone: "Zhōng guó rén guò shēng rì", title: "Sinh nhật ở Trung Quốc", say: "中国人生日吃面条儿。",
        place: "Ngày sinh nhật, bạn nhỏ Trung Quốc ăn mì thật dài, xem mình cầm tinh con gì. Còn em bé tròn một tuổi thì được bốc đồ!", image: img("scene-4"), book: "Sách trang 36", map: "中国人生日吃面条儿。",
        words: [], grammar: [], strokes: ["长", "寿"],
        culture: { note: "Giới thiệu hoặc hỏi: ở nhà mình, sinh nhật ăn gì? Thôi nôi của em bé Việt Nam cũng bốc đồ đấy.",
          items: [
            { zh: "长寿面", vi: "Mì trường thọ", image: img("d-mian"), text: "Sợi mì càng dài, sống càng lâu. Ăn mì sinh nhật thì cố đừng cắn đứt sợi nhé!" },
            { zh: "十二生肖", vi: "Mười hai con giáp", image: img("d-xiao"), text: "Ai cũng có một con vật của năm sinh. Trung Quốc có con thỏ, Việt Nam có con mèo. Bạn cầm tinh con gì?" },
            { zh: "抓周", vi: "Bốc đồ ngày tròn một tuổi", image: img("d-zhua"), text: "Em bé ngồi giữa sách, bút, quả bóng, bàn tính… Em bốc món gì, cả nhà đoán sau này em sẽ làm nghề đó." },
            { zh: "寿比南山", vi: "Chúc thọ ông bà", image: img("d-shan"), text: "Mừng thọ người lớn tuổi, nói 寿比南山: sống lâu như núi Nam Sơn." },
          ] },
        say2: { zh: "…，但是中国人…", vi: "So sánh hai nơi", lead: "Chọn một điều, nói cả câu: ở mình thế này, nhưng người Trung Quốc thế kia.", cls: "on-pale",
          frames: [["生日", "越南人生日吃蛋糕，但是中国人___。", "Người Việt sinh nhật ăn bánh kem, nhưng người Trung Quốc ___."]],
          items: [{ w: "吃面条儿", vi: "ăn mì", image: img("d-mian") }, { w: "也吃蛋糕", vi: "cũng ăn bánh kem", image: img("w-dangao") }, { w: "说“寿比南山”", vi: "nói “thọ như Nam Sơn”", image: img("d-shan") }] },
      },
      {
        id: "5", time: "练一练", zh: "对不对", tone: "duì bu duì", title: "Làm bài kiểm tra trong sách", say: "你想要什么生日礼物？",
        place: "Bánh ăn hết rồi, quà mở xong rồi. Lau kem trên má rồi làm bài trong sách nào.", image: img("scene-5"), book: "Sách trang 37", map: "这个蛋糕很好吃。",
        words: [], grammar: [], strokes: [],
        listen: { how: "mc", items: [
          { talk: [["m", "你想要什么生日礼物？", "Bạn muốn quà sinh nhật gì?"], ["w", "我想要花。", "Tớ muốn hoa."]], ask: "男的会送女的什么？", askVi: "Bạn nam sẽ tặng bạn nữ gì?", o: ["蛋糕", "花", "画"], a: "花", why: "我想要花: tớ muốn hoa. 花 và 画 đọc khác thanh!" },
          { talk: [["m", "你吃蛋糕吗？这个蛋糕很好吃。", "Bạn ăn bánh không? Bánh này ngon lắm."], ["w", "谢谢，我不吃了，我不饿。", "Cảm ơn, tớ không ăn nữa, tớ không đói."]], ask: "女的现在觉得怎么样？", askVi: "Bạn nữ bây giờ thấy thế nào?", o: ["不饿", "没吃饱", "想吃蛋糕"], a: "不饿", why: "Bạn ấy nói 我不饿." },
          { talk: [["m", "今天几号？", "Hôm nay mùng mấy?"], ["w", "今天三号，明天是我的生日。", "Hôm nay mùng 3, mai là sinh nhật tớ."]], ask: "哪天是她的生日？", askVi: "Sinh nhật bạn ấy là ngày nào?", o: ["三号", "四号", "今天"], a: "四号", why: "Hôm nay mùng 3 thì ngày mai là mùng 4." },
          { talk: [["m", "生日那天你快乐吗？", "Hôm sinh nhật bạn vui không?"], ["w", "快乐，我最爱和小狗玩了。", "Vui, tớ thích nhất là chơi với cún con."]], ask: "女的生日那天做什么了？", askVi: "Hôm sinh nhật bạn nữ làm gì?", o: ["不快乐", "送礼物了", "和小狗玩了"], a: "和小狗玩了", why: "和小狗玩: chơi với cún con." },
        ] },
        read: { how: "pics", pics: [["A", img("t-a"), "bạn gái ôm hộp quà đỏ"], ["B", img("t-b"), "chú tặng quà bạn mình"], ["C", img("t-c"), "bạn trai ngán ngẩm bên bát"], ["D", img("t-d"), "hai bạn ăn bánh kem"]],
          items: [
            { talk: [["w", "怎么了？不好吃？", "Sao thế? Không ngon à?"], ["b", "我想吃水果蛋糕。", "Con muốn ăn bánh kem hoa quả."]], a: "C", why: "Bạn trai ngán ngẩm nhìn bát đồ ăn." },
            { talk: [["m", "这是谁送你的生日礼物？", "Đây là quà sinh nhật ai tặng con?"], ["g", "我们班同学。", "Bạn cùng lớp con."]], a: "A", why: "Bạn gái ôm những hộp quà đỏ." },
            { talk: [["b", "这个蛋糕在哪儿买的？真好吃。", "Bánh này mua ở đâu thế? Ngon thật."], ["g", "不是买的。是我奶奶自己做的。", "Không phải mua đâu. Bà tớ tự làm đấy."]], a: "D", why: "Hai bạn đang ăn bánh kem." },
            { talk: [["m", "让我看看，这是什么礼物？", "Cho tôi xem nào, quà gì thế?"], ["b", "不，这是爷爷给我买的。", "Không, cái này ông mua cho tớ mà."]], a: "B", why: "Hình B có hai người và một món quà." },
          ] },
        tricky: [["huā / huà", "huā", "花 (hoa) giọng cao đều, 画 (vẽ) giọng rơi xuống.", "花"], ["sh", "shēng rì", "Cong lưỡi, đọc như “s” nặng của miền Trung.", "生日"], ["le", "kuài lè", "lè có thanh rơi, không đọc nhẹ như 了.", "快乐"], ["sòng", "sòng", "Đầu lưỡi sau răng, giọng rơi mạnh.", "送"]],
      },
    ],

    walk: {
      intro: "Giúp hai chị em lo sinh nhật mẹ. Mỗi câu đúng, thắp sáng một cây nến.", got: "Đúng rồi, thêm một cây nến sáng!",
      stops: [
        { time: "Tối hôm trước", vi: "Nhắc em: mai là sinh nhật mẹ.", a: "明天是妈妈的生日。", o: ["昨天是妈妈的生日。", "明天是妈妈的礼物。"] },
        { time: "Bàn bí mật", vi: "Hỏi em tặng mẹ quà gì.", a: "我们送她什么礼物？", o: ["我们吃她什么礼物？", "她送我们几个蛋糕？"] },
        { time: "Trong bếp", vi: "Rủ em làm bánh cho mẹ.", a: "我们给妈妈做一个蛋糕吧。", o: ["我们做给妈妈一个蛋糕吗。", "妈妈给我们做一个蛋糕吧。"] },
        { time: "Bàn vẽ", vi: "Không biết làm bánh, nhưng biết vẽ. Nói thế nào?", a: "我不会做蛋糕，但是我会画蛋糕。", o: ["我会做蛋糕，但是我会画蛋糕。", "但是我不会，我会画蛋糕。"] },
        { time: "Sáng hôm sau", vi: "Mẹ mở cửa. Hô to câu gì?", a: "妈妈，生日快乐！", o: ["妈妈，晚上好！", "妈妈，再见！"] },
        { time: "Bó hoa", vi: "Đưa hoa cho mẹ bằng hai tay.", a: "这是我们送您的花。", o: ["这是您送我们的花。", "这是我们的蛋糕。"] },
      ],
      all: "Sáu cây nến sáng rực. Ước một điều đi!", some: "Thắp được {n} cây nến. Làm lại một vòng cho đủ sáu nhé.",
    },
    cando: [["Chúc mừng sinh nhật.", "生日快乐！"], ["Rủ em cùng làm bánh cho mẹ.", "我们给妈妈做一个蛋糕吧。"], ["Nói “không… nhưng…”.", "我不会做蛋糕，但是我会画蛋糕。"], ["Tặng hoa.", "这是我们送您的花。"], ["Hát bài mừng sinh nhật.", "祝你每天快乐！"]],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Mai là sinh nhật mẹ. Nói thế nào?", a: "明天是妈妈的生日。", o: ["今天是妈妈的生日。", "明天是妈妈的蛋糕。"] },
      { id: "q2", l: 1, mode: "listen", say: "不会，但是我会画蛋糕。", q: "Nghe. Em trai biết làm gì?", a: "vẽ bánh kem", o: ["làm bánh kem", "mua bánh kem"] },
      { id: "q3", l: 1, mode: "order", q: "Mình làm bánh cho mẹ đi.", a: ["我们", "给妈妈", "做蛋糕", "吧。"] },
      { id: "q4", l: 1, mode: "tone", say: "礼物", q: "Nghe và chọn pinyin đúng.", a: "lǐwù", o: ["lìwǔ", "líwù"] },
      { id: "q5", l: 1, mode: "mc", q: "这个蛋糕好吃，___不好看。", a: "但是", o: ["吧", "还是"], why: "但是 là “nhưng”." },
      { id: "q6", l: 1, mode: "tf", q: "我们唱歌吧 là câu rủ bạn cùng hát.", a: "Đúng", why: "吧 ở cuối câu là “… đi, … nhé”." },
      { id: "q7", l: 2, mode: "mc", q: "Mẹ mở quà. Chúc mẹ thế nào?", a: "妈妈，生日快乐！", o: ["妈妈，没关系！", "妈妈，不客气！"] },
      { id: "q8", l: 2, mode: "listen", say: "这是我们送您的花。", q: "Nghe. Hai chị em tặng mẹ gì?", a: "hoa", o: ["bánh kem", "bức tranh"] },
      { id: "q9", l: 2, mode: "order", q: "Tớ tặng mẹ một món quà.", a: ["我", "送", "妈妈", "一个礼物。"] },
      { id: "q10", l: 2, mode: "tone", say: "花", q: "Nghe và chọn pinyin đúng.", a: "huā", o: ["huà", "huá"], why: "huà là 画 (vẽ), còn huā là 花 (hoa)." },
      { id: "q11", l: 2, mode: "mc", q: "Muốn ăn bánh ngay, xin phép thế nào?", a: "现在可以吃蛋糕吗？", o: ["现在会吃蛋糕吧。", "你是蛋糕吗？"] },
      { id: "q12", l: 2, mode: "tf", q: "Tiếng Trung nói 我送花妈妈.", a: "Sai", why: "Người nhận trước, quà sau: 我送妈妈花." },
      { id: "q13", l: 3, mode: "mc", q: "Hát tiếp: 祝你生日快乐，… 祝你每天…", a: "快乐！", o: ["蛋糕！", "礼物！"] },
      { id: "q14", l: 3, mode: "listen", say: "我送老师花。", q: "Nghe. Ai được tặng hoa?", a: "thầy cô", o: ["mẹ", "bạn bè"] },
      { id: "q15", l: 3, mode: "order", q: "Chúc mẹ sinh nhật vui vẻ!", a: ["祝", "妈妈", "生日", "快乐！"] },
      { id: "q16", l: 4, mode: "mc", q: "Sinh nhật, người Trung Quốc ăn món gì cho sống lâu?", a: "长寿面", o: ["包子", "水果"] },
      { id: "q17", l: 4, mode: "listen", say: "越南人生日吃蛋糕，但是中国人吃面条儿。", q: "Nghe. Người Trung Quốc ăn gì ngày sinh nhật?", a: "mì", o: ["bánh kem", "há cảo"] },
      { id: "q18", l: 4, mode: "mc", q: "抓周 là gì?", a: "Em bé một tuổi bốc đồ", o: ["Mười hai con giáp", "Ăn mì sinh nhật"] },
      { id: "q19", l: 4, mode: "tf", q: "寿比南山 là lời chúc thọ người lớn tuổi.", a: "Đúng", why: "Sống lâu như núi Nam Sơn." },
      { id: "q20", l: 5, mode: "listen", say: "今天三号，明天是我的生日。", q: "Nghe. Sinh nhật bạn ấy là mùng mấy?", a: "mùng 4", o: ["mùng 3", "mùng 5"] },
      { id: "q21", l: 5, mode: "mc", q: "Có người mời bánh mà mình không đói. Đáp thế nào?", a: "谢谢，我不饿。", o: ["谢谢，我饿了。", "我想要花。"] },
      { id: "q22", l: 5, mode: "mc", q: "Bánh này bà tự làm. Câu nào đúng?", a: "是我奶奶自己做的。", o: ["是我奶奶在哪儿买的。", "是我送奶奶的。"] },
      { id: "q23", l: 5, mode: "tone", say: "生日", q: "Nghe và chọn pinyin đúng.", a: "shēngrì", o: ["shéngrì", "shēngrǐ"] },
      { id: "q24", l: 5, mode: "mc", q: "你想要什么生日礼物？ Câu nào trả lời đúng?", a: "我想要花。", o: ["我想吃饱。", "我几号？"] },
    ],
    /* the present table: people and presents */
    people: [["妈妈", "mẹ", "p-mama"], ["爸爸", "bố", "p-baba"], ["爷爷", "ông", "p-yeye"], ["奶奶", "bà", "p-nainai"], ["老师", "thầy cô", "p-laoshi"], ["朋友", "bạn", "p-pengyou"]],
    gifts: [["花", "hoa", "w-hua"], ["蛋糕", "bánh kem", "w-dangao"], ["书", "sách", "g-book"], ["篮球", "bóng rổ", "g-ball"], ["小猫", "mèo con", "g-cat"], ["画", "bức tranh", "g-picture"]],
    extraSay: ["妈妈", "爸爸", "爷爷", "奶奶", "老师", "朋友"].flatMap((p) => ["花", "蛋糕", "书", "篮球", "小猫", "画"].map((g) => `我送${p}${g}。`)).concat("中国人生日吃面条儿。", "长寿面", "十二生肖", "抓周", "寿比南山"),
  };
})();
