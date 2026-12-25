/* YCT 4 (YCT标准教程 4), Lesson 5: 把门关上。 All content of the review page and the presentation. Source: book pages 23–27,
   test scripts and answers at the back of the book. For children of about 6 to 10. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct4-lesson5-dollhouse", course: "YCT 4", lesson: "Bài 5", kit: "yct", digits: true,
      title: "把门关上。", titlePy: "Bǎ mén guānshang", titleVi: "Đóng cửa lại đi.", hero: "把门关上。", heroPy: "bǎ mén guān shang",
      line: "Nghe một việc cần làm rồi bấm vào đúng căn phòng.",
      about: "Nhờ làm việc nhà với 把: 把门关上, kể chuyện 小猫把鱼吃了, mời 请进, nói đang làm gì với 在. Trang làm theo ngôi nhà búp bê: sáu căn phòng đổi hình khi làm đúng việc, bảng hỏi cả nhà 最爱吃什么, bài vè bữa cơm và lời kể về thú cưng.",
      theme: "#6b3fa0", navLabel: "Các căn phòng", startLabel: "Vào nhà", home: "../../index.html",
    },
    design: { concept: "a doll's house cut open so all rooms can be seen", navigation: "little doors with a knocker", signature: "listen to a job in a 把 sentence and do it in the right room", fonts: ["Cherry Bomb One", "LXGW WenKai GB", "Andika"], palette: ["#6b3fa0", "#2b1747", "#f8f1ff", "#ffb7cb", "#7ccbd6"] },
    hero: { image: img("hero"), focus: "50% 40%" },
    rooms: [["把门关上。", "Đóng cửa lại.", "门关上了。", "Cửa đóng rồi.", "r-door"], ["给小狗洗澡。", "Tắm cho chó con.", "小狗洗完澡了。", "Chó con tắm xong rồi.", "r-dog"], ["把果汁喝了。", "Uống hết nước ép đi.", "果汁喝完了。", "Nước ép uống hết rồi.", "r-juice"], ["把面包吃了。", "Ăn hết bánh mì đi.", "面包吃完了。", "Bánh mì ăn hết rồi.", "r-bread"], ["请小猫进来。", "Mời mèo con vào nhà.", "小猫进来了。", "Mèo con vào nhà rồi.", "r-cat"], ["把鱼吃了。", "Ăn hết cá đi.", "鱼吃完了。", "Cá ăn hết rồi.", "r-fish"]],
    survey: {
      who: [["爷爷", "ông"], ["奶奶", "bà"], ["爸爸", "bố"], ["妈妈", "mẹ"], ["哥哥", "anh"], ["姐姐", "chị"], ["弟弟", "em trai"], ["妹妹", "em gái"], ["同学", "bạn cùng lớp"], ["朋友", "bạn bè"], ["小猫", "mèo con"], ["小狗", "chó con"], ["我自己", "chính tớ"]],
      cols: [["最爱吃", "thích ăn nhất", [["米饭", "cơm"], ["面包", "bánh mì"], ["蛋糕", "bánh ngọt"], ["饺子", "sủi cảo"], ["面条儿", "mì"], ["鸡蛋", "trứng gà"], ["菜", "món rau, món xào"], ["水果", "trái cây"], ["西瓜", "dưa hấu"], ["苹果", "táo"], ["香蕉", "chuối"]]], ["最爱喝", "thích uống nhất", [["牛奶", "sữa"], ["水", "nước"], ["茶", "trà"], ["果汁", "nước ép"]]],
        ["最爱", "thích làm nhất", [["看书", "xem sách"], ["学习", "học bài"], ["写字", "viết chữ"], ["读书", "đọc sách"], ["做题", "làm bài"], ["写作业", "làm bài tập"], ["画画儿", "vẽ tranh"], ["问问题", "hỏi"], ["上网", "lên mạng"], ["运动", "vận động"], ["跑步", "chạy bộ"], ["游泳", "bơi"], ["踢足球", "đá bóng"], ["打篮球", "chơi bóng rổ"], ["唱歌", "hát"], ["跳舞", "nhảy múa"], ["玩", "chơi"], ["睡觉", "ngủ"], ["打电话", "gọi điện"], ["洗澡", "tắm"], ["笑", "cười"], ["哭", "khóc"], ["买东西", "mua sắm"], ["穿新衣", "mặc đồ mới"]]]],
    },
    lexicon: {
      /* earlier lessons */ "务": "wù", "大家": "dà jiā", "老师": "lǎo shī", "再见": "zài jiàn", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "同": "tóng", "见": "jiàn", "小": "xiǎo", "天": "tiān", "很": "hěn", "一": "yī", "请": "qǐng", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "吗": "ma", "想": "xiǎng", "有": "yǒu", "个": "gè", "两": "liǎng", "书": "shū", "今天": "jīn tiān", "今": "jīn", "新": "xīn", "去": "qù", "哪儿": "nǎ r", "买": "mǎi", "看": "kàn", "吧": "ba", "在": "zài", "电": "diàn", "作": "zuò", "一家": "yì jiā", "那": "nà", "售货员": "shòu huò yuán", "穿": "chuān", "女": "nǚ", "男": "nán", "好吃": "hǎo chī", "水": "shuǐ", "衣": "yī", "果": "guǒ", "中": "zhōng", "我们": "wǒ men", "他": "tā", "还": "hái", "和": "hé", "呢": "ne", "做": "zuò", "饭": "fàn", "电话": "diàn huà", "他们": "tā men", "里": "li", "上": "shàng", "桌子上": "zhuō zi shang", "桌子": "zhuō zi", "吃饭": "chī fàn", "医生": "yī shēng", "桌": "zhuō", "读": "dú", "唱": "chàng", "歌": "gē", "电视": "diàn shì", "看电视": "kàn diàn shì", "友": "yǒu", "朋": "péng", "不知道": "bù zhī dào", "睡": "shuì", "问": "wèn", "说": "shuō", "小朋友": "xiǎo péng yǒu", "不想": "bù xiǎng", "觉": "jiào", "开": "kāi", "知": "zhī", "下": "xià", "雨": "yǔ", "了": "le", "来": "lái", "喝": "hē", "可": "kě", "以": "yǐ", "打": "dǎ", "月": "yuè", "问题": "wèn tí", "服务员": "fú wù yuán", "给": "gěi", "杯": "bēi", "中国": "Zhōng guó", "国": "guó", "写": "xiě", "都": "dōu", "话": "huà", "字": "zì", "她们": "tā men", "同学们": "tóng xué men", "家人": "jiā rén", "完": "wán", "说一说": "shuō yi shuō", "只": "zhī", "猫": "māo", "小猫": "xiǎo māo", "狗": "gǒu", "教": "jiào", "起": "qǐ", "洗": "xǐ", "面": "miàn", "快": "kuài", "爸": "bà", "足": "zú", "泳": "yǒng", "篮球": "lán qiú", "踢": "tī", "足球": "zú qiú", "球": "qiú", "得": "de", "门": "mén", "题": "tí", "洗完": "xǐ wán", "做好": "zuò hǎo", "条": "tiáo", "步": "bù", "跑": "pǎo", "动": "dòng", "最": "zuì", "儿": "ér", "出": "chū", "每": "měi", "画": "huà", "画画": "huà huà", "网": "wǎng", "孩": "hái", "跳": "tiào", "舞": "wǔ", "起来": "qǐ lái", "包": "bāo", "问问": "wèn wen", "一家人": "yì jiā rén", "米": "mǐ", "子": "zi", "什": "shén", "么": "me", "习": "xí", "业": "yè", "我的": "wǒ de", "姐": "jiě", "练": "liàn", "作业": "zuò yè", "自": "zì", "准": "zhǔn", "很好": "hěn hǎo", "星": "xīng", "苹": "píng", "喜": "xǐ", "欢": "huān", "查": "chá", "关": "guān", "鸡": "jī", "蛋": "dàn", "糕": "gāo", "奶": "nǎi", "吃什么": "chī shén me", "想吃": "xiǎng chī", "开门": "kāi mén", "视": "shì", "吃了": "chī le", "喝了": "hē le", "熊猫": "xióng māo", "关门": "guān mén", "喝水": "hē shuǐ", "动物": "dòng wù", "喝什么": "hē shén me", "喝茶": "hē chá", "吃完了": "chī wán le", "爱吃": "ài chī", "灯": "dēng", "牛": "niú", "瓜": "guā", "澡": "zǎo", "程": "chéng", "物": "wù", "感": "gǎn", "道": "dào", "香": "xiāng", "最爱喝": "zuì ài hē", "出去玩": "chū qù wán", "练一练": "liàn yi liàn", "标准": "biāo zhǔn", "不爱": "bú ài", "面条": "miàn tiáo", "上门": "shàng mén", "给我": "gěi wǒ", "蕉": "jiāo", "谁知道": "shéi zhī dào", "吃药": "chī yào", "妹": "mèi", "男孩": "nán hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "弟": "dì", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "怎": "zěn", "骆驼": "luò tuo", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "好了": "hǎo le", "宾果": "bīn guǒ", "汁": "zhī", "篮": "lán", "西": "xī", "做什么": "zuò shén me", "己": "jǐ", "孙悟空": "sūn wù kōng", "超人": "chāo rén", "机器人": "jī qì rén", "完了": "wán le", "小猴子": "xiǎo hóu zi",
      "把": "bǎ", "关上": "guān shang", "关上了": "guān shang le", "请进": "qǐng jìn", "进": "jìn", "进来": "jìn lai", "进门": "jìn mén", "它": "tā", "它们": "tā men", "它的": "tā de", "洗澡": "xǐ zǎo", "洗完澡了": "xǐ wán zǎo le", "鱼": "yú", "小鱼": "xiǎo yú", "大鱼": "dà yú", "菜": "cài", "青菜": "qīng cài", "中国菜": "zhōng guó cài", "果汁": "guǒ zhī", "可以": "kě yǐ", "小狗": "xiǎo gǒu", "怎么": "zěn me", "这里": "zhè li", "在哪儿": "zài nǎ r", "不好": "bù hǎo", "米饭": "mǐ fàn", "还有": "hái yǒu", "爱": "ài", "最爱": "zuì ài", "奶奶": "nǎi nai", "爷爷": "yé ye", "妹妹": "mèi mei", "弟弟": "dì di", "哥哥": "gē ge", "姐姐": "jiě jie", "妈妈": "mā ma", "爸爸": "bà ba", "知道": "zhī dào", "牛奶": "niú nǎi", "面包": "miàn bāo", "谁": "shéi", "女孩": "nǚ hái", "让": "ràng", "蛋糕": "dàn gāo", "饺子": "jiǎo zi", "面条儿": "miàn tiáo r", "鸡蛋": "jī dàn", "水果": "shuǐ guǒ", "西瓜": "xī guā", "苹果": "píng guǒ", "香蕉": "xiāng jiāo", "茶": "chá", "看书": "kàn shū", "学习": "xué xí", "写字": "xiě zì", "读书": "dú shū", "做题": "zuò tí", "写作业": "xiě zuò yè", "画画儿": "huà huà r", "问问题": "wèn wèn tí", "上网": "shàng wǎng", "运动": "yùn dòng", "跑步": "pǎo bù", "游泳": "yóu yǒng", "踢足球": "tī zú qiú", "打篮球": "dǎ lán qiú", "唱歌": "chàng gē", "跳舞": "tiào wǔ", "玩": "wán", "睡觉": "shuì jiào", "打电话": "dǎ diàn huà", "笑": "xiào", "哭": "kū", "买东西": "mǎi dōng xi", "穿新衣": "chuān xīn yī", "同学": "tóng xué", "朋友": "péng you", "自己": "zì jǐ", "药": "yào", "饱": "bǎo", "吃饱了": "chī bǎo le", "出去": "chū qù", "玩儿": "wá nr", "做好了": "zuò hǎo le", "再": "zài", "觉得": "jué de", "两杯": "liǎng bēi", "哪个": "nǎ ge", "好喝": "hǎo hē", "下雨": "xià yǔ", "感冒": "gǎn mào", "别": "bié", "喜欢": "xǐ huan", "一只": "yì zhī", "一条": "yì tiáo", "每天": "měi tiān", "调查": "diào chá", "喝完": "hē wán", "吃完": "chī wán", "什么": "shén me", "东西": "dōng xi", "游": "yóu", "那儿": "nà r",
    },
    cast: { ...{
      mama: { zh: "妈妈", vi: "Mẹ", image: "../_cast/assets/img/face-yct-mama.webp", voice: "zh-CN-XiaoxiaoNeural" },
      baba: { zh: "爸爸", vi: "Bố", image: "../_cast/assets/img/face-yct-baba.webp", voice: "zh-CN-YunjianNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
    } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "请进，把门关上", tone: "qǐng jìn, bǎ mén guān shang", title: "Ai đang tắm thế?", say: "请进，快把门关上。", place: "Nước chảy lênh láng ra tận cửa phòng tắm. Mẹ gõ cửa: có chuyện gì vậy?", image: img("scene-1"), book: "Sách trang 23 và 24",
        dialogue: [["mama", "你在做什么？我可以进来吗？", "Con đang làm gì đấy? Mẹ vào được không?"], ["yueyue", "请进，快把门关上。", "Mẹ vào đi, mau đóng cửa lại ạ."], ["mama", "小狗怎么在这里？", "Sao chó con lại ở đây?"], ["yueyue", "我在给它洗澡。", "Con đang tắm cho nó."]],
        words: [
          w("进", "jìn", "động từ", "vào", "to come in", "tiến", "w-jin", [["进门", "vào cửa"], ["进来", "vào đây"]]),
          w("它", "tā", "đại từ", "nó (con vật, đồ vật)", "it", "tha", "w-ta", [["它们", "chúng nó"], ["它的", "của nó"]]),
          w("洗澡", "xǐzǎo", "động từ", "tắm", "to take a bath", "tẩy táo", "w-xizao", [["爱洗澡", "thích tắm"]]),
        ],
        grammar: [
          { title: "把门关上: làm gì với cái cửa?", formula: ["把", "门", "关上"], image: img("w-jin"), vi: "把 kéo đồ vật lên trước, rồi mới nói làm gì với nó. Sau động từ luôn có thêm một chút: 上, 了…",
            arrows: [{ from: "关上门。", to: "把门关上。", why: "把 đưa 门 lên trước." }, { from: "把门关。", to: "把门关上。", why: "Chỉ có 关 thì cụt, phải thêm 上.", fix: true }, { from: "把关上门。", to: "把门关上。", why: "Đồ vật đứng ngay sau 把.", fix: true }],
            ex: [["快把门关上。", "Mau đóng cửa lại."]], build: [["请", "xin hãy"], ["把", "đem"], ["门", "cửa"], ["关上。", "đóng lại"]], buildVi: "Xin hãy đóng cửa lại." },
          { title: "在 + 给它洗澡: đang làm gì cho ai", formula: ["我", "在", "给它", "洗澡"], image: img("w-xizao"), vi: "在 trước việc làm nghĩa là “đang”. 给它 (cho nó) đứng trước 洗澡.",
            arrows: [{ from: "我给它洗澡。", to: "我在给它洗澡。", why: "Thêm 在: đang làm." }, { from: "我洗澡它。", to: "我给它洗澡。", why: "Tắm cho ai thì dùng 给.", fix: true }],
            ex: [["我在给它洗澡。", "Con đang tắm cho nó."]], build: [["妈妈", "mẹ"], ["在", "đang"], ["给弟弟", "cho em trai"], ["洗澡。", "tắm"]], buildVi: "Mẹ đang tắm cho em trai." },
        ],
        strokes: ["进", "它"],
      },
      {
        id: "2", time: "读一读 2", zh: "鱼在哪儿", tone: "yú zài nǎ r", title: "Con cá đâu rồi?", say: "小猫把鱼吃了！", place: "Cơm nóng, món xào thơm, nước ép mát. Mà sao đĩa cá trống trơn?", image: img("scene-2"), book: "Sách trang 23 và 24",
        dialogue: [["yueyue", "我们今天吃什么？", "Hôm nay nhà mình ăn gì ạ?"], ["baba", "吃鱼，还有米饭和菜，喝果汁。", "Ăn cá, còn có cơm và món xào, uống nước ép."], ["yueyue", "鱼？鱼在哪儿？", "Cá ạ? Cá ở đâu ạ?"], ["baba", "不好，小猫把鱼吃了！", "Chết rồi, mèo con ăn hết cá rồi!"]],
        words: [
          w("鱼", "yú", "danh từ", "cá", "fish", "ngư", "w-yu", [["小鱼", "cá nhỏ"], ["大鱼", "cá to"]]),
          w("菜", "cài", "danh từ", "món ăn (đã nấu), rau", "a dish of cooked food", "thái", "w-cai", [["中国菜", "món Trung Quốc"]]),
          w("果汁", "guǒzhī", "danh từ", "nước ép trái cây", "juice", "quả chấp", "w-guozhi", [["喝果汁", "uống nước ép"]]),
        ],
        grammar: [
          { title: "小猫把鱼吃了: ai đã làm gì với cái gì?", formula: ["小猫", "把", "鱼", "吃", "了"], image: img("w-yu"), vi: "Ai làm thì đứng đầu, rồi 把, rồi đồ vật, cuối cùng là việc đã xong với 了.",
            arrows: [{ from: "小猫吃了鱼。", to: "小猫把鱼吃了。", why: "把 đưa con cá lên trước: con cá ấy mất rồi!" }, { from: "小猫把鱼吃。", to: "小猫把鱼吃了。", why: "Xong rồi thì phải có 了.", fix: true }, { from: "小猫把鱼吃了。", to: "弟弟把牛奶喝了。", why: "Thay người, thay đồ vật, thay việc." }],
            ex: [["不好，小猫把鱼吃了！", "Chết rồi, mèo con ăn hết cá rồi!"]], build: [["妹妹", "em gái"], ["把", "đem"], ["果汁", "nước ép"], ["喝了。", "uống hết"]], buildVi: "Em gái uống hết nước ép rồi." },
        ],
        game: { zh: "宾果", vi: "Trò Bingo", how: ["Mỗi bạn kẻ một bảng ba hàng ba cột, viết chín từ vào các ô.", "Thầy cô đọc từ, ai có từ đó thì khoanh tròn.", "Ba ô khoanh nằm thẳng hàng thì hô to “Bingo!”."], say: [["进来", "vào đây"], ["洗澡", "tắm"], ["果汁", "nước ép"], ["中国菜", "món Trung Quốc"], ["小鱼", "cá nhỏ"]] },
        maker: { zh: "我的小动物", vi: "Kể về thú cưng", note: "Bạn có nuôi con vật nào không? Nó thích ăn gì, bạn chăm nó thế nào?",
          no: "Cá sống trong nước rồi, không cần tắm đâu! Chọn việc khác nhé.",
          rows: [{ vi: "Con gì", opts: [["一只小狗", "一只小狗", "một chú chó"], ["一只小猫", "一只小猫", "một chú mèo"], ["一条小鱼", "一条小鱼", "một chú cá"]] }, { vi: "Thích ăn", opts: [["面包", "面包", "bánh mì"], ["鱼", "鱼", "cá"], ["菜", "菜", "rau"]] }, { vi: "Mỗi ngày", opts: [["给它洗澡", "给它洗澡", "tắm cho nó"], ["给它喝水", "给它喝水", "cho nó uống nước"], ["和它玩儿", "和它玩儿", "chơi với nó"]] }],
          out: ([a, b, c]) => (a === "一条小鱼" && c !== "和它玩儿" ? null : [`我有${a}，它爱吃${b}，我每天${c}。`, `Tớ có ${{ "一只小狗": "một chú chó", "一只小猫": "một chú mèo", "一条小鱼": "một chú cá" }[a]}, nó thích ăn ${{ "面包": "bánh mì", "鱼": "cá", "菜": "rau" }[b]}, ngày nào tớ cũng ${{ "给它洗澡": "tắm cho nó", "给它喝水": "cho nó uống nước", "和它玩儿": "chơi với nó" }[c]}.`]) },
        strokes: ["鱼", "菜"],
      },
      {
        id: "3", time: "做调查", zh: "最爱吃什么", tone: "zuì ài chī shén me", title: "Hỏi cả nhà thích gì", say: "你最爱吃什么？", place: "Cầm bút và giấy, đi hỏi khắp nhà. Đừng quên hỏi cả mèo con!", image: img("scene-3"), book: "Sách trang 25", words: [], grammar: [], strokes: ["把", "果"],
      },
      {
        id: "4", time: "说一说", zh: "一家人吃饭", tone: "yì jiā rén chī fàn", title: "Bài vè bữa cơm", say: "猫爱吃什么？小鱼知道。", place: "Cả nhà quây quanh bàn tròn. Mèo con với tay lên đĩa… lại là cá!", image: img("scene-4"), book: "Sách trang 26", words: [], grammar: [], strokes: ["爱", "喝"],
        song: { zh: "谁知道？", vi: "Ai biết?", image: img("song-1"), note: "Bốn câu đầu đọc nhanh dần. Bốn câu sau chia đôi: một bên hỏi, một bên trả lời.", act: "Một bên hỏi, một bên trả lời.",
          lines: [["奶奶爱吃青菜，把青菜吃了。", "Bà thích ăn rau, bà ăn hết rau rồi."], ["爷爷爱喝果汁，把果汁喝了。", "Ông thích uống nước ép, ông uống hết nước ép rồi."], ["妹妹爱吃面包，把面包吃了。", "Em gái thích bánh mì, em ăn hết bánh mì rồi."], ["弟弟爱喝牛奶，把牛奶喝了。", "Em trai thích sữa, em uống hết sữa rồi."], ["哥哥爱吃什么？妈妈知道。", "Anh thích ăn gì? Mẹ biết."], ["姐姐爱喝什么？爸爸知道。", "Chị thích uống gì? Bố biết."], ["猫爱吃什么？小鱼知道。", "Mèo thích ăn gì? Cá nhỏ biết."], ["我爱喝什么？谁知道？", "Tớ thích uống gì? Ai biết?"]] },
      },
      {
        id: "5", time: "练一练", zh: "做题", tone: "zuò tí", title: "Dọn nhà xong thì làm bài", say: "妈妈把菜做好了。", place: "Nhà gọn rồi, bếp thơm rồi. Làm nốt tám câu trong sách rồi ra ăn cơm!", image: img("scene-5"), book: "Sách trang 27", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi chọn câu trả lời. Câu 5 đến 8: đọc rồi chọn hình.", bank: [["A", img("test-a"), null, "mẹ nấu ăn, con nhìn"], ["B", img("test-b"), null, "hai cốc nước ép"], ["C", img("test-c"), null, "bạn trai chống tay trước đĩa đầy"], ["D", img("test-d"), null, "người cầm ô dưới mưa"]],
          items: [
            { kind: "abc", lines: [["b", "妈妈，我的鱼呢？"], ["a", "小猫把鱼吃了。"], ["", "小猫做了什么？"]], opts: ["它把菜吃了", "它把鱼吃了", "它把面包吃了"], a: "B", vi: "Mẹ ơi, cá của con đâu? Mèo con ăn hết cá rồi. Hỏi: Mèo con đã làm gì?", why: "小猫把鱼吃了。" }, { kind: "abc", lines: [["a", "我可以进来吗？"], ["b", "请进，快把门关上。"], ["", "男的让女的做什么？"]], opts: ["把门关上", "把药吃了", "把水喝了"], a: "A", vi: "Tôi vào được không? Mời vào, mau đóng cửa lại. Hỏi: Bạn nam bảo bạn nữ làm gì?", why: "快把门关上。" }, { kind: "abc", lines: [["a", "水、牛奶、果汁，你最喜欢喝哪个？"], ["b", "我最喜欢喝果汁。"], ["", "男的最喜欢喝什么？"]], opts: ["水", "牛奶", "果汁"], a: "C", vi: "Nước, sữa, nước ép, bạn thích uống gì nhất? Tớ thích uống nước ép nhất. Hỏi: Bạn nam thích uống gì nhất?", why: "Nghe chữ sau 最喜欢喝." }, { kind: "abc", lines: [["a", "爸爸，我们的小猫呢？"], ["b", "小猫在那儿看鱼游泳呢。"], ["", "小猫在做什么？"]], opts: ["在吃鱼", "看鱼游泳", "在洗澡"], a: "B", vi: "Bố ơi, mèo con nhà mình đâu? Mèo con đang ở đằng kia xem cá bơi. Hỏi: Mèo con đang làm gì?", why: "Lần này nó chỉ nhìn thôi!" },
            { kind: "pick", lines: [["a", "把菜吃了。"], ["b", "我吃饱了，不想吃了。"]], a: "C", vi: "Ăn hết món này đi. Con no rồi, không muốn ăn nữa.", why: "Đĩa còn đầy mà bạn trai ngồi chống tay." }, { kind: "pick", lines: [["a", "妈妈，我们出去玩儿吧。"], ["b", "妈妈把菜做好了，吃了饭再出去玩儿。"]], a: "A", vi: "Mẹ ơi, mình ra ngoài chơi đi. Mẹ nấu xong rồi, ăn cơm rồi hãy ra chơi.", why: "Mẹ đang ở bếp." }, { kind: "pick", lines: [["a", "你觉得这两杯果汁哪个好喝？"], ["b", "我觉得都很好喝。"]], a: "B", vi: "Bạn thấy trong hai cốc nước ép này cốc nào ngon? Tớ thấy cốc nào cũng ngon.", why: "两杯果汁: hai cốc nước ép." }, { kind: "pick", lines: [["a", "下雨了。"], ["b", "快进来吧，别感冒了。"]], a: "D", vi: "Mưa rồi. Mau vào đi, đừng để bị cảm.", why: "Có ô, có mưa." },
          ] },
        tricky: [["yu", "yú", "Tròn môi rồi đọc “uy” thật nhanh, giọng đi lên.", "鱼"], ["c", "cài", "Đọc “xai” nhưng bật hơi mạnh ở đầu răng, giọng xuống mạnh.", "菜"], ["x", "xǐ", "Đọc “xỉ”, môi cười, giọng xuống rồi lên.", "洗"], ["j", "jìn", "Đọc “chin”, giọng xuống mạnh.", "进"]],
      },
    ],
    walk: { intro: "Đi qua sáu căn phòng. Nói đúng câu thì đèn trong phòng bật sáng.", got: "Đèn sáng rồi!", all: "Cả ngôi nhà sáng trưng!", some: "Bạn đã bật đèn {n} phòng. Đi thêm một vòng cho sáng cả nhà nhé.",
      stops: [
        { time: "1", vi: "Bạn muốn vào phòng, hỏi xem được không.", a: "我可以进来吗？", o: ["我在哪儿？", "你进来了吗？"] }, { time: "2", vi: "Nhờ bạn đóng cửa lại.", a: "请把门关上。", o: ["请把关上门。", "请把门开开。"] }, { time: "3", vi: "Bạn đang tắm cho chó con.", a: "我在给它洗澡。", o: ["我洗澡它。", "它在给我洗澡。"] },
        { time: "4", vi: "Hỏi cá ở đâu.", a: "鱼在哪儿？", o: ["鱼好吃吗？", "谁爱吃鱼？"] }, { time: "5", vi: "Mèo con ăn hết cá rồi.", a: "小猫把鱼吃了。", o: ["鱼把小猫吃了。", "小猫不爱吃鱼。"] }, { time: "6", vi: "Hỏi bạn thích uống gì nhất.", a: "你最爱喝什么？", o: ["你最爱吃什么？", "你喝水了吗？"] },
      ] },
    cando: [["Nhờ đóng cửa", "把门关上。"], ["Mời vào", "请进！"], ["Nói đang làm gì cho ai", "我在给它洗澡。"], ["Kể ai ăn mất gì", "小猫把鱼吃了。"], ["Hỏi thích gì nhất", "你最爱吃什么？"]],
    questions: [
      mc("1", "女孩让妈妈做什么？", "把门关上", ["给小狗洗澡", "把水喝了"]), mc("1", "谁在洗澡？", "小狗", ["女孩", "妈妈"], "我在给它洗澡。"), or("1", "Xếp câu: Đóng cửa lại đi.", ["把", "门", "关上。"]), li("1", "进来", "进来", ["起来", "进门"]), tn("1", "进", "jìn", ["jīn", "jǐn"]),
      mc("2", "鱼在哪儿？", "小猫把它吃了。", ["在桌子上。", "爸爸把它吃了。"]), mc("2", "他们今天喝什么？", "果汁", ["牛奶", "茶"]), or("2", "Xếp câu: Mèo con ăn hết cá rồi.", ["小猫", "把", "鱼", "吃了。"]), li("2", "果汁", "果汁", ["水果", "苹果"]), tn("2", "鱼", "yú", ["yū", "yǔ"]),
      mc("3", "Chữ nào là đồ uống?", "茶", ["菜", "米饭"]), mc("3", "你最爱做什么？ (trả lời)", "我最爱画画儿。", ["我最爱喝茶。", "我最爱吃鱼。"]), li("3", "打电话", "打电话", ["打篮球", "看电视"]), or("3", "Xếp câu: Ông thích uống trà nhất.", ["爷爷", "最", "爱喝", "茶。"]), tn("3", "最", "zuì", ["zuī", "zuǐ"]),
      mc("4", "奶奶爱吃什么？", "青菜", ["面包", "鱼"]), mc("4", "弟弟把什么喝了？", "牛奶", ["果汁", "水"]), tf("4", "Em gái ăn hết bánh mì rồi.", "Đúng", "妹妹把面包吃了。"), li("4", "谁知道", "谁知道", ["我知道", "不知道"]),
      mc("5", "Bạn no rồi. Bạn nói gì?", "我吃饱了。", ["我吃药了。", "我想吃鱼。"]), li("5", "关上", "关上", ["关门", "开门"]), or("5", "Xếp câu: Mau vào đi, đừng để bị cảm.", ["快", "进来吧，", "别", "感冒了。"]), tf("5", "“把菜吃了” là đem món ăn đi bán.", "Sai", "把菜吃了: ăn hết món đi."),
    ],
    extraSay: [...["爷爷", "奶奶", "爸爸", "妈妈", "哥哥", "姐姐", "弟弟", "妹妹", "同学", "朋友", "小猫", "小狗", "我自己"], ...["米饭", "面包", "蛋糕", "饺子", "面条儿", "鸡蛋", "菜", "水果", "西瓜", "苹果", "香蕉"].map((t) => `最爱吃${t}`), ...["牛奶", "水", "茶", "果汁"].map((t) => `最爱喝${t}`), ...["看书", "学习", "写字", "读书", "做题", "写作业", "画画儿", "问问题", "上网", "运动", "跑步", "游泳", "踢足球", "打篮球", "唱歌", "跳舞", "玩", "睡觉", "打电话", "洗澡", "笑", "哭", "买东西", "穿新衣"].map((t) => `最爱${t}`),
      "把门关上。", "门关上了。", "给小狗洗澡。", "小狗洗完澡了。", "把果汁喝了。", "果汁喝完了。", "把面包吃了。", "面包吃完了。", "请小猫进来。", "小猫进来了。", "把鱼吃了。", "鱼吃完了。"],
  };
})();
