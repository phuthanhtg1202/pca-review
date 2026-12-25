/* YCT 4 (YCT标准教程 4), Lesson 5: 把门关上。 All content of the review page and the presentation. Source: book pages 23–27,
   text translations, test scripts and answers at the back of the book. For children of about 8 to 11. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  const FOOD = { yu: ["鱼", "cá", "w-yu"], guozhi: ["果汁", "nước ép", "w-guozhi"], niunai: ["牛奶", "sữa", "p-niunai"], mianbao: ["面包", "bánh mì", "w-mianbao"] }, DRINK = ["guozhi", "niunai"];
  window.PCA_UNIT = {
    meta: {
      id: "yct4-lesson5-close-door", course: "YCT 4", lesson: "Bài 5", kit: "yct", digits: true,
      title: "把门关上。", titlePy: "bǎ mén guān shang", titleVi: "Đóng cửa lại.", hero: "请进，快把门关上。", heroPy: "qǐng jìn, kuài bǎ mén guān shang",
      line: "Cả nhà có bốn cánh cửa. Gõ cửa, xin vào, rồi nhớ đóng cửa lại nhé!",
      about: "Xin vào với 我可以进来吗, mời vào và nhờ đóng cửa với 请进，快把门关上, kể ai ăn hay uống hết thứ gì với 把…吃了, 把…喝了, nói làm cho ai với 给它洗澡. Trang làm theo một ngôi nhà nhiều cửa: bốn cánh cửa để gõ, máy ghép câu 把, phiếu điều tra cả nhà thích gì nhất, bài vè bữa cơm và bàn ăn dọn sạch đĩa.",
      theme: "#9c2f5e", navLabel: "Các cánh cửa trong nhà", startLabel: "Gõ cửa", home: "../../index.html",
    },
    design: { concept: "a tall house full of doors; every part of the lesson is a door you knock on, open and close again", navigation: "a row of coloured front doors with a brass knob", signature: "four doors: knock, hear 请进，快把门关上, look inside, close the door", fonts: ["Grandstander", "LXGW WenKai GB", "Andika"], palette: ["#9c2f5e", "#3f1028", "#fdf0f5", "#ffcf4a", "#2f7a6d"] },
    hero: { image: img("hero"), focus: "50% 35%" },
    lexicon: {
      /* earlier lessons */ "大家": "dà jiā", "老师": "lǎo shī", "再见": "zài jiàn", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "大": "dà", "学": "xué", "同": "tóng", "小": "xiǎo", "天": "tiān", "很": "hěn", "一": "yī", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "想": "xiǎng", "有": "yǒu", "个": "gè", "书": "shū", "喜欢": "xǐ huan", "今": "jīn", "新": "xīn", "去": "qù", "东西": "dōng xi", "买": "mǎi", "手": "shǒu", "明": "míng", "在": "zài", "电": "diàn", "作": "zuò", "那": "nà", "售货员": "shòu huò yuán", "穿": "chuān", "女": "nǚ", "男": "nán", "衣": "yī", "果": "guǒ", "中": "zhōng", "我们": "wǒ men", "他": "tā", "还": "hái", "做": "zuò", "饭": "fàn", "电话": "diàn huà", "里": "li", "上": "shàng", "桌子上": "zhuō zi shang", "医生": "yī shēng", "桌": "zhuō", "读": "dú", "唱": "chàng", "歌": "gē", "友": "yǒu", "朋": "péng", "睡": "shuì", "问": "wèn", "小朋友": "xiǎo péng yǒu", "觉": "jiào", "知": "zhī", "下": "xià", "雨": "yǔ", "了": "le", "来": "lái", "可": "kě", "以": "yǐ", "打": "dǎ", "四": "sì", "月": "yuè", "问题": "wèn tí", "服务员": "fú wù yuán", "中国": "Zhōng guó", "国": "guó", "写": "xiě", "话": "huà", "字": "zì", "她们": "tā men", "同学们": "tóng xué men", "爱": "ài", "狗": "gǒu", "游": "yóu", "让": "ràng", "教": "jiào", "面": "miàn", "爸": "bà", "足": "zú", "泳": "yǒng", "篮球": "lán qiú", "踢": "tī", "足球": "zú qiú", "球": "qiú", "得": "de", "题": "tí", "吃完": "chī wán", "条": "tiáo", "步": "bù", "跑": "pǎo", "动": "dòng", "儿": "ér", "出": "chū", "画": "huà", "画画": "huà huà", "网": "wǎng", "孩": "hái", "跳": "tiào", "舞": "wǔ", "包": "bāo", "问问": "wèn wen", "米": "mǐ", "子": "zi", "什": "shén", "么": "me", "习": "xí", "业": "yè", "我的": "wǒ de", "姐": "jiě", "练": "liàn", "作业": "zuò yè", "自": "zì", "准": "zhǔn", "很好": "hěn hǎo", "星": "xīng", "苹": "píng", "喜": "xǐ", "欢": "huān", "查": "chá", "鸡": "jī", "去吗": "qù ma", "蛋": "dàn", "糕": "gāo", "奶": "nǎi", "吃什么": "chī shén me", "想吃": "xiǎng chī", "熊猫": "xióng māo", "喝水": "hē shuǐ", "喝什么": "hē shén me", "吃完了": "chī wán le", "牛": "niú", "瓜": "guā", "程": "chéng", "感": "gǎn", "道": "dào", "香": "xiāng", "出去玩": "chū qù wán", "练一练": "liàn yi liàn", "标准": "biāo zhǔn", "面条": "miàn tiáo", "上门": "shàng mén", "给我": "gěi wǒ", "蕉": "jiāo", "谁知道": "shéi zhī dào", "妹": "mèi", "唱一唱": "chàng yi chàng", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "弟": "dì", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "怎": "zěn", "骆驼": "luò tuo", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "好了": "hǎo le", "篮": "lán", "四个": "sì gè", "西": "xī", "做什么": "zuò shén me",
      "把": "bǎ", "门": "mén", "关": "guān", "关上": "guān shang", "把门关上": "bǎ mén guān shang", "进": "jìn", "进来": "jìn lai", "请进": "qǐng jìn", "进门": "jìn mén", "洗澡": "xǐ zǎo", "洗": "xǐ", "澡": "zǎo", "它": "tā", "它们": "tā men", "它的": "tā de",
      "鱼": "yú", "小鱼": "xiǎo yú", "大鱼": "dà yú", "菜": "cài", "中国菜": "Zhōng guó cài", "果汁": "guǒ zhī", "汁": "zhī", "喝果汁": "hē guǒ zhī", "爱洗澡": "ài xǐ zǎo",
      "你在做什么": "nǐ zài zuò shén me", "可以": "kě yǐ", "怎么": "zěn me", "这里": "zhè li", "给": "gěi", "快": "kuài", "请": "qǐng", "小狗": "xiǎo gǒu", "小猫": "xiǎo māo", "今天": "jīn tiān", "吃": "chī", "喝": "hē", "还有": "hái yǒu", "米饭": "mǐ fàn", "和": "hé", "哪儿": "nǎr", "不好": "bù hǎo", "吃了": "chī le", "喝了": "hē le",
      "最": "zuì", "最爱": "zuì ài", "爱吃": "ài chī", "爱喝": "ài hē", "爱做": "ài zuò", "最爱吃": "zuì ài chī", "最爱喝": "zuì ài hē", "最爱做": "zuì ài zuò", "最喜欢": "zuì xǐ huan", "自己": "zì jǐ", "你自己": "nǐ zì jǐ",
      "面包": "miàn bāo", "蛋糕": "dàn gāo", "饺子": "jiǎo zi", "面条儿": "miàn tiáor", "鸡蛋": "jī dàn", "水果": "shuǐ guǒ", "西瓜": "xī guā", "苹果": "píng guǒ", "香蕉": "xiāng jiāo", "牛奶": "niú nǎi", "水": "shuǐ", "茶": "chá",
      "看书": "kàn shū", "学习": "xué xí", "写字": "xiě zì", "读书": "dú shū", "做题": "zuò tí", "写作业": "xiě zuò yè", "画画儿": "huà huàr", "问问题": "wèn wèn tí", "上网": "shàng wǎng", "运动": "yùn dòng", "跑步": "pǎo bù", "游泳": "yóu yǒng", "踢足球": "tī zú qiú", "打篮球": "dǎ lán qiú", "唱歌": "chàng gē", "跳舞": "tiào wǔ", "玩": "wán", "睡觉": "shuì jiào", "打电话": "dǎ diàn huà", "笑": "xiào", "哭": "kū", "买东西": "mǎi dōng xi", "穿新衣": "chuān xīn yī",
      "爷爷": "yé ye", "奶奶": "nǎi nai", "爸爸": "bà ba", "妈妈": "mā ma", "哥哥": "gē ge", "姐姐": "jiě jie", "弟弟": "dì di", "妹妹": "mèi mei", "同学": "tóng xué", "朋友": "péng you",
      "青菜": "qīng cài", "知道": "zhī dào", "谁": "shéi", "猫": "māo", "什么": "shén me",
      "饱": "bǎo", "吃饱": "chī bǎo", "不想": "bù xiǎng", "出去": "chū qu", "玩儿": "wánr", "吧": "ba", "做好": "zuò hǎo", "再": "zài", "觉得": "jué de", "两": "liǎng", "杯": "bēi", "哪个": "nǎ ge", "好喝": "hǎo hē", "都": "dōu", "下雨": "xià yǔ", "别": "bié", "感冒": "gǎn mào", "药": "yào", "看": "kàn", "那儿": "nàr", "呢": "ne", "做了": "zuò le",
      "宾果": "bīn guǒ", "做菜": "zuò cài", "洗手": "xǐ shǒu", "桌子": "zhuō zi", "出来": "chū lai", "都吃完了": "dōu chī wán le", "完": "wán", "调查": "diào chá",
    },
    cast: {
      mama: { zh: "妈妈", vi: "Mẹ", image: "../_cast/assets/img/face-yct-mama.webp", voice: "zh-CN-XiaoxiaoNeural" },
      baba: { zh: "爸爸", vi: "Bố", image: "../_cast/assets/img/face-yct-baba.webp", voice: "zh-CN-YunjianNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
    },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "请进，快把门关上", tone: "qǐng jìn, kuài bǎ mén guān shang", title: "Cún con trong phòng tắm", say: "请进，快把门关上。", place: "Mẹ nghe tiếng nước chảy trong phòng tắm. Nguyệt Nguyệt đang làm gì trong đó nhỉ?", image: img("scene-1"), book: "Sách trang 23 và 24",
        dialogue: [["mama", "你在做什么？我可以进来吗？", "Con đang làm gì thế? Mẹ vào được không?"], ["yueyue", "请进，快把门关上。", "Mẹ vào đi, đóng cửa lại nhanh lên ạ."], ["mama", "小狗怎么在这里？", "Sao cún con lại ở đây?"], ["yueyue", "我在给它洗澡。", "Con đang tắm cho nó ạ."]],
        words: [
          w("进", "jìn", "động từ", "vào", "come in, go in", "tiến", "w-jin", [["进门", "vào cửa"], ["进来", "đi vào (đây)"]], "请进: mời vào."),
          w("洗澡", "xǐzǎo", "động từ", "tắm", "take a shower or bath", "tẩy táo", "w-xizao", [["爱洗澡", "thích tắm"], ["我在给它洗澡。", "Con đang tắm cho nó."]]),
          w("它", "tā", "đại từ", "nó (con vật, đồ vật)", "it", "tha", "w-ta", [["它们", "chúng nó"], ["它的", "của nó"]], "它 đọc giống 他 và 她, nhưng dùng cho con vật và đồ vật."),
        ],
        grammar: [
          { title: "把门关上 Đóng cửa lại", formula: ["快", "把门", "关上。"], image: img("w-jin"), vi: "把 kéo đồ vật lên trước việc làm, để nói rõ mình làm gì với nó.",
            arrows: [{ from: "关上门。", to: "把门关上。", why: "Hai câu cùng nghĩa. Câu có 把 nói rõ: làm gì với cái cửa." }, { from: "把门关。", to: "把门关上。", why: "Sau 把, việc làm không đứng một mình: thêm 上 hoặc 了.", fix: true }, { from: "请进。", to: "请进，快把门关上。", why: "Thêm 快 để giục: nhanh lên." }],
            ex: [["请进，快把门关上。", "Mời vào, đóng cửa lại nhanh lên."]], build: [["快", "nhanh"], ["把门", "cái cửa"], ["关上。", "đóng lại"]], buildVi: "Đóng cửa lại nhanh lên." },
          { title: "给它洗澡 Làm cho ai", formula: ["我", "在给它", "洗澡。"], image: img("w-xizao"), vi: "给 + ai + việc làm: làm việc đó cho người hay con vật ấy.",
            arrows: [{ from: "我在洗澡。", to: "我在给它洗澡。", why: "Có 给它 thì mình tắm cho con cún, không phải mình tắm." }, { from: "我在洗澡给它。", to: "我在给它洗澡。", why: "给它 đứng trước việc làm.", fix: true }],
            ex: [["妈妈在给弟弟洗澡。", "Mẹ đang tắm cho em trai."]], build: [["我", "tớ"], ["在给它", "đang … cho nó"], ["洗澡。", "tắm"]], buildVi: "Tớ đang tắm cho nó." },
        ],
        strokes: ["把", "门", "进"],
      },
      {
        id: "2", time: "读一读 2", zh: "小猫把鱼吃了", tone: "xiǎo māo bǎ yú chī le", title: "Con cá biến mất!", say: "不好，小猫把鱼吃了！", place: "Bố nấu cơm tối. Minh Minh ngồi vào bàn, nhưng hình như thiếu một món…", image: img("scene-2"), book: "Sách trang 23 và 24",
        dialogue: [["mingming", "我们今天吃什么？", "Hôm nay mình ăn gì hả bố?"], ["baba", "吃鱼，还有米饭和菜，喝果汁。", "Ăn cá, còn có cơm và rau, uống nước ép."], ["mingming", "鱼？鱼在哪儿？", "Cá ạ? Cá đâu rồi ạ?"], ["baba", "不好，小猫把鱼吃了！", "Thôi chết, mèo con ăn mất cá rồi!"]],
        words: [
          w("鱼", "yú", "danh từ", "cá", "fish", "ngư", "w-yu", [["小鱼", "cá nhỏ"], ["大鱼", "cá to"]]),
          w("菜", "cài", "danh từ", "món ăn, rau", "(a dish of) cooked food", "thái", "w-cai", [["中国菜", "món ăn Trung Quốc"], ["米饭和菜", "cơm và thức ăn"]]),
          w("果汁", "guǒzhī", "danh từ", "nước ép trái cây", "juice", "quả trấp", "w-guozhi", [["喝果汁", "uống nước ép"]]),
        ],
        grammar: [
          { title: "把…吃了 / 把…喝了", formula: ["小猫", "把鱼", "吃了！"], image: img("w-yu"), vi: "Kể ai đã ăn hay uống hết thứ gì: 把 + món + 吃了 hoặc 喝了.",
            arrows: [{ from: "小猫吃了鱼。", to: "小猫把鱼吃了。", why: "Cùng nghĩa. Câu có 把 nhấn vào con cá: nó bị ăn mất rồi." }, { from: "爷爷把果汁吃了。", to: "爷爷把果汁喝了。", why: "Đồ uống thì 喝, không 吃.", fix: true }, { from: "小猫把鱼吃。", to: "小猫把鱼吃了。", why: "Ăn xong rồi thì thêm 了.", fix: true }],
            ex: [["弟弟把牛奶喝了。", "Em trai uống hết sữa rồi."]], build: [["小猫", "mèo con"], ["把鱼", "con cá"], ["吃了！", "ăn mất rồi"]], buildVi: "Mèo con ăn mất cá rồi!" },
        ],
        maker: { zh: "谁把什么吃了？", vi: "Ai ăn, uống hết cái gì?", note: "Chọn người, chọn món, rồi chọn 吃了 hay 喝了. Đồ ăn thì 吃, đồ uống thì 喝.", no: "Đồ ăn thì 吃, đồ uống thì 喝. Chọn lại nhé!",
          rows: [
            { vi: "Ai?", opts: [["xiaomao", "小猫", "mèo con"], ["didi", "弟弟", "em trai"], ["meimei", "妹妹", "em gái"], ["yeye", "爷爷", "ông"]] },
            { vi: "Món gì?", opts: Object.entries(FOOD).map(([k, [z, v, p]]) => [k, z, v, img(p)]) },
            { vi: "Làm gì?", opts: [["chi", "吃了", "ăn hết"], ["he", "喝了", "uống hết"]] },
          ],
          out: ([who, f, v]) => { const W = { xiaomao: ["小猫", "Mèo con"], didi: ["弟弟", "Em trai"], meimei: ["妹妹", "Em gái"], yeye: ["爷爷", "Ông"] }[who], F = FOOD[f]; if ((v === "he") !== DRINK.includes(f)) return null; return [`${W[0]}把${F[0]}${v === "he" ? "喝了" : "吃了"}。`, `${W[1]} ${v === "he" ? "uống" : "ăn"} hết ${F[1]} rồi.`]; } },
        pairTitle: "Hai bạn một cặp: hỏi về bữa ăn", pair: [["我们今天吃什么？", "Hôm nay mình ăn gì?"], ["吃鱼，还有米饭和菜。", "Ăn cá, còn có cơm và rau."], ["你爱喝什么？", "Bạn thích uống gì?"], ["我爱喝果汁。", "Tớ thích uống nước ép."]],
        strokes: ["鱼", "菜"],
      },
      {
        id: "3", time: "调查", zh: "你最爱吃什么", tone: "nǐ zuì ài chī shén me", title: "Điều tra: cả nhà thích gì nhất?", say: "你最爱吃什么？", place: "Làm phóng viên nhí: hỏi cả nhà và bạn bè thích ăn gì, uống gì, làm gì nhất.", image: img("scene-3"), book: "Sách trang 23 và 25", words: [], grammar: [], strokes: ["它"],
        survey: {
          people: [["爷爷/奶奶", "Ông / bà"], ["爸爸/妈妈", "Bố / mẹ"], ["哥哥/姐姐", "Anh / chị"], ["弟弟/妹妹", "Em trai / em gái"], ["同学/朋友", "Bạn cùng lớp / bạn thân"], ["小猫/小狗", "Mèo con / cún con"], ["你自己", "Chính bạn"]],
          cols: [
            ["最爱吃", "thích ăn nhất", [["米饭", "cơm"], ["面包", "bánh mì"], ["蛋糕", "bánh ngọt"], ["饺子", "sủi cảo"], ["面条儿", "mì"], ["鸡蛋", "trứng gà"], ["菜", "rau, món ăn"], ["水果", "trái cây"], ["西瓜", "dưa hấu"], ["苹果", "táo"], ["香蕉", "chuối"], ["鱼", "cá"]]],
            ["最爱喝", "thích uống nhất", [["牛奶", "sữa"], ["水", "nước"], ["茶", "trà"], ["果汁", "nước ép"]]],
            ["最爱做", "thích làm nhất", [["看书", "đọc sách"], ["学习", "học bài"], ["写字", "viết chữ"], ["读书", "đọc sách to"], ["做题", "làm bài tập"], ["写作业", "làm bài về nhà"], ["画画儿", "vẽ tranh"], ["问问题", "hỏi bài"], ["上网", "lên mạng"], ["运动", "tập thể thao"], ["跑步", "chạy bộ"], ["游泳", "bơi"], ["踢足球", "đá bóng"], ["打篮球", "chơi bóng rổ"], ["唱歌", "hát"], ["跳舞", "nhảy múa"], ["玩", "chơi"], ["睡觉", "ngủ"], ["打电话", "gọi điện thoại"], ["洗澡", "tắm"], ["笑", "cười"], ["哭", "khóc"], ["买东西", "mua đồ"], ["穿新衣", "mặc áo mới"]]],
          ],
        },
        game: { zh: "宾果", vi: "Bingo từ mới", how: ["Mỗi bạn kẻ một bảng 3×3 và viết chín từ dưới đây vào chín ô, theo thứ tự tùy thích.", "Cô đọc một từ, ví dụ 果汁. Bạn nào có từ đó thì khoanh lại.", "Ba ô thẳng hàng (ngang, dọc hay chéo) thì hô to “Bingo!”"],
          say: [["鱼", "cá"], ["菜", "món ăn"], ["果汁", "nước ép"], ["洗澡", "tắm"], ["进", "vào"], ["它", "nó"], ["米饭", "cơm"], ["牛奶", "sữa"], ["面包", "bánh mì"]] },
      },
      {
        id: "4", time: "唱一唱", zh: "奶奶爱吃青菜", tone: "nǎi nai ài chī qīng cài", title: "Bài vè bữa cơm cả nhà", say: "奶奶爱吃青菜，把青菜吃了。", place: "Cả nhà ngồi quanh bàn tròn. Ai thích ăn gì, uống gì? Ai biết?", image: img("scene-4"), book: "Sách trang 26", grammar: [], strokes: ["吃", "喝"],
        words: [
          w("青菜", "qīngcài", "danh từ", "rau xanh", "green vegetables", "thanh thái", "w-qingcai", [["奶奶爱吃青菜。", "Bà thích ăn rau xanh."]]),
          w("面包", "miànbāo", "danh từ", "bánh mì", "bread", "diện bao", "w-mianbao", [["把面包吃了", "ăn hết bánh mì"]]),
          w("知道", "zhīdào", "động từ", "biết", "know", "tri đạo", "w-zhidao", [["妈妈知道。", "Mẹ biết."], ["谁知道？", "Ai biết?"]]),
        ],
        song: { zh: "奶奶爱吃青菜", vi: "Bài vè: Bà thích ăn rau xanh", image: img("song-table"), act: "Đọc câu nào thì làm động tác câu đó.", note: "Bốn câu đầu cả lớp vừa đọc vừa làm động tác ăn, uống. Bốn câu sau chia hai đội: một đội hỏi, một đội trả lời.",
          lines: [["奶奶爱吃青菜，把青菜吃了。", "Bà thích ăn rau xanh, ăn hết rau xanh rồi.", "Gắp rau"], ["爷爷爱喝果汁，把果汁喝了。", "Ông thích uống nước ép, uống hết nước ép rồi.", "Nâng cốc uống"], ["妹妹爱吃面包，把面包吃了。", "Em gái thích ăn bánh mì, ăn hết bánh mì rồi.", "Cắn một miếng"], ["弟弟爱喝牛奶，把牛奶喝了。", "Em trai thích uống sữa, uống hết sữa rồi.", "Xoa bụng"],
            ["哥哥爱吃什么？妈妈知道。", "Anh thích ăn gì? Mẹ biết.", "Chỉ vào mẹ"], ["姐姐爱喝什么？爸爸知道。", "Chị thích uống gì? Bố biết.", "Chỉ vào bố"], ["猫爱吃什么？小鱼知道。", "Mèo thích ăn gì? Cá con biết.", "Kêu meo meo"], ["我爱喝什么？谁知道？", "Tớ thích uống gì? Ai biết nào?", "Giơ hai tay hỏi cả lớp"]] },
      },
      {
        id: "5", time: "练一练", zh: "把菜吃了", tone: "bǎ cài chī le", title: "Làm bài trong sách", say: "把菜吃了。", place: "Cửa đóng rồi, ngồi vào bàn làm bài kiểm tra trong sách.", image: img("scene-5"), book: "Sách trang 27", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe hai bạn nói rồi chọn câu trả lời đúng. Câu 5 đến 8: đọc rồi chọn hình.", bank: [["A", img("test-a"), null, "mẹ nấu ăn, con đứng cạnh"], ["B", img("test-b"), null, "hai cốc nước ép"], ["C", img("test-c"), null, "bạn trai không chịu ăn"], ["D", img("test-d"), null, "bạn gái che ô dưới mưa"]],
          items: [
            { kind: "abc", lines: [["b", "妈妈，我的鱼呢？"], ["a", "小猫把鱼吃了。"], ["", "小猫做了什么？"]], opts: ["它把菜吃了", "它把鱼吃了", "它把面包吃了"], a: "B", vi: "Mẹ ơi, cá của con đâu? Mèo con ăn mất cá rồi. Mèo con đã làm gì?", why: "小猫把鱼吃了: mèo ăn mất cá." },
            { kind: "abc", lines: [["a", "我可以进来吗？"], ["b", "请进，快把门关上。"], ["", "男的让女的做什么？"]], opts: ["把门关上", "把药吃了", "把水喝了"], a: "A", vi: "Tớ vào được không? Mời vào, đóng cửa lại nhanh lên. Bạn trai nhờ bạn gái làm gì?", why: "请进，快把门关上。" },
            { kind: "abc", lines: [["a", "水、牛奶、果汁，你最喜欢喝哪个？"], ["b", "我最喜欢喝果汁。"], ["", "男的最喜欢喝什么？"]], opts: ["水", "牛奶", "果汁"], a: "C", vi: "Nước, sữa, nước ép, cậu thích uống cái nào nhất? Tớ thích uống nước ép nhất. Bạn trai thích uống gì nhất?", why: "我最喜欢喝果汁。" },
            { kind: "abc", lines: [["a", "爸爸，我们的小猫呢？"], ["b", "小猫在那儿看鱼游泳呢。"], ["", "小猫在做什么？"]], opts: ["在吃鱼", "看鱼游泳", "在洗澡"], a: "B", vi: "Bố ơi, mèo con của mình đâu? Mèo con đang ở kia xem cá bơi. Mèo con đang làm gì?", why: "看鱼游泳: xem cá bơi." },
            { kind: "pick", lines: [["a", "把菜吃了。"], ["b", "我吃饱了，不想吃了。"]], a: "C", vi: "Ăn hết rau đi. Con no rồi, không muốn ăn nữa.", why: "Bạn trai đẩy đĩa ra, không chịu ăn." },
            { kind: "pick", lines: [["a", "妈妈，我们出去玩儿吧。"], ["b", "妈妈把菜做好了，吃了饭再出去玩儿。"]], a: "A", vi: "Mẹ ơi, mình ra ngoài chơi đi. Mẹ nấu xong rồi, ăn cơm rồi hẵng đi chơi.", why: "Mẹ đang nấu ăn." },
            { kind: "pick", lines: [["a", "你觉得这两杯果汁哪个好喝？"], ["b", "我觉得都很好喝。"]], a: "B", vi: "Cậu thấy hai cốc nước ép này cốc nào ngon? Tớ thấy đều ngon.", why: "Hình B có hai cốc nước ép." },
            { kind: "pick", lines: [["a", "下雨了。"], ["b", "快进来吧，别感冒了。"]], a: "D", vi: "Mưa rồi. Vào nhanh đi, kẻo bị cảm.", why: "Bạn gái đang che ô dưới mưa." },
          ] },
        tricky: [["x", "xǐ", "Lưỡi chạm răng dưới, đọc gần như “xi” nhẹ hơi, giọng xuống rồi lên.", "洗"], ["z", "zǎo", "Không bật hơi, đọc gần như “chảo” nhẹ, giọng xuống rồi lên.", "澡"], ["c", "cài", "Bật hơi mạnh như “ts”, giọng rơi.", "菜"], ["zh", "zhī", "Uốn lưỡi, không bật hơi, giọng cao và bằng.", "汁"]],
      },
    ],
    walk: { intro: "Trong nhà có sáu cánh cửa đang mở. Nói đúng câu thì một cánh cửa đóng lại.", got: "Cạch! Cửa đóng rồi.", all: "Cả sáu cánh cửa đều đóng, nhà ấm áp rồi!", some: "Đóng được {n} cửa rồi. Đi thêm một vòng cho đủ sáu cửa nhé.",
      stops: [
        { time: "1", vi: "Gõ cửa phòng bạn, xin vào.", a: "我可以进来吗？", o: ["我可以出来吗？", "你可以进来吗？"] }, { time: "2", vi: "Mời bạn vào và nhờ đóng cửa.", a: "请进，快把门关上。", o: ["请进，快把门吃了。", "请进，快关上把门。"] }, { time: "3", vi: "Bạn hỏi mình đang làm gì. Mình đang tắm cho cún.", a: "我在给它洗澡。", o: ["它在给我洗澡。", "我在洗澡给它。"] },
        { time: "4", vi: "Hỏi bố hôm nay ăn gì.", a: "我们今天吃什么？", o: ["我们今天喝什么？", "我们今天吃什么吗？"] }, { time: "5", vi: "Thôi chết, mèo con ăn mất cá rồi!", a: "不好，小猫把鱼吃了！", o: ["不好，小猫把鱼喝了！", "不好，鱼把小猫吃了！"] }, { time: "6", vi: "Em trai uống hết sữa rồi.", a: "弟弟把牛奶喝了。", o: ["弟弟把牛奶吃了。", "牛奶把弟弟喝了。"] },
      ] },
    cando: [["Xin vào phòng", "我可以进来吗？"], ["Mời vào và nhờ đóng cửa", "请进，快把门关上。"], ["Nói đang làm gì cho ai", "我在给它洗澡。"], ["Kể ai ăn, uống hết thứ gì", "小猫把鱼吃了。"], ["Hỏi bạn thích ăn gì nhất", "你最爱吃什么？"]],
    questions: [
      mc("1", "Mẹ hỏi gì trước khi vào phòng?", "我可以进来吗？", ["我可以出去吗？", "你在吃什么？"]), mc("1", "女孩让妈妈做什么？ Bạn gái nhờ mẹ làm gì?", "把门关上", ["把鱼吃了", "给小狗洗澡"], "月月 nói: 请进，快把门关上。"), or("1", "Xếp câu: Đóng cửa lại nhanh lên.", ["快", "把门", "关上。"]), li("1", "洗澡", "洗澡", ["洗手", "喝水"]), tn("1", "进", "jìn", ["jīn", "jǐn"]),
      mc("2", "鱼在哪儿？ Con cá đâu rồi?", "小猫把鱼吃了。", ["鱼在桌子上。", "爸爸把鱼喝了。"], "爸爸 nói: 不好，小猫把鱼吃了！"), mc("2", "Hôm nay nhà Minh Minh uống gì?", "果汁", ["牛奶", "茶"]), or("2", "Xếp câu: Mèo con ăn mất cá rồi!", ["小猫", "把鱼", "吃了！"]), li("2", "果汁", "果汁", ["牛奶", "米饭"]), tf("2", "“爷爷把果汁吃了。” là câu đúng.", "Sai", "Nước ép thì 喝: 爷爷把果汁喝了。"),
      mc("3", "“最爱喝” nghĩa là gì?", "thích uống nhất", ["không thích uống", "đang uống"]), mc("3", "Câu nào hỏi bạn thích ăn gì nhất?", "你最爱吃什么？", ["你最爱喝什么？", "你在吃什么？"]), li("3", "跑步", "跑步", ["游泳", "唱歌"]), tf("3", "水, 牛奶 và 茶 đều là đồ uống.", "Đúng"), tn("3", "菜", "cài", ["cǎi", "cái"]),
      mc("4", "奶奶爱吃什么？", "青菜", ["面包", "鱼"]), mc("4", "弟弟把什么喝了？", "牛奶", ["果汁", "青菜"]), mc("4", "姐姐爱喝什么？谁知道？", "爸爸", ["妈妈", "小鱼"], "姐姐爱喝什么？爸爸知道。"), li("4", "面包", "面包", ["面条儿", "米饭"]), tn("4", "知道", "zhīdào", ["zhídào", "zhǐdào"]),
      mc("5", "小猫在那儿看鱼游泳呢。 Mèo con đang làm gì?", "看鱼游泳", ["在吃鱼", "在洗澡"]), mc("5", "下雨了。 Nói gì với bạn đang đứng ngoài mưa?", "快进来吧，别感冒了。", ["快出去玩儿吧。", "把果汁喝了。"]), li("5", "感冒", "感冒", ["洗澡", "进来"]), tf("5", "“我吃饱了” nghĩa là tớ còn đói.", "Sai", "饱 là no: tớ no rồi."),
    ],
    /* the four doors of the landing: who is inside, what they say after the knock */
    doors: [["r-1", "yueyue", "请进，快把门关上。我在给小狗洗澡。", "Vào đi, đóng cửa nhanh lên. Tớ đang tắm cho cún."], ["r-2", "baba", "请进，快把门关上。我在做菜。", "Vào đi, đóng cửa lại. Bố đang nấu ăn."], ["r-3", "mingming", "请进，快把门关上。我在看书。", "Vào đi, đóng cửa lại. Tớ đang đọc sách."], ["r-4", "baba", "不好，小猫把鱼吃了！", "Thôi chết, mèo con ăn mất cá rồi!"]],
    knock: "你在做什么？我可以进来吗？",
    /* the dinner table of the chant: who, what they love, which picture, 吃 or 喝 */
    table: [["奶奶", "Bà", "青菜", "rau xanh", "w-qingcai", "chi"], ["爷爷", "Ông", "果汁", "nước ép", "w-guozhi", "he"], ["妹妹", "Em gái", "面包", "bánh mì", "w-mianbao", "chi"], ["弟弟", "Em trai", "牛奶", "sữa", "p-niunai", "he"], ["小猫", "Mèo con", "鱼", "cá", "w-yu", "chi"]],
  };
  const U = window.PCA_UNIT;
  U.extraSay = [U.knock, "四个门都关上了！", "都吃完了！", ...U.doors.map((d) => d[2]), ...U.table.flatMap(([p, , f, , , v]) => [`${p}爱${v === "he" ? "喝" : "吃"}什么？`, `${p}把${f}${v === "he" ? "喝了" : "吃了"}。`]),
    ...U.lessons[2].survey.people.map(([p]) => `${p.split("/")[0]}最爱吃什么？`), ...U.lessons[2].survey.cols.flatMap(([c, , o]) => o.map(([x]) => `${c}${x}`))];
})();
