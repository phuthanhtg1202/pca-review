/* YCT 1 Lesson 4, 我家有四口人。 All content of the review page and the presentation. Source: YCT Standard Course 1, pages 14–18 (test script and answers page 61–62).
   The book's children have no names; here 星星 and 月月 (the shared YCT cast) read the two short texts, and a little boy tells the mini story.
   Chinese is written plainly: the kit adds pinyin from `lexicon`, so every character used below must be covered there. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "yct1-lesson4-family", course: "YCT 1", lesson: "Bài 4",
      title: "我家有四口人。", titlePy: "Wǒ jiā yǒu sì kǒu rén.", titleVi: "Nhà tôi có bốn người.",
      hero: "我家", heroPy: "wǒ jiā", line: "Mở cửa ngôi nhà búp bê: nhà mình có mấy người, có những ai?",
      about: "Kể nhà có mấy người và đó là những ai, dùng 有 và 没有, đếm bằng 口 và 个, nghe truyện 我的家 và hát 我爱我的家. Trang làm theo ngôi nhà búp bê: đặt từng người vào nhà để trang tự nói câu của nhà mình. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#1f7a46", navLabel: "Các ô cửa sổ", startLabel: "Mở cửa ngôi nhà",
      home: "../../index.html",
    },
    design: {
      concept: "a dollhouse seen from the front with its wall opened: every room is a part of the lesson, and the child moves the family into the house",
      navigation: "the windows of the dollhouse, one window per part, under a red roof",
      signature: "the house outline: a roof triangle on every card, rooms lit up like windows at night",
      fonts: ["Mali", "LXGW WenKai GB", "Andika"],
      palette: ["#1f7a46", "#0f4a2a", "#fff4dc", "#e8553d", "#ffcf3f", "#ffffff"],
      motifs: ["roof triangles", "window panes", "a little red door", "paw prints for the dog and the cat"],
    },
    hero: { image: img("hero"), focus: "50% 40%" },

    /* longest entry first wins: 我爱好 keeps hǎo (not àihào), 一个 its yí, 一只 its yì */
    lexicon: {
      /* earlier lessons */ "同学": "tóng xué", "们": "men", "不": "bù", "妈": "mā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "同": "tóng", "再": "zài", "见": "jiàn", "不是": "bú shì", "文": "Wén", "七": "qī", "这": "zhè", "多": "duō", "课": "kè", "作": "zuò", "朋友": "péng you", "唱": "chàng", "歌": "gē", "友": "yǒu", "朋": "péng", "有没有": "yǒu méi yǒu", "月": "yuè", "同学们": "tóng xué men", "事": "shì", "游": "yóu", "教": "jiào", "爸": "bà", "词": "cí", "儿": "ér", "爱好": "ài hào",
      "我爱好": "wǒ ài hǎo", "好爸爸": "hǎo bà ba", "好妈妈": "hǎo mā ma", "好哥哥": "hǎo gē ge", "好姐姐": "hǎo jiě jie",
      "爸爸": "bà ba", "妈妈": "mā ma", "哥哥": "gē ge", "姐姐": "jiě jie", "妹妹": "mèi mei", "没有": "méi yǒu", "一个": "yí ge", "一只": "yì zhī",
      "小狗": "xiǎo gǒu", "小猫": "xiǎo māo", "豆豆": "Dòu dou", "多多": "Duō duō", "星星": "Xīng xing", "月月": "Yuè yue", "小朋友": "xiǎo péng you",
      "再见": "zài jiàn", "几口": "jǐ kǒu", "老师": "lǎo shī", "课文": "kè wén", "生词": "shēng cí", "故事": "gù shi", "儿歌": "ér gē", "练习": "liàn xí", "复习": "fù xí", "游戏": "yóu xì", "作业": "zuò yè", "我的家": "wǒ de jiā", "唱一唱": "chàng yi chàng",
      "家": "jiā", "几": "jǐ", "口": "kǒu", "人": "rén", "和": "hé", "有": "yǒu", "没": "méi", "个": "gè", "只": "zhī", "爱": "ài", "也": "yě", "叫": "jiào", "嘿": "hēi",
      "我": "wǒ", "你": "nǐ", "他": "tā", "她": "tā", "是": "shì", "谁": "shéi", "吗": "ma", "的": "de", "好": "hǎo", "小": "xiǎo", "狗": "gǒu", "猫": "māo",
      "一": "yī", "两": "liǎng", "三": "sān", "四": "sì", "五": "wǔ", "六": "liù",
    },

    cast: {
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: face("yueyue"), voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: face("xingxing"), voice: "zh-CN-YunxiaNeural" },
      kid: { zh: "小朋友", vi: "bạn nhỏ kể chuyện", image: img("face-kid"), voice: "zh-CN-YunxiaNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "几口人", tone: "nǐ jiā yǒu jǐ kǒu rén", title: "Nhà bạn có mấy người?", say: "你家有几口人？", map: "四口人",
        place: "Trên cầu thang nhà Tinh Tinh có treo một tấm ảnh gia đình. Nguyệt Nguyệt chỉ vào ảnh và hỏi.", image: img("scene-1"), book: "Sách trang 14 và 15",
        dialogue: [
          ["yueyue", "你家有几口人？", "Nhà cậu có mấy người?"],
          ["xingxing", "四口人，爸爸、妈妈、哥哥和我。", "Bốn người: bố, mẹ, anh trai và tớ."],
        ],
        words: [
          { zh: "家", py: "jiā", pos: "danh từ", vi: "nhà, gia đình", en: "family; home", hv: "gia", image: img("w-jia"), ex: [["我家有四口人。", "Nhà tớ có bốn người."]], note: "Chữ 家 có mái nhà ở trên, giống một ngôi nhà nhỏ." },
          { zh: "几", py: "jǐ", pos: "đại từ", vi: "mấy (hỏi số nhỏ, dưới 10)", en: "how many", hv: "kỷ", image: img("w-ji"), ex: [["你家有几口人？", "Nhà bạn có mấy người?"]] },
          { zh: "口", py: "kǒu", pos: "lượng từ", vi: "(mấy) người trong nhà", en: "measure word for family members", hv: "khẩu", image: img("w-kou"), say: "四口人", ex: [["我家有三口人。", "Nhà tớ có ba người."]], note: "口 vốn là cái miệng. Nhà có mấy cái miệng ăn cơm là có mấy người." },
          { zh: "爸爸", py: "bàba", pos: "danh từ", vi: "bố, ba", en: "father", image: img("w-baba"), ex: [["这是我爸爸。", "Đây là bố tớ."]], note: "Chữ thứ hai đọc nhẹ." },
          { zh: "妈妈", py: "māma", pos: "danh từ", vi: "mẹ, má", en: "mother", image: img("w-mama"), ex: [["我爱妈妈。", "Tớ yêu mẹ."]] },
          { zh: "哥哥", py: "gēge", pos: "danh từ", vi: "anh trai", en: "big brother", image: img("w-gege"), ex: [["我有一个哥哥。", "Tớ có một anh trai."]] },
          { zh: "和", py: "hé", pos: "liên từ", vi: "và", en: "and", hv: "hòa", image: img("w-he"), ex: [["爸爸和妈妈", "bố và mẹ"]], note: "Nối hai người hay hai vật, không dùng để nối hai câu." },
        ],
        grammar: [
          { title: "Hỏi nhà có mấy người", formula: ["你家", "有", "几口人？"], image: img("scene-1"),
            vi: "Hỏi dùng 几. Trả lời thì thay 几 bằng con số. Người trong nhà đếm bằng 口.",
            arrows: [
              { from: "你家有几口人？", to: "我家有四口人。", why: "Đổi 你 thành 我, đổi 几 thành con số." },
              { from: "我家有四人。", to: "我家有四口人。", why: "Giữa con số và 人 phải có 口.", fix: true },
              { from: "我家有四口人。", to: "四口人。", why: "Trả lời ngắn cũng được, như trong bài khóa." },
            ],
            ex: [["我家有三口人。", "Nhà tớ có ba người."], ["我家有五口人。", "Nhà tớ có năm người."]],
            build: [["我家", "nhà tớ"], ["有", "có"], ["四", "bốn"], ["口", "(người)"], ["人。", "người"]], buildVi: "Nhà tớ có bốn người." },
          { title: "Kể từng người: dấu 、 và chữ 和", formula: ["người", "、", "người", "和", "我"], image: img("w-he"),
            vi: "Kể nhiều người thì ngăn bằng dấu phẩy nhỏ 、. Chữ 和 chỉ đứng trước người cuối cùng.",
            arrows: [
              { from: "爸爸和妈妈和我", to: "爸爸、妈妈和我", why: "Chỉ dùng một chữ 和, ở trước người cuối.", fix: true },
              { from: "爸爸、妈妈和我", to: "爸爸、妈妈、哥哥和我", why: "Thêm người thì thêm một dấu 、." },
              { from: "爸爸、妈妈和我", to: "四口人，爸爸、妈妈、哥哥和我。", why: "Nói số người trước, rồi kể từng người." },
            ],
            ex: [["爸爸、妈妈、哥哥和我。", "Bố, mẹ, anh trai và tớ."]] },
        ],
        strokes: ["家", "口"],
      },
      {
        id: "2", time: "课文 2", zh: "有没有", tone: "nǐ yǒu jiě jie ma", title: "Bạn có chị gái không?", say: "你有姐姐吗？", map: "一个妹妹",
        place: "Đi dã ngoại trên bãi cỏ, Tinh Tinh hỏi Nguyệt Nguyệt về chị em trong nhà.", image: img("scene-2"), book: "Sách trang 14 và 15",
        dialogue: [
          ["xingxing", "你有姐姐吗？", "Cậu có chị gái không?"],
          ["yueyue", "没有。我有一个妹妹。", "Không có. Tớ có một em gái."],
        ],
        words: [
          { zh: "有", py: "yǒu", pos: "động từ", vi: "có", en: "to have", hv: "hữu", image: img("w-you"), ex: [["我有哥哥。", "Tớ có anh trai."]] },
          { zh: "没有", py: "méiyǒu", pos: "động từ", vi: "không có", en: "don’t have", hv: "một hữu", image: img("w-meiyou"), ex: [["我没有哥哥。", "Tớ không có anh trai."]], note: "Không có thì nói 没有, không bao giờ nói 不有." },
          { zh: "姐姐", py: "jiějie", pos: "danh từ", vi: "chị gái", en: "big sister", image: img("w-jiejie"), ex: [["你有姐姐吗？", "Bạn có chị gái không?"]] },
          { zh: "妹妹", py: "mèimei", pos: "danh từ", vi: "em gái", en: "little sister", image: img("w-meimei"), ex: [["我有一个妹妹。", "Tớ có một em gái."]] },
          { zh: "个", py: "gè", pos: "lượng từ", vi: "cái, người (từ để đếm)", en: "measure word", hv: "cá", image: img("w-ge"), say: "一个", ex: [["一个姐姐", "một chị gái"]], note: "Đứng giữa con số và người hay đồ vật. Trong 一个 đọc là yí ge." },
        ],
        grammar: [
          { title: "有 là có, 没有 là không có", formula: ["我", "有 / 没有", "姐姐"], image: img("w-meiyou"),
            vi: "Muốn nói không có thì thêm 没 trước 有. Hỏi có hay không thì thêm 吗 ở cuối câu.",
            arrows: [
              { from: "我有姐姐。", to: "我没有姐姐。", why: "Không có: thêm 没 trước 有." },
              { from: "我不有姐姐。", to: "我没有姐姐。", why: "有 không đi với 不.", fix: true },
              { from: "你有姐姐吗？", to: "没有。", why: "Trả lời ngắn: 有 hoặc 没有." },
            ],
            ex: [["你有哥哥吗？", "Bạn có anh trai không?"], ["我没有妹妹。", "Tớ không có em gái."]],
            build: [["我", "tớ"], ["没有", "không có"], ["姐姐。", "chị gái"]], buildVi: "Tớ không có chị gái." },
          { title: "Đếm một người: 一个", formula: ["一", "个", "người, đồ vật"], sound: ["yī, gè", "yí ge"], soundLabel: ["từng chữ", "đọc liền"], image: img("w-ge"),
            vi: "Giữa con số và người phải có 个. 一 đứng trước 个 thì đọc lên giọng thành yí.",
            arrows: [
              { from: "一妹妹", to: "一个妹妹", why: "Thiếu từ để đếm 个.", fix: true },
              { from: "yī gè", to: "yí ge", why: "Đọc liền: 一 lên giọng, 个 đọc nhẹ.", fix: true },
              { from: "我有一个妹妹。", to: "我有一个姐姐。", why: "Đổi người là có câu mới." },
            ],
            ex: [["我有一个哥哥。", "Tớ có một anh trai."]],
            build: [["我", "tớ"], ["有", "có"], ["一个", "một"], ["妹妹。", "em gái"]], buildVi: "Tớ có một em gái." },
        ],
        strokes: ["有", "个"],
      },
      {
        id: "3", time: "故事", zh: "我的家", tone: "wǒ de jiā", title: "Truyện: Nhà của tớ", say: "我爱爸爸妈妈，爸爸妈妈也爱我。", map: "豆豆和多多",
        place: "Một bạn nhỏ kể về nhà mình: bố, mẹ, bạn ấy, và hai con vật cưng là chó Đậu Đậu và mèo Đa Đa.", image: img("scene-3"), book: "Sách trang 16",
        letter: "Đọc truyện. Chạm vào từng câu để nghe.",
        dialogue: [
          ["kid", "我家有三口人，爸爸、妈妈和我。", "Nhà tớ có ba người: bố, mẹ và tớ."],
          ["kid", "我爱爸爸妈妈，爸爸妈妈也爱我。", "Tớ yêu bố mẹ, bố mẹ cũng yêu tớ."],
          ["kid", "我有一只小狗和一只小猫。", "Tớ có một chú chó nhỏ và một chú mèo nhỏ."],
          ["kid", "小狗叫豆豆，小猫叫多多。", "Chó nhỏ tên là Đậu Đậu, mèo nhỏ tên là Đa Đa."],
          ["kid", "豆豆爱多多，多多也爱豆豆。", "Đậu Đậu yêu Đa Đa, Đa Đa cũng yêu Đậu Đậu."],
        ],
        wordsNote: "Từ trong truyện, để hiểu truyện. Không có trong bảng từ mới của sách.",
        words: [
          { zh: "爱", py: "ài", pos: "động từ", vi: "yêu, thương", en: "to love", hv: "ái", image: img("w-ai"), ex: [["我爱妈妈。", "Tớ yêu mẹ."]] },
          { zh: "也", py: "yě", pos: "phó từ", vi: "cũng", en: "also", hv: "dã", image: img("w-ye"), ex: [["妈妈也爱我。", "Mẹ cũng yêu tớ."]] },
          { zh: "小狗", py: "xiǎo gǒu", pos: "danh từ", vi: "chó con, chó nhỏ", en: "puppy", hv: "tiểu cẩu", image: img("w-xiaogou"), ex: [["小狗叫豆豆。", "Chó nhỏ tên là Đậu Đậu."]] },
          { zh: "小猫", py: "xiǎo māo", pos: "danh từ", vi: "mèo con, mèo nhỏ", en: "kitten", hv: "tiểu miêu", image: img("w-xiaomao"), ex: [["小猫叫多多。", "Mèo nhỏ tên là Đa Đa."]] },
          { zh: "只", py: "zhī", pos: "lượng từ", vi: "con (để đếm con vật)", en: "measure word for animals", hv: "chích", image: img("w-zhi"), say: "一只", ex: [["一只小狗", "một con chó nhỏ"]], note: "Người đếm bằng 个, con vật nhỏ đếm bằng 只." },
        ],
        grammar: [
          { title: "爱: yêu, thương", formula: ["ai", "爱", "ai"], image: img("scene-3"),
            vi: "Giống tiếng Việt: người yêu đứng trước, người được yêu đứng sau.",
            arrows: [
              { from: "我爱妈妈。", to: "我爱爸爸妈妈。", why: "Yêu cả bố lẫn mẹ." },
              { from: "我爱爸爸妈妈。", to: "爸爸妈妈爱我。", why: "Đổi chỗ hai bên là nghĩa ngược lại." },
              { from: "豆豆爱多多。", to: "多多爱豆豆。", why: "Chó yêu mèo, mèo yêu chó." },
            ],
            ex: [["我爱我的家。", "Tớ yêu nhà của tớ."]],
            build: [["我", "tớ"], ["爱", "yêu"], ["爸爸妈妈。", "bố mẹ"]], buildVi: "Tớ yêu bố mẹ." },
          { title: "也: cũng", formula: ["ai", "也", "爱 …"], image: img("w-ye"),
            vi: "也 đứng ngay trước động từ, giống “cũng” trong tiếng Việt.",
            arrows: [
              { from: "爸爸妈妈爱也我。", to: "爸爸妈妈也爱我。", why: "也 đứng trước 爱, không đứng sau.", fix: true },
              { from: "也多多爱豆豆。", to: "多多也爱豆豆。", why: "也 không đứng đầu câu.", fix: true },
              { from: "豆豆爱多多，", to: "豆豆爱多多，多多也爱豆豆。", why: "Câu sau dùng 也 cho câu trước." },
            ],
            ex: [["我爱爸爸妈妈，爸爸妈妈也爱我。", "Tớ yêu bố mẹ, bố mẹ cũng yêu tớ."]] },
        ],
        strokes: ["小", "也"],
      },
      {
        id: "4", time: "儿歌", zh: "我爱我的家", tone: "wǒ ài wǒ de jiā", title: "Hát và luyện tập", say: "我爱我的家。", map: "唱一唱",
        place: "Hát bài 我爱我的家, rồi nhìn hình chọn câu, điền từ và hỏi nhau về gia đình.", image: img("scene-4"), book: "Sách trang 16 đến 18",
        words: [], grammar: [],
        chant: [
          { zh: "爸爸，爸爸，好爸爸，我爱好爸爸。", vi: "Bố ơi, bố ơi, bố tốt, con yêu bố tốt.", image: img("chant-1") },
          { zh: "妈妈，妈妈，好妈妈，我爱好妈妈。", vi: "Mẹ ơi, mẹ ơi, mẹ tốt, con yêu mẹ tốt.", image: img("chant-2") },
          { zh: "哥哥，哥哥，好哥哥，我爱好哥哥。", vi: "Anh ơi, anh ơi, anh tốt, em yêu anh tốt.", image: img("chant-3") },
          { zh: "姐姐，姐姐，好姐姐，我爱好姐姐。", vi: "Chị ơi, chị ơi, chị tốt, em yêu chị tốt.", image: img("chant-4") },
          { zh: "我爱我的家，嘿，我爱我的家。", vi: "Tớ yêu nhà tớ, hây, tớ yêu nhà tớ.", image: img("chant-5") },
        ],
        look: [
          { image: img("look-1"), zh: "我家有___口人。", a: "四", vi: "Nhà tớ có bốn người." },
          { image: img("look-2"), zh: "我有一个___。", a: "姐姐", vi: "Tớ có một chị gái." },
          { image: img("look-3"), zh: "他是我___。", a: "哥哥", vi: "Cậu ấy là anh trai tớ." },
          { image: img("look-4"), zh: "妈妈，___。", a: "再见", vi: "Mẹ ơi, tạm biệt!" },
        ],
        fill: [
          ["你家有___口人？", "几", "Nhà bạn có mấy người?"],
          ["爸爸、妈妈___我。", "和", "Bố, mẹ và tớ."],
          ["我___姐姐。", "没有", "Tớ không có chị gái."],
          ["我有一___妹妹。", "个", "Tớ có một em gái."],
          ["爸爸妈妈___爱我。", "也", "Bố mẹ cũng yêu tớ."],
        ],
        pairTitle: "Hai bạn một cặp: hỏi về gia đình nhau",
        pairNote: "Vẽ cả nhà mình vào khung ảnh (sách trang 16), rồi cầm tranh hỏi đáp với bạn và giới thiệu với cả lớp.",
        pair: [["你家有几口人？", "Nhà bạn có mấy người?"], ["我家有三口人，爸爸、妈妈和我。", "Nhà tớ có ba người: bố, mẹ và tớ."], ["你有哥哥吗？", "Bạn có anh trai không?"], ["没有。我有一个妹妹。", "Không có. Tớ có một em gái."]],
        strokes: ["人", "四"],
      },
    ],

    walk: {
      intro: "Tinh Tinh đến chơi và hỏi về ngôi nhà búp bê. Mỗi câu trả lời đúng thắp sáng một ô cửa sổ.",
      got: "Đúng rồi, ô cửa sổ sáng đèn!",
      stops: [
        { time: "Cửa 1", vi: "Tinh Tinh hỏi: 你家有几口人？ Nhà mình có bốn người.", a: "我家有四口人。", o: ["我家有四人。", "我家是四口人。"] },
        { time: "Cửa 2", vi: "Kể ba người: bố, mẹ và mình.", a: "爸爸、妈妈和我。", o: ["爸爸和妈妈和我。", "和爸爸、妈妈我。"] },
        { time: "Cửa 3", vi: "Hỏi bạn có chị gái không.", a: "你有姐姐吗？", o: ["你是姐姐吗？", "你有姐姐？吗"] },
        { time: "Cửa 4", vi: "Mình không có anh trai.", a: "我没有哥哥。", o: ["我不有哥哥。", "我有没哥哥。"] },
        { time: "Cửa 5", vi: "Mình có một em gái.", a: "我有一个妹妹。", o: ["我有一妹妹。", "我有一只妹妹。"] },
        { time: "Cửa 6", vi: "Bố mẹ cũng yêu mình.", a: "爸爸妈妈也爱我。", o: ["爸爸妈妈爱也我。", "也爸爸妈妈爱我。"] },
      ],
      all: "Sáu ô cửa sổ đã sáng đèn. Ngôi nhà búp bê thật ấm áp!",
      some: "Đã sáng {n} ô cửa. Đi lại một vòng để sáng cả sáu ô nhé.",
    },

    cando: [
      ["Hỏi và nói nhà mình có mấy người.", "我家有四口人。"],
      ["Kể tên từng người trong nhà.", "爸爸、妈妈、哥哥和我。"],
      ["Hỏi bạn có anh chị em không.", "你有姐姐吗？"],
      ["Nói mình có và không có ai.", "没有。我有一个妹妹。"],
      ["Nói mình yêu gia đình.", "我爱我的家。"],
    ],

    /* mode: mc (choose), listen (hear `say`, choose), tone (hear `say`, choose the pinyin), tf, order (tiles) */
    questions: [
      { id: "q2", l: 1, mode: "mc", q: "Chọn câu đúng.", a: "我家有四口人。", o: ["我家有四人。", "我家四口有人。"], why: "Giữa con số và 人 phải có 口." },
      { id: "q3", l: 1, mode: "listen", say: "爸爸", q: "Nghe và chọn nghĩa đúng.", a: "bố", o: ["mẹ", "anh trai"] },
      { id: "q4", l: 1, mode: "listen", say: "爸爸和妈妈", q: "Nghe và chọn nghĩa đúng.", a: "bố và mẹ", o: ["bố và anh trai", "mẹ và chị gái"] },
      { id: "q5", l: 1, mode: "tone", say: "哥哥", q: "Nghe và chọn pinyin đúng.", a: "gēge", o: ["gège", "kēke"] },
      { id: "q6", l: 1, mode: "mc", q: "Sách hỏi: 他家有谁？ Nhà Tinh Tinh có những ai?", a: "爸爸、妈妈、哥哥和他。", o: ["爸爸、妈妈、姐姐和他。", "爸爸、妈妈和他。"] },
      { id: "q7", l: 1, mode: "order", q: "Bố, mẹ và tớ.", a: ["爸爸、", "妈妈", "和", "我。"] },

      { id: "q8", l: 2, mode: "mc", q: "“Tớ không có chị gái” nói thế nào?", a: "我没有姐姐。", o: ["我不有姐姐。", "我不是姐姐。"], why: "有 luôn đi với 没, không đi với 不." },
      { id: "q10", l: 2, mode: "listen", say: "她是我姐姐。", q: "Nghe và chọn nghĩa đúng.", a: "Cô ấy là chị gái tớ.", o: ["Cô ấy là em gái tớ.", "Cô ấy là mẹ tớ."] },
      { id: "q11", l: 2, mode: "listen", say: "一个人", q: "Nghe và chọn nghĩa đúng.", a: "một người", o: ["bốn người", "ba người"] },
      { id: "q12", l: 2, mode: "mc", q: "Sách hỏi: 她有姐姐吗？ Nguyệt Nguyệt có chị gái không?", a: "没有。她有一个妹妹。", o: ["有。她有一个姐姐。", "没有。她有一个哥哥。"] },
      { id: "q13", l: 2, mode: "tone", say: "姐姐", q: "Nghe và chọn pinyin đúng.", a: "jiějie", o: ["jiéjie", "jièjie"] },
      { id: "q14", l: 2, mode: "order", q: "Tớ có một em gái.", a: ["我", "有", "一个", "妹妹。"] },

      { id: "q15", l: 3, mode: "mc", q: "Nhà bạn nhỏ trong truyện có mấy người?", a: "三口人", o: ["四口人", "两口人"], why: "我家有三口人，爸爸、妈妈和我。" },
      { id: "q16", l: 3, mode: "mc", q: "Chó nhỏ trong truyện tên là gì?", a: "豆豆", o: ["多多", "星星"] },
      { id: "q17", l: 3, mode: "mc", q: "Chọn câu đúng.", a: "爸爸妈妈也爱我。", o: ["爸爸妈妈爱也我。", "也爸爸妈妈爱我。"], why: "也 đứng trước 爱." },
      { id: "q18", l: 3, mode: "mc", q: "“Một con chó nhỏ” nói thế nào?", a: "一只小狗", o: ["一个小狗", "一口小狗"], why: "Con vật nhỏ đếm bằng 只." },
      { id: "q19", l: 3, mode: "listen", say: "小猫叫多多。", q: "Nghe và chọn nghĩa đúng.", a: "Mèo nhỏ tên là Đa Đa.", o: ["Chó nhỏ tên là Đa Đa.", "Mèo nhỏ tên là Đậu Đậu."] },
      { id: "q20", l: 3, mode: "tf", q: "Đậu Đậu và Đa Đa yêu nhau.", a: "Đúng", why: "豆豆爱多多，多多也爱豆豆。" },

      { id: "q21", l: 4, mode: "mc", q: "Bài hát: 我爱我的家 nghĩa là gì?", a: "Tớ yêu nhà tớ.", o: ["Nhà tớ có bốn người.", "Tớ có một em gái."] },
      { id: "q22", l: 4, mode: "mc", q: "爸爸、妈妈___我。", a: "和", o: ["有", "也"] },
      { id: "q23", l: 4, mode: "listen", say: "妈妈，再见。", q: "Nghe. Bạn nhỏ đang làm gì?", a: "chào tạm biệt mẹ", o: ["chào bố", "giới thiệu chị gái"] },
      { id: "q24", l: 4, mode: "tone", say: "妈妈", q: "Nghe và chọn pinyin đúng.", a: "māma", o: ["mǎma", "màma"] },
      { id: "q25", l: 4, mode: "order", q: "Tớ yêu nhà tớ.", a: ["我", "爱", "我的", "家。"] },
      { id: "q26", l: 4, mode: "tf", q: "Muốn nói “không có” thì nói 不有.", a: "Sai", why: "Phải nói 没有." },
    ],

    /* the landing: move the family into the dollhouse */
    family: [["爸爸", "bố", "w-baba"], ["妈妈", "mẹ", "w-mama"], ["哥哥", "anh trai", "w-gege"], ["姐姐", "chị gái", "w-jiejie"], ["妹妹", "em gái", "w-meimei"]],
    pets: [["小狗", "chó nhỏ", "w-xiaogou"], ["小猫", "mèo nhỏ", "w-xiaomao"]],
    extraSay: ["和我", "我家有一口人。", "我家有两口人。", "我家有三口人。", "我家有五口人。", "我家有六口人。", "我有一只小狗。", "我有一只小猫。", "我有一只小狗和一只小猫。",
      "爸爸，爸爸，好爸爸，我爱好爸爸。", "妈妈，妈妈，好妈妈，我爱好妈妈。", "哥哥，哥哥，好哥哥，我爱好哥哥。", "姐姐，姐姐，好姐姐，我爱好姐姐。", "我爱我的家，嘿，我爱我的家。", "他家有谁？", "她有姐姐吗？", "我的家"],
  };
})();
