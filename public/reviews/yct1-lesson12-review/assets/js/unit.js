/* YCT 1 Lesson 12, 复习. All content of the review page and the presentation. Source: YCT Standard Course 1, pages 54–55 (the review lesson).
   The book has three tasks: name fourteen pictures and sort them into places, food and drink, people and animals; ask and answer with
   号, 长, 在, 有, 岁, 喜欢 about six pictures; read a short passage about a little tortoise and find the picture that is not true.
   The book's sorting task is split here into two parts (people and places; food, drink and animals). The short talks around the
   picture cards, the passage's narrator (星星) and the questions are written for this page from the words of Lessons 1–11.
   Chinese is written plainly: the kit adds pinyin from `lexicon`, so every character used below must be covered there. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  /* the four treasure chests of the book's task 1, in the book's order */
  const CHESTS = [
    { k: "place", vi: "Nơi chốn", en: "places" },
    { k: "food", vi: "Đồ ăn, đồ uống", en: "food and drink" },
    { k: "people", vi: "Người", en: "people" },
    { k: "animal", vi: "Con vật", en: "animals" },
  ];
  window.PCA_UNIT = {
    meta: {
      id: "yct1-lesson12-review", course: "YCT 1", lesson: "Bài 12",
      title: "复习", titlePy: "Fùxí", titleVi: "Ôn tập",
      hero: "复习", heroPy: "fù xí", line: "Lên đảo kho báu của bạn rùa Tiểu Tiểu: gọi tên, xếp vào rương, hỏi đáp và đọc truyện.",
      about: "Ôn cả sách YCT 1: gọi tên người, nơi chốn, đồ ăn, đồ uống và con vật rồi xếp vào bốn nhóm, hỏi đáp với 号, 长, 在, 有, 岁, 喜欢, và đọc truyện chú rùa nhỏ 小小. Trang làm theo một hòn đảo kho báu: chạm một vỏ sò, rồi chạm đúng rương báu để cất vào. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#13806f", navLabel: "Các hòn đảo", startLabel: "Lên đảo",
      home: "../../index.html",
    },
    design: {
      concept: "a little treasure island in a turquoise sea: the tortoise 小小 guides the children from island to island, and four wooden treasure chests on the beach hold the book's four groups",
      navigation: "round sandy islands with a palm-leaf rim, floating on a wavy turquoise strip",
      signature: "the wave: a scalloped white-on-turquoise wave edge under every header, sand-coloured cards with a dotted treasure-map trail, and wooden chests with brass corners",
      fonts: ["Playpen Sans", "LXGW WenKai GB", "Andika"],
      palette: ["#13806f", "#0b4d43", "#fff7e6", "#ffd166", "#ff7a59", "#8a5a2b"],
      motifs: ["scalloped waves", "dotted map trails", "treasure chests", "shells", "a small green tortoise"],
    },
    hero: { image: img("hero"), focus: "50% 50%" },
    chests: CHESTS,

    /* longest entry first wins: 一个 yí gè, 小小 as a name, 喜欢 with its light second syllable */
    lexicon: {
      /* earlier lessons */ "大家": "dà jiā", "同学": "tóng xué", "再见": "zài jiàn", "好": "hǎo", "同": "tóng", "再": "zài", "见": "jiàn", "多": "duō", "作": "zuò", "这儿": "zhè r", "和": "hé", "小朋友": "xiǎo péng yǒu", "月": "yuè", "二十": "èr shí", "很多": "hěn duō", "同学们": "tóng xué men", "哥哥": "gē ge", "几口": "jǐ kǒu", "一号": "yī hào", "星期二": "xīng qī èr", "游": "yóu", "是谁": "shì shéi", "动": "dòng", "吃的": "chī de", "一岁": "yí suì", "小鸟": "xiǎo niǎo", "小小的": "xiǎo xiǎo de", "男孩": "nán hái", "女孩": "nǚ hái", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "星": "xīng", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "我的": "wǒ de", "艾玛": "Ài mǎ", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "青蛙": "qīng wā", "明明": "Míng ming", "动物": "dòng wù", "熊猫": "xióng māo", "熊医生": "xióng yī shēng", "乐乐": "Lè le",
      "今天": "jīn tiān", "几号": "jǐ hào", "二十一号": "èr shí yī hào", "二十一": "èr shí yī", "星期": "xīng qī",
      "苹果": "píng guǒ", "米饭": "mǐ fàn", "面条": "miàn tiáo", "牛奶": "niú nǎi", "爱吃": "ài chī", "吃什么": "chī shén me", "喝什么": "hē shén me",
      "睡觉": "shuì jiào", "爱睡觉": "ài shuì jiào", "小小": "Xiǎo xiǎo", "一个": "yí gè", "小乌龟": "xiǎo wū guī", "乌龟": "wū guī",
      "什么": "shén me", "喜欢": "xǐ huan", "几岁": "jǐ suì", "六岁": "liù suì", "七岁": "qī suì", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù",
      "他们": "tā men", "他们家": "tā men jiā", "哪儿": "nǎr", "个子": "gè zi", "眼睛": "yǎn jing", "鼻子": "bí zi", "小猫": "xiǎo māo", "小鱼": "xiǎo yú", "小狗": "xiǎo gǒu",
      "爸爸": "bà ba", "妈妈": "mā ma", "老师": "lǎo shī", "学校": "xué xiào", "我家": "wǒ jiā", "四口人": "sì kǒu rén", "几口人": "jǐ kǒu rén",
      "问一问": "wèn yi wèn", "读一读": "dú yi dú", "分一分": "fēn yi fēn", "复习": "fù xí", "游戏": "yóu xì", "作业": "zuò yè", "星星": "Xīng xing", "月月": "Yuè yue",
      "吃": "chī", "喝": "hē", "水": "shuǐ", "号": "hào", "长": "cháng", "岁": "suì", "也": "yě", "爱": "ài", "很": "hěn", "的": "de", "是": "shì", "这": "zhè", "那": "nà",
      "谁": "shéi", "在": "zài", "有": "yǒu", "叫": "jiào", "家": "jiā", "狗": "gǒu", "猫": "māo", "鱼": "yú", "鸟": "niǎo", "我": "wǒ", "你": "nǐ", "他": "tā", "她": "tā", "们": "men",
      "小": "xiǎo", "大": "dà", "高": "gāo", "个": "gè", "子": "zi", "六": "liù", "七": "qī", "四": "sì", "二": "èr", "十": "shí", "一": "yī", "问": "wèn", "分": "fēn", "读": "dú",
      "苹": "píng", "果": "guǒ", "米": "mǐ", "饭": "fàn", "面": "miàn", "条": "tiáo", "牛": "niú", "奶": "nǎi", "睡": "shuì", "觉": "jiào", "乌": "wū", "龟": "guī", "喜": "xǐ", "欢": "huan",
      "今": "jīn", "天": "tiān", "爸": "bà", "妈": "mā", "老": "lǎo", "师": "shī", "学": "xué", "校": "xiào", "象": "xiàng", "鼻": "bí", "眼": "yǎn", "睛": "jīng", "哪": "nǎ", "儿": "ér",
      "什": "shén", "么": "me", "吗": "ma", "口": "kǒu", "人": "rén", "几": "jǐ",
    },

    cast: {
      teacher: { zh: "老师", vi: "cô giáo", image: face("yct-teacher"), voice: "zh-CN-XiaoxiaoNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: face("yueyue"), voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: face("xingxing"), voice: "zh-CN-YunxiaNeural" },
    },

    lessons: [
      {
        id: "1", time: "分一分 1", zh: "这是谁", tone: "zhè shì shéi", title: "Gọi tên người và nơi chốn", say: "这是谁？", map: "人和家",
        place: "Trên bãi cát của hòn đảo, cô giáo giơ từng tấm thẻ hình. Tinh Tinh và Nguyệt Nguyệt gọi tên rồi cất thẻ vào rương báu.", image: img("scene-1"), book: "Sách trang 54, bài 1",
        dialogue: [
          ["teacher", "这是谁？", "Đây là ai?"],
          ["xingxing", "这是爸爸。", "Đây là bố."],
          ["teacher", "她是谁？", "Cô ấy là ai?"],
          ["yueyue", "她是妈妈。", "Cô ấy là mẹ."],
          ["teacher", "这是哪儿？", "Đây là đâu?"],
          ["xingxing", "这是学校。", "Đây là trường học."],
        ],
        wordsNote: "Năm hình trong sách thuộc hai rương: Người và Nơi chốn.",
        words: [
          { zh: "爸爸", py: "bàba", pos: "danh từ", vi: "bố", en: "dad", image: img("w-baba"), chest: 2, ex: [["这是我爸爸。", "Đây là bố tớ."]], note: "Chữ thứ hai đọc nhẹ." },
          { zh: "妈妈", py: "māma", pos: "danh từ", vi: "mẹ", en: "mum", image: img("w-mama"), chest: 2, ex: [["她是我妈妈。", "Cô ấy là mẹ tớ."]] },
          { zh: "老师", py: "lǎoshī", pos: "danh từ", vi: "thầy giáo, cô giáo", en: "teacher", hv: "lão sư", image: img("w-laoshi"), chest: 2, ex: [["她是老师。", "Cô ấy là cô giáo."]] },
          { zh: "家", py: "jiā", pos: "danh từ", vi: "nhà", en: "home", hv: "gia", image: img("w-jia"), chest: 0, ex: [["这是我家。", "Đây là nhà tớ."]], note: "Trong sách là một phòng ngủ: phòng của nhà mình." },
          { zh: "学校", py: "xuéxiào", pos: "danh từ", vi: "trường học", en: "school", hv: "học hiệu", image: img("w-xuexiao"), chest: 0, ex: [["这是学校。", "Đây là trường học."]], note: "Trong sách là một lớp học: lớp học ở trường." },
        ],
        grammar: [
          { title: "Hỏi người: 这是谁？她是谁？", formula: ["这 / 他 / 她", "是", "谁？"], image: img("w-mama"),
            vi: "Hỏi ai đây thì dùng 谁. Trả lời: thay 谁 bằng người trong hình.",
            arrows: [
              { from: "这是谁？", to: "这是爸爸。", why: "Thay 谁 bằng người trong hình." },
              { from: "她是谁？", to: "她是老师。", why: "Chỉ một cô thì hỏi bằng 她." },
              { from: "这谁是？", to: "这是谁？", why: "是 đứng giữa, 谁 đứng cuối.", fix: true },
            ],
            ex: [["他是谁？", "Chú ấy là ai?"], ["他是我爸爸。", "Chú ấy là bố tớ."]],
            build: [["她", "cô ấy"], ["是", "là"], ["我妈妈。", "mẹ tớ"]], buildVi: "Cô ấy là mẹ tớ." },
          { title: "Hỏi nơi chốn: 这是哪儿？", formula: ["这", "是", "哪儿？"], image: img("w-xuexiao"),
            vi: "Hỏi đây là đâu thì dùng 哪儿. Mình đang ở đó thì nói bằng 在 (Bài 8).",
            arrows: [
              { from: "这是哪儿？", to: "这是学校。", why: "Thay 哪儿 bằng tên nơi chốn." },
              { from: "这是学校。", to: "我在学校。", why: "Mình đang ở đó: dùng 在." },
              { from: "我是学校。", to: "我在学校。", why: "Ở đâu thì dùng 在, không dùng 是.", fix: true },
            ],
            ex: [["这是我家。", "Đây là nhà tớ."]] },
        ],
        sort: [0, 2],
        strokes: ["爸", "家"],
      },
      {
        id: "2", time: "分一分 2", zh: "这是什么", tone: "zhè shì shén me", title: "Gọi tên đồ ăn, đồ uống và con vật", say: "这是什么？", map: "吃的和动物",
        place: "Giờ ăn trưa trên bãi biển. Cô giáo hỏi tên từng món, còn mèo nhỏ cứ nhìn chằm chằm vào bể cá.", image: img("scene-2"), book: "Sách trang 54, bài 1",
        dialogue: [
          ["teacher", "这是什么？", "Đây là gì?"],
          ["yueyue", "这是苹果。", "Đây là quả táo."],
          ["teacher", "那是什么？", "Kia là gì?"],
          ["xingxing", "那是小猫。", "Kia là mèo nhỏ."],
          ["yueyue", "星星，你吃什么？", "Tinh Tinh, cậu ăn gì?"],
          ["xingxing", "我吃面条，喝牛奶。", "Tớ ăn mì, uống sữa."],
        ],
        wordsNote: "Chín hình trong sách thuộc hai rương: Đồ ăn, đồ uống và Con vật.",
        words: [
          { zh: "苹果", py: "píngguǒ", pos: "danh từ", vi: "quả táo", en: "apple", hv: "bình quả", image: img("w-pingguo"), chest: 1, ex: [["我吃苹果。", "Tớ ăn táo."]] },
          { zh: "米饭", py: "mǐfàn", pos: "danh từ", vi: "cơm", en: "rice", hv: "mễ phạn", image: img("w-mifan"), chest: 1, ex: [["我爱吃米饭。", "Tớ thích ăn cơm."]] },
          { zh: "面条", py: "miàntiáo", pos: "danh từ", vi: "mì sợi", en: "noodles", hv: "miến điều", image: img("w-miantiao"), chest: 1, ex: [["我吃面条。", "Tớ ăn mì."]] },
          { zh: "牛奶", py: "niúnǎi", pos: "danh từ", vi: "sữa", en: "milk", hv: "ngưu nãi", image: img("w-niunai"), chest: 1, ex: [["我喝牛奶。", "Tớ uống sữa."]] },
          { zh: "水", py: "shuǐ", pos: "danh từ", vi: "nước", en: "water", hv: "thủy", image: img("w-shui"), chest: 1, ex: [["我喝水。", "Tớ uống nước."]] },
          { zh: "狗", py: "gǒu", pos: "danh từ", vi: "con chó", en: "dog", hv: "cẩu", image: img("w-gou"), chest: 3, ex: [["这是我的狗。", "Đây là con chó của tớ."]] },
          { zh: "猫", py: "māo", pos: "danh từ", vi: "con mèo", en: "cat", hv: "miêu", image: img("w-mao"), chest: 3, ex: [["那是小猫。", "Kia là mèo nhỏ."]] },
          { zh: "鱼", py: "yú", pos: "danh từ", vi: "con cá", en: "fish", hv: "ngư", image: img("w-yu"), chest: 3, ex: [["这儿有很多小鱼。", "Ở đây có rất nhiều cá nhỏ."]] },
          { zh: "鸟", py: "niǎo", pos: "danh từ", vi: "con chim", en: "bird", hv: "điểu", image: img("w-niao"), chest: 3, ex: [["我很喜欢小鸟。", "Tớ rất thích chim nhỏ."]] },
        ],
        grammar: [
          { title: "Hỏi đồ vật, con vật: 这是什么？", formula: ["这 / 那", "是", "什么？"], image: img("w-pingguo"),
            vi: "Hỏi cái gì, con gì thì dùng 什么. Gần mình thì 这, xa mình thì 那.",
            arrows: [
              { from: "这是什么？", to: "这是苹果。", why: "Thay 什么 bằng tên món đồ." },
              { from: "那是什么？", to: "那是小猫。", why: "Ở xa thì hỏi và đáp bằng 那." },
              { from: "这什么是？", to: "这是什么？", why: "是 đứng giữa, 什么 đứng cuối.", fix: true },
            ],
            ex: [["那是什么？", "Kia là gì?"], ["那是鸟。", "Kia là con chim."]],
            build: [["这", "đây"], ["是", "là"], ["苹果。", "quả táo"]], buildVi: "Đây là quả táo." },
          { title: "吃 và 喝: ăn gì, uống gì", formula: ["ai", "吃 / 喝", "món gì"], image: img("w-niunai"),
            vi: "Đồ ăn đi với 吃, đồ uống đi với 喝 (Bài 11). Rất thích ăn thì nói 爱吃.",
            arrows: [
              { from: "你吃什么？", to: "我吃面条。", why: "Thay 什么 bằng món mình ăn." },
              { from: "我吃牛奶。", to: "我喝牛奶。", why: "Sữa là đồ uống nên dùng 喝.", fix: true },
              { from: "我吃米饭。", to: "我爱吃米饭。", why: "Thêm 爱 khi rất thích ăn món đó." },
            ],
            ex: [["你喝什么？", "Cậu uống gì?"], ["我喝水。", "Tớ uống nước."]],
            build: [["我", "tớ"], ["喝", "uống"], ["牛奶。", "sữa"]], buildVi: "Tớ uống sữa." },
        ],
        sort: [1, 3],
        strokes: ["吃", "水"],
      },
      {
        id: "3", time: "问一问", zh: "她几岁", tone: "tā jǐ suì", title: "Hỏi đáp với sáu từ cho sẵn", say: "她几岁？", map: "号 长 在 有 岁 喜欢",
        place: "Sáu tấm thẻ hình nằm trên sáu hòn đảo nhỏ. Dưới mỗi thẻ có một từ: một bạn hỏi bằng từ đó, bạn kia nhìn hình trả lời.", image: img("scene-3"), book: "Sách trang 55, bài 2",
        wordsNote: "Sáu từ dưới sáu hình trong sách. Chạm một từ để xem câu hỏi và câu trả lời.",
        words: [
          { zh: "号", py: "hào", pos: "danh từ", vi: "ngày (trong tháng)", en: "date", hv: "hiệu", image: img("ask-hao"), ex: [["今天几号？", "Hôm nay ngày mấy?"], ["今天二十一号。", "Hôm nay ngày 21."]], note: "Hỏi ngày dùng 几号 (Bài 9). Đừng nhầm với 岁 là tuổi." },
          { zh: "长", py: "cháng", pos: "tính từ", vi: "dài", en: "long", hv: "trường", image: img("ask-chang"), ex: [["大象的鼻子长吗？", "Vòi voi có dài không?"], ["大象的鼻子很长。", "Vòi voi rất dài."]] },
          { zh: "在", py: "zài", pos: "động từ", vi: "ở", en: "to be at", hv: "tại", image: img("ask-zai"), ex: [["他们在哪儿？", "Các bạn ấy ở đâu?"], ["他们在学校。", "Các bạn ấy ở trường."]] },
          { zh: "有", py: "yǒu", pos: "động từ", vi: "có", en: "to have", hv: "hữu", image: img("ask-you"), ex: [["他们家有几口人？", "Nhà các bạn ấy có mấy người?"], ["他们家有四口人。", "Nhà các bạn ấy có bốn người."]] },
          { zh: "岁", py: "suì", pos: "danh từ", vi: "tuổi", en: "years old", hv: "tuế", image: img("ask-sui"), ex: [["她几岁？", "Bạn ấy mấy tuổi?"], ["她六岁。", "Bạn ấy sáu tuổi."]], note: "Nói tuổi không cần 是: 她六岁。" },
          { zh: "喜欢", py: "xǐhuan", pos: "động từ", vi: "thích", en: "to like", hv: "hỉ hoan", image: img("ask-xihuan"), ex: [["小猫喜欢什么？", "Mèo nhỏ thích gì?"], ["小猫喜欢小鱼。", "Mèo nhỏ thích cá nhỏ."]], note: "Chữ thứ hai đọc nhẹ." },
        ],
        grammar: [
          { title: "Hỏi bằng 几, 哪儿, 什么: trả lời đúng chỗ đó", formula: ["几 / 哪儿 / 什么", "con số / nơi chốn / món đồ"], join: "→", image: img("ask-sui"),
            vi: "Câu hỏi có 几, 哪儿 hay 什么 thì trả lời ngay chỗ của từ hỏi, phần còn lại giữ nguyên. Câu đã có từ hỏi thì không thêm 吗.",
            arrows: [
              { from: "她几岁？", to: "她六岁。", why: "几 thành con số." },
              { from: "他们在哪儿？", to: "他们在学校。", why: "哪儿 thành nơi chốn." },
              { from: "小猫喜欢什么吗？", to: "小猫喜欢什么？", why: "Đã có 什么 thì không thêm 吗.", fix: true },
            ],
            ex: [["今天几号？", "Hôm nay ngày mấy?"], ["今天二十一号。", "Hôm nay ngày 21."]],
            build: [["小猫", "mèo nhỏ"], ["喜欢", "thích"], ["小鱼。", "cá nhỏ"]], buildVi: "Mèo nhỏ thích cá nhỏ." },
          { title: "很 trước tính từ: 很长, 很小", formula: ["ai / cái gì", "很", "长 / 小 / 高"], image: img("ask-chang"),
            vi: "Tả người, con vật thì đặt 很 trước tính từ. Không dùng 是 trước tính từ.",
            arrows: [
              { from: "大象的鼻子长。", to: "大象的鼻子很长。", why: "Nói tự nhiên thì thêm 很." },
              { from: "大象的鼻子是长。", to: "大象的鼻子很长。", why: "Trước tính từ không dùng 是.", fix: true },
              { from: "大象的鼻子很长。", to: "大象的鼻子长吗？", why: "Hỏi: bỏ 很, thêm 吗." },
            ],
            ex: [["长颈鹿的个子很高。", "Hươu cao cổ rất cao."]] },
        ],
        pairTitle: "Hai bạn một cặp: hỏi bằng từ cho sẵn",
        pairNote: "Sách trang 55, bài 2. Một bạn chỉ vào một hình và hỏi bằng từ dưới hình, bạn kia nhìn hình trả lời. Rồi đổi vai và hỏi về chính các bạn.",
        pair: [["你几岁？", "Cậu mấy tuổi?"], ["我七岁。", "Tớ bảy tuổi."], ["你喜欢什么？", "Cậu thích gì?"], ["我喜欢小狗。", "Tớ thích chó con."]],
        strokes: ["岁", "号"],
      },
      {
        id: "4", time: "读一读", zh: "小乌龟", tone: "xiǎo wū guī", title: "Đọc truyện chú rùa nhỏ Tiểu Tiểu", say: "我家有一个小乌龟，叫小小。", map: "我很喜欢小小",
        place: "Tinh Tinh kể về chú rùa nhỏ ở nhà mình. Đọc bài, rồi tìm hình không đúng với bài đọc.", image: img("scene-4"), book: "Sách trang 55, bài 3",
        letter: "Tinh Tinh kể về bạn rùa của mình. Chạm từng câu để nghe.",
        dialogue: [
          ["xingxing", "我家有一个小乌龟，叫小小。", "Nhà tớ có một chú rùa nhỏ, tên là Tiểu Tiểu."],
          ["xingxing", "小小的个子很小，眼睛很小，爱睡觉。", "Tiểu Tiểu bé xíu, mắt cũng bé xíu, rất thích ngủ."],
          ["xingxing", "我也爱睡觉。", "Tớ cũng thích ngủ."],
          ["xingxing", "我很喜欢小小，小小也很喜欢我。", "Tớ rất thích Tiểu Tiểu, Tiểu Tiểu cũng rất thích tớ."],
        ],
        wordsNote: "乌龟 và 睡觉 là hai từ sách cho thêm cho bài đọc. Các từ khác đã học ở Bài 4 và Bài 6.",
        words: [
          { zh: "乌龟", py: "wūguī", pos: "danh từ", vi: "con rùa", en: "tortoise", hv: "ô quy", image: img("w-wugui"), ex: [["我家有一个小乌龟。", "Nhà tớ có một chú rùa nhỏ."]] },
          { zh: "睡觉", py: "shuìjiào", pos: "động từ", vi: "ngủ", en: "to sleep", hv: "thụy giác", image: img("w-shuijiao"), ex: [["小小爱睡觉。", "Tiểu Tiểu thích ngủ."]] },
          { zh: "个子", py: "gèzi", pos: "danh từ", vi: "vóc người, dáng người", en: "height, build", image: img("w-gezi"), ex: [["小小的个子很小。", "Tiểu Tiểu bé xíu."]], note: "个子很小 là người bé nhỏ, 个子很高 là người cao (Bài 6)." },
          { zh: "眼睛", py: "yǎnjing", pos: "danh từ", vi: "mắt", en: "eye", image: img("w-yanjing"), ex: [["小小的眼睛很小。", "Mắt Tiểu Tiểu rất nhỏ."]] },
          { zh: "爱", py: "ài", pos: "động từ", vi: "yêu, rất thích", en: "to love", hv: "ái", image: img("w-ai"), ex: [["我爱睡觉。", "Tớ rất thích ngủ."]] },
          { zh: "也", py: "yě", pos: "phó từ", vi: "cũng", en: "also", hv: "dã", image: img("w-ye"), ex: [["我也爱睡觉。", "Tớ cũng thích ngủ."]], note: "也 luôn đứng trước động từ." },
        ],
        grammar: [
          { title: "也: cũng", formula: ["ai", "也", "爱 / 喜欢 / 有…"], image: img("w-ye"),
            vi: "Mình giống người kia thì thêm 也 trước động từ.",
            arrows: [
              { from: "小小爱睡觉。", to: "我也爱睡觉。", why: "Tớ cũng thế: thêm 也." },
              { from: "我爱也睡觉。", to: "我也爱睡觉。", why: "也 đứng trước 爱.", fix: true },
              { from: "我很喜欢小小。", to: "小小也很喜欢我。", why: "Hai bạn thích nhau: bạn kia cũng thế." },
            ],
            ex: [["我也喜欢小鸟。", "Tớ cũng thích chim nhỏ."]],
            build: [["我", "tớ"], ["也", "cũng"], ["爱", "rất thích"], ["睡觉。", "ngủ"]], buildVi: "Tớ cũng thích ngủ." },
          { title: "的 nối người và cái của người đó", formula: ["小小", "的", "个子 / 眼睛"], image: img("w-gezi"),
            vi: "Muốn nói vóc người, đôi mắt của ai thì đặt 的 giữa người đó và bộ phận (Bài 6).",
            arrows: [
              { from: "小小的个子很小。", to: "小小的眼睛很小。", why: "Đổi bộ phận, giữ 的." },
              { from: "小小个子的很小。", to: "小小的个子很小。", why: "的 đứng ngay sau người.", fix: true },
            ],
            ex: [["大象的鼻子很长。", "Vòi voi rất dài."]] },
        ],
        /* the book's task 3: one picture is not true. My reading of the book's pictures: 1 is a big sea turtle with big eyes in the sea */
        notrue: { a: 0, pics: [
          { image: img("true-1"), vi: "Một con rùa biển to, mắt to, đang bơi ngoài biển.", why: "Không đúng: Tiểu Tiểu ở nhà, bé xíu và mắt rất nhỏ." },
          { image: img("true-2"), vi: "Chú rùa bé xíu bên cạnh chiếc ghế đôn.", why: "Đúng: 小小的个子很小。" },
          { image: img("true-3"), vi: "Bạn nhỏ và chú rùa cùng ngủ.", why: "Đúng: 小小爱睡觉，我也爱睡觉。" },
          { image: img("true-4"), vi: "Bạn nhỏ nâng chú rùa trên tay, cả hai cùng cười.", why: "Đúng: 我很喜欢小小，小小也很喜欢我。" },
        ] },
        strokes: ["爱", "也"],
      },
    ],

    walk: {
      intro: "Chèo thuyền qua sáu hòn đảo cùng bạn rùa Tiểu Tiểu. Nói đúng câu thì thuyền tới đảo tiếp theo.",
      got: "Đúng rồi, thuyền tới đảo mới!",
      stops: [
        { time: "Đảo 1", vi: "Chỉ vào cô giáo trong hình và hỏi cô ấy là ai.", a: "她是谁？", o: ["她是哪儿？", "她是什么？"] },
        { time: "Đảo 2", vi: "Chỉ vào lớp học và nói đây là trường học.", a: "这是学校。", o: ["我是学校。", "这学校是。"] },
        { time: "Đảo 3", vi: "Mời bạn ăn trưa: hỏi bạn ăn gì.", a: "你吃什么？", o: ["你什么吃？", "你喝什么吃？"] },
        { time: "Đảo 4", vi: "Nhìn tờ lịch, nói hôm nay là ngày 21.", a: "今天二十一号。", o: ["今天二十一岁。", "今天号二十一。"] },
        { time: "Đảo 5", vi: "Khen vòi voi rất dài.", a: "大象的鼻子很长。", o: ["大象的鼻子是长。", "大象很长的鼻子。"] },
        { time: "Đảo 6", vi: "Nói mình cũng thích ngủ, giống Tiểu Tiểu.", a: "我也爱睡觉。", o: ["我爱也睡觉。", "我也睡觉爱。"] },
      ],
      all: "Thuyền đã qua cả sáu hòn đảo. Kho báu là của bạn!",
      some: "Thuyền đã qua {n} đảo. Chèo lại một vòng để qua cả sáu đảo nhé.",
    },

    cando: [
      ["Gọi tên người, nơi chốn và xếp vào nhóm.", "这是老师。"],
      ["Gọi tên đồ ăn, đồ uống và con vật.", "这是苹果。"],
      ["Nói mình ăn gì, uống gì.", "我吃面条，喝牛奶。"],
      ["Hỏi đáp bằng 号, 长, 在, 有, 岁, 喜欢.", "她几岁？"],
      ["Đọc truyện chú rùa Tiểu Tiểu.", "我很喜欢小小。"],
    ],

    /* mode: mc (choose), listen (hear `say`, choose), tone (hear `say`, choose the pinyin), tf, order (tiles) */
    questions: [
      { id: "q1", l: 1, mode: "listen", say: "老师", q: "Nghe và chọn nghĩa đúng.", a: "thầy giáo, cô giáo", o: ["mẹ", "bố"] },
      { id: "q2", l: 1, mode: "mc", q: "Hình số 5 trong sách là một phòng ngủ (家). Cất vào rương nào?", a: "Nơi chốn", o: ["Người", "Con vật"] },
      { id: "q3", l: 1, mode: "tone", say: "学校", q: "Nghe và chọn pinyin đúng.", a: "xuéxiào", o: ["xuéxiāo", "xuěxiào"] },
      { id: "q4", l: 1, mode: "mc", q: "Chỉ vào cô giáo và hỏi “Cô ấy là ai?”", a: "她是谁？", o: ["她是哪儿？", "她谁是？"], why: "Hỏi người thì dùng 谁." },
      { id: "q5", l: 1, mode: "tf", q: "这是学校。 nghĩa là “Đây là nhà tớ.”", a: "Sai", why: "学校 là trường học. Nhà tớ là 我家." },
      { id: "q6", l: 1, mode: "order", q: "Đây là bố tớ.", a: ["这", "是", "我", "爸爸。"] },

      { id: "q7", l: 2, mode: "listen", say: "牛奶", q: "Nghe và chọn nghĩa đúng.", a: "sữa", o: ["nước", "cơm"] },
      { id: "q8", l: 2, mode: "mc", q: "Từ nào KHÔNG vào rương Đồ ăn, đồ uống?", a: "猫", o: ["苹果", "面条"], why: "猫 là con mèo: rương Con vật." },
      { id: "q9", l: 2, mode: "tone", say: "面条", q: "Nghe và chọn pinyin đúng.", a: "miàntiáo", o: ["miǎntiáo", "miàntiào"] },
      { id: "q10", l: 2, mode: "mc", q: "“Tớ uống sữa” nói thế nào?", a: "我喝牛奶。", o: ["我吃牛奶。", "我牛奶喝。"], why: "Đồ uống đi với 喝." },
      { id: "q11", l: 2, mode: "listen", say: "米饭", q: "Nghe và chọn nghĩa đúng.", a: "cơm", o: ["mì sợi", "quả táo"] },
      { id: "q12", l: 2, mode: "order", q: "Cậu ăn gì?", a: ["你", "吃", "什么？"] },

      { id: "q13", l: 3, mode: "mc", q: "Tờ lịch trong sách ghi ngày 21. Bạn hỏi 今天几号？ Câu nào trả lời đúng?", a: "今天二十一号。", o: ["今天二十一岁。", "今天星期二十一。"], why: "Ngày dùng 号, tuổi mới dùng 岁." },
      { id: "q14", l: 3, mode: "listen", say: "她几岁？", q: "Nghe và chọn nghĩa đúng.", a: "Bạn ấy mấy tuổi?", o: ["Bạn ấy ở đâu?", "Bạn ấy thích gì?"] },
      { id: "q15", l: 3, mode: "mc", q: "大象的鼻子___。 Vòi voi rất dài.", a: "很长", o: ["是长", "长很"], why: "很 đứng trước tính từ 长." },
      { id: "q16", l: 3, mode: "tone", say: "喜欢", q: "Nghe và chọn pinyin đúng.", a: "xǐhuan", o: ["xīhuan", "xíhuan"] },
      { id: "q17", l: 3, mode: "tf", q: "他们在学校。 nghĩa là “Các bạn ấy ở trường.”", a: "Đúng" },
      { id: "q18", l: 3, mode: "order", q: "Mèo nhỏ thích cá nhỏ.", a: ["小猫", "喜欢", "小鱼。"] },

      { id: "q19", l: 4, mode: "mc", q: "Tiểu Tiểu là con gì?", a: "乌龟", o: ["小猫", "小鸟"] },
      { id: "q20", l: 4, mode: "mc", q: "Bài đọc nói Tiểu Tiểu thế nào?", a: "个子很小，眼睛很小。", o: ["个子很高，眼睛很大。", "个子很小，眼睛很大。"] },
      { id: "q21", l: 4, mode: "mc", q: "Hình nào KHÔNG đúng với bài đọc?", a: "Hình 1: rùa biển to, mắt to, bơi ngoài biển", o: ["Hình 3: bạn nhỏ và chú rùa cùng ngủ", "Hình 4: bạn nhỏ nâng chú rùa trên tay"], why: "Tiểu Tiểu ở nhà, bé xíu và mắt rất nhỏ." },
      { id: "q22", l: 4, mode: "listen", say: "睡觉", q: "Nghe và chọn nghĩa đúng.", a: "ngủ", o: ["ăn", "uống"] },
      { id: "q23", l: 4, mode: "tf", q: "Bạn nhỏ trong truyện không thích ngủ.", a: "Sai", why: "我也爱睡觉: bạn ấy cũng rất thích ngủ." },
      { id: "q24", l: 4, mode: "order", q: "Tớ cũng thích ngủ.", a: ["我", "也", "爱", "睡觉。"] },
    ],

    extraSay: ["这是我家！"],
  };
})();
