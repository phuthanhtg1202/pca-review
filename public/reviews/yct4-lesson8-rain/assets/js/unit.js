/* YCT 4 (YCT标准教程 4), Lesson 8: 要下雨了。 All content of the review page and the presentation. Source: book pages 38–42,
   the text translations, test scripts and answers at the back of the book. For children of about 6 to 10. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct4-lesson8-rain", course: "YCT 4", lesson: "Bài 8", kit: "yct", digits: true,
      title: "要下雨了。", titlePy: "yào xià yǔ le", titleVi: "Trời sắp mưa rồi.", hero: "要下雨了。", heroPy: "yào xià yǔ le",
      line: "Mây đen kéo đến rồi! Chọn một chiếc ô thật tốt trước khi ra khỏi nhà.",
      about: "Nói việc sắp xảy ra với 要……了, bảo đừng làm với 别, giục nhanh hay bảo chậm với 快一点儿, 慢一点儿, nói ai làm nhanh hay chậm với 开得太慢了. Trang làm theo một ngày sắp mưa: giá ô ở cửa nhà, chiếc xe của rùa kéo nhanh chậm, ghép câu 要……了，你……了吗？, bài vè các con vật biết trời sắp mưa và truyện chiếc đồng hồ của rùa.",
      theme: "#2b6c8a", navLabel: "Những đám mây", startLabel: "Chọn ô thôi", home: "../../index.html",
    },
    design: { concept: "the doorway of a house just before the rain: grey-blue sky above, a yellow raincoat colour for everything you press", navigation: "a row of rain clouds, one for each part; the part you are in is a cloud with the sun behind it", signature: "an umbrella stand by the door: pick an umbrella, the blue one is broken, and Mum says the line from the book", fonts: ["Varela Round", "LXGW WenKai GB", "Andika"], palette: ["#2b6c8a", "#163a4c", "#e8f2f6", "#f5c518", "#d9822b"] },
    hero: { image: img("hero"), focus: "50% 40%" },
    lexicon: {
      /* earlier lessons */ "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "天": "tiān", "是": "shì", "很": "hěn", "一": "yī", "请": "qǐng", "妈妈": "mā ma", "的": "de", "这": "zhè", "哪": "nǎ", "吗": "ma", "太": "tài", "一个": "yí gè", "有": "yǒu", "个": "gè", "两": "liǎng", "书": "shū", "六": "liù", "今": "jīn", "会": "huì", "真": "zhēn", "去": "qù", "怎么": "zěn me", "机": "jī", "手": "shǒu", "明": "míng", "点": "diǎn", "在": "zài", "电": "diàn", "影": "yǐng", "那": "nà", "边": "biān", "这儿": "zhè r", "售货员": "shòu huò yuán", "好吃": "hǎo chī", "电影": "diàn yǐng", "水": "shuǐ", "衣": "yī", "我们": "wǒ men", "和": "hé", "爸爸": "bà ba", "星期": "xīng qī", "做": "zuò", "里": "li", "上": "shàng", "医生": "yī shēng", "读": "dú", "唱": "chàng", "弟弟": "dì di", "说": "shuō", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "床": "chuáng", "知": "zhī", "院": "yuàn", "外": "wài", "漂亮": "piào liang", "雪": "xuě", "喝": "hē", "可": "kě", "以": "yǐ", "四": "sì", "月": "yuè", "服务员": "fú wù yuán", "写": "xiě", "她们": "tā men", "同学们": "tóng xué men", "时": "shí", "点儿": "diǎn r", "黄": "Huáng", "哥哥": "gē ge", "妹妹": "mèi mei", "小猫": "xiǎo māo", "小狗": "xiǎo gǒu", "间": "jiān", "有时": "yǒu shí", "教": "jiào", "起": "qǐ", "样": "yàng", "面": "miàn", "得": "de", "比": "bǐ", "门": "mén", "笔": "bǐ", "条": "tiáo", "服": "fú", "鱼": "yú", "步": "bù", "运动": "yùn dòng", "动": "dòng", "进": "jìn", "儿": "ér", "红": "hóng", "绿": "lǜ", "网": "wǎng", "漂": "piào", "黑": "hēi", "包": "bāo", "颜": "yán", "进去": "jìn qù", "真好": "zhēn hǎo", "不快": "bú kuài", "半个": "bàn gè", "子": "zi", "什": "shén", "么": "me", "我的": "wǒ de", "你的": "nǐ de", "到了": "dào le", "练": "liàn", "把": "bǎ", "有时间": "yǒu shí jiān", "自": "zì", "准": "zhǔn", "很好": "hěn hǎo", "星": "xīng", "现": "xiàn", "喜": "xǐ", "欢": "huān", "期": "qī", "选": "xuǎn", "亮": "liàng", "去吧": "qù ba", "一点": "yì diǎn", "搬": "bān", "鞋": "xié", "熊猫": "xióng māo", "低": "dī", "程": "chéng", "物": "wù", "感": "gǎn", "都不": "dōu bù", "道": "dào", "练一练": "liàn yi liàn", "标准": "biāo zhǔn", "还有一把": "hái yǒu yì bǎ", "唱一唱": "chàng yi chàng", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "写一写": "xiě yi xiě", "乌": "wū", "龟": "guī", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "兔": "tù", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "怎": "zěn", "骆驼": "luò tuo", "蝴蝶": "hú dié", "蜜蜂": "mì fēng", "好了": "hǎo le", "铅": "qiān", "做的": "zuò de", "选一选": "xuǎn yi xuǎn",
      "要": "yào", "下雨": "xià yǔ", "要下雨了": "yào xià yǔ le", "雨": "yǔ", "下": "xià", "了": "le", "雨伞": "yǔ sǎn", "伞": "sǎn", "拿": "ná", "拿了": "ná le", "拿雨伞": "ná yǔ sǎn", "拿去": "ná qu",
      "蓝": "lán", "蓝色": "lán sè", "蓝色的": "lán sè de", "红色": "hóng sè", "红色的": "hóng sè de", "黄色": "huáng sè", "黄色的": "huáng sè de", "绿色": "lǜ sè", "绿色的": "lǜ sè de", "黑色": "hēi sè", "黑色的": "hēi sè de", "颜色": "yán sè", "色": "sè",
      "坏": "huài", "坏了": "huài le", "坏的": "huài de", "别": "bié", "别拿": "bié ná", "那个": "nà ge", "这个": "zhè ge", "哪一个": "nǎ yí gè", "花": "huā", "漂亮的": "piào liang de",
      "慢": "màn", "慢了": "màn le", "太慢了": "tài màn le", "慢一点儿": "màn yì diǎn r", "快一点儿": "kuài yì diǎn r", "一点儿": "yì diǎn r", "慢点儿": "màn diǎn r", "快": "kuài", "快车": "kuài chē", "开快车": "kāi kuài chē",
      "迟到": "chí dào", "迟": "chí", "到": "dào", "要迟到了": "yào chí dào le", "不会": "bú huì",
      "开得": "kāi de", "走得": "zǒu de", "开车": "kāi chē", "开": "kāi", "车": "chē", "走": "zǒu", "还": "hái", "还有": "hái yǒu", "比我": "bǐ wǒ", "不喜欢": "bù xǐ huan", "吧": "ba",
      "兔子": "tù zi", "乌龟": "wū guī", "动物们": "dòng wù men", "动物": "dòng wù", "早": "zǎo", "都": "dōu", "知道": "zhī dào", "燕子": "yàn zi", "水面": "shuǐ miàn", "低低": "dī dī", "飞": "fēi", "蚂蚁": "mǎ yǐ", "搬家": "bān jiā", "快快": "kuài kuài", "跑": "pǎo",
      "鱼儿": "yú ér", "跳跳跳": "tiào tiào tiào", "跳": "tiào", "大雨": "dà yǔ", "快下吧": "kuài xià ba", "做好": "zuò hǎo", "准备": "zhǔn bèi", "啦": "la",
      "乌龟的表": "wū guī de biǎo", "表": "biǎo", "快走": "kuài zǒu", "现在": "xiàn zài", "半个小时": "bàn ge xiǎo shí", "个小时": "ge xiǎo shí", "小时": "xiǎo shí", "啊": "à", "电影院": "diàn yǐng yuàn",
      "下雪": "xià xuě", "穿": "chuān", "衣服": "yī fu", "书包": "shū bāo", "关": "guān", "车门": "chē mén", "跑步": "pǎo bù", "运动鞋": "yùn dòng xié", "去外边": "qù wài bian", "外边": "wài bian", "喝水": "hē shuǐ",
      "请把": "qǐng bǎ", "四个": "sì gè", "椅子": "yǐ zi", "拿进去": "ná jìn qu", "也": "yě", "两个": "liǎng gè", "我都": "wǒ dōu", "铅笔": "qiān bǐ", "书包里": "shū bāo li", "自己": "zì jǐ", "面条": "miàn tiáo", "真好吃": "zhēn hǎo chī", "很多": "hěn duō",
      "我这儿": "wǒ zhè r", "一把": "yì bǎ", "能": "néng", "用": "yòng", "手机": "shǒu jī", "可以": "kě yǐ", "玩": "wán", "后": "hòu", "时间": "shí jiān", "迟到的": "chí dào de", "起床": "qǐ chuáng", "半": "bàn", "爷爷": "yé ye", "今天": "jīn tiān", "星期六": "xīng qī liù", "感冒": "gǎn mào", "上网": "shàng wǎng", "多": "duō", "好": "hǎo",
      "雨天": "yǔ tiān", "好的": "hǎo de", "喜欢": "xǐ huan", "妈妈说什么": "mā ma shuō shén me", "怎么样": "zěn me yàng", "开车开得怎么样": "kāi chē kāi de zěn me yàng", "很慢": "hěn màn", "很快": "hěn kuài", "不快也不慢": "bú kuài yě bú màn",
    },
    cast: { ...{
      mama: { zh: "妈妈", vi: "Mẹ", image: "../_cast/assets/img/face-yct-mama.webp", voice: "zh-CN-XiaoxiaoNeural" },
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
    },
      tuzi: { zh: "兔子", vi: "Thỏ", image: img("face-tuzi"), voice: "zh-CN-YunxiaNeural" },
      wugui: { zh: "乌龟", vi: "Rùa", image: img("face-wugui"), voice: "zh-CN-YunxiNeural" },
    },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "要下雨了", tone: "yào xià yǔ le", title: "Trời sắp mưa", say: "要下雨了，你拿雨伞了吗？", place: "Mây đen kéo đến. Minh Minh sắp ra khỏi nhà thì mẹ gọi với theo.", image: img("scene-1"), book: "Sách trang 38 và 39",
        dialogue: [["mama", "要下雨了，你拿雨伞了吗？", "Trời sắp mưa rồi, con cầm ô chưa?"], ["mingming", "拿了。", "Con cầm rồi ạ."], ["mama", "别拿蓝色的雨伞，那个坏了。", "Đừng cầm cái ô màu xanh lam, cái đó hỏng rồi."]],
        words: [
          w("雨伞", "yǔsǎn", "danh từ", "cái ô, cái dù", "umbrella", "vũ tản", "w-yusan", [["漂亮的雨伞", "chiếc ô đẹp"]]),
          w("拿", "ná", "động từ", "cầm, lấy", "take", "nã", "w-na", [["拿雨伞", "cầm ô"]]),
          w("蓝", "lán", "tính từ", "xanh lam (xanh da trời)", "blue", "lam", "w-lan", [["蓝色的花", "bông hoa màu xanh lam"]]),
          w("坏", "huài", "tính từ", "hỏng, xấu", "bad, broken", "hoại", "w-huai", [["雨伞坏了", "chiếc ô hỏng rồi"]]),
        ],
        grammar: [
          { title: "要……了: sắp … rồi", formula: ["要", "下雨", "了"], image: img("w-yusan"), vi: "Việc chưa xảy ra nhưng sắp xảy ra thì kẹp nó giữa 要 và 了.",
            arrows: [{ from: "下雨了。", to: "要下雨了。", why: "Thêm 要: mưa chưa rơi, sắp rơi." }, { from: "要下雨。", to: "要下雨了。", why: "Nhớ có 了 ở cuối câu.", fix: true }, { from: "要下雨了。", to: "要迟到了。", why: "Đổi việc ở giữa: sắp muộn rồi." }],
            ex: [["要下雨了，你拿雨伞了吗？", "Trời sắp mưa rồi, con cầm ô chưa?"]], build: [["要", "sắp"], ["下雨", "mưa"], ["了。", "rồi"]], buildVi: "Trời sắp mưa rồi." },
          { title: "别……: đừng …", formula: ["别", "拿", "蓝色的雨伞"], image: img("w-huai"), vi: "Muốn bảo ai đừng làm gì thì đặt 别 trước việc đó. Nói thêm lý do cho dễ nghe.",
            arrows: [{ from: "拿蓝色的雨伞。", to: "别拿蓝色的雨伞。", why: "Thêm 别 ở đầu: đừng cầm." }, { from: "别拿蓝色的雨伞。", to: "别拿蓝色的雨伞，那个坏了。", why: "Nói thêm vì sao." }],
            ex: [["别拿蓝色的雨伞，那个坏了。", "Đừng cầm cái ô màu xanh lam, cái đó hỏng rồi."]], build: [["别拿", "đừng cầm"], ["蓝色的", "màu xanh lam"], ["雨伞。", "cái ô"]], buildVi: "Đừng cầm cái ô màu xanh lam." },
        ],
        strokes: ["雨", "拿"],
      },
      {
        id: "2", time: "读一读 2", zh: "慢一点儿好", tone: "màn yì diǎn r hǎo", title: "Rùa lái xe chậm quá!", say: "要迟到了，快一点儿吧。", place: "Thỏ đi bộ, rùa lái ô tô. Thế mà thỏ còn nhanh hơn!", image: img("scene-2"), book: "Sách trang 39",
        dialogue: [["tuzi", "你开得太慢了，比我走得还慢。", "Cậu lái chậm quá, còn chậm hơn tớ đi bộ."], ["wugui", "慢一点儿好，慢一点儿好。", "Chậm một chút mới tốt, chậm một chút mới tốt."], ["tuzi", "要迟到了，快一点儿吧。", "Sắp muộn rồi, nhanh lên một chút đi."], ["wugui", "我不喜欢开快车。", "Tớ không thích lái xe nhanh."]],
        words: [
          w("慢", "màn", "tính từ", "chậm", "slow", "mạn", "w-man", [["太慢了", "chậm quá"], ["慢一点儿", "chậm một chút"]]),
          w("迟到", "chídào", "động từ", "đến muộn", "be late", "trì đáo", "w-chidao", [["要迟到了", "sắp muộn rồi"]]),
        ],
        grammar: [
          { title: "快一点儿, 慢一点儿: nhanh lên, chậm lại", formula: ["快", "一点儿", "吧"], image: img("w-man"), vi: "Muốn ai đó nhanh hơn hay chậm hơn một chút thì nói 快一点儿, 慢一点儿. Thêm 吧 cho nhẹ nhàng.",
            arrows: [{ from: "一点儿快吧。", to: "快一点儿吧。", why: "一点儿 đứng sau 快.", fix: true }, { from: "快一点儿吧。", to: "慢一点儿吧。", why: "Đổi 快 thành 慢: chậm lại." }],
            ex: [["要迟到了，快一点儿吧。", "Sắp muộn rồi, nhanh lên một chút đi."]], build: [["要迟到了，", "sắp muộn rồi"], ["快", "nhanh"], ["一点儿", "một chút"], ["吧。", "đi"]], buildVi: "Sắp muộn rồi, nhanh lên một chút đi." },
          { title: "开得太慢了: lái chậm quá", formula: ["你", "开得", "太慢了"], image: img("w-chidao"), vi: "Nói ai làm việc gì nhanh hay chậm: việc làm, rồi 得, rồi nhanh hay chậm.",
            arrows: [{ from: "你开太慢了。", to: "你开得太慢了。", why: "Sau 开 cần có 得.", fix: true }, { from: "你开得太慢了。", to: "你走得太慢了。", why: "Đổi 开 (lái xe) thành 走 (đi bộ)." }],
            ex: [["你开得太慢了，比我走得还慢。", "Cậu lái chậm quá, còn chậm hơn tớ đi bộ."]], build: [["你", "cậu"], ["开得", "lái"], ["太慢了。", "chậm quá"]], buildVi: "Cậu lái chậm quá." },
        ],
        strokes: ["慢", "快"],
      },
      {
        id: "3", time: "写一写", zh: "要去外边了", tone: "yào qù wài bian le", title: "Sắp … rồi, bạn … chưa?", say: "要去外边了，你喝水了吗？", place: "Bốn bức tranh, bốn việc sắp làm. Nhìn tranh, chọn chữ cái rồi nói một câu thật dài.", image: img("scene-3"), book: "Sách trang 40", words: [], grammar: [], strokes: ["要", "到"],
        match: { zh: "选一选", vi: "Chọn chữ cái hợp với tranh", note: "Nhìn tranh, bấm Nghe nếu cần, rồi chọn A, B, C hay D. Ví dụ trong sách: 要去外边了，你喝水了吗？",
          bank: [["A", null, "下雪、穿衣服", "tuyết rơi, mặc áo"], ["B", null, "迟到、拿书包", "đến muộn, cầm cặp"], ["C", null, "开车、关车门", "lái xe, đóng cửa xe"], ["D", null, "跑步、穿运动鞋", "chạy bộ, đi giày thể thao"]],
          items: [
            { kind: "pick", listen: true, image: img("choose-1"), lines: [["", "要迟到了，你拿书包了吗？"]], a: "B", vi: "Sắp muộn rồi, con cầm cặp chưa?", why: "Bố đưa bạn nhỏ đến cổng trường." },
            { kind: "pick", listen: true, image: img("choose-2"), lines: [["", "要下雪了，你穿衣服了吗？"]], a: "A", vi: "Sắp có tuyết rồi, bạn mặc áo ấm chưa?", why: "Ngoài cửa sổ gió lạnh thổi." },
            { kind: "pick", listen: true, image: img("choose-3"), lines: [["", "要跑步了，你穿运动鞋了吗？"]], a: "D", vi: "Sắp chạy bộ rồi, bạn đi giày thể thao chưa?", why: "Ba bạn đứng trên đường chạy." },
            { kind: "pick", listen: true, image: img("choose-4"), lines: [["", "要开车了，你关车门了吗？"]], a: "C", vi: "Sắp lái xe rồi, con đóng cửa xe chưa?", why: "Mẹ ngồi trong ô tô, sắp lái đi." },
          ] },
        maker: { zh: "要……了，你……了吗？", vi: "Ghép câu của bạn", note: "Chọn việc sắp đến và việc cần làm trước, rồi đọc câu cho bạn ngồi cạnh nghe.",
          rows: [{ vi: "Sắp …", opts: [["下雨", "下雨", "mưa"], ["去外边", "去外边", "ra ngoài"], ["迟到", "迟到", "muộn"], ["下雪", "下雪", "tuyết rơi"], ["跑步", "跑步", "chạy bộ"]] }, { vi: "Bạn … chưa?", opts: [["拿雨伞", "拿雨伞", "cầm ô"], ["喝水", "喝水", "uống nước"], ["拿书包", "拿书包", "cầm cặp"], ["穿衣服", "穿衣服", "mặc áo"], ["穿运动鞋", "穿运动鞋", "đi giày"]] }],
          out: ([a, b]) => { const V = { 下雨: "mưa", 去外边: "ra ngoài", 迟到: "muộn", 下雪: "có tuyết", 跑步: "chạy bộ", 拿雨伞: "cầm ô", 喝水: "uống nước", 拿书包: "cầm cặp", 穿衣服: "mặc áo ấm", 穿运动鞋: "đi giày thể thao" }; return [`要${a}了，你${b}了吗？`, `Sắp ${V[a]} rồi, bạn ${V[b]} chưa?`]; } },
      },
      {
        id: "4", time: "唱一唱", zh: "乌龟的表", tone: "wū guī de biǎo", title: "Bài vè và chiếc đồng hồ của rùa", say: "要下雨了，要下雨了，动物们早都知道了。", place: "Trời sắp mưa, các con vật biết cả rồi. Còn rùa thì… lại sắp muộn!", image: img("scene-4"), book: "Sách trang 40 và 41", words: [], grammar: [], strokes: ["坏", "表"],
        song: { zh: "要下雨了", vi: "Bài vè: Trời sắp mưa", image: img("song-chant"), act: "Đọc đến 飞 thì dang tay bay, đến 跑 thì chạy tại chỗ, đến 跳 thì nhảy lên.", note: "Đọc theo nhịp vỗ tay. Câu cuối cả lớp hô thật to.",
          lines: [["要下雨了，要下雨了，动物们早都知道了。", "Trời sắp mưa, trời sắp mưa, các con vật biết từ sớm rồi.", "Vỗ tay"], ["燕子水面低低飞，蚂蚁搬家快快跑，", "Chim én bay thấp trên mặt nước, đàn kiến chuyển nhà chạy thật nhanh,", "Bay và chạy"], ["鱼儿水面跳跳跳。", "Cá nhảy lên khỏi mặt nước, nhảy, nhảy, nhảy.", "Nhảy lên"], ["大雨大雨快下吧，我们都做好准备啦！", "Mưa to ơi, mưa to ơi, rơi nhanh đi, chúng mình chuẩn bị xong cả rồi!", "Hô to"]] },
        story: { zh: "乌龟的表", vi: "Chiếc đồng hồ của rùa", note: "Đọc truyện rồi đóng vai thỏ và rùa. Nhớ nhìn đồng hồ trên tường!", ask: "Đồng hồ của rùa chậm mấy tiếng? Nói với bạn: 我的表慢了1个小时。",
          pics: [{ image: img("story-1"), vi: "Trước cửa rạp chiếu phim", lines: [["tuzi", "要迟到了，快走！", "Sắp muộn rồi, đi nhanh lên!"]] }, { image: img("story-2"), vi: "Rùa xem đồng hồ", lines: [["wugui", "现在10点，还有半个小时。", "Bây giờ là 10 giờ, còn nửa tiếng nữa."]] }, { image: img("story-3"), vi: "Thỏ chỉ đồng hồ trên tường", lines: [["tuzi", "你的表坏了吧？现在11点！", "Đồng hồ của cậu hỏng rồi phải không? Bây giờ là 11 giờ!"]] }, { image: img("story-4"), vi: "Rùa gãi đầu", lines: [["wugui", "啊？我的表慢了1个小时。", "Hả? Đồng hồ của tớ chậm mất 1 tiếng."], ["tuzi", "你走得慢，你的表也走得慢！", "Cậu đi chậm, đồng hồ của cậu cũng chạy chậm!"]] }] },
      },
      {
        id: "5", time: "练一练", zh: "我的雨伞坏了", tone: "wǒ de yǔ sǎn huài le", title: "Làm bài trong sách", say: "我的雨伞坏了。", place: "Ngoài trời mưa rồi. Ngồi trong nhà làm bài kiểm tra trong sách nào.", image: img("scene-5"), book: "Sách trang 42", words: [], grammar: [], strokes: ["蓝"],
        test: { note: "Câu 1 đến 4: nghe rồi chọn hình. Câu 5 đến 8 ở phần Đọc rồi chọn từ ngay dưới.", bank: [["A", img("test-a"), null, "cây bút chì"], ["B", img("test-b"), null, "bát mì"], ["C", img("test-c"), null, "dãy ghế"], ["D", img("test-d"), null, "ô đỏ và ô đen"]],
          items: [
            { kind: "pick", listen: true, lines: [["b", "请把这四个椅子拿进去。"], ["a", "坏的也拿吗？"]], a: "C", vi: "Mang bốn cái ghế này vào trong nhé. Cái hỏng cũng mang à?", why: "Hình C là những chiếc ghế." },
            { kind: "pick", listen: true, lines: [["b", "红色和黑色的雨伞，你喜欢哪一个？"], ["a", "这两个颜色我都不喜欢，我喜欢蓝色的。"]], a: "D", vi: "Ô đỏ và ô đen, bạn thích cái nào? Hai màu này tớ đều không thích, tớ thích màu xanh lam.", why: "Hình D là ô đỏ và ô đen." },
            { kind: "pick", listen: true, lines: [["b", "我的铅笔坏了，你还有铅笔吗？"], ["a", "有，在书包里，你自己拿吧。"]], a: "A", vi: "Bút chì của tớ hỏng rồi, cậu còn bút chì không? Có, ở trong cặp, cậu tự lấy nhé.", why: "Hình A là cây bút chì." },
            { kind: "pick", listen: true, lines: [["b", "你做的面条真好吃。"], ["a", "慢点儿吃，还有很多。"]], a: "B", vi: "Mì bạn nấu ngon thật. Ăn chậm thôi, còn nhiều lắm.", why: "Hình B là bát mì." },
          ] },
        gaps: [
          { lines: [["a", "我的雨伞___了。"], ["b", "我这儿还有一把，你拿去吧。"]], o: ["好", "坏", "多"], a: "坏", vi: "Ô của tớ hỏng rồi. Tớ còn một cái, cậu cầm đi." },
          { lines: [["a", "我能用你的手机吗？"], ["b", "可以。你自己去___吧。"]], o: ["玩", "开", "拿"], a: "拿", vi: "Tớ dùng điện thoại của cậu được không? Được. Cậu tự đi lấy nhé." },
          { lines: [["a", "你的车开得太___了，快一点儿吧。"], ["b", "还有时间，不会迟到的。"]], o: ["慢", "快", "后"], a: "慢", vi: "Cậu lái xe chậm quá, nhanh lên một chút đi. Còn thời gian, không muộn đâu." },
          { lines: [["a", "快起床，7点半了，要___了。"], ["b", "爷爷，今天是星期六。"]], o: ["感冒", "迟到", "上网"], a: "迟到", vi: "Dậy mau, 7 giờ rưỡi rồi, sắp muộn rồi. Ông ơi, hôm nay là thứ Bảy mà." },
        ],
        tricky: [["ch", "chí", "Uốn lưỡi, bật hơi mạnh, giọng đi lên.", "迟"], ["s", "sǎn", "Đầu lưỡi sau răng, không uốn, giọng xuống rồi lên.", "伞"], ["ü", "yǔ", "Tròn môi như “u” mà đọc “i”, giọng xuống rồi lên.", "雨"], ["h", "huài", "Hơi ra từ cổ họng, giọng rơi.", "坏"]],
      },
    ],
    walk: { intro: "Đi qua sáu vũng nước. Nói đúng câu thì nhảy qua được, chân vẫn khô ráo.", got: "Nhảy qua rồi!", all: "Qua cả sáu vũng nước, giày vẫn khô!", some: "Qua được {n} vũng nước rồi. Đi thêm một vòng cho đủ sáu nhé.",
      stops: [
        { time: "1", vi: "Trời sắp mưa. Nhắc bạn cầm ô.", a: "要下雨了，你拿雨伞了吗？", o: ["下雨了，你喝水了吗？", "要下雨，你拿雨伞吗？"] }, { time: "2", vi: "Ô xanh lam hỏng rồi. Bảo bạn đừng cầm.", a: "别拿蓝色的雨伞，那个坏了。", o: ["拿蓝色的雨伞，那个坏了。", "别拿红色的雨伞，那个好了。"] }, { time: "3", vi: "Rùa lái xe chậm quá.", a: "你开得太慢了。", o: ["你开太慢了。", "你开得太快了。"] },
        { time: "4", vi: "Sắp muộn rồi, giục bạn nhanh lên.", a: "要迟到了，快一点儿吧。", o: ["要迟到了，慢一点儿吧。", "迟到了，一点儿快吧。"] }, { time: "5", vi: "Rùa không thích lái xe nhanh.", a: "我不喜欢开快车。", o: ["我喜欢开快车。", "我不喜欢开车快。"] }, { time: "6", vi: "Đồng hồ của rùa chậm một tiếng.", a: "我的表慢了1个小时。", o: ["我的表快了1个小时。", "我的表坏了半个小时。"] },
      ] },
    cando: [["Nói việc sắp xảy ra", "要下雨了。"], ["Nhắc ai mang đồ", "你拿雨伞了吗？"], ["Bảo ai đừng làm", "别拿蓝色的雨伞。"], ["Giục nhanh lên", "快一点儿吧。"], ["Nói ai làm nhanh hay chậm", "你开得太慢了。"]],
    questions: [
      mc("1", "Mẹ nói gì khi mây đen kéo đến?", "要下雨了。", ["要迟到了。", "下雪了。"]), mc("1", "Mẹ bảo đừng cầm ô màu gì?", "蓝色的", ["红色的", "黑色的"], "别拿蓝色的雨伞，那个坏了。"), or("1", "Xếp câu: Trời sắp mưa rồi.", ["要", "下雨", "了。"]), li("1", "雨伞", "雨伞", ["下雨", "蓝色"]), tn("1", "拿", "ná", ["nā", "nà"]), tf("1", "Cái ô màu xanh lam bị hỏng.", "Đúng", "那个坏了。"),
      mc("2", "乌龟开车开得怎么样？", "很慢", ["很快", "不快也不慢"], "你开得太慢了。"), mc("2", "Thỏ giục rùa thế nào?", "快一点儿吧。", ["慢一点儿吧。", "别开车。"]), or("2", "Xếp câu: Sắp muộn rồi.", ["要", "迟到", "了。"]), li("2", "迟到", "迟到", ["知道", "慢了"]), tn("2", "慢", "màn", ["mán", "mǎn"]), tf("2", "Rùa thích lái xe nhanh.", "Sai", "我不喜欢开快车。"),
      mc("3", "Ba bạn sắp chạy bộ. Nói gì?", "要跑步了，你穿运动鞋了吗？", ["要下雪了，你穿衣服了吗？", "要开车了，你关车门了吗？"]), mc("3", "要迟到了，你___了吗？", "拿书包", ["下雪", "跑步"]), or("3", "Xếp câu: Sắp ra ngoài rồi, bạn uống nước chưa?", ["要去外边了，", "你", "喝水", "了吗？"]), li("3", "书包", "书包", ["雨伞", "衣服"]), tn("3", "要", "yào", ["yāo", "yǎo"]),
      mc("4", "Trong bài vè, con gì bay thấp trên mặt nước?", "燕子", ["蚂蚁", "鱼儿"]), mc("4", "Đồng hồ của rùa chỉ mấy giờ?", "10点", ["11点", "7点"]), tf("4", "Lúc đó thật ra là 11 giờ.", "Đúng", "现在11点！"), or("4", "Xếp câu: Đồng hồ của cậu hỏng rồi phải không?", ["你的表", "坏了", "吧？"]), li("4", "蚂蚁", "蚂蚁", ["燕子", "鱼儿"]), mc("4", "Cuối truyện thỏ nói gì?", "你走得慢，你的表也走得慢！", ["你走得快，你的表也走得快！", "你的表很好！"]),
      mc("5", "我的雨伞___了。我这儿还有一把，你拿去吧。", "坏", ["好", "多"]), mc("5", "你的车开得太___了，快一点儿吧。", "慢", ["快", "后"]), mc("5", "快起床，7点半了，要___了。", "迟到", ["感冒", "上网"]), li("5", "椅子", "椅子", ["铅笔", "面条"]), tf("5", "“慢点儿吃” là bảo ăn chậm thôi.", "Đúng"),
    ],
    extraSay: [
      "我的雨伞坏了。", "我这儿还有一把，你拿去吧。", "我能用你的手机吗？", "可以。你自己去拿吧。", "你的车开得太慢了，快一点儿吧。", "还有时间，不会迟到的。", "快起床，7点半了，要迟到了。", "爷爷，今天是星期六。",
      ...["红色", "黄色", "绿色"].flatMap((c) => [`我拿${c}的雨伞。`, `我喜欢${c}的雨伞。`]), "我喜欢蓝色的雨伞。", "好。", "你开得太快了，慢一点儿吧！", "不快也不慢，很好！", "你开得太慢了，快一点儿吧！",
    ],
  };
})();
