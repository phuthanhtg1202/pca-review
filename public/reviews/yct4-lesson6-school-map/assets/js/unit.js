/* YCT 4 (YCT标准教程 4), Lesson 6: 你去过我们的新教室吗？ All content of the review page and the presentation. Source: book pages 28–32,
   test scripts and answers at the back of the book. For children of about 6 to 10. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct4-lesson6-school-map", course: "YCT 4", lesson: "Bài 6", kit: "yct", digits: true,
      title: "你去过我们的新教室吗？", titlePy: "Nǐ qùguo wǒmen de xīn jiàoshì ma", titleVi: "Bạn đã tới lớp học mới của bọn tớ chưa?", hero: "你去过我们的新教室吗？", heroPy: "nǐ qù guo wǒ men de xīn jiào shì ma",
      line: "Nghe các bạn chỉ trái, phải, trước, sau để tìm tấm thẻ giấu trên bản đồ.",
      about: "Kể việc mình từng làm với 过: 去过, 吃过, chỉ chỗ với 前边, 后边, 左边, 右边. Trang làm theo tấm bản đồ trường mới: trò tìm kho báu theo lời chỉ, vẽ sơ đồ lớp học, bài đố mặt trời và cái bóng, truyện 鞋下边的画儿.",
      theme: "#2461a8", navLabel: "Các ô trên bản đồ", startLabel: "Mở bản đồ", home: "../../index.html",
    },
    design: { concept: "a plan of the new school drawn on squared paper", navigation: "rooms of the plan with coordinates", signature: "find a hidden card by listening to left, right, front and back", fonts: ["Nunito", "LXGW WenKai GB", "Andika"], palette: ["#2461a8", "#102a4c", "#e9f3fc", "#ffd45e", "#e0633a"] },
    hero: { image: img("hero"), focus: "50% 30%" },
    suns: [["左边", "右边", "上午", "太阳在左边，影子在右边，是上午。", "Mặt trời ở bên trái, bóng ở bên phải, là buổi sáng."], ["前边", "后边", "中午", "太阳在前边，影子在后边，是中午。", "Mặt trời ở phía trước, bóng ở phía sau, là buổi trưa."], ["右边", "左边", "下午", "太阳在右边，影子在左边，是下午。", "Mặt trời ở bên phải, bóng ở bên trái, là buổi chiều."]],
    lexicon: {
      /* earlier lessons */ "你们": "nǐ men", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "白": "Bái", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "是": "shì", "很": "hěn", "一": "yī", "几": "jǐ", "妈妈": "mā ma", "的": "de", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "有": "yǒu", "个": "gè", "多": "duō", "二": "èr", "两": "liǎng", "三": "sān", "菜": "cài", "新": "xīn", "去": "qù", "怎么": "zěn me", "看": "kàn", "点": "diǎn", "吧": "ba", "在": "zài", "店": "diàn", "影": "yǐng", "能": "néng", "那": "nà", "边": "biān", "杯子": "bēi zi", "售货员": "shòu huò yuán", "怎么样": "zěn me yàng", "分": "fēn", "好看": "hǎo kàn", "衣": "yī", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "还": "hái", "和": "hé", "爸爸": "bà ba", "没有": "méi yǒu", "呢": "ne", "做": "zuò", "饭": "fàn", "他们": "tā men", "坐": "zuò", "上": "shàng", "到": "dào", "医生": "yī shēng", "读": "dú", "友": "yǒu", "朋": "péng", "时候": "shí hou", "什么时候": "shén me shí hou", "找": "zhǎo", "弟弟": "dì di", "说": "shuō", "不想": "bù xiǎng", "下": "xià", "月": "yuè", "服务员": "fú wù yuán", "杯": "bēi", "中国": "Zhōng guó", "国": "guó", "年": "nián", "都": "dōu", "她们": "tā men", "晚": "wǎn", "很多": "hěn duō", "同学们": "tóng xué men", "北": "běi", "京": "jīng", "时": "shí", "哥哥": "gē ge", "妹妹": "mèi mei", "说一说": "shuō yi shuō", "事": "shì", "猫": "māo", "第": "dì", "小狗": "xiǎo gǒu", "间": "jiān", "次": "cì", "教": "jiào", "起": "qǐ", "样": "yàng", "快": "kuài", "地": "de", "得": "de", "比": "bǐ", "题": "tí", "服": "fú", "跑": "pǎo", "慢": "màn", "最": "zuì", "吃点儿": "chī diǎn r", "跑得": "pǎo de", "没去": "méi qù", "找到": "zhǎo dào", "儿": "ér", "出": "chū", "画": "huà", "多了": "duō le", "漂": "piào", "房": "fáng", "几年": "jǐ nián", "小鸟": "xiǎo niǎo", "两次": "liǎng cì", "做题": "zuò tí", "一年": "yì nián", "没去过": "méi qù guo", "子": "zi", "级": "jí", "什": "shén", "么": "me", "我的": "wǒ de", "你的": "nǐ de", "你看": "nǐ kàn", "校": "xiào", "姐": "jiě", "到了": "dào le", "练": "liàn", "故事": "gù shi", "三年": "sān nián", "讲": "jiǎng", "准": "zhǔn", "星": "xīng", "汉": "hàn", "室": "shì", "亮": "liàng", "图": "tú", "吃了": "chī le", "节": "jié", "最后": "zuì hòu", "不吃": "bù chī", "熊猫": "xióng māo", "不好看": "bù hǎo kàn", "过了": "guò le", "商": "shāng", "程": "chéng", "教师": "jiào shī", "去哪儿": "qù nǎr", "鼻": "bí", "鼻子": "bí zi", "左右": "zuǒ yòu", "练一练": "liàn yi liàn", "标准": "biāo zhǔn", "不好": "bù hǎo", "出了": "chū le", "走一走": "zǒu yi zǒu", "很大": "hěn dà", "丽": "lì", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "小鱼": "xiǎo yú", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "玛丽": "Mǎ lì", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "怎": "zěn", "骆驼": "luò tuo", "很小": "hěn xiǎo", "不吃了": "bù chī le", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "跑得快": "pǎo de kuài", "穿衣服": "chuān yī fu", "孙悟空": "sūn wù kōng", "超人": "chāo rén", "机器人": "jī qì rén", "午": "wǔ", "小猴子": "xiǎo hóu zi", "大明": "dà míng", "狐狸": "hú li", "在哪儿": "zài nǎ r",
      "教室": "jiào shì", "新教室": "xīn jiào shì", "汉语教室": "hàn yǔ jiào shì", "汉语": "hàn yǔ", "走": "zǒu", "快走": "kuài zǒu", "慢走": "màn zǒu", "走吧": "zǒu ba", "过": "guo", "去过": "qù guo", "吃过": "chī guo", "看过": "kàn guo", "前": "qián", "后": "hòu", "左": "zuǒ", "右": "yòu", "前边": "qián bian", "后边": "hòu bian", "左边": "zuǒ bian", "右边": "yòu bian", "旁边": "páng biān", "下边": "xià bian", "漂亮": "piào liang", "还没": "hái méi", "还有": "hái yǒu", "一起": "yì qǐ", "看看": "kàn kan", "花": "huā", "年级": "nián jí", "一年级": "yī nián jí", "二年级": "èr nián jí", "三年级": "sān nián jí", "哪儿": "nǎ r", "北京": "běi jīng", "太阳": "tài yáng", "影子": "yǐng zi", "上午": "shàng wǔ", "中午": "zhōng wǔ", "下午": "xià wǔ", "鞋": "xié", "画儿": "huà r", "两个": "liǎng gè", "小朋友": "xiǎo péng yǒu", "比一比": "bǐ yi bǐ", "谁": "shéi", "穿": "chuān", "衣服": "yī fu", "穿得": "chuān de", "先": "xiān", "哪个": "nǎ ge", "大卫": "dà wèi", "很快": "hěn kuài", "分出": "fēn chū", "帮": "bāng", "得了": "dé le", "第一": "dì yī", "小猫": "xiǎo māo", "左边看": "zuǒ bian kàn", "教室里": "jiào shì li", "学生": "xué sheng", "坐在": "zuò zài", "最前边": "zuì qián bian", "那个": "nà ge", "吃多了": "chī duō le", "晚上": "wǎn shang", "出去": "chū qù", "走走": "zǒu zou", "吃饭": "chī fàn", "中国菜": "zhōng guó cài", "房间": "fáng jiān", "姐姐": "jiě jie", "学校": "xué xiào", "商店": "shāng diàn", "喂": "wèi", "白老师": "bái lǎo shī", "里": "lǐ", "外": "wài", "饭店": "fàn diàn", "点儿": "diǎ nr", "谢谢": "xiè xie", "没": "méi", "了": "le", "找到了": "zhǎo dào le", "找一找": "zhǎo yi zhǎo", "有家": "yǒu jiā", "鱼": "yú", "地图": "dì tú",
    },
    cast: { ...{
      mali: { zh: "玛丽", vi: "Mary", image: "../_cast/assets/img/face-yct-mali.webp", voice: "zh-CN-XiaoyiNeural" },
      david: { zh: "大卫", vi: "David", image: "../_cast/assets/img/face-yct-david.webp", voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
    }, pengyou: { zh: "小朋友", vi: "Bạn tóc xoăn", voice: "zh-CN-YunxiaNeural" }, dawei: { zh: "大卫", vi: "David", voice: "zh-CN-YunxiaNeural" } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "你去过吗", tone: "nǐ qù guo ma", title: "Lớp học mới to và đẹp", say: "你去过我们的新教室吗？", place: "Tòa nhà mới vừa sơn xong. David đã vào xem, Mary thì chưa…", image: img("scene-1"), book: "Sách trang 28 và 29",
        dialogue: [["mali", "你去过我们的新教室吗？", "Bạn đã tới lớp học mới của chúng mình chưa?"], ["david", "去过，很大很漂亮。", "Tới rồi, to lắm, đẹp lắm."], ["mali", "我还没去过，你能和我一起去看看吗？", "Tớ chưa tới, bạn đi xem cùng tớ được không?"], ["david", "好，走吧。", "Được, đi thôi."]],
        words: [
          w("教室", "jiàoshì", "danh từ", "lớp học, phòng học", "classroom", "giáo thất", "w-jiaoshi", [["新教室", "lớp học mới"], ["汉语教室", "phòng học tiếng Trung"]]),
          w("走", "zǒu", "động từ", "đi, đi bộ", "to go, to walk", "tẩu", "w-zou", [["快走", "đi nhanh"], ["慢走", "đi thong thả nhé"], ["我们走吧！", "chúng mình đi thôi!"]]),
          w("过", "guo", "trợ từ", "đã từng", "(past experience)", "quá", "w-guo", [["去过", "đã từng đi"], ["吃过", "đã từng ăn"]]),
        ],
        grammar: [
          { title: "去过: đã từng tới", formula: ["你", "去", "过", "北京", "吗"], image: img("w-guo"), vi: "过 đứng sát sau động từ: đã từng làm việc đó, ít nhất một lần. Trả lời: 去过. Chưa thì nói 没去过.",
            arrows: [{ from: "我去北京过。", to: "我去过北京。", why: "过 dính liền sau 去.", fix: true }, { from: "我去过北京。", to: "我没去过北京。", why: "Chưa từng: thêm 没, vẫn giữ 过." }, { from: "我没去过。", to: "我还没去过。", why: "Thêm 还: vẫn chưa." }],
            ex: [["你去过我们的新教室吗？", "Bạn đã tới lớp học mới của bọn tớ chưa?"]], build: [["我", "tớ"], ["还没", "vẫn chưa"], ["去过", "từng tới"], ["新教室。", "lớp học mới"]], buildVi: "Tớ vẫn chưa tới lớp học mới." },
        ],
        game: { zh: "找一找", vi: "Tìm kho báu trong lớp", how: ["Thầy cô giấu vài tấm thẻ quanh lớp.", "Một bạn đi tìm. Cả lớp chỉ đường bằng 前边, 后边, 左边, 右边.", "Bạn ấy càng tới gần thẻ, cả lớp càng nói to!"], say: [["前边", "phía trước"], ["后边", "phía sau"], ["左边", "bên trái"], ["右边", "bên phải"], ["快走！", "Đi nhanh lên!"]] },
        strokes: ["走", "过"],
      },
      {
        id: "2", time: "读一读 2", zh: "前边都是新教室", tone: "qián bian dōu shì xīn jiào shì", title: "Nhìn từ cửa sổ", say: "前边都是新教室。", place: "Hai bạn đứng bên cửa sổ lớn, nhìn xuống cả sân trường. Lớp mình ở đâu nhỉ?", image: img("scene-2"), book: "Sách trang 28, 29 và 30",
        dialogue: [["david", "你看，前边都是新教室。", "Nhìn kìa, phía trước toàn là lớp học mới."], ["mali", "太漂亮了！还有很多花。", "Đẹp quá! Còn có nhiều hoa nữa."], ["david", "左边是一年级的教室，右边是二年级的教室。", "Bên trái là lớp học của khối một, bên phải là lớp học của khối hai."], ["mali", "我们的教室在哪儿？", "Lớp mình ở đâu?"], ["david", "我们的教室在二年级的后边。", "Lớp mình ở phía sau khối hai."]],
        words: [
          w("前", "qián", "danh từ", "trước", "front", "tiền", "w-qian", [["前边", "phía trước"]]),
          w("后", "hòu", "danh từ", "sau", "behind", "hậu", "w-hou", [["后边", "phía sau"]]),
          w("左", "zuǒ", "danh từ", "trái", "left", "tả", "w-zuo", [["左边", "bên trái"]]),
          w("右", "yòu", "danh từ", "phải", "right", "hữu", "w-you", [["右边", "bên phải"]]),
        ],
        grammar: [
          { title: "二年级的后边: phía sau khối hai", formula: ["我们的教室", "在", "二年级的", "后边"], image: img("w-hou"), vi: "Tiếng Việt nói “phía sau khối hai”. Tiếng Trung nói ngược lại: 二年级 trước, 后边 sau.",
            arrows: [{ from: "教室在后边二年级。", to: "教室在二年级的后边。", why: "Nơi làm mốc đứng trước 后边.", fix: true }, { from: "一年级在二年级的左边。", to: "二年级在一年级的右边。", why: "Đổi chỗ hai lớp thì trái thành phải." }],
            ex: [["我们的教室在二年级的后边。", "Lớp mình ở phía sau khối hai."]], build: [["商店", "cửa hàng"], ["在", "ở"], ["学校的", "của trường"], ["左边。", "bên trái"]], buildVi: "Cửa hàng ở bên trái trường." },
          { title: "前边都是…… và 前边有……", formula: ["前边", "都是", "新教室"], image: img("w-qian"), vi: "Đặt chỗ lên đầu câu rồi nói ở đó có gì. 都是: toàn là. 有: có.",
            arrows: [{ from: "前边有新教室。", to: "前边都是新教室。", why: "都是: nhìn đâu cũng thấy lớp mới." }],
            ex: [["前边都是新教室。", "Phía trước toàn là lớp học mới."]], build: [["左边", "bên trái"], ["是", "là"], ["一年级的", "của khối một"], ["教室。", "lớp học"]], buildVi: "Bên trái là lớp học của khối một." },
        ],
        match: { vi: "Nối câu hỏi với câu trả lời", note: "Đọc câu hỏi, rồi chọn câu trả lời.", bank: [["A", null, "看，前边都是新教室。", "Nhìn kìa, phía trước toàn là lớp mới."], ["B", null, "去过，你呢？", "Tới rồi, còn bạn?"], ["C", null, "二年级的左边。", "Bên trái khối hai."]],
          items: [{ kind: "pick", lines: [["", "你去过北京吗？"]], a: "B", vi: "Bạn đã tới Bắc Kinh chưa?", why: "Hỏi 去过吗, trả lời 去过." }, { kind: "pick", lines: [["", "一年级在哪儿？"]], a: "C", vi: "Khối một ở đâu?", why: "Khối một bên trái khối hai." }, { kind: "pick", lines: [["", "新教室在哪儿？"]], a: "A", vi: "Lớp học mới ở đâu?", why: "Chỉ ra phía trước." }] },
        maker: { zh: "画地图", vi: "Vẽ sơ đồ lớp mình", note: "Lớp bạn ở đâu trong trường? Chọn thử rồi vẽ sơ đồ thật ra giấy và kể cho bạn bên cạnh.",
          rows: [{ vi: "Cạnh chỗ nào", opts: [["一年级", "一年级", "khối một"], ["二年级", "二年级", "khối hai"], ["三年级", "三年级", "khối ba"], ["汉语教室", "汉语教室", "phòng tiếng Trung"]] }, { vi: "Phía nào", opts: [["前边", "前边", "phía trước"], ["后边", "后边", "phía sau"], ["左边", "左边", "bên trái"], ["右边", "右边", "bên phải"]] }],
          stage: ([a, b], y) => `<div class="pl">${["", "后边", "", "左边", "", "右边", "", "前边", ""].map((c, i) => `<span class="${c === b ? "is-me" : i === 4 ? "is-mid" : ""}">${c === b ? "Lớp mình" : i === 4 ? y.zh(a) : ""}</span>`).join("")}</div>`,
          out: ([a, b]) => [`我们的教室在${a}的${b}。`, `Lớp mình ở ${{ "前边": "phía trước", "后边": "phía sau", "左边": "bên trái", "右边": "bên phải" }[b]} ${{ "一年级": "khối một", "二年级": "khối hai", "三年级": "khối ba", "汉语教室": "phòng học tiếng Trung" }[a]}.`] },
        strokes: ["左", "右"],
      },
      {
        id: "3", time: "说一说", zh: "太阳和影子", tone: "tài yáng hé yǐng zi", title: "Mặt trời và cái bóng", say: "太阳在左边，影子在右边。", place: "Có ba tấm ảnh chụp cùng một chỗ. Nhìn cái bóng, đoán xem chụp lúc mấy giờ!", image: img("scene-3"), book: "Sách trang 30", words: [], grammar: [], strokes: ["前", "后"],
      },
      {
        id: "4", time: "讲故事", zh: "鞋下边的画儿", tone: "xié xià bian de huà r", title: "Hình vẽ dưới đế giày", say: "哪个是左边？", place: "Hai bạn thi mặc quần áo. Tới đôi giày thì một bạn đứng hình!", image: img("scene-4"), book: "Sách trang 31", words: [], grammar: [], strokes: ["新", "教", "比"],
        story: { zh: "鞋下边的画儿", vi: "Hình vẽ dưới đế giày", note: "Đọc truyện, rồi gấp sách kể lại bằng lời của bạn.", ask: "Vẽ hình dưới đế giày có hay không? Bạn có cách nào khác để nhớ bên trái, bên phải?",
          pics: [{ image: img("story-1"), vi: "Vào cuộc thi", lines: [["", "两个小朋友比一比，看谁穿衣服穿得快。", "Hai bạn nhỏ thi với nhau xem ai mặc quần áo nhanh."]] }, { image: img("story-2"), vi: "Xỏ tay, xỏ chân", lines: [["pengyou", "先穿左边。", "Mặc bên trái trước."], ["dawei", "先穿右边。", "Mặc bên phải trước."]] }, { image: img("story-3"), vi: "Tới lượt đôi giày", lines: [["pengyou", "哪个是左边？哪个是右边？", "Cái nào là bên trái? Cái nào là bên phải?"]] }, { image: img("story-4"), vi: "David xỏ xong", lines: [["", "大卫很快分出了左边和右边。", "David phân biệt trái phải rất nhanh."]] }, { image: img("story-5"), vi: "Bí mật dưới đế giày", lines: [["", "大卫鞋下边的画儿帮他得了第一。", "Hình vẽ dưới đế giày giúp David về nhất."]] }] },
      },
      {
        id: "5", time: "练一练", zh: "做题", tone: "zuò tí", title: "Tám ô cuối trên bản đồ", say: "走，我们去左边看小鱼。", place: "Bản đồ còn tám ô chưa tô màu. Mỗi câu đúng là một ô.", image: img("scene-5"), book: "Sách trang 32", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe, hình đúng hay sai? Câu 5 đến 8: chọn từ điền vào chỗ trống.",
          items: [
            { kind: "tf", lines: [["", "小猫在后边，我看过了。"]], image: img("test-1"), a: "Sai", vi: "Mèo con ở phía sau, tớ xem rồi.", why: "Trong hình là chó con." }, { kind: "tf", lines: [["", "走，我们去左边看小鱼。"]], image: img("test-2"), a: "Đúng", vi: "Đi, mình sang bên trái xem cá nhỏ.", why: "Trong hình có đàn cá." }, { kind: "tf", lines: [["", "教室里还有5个学生。"]], image: img("test-3"), a: "Sai", vi: "Trong lớp vẫn còn năm học sinh.", why: "Trong hình chỉ có ba bạn." }, { kind: "tf", lines: [["", "坐在最前边的那个是我的学生。"]], image: img("test-4"), a: "Đúng", vi: "Bạn ngồi trên cùng là học sinh của tôi.", why: "最前边: hàng đầu tiên." },
            { kind: "abc", read: true, lines: [["a", "我中午吃多了，晚上不吃了。"], ["b", "那我们出去___。"]], opts: ["吃饭", "吃中国菜", "走走"], a: "C", vi: "Trưa nay tớ ăn nhiều quá, tối không ăn nữa. Vậy mình ra ngoài đi dạo nhé.", why: "No rồi thì đi dạo: 走走." }, { kind: "abc", read: true, lines: [["b", "哪个是你的房间？"], ["a", "左边的是我的，___的是我姐姐的。"]], opts: ["右边", "学校", "商店"], a: "A", vi: "Phòng nào là của bạn? Phòng bên trái của tớ, phòng bên phải của chị tớ.", why: "左边 rồi đến 右边." }, { kind: "abc", read: true, lines: [["b", "喂，白老师，我到学校了，你在哪儿？"], ["a", "我在你的___边。"]], opts: ["里", "外", "后"], a: "C", vi: "A lô, cô Bạch ơi, em tới trường rồi, cô ở đâu? Cô ở phía sau em.", why: "Đứng sau ai: 后边." }, { kind: "abc", read: true, lines: [["b", "前边有家新饭店，一起吃点儿吧？"], ["a", "我吃___，谢谢你。"]], opts: ["没", "过", "了"], a: "C", vi: "Phía trước có quán ăn mới, cùng ăn chút gì nhé? Tớ ăn rồi, cảm ơn bạn.", why: "吃了: ăn rồi, nên không ăn nữa." },
          ] },
        tricky: [["zu", "zuǒ", "Đọc “chủa”, đầu lưỡi chạm răng, giọng xuống rồi lên.", "左"], ["you", "yòu", "Đọc “dâu”, giọng xuống mạnh.", "右"], ["q", "qián", "Đọc gần như “chén” nhưng bật hơi, giọng đi lên.", "前"], ["h", "hòu", "Đọc “khâu” nhẹ hơi, giọng xuống mạnh.", "后"]],
      },
    ],
    walk: { intro: "Đi qua sáu phòng học. Nói đúng câu thì phòng ấy được tô màu.", got: "Tô màu một phòng!", all: "Bản đồ tô kín màu rồi!", some: "Bạn đã tô {n} phòng. Đi thêm một vòng cho kín bản đồ nhé.",
      stops: [
        { time: "1", vi: "Hỏi bạn đã tới Bắc Kinh chưa.", a: "你去过北京吗？", o: ["你去北京过吗？", "你想去北京吗？"] }, { time: "2", vi: "Tớ vẫn chưa tới.", a: "我还没去过。", o: ["我去过了。", "我不想去。"] }, { time: "3", vi: "Rủ bạn đi thôi.", a: "我们走吧！", o: ["我们坐吧！", "你走吧！"] },
        { time: "4", vi: "Phía trước toàn là lớp học mới.", a: "前边都是新教室。", o: ["后边都是新教室。", "前边没有教室。"] }, { time: "5", vi: "Hỏi lớp mình ở đâu.", a: "我们的教室在哪儿？", o: ["我们的教室大吗？", "你们去哪儿？"] }, { time: "6", vi: "Lớp mình ở phía sau khối hai.", a: "在二年级的后边。", o: ["在后边二年级。", "在二年级的前边。"] },
      ] },
    cando: [["Hỏi đã tới chưa", "你去过北京吗？"], ["Nói chưa từng", "我还没去过。"], ["Rủ đi", "我们走吧！"], ["Chỉ chỗ", "前边都是新教室。"], ["Nói ở phía nào", "在二年级的后边。"]],
    questions: [
      mc("1", "她去过新教室吗？", "还没去过", ["去过", "去过两次"], "Mary nói 我还没去过."), mc("1", "新教室怎么样？", "很大很漂亮", ["很小", "不好看"]), or("1", "Xếp câu: Tớ từng tới Bắc Kinh.", ["我", "去过", "北京。"]), li("1", "教室", "教室", ["教师节", "老师"]), tn("1", "走", "zǒu", ["zōu", "zòu"]),
      mc("2", "他们的教室在哪儿？", "二年级的后边", ["一年级的左边", "二年级的前边"]), mc("2", "左边是几年级的教室？", "一年级", ["二年级", "三年级"]), or("2", "Xếp câu: Bên phải là lớp học của khối hai.", ["右边", "是", "二年级的", "教室。"]), li("2", "左边", "左边", ["右边", "后边"]), tn("2", "前", "qián", ["qiān", "qiàn"]),
      mc("3", "太阳在左边，影子在哪儿？", "右边", ["左边", "前边"]), mc("3", "太阳在前边，影子在后边，是什么时候？", "中午", ["上午", "下午"]), tf("3", "Bóng nằm ở phía ngược với mặt trời.", "Đúng"), li("3", "影子", "影子", ["杯子", "鼻子"]), tn("3", "后", "hòu", ["hōu", "hóu"]),
      mc("4", "两个小朋友比什么？", "谁穿衣服快", ["谁跑得快", "谁画得好"]), mc("4", "谁得了第一？", "大卫", ["大卫的朋友", "老师"]), tf("4", "Hình vẽ của David ở trên áo.", "Sai", "画儿在鞋下边。"), li("4", "下边", "下边", ["左边", "旁边"]), or("4", "Xếp câu: Cái nào là bên trái?", ["哪个", "是", "左边？"]),
      mc("5", "Muốn rủ bạn ra ngoài đi dạo, bạn nói gì?", "我们出去走走吧。", ["我吃多了。", "我到学校了。"]), li("5", "最前边", "最前边", ["最后边", "前边"]), or("5", "Xếp câu: Phía trước có một quán ăn mới.", ["前边", "有家", "新饭店。"]), tf("5", "“我吃过中国菜” là tớ từng ăn món Trung Quốc.", "Đúng"),
    ],
    extraSay: ["在前边。", "在后边。", "在左边。", "在右边。", "找到了！", "上午", "中午", "下午", "太阳在左边，影子在右边，是上午。", "太阳在前边，影子在后边，是中午。", "太阳在右边，影子在左边，是下午。"],
  };
})();
