/* YCT 3 (YCT标准教程 3), Lesson 10: 谁跑得快？ All content of the review page and the presentation. Source: book pages 48–52,
   test listening scripts (p. 69) and test answers (p. 70) at the back of the book. For children of about 6 to 10. The unit's own games: play.js.
   From the book: the words, both parts of the reading, Let's match, the Guesswork game, the chant 两只老虎, the mini story, the test and its answers.
   Written for this page: the Vietnamese, the answers to Let's match and to the reading questions, match item 4, the practice questions, the race and the guessing cards. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct3-lesson10-race", course: "YCT 3", lesson: "Bài 10", kit: "yct", digits: true,
      title: "谁跑得快？", titlePy: "shéi pǎo de kuài", titleVi: "Ai chạy nhanh?", hero: "谁跑得快？", heroPy: "shéi pǎo de kuài",
      line: "Hôm nay rừng xanh có hội thao! Bốn chú hổ sắp chạy đua. Bạn đoán chú nào về nhất?",
      about: "Hỏi ai làm gì nhanh với 谁跑得快？, nói con nào về nhất với 胖的第一, nối hai ý ngược nhau bằng 但是, dùng 这些 và 那些. Trang làm theo ngày hội thao trong rừng: đoán chú hổ về nhất rồi xem bốn chú chạy đua, nối nửa câu, đoán từ qua động tác, bài vè 两只老虎 và truyện 谁跑得最快？.",
      theme: "#0f766e", navLabel: "Các làn đường chạy", startLabel: "Vào đường đua", home: "../../index.html",
    },
    design: { concept: "a forest sports day on a red running track with a green field", navigation: "the lanes of a running track: every part is one lane with its number", signature: "guess which tiger wins, then watch the four tigers race", fonts: ["Grandstander", "LXGW WenKai GB", "Andika"], palette: ["#0f766e", "#0a3d38", "#e7f6f1", "#ffc83d", "#e2553a"] },
    hero: { image: img("hero"), focus: "50% 30%" },
    lexicon: {
      /* earlier lessons */ "不客气": "bú kè qi", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "我": "wǒ", "吃": "chī", "大": "dà", "学": "xué", "老": "lǎo", "师": "shī", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "妈妈": "mā ma", "的": "de", "这": "zhè", "吗": "ma", "太": "tài", "想": "xiǎng", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "两": "liǎng", "三": "sān", "六": "liù", "去": "qù", "怎么": "zěn me", "好的": "hǎo de", "机": "jī", "看": "kàn", "点": "diǎn", "吧": "ba", "在": "zài", "电": "diàn", "学校": "xué xiào", "不能": "bù néng", "那": "nà", "售货员": "shòu huò yuán", "块": "kuài", "少": "shǎo", "怎么样": "zěn me yàng", "女": "nǚ", "男": "nán", "水": "shuǐ", "中": "zhōng", "我们": "wǒ men", "爸爸": "bà ba", "呢": "ne", "做": "zuò", "医生": "yī shēng", "读": "dú", "唱": "chàng", "电视": "diàn shì", "看电视": "kàn diàn shì", "弟弟": "dì di", "对": "duì", "说": "shuō", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "觉": "jiào", "床": "chuáng", "知": "zhī", "高": "gāo", "了": "le", "冷": "lěng", "来": "lái", "喝": "hē", "四": "sì", "月": "yuè", "服务员": "fú wù yuán", "中午": "zhōng wǔ", "都": "dōu", "她们": "tā men", "晚": "wǎn", "太晚了": "tài wǎn le", "很多": "hěn duō", "同学们": "tóng xué men", "九": "jiǔ", "出去": "chū qù", "晚上": "wǎn shang", "对不起": "duì bu qǐ", "谁": "shéi", "哥哥": "gē ge", "妹妹": "mèi mei", "说一说": "shuō yi shuō", "只": "zhī", "猫": "māo", "小猫": "xiǎo māo", "第": "dì", "小狗": "xiǎo gǒu", "是谁": "shì shéi", "教": "jiào", "但": "dàn", "走": "zǒu", "起": "qǐ", "样": "yàng", "泳": "yǒng", "比": "bǐ", "鱼": "yú", "跑": "pǎo", "运动": "yùn dòng", "动": "dòng", "游得": "yóu de", "跑得": "pǎo de", "很慢": "hěn màn", "很快": "hěn kuài", "儿": "ér", "出": "chū", "画": "huà", "画画": "huà huà", "多了": "duō le", "得多": "de duō", "下得": "xià de", "跳": "tiào", "舞": "wǔ", "跳舞": "tiào wǔ", "吃得": "chī de", "客气": "kè qi", "太多": "tài duō", "个子高": "gè zi gāo", "子": "zi", "什": "shén", "么": "me", "我的": "wǒ de", "校": "xiào", "姐": "jiě", "练": "liàn", "准": "zhǔn", "星": "xīng", "昨": "zuó", "为": "wèi", "蛋": "dàn", "糕": "gāo", "然": "rán", "视": "shì", "吃了": "chī le", "朵": "duo", "耳": "ěr", "不吃": "bù chī", "熊": "xióng", "喝水": "hē shuǐ", "饱": "bǎo", "当": "dāng", "得很快": "de hěn kuài", "很少": "hěn shǎo", "饿": "è", "程": "chéng", "饿了": "è le", "道": "dào", "虎": "hǔ", "九点": "jiǔ diǎn", "练一练": "liàn yi liàn", "猴": "hóu", "标准": "biāo zhǔn", "连": "lián", "猜": "cāi", "怎么了": "zěn me le", "很大": "hěn dà", "晚了": "wǎn le", "看什么": "kàn shén me", "走走": "zǒu zou", "太晚": "tài wǎn", "画画儿": "huà huà r", "唱一唱": "chàng yi chàng", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "弟": "dì", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "连一连": "lián yi lián", "怎": "zěn", "骆驼": "luò tuo", "很小": "hěn xiǎo", "不吃了": "bù chī le", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "不起床": "bù qǐ chuáng", "做什么": "zuò shén me",
      "老虎": "lǎo hǔ", "小老虎": "xiǎo lǎo hǔ", "些": "xiē", "这些": "zhè xiē", "那些": "nà xiē", "一些": "yì xiē", "得": "de", "快": "kuài", "慢": "màn", "知道": "zhī dào", "不知道": "bù zhī dào",
      "第一": "dì yī", "第二": "dì èr", "第三": "dì sān", "第四": "dì sì", "胖": "pàng", "瘦": "shòu", "最": "zuì", "但是": "dàn shì", "觉得": "jué de", "能": "néng", "真的": "zhēn de",
      "猴子": "hóu zi", "熊猫": "xióng māo", "胖老虎": "pàng lǎo hǔ", "瘦老虎": "shòu lǎo hǔ", "那只": "nà zhī", "这只": "zhè zhī", "一只": "yì zhī", "两只": "liǎng zhī", "天": "tiān", "下雪": "xià xuě", "下": "xià", "雪": "xuě", "不大": "bú dà",
      "两只老虎": "liǎng zhī lǎo hǔ", "耳朵": "ěr duo", "尾巴": "wěi ba", "奇怪": "qí guài", "真": "zhēn", "没有": "méi yǒu", "当然": "dāng rán", "为什么": "wèi shén me", "运动鞋": "yùn dòng xié", "鞋": "xié", "飞机": "fēi jī", "飞": "fēi", "上": "shàng", "穿": "chuān", "三个": "sān gè",
      "还": "hái", "块儿": "kuài r", "昨晚": "zuó wǎn", "游泳": "yóu yǒng", "游": "yóu", "个子": "gè zi", "蛋糕": "dàn gāo", "起床": "qǐ chuáng", "猜一猜": "cāi yi cāi", "对了": "duì le",
    },
    cast: { ...{
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      teacher: { zh: "老师", vi: "Cô giáo", image: "../_cast/assets/img/face-yct-teacher.webp", voice: "zh-CN-XiaoxiaoNeural" },
    },
      houzi: { zh: "猴子", vi: "Khỉ con", image: img("p-monkey"), voice: "zh-CN-YunxiaNeural" }, panda: { zh: "熊猫", vi: "Gấu trúc", image: img("p-panda"), voice: "zh-CN-XiaoyiNeural" },
      pang: { zh: "胖老虎", vi: "Hổ béo", voice: "zh-CN-YunjianNeural" }, shou: { zh: "瘦老虎", vi: "Hổ gầy", voice: "zh-CN-YunxiNeural" }, mid: { zh: "老虎", vi: "Hổ vừa vừa", voice: "zh-CN-YunxiaNeural" } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "这些老虎谁跑得快", tone: "zhè xiē lǎo hǔ shéi pǎo de kuài", title: "Con hổ nào chạy nhanh?", say: "这些老虎谁跑得快？", place: "Bốn chú hổ đứng ở vạch xuất phát. Khỉ con trên cây hỏi gấu trúc.", image: img("scene-1"), book: "Sách trang 48 và 49",
        dialogue: [["houzi", "这些老虎谁跑得快？", "Mấy con hổ này, con nào chạy nhanh?"], ["panda", "不知道。你觉得谁能跑第一？", "Tớ không biết. Cậu đoán con nào về nhất?"], ["houzi", "瘦的那只。", "Con gầy kia."]],
        words: [
          w("老虎", "lǎohǔ", "danh từ", "con hổ", "tiger", "lão hổ", "w-laohu", [["两只老虎", "hai con hổ"], ["老虎跑得很快。", "Hổ chạy rất nhanh."]], "Hai tiếng đều thanh 3 nên tiếng đầu đọc lên giọng: láo hǔ."),
          w("些", "xiē", "lượng từ", "những, một vài", "some", "ta", "w-xie", [["这些老虎", "những con hổ này"], ["那些熊猫", "những con gấu trúc kia"]], "这些: những … này. 那些: những … kia."),
          w("快", "kuài", "tính từ", "nhanh", "fast", "khoái", "w-kuai", [["跑得快", "chạy nhanh"], ["谁跑得快？", "Ai chạy nhanh?"]], "Ngược nghĩa với 慢 (chậm)."),
          w("知道", "zhīdào", "động từ", "biết", "know", "tri đạo", "w-zhidao", [["你知道吗？", "Bạn biết không?"], ["不知道。", "Không biết."]]),
        ],
        grammar: [
          { title: "谁 + chạy + 得 + nhanh? Ai chạy nhanh?", formula: ["谁", "跑", "得", "快？"], image: img("scene-1"), vi: "Muốn nói làm một việc nhanh hay chậm, đặt 得 sau việc đó rồi mới nói nhanh, chậm.",
            arrows: [{ from: "谁跑快？", to: "谁跑得快？", why: "Có 得 nối việc làm với nhanh, chậm.", fix: true }, { from: "谁跑得快？", to: "谁吃得多？", why: "Đổi việc: chạy thành ăn, nhanh thành nhiều." }, { from: "这些老虎谁跑得快？", to: "你觉得谁能跑第一？", why: "Hỏi bạn đoán ai về nhất." }],
            ex: [["老虎跑得很快。", "Hổ chạy rất nhanh."], ["不知道。", "Không biết."]], build: [["这些老虎", "mấy con hổ này"], ["谁", "con nào"], ["跑得", "chạy"], ["快？", "nhanh"]], buildVi: "Mấy con hổ này, con nào chạy nhanh?" },
        ],
        strokes: ["快", "虎"],
      },
      {
        id: "2", time: "读一读 2", zh: "胖的第一", tone: "pàng de dì yī", title: "Con béo về nhất!", say: "瘦的第三，胖的第一。", place: "Cuộc đua kết thúc. Chú hổ nào cán đích đầu tiên?", image: img("scene-2"), book: "Sách trang 48 và 49",
        dialogue: [["panda", "那只瘦老虎是第一吗？", "Con hổ gầy kia về nhất à?"], ["houzi", "瘦的第三，胖的第一。", "Con gầy về thứ ba, con béo về nhất."], ["panda", "真的吗？", "Thật không?"], ["houzi", "那只老虎最胖，但是跑得最快。", "Con hổ kia béo nhất, nhưng chạy nhanh nhất."]],
        words: [
          w("第一", "dì yī", "số thứ tự", "thứ nhất, về nhất", "the first", "đệ nhất", "w-diyi", [["胖的第一。", "Con béo về nhất."], ["第一、第二、第三", "thứ nhất, thứ hai, thứ ba"]], "Đặt 第 trước số là thành số thứ tự."),
          w("胖", "pàng", "tính từ", "béo, mập", "fat", "bàn", "w-pang", [["那只老虎最胖。", "Con hổ kia béo nhất."]]),
          w("瘦", "shòu", "tính từ", "gầy", "thin", "sấu", "w-shou", [["瘦的那只", "con gầy kia"], ["我瘦了一些。", "Tớ gầy đi một chút."]], "Ngược nghĩa với 胖."),
          w("得", "de", "trợ từ", "(nối việc làm với nhanh, chậm, nhiều…)", "a structural particle", "đắc", "w-de", [["吃得多", "ăn nhiều"], ["跑得最快", "chạy nhanh nhất"]], "Đọc nhẹ và ngắn: de."),
        ],
        grammar: [
          { title: "胖的 = con béo", formula: ["胖的", "第一"], image: img("w-pang"), vi: "Ai cũng biết đang nói về hổ thì không cần nhắc lại 老虎. Chỉ nói 胖的 (con béo), 瘦的 (con gầy).",
            arrows: [{ from: "胖老虎第一。", to: "胖的第一。", why: "Bỏ 老虎, giữ 的: con béo về nhất." }, { from: "胖第一。", to: "胖的第一。", why: "Phải có 的 mới thành “con béo”.", fix: true }, { from: "瘦的那只。", to: "瘦的第三。", why: "Con gầy về thứ ba." }],
            ex: [["瘦的第三，胖的第一。", "Con gầy về thứ ba, con béo về nhất."]], build: [["瘦的", "con gầy"], ["第三，", "thứ ba"], ["胖的", "con béo"], ["第一。", "thứ nhất"]], buildVi: "Con gầy về thứ ba, con béo về nhất." },
          { title: "最 + béo, 但是 + chạy nhanh nhất", formula: ["最胖，", "但是", "跑得最快"], image: img("scene-2"), vi: "最 là “nhất”. Hai ý ngược nhau thì nối bằng 但是 (nhưng): béo nhất mà lại nhanh nhất!",
            arrows: [{ from: "那只老虎很胖。", to: "那只老虎最胖。", why: "很: rất. 最: nhất." }, { from: "跑得很快", to: "跑得最快", why: "Chạy nhanh nhất." }, { from: "那只老虎最胖，跑得最快。", to: "那只老虎最胖，但是跑得最快。", why: "Béo mà nhanh, hai ý ngược nhau: thêm 但是." }],
            ex: [["那只老虎最胖，但是跑得最快。", "Con hổ kia béo nhất, nhưng chạy nhanh nhất."]], build: [["那只老虎", "con hổ kia"], ["最胖，", "béo nhất"], ["但是", "nhưng"], ["跑得最快。", "chạy nhanh nhất"]], buildVi: "Con hổ kia béo nhất, nhưng chạy nhanh nhất." },
        ],
        maker: { zh: "说一说", vi: "Ai làm gì nhanh, chậm?", note: "Chọn ai, làm gì và thế nào. Đọc to câu của mình.",
          rows: [{ vi: "Ai?", opts: [["老虎", "老虎", "con hổ", img("w-laohu")], ["熊猫", "熊猫", "gấu trúc", img("p-panda")], ["猴子", "猴子", "khỉ con", img("p-monkey")], ["哥哥", "哥哥", "anh trai", img("p-gege")]] },
            { vi: "Làm gì?", opts: [["跑", "跑", "chạy"], ["吃", "吃", "ăn"]] }, { vi: "Thế nào?", opts: [["很快", "很快", "rất nhanh"], ["很慢", "很慢", "rất chậm"], ["最快", "最快", "nhanh nhất"]] }],
          out: ([a, b, c]) => [`${a}${b}得${c}。`, `${{ 老虎: "Con hổ", 熊猫: "Gấu trúc", 猴子: "Khỉ con", 哥哥: "Anh trai" }[a]} ${{ 跑: "chạy", 吃: "ăn" }[b]} ${{ 很快: "rất nhanh", 很慢: "rất chậm", 最快: "nhanh nhất" }[c]}.`] },
        strokes: ["第", "胖"],
      },
      {
        id: "3", time: "连一连", zh: "但是", tone: "dàn shì", title: "Nối câu và đoán từ", say: "这些老虎很胖，但是跑得最快。", place: "Nghỉ giữa giờ ở sân vận động: nối nửa câu và chơi đoán từ.", image: img("scene-3"), book: "Sách trang 48 và 50", words: [], strokes: ["些"],
        grammar: [{ title: "这些 / 那些: những … này / những … kia", formula: ["这些", "老虎"], image: img("w-xie"), vi: "Một con: 这只, 那只. Nhiều con: 这些, 那些.",
          arrows: [{ from: "这只老虎", to: "这些老虎", why: "Một con thành nhiều con: 只 đổi thành 些." }, { from: "那只熊猫", to: "那些熊猫", why: "Những con gấu trúc kia." }, { from: "这些天", to: "这些天都在下雪。", why: "这些天: mấy ngày nay." }],
          ex: [["那些熊猫很瘦。", "Những con gấu trúc kia rất gầy."]] }],
        match: { note: "Đọc nửa câu bên trái, chọn nửa câu bên phải cho hợp. Câu 4 là câu thêm của trang này.", bank: [["A", null, "但是吃得很多。", "nhưng ăn rất nhiều."], ["B", null, "但是跑得最快。", "nhưng chạy nhanh nhất."], ["C", null, "但是下得不大。", "nhưng rơi không to."], ["D", null, "但是跑得很快。", "nhưng chạy rất nhanh."]],
          items: [{ kind: "pick", lines: [["", "这些老虎很胖，"]], a: "B", vi: "Những con hổ này rất béo, nhưng chạy nhanh nhất.", why: "Béo mà lại nhanh nhất, như trong bài đọc." }, { kind: "pick", lines: [["", "这些天都在下雪，"]], a: "C", vi: "Mấy ngày nay đều có tuyết, nhưng tuyết rơi không to.", why: "Tuyết thì “rơi”: 下得不大." }, { kind: "pick", lines: [["", "那些熊猫很瘦，"]], a: "A", vi: "Những con gấu trúc kia rất gầy, nhưng ăn rất nhiều.", why: "Gầy mà ăn nhiều." }, { kind: "pick", lines: [["", "这只小猫很小，"]], a: "D", vi: "Con mèo con này rất nhỏ, nhưng chạy rất nhanh.", why: "Nhỏ mà chạy nhanh." }] },
        game: { zh: "猜一猜", vi: "Đoán từ qua động tác", image: img("game-guess"), how: ["Chia lớp thành 2 hoặc 3 đội.", "Mỗi đội cử một bạn lên xem thẻ, rồi diễn tả từ trên thẻ bằng động tác, không được nói.", "Các bạn trong đội đoán. Đội đoán đúng nhiều từ nhất thắng."], say: [["老虎！", "Con hổ!"], ["跑得快！", "Chạy nhanh!"], ["对了！", "Đúng rồi!"], ["不知道。", "Không biết."]] },
      },
      {
        id: "4", time: "唱一唱", zh: "两只老虎", tone: "liǎng zhī lǎo hǔ", title: "Bài vè và truyện ba chú hổ", say: "两只老虎，跑得快。", place: "Hai chú hổ chạy vèo qua sân. Ơ, sao lạ thế nhỉ?", image: img("scene-4"), book: "Sách trang 50 và 51", grammar: [], strokes: ["跑"],
        words: [
          w("奇怪", "qíguài", "tính từ", "lạ, kỳ lạ", "strange", "kỳ quái", "w-qiguai", [["真奇怪！", "Lạ thật!"]]),
          w("运动鞋", "yùndòngxié", "danh từ", "giày thể thao", "sneakers", "vận động hài", "w-xiezi", [["我穿了运动鞋。", "Tớ đi giày thể thao rồi."]]),
          w("当然", "dāngrán", "phó từ", "tất nhiên, đương nhiên", "of course", "đương nhiên", "w-dangran", [["当然是我。", "Tất nhiên là tớ."]]),
        ],
        song: { zh: "两只老虎", vi: "Bài vè hai con hổ", image: img("song-tigers"), act: "Vừa đọc vừa làm: chạy tại chỗ, che hai tai, giấu cái đuôi.", note: "Đọc theo nhịp, vỗ tay theo từng tiếng. Dòng 3 che tai, dòng 4 giấu đuôi.",
          lines: [["两只老虎，两只老虎，", "Hai con hổ, hai con hổ,"], ["跑得快，跑得快，", "chạy nhanh, chạy nhanh,"], ["一只没有耳朵，", "một con không có tai,", "Che tai"], ["一只没有尾巴，", "một con không có đuôi,", "Giấu đuôi"], ["真奇怪，真奇怪。", "lạ thật, lạ thật."]] },
        story: { zh: "谁跑得最快？", vi: "Ai chạy nhanh nhất?", note: "Ba chú hổ sắp chạy đua. Đọc truyện rồi đóng vai ba chú hổ.", ask: "Theo bạn, cuộc đua sẽ thế nào? 你觉得谁能跑第一？",
          pics: [
            { image: img("story-1"), vi: "Ba chú hổ ở vạch xuất phát", lines: [["pang", "我们三个谁跑得最快？", "Ba đứa mình, ai chạy nhanh nhất?"], ["shou", "当然是我。", "Tất nhiên là tớ."]] },
            { image: img("story-2"), vi: "Hổ gầy khoe đôi giày", lines: [["pang", "为什么？", "Tại sao?"], ["shou", "我穿了运动鞋。", "Tớ đi giày thể thao rồi."]] },
            { image: img("story-3"), vi: "Hổ vừa vừa cũng có giày", lines: [["mid", "我也穿了运动鞋。", "Tớ cũng đi giày thể thao rồi."], ["shou", "我的鞋上有“飞机”。", "Giày của tớ có hình “máy bay”."]] },
            { image: img("story-4"), vi: "Hổ gầy chỉ vào chiếc máy bay trên giày", lines: [["shou", "飞机飞得最快，当然我是第一。", "Máy bay bay nhanh nhất, tất nhiên tớ về nhất."]] },
          ] },
      },
      {
        id: "5", time: "练一练", zh: "你能跑慢一些吗", tone: "nǐ néng pǎo màn yì xiē ma", title: "Làm bài trong sách", say: "你能跑慢一些吗？", place: "Ngồi xuống bên đường chạy và làm bài kiểm tra trong sách.", image: img("scene-5"), book: "Sách trang 52", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi chọn A, B hay C. Câu 5 đến 8: đọc rồi chọn hình A, B, C hay D.", bank: [["A", img("test-a"), null, "Hai chị em đứng trên cân"], ["B", img("test-b"), null, "Một người đang bơi"], ["C", img("test-c"), null, "Chị gái cao, em trai thấp"], ["D", img("test-d"), null, "Một chú hổ con"]],
          items: [
            { kind: "abc", lines: [["b", "你能跑慢一些吗？"], ["a", "好的，对不起。"], ["teacher", "女的怎么样？"]], opts: ["跑得慢", "跑得快", "不知道"], a: "B", vi: "Bạn chạy chậm một chút được không? Ừ, xin lỗi. Bạn nữ thế nào?", why: "Bạn nam xin chạy chậm lại, vậy bạn nữ đang chạy nhanh." },
            { kind: "abc", lines: [["b", "我中午吃得太多，晚上不吃了。"], ["a", "那我们出去走走？"], ["teacher", "男的怎么了？"]], opts: ["饿了", "吃多了", "觉得冷"], a: "B", vi: "Trưa tớ ăn nhiều quá, tối không ăn nữa. Vậy mình ra ngoài đi dạo nhé? Bạn nam bị sao?", why: "Bạn nam nói: 我中午吃得太多。" },
            { kind: "abc", lines: [["b", "九点了，你怎么还不起床？"], ["a", "我昨晚看电视看得太晚了。"], ["teacher", "女的昨晚做什么了？"]], opts: ["跳舞", "看电视", "画画儿"], a: "B", vi: "Chín giờ rồi, sao bạn còn chưa dậy? Tối qua tớ xem ti vi muộn quá. Tối qua bạn nữ làm gì?", why: "Bạn nữ nói: 我昨晚看电视看得太晚了。" },
            { kind: "abc", lines: [["b", "来，吃块儿蛋糕吧。"], ["a", "不，我太胖了，我不能再吃蛋糕了。"], ["teacher", "女的怎么不吃蛋糕？"]], opts: ["想喝水", "吃饱了", "太胖了"], a: "C", vi: "Nào, ăn miếng bánh đi. Không, tớ béo quá, tớ không ăn bánh nữa đâu. Sao bạn nữ không ăn bánh?", why: "Bạn nữ nói: 我太胖了。" },
            { kind: "pick", lines: [["a", "你哥哥游泳游得怎么样？"], ["b", "在我们学校是第一。"]], a: "B", vi: "Anh bạn bơi thế nào? Đứng thứ nhất trường tớ.", why: "Hình B là người đang bơi." },
            { kind: "pick", lines: [["a", "姐姐比弟弟个子高。"], ["b", "但是弟弟比姐姐跑得快。"]], a: "C", vi: "Chị cao hơn em trai. Nhưng em trai chạy nhanh hơn chị.", why: "Hình C có chị cao và em trai thấp." },
            { kind: "pick", lines: [["a", "姐姐，你胖了吗？"], ["b", "没有，我瘦了一些。"]], a: "A", vi: "Chị ơi, chị béo lên à? Không, chị gầy đi một chút.", why: "Hình A là hai chị em đứng trên cân." },
            { kind: "pick", lines: [["a", "那只小老虎在看什么呢？"], ["b", "我也不知道。"]], a: "D", vi: "Chú hổ con kia đang nhìn gì thế? Tớ cũng không biết.", why: "Hình D là chú hổ con." },
          ] },
        tricky: [["k", "kuài", "Bật hơi mạnh như “khoai”, giọng rơi xuống.", "快"], ["p", "pàng", "Bật hơi mạnh như “pang” có luồng hơi, giọng rơi.", "胖"], ["sh", "shòu", "Uốn lưỡi, đọc gần như “sâu”, giọng rơi.", "瘦"], ["h", "hǔ", "Hơi ra từ cổ họng, khàn hơn chữ h tiếng Việt, giọng xuống rồi lên.", "虎"]],
      },
    ],
    walk: { intro: "Sáu vòng chạy trên đường đua. Nói đúng câu thì nhận một huy chương.", got: "Được một huy chương!", all: "Đủ sáu huy chương! Bạn về nhất rồi!", some: "Được {n} huy chương rồi. Chạy thêm một vòng để đủ sáu nhé.",
      stops: [
        { time: "1", vi: "Hỏi xem trong mấy con hổ này, con nào chạy nhanh.", a: "这些老虎谁跑得快？", o: ["这些老虎是谁？", "这些老虎跑快吗？"] }, { time: "2", vi: "Bạn hỏi mà mình không biết.", a: "不知道。", o: ["知道。", "不客气。"] }, { time: "3", vi: "Hỏi bạn đoán ai sẽ về nhất.", a: "你觉得谁能跑第一？", o: ["你觉得谁是老虎？", "你能跑吗？"] },
        { time: "4", vi: "Con gầy về thứ ba, con béo về nhất.", a: "瘦的第三，胖的第一。", o: ["瘦第三，胖第一。", "瘦的第一，胖的第三。"] }, { time: "5", vi: "Béo nhất mà lại chạy nhanh nhất!", a: "那只老虎最胖，但是跑得最快。", o: ["那只老虎最瘦，但是跑得最快。", "那只老虎最胖，跑得最慢。"] }, { time: "6", vi: "Nghe một chuyện lạ, mình hỏi lại cho chắc.", a: "真的吗？", o: ["对不起。", "当然。"] },
      ] },
    cando: [["Hỏi ai chạy nhanh", "谁跑得快？"], ["Nói mình không biết", "不知道。"], ["Nói con nào về nhất", "胖的第一。"], ["Nối hai ý ngược nhau với 但是", "那只老虎最胖，但是跑得最快。"], ["Kể ai làm gì nhanh, chậm", "老虎跑得很快。"]],
    questions: [
      mc("1", "Khỉ con hỏi về con vật nào?", "老虎", ["熊猫", "猴子"], "Khỉ con hỏi: 这些老虎谁跑得快？"), li("1", "老虎", "老虎", ["老师", "知道"]), tn("1", "快", "kuài", ["kuāi", "kuǎi"]), or("1", "Xếp câu: Mấy con hổ này, con nào chạy nhanh?", ["这些", "老虎", "谁", "跑得", "快？"]), tf("1", "Gấu trúc biết con hổ nào chạy nhanh nhất.", "Sai", "Gấu trúc nói: 不知道。"),
      mc("2", "谁是第一？ Con hổ nào về nhất?", "胖的", ["瘦的", "小的"], "瘦的第三，胖的第一。"), tf("2", "那只瘦老虎跑得最快。 Con hổ gầy chạy nhanh nhất.", "Sai", "Con hổ gầy về thứ ba."), tn("2", "胖", "pàng", ["páng", "pǎng"]), or("2", "Xếp câu: Con hổ kia béo nhất, nhưng chạy nhanh nhất.", ["那只老虎", "最胖，", "但是", "跑得", "最快。"]), li("2", "第一", "第一", ["弟弟", "第三"]),
      mc("3", "这些老虎很胖，___", "但是跑得最快。", ["但是下得不大。", "但是吃得很少。"], "Béo mà lại chạy nhanh nhất."), mc("3", "“Những con gấu trúc kia” là gì?", "那些熊猫", ["这些熊猫", "那只熊猫"], "那些: những … kia."), li("3", "这些", "这些", ["那些", "一些"]), tn("3", "瘦", "shòu", ["shōu", "shǒu"]), tf("3", "这些天都在下雪 nghĩa là “mấy ngày nay đều có tuyết rơi”.", "Đúng"),
      mc("4", "Hai con hổ trong bài vè thế nào?", "跑得快", ["跑得慢", "吃得多"], "两只老虎，跑得快。"), tf("4", "Trong bài vè, cả hai con hổ đều không có tai.", "Sai", "一只没有耳朵，一只没有尾巴。"), mc("4", "Hổ gầy nói vì sao nó sẽ về nhất?", "鞋上有飞机", ["鞋很大", "吃得很多"], "我的鞋上有“飞机”。飞机飞得最快。"), li("4", "当然", "当然", ["奇怪", "知道"]), or("4", "Xếp câu: Máy bay bay nhanh nhất.", ["飞机", "飞得", "最快。"]),
      mc("5", "Câu nào nghĩa là “Tớ gầy đi một chút”?", "我瘦了一些。", ["我胖了一些。", "瘦的第一。"]), mc("5", "你哥哥游泳游得怎么样？", "在我们学校是第一。", ["我也不知道。", "我太胖了。"], "Hỏi bơi thế nào thì trả lời bơi giỏi hay không."), li("5", "跑得慢", "跑得慢", ["跑得快", "吃得多"]), tf("5", "Bài nghe câu 4: bạn nữ không ăn bánh vì bạn ấy no rồi.", "Sai", "Bạn nữ nói: 我太胖了。"),
    ],
    extraSay: ["你觉得谁能跑第一？", "胖的第一！", "瘦的第一！", "大的第一！", "小的第一！", "胖的跑得最慢。", "瘦的跑得最慢。", "大的跑得最慢。", "小的跑得最慢。", "跑得慢", "吃得多", "跑！"],
  };
})();
