/* YCT 3 (YCT标准教程 3), Lesson 2: 你喜欢什么运动？ All content of the review page and the presentation. Source: book pages 8–12,
   test scripts (page 68) and answers (page 70) at the back of the book. For children of about 6 to 10. The unit's own games: play.js.
   Written for this page, not in the book: the Vietnamese, the three extra sports on the wheel (跑步, 打乒乓球, 跳绳), the answers of
   Let's match (the book prints none), match items 4 and 5, the invitation maker, the guessing game cards, the questions and the walk. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  /* the sports wheel and the guessing cards: word, pinyin, Vietnamese, picture, from the book (false: added for the empty spokes) */
  const SPORTS = [["游泳", "yóuyǒng", "bơi", "w-youyong", true], ["打篮球", "dǎ lánqiú", "chơi bóng rổ", "w-lanqiu", true], ["踢足球", "tī zúqiú", "đá bóng", "w-zuqiu", true], ["跑步", "pǎobù", "chạy bộ", "x-paobu", false], ["打乒乓球", "dǎ pīngpāngqiú", "chơi bóng bàn", "x-pingpang", false], ["跳绳", "tiàoshéng", "nhảy dây", "x-tiaosheng", false]];
  window.PCA_UNIT = {
    meta: {
      id: "yct3-lesson2-sports", course: "YCT 3", lesson: "Bài 2", kit: "yct", digits: true,
      title: "你喜欢什么运动？", titlePy: "nǐ xǐhuan shénme yùndòng", titleVi: "Bạn thích môn thể thao nào?", hero: "你喜欢什么运动？", heroPy: "nǐ xǐ huan shén me yùn dòng",
      line: "Hôm nay là ngày hội thể thao của trường. Quay bánh xe thể thao, chọn môn mình thích rồi chạy hết năm chặng đua.",
      about: "Hỏi bạn thích môn thể thao nào, nói thích thêm môn nữa với 还, rủ chơi cùng với 我和你们一起……，好吗？, nói ngày nào cũng với 每天都, chào đón với 欢迎. Trang làm theo ngày hội thể thao: bánh xe các môn, làm lời rủ bạn, đoán môn qua động tác, bài vè bóng rổ, bóng đá và truyện gấu trúc với mèo con.",
      theme: "#d2412f", navLabel: "Năm chặng đua", startLabel: "Vào sân thôi!", home: "../../index.html",
    },
    design: { concept: "a school sports day: a red running track around a green field; the landing is the book's sports wheel, the parts are the lanes of a race", navigation: "five numbered lanes of a running track, each with a little relay baton", signature: "the sports wheel from the book's Let's learn page with three empty spokes filled; a charades game with two teams", fonts: ["Protest Strike", "LXGW WenKai GB", "Andika"], palette: ["#d2412f", "#4a160e", "#fff0ea", "#ffc93c", "#2e8b57"] },
    hero: { image: img("hero"), focus: "50% 45%" },
    lexicon: {
      /* earlier lessons */ "不客气": "bú kè qi", "谢谢": "xiè xie", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "王": "Wáng", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "我": "wǒ", "大": "dà", "家": "jiā", "学": "xué", "老": "lǎo", "师": "shī", "谢": "xiè", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "天": "tiān", "很": "hěn", "一": "yī", "几": "jǐ", "请": "qǐng", "妈妈": "mā ma", "人": "rén", "的": "de", "吗": "ma", "太": "tài", "个": "gè", "没": "méi", "两": "liǎng", "六": "liù", "会": "huì", "去": "qù", "明": "míng", "点": "diǎn", "吧": "ba", "在": "zài", "学校": "xué xiào", "玩": "wán", "售货员": "shòu huò yuán", "块": "kuài", "男": "nán", "分": "fēn", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "和": "hé", "爸爸": "bà ba", "呢": "ne", "做": "zuò", "医生": "yī shēng", "读": "dú", "唱": "chàng", "友": "yǒu", "朋": "péng", "起床": "qǐ chuáng", "要": "yào", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "床": "chuáng", "高": "gāo", "来": "lái", "服务员": "fú wù yuán", "中国": "Zhōng guó", "国": "guó", "字": "zì", "她们": "tā men", "同学们": "tóng xué men", "名": "míng", "叫": "jiào", "加": "jiā", "哥哥": "gē ge", "妹妹": "mèi mei", "钟": "zhōng", "猫": "māo", "小狗": "xiǎo gǒu", "教": "jiào", "起": "qǐ", "鱼": "yú", "步": "bù", "跑": "pǎo", "儿": "ér", "乐": "lè", "孩": "hái", "跳": "tiào", "起来": "qǐ lái", "中国人": "Zhōng guó rén", "客气": "kè qi", "个子高": "gè zi gāo", "子": "zi", "什": "shén", "么": "me", "校": "xiào", "练": "liàn", "不在": "bú zài", "准": "zhǔn", "很好": "hěn hǎo", "星": "xīng", "现": "xiàn", "几点": "jǐ diǎn", "喜": "xǐ", "汉": "hàn", "关": "guān", "我家": "wǒ jiā", "每个": "měi gè", "参": "cān", "关系": "guān xì", "熊": "xióng", "运动会": "yùn dòng huì", "程": "chéng", "热了": "rè le", "个人": "gè rén", "都不": "dōu bù", "不高": "bù gāo", "牌": "pái", "练一练": "liàn yi liàn", "太大": "tài dà", "标准": "biāo zhǔn", "连": "lián", "奖": "jiǎng", "太高": "tài gāo", "丽": "lì", "我很好": "wǒ hěn hǎo", "唱一唱": "chàng yi chàng", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "弟": "dì", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "骆驼": "luò tuo", "大了": "dà le", "去了": "qù le", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "好了": "hǎo le", "高了": "gāo le", "真高": "zhēn gāo", "也是": "yě shì", "做什么": "zuò shén me",
      "运动": "yùn dòng", "游泳": "yóu yǒng", "打篮球": "dǎ lán qiú", "篮球": "lán qiú", "踢足球": "tī zú qiú", "足球": "zú qiú", "打": "dǎ", "踢": "tī", "球": "qiú", "篮": "lán", "足": "zú", "运": "yùn", "动": "dòng", "游": "yóu", "泳": "yǒng",
      "每": "měi", "一起": "yì qǐ", "欢迎": "huān yíng", "欢": "huān", "迎": "yíng", "太好了": "tài hǎo le", "太大了": "tài dà le", "太高了": "tài gāo le", "太热了": "tài rè le", "每个人": "měi gè rén", "一起玩": "yì qǐ wán", "一起学习": "yì qǐ xué xí", "一起来": "yì qǐ lái", "一起去": "yì qǐ qù", "欢迎你": "huān yíng nǐ",
      "喜欢": "xǐ huan", "还": "hái", "还有": "hái yǒu", "也": "yě", "真的": "zhēn de", "真": "zhēn", "了": "le", "你们": "nǐ men", "他们": "tā men", "好吗": "hǎo ma", "每天": "měi tiān", "都": "dōu", "在学校": "zài xué xiào",
      "身体": "shēn tǐ", "身": "shēn", "体": "tǐ", "高兴": "gāo xìng", "兴": "xìng", "说": "shuō", "汉语": "Hàn yǔ", "学习": "xué xí", "习": "xí", "参加": "cān jiā", "在一起": "zài yì qǐ", "朋友们": "péng you men", "好朋友": "hǎo péng you", "有": "yǒu",
      "熊猫": "xióng māo", "小猫": "xiǎo māo", "名字": "míng zi", "里": "lǐ", "个子": "gè zi", "矮": "ǎi", "啊": "a", "好啊": "hǎo a", "没关系": "méi guān xi", "两个": "liǎng gè", "两个朋友": "liǎng gè péng you",
      "王乐": "Wáng Lè", "新": "xīn", "新老师": "xīn lǎo shī", "弟弟": "dì di", "在家": "zài jiā", "热": "rè", "现在": "xiàn zài", "走": "zǒu", "累": "lèi", "累不累": "lèi bu lèi", "分钟": "fēn zhōng", "进": "jìn", "请进": "qǐng jìn", "来我家": "lái wǒ jiā", "玩儿": "wánr", "我也是": "wǒ yě shì",
      "跑步": "pǎo bù", "乒乓球": "pīng pāng qiú", "打乒乓球": "dǎ pīng pāng qiú", "跳绳": "tiào shéng", "对": "duì", "是": "shì", "猜一猜": "cāi yi cāi", "猜": "cāi", "连一连": "lián yi lián",
    },
    cast: { ...{
      mali: { zh: "玛丽", vi: "Mary", image: "../_cast/assets/img/face-yct-mali.webp", voice: "zh-CN-XiaoyiNeural" },
      david: { zh: "大卫", vi: "David", image: "../_cast/assets/img/face-yct-david.webp", voice: "zh-CN-YunxiaNeural" },
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
      teacher: { zh: "老师", vi: "Cô giáo", image: "../_cast/assets/img/face-yct-teacher.webp", voice: "zh-CN-XiaoxiaoNeural" },
    }, xiongmao: { zh: "熊猫", vi: "gấu trúc", voice: "zh-CN-YunxiNeural" }, xiaomao: { zh: "小猫", vi: "mèo con", voice: "zh-CN-XiaoyiNeural" } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "你喜欢什么运动", tone: "nǐ xǐ huan shén me yùn dòng", title: "Bạn thích môn nào?", say: "你喜欢什么运动？", place: "Bên bể bơi cạnh sân bóng rổ, Mary hỏi David thích môn thể thao nào.", image: img("scene-1"), book: "Sách trang 8 và 9",
        dialogue: [["mali", "你喜欢什么运动？", "Bạn thích môn thể thao nào?"], ["david", "我喜欢游泳，还喜欢打篮球。你呢？", "Tớ thích bơi, còn thích chơi bóng rổ nữa. Còn bạn?"], ["mali", "我也喜欢游泳和打篮球。", "Tớ cũng thích bơi và chơi bóng rổ."], ["david", "真的吗？太好了！", "Thật à? Tuyệt quá!"]],
        words: [
          w("运动", "yùndòng", "danh từ", "thể thao, vận động", "sport", "vận động", "w-yundong", [["你喜欢什么运动？", "Bạn thích môn thể thao nào?"]]),
          w("游泳", "yóuyǒng", "động từ", "bơi", "swim", "du vịnh", "w-youyong", [["我喜欢游泳。", "Tớ thích bơi."]]),
          w("打篮球", "dǎ lánqiú", "cụm từ", "chơi bóng rổ", "play basketball", "đả lam cầu", "w-lanqiu", [["我还喜欢打篮球。", "Tớ còn thích chơi bóng rổ nữa."]], "Bóng rổ dùng tay nên đi với 打 (đánh)."),
          w("太", "tài", "phó từ", "quá, lắm", "too, extremely", "thái", "w-tai", [["太好了！", "Tuyệt quá!"], ["太大了", "to quá"]], "太……了: vui mừng hay ngạc nhiên đều dùng được."),
        ],
        grammar: [
          { title: "你喜欢什么运动？ Hỏi môn thể thao", formula: ["你", "喜欢", "什么运动？"], image: img("w-yundong"), vi: "什么 đứng ngay trước 运动. Trả lời: đặt môn mình thích vào chỗ của 什么运动.",
            arrows: [{ from: "我喜欢游泳。", to: "你喜欢什么运动？", why: "Thay 游泳 bằng 什么运动 là thành câu hỏi." }, { from: "你喜欢运动什么？", to: "你喜欢什么运动？", why: "什么 đứng trước 运动.", fix: true }, { from: "你喜欢什么运动？", to: "我喜欢打篮球。", why: "Trả lời: nói môn mình thích." }],
            ex: [["你喜欢什么运动？", "Bạn thích môn thể thao nào?"]], build: [["你", "bạn"], ["喜欢", "thích"], ["什么", "gì"], ["运动？", "thể thao"]], buildVi: "Bạn thích môn thể thao nào?" },
          { title: "还 và 也: còn … nữa, cũng", formula: ["我", "也", "喜欢游泳"], image: img("w-youyong"), vi: "还: mình thích thêm một môn nữa. 也: bạn thích, mình cũng thích. Cả hai đứng trước 喜欢.",
            arrows: [{ from: "我喜欢游泳，我喜欢打篮球。", to: "我喜欢游泳，还喜欢打篮球。", why: "Câu sau bỏ 我, thêm 还: còn thích nữa." }, { from: "我喜欢游泳。", to: "我也喜欢游泳。", why: "Bạn thích bơi, tớ cũng thích: thêm 也." }, { from: "我喜欢也游泳。", to: "我也喜欢游泳。", why: "也 đứng trước 喜欢.", fix: true }],
            ex: [["我也喜欢游泳和打篮球。", "Tớ cũng thích bơi và chơi bóng rổ."]], build: [["我", "tớ"], ["喜欢游泳，", "thích bơi"], ["还", "còn"], ["喜欢打篮球。", "thích bóng rổ"]], buildVi: "Tớ thích bơi, còn thích chơi bóng rổ nữa." },
        ],
        strokes: ["运", "动"],
      },
      {
        id: "2", time: "读一读 2", zh: "我和你们一起踢", tone: "wǒ hé nǐ men yì qǐ tī", title: "Cho tớ chơi cùng nhé!", say: "我和你们一起踢，好吗？", place: "Ở cổng trường, Minh Minh cao lớn thấy Tinh Tinh ôm quả bóng đá.", image: img("scene-2"), book: "Sách trang 8 và 9",
        dialogue: [["mingming", "你喜欢踢足球？", "Cậu thích đá bóng à?"], ["xingxing", "我喜欢，我们每天都在学校踢足球。", "Tớ thích, ngày nào bọn tớ cũng đá bóng ở trường."], ["mingming", "我和你们一起踢，好吗？", "Tớ đá cùng các cậu, được không?"], ["xingxing", "欢迎，欢迎！", "Hoan nghênh, hoan nghênh!"]],
        words: [
          w("踢足球", "tī zúqiú", "cụm từ", "đá bóng", "play soccer, play football", "thích túc cầu", "w-zuqiu", [["我们每天都踢足球。", "Ngày nào bọn tớ cũng đá bóng."]], "Bóng đá dùng chân nên đi với 踢 (đá); chữ 踢 và 足 đều có bộ chân."),
          w("每", "měi", "đại từ", "mỗi", "every, each", "mỗi", "w-mei", [["每天", "mỗi ngày"], ["每个人", "mỗi người"]]),
          w("一起", "yìqǐ", "phó từ", "cùng nhau", "together", "nhất khởi", "w-yiqi", [["一起玩", "chơi cùng nhau"], ["一起学习", "học cùng nhau"]], "Chữ 一 ở đây đọc giọng 4: yì."),
          w("欢迎", "huānyíng", "động từ", "hoan nghênh, chào mừng", "to welcome", "hoan nghênh", "w-huanying", [["欢迎你！", "Chào mừng bạn!"]]),
        ],
        grammar: [
          { title: "我和你们一起 + việc，好吗？ Rủ chơi cùng", formula: ["我和你们", "一起", "踢", "，好吗？"], image: img("w-yiqi"), vi: "和 + người + 一起 + việc: làm cùng ai. Thêm 好吗 ở cuối để rủ bạn cho lịch sự.",
            arrows: [{ from: "我和你们踢。", to: "我和你们一起踢。", why: "Thêm 一起: cùng nhau." }, { from: "我和你们一起踢。", to: "我和你们一起踢，好吗？", why: "Thêm 好吗 ở cuối thành lời rủ, lời xin." }, { from: "我一起和你们踢。", to: "我和你们一起踢。", why: "和你们 trước, 一起 sau.", fix: true }],
            ex: [["我和你们一起踢，好吗？", "Tớ đá cùng các cậu, được không?"]], build: [["我", "tớ"], ["和你们", "với các cậu"], ["一起", "cùng nhau"], ["踢，好吗？", "đá, được không"]], buildVi: "Tớ đá cùng các cậu, được không?" },
          { title: "每天都: ngày nào cũng", formula: ["我们", "每天", "都", "踢足球"], image: img("w-mei"), vi: "每天 đứng trước, 都 đứng ngay trước việc. Nói nơi chốn thì 在 + nơi đứng sau 都.",
            arrows: [{ from: "我们踢足球。", to: "我们每天都踢足球。", why: "Thêm 每天都: ngày nào cũng đá." }, { from: "我们都每天踢足球。", to: "我们每天都踢足球。", why: "每天 trước, 都 sau.", fix: true }, { from: "我们每天都踢足球。", to: "我们每天都在学校踢足球。", why: "Thêm nơi chốn 在学校 sau 都." }],
            ex: [["我们每天都在学校踢足球。", "Ngày nào bọn tớ cũng đá bóng ở trường."]] },
        ],
        maker: { zh: "一起玩吧", vi: "Làm lời rủ bạn chơi cùng", note: "Chọn rủ một bạn hay cả nhóm, rồi chọn môn. Đọc to lời rủ, bạn kia trả lời 太好了 hoặc 欢迎，欢迎.",
          rows: [{ vi: "Rủ ai?", opts: [["你", "我和你", "với bạn"], ["你们", "我和你们", "với các bạn"]] }, { vi: "Chơi môn gì?", opts: [["踢足球", "踢足球", "đá bóng", img("w-zuqiu")], ["打篮球", "打篮球", "bóng rổ", img("w-lanqiu")], ["游泳", "游泳", "bơi", img("w-youyong")]] }],
          out: ([a, b]) => [`我和${a}一起${b}，好吗？`, `Tớ ${{ 踢足球: "đá bóng", 打篮球: "chơi bóng rổ", 游泳: "đi bơi" }[b]} cùng ${a === "你" ? "bạn" : "các bạn"}, được không?`] },
        pairTitle: "Hai bạn một cặp: hỏi môn thể thao bạn thích rồi rủ bạn chơi cùng (bài tập trong sách)", pair: [["你喜欢什么运动？", "Bạn thích môn thể thao nào?"], ["我喜欢打篮球。", "Tớ thích chơi bóng rổ."], ["我和你一起打篮球，好吗？", "Tớ chơi bóng rổ cùng bạn, được không?"], ["太好了！", "Tuyệt quá!"]],
        strokes: ["足", "球"],
      },
      {
        id: "3", time: "连一连", zh: "打篮球，踢足球", tone: "dǎ lán qiú, tī zú qiú", title: "Nối từ và đoán môn", say: "打篮球，踢足球。", place: "Giờ nghỉ giữa hai chặng: nối từ cho đúng rồi chơi đoán môn qua động tác.", image: img("scene-3"), book: "Sách trang 8 và 10", words: [], grammar: [],
        match: { vi: "Nối từ với từ", note: "Câu 1 đến 3 trong sách: chọn chữ cái đi với từ bên trái. Câu 4 và 5 là câu thêm. Sách không in đáp án phần này.",
          bank: [["A", null, "足球", "bóng đá"], ["B", null, "篮球", "bóng rổ"], ["C", null, "新老师", "cô giáo mới"], ["D", null, "运动", "tập thể thao"], ["E", null, "一起", "cùng nhau"]],
          items: [
            { kind: "pick", lines: [["", "打___"]], a: "B", vi: "chơi bóng rổ", why: "Bóng rổ dùng tay: 打篮球." }, { kind: "pick", lines: [["", "踢___"]], a: "A", vi: "đá bóng", why: "Bóng đá dùng chân: 踢足球." }, { kind: "pick", lines: [["", "欢迎___"]], a: "C", vi: "chào mừng cô giáo mới", why: "欢迎 + người: chào mừng ai đó." },
            { kind: "pick", lines: [["", "我每天都___。"]], a: "D", vi: "Ngày nào tớ cũng tập thể thao.", why: "Câu trong bài kiểm tra: 我每天都运动。" }, { kind: "pick", lines: [["", "好朋友___玩。"]], a: "E", vi: "Bạn thân chơi cùng nhau.", why: "Câu trong truyện: 好朋友一起玩。" },
          ] },
        strokes: ["打", "欢"],
      },
      {
        id: "4", time: "唱一唱", zh: "打打打，踢踢踢", tone: "dǎ dǎ dǎ, tī tī tī", title: "Vè thể thao và truyện hai người bạn", say: "篮球篮球，打打打。", place: "Cả trường đọc vè cổ vũ, rồi nghe chuyện gấu trúc cao lớn và mèo con bé nhỏ chơi bóng rổ.", image: img("scene-4"), book: "Sách trang 10 và 11", grammar: [], strokes: ["身", "体"],
        words: [w("身体", "shēntǐ", "danh từ", "cơ thể, sức khỏe", "body, health", "thân thể", "w-shenti", [["我们都有好身体。", "Chúng ta đều khỏe mạnh."]], "Từ trong bài vè."), w("高兴", "gāoxìng", "tính từ", "vui", "happy", "cao hứng", "w-gaoxing", [["好朋友一起玩，真高兴！", "Bạn thân chơi cùng nhau, vui thật!"]], "Từ trong truyện.")],
        song: { zh: "篮球篮球，打打打", vi: "Vè bóng rổ, bóng đá", image: img("song-ball"), act: "Đọc 打打打 thì làm động tác đập bóng, 踢踢踢 thì đá chân.", note: "Bốn câu đầu đọc nhanh, vỗ tay theo nhịp. Bốn câu sau đọc chậm hơn, đến câu cuối cả lớp nắm tay nhau.",
          lines: [["篮球篮球，打打打，", "Bóng rổ, bóng rổ, đập, đập, đập,", "đập bóng"], ["足球足球，踢踢踢。", "Bóng đá, bóng đá, đá, đá, đá.", "đá chân"], ["打篮球，踢足球，", "Chơi bóng rổ, đá bóng đá,"], ["我们都有好身体。", "Chúng ta ai cũng khỏe mạnh."], ["还有游泳、说汉语，", "Còn có bơi lội, nói tiếng Hán,"], ["每天运动和学习。", "Ngày nào cũng tập luyện và học hành."], ["欢迎你也来参加，", "Chào mừng bạn cũng đến tham gia,"], ["好朋友们在一起。", "Những người bạn tốt ở bên nhau.", "nắm tay nhau"]] },
        story: { zh: "两个朋友", vi: "Hai người bạn", note: "Nghe truyện rồi đóng vai gấu trúc và mèo con. Cô giáo đọc lời kể.", ask: "Còn em, em hay cùng bạn chơi gì? Nói với cả lớp: 我和朋友一起……",
          pics: [
            { image: img("story-1"), vi: "Hai người bạn", lines: [["teacher", "熊猫和小猫，名字里都有“猫”，他们是好朋友。", "Gấu trúc và mèo con, trong tên đều có chữ “mèo”, chúng là bạn thân."]] },
            { image: img("story-2"), vi: "Một cao, một thấp", lines: [["teacher", "熊猫个子高，小猫个子矮。", "Gấu trúc cao, mèo con thấp."]] },
            { image: img("story-3"), vi: "Rủ nhau chơi bóng rổ", lines: [["xiongmao", "我们一起去打篮球，好吗？", "Chúng mình cùng đi chơi bóng rổ nhé?"], ["xiaomao", "好啊！", "Hay quá!"]] },
            { image: img("story-4"), vi: "Gấu trúc ném bóng", lines: [["xiaomao", "太高了……", "Cao quá…"]] },
            { image: img("story-5"), vi: "Gấu trúc cõng mèo con", lines: [["xiongmao", "没关系，我们一起来。", "Không sao, chúng mình cùng làm."]] },
            { image: img("story-6"), vi: "Mèo con ném trúng rổ", lines: [["xiaomao", "太好了！", "Tuyệt quá!"], ["teacher", "好朋友一起玩，真高兴！", "Bạn thân chơi cùng nhau, vui thật!"]] },
          ] },
      },
      {
        id: "5", time: "练一练", zh: "你喜欢什么运动", tone: "wǒ xǐ huan tī zú qiú", title: "Làm bài trong sách", say: "我喜欢踢足球。", place: "Về đích rồi! Ngồi nghỉ bên đường chạy và làm bài kiểm tra trong sách.", image: img("scene-5"), book: "Sách trang 12", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi chọn hình A, B, C hay D. Câu 5 đến 8: đọc rồi chọn hình. Đáp án và lời nghe ở cuối sách.",
          bank: [["A", img("test-a"), null, "cô giáo bắt tay chào bạn nhỏ"], ["B", img("test-b"), null, "bố và con trai trong bể bơi"], ["C", img("test-c"), null, "bạn trai dẫn bóng rổ"], ["D", img("test-d"), null, "bạn trai đá bóng"]],
          bank2: [["A", img("test2-a"), null, "bạn gái mở cửa"], ["B", img("test2-b"), null, "bạn trai ôm quả bóng rổ"], ["C", img("test2-c"), null, "hai bạn gái bơi trong bể"], ["D", img("test2-d"), null, "bạn trai tập thể dục trên thảm"]],
          items: [
            { kind: "pick", listen: true, lines: [["b", "我叫王乐，我是中国人。"], ["teacher", "欢迎你来我们学校学习。"]], a: "A", vi: "Tớ tên là Vương Lạc, tớ là người Trung Quốc. Chào mừng em đến trường mình học.", why: "欢迎: cô giáo chào đón bạn mới." },
            { kind: "pick", listen: true, lines: [["b", "你喜欢什么运动？"], ["a", "我喜欢踢足球。"]], a: "D", vi: "Bạn thích môn thể thao nào? Tớ thích đá bóng.", why: "踢足球 là đá bóng." },
            { kind: "pick", listen: true, lines: [["a", "你弟弟在家吗？"], ["b", "不在，他打篮球去了。"]], a: "C", vi: "Em trai bạn có ở nhà không? Không, em ấy đi chơi bóng rổ rồi.", why: "打篮球 là chơi bóng rổ." },
            { kind: "pick", listen: true, lines: [["a", "太热了，我们去游泳，好吗？"], ["b", "好，我们一起去。"]], a: "B", vi: "Nóng quá, mình đi bơi nhé? Ừ, mình cùng đi.", why: "去游泳: đi bơi." },
            { kind: "pick", lines: [["a", "你去打篮球吗？"], ["b", "现在？走，一起去。"]], a: "B", vi: "Bạn đi chơi bóng rổ không? Bây giờ à? Đi, cùng đi.", why: "Bạn ở hình B ôm quả bóng rổ." },
            { kind: "pick", lines: [["a", "游泳累不累？"], ["b", "不累，我们每天都游60分钟。"]], a: "C", vi: "Bơi có mệt không? Không mệt, ngày nào bọn tớ cũng bơi 60 phút.", why: "游泳 là bơi: hình C." },
            { kind: "pick", lines: [["a", "请进，欢迎来我家玩儿。"], ["b", "谢谢你。"]], a: "A", vi: "Mời vào, chào mừng bạn đến nhà tớ chơi. Cảm ơn bạn.", why: "请进: mời vào, bạn gái đang mở cửa." },
            { kind: "pick", lines: [["a", "我每天都运动。"], ["b", "我也是。"]], a: "D", vi: "Ngày nào tớ cũng tập thể thao. Tớ cũng vậy.", why: "运动: bạn trai đang tập thể dục." },
          ] },
        tricky: [["y", "yóu", "Đọc như “dâu” nhẹ, giọng đi lên.", "游"], ["l", "lán", "Giống chữ “l” tiếng Việt, giọng đi lên.", "篮"], ["t", "tī", "Bật hơi mạnh, giọng cao và đều.", "踢"], ["z", "zú", "Không bật hơi, đọc gần như “chú” nhẹ, giọng đi lên.", "足"]],
      },
    ],
    walk: { intro: "Chạy hết sáu chặng của ngày hội. Nói đúng câu thì được một huy chương.", got: "Thêm một huy chương!", all: "Đủ sáu huy chương. Vô địch ngày hội!", some: "Có {n} huy chương rồi. Chạy lại để đủ sáu huy chương nhé.",
      stops: [
        { time: "8:00", vi: "Hỏi bạn thích môn thể thao nào.", a: "你喜欢什么运动？", o: ["你喜欢运动什么？", "你几点起床？"] }, { time: "9:00", vi: "Nói mình thích bơi, còn thích bóng rổ nữa.", a: "我喜欢游泳，还喜欢打篮球。", o: ["我游泳喜欢，还打篮球。", "我喜欢也游泳。"] }, { time: "10:00", vi: "Bạn cũng thích môn của em. Em mừng quá, nói gì?", a: "真的吗？太好了！", o: ["没关系。", "再见！"] },
        { time: "11:00", vi: "Xin đá bóng cùng nhóm bạn.", a: "我和你们一起踢，好吗？", o: ["我一起和你们踢，好吗？", "你们踢足球吗？"] }, { time: "14:00", vi: "Có bạn mới muốn chơi cùng. Chào đón bạn ấy.", a: "欢迎，欢迎！", o: ["太高了……", "不客气。"] }, { time: "16:00", vi: "Kể ngày nào lớp mình cũng đá bóng ở trường.", a: "我们每天都在学校踢足球。", o: ["我们都每天在学校踢足球。", "我们在学校踢足球每天。"] },
      ] },
    cando: [["Hỏi bạn thích môn thể thao nào", "你喜欢什么运动？"], ["Nói thích thêm môn nữa với 还", "我喜欢游泳，还喜欢打篮球。"], ["Rủ bạn chơi cùng", "我和你们一起踢，好吗？"], ["Nói ngày nào cũng làm", "我们每天都踢足球。"], ["Chào đón bạn mới", "欢迎，欢迎！"]],
    questions: [
      mc("1", "Mary hỏi David câu gì?", "你喜欢什么运动？", ["你喜欢踢足球？", "你几点起床？"]), mc("1", "他们都喜欢什么运动？ (câu hỏi trong sách)", "游泳和打篮球", ["踢足球和游泳", "打篮球和踢足球"], "我也喜欢游泳和打篮球。"), or("1", "Xếp câu: Bạn thích môn thể thao nào?", ["你", "喜欢", "什么", "运动？"]), li("1", "游泳", "游泳", ["运动", "打篮球"]), tn("1", "太", "tài", ["tāi", "tǎi"]),
      mc("2", "个子高的男孩要做什么？ (câu hỏi trong sách)", "和他们一起踢足球", ["和他们一起游泳", "去学校打篮球"], "我和你们一起踢，好吗？"), mc("2", "Các bạn đá bóng ở đâu?", "在学校", ["在家", "在中国"], "我们每天都在学校踢足球。"), or("2", "Xếp câu: Tớ đá cùng các cậu, được không?", ["我", "和你们", "一起", "踢，好吗？"]), li("2", "欢迎", "欢迎", ["一起", "每天"]), tn("2", "踢", "tī", ["tí", "tì"]),
      mc("3", "打 đi với từ nào?", "篮球", ["足球", "新老师"], "打篮球: chơi bóng rổ."), mc("3", "欢迎___", "新老师", ["篮球", "足球"]), tf("3", "踢足球 là chơi bóng rổ.", "Sai", "踢足球 là đá bóng; bóng rổ là 打篮球."), li("3", "足球", "足球", ["篮球", "学校"]), mc("3", "Có bạn mới vào lớp. Em nói gì?", "欢迎，欢迎！", ["太高了！", "再见！"]),
      mc("4", "Trong truyện, ai cao?", "熊猫", ["小猫", "他们都不高"], "熊猫个子高，小猫个子矮。"), mc("4", "Vì sao mèo con nói 太高了？", "Cái rổ cao quá, mèo con với không tới.", ["Gấu trúc cao quá.", "Mèo con không thích bóng rổ."]), tf("4", "Cuối truyện gấu trúc cõng mèo con lên ném bóng.", "Đúng", "没关系，我们一起来。"), li("4", "身体", "身体", ["运动", "学习"]), or("4", "Xếp câu: Ngày nào cũng tập luyện và học hành.", ["每天", "运动", "和", "学习。"]),
      mc("5", "你喜欢什么运动？ Trả lời thế nào?", "我喜欢踢足球。", ["我也是。", "我很好。"]), mc("5", "游泳累不累？ Trả lời thế nào?", "不累。", ["不在。", "请进。"]), li("5", "运动", "运动", ["游泳", "欢迎"]), tf("5", "“我每天都运动。”“我也是。” Hai bạn ngày nào cũng tập thể thao.", "Đúng"),
    ],
    /* the sports wheel (book page 8, Let's learn) and the guessing cards: the three book words and three added for the empty spokes */
    sports: SPORTS,
    extraSay: ["运动", ...SPORTS.flatMap(([z]) => [z, `我喜欢${z}。`, `是${z}吗？`, `对，是${z}！`]), "你喜欢什么运动？", "猜一猜", "太好了！", "欢迎，欢迎！"],
  };
})();
