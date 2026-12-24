/* HSK 1 Lesson 7, 我晚上六点半下班 All content of the review page and the presentation. Source: 新HSK教程 1, pages 45–53. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  /* a clock face drawn from a time, used for the pictures, the menu and the slides */
  const clock = (h, m, { face = "#fff", ink = "#1b1f4a", hot = "#b8420a", rim = 5, nums = true } = {}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" class="clock"><circle cx="100" cy="100" r="${97 - rim / 2}" fill="${face}" stroke="${ink}" stroke-width="${rim}"/>${Array.from({ length: 12 }, (_, i) => { const a = (i + 1) * Math.PI / 6, p = (r) => `${(100 + r * Math.sin(a)).toFixed(1)} ${(100 - r * Math.cos(a)).toFixed(1)}`; return nums ? `<text x="${p(76).split(" ")[0]}" y="${+p(76).split(" ")[1] + 7.5}" font-family="Paytone One, Arial Rounded MT Bold, Arial, sans-serif" font-size="21" text-anchor="middle" fill="${ink}">${i + 1}</text>` : `<path d="M${p(74)}L${p(85)}" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>`; }).join("")}<g stroke-linecap="round" fill="none"><path d="M100 100V58" stroke="${ink}" stroke-width="${nums ? 9 : 14}" transform="rotate(${(h % 12) * 30 + m / 2} 100 100)"/><path d="M100 100V38" stroke="${hot}" stroke-width="${nums ? 6 : 10}" transform="rotate(${m * 6} 100 100)"/></g><circle cx="100" cy="100" r="7" fill="${ink}"/></svg>`;
  const pic = (h, m, bg = "#a9d3f0") => `data:image/svg+xml,${encodeURIComponent(clock(h, m).replace('viewBox="0 0 200 200"', 'viewBox="-70 -28 340 256" width="1200" height="904"').replace("<circle", `<rect x="-400" y="-400" width="1000" height="1000" fill="${bg}"/><circle`))}`;
  const NUM = ["", "一", "两", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"], T = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十"];
  const num = (n) => (n < 11 ? T[n] : (n < 20 ? "" : T[(n / 10) | 0]) + "十" + (n % 10 ? T[n % 10] : ""));
  /* a time of day as the pieces that are said: part of the day, hour, minutes */
  const PART = (h) => (h < 9 ? "早上" : h < 12 ? "上午" : h < 13 ? "中午" : h < 18 ? "下午" : "晚上");
  const hour = (h) => `${NUM[h % 12 || 12]}点`;
  const pieces = (h, m) => [PART(h), m === 30 ? `${hour(h)}半` : hour(h), m === 0 || m === 30 ? "" : m === 10 ? "十分" : m < 10 ? `零${T[m]}` : num(m)].filter(Boolean);

  window.PCA_UNIT = {
    clock, pic, pieces, hour, num,
    meta: {
      id: "hsk1-lesson7-clock", course: "HSK 1", lesson: "Bài 7",
      title: "我晚上六点半下班", titlePy: "wǒ wǎn shang liù diǎn bàn xià bān", titleVi: "Tối tôi tan làm lúc sáu rưỡi",
      hero: "几点？", heroPy: "jǐ diǎn", line: "Xem giờ, hẹn giờ gặp, rủ đi xem phim và nói mình đang bận gì.",
      about: "Hỏi giờ, nói giờ, hẹn gặp với 吧, đặt thời gian trước động từ và dùng 呢. Trang đi theo một ngày: kéo mặt trời để đổi giờ, mỗi phần là một chiếc đồng hồ. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#b8420a", navLabel: "Một ngày", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "one day from morning to night", navigation: "a row of clocks on a time line", signature: "drag the sun and the clock, the sky and the sentence follow", fonts: ["Paytone One", "LXGW WenKai GB", "Andika"], palette: ["#b8420a", "#1b1f4a", "#e4f1fb", "#ffc933", "#a9d3f0"] },
    hero: { image: img("hero"), focus: "40% 40%" },

    lexicon: {
      /* earlier lessons */ "课文": "kè wén", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "我": "wǒ", "吃": "chī", "家": "jiā", "同": "tóng", "再": "zài", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天中": "Tiān zhōng", "天": "tiān", "中": "zhōng", "白家月": "Bái Jiā yuè", "家月": "Jiā yuè", "一飞": "Yī fēi", "李文": "Lǐ Wén", "安妮": "Ān nī", "陈": "Chén", "文": "Wén", "是": "shì", "很": "hěn", "七": "qī", "一": "yī", "几": "jǐ", "杨": "Yáng", "我们": "wǒ men", "练习": "liàn xí", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "哪": "nǎ", "她": "tā", "他": "tā", "还": "hái", "吗": "ma", "对": "duì", "想": "xiǎng", "四": "sì", "十": "shí", "孩子": "hái zi", "两个": "liǎng gè", "几岁": "jǐ suì", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "呢": "ne", "没": "méi", "岁": "suì", "二": "èr", "零": "líng", "三": "sān", "五": "wǔ", "六": "liù", "八": "bā", "九": "jiǔ", "今天": "jīn tiān", "明天": "míng tiān", "星期": "xīng qī", "星期天": "xīng qī tiān", "休息": "xiū xi", "几号": "jǐ hào", "同乐": "Tóng lè", "号": "hào", "今": "jīn", "月": "yuè", "会": "huì", "做": "zuò", "菜": "cài", "新": "xīn", "去": "qù", "饭": "fàn", "些": "xiē", "哪儿": "nǎ r", "超市": "chāo shì", "牛奶": "niú nǎi", "好的": "hǎo de", "不想": "bù xiǎng", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "明": "míng",
      "现在": "xiàn zài", "点": "diǎn", "早上": "zǎo shang", "上午": "shàng wǔ", "中午": "zhōng wǔ", "下午": "xià wǔ", "晚上": "wǎn shang", "分": "fēn", "分钟": "fēn zhōng", "课": "kè", "见": "jiàn", "吧": "ba",
      "电影院": "diàn yǐng yuàn", "电影": "diàn yǐng", "看": "kàn", "事": "shì", "上课": "shàng kè", "下课": "xià kè", "半": "bàn", "在": "zài", "里": "li", "家里": "jiā li", "店里": "diàn li", "医院": "yī yuàn", "上班": "shàng bān", "下班": "xià bān", "店": "diàn", "后": "hòu", "喂": "wèi", "午饭": "wǔ fàn", "晚饭": "wǎn fàn", "饭店": "fàn diàn", "西安饭店": "Xī ān fàn diàn", "两": "liǎng", "上": "shàng", "下": "xià", "对不起": "duì bu qǐ", "妹妹": "mèi mei", "一天": "yì tiān", "没有": "méi yǒu", "班": "bān", "电": "diàn", "影": "yǐng", "院": "yuàn", "时间": "shí jiān", "钟": "zhōng", "看电影": "kàn diàn yǐng",
    },

    cast: {
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      anni: { zh: "安妮", vi: "Annie", image: "../_cast/assets/img/face-anni.webp", voice: "zh-CN-XiaoxiaoNeural" },
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
      liuming: { zh: "刘明", vi: "Lưu Minh", image: "../_cast/assets/img/face-liuming.webp", voice: "zh-CN-YunyangNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "几点？", clock: [8, 40], tone: "xiàn zài jǐ diǎn", title: "Bây giờ là mấy giờ?", say: "现在几点？", map: "现在几点？",
        place: "Bạch Gia Nguyệt gọi điện cho Annie để hẹn gặp.", image: img("scene-1"), book: "Sách trang 46 đến 48",
        dialogue: [
          ["jiayue", "现在几点？", "Bây giờ mấy giờ rồi?"],
          ["anni", "早上八点四十。", "Tám giờ bốn mươi sáng."],
          ["jiayue", "我上午十点十分有课。", "Sáng nay mười giờ mười mình có tiết."],
          ["anni", "好的，我们下午两点见吧。", "Được, vậy hai giờ chiều mình gặp nhau nhé."],
        ],
        words: [
          { zh: "现在", py: "xiànzài", pos: "danh từ", vi: "bây giờ", en: "now", hv: "hiện tại", image: img("w-xianzai"), ex: [["现在八点。", "Bây giờ là tám giờ."]] },
          { zh: "点", py: "diǎn", pos: "lượng từ", vi: "giờ (trên đồng hồ)", en: "o’clock", hv: "điểm", image: img("w-dian"), say: "几点", ex: [["现在几点？", "Bây giờ mấy giờ?"]] },
          { zh: "早上", py: "zǎoshang", pos: "danh từ", vi: "buổi sáng sớm", en: "early morning", hv: "tảo thượng", image: img("w-zaoshang"), ex: [["早上七点", "bảy giờ sáng"]], note: "早上 là sáng sớm, 上午 là từ đó đến trước trưa." },
          { zh: "上午", py: "shàngwǔ", pos: "danh từ", vi: "buổi sáng", en: "morning", hv: "thượng ngọ", image: img("w-shangwu"), ex: [["上午十点", "mười giờ sáng"]] },
          { zh: "分", py: "fēn", pos: "lượng từ", vi: "phút (trên đồng hồ)", en: "minute", hv: "phân", image: img("w-fen"), say: "十分", ex: [["十点十分", "mười giờ mười"]] },
          { zh: "课", py: "kè", pos: "danh từ", vi: "tiết học, bài học", en: "class; lesson", hv: "khóa", image: img("w-ke"), ex: [["我上午有课。", "Buổi sáng tôi có tiết."]] },
          { zh: "下午", py: "xiàwǔ", pos: "danh từ", vi: "buổi chiều", en: "afternoon", hv: "hạ ngọ", image: img("w-xiawu"), ex: [["下午两点", "hai giờ chiều"]] },
          { zh: "见", py: "jiàn", pos: "động từ", vi: "gặp", en: "meet", hv: "kiến", image: img("w-jian"), ex: [["我们下午见。", "Chiều gặp nhé."]], note: "Chữ này có trong 再见 của Bài 1." },
          { zh: "吧", py: "ba", pos: "trợ từ", vi: "nhé, đi (rủ, đề nghị)", en: "suggestion", image: img("w-ba"), ex: [["我们两点见吧。", "Hai giờ mình gặp nhé."]] },
        ],
        grammar: [
          { title: "Nói giờ: giờ trước, phút sau", formula: ["số giờ", "点", "số phút", "分"], image: pic(8, 40),
            vi: "Thường bỏ 分. Chỉ giữ 分 khi đúng mười phút, và thêm 零 khi dưới mười phút. Ba mươi phút nói 半.",
            arrows: [
              { from: "八点", to: "八点零五", why: "Dưới mười phút phải đọc cả 零." },
              { from: "八点十", to: "八点十分", why: "Đúng mười phút thì phải có 分.", fix: true },
              { from: "二点", to: "两点", why: "Hai giờ là 两点, giống hai con là 两个孩子.", fix: true },
            ],
            ex: [["现在是下午两点半。", "Bây giờ là hai giờ rưỡi chiều."]],
            table: [["9:00", "九点", "15:40", "十五点四十"], ["20:00", "二十点", "21:10", "二十一点十分"], ["12:30", "十二点半", "22:05", "二十二点零五"]] },
          { title: "吧: rủ nhau, đề nghị nhẹ nhàng", formula: ["câu nói", "吧"], image: img("w-ba"),
            vi: "Thêm 吧 vào cuối câu, giống “nhé” hoặc “đi” trong tiếng Việt.",
            arrows: [
              { from: "我们下午三点见。", to: "我们下午三点见吧。", why: "Từ thông báo thành lời hẹn: “ba giờ gặp nhé”." },
              { from: "你去超市买。", to: "你去超市买吧。", why: "Khuyên nhẹ: “bạn ra siêu thị mua đi”." },
              { from: "两点下午见吧。", to: "下午两点见吧。", why: "Buổi trước, giờ sau.", fix: true },
            ],
            ex: [["我们去西安饭店吃晚饭吧。", "Mình đi nhà hàng Tây An ăn tối nhé."]],
            build: [["我们", "chúng ta"], ["下午", "buổi chiều"], ["两点", "hai giờ"], ["见", "gặp"], ["吧。", "nhé"]], buildVi: "Hai giờ chiều mình gặp nhau nhé." },
        ],
        strokes: ["点", "分"],
      },
      {
        id: "2", time: "课文 2", zh: "看电影", clock: [14, 0], tone: "wǒ xiǎng kàn diàn yǐng", title: "Chiều nay đi xem phim không?", say: "你去看电影吗？", map: "看电影",
        place: "Trong khuôn viên trường, Lý Văn rủ Bạch Gia Nguyệt đi xem phim.", image: img("scene-2"), book: "Sách trang 48 đến 50",
        dialogue: [
          ["liwen", "下午我想去电影院看电影，你去吗？", "Chiều mình muốn ra rạp xem phim, cậu đi không?"],
          ["jiayue", "我不想去，下午还有事。", "Mình không muốn đi, chiều mình còn có việc."],
          ["liwen", "好的。明天呢？", "Được. Thế còn ngày mai?"],
          ["jiayue", "我明天下午两点还上课呢，四点半下课。", "Hai giờ chiều mai mình còn phải học, bốn rưỡi mới tan."],
        ],
        words: [
          { zh: "电影院", py: "diànyǐngyuàn", pos: "danh từ", vi: "rạp chiếu phim", en: "cinema", hv: "điện ảnh viện", image: img("w-dianyingyuan"), ex: [["我们去电影院吧。", "Mình ra rạp phim đi."]] },
          { zh: "看", py: "kàn", pos: "động từ", vi: "xem, nhìn, đọc", en: "watch; look; read", hv: "khán", image: img("w-kan"), ex: [["你看什么？", "Bạn xem gì vậy?"]] },
          { zh: "电影", py: "diànyǐng", pos: "danh từ", vi: "phim", en: "film", hv: "điện ảnh", image: img("w-dianying"), ex: [["我想看电影。", "Tôi muốn xem phim."]] },
          { zh: "事", py: "shì", pos: "danh từ", vi: "việc, chuyện", en: "thing; affair", hv: "sự", image: img("w-shi"), say: "有事", ex: [["我下午有事。", "Chiều tôi có việc."]], note: "Đọc giống 是 nhưng là chữ khác." },
          { zh: "上课", py: "shàngkè", pos: "động từ", vi: "vào học, lên lớp", en: "have a class", hv: "thượng khóa", image: img("w-shangke"), ex: [["我八点上课。", "Tám giờ tôi vào học."]] },
          { zh: "呢", py: "ne", pos: "trợ từ", vi: "đấy, mà (cuối câu kể)", en: "marks a statement", image: img("w-ne"), skip: true, ex: [["我还上课呢。", "Tôi còn đang phải học đây."]] },
          { zh: "半", py: "bàn", pos: "số từ", vi: "một nửa, rưỡi", en: "half", hv: "bán", image: img("w-ban"), ex: [["四点半", "bốn giờ rưỡi"]] },
          { zh: "下课", py: "xiàkè", pos: "động từ", vi: "tan học", en: "finish class", hv: "hạ khóa", image: img("w-xiake"), ex: [["你几点下课？", "Mấy giờ bạn tan học?"]] },
        ],
        grammar: [
          { title: "Thời gian đứng trước động từ", formula: ["ai", "khi nào", "làm gì"], image: img("w-shangke"),
            vi: "Từ chỉ thời gian và các từ như 不, 还, 很 đều đứng trước động từ hoặc tính từ.",
            arrows: [
              { from: "我上课两点。", to: "我两点上课。", why: "Tiếng Việt nói “tôi học lúc hai giờ”, tiếng Trung nói giờ trước.", fix: true },
              { from: "我上课两点明天。", to: "我明天下午两点上课。", why: "Ngày, buổi, giờ: từ lớn đến nhỏ, rồi mới tới việc.", fix: true },
              { from: "下午我去看电影。", to: "我下午去看电影。", why: "Thời gian đứng trước hay sau “tôi” đều được." },
            ],
            ex: [["她上午十点半上课。", "Mười rưỡi sáng cô ấy vào học."]],
            build: [["我", "tôi"], ["明天", "ngày mai"], ["下午两点", "hai giờ chiều"], ["去", "đi"], ["看电影。", "xem phim"]], buildVi: "Hai giờ chiều mai tôi đi xem phim." },
          { title: "呢 ở cuối câu kể", formula: ["还", "việc đang hoặc sẽ làm", "呢"], image: img("w-ne"),
            vi: "Bài 2 dùng 你呢？ để hỏi lại. Ở đây 呢 nhấn rằng chuyện đúng là như vậy, hay đi cùng 还.",
            arrows: [
              { from: "你呢？", to: "我还上课呢。", why: "Có dấu hỏi thì hỏi lại, cuối câu kể thì xác nhận." },
              { from: "我晚上有事。", to: "我晚上还有事呢。", why: "Cho người nghe biết mình thật sự bận." },
              { from: "妹妹会做两个菜。", to: "妹妹会做两个菜呢。", why: "Khoe nhẹ: “biết nấu hẳn hai món đấy”." },
            ],
            ex: [["李文晚上还有事呢。", "Tối Lý Văn còn có việc đấy."]] },
        ],
        chain: { frame: "我下午___上课。", vi: "Nhìn đồng hồ, đổi giờ.", title: "Chiều nay mấy giờ bạn vào học?", items: [["一点", "Một giờ chiều tôi vào học.", pic(1, 0)], ["两点半", "Hai rưỡi chiều tôi vào học.", pic(2, 30)], ["三点十分", "Ba giờ mười chiều tôi vào học.", pic(3, 10)], ["四点零五", "Bốn giờ năm chiều tôi vào học.", pic(4, 5)]] },
        strokes: ["上", "下", "半"],
      },
      {
        id: "3", time: "课文 3", zh: "下班", clock: [18, 30], tone: "wǒ liù diǎn bàn xià bān", title: "Tối nay mấy giờ em về?", say: "我晚上六点半下班。", map: "六点半下班",
        place: "Vương Nhất Tuyết ở văn phòng gọi điện về cho chồng.", image: img("scene-3"), book: "Sách trang 50 và 51",
        dialogue: [
          ["yixue", "喂，你在哪儿呢？", "A lô, anh đang ở đâu đấy?"],
          ["liuming", "我在家里呢。", "Anh đang ở nhà."],
          ["yixue", "我晚上六点半下班。", "Tối nay sáu rưỡi em tan làm."],
          ["liuming", "我八点去医院上班。", "Tám giờ anh đến bệnh viện làm."],
          ["yixue", "好的，你去店里买些菜吧。", "Vâng, anh ra cửa hàng mua ít rau nhé."],
          ["liuming", "好，我十分钟后去。", "Được, mười phút nữa anh đi."],
        ],
        words: [
          { zh: "在", py: "zài", pos: "động từ", vi: "ở (đâu đó)", en: "be at", hv: "tại", image: img("w-zai"), ex: [["我在家。", "Tôi ở nhà."]] },
          { zh: "家", py: "jiā", pos: "danh từ", vi: "nhà", en: "home", hv: "gia", image: img("w-jia"), ex: [["我家有三个人。", "Nhà tôi có ba người."]] },
          { zh: "里", py: "li", pos: "danh từ", vi: "trong", en: "inside", hv: "lí", image: img("w-li"), say: "家里", ex: [["家里", "trong nhà"], ["店里", "trong cửa hàng"]], note: "Đứng sau danh từ và đọc nhẹ: 家里." },
          { zh: "晚上", py: "wǎnshang", pos: "danh từ", vi: "buổi tối", en: "evening", hv: "vãn thượng", image: img("w-wanshang"), ex: [["晚上八点", "tám giờ tối"]] },
          { zh: "医院", py: "yīyuàn", pos: "danh từ", vi: "bệnh viện", en: "hospital", hv: "y viện", image: img("w-yiyuan"), ex: [["他去医院。", "Anh ấy đến bệnh viện."]] },
          { zh: "上班", py: "shàngbān", pos: "động từ", vi: "đi làm, vào ca", en: "go to work", hv: "thượng ban", image: img("w-shangban"), ex: [["我八点上班。", "Tám giờ tôi vào làm."]] },
          { zh: "店", py: "diàn", pos: "danh từ", vi: "cửa hàng", en: "shop", hv: "điếm", image: img("w-dian4"), say: "店里", ex: [["店里有牛奶。", "Trong cửa hàng có sữa."]] },
          { zh: "菜", py: "cài", pos: "danh từ", vi: "rau; món ăn", en: "vegetable; dish", hv: "thái", image: img("w-cai"), ex: [["我去买些菜。", "Tôi đi mua ít rau."]] },
          { zh: "分钟", py: "fēnzhōng", pos: "lượng từ", vi: "phút (kéo dài bao lâu)", en: "minutes", hv: "phân chung", image: img("w-fenzhong"), say: "十分钟", ex: [["十分钟", "mười phút"]] },
          { zh: "后", py: "hòu", pos: "danh từ", vi: "sau, nữa", en: "after; later", hv: "hậu", image: img("w-hou"), say: "十分钟后", ex: [["十分钟后见。", "Mười phút nữa gặp."]] },
        ],
        grammar: [
          { title: "上 là vào, 下 là tan", formula: ["上 / 下", "课 / 班"], image: img("w-shangban"),
            vi: "Hai chữ đối nhau đi với 课 (học) và 班 (ca làm).",
            arrows: [
              { from: "上课", to: "下课", why: "Vào học, tan học." },
              { from: "上班", to: "下班", why: "Vào làm, tan làm." },
              { from: "我下班六点半。", to: "我六点半下班。", why: "Giờ đứng trước động từ.", fix: true },
            ],
            ex: [["我晚上六点半下班。", "Tối tôi tan làm lúc sáu rưỡi."]] },
          { title: "十分 và 十分钟", formula: ["số phút", "分钟", "后", "làm gì"], image: img("w-fenzhong"),
            vi: "分 là phút trên đồng hồ. 分钟 là khoảng thời gian dài bao nhiêu phút.",
            arrows: [
              { from: "十点十分", to: "十分钟", why: "Kim chỉ phút thứ mười, còn đây là đợi mười phút." },
              { from: "我去十分钟后。", to: "我十分钟后去。", why: "Thời gian vẫn đứng trước động từ.", fix: true },
              { from: "十分后见。", to: "十分钟后见。", why: "Nói “nữa” thì phải có 钟.", fix: true },
            ],
            ex: [["我二十分钟后下课。", "Hai mươi phút nữa tôi tan học."]],
            build: [["我", "tôi"], ["十分钟", "mười phút"], ["后", "nữa"], ["去店里", "ra cửa hàng"], ["买菜。", "mua rau"]], buildVi: "Mười phút nữa tôi ra cửa hàng mua rau." },
        ],
        strokes: ["在", "里"],
      },
      {
        id: "4", time: "练习", zh: "我的一天", clock: [19, 15], tone: "nǐ jǐ diǎn xià kè", title: "Một ngày của mình", say: "你几点下课？", map: "我的一天",
        place: "Đọc đồng hồ, điền từ, rồi so lịch với bạn.", image: img("scene-4"), book: "Sách trang 52 và 53", kind: "sound",
        words: [], grammar: [],
        fill: [
          ["她星期天没有___。", "课", "Chủ nhật cô ấy không có tiết."],
          ["我们中午___下课，下午两点见吧。", "十二点半", "Trưa mười hai rưỡi bọn mình tan học, hai giờ chiều gặp nhé."],
          ["对不起，我___有事呢，你去吧。", "现在", "Xin lỗi, giờ mình đang có việc, cậu đi đi."],
          ["你今天晚上几点去___上班？", "医院", "Tối nay mấy giờ anh đến bệnh viện làm?"],
          ["我们下午两点___吧。", "见", "Hai giờ chiều mình gặp nhé."],
        ],
        look: [
          { image: pic(7, 20, "#ffd9a8"), zh: "现在是早上___。", a: "七点二十", vi: "Bây giờ là bảy giờ hai mươi sáng." },
          { image: pic(10, 10, "#a9d3f0"), zh: "我们上午___见吧。", a: "十点十分", vi: "Mười giờ mười sáng mình gặp nhé." },
          { image: pic(9, 0, "#4a5190"), zh: "我今天晚上___还上班呢。", a: "九点", vi: "Chín giờ tối nay tôi còn phải làm việc." },
          { image: pic(2, 0, "#e3c4ee"), zh: "妹妹___有课。", a: "下午两点", vi: "Hai giờ chiều em gái có tiết." },
        ],
        pairTitle: "Ba người một nhóm: hỏi giờ của nhau",
        pair: [["你几点吃午饭？", "Mấy giờ bạn ăn trưa?"], ["我十二点吃午饭。", "Mười hai giờ mình ăn trưa."], ["你几点下课？", "Mấy giờ bạn tan học?"], ["我下午四点下课，你呢？", "Bốn giờ chiều mình tan, còn bạn?"]],
        strokes: ["见", "课"],
      },
    ],

    walk: {
      intro: "Một ngày có sáu lúc cần nói tiếng Trung. Chọn câu hợp nhất, trời sẽ tối dần.",
      got: "Đúng giờ!",
      stops: [
        { time: "7:00", vi: "Vừa dậy, hỏi bây giờ mấy giờ.", a: "现在几点？", o: ["现在几号？", "现在哪儿？"] },
        { time: "9:00", vi: "Nói mười giờ mười mình có tiết.", a: "我十点十分有课。", o: ["我有课十点十。", "我十点十分钟课。"] },
        { time: "12:30", vi: "Rủ bạn: hai giờ chiều gặp nhé.", a: "我们下午两点见吧。", o: ["我们两点下午见呢。", "我们下午二点吧见。"] },
        { time: "14:00", vi: "Bạn rủ xem phim, nói mình còn có việc.", a: "对不起，我还有事呢。", o: ["对不起，你有事吗吧。", "我想看电影吧。"] },
        { time: "18:30", vi: "Gọi điện hỏi người nhà đang ở đâu.", a: "喂，你在哪儿呢？", o: ["喂，你去几点？", "喂，你是哪儿？"] },
        { time: "20:00", vi: "Nói mười phút nữa mình đi.", a: "我十分钟后去。", o: ["我去十分后。", "我后十点去。"] },
      ],
      all: "Sáu lúc đều đúng giờ. Ngủ ngon nhé!",
      some: "Đúng giờ {n} lần. Đi lại một vòng để đủ sáu lần nhé.",
    },

    cando: [
      ["Hỏi và nói giờ.", "现在八点四十。"],
      ["Hẹn giờ gặp nhau.", "我们下午两点见吧。"],
      ["Nói khi nào làm gì.", "我明天下午两点上课。"],
      ["Nói mình đang bận.", "我还有事呢。"],
      ["Hỏi ai đang ở đâu.", "你在哪儿呢？"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Hỏi giờ thì nói câu nào?", a: "现在几点？", o: ["今天几号？", "你几岁？"] },
      { id: "q2", l: 1, mode: "mc", q: "8:05 đọc là gì?", a: "八点零五", o: ["八点五十", "八点半"], why: "Dưới mười phút thì thêm 零." },
      { id: "q3", l: 1, mode: "listen", say: "十点十分", q: "Nghe và chọn giờ đúng.", a: "10:10", o: ["4:10", "10:40"] },
      { id: "q4", l: 1, mode: "listen", say: "下午两点半", q: "Nghe và chọn giờ đúng.", a: "14:30", o: ["12:30", "14:00"] },
      { id: "q5", l: 1, mode: "order", q: "Hai giờ chiều mình gặp nhé.", a: ["我们", "下午", "两点", "见", "吧。"] },
      { id: "q6", l: 1, mode: "tone", say: "现在", q: "Nghe và chọn pinyin đúng.", a: "xiànzài", o: ["xiánzài", "xiànzāi"] },
      { id: "q7", l: 1, mode: "mc", q: "“Hai giờ” là gì?", a: "两点", o: ["二点", "二分"], why: "Trước 点 dùng 两." },

      { id: "q8", l: 2, mode: "mc", q: "“Hai giờ chiều mai tôi học” nói thế nào?", a: "我明天下午两点上课。", o: ["我上课明天下午两点。", "我两点下午明天上课。"], why: "Ngày, buổi, giờ, rồi mới tới việc." },
      { id: "q9", l: 2, mode: "mc", q: "Tan học là từ nào?", a: "下课", o: ["上课", "下午"] },
      { id: "q10", l: 2, mode: "listen", say: "我下午还有事。", q: "Nghe và chọn nghĩa đúng.", a: "Chiều tôi còn có việc.", o: ["Chiều tôi đi xem phim.", "Sáng tôi có tiết."] },
      { id: "q11", l: 2, mode: "order", q: "Chiều nay tôi muốn ra rạp xem phim.", a: ["下午", "我想", "去", "电影院", "看电影。"] },
      { id: "q12", l: 2, mode: "tone", say: "电影", q: "Nghe và chọn pinyin đúng.", a: "diànyǐng", o: ["diānyǐng", "diànyīng"] },
      { id: "q13", l: 2, mode: "tf", q: "Bốn rưỡi chiều mai Bạch Gia Nguyệt tan học.", a: "Đúng", why: "四点半下课。" },
      { id: "q14", l: 2, mode: "mc", q: "呢 trong 我还上课呢 dùng để làm gì?", a: "nhấn rằng đúng là như vậy", o: ["hỏi lại người kia", "rủ người kia cùng làm"] },

      { id: "q15", l: 3, mode: "mc", q: "Hỏi người ở đầu dây đang ở đâu.", a: "你在哪儿呢？", o: ["你去几点呢？", "你在什么呢？"] },
      { id: "q16", l: 3, mode: "mc", q: "“Mười phút nữa tôi đi” nói thế nào?", a: "我十分钟后去。", o: ["我十分后去。", "我去十分钟后。"] },
      { id: "q17", l: 3, mode: "listen", say: "我晚上六点半下班。", q: "Nghe. Mấy giờ người nói tan làm?", a: "18:30", o: ["16:30", "18:00"] },
      { id: "q18", l: 3, mode: "tf", q: "Tối nay Lưu Minh tan làm lúc tám giờ.", a: "Sai", why: "我八点去医院上班。 Tám giờ anh ấy mới vào làm." },
      { id: "q19", l: 3, mode: "mc", q: "Vào học là 上课. Vào làm là gì?", a: "上班", o: ["下班", "上午"] },
      { id: "q20", l: 3, mode: "order", q: "Anh ra cửa hàng mua ít rau nhé.", a: ["你", "去店里", "买些", "菜", "吧。"] },
      { id: "q21", l: 3, mode: "tone", say: "医院", q: "Nghe và chọn pinyin đúng.", a: "yīyuàn", o: ["yīyuán", "yíyuàn"] },
      { id: "q22", l: 3, mode: "mc", q: "里 trong 家里 đọc thế nào?", a: "đọc nhẹ, li", o: ["thanh ba, lǐ", "thanh bốn, lì"] },

      { id: "q23", l: 4, mode: "mc", q: "我们下午两点___吧。", a: "见", o: ["在", "半"] },
      { id: "q24", l: 4, mode: "mc", q: "对不起，我___有事呢。", a: "现在", o: ["几点", "哪儿"] },
      { id: "q25", l: 4, mode: "listen", say: "你几点下课？", q: "Nghe và chọn câu trả lời hợp.", a: "我四点下课。", o: ["我在家里呢。", "今天星期四。"] },
      { id: "q26", l: 4, mode: "order", q: "Mười hai giờ tôi ăn trưa.", a: ["我", "十二点", "吃", "午饭。"] },
      { id: "q27", l: 4, mode: "tone", say: "晚上", q: "Nghe và chọn pinyin đúng.", a: "wǎnshang", o: ["wānshang", "wánshàng"] },
      { id: "q28", l: 4, mode: "tf", q: "Sáu giờ tối có thể viết là 18:00.", a: "Đúng" },
    ],

    plan: [["吃午饭", "ăn trưa", 12], ["休息", "nghỉ", 13], ["下课", "tan học", 16]],
    readClocks: [[10, 10, "A"], [12, 30, "B"], [13, 45, "C"], [15, 20, "D"], [18, 0, "E"], [8, 15, "F"]],
    extraSay: ["我十二点吃午饭。", "我下午一点休息。", "我下午四点下课。", ...["早上", "上午", "中午", "下午", "晚上", "十分", "零五", "半", "我", "吃午饭", "休息", "下课"], ...Array.from({ length: 12 }, (_, i) => [hour(i + 1), `${hour(i + 1)}半`]).flat(), ...[15, 20, 25, 35, 40, 45, 50, 55].map(num), ...[[10, 10], [12, 30], [13, 45], [15, 20], [18, 0], [8, 15]].map(([h, m]) => pieces(h, m).join(""))],
  };
})();
