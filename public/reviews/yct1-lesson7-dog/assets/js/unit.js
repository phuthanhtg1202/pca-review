/* YCT 1 (YCT标准教程 1), Lesson 7: 这是谁的狗？ All content of the review page and the presentation. Source: book pages 29–33,
   test script on page 61 and answers on page 62. For children of about 6 to 10.
   From the book: key sentences, the 10 new words, both "Let's read" talks, the guessing box, the chant 动物歌, the 12 zodiac animals and the test.
   Written for this page: the pet-park story around them, 我属…, the owner game, the grammar steps, the review walk, the questions and every Vietnamese line. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "yct1-lesson7-dog", course: "YCT 1", lesson: "Bài 7",
      title: "这是谁的狗？", titlePy: "zhè shì shéi de gǒu", titleVi: "Đây là chó của ai?",
      hero: "这是谁的狗？", heroPy: "zhè shì shéi de gǒu", line: "Tinh Tinh lần đầu đến công viên thú cưng của Trái Đất. Chó, mèo, cá, chim… con nào là của ai đây?",
      about: "Hỏi con vật, đồ vật là của ai với 谁的, chỉ gần xa với 这, 那, 这儿, 那儿, nói 这儿有很多小鱼, hát bài 动物歌 và tìm con giáp của mình. Trang làm theo một ngày hội thú cưng ở công viên: mỗi phần là một dấu chân, có âm thanh, viết chữ, trò chơi và bản trình chiếu. Màu nâu hạt dẻ, xanh cỏ và vàng nắng.",
      theme: "#8a4a12", navLabel: "Các dấu chân", startLabel: "Vào công viên",
      home: "../../index.html",
    },
    design: {
      concept: "a Sunday pet show in the park: Xingxing from the flying saucer meets Earth pets for the first time and asks whose each one is; the landing is a park gate with a pet name tag swinging on a collar",
      navigation: "a trail of paw prints across the grass; the open part is a paw stamped in sunny yellow",
      signature: "the owner game: tap a pet, then its owner, and hear 这是月月的狗。; plus the zodiac finder that tells a child their own animal from the birth year",
      fonts: ["Grandstander", "LXGW WenKai GB", "Andika"],
      palette: ["#8a4a12", "#3d2108", "#fff1dc", "#6cbf4a", "#ffb703", "#ff7aa2"],
      motifs: ["paw prints", "bone-shaped name tags", "collars", "park grass and a fish pond"],
    },
    hero: { image: img("hero"), focus: "50% 35%" },

    lexicon: {
      /* earlier lessons */ "准": "zhǔn", "同学": "tóng xué", "生": "shēng", "老": "lǎo", "师": "shī", "再": "zài", "见": "jiàn", "文": "Wén", "十": "shí", "个": "gè", "二": "èr", "明": "míng", "中": "zhōng", "热": "rè", "月": "yuè", "国": "guó", "听": "tīng", "同学们": "tóng xué men", "是谁": "shì shéi", "教": "jiào", "爸": "bà", "动": "dòng", "儿": "ér",
      "这": "zhè", "那": "nà", "这儿": "zhè r", "那儿": "nà r", "猫": "māo", "狗": "gǒu", "鱼": "yú", "鸟": "niǎo", "看": "kàn", "多": "duō",
      "是": "shì", "谁": "shéi", "的": "de", "我": "wǒ", "你": "nǐ", "他": "tā", "她": "tā", "有": "yǒu", "很": "hěn", "很多": "hěn duō", "小": "xiǎo",
      "明明": "Míng ming", "星星": "Xīng xing", "月月": "Yuè yue", "老师": "lǎo shī", "什么": "shén me", "你看": "nǐ kàn", "谁的": "shéi de",
      "小狗": "xiǎo gǒu", "小猫": "xiǎo māo", "小鱼": "xiǎo yú", "小鸟": "xiǎo niǎo", "小牛": "xiǎo niú", "小羊": "xiǎo yáng",
      "动物": "dòng wù", "歌": "gē", "动物歌": "dòng wù gē", "汪": "wāng", "喵": "miāo", "哞": "mōu", "咩": "miē", "追": "zhuī", "赶": "gǎn", "真": "zhēn", "热闹": "rè nao",
      "猜": "cāi", "猜一猜": "cāi yi cāi", "唱": "chàng", "唱一唱": "chàng yi chàng", "读一读": "dú yi dú", "练一练": "liàn yi liàn", "一": "yī", "读": "dú", "练": "liàn",
      "十二": "shí èr", "生肖": "shēng xiào", "十二生肖": "shí èr shēng xiào", "属": "shǔ", "中国": "Zhōng guó", "文化": "wén huà",
      "鼠": "shǔ", "牛": "niú", "虎": "hǔ", "兔": "tù", "龙": "lóng", "蛇": "shé", "马": "mǎ", "羊": "yáng", "猴": "hóu", "鸡": "jī", "猪": "zhū",
      "在": "zài", "喜欢": "xǐ huan", "几": "jǐ", "岁": "suì", "几岁": "jǐ suì", "那个": "nà ge", "叫": "jiào", "多多": "Duō duō", "长": "cháng", "耳朵": "ěr duo", "长耳朵": "cháng ěr duo",
      "对": "duì", "不": "bù", "对不对": "duì bu duì", "复习": "fù xí", "复": "fù", "习": "xí", "游戏": "yóu xì", "游": "yóu", "戏": "xì", "作业": "zuò yè", "作": "zuò", "业": "yè",
      "再见": "zài jiàn", "好": "hǎo", "没有": "méi yǒu", "没": "méi", "爸爸": "bà ba", "犭": "quǎn", "目": "mù", "夕": "xī",
    },

    cast: {
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: face("xingxing"), voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: face("yueyue"), voice: "zh-CN-XiaoyiNeural" },
      teacher: { zh: "老师", vi: "cô giáo", image: face("yct-teacher"), voice: "zh-CN-XiaoxiaoNeural" },
      mingming: { zh: "明明", vi: "Minh Minh", image: img("face-mingming"), voice: "zh-CN-YunxiaNeural" },
    },

    lessons: [
      {
        id: "1", time: "读一读 1", zh: "这是谁的狗", tone: "zhè shì shéi de gǒu", title: "Chó của ai thế?", say: "这是谁的狗？",
        place: "Ở cổng công viên thú cưng, một chú cún nâu chạy lại liếm tay Tinh Tinh. Xa xa, một chú mèo nằm phơi nắng trên bãi cỏ.", image: img("scene-1"), book: "Sách trang 29 và 30",
        map: "这是我的狗。",
        dialogue: [
          ["xingxing", "这是谁的狗？", "Đây là chó của ai?"],
          ["yueyue", "这是我的狗。", "Đây là chó của tớ."],
          ["xingxing", "那是谁的猫？", "Kia là mèo của ai?"],
          ["yueyue", "那是明明的猫。", "Kia là mèo của Minh Minh."],
        ],
        words: [
          { zh: "狗", py: "gǒu", pos: "danh từ", vi: "con chó", en: "dog", hv: "cẩu", image: img("w-gou"), ex: [["这是我的狗。", "Đây là chó của tớ."]], note: "Bên trái chữ 狗 là bộ khuyển 犭: các con thú." },
          { zh: "猫", py: "māo", pos: "danh từ", vi: "con mèo", en: "cat", hv: "miêu", image: img("w-mao"), ex: [["那是明明的猫。", "Kia là mèo của Minh Minh."]], note: "Đọc giống tiếng mèo kêu: māo, meo!" },
          { zh: "这", py: "zhè", pos: "đại từ", vi: "này, đây (ở gần)", en: "this", hv: "giá", image: img("w-zhe"), ex: [["这是谁的狗？", "Đây là chó của ai?"]], note: "Chỉ tay vào thứ ở ngay cạnh mình." },
          { zh: "那", py: "nà", pos: "đại từ", vi: "kia, đó (ở xa)", en: "that", hv: "na", image: img("w-na"), ex: [["那是谁的猫？", "Kia là mèo của ai?"]], note: "Chỉ tay ra xa." },
        ],
        grammar: [
          { title: "这是… gần, 那是… xa", formula: ["这 / 那", "是", "con vật"], image: img("w-zhe"),
            vi: "Con vật ở ngay cạnh thì nói 这是, con vật ở xa thì nói 那是. Giống “đây là” và “kia là”.",
            arrows: [
              { from: "狗", to: "这是狗。", why: "Chú cún ở ngay cạnh: 这是." },
              { from: "这是猫。", to: "那是猫。", why: "Chú mèo nằm ở xa: đổi 这 thành 那." },
              { from: "是这狗。", to: "这是狗。", why: "这 đứng đầu, rồi mới đến 是.", fix: true },
            ],
            ex: [["这是狗，那是猫。", "Đây là chó, kia là mèo."]],
            build: [["这", "đây"], ["是", "là"], ["狗。", "con chó"]], buildVi: "Đây là con chó." },
          { title: "Hỏi của ai: 谁的 + con vật?", formula: ["这是", "谁的", "狗？"], image: img("scene-1"),
            vi: "谁 là “ai”. Thêm 的 thành 谁的: “của ai”. Đặt 谁的 ngay trước con vật.",
            arrows: [
              { from: "这是狗。", to: "这是谁的狗？", why: "Thêm 谁的 trước 狗 là thành câu hỏi." },
              { from: "这是狗谁的？", to: "这是谁的狗？", why: "谁的 đứng trước con vật, không đứng sau.", fix: true },
              { from: "这是谁的狗？", to: "那是谁的猫？", why: "Đổi gần thành xa, chó thành mèo." },
            ],
            ex: [["那是谁的猫？", "Kia là mèo của ai?"]],
            build: [["这", "đây"], ["是", "là"], ["谁的", "của ai"], ["狗？", "con chó"]], buildVi: "Đây là chó của ai?" },
          { title: "Trả lời: tên + 的 + con vật", formula: ["明明", "的", "猫"], image: img("face-mingming"),
            vi: "Thay 谁 bằng tên người là có câu trả lời. Khác tiếng Việt: người chủ đứng trước, con vật đứng sau.",
            arrows: [
              { from: "谁的猫？", to: "明明的猫。", why: "Thay 谁 bằng tên chủ: Minh Minh." },
              { from: "猫的明明", to: "明明的猫", why: "Người chủ trước, con vật sau. “Mèo của Minh Minh” là 明明的猫.", fix: true },
              { from: "谁的狗？", to: "我的狗。", why: "Của mình thì nói 我的." },
            ],
            ex: [["那是明明的猫。", "Kia là mèo của Minh Minh."]],
            build: [["那", "kia"], ["是", "là"], ["明明的", "của Minh Minh"], ["猫。", "con mèo"]], buildVi: "Kia là mèo của Minh Minh." },
        ],
        chain: { frame: "这是___的狗。", vi: "Đổi tên người chủ, nói cả câu.", title: "Chú cún này của ai?", items: [["我", "Đây là chó của tớ.", face("yueyue")], ["月月", "Đây là chó của Nguyệt Nguyệt.", face("yueyue")], ["明明", "Đây là chó của Minh Minh.", img("face-mingming")], ["老师", "Đây là chó của cô giáo.", face("yct-teacher")]] },
        strokes: ["这", "狗"],
      },
      {
        id: "2", time: "读一读 2", zh: "这儿有很多小鱼", tone: "zhèr yǒu hěn duō xiǎo yú", title: "Chỗ này nhiều cá quá!", say: "你看，这儿有很多小鱼。",
        place: "Đi sâu vào công viên có một con suối nhỏ. Nguyệt Nguyệt ngồi xuống bờ suối, còn Tinh Tinh chỉ lên mấy cái cây.", image: img("scene-2"), book: "Sách trang 29 và 30",
        map: "你看，那儿有很多小鸟。",
        dialogue: [
          ["yueyue", "你看，这儿有很多小鱼。", "Cậu xem này, chỗ này có rất nhiều cá nhỏ."],
          ["xingxing", "你看，那儿有很多小鸟。", "Cậu nhìn kìa, chỗ kia có rất nhiều chim nhỏ."],
        ],
        words: [
          { zh: "鱼", py: "yú", pos: "danh từ", vi: "con cá", en: "fish", hv: "ngư", image: img("w-yu"), ex: [["这儿有很多小鱼。", "Chỗ này có rất nhiều cá nhỏ."]], note: "Phần dưới chữ 鱼 giống cái đuôi cá." },
          { zh: "鸟", py: "niǎo", pos: "danh từ", vi: "con chim", en: "bird", hv: "điểu", image: img("w-niao"), ex: [["那儿有很多小鸟。", "Chỗ kia có rất nhiều chim nhỏ."]], note: "Chấm nhỏ trong chữ 鸟 là con mắt chim." },
          { zh: "看", py: "kàn", pos: "động từ", vi: "nhìn, xem", en: "to look", hv: "khán", image: img("w-kan"), ex: [["你看！", "Cậu xem này!"]], note: "Phía trên chữ 看 là bàn tay che trên con mắt 目, như khi nhìn ra xa." },
          { zh: "这儿", py: "zhèr", pos: "đại từ", vi: "chỗ này, ở đây", en: "here", hv: "giá nhi", image: img("w-zher"), ex: [["这儿有很多小鱼。", "Chỗ này có rất nhiều cá nhỏ."]], note: "儿 không đọc thành tiếng riêng, chỉ cong lưỡi ở cuối: zhèr." },
          { zh: "那儿", py: "nàr", pos: "đại từ", vi: "chỗ kia, ở đó", en: "there", hv: "na nhi", image: img("w-nar"), ex: [["那儿有很多小鸟。", "Chỗ kia có rất nhiều chim nhỏ."]], note: "Đọc nàr, cong lưỡi ở cuối." },
          { zh: "多", py: "duō", pos: "tính từ", vi: "nhiều", en: "many; much", hv: "đa", image: img("w-duo"), ex: [["很多小鸟", "rất nhiều chim nhỏ"]], note: "Hai chữ 夕 chồng lên nhau: nhiều." },
        ],
        grammar: [
          { title: "这儿 chỗ này, 那儿 chỗ kia", formula: ["这 / 那", "+ 儿"], image: img("w-zher"),
            vi: "这 là “này”, thêm 儿 thành 这儿: “chỗ này”. 那 là “kia”, thêm 儿 thành 那儿: “chỗ kia”.",
            arrows: [
              { from: "这", to: "这儿", why: "Thêm 儿: chỗ này, ở đây. Đọc zhèr." },
              { from: "那", to: "那儿", why: "Thêm 儿: chỗ kia, ở đó. Đọc nàr." },
              { from: "你看，这儿！", to: "你看，那儿！", why: "Chỉ xuống chân là 这儿, chỉ ra xa là 那儿." },
            ],
            ex: [["你看，那儿！", "Cậu nhìn kìa, chỗ kia!"]] },
          { title: "Chỗ nào + 有 + 很多 + con vật", formula: ["这儿", "有", "很多", "小鱼"], image: img("scene-2"),
            vi: "Nói chỗ trước, rồi 有 (có), rồi 很多 (rất nhiều), rồi con vật. Thứ tự giống tiếng Việt.",
            arrows: [
              { from: "这儿有小鱼。", to: "这儿有很多小鱼。", why: "Thêm 很多 trước 小鱼: rất nhiều cá nhỏ." },
              { from: "这儿有多很小鱼。", to: "这儿有很多小鱼。", why: "很 đứng trước 多: 很多.", fix: true },
              { from: "这儿有很多小鱼。", to: "那儿有很多小鸟。", why: "Đổi chỗ, đổi con vật." },
            ],
            ex: [["那儿有很多小鸟。", "Chỗ kia có rất nhiều chim nhỏ."]],
            build: [["这儿", "chỗ này"], ["有", "có"], ["很多", "rất nhiều"], ["小鱼。", "cá nhỏ"]], buildVi: "Chỗ này có rất nhiều cá nhỏ." },
          { title: "你看，… gọi bạn cùng nhìn", formula: ["你看", "，", "câu"], image: img("w-kan"),
            vi: "Muốn bạn nhìn theo mình, mở đầu bằng 你看: “cậu xem này”, rồi nói điều mình thấy.",
            arrows: [
              { from: "这儿有很多小鱼。", to: "你看，这儿有很多小鱼。", why: "Thêm 你看 ở đầu để gọi bạn nhìn." },
              { from: "看你，那儿！", to: "你看，那儿！", why: "你 trước, 看 sau: cậu xem.", fix: true },
            ],
            ex: [["你看，这儿有很多小鱼。", "Cậu xem này, chỗ này có rất nhiều cá nhỏ."]] },
        ],
        chain: { frame: "那儿有很多小___。", vi: "Nhìn hình, đổi con vật.", title: "Chỗ kia có gì nhỉ?", items: [["鸟", "Chỗ kia có rất nhiều chim nhỏ.", img("w-niao")], ["鱼", "Chỗ kia có rất nhiều cá nhỏ.", img("w-yu")], ["猫", "Chỗ kia có rất nhiều mèo con.", img("w-mao")], ["狗", "Chỗ kia có rất nhiều cún con.", img("w-gou")]] },
        pairTitle: "Hai bạn một cặp, chỉ vào tranh và hỏi đáp",
        pair: [["你看，这儿有很多小鱼。", "Cậu xem này, chỗ này có rất nhiều cá nhỏ."], ["你看，那儿有很多小鸟。", "Cậu nhìn kìa, chỗ kia có rất nhiều chim nhỏ."], ["那是谁的猫？", "Kia là mèo của ai?"], ["那是明明的猫。", "Kia là mèo của Minh Minh."]],
        strokes: ["鱼", "鸟"],
      },
      {
        id: "3", time: "猜一猜", zh: "动物歌", tone: "dòng wù gē", title: "Đoán con vật, hát bài con vật", say: "这是什么？",
        place: "Ở sân khấu nhỏ của ngày hội, các bạn đội mũ con vật, chơi đoán hình rồi cùng hát bài 动物歌.", image: img("scene-3"), book: "Sách trang 31 và 32",
        map: "小狗小狗，汪汪汪。",
        dialogue: [
          ["teacher", "这是什么？", "Đây là gì?"],
          ["yueyue", "这是狗。", "Đây là con chó."],
          ["teacher", "这是谁的狗？", "Đây là chó của ai?"],
          ["yueyue", "这是我的狗。", "Đây là chó của con."],
        ],
        words: [
          { zh: "牛", py: "niú", pos: "danh từ", vi: "con bò", en: "cow; ox", hv: "ngưu", image: img("z-niu"), ex: [["小牛小牛，哞哞哞。", "Bò con, bò con, ò ò ò."]], note: "Từ trong bài hát. Chữ 牛 giống cái đầu bò có sừng." },
          { zh: "羊", py: "yáng", pos: "danh từ", vi: "con cừu, con dê", en: "sheep; goat", hv: "dương", image: img("z-yang"), ex: [["小羊小羊，咩咩咩。", "Cừu con, cừu con, be be be."]], note: "Từ trong bài hát. Hai nét chấm trên đầu chữ 羊 là hai cái sừng." },
        ],
        grammar: [
          { title: "Đoán hình: 这是什么？ rồi 这是谁的…？", formula: ["这是", "什么？"], image: img("scene-3"),
            vi: "Hỏi “đây là gì?” bằng 什么. Biết là con gì rồi, hỏi tiếp “của ai?” bằng 谁的.",
            arrows: [
              { from: "这是什么？", to: "这是狗。", why: "Thay 什么 bằng tên con vật." },
              { from: "这是狗。", to: "这是谁的狗？", why: "Hỏi tiếp: của ai?" },
              { from: "那是什么？", to: "那是鱼。", why: "Hình ở xa thì dùng 那." },
            ],
            ex: [["这是什么？这是猫。", "Đây là gì? Đây là con mèo."]],
            build: [["那", "kia"], ["是", "là"], ["什么？", "gì"]], buildVi: "Kia là gì?" },
        ],
        /* the chant 动物歌, page 32 (the kit's twister shape, shown as a chant by page.js and present.js) */
        twister: [
          { zh: "小狗小狗，汪汪汪。", vi: "Cún con, cún con, gâu gâu gâu.", image: img("w-gou") },
          { zh: "小猫小猫，喵喵喵。", vi: "Mèo con, mèo con, meo meo meo.", image: img("w-mao") },
          { zh: "小牛小牛，哞哞哞。", vi: "Bò con, bò con, ò ò ò.", image: img("z-niu") },
          { zh: "小羊小羊，咩咩咩。", vi: "Cừu con, cừu con, be be be.", image: img("z-yang") },
          { zh: "你追我赶真热闹！", vi: "Bạn đuổi tớ chạy, vui nhộn quá!", image: img("scene-3") },
        ],
        /* Let's guess, page 31: a little of each picture shows, the class guesses */
        guess: [
          { zh: "狗", vi: "con chó", image: img("w-gou"), peek: "50% 18%" },
          { zh: "猫", vi: "con mèo", image: img("w-mao"), peek: "30% 25%" },
          { zh: "鱼", vi: "con cá", image: img("w-yu"), peek: "85% 50%" },
          { zh: "鸟", vi: "con chim", image: img("w-niao"), peek: "20% 70%" },
          { zh: "牛", vi: "con bò", image: img("z-niu"), peek: "50% 15%" },
          { zh: "羊", vi: "con cừu", image: img("z-yang"), peek: "70% 70%" },
        ],
        strokes: ["牛", "羊"],
      },
      {
        id: "4", time: "中国文化", zh: "十二生肖", tone: "shí èr shēng xiào", title: "Mười hai con giáp", say: "我属狗。",
        place: "Trong lều văn hóa, cô giáo treo 12 tấm tranh cắt giấy đỏ: 12 con giáp của Trung Quốc. Mỗi bạn tìm con giáp của mình.", image: img("scene-4"), book: "Sách trang 31",
        map: "我属狗。",
        dialogue: [
          ["teacher", "你属什么？", "Con tuổi con gì?"],
          ["yueyue", "我属狗。", "Con tuổi con chó."],
          ["xingxing", "我属鱼！", "Tớ tuổi con cá!"],
          ["yueyue", "不对！十二生肖没有鱼。", "Không đúng! Mười hai con giáp không có con cá."],
        ],
        words: [],
        grammar: [
          { title: "Nói tuổi con gì: 我属…", formula: ["我", "属", "con giáp"], image: img("scene-4"),
            vi: "属 là “tuổi (con giáp)”. Hỏi bạn thì đổi con giáp thành 什么.",
            arrows: [
              { from: "我属狗。", to: "你属什么？", why: "Hỏi bạn: 我 thành 你, con giáp thành 什么." },
              { from: "我属狗。", to: "我属猴。", why: "Đổi con giáp ở cuối câu." },
              { from: "属我狗。", to: "我属狗。", why: "我 đứng đầu, 属 ở giữa.", fix: true },
            ],
            ex: [["我属猴。", "Tớ tuổi con khỉ."]],
            build: [["你", "bạn"], ["属", "tuổi"], ["什么？", "con gì"]], buildVi: "Bạn tuổi con gì?" },
        ],
        strokes: [],
      },
      {
        id: "5", time: "练一练", zh: "对不对", tone: "duì bu duì", title: "Làm bài kiểm tra trong sách", say: "对不对？",
        place: "Cuối ngày hội, cả lớp làm bài kiểm tra trong sách: nghe, nhìn hình, rồi đọc câu và tìm hình hợp.", image: img("scene-5"), book: "Sách trang 33",
        map: "我的鱼在这儿。",
        words: [], grammar: [],
        test: [
          { kind: "listen", say: "鸟", image: img("test-1"), a: "Sai", vi: "con chim", why: "Trong hình là một con cá vàng, không phải chim." },
          { kind: "listen", say: "长耳朵", image: img("test-2"), a: "Sai", vi: "tai dài", why: "Con gà trống không có tai dài. Thỏ mới có tai dài!" },
          { kind: "listen", say: "这儿有很多小鸟。", image: img("test-3"), a: "Đúng", vi: "Chỗ này có rất nhiều chim nhỏ.", why: "Cả đàn chim bồ câu bay quanh mọi người." },
          { kind: "listen", say: "看那儿，在那儿。", image: img("test-4"), a: "Đúng", vi: "Nhìn kia kìa, ở đằng kia.", why: "Cả nhà đang chỉ tay lên trời, nhìn ra xa." },
        ],
        /* Reading, page 33: four pictures, four sentences; find the picture for each sentence */
        pics: [["A", img("test-a"), "một chú cún mặc áo len"], ["B", img("test-b"), "một bạn gái ôm chú mèo"], ["C", img("test-c"), "hai chú vẹt"], ["D", img("test-d"), "một bạn trai ôm bể cá"]],
        read: [
          { zh: "我的鱼在这儿。", a: "D", vi: "Cá của tớ ở đây này.", why: "Bạn trai đang ôm bể cá của mình." },
          { zh: "我很喜欢小鸟。", a: "C", vi: "Tớ rất thích chim nhỏ.", why: "Hình C có hai chú vẹt." },
          { zh: "小猫，你几岁？", a: "B", vi: "Mèo con ơi, em mấy tuổi?", why: "Bạn gái đang ôm chú mèo, hỏi mèo mấy tuổi." },
          { zh: "那个小狗叫多多。", a: "A", vi: "Chú cún kia tên là Đa Đa.", why: "Hình A là chú cún mặc áo len." },
        ],
        tricky: [
          ["zh", "zhè, zhèr", "Cong lưỡi, gần “tr” tiếng Việt, không bật hơi.", "这"],
          ["-r", "zhèr, nàr", "Cuối âm cong lưỡi lên, không đọc thành “nhi” riêng.", "这儿"],
          ["ǒu", "gǒu", "Đọc “âu” xuống thấp rồi lên, không đọc “gấu”.", "狗"],
          ["ü", "yú", "Chu môi tròn như huýt sáo rồi nói “i”.", "鱼"],
          ["iao", "niǎo, xiǎo", "Đọc liền “i-ao” một hơi.", "小鸟"],
        ],
        strokes: [],
      },
    ],

    /* page 31: the 12 animals, in order, from the year 1972; Vietnam names some of them differently */
    zodiac: {
      from: 1972,
      list: [
        ["鼠", "con chuột", "Tý", img("z-shu")], ["牛", "con bò", "Sửu (ở Việt Nam là con trâu)", img("z-niu")], ["虎", "con hổ", "Dần", img("z-hu")],
        ["兔", "con thỏ", "Mão (ở Việt Nam là con mèo)", img("z-tu")], ["龙", "con rồng", "Thìn", img("z-long")], ["蛇", "con rắn", "Tỵ", img("z-she")],
        ["马", "con ngựa", "Ngọ", img("z-ma")], ["羊", "con cừu", "Mùi (ở Việt Nam là con dê)", img("z-yang")], ["猴", "con khỉ", "Thân", img("z-hou")],
        ["鸡", "con gà", "Dậu", img("z-ji")], ["狗", "con chó", "Tuất", img("z-gou")], ["猪", "con lợn", "Hợi", img("z-zhu")],
      ],
    },

    /* the owner game: whose pet is it? */
    owners: [
      { pet: "狗", image: img("w-gou"), who: "yueyue", say: "这是月月的狗。", vi: "Đây là chó của Nguyệt Nguyệt." },
      { pet: "猫", image: img("w-mao"), who: "mingming", say: "这是明明的猫。", vi: "Đây là mèo của Minh Minh." },
      { pet: "鱼", image: img("w-yu"), who: "xingxing", say: "这是星星的鱼。", vi: "Đây là cá của Tinh Tinh." },
      { pet: "鸟", image: img("w-niao"), who: "teacher", say: "这是老师的鸟。", vi: "Đây là chim của cô giáo." },
    ],

    walk: {
      intro: "Đóng vai Nguyệt Nguyệt, dẫn Tinh Tinh đi một vòng công viên thú cưng. Mỗi câu đúng in thêm một dấu chân.",
      got: "Đúng rồi, thêm một dấu chân!",
      stops: [
        { time: "Cổng công viên", vi: "Một chú cún chạy đến. Tinh Tinh muốn biết chú cún là của ai. Hỏi thế nào?", a: "这是谁的狗？", o: ["这是什么狗？", "这是狗谁的？"] },
        { time: "Chú cún", vi: "Chú cún là của Nguyệt Nguyệt. Nguyệt Nguyệt đáp thế nào?", a: "这是我的狗。", o: ["这是你的狗。", "那是明明的猫。"] },
        { time: "Bãi cỏ", vi: "Chú mèo nằm ở xa, là mèo của Minh Minh. Nói thế nào?", a: "那是明明的猫。", o: ["这是明明的猫。", "那是猫的明明。"] },
        { time: "Bờ suối", vi: "Dưới chân có rất nhiều cá nhỏ. Gọi Tinh Tinh nhìn thế nào?", a: "你看，这儿有很多小鱼。", o: ["你看，那儿有很多小鸟。", "你看，这儿有小鱼很多。"] },
        { time: "Hàng cây", vi: "Trên cây ở xa có rất nhiều chim. Tinh Tinh nói thế nào?", a: "你看，那儿有很多小鸟。", o: ["你看，这儿有很多小鸟。", "看你，那儿有很多小鸟。"] },
        { time: "Lều văn hóa", vi: "Cô giáo hỏi: 你属什么？ Nguyệt Nguyệt tuổi con chó.", a: "我属狗。", o: ["我是狗。", "属我狗。"] },
      ],
      all: "Sáu dấu chân, đi hết công viên rồi! Chú cún vẫy đuôi chào bạn.",
      some: "Được {n} dấu chân. Đi lại một vòng để in đủ sáu dấu chân nhé.",
    },

    cando: [
      ["Hỏi một con vật là của ai.", "这是谁的狗？"],
      ["Nói con vật là của ai.", "那是明明的猫。"],
      ["Chỉ gần, chỉ xa với 这 và 那.", "这是狗，那是猫。"],
      ["Gọi bạn cùng nhìn và nói chỗ đó có gì.", "你看，这儿有很多小鱼。"],
      ["Hát bài 动物歌 và nói mình tuổi con gì.", "我属狗。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Tinh Tinh muốn biết chú cún là của ai. Tinh Tinh hỏi gì?", a: "这是谁的狗？", o: ["这是什么？", "这是我的狗。"] },
      { id: "q2", l: 1, mode: "listen", say: "那是明明的猫。", q: "Nghe và chọn nghĩa đúng.", a: "Kia là mèo của Minh Minh.", o: ["Đây là chó của Minh Minh.", "Kia là mèo của ai?"] },
      { id: "q3", l: 1, mode: "order", q: "Đây là chó của ai?", a: ["这", "是", "谁的", "狗？"] },
      { id: "q4", l: 1, mode: "mc", q: "Chú mèo nằm ở rất xa. Dùng chữ nào?", a: "那", o: ["这", "谁"], why: "Ở xa dùng 那, ở gần dùng 这." },
      { id: "q5", l: 1, mode: "tone", say: "小狗", q: "Nghe và chọn pinyin đúng.", a: "xiǎogǒu", o: ["xiāogǒu", "xiǎogòu"] },
      { id: "q6", l: 1, mode: "mc", q: "“Mèo của Minh Minh” nói thế nào?", a: "明明的猫", o: ["猫的明明", "明明猫的"], why: "Người chủ trước, con vật sau." },

      { id: "q7", l: 2, mode: "mc", q: "Chữ nào là “con chim”?", a: "鸟", o: ["鱼", "猫"] },
      { id: "q8", l: 2, mode: "listen", say: "这儿有很多小鱼。", q: "Nghe và chọn câu đúng.", a: "这儿有很多小鱼。", o: ["那儿有很多小鸟。", "这儿有很多小鸟。"] },
      { id: "q9", l: 2, mode: "order", q: "Chỗ kia có rất nhiều chim nhỏ.", a: ["那儿", "有", "很多", "小鸟。"] },
      { id: "q10", l: 2, mode: "tone", say: "那儿", q: "Nghe và chọn pinyin đúng.", a: "nàr", o: ["nǎr", "nār"] },
      { id: "q11", l: 2, mode: "tf", q: "这儿 nghĩa là “chỗ kia, ở xa”.", a: "Sai", why: "这儿 là chỗ này, ở gần. Ở xa là 那儿." },

      { id: "q12", l: 3, mode: "mc", q: "Trong bài hát, con gì kêu 汪汪汪？", a: "小狗", o: ["小猫", "小羊"] },
      { id: "q13", l: 3, mode: "listen", say: "小羊小羊，咩咩咩。", q: "Nghe bài hát. Con vật nào?", a: "con cừu", o: ["con bò", "con mèo"] },
      { id: "q14", l: 3, mode: "mc", q: "Bạn chỉ một hình và hỏi: 这是什么？ Câu đáp nào hợp?", a: "这是鱼。", o: ["这是谁的鱼？", "我属鱼。"] },
      { id: "q15", l: 3, mode: "tf", q: "Chú mèo kêu 喵喵喵。", a: "Đúng", why: "喵 đọc miāo, giống tiếng mèo kêu." },
      { id: "q16", l: 3, mode: "tone", say: "牛", q: "Nghe và chọn pinyin đúng.", a: "niú", o: ["niū", "niù"] },

      { id: "q17", l: 4, mode: "mc", q: "Bạn sinh năm 2018. Bạn tuổi con gì?", a: "我属狗。", o: ["我属猫。", "我属鱼。"], why: "Năm 2018 là năm con chó (sách trang 31)." },
      { id: "q18", l: 4, mode: "tf", q: "Mười hai con giáp của Trung Quốc có con mèo.", a: "Sai", why: "Trung Quốc có con thỏ 兔. Ở Việt Nam, Mão là con mèo." },
      { id: "q19", l: 4, mode: "mc", q: "Muốn hỏi bạn tuổi con gì, nói thế nào?", a: "你属什么？", o: ["你是什么？", "你属谁？"] },
      { id: "q20", l: 4, mode: "listen", say: "我属猴。", q: "Nghe và chọn con giáp đúng.", a: "con khỉ", o: ["con hổ", "con chó"] },

      { id: "q21", l: 5, mode: "listen", say: "我的鱼在这儿。", q: "Nghe và chọn nghĩa đúng.", a: "Cá của tớ ở đây này.", o: ["Chỗ này có nhiều cá.", "Tớ rất thích chim nhỏ."] },
      { id: "q22", l: 5, mode: "mc", q: "Câu 那个小狗叫多多。 hợp với hình nào?", a: "Chú cún mặc áo len", o: ["Hai chú vẹt", "Bạn trai ôm bể cá"] },
      { id: "q23", l: 5, mode: "tf", q: "Con gà trống trong hình có 长耳朵 (tai dài).", a: "Sai", why: "Gà không có tai dài. Thỏ mới có 长耳朵." },
      { id: "q24", l: 5, mode: "order", q: "Kia là chó của tớ.", a: ["那", "是", "我的", "狗。"] },
    ],

    /* read aloud in the owner game, the zodiac finder, the guessing game and the book's test */
    extraSay: ["这是月月的狗。", "这是明明的猫。", "这是星星的鱼。", "这是老师的鸟。", "鼠", "牛", "虎", "兔", "龙", "蛇", "马", "羊", "猴", "鸡", "狗", "猪", "我属鼠。", "我属牛。", "我属虎。", "我属兔。", "我属龙。", "我属蛇。", "我属马。", "我属羊。", "我属猴。", "我属鸡。", "我属狗。", "我属猪。", "猫", "鱼", "鸟", "这是什么？", "鸟", "长耳朵", "这儿有很多小鸟。", "看那儿，在那儿。", "我的鱼在这儿。", "我很喜欢小鸟。", "小猫，你几岁？", "那个小狗叫多多。", "这是谁的猫？", "这是谁的鱼？", "这是谁的鸟？", "这是猫。", "这是鱼。", "这是鸟。", "这是牛。", "这是羊。", "你属什么？"],
  };
})();
