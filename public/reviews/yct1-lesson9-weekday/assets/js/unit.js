/* YCT 1 Lesson 9, 今天星期几？ All content of the review page and the presentation. Source: YCT Standard Course 1, pages 39–43 (test script and answers pages 61–62).
   From the book: key sentences, the 7 new words and the seven days, both "Let's read" texts, the calendar task, the chant 星期歌, the mini story 熊猫的一周 and the test.
   The book's children have no names; here 星星 and 月月 (the shared YCT cast) say the two texts, and the children's teacher reads the panda story.
   Dates are written in Chinese numerals (一月一号), so the kit can give them pinyin. Every character used below must be covered by `lexicon`. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  const READ = [img("test-r-a"), img("w-hao"), img("test-1c"), img("test-r-d")];
  window.PCA_UNIT = {
    meta: {
      id: "yct1-lesson9-weekday", course: "YCT 1", lesson: "Bài 9",
      title: "今天星期几？", titlePy: "Jīntiān xīngqī jǐ?", titleVi: "Hôm nay thứ mấy?",
      hero: "星期几", heroPy: "xīng qī jǐ", line: "Giúp gấu trúc nhảy qua bảy hòn đá: hôm nay thứ mấy, ngày mai thứ mấy, sinh nhật bạn là ngày nào?",
      about: "Hỏi và nói hôm nay, ngày mai là thứ mấy, sinh nhật là ngày mấy tháng mấy, nói mình thích thứ mấy, đọc truyện 熊猫的一周 và hát 星期歌. Trang làm theo bảy hòn đá qua sông của gấu trúc: chạm một hòn đá để chọn hôm nay, chọn ngày sinh nhật để trang tự nói câu. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#0d6e85", navLabel: "Các đốt tre", startLabel: "Qua sông với gấu trúc",
      home: "../../index.html",
    },
    design: {
      concept: "a panda crossing a river on seven stepping stones, one stone for each day of the week; the child chooses today and the panda hops onto that stone",
      navigation: "a bamboo stalk lying across the page: one node per part, the open node turns fresh green",
      signature: "round stepping stones with the day's number and a ripple around them",
      fonts: ["Fuzzy Bubbles", "LXGW WenKai GB", "Andika"],
      palette: ["#0d6e85", "#063a46", "#eaf7f2", "#7cbf4a", "#ffc93c", "#ffffff"],
      motifs: ["stepping stones", "ripples", "bamboo nodes", "birthday candles"],
    },
    hero: { image: img("hero"), focus: "50% 45%" },

    /* longest entry first wins: 一天 and 一周 keep their yì, 星期天 its tiān, 不去 its bú */
    lexicon: {
      /* earlier lessons */ "河": "hé", "同学": "tóng xué", "生": "shēng", "老": "lǎo", "师": "shī", "同": "tóng", "再": "zài", "文": "Wén", "课": "kè", "作": "zuò", "唱": "chàng", "友": "yǒu", "朋": "péng", "二十": "èr shí", "星期六": "xīng qī liù", "十五": "shí wǔ", "星期几": "xīng qī jǐ", "几号": "jǐ hào", "一月": "yī yuè", "一号": "yī hào", "星期一": "xīng qī yī", "星期二": "xīng qī èr", "事": "shì", "游": "yóu", "过": "guò", "试": "shì", "画画": "huà huà", "写汉字": "xiě hàn zì", "星期五": "xīng qī wǔ", "六月": "liù yuè", "几月几号": "jǐ yuè jǐ hào", "唱一唱": "chàng yi chàng", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "我的": "wǒ de",
      "生日": "shēng rì", "今天": "jīn tiān", "明天": "míng tiān", "昨天": "zuó tiān", "星期": "xīng qī", "星期天": "xīng qī tiān", "喜欢": "xǐ huan",
      "熊猫": "xióng māo", "一周": "yì zhōu", "一天": "yì tiān", "身体": "shēn tǐ", "画画儿": "huà huà r", "大餐": "dà cān", "汉字": "Hàn zì", "跳舞": "tiào wǔ",
      "学校": "xué xiào", "商店": "shāng diàn", "哪天": "nǎ tiān", "我们": "wǒ men", "不去": "bú qù", "明天见": "míng tiān jiàn", "再见": "zài jiàn", "朋友": "péng you",
      "同学们": "tóng xué men", "星星": "Xīng xing", "月月": "Yuè yue", "老师": "lǎo shī", "课文": "kè wén", "生词": "shēng cí", "故事": "gù shi", "儿歌": "ér gē", "复习": "fù xí", "游戏": "yóu xì", "作业": "zuò yè",
      "月": "yuè", "号": "hào", "日": "rì", "今": "jīn", "明": "míng", "昨": "zuó", "天": "tiān", "星": "xīng", "期": "qī", "喜": "xǐ", "欢": "huān", "周": "zhōu",
      "熊": "xióng", "猫": "māo", "查": "chá", "身": "shēn", "体": "tǐ", "学": "xué", "画": "huà", "儿": "ér", "吃": "chī", "大": "dà", "餐": "cān", "写": "xiě", "汉": "hàn", "字": "zì",
      "跳": "tiào", "舞": "wǔ", "看": "kàn", "睡": "shuì", "歌": "gē", "去": "qù", "校": "xiào", "商": "shāng", "店": "diàn", "哪": "nǎ", "见": "jiàn", "不": "bù",
      "几": "jǐ", "是": "shì", "的": "de", "我": "wǒ", "你": "nǐ", "他": "tā", "她": "tā", "有": "yǒu", "吗": "ma", "妈": "mā", "妈妈": "mā ma", "们": "men",
      "一": "yī", "二": "èr", "三": "sān", "四": "sì", "五": "wǔ", "六": "liù", "七": "qī", "八": "bā", "九": "jiǔ", "十": "shí",
    },

    cast: {
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: face("xingxing"), voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: face("yueyue"), voice: "zh-CN-XiaoyiNeural" },
      teacher: { zh: "老师", vi: "cô giáo kể chuyện", image: face("yct-teacher"), voice: "zh-CN-XiaoxiaoNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "生日", tone: "nǐ de shēng rì shì jǐ yuè jǐ hào", title: "Sinh nhật bạn là ngày nào?", say: "你的生日是几月几号？", map: "一月一号",
        place: "Hôm nay là sinh nhật Nguyệt Nguyệt. Bạn ấy đội vương miện, trước mặt là chiếc bánh kem thật to. Tinh Tinh hỏi:", image: img("scene-1"), book: "Sách trang 39 và 40",
        dialogue: [
          ["xingxing", "你的生日是几月几号？", "Sinh nhật cậu là ngày mấy tháng mấy?"],
          ["yueyue", "一月一号。", "Ngày 1 tháng 1."],
        ],
        words: [
          { zh: "生日", py: "shēngrì", pos: "danh từ", vi: "sinh nhật", en: "birthday", hv: "sinh nhật", image: img("w-shengri"), ex: [["我的生日是五月八号。", "Sinh nhật tớ là ngày 8 tháng 5."]], note: "Hán Việt cũng là “sinh nhật”, dễ nhớ lắm!" },
          { zh: "月", py: "yuè", pos: "danh từ", vi: "tháng", en: "month", hv: "nguyệt", image: img("w-yue"), say: "一月", ex: [["一月、二月、三月", "tháng 1, tháng 2, tháng 3"]], note: "月 vốn là mặt trăng. Trăng tròn rồi khuyết hết một lần là khoảng một tháng." },
          { zh: "号", py: "hào", pos: "danh từ", vi: "ngày (trong tháng)", en: "date", hv: "hiệu", image: img("w-hao"), say: "一号", ex: [["一月一号", "ngày 1 tháng 1"]] },
        ],
        grammar: [
          { title: "Hỏi ngày sinh nhật: 几月几号", formula: ["你的生日", "是", "几月几号？"], image: img("scene-1"),
            vi: "Hỏi tháng thì nói 几月, hỏi ngày thì nói 几号. Trả lời thì thay 几 bằng con số.",
            arrows: [
              { from: "你的生日是几月几号？", to: "我的生日是一月一号。", why: "Đổi 你 thành 我, đổi 几 thành con số." },
              { from: "我的生日是一月一号。", to: "一月一号。", why: "Trả lời ngắn cũng được, như trong bài khóa." },
              { from: "你的生日是几月几号？", to: "她的生日是几月几号？", why: "Hỏi về bạn khác thì dùng 她 hoặc 他." },
            ],
            ex: [["我的生日是五月八号。", "Sinh nhật tớ là ngày 8 tháng 5."]],
            build: [["我的", "của tớ"], ["生日", "sinh nhật"], ["是", "là"], ["一月", "tháng 1"], ["一号。", "ngày 1"]], buildVi: "Sinh nhật tớ là ngày 1 tháng 1." },
          { title: "Tháng trước, ngày sau", formula: ["số", "月", "số", "号"], image: img("w-hao"),
            vi: "Tiếng Việt nói ngày trước rồi mới đến tháng. Tiếng Trung thì ngược lại: tháng trước, ngày sau. Số 20 là 二十 (hai lần mười), số 31 là 三十一.",
            table: [["Tiếng Việt", "Tiếng Trung"], ["ngày 1 tháng 1", "一月一号"], ["ngày 8 tháng 5", "五月八号"], ["ngày 20 tháng 10", "十月二十号"], ["ngày 31 tháng 12", "十二月三十一号"]],
            arrows: [
              { from: "一号一月", to: "一月一号", why: "Tháng đứng trước, ngày đứng sau.", fix: true },
              { from: "八号五月", to: "五月八号", why: "Ngày 8 tháng 5: nói tháng 5 trước.", fix: true },
              { from: "一月一号", to: "十二月三十一号", why: "Ngày cuối năm: 十二 là 12, 三十一 là 31." },
            ],
            ex: [["十二月三十一号", "ngày 31 tháng 12"]] },
        ],
        strokes: ["月", "号"],
      },
      {
        id: "2", time: "课文 2", zh: "星期几", tone: "jīn tiān xīng qī jǐ", title: "Hôm nay thứ mấy?", say: "今天星期几？", map: "我喜欢星期六",
        place: "Ở phòng khách, Tinh Tinh quỳ bên bàn, lật tờ lịch để bàn. Nguyệt Nguyệt đứng bên cạnh.", image: img("scene-2"), book: "Sách trang 39 và 40",
        dialogue: [
          ["xingxing", "今天星期几？", "Hôm nay thứ mấy?"],
          ["yueyue", "今天星期五。", "Hôm nay thứ Sáu."],
          ["xingxing", "明天星期六，我喜欢星期六。", "Ngày mai thứ Bảy, tớ thích thứ Bảy."],
        ],
        words: [
          { zh: "今天", py: "jīntiān", pos: "danh từ", vi: "hôm nay", en: "today", hv: "kim thiên", image: img("w-jintian"), ex: [["今天星期几？", "Hôm nay thứ mấy?"]], note: "天 là trời, cũng là ngày. 今 là bây giờ." },
          { zh: "明天", py: "míngtiān", pos: "danh từ", vi: "ngày mai", en: "tomorrow", hv: "minh thiên", image: img("w-mingtian"), ex: [["明天星期六。", "Ngày mai thứ Bảy."]] },
          { zh: "星期", py: "xīngqī", pos: "danh từ", vi: "tuần; thứ (trong tuần)", en: "week", hv: "tinh kỳ", image: img("w-xingqi"), ex: [["今天星期五。", "Hôm nay thứ Sáu."]], note: "星期 cộng một con số là một ngày trong tuần." },
          { zh: "喜欢", py: "xǐhuan", pos: "động từ", vi: "thích", en: "to like", hv: "hỉ hoan", image: img("w-xihuan"), ex: [["我喜欢星期六。", "Tớ thích thứ Bảy."]], note: "Chữ thứ hai đọc nhẹ." },
        ],
        grammar: [
          { title: "Bảy ngày trong tuần", formula: ["星期", "一 … 六"], image: img("w-xingqi"),
            vi: "Thứ trong tuần là 星期 cộng một con số. Chú ý: 星期一 là thứ Hai, không phải thứ Một. Chủ nhật là 星期天.",
            table: [["Tiếng Việt", "Tiếng Trung"], ["thứ Hai", "星期一"], ["thứ Ba", "星期二"], ["thứ Tư", "星期三"], ["thứ Năm", "星期四"], ["thứ Sáu", "星期五"], ["thứ Bảy", "星期六"], ["Chủ nhật", "星期天"]],
            arrows: [], ex: [] },
          { title: "Hỏi thứ: 今天星期几？", formula: ["今天", "星期", "几？"], image: img("scene-2"),
            vi: "Hỏi thứ thì dùng 星期几. Trả lời thì thay 几 bằng con số. Câu này không cần chữ 是.",
            arrows: [
              { from: "今天星期几？", to: "今天星期五。", why: "Đổi 几 thành con số." },
              { from: "今天星期七。", to: "今天星期天。", why: "Chủ nhật là 星期天, không nói 星期七.", fix: true },
              { from: "今天星期五。", to: "明天星期六。", why: "今天 là hôm nay, 明天 là ngày mai: thêm một ngày." },
            ],
            ex: [["明天星期几？", "Ngày mai thứ mấy?"]],
            build: [["今天", "hôm nay"], ["星期", "thứ"], ["五。", "năm (thứ Sáu)"]], buildVi: "Hôm nay thứ Sáu." },
          { title: "喜欢: thích", formula: ["我", "喜欢", "星期六"], image: img("w-xihuan"),
            vi: "Người thích đứng trước, điều mình thích đứng sau, giống tiếng Việt.",
            arrows: [
              { from: "我星期六喜欢。", to: "我喜欢星期六。", why: "喜欢 đứng trước điều mình thích.", fix: true },
              { from: "我喜欢星期六。", to: "我喜欢星期天。", why: "Đổi ngày mình thích." },
              { from: "他喜欢星期几？", to: "他喜欢星期六。", why: "Hỏi bạn thích thứ mấy cũng dùng 几." },
            ],
            ex: [["我喜欢星期六。", "Tớ thích thứ Bảy."]],
            build: [["我", "tớ"], ["喜欢", "thích"], ["星期六。", "thứ Bảy"]], buildVi: "Tớ thích thứ Bảy." },
        ],
        strokes: ["今", "天"],
      },
      {
        id: "3", time: "故事", zh: "熊猫的一周", tone: "xióng māo de yì zhōu", title: "Truyện: Một tuần của gấu trúc", say: "今天星期天，熊猫睡一天！", map: "睡一天",
        place: "Cô giáo kể truyện về một chú gấu trúc. Mỗi ngày trong tuần, chú làm một việc khác nhau.", image: img("scene-3"), book: "Sách trang 42",
        letter: "Đọc truyện. Chạm vào từng ngày để nghe.",
        dialogue: [
          ["teacher", "今天星期一，熊猫查身体。", "Hôm nay thứ Hai, gấu trúc đi khám sức khỏe."],
          ["teacher", "今天星期二，熊猫学画画儿。", "Hôm nay thứ Ba, gấu trúc học vẽ tranh."],
          ["teacher", "今天星期三，熊猫吃大餐。", "Hôm nay thứ Tư, gấu trúc ăn một bữa thật to."],
          ["teacher", "今天星期四，熊猫写汉字。", "Hôm nay thứ Năm, gấu trúc viết chữ Hán."],
          ["teacher", "今天星期五，熊猫学跳舞。", "Hôm nay thứ Sáu, gấu trúc học nhảy múa."],
          ["teacher", "今天星期六，熊猫看朋友。", "Hôm nay thứ Bảy, gấu trúc đi thăm bạn."],
          ["teacher", "今天星期天，熊猫睡一天！", "Hôm nay Chủ nhật, gấu trúc ngủ cả ngày!"],
        ],
        /* one picture per day of the story, in the order of `dialogue` */
        panels: [img("story-1"), img("story-2"), img("story-3"), img("story-4"), img("story-5"), img("story-6"), img("story-7")],
        wordsNote: "Từ trong truyện, để hiểu truyện. Không có trong bảng từ mới của sách.",
        words: [
          { zh: "熊猫", py: "xióngmāo", pos: "danh từ", vi: "gấu trúc", en: "panda", hv: "hùng miêu", image: img("w-xiongmao"), ex: [["我喜欢熊猫。", "Tớ thích gấu trúc."]], note: "猫 là con mèo. Người Trung Quốc gọi gấu trúc là “con mèo gấu”." },
          { zh: "学", py: "xué", pos: "động từ", vi: "học", en: "to learn", hv: "học", image: img("story-5"), ex: [["熊猫学跳舞。", "Gấu trúc học nhảy múa."]] },
          { zh: "吃", py: "chī", pos: "động từ", vi: "ăn", en: "to eat", hv: "ngật", image: img("story-3"), ex: [["熊猫吃大餐。", "Gấu trúc ăn một bữa thật to."]] },
          { zh: "写", py: "xiě", pos: "động từ", vi: "viết", en: "to write", hv: "tả", image: img("story-4"), ex: [["熊猫写汉字。", "Gấu trúc viết chữ Hán."]] },
          { zh: "看", py: "kàn", pos: "động từ", vi: "xem, nhìn; thăm (看朋友)", en: "to look; to visit", hv: "khán", image: img("story-6"), ex: [["熊猫看朋友。", "Gấu trúc đi thăm bạn."]] },
          { zh: "睡", py: "shuì", pos: "động từ", vi: "ngủ", en: "to sleep", hv: "thụy", image: img("story-7"), ex: [["熊猫睡一天。", "Gấu trúc ngủ cả ngày."]] },
        ],
        grammar: [
          { title: "Ngày nào làm gì: nói ngày trước", formula: ["ngày", "ai", "làm gì"], image: img("scene-3"),
            vi: "Muốn kể ngày nào làm gì: nói ngày trước, rồi đến ai, rồi đến việc làm. Ngày không đứng ở cuối câu.",
            arrows: [
              { from: "熊猫查身体星期一。", to: "星期一，熊猫查身体。", why: "Ngày đứng đầu câu, không đứng cuối câu.", fix: true },
              { from: "星期一，熊猫查身体。", to: "熊猫星期一查身体。", why: "Ngày đứng ngay sau người cũng đúng." },
              { from: "今天星期二，熊猫学画画儿。", to: "今天星期三，熊猫吃大餐。", why: "Đổi ngày, đổi việc làm." },
            ],
            ex: [["今天星期五，熊猫学跳舞。", "Hôm nay thứ Sáu, gấu trúc học nhảy múa."]],
            build: [["今天", "hôm nay"], ["星期四，", "thứ Năm"], ["熊猫", "gấu trúc"], ["写", "viết"], ["汉字。", "chữ Hán"]], buildVi: "Hôm nay thứ Năm, gấu trúc viết chữ Hán." },
          { title: "一天 và 一周", formula: ["一周", "有", "七天"], sound: ["yī, tiān", "yì tiān"], soundLabel: ["từng chữ", "đọc liền"], image: img("story-7"),
            vi: "一天 là một ngày, 一周 là một tuần. Một tuần có bảy ngày, từ 星期一 đến 星期天. 一 đứng trước 天 và 周 thì đọc thành yì.",
            arrows: [
              { from: "yī tiān", to: "yì tiān", why: "一 đứng trước thanh 1 thì đọc thanh 4: yì tiān, yì zhōu.", fix: true },
              { from: "熊猫睡。", to: "熊猫睡一天。", why: "睡一天: ngủ suốt cả một ngày." },
              { from: "一天", to: "一周有七天。", why: "Bảy ngày là một tuần." },
            ],
            ex: [["一周有七天。", "Một tuần có bảy ngày."]] },
        ],
        strokes: ["写", "吃"],
      },
      {
        id: "4", time: "儿歌", zh: "星期歌", tone: "xīng qī gē", title: "Hát và luyện tập", say: "今天星期一，星期一，", map: "唱一唱",
        place: "Hát bài 星期歌, làm bài kiểm tra trong sách, điền từ và hỏi bạn về sinh nhật, ngày mình thích.", image: img("scene-4"), book: "Sách trang 41 đến 43",
        words: [], grammar: [],
        chant: [
          { zh: "一、一、一，星期一，二、二、二，星期二，", vi: "Một, một, một, thứ Hai; hai, hai, hai, thứ Ba,", image: img("story-1") },
          { zh: "三、三、三，星期三，四、四、四，星期四，", vi: "Ba, ba, ba, thứ Tư; bốn, bốn, bốn, thứ Năm,", image: img("story-3") },
          { zh: "五、五、五，星期五，六、六、六，星期六，", vi: "Năm, năm, năm, thứ Sáu; sáu, sáu, sáu, thứ Bảy,", image: img("story-5") },
          { zh: "七、七、七，星期天。今天星期一，星期一，", vi: "Bảy, bảy, bảy, Chủ nhật. Hôm nay thứ Hai, thứ Hai,", image: img("story-7") },
          { zh: "明天星期二，星期二，昨天星期天，星期天。", vi: "Ngày mai thứ Ba, thứ Ba; hôm qua Chủ nhật, Chủ nhật.", image: img("scene-4") },
        ],
        /* the book's test, page 43 (script and answers on pages 61–62): pick the picture. Pictures are our own, not the book's photos. */
        test: [
          { kind: "listen", say: "今天星期几？今天星期一。", pics: [img("test-1a"), img("test-1b"), img("test-1c")], a: 1, vi: "Hôm nay thứ mấy? Hôm nay thứ Hai.", why: "Thứ Hai là 星期一: bạn trai giơ một ngón tay." },
          { kind: "listen", say: "你不去学校吗？今天星期六。", pics: [img("test-2a"), img("test-2b"), img("test-2c")], a: 1, vi: "Bạn không đi học à? Hôm nay thứ Bảy.", why: "Thứ Bảy không đi học, bạn gái đi chơi quần vợt." },
          { kind: "listen", say: "再见。再见，明天见。", pics: [img("test-3a"), img("test-3b"), img("test-3c")], a: 2, vi: "Tạm biệt. Tạm biệt, mai gặp nhé.", why: "Bạn nhỏ vẫy tay chào tạm biệt." },
          { kind: "read", say: "今天星期二。", pics: READ, a: 2, vi: "Hôm nay thứ Ba.", why: "Thứ Ba là 星期二: hai ngón tay." },
          { kind: "read", say: "今天十月八号。", pics: READ, a: 1, vi: "Hôm nay ngày 8 tháng 10.", why: "Tờ lịch cho biết hôm nay ngày mấy." },
          { kind: "read", say: "妈妈明天去商店。", pics: READ, a: 3, vi: "Ngày mai mẹ đi cửa hàng.", why: "Mẹ xách túi đồ đi mua sắm." },
          { kind: "read", say: "我们哪天去学校？星期六。", pics: READ, a: 0, vi: "Hôm nào chúng mình đến trường? Thứ Bảy.", why: "Bạn gái đang gọi điện hỏi bạn hôm nào đi." },
        ],
        fill: [
          ["你的生日是几月几___？", "号", "Sinh nhật bạn là ngày mấy tháng mấy?"],
          ["今天星期___？", "几", "Hôm nay thứ mấy?"],
          ["今天星期五，___星期六。", "明天", "Hôm nay thứ Sáu, ngày mai thứ Bảy."],
          ["我___星期六。", "喜欢", "Tớ thích thứ Bảy."],
          ["一周有七___。", "天", "Một tuần có bảy ngày."],
        ],
        pairTitle: "Hai bạn một cặp: sinh nhật và ngày mình thích",
        pairNote: "Hỏi ba bạn trong lớp về sinh nhật (sách trang 40), rồi nói ngày mình thích nhất. Làm tờ lịch tháng này và khoanh hôm nay, ngày mai (sách trang 41): ở trang mở đầu, chạm hòn đá để chọn hôm nay.",
        pair: [["你的生日是几月几号？", "Sinh nhật bạn là ngày mấy tháng mấy?"], ["我的生日是五月八号。", "Sinh nhật tớ là ngày 8 tháng 5."], ["你喜欢星期几？", "Bạn thích thứ mấy?"], ["我喜欢星期六。", "Tớ thích thứ Bảy."]],
        strokes: ["日", "明"],
      },
    ],

    walk: {
      intro: "Gấu trúc muốn qua sông trên bảy hòn đá, mỗi hòn là một ngày trong tuần. Mỗi câu đúng giúp gấu trúc nhảy thêm một hòn.",
      got: "Đúng rồi, gấu trúc nhảy qua một hòn đá!",
      stops: [
        { time: "Thứ Hai", vi: "Hôm nay thứ Hai. Nói cho bạn biết.", a: "今天星期一。", o: ["今天星期二。", "明天星期一。"] },
        { time: "Thứ Ba", vi: "Hỏi bạn: hôm nay thứ mấy?", a: "今天星期几？", o: ["今天几星期？", "今天是几？"] },
        { time: "Thứ Tư", vi: "Hỏi sinh nhật của bạn.", a: "你的生日是几月几号？", o: ["你的生日是几号几月？", "你的生日几月几号是？"] },
        { time: "Thứ Năm", vi: "Sinh nhật mình là ngày 8 tháng 5.", a: "我的生日是五月八号。", o: ["我的生日是八号五月。", "我的生日是八月五号。"] },
        { time: "Thứ Sáu", vi: "Hôm nay thứ Sáu. Nói ngày mai là thứ mấy.", a: "明天星期六。", o: ["明天星期五。", "昨天星期六。"] },
        { time: "Thứ Bảy", vi: "Nói mình thích thứ Bảy.", a: "我喜欢星期六。", o: ["我星期六喜欢。", "我喜欢六星期。"] },
        { time: "Chủ nhật", vi: "Chủ nhật gấu trúc làm gì?", a: "熊猫睡一天。", o: ["熊猫学跳舞。", "熊猫写汉字。"] },
      ],
      all: "Gấu trúc đã qua sông sau bảy ngày. Giỏi lắm!",
      some: "Gấu trúc mới nhảy được {n} hòn đá. Đi lại một vòng để qua hết sông nhé.",
    },

    cando: [
      ["Hỏi và nói sinh nhật là ngày mấy tháng mấy.", "我的生日是一月一号。"],
      ["Nói tháng trước, ngày sau.", "五月八号"],
      ["Hỏi và nói hôm nay thứ mấy.", "今天星期五。"],
      ["Nói ngày mai thứ mấy và mình thích thứ mấy.", "明天星期六，我喜欢星期六。"],
      ["Kể một tuần của gấu trúc.", "今天星期天，熊猫睡一天！"],
    ],

    /* mode: mc (choose), listen (hear `say`, choose), tone (hear `say`, choose the pinyin), tf, order (tiles) */
    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Sách hỏi: 她的生日是几月几号？ Sinh nhật Nguyệt Nguyệt là ngày nào?", a: "一月一号", o: ["一号一月", "七月一号"], why: "Tháng trước, ngày sau: 一月一号." },
      { id: "q2", l: 1, mode: "listen", say: "生日", q: "Nghe và chọn nghĩa đúng.", a: "sinh nhật", o: ["tháng", "hôm nay"] },
      { id: "q3", l: 1, mode: "tone", say: "生日", q: "Nghe và chọn pinyin đúng.", a: "shēngrì", o: ["shèngrì", "shēngrí"] },
      { id: "q4", l: 1, mode: "mc", q: "“Ngày 8 tháng 5” nói thế nào?", a: "五月八号", o: ["八号五月", "八月五号"], why: "Tháng trước, ngày sau." },
      { id: "q5", l: 1, mode: "listen", say: "十二月三十一号", q: "Nghe và chọn ngày đúng.", a: "ngày 31 tháng 12", o: ["ngày 13 tháng 12", "ngày 31 tháng 10"] },
      { id: "q6", l: 1, mode: "order", q: "Sinh nhật tớ là ngày 1 tháng 1.", a: ["我的", "生日", "是", "一月", "一号。"] },

      { id: "q7", l: 2, mode: "mc", q: "Sách hỏi: 他喜欢星期几？ Tinh Tinh thích thứ mấy?", a: "星期六", o: ["星期五", "星期天"], why: "明天星期六，我喜欢星期六。" },
      { id: "q8", l: 2, mode: "mc", q: "星期一 là thứ mấy?", a: "thứ Hai", o: ["thứ Một", "Chủ nhật"], why: "Tuần bắt đầu từ 星期一, tức là thứ Hai." },
      { id: "q9", l: 2, mode: "listen", say: "今天星期五。", q: "Nghe và chọn nghĩa đúng.", a: "Hôm nay thứ Sáu.", o: ["Hôm nay thứ Năm.", "Ngày mai thứ Sáu."] },
      { id: "q10", l: 2, mode: "mc", q: "Chủ nhật nói thế nào?", a: "星期天", o: ["星期七", "星期一"], why: "Không nói 星期七." },
      { id: "q11", l: 2, mode: "tone", say: "明天", q: "Nghe và chọn pinyin đúng.", a: "míngtiān", o: ["mìngtiān", "míngtián"] },
      { id: "q12", l: 2, mode: "order", q: "Tớ thích thứ Bảy.", a: ["我", "喜欢", "星期六。"] },

      { id: "q13", l: 3, mode: "mc", q: "Thứ Tư gấu trúc làm gì?", a: "吃大餐", o: ["写汉字", "学跳舞"], why: "今天星期三，熊猫吃大餐。" },
      { id: "q14", l: 3, mode: "mc", q: "Hôm nào gấu trúc ngủ cả ngày?", a: "星期天", o: ["星期六", "星期一"], why: "今天星期天，熊猫睡一天！" },
      { id: "q15", l: 3, mode: "listen", say: "熊猫学画画儿。", q: "Nghe và chọn nghĩa đúng.", a: "Gấu trúc học vẽ tranh.", o: ["Gấu trúc viết chữ Hán.", "Gấu trúc học nhảy múa."] },
      { id: "q16", l: 3, mode: "tf", q: "Thứ Bảy, gấu trúc đi thăm bạn.", a: "Đúng", why: "今天星期六，熊猫看朋友。" },
      { id: "q17", l: 3, mode: "mc", q: "Chọn câu đúng.", a: "星期四，熊猫写汉字。", o: ["熊猫写汉字星期四。", "写汉字熊猫星期四。"], why: "Ngày đứng đầu câu." },
      { id: "q18", l: 3, mode: "order", q: "Hôm nay thứ Năm, gấu trúc viết chữ Hán.", a: ["今天", "星期四，", "熊猫", "写", "汉字。"] },

      { id: "q19", l: 4, mode: "mc", q: "Bài hát: 今天星期一. Vậy 明天 là thứ mấy?", a: "星期二", o: ["星期天", "星期三"] },
      { id: "q20", l: 4, mode: "mc", q: "Bài hát: 昨天星期天 nghĩa là gì?", a: "Hôm qua là Chủ nhật.", o: ["Ngày mai là Chủ nhật.", "Hôm nay là Chủ nhật."] },
      { id: "q21", l: 4, mode: "tone", say: "星期", q: "Nghe và chọn pinyin đúng.", a: "xīngqī", o: ["xīngqí", "xíngqī"] },
      { id: "q22", l: 4, mode: "listen", say: "妈妈明天去商店。", q: "Nghe và chọn nghĩa đúng.", a: "Ngày mai mẹ đi cửa hàng.", o: ["Hôm nay mẹ đi cửa hàng.", "Ngày mai mẹ đến trường."] },
      { id: "q23", l: 4, mode: "mc", q: "今天星期五，___星期六。", a: "明天", o: ["今天", "昨天"] },
      { id: "q24", l: 4, mode: "order", q: "Hôm nay thứ mấy?", a: ["今天", "星期", "几？"] },
    ],

    /* the landing: seven stepping stones (Monday first) and the birthday cake */
    days: [["一", "Thứ Hai"], ["二", "Thứ Ba"], ["三", "Thứ Tư"], ["四", "Thứ Năm"], ["五", "Thứ Sáu"], ["六", "Thứ Bảy"], ["天", "Chủ nhật"]],
    extraSay: [
      "今天星期一，明天星期二。", "今天星期二，明天星期三。", "今天星期三，明天星期四。", "今天星期四，明天星期五。", "今天星期五，明天星期六。", "今天星期六，明天星期天。", "今天星期天，明天星期一。",
      "我喜欢星期一。", "我喜欢星期二。", "我喜欢星期三。", "我喜欢星期四。", "我喜欢星期五。", "我喜欢星期六。", "我喜欢星期天。",
      "我的生日是", "一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月",
      "一号", "二号", "三号", "四号", "五号", "六号", "七号", "八号", "九号", "十号", "十一号", "十二号", "十三号", "十四号", "十五号", "十六号", "十七号", "十八号", "十九号", "二十号",
      "二十一号", "二十二号", "二十三号", "二十四号", "二十五号", "二十六号", "二十七号", "二十八号", "二十九号", "三十号", "三十一号",
      "一、一、一，星期一，二、二、二，星期二，", "三、三、三，星期三，四、四、四，星期四，", "五、五、五，星期五，六、六、六，星期六，", "七、七、七，星期天。今天星期一，星期一，", "明天星期二，星期二，昨天星期天，星期天。",
      "今天星期几？今天星期一。", "你不去学校吗？今天星期六。", "再见。再见，明天见。", "今天星期二。", "今天十月八号。", "我们哪天去学校？星期六。",
      "她的生日是几月几号？", "他喜欢星期几？", "熊猫的一周", "星期歌", "你喜欢星期几？",
    ],
  };
})();
