/* YCT 4 (YCT标准教程 4), Lesson 6: 你去过我们的新教室吗？ All content of the review page and the presentation. Source: book pages 28–32,
   the text and mini story translations, test scripts and answers at the back of the book. For children of about 6 to 10. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct4-lesson6-new-classroom", course: "YCT 4", lesson: "Bài 6", kit: "yct", digits: true,
      title: "你去过我们的新教室吗？", titlePy: "nǐ qùguo wǒmen de xīn jiàoshì ma", titleVi: "Bạn đã đến lớp học mới của chúng mình chưa?", hero: "你去过我们的新教室吗？", heroPy: "nǐ qù guo wǒ men de xīn jiào shì ma",
      line: "Trường có dãy lớp học mới! Nhìn sơ đồ, chạm vào từng dãy nhà, rồi tìm lớp của chúng mình ở đâu.",
      about: "Hỏi đã từng làm gì chưa với 去过, 没去过, nói chỗ với 前边, 后边, 左边, 右边 và 在……的后边, rủ đi với 走吧. Trang làm theo sơ đồ trường mới: chạm từng dãy lớp, trò tìm thẻ theo hướng dẫn, nhìn bóng nắng đoán buổi sáng hay chiều và truyện 鞋下边的画儿.",
      theme: "#b5482c", navLabel: "Các biển chỉ đường", startLabel: "Đi xem lớp mới", home: "../../index.html",
    },
    design: { concept: "a new school seen from a lookout window; the page is the school map and every part is a signpost", navigation: "arrow signposts that point left and right in turn", signature: "the school map: tap a building to hear where it is, then find our classroom behind Grade 2", fonts: ["Grandstander", "LXGW WenKai GB", "Andika"], palette: ["#b5482c", "#5a1f12", "#fbf3e8", "#f5b82e", "#3f7d3a"] },
    hero: { image: img("hero"), focus: "50% 35%" },
    lexicon: {
      /* earlier lessons */ "谢谢": "xiè xie", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "白": "Bái", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "是": "shì", "很": "hěn", "一": "yī", "妈妈": "mā ma", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "有": "yǒu", "个": "gè", "多": "duō", "二": "èr", "两": "liǎng", "菜": "cài", "新": "xīn", "去": "qù", "明": "míng", "看": "kàn", "点": "diǎn", "吧": "ba", "在": "zài", "店": "diàn", "影": "yǐng", "售货员": "shòu huò yuán", "女": "nǚ", "男": "nán", "分": "fēn", "衣": "yī", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "还": "hái", "爸爸": "bà ba", "饭": "fàn", "他们": "tā men", "坐": "zuò", "上": "shàng", "医生": "yī shēng", "读": "dú", "友": "yǒu", "朋": "péng", "弟弟": "dì di", "不去": "bú qù", "下": "xià", "来": "lái", "服务员": "fú wù yuán", "中国": "Zhōng guó", "国": "guó", "年": "nián", "汉语": "Hàn yǔ", "她们": "tā men", "晚": "wǎn", "同学们": "tóng xué men", "包子": "bāo zi", "北": "běi", "京": "jīng", "点儿": "diǎn r", "哥哥": "gē ge", "妹妹": "mèi mei", "事": "shì", "猫": "māo", "第": "dì", "小狗": "xiǎo gǒu", "间": "jiān", "教": "jiào", "起": "qǐ", "地": "de", "比": "bǐ", "服": "fú", "鱼": "yú", "跑": "pǎo", "慢": "màn", "跑得": "pǎo de", "没去": "méi qù", "找到": "zhǎo dào", "儿": "ér", "出": "chū", "画": "huà", "多了": "duō le", "得多": "de duō", "漂": "piào", "房": "fáng", "孩": "hái", "包": "bāo", "过去": "guò qù", "教室里": "jiào shì lǐ", "一年": "yì nián", "来过": "lái guo", "吃得": "chī de", "子": "zi", "级": "jí", "我的": "wǒ de", "你的": "nǐ de", "你看": "nǐ kàn", "校": "xiào", "姐": "jiě", "到了": "dào le", "练": "liàn", "片": "piàn", "故事": "gù shi", "准": "zhǔn", "汉": "hàn", "室": "shì", "园": "yuán", "亮": "liàng", "图": "tú", "卡": "kǎ", "吃了": "chī le", "不吃": "bù chī", "熊猫": "xióng māo", "过了": "guò le", "商": "shāng", "程": "chéng", "左右": "zuǒ yòu", "练一练": "liàn yi liàn", "标准": "biāo zhǔn", "连": "lián", "出了": "chū le", "在这儿": "zài zhè r", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "小故事": "xiǎo gù shi", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "玛丽": "Mǎ lì", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "连一连": "lián yi lián", "骆驼": "luò tuo", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng",
      "教室": "jiào shì", "新教室": "xīn jiào shì", "汉语教室": "Hàn yǔ jiào shì", "走": "zǒu", "走吧": "zǒu ba", "快走": "kuài zǒu", "慢走": "màn zǒu", "我们走吧": "wǒ men zǒu ba", "走走": "zǒu zou",
      "过": "guo", "去过": "qù guo", "吃过": "chī guo", "看过": "kàn guo", "没去过": "méi qù guo",
      "前": "qián", "后": "hòu", "左": "zuǒ", "右": "yòu", "前边": "qián bian", "后边": "hòu bian", "左边": "zuǒ bian", "右边": "yòu bian", "最前边": "zuì qián bian", "边": "bian",
      "漂亮": "piào liang", "太漂亮了": "tài piào liang le", "很大": "hěn dà", "还没": "hái méi", "还有": "hái yǒu", "一起": "yì qǐ", "看看": "kàn kan", "和": "hé", "都": "dōu", "很多": "hěn duō", "花": "huā", "能": "néng",
      "一年级": "yī nián jí", "二年级": "èr nián jí", "年级": "nián jí", "哪儿": "nǎr", "在哪儿": "zài nǎr",
      "太阳": "tài yáng", "影子": "yǐng zi", "上午": "shàng wǔ", "中午": "zhōng wǔ", "下午": "xià wǔ", "午": "wǔ", "小明": "Xiǎo míng",
      "鞋": "xié", "下边": "xià bian", "画儿": "huàr", "鞋下边的画儿": "xié xià bian de huàr", "两个": "liǎng gè", "小朋友": "xiǎo péng you", "比一比": "bǐ yi bǐ", "谁": "shéi", "穿": "chuān", "衣服": "yī fu", "得": "de", "快": "kuài",
      "先": "xiān", "哪个": "nǎ ge", "大卫": "Dà wèi", "很快": "hěn kuài", "分出了": "fēn chū le", "分出": "fēn chū", "帮": "bāng", "他": "tā", "得了": "dé le", "第一": "dì yī",
      "小猫": "xiǎo māo", "小鱼": "xiǎo yú", "学生": "xué sheng", "坐在": "zuò zài", "那个": "nà ge", "最": "zuì",
      "中午吃多了": "zhōng wǔ chī duō le", "晚上": "wǎn shang", "不吃了": "bù chī le", "那": "nà", "出去": "chū qù", "吃饭": "chī fàn", "中国菜": "Zhōng guó cài", "房间": "fáng jiān", "姐姐": "jiě jie", "学校": "xué xiào", "商店": "shāng diàn",
      "喂": "wéi", "白老师": "Bái lǎo shī", "到": "dào", "里": "lǐ", "外": "wài", "有家": "yǒu jiā", "饭店": "fàn diàn", "吃点儿": "chī diǎnr", "没": "méi", "了": "le",
      "北京": "Běi jīng", "你呢": "nǐ ne", "呢": "ne", "找到了": "zhǎo dào le", "找": "zhǎo", "卡片": "kǎ piàn", "寻宝": "xún bǎo", "校园": "xiào yuán", "地图": "dì tú", "女孩": "nǚ hái", "男孩": "nán hái", "这儿": "zhèr", "我们在这儿": "wǒ men zài zhèr",
    },
    cast: {
      girl: { zh: "女孩", vi: "Bạn gái", image: img("face-girl"), voice: "zh-CN-XiaoyiNeural" },
      boy: { zh: "男孩", vi: "Bạn trai", image: img("face-boy"), voice: "zh-CN-YunxiaNeural" },
      david: { zh: "大卫", vi: "David", image: "../_cast/assets/img/face-yct-david.webp", voice: "zh-CN-YunxiaNeural" },
      friend: { zh: "小朋友", vi: "Bạn của David", voice: "zh-CN-YunxiaNeural" },
    },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "你去过吗", tone: "nǐ qù guo ma", title: "Bạn đã đến lớp mới chưa?", say: "你去过我们的新教室吗？", place: "Trước tòa nhà mới của trường. Bạn trai đã vào xem rồi, bạn gái thì chưa.", image: img("scene-1"), book: "Sách trang 28 và 29",
        dialogue: [["girl", "你去过我们的新教室吗？", "Bạn đã đến lớp học mới của chúng mình chưa?"], ["boy", "去过，很大很漂亮。", "Đến rồi, rộng lắm, đẹp lắm."], ["girl", "我还没去过，你能和我一起去看看吗？", "Tớ chưa đến bao giờ, bạn đi xem cùng tớ được không?"], ["boy", "好，走吧。", "Được, đi thôi."]],
        words: [
          w("教室", "jiàoshì", "danh từ", "lớp học, phòng học", "classroom", "giáo thất", "w-jiaoshi", [["新教室", "lớp học mới"], ["汉语教室", "lớp học tiếng Trung"]]),
          w("走", "zǒu", "động từ", "đi", "go", "tẩu", "w-zou", [["快走", "đi nhanh"], ["慢走", "đi chậm"], ["我们走吧！", "Chúng mình đi thôi!"]], "走 là đi bộ, bước đi. 走吧 là rủ: đi thôi!"),
          w("过", "guo", "trợ từ", "đã từng (đứng sau động từ)", "(after a verb: past experience)", "quá", "w-guo", [["去过", "đã từng đến"], ["吃过", "đã từng ăn"]], "Ở đây 过 đọc nhẹ, không có dấu thanh."),
        ],
        grammar: [
          { title: "去过 · 没去过 · đã từng đến, chưa từng đến", formula: ["你", "去过", "我们的新教室", "吗？"], image: img("w-guo"), vi: "过 đứng ngay sau động từ để nói việc mình đã từng làm. Chưa từng làm thì nói 没……过, thường thêm 还: 我还没去过.",
            arrows: [{ from: "我去新教室。", to: "我去过新教室。", why: "Thêm 过 sau 去: đã từng đến." }, { from: "我不去过。", to: "我还没去过。", why: "Chưa từng thì dùng 没, không dùng 不.", fix: true }, { from: "你去过新教室吗？", to: "你吃过包子吗？", why: "Đổi động từ: 吃过 là đã từng ăn." }],
            ex: [["去过，很大很漂亮。", "Đến rồi, rộng lắm, đẹp lắm."]], build: [["你", "bạn"], ["去过", "đã đến"], ["我们的", "của chúng mình"], ["新教室", "lớp học mới"], ["吗？", "chưa"]], buildVi: "Bạn đã đến lớp học mới của chúng mình chưa?" },
        ],
        pairTitle: "Hai bạn một cặp: hỏi đã đến chưa", pair: [["你去过北京吗？", "Bạn đã đến Bắc Kinh chưa?"], ["去过，你呢？", "Đến rồi, còn bạn?"], ["我还没去过。", "Tớ chưa đến bao giờ."], ["我们一起去看看吧！", "Chúng mình cùng đi xem nhé!"]],
        strokes: ["走", "过"],
      },
      {
        id: "2", time: "读一读 2", zh: "前边都是新教室", tone: "qián bian dōu shì xīn jiào shì", title: "Lớp của mình ở đâu?", say: "我们的教室在哪儿？", place: "Hai bạn đứng bên cửa sổ trên cao nhìn xuống cả trường. Dãy nào là lớp của mình?", image: img("scene-2"), book: "Sách trang 28 và 29",
        dialogue: [["boy", "你看，前边都是新教室。", "Bạn nhìn kìa, phía trước đều là lớp học mới."], ["girl", "太漂亮了！还有很多花。", "Đẹp quá! Còn có nhiều hoa nữa."], ["boy", "左边是一年级的教室，右边是二年级的教室。", "Bên trái là lớp học của lớp một, bên phải là lớp học của lớp hai."], ["girl", "我们的教室在哪儿？", "Lớp học của chúng mình ở đâu?"], ["boy", "我们的教室在二年级的后边。", "Lớp học của chúng mình ở phía sau lớp hai."]],
        words: [
          w("前", "qián", "danh từ", "phía trước", "front", "tiền", "w-qian", [["前边", "phía trước"]]),
          w("后", "hòu", "danh từ", "phía sau", "behind", "hậu", "w-hou", [["后边", "phía sau"]]),
          w("左", "zuǒ", "danh từ", "bên trái", "left", "tả", "w-zuo", [["左边", "bên trái"]]),
          w("右", "yòu", "danh từ", "bên phải", "right", "hữu", "w-you", [["右边", "bên phải"]], "Thêm 边 thành 前边, 后边, 左边, 右边. 边 ở đây đọc nhẹ."),
        ],
        grammar: [
          { title: "左边是……，右边是…… · bên trái là…, bên phải là…", formula: ["左边", "是", "一年级的教室"], image: img("w-zuo"), vi: "Chỗ đứng đầu câu, rồi 是, rồi cái ở chỗ đó. 都 nghĩa là tất cả đều.",
            arrows: [{ from: "左边是一年级的教室。", to: "右边是二年级的教室。", why: "Đổi 左 thành 右: bên phải." }, { from: "前边是新教室。", to: "前边都是新教室。", why: "Thêm 都: phía trước tất cả đều là lớp mới." }],
            ex: [["你看，前边都是新教室。", "Bạn nhìn kìa, phía trước đều là lớp học mới."]] },
          { title: "A在B的后边 · A ở phía sau B", formula: ["我们的教室", "在", "二年级的", "后边。"], image: img("w-hou"), vi: "Hỏi chỗ với 在哪儿. Trả lời: 在 + chỗ làm mốc + 的 + 后边 (前边, 左边, 右边).",
            arrows: [{ from: "我们的教室在哪儿？", to: "我们的教室在二年级的后边。", why: "Trả lời: thay 哪儿 bằng chỗ." }, { from: "我们的教室在后边二年级。", to: "我们的教室在二年级的后边。", why: "Chỗ làm mốc đứng trước, 后边 đứng cuối.", fix: true }, { from: "在二年级的后边。", to: "在二年级的前边。", why: "后边 là phía sau, 前边 là phía trước." }],
            ex: [["我们的教室在二年级的后边。", "Lớp học của chúng mình ở phía sau lớp hai."]], build: [["我们的教室", "lớp học của chúng mình"], ["在", "ở"], ["二年级的", "của lớp hai"], ["后边。", "phía sau"]], buildVi: "Lớp học của chúng mình ở phía sau lớp hai." },
        ],
        game: { zh: "寻宝", vi: "Trò chơi tìm thẻ", image: img("game-hunt"), how: ["Một bạn ra ngoài. Cả lớp giấu vài tấm thẻ trong lớp.", "Bạn ấy quay vào. Cả lớp chỉ đường bằng 前边, 后边, 左边, 右边.", "Bạn ấy càng đến gần thẻ, cả lớp nói càng to!"], say: [["前边！", "Phía trước!"], ["左边！", "Bên trái!"], ["右边！", "Bên phải!"], ["后边！", "Phía sau!"], ["找到了！", "Tìm thấy rồi!"]] },
        strokes: ["前", "左", "右"],
      },
      {
        id: "3", time: "连一连", zh: "太阳在左边", tone: "tài yáng zài zuǒ bian", title: "Nối câu và nhìn bóng nắng", say: "太阳在左边，影子在右边。", place: "Tiểu Minh đi chơi, chụp ba tấm ảnh. Nhìn mặt trời và cái bóng, đoán xem ảnh chụp buổi nào.", image: img("scene-3"), book: "Sách trang 30", words: [], grammar: [], strokes: [],
        match: { note: "Đọc câu hỏi bên trái, chọn câu đáp A, B hay C.", bank: [["A", null, "看，前边都是新教室。", "Nhìn kìa, phía trước đều là lớp mới."], ["B", null, "去过，你呢？", "Đến rồi, còn bạn?"], ["C", null, "二年级的左边。", "Bên trái lớp hai."]],
          items: [
            { kind: "pick", lines: [["", "你去过北京吗？"]], a: "B", vi: "Bạn đã đến Bắc Kinh chưa?", why: "Hỏi 去过 thì đáp 去过." },
            { kind: "pick", lines: [["", "一年级在哪儿？"]], a: "C", vi: "Lớp một ở đâu?", why: "Hỏi 在哪儿 thì đáp một chỗ: 左边." },
            { kind: "pick", lines: [["", "新教室在哪儿？"]], a: "A", vi: "Lớp học mới ở đâu?", why: "前边都是新教室: phía trước đều là lớp mới." },
          ] },
        sun: [
          { image: img("sun-1"), at: "左边", shadow: "右边", time: "下午", vi: "Mặt trời bên trái, bóng bên phải: buổi chiều." },
          { image: img("sun-2"), at: "前边", shadow: "后边", time: "中午", vi: "Mặt trời phía trước, bóng phía sau: buổi trưa." },
          { image: img("sun-3"), at: "右边", shadow: "左边", time: "上午", vi: "Mặt trời bên phải, bóng bên trái: buổi sáng." },
        ],
      },
      {
        id: "4", time: "小故事", zh: "鞋下边的画儿", tone: "xié xià bian de huàr", title: "Hình vẽ dưới đế giày", say: "哪个是左边？哪个是右边？", place: "Hai bạn thi xem ai mặc quần áo nhanh hơn. Chiếc giày nào là chiếc bên trái?", image: img("scene-4"), book: "Sách trang 31", words: [], grammar: [], strokes: [],
        story: { zh: "鞋下边的画儿", vi: "Hình vẽ dưới đế giày", note: "Đọc truyện rồi đóng vai hai bạn nhỏ.", ask: "Bạn có muốn có hình vẽ dưới đế giày không? Kể lại câu chuyện nhé.",
          pics: [
            { image: img("story-1"), vi: "Thi mặc quần áo", lines: [["", "两个小朋友比一比，看谁穿衣服穿得快。", "Hai bạn nhỏ thi xem ai mặc quần áo nhanh hơn."]] },
            { image: img("story-2"), vi: "Mặc bên nào trước?", lines: [["david", "先穿右边。", "Tớ mặc bên phải trước."], ["friend", "先穿左边。", "Tớ mặc bên trái trước."]] },
            { image: img("story-3"), vi: "Chiếc nào bên trái?", lines: [["friend", "哪个是左边？哪个是右边？", "Chiếc nào là bên trái? Chiếc nào là bên phải?"]] },
            { image: img("story-4"), vi: "David nhanh quá", lines: [["", "大卫很快分出了左边和右边。", "David nhanh chóng phân biệt được bên trái và bên phải."]] },
            { image: img("story-5"), vi: "Bí mật dưới đế giày", lines: [["", "大卫鞋下边的画儿帮他得了第一。", "Hình vẽ dưới đế giày của David giúp bạn ấy về nhất."]] },
          ] },
      },
      {
        id: "5", time: "练一练", zh: "我在你的后边", tone: "wǒ zài nǐ de hòu bian", title: "Làm bài trong sách", say: "我在你的后边。", place: "Ngồi vào lớp học mới và làm bài kiểm tra trong sách.", image: img("scene-5"), book: "Sách trang 32", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi nhìn hình, đúng hay sai? Câu 5 đến 8: đọc rồi chọn A, B hay C cho chỗ trống.",
          items: [
            { kind: "tf", lines: [["", "小猫在后边，我看过了。"]], image: img("test-1"), a: "Sai", vi: "Con mèo ở phía sau, tớ xem rồi.", why: "Trong hình là con chó, không phải con mèo." },
            { kind: "tf", lines: [["", "走，我们去左边看小鱼。"]], image: img("test-2"), a: "Đúng", vi: "Đi thôi, chúng mình sang bên trái xem cá.", why: "Hình là ao cá." },
            { kind: "tf", lines: [["", "教室里还有5个学生。"]], image: img("test-3"), a: "Sai", vi: "Trong lớp còn 5 học sinh.", why: "Trong hình chỉ có 4 bạn." },
            { kind: "tf", lines: [["", "坐在最前边的那个是我的学生。"]], image: img("test-4"), a: "Đúng", vi: "Bạn ngồi ở phía trước nhất là học sinh của tôi.", why: "Bạn trai ngồi ở bàn đầu." },
            { kind: "abc", read: true, lines: [["a", "我中午吃多了，晚上不吃了。"], ["b", "那我们出去（　）。"]], opts: ["吃饭", "吃中国菜", "走走"], a: "C", vi: "Trưa tớ ăn nhiều rồi, tối không ăn nữa. Vậy chúng mình ra ngoài đi dạo.", why: "Không ăn nữa thì đi dạo: 走走." },
            { kind: "abc", read: true, lines: [["b", "哪个是你的房间？"], ["a", "左边的是我的，（　）的是我姐姐的。"]], opts: ["右边", "学校", "商店"], a: "A", vi: "Phòng nào là của bạn? Bên trái là của tớ, bên phải là của chị tớ.", why: "左边 đi đôi với 右边." },
            { kind: "abc", read: true, lines: [["b", "喂，白老师，我到学校了，你在哪儿？"], ["a", "我在你的（　）边。"]], opts: ["里", "外", "后"], a: "C", vi: "A lô, cô Bạch ơi, em đến trường rồi, cô ở đâu ạ? Cô ở phía sau em.", why: "后边: phía sau." },
            { kind: "abc", read: true, lines: [["b", "前边有家新饭店，一起吃点儿吧？"], ["a", "我吃（　），谢谢你。"]], opts: ["没", "过", "了"], a: "C", vi: "Phía trước có nhà hàng mới, cùng ăn chút gì nhé? Tớ ăn rồi, cảm ơn bạn.", why: "我吃了: tớ ăn rồi." },
          ] },
        tricky: [["j", "jiào", "Không bật hơi, giống “ch” nhẹ của tiếng Việt, giọng rơi xuống.", "教"], ["z", "zǒu", "Đầu lưỡi chạm răng, đọc như “ch” bẹt, giọng xuống rồi lên.", "走"], ["q", "qián", "Bật hơi mạnh, giọng đi lên.", "前"], ["h", "hòu", "Hơi ra từ cổ họng như “kh” nhẹ, giọng rơi.", "后"]],
      },
    ],
    walk: { intro: "Bản đồ trường còn trống. Nói đúng câu thì cắm được một lá cờ.", got: "Cắm thêm một lá cờ!", all: "Đủ sáu lá cờ, cả trường mới đã đi hết!", some: "Cắm được {n} lá cờ rồi. Đi thêm một vòng để đủ sáu lá nhé.",
      stops: [
        { time: "1", vi: "Hỏi bạn đã đến lớp mới chưa.", a: "你去过新教室吗？", o: ["你去新教室过吗？", "你过去新教室吗？"] }, { time: "2", vi: "Mình chưa đến bao giờ.", a: "我还没去过。", o: ["我还不去过。", "我没还去过。"] }, { time: "3", vi: "Rủ bạn: đi thôi!", a: "好，走吧。", o: ["好，吃吧。", "好，来过。"] },
        { time: "4", vi: "Bên trái là lớp của lớp một.", a: "左边是一年级的教室。", o: ["右边是一年级的教室。", "前边是一年级的教室。"] }, { time: "5", vi: "Lớp của mình ở phía sau lớp hai.", a: "我们的教室在二年级的后边。", o: ["我们的教室在后边二年级。", "我们的教室在二年级的前边。"] }, { time: "6", vi: "Mặt trời bên phải. Bóng ở đâu?", a: "影子在左边。", o: ["影子在右边。", "影子在前边。"] },
      ] },
    cando: [["Hỏi đã đến chưa", "你去过新教室吗？"], ["Nói mình chưa đến", "我还没去过。"], ["Rủ đi", "走吧！"], ["Nói trái, phải, trước, sau", "左边是一年级的教室。"], ["Nói một chỗ ở sau chỗ khác", "我们的教室在二年级的后边。"]],
    questions: [
      mc("1", "Bạn trai đã đến lớp học mới chưa?", "去过", ["还没去过", "不去"], "去过，很大很漂亮。"), mc("1", "她去过新教室吗？", "还没去过", ["去过", "很大"], "我还没去过。"), or("1", "Xếp câu: Bạn đã đến lớp học mới chưa?", ["你", "去过", "新教室", "吗？"]), li("1", "教室", "教室", ["老师", "学校"]), tn("1", "走", "zǒu", ["zōu", "zòu"]),
      mc("2", "Lớp của lớp một ở bên nào?", "左边", ["右边", "后边"]), mc("2", "他们的教室在哪儿？", "在二年级的后边", ["在一年级的左边", "在二年级的前边"]), or("2", "Xếp câu: Phía trước đều là lớp học mới.", ["前边", "都是", "新教室。"]), li("2", "右边", "右边", ["左边", "后边"]), tn("2", "前", "qián", ["qiān", "qiàn"]),
      mc("3", "一年级在哪儿？", "二年级的左边。", ["去过，你呢？", "太漂亮了！"]), mc("3", "Mặt trời ở bên trái thì bóng ở đâu?", "右边", ["左边", "前边"]), mc("3", "Mặt trời bên phải, bóng bên trái. Đó là buổi nào?", "上午", ["中午", "下午"]), tf("3", "Mặt trời ở phía trước thì bóng ở phía sau.", "Đúng"), li("3", "影子", "影子", ["太阳", "下午"]),
      mc("4", "Hai bạn nhỏ thi gì?", "看谁穿衣服穿得快", ["看谁跑得快", "看谁吃得多"]), mc("4", "Ai phân biệt được trái phải nhanh?", "大卫", ["老师", "小明"]), tf("4", "David về nhất nhờ hình vẽ dưới đế giày.", "Đúng"), li("4", "左边", "左边", ["右边", "前边"]), or("4", "Xếp câu: Chiếc nào là bên trái?", ["哪个", "是", "左边？"]),
      mc("5", "我吃___，谢谢你。 (Tớ ăn rồi.)", "了", ["过", "没"]), mc("5", "左边的是我的，___的是我姐姐的。", "右边", ["学校", "商店"]), tf("5", "我在你的后边 là: Tớ ở phía trước bạn.", "Sai", "后边 là phía sau."), tn("5", "后", "hòu", ["hōu", "hǒu"]),
    ],
    map: [
      { id: "ours", zh: "我们的教室", vi: "Lớp của chúng mình", at: "我们的教室在二年级的后边。", atVi: "Lớp học của chúng mình ở phía sau lớp hai.", ask: "我们的教室在哪儿？", cell: "r1c3" },
      { id: "flowers", zh: "花", vi: "Vườn hoa", at: "前边还有很多花。", atVi: "Phía trước còn có nhiều hoa.", ask: "花在哪儿？", cell: "r2c2" },
      { id: "g1", zh: "一年级的教室", vi: "Lớp học lớp một", at: "左边是一年级的教室。", atVi: "Bên trái là lớp học của lớp một.", ask: "一年级的教室在哪儿？", cell: "r2c1" },
      { id: "g2", zh: "二年级的教室", vi: "Lớp học lớp hai", at: "右边是二年级的教室。", atVi: "Bên phải là lớp học của lớp hai.", ask: "二年级的教室在哪儿？", cell: "r2c3" },
    ],
    extraSay: ["你看，前边都是新教室。", "前边！", "后边！", "左边！", "右边！", "找到了！", "太阳在左边，影子在右边，是下午。", "太阳在前边，影子在后边，是中午。", "太阳在右边，影子在左边，是上午。", "我们的教室在哪儿？", "花在哪儿？", "一年级的教室在哪儿？", "二年级的教室在哪儿？", "前边还有很多花。", "上午", "中午", "下午"],
  };
})();
