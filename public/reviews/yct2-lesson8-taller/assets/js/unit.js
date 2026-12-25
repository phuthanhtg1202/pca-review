/* YCT 2 (YCT标准教程 2), Lesson 8: 马丁比我大三岁。 All content of the review page and the presentation. Source: book pages 38–42,
   test scripts and answers at the back of the book. For children of about 6 to 10. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct2-lesson8-taller", course: "YCT 2", lesson: "Bài 8", kit: "yct", digits: true,
      title: "马丁比我大三岁。", titlePy: "Mǎdīng bǐ wǒ dà sān suì", titleVi: "Martin lớn hơn tớ ba tuổi.", hero: "马丁比我大三岁。", heroPy: "mǎ dīng bǐ wǒ dà sān suì",
      line: "Cả nhà xếp hàng đo chiều cao. Ai cao nhất, ai lớn tuổi nhất?",
      about: "Nói hơn nhau bao nhiêu với 比我大三岁 và 高很多, thêm 也 (cũng), từ về người thân và bạn bè. Trang làm theo bức tường đo chiều cao: xếp cả nhà theo thứ tự, bánh sinh nhật bấm nến để so tuổi, bảng so với bạn cùng bàn và truyện lạc đà với dê.",
      theme: "#6a3fa0", navLabel: "Vạch đo chiều cao", startLabel: "Đo nào!", home: "../../index.html",
    },
    design: { concept: "the wall where a family marks how tall everybody is", navigation: "a staircase: every part is one step higher", signature: "put the family in order of height, and put candles on two cakes to compare ages", fonts: ["Pangolin", "LXGW WenKai GB", "Andika"], palette: ["#6a3fa0", "#33195a", "#f5effc", "#ffd23f", "#1f8a70"] },
    hero: { image: img("hero"), focus: "50% 35%" },
    lexicon: {
      /* earlier lessons */ "你们": "nǐ men", "大家": "dà jiā", "老师": "lǎo shī", "再见": "zài jiàn", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "马": "mǎ", "我": "wǒ", "大": "dà", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "同": "tóng", "再": "zài", "见": "jiàn", "不是": "bú shì", "是": "shì", "很": "hěn", "七": "qī", "一": "yī", "几": "jǐ", "妈妈": "mā ma", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "十": "shí", "有": "yǒu", "个": "gè", "二": "èr", "两": "liǎng", "书": "shū", "三": "sān", "五": "wǔ", "六": "liù", "八": "bā", "明": "míng", "看": "kàn", "点": "diǎn", "能": "néng", "这儿": "zhè r", "售货员": "shòu huò yuán", "块": "kuài", "这个": "zhè ge", "果": "guǒ", "他": "tā", "和": "hé", "爸爸": "bà ba", "岁": "suì", "做": "zuò", "上": "shàng", "医生": "yī shēng", "桌": "zhuō", "读": "dú", "友": "yǒu", "朋": "péng", "医": "yī", "说": "shuō", "小朋友": "xiǎo péng yǒu", "高": "gāo", "日": "rì", "来": "lái", "可": "kě", "四": "sì", "月": "yuè", "服务员": "fú wù yuán", "年": "nián", "小学": "xiǎo xué", "她们": "tā men", "同学们": "tóng xué men", "九": "jiǔ", "爱": "ài", "哪个": "nǎ ge", "点儿": "diǎn r", "黄": "Huáng", "谁": "shéi", "说一说": "shuō yi shuō", "事": "shì", "小猫": "xiǎo māo", "狗": "gǒu", "小狗": "xiǎo gǒu", "是谁": "shì shéi", "教": "jiào", "样": "yàng", "快": "kuài", "得": "de", "身": "shēn", "鱼": "yú", "儿": "ér", "红": "hóng", "乐": "lè", "楼": "lóu", "得多": "de duō", "包": "bāo", "子": "zi", "身高": "shēn gāo", "我的": "wǒ de", "姐": "jiě", "认": "rèn", "识": "shi", "练": "liàn", "故事": "gù shi", "讲": "jiǎng", "一样": "yí yàng", "准": "zhǔn", "星": "xīng", "苹": "píng", "体": "tǐ", "图": "tú", "山": "shān", "十一": "shí yī", "奶": "nǎi", "一点": "yì diǎn", "蓝": "lán", "鞋": "xié", "熊猫": "xióng māo", "可爱": "kě ài", "楼梯": "lóu tī", "羊": "yáng", "大小": "dà xiǎo", "谁的": "shéi de", "程": "chéng", "个人": "gè rén", "重": "zhòng", "生日快乐": "shēng rì kuài lè", "年龄": "nián líng", "练一练": "liàn yi liàn", "标准": "biāo zhǔn", "体重": "tǐ zhòng", "排": "pái", "不认识": "bú rèn shi", "妹": "mèi", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "七岁": "qī suì", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "弟": "dì", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "两个人": "liǎng gè rén",
      "马丁": "mǎ dīng", "苏珊": "sū shān", "弟弟": "dì di", "妹妹": "mèi mei", "哥哥": "gē ge", "姐姐": "jiě jie", "朋友": "péng you", "好朋友": "hǎo péng you", "同学": "tóng xué", "也是": "yě shì", "也": "yě", "学生": "xué sheng", "小学生": "xiǎo xué shēng", "比": "bǐ", "大黄": "dà huáng", "很多": "hěn duō", "高很多": "gāo hěn duō", "他们": "tā men", "我们": "wǒ men", "两岁": "liǎng suì", "三岁": "sān suì", "一岁": "yí suì", "几岁": "jǐ suì", "多大": "duō dà", "高得多": "gāo de duō", "矮": "ǎi", "比高矮": "bǐ gāo ǎi", "可是": "kě shì", "也能": "yě néng", "很多事": "hěn duō shì", "哈哈": "hā hā", "认识": "rèn shi", "一个": "yí gè", "两个": "liǎng gè", "三个": "sān gè", "四个": "sì gè", "个子": "gè zi", "奶奶": "nǎi nai", "爷爷": "yé ye", "书包": "shū bāo", "苹果": "píng guǒ", "多": "duō", "排一排": "pái yi pái", "谁大": "shéi dà", "同桌": "tóng zhuō", "我和同桌": "wǒ hé tóng zhuō", "比一比": "bǐ yi bǐ", "生日": "shēng rì", "快乐": "kuài lè", "一样大": "yí yàng dà", "山羊": "shān yáng", "骆驼": "luò tuo", "小": "xiǎo", "一点儿": "yì diǎnr", "不高": "bù gāo", "两块": "liǎng kuài", "三块": "sān kuài", "贵": "guì",
    },
    cast: { ...{
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
    }, tuo: { zh: "骆驼", vi: "Lạc đà", voice: "zh-CN-YunjianNeural" }, yang: { zh: "山羊", vi: "Dê", voice: "zh-CN-YunxiaNeural" } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "谁比我高", tone: "shéi bǐ wǒ gāo", title: "Nhà mình ai cao hơn ai?", say: "哥哥比姐姐高。", place: "Minh Minh kẻ vạch trên tường rồi gọi cả nhà vào đo. Chú chó Đại Hoàng cũng xếp hàng!", image: img("scene-1"), book: "Sách trang 38 và 39", letter: "Đọc bài Minh Minh viết. Chạm vào từng câu để nghe.",
        dialogue: [["mingming", "哥哥比姐姐高，姐姐比我高，", "Anh cao hơn chị, chị cao hơn tớ,"], ["mingming", "我比弟弟、妹妹高。", "tớ cao hơn em trai và em gái."], ["mingming", "我们比大黄高很多。", "Chúng tớ cao hơn Đại Hoàng nhiều."]],
        words: [
          w("弟弟", "dìdi", "danh từ", "em trai", "younger brother", "đệ đệ", "w-didi", [["我弟弟三岁。", "Em trai tớ ba tuổi."]], "Tiếng 弟 thứ hai đọc nhẹ."),
          w("妹妹", "mèimei", "danh từ", "em gái", "younger sister", "muội muội", "w-meimei", [["我妹妹很可爱。", "Em gái tớ rất đáng yêu."]], "Tiếng 妹 thứ hai đọc nhẹ."),
          w("哥哥", "gēge", "danh từ", "anh trai", "older brother", "ca ca", "w-gege", [["哥哥很高。", "Anh rất cao."]]),
          w("姐姐", "jiějie", "danh từ", "chị gái", "older sister", "thư thư", "w-jiejie", [["姐姐比我高。", "Chị cao hơn tớ."]]),
        ],
        grammar: [
          { title: "A 比 B 高很多: A cao hơn B nhiều", formula: ["我们", "比", "大黄", "高", "很多"], image: img("w-much"), vi: "Muốn nói hơn nhiều thì thêm 很多 sau tính từ, đúng như tiếng Việt “cao hơn nhiều”.",
            arrows: [{ from: "哥哥比我高。", to: "哥哥比我高很多。", why: "Thêm 很多: cao hơn nhiều." }, { from: "哥哥比我很高。", to: "哥哥比我高很多。", why: "Không để 很 trước 高. 很多 đứng cuối.", fix: true }],
            ex: [["我们比大黄高很多。", "Chúng tớ cao hơn Đại Hoàng nhiều."]], build: [["哥哥", "anh"], ["比我", "hơn tớ"], ["高", "cao"], ["很多。", "nhiều"]], buildVi: "Anh cao hơn tớ nhiều." },
        ],
        strokes: ["弟", "妹"],
      },
      {
        id: "2", time: "读一读 2", zh: "生日快乐", tone: "shēng rì kuài lè", title: "Tiệc sinh nhật 8 tuổi", say: "他们是我的好朋友。", place: "Bánh có số 8! Nguyệt Nguyệt giới thiệu hai người bạn thân.", image: img("scene-2"), book: "Sách trang 38 và 39", letter: "Đọc lời giới thiệu. Chạm vào từng câu để nghe.",
        dialogue: [["yueyue", "这是苏珊，这是马丁，他们是我的好朋友。", "Đây là Susan, đây là Martin, hai bạn là bạn thân của tớ."], ["yueyue", "苏珊和马丁是同学，也是小学生。", "Susan và Martin là bạn cùng lớp, cũng là học sinh tiểu học."], ["yueyue", "马丁比我大三岁，苏珊比我大两岁。", "Martin lớn hơn tớ ba tuổi, Susan lớn hơn tớ hai tuổi."]],
        words: [
          w("朋友", "péngyou", "danh từ", "bạn bè", "friend", "bằng hữu", "w-pengyou", [["好朋友", "bạn thân"]], "Tiếng 友 đọc nhẹ."),
          w("同学", "tóngxué", "danh từ", "bạn cùng lớp", "classmate", "đồng học", "w-tongxue", [["我的同学", "bạn cùng lớp của tớ"]]),
          w("学生", "xuésheng", "danh từ", "học sinh", "student", "học sinh", "w-xuesheng", [["小学生", "học sinh tiểu học"]], "Tiếng 生 đọc nhẹ. Trong 小学生 thì đọc rõ: shēng."),
          w("也", "yě", "phó từ", "cũng", "also", "dã", "w-ye", [["我也是学生。", "Tớ cũng là học sinh."]]),
        ],
        grammar: [
          { title: "也: cũng", formula: ["弟弟", "也", "是学生"], image: img("w-ye"), vi: "也 đứng trước động từ, giống chữ “cũng” của tiếng Việt.",
            arrows: [{ from: "我是学生。弟弟是学生。", to: "我是学生，弟弟也是学生。", why: "Hai người giống nhau thì dùng 也." }, { from: "也弟弟是学生。", to: "弟弟也是学生。", why: "也 đứng sau người, trước 是.", fix: true }],
            ex: [["他们也是小学生。", "Các bạn ấy cũng là học sinh tiểu học."]], build: [["他们", "các bạn ấy"], ["也", "cũng"], ["是", "là"], ["小学生。", "học sinh tiểu học"]], buildVi: "Các bạn ấy cũng là học sinh tiểu học." },
          { title: "A 比 B 大三岁: hơn mấy tuổi", formula: ["马丁", "比", "我", "大", "三岁"], image: img("w-older"), vi: "Hơn bao nhiêu thì nói số ở cuối câu, giống “lớn hơn tớ ba tuổi”.",
            arrows: [{ from: "马丁比我大。", to: "马丁比我大三岁。", why: "Thêm số tuổi ở cuối." }, { from: "马丁比我三岁大。", to: "马丁比我大三岁。", why: "大 trước, 三岁 sau.", fix: true }, { from: "马丁比我大三岁。", to: "我比马丁小三岁。", why: "Đổi chỗ hai người thì 大 thành 小." }],
            ex: [["苏珊比我大两岁。", "Susan lớn hơn tớ hai tuổi."]], build: [["马丁", "Martin"], ["比我", "hơn tớ"], ["大", "lớn"], ["三岁。", "ba tuổi"]], buildVi: "Martin lớn hơn tớ ba tuổi." },
        ],
        strokes: ["也", "朋"],
      },
      {
        id: "3", time: "说一说", zh: "比一比", tone: "bǐ yi bǐ", title: "So xem hơn bao nhiêu", say: "你比我大一岁。", place: "Hai người, hai quả táo, hai chiếc cặp. Nhìn kỹ rồi nói hơn nhau bao nhiêu.", image: img("scene-3"), book: "Sách trang 40", words: [], grammar: [], strokes: ["生", "学"],
        cards: { zh: "看图说一说", vi: "Bốn cặp để so sánh", note: "Một bạn hỏi, một bạn nhìn tranh trả lời. Nhớ nói cả con số.",
          items: [{ image: img("card-1"), q: "Bà 70 tuổi, ông 73 tuổi.", lines: [["a", "爷爷比奶奶大几岁？", "Ông hơn bà mấy tuổi?"], ["b", "爷爷比奶奶大三岁。", "Ông hơn bà ba tuổi."]] }, { image: img("card-2"), q: "Bạn gái có 5 quả táo, bạn trai có 3 quả.", lines: [["a", "谁的苹果多？", "Táo của ai nhiều hơn?"], ["b", "她的苹果比他的多两个。", "Bạn ấy có nhiều hơn hai quả."]] },
            { image: img("card-3"), q: "Hai bạn trai: một bạn 9 tuổi, một bạn 8 tuổi.", lines: [["a", "你们谁大？", "Hai bạn ai lớn hơn?"], ["b", "我比他大一岁。", "Tớ lớn hơn bạn ấy một tuổi."]] }, { image: img("card-4"), q: "Cặp đỏ 83 đồng, cặp xanh 80 đồng.", lines: [["a", "哪个书包贵？", "Cặp nào đắt hơn?"], ["b", "红书包比蓝书包贵三块。", "Cặp đỏ đắt hơn cặp xanh ba đồng."]] }] },
      },
      {
        id: "4", time: "讲故事", zh: "比高矮", tone: "bǐ gāo ǎi", title: "Lạc đà và dê", say: "我也能做很多事。", place: "Lạc đà cao nên hay cười dê thấp. Dê sẽ trả lời ra sao?", image: img("scene-4"), book: "Sách trang 41", grammar: [], strokes: ["高"],
        words: [w("高", "gāo", "tính từ", "cao", "tall", "cao", "w-gao", [["他很高。", "Bạn ấy rất cao."]]), w("矮", "ǎi", "tính từ", "thấp, lùn", "short", "oải", "w-ai", [["我比你矮。", "Tớ thấp hơn bạn."]])],
        story: { zh: "比高矮", vi: "So cao thấp", note: "Một bạn đứng lên ghế làm lạc đà, một bạn ngồi xổm làm dê.", ask: "Dê thấp nhưng làm được việc gì mà lạc đà không làm được? Kể thêm nhé.",
          pics: [{ image: img("story-1"), vi: "Lạc đà ăn lá trên cây cao", lines: [["tuo", "我比你高，哈哈。", "Ta cao hơn ngươi, ha ha."], ["yang", "……", "(Dê im lặng.)"]] }, { image: img("story-2"), vi: "Lạc đà cười to hơn", lines: [["tuo", "我比你高得多，哈哈。", "Ta cao hơn ngươi nhiều, ha ha."], ["yang", "……", "(Dê vẫn im lặng.)"]] }, { image: img("story-3"), vi: "Dê chui qua cửa nhỏ", lines: [["yang", "我比你矮。", "Tớ thấp hơn bạn."], ["tuo", "……", "(Đến lượt lạc đà im lặng.)"]] }, { image: img("story-4"), vi: "Dê ăn cỏ trong vườn", lines: [["yang", "我比你矮，可是我也能做很多事。", "Tớ thấp hơn bạn, nhưng tớ cũng làm được nhiều việc."]] }] },
      },
      {
        id: "5", time: "练一练", zh: "你们谁高", tone: "nǐ men shéi gāo", title: "Làm bài trong sách", say: "他比我高很多。", place: "Đo xong rồi, ngồi xuống làm bài kiểm tra trong sách.", image: img("scene-5"), book: "Sách trang 42", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi chọn hình. Câu 5 đến 8: đọc rồi chọn hình ở bảng thứ hai.", bank: [["A", img("test-a"), null, "bạn nhỏ ngủ trên sách"], ["B", img("test-b"), null, "chó to và chó nhỏ"], ["C", img("test-c"), null, "hai bạn gái thân nhau"], ["D", img("test-d"), null, "bốn bạn nhỏ"]], bank2: [["A", img("test-e"), null, "hai bạn gái nhìn nhau"], ["B", img("test-f"), null, "hai anh em và quả bóng"], ["C", img("test-g"), null, "hai cầu thủ cao thấp"], ["D", img("test-h"), null, "một cô bế em bé"]],
          items: [
            { kind: "pick", listen: true, lines: [["", "你弟弟几岁？"]], a: "A", vi: "Em trai bạn mấy tuổi?", why: "Hình A chỉ có một cậu bé." }, { kind: "pick", listen: true, lines: [["", "这儿有四个学生。"]], a: "D", vi: "Ở đây có bốn học sinh.", why: "Đếm xem: bốn bạn." }, { kind: "pick", listen: true, lines: [["", "我们两个人是好朋友。"]], a: "C", vi: "Hai chúng tớ là bạn thân.", why: "Hai bạn gái khoác vai nhau." }, { kind: "pick", listen: true, lines: [["", "我的个子比你高。"]], a: "B", vi: "Tớ cao hơn bạn.", why: "Một con to, một con nhỏ." },
            { kind: "pick", lines: [["a", "这个人是谁？"], ["b", "她是妈妈的一个好朋友。"]], a: "D", vi: "Người này là ai? Cô ấy là bạn thân của mẹ.", why: "Hình D là một cô người lớn." }, { kind: "pick", lines: [["a", "你认识她吗？"], ["b", "她是我同学。"]], a: "A", vi: "Bạn quen bạn ấy không? Bạn ấy là bạn cùng lớp của tớ.", why: "Hai bạn gái bằng tuổi." }, { kind: "pick", lines: [["a", "你弟弟多大？"], ["b", "7岁，他比我小两岁。"]], a: "B", vi: "Em trai bạn mấy tuổi? 7 tuổi, em kém tớ hai tuổi.", why: "Hai anh em chơi bóng." }, { kind: "pick", lines: [["a", "你们谁高？"], ["b", "他比我高很多。"]], a: "C", vi: "Hai bạn ai cao hơn? Bạn ấy cao hơn tớ nhiều.", why: "Hai cầu thủ, một cao một thấp." },
          ] },
        tricky: [["x", "xué", "Lưỡi chạm răng dưới, tròn môi, giọng đi lên.", "学"], ["t", "tóng", "Bật hơi mạnh như “th”, giọng đi lên.", "同"], ["p", "péng", "Bật hơi mạnh, giấy trước miệng phải bay.", "朋"], ["g", "gāo", "Đọc như “cao” của tiếng Việt, giọng cao và bằng.", "高"]],
      },
    ],
    walk: { intro: "Leo sáu bậc thang. Nói đúng câu thì bước lên một bậc.", got: "Lên một bậc!", all: "Bạn đã lên đến đỉnh rồi!", some: "Bạn lên được {n} bậc. Leo lại một lượt cho đủ sáu bậc nhé.",
      stops: [
        { time: "1", vi: "Nói chị cao hơn tớ.", a: "姐姐比我高。", o: ["我比姐姐高。", "姐姐比我矮。"] }, { time: "2", vi: "Anh cao hơn tớ nhiều lắm.", a: "哥哥比我高很多。", o: ["哥哥比我很高。", "我比哥哥高很多。"] }, { time: "3", vi: "Giới thiệu hai người bạn thân.", a: "他们是我的好朋友。", o: ["他们是我的老师。", "他们是我弟弟。"] },
        { time: "4", vi: "Em trai cũng là học sinh.", a: "弟弟也是学生。", o: ["也弟弟是学生。", "弟弟不是学生。"] }, { time: "5", vi: "Martin 11 tuổi, bạn 8 tuổi.", a: "马丁比我大三岁。", o: ["我比马丁大三岁。", "马丁比我三岁大。"] }, { time: "6", vi: "Dê trả lời lạc đà.", a: "我也能做很多事。", o: ["我比你高得多。", "我不认识你。"] },
      ] },
    cando: [["Nói ai cao hơn ai", "姐姐比我高。"], ["Nói hơn nhiều", "我们比大黄高很多。"], ["Nói hơn mấy tuổi", "马丁比我大三岁。"], ["Nói “cũng”", "我也是学生。"], ["Giới thiệu bạn bè", "这是我的好朋友。"]],
    questions: [
      mc("1", "Ai cao nhất nhà Minh Minh?", "哥哥", ["姐姐", "弟弟"], "哥哥比姐姐高，姐姐比我高。"), mc("1", "Đại Hoàng là ai?", "小狗", ["弟弟", "妹妹"]), or("1", "Xếp câu: Chị cao hơn tớ.", ["姐姐", "比", "我", "高。"]), li("1", "弟弟", "弟弟", ["哥哥", "妹妹"]), tn("1", "高", "gāo", ["gáo", "gào"]),
      mc("2", "苏珊和马丁是___。", "同学", ["老师", "医生"]), mc("2", "Martin lớn hơn Susan mấy tuổi?", "一岁", ["两岁", "三岁"], "Martin hơn 3 tuổi, Susan hơn 2 tuổi: 3 − 2 = 1."), or("2", "Xếp câu: Susan lớn hơn tớ hai tuổi.", ["苏珊", "比我", "大", "两岁。"]), li("2", "同学", "同学", ["学生", "朋友"]), tn("2", "也", "yě", ["yē", "yè"]),
      mc("3", "我是学生，弟弟___是学生。", "也", ["比", "很"]), mc("3", "Bạn 9 tuổi, tớ 8 tuổi.", "你比我大一岁。", ["你比我小一岁。", "我比你大一岁。"]), li("3", "大两岁", "大两岁", ["小两岁", "大三岁"]), or("3", "Xếp câu: Tớ cũng là học sinh tiểu học.", ["我", "也", "是", "小学生。"]), tf("3", "“比我大三岁” là lớn hơn tớ ba tuổi.", "Đúng"),
      mc("4", "Con nào cao hơn?", "骆驼", ["山羊", "小狗"]), mc("4", "Dê nói mình thế nào?", "我比你矮。", ["我比你高。", "我比你大。"]), li("4", "矮", "矮", ["高", "大"]), tf("4", "Dê thấp nên không làm được việc gì.", "Sai", "我也能做很多事。"), tn("4", "矮", "ǎi", ["āi", "ài"]),
      mc("5", "7岁，他比我小___。", "两岁", ["同学", "很高"]), mc("5", "你们谁高？", "他比我高很多。", ["他是我同学。", "他七岁。"]), li("5", "好朋友", "好朋友", ["好同学", "小学生"]), tf("5", "“这儿有四个学生” là ở đây có bốn học sinh.", "Đúng"),
    ],
    extraSay: ["哥哥", "姐姐", "弟弟", "妹妹", "明明", "大黄", ...["哥哥比姐姐高。", "姐姐比明明高。", "明明比弟弟高。", "弟弟比妹妹高。", "妹妹比大黄高。"], ...["一", "两", "三", "四", "五", "六", "七", "八", "九", "十", "十一"].flatMap((n) => [`我比你大${n}岁。`, `我比你小${n}岁。`]), "我们一样大。"],
  };
})();
