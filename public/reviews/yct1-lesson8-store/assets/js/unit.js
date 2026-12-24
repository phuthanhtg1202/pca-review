/* YCT 1 Lesson 8, 我去商店。 All content of the review page and the presentation. Source: YCT Standard Course 1, pages 34–38.
   The book's people have no names: here 月月 rings at the door of her neighbour 乐乐 (text 1), and 星星's family from Lesson 4 talks
   in front of their house (text 2). The mini story keeps the book's animals. The test's listening script is not in the book pages
   used here, so its four items are left out; the reading items become the "look and say" pictures.
   Chinese is written plainly: the kit adds pinyin from `lexicon`, so every character used below must be covered there. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  const WHO = [["我", "Tớ"], ["我们", "Chúng tớ"], ["妈妈", "Mẹ"], ["姐姐", "Chị gái"]];
  const PLACES = [["家", "nhà", "về nhà", "ở nhà", "warm-jia"], ["学校", "trường học", "đến trường", "ở trường", "w-xuexiao"], ["商店", "cửa hàng", "đi cửa hàng", "ở cửa hàng", "w-shangdian"], ["医院", "bệnh viện", "đến bệnh viện", "ở bệnh viện", "w-yiyuan"]];
  const line = (w, v, p) => `${w}${v === "去" ? (p === "家" ? "回家" : `去${p}`) : `在${p}`}。`;
  window.PCA_UNIT = {
    meta: {
      id: "yct1-lesson8-store", course: "YCT 1", lesson: "Bài 8",
      title: "我去商店。", titlePy: "Wǒ qù shāngdiàn.", titleVi: "Tôi đi cửa hàng.",
      hero: "去哪儿", heroPy: "qù nǎr", line: "Lên chiếc xe buýt đồ chơi: ai đang ở đâu, ai đi đâu?",
      about: "Hỏi ai đó có ở nhà không, nói mình ở đâu và đi đâu với 在, 去, 哪儿 và 回家, cảm ơn bằng 谢谢你们, nghe truyện 你们去哪儿？ và đọc bài vè 鼻子在这儿. Trang làm theo một thị trấn đồ chơi: chọn người, chọn nơi, chiếc xe buýt nhỏ chạy tới và trang nói câu. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#a3166b", navLabel: "Các trạm xe buýt", startLabel: "Lên xe buýt",
      home: "../../index.html",
    },
    design: {
      concept: "a toy town on a play mat: a little magenta bus drives along a dashed road between home, school, the store and the hospital, and every part of the lesson is a bus stop",
      navigation: "round bus-stop signs on short poles along a grey road with a dashed yellow centre line",
      signature: "the road: a grey strip with a dashed yellow line under every header and along the bottom of every picture, and toy-block buildings with rounded corners",
      fonts: ["Grandstander", "LXGW WenKai GB", "Andika"],
      palette: ["#a3166b", "#5e0b3d", "#fff1f7", "#ffc93c", "#3d4451", "#ffffff"],
      motifs: ["dashed road lines", "round bus-stop signs", "toy-block buildings", "bus wheels"],
    },
    hero: { image: img("hero"), focus: "50% 45%" },

    /* longest entry first wins: 哪儿 nǎr and 那儿 nàr keep their r, 谢谢 its light second syllable */
    lexicon: {
      /* earlier lessons */ "同学": "tóng xué", "好": "hǎo", "文": "Wén", "是": "shì", "一": "yī", "没": "méi", "课": "kè", "作": "zuò", "读": "dú", "月": "yuè", "同学们": "tóng xué men", "事": "shì", "游": "yóu", "词": "cí", "乐": "lè",
      "你姐姐": "nǐ jiě jie", "姐姐": "jiě jie", "妈妈": "mā ma", "爸爸": "bà ba", "哥哥": "gē ge", "爸爸妈妈": "bà ba mā ma",
      "学校": "xué xiào", "商店": "shāng diàn", "谢谢": "xiè xie", "你们": "nǐ men", "我们": "wǒ men", "哪儿": "nǎr", "这儿": "zhèr", "那儿": "nàr",
      "在家": "zài jiā", "回家": "huí jiā", "再见": "zài jiàn", "加油": "jiā yóu", "医院": "yī yuàn", "到了": "dào le", "医生": "yī shēng",
      "鼻子": "bí zi", "耳朵": "ěr duo", "眼睛": "yǎn jing", "头发": "tóu fa", "小手": "xiǎo shǒu", "小鸟": "xiǎo niǎo", "老师": "lǎo shī", "中国": "Zhōng guó",
      "熊猫": "xióng māo", "小猫": "xiǎo māo", "小狗": "xiǎo gǒu", "乌龟": "wū guī", "熊医生": "xióng yī shēng", "星星": "Xīng xing", "月月": "Yuè yue", "乐乐": "Lè le",
      "不在": "bú zài", "不去": "bú qù", "去吗": "qù ma", "复习": "fù xí", "游戏": "yóu xì", "作业": "zuò yè", "课文": "kè wén", "故事": "gù shi", "生词": "shēng cí", "读一读": "dú yi dú", "指一指": "zhǐ yi zhǐ",
      "我": "wǒ", "你": "nǐ", "他": "tā", "她": "tā", "们": "men", "去": "qù", "在": "zài", "家": "jiā", "吗": "ma", "不": "bù", "回": "huí", "和": "hé", "的": "de",
      "学": "xué", "校": "xiào", "商": "shāng", "店": "diàn", "谢": "xiè", "哪": "nǎ", "这": "zhè", "那": "nà", "儿": "ér", "手": "shǒu", "小": "xiǎo", "医": "yī", "院": "yuàn",
      "鼻": "bí", "子": "zi", "耳": "ěr", "朵": "duǒ", "眼": "yǎn", "睛": "jīng", "头": "tóu", "发": "fà", "鸟": "niǎo", "加": "jiā", "油": "yóu", "到": "dào", "了": "le",
      "再": "zài", "见": "jiàn", "姐": "jiě", "妈": "mā", "爸": "bà", "老": "lǎo", "师": "shī", "中": "zhōng", "国": "guó", "猫": "māo", "狗": "gǒu", "熊": "xióng", "生": "shēng",
    },

    cast: {
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: face("yueyue"), voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: face("xingxing"), voice: "zh-CN-YunxiaNeural" },
      lele: { zh: "乐乐", vi: "Lạc Lạc", image: img("face-lele"), voice: "zh-CN-YunxiaNeural" },
      mama: { zh: "妈妈", vi: "mẹ của Tinh Tinh", image: img("face-mama"), voice: "zh-CN-XiaoxiaoNeural" },
      baba: { zh: "爸爸", vi: "bố của Tinh Tinh", image: img("face-baba"), voice: "zh-CN-YunjianNeural" },
      panda: { zh: "熊猫", vi: "Gấu trúc", image: img("face-panda"), voice: "zh-CN-YunxiaNeural" },
      cat: { zh: "小猫", vi: "Mèo nhỏ", image: img("face-cat"), voice: "zh-CN-XiaoyiNeural" },
      dog: { zh: "小狗", vi: "Chó nhỏ", image: img("face-dog"), voice: "zh-CN-YunxiNeural" },
      turtle: { zh: "乌龟", vi: "Rùa", image: img("face-turtle"), voice: "zh-CN-XiaoxiaoNeural" },
      bear: { zh: "熊医生", vi: "bác sĩ Gấu", image: img("face-bear"), voice: "zh-CN-YunjianNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "在家吗", tone: "nǐ jiě jie zài jiā ma", title: "Chị gái bạn có ở nhà không?", say: "你姐姐在家吗？", map: "不在",
        place: "Nguyệt Nguyệt bấm chuông nhà bạn Lạc Lạc và hỏi chị gái của Lạc Lạc có ở nhà không.", image: img("scene-1"), book: "Sách trang 34 và 35",
        dialogue: [
          ["yueyue", "你姐姐在家吗？", "Chị gái cậu có ở nhà không?"],
          ["lele", "不在，她在学校。", "Không có ở nhà, chị ấy ở trường."],
          ["yueyue", "谢谢，再见！", "Cảm ơn cậu, tạm biệt!"],
          ["lele", "再见！", "Tạm biệt!"],
        ],
        words: [
          { zh: "在", py: "zài", pos: "động từ", vi: "ở, có mặt ở", en: "to be in, at", hv: "tại", image: img("w-zai"), ex: [["她在学校。", "Chị ấy ở trường."], ["我在家。", "Tớ ở nhà."]], note: "在 đứng trước nơi chốn, giống chữ “ở” trong tiếng Việt." },
          { zh: "学校", py: "xuéxiào", pos: "danh từ", vi: "trường học", en: "school", hv: "học hiệu", image: img("w-xuexiao"), ex: [["我去学校。", "Tớ đến trường."]] },
          { zh: "谢谢", py: "xièxie", pos: "động từ", vi: "cảm ơn", en: "to thank, thanks", hv: "tạ tạ", image: img("w-xiexie"), ex: [["谢谢你们。", "Cảm ơn các bạn."]], note: "Chữ thứ hai đọc nhẹ." },
        ],
        grammar: [
          { title: "在 + nơi chốn: ai ở đâu", formula: ["ai", "在", "nơi chốn"], image: img("w-zai"),
            vi: "Muốn nói ai đang ở đâu thì đặt 在 trước nơi chốn. Không ở đó thì nói 不在.",
            arrows: [
              { from: "她在学校。", to: "她在家。", why: "Đổi nơi chốn là có câu mới." },
              { from: "她是学校。", to: "她在学校。", why: "“Ở” là 在, không dùng 是.", fix: true },
              { from: "她学校在。", to: "她在学校。", why: "在 đứng trước nơi chốn.", fix: true },
            ],
            ex: [["我在家。", "Tớ ở nhà."], ["她不在学校。", "Chị ấy không ở trường."]],
            build: [["她", "chị ấy"], ["在", "ở"], ["学校。", "trường học"]], buildVi: "Chị ấy ở trường." },
          { title: "Hỏi có ở nhà không: 在家吗？", formula: ["ai", "在家", "吗？"], image: img("scene-1"),
            vi: "Thêm 吗 vào cuối câu là thành câu hỏi. Trả lời: có thì 在, không có thì 不在.",
            arrows: [
              { from: "你姐姐在家吗？", to: "不在，她在学校。", why: "Không có ở nhà: nói 不在, rồi nói chị ấy ở đâu." },
              { from: "没在。", to: "不在。", why: "Không ở đâu đó thì nói 不在.", fix: true },
              { from: "你姐姐在家吗？", to: "你妈妈在家吗？", why: "Đổi người để hỏi người khác." },
            ],
            ex: [["你妈妈在家吗？", "Mẹ cậu có ở nhà không?"]] },
        ],
        strokes: ["在", "学"],
      },
      {
        id: "2", time: "课文 2", zh: "去哪儿", tone: "nǐ men qù ma", title: "Mẹ đi cửa hàng, ai đi cùng?", say: "我去商店，你们去吗？", map: "我去",
        place: "Sáng cuối tuần trước nhà Tinh Tinh. Bố đang cắt cỏ, anh trai chơi bóng. Mẹ cầm túi chuẩn bị đi cửa hàng.", image: img("scene-2"), book: "Sách trang 34 đến 36",
        dialogue: [
          ["mama", "我去商店，你们去吗？", "Mẹ đi cửa hàng, các con có đi không?"],
          ["baba", "不去。我们在家。", "Không đi. Bố con mình ở nhà."],
          ["xingxing", "妈妈，我去。", "Mẹ ơi, con đi!"],
        ],
        words: [
          { zh: "去", py: "qù", pos: "động từ", vi: "đi, đi đến", en: "to go", hv: "khứ", image: img("w-qu"), ex: [["我去学校。", "Tớ đến trường."]] },
          { zh: "商店", py: "shāngdiàn", pos: "danh từ", vi: "cửa hàng", en: "store, shop", hv: "thương điếm", image: img("w-shangdian"), ex: [["妈妈去商店。", "Mẹ đi cửa hàng."]] },
          { zh: "你们", py: "nǐmen", pos: "đại từ", vi: "các bạn, các cậu", en: "you (plural)", image: img("w-nimen"), ex: [["你们去吗？", "Các cậu có đi không?"]], note: "你 là một bạn. 你们 là nhiều bạn." },
          { zh: "我们", py: "wǒmen", pos: "đại từ", vi: "chúng tớ, chúng ta", en: "we", image: img("w-women"), ex: [["我们在家。", "Chúng tớ ở nhà."]] },
          { zh: "哪儿", py: "nǎr", pos: "đại từ", vi: "đâu, ở đâu", en: "where", image: img("w-naar"), ex: [["你去哪儿？", "Bạn đi đâu?"]], note: "Hai chữ đọc liền thành một tiếng: nǎr." },
        ],
        grammar: [
          { title: "去 + nơi chốn: đi đâu", formula: ["ai", "去", "nơi chốn"], image: img("w-qu"),
            vi: "Hỏi đi đâu thì dùng 去哪儿. Trả lời: thay 哪儿 bằng nơi mình đi. Không đi thì nói 不去.",
            arrows: [
              { from: "你去哪儿？", to: "我去商店。", why: "Thay 哪儿 bằng nơi mình đi." },
              { from: "我商店去。", to: "我去商店。", why: "去 đứng trước nơi chốn.", fix: true },
              { from: "我去学校。", to: "我不去学校。", why: "Không đi: thêm 不 trước 去." },
            ],
            ex: [["你去学校吗？", "Bạn có đến trường không?"], ["我不去学校。", "Tớ không đến trường."]],
            build: [["我", "tớ"], ["去", "đi"], ["商店。", "cửa hàng"]], buildVi: "Tớ đi cửa hàng." },
          { title: "们: nhiều người", formula: ["我 / 你", "们"], image: img("w-women"),
            vi: "Thêm 们 sau 我 hoặc 你 là thành nhiều người. 们 đọc nhẹ.",
            arrows: [
              { from: "我", to: "我们", why: "Tớ thành chúng tớ." },
              { from: "你", to: "你们", why: "Bạn thành các bạn." },
              { from: "你们去吗？", to: "不去。我们在家。", why: "Hỏi nhiều người thì nhiều người cùng trả lời." },
            ],
            ex: [["我们在家。", "Chúng tớ ở nhà."]] },
        ],
        match: [
          ["你姐姐在家吗？", "Chị gái bạn có ở nhà không?", "她不在。", "Chị ấy không có ở nhà."],
          ["你去哪儿？", "Bạn đi đâu?", "我去商店。", "Tớ đi cửa hàng."],
          ["你去学校吗？", "Bạn có đến trường không?", "我不去学校。", "Tớ không đến trường."],
        ],
        strokes: ["去", "们"],
      },
      {
        id: "3", time: "故事", zh: "你们去哪儿", tone: "nǐ men qù nǎr", title: "Truyện: cuộc đua của bạn Rùa", say: "你们去哪儿？", map: "医院到了",
        place: "Các con vật chạy thi. Bạn Rùa bị ngã, Gấu trúc, Mèo nhỏ và Chó nhỏ khiêng bạn ấy đến bệnh viện của bác sĩ Gấu.", image: img("scene-3"), book: "Sách trang 37",
        dialogue: [
          ["cat", "加油！", "Cố lên!"],
          ["panda", "加油！", "Cố lên!"],
          ["panda", "医院到了。", "Đến bệnh viện rồi."],
          ["turtle", "谢谢你们。", "Cảm ơn các bạn."],
          ["bear", "你们去哪儿？", "Các cháu đi đâu đấy?"],
          ["cat", "我去学校。", "Cháu đến trường."],
          ["panda", "我去商店。", "Cháu đi cửa hàng."],
          ["dog", "我回家。", "Cháu về nhà."],
        ],
        wordsNote: "Từ trong truyện, để hiểu truyện. Không có trong bảng từ mới của sách.",
        words: [
          { zh: "加油", py: "jiāyóu", pos: "câu cổ vũ", vi: "cố lên!", en: "come on!", hv: "gia du", image: img("w-jiayou"), ex: [["加油！加油！", "Cố lên! Cố lên!"]], note: "Nói khi cổ vũ bạn chạy thi, thi đấu." },
          { zh: "医院", py: "yīyuàn", pos: "danh từ", vi: "bệnh viện", en: "hospital", hv: "y viện", image: img("w-yiyuan"), ex: [["医院到了。", "Đến bệnh viện rồi."]] },
          { zh: "回家", py: "huí jiā", pos: "động từ", vi: "về nhà", en: "to go home", hv: "hồi gia", image: img("w-huijia"), ex: [["我回家。", "Tớ về nhà."]], note: "Về nhà mình thì nói 回家, không nói 去家." },
        ],
        grammar: [
          { title: "回家: về nhà", formula: ["ai", "回", "家"], image: img("w-huijia"),
            vi: "Đi đến nơi khác thì dùng 去. Về nhà mình thì dùng 回家.",
            arrows: [
              { from: "我去家。", to: "我回家。", why: "Về nhà mình nói 回家.", fix: true },
              { from: "你们去哪儿？", to: "我回家。", why: "Trả lời: tớ về nhà." },
              { from: "我去学校。", to: "我去商店。", why: "Nơi khác thì vẫn dùng 去." },
            ],
            ex: [["我回家。", "Tớ về nhà."]],
            build: [["我", "tớ"], ["回", "về"], ["家。", "nhà"]], buildVi: "Tớ về nhà." },
          { title: "谢谢你们: cảm ơn nhiều bạn", formula: ["谢谢", "你 / 你们"], image: img("w-xiexie"),
            vi: "Cảm ơn một bạn: 谢谢你. Cảm ơn nhiều bạn: 谢谢你们.",
            arrows: [
              { from: "谢谢你。", to: "谢谢你们。", why: "Ba bạn giúp mình nên Rùa nói 你们." },
              { from: "你们谢谢。", to: "谢谢你们。", why: "谢谢 đứng trước người được cảm ơn.", fix: true },
            ],
            ex: [["谢谢你们。", "Cảm ơn các bạn."]] },
        ],
        strokes: ["回", "医"],
      },
      {
        id: "4", time: "读一读", zh: "鼻子在这儿", tone: "bí zi zài zhèr", title: "Đọc vè, chỉ vào mình và luyện tập", say: "鼻子在这儿。", map: "这儿和那儿",
        place: "Đọc bài vè 鼻子在这儿 và chỉ vào mũi, tai, mắt, tóc của mình, rồi nhìn hình nói câu, điền từ và hỏi đáp với bạn.", image: img("scene-4"), book: "Sách trang 36 và 38",
        wordsNote: "Từ trong bài vè, để đọc và chỉ. Không có trong bảng từ mới của sách.",
        words: [
          { zh: "鼻子", py: "bízi", pos: "danh từ", vi: "mũi", en: "nose", image: img("w-bizi"), ex: [["鼻子在这儿。", "Mũi ở đây này."]] },
          { zh: "耳朵", py: "ěrduo", pos: "danh từ", vi: "tai", en: "ear", image: img("w-erduo"), ex: [["耳朵在这儿。", "Tai ở đây này."]] },
          { zh: "眼睛", py: "yǎnjing", pos: "danh từ", vi: "mắt", en: "eye", image: img("w-yanjing"), ex: [["眼睛在这儿。", "Mắt ở đây này."]] },
          { zh: "头发", py: "tóufa", pos: "danh từ", vi: "tóc", en: "hair", image: img("w-toufa"), ex: [["头发在这儿。", "Tóc ở đây này."]] },
          { zh: "小手", py: "xiǎo shǒu", pos: "danh từ", vi: "bàn tay nhỏ", en: "little hand", image: img("w-shou"), ex: [["小手在那儿。", "Bàn tay nhỏ ở đằng kia."]] },
          { zh: "这儿", py: "zhèr", pos: "đại từ", vi: "ở đây, chỗ này", en: "here", image: img("w-zher"), ex: [["鼻子在这儿。", "Mũi ở đây này."]] },
          { zh: "那儿", py: "nàr", pos: "đại từ", vi: "ở đằng kia, chỗ kia", en: "there", image: img("w-naer"), ex: [["小鸟在那儿。", "Con chim nhỏ ở đằng kia."]], note: "那儿 nàr (thanh 4) là đằng kia. 哪儿 nǎr (thanh 3) là ở đâu." },
        ],
        grammar: [
          { title: "这儿 và 那儿: ở đây, ở đằng kia", formula: ["cái gì", "在", "这儿 / 那儿"], image: img("w-naer"),
            vi: "Chỉ chỗ gần mình thì nói 这儿, chỗ xa thì nói 那儿. Hỏi ở đâu thì dùng 哪儿.",
            arrows: [
              { from: "鼻子在这儿。", to: "小手在那儿。", why: "Gần thì 这儿, xa thì 那儿." },
              { from: "小鸟在哪儿？", to: "小鸟在那儿。", why: "Hỏi bằng 哪儿 nǎr, trả lời bằng 那儿 nàr." },
              { from: "鼻子这儿在。", to: "鼻子在这儿。", why: "在 đứng trước 这儿.", fix: true },
            ],
            ex: [["老师，中国在这儿。", "Thưa cô, Trung Quốc ở đây ạ."]],
            build: [["小鸟", "con chim nhỏ"], ["在", "ở"], ["那儿。", "đằng kia"]], buildVi: "Con chim nhỏ ở đằng kia." },
        ],
        chant: [
          { zh: "鼻子，鼻子，鼻子在这儿。", vi: "Mũi đây, mũi đây, mũi ở đây này.", image: img("chant-1") },
          { zh: "耳朵，耳朵，耳朵在这儿。", vi: "Tai đây, tai đây, tai ở đây này.", image: img("chant-2") },
          { zh: "眼睛，眼睛，眼睛在这儿。", vi: "Mắt đây, mắt đây, mắt ở đây này.", image: img("chant-3") },
          { zh: "头发，头发，头发在这儿。", vi: "Tóc đây, tóc đây, tóc ở đây này.", image: img("chant-4") },
          { zh: "小手，小手，小手在那儿。", vi: "Tay nhỏ, tay nhỏ, tay nhỏ ở đằng kia.", image: img("chant-5") },
        ],
        look: [
          { image: img("look-1"), zh: "小鸟在___。", a: "那儿", vi: "Con chim nhỏ ở đằng kia." },
          { image: img("look-2"), zh: "你去___？学校？", a: "哪儿", vi: "Bạn đi đâu? Đến trường à?" },
          { image: img("look-3"), zh: "她和爸爸妈妈去___。", a: "商店", vi: "Bạn ấy cùng bố mẹ đi cửa hàng." },
          { image: img("look-4"), zh: "老师，中国在___。", a: "这儿", vi: "Thưa cô, Trung Quốc ở đây ạ." },
        ],
        fill: [
          ["她___学校。", "在", "Chị ấy ở trường."],
          ["我___商店。", "去", "Tớ đi cửa hàng."],
          ["你去___？", "哪儿", "Bạn đi đâu?"],
          ["___去吗？", "你们", "Các cậu có đi không?"],
          ["我___家。", "回", "Tớ về nhà."],
        ],
        pairTitle: "Hai bạn một cặp: ai ở đâu, đi đâu?",
        pairNote: "Làm đoạn hội thoại giống bài khóa với 在 và 去 (sách trang 35). Đổi người và nơi chốn: 学校, 商店, 家, 医院.",
        pair: [["你姐姐在家吗？", "Chị gái bạn có ở nhà không?"], ["不在，她在学校。", "Không có, chị ấy ở trường."], ["你去哪儿？", "Bạn đi đâu?"], ["我去商店。", "Tớ đi cửa hàng."]],
        strokes: ["手", "儿"],
      },
    ],

    walk: {
      intro: "Lái chiếc xe buýt đồ chơi qua sáu trạm. Nói đúng câu thì xe chạy tới trạm tiếp theo.",
      got: "Đúng rồi, xe buýt chạy tiếp!",
      stops: [
        { time: "Trạm 1", vi: "Đứng trước cửa nhà bạn, hỏi chị gái bạn có ở nhà không.", a: "你姐姐在家吗？", o: ["你姐姐是家吗？", "你姐姐家在吗？"] },
        { time: "Trạm 2", vi: "Chị ấy không có ở nhà, chị ấy ở trường.", a: "不在，她在学校。", o: ["没在，她在学校。", "不在，她是学校。"] },
        { time: "Trạm 3", vi: "Hỏi bạn đi đâu.", a: "你去哪儿？", o: ["你哪儿去？", "你在哪儿去？"] },
        { time: "Trạm 4", vi: "Mình đi cửa hàng.", a: "我去商店。", o: ["我商店去。", "我在去商店。"] },
        { time: "Trạm 5", vi: "Mình về nhà.", a: "我回家。", o: ["我去家。", "我家回。"] },
        { time: "Trạm 6", vi: "Ba bạn vừa giúp mình. Cảm ơn các bạn.", a: "谢谢你们。", o: ["谢谢我们。", "你们谢谢。"] },
      ],
      all: "Xe buýt đã chạy qua cả sáu trạm. Giỏi quá!",
      some: "Xe đã qua {n} trạm. Đi lại một vòng để qua cả sáu trạm nhé.",
    },

    cando: [
      ["Hỏi ai đó có ở nhà không.", "你姐姐在家吗？"],
      ["Nói ai đang ở đâu.", "不在，她在学校。"],
      ["Hỏi và nói mình đi đâu.", "我去商店。"],
      ["Nói mình về nhà và cảm ơn các bạn.", "谢谢你们。"],
      ["Chỉ và nói 这儿, 那儿.", "鼻子在这儿。"],
    ],

    /* mode: mc (choose), listen (hear `say`, choose), tone (hear `say`, choose the pinyin), tf, order (tiles) */
    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Sách hỏi: 他姐姐在家吗？ Chị gái Lạc Lạc có ở nhà không?", a: "不在，她在学校。", o: ["在，她在家。", "不在，她在商店。"] },
      { id: "q2", l: 1, mode: "listen", say: "学校", q: "Nghe và chọn nghĩa đúng.", a: "trường học", o: ["cửa hàng", "nhà"] },
      { id: "q3", l: 1, mode: "tone", say: "谢谢", q: "Nghe và chọn pinyin đúng.", a: "xièxie", o: ["xiéxie", "xiēxie"] },
      { id: "q4", l: 1, mode: "mc", q: "“Chị ấy ở trường” nói thế nào?", a: "她在学校。", o: ["她是学校。", "她学校在。"], why: "Ở đâu thì dùng 在 trước nơi chốn." },
      { id: "q5", l: 1, mode: "listen", say: "谢谢，再见！", q: "Nghe và chọn nghĩa đúng.", a: "Cảm ơn, tạm biệt!", o: ["Chị ấy ở trường.", "Không có ở nhà."] },
      { id: "q6", l: 1, mode: "order", q: "Chị gái cậu có ở nhà không?", a: ["你", "姐姐", "在", "家", "吗？"] },

      { id: "q7", l: 2, mode: "mc", q: "Sách hỏi: 妈妈去哪儿？ Mẹ đi đâu?", a: "她去商店。", o: ["她去学校。", "她在家。"] },
      { id: "q8", l: 2, mode: "listen", say: "我们", q: "Nghe và chọn nghĩa đúng.", a: "chúng tớ", o: ["các bạn", "tớ"] },
      { id: "q9", l: 2, mode: "tone", say: "哪儿", q: "Nghe và chọn pinyin đúng.", a: "nǎr", o: ["nàr", "nár"] },
      { id: "q10", l: 2, mode: "mc", q: "Nối câu (sách trang 36). Bạn hỏi: 你去哪儿？ Câu nào trả lời đúng?", a: "我去商店。", o: ["她不在。", "我不去学校。"] },
      { id: "q11", l: 2, mode: "mc", q: "Nối câu (sách trang 36). Bạn hỏi: 你去学校吗？ Câu nào trả lời đúng?", a: "我不去学校。", o: ["她不在。", "我去哪儿？"] },
      { id: "q12", l: 2, mode: "order", q: "Chúng tớ ở nhà.", a: ["我们", "在", "家。"] },

      { id: "q13", l: 3, mode: "mc", q: "Trong truyện, các bạn khiêng Rùa đến đâu?", a: "医院", o: ["学校", "商店"] },
      { id: "q14", l: 3, mode: "mc", q: "Chó nhỏ nói 我回家。 Chó nhỏ đi đâu?", a: "về nhà", o: ["đến trường", "đi cửa hàng"] },
      { id: "q15", l: 3, mode: "mc", q: "“Tớ về nhà” nói thế nào?", a: "我回家。", o: ["我去家。", "我家回。"], why: "Về nhà mình nói 回家." },
      { id: "q16", l: 3, mode: "listen", say: "加油！", q: "Nghe và chọn nghĩa đúng.", a: "Cố lên!", o: ["Cảm ơn!", "Tạm biệt!"] },
      { id: "q17", l: 3, mode: "tf", q: "Gấu trúc nói 我去商店。 Vậy Gấu trúc đến trường.", a: "Sai", why: "我去商店: Gấu trúc đi cửa hàng." },
      { id: "q18", l: 3, mode: "order", q: "Các bạn đi đâu?", a: ["你们", "去", "哪儿？"] },

      { id: "q19", l: 4, mode: "listen", say: "眼睛", q: "Nghe và chọn nghĩa đúng.", a: "mắt", o: ["tai", "mũi"] },
      { id: "q20", l: 4, mode: "listen", say: "头发", q: "Nghe và chọn nghĩa đúng.", a: "tóc", o: ["tay", "mắt"] },
      { id: "q21", l: 4, mode: "mc", q: "Chỉ vào mũi mình và nói: 鼻子在___。", a: "这儿", o: ["那儿", "哪儿"], why: "Chỗ gần mình thì nói 这儿." },
      { id: "q22", l: 4, mode: "tone", say: "耳朵", q: "Nghe và chọn pinyin đúng.", a: "ěrduo", o: ["érduo", "èrduo"] },
      { id: "q23", l: 4, mode: "mc", q: "小鸟在那儿。 nghĩa là gì?", a: "Con chim nhỏ ở đằng kia.", o: ["Con chim nhỏ ở đâu?", "Con chim nhỏ ở đây."] },
      { id: "q24", l: 4, mode: "order", q: "Bạn ấy cùng bố mẹ đi cửa hàng.", a: ["她", "和", "爸爸妈妈", "去", "商店。"] },
    ],

    /* the landing: who goes where on the toy town's bus */
    who: WHO, places: PLACES, line,
    extraSay: [...WHO.flatMap(([w]) => PLACES.flatMap(([p]) => [line(w, "去", p), line(w, "在", p)])),
      "鼻子，鼻子，鼻子在这儿。", "耳朵，耳朵，耳朵在这儿。", "眼睛，眼睛，眼睛在这儿。", "头发，头发，头发在这儿。", "小手，小手，小手在那儿。",
      "他姐姐在家吗？", "妈妈去哪儿？", "她去商店。", "她不在。", "鼻子在这儿", "读一读，指一指"],
  };
})();
