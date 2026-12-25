/* YCT 2 (YCT标准教程 2), Lesson 9: 你今天做什么了？ All content of the review page and the presentation. Source: book pages 43–47,
   test scripts and answers at the back of the book. For children of about 6 to 10. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct2-lesson9-fruit", course: "YCT 2", lesson: "Bài 9", kit: "yct", digits: true,
      title: "你今天做什么了？", titlePy: "Nǐ jīntiān zuò shénme le?", titleVi: "Hôm nay bạn đã làm gì?", hero: "你今天做什么了？", heroPy: "nǐ jīn tiān zuò shén me le",
      line: "Hộp cơm trưa có sáu món. Bạn đã ăn món nào, chưa ăn món nào?",
      about: "Kể việc đã làm với 了 và chưa làm với 没, từ về trái cây và vẽ tranh. Trang làm theo hộp cơm trưa: chạm để ăn từng món rồi đọc câu 吃了 hay 没吃, tô màu con vật theo lời đọc, trò nói ngược, bài hát vỗ tay giậm chân và truyện chú chuột đi khám bệnh.",
      theme: "#2c7a3f", navLabel: "Rổ trái cây", startLabel: "Mở hộp cơm", home: "../../index.html",
    },
    design: { concept: "a lunch box you eat from, on a banana-yellow table with jungle green", navigation: "fruit stickers, one for each part", signature: "tap the food in the lunch box: it is eaten and the page says what you ate and what you did not eat", fonts: ["Itim", "LXGW WenKai GB", "Andika"], palette: ["#2c7a3f", "#123d1f", "#fff8d9", "#ffd429", "#e2574c"] },
    hero: { image: img("hero"), focus: "50% 40%" },
    lunch: [["苹果", "một quả táo", "p-apple", "一个苹果"], ["香蕉", "một quả chuối", "p-banana", "一个香蕉"], ["米饭", "cơm", "p-rice", "米饭"], ["包子", "một cái bánh bao", "p-bun", "一个包子"], ["面条", "mì", "p-noodles", "面条"], ["冰淇淋", "một cây kem", "p-icecream", "一个冰淇淋"]],
    paint: { animals: [["小鸟", "Chim nhỏ", "p-bird"], ["小狗", "Chó nhỏ", "p-dog"], ["小猫", "Mèo nhỏ", "p-cat"]], colours: [["红色", "đỏ", "#d8322a", "brightness(0.3) sepia(1) saturate(8) hue-rotate(-30deg) brightness(1)"], ["黄色", "vàng", "#ffc928", "brightness(0.45) sepia(1) saturate(8) hue-rotate(12deg) brightness(1.4)"], ["蓝色", "xanh dương", "#2f6fd0", "brightness(0.3) sepia(1) saturate(6) hue-rotate(-180deg) brightness(1.2)"], ["绿色", "xanh lá", "#2f9a4b", "brightness(0.5) sepia(1) saturate(3) hue-rotate(90deg) brightness(0.8)"]] },
    lexicon: {
      /* earlier lessons */ "西": "xī", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "学": "xué", "生": "shēng", "老": "lǎo", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "天": "tiān", "是": "shì", "很": "hěn", "一": "yī", "几": "jǐ", "妈妈": "mā ma", "的": "de", "这": "zhè", "哪": "nǎ", "吗": "ma", "有": "yǒu", "个": "gè", "多": "duō", "两": "liǎng", "三": "sān", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "真": "zhēn", "去": "qù", "哪儿": "nǎ r", "怎么": "zěn me", "买": "mǎi", "手": "shǒu", "明": "míng", "看": "kàn", "玩": "wán", "售货员": "shòu huò yuán", "怎么样": "zěn me yàng", "水": "shuǐ", "果": "guǒ", "我们": "wǒ men", "还": "hái", "和": "hé", "爸爸": "bà ba", "做": "zuò", "饭": "fàn", "医生": "yī shēng", "读": "dú", "唱": "chàng", "医": "yī", "弟弟": "dì di", "睡觉": "shuì jiào", "睡": "shuì", "说": "shuō", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "觉": "jiào", "床": "chuáng", "天气": "tiān qì", "喝": "hē", "四": "sì", "月": "yuè", "服务员": "fú wù yuán", "杯": "bēi", "话": "huà", "她们": "tā men", "同学们": "tóng xué men", "黄": "Huáng", "妹妹": "mèi mei", "只": "zhī", "一只": "yì zhī", "猫": "māo", "狗": "gǒu", "教": "jiào", "起": "qǐ", "样": "yàng", "面": "miàn", "爸": "bà", "色": "sè", "条": "tiáo", "鱼": "yú", "儿": "ér", "红": "hóng", "绿": "lǜ", "画画": "huà huà", "漂": "piào", "包": "bāo", "鸟": "niǎo", "颜": "yán", "红色": "hóng sè", "绿色": "lǜ sè", "颜色": "yán sè", "米": "mǐ", "子": "zi", "什": "shén", "么": "me", "我的": "wǒ de", "练": "liàn", "准": "zhǔn", "星": "xīng", "苹": "píng", "喜": "xǐ", "欢": "huān", "昨": "zuó", "天天": "tiān tiān", "亮": "liàng", "黄色": "huáng sè", "冰": "bīng", "吃什么": "chī shén me", "喝了": "hē le", "蓝": "lán", "熊": "xióng", "脚": "jiǎo", "程": "chéng", "去哪儿": "qù nǎr", "拍": "pāi", "香": "xiāng", "练一练": "liàn yi liàn", "标准": "biāo zhǔn", "没吃饭": "méi chī fàn", "什么东西": "shén me dōng xi", "蕉": "jiāo", "鼠": "shǔ", "唱一唱": "chàng yi chàng", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "兔": "tù", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "骆驼": "luò tuo", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "大熊": "dà xióng", "蓝色": "lán sè", "四个": "sì gè",
      "香蕉": "xiāng jiāo", "苹果": "píng guǒ", "熊猫": "xióng māo", "大熊猫": "dà xióng māo", "水果": "shuǐ guǒ", "画": "huà", "画画儿": "huà huàr", "没": "méi", "没有": "méi yǒu", "没画": "méi huà", "没吃": "méi chī", "没睡觉": "méi shuì jiào", "没起床": "méi qǐ chuáng", "了": "le", "吃了": "chī le", "一个": "yí gè", "两个": "liǎng gè", "三个": "sān gè", "几个": "jǐ gè", "四杯": "sì bēi", "这只": "zhè zhī", "两只": "liǎng zhī", "真漂亮": "zhēn piào liang", "漂亮": "piào liang", "小狗": "xiǎo gǒu", "小鸟": "xiǎo niǎo", "小猫": "xiǎo māo", "冰淇淋": "bīng qí lín", "冰水": "bīng shuǐ", "很多": "hěn duō", "东西": "dōng xi", "还有": "hái yǒu", "还喝了": "hái hē le", "还吃了": "hái chī le", "看医生": "kàn yī shēng", "如果": "rú guǒ", "拍拍手": "pāi pai shǒu", "跺跺脚": "duò duo jiǎo", "就": "jiù", "包子": "bāo zi", "米饭": "mǐ fàn", "面条": "miàn tiáo", "昨天": "zuó tiān", "买什么": "mǎi shén me", "哥哥": "gē ge", "起床": "qǐ chuáng", "吃饭": "chī fàn", "做什么": "zuò shén me", "说反话": "shuō fǎn huà", "涂颜色": "tú yán sè", "午饭": "wǔ fàn", "我的午饭": "wǒ de wǔ fàn", "画什么": "huà shén me",
    },
    cast: { ...{
      mama: { zh: "妈妈", vi: "Mẹ", image: "../_cast/assets/img/face-yct-mama.webp", voice: "zh-CN-XiaoxiaoNeural" },
      baba: { zh: "爸爸", vi: "Bố", image: "../_cast/assets/img/face-yct-baba.webp", voice: "zh-CN-YunjianNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
    }, tu: { zh: "兔子医生", vi: "Bác sĩ thỏ", voice: "zh-CN-XiaoxiaoNeural" }, shu: { zh: "小老鼠", vi: "Chuột nhỏ", voice: "zh-CN-YunxiaNeural" } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "你今天吃水果了吗", tone: "nǐ jīn tiān chī shuǐ guǒ le ma", title: "Hôm nay con ăn trái cây chưa?", say: "你吃水果了吗？", place: "Nguyệt Nguyệt đi học về. Mẹ mở hộp cơm ra xem còn lại gì.", image: img("scene-1"), book: "Sách trang 43 và 44",
        dialogue: [["mama", "你今天吃水果了吗？", "Hôm nay con ăn trái cây chưa?"], ["yueyue", "吃了。", "Con ăn rồi ạ."], ["mama", "吃了什么水果？", "Con ăn trái cây gì?"], ["yueyue", "吃了一个苹果和一个香蕉。", "Con ăn một quả táo và một quả chuối."]],
        words: [
          w("水果", "shuǐguǒ", "danh từ", "trái cây", "fruit", "thủy quả", "w-shuiguo", [["吃水果", "ăn trái cây"], ["很多水果", "nhiều trái cây"]]),
          w("香蕉", "xiāngjiāo", "danh từ", "quả chuối", "banana", "hương tiêu", "w-xiangjiao", [["一个香蕉", "một quả chuối"]]),
          w("了", "le", "trợ từ", "đã, rồi", "already", "liễu", "w-le", [["你吃什么了？", "Bạn đã ăn gì?"]], "Đọc nhẹ, đứng cuối câu hoặc sau động từ."),
        ],
        grammar: [
          { title: "了: đã, rồi", formula: ["我", "吃", "了", "一个苹果"], image: img("w-le"), vi: "了 cho biết việc đã xong, gần giống “đã” hay “rồi” của tiếng Việt.",
            arrows: [{ from: "我吃一个苹果。", to: "我吃了一个苹果。", why: "Ăn xong rồi thì thêm 了 sau 吃." }, { from: "你吃水果。", to: "你吃水果了吗？", why: "Hỏi “đã … chưa?” thì cuối câu là 了吗." }],
            ex: [["我吃了一个苹果和一个香蕉。", "Tớ đã ăn một quả táo và một quả chuối."]], build: [["我", "tớ"], ["吃了", "đã ăn"], ["一个", "một quả"], ["香蕉。", "chuối"]], buildVi: "Tớ đã ăn một quả chuối." },
        ],
        strokes: ["了", "果"],
      },
      {
        id: "2", time: "读一读 2", zh: "我没画熊猫", tone: "wǒ méi huà xióng māo", title: "Gấu trúc hay chó con?", say: "我没画熊猫。", place: "Bố khen bức tranh gấu trúc đẹp quá. Minh Minh thì suýt khóc!", image: img("scene-2"), book: "Sách trang 43 và 44",
        dialogue: [["baba", "你今天做什么了？", "Hôm nay con đã làm gì?"], ["mingming", "我画画儿了。", "Con đã vẽ tranh."], ["baba", "这只熊猫真漂亮！", "Con gấu trúc này đẹp thật!"], ["mingming", "爸爸，我没画熊猫。这是小狗！", "Bố ơi, con có vẽ gấu trúc đâu. Đây là chó con mà!"]],
        words: [
          w("画", "huà", "động từ", "vẽ", "to draw", "họa", "w-hua", [["画小鸟", "vẽ chú chim"], ["画画儿", "vẽ tranh"]]),
          w("熊猫", "xióngmāo", "danh từ", "gấu trúc", "panda", "hùng miêu", "w-xiongmao", [["一只大熊猫", "một con gấu trúc to"]]),
          w("没", "méi", "phó từ", "chưa, không (đã không làm)", "did not", "một", "w-mei", [["我没吃香蕉。", "Tớ chưa ăn chuối."]], "Nói đủ là 没有, nói nhanh là 没."),
        ],
        grammar: [
          { title: "没: chưa làm, đã không làm", formula: ["我", "没", "画", "熊猫"], image: img("w-mei"), vi: "Việc không xảy ra thì dùng 没. Đã có 没 thì bỏ 了.",
            arrows: [{ from: "我吃香蕉了。", to: "我没吃香蕉。", why: "Thêm 没, bỏ 了." }, { from: "我没吃香蕉了。", to: "我没吃香蕉。", why: "没 và 了 không đi cùng nhau.", fix: true }, { from: "我不画熊猫了。", to: "我没画熊猫。", why: "Nói chuyện đã qua thì dùng 没, không dùng 不.", fix: true }],
            ex: [["爸爸，我没画熊猫。", "Bố ơi, con không vẽ gấu trúc."]], build: [["我", "tớ"], ["没", "không, chưa"], ["画", "vẽ"], ["熊猫。", "gấu trúc"]], buildVi: "Tớ không vẽ gấu trúc." },
        ],
        strokes: ["没", "画"],
      },
      {
        id: "3", time: "玩一玩", zh: "说反话", tone: "shuō fǎn huà", title: "Nói ngược và tô màu", say: "你吃了，我没吃。", place: "Bạn nói “ăn rồi”, mình phải nói “chưa ăn”. Ai nói nhầm thì thua!", image: img("scene-3"), book: "Sách trang 43 và 45", words: [], grammar: [], strokes: ["鸟"],
        game: { zh: "说反话", vi: "Trò chơi nói ngược", image: img("game-opposite"), how: ["Hai bạn ngồi đối diện nhau.", "Bạn A nói một câu có 了, ví dụ: ăn táo rồi.", "Bạn B nói câu ngược lại với 没. Nhớ bỏ 了.", "Đổi vai. Nói chậm quá ba giây là mất một lượt."], say: [["我吃苹果了。", "Tớ ăn táo rồi."], ["我没吃苹果。", "Tớ chưa ăn táo."], ["我画小鸟了。", "Tớ vẽ chim rồi."], ["我没画小鸟。", "Tớ không vẽ chim."]] },
      },
      {
        id: "4", time: "唱一唱", zh: "拍拍手，跺跺脚", tone: "pāi pai shǒu duò duo jiǎo", title: "Bài hát vỗ tay và chuột đi khám", say: "如果吃了你就拍拍手。", place: "Ăn chuối rồi thì vỗ tay, chưa ăn thì giậm chân. Cả lớp đứng dậy!", image: img("scene-4"), book: "Sách trang 46", grammar: [], strokes: ["手"],
        words: [w("东西", "dōngxi", "danh từ", "đồ, thứ", "thing", "đông tây", "w-dongxi", [["吃了很多东西", "đã ăn nhiều thứ"]], "Tiếng 西 đọc nhẹ."), w("冰淇淋", "bīngqílín", "danh từ", "kem", "ice cream", "băng kỳ lâm", "w-bingqilin", [["三个冰淇淋", "ba cây kem"]])],
        song: { zh: "如果吃了你就拍拍手", vi: "Bài hát: Ăn rồi thì vỗ tay", image: img("song-clap"), act: "Vỗ tay hai cái, giậm chân hai cái.", note: "Hát theo điệu “Nếu bạn thấy vui thì vỗ tay”. Lần sau đổi 香蕉 thành món khác.",
          lines: [["如果吃了香蕉你就拍拍手，", "Nếu ăn chuối rồi thì bạn vỗ tay,", "Vỗ tay"], ["如果没吃香蕉你就跺跺脚，", "nếu chưa ăn chuối thì bạn giậm chân,", "Giậm chân"], ["如果吃了香蕉你就拍拍手，拍拍手，", "nếu ăn chuối rồi thì bạn vỗ tay, vỗ tay,", "Vỗ tay"], ["如果没吃香蕉你就跺跺脚。", "nếu chưa ăn chuối thì bạn giậm chân.", "Giậm chân"]] },
        story: { zh: "看医生", vi: "Đi khám bác sĩ", note: "Đọc truyện rồi đóng vai. Bạn làm chuột nhớ ôm bụng nhé.", ask: "Vì sao chuột đau bụng? Bạn khuyên chuột một câu.",
          pics: [{ image: img("story-1"), vi: "Chuột ôm bụng vào phòng khám", lines: [["tu", "你今天吃什么了？", "Hôm nay cháu đã ăn gì?"], ["shu", "我吃了很多东西。", "Cháu đã ăn nhiều thứ ạ."]] }, { image: img("story-2"), vi: "Chuột kể món đã ăn", lines: [["tu", "你吃了什么东西？", "Cháu đã ăn những gì?"], ["shu", "吃了一个香蕉、两个苹果，还有冰淇淋。", "Cháu ăn một quả chuối, hai quả táo, còn có kem nữa."]] }, { image: img("story-3"), vi: "Bác sĩ hỏi về kem", lines: [["tu", "你吃了几个冰淇淋？", "Cháu đã ăn mấy cây kem?"], ["shu", "吃了三个冰淇淋。", "Cháu ăn ba cây kem."]] }, { image: img("story-4"), vi: "Còn bốn cốc nước đá", lines: [["tu", "还吃了什么？", "Còn ăn gì nữa?"], ["shu", "还喝了四杯冰水。", "Cháu còn uống bốn cốc nước đá."]] }] },
      },
      {
        id: "5", time: "练一练", zh: "你吃饭了吗", tone: "nǐ chī fàn le ma", title: "Làm bài trong sách", say: "你吃饭了吗？", place: "Ăn xong, dọn bàn rồi. Bây giờ làm bài kiểm tra trong sách.", image: img("scene-5"), book: "Sách trang 47", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi nhìn hình, đúng hay sai? Câu 5 đến 8: chọn câu trả lời.", bank: [["A", null, "没起床。", "Chưa dậy."], ["B", null, "两个。", "Hai quả."], ["C", null, "苹果。", "Táo."], ["D", null, "吃了。", "Ăn rồi."]],
          items: [
            { kind: "tf", lines: [["", "两只大熊猫"]], image: img("test-1"), a: "Sai", vi: "Hai con gấu trúc to.", why: "Trong hình là hai con mèo." }, { kind: "tf", lines: [["", "没睡觉"]], image: img("test-2"), a: "Đúng", vi: "Chưa ngủ.", why: "Cô ấy còn nói chuyện điện thoại." }, { kind: "tf", lines: [["", "吃香蕉"]], image: img("test-3"), a: "Đúng", vi: "Ăn chuối.", why: "Bạn gái đang ăn chuối." }, { kind: "tf", lines: [["", "画画儿"]], image: img("test-4"), a: "Đúng", vi: "Vẽ tranh.", why: "Các bạn đang vẽ." },
            { kind: "pick", lines: [["", "你昨天买什么了？"]], a: "C", vi: "Hôm qua bạn đã mua gì?" }, { kind: "pick", lines: [["", "你哥哥起床了吗？"]], a: "A", vi: "Anh trai bạn dậy chưa?" }, { kind: "pick", lines: [["", "你吃饭了吗？"]], a: "D", vi: "Bạn ăn cơm chưa?" }, { kind: "pick", lines: [["", "你吃了几个香蕉？"]], a: "B", vi: "Bạn đã ăn mấy quả chuối?" },
          ] },
        tricky: [["x", "xiāng", "Lưỡi chạm răng dưới, đọc “xi-ang”, giọng cao và bằng.", "香"], ["j", "jiāo", "Đọc gần như “chi-eo”, giọng cao và bằng.", "蕉"], ["sh", "shuǐ", "Uốn lưỡi, giọng xuống rồi lên.", "水"], ["h", "huà", "Đọc “khoa” nhẹ hơi, giọng rơi.", "画"]],
      },
    ],
    walk: { intro: "Hái sáu loại quả. Nói đúng câu thì quả rơi vào rổ.", got: "Hái được rồi!", all: "Rổ đầy trái cây rồi!", some: "Bạn hái được {n} quả. Đi thêm một vòng cho đầy rổ nhé.",
      stops: [
        { time: "1", vi: "Hỏi bạn đã ăn trái cây chưa.", a: "你吃水果了吗？", o: ["你喜欢水果吗？", "你没吃水果。"] }, { time: "2", vi: "Bạn đã ăn một quả chuối.", a: "我吃了一个香蕉。", o: ["我没吃香蕉。", "我画了一个香蕉。"] }, { time: "3", vi: "Bạn chưa ăn táo.", a: "我没吃苹果。", o: ["我没吃苹果了。", "我吃苹果了。"] },
        { time: "4", vi: "Hỏi hôm nay bạn đã làm gì.", a: "你今天做什么了？", o: ["你今天去哪儿？", "今天天气怎么样？"] }, { time: "5", vi: "Bạn vừa vẽ tranh xong.", a: "我画画儿了。", o: ["我没画画儿。", "我睡觉了。"] }, { time: "6", vi: "Đây là chó con, không phải gấu trúc.", a: "我没画熊猫。", o: ["我画熊猫了。", "我没吃熊猫。"] },
      ] },
    cando: [["Hỏi bạn đã làm gì", "你今天做什么了？"], ["Kể việc đã làm", "我画画儿了。"], ["Kể món đã ăn", "我吃了一个苹果。"], ["Nói việc chưa làm", "我没吃香蕉。"], ["Khen bức tranh", "真漂亮！"]],
    questions: [
      mc("1", "Nguyệt Nguyệt đã ăn gì?", "一个苹果和一个香蕉", ["两个苹果", "一个包子"]), mc("1", "Hỏi “ăn trái cây chưa?”", "你吃水果了吗？", ["你吃水果吗？", "你没吃水果。"]), or("1", "Xếp câu: Tớ đã ăn một quả chuối.", ["我", "吃了", "一个", "香蕉。"]), li("1", "香蕉", "香蕉", ["苹果", "水果"]), tn("1", "吃", "chī", ["chí", "chì"]),
      mc("2", "Minh Minh đã vẽ con gì?", "小狗", ["熊猫", "小鸟"], "我没画熊猫。这是小狗！"), mc("2", "我___画熊猫。", "没", ["了", "很"]), or("2", "Xếp câu: Tớ không vẽ gấu trúc.", ["我", "没", "画", "熊猫。"]), li("2", "熊猫", "熊猫", ["小猫", "小狗"]), tn("2", "画", "huà", ["huá", "huā"]),
      mc("3", "“我吃苹果了” nói ngược là gì?", "我没吃苹果。", ["我没吃苹果了。", "我吃香蕉了。"]), mc("3", "Tớ vẽ chim rồi.", "我画小鸟了。", ["我没画小鸟。", "我画小狗了。"]), tf("3", "Có 没 thì bỏ 了.", "Đúng", "我没吃苹果。"), or("3", "Xếp câu: Tớ chưa ăn táo.", ["我", "没", "吃", "苹果。"]), li("3", "没吃", "没吃", ["吃了", "没画"]),
      mc("4", "Trong bài hát, chưa ăn chuối thì làm gì?", "跺跺脚", ["拍拍手", "睡觉"]), mc("4", "Chuột đã ăn mấy cây kem?", "三个", ["一个", "四个"], "吃了三个冰淇淋。"), li("4", "拍拍手", "拍拍手", ["跺跺脚", "看医生"]), tf("4", "Chuột uống bốn cốc nước đá.", "Đúng", "还喝了四杯冰水。"), tn("4", "手", "shǒu", ["shōu", "shòu"]),
      mc("5", "你昨天买什么了？", "苹果。", ["没起床。", "两个。"]), mc("5", "你吃饭了吗？", "吃了。", ["苹果。", "两个。"]), li("5", "没睡觉", "没睡觉", ["没起床", "没吃饭"]), tf("5", "“没起床” là chưa dậy.", "Đúng"),
    ],
    extraSay: [...["苹果", "香蕉", "米饭", "包子", "面条", "冰淇淋"].map((x) => `我没吃${x}。`), ...["一个苹果", "一个香蕉", "米饭", "一个包子", "面条", "一个冰淇淋"].map((x) => `我吃了${x}。`), ...["小鸟", "小狗", "小猫"].flatMap((a) => ["红色", "黄色", "蓝色", "绿色"].map((c) => `${a}是${c}的。`)), "真漂亮！"],
  };
})();
