/* YCT 4 (YCT标准教程 4), Lesson 8: 要下雨了。 All content of the review page and the presentation. Source: book pages 38–42,
   test scripts and answers at the back of the book. For children of about 6 to 10. The unit's own game: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct4-lesson8-umbrellas", course: "YCT 4", lesson: "Bài 8", kit: "yct", digits: true,
      title: "要下雨了。", titlePy: "Yào xià yǔ le", titleVi: "Sắp mưa rồi.", hero: "要下雨了。", heroPy: "yào xià yǔ le",
      line: "Nghe mẹ dặn lấy ô nào, đừng lấy ô nào, rồi chọn cho đúng.",
      about: "Nói sắp xảy ra chuyện gì với 要……了, dặn đừng với 别, chê 太慢了, giục 快一点儿. Trang làm theo khung cửa sổ ngày mưa: giá ô nhiều màu, bài vè con vật báo mưa, ghép câu 要……了，你……了吗 và truyện 乌龟的表.",
      theme: "#1c6b80", navLabel: "Những giọt mưa", startLabel: "Ra khỏi nhà", home: "../../index.html",
    },
    design: { concept: "looking out of the window on a rainy day", navigation: "drops running along the window sill", signature: "take the right umbrella from the stand after listening to mother", fonts: ["Gluten", "LXGW WenKai GB", "Andika"], palette: ["#1c6b80", "#12303b", "#e6f3f5", "#ff9d86", "#f6c945"] },
    hero: { image: img("hero"), focus: "50% 40%" },
    colors: [["红色", "đỏ", "#d8412f"], ["黄色", "vàng", "#f6c945"], ["蓝色", "xanh dương", "#2f6fc0"], ["绿色", "xanh lá", "#3f9a4c"], ["白色", "trắng", "#ffffff"], ["黑色", "đen", "#2b2f36"]],
    lexicon: {
      /* earlier lessons */ "迟": "chí", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "白": "Bái", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "是": "shì", "很": "hěn", "七": "qī", "一": "yī", "几": "jǐ", "请": "qǐng", "的": "de", "这": "zhè", "哪": "nǎ", "吗": "ma", "太": "tài", "十": "shí", "一个": "yí gè", "有": "yǒu", "个": "gè", "两": "liǎng", "书": "shū", "六": "liù", "今天": "jīn tiān", "今": "jīn", "会": "huì", "真": "zhēn", "去": "qù", "怎么": "zěn me", "机": "jī", "手": "shǒu", "明": "míng", "点": "diǎn", "吧": "ba", "在": "zài", "能": "néng", "那": "nà", "边": "biān", "这儿": "zhè r", "售货员": "shòu huò yuán", "钱": "qián", "衣服": "yī fu", "穿": "chuān", "水": "shuǐ", "衣": "yī", "我们": "wǒ men", "还": "hái", "和": "hé", "爸爸": "bà ba", "星期": "xīng qī", "做": "zuò", "里": "li", "上": "shàng", "到": "dào", "医生": "yī shēng", "读": "dú", "车": "chē", "弟弟": "dì di", "睡觉": "shuì jiào", "睡": "shuì", "说": "shuō", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "觉": "jiào", "床": "chuáng", "知": "zhī", "半": "bàn", "下": "xià", "外": "wài", "雨": "yǔ", "了": "le", "雪": "xuě", "一点儿": "yì diǎn r", "喝": "hē", "可": "kě", "以": "yǐ", "四": "sì", "月": "yuè", "服务员": "fú wù yuán", "都": "dōu", "早": "zǎo", "她们": "tā men", "同学们": "tóng xué men", "哪个": "nǎ ge", "时": "shí", "点儿": "diǎn r", "黄": "Huáng", "哥哥": "gē ge", "妹妹": "mèi mei", "说一说": "shuō yi shuō", "现在": "xiàn zài", "事": "shì", "小猫": "xiǎo māo", "小狗": "xiǎo gǒu", "间": "jiān", "有时": "yǒu shí", "教": "jiào", "走": "zǒu", "起": "qǐ", "样": "yàng", "面": "miàn", "得": "de", "比": "bǐ", "门": "mén", "笔": "bǐ", "题": "tí", "做好": "zuò hǎo", "色": "sè", "条": "tiáo", "服": "fú", "鱼": "yú", "步": "bù", "跑": "pǎo", "运动": "yùn dòng", "动": "dòng", "进": "jìn", "很慢": "hěn màn", "很快": "hěn kuài", "儿": "ér", "红": "hóng", "绿": "lǜ", "网": "wǎng", "漂": "piào", "一个小时": "yí gè xiǎo shí", "跳": "tiào", "舞": "wǔ", "黑": "hēi", "包": "bāo", "跳舞": "tiào wǔ", "小鸟": "xiǎo niǎo", "做题": "zuò tí", "有雨": "yǒu yǔ", "颜": "yán", "真好": "zhēn hǎo", "不快": "bú kuài", "半个": "bàn gè", "子": "zi", "什": "shén", "么": "me", "我的": "wǒ de", "你的": "nǐ de", "到了": "dào le", "练": "liàn", "有时间": "yǒu shí jiān", "故事": "gù shi", "书包里": "shū bāo li", "讲": "jiǎng", "自": "zì", "准": "zhǔn", "星": "xīng", "现": "xiàn", "几点": "jǐ diǎn", "喜": "xǐ", "欢": "huān", "期": "qī", "选": "xuǎn", "关": "guān", "亮": "liàng", "去吧": "qù ba", "伞": "sǎn", "一点": "yì diǎn", "搬": "bān", "鞋": "xié", "熊猫": "xióng māo", "动物": "dòng wù", "不下雨": "bú xià yǔ", "红色的": "hóng sè de", "低": "dī", "程": "chéng", "物": "wù", "感": "gǎn", "都不": "dōu bù", "道": "dào", "七点": "qī diǎn", "练一练": "liàn yi liàn", "标准": "biāo zhǔn", "还有一把": "hái yǒu yì bǎ", "怎么了": "zěn me le", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "乌": "wū", "龟": "guī", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "兔": "tù", "猪": "zhū", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "怎": "zěn", "骆驼": "luò tuo", "蝴蝶": "hú dié", "蜜蜂": "mì fēng", "好了": "hǎo le", "铅": "qiān", "做的": "zuò de", "选一选": "xuǎn yi xuǎn", "什么颜色": "shén me yán sè", "四个": "sì gè", "做什么": "zuò shén me", "己": "jǐ", "孙悟空": "sūn wù kōng", "超人": "chāo rén", "机器人": "jī qì rén", "小猴子": "xiǎo hóu zi", "大明": "dà míng", "狐狸": "hú li", "快走": "kuài zǒu", "有一点儿": "yǒu yì diǎ nr",
      "要": "yào", "下雨": "xià yǔ", "下雪": "xià xuě", "雨伞": "yǔ sǎn", "拿": "ná", "拿雨伞": "ná yǔ sǎn", "蓝": "lán", "蓝色": "lán sè", "坏": "huài", "坏了": "huài le", "慢": "màn", "太慢": "tài màn", "慢一点儿": "màn yì diǎ nr", "快一点儿": "kuài yì diǎ nr", "迟到": "chí dào", "别": "bié", "那个": "nà ge", "漂亮": "piào liang", "花": "huā", "开得": "kāi de", "走得": "zǒu de", "还慢": "hái màn", "喜欢": "xǐ huan", "快车": "kuài chē", "乌龟": "wū guī", "兔子": "tù zi", "怎么样": "zěn me yàng", "妈妈": "mā ma", "动物们": "dòng wù men", "早都": "zǎo dōu", "知道": "zhī dào", "燕子": "yàn zi", "水面": "shuǐ miàn", "低低": "dī dī", "飞": "fēi", "蚂蚁": "mǎ yǐ", "搬家": "bān jiā", "快快": "kuài kuài", "鱼儿": "yú ér", "跳跳跳": "tiào tiào tiào", "大雨": "dà yǔ", "快下吧": "kuài xià ba", "准备": "zhǔn bèi", "啦": "la", "外边": "wài bian", "喝水": "hē shuǐ", "穿衣服": "chuān yī fu", "书包": "shū bāo", "开车": "kāi chē", "关车门": "guān chē mén", "跑步": "pǎo bù", "运动鞋": "yùn dòng xié", "红色": "hóng sè", "黄色": "huáng sè", "绿色": "lǜ sè", "白色": "bái sè", "黑色": "hēi sè", "表": "biǎo", "十点": "shí diǎn", "还有": "hái yǒu", "半个小时": "bàn gè xiǎo shí", "小时": "xiǎo shí", "啊": "à", "慢了": "màn le", "也": "yě", "把": "bǎ", "这四个": "zhè sì gè", "椅子": "yǐ zi", "进去": "jìn qù", "哪一个": "nǎ yí gè", "两个": "liǎng gè", "颜色": "yán sè", "铅笔": "qiān bǐ", "自己": "zì jǐ", "面条": "miàn tiáo", "好吃": "hǎo chī", "慢点儿": "màn diǎ nr", "很多": "hěn duō", "我这儿": "wǒ zhè r", "一把": "yì bǎ", "拿去": "ná qù", "手机": "shǒu jī", "用": "yòng", "可以": "kě yǐ", "玩": "wán", "开": "kāi", "快": "kuài", "后": "hòu", "时间": "shí jiān", "不会": "bú huì", "起床": "qǐ chuáng", "七点半": "qī diǎn bàn", "爷爷": "yé ye", "星期六": "xīng qī liù", "感冒": "gǎn mào", "上网": "shàng wǎng", "好": "hǎo", "多": "duō", "下雨天": "xià yǔ tiān", "雨天": "yǔ tiān", "天": "tiān", "存钱罐": "cún qián guàn", "小猪": "xiǎo zhū",
    },
    cast: { ...{
      mama: { zh: "妈妈", vi: "Mẹ", image: "../_cast/assets/img/face-yct-mama.webp", voice: "zh-CN-XiaoxiaoNeural" },
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
    }, tuzi: { zh: "兔子", vi: "Thỏ", image: img("face-tuzi"), voice: "zh-CN-YunxiaNeural" }, wugui: { zh: "乌龟", vi: "Rùa", image: img("face-wugui"), voice: "zh-CN-YunjianNeural" } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "你拿雨伞了吗", tone: "nǐ ná yǔ sǎn le ma", title: "Mang ô chưa con?", say: "要下雨了，你拿雨伞了吗？", place: "Mây đen kéo tới. Mẹ mở cửa sổ gọi với theo Minh Minh.", image: img("scene-1"), book: "Sách trang 38 và 39",
        dialogue: [["mama", "要下雨了，你拿雨伞了吗？", "Sắp mưa rồi, con mang ô chưa?"], ["mingming", "拿了。", "Con mang rồi ạ."], ["mama", "别拿蓝色的雨伞，那个坏了。", "Đừng lấy cái ô màu xanh dương, cái đó hỏng rồi."]],
        words: [
          w("雨伞", "yǔsǎn", "danh từ", "ô, dù", "umbrella", "vũ tản", "w-yusan", [["漂亮的雨伞", "cái ô đẹp"]]),
          w("拿", "ná", "động từ", "cầm, lấy, mang", "to take", "nã", "w-na", [["拿雨伞", "mang ô"]]),
          w("蓝", "lán", "tính từ", "xanh dương", "blue", "lam", "w-lan", [["蓝色的花", "hoa màu xanh dương"]]),
          w("坏", "huài", "tính từ", "hỏng", "bad, broken", "hoại", "w-huai", [["雨伞坏了", "ô hỏng rồi"]]),
        ],
        grammar: [
          { title: "要……了: sắp … rồi", formula: ["要", "下雨", "了"], image: img("w-na"), vi: "Việc sắp xảy ra ngay: đặt nó vào giữa 要 và 了.",
            arrows: [{ from: "下雨了。", to: "要下雨了。", why: "下雨了: đang mưa rồi. 要下雨了: sắp mưa." }, { from: "要下雨。", to: "要下雨了。", why: "Nhớ có 了 ở cuối.", fix: true }],
            ex: [["要下雨了，你拿雨伞了吗？", "Sắp mưa rồi, bạn mang ô chưa?"]], build: [["要", "sắp"], ["下雪", "tuyết rơi"], ["了。", "rồi"]], buildVi: "Tuyết sắp rơi rồi." },
          { title: "别拿……: đừng lấy", formula: ["别", "拿", "蓝色的雨伞"], image: img("w-huai"), vi: "Dặn ai đừng làm gì: đặt 别 trước động từ.",
            arrows: [{ from: "拿蓝色的雨伞。", to: "别拿蓝色的雨伞。", why: "Thêm 别: đừng lấy." }, { from: "雨伞坏。", to: "雨伞坏了。", why: "Hỏng rồi: thêm 了.", fix: true }],
            ex: [["别拿蓝色的雨伞，那个坏了。", "Đừng lấy cái ô xanh dương, cái đó hỏng rồi."]], build: [["别", "đừng"], ["拿", "lấy"], ["我的", "của tớ"], ["雨伞。", "cái ô"]], buildVi: "Đừng lấy ô của tớ." },
        ],
        maker: { zh: "下雨天", vi: "Bạn có thích trời mưa không?", note: "Hỏi bạn bên cạnh: 你喜欢下雨天吗？你喜欢什么颜色的雨伞？",
          rows: [{ vi: "Trời mưa", opts: [["喜欢", "喜欢", "thích"], ["不喜欢", "不喜欢", "không thích"]] }, { vi: "Ô màu gì", opts: [["红色", "红色", "đỏ"], ["黄色", "黄色", "vàng"], ["蓝色", "蓝色", "xanh dương"], ["绿色", "绿色", "xanh lá"]] }],
          out: ([a, b]) => [`我${a}下雨天，我喜欢${b}的雨伞。`, `Tớ ${{ "喜欢": "thích", "不喜欢": "không thích" }[a]} trời mưa, tớ thích ô màu ${{ "红色": "đỏ", "黄色": "vàng", "蓝色": "xanh dương", "绿色": "xanh lá" }[b]}.`] },
        strokes: ["雨", "拿"],
      },
      {
        id: "2", time: "读一读 2", zh: "乌龟开车", tone: "wū guī kāi chē", title: "Rùa lái xe hơi", say: "慢一点儿好，慢一点儿好。", place: "Thỏ đi bộ mà vượt cả chiếc xe hơi. Ai lái mà chậm thế kia?", image: img("scene-2"), book: "Sách trang 38 và 39",
        dialogue: [["tuzi", "你开得太慢了，比我走得还慢。", "Bạn lái chậm quá, còn chậm hơn tớ đi bộ."], ["wugui", "慢一点儿好，慢一点儿好。", "Chậm một chút mới tốt, chậm một chút mới tốt."], ["tuzi", "要迟到了，快一点儿吧。", "Sắp muộn rồi, nhanh lên một chút đi."], ["wugui", "我不喜欢开快车。", "Tớ không thích lái xe nhanh."]],
        words: [
          w("慢", "màn", "tính từ", "chậm", "slow", "mạn", "w-man", [["太慢", "chậm quá"], ["慢一点儿", "chậm một chút"]]),
          w("迟到", "chídào", "động từ", "đến muộn", "to be late", "trì đáo", "w-chidao", [["要迟到了", "sắp muộn rồi"]]),
        ],
        grammar: [
          { title: "开得太慢: lái chậm quá", formula: ["你", "开", "得", "太慢了"], image: img("w-man"), vi: "Khen chê ai làm việc gì thế nào: động từ + 得 + nhận xét.",
            arrows: [{ from: "你开太慢了。", to: "你开得太慢了。", why: "Giữa 开 và nhận xét phải có 得.", fix: true }, { from: "你开得很慢。", to: "你开得比我走得还慢。", why: "So sánh: 比……还慢, còn chậm hơn cả…" }],
            ex: [["你开得太慢了，比我走得还慢。", "Bạn lái chậm quá, còn chậm hơn tớ đi bộ."]], build: [["乌龟", "rùa"], ["走", "đi"], ["得", "thì"], ["很慢。", "rất chậm"]], buildVi: "Rùa đi rất chậm." },
          { title: "快一点儿吧: nhanh lên một chút", formula: ["快", "一点儿", "吧"], image: img("w-chidao"), vi: "一点儿 đứng sau 快, 慢: hơn một chút. Đừng lẫn với 有一点儿慢 (hơi chậm).",
            arrows: [{ from: "一点儿快吧。", to: "快一点儿吧。", why: "一点儿 đứng sau 快.", fix: true }],
            ex: [["要迟到了，快一点儿吧。", "Sắp muộn rồi, nhanh lên một chút đi."]], build: [["要", "sắp"], ["迟到了，", "muộn rồi"], ["快", "nhanh"], ["一点儿吧。", "một chút đi"]], buildVi: "Sắp muộn rồi, nhanh lên một chút đi." },
        ],
        game: { zh: "小猪存钱罐", vi: "Tô màu heo đất", how: ["Thầy cô phát giấy vẽ sáu chú heo đất, mỗi chú mang một từ mới.", "Nghe thầy cô đọc từ nào thì tô màu chú heo mang từ đó.", "Hết giờ, bạn nào tô đúng nhiều heo nhất thì thắng."], say: [["雨伞", "ô"], ["迟到", "đến muộn"], ["蓝色", "màu xanh dương"], ["拿", "lấy"], ["坏了", "hỏng rồi"]] },
        strokes: ["慢", "快"],
      },
      {
        id: "3", time: "说一说", zh: "动物早知道", tone: "dòng wù zǎo zhī dào", title: "Con vật báo mưa", say: "动物们早都知道了。", place: "Chim én bay thấp, kiến chạy vội, cá nhảy lên. Chúng biết điều gì đó!", image: img("scene-3"), book: "Sách trang 40", words: [], grammar: [], strokes: ["下", "坏"],
        song: { zh: "要下雨了", vi: "Sắp mưa rồi", image: img("song-1"), note: "Vừa đọc vè vừa làm động tác con vật.", act: "Ai làm chim én, ai làm kiến, ai làm cá?",
          lines: [["要下雨了，要下雨了，", "Sắp mưa rồi, sắp mưa rồi,", "chỉ lên trời"], ["动物们早都知道了。", "các con vật đã biết từ sớm."], ["燕子水面低低飞，", "Chim én bay là là trên mặt nước,", "dang tay bay thấp"], ["蚂蚁搬家快快跑，", "kiến dọn nhà chạy thật nhanh,", "chạy tại chỗ"], ["鱼儿水面跳跳跳。", "cá nhảy nhảy trên mặt nước.", "nhảy lên"], ["大雨大雨快下吧，", "Mưa ơi mưa ơi mau xuống đi,"], ["我们都做好准备啦！", "chúng tớ chuẩn bị xong cả rồi!", "mở ô ra"]] },
        match: { zh: "选一选", vi: "Chọn từ hợp với tranh", note: "Mỗi tranh hợp với một cặp từ.", bank: [["A", null, "下雪、穿衣服", "tuyết rơi, mặc quần áo"], ["B", null, "迟到、拿书包", "đến muộn, cầm cặp"], ["C", null, "开车、关车门", "lái xe, đóng cửa xe"], ["D", null, "跑步、穿运动鞋", "chạy bộ, đi giày thể thao"]],
          items: [{ kind: "pick", image: img("match-1"), lines: [["", "___"]], a: "B", why: "Cổng trường sắp đóng rồi." }, { kind: "pick", image: img("match-2"), lines: [["", "___"]], a: "A", why: "Trời lạnh, gọi điện dặn mặc ấm." }, { kind: "pick", image: img("match-3"), lines: [["", "___"]], a: "D", why: "Ba bạn đứng trên đường chạy." }, { kind: "pick", image: img("match-4"), lines: [["", "___"]], a: "C", why: "Hai mẹ con ngồi trong xe." }] },
      },
      {
        id: "4", time: "讲故事", zh: "乌龟的表", tone: "wū guī de biǎo", title: "Chiếc đồng hồ của rùa", say: "你的表也走得慢！", place: "Rạp phim sắp mở màn. Rùa nhìn đồng hồ, chẳng vội gì cả…", image: img("scene-4"), book: "Sách trang 40 và 41", words: [], grammar: [], strokes: ["迟", "到"],
        story: { zh: "乌龟的表", vi: "Chiếc đồng hồ của rùa", note: "Đọc rồi đóng vai thỏ và rùa. Rùa nhớ nói thật chậm!", ask: "Phim bắt đầu lúc mấy giờ? Rùa và thỏ tới muộn bao lâu?",
          pics: [{ image: img("story-1"), vi: "Thỏ giục rùa", lines: [["tuzi", "要迟到了，快走！", "Sắp muộn rồi, đi nhanh lên!"]] }, { image: img("story-2"), vi: "Rùa xem đồng hồ", lines: [["wugui", "现在10点，还有半个小时。", "Bây giờ mười giờ, còn nửa tiếng nữa."]] }, { image: img("story-3"), vi: "Thỏ chỉ đồng hồ treo tường", lines: [["tuzi", "你的表坏了吧？现在11点！", "Đồng hồ của bạn hỏng rồi à? Bây giờ mười một giờ rồi!"]] }, { image: img("story-4"), vi: "Rùa ôm đầu", lines: [["wugui", "啊？我的表慢了1个小时。", "Hả? Đồng hồ của tớ chậm mất một tiếng."], ["tuzi", "你走得慢，你的表也走得慢！", "Bạn đi chậm, đồng hồ của bạn cũng chạy chậm!"]] }] },
        maker: { zh: "要……了，你……了吗？", vi: "Nhắc bạn trước khi đi", note: "Chọn hai ô hợp nhau rồi đọc to.", no: "Hai việc này chưa hợp nhau. Chọn lại nhé.",
          rows: [{ vi: "Sắp có chuyện gì", opts: [["去外边", "去外边", "ra ngoài"], ["下雪", "下雪", "tuyết rơi"], ["迟到", "迟到", "muộn"], ["开车", "开车", "lái xe"], ["跑步", "跑步", "chạy bộ"]] }, { vi: "Bạn làm việc này chưa", opts: [["喝水", "喝水", "uống nước"], ["穿衣服", "穿衣服", "mặc quần áo"], ["拿书包", "拿书包", "cầm cặp"], ["关车门", "关车门", "đóng cửa xe"], ["穿运动鞋", "穿运动鞋", "đi giày thể thao"]] }],
          out: ([a, b]) => ({ "去外边": "喝水 穿衣服 拿书包 穿运动鞋", "下雪": "穿衣服", "迟到": "拿书包 穿衣服", "开车": "关车门 喝水", "跑步": "穿运动鞋 喝水" }[a].split(" ").includes(b) ? [`要${a}了，你${b}了吗？`, `Sắp ${{ "去外边": "ra ngoài", "下雪": "có tuyết", "迟到": "muộn", "开车": "lái xe đi", "跑步": "chạy" }[a]} rồi, bạn ${{ "喝水": "uống nước", "穿衣服": "mặc quần áo", "拿书包": "cầm cặp", "关车门": "đóng cửa xe", "穿运动鞋": "đi giày thể thao" }[b]} chưa?`] : null) },
      },
      {
        id: "5", time: "练一练", zh: "做题", tone: "zuò tí", title: "Mưa rơi, mình làm bài", say: "还有时间，不会迟到的。", place: "Ngoài kia mưa tí tách, trong nhà đèn ấm. Còn thời gian, làm tám câu nhé!", image: img("scene-5"), book: "Sách trang 42", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi chọn hình. Câu 5 đến 8: chọn từ điền vào chỗ trống.", bank: [["A", img("test-a"), null, "bút chì"], ["B", img("test-b"), null, "đĩa mì"], ["C", img("test-c"), null, "bốn chiếc ghế, một chiếc bị đổ"], ["D", img("test-d"), null, "ô đỏ và ô đen"]],
          items: [
            { kind: "pick", listen: true, lines: [["b", "请把这四个椅子拿进去。"], ["a", "坏的也拿吗？"]], a: "C", vi: "Mang bốn chiếc ghế này vào giúp nhé. Chiếc hỏng cũng mang à?", why: "Nghe chữ 椅子." }, { kind: "pick", listen: true, lines: [["b", "红色和黑色的雨伞，你喜欢哪一个？"], ["a", "这两个颜色我都不喜欢，我喜欢蓝色的。"]], a: "D", vi: "Ô đỏ và ô đen, bạn thích cái nào? Hai màu này tớ đều không thích, tớ thích màu xanh dương.", why: "Trong hình có ô đỏ và ô đen." }, { kind: "pick", listen: true, lines: [["b", "我的铅笔坏了，你还有铅笔吗？"], ["a", "有，在书包里，你自己拿吧。"]], a: "A", vi: "Bút chì của tớ hỏng rồi, bạn còn bút chì không? Có, trong cặp, bạn tự lấy nhé.", why: "铅笔: bút chì." }, { kind: "pick", listen: true, lines: [["b", "你做的面条真好吃。"], ["a", "慢点儿吃，还有很多。"]], a: "B", vi: "Mì bạn nấu ngon thật. Ăn từ từ thôi, còn nhiều lắm.", why: "面条: mì." },
            { kind: "abc", read: true, lines: [["a", "我的雨伞___了。"], ["b", "我这儿还有一把，你拿去吧。"]], opts: ["好", "坏", "多"], a: "B", vi: "Ô của tớ hỏng rồi. Tớ còn một cái đây, bạn cầm lấy đi.", why: "Hỏng thì mới cần cái khác." }, { kind: "abc", read: true, lines: [["a", "我能用你的手机吗？"], ["b", "可以。你自己去___吧。"]], opts: ["玩", "开", "拿"], a: "C", vi: "Tớ dùng điện thoại của bạn được không? Được. Bạn tự đi lấy nhé.", why: "拿: lấy." }, { kind: "abc", read: true, lines: [["a", "你的车开得太___了，快一点儿吧。"], ["b", "还有时间，不会迟到的。"]], opts: ["慢", "快", "后"], a: "A", vi: "Bạn lái chậm quá, nhanh lên một chút đi. Còn thời gian, không muộn đâu.", why: "Giục 快一点儿 vì đang chậm." }, { kind: "abc", read: true, lines: [["a", "快起床，7点半了，要___了。"], ["b", "爷爷，今天是星期六。"]], opts: ["感冒", "迟到", "上网"], a: "B", vi: "Dậy mau, bảy rưỡi rồi, sắp muộn rồi. Ông ơi, hôm nay thứ bảy mà.", why: "要迟到了: sắp muộn rồi." },
          ] },
        tricky: [["yu", "yǔ", "Tròn môi, đọc “uỷ”, giọng xuống rồi lên.", "雨"], ["s", "sǎn", "Đọc “xản”, đầu lưỡi sau răng, giọng xuống rồi lên.", "伞"], ["h", "huài", "Đọc “khoai” nhẹ hơi, giọng xuống mạnh.", "坏"], ["ch", "chí", "Uốn lưỡi, bật hơi, giọng đi lên.", "迟"]],
      },
    ],
    walk: { intro: "Sáu vũng nước trên đường tới trường. Nói đúng câu thì nhảy qua được.", got: "Nhảy qua rồi!", all: "Tới trường mà chân vẫn khô!", some: "Bạn đã nhảy qua {n} vũng nước. Đi lại một lượt nhé.",
      stops: [
        { time: "1", vi: "Nói sắp mưa rồi.", a: "要下雨了。", o: ["下雨了。", "不下雨了。"] }, { time: "2", vi: "Hỏi bạn mang ô chưa.", a: "你拿雨伞了吗？", o: ["雨伞坏了吗？", "你有雨伞吗？"] }, { time: "3", vi: "Dặn đừng lấy cái ô xanh dương.", a: "别拿蓝色的雨伞。", o: ["拿蓝色的雨伞。", "别拿红色的雨伞。"] },
        { time: "4", vi: "Chê bạn lái chậm quá.", a: "你开得太慢了。", o: ["你开太慢了。", "你开得太快了。"] }, { time: "5", vi: "Sắp muộn rồi.", a: "要迟到了。", o: ["我迟到了。", "不会迟到的。"] }, { time: "6", vi: "Giục bạn nhanh lên một chút.", a: "快一点儿吧。", o: ["一点儿快吧。", "慢一点儿吧。"] },
      ] },
    cando: [["Nói sắp mưa", "要下雨了。"], ["Dặn đừng làm gì", "别拿蓝色的雨伞。"], ["Nói hỏng rồi", "那个坏了。"], ["Chê chậm quá", "你开得太慢了。"], ["Giục nhanh lên", "要迟到了，快一点儿吧。"]],
    questions: [
      mc("1", "妈妈说什么？", "要下雨了。", ["要下雪了。", "要迟到了。"]), mc("1", "什么颜色的雨伞坏了？", "蓝色", ["红色", "黑色"], "别拿蓝色的雨伞，那个坏了。"), or("1", "Xếp câu: Đừng lấy cái ô xanh dương.", ["别", "拿", "蓝色的", "雨伞。"]), li("1", "雨伞", "雨伞", ["下雨", "雨天"]), tn("1", "拿", "ná", ["nā", "nà"]),
      mc("2", "乌龟开车开得怎么样？", "很慢", ["很快", "不快不慢"]), mc("2", "乌龟喜欢开快车吗？", "不喜欢", ["喜欢", "很喜欢"]), or("2", "Xếp câu: Bạn lái chậm quá.", ["你", "开", "得", "太慢了。"]), li("2", "迟到", "迟到", ["知道", "到了"]), tn("2", "慢", "màn", ["mān", "mán"]),
      mc("3", "Trước khi mưa, chim én bay thế nào?", "低低飞", ["不飞", "跳跳跳"]), mc("3", "蚂蚁在做什么？", "搬家", ["睡觉", "飞"]), tf("3", "要下雪了 là tuyết đang rơi.", "Sai", "要……了: sắp."), li("3", "跑步", "跑步", ["搬家", "跳舞"]), or("3", "Xếp câu: Chúng tớ chuẩn bị xong rồi!", ["我们", "都", "做好", "准备啦！"]),
      mc("4", "乌龟的表怎么了？", "慢了一个小时", ["快了一个小时", "慢了半个小时"]), mc("4", "现在是几点？ (truyện)", "11点", ["10点", "10点半"], "现在11点！"), tf("4", "Rùa tới rạp đúng giờ.", "Sai", "乌龟迟到了。"), li("4", "表", "表", ["包", "跑"]), or("4", "Xếp câu: Đồng hồ của bạn cũng chạy chậm.", ["你的表", "也", "走得", "慢。"]),
      mc("5", "Còn thời gian, không muộn đâu.", "还有时间，不会迟到的。", ["要迟到了，快走！", "我迟到了。"]), li("5", "坏了", "坏了", ["快了", "好了"]), or("5", "Xếp câu: Ô của tớ hỏng rồi.", ["我的", "雨伞", "坏了。"]), tf("5", "慢点儿吃 là ăn từ từ thôi.", "Đúng"),
    ],
    extraSay: ["红色", "黄色", "蓝色", "绿色", "白色", "黑色"].flatMap((c) => [`拿${c}的雨伞。`, `别拿${c}的雨伞，那个坏了。`]),
  };
})();
