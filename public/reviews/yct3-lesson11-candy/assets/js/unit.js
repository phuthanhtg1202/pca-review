/* YCT 3 (YCT标准教程 3), Lesson 11: 妈妈把糖给弟弟了。 All content of the review page and the presentation. Source: book pages 53–57,
   test scripts (p. 69) and answers (p. 70) at the back of the book. For children of about 6 to 10. The unit's own games: play.js.
   From the book: the words, both texts, the relay task, the mask to paint, the mini story, the test and its answers.
   Written for this page: the Vietnamese, the extra questions, the teams of the relay (the book leaves the sorting to the class), the pass-it and mask games. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct3-lesson11-candy", course: "YCT 3", lesson: "Bài 11", kit: "yct", digits: true,
      title: "妈妈把糖给弟弟了。", titlePy: "Māma bǎ táng gěi dìdi le.", titleVi: "Mẹ đưa kẹo cho em trai rồi.", hero: "妈妈把糖给弟弟了。", heroPy: "mā ma bǎ táng gěi dì di le",
      line: "Đêm hội hóa trang, túi kẹo đi qua tay từng người. Ai đưa gì cho ai?",
      about: "Nhờ người khác đưa đồ với 把……给我吧 và kể ai đã đưa gì cho ai với 把……给……了, từ về trứng, dưa hấu, trái cây và kẹo. Trang làm theo đêm hội hóa trang bí ngô: chạm món đồ rồi chạm người để chuyền tay, chạy tiếp sức chuyền bông hoa, xin bút màu tô mặt nạ Tôn Ngộ Không và truyện khỉ con trong buổi dã ngoại.",
      theme: "#8a4a12", navLabel: "Túi kẹo", startLabel: "Mở túi kẹo", home: "../../index.html",
    },
    design: { concept: "pumpkin night: a candy bag passed from hand to hand under paper lanterns", navigation: "wrapped candies, one for each part", signature: "tap a thing, then a person: the page asks with 把……给……吧, and when it is passed it says 我把……给……了", fonts: ["Gluten", "LXGW WenKai GB", "Andika"], palette: ["#8a4a12", "#2e1f3d", "#fff3e3", "#f08a24", "#e0457b"] },
    hero: { image: img("hero"), focus: "50% 40%" },
    pass: {
      things: [["糖", "kẹo", "p-candy"], ["西瓜", "dưa hấu", "p-watermelon"], ["鸡蛋", "trứng", "p-egg"], ["面包", "bánh mì", "p-bread"], ["水果", "trái cây", "p-fruit"], ["花", "hoa", "p-flower"]],
      people: [["mama", "妈妈", "mẹ"], ["baba", "爸爸", "bố"], ["didi", "弟弟", "em trai"], ["yueyue", "月月", "Nguyệt Nguyệt"]],
    },
    relay: [
      { zh: "十二生肖队", vi: "Đội Mười hai con giáp", run: [["老虎", "hổ", "p-tiger"], ["猴子", "khỉ", "p-monkey"], ["牛", "trâu", "p-ox"], ["狗", "chó", "p-dog"]] },
      { zh: "最爱运动队", vi: "Đội Mê thể thao", run: [["熊猫", "gấu trúc", "p-panda"], ["小猫", "mèo", "p-cat"], ["小鱼", "cá", "p-fish"], ["小鸟", "chim", "p-bird"]] },
    ],
    mask: [["红色", "đỏ", "#d8322a", "brightness(0.3) sepia(1) saturate(8) hue-rotate(-30deg) brightness(1)"], ["黄色", "vàng", "#ffc928", "brightness(0.45) sepia(1) saturate(8) hue-rotate(12deg) brightness(1.4)"], ["绿色", "xanh lá", "#2f9a4b", "brightness(0.5) sepia(1) saturate(3) hue-rotate(90deg) brightness(0.8)"], ["蓝色", "xanh dương", "#2f6fd0", "brightness(0.3) sepia(1) saturate(6) hue-rotate(-180deg) brightness(1.2)"]],
    lexicon: {
      /* earlier lessons */ "传": "chuán", "你们": "nǐ men", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "好": "hǎo", "们": "men", "你": "nǐ", "妈": "mā", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "谢": "xiè", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "是": "shì", "一": "yī", "妈妈": "mā ma", "的": "de", "这": "zhè", "吗": "ma", "十": "shí", "多少": "duō shao", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "两": "liǎng", "书": "shū", "真": "zhēn", "去": "qù", "些": "xiē", "买": "mǎi", "明": "míng", "看": "kàn", "在": "zài", "电": "diàn", "那": "nà", "玩": "wán", "那儿": "nà r", "售货员": "shòu huò yuán", "钱": "qián", "少": "shǎo", "女": "nǚ", "男": "nán", "水": "shuǐ", "果": "guǒ", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "还": "hái", "和": "hé", "爸爸": "bà ba", "没有": "méi yǒu", "做": "zuò", "饭": "fàn", "他们": "tā men", "里": "li", "医生": "yī shēng", "读": "dú", "友": "yǒu", "朋": "péng", "弟弟": "dì di", "说": "shuō", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "知": "zhī", "漂亮": "piào liang", "了": "le", "喝": "hē", "月": "yuè", "服务员": "fú wù yuán", "话": "huà", "她们": "tā men", "同学们": "tóng xué men", "爱": "ài", "接": "jiē", "黄": "Huáng", "谁": "shéi", "哥哥": "gē ge", "事": "shì", "猫": "māo", "狗": "gǒu", "小狗": "xiǎo gǒu", "让": "ràng", "教": "jiào", "面": "miàn", "快": "kuài", "爸": "bà", "色": "sè", "鱼": "yú", "运动": "yùn dòng", "动": "dòng", "最": "zuì", "儿": "ér", "红": "hóng", "绿": "lǜ", "乐": "lè", "快乐": "kuài lè", "漂": "piào", "包": "bāo", "鸟": "niǎo", "万": "wàn", "子": "zi", "什": "shén", "么": "me", "我的": "wǒ de", "练": "liàn", "故事": "gù shi", "讲": "jiǎng", "准": "zhǔn", "十二": "shí èr", "星": "xīng", "苹": "píng", "亮": "liàng", "糕": "gāo", "吃什么": "chī shén me", "他们家": "tā men jiā", "想吃": "xiǎng chī", "吃了": "chī le", "喝了": "hē le", "节": "jié", "蓝": "lán", "熊": "xióng", "程": "chéng", "餐": "cān", "道": "dào", "香": "xiāng", "练一练": "liàn yi liàn", "空": "kōng", "标准": "biāo zhǔn", "队": "duì", "你爸": "nǐ bà", "蕉": "jiāo", "学了": "xué le", "也没有": "yě méi yǒu", "丽": "lì", "妹": "mèi", "男孩": "nán hái", "女孩": "nǚ hái", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "弟": "dì", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "生肖": "shēng xiào", "十二生肖": "shí èr shēng xiào", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "骆驼": "luò tuo", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "汁": "zhī", "西": "xī", "做什么": "zuò shén me",
      "把": "bǎ", "给": "gěi", "给我": "gěi wǒ", "吧": "ba", "鸡蛋": "jī dàn", "鸡": "jī", "蛋": "dàn", "西瓜": "xī guā", "瓜": "guā", "糖": "táng", "水果": "shuǐ guǒ", "面包": "miàn bāo", "要": "yào",
      "外面": "wài miàn", "外": "wài", "啊": "a", "呢": "ne", "都": "dōu", "那个": "nà ge", "我们的": "wǒ men de", "万圣节": "Wàn shèng jié", "孙悟空": "Sūn Wù kōng",
      "老虎": "lǎo hǔ", "虎": "hǔ", "猴子": "hóu zi", "猴": "hóu", "小猴子": "xiǎo hóu zi", "猴子妈妈": "hóu zi mā ma", "小鱼": "xiǎo yú", "小猫": "xiǎo māo", "小鸟": "xiǎo niǎo", "熊猫": "xióng māo", "牛": "niú", "花": "huā",
      "十二生肖队": "shí èr shēng xiào duì", "最爱运动队": "zuì ài yùn dòng duì", "接力赛": "jiē lì sài", "野餐": "yě cān", "蛋糕": "dàn gāo", "果汁": "guǒ zhī", "也": "yě", "没有了": "méi yǒu le",
      "你们看": "nǐ men kàn", "还有": "hái yǒu", "东西": "dōng xi", "妹妹": "mèi mei", "在这": "zài zhè", "说话": "shuō huà", "好的": "hǎo de", "您": "nín", "电话": "diàn huà", "她": "tā", "香蕉": "xiāng jiāo", "对": "duì", "只": "zhǐ", "买了": "mǎi le", "两个": "liǎng gè",
      "来": "lái", "吃饭": "chī fàn", "包子": "bāo zi", "来了": "lái le", "这儿": "zhèr", "苹果": "píng guǒ", "这些": "zhè xiē", "多少钱": "duō shao qián", "块": "kuài", "卖": "mài", "少买": "shǎo mǎi", "一些": "yì xiē",
      "想": "xiǎng", "一个": "yí gè", "书包": "shū bāo", "里面": "lǐ miàn", "再来": "zài lái", "谢谢": "xiè xie", "杯": "bēi", "茶": "chá", "近": "jìn", "瘦": "shòu", "饱": "bǎo", "知道": "zhī dào", "绿色": "lǜ sè", "红色": "hóng sè", "黄色": "huáng sè", "蓝色": "lán sè", "什么": "shén me",
      "真漂亮": "zhēn piào liang", "我": "wǒ", "月月": "Yuè yue",
    },
    cast: { ...{
      mama: { zh: "妈妈", vi: "Mẹ", image: "../_cast/assets/img/face-yct-mama.webp", voice: "zh-CN-XiaoxiaoNeural" },
      baba: { zh: "爸爸", vi: "Bố", image: "../_cast/assets/img/face-yct-baba.webp", voice: "zh-CN-YunjianNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      didi: { zh: "弟弟", vi: "Em trai", image: "../_cast/assets/img/face-yct-didi.webp", voice: "zh-CN-YunxiaNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
      mali: { zh: "玛丽", vi: "Mary", image: "../_cast/assets/img/face-yct-mali.webp", voice: "zh-CN-XiaoyiNeural" },
      david: { zh: "大卫", vi: "David", image: "../_cast/assets/img/face-yct-david.webp", voice: "zh-CN-YunxiaNeural" },
    } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "把西瓜给我吧", tone: "bǎ xī guā gěi wǒ ba", title: "Bữa sáng nhà mình", say: "把西瓜给我吧。", place: "Sáng ra, mẹ hỏi bố ăn gì. Bố nhìn thấy miếng dưa hấu đỏ trên bàn.", image: img("scene-1"), book: "Sách trang 53 và 54",
        dialogue: [["mama", "你吃什么？", "Anh ăn gì?"], ["baba", "我吃面包和鸡蛋。", "Anh ăn bánh mì và trứng."], ["mama", "要水果吗？", "Có lấy trái cây không?"], ["baba", "把西瓜给我吧。", "Đưa dưa hấu cho anh nhé."]],
        words: [
          w("水果", "shuǐguǒ", "danh từ", "trái cây", "fruit", "thủy quả", "w-shuiguo", [["要水果吗？", "Có lấy trái cây không?"]]),
          w("鸡蛋", "jīdàn", "danh từ", "quả trứng", "egg", "kê đản", "w-jidan", [["我吃面包和鸡蛋。", "Tớ ăn bánh mì và trứng."]]),
          w("西瓜", "xīguā", "danh từ", "dưa hấu", "watermelon", "tây qua", "w-xigua", [["把西瓜给我吧。", "Đưa dưa hấu cho tớ nhé."]]),
          w("把", "bǎ", "giới từ", "(đưa đồ vật lên trước)", "(puts the thing first)", "bả", "w-ba", [["把面包给妈妈", "đưa bánh mì cho mẹ"]], "Sau 把 là đồ vật, rồi mới đến việc làm với đồ vật đó."),
        ],
        grammar: [
          { title: "把……给我吧: đưa … cho tớ nhé", formula: ["把", "西瓜", "给我", "吧"], image: img("w-ba"), vi: "Muốn nhờ ai đưa đồ cho mình, nói: 把 + đồ vật + 给我 + 吧.",
            arrows: [{ from: "给我西瓜吧。", to: "把西瓜给我吧。", why: "Dùng 把 thì đưa đồ vật lên trước, 给我 đứng sau." }, { from: "把给我西瓜吧。", to: "把西瓜给我吧。", why: "Đồ vật đứng ngay sau 把.", fix: true }],
            ex: [["把鸡蛋给我吧。", "Đưa trứng cho tớ nhé."]], build: [["把", "(đưa)"], ["面包", "bánh mì"], ["给我", "cho tớ"], ["吧。", "nhé"]], buildVi: "Đưa bánh mì cho tớ nhé." },
        ],
        strokes: ["把", "瓜"],
      },
      {
        id: "2", time: "读一读 2", zh: "妈妈把糖给弟弟了", tone: "mā ma bǎ táng gěi dì di le", title: "Kẹo đâu hết rồi?", say: "妈妈把糖给弟弟了。", place: "Đêm hội hóa trang, Nguyệt Nguyệt đội mũ phù thủy, xin bố kẹo. Nhưng kẹo đi đâu mất rồi?", image: img("scene-2"), book: "Sách trang 54",
        dialogue: [["yueyue", "爸爸，把糖给我吧。", "Bố ơi, đưa kẹo cho con nhé."], ["baba", "妈妈把糖给弟弟了。", "Mẹ đưa kẹo cho em trai rồi."], ["yueyue", "弟弟呢？", "Thế em trai đâu ạ?"], ["baba", "在外面。啊，弟弟把我们的糖都给那个同学了。", "Ở ngoài kia. Ôi, em trai đưa hết kẹo nhà mình cho bạn kia rồi."]],
        words: [
          w("糖", "táng", "danh từ", "kẹo", "candy", "đường", "w-tang", [["把糖给我吧。", "Đưa kẹo cho tớ nhé."]]),
          w("万圣节", "Wànshèngjié", "danh từ", "lễ hội hóa trang Halloween", "Halloween", "vạn thánh tiết", "w-wanshengjie", [["万圣节快乐！", "Chúc mừng lễ hội hóa trang!"]], "Từ này ở trang 54 và 55 của sách."),
        ],
        grammar: [
          { title: "A把……给B了: A đã đưa … cho B", formula: ["妈妈", "把", "糖", "给弟弟", "了"], image: img("w-gave"), vi: "Kể ai đã đưa đồ gì cho ai: người đưa + 把 + đồ vật + 给 + người nhận + 了.",
            arrows: [{ from: "把糖给弟弟吧。", to: "妈妈把糖给弟弟了。", why: "Nhờ thì cuối câu là 吧. Đưa xong rồi thì nói người đưa ở đầu câu, cuối câu thêm 了." }, { from: "妈妈给弟弟把糖了。", to: "妈妈把糖给弟弟了。", why: "把 và đồ vật đứng trước 给.", fix: true }],
            ex: [["弟弟把我们的糖都给那个同学了。", "Em trai đưa hết kẹo nhà mình cho bạn kia rồi."]], build: [["妈妈", "mẹ"], ["把", "(đưa)"], ["糖", "kẹo"], ["给弟弟", "cho em trai"], ["了。", "rồi"]], buildVi: "Mẹ đưa kẹo cho em trai rồi." },
        ],
        strokes: ["糖", "给"],
      },
      {
        id: "3", time: "玩一玩", zh: "老虎把花给猴子", tone: "lǎo hǔ bǎ huā gěi hóu zi", title: "Chạy tiếp sức chuyền hoa", say: "老虎把花给猴子。", place: "Hai đội con vật chạy tiếp sức 4 × 100 mét. Gậy tiếp sức là một bông hoa!", image: img("scene-3"), book: "Sách trang 55", words: [], grammar: [], strokes: ["花"],
        game: { zh: "接力赛", vi: "Chạy tiếp sức chuyền hoa", image: img("game-relay"), how: ["Chia lớp thành hai đội, mỗi đội bốn bạn. Mỗi bạn làm một con vật.", "Đội 十二生肖队 là các con giáp: hổ, khỉ, trâu, chó. Đội 最爱运动队 là gấu trúc, mèo, cá, chim.", "Bạn đầu cầm bông hoa chạy đến bạn tiếp theo, đưa hoa và nói to: 老虎把花给猴子。", "Đưa hoa mà nói đúng câu thì đội được một điểm. Đội nào về đích trước thì thắng."], say: [["老虎把花给猴子。", "Hổ đưa hoa cho khỉ."], ["猴子把花给牛。", "Khỉ đưa hoa cho trâu."], ["熊猫把花给小猫。", "Gấu trúc đưa hoa cho mèo."], ["小猫把花给小鸟。", "Mèo đưa hoa cho chim."]] },
      },
      {
        id: "4", time: "讲故事", zh: "野餐", tone: "yě cān", title: "Ai lấy đồ ăn của bọn mình?", say: "猴子妈妈把我们的东西给小猴子了。", place: "Bốn bạn đi dã ngoại. Quay lại bàn thì bánh kem, nước quả đều biến mất!", image: img("scene-4"), book: "Sách trang 56", grammar: [], strokes: ["猴"],
        words: [w("猴子", "hóuzi", "danh từ", "con khỉ", "monkey", "hầu tử", "w-houzi", [["小猴子", "khỉ con"]], "Tiếng 子 đọc nhẹ."), w("野餐", "yěcān", "danh từ", "buổi dã ngoại, ăn ngoài trời", "picnic", "dã xan", "w-yecan", [["我们去野餐吧。", "Bọn mình đi dã ngoại nhé."]], "Tên truyện ở trang 56.")],
        story: { zh: "野餐", vi: "Buổi dã ngoại", note: "Bốn bạn đóng bốn vai. Thêm một bạn làm khỉ con ngồi ôm bánh mì nhé!", ask: "Bạn có gì muốn chia cho bạn khác? Nói một câu: 把……给……吧。",
          pics: [{ image: img("story-1"), vi: "Bánh kem và nước quả biến mất", lines: [["mingming", "谁吃了我的蛋糕？", "Ai ăn bánh kem của tớ rồi?"], ["mali", "谁喝了我的果汁？", "Ai uống nước quả của tớ rồi?"]] }, { image: img("story-2"), vi: "Bánh mì, trứng và trái cây cũng mất", lines: [["yueyue", "我的面包和鸡蛋也没有了。", "Bánh mì và trứng của tớ cũng không còn."], ["david", "我的水果也没有了。", "Trái cây của tớ cũng không còn."]] }, { image: img("story-3"), vi: "Thì ra là mẹ con nhà khỉ", lines: [["mingming", "你们看，是猴子，猴子妈妈把我们的东西给小猴子了。", "Các cậu nhìn kìa, là khỉ! Khỉ mẹ đưa đồ của bọn mình cho khỉ con rồi."]] }, { image: img("story-4"), vi: "Chia bánh mì cho khỉ con", lines: [["david", "我还有面包，把面包也给小猴子吧。", "Tớ vẫn còn bánh mì. Đưa cả bánh mì cho khỉ con nhé."]] }] },
      },
      {
        id: "5", time: "练一练", zh: "这些水果多少钱", tone: "zhè xiē shuǐ guǒ duō shao qián", title: "Làm bài trong sách", say: "这些水果多少钱？", place: "Chia kẹo xong rồi. Bây giờ làm bài kiểm tra trong sách nhé.", image: img("scene-5"), book: "Sách trang 57", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi chọn hình A, B, C hay D. Câu 5 đến 8: đọc rồi chọn từ đúng cho chỗ trống.", bank: [["A", img("test-a"), null, "Bạn nhỏ ăn dưa hấu"], ["B", img("test-b"), null, "Bánh bao và trứng"], ["C", img("test-c"), null, "Hai chị em và chiếc điện thoại"], ["D", img("test-d"), null, "Hai bàn tay cầm táo"]],
          items: [
            { kind: "pick", listen: true, lines: [["a", "你妹妹也在这，你要和她说话吗？"], ["b", "好的，那您把电话给她吧。"]], a: "C", vi: "Em gái cũng ở đây, cháu muốn nói chuyện với em không? Vâng, vậy cô đưa điện thoại cho em ấy nhé.", why: "Hình C có điện thoại." },
            { kind: "pick", listen: true, lines: [["a", "你爸爸没买香蕉？"], ["b", "对，他只买了两个西瓜。"]], a: "A", vi: "Bố bạn không mua chuối à? Đúng rồi, bố chỉ mua hai quả dưa hấu.", why: "Hình A có dưa hấu." },
            { kind: "pick", listen: true, lines: [["b", "来吃饭吧，有包子，还有鸡蛋。"], ["a", "好，来了！"]], a: "B", vi: "Ra ăn cơm nào, có bánh bao, còn có trứng nữa. Vâng, con ra đây!", why: "Hình B có bánh bao và trứng." },
            { kind: "pick", listen: true, lines: [["a", "你吃水果吗？我这儿有水果。"], ["b", "谢谢，那我吃苹果吧。"]], a: "D", vi: "Bạn ăn trái cây không? Chỗ tớ có trái cây. Cảm ơn, vậy tớ ăn táo nhé.", why: "Hình D có táo." },
            { kind: "abc", read: true, lines: [["b", "这些水果多少钱？"]], opts: ["100块", "卖西瓜", "少买一些"], a: "A", vi: "Chỗ trái cây này bao nhiêu tiền?", why: "100块: một trăm đồng." },
            { kind: "abc", read: true, lines: [["a", "您想吃什么？"], ["b", "给我一个……吧。"]], opts: ["书包", "里面", "鸡蛋"], a: "C", vi: "Bác muốn ăn gì? Cho tôi một quả … nhé.", why: "鸡蛋: quả trứng, ăn được." },
            { kind: "abc", read: true, lines: [["b", "再来一个鸡蛋？"], ["a", "谢谢，我吃……了，给我杯茶吧。"]], opts: ["近", "瘦", "饱"], a: "C", vi: "Thêm một quả trứng nữa nhé? Cảm ơn, tớ ăn … rồi, cho tớ cốc trà nhé.", why: "吃饱了: ăn no rồi." },
            { kind: "abc", read: true, lines: [["b", "什么水果外面是绿色，里面是红色？"], ["a", "我知道，是……。"]], opts: ["西瓜", "鸡蛋", "苹果"], a: "A", vi: "Quả gì bên ngoài màu xanh, bên trong màu đỏ? Tớ biết, là …", why: "西瓜: dưa hấu." },
          ] },
        tricky: [["j", "jī", "Đọc gần như “chi”, giọng cao và bằng.", "鸡"], ["x", "xī", "Lưỡi chạm răng dưới, đọc nhẹ như “xi”, giọng cao và bằng.", "西"], ["t", "táng", "Bật hơi mạnh, giọng đi lên như dấu sắc.", "糖"], ["b", "bǎ", "Không bật hơi, giọng xuống thấp rồi lên.", "把"]],
      },
    ],
    walk: { intro: "Đi xin kẹo sáu nhà. Nói đúng câu thì được một viên kẹo.", got: "Được kẹo rồi!", all: "Túi kẹo đầy rồi!", some: "Bạn được {n} viên kẹo. Đi thêm một vòng cho đầy túi nhé.",
      stops: [
        { time: "1", vi: "Nhờ người khác đưa dưa hấu cho mình.", a: "把西瓜给我吧。", o: ["把给我西瓜吧。", "西瓜把给我吧。"] }, { time: "2", vi: "Hỏi bố ăn gì.", a: "你吃什么？", o: ["你吃了吗？", "你要糖吗？"] }, { time: "3", vi: "Hỏi có lấy trái cây không.", a: "要水果吗？", o: ["要鸡蛋吗？", "要面包吗？"] },
        { time: "4", vi: "Kể mẹ đã đưa kẹo cho em trai.", a: "妈妈把糖给弟弟了。", o: ["妈妈给弟弟把糖了。", "把糖给弟弟吧。"] }, { time: "5", vi: "Hỏi em trai đâu rồi.", a: "弟弟呢？", o: ["弟弟吗？", "弟弟吧。"] }, { time: "6", vi: "Rủ bạn đưa cả bánh mì cho khỉ con.", a: "把面包也给小猴子吧。", o: ["把面包给我吧。", "小猴子把面包给我了。"] },
      ] },
    cando: [["Nhờ người khác đưa đồ cho mình", "把西瓜给我吧。"], ["Kể ai đã đưa gì cho ai", "妈妈把糖给弟弟了。"], ["Hỏi người khác ăn gì", "你吃什么？"], ["Hỏi ai đó ở đâu", "弟弟呢？"], ["Gọi tên đồ ăn", "鸡蛋、西瓜、水果和糖"]],
    questions: [
      mc("1", "Bố ăn gì?", "面包和鸡蛋", ["西瓜和糖", "水果和面包"], "我吃面包和鸡蛋。"), mc("1", "男的让女的做什么？ Bố nhờ mẹ làm gì?", "把西瓜给他", ["吃鸡蛋", "买水果"], "把西瓜给我吧。"), or("1", "Xếp câu: Đưa dưa hấu cho tớ nhé.", ["把", "西瓜", "给我", "吧。"]), li("1", "鸡蛋", "鸡蛋", ["西瓜", "水果"]), tn("1", "西瓜", "xīguā", ["xīguá", "xǐguā"]),
      mc("2", "他们家的糖呢？ Kẹo nhà mình đâu rồi?", "弟弟把糖给同学了", ["爸爸吃了", "在妈妈那儿"], "弟弟把我们的糖都给那个同学了。"), mc("2", "妈妈___糖给弟弟了。", "把", ["吧", "吃"]), or("2", "Xếp câu: Mẹ đưa kẹo cho em trai rồi.", ["妈妈", "把", "糖", "给弟弟", "了。"]), tf("2", "Em trai đang ở trong nhà.", "Sai", "在外面。"), tn("2", "糖", "táng", ["tāng", "tàng"]),
      mc("3", "老虎把花给猴子。 Bây giờ ai cầm hoa?", "猴子", ["老虎", "熊猫"]), mc("3", "Gậy tiếp sức của hai đội là gì?", "花", ["糖", "鸡蛋"]), or("3", "Xếp câu: Hổ đưa hoa cho khỉ.", ["老虎", "把", "花", "给", "猴子。"]), mc("3", "Muốn xin bút màu vàng, bạn nói thế nào?", "把黄色给我吧。", ["黄色给我把。", "我把黄色吧。"]), li("3", "老虎", "老虎", ["猴子", "熊猫"]),
      mc("4", "Ai đã lấy đồ ăn của các bạn?", "猴子妈妈", ["小朋友", "小猫"], "猴子妈妈把我们的东西给小猴子了。"), mc("4", "我的水果也___了。", "没有", ["有", "把"]), tf("4", "Cuối truyện, các bạn chia bánh mì cho khỉ con.", "Đúng", "把面包也给小猴子吧。"), li("4", "蛋糕", "蛋糕", ["鸡蛋", "果汁"]), or("4", "Xếp câu: Đưa cả bánh mì cho khỉ con nhé.", ["把", "面包", "也给", "小猴子", "吧。"]),
      mc("5", "什么水果外面是绿色，里面是红色？", "西瓜", ["鸡蛋", "苹果"]), mc("5", "再来一个鸡蛋？ 谢谢，我吃___了。", "饱", ["近", "瘦"], "吃饱了: ăn no rồi."), li("5", "包子", "包子", ["鸡蛋", "苹果"]), tf("5", "“我吃饱了” nghĩa là tớ ăn no rồi.", "Đúng"),
    ],
    extraSay: [
      ...["糖", "西瓜", "鸡蛋", "面包", "水果", "花"].flatMap((x) => ["妈妈", "爸爸", "弟弟", "月月"].flatMap((p) => [`把${x}给${p}吧。`, `我把${x}给${p}了。`])),
      ...[["老虎", "猴子", "牛", "狗"], ["熊猫", "小猫", "小鱼", "小鸟"]].flatMap((T) => T.flatMap((a) => T.filter((b) => b !== a).map((b) => `${a}把花给${b}。`))),
      ...["红色", "黄色", "绿色", "蓝色"].map((c) => `把${c}给我吧。`), "孙悟空真漂亮！", "十二生肖队", "最爱运动队",
    ],
  };
})();
