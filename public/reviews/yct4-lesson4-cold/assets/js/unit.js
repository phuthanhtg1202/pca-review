/* YCT 4 (YCT标准教程 4), Lesson 4: 我感冒了。 All content of the review page and the presentation. Source: book pages 18–22,
   the translations, test scripts and answers at the back of the book. For children of about 6 to 10. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  const FOOD = { 面包: "bánh mì", 米饭: "cơm", 药: "thuốc", 水: "nước", 牛奶: "sữa", 果汁: "nước quả" };
  window.PCA_UNIT = {
    meta: {
      id: "yct4-lesson4-cold", course: "YCT 4", lesson: "Bài 4", kit: "yct", digits: true,
      title: "我感冒了。", titlePy: "Wǒ gǎnmào le.", titleVi: "Tớ bị cảm rồi.", hero: "我感冒了。", heroPy: "wǒ gǎn mào le",
      line: "Đại Minh bị cảm, nằm nhà uống nước. Bác sĩ Gà Trống thì khám cho cả khu rừng, nhưng coi chừng bạn cáo nhé!",
      about: "Nói bị cảm, bị ốm với 感冒了, 生病了, hỏi 你哪儿不舒服, kể đã ăn uống một chút với 吃了一点儿……, hỏi 吃药了没有. Trang làm theo một ngày nghỉ ốm: phòng chờ của Bác sĩ Gà Trống, khay đồ ăn cho bạn ốm, bài hát 早上好 và truyện 狐狸生病了吗.",
      theme: "#3b5bdb", navLabel: "Nhiệt kế", startLabel: "Vào phòng khám", home: "../../index.html",
    },
    design: { concept: "a cosy sick day: a bed with a blue blanket, a bedside tray, and Doctor Rooster's clinic in the forest outside the window", navigation: "a row of thermometers whose red line rises", signature: "call the forest patients in one by one, give each the right answer, and watch out for the fox", fonts: ["Baloo 2", "LXGW WenKai GB", "Andika"], palette: ["#3b5bdb", "#1c2a6b", "#edf2ff", "#ff6b6b", "#ffd43b"] },
    hero: { image: img("hero"), focus: "50% 40%" },
    clinic: [
      { who: "gou", pic: "p-dog", vi: "Chó con", q: "Bác sĩ khuyên gì?", first: [["gou", "我眼睛疼。", "Cháu đau mắt."]], a: ["gongji", "吃一点儿药吧。", "Uống một chút thuốc nhé."], o: ["救命啊！", "我手疼。"] },
      { who: "xiongmao", pic: "p-panda", vi: "Gấu trúc", q: "Bác sĩ khuyên gì?", first: [["xiongmao", "我感冒了，鼻子不舒服。", "Cháu bị cảm, mũi khó chịu."]], a: ["gongji", "多喝点儿水吧。", "Uống nhiều nước một chút nhé."], o: ["我想吃你！", "我眼睛疼。"] },
      { who: "niao", pic: "p-bird", vi: "Chim non", q: "Bác sĩ hỏi gì trước?", first: [], a: ["gongji", "你哪儿不舒服？", "Cháu khó chịu ở đâu?"], o: ["我手疼。", "吃一点儿药吧。"], after: [["niao", "我手疼。", "Cháu đau tay."]] },
      { who: "mao", pic: "p-cat", vi: "Mèo con", q: "Bác sĩ khuyên gì?", first: [["mao", "我的腿疼。", "Cháu đau chân."]], a: ["gongji", "你要多休息。", "Cháu phải nghỉ ngơi nhiều."], o: ["我的腿疼。", "我想吃你！"] },
      { who: "huli", pic: "p-fox", vi: "Cáo", q: "Cáo nói gì?", first: [["gongji", "你怎么了？", "Cháu bị sao thế?"], ["huli", "我……", "Tôi…"]], a: ["huli", "我想吃你！", "Tôi muốn ăn thịt ông!"], o: ["我感冒了，鼻子不舒服。", "我眼睛疼。"], after: [["gongji", "救命啊！", "Cứu tôi với!"]] },
    ],
    lexicon: {
      /* earlier lessons */ "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "天": "tiān", "很": "hěn", "一": "yī", "几": "jǐ", "妈妈": "mā ma", "的": "de", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "六": "liù", "今天": "jīn tiān", "今": "jīn", "去": "qù", "些": "xiē", "怎么": "zěn me", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "学校": "xué xiào", "那": "nà", "售货员": "shòu huò yuán", "少": "shǎo", "分": "fēn", "水": "shuǐ", "果": "guǒ", "他": "tā", "还": "hái", "爸爸": "bà ba", "星期": "xīng qī", "饭": "fàn", "上": "shàng", "吃饭": "chī fàn", "读": "dú", "医": "yī", "弟弟": "dì di", "睡": "shuì", "对": "duì", "说": "shuō", "要": "yào", "小朋友": "xiǎo péng yǒu", "好不好": "hǎo bu hǎo", "身体好不好": "shēn tǐ hǎo bu hǎo", "姐姐": "jiě jie", "觉": "jiào", "下": "xià", "院": "yuàn", "外": "wài", "了": "le", "来": "lái", "病": "bìng", "喝": "hē", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "服务员": "fú wù yuán", "早": "zǎo", "她们": "tā men", "晚": "wǎn", "很多": "hěn duō", "同学们": "tóng xué men", "没事": "méi shì", "哥哥": "gē ge", "妹妹": "mèi mei", "说一说": "shuō yi shuō", "分钟": "fēn zhōng", "事": "shì", "钟": "zhōng", "猫": "māo", "狗": "gǒu", "教": "jiào", "起": "qǐ", "样": "yàng", "面": "miàn", "爸": "bà", "足": "zú", "踢": "tī", "足球": "zú qiú", "球": "qiú", "得": "de", "还没": "hái méi", "身": "shēn", "休": "xiū", "息": "xi", "服": "fú", "鱼": "yú", "步": "bù", "头": "tóu", "动": "dòng", "儿": "ér", "出": "chū", "每": "měi", "多了": "duō le", "累": "lèi", "房": "fáng", "包": "bāo", "鸟": "niǎo", "米": "mǐ", "子": "zi", "么": "me", "我的": "wǒ de", "你的": "nǐ de", "校": "xiào", "常": "cháng", "练": "liàn", "好多": "hǎo duō", "故事": "gù shi", "讲": "jiǎng", "准": "zhǔn", "很好": "hěn hǎo", "星": "xīng", "昨": "zuó", "期": "qī", "在家": "zài jiā", "体": "tǐ", "十分钟": "shí fēn zhōng", "鸡": "jī", "奶": "nǎi", "想吃": "xiǎng chī", "一点": "yì diǎn", "吃了": "chī le", "喝了": "hē le", "不吃": "bù chī", "熊": "xióng", "眼": "yǎn", "睛": "jīng", "牛": "niú", "程": "chéng", "物": "wù", "感": "gǎn", "去哪儿": "qù nǎr", "鼻": "bí", "病了": "bìng le", "公": "gōng", "练一练": "liàn yi liàn", "标准": "biāo zhǔn", "不好": "bù hǎo", "连": "lián", "猜": "cāi", "怎么了": "zěn me le", "晚了": "wǎn le", "您好": "nín hǎo", "太累": "tài lèi", "太晚": "tài wǎn", "十分": "shí fēn", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "猜一猜": "cāi yi cāi", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "连一连": "lián yi lián", "怎": "zěn", "骆驼": "luò tuo", "没吃": "méi chī", "看医生": "kàn yī shēng", "不疼": "bù téng", "不疼了": "bù téng le", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "汁": "zhī", "西": "xī",
      "身体": "shēn tǐ", "身体好": "shēn tǐ hǎo", "舒服": "shū fu", "不舒服": "bù shū fu", "生病": "shēng bìng", "生病了": "shēng bìng le", "感冒": "gǎn mào", "感冒了": "gǎn mào le", "不感冒": "bù gǎn mào", "不生病": "bù shēng bìng",
      "休息": "xiū xi", "疼": "téng", "药": "yào", "吃药": "chī yào", "一点儿": "yì diǎn r", "点儿": "diǎn r", "喝点儿": "hē diǎn r", "好不好": "hǎo bu hǎo", "身体好不好": "shēn tǐ hǎo bu hǎo", "喂": "wéi", "大明": "Dà míng", "上课": "shàng kè", "睡觉": "shuì jiào", "让": "ràng", "好的": "hǎo de",
      "东西": "dōng xi", "面包": "miàn bāo", "还没吃": "hái méi chī", "没有": "méi yǒu", "不能": "bù néng", "能": "néng", "哪儿": "nǎ r", "踢足球": "tī zú qiú", "早上好": "zǎo shang hǎo", "早上": "zǎo shang", "非常": "fēi cháng", "一起": "yì qǐ",
      "眼睛": "yǎn jing", "鼻子": "bí zi", "腿": "tuǐ", "狐狸": "hú li", "救命": "jiù mìng", "啊": "a", "公鸡医生": "gōng jī yī shēng", "小鸟": "xiǎo niǎo", "熊猫": "xióng māo", "小狗": "xiǎo gǒu", "小猫": "xiǎo māo",
      "外面": "wài miàn", "动物": "dòng wù", "医院": "yī yuàn", "动物医院": "dòng wù yī yuàn", "那儿": "nà r", "看看": "kàn kan", "对不起": "duì bu qǐ", "昨天": "zuó tiān", "脚": "jiǎo", "下星期": "xià xīng qī", "就": "jiù", "跑步": "pǎo bù",
      "爷爷": "yé ye", "好些": "hǎo xiē", "好多了": "hǎo duō le", "出院": "chū yuàn", "没事儿": "méi shì r", "睡得": "shuì de", "太晚了": "tài wǎn le", "奶奶": "nǎi nai", "怎么样": "zěn me yàng", "每天": "měi tiān", "很少": "hěn shǎo", "太累了": "tài lèi le", "几分钟": "jǐ fēn zhōng",
      "米饭": "mǐ fàn", "牛奶": "niú nǎi", "果汁": "guǒ zhī", "医生": "yī shēng", "谢谢": "xiè xie", "跑": "pǎo", "跳": "tiào", "都": "dōu", "我们": "wǒ men",
    },
    cast: {
      mama: { zh: "妈妈", vi: "Mẹ", image: "../_cast/assets/img/face-yct-mama.webp", voice: "zh-CN-XiaoxiaoNeural" },
      teacher: { zh: "老师", vi: "Cô giáo", image: "../_cast/assets/img/face-yct-teacher.webp", voice: "zh-CN-XiaoyiNeural" },
      daming: { zh: "大明", vi: "Đại Minh", image: "assets/img/face-daming.webp", voice: "zh-CN-YunxiaNeural" },
      yisheng: { zh: "医生", vi: "Bác sĩ", voice: "zh-CN-YunjianNeural" },
      gongji: { zh: "公鸡医生", vi: "Bác sĩ Gà Trống", voice: "zh-CN-YunjianNeural" }, gou: { zh: "小狗", vi: "Chó con", voice: "zh-CN-YunxiNeural" }, xiongmao: { zh: "熊猫", vi: "Gấu trúc", voice: "zh-CN-XiaoyiNeural" },
      niao: { zh: "小鸟", vi: "Chim non", voice: "zh-CN-XiaoxiaoNeural" }, mao: { zh: "小猫", vi: "Mèo con", voice: "zh-CN-XiaoyiNeural" }, huli: { zh: "狐狸", vi: "Cáo", voice: "zh-CN-YunxiNeural" },
    },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "大明生病了", tone: "dà míng shēng bìng le", title: "A lô, cô giáo ạ!", say: "大明身体不舒服。", place: "Sáng nay Đại Minh nằm trên giường. Mẹ gọi điện cho cô giáo.", image: img("scene-1"), book: "Sách trang 18 và 19",
        dialogue: [["mama", "喂，老师您好！大明身体不舒服，今天不能去上课了。", "A lô, chào cô ạ! Đại Minh không khỏe, hôm nay cháu không đi học được ạ."], ["teacher", "他怎么了？生病了？", "Bạn ấy bị sao thế? Bị ốm à?"], ["mama", "他感冒了，头很疼，想睡觉。", "Cháu bị cảm, đau đầu lắm, chỉ muốn ngủ."], ["teacher", "好的，让他在家休息吧。", "Vâng, chị cho cháu ở nhà nghỉ nhé."]],
        words: [
          w("身体", "shēntǐ", "danh từ", "cơ thể, sức khỏe", "body, health", "thân thể", "w-shenti", [["身体好", "khỏe mạnh"]]),
          w("舒服", "shūfu", "tính từ", "dễ chịu, khỏe khoắn", "comfortable", "thư phục", "w-shufu", [["不舒服", "khó chịu, không khỏe"]], "Tiếng 服 đọc nhẹ."),
          w("生病", "shēngbìng", "động từ", "bị ốm", "sick", "sinh bệnh", "w-shengbing", [["他生病了。", "Bạn ấy bị ốm rồi."]]),
          w("感冒", "gǎnmào", "động từ", "bị cảm", "have a cold", "cảm mạo", "w-ganmao", [["我感冒了。", "Tớ bị cảm rồi."]]),
          w("休息", "xiūxi", "động từ", "nghỉ ngơi", "have a rest", "hưu tức", "w-xiuxi", [["休息十分钟", "nghỉ mười phút"]], "Tiếng 息 đọc nhẹ."),
        ],
        grammar: [
          { title: "感冒了: bị cảm rồi", formula: ["我", "感冒", "了"], image: img("w-ganmao"), vi: "了 ở cuối câu cho biết có chuyện mới xảy ra: hôm qua còn khỏe, hôm nay bị cảm rồi.",
            arrows: [{ from: "我感冒。", to: "我感冒了。", why: "Đã bị cảm rồi thì thêm 了 ở cuối.", fix: true }, { from: "他怎么了？", to: "他生病了。", why: "Hỏi 怎么了, đáp bằng ……了." }, { from: "今天去上课。", to: "今天不能去上课了。", why: "不能……了: định đi, giờ không đi được nữa." }],
            ex: [["他生病了，今天不能去上课了。", "Bạn ấy ốm rồi, hôm nay không đi học được nữa."]], build: [["我", "tớ"], ["感冒", "bị cảm"], ["了，", "rồi"], ["头很疼。", "đau đầu lắm"]], buildVi: "Tớ bị cảm rồi, đau đầu lắm." },
        ],
        game: { zh: "猜一猜", vi: "Trò chơi đoán từ", image: img("game-guess"), how: ["Chia lớp thành 2 hoặc 3 đội.", "Một bạn rút một thẻ từ rồi diễn bằng động tác, không được nói.", "Bạn cùng đội đoán từ bằng tiếng Trung. Đội đoán đúng nhiều từ nhất thắng."], say: [["感冒", "bị cảm"], ["生病", "bị ốm"], ["休息", "nghỉ ngơi"], ["吃药", "uống thuốc"], ["睡觉", "ngủ"]] },
        strokes: ["感", "病"],
      },
      {
        id: "2", time: "读一读 2", zh: "吃药了没有", tone: "chī yào le méi yǒu", title: "Con ăn chút bánh mì rồi ạ", say: "我吃了一点儿面包。", place: "Mẹ sờ trán Đại Minh. Con ăn gì chưa? Uống thuốc chưa?", image: img("scene-2"), book: "Sách trang 19",
        dialogue: [["mama", "你吃东西了吗？", "Con ăn gì chưa?"], ["daming", "吃了，我吃了一点儿面包，喝了一点儿水。", "Ăn rồi ạ, con ăn một chút bánh mì, uống một chút nước."], ["mama", "吃药了没有？", "Uống thuốc chưa?"], ["daming", "还没吃。我能不吃药吗？", "Con chưa uống. Con không uống thuốc được không ạ?"]],
        words: [
          w("药", "yào", "danh từ", "thuốc", "medicine", "dược", "w-yao", [["吃药", "uống thuốc"]], "Tiếng Trung nói 吃药 (ăn thuốc), tiếng Việt nói uống thuốc."),
          w("一点儿", "yìdiǎnr", "số lượng từ", "một chút, một ít", "a little, a bit", "nhất điểm nhi", "w-yidianr", [["吃一点儿药", "uống một chút thuốc"]]),
        ],
        grammar: [
          { title: "吃了一点儿……: ăn một chút …", formula: ["吃", "了", "一点儿", "面包"], image: img("w-yidianr"), vi: "Kể đã ăn, uống một ít: động từ + 了 + 一点儿 + món.",
            arrows: [{ from: "我吃一点儿了面包。", to: "我吃了一点儿面包。", why: "了 đứng ngay sau 吃.", fix: true }, { from: "你吃药了吗？", to: "吃药了没有？", why: "Hỏi đã làm chưa: ……了吗？ hoặc ……了没有？" }, { from: "吃了。", to: "还没吃。", why: "Chưa làm: 还没 + động từ, không có 了." }],
            ex: [["我喝了一点儿水。", "Tớ uống một chút nước."]], build: [["我", "tớ"], ["喝了", "đã uống"], ["一点儿", "một chút"], ["水。", "nước"]], buildVi: "Tớ đã uống một chút nước." },
        ],
        maker: { zh: "吃一点儿", vi: "Khay đồ ăn cho bạn ốm", note: "Chọn một món ăn và một món uống, rồi đọc to cả câu.",
          rows: [{ vi: "Ăn gì?", opts: [["面包", "面包", "bánh mì", img("p-bread")], ["米饭", "米饭", "cơm", img("p-rice")], ["药", "药", "thuốc", img("p-medicine")]] }, { vi: "Uống gì?", opts: [["水", "水", "nước", img("p-water")], ["牛奶", "牛奶", "sữa", img("p-milk")], ["果汁", "果汁", "nước quả", img("p-juice")]] }],
          out: ([a, b]) => [`我吃了一点儿${a}，喝了一点儿${b}。`, `Tớ ${a === "药" ? "uống" : "ăn"} một chút ${FOOD[a]}, uống một chút ${FOOD[b]}.`] },
        strokes: ["药", "点"],
      },
      {
        id: "3", time: "说一说", zh: "你哪儿不舒服", tone: "nǐ nǎr bù shū fu", title: "Hỏi một câu, đáp một câu", say: "你哪儿不舒服？", place: "Ba câu hỏi đang chờ câu trả lời. Nối xong thì cả lớp cùng hát bài buổi sáng.", image: img("scene-3"), book: "Sách trang 19 và 20", words: [], grammar: [], strokes: ["身"],
        match: { zh: "连一连", vi: "Nối câu hỏi với câu trả lời", note: "Đọc câu hỏi rồi chọn A, B hay C.", bank: [["A", null, "我能不吃药吗？", "Con không uống thuốc được không ạ?"], ["B", null, "在家休息吧，多喝一点儿水。", "Ở nhà nghỉ đi, uống nhiều nước một chút."], ["C", null, "头很疼，想睡觉。", "Đau đầu lắm, muốn ngủ."]],
          items: [{ kind: "pick", lines: [["a", "你哪儿不舒服？"], ["b", "___"]], a: "C", vi: "Bạn khó chịu ở đâu? Đau đầu lắm, muốn ngủ." }, { kind: "pick", lines: [["a", "生病了，能去踢足球吗？"], ["b", "___"]], a: "B", vi: "Ốm rồi, đi đá bóng được không? Ở nhà nghỉ đi, uống nhiều nước một chút." }, { kind: "pick", lines: [["a", "你感冒了，吃一点儿药吧。"], ["b", "___"]], a: "A", vi: "Con bị cảm rồi, uống một chút thuốc đi. Con không uống thuốc được không ạ?" }] },
        song: { zh: "早上好", vi: "Bài hát: Chào buổi sáng", image: img("song-run"), act: "Hát đến 跑跑跑 thì chạy tại chỗ, đến 跳跳跳 thì nhảy lên.", note: "Hai câu đầu hỏi nhau, hai câu sau trả lời. Phần sau vừa hát vừa chạy, vừa nhảy.",
          lines: [["早上好，早上好，", "Chào buổi sáng, chào buổi sáng,"], ["你的身体好不好？", "Bạn có khỏe không?"], ["早上好，早上好，", "Chào buổi sáng, chào buổi sáng,"], ["我的身体非常好。", "Tớ khỏe lắm."],
            ["跑跑跑，身体好，", "Chạy chạy chạy, khỏe người,", "Chạy tại chỗ"], ["不生病，不感冒。", "Không ốm, không cảm."], ["跳跳跳，身体好，", "Nhảy nhảy nhảy, khỏe người,", "Nhảy lên"], ["不生病，不感冒。", "Không ốm, không cảm."],
            ["一起跑，身体好，", "Cùng chạy, khỏe người,", "Chạy tại chỗ"], ["不生病，不感冒。", "Không ốm, không cảm."], ["一起跳，身体好，", "Cùng nhảy, khỏe người,", "Nhảy lên"], ["我们身体都很好。", "Chúng mình đều rất khỏe."]] },
        cards: { zh: "看医生", vi: "Đóng vai: đi khám bác sĩ", note: "Một bạn làm bác sĩ, một bạn làm người bệnh. Tranh cuối các bạn tự nghĩ thêm lời.",
          items: [{ image: img("card-1"), q: "Bạn nhỏ đến phòng khám.", lines: [["yisheng", "你怎么了？", "Cháu bị sao thế?"], ["b", "我感冒了，头很疼。", "Cháu bị cảm, đau đầu lắm."]] }, { image: img("card-2"), q: "Bác sĩ dặn dò.", lines: [["yisheng", "吃一点儿药，多喝点儿水吧。", "Uống một chút thuốc, uống nhiều nước một chút nhé."], ["b", "好的，谢谢医生。", "Vâng, cháu cảm ơn bác sĩ."]] }, { image: img("card-3"), q: "Vài ngày sau bạn quay lại. Bạn nói gì? Tự nghĩ thêm nhé!", lines: [["yisheng", "你身体好些了吗？", "Cháu đỡ hơn chưa?"], ["b", "好多了，谢谢医生！", "Đỡ nhiều rồi, cháu cảm ơn bác sĩ!"]] }] },
      },
      {
        id: "4", time: "讲故事", zh: "狐狸生病了吗", tone: "hú li shēng bìng le ma", title: "Phòng khám của Bác sĩ Gà Trống", say: "你哪儿不舒服？", place: "Cả khu rừng xếp hàng chờ khám. Bạn khách cuối cùng trông lạ lắm…", image: img("scene-4"), book: "Sách trang 21", grammar: [], strokes: ["休"],
        words: [w("疼", "téng", "tính từ", "đau", "hurt, ache", "đông", "w-teng", [["我眼睛疼。", "Tớ đau mắt."], ["脚疼", "đau chân"]], "Chỗ đau đứng trước, 疼 đứng sau.")],
        story: { zh: "狐狸生病了吗？", vi: "Cáo bị ốm à?", note: "Sáu bạn đóng sáu vai: Bác sĩ Gà Trống, chó, gấu trúc, chim, mèo và cáo. Tranh cuối Gà Trống chạy thật nhanh!", ask: "Bạn bị đau ở đâu? Nói một câu với 疼, bạn ngồi cạnh làm bác sĩ khuyên bạn.",
          pics: [{ image: img("story-1"), vi: "Chó con đau mắt", lines: [["gou", "我眼睛疼。", "Cháu đau mắt."], ["gongji", "吃一点儿药吧。", "Uống một chút thuốc nhé."]] }, { image: img("story-2"), vi: "Gấu trúc bị cảm", lines: [["xiongmao", "我感冒了，鼻子不舒服。", "Cháu bị cảm, mũi khó chịu."], ["gongji", "多喝点儿水吧。", "Uống nhiều nước một chút nhé."]] }, { image: img("story-3"), vi: "Chim non đau tay", lines: [["gongji", "你哪儿不舒服？", "Cháu khó chịu ở đâu?"], ["niao", "我手疼。", "Cháu đau tay."]] }, { image: img("story-4"), vi: "Mèo con đau chân", lines: [["mao", "我的腿疼。", "Cháu đau chân."], ["gongji", "你要多休息。", "Cháu phải nghỉ ngơi nhiều."]] }, { image: img("story-5"), vi: "Cáo đến khám", lines: [["gongji", "你怎么了？", "Cháu bị sao thế?"], ["huli", "我……", "Tôi…"]] }, { image: img("story-6"), vi: "Cáo muốn ăn Gà Trống", lines: [["huli", "我想吃你！", "Tôi muốn ăn thịt ông!"], ["gongji", "救命啊！", "Cứu tôi với!"]] }] },
      },
      {
        id: "5", time: "练一练", zh: "好些了吗", tone: "hǎo xiē le ma", title: "Làm bài trong sách", say: "你爷爷的身体好些了吗？", place: "Đại Minh khỏe lại rồi, ngồi dậy làm bài kiểm tra trong sách.", image: img("scene-5"), book: "Sách trang 22", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi chọn đúng hay sai. Câu 5 đến 8: đọc rồi chọn hình đúng.", bank: [["A", img("test-a"), null, "bạn gái ngáp, buồn ngủ"], ["B", img("test-b"), null, "cô ôm má, mệt mỏi"], ["C", img("test-c"), null, "bà chạy bộ"], ["D", img("test-d"), null, "ông nằm viện, bác sĩ đến thăm"]],
          items: [
            { kind: "tf", lines: [["", "学校外面有动物医院，你去那儿看看吧。"]], image: img("test-1"), a: "Đúng", vi: "Ngoài trường có bệnh viện thú y, bạn đến đó xem thử đi.", why: "Bác sĩ đang khám cho chú chó." }, { kind: "tf", lines: [["", "对不起，我昨天生病了，没有来。"]], image: img("test-2"), a: "Đúng", vi: "Xin lỗi, hôm qua tớ bị ốm, không đến được.", why: "Bạn gái đang nằm ốm trên giường." },
            { kind: "tf", lines: [["", "感冒了，吃一点儿药吧。"]], image: img("test-3"), a: "Đúng", vi: "Bị cảm rồi, uống một chút thuốc đi.", why: "Bạn nhỏ đang uống thuốc bằng thìa." }, { kind: "tf", lines: [["", "我的脚不疼了，下星期就可以去跑步。"]], image: img("test-4"), a: "Sai", vi: "Chân tớ hết đau rồi, tuần sau là đi chạy bộ được.", why: "Trong hình bạn ấy đang đá bóng, không phải chạy bộ." },
            { kind: "pick", lines: [["a", "你爷爷的身体好些了吗？"], ["b", "好多了，今天就可以出院了。"]], a: "D", vi: "Ông bạn đỡ hơn chưa? Đỡ nhiều rồi, hôm nay là ra viện được rồi." }, { kind: "pick", lines: [["a", "她怎么了？"], ["b", "没事儿，她昨天睡得太晚了。"]], a: "A", vi: "Bạn ấy sao thế? Không sao, hôm qua bạn ấy ngủ muộn quá." },
            { kind: "pick", lines: [["a", "你奶奶身体怎么样？"], ["b", "很好，她每天都去跑步，很少生病。"]], a: "C", vi: "Bà bạn có khỏe không? Rất khỏe, ngày nào bà cũng chạy bộ, rất ít khi ốm." }, { kind: "pick", lines: [["a", "你身体不舒服？"], ["b", "没有，我太累了，想休息几分钟。"]], a: "B", vi: "Bạn không khỏe à? Không, tớ mệt quá, muốn nghỉ vài phút." },
          ] },
        tricky: [["sh", "shūfu", "Uốn lưỡi lên, giọng ngang cao; 服 đọc nhẹ.", "舒服"], ["g", "gǎnmào", "Giọng xuống rồi lên, sau đó rơi mạnh.", "感冒"], ["x", "xiūxi", "Đầu lưỡi chạm răng dưới, môi kéo dẹt; 息 đọc nhẹ.", "休息"], ["y", "yào", "Đọc như “dao” mà bỏ âm d, giọng rơi.", "药"]],
      },
    ],
    walk: { intro: "Đi qua sáu phòng của bệnh viện. Nói đúng câu thì bạn ốm khỏe lại.", got: "Bạn ấy khỏe rồi!", all: "Cả sáu bạn đều khỏe re!", some: "Có {n} bạn khỏe rồi. Đi thêm một vòng nữa nhé.",
      stops: [
        { time: "1", vi: "Gọi điện cho cô giáo, chào cô.", a: "喂，老师您好！", o: ["老师，再见！", "你吃东西了吗？"] }, { time: "2", vi: "Nói mình bị cảm rồi.", a: "我感冒了。", o: ["我感冒。", "我不感冒。"] }, { time: "3", vi: "Hỏi bạn khó chịu ở đâu.", a: "你哪儿不舒服？", o: ["你去哪儿？", "你吃药了没有？"] },
        { time: "4", vi: "Kể đã ăn một chút bánh mì.", a: "我吃了一点儿面包。", o: ["我吃一点儿了面包。", "我还没吃。"] }, { time: "5", vi: "Mẹ hỏi uống thuốc chưa. Con chưa uống.", a: "还没吃。", o: ["吃了。", "我手疼。"] }, { time: "6", vi: "Cáo muốn ăn Bác sĩ Gà Trống! Kêu cứu đi.", a: "救命啊！", o: ["好的！", "谢谢医生。"] },
      ] },
    cando: [["Nói mình bị cảm", "我感冒了。"], ["Hỏi bạn khó chịu ở đâu", "你哪儿不舒服？"], ["Nói chỗ đau", "我眼睛疼。"], ["Kể đã ăn uống một chút", "我吃了一点儿面包，喝了一点儿水。"], ["Khuyên bạn nghỉ ngơi", "你要多休息。"]],
    questions: [
      mc("1", "Mẹ gọi điện cho ai?", "老师", ["医生", "爸爸"]), mc("1", "Đại Minh bị sao?", "感冒了", ["脚疼了", "想吃饭"], "他感冒了，头很疼，想睡觉。"), or("1", "Xếp câu: Tớ bị cảm rồi.", ["我", "感冒", "了。"]), li("1", "生病", "生病", ["身体", "舒服"]), tn("1", "感冒", "gǎnmào", ["gānmáo", "gǎnmáo"]),
      mc("2", "Đại Minh đã ăn gì?", "一点儿面包", ["一点儿米饭", "很多药"]), mc("2", "Đại Minh uống thuốc chưa?", "还没吃", ["吃了", "吃了一点儿"]), or("2", "Xếp câu: Tớ uống một chút nước.", ["我", "喝了", "一点儿", "水。"]), li("2", "药", "药", ["面包", "东西"]), tn("2", "休息", "xiūxi", ["xiūxī", "xiùxi"]),
      mc("3", "你哪儿不舒服？ Trả lời thế nào?", "头很疼，想睡觉。", ["在家休息吧。", "我能不吃药吗？"]), mc("3", "Bạn ốm mà muốn đi đá bóng. Khuyên bạn thế nào?", "在家休息吧，多喝一点儿水。", ["我们去踢足球吧。", "你吃东西了吗？"]), li("3", "舒服", "舒服", ["身体", "休息"]), tf("3", "“不生病，不感冒” là bị ốm, bị cảm.", "Sai", "不: không. Không ốm, không cảm."), or("3", "Xếp câu: Chúng mình đều rất khỏe.", ["我们", "身体", "都", "很好。"]),
      mc("4", "Chó con bị đau ở đâu?", "眼睛", ["鼻子", "腿"]), mc("4", "Bác sĩ Gà Trống khuyên mèo con thế nào?", "你要多休息。", ["多喝点儿水吧。", "吃一点儿药吧。"]), li("4", "疼", "疼", ["腿", "跳"]), tf("4", "Cáo bị ốm thật.", "Sai", "Cáo nói 我想吃你！"), tn("4", "鼻子", "bízi", ["bǐzi", "bìzi"]),
      mc("5", "你奶奶身体怎么样？", "很好，她每天都去跑步。", ["没事儿，她睡得太晚了。", "她生病了。"]), mc("5", "Mệt quá, muốn nghỉ vài phút. Nói thế nào?", "我太累了，想休息几分钟。", ["我感冒了，头很疼。", "我吃了一点儿面包。"]), li("5", "出院", "出院", ["医院", "跑步"]), tf("5", "“很少生病” là hay bị ốm.", "Sai", "很少: rất ít. Rất ít khi ốm."),
    ],
    extraSay: ["你怎么了？", "救命啊！"],
  };
})();
