/* YCT 4 (YCT标准教程 4), Lesson 7: 你们每天怎么去学校？ All content of the review page and the presentation. Source: book pages 33–37,
   test scripts and answers at the back of the book. For children of about 6 to 10. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct4-lesson7-busline", course: "YCT 4", lesson: "Bài 7", kit: "yct", digits: true,
      title: "你们每天怎么去学校？", titlePy: "Nǐmen měi tiān zěnme qù xuéxiào", titleVi: "Hằng ngày các bạn đi học bằng gì?", hero: "你们每天怎么去学校？", heroPy: "nǐ men měi tiān zěn me qù xué xiào",
      line: "Bạn lái xe buýt. Nghe khách muốn đi đâu rồi dừng đúng trạm.",
      about: "Hỏi đi bằng gì với 怎么去, nói 坐公共汽车, 开车, hỏi đường với 走这条路，对吗, nói 远, 近, 就在旁边. Trang làm theo tấm thảm đường phố đồ chơi: lái xe buýt qua sáu trạm, tô màu xe, đoán tên xe và tìm quy luật tranh.",
      theme: "#2f7a3a", navLabel: "Các trạm xe", startLabel: "Lên xe", home: "../../index.html",
    },
    design: { concept: "a play mat with roads and a toy bus", navigation: "bus stops along one road", signature: "drive the bus along the line and stop where the passenger wants to get off", fonts: ["Baloo Paaji 2", "LXGW WenKai GB", "Andika"], palette: ["#2f7a3a", "#2d3338", "#eef7e6", "#ffd23c", "#d8412f"] },
    hero: { image: img("hero"), focus: "50% 40%" },
    stops: [["学校", "trường học", "stop-school"], ["商店", "cửa hàng", "stop-shop"], ["饭店", "quán ăn", "stop-food"], ["医院", "bệnh viện", "stop-hospital"], ["动物园", "sở thú", "stop-zoo"]],
    paints: [["红色", "đỏ", "#d8412f"], ["黄色", "vàng", "#ffd23c"], ["蓝色", "xanh dương", "#2f6fc0"], ["绿色", "xanh lá", "#3f9a4c"], ["白色", "trắng", "#ffffff"], ["黑色", "đen", "#2d3338"]],
    rows: [["公共汽车", "动物园", "车站", "公共汽车", "动物园", "车站"], ["动物园", "车站", "公共汽车", "动物园", "车站", "公共汽车"], ["车站", "开", "车站", "开", "车站", "开"], ["对", "路", "对", "路", "对", "路"]],
    rowPics: { "公共汽车": "w-bus", "动物园": "w-zoo", "车站": "w-station", "开": "w-kai", "路": "w-lu", "对": "w-dui" },
    lexicon: {
      /* earlier lessons */ "你好": "nǐ hǎo", "你们": "nǐ men", "大家": "dà jiā", "老师": "lǎo shī", "再见": "zài jiàn", "白": "Bái", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "大": "dà", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "同": "tóng", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "天": "tiān", "是": "shì", "很": "hěn", "一": "yī", "妈妈": "mā ma", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "一个": "yí gè", "有": "yǒu", "个": "gè", "没": "méi", "五": "wǔ", "去": "qù", "明": "míng", "看": "kàn", "点": "diǎn", "吧": "ba", "在": "zài", "店": "diàn", "前": "qián", "能": "néng", "那个": "nà ge", "那": "nà", "边": "biān", "售货员": "shòu huò yuán", "女": "nǚ", "男": "nán", "分": "fēn", "果": "guǒ", "我们": "wǒ men", "还": "hái", "做": "zuò", "饭": "fàn", "坐": "zuò", "后": "hòu", "医生": "yī shēng", "读": "dú", "唱": "chàng", "找": "zhǎo", "坐车": "zuò chē", "医": "yī", "弟弟": "dì di", "问": "wèn", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "觉": "jiào", "知": "zhī", "下": "xià", "院": "yuàn", "了": "le", "来": "lái", "一点儿": "yì diǎn r", "可": "kě", "以": "yǐ", "月": "yuè", "服务员": "fú wù yuán", "早": "zǎo", "她们": "tā men", "同学们": "tóng xué men", "爱": "ài", "时": "shí", "点儿": "diǎn r", "黄": "Huáng", "妹妹": "mèi mei", "钟": "zhōng", "猫": "māo", "小猫": "xiǎo māo", "小狗": "xiǎo gǒu", "间": "jiān", "就": "jiù", "是谁": "shì shéi", "过": "guò", "教": "jiào", "但": "dàn", "啊": "a", "走": "zǒu", "爸": "bà", "得": "de", "题": "tí", "还没": "hái méi", "色": "sè", "鱼": "yú", "动": "dòng", "进": "jìn", "儿": "ér", "每": "měi", "红": "hóng", "绿": "lǜ", "画": "huà", "站": "zhàn", "黑": "hēi", "小鸟": "xiǎo niǎo", "做题": "zuò tí", "一条": "yì tiáo", "这条": "zhè tiáo", "怎么走": "zěn me zǒu", "远不远": "yuǎn bu yuǎn", "什": "shén", "么": "me", "我的": "wǒ de", "你的": "nǐ de", "校": "xiào", "练": "liàn", "层": "céng", "自": "zì", "准": "zhǔn", "星": "xīng", "园": "yuán", "一点": "yì diǎn", "找一找": "zhǎo yi zhǎo", "就到了": "jiù dào le", "蓝": "lán", "双": "shuāng", "熊": "xióng", "动物": "dòng wù", "大熊猫": "dà xióng māo", "站在": "zhàn zài", "商": "shāng", "谁的": "shéi de", "程": "chéng", "物": "wù", "个人": "gè rén", "去哪儿": "qù nǎr", "道": "dào", "公": "gōng", "汽车": "qì chē", "练一练": "liàn yi liàn", "标准": "biāo zhǔn", "再开": "zài kāi", "送你": "sòng nǐ", "猜": "cāi", "大巴": "dà bā", "还没到": "hái méi dào", "丽": "lì", "唱一唱": "chàng yi chàng", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "猜一猜": "cāi yi cāi", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "怎": "zěn", "骆驼": "luò tuo", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "宾果": "bīn guǒ", "大熊": "dà xióng", "己": "jǐ", "孙悟空": "sūn wù kōng", "超人": "chāo rén", "就能": "jiù néng", "机器人": "jī qì rén", "小猴子": "xiǎo hóu zi", "大明": "dà míng", "狐狸": "hú li", "在哪儿": "zài nǎ r",
      "公共汽车": "gōng gòng qì chē", "动物园": "dòng wù yuán", "车站": "chē zhàn", "开": "kāi", "开车": "kāi chē", "对": "duì", "对吗": "duì ma", "不对": "bú duì", "路": "lù", "大路": "dà lù", "小路": "xiǎo lù", "一条路": "yì tiáo lù", "这条路": "zhè tiáo lù", "条": "tiáo", "远": "yuǎn", "很远": "hěn yuǎn", "不远": "bù yuǎn", "近": "jìn", "很近": "hěn jìn", "不近": "bú jìn", "旁边": "páng biān", "学校": "xué xiào", "每天": "měi tiān", "怎么": "zěn me", "哥哥": "gē ge", "自己": "zì jǐ", "有一点儿": "yǒu yì diǎ nr", "有一点儿远": "yǒu yì diǎ nr yuǎn", "但是": "dàn shì", "可以": "kě yǐ", "哪儿": "nǎ r", "就在": "jiù zài", "同学": "tóng xué", "坐好": "zuò hǎo", "再": "zài", "远的": "yuǎn de", "近的": "jìn de", "送": "sòng", "您": "nín", "玩": "wán", "玩好": "wán hǎo", "等": "děng", "校车": "xiào chē", "大巴车": "dà bā chē", "双层巴士": "shuāng céng bā shì", "商店": "shāng diàn", "饭店": "fàn diàn", "医院": "yī yuàn", "红色": "hóng sè", "黄色": "huáng sè", "蓝色": "lán sè", "绿色": "lǜ sè", "白色": "bái sè", "黑色": "hēi sè", "不能": "bù néng", "进去": "jìn qù", "车": "chē", "到": "dào", "时间": "shí jiān", "还早": "hái zǎo", "五分钟": "wǔ fēn zhōng", "分钟": "fēn zhōng", "看看": "kàn kan", "知道": "zhī dào", "不知道": "bù zhī dào", "前边": "qián bian", "后边": "hòu bian", "您好": "nín hǎo", "见过": "jiàn guo", "熊猫": "xióng māo", "可爱": "kě ài", "那个人": "nà ge rén", "谁": "shéi", "学生": "xué sheng", "走路": "zǒu lù", "爸爸": "bà ba", "想": "xiǎng", "觉得": "jué de", "到了": "dào le", "谢谢": "xiè xie", "男的": "nán de", "女的": "nǚ de",
    },
    cast: { ...{
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
      mali: { zh: "玛丽", vi: "Mary", image: "../_cast/assets/img/face-yct-mali.webp", voice: "zh-CN-XiaoyiNeural" },
      david: { zh: "大卫", vi: "David", image: "../_cast/assets/img/face-yct-david.webp", voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
    } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "怎么去学校", tone: "zěn me qù xué xiào", title: "Bạn đi học bằng gì?", say: "你们每天怎么去学校？", place: "Minh Minh và Mary đứng chờ xe. Một chiếc xe con vàng chạy vụt qua, ai lái thế?", image: img("scene-1"), book: "Sách trang 33 và 34",
        dialogue: [["mingming", "你们每天怎么去学校？", "Hằng ngày anh em bạn đi học bằng gì?"], ["mali", "我坐公共汽车去学校，哥哥自己开车去学校。", "Tớ đi xe buýt tới trường, anh tớ tự lái xe tới trường."], ["mingming", "学校远吗？", "Trường có xa không?"], ["mali", "我的学校很近，哥哥的学校有一点儿远。", "Trường tớ rất gần, trường của anh tớ hơi xa."]],
        words: [
          w("公共汽车", "gōnggòng qìchē", "danh từ", "xe buýt", "bus", "công cộng khí xa", "w-bus", [["坐公共汽车", "đi xe buýt"]]),
          w("开", "kāi", "động từ", "lái (xe)", "to drive", "khai", "w-kai", [["开车", "lái xe"]]),
          w("远", "yuǎn", "tính từ", "xa", "far", "viễn", "w-yuan", [["很远", "rất xa"], ["不远", "không xa"]]),
          w("近", "jìn", "tính từ", "gần", "near", "cận", "w-jin", [["很近", "rất gần"], ["不近", "không gần"]]),
        ],
        grammar: [
          { title: "怎么去: đi bằng gì?", formula: ["我", "坐公共汽车", "去", "学校"], image: img("w-bus"), vi: "Nói đi bằng gì trước, rồi mới nói đi đâu. Hỏi thì đặt 怎么 trước 去.",
            arrows: [{ from: "我去学校坐公共汽车。", to: "我坐公共汽车去学校。", why: "Tiếng Trung nói xe trước, nơi đến sau.", fix: true }, { from: "你去学校怎么？", to: "你怎么去学校？", why: "怎么 đứng trước 去.", fix: true }, { from: "我坐车去学校。", to: "哥哥开车去学校。", why: "坐车: ngồi xe. 开车: tự lái." }],
            ex: [["你们每天怎么去学校？", "Hằng ngày các bạn đi học bằng gì?"]], build: [["我", "tớ"], ["坐公共汽车", "đi xe buýt"], ["去", "tới"], ["学校。", "trường"]], buildVi: "Tớ đi xe buýt tới trường." },
          { title: "有一点儿远: hơi xa", formula: ["学校", "有一点儿", "远"], image: img("w-yuan"), vi: "有一点儿 đứng trước từ tả: hơi xa, hơi khó. Thường là điều mình không thích lắm.",
            arrows: [{ from: "学校一点儿远。", to: "学校有一点儿远。", why: "Nhớ có 有 ở đầu.", fix: true }, { from: "很远", to: "有一点儿远", why: "很: rất. 有一点儿: hơi." }],
            ex: [["哥哥的学校有一点儿远。", "Trường của anh tớ hơi xa."]], build: [["动物园", "sở thú"], ["有", "có"], ["一点儿", "hơi"], ["远。", "xa"]], buildVi: "Sở thú hơi xa." },
        ],
        maker: { zh: "我怎么去学校", vi: "Kể đường đi học của mình", note: "Mỗi ngày bạn tới trường thế nào? Chọn rồi kể cho bạn bên cạnh.",
          rows: [{ vi: "Đi bằng gì", opts: [["走路", "走路", "đi bộ"], ["坐公共汽车", "坐公共汽车", "đi xe buýt"], ["坐校车", "坐校车", "đi xe đưa đón"], ["坐爸爸的车", "坐爸爸的车", "đi xe của bố"]] }, { vi: "Trường thế nào", opts: [["很近", "很近", "rất gần"], ["有一点儿远", "有一点儿远", "hơi xa"], ["很远", "很远", "rất xa"]] }],
          out: ([a, b]) => [`我每天${a}去学校，学校${b}。`, `Hằng ngày tớ ${{ "走路": "đi bộ", "坐公共汽车": "đi xe buýt", "坐校车": "đi xe đưa đón", "坐爸爸的车": "đi xe của bố" }[a]} tới trường, trường ${{ "很近": "rất gần", "有一点儿远": "hơi xa", "很远": "rất xa" }[b]}.`] },
        strokes: ["远", "近"],
      },
      {
        id: "2", time: "读一读 2", zh: "走这条路，对吗", tone: "zǒu zhè tiáo lù, duì ma", title: "Hỏi đường tới sở thú", say: "去动物园走这条路，对吗？", place: "Mary xoay ngang xoay dọc tấm bản đồ. May quá, David đang đứng ở trạm xe!", image: img("scene-2"), book: "Sách trang 33 và 34",
        dialogue: [["mali", "去动物园走这条路，对吗？", "Tới sở thú đi đường này, đúng không?"], ["david", "对，但是有一点儿远，你可以坐公共汽车。", "Đúng, nhưng hơi xa, bạn có thể đi xe buýt."], ["yueyue", "车站在哪儿？", "Trạm xe ở đâu?"], ["david", "车站就在旁边。", "Trạm xe ngay bên cạnh đây."]],
        words: [
          w("动物园", "dòngwùyuán", "danh từ", "sở thú", "zoo", "động vật viên", "w-zoo", [["去动物园", "đi sở thú"]]),
          w("路", "lù", "danh từ", "đường", "road", "lộ", "w-lu", [["大路", "đường lớn"], ["小路", "đường nhỏ"]]),
          w("条", "tiáo", "lượng từ", "con (đường), dải", "(measure word)", "điều", "w-tiao", [["一条路", "một con đường"]]),
          w("对", "duì", "tính từ", "đúng", "right", "đối", "w-dui", [["对吗？", "đúng không?"], ["不对", "không đúng"]]),
          w("车站", "chēzhàn", "danh từ", "trạm xe", "bus stop", "xa trạm", "w-station", [["在车站", "ở trạm xe"]]),
          w("旁边", "pángbiān", "danh từ", "bên cạnh", "beside", "bàng biên", "w-pangbian", [["学校旁边", "bên cạnh trường"]]),
        ],
        grammar: [
          { title: "……，对吗？: … đúng không?", formula: ["走这条路", "对", "吗"], image: img("w-dui"), vi: "Nói điều mình nghĩ, rồi thêm 对吗 để hỏi lại cho chắc. Trả lời 对 hoặc 不对.",
            arrows: [{ from: "走这条路吗？", to: "走这条路，对吗？", why: "对吗: mình đoán vậy, đúng không?" }],
            ex: [["去动物园走这条路，对吗？", "Tới sở thú đi đường này, đúng không?"]], build: [["你", "bạn"], ["坐公共汽车", "đi xe buýt"], ["去学校，", "tới trường"], ["对吗？", "đúng không"]], buildVi: "Bạn đi xe buýt tới trường, đúng không?" },
          { title: "就在旁边: ngay bên cạnh", formula: ["车站", "就", "在", "旁边"], image: img("w-station"), vi: "就 trước 在: ngay ở đó thôi, gần lắm. 学校旁边: bên cạnh trường, 学校 đứng trước.",
            arrows: [{ from: "车站在旁边。", to: "车站就在旁边。", why: "Thêm 就: ngay đây thôi." }, { from: "商店在旁边学校。", to: "商店在学校旁边。", why: "Nơi làm mốc đứng trước 旁边.", fix: true }],
            ex: [["车站就在旁边。", "Trạm xe ngay bên cạnh đây."]], build: [["商店", "cửa hàng"], ["就在", "ngay ở"], ["学校", "trường"], ["旁边。", "bên cạnh"]], buildVi: "Cửa hàng ngay bên cạnh trường." },
        ],
        cards: { zh: "问路", vi: "Đóng vai hỏi đường", note: "Một bạn hỏi, một bạn chỉ đường. Thử chỉ đường từ trường bạn tới cửa hàng gần nhất nhé.",
          items: [{ image: img("card-1"), q: "Bạn muốn từ trường tới sở thú.", lines: [["a", "你好，去动物园怎么走？", "Chào bạn, tới sở thú đi thế nào?"], ["b", "走这条路，有一点儿远。", "Đi đường này, hơi xa."], ["b", "你可以坐公共汽车。", "Bạn có thể đi xe buýt."]] }, { image: img("card-2"), q: "Bạn muốn từ trường tới cửa hàng.", lines: [["a", "商店在哪儿？远吗？", "Cửa hàng ở đâu? Có xa không?"], ["b", "很近，就在学校旁边。", "Gần lắm, ngay bên cạnh trường."]] }] },
        game: { zh: "宾果", vi: "Bingo đường tới trường", how: ["Mỗi bạn kẻ bảng ba hàng ba cột, viết chín từ của bài.", "Thầy cô kể đường tới trường, có từ nào thì khoanh từ đó.", "Ba ô thẳng hàng thì hô “Bingo!”."], say: [["公共汽车", "xe buýt"], ["车站", "trạm xe"], ["旁边", "bên cạnh"], ["一条路", "một con đường"], ["很远", "rất xa"]] },
        strokes: ["车", "路"],
      },
      {
        id: "3", time: "唱一唱", zh: "我爱开公共汽车", tone: "wǒ ài kāi gōng gòng qì chē", title: "Tớ thích lái xe buýt", say: "你们坐好我再开。", place: "Tự sơn một chiếc xe thật đẹp, rồi vừa lái vừa hát!", image: img("scene-3"), book: "Sách trang 35", words: [], grammar: [], strokes: ["公", "开"],
        song: { zh: "我爱开公共汽车", vi: "Tớ thích lái xe buýt", image: img("song-1"), note: "Xếp ghế thành hai hàng làm xe buýt. Bạn ngồi đầu cầm vô lăng, cả xe cùng hát.", act: "Cầm vô lăng nào!",
          lines: [["我爱车，我爱车，我爱开公共汽车。", "Tớ mê xe, tớ mê xe, tớ thích lái xe buýt.", "xoay vô lăng"], ["老师啊，同学啊，你们坐好我再开。", "Thầy cô ơi, các bạn ơi, ngồi yên rồi tớ mới lái.", "ngồi thẳng lưng"], ["远的来，近的来，送你们去动物园。", "Người ở xa, người ở gần, tớ chở đi sở thú.", "vẫy tay"], ["您走好，您玩好，我在车站等您来。", "Đi cẩn thận nhé, chơi vui nhé, tớ chờ ở trạm xe.", "vẫy chào"]] },
        match: { zh: "猜一猜", vi: "Đoán tên bốn chiếc xe", note: "Nhìn hình, chọn tên xe.", bank: [["A", null, "公共汽车", "xe buýt"], ["B", null, "校车", "xe đưa đón học sinh"], ["C", null, "大巴车", "xe khách"], ["D", null, "双层巴士", "xe buýt hai tầng"]],
          items: [{ kind: "pick", image: img("bus-1"), lines: [["", "___"]], a: "A", why: "Xe chạy trong thành phố, có số tuyến." }, { kind: "pick", image: img("bus-2"), lines: [["", "___"]], a: "C", why: "Xe to, chở khách đi xa." }, { kind: "pick", image: img("bus-3"), lines: [["", "___"]], a: "B", why: "Xe vàng chở học sinh tới trường." }, { kind: "pick", image: img("bus-4"), lines: [["", "___"]], a: "D", why: "双层: hai tầng." }] },
      },
      {
        id: "4", time: "找一找", zh: "下一个是什么", tone: "xià yí gè shì shén me", title: "Hình tiếp theo là gì?", say: "下一个是什么？", place: "Các tấm hình nối đuôi nhau như toa xe. Toa cuối đang bỏ trống!", image: img("scene-4"), book: "Sách trang 36", words: [], grammar: [], strokes: ["对", "动"],
      },
      {
        id: "5", time: "练一练", zh: "做题", tone: "zuò tí", title: "Trạm cuối: làm bài", say: "再走五分钟就到了。", place: "Xe sắp vào bến. Còn tám câu trong sách nữa là tới nơi!", image: img("scene-5"), book: "Sách trang 37", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi chọn câu trả lời. Câu 5 đến 8: đọc rồi chọn hình.", bank: [["A", img("test-a"), null, "xe buýt vào trạm"], ["B", img("test-b"), null, "gấu trúc"], ["C", img("test-c"), null, "cô giáo và một bạn gái bên bảng"], ["D", img("test-d"), null, "con đường giữa rừng"]],
          items: [
            { kind: "abc", lines: [["a", "走这条路，对吗？"], ["b", "不对，你的车不能开进去。"], ["", "男的觉得走这条路对吗？"]], opts: ["不知道", "对", "不对"], a: "C", vi: "Đi đường này, đúng không? Không đúng, xe của bạn không vào được. Hỏi: Bạn nam thấy đi đường này đúng không?", why: "Nghe ngay chữ đầu: 不对." }, { kind: "abc", lines: [["b", "我开车送你到车站吧。"], ["a", "时间还早，我坐公共汽车就可以。"], ["", "男的想送女的到哪儿？"]], opts: ["动物园", "车站", "学校"], a: "B", vi: "Tớ lái xe đưa bạn tới trạm xe nhé. Còn sớm, tớ đi xe buýt là được. Hỏi: Bạn nam muốn đưa bạn nữ tới đâu?", why: "送你到车站." }, { kind: "abc", lines: [["b", "学校到车站远吗？"], ["a", "很近，走5分钟就能到。"], ["", "女的觉得学校到车站远吗？"]], opts: ["很远", "很近", "不知道"], a: "B", vi: "Từ trường tới trạm xe có xa không? Gần lắm, đi bộ năm phút là tới. Hỏi: Bạn nữ thấy từ trường tới trạm xe có xa không?", why: "很近: rất gần." }, { kind: "abc", lines: [["b", "那个商店远不远？我想去看看。"], ["a", "不远，就在学校旁边。"], ["", "商店在哪儿？"]], opts: ["学校前边", "学校后边", "学校旁边"], a: "C", vi: "Cửa hàng đó có xa không? Tớ muốn đi xem. Không xa, ngay bên cạnh trường. Hỏi: Cửa hàng ở đâu?", why: "就在学校旁边." },
            { kind: "pick", lines: [["a", "您好，您知道去动物园的路吗？"], ["b", "知道。就在前边，再走5分钟就到了。"]], a: "D", vi: "Chào chú, chú biết đường tới sở thú không ạ? Biết. Ngay phía trước, đi thêm năm phút là tới.", why: "Hỏi về con đường." }, { kind: "pick", lines: [["a", "你们怎么去动物园？"], ["b", "坐公共汽车。"]], a: "A", vi: "Các bạn đi sở thú bằng gì? Đi xe buýt.", why: "公共汽车: xe buýt." }, { kind: "pick", lines: [["a", "你见过大熊猫吗？"], ["b", "我在动物园见过，很可爱。"]], a: "B", vi: "Bạn thấy gấu trúc lớn bao giờ chưa? Tớ thấy ở sở thú rồi, dễ thương lắm.", why: "大熊猫: gấu trúc lớn." }, { kind: "pick", lines: [["a", "你妈妈旁边那个人是谁？"], ["b", "是她的学生。"]], a: "C", vi: "Người bên cạnh mẹ bạn là ai? Là học sinh của mẹ tớ.", why: "Mẹ bạn ấy là cô giáo." },
          ] },
        tricky: [["yu", "yuǎn", "Tròn môi, đọc “uyẻn”, giọng xuống rồi lên.", "远"], ["ch", "chē", "Uốn lưỡi, bật hơi, đọc “trưa” ngắn, giọng cao và bằng.", "车"], ["l", "lù", "Đọc “lu”, giọng đi xuống mạnh.", "路"], ["d", "duì", "Đọc “tuây”, giọng xuống mạnh.", "对"]],
      },
    ],
    walk: { intro: "Xe chạy qua sáu trạm. Nói đúng câu thì khách lên xe.", got: "Khách lên xe rồi!", all: "Đầy xe! Bạn là bác tài giỏi nhất.", some: "Bạn đã đón khách ở {n} trạm. Chạy thêm một chuyến nhé.",
      stops: [
        { time: "1", vi: "Hỏi bạn đi học bằng gì.", a: "你怎么去学校？", o: ["你去学校怎么？", "你去哪儿？"] }, { time: "2", vi: "Tớ đi xe buýt tới trường.", a: "我坐公共汽车去学校。", o: ["我去学校坐公共汽车。", "我开公共汽车。"] }, { time: "3", vi: "Trường hơi xa.", a: "学校有一点儿远。", o: ["学校一点儿远。", "学校很近。"] },
        { time: "4", vi: "Đi đường này, đúng không?", a: "走这条路，对吗？", o: ["这条路很远。", "这是谁的路？"] }, { time: "5", vi: "Hỏi trạm xe ở đâu.", a: "车站在哪儿？", o: ["车站远吗？", "你在车站吗？"] }, { time: "6", vi: "Ngay bên cạnh trường.", a: "就在学校旁边。", o: ["就在旁边学校。", "就在学校后边。"] },
      ] },
    cando: [["Hỏi đi bằng gì", "你怎么去学校？"], ["Nói đi bằng gì", "我坐公共汽车去学校。"], ["Nói hơi xa", "有一点儿远。"], ["Hỏi đường", "走这条路，对吗？"], ["Nói ngay bên cạnh", "车站就在旁边。"]],
    questions: [
      mc("1", "她每天怎么去学校？", "坐公共汽车", ["自己开车", "走路"]), mc("1", "谁自己开车去学校？", "哥哥", ["Mary", "爸爸"]), or("1", "Xếp câu: Trường của anh tớ hơi xa.", ["哥哥的学校", "有", "一点儿", "远。"]), li("1", "公共汽车", "公共汽车", ["校车", "开车"]), tn("1", "近", "jìn", ["jīn", "jǐn"]),
      mc("2", "这条路能到动物园，对吗？", "对，但是有一点儿远。", ["不对。", "对，很近。"]), mc("2", "车站在哪儿？", "就在旁边", ["在动物园", "很远"]), or("2", "Xếp câu: Bạn có thể đi xe buýt.", ["你", "可以", "坐", "公共汽车。"]), li("2", "动物园", "动物园", ["动物", "医院"]), tn("2", "路", "lù", ["lū", "lú"]),
      mc("3", "Xe buýt hai tầng là gì?", "双层巴士", ["校车", "大巴车"]), mc("3", "Bác tài chờ khách ở đâu?", "车站", ["动物园", "学校"], "我在车站等您来。"), tf("3", "校车 là xe chở học sinh.", "Đúng"), li("3", "坐好", "坐好", ["走好", "玩好"]), or("3", "Xếp câu: Tớ thích lái xe buýt.", ["我", "爱", "开", "公共汽车。"]),
      mc("4", "对，路，对，路，对，……", "路", ["对", "车站"]), mc("4", "车站，开，车站，开，车站，……", "开", ["车站", "动物园"]), tn("4", "对", "duì", ["duī", "duǐ"]), li("4", "车站", "车站", ["车", "路"]),
      mc("5", "Đi thêm năm phút là tới.", "再走五分钟就到了。", ["走这条路，对吗？", "时间还早。"]), li("5", "旁边", "旁边", ["前边", "后边"]), or("5", "Xếp câu: Bạn thấy gấu trúc lớn chưa?", ["你", "见过", "大熊猫", "吗？"]), tf("5", "学校旁边 là phía sau trường.", "Sai", "旁边: bên cạnh."),
    ],
    extraSay: [...["学校", "商店", "饭店", "医院", "动物园"].flatMap((t) => [`我去${t}。`, `${t}到了。`]), "车站到了。", "谢谢！", "还没到。", ...["红色", "黄色", "蓝色", "绿色", "白色", "黑色"].map((c) => `我的公共汽车是${c}的。`), "公共汽车", "动物园", "车站", "开", "路", "对"],
  };
})();
