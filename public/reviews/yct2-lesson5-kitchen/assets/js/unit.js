/* YCT 2 (YCT标准教程 2), Lesson 5: 你会不会做饭？ All content of the review page and the presentation. Source: book pages 23–27,
   test scripts and answers at the back of the book. For children of about 6 to 10. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct2-lesson5-kitchen", course: "YCT 2", lesson: "Bài 5", kit: "yct", digits: true,
      title: "你会不会做饭？", titlePy: "nǐ huì bu huì zuò fàn", titleVi: "Bạn có biết nấu ăn không?", hero: "你会不会做饭？", heroPy: "nǐ huì bu huì zuò fàn",
      line: "Bếp trưởng Tinh Tinh biết làm món nào? Đoán trước rồi mở nắp nồi nhé!",
      about: "Hỏi bằng cách nói động từ hai lần: 会不会, 是不是, 要不要, 好不好吃; khen với 真, nói nghề 医生, 厨师. Trang làm theo một gian bếp: bốn chiếc nồi để đoán, sáu quả bóng bay ghép câu hỏi, bàn cờ xúc xắc hai đội và truyện 丑小鸭.",
      theme: "#a8321f", navLabel: "Các phiếu gọi món", startLabel: "Vào bếp", home: "../../index.html",
    },
    design: { concept: "a warm family kitchen; every question is a pot with its lid on, and you guess before you look", navigation: "order tickets clipped over the kitchen counter", signature: "four pots: ask 你会不会做…？, guess, lift the lid", fonts: ["Merienda", "LXGW WenKai GB", "Andika"], palette: ["#a8321f", "#4a160e", "#fff4e6", "#f7b733", "#5d7d3a"] },
    hero: { image: img("hero"), focus: "50% 30%" },
    lexicon: {
      /* earlier lessons */ "汁": "zhī", "谢谢": "xiè xie", "大家": "dà jiā", "学生": "xué shēng", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "王": "Wáng", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "天": "tiān", "是": "shì", "很": "hěn", "一": "yī", "妈妈": "mā ma", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "有": "yǒu", "个": "gè", "没": "méi", "书": "shū", "六": "liù", "今天": "jīn tiān", "喜欢": "xǐ huan", "不喜欢": "bù xǐ huan", "今": "jīn", "去": "qù", "哪儿": "nǎ r", "手": "shǒu", "明": "míng", "看": "kàn", "在": "zài", "学校": "xué xiào", "玩": "wán", "苹果": "píng guǒ", "贵": "guì", "女": "nǚ", "男": "nán", "好看": "hǎo kàn", "这个": "zhè ge", "果": "guǒ", "我们": "wǒ men", "他": "tā", "爸爸": "bà ba", "饭": "fàn", "他们": "tā men", "后": "hòu", "上": "shàng", "吃饭": "chī fàn", "读": "dú", "友": "yǒu", "朋": "péng", "医": "yī", "弟弟": "dì di", "要": "yào", "小朋友": "xiǎo péng yǒu", "好不好": "hǎo bu hǎo", "不去": "bú qù", "姐姐": "jiě jie", "高": "gāo", "了": "le", "雪": "xuě", "喝": "hē", "月": "yuè", "茶": "chá", "牛奶": "niú nǎi", "早": "zǎo", "她们": "tā men", "同学们": "tóng xué men", "好玩儿": "hǎo wán r", "早上": "zǎo shang", "哥哥": "gē ge", "妹妹": "mèi mei", "事": "shì", "猫": "māo", "小猫": "xiǎo māo", "狗": "gǒu", "小狗": "xiǎo gǒu", "教": "jiào", "试": "shì", "面": "miàn", "爸": "bà", "条": "tiáo", "爷爷": "yé ye", "鱼": "yú", "儿": "ér", "乐": "lè", "什么的": "shén me de", "看书": "kàn shū", "漂": "piào", "它的": "tā de", "孩": "hái", "包": "bāo", "长": "cháng", "张": "zhāng", "真好": "zhēn hǎo", "米": "mǐ", "子": "zi", "很长": "hěn cháng", "什": "shén", "么": "me", "你的": "nǐ de", "你看": "nǐ kàn", "校": "xiào", "姐": "jiě", "练": "liàn", "故事": "gù shi", "难": "nán", "讲": "jiǎng", "准": "zhǔn", "很好": "hěn hǎo", "星": "xīng", "苹": "píng", "喜": "xǐ", "欢": "huān", "亮": "liàng", "奶": "nǎi", "吃什么": "chī shén me", "盘子": "pán zi", "熊猫": "xióng māo", "熊": "xióng", "喝茶": "hē chá", "牛": "niú", "程": "chéng", "象": "xiàng", "鼻": "bí", "强": "qiáng", "鼻子": "bí zi", "公": "gōng", "不高": "bù gāo", "练一练": "liàn yi liàn", "标准": "biāo zhǔn", "不好": "bù hǎo", "果汁": "guǒ zhī", "面条": "miàn tiáo", "猜": "cāi", "看了": "kàn le", "芳": "fāng", "你爸": "nǐ bà", "很大": "hěn dà", "厨": "chú", "太贵": "tài guì", "不长": "bù cháng", "丽": "lì", "妹": "mèi", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "伟强": "Wěi qiáng", "伟": "wěi", "乌": "wū", "龟": "guī", "你姐姐": "nǐ jiě jie", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "弟": "dì", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "真好玩儿": "zhēn hǎo wánr",
      "包子": "bāo zi", "医生": "yī shēng", "厨师": "chú shī", "会": "huì", "不会": "bú huì", "会不会": "huì bu huì", "是不是": "shì bu shì", "要不要": "yào bu yào", "高不高": "gāo bu gāo", "大不大": "dà bu dà", "长不长": "cháng bu cháng", "喝不喝": "hē bu hē", "去不去": "qù bu qù", "爱不爱": "ài bu ài", "漂亮": "piào liang", "漂亮不漂亮": "piào liang bu piào liang", "喜欢不喜欢": "xǐ huan bu xǐ huan", "好吃不好吃": "hǎo chī bu hǎo chī", "做": "zuò", "做饭": "zuò fàn", "做的": "zuò de", "真": "zhēn", "真高": "zhēn gāo", "好吃": "hǎo chī", "不好吃": "bù hǎo chī", "丑小鸭": "chǒu xiǎo yā", "难看": "nán kàn", "朋友": "péng you", "没有": "méi yǒu", "飞": "fēi", "试试": "shì shi", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "小鸭子": "xiǎo yā zi", "大鸭子": "dà yā zi", "丑": "chǒu", "鸭": "yā", "掷骰子": "zhì tóu zi", "大象": "dà xiàng", "它": "tā", "面条儿": "miàn tiáor", "米饭": "mǐ fàn", "明天": "míng tiān", "个子": "gè zi", "不要": "bú yào", "不是": "bú shì", "不爱": "bú ài", "不大": "bú dà", "不漂亮": "bú piào liang", "不会做": "bú huì zuò", "太冷": "tài lěng", "冷": "lěng", "太难看": "tài nán kàn", "爱": "ài", "猜一猜": "cāi yi cāi",
    },
    cast: { ...{
      didi: { zh: "弟弟", vi: "Em trai", image: "../_cast/assets/img/face-yct-didi.webp", voice: "zh-CN-YunxiaNeural" },
      jiejie: { zh: "姐姐", vi: "Chị gái", image: "../_cast/assets/img/face-yct-jiejie.webp", voice: "zh-CN-XiaoyiNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
      david: { zh: "大卫", vi: "David", image: "../_cast/assets/img/face-yct-david.webp", voice: "zh-CN-YunxiaNeural" },
    }, yaba: { zh: "鸭爸爸", vi: "vịt bố", voice: "zh-CN-YunjianNeural" }, yama: { zh: "鸭妈妈", vi: "vịt mẹ", voice: "zh-CN-XiaoxiaoNeural" }, ya1: { zh: "小鸭子", vi: "vịt con", voice: "zh-CN-XiaoyiNeural" }, ya2: { zh: "大鸭子", vi: "vịt anh", voice: "zh-CN-YunxiNeural" }, chou: { zh: "丑小鸭", vi: "vịt con xấu xí", voice: "zh-CN-YunxiaNeural" }, tiane: { zh: "天鹅", vi: "thiên nga", voice: "zh-CN-XiaoxiaoNeural" } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "你会不会做饭", tone: "nǐ huì bu huì zuò fàn", title: "Chị ơi, em đói!", say: "你会不会做饭？", place: "Bố mẹ đi vắng, em trai đói bụng. Chị có biết nấu ăn không nhỉ?", image: img("scene-1"), book: "Sách trang 23 và 24",
        dialogue: [["didi", "姐姐，你会不会做饭？", "Chị ơi, chị có biết nấu ăn không?"], ["jiejie", "会。你要吃什么？", "Biết. Em muốn ăn gì?"], ["didi", "我要吃包子。", "Em muốn ăn bánh bao."], ["jiejie", "我不会做包子。", "Chị không biết làm bánh bao."]],
        words: [
          w("会", "huì", "động từ", "biết (làm gì)", "can, know how to", "hội", "w-hui", [["会做饭", "biết nấu ăn"], ["不会做包子", "không biết làm bánh bao"]], "会 là biết vì đã học. Trước 会, 不 đọc lên giọng: bú huì."),
          w("做", "zuò", "động từ", "làm", "make, do", "tố", "w-zuo", [["做饭", "nấu ăn"], ["做包子", "làm bánh bao"]]),
          w("包子", "bāozi", "danh từ", "bánh bao", "steamed stuffed bun", "bao tử", "w-baozi", [["我要吃包子。", "Em muốn ăn bánh bao."]], "Tiếng 子 đọc nhẹ."),
        ],
        grammar: [
          { title: "会不会…？ Có biết … không?", formula: ["你", "会不会", "做饭？"], image: img("w-hui"), vi: "Nói động từ hai lần, ở giữa có 不: thành câu hỏi “có … không”.",
            arrows: [{ from: "你会做饭吗？", to: "你会不会做饭？", why: "Hai câu cùng nghĩa." }, { from: "你会不会做饭吗？", to: "你会不会做饭？", why: "Đã có 会不会 thì bỏ 吗.", fix: true }, { from: "我会做饭。", to: "我不会做包子。", why: "Không biết: thêm 不 trước 会." }],
            ex: [["会。", "Biết."], ["不会。", "Không biết."]], build: [["你", "bạn"], ["会不会", "có biết"], ["做饭？", "nấu ăn"]], buildVi: "Bạn có biết nấu ăn không?" },
        ],
        strokes: ["会", "做"],
      },
      {
        id: "2", time: "读一读 2", zh: "这个包子真好吃", tone: "zhè ge bāo zi zhēn hǎo chī", title: "Bánh bao ngon quá!", say: "这个包子真好吃！", place: "Đi dã ngoại, David mang bánh bao mẹ làm ra mời.", image: img("scene-2"), book: "Sách trang 23 và 24",
        dialogue: [["yueyue", "这个包子真好吃！", "Cái bánh bao này ngon thật!"], ["david", "这是我妈妈做的。", "Mẹ tớ làm đấy."], ["yueyue", "你妈妈是不是厨师？", "Mẹ cậu có phải là đầu bếp không?"], ["david", "不是，我妈妈是医生。", "Không phải, mẹ tớ là bác sĩ."]],
        words: [
          w("真", "zhēn", "phó từ", "thật là", "really", "chân", "w-zhen", [["真大", "to thật"], ["真漂亮", "đẹp thật"]]),
          w("好吃", "hǎochī", "tính từ", "ngon", "delicious", "hảo cật", "w-haochi", [["很好吃", "rất ngon"], ["不好吃", "không ngon"]]),
          w("厨师", "chúshī", "danh từ", "đầu bếp", "chef", "trù sư", "w-chushi", [["他是厨师。", "Bác ấy là đầu bếp."]]),
          w("医生", "yīshēng", "danh từ", "bác sĩ", "doctor", "y sinh", "w-yisheng", [["我妈妈是医生。", "Mẹ tớ là bác sĩ."]]),
        ],
        grammar: [
          { title: "是不是, 要不要, 大不大…", formula: ["你妈妈", "是不是", "厨师？"], image: img("w-chushi"), vi: "Từ nào cũng nói hai lần được như thế: việc làm và cả tính từ.",
            arrows: [{ from: "她是厨师。", to: "她是不是厨师？", why: "是 thành 是不是." }, { from: "你的手很大。", to: "你的手大不大？", why: "Hỏi thì bỏ 很." }, { from: "她漂亮。", to: "她漂亮不漂亮？", why: "Từ hai chữ thì nói đủ cả hai lần." }],
            ex: [["不是，我妈妈是医生。", "Không phải, mẹ tớ là bác sĩ."]], build: [["你妈妈", "mẹ bạn"], ["是不是", "có phải"], ["厨师？", "đầu bếp"]], buildVi: "Mẹ bạn có phải là đầu bếp không?" },
        ],
        pairTitle: "Hai bạn một cặp: hỏi về món ăn", pair: [["这个苹果好吃不好吃？", "Quả táo này ngon không?"], ["真好吃！", "Ngon thật!"], ["你会不会做包子？", "Bạn có biết làm bánh bao không?"], ["不会，我妈妈会。", "Không, mẹ tớ biết."]],
        strokes: ["真", "吃"],
      },
      {
        id: "3", time: "玩一玩", zh: "掷骰子", tone: "zhì tóu zi", title: "Bóng bay và bàn cờ xúc xắc", say: "妈妈会不会做饭？", place: "Mỗi quả bóng bay giữ một từ hỏi. Ghép xong thì chơi cờ xúc xắc!", image: img("scene-3"), book: "Sách trang 25", words: [], grammar: [], strokes: ["大"],
        match: { vi: "Buộc bóng bay vào hộp quà", note: "Mỗi hộp quà thiếu một từ hỏi. Tìm đúng quả bóng.", bank: [["A", null, "是不是", "có phải … không"], ["B", null, "会不会", "có biết … không"], ["C", null, "要不要", "có muốn … không"], ["D", null, "高不高", "có cao không"], ["E", null, "大不大", "có to không"], ["F", null, "漂亮不漂亮", "có xinh không"]],
          items: [{ kind: "pick", lines: [["", "她的个子___？"]], a: "D", vi: "Dáng bạn ấy có cao không?", why: "个子 là chiều cao." }, { kind: "pick", lines: [["", "你的手___？"]], a: "E", vi: "Tay bạn có to không?", why: "Tay thì to hay nhỏ." }, { kind: "pick", lines: [["", "你___做饭？"]], a: "B", vi: "Bạn có biết nấu ăn không?", why: "会 + việc làm." },
            { kind: "pick", lines: [["", "你妈妈___？"]], a: "F", vi: "Mẹ bạn có xinh không?", why: "漂亮不漂亮 đứng cuối câu." }, { kind: "pick", lines: [["", "你___喝牛奶？"]], a: "C", vi: "Bạn có muốn uống sữa không?", why: "要 là muốn." }, { kind: "pick", lines: [["", "你爸爸___医生？"]], a: "A", vi: "Bố bạn có phải là bác sĩ không?", why: "是 + nghề." }] },
      },
      {
        id: "4", time: "讲故事", zh: "丑小鸭", tone: "chǒu xiǎo yā", title: "Truyện vịt con xấu xí", say: "妈妈，你爱不爱我？", place: "Trong đàn vịt có một chú khác hẳn. Rồi chú sẽ ra sao?", image: img("scene-4"), book: "Sách trang 26", grammar: [], strokes: ["爱", "飞"],
        words: [w("难看", "nánkàn", "tính từ", "xấu, khó coi", "ugly", "nan khán", "w-nankan", [["太难看了", "xấu quá"]]), w("朋友", "péngyou", "danh từ", "bạn bè", "friend", "bằng hữu", "w-pengyou", [["我没有朋友。", "Con không có bạn."]], "Tiếng 友 đọc nhẹ."), w("飞", "fēi", "động từ", "bay", "fly", "phi", "w-fei", [["你会不会飞？", "Bạn có biết bay không?"]])],
        story: { zh: "丑小鸭", vi: "Vịt con xấu xí", note: "Đọc truyện rồi đóng vai. Đọc câu của vịt con thật buồn, đến hình 6 thì vui lên.", ask: "Chuyện gì xảy ra tiếp theo? Cả lớp cùng diễn cảnh vịt con bay lên.",
          pics: [
            { image: img("story-1"), vi: "Quả trứng cuối cùng", lines: [["yaba", "妹妹漂亮不漂亮？", "Em gái có xinh không?"], ["ya1", "她不漂亮。", "Em ấy không xinh."]] }, { image: img("story-2"), vi: "Không ai chơi cùng", lines: [["ya1", "你喜欢不喜欢妹妹？", "Cậu có thích em gái không?"], ["ya2", "我不喜欢她，她太难看了。", "Tớ không thích, em ấy xấu quá."]] },
            { image: img("story-3"), vi: "Trong cánh mẹ", lines: [["chou", "妈妈，你爱不爱我？", "Mẹ ơi, mẹ có yêu con không?"], ["yama", "妈妈爱你。", "Mẹ yêu con."]] }, { image: img("story-4"), vi: "Một mình bên hồ", lines: [["chou", "妈妈，我没有朋友。", "Mẹ ơi, con không có bạn."]] },
            { image: img("story-5"), vi: "Mùa đông tới", lines: [["chou", "太冷了，太冷了！", "Lạnh quá, lạnh quá!"]] }, { image: img("story-6"), vi: "Gặp thiên nga", lines: [["tiane", "你会不会飞？", "Bạn có biết bay không?"], ["chou", "我试试……", "Để tớ thử xem…"]] },
          ] },
      },
      {
        id: "5", time: "练一练", zh: "明天早上吃什么", tone: "míng tiān zǎo shang chī shén me", title: "Làm bài trong sách", say: "这个苹果大不大？", place: "Bánh đang hấp, tranh thủ làm bài kiểm tra trong sách.", image: img("scene-5"), book: "Sách trang 27", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi chọn hình. Câu 5 đến 8: chọn câu trả lời.", bank: [["A", img("test-a"), "包子。", "bạn gái xua đĩa thức ăn · Bánh bao."], ["B", img("test-b"), "她不会。", "bạn nhỏ làm đầu bếp · Chị ấy không biết."], ["C", img("test-c"), "我要。", "một cô rất cao · Tớ muốn."], ["D", img("test-d"), "医生。", "bàn tay cầm quả táo to · Bác sĩ."]],
          items: [
            { kind: "pick", listen: true, lines: [["", "妈妈，你的个子真高！"]], a: "C", vi: "Mẹ ơi, mẹ cao thật!", why: "Người trong hình C rất cao." }, { kind: "pick", listen: true, lines: [["", "今天的饭不好吃。"]], a: "A", vi: "Cơm hôm nay không ngon.", why: "Bạn gái không chịu ăn." }, { kind: "pick", listen: true, lines: [["", "我爱做饭。"]], a: "B", vi: "Tớ thích nấu ăn.", why: "Bạn nhỏ đội mũ đầu bếp." }, { kind: "pick", listen: true, lines: [["", "你看，这个苹果大不大？"]], a: "D", vi: "Bạn xem, quả táo này có to không?", why: "Hình D có quả táo to." },
            { kind: "pick", lines: [["", "你妈妈是做什么的？"]], a: "D", vi: "Mẹ bạn làm nghề gì?", why: "Hỏi nghề thì trả lời 医生。" }, { kind: "pick", lines: [["", "这个你要不要？"]], a: "C", vi: "Cái này bạn có muốn không?", why: "要不要 thì trả lời 我要。" }, { kind: "pick", lines: [["", "你姐姐会不会做面条儿？"]], a: "B", vi: "Chị bạn có biết nấu mì không?", why: "会不会 thì trả lời 会 hoặc 不会." }, { kind: "pick", lines: [["", "明天早上我们吃什么？"]], a: "A", vi: "Sáng mai mình ăn gì?", why: "Trả lời một món ăn." },
          ] },
        tricky: [["ch", "chú", "Uốn lưỡi, bật hơi mạnh, giọng đi lên.", "厨"], ["ch", "chī", "Uốn lưỡi, bật hơi, đọc gần như “trư” có luồng hơi, giọng cao và bằng.", "吃"], ["zh", "zhēn", "Uốn lưỡi, không bật hơi, đọc “trân”, giọng cao và bằng.", "真"], ["h", "huì", "Đọc “khuây” nhẹ hơi, giọng rơi.", "会"]],
      },
    ],
    walk: { intro: "Bếp trưởng cần dọn đủ sáu đĩa. Nói đúng câu thì một đĩa ra bàn.", got: "Một đĩa thơm phức!", all: "Đủ sáu đĩa rồi, mời cả nhà ăn cơm!", some: "Dọn được {n} đĩa rồi. Vào bếp lại để đủ sáu đĩa nhé.",
      stops: [
        { time: "1", vi: "Đói bụng, hỏi chị có biết nấu ăn không.", a: "姐姐，你会不会做饭？", o: ["姐姐，你是不是做饭？", "姐姐，你会不会做饭吗？"] }, { time: "2", vi: "Mình biết nấu mì nhưng không biết làm bánh bao.", a: "我会做面条，不会做包子。", o: ["我会做包子，不会做面条。", "我不会做饭。"] }, { time: "3", vi: "Bánh bao ngon quá, khen một câu.", a: "这个包子真好吃！", o: ["这个包子不好吃！", "这个包子太贵了！"] },
        { time: "4", vi: "Hỏi mẹ bạn có phải đầu bếp không.", a: "你妈妈是不是厨师？", o: ["你妈妈会不会厨师？", "你妈妈在哪儿？"] }, { time: "5", vi: "Mời bạn uống sữa.", a: "你要不要喝牛奶？", o: ["你是不是喝牛奶？", "你高不高牛奶？"] }, { time: "6", vi: "Mẹ mình là bác sĩ.", a: "我妈妈是医生。", o: ["我妈妈会医生。", "我妈妈是厨师。"] },
      ] },
    cando: [["Hỏi bạn có biết làm gì không", "你会不会做饭？"], ["Nói mình không biết làm gì", "我不会做包子。"], ["Hỏi có phải không", "是不是厨师？"], ["Khen món ăn", "真好吃！"], ["Hỏi bạn có muốn không", "你要不要？"]],
    questions: [
      mc("1", "Chị có biết làm bánh bao không?", "不会", ["会", "要"], "姐姐 nói: 我不会做包子。"), mc("1", "Em trai muốn ăn gì?", "包子", ["面条", "米饭"]), or("1", "Xếp câu: Bạn có biết nấu ăn không?", ["你", "会不会", "做饭？"]), li("1", "做饭", "做饭", ["吃饭", "米饭"]), tn("1", "会", "huì", ["huī", "huí"]),
      mc("2", "Ai làm bánh bao?", "大卫的妈妈", ["月月的妈妈", "厨师"], "大卫 nói: 这是我妈妈做的。"), mc("2", "Mẹ của David làm nghề gì?", "医生", ["厨师", "老师"]), or("2", "Xếp câu: Cái bánh bao này ngon thật!", ["这个", "包子", "真", "好吃！"]), li("2", "医生", "医生", ["学生", "厨师"]), tn("2", "真", "zhēn", ["zhěn", "zhèn"]),
      mc("3", "你___喝牛奶？", "要不要", ["高不高", "是不是"]), mc("3", "她的个子___？", "高不高", ["会不会", "要不要"]), or("3", "Xếp câu: Bố bạn có phải bác sĩ không?", ["你爸爸", "是不是", "医生？"]), li("3", "大不大", "大不大", ["高不高", "要不要"]), tf("3", "你是不是学生吗？ là câu đúng.", "Sai", "Đã có 是不是 thì bỏ 吗."),
      mc("4", "Mẹ trả lời vịt con thế nào?", "妈妈爱你。", ["妈妈不爱你。", "妈妈没有朋友。"]), mc("4", "Mùa đông, vịt con nói gì?", "太冷了！", ["太贵了！", "真好吃！"]), li("4", "朋友", "朋友", ["漂亮", "苹果"]), tn("4", "飞", "fēi", ["féi", "fèi"]), tf("4", "难看 nghĩa là đẹp.", "Sai", "难看 là xấu, khó coi."),
      mc("5", "你姐姐会不会做面条儿？ Chị không biết.", "她不会。", ["我要。", "包子。"]), mc("5", "这个你要不要？ Mình thích lắm!", "我要。", ["我会。", "我是。"]), li("5", "真好吃", "真好吃", ["真好看", "真好玩儿"]), tf("5", "“我爱做饭” là tớ thích nấu ăn.", "Đúng"),
    ],
    pots: [["包子", "bánh bao", "w-baozi", 0], ["面条", "mì", "p-noodles", 1], ["米饭", "cơm", "p-rice", 1], ["苹果汁", "nước táo", "p-juice", 0]],
    /* the dice game of book page 25: picture, question, answer, extra steps */
    board: [["b-1", "妈妈会不会做饭？", "妈妈会做饭。", 1], ["b-2", "他是不是医生？", "他是医生。", 2], ["b-3", "你要不要苹果？", "我要苹果。", -1], ["b-4", "他喜欢不喜欢看书？", "他喜欢看书。", 2], ["b-5", "她是不是老师？", "她是老师。", -3], ["b-6", "他们会不会做包子？", "他们不会做包子。", 2], ["b-7", "他去不去学校？", "他去学校。", 4], ["b-8", "他喝不喝牛奶？", "他不喝牛奶。", -1], ["b-9", "姐姐漂亮不漂亮？", "姐姐很漂亮。", 2], ["b-10", "它的鼻子长不长？", "它的鼻子很长。", -1], ["b-11", "你要不要喝茶？", "我不要，谢谢。", 2], ["b-12", "哥哥高不高？", "哥哥很高。", 0]],
    extraSay: [...["包子", "面条", "米饭", "苹果汁"].flatMap((d) => [`你会不会做${d}？`]), "不会，我不会做包子。", "会，我会做面条。", "会，我会做米饭。", "不会，我不会做苹果汁。", "妈妈会不会做饭？", "妈妈会做饭。", "他是不是医生？", "他是医生。", "你要不要苹果？", "我要苹果。", "他喜欢不喜欢看书？", "他喜欢看书。", "她是不是老师？", "她是老师。", "他们会不会做包子？", "他们不会做包子。", "他去不去学校？", "他去学校。", "他喝不喝牛奶？", "他不喝牛奶。", "姐姐漂亮不漂亮？", "姐姐很漂亮。", "它的鼻子长不长？", "它的鼻子很长。", "你要不要喝茶？", "我不要，谢谢。", "哥哥高不高？", "哥哥很高。"],
  };
})();
