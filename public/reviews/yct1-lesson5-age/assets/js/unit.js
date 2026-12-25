/* YCT 1 (YCT标准教程 1), Lesson 5: 我6岁。 All content of the review page and the presentation. Source: book pages 19–23,
   test scripts and answers on pages 61–62. For children of about 6 to 10. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  /* 1 to 100 in Chinese, for the number board */
  const N = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"], H = (n) => (n === 100 ? "一百" : n < 10 ? N[n] : `${n > 19 ? N[Math.floor(n / 10)] : ""}十${N[n % 10]}`);
  window.PCA_UNIT = {
    meta: {
      id: "yct1-lesson5-age", course: "YCT 1", lesson: "Bài 5", kit: "yct", digits: true,
      title: "我6岁。", titlePy: "wǒ liù suì", titleVi: "Tôi 6 tuổi.", hero: "我6岁。", heroPy: "wǒ liù suì",
      line: "Hôm nay nhà Nguyệt Nguyệt có tiệc sinh nhật. Bạn mấy tuổi? Cắm đúng số nến lên bánh nào!",
      about: "Đếm từ 1 đến 100, hỏi tuổi với 几岁 và 多大, nói tuổi mình và cả nhà, thêm 也 khi giống nhau. Trang làm theo một bữa tiệc sinh nhật: bánh kem cắm nến theo tuổi, bảng số 1 đến 100, bảng hỏi tuổi cả lớp, cuốn album gia đình và bản trình chiếu.",
      theme: "#c2410c", navLabel: "Dây cờ tiệc sinh nhật", startLabel: "Vào bữa tiệc", home: "../../index.html",
    },
    design: { concept: "a birthday party at Yueyue's home; the landing is a cake that takes as many candles as the child is old", navigation: "a string of party flags", signature: "a 1 to 100 number board to complete, count and search; an age survey of five classmates", fonts: ["Gluten", "LXGW WenKai GB", "Andika"], palette: ["#c2410c", "#431407", "#fff1e3", "#ffc93c", "#0f8a7e", "#e85d8a"] },
    hero: { image: img("hero"), focus: "50% 40%" },
    lexicon: {
      /* earlier lessons */ "蜡": "là", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "李": "Lǐ", "好": "hǎo", "们": "men", "你": "nǐ", "妈": "mā", "我": "wǒ", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "是": "shì", "七": "qī", "一": "yī", "妈妈": "mā ma", "人": "rén", "的": "de", "哪": "nǎ", "她": "tā", "吗": "ma", "有": "yǒu", "个": "gè", "多": "duō", "二": "èr", "百": "bǎi", "三": "sān", "五": "wǔ", "六": "liù", "八": "bā", "明": "míng", "女": "nǚ", "男": "nán", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "爸爸": "bà ba", "医生": "yī shēng", "读": "dú", "唱": "chàng", "友": "yǒu", "朋": "péng", "医": "yī", "弟弟": "dì di", "问": "wèn", "说": "shuō", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "日": "rì", "四": "sì", "月": "yuè", "二十": "èr shí", "中国": "Zhōng guó", "国": "guó", "字": "zì", "她们": "tā men", "同学们": "tóng xué men", "九": "jiǔ", "十五": "shí wǔ", "名字": "míng zi", "名": "míng", "叫": "jiào", "谁": "shéi", "哥哥": "gē ge", "妹妹": "mèi mei", "几口": "jǐ kǒu", "口": "kǒu", "说一说": "shuō yi shuō", "数": "shù", "猫": "māo", "小猫": "xiǎo māo", "狗": "gǒu", "小狗": "xiǎo gǒu", "是谁": "shì shéi", "教": "jiào", "爸": "bà", "生日": "shēng rì", "球": "qiú", "爷爷": "yé ye", "鱼": "yú", "乐": "lè", "画": "huà", "孩": "hái", "中国人": "Zhōng guó rén", "长": "cháng", "张": "zhāng", "奶奶": "nǎi nai", "子": "zi", "什": "shén", "么": "me", "我的": "wǒ de", "姐": "jiě", "练": "liàn", "准": "zhǔn", "十二": "shí èr", "星": "xīng", "我家": "wǒ jiā", "奶": "nǎi", "相": "xiàng", "熊猫": "xióng māo", "熊": "xióng", "八岁": "bā suì", "程": "chéng", "六岁": "liù suì", "象": "xiàng", "强": "qiáng", "标准": "biāo zhǔn", "芳": "fāng", "你爸": "nǐ bà", "丽": "lì", "妹": "mèi", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "伟强": "Wěi qiáng", "伟": "wěi", "乌": "wū", "龟": "guī", "哪国": "nǎ guó", "你姐姐": "nǐ jiě jie", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "弟": "dì",
      "岁": "suì", "几岁": "jǐ suì", "几": "jǐ", "多大": "duō dà", "也": "yě", "您": "nín", "秘密": "mì mì", "相册": "xiàng cè", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "学一学": "xué yi xué", "读一读": "dú yi dú", "问一问": "wèn yi wèn", "唱一唱": "chàng yi chàng", "练一练": "liàn yi liàn",
      "画一画": "huà yi huà", "抛球": "pāo qiú", "数一数": "shǔ yi shǔ", "一百": "yì bǎi", "十": "shí", "一岁": "yí suì", "一口": "yì kǒu", "四口人": "sì kǒu rén", "几口人": "jǐ kǒu rén", "哪个": "nǎ ge", "号": "hào", "不": "bù",
    },
    cast: { ...{
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      teacher: { zh: "老师", vi: "Cô giáo", image: "../_cast/assets/img/face-yct-teacher.webp", voice: "zh-CN-XiaoxiaoNeural" },
      mali: { zh: "玛丽", vi: "Mary", image: "../_cast/assets/img/face-yct-mali.webp", voice: "zh-CN-XiaoyiNeural" },
      david: { zh: "大卫", vi: "David", image: "../_cast/assets/img/face-yct-david.webp", voice: "zh-CN-YunxiaNeural" },
    } },
    lessons: [
      {
        id: "1", time: "学一学", zh: "我6岁", tone: "wǒ liù suì", title: "Bạn mấy tuổi?", say: "我6岁。", place: "Cô giáo ghé nhà Nguyệt Nguyệt. Hai cô cháu ngồi uống trà và cô hỏi tuổi.", image: img("scene-1"), book: "Sách trang 19 và 20",
        dialogue: [["teacher", "月月，你几岁？", "Nguyệt Nguyệt, con mấy tuổi?"], ["yueyue", "我6岁。", "Con 6 tuổi ạ."]],
        words: [
          w("岁", "suì", "lượng từ", "tuổi", "year(s) old", "tuế", "w-sui", [["6岁", "6 tuổi"], ["我6岁。", "Tớ 6 tuổi."]], "Số đứng trước, 岁 đứng sau, giống hệt tiếng Việt."),
          w("几岁", "jǐsuì", "cụm từ", "mấy tuổi", "how old (a child)", "kỷ tuế", "w-jisui", [["你几岁？", "Bạn mấy tuổi?"]], "Hỏi các bạn nhỏ thì dùng 几岁."),
          w("一百", "yìbǎi", "số từ", "một trăm", "one hundred", "nhất bách", "w-yibai", [["一百岁", "một trăm tuổi"]]),
        ],
        grammar: [{ title: "Nói tuổi: 我6岁。 Không cần “là”", formula: ["我", "số", "岁"], image: img("w-sui"), vi: "Tiếng Việt nói “Tớ 6 tuổi”, tiếng Trung cũng vậy. Đừng thêm 是 vào giữa.",
          arrows: [{ from: "我是6岁。", to: "我6岁。", why: "Nói tuổi thì bỏ 是.", fix: true }, { from: "我6岁。", to: "我8岁。", why: "Đổi số là đổi tuổi." }, { from: "我6岁。", to: "你几岁？", why: "Thay số bằng 几 là thành câu hỏi." }],
          ex: [["我6岁。", "Tớ 6 tuổi."]], build: [["你", "bạn"], ["几", "mấy"], ["岁？", "tuổi"]], buildVi: "Bạn mấy tuổi?" }],
        strokes: ["岁", "几"],
      },
      {
        id: "2", time: "读一读", zh: "他也6岁", tone: "tā yě liù suì", title: "Anh trai bạn bao nhiêu tuổi?", say: "他也6岁。", place: "Nguyệt Nguyệt khoe tấm ảnh chụp cùng anh trai. Hai anh em trông giống hệt nhau!", image: img("scene-2"), book: "Sách trang 20",
        dialogue: [["teacher", "你哥哥多大？", "Anh trai con bao nhiêu tuổi?"], ["yueyue", "他也6岁。", "Anh ấy cũng 6 tuổi ạ."]],
        words: [
          w("多大", "duōdà", "cụm từ", "bao nhiêu tuổi", "how old", "đa đại", "w-duoda", [["你多大？", "Bạn bao nhiêu tuổi?"], ["老师，您多大？", "Cô ơi, cô bao nhiêu tuổi ạ?"]], "Hỏi được mọi người, nhất là người lớn."),
          w("也", "yě", "phó từ", "cũng", "also, too", "dã", "w-ye", [["他也6岁。", "Bạn ấy cũng 6 tuổi."]], "也 đứng ngay sau 我, 你, 他."),
          w("哥哥", "gēge", "danh từ", "anh trai", "big brother", "ca ca", "w-gege", [["你哥哥多大？", "Anh trai bạn bao nhiêu tuổi?"]], "Tiếng thứ hai đọc nhẹ."),
        ],
        grammar: [
          { title: "几岁 và 多大: hỏi ai thì dùng từ nào?", formula: ["你", "多大？"], image: img("w-duoda"), vi: "Hỏi các bạn nhỏ: 几岁. Hỏi người lớn: 多大. Với thầy cô thì nói 您 cho lễ phép.",
            arrows: [{ from: "你几岁？", to: "你多大？", why: "Hai câu đều hỏi tuổi." }, { from: "你多大？", to: "您多大？", why: "Hỏi thầy cô thì đổi 你 thành 您." }], ex: [["你哥哥多大？", "Anh trai bạn bao nhiêu tuổi?"]] },
          { title: "也: cũng", formula: ["他", "也", "6岁"], image: img("w-ye"), vi: "Hai người giống nhau thì câu sau thêm 也. 也 đứng trước con số.",
            arrows: [{ from: "我6岁。", to: "他也6岁。", why: "Bạn ấy giống tớ: thêm 也." }, { from: "也他6岁。", to: "他也6岁。", why: "也 đứng sau người, không đứng đầu câu.", fix: true }], ex: [["弟弟1岁，妹妹也1岁。", "Em trai 1 tuổi, em gái cũng 1 tuổi."]],
            build: [["他", "anh ấy"], ["也", "cũng"], ["6岁。", "6 tuổi"]], buildVi: "Anh ấy cũng 6 tuổi." },
        ],
        game: { zh: "抛球", vi: "Ném bóng hỏi tuổi", image: img("game-ball"), how: ["Cả lớp đứng thành vòng tròn. Một bạn cầm bóng.", "Bạn ném bóng và hỏi: 你几岁？ hoặc 你多大？", "Ai bắt được bóng thì trả lời, rồi ném cho bạn khác."], say: [["你几岁？", "Bạn mấy tuổi?"], ["你多大？", "Bạn bao nhiêu tuổi?"], ["我7岁。", "Tớ 7 tuổi."]] },
        strokes: ["也", "多"],
      },
      {
        id: "3", time: "问一问", zh: "你姐姐多大", tone: "nǐ jiě jie duō dà", title: "Hỏi tuổi cả lớp", say: "你姐姐多大？", place: "Mỗi bạn cầm một tờ giấy, đi hỏi tuổi người nhà của năm bạn khác.", image: img("scene-3"), book: "Sách trang 21",
        words: [
          w("姐姐", "jiějie", "danh từ", "chị gái", "big sister", "tỷ tỷ", "w-jiejie", [["你姐姐多大？", "Chị gái bạn bao nhiêu tuổi?"]]),
          w("弟弟", "dìdi", "danh từ", "em trai", "little brother", "đệ đệ", "w-didi", [["弟弟1岁。", "Em trai 1 tuổi."]], "Tiếng thứ hai đọc nhẹ."),
          w("妹妹", "mèimei", "danh từ", "em gái", "little sister", "muội muội", "w-meimei", [["妹妹也1岁。", "Em gái cũng 1 tuổi."]]),
        ],
        grammar: [{ title: "你姐姐多大？ Hỏi tuổi người nhà", formula: ["你", "姐姐", "多大？"], image: img("w-jiejie"), vi: "Nói người nhà thì không cần 的: 你姐姐 là “chị gái bạn”.",
          arrows: [{ from: "你多大？", to: "你姐姐多大？", why: "Thêm 姐姐 sau 你." }, { from: "你姐姐多大？", to: "我姐姐12岁。", why: "Trả lời: 你 đổi thành 我, 多大 đổi thành số tuổi." }], ex: [["我姐姐12岁。", "Chị gái tớ 12 tuổi."]] }],
        maker: { zh: "说一说", vi: "Giới thiệu tuổi cả nhà", note: "Chọn một người và số tuổi, rồi đọc to câu giới thiệu.",
          rows: [{ vi: "Ai?", opts: [["爸爸", "爸爸", "bố", img("p-baba")], ["妈妈", "妈妈", "mẹ", img("p-mama")], ["哥哥", "哥哥", "anh trai", img("w-gege")], ["姐姐", "姐姐", "chị gái", img("w-jiejie")], ["弟弟", "弟弟", "em trai", img("w-didi")], ["妹妹", "妹妹", "em gái", img("w-meimei")]] },
            { vi: "Bao nhiêu tuổi?", opts: [1, 3, 5, 9, 12, 35, 40].map((n) => [n, "", String(n)]) }],
          out: ([p, n]) => [`我${p}${n}岁。`, `${{ 爸爸: "Bố", 妈妈: "Mẹ", 哥哥: "Anh trai", 姐姐: "Chị gái", 弟弟: "Em trai", 妹妹: "Em gái" }[p]} tớ ${n} tuổi.`] },
        pairTitle: "Hai bạn một cặp: hỏi tuổi người nhà của nhau", pair: [["你爸爸多大？", "Bố bạn bao nhiêu tuổi?"], ["我爸爸35岁。", "Bố tớ 35 tuổi."], ["你弟弟几岁？", "Em trai bạn mấy tuổi?"], ["我弟弟1岁。", "Em trai tớ 1 tuổi."]],
        strokes: ["姐", "弟"],
      },
      {
        id: "4", time: "唱一唱", zh: "是秘密", tone: "shì mì mì", title: "Bài hát và cuốn album", say: "你几岁？", place: "Cả lớp hỏi tuổi cô giáo. Cô cười và bảo: bí mật!", image: img("scene-4"), book: "Sách trang 21 và 22",
        words: [w("秘密", "mìmì", "danh từ", "bí mật", "secret", "bí mật", "w-mimi", [["是秘密！", "Là bí mật!"]]), w("相册", "xiàngcè", "danh từ", "album ảnh", "photo album", "tương sách", "w-xiangce", [["我家的相册", "album ảnh nhà tớ"]])],
        grammar: [],
        song: { zh: "你几岁？", vi: "Bài hát: Bạn mấy tuổi?", image: img("song-secret"), act: "Đổi 玛丽 và 大卫 thành tên của các bạn trong lớp!", note: "Một bạn làm cô giáo, hai bạn làm 玛丽 và 大卫. Lần sau đổi thành tên thật của mình.",
          lines: [["玛丽，玛丽，你几岁？", "Mary, Mary, con mấy tuổi?", "Cô giáo"], ["8岁，8岁，我8岁。", "8 tuổi, 8 tuổi, con 8 tuổi.", "Mary"], ["大卫，大卫，你几岁？", "David, David, con mấy tuổi?", "Cô giáo"], ["9岁，9岁，我9岁。", "9 tuổi, 9 tuổi, con 9 tuổi.", "David"], ["老师，老师，您多大？", "Cô ơi, cô ơi, cô bao nhiêu tuổi?", "Mary và David"], ["秘密，秘密，是秘密！", "Bí mật, bí mật, là bí mật!", "Cô giáo"]] },
        story: { zh: "我家的相册", vi: "Album ảnh nhà tớ", note: "Lật từng trang album, nghe bạn nhỏ giới thiệu cả nhà.",
          pics: [{ image: img("story-1"), vi: "Hai em sinh đôi", lines: [["david", "弟弟1岁，妹妹也1岁。", "Em trai 1 tuổi, em gái cũng 1 tuổi."]] }, { image: img("story-2"), vi: "Ngày đi học", lines: [["david", "我7岁。", "Tớ 7 tuổi."]] }, { image: img("story-3"), vi: "Đám cưới bố mẹ", lines: [["david", "爸爸35岁，妈妈也35岁。", "Bố 35 tuổi, mẹ cũng 35 tuổi."]] }, { image: img("story-4"), vi: "Ông bà ở Trường Thành", lines: [["david", "爷爷60岁，奶奶也60岁。", "Ông 60 tuổi, bà cũng 60 tuổi."]] }] },
        game: { zh: "画一画", vi: "Vẽ cuộc đời mình", image: img("game-draw"), how: ["Gấp tờ giấy làm bốn ô, như bốn trang album.", "Tưởng tượng cả đời mình và vẽ bốn bức: lúc bé, bây giờ, lúc lớn, lúc già.", "Viết tuổi bằng tiếng Trung dưới mỗi hình, rồi kể cho cả lớp."], say: [["我1岁。", "Tớ 1 tuổi."], ["我7岁。", "Tớ 7 tuổi."], ["我35岁。", "Tớ 35 tuổi."], ["我60岁。", "Tớ 60 tuổi."]] },
        strokes: ["大"],
      },
      {
        id: "5", time: "练一练", zh: "你八岁吗", tone: "nǐ bā suì ma", title: "Làm bài trong sách", say: "你八岁吗？", place: "Ăn bánh xong rồi, cùng làm bài kiểm tra trong sách nhé.", image: img("scene-5"), book: "Sách trang 23", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 3: nghe rồi nhìn hình, đúng hay sai? Câu 4 đến 7: chọn chữ A, B, C hay D cho chỗ trống.",
          bank: [["A", null, "九", "chín"], ["B", null, "是", "là"], ["C", null, "哪", "nào"], ["D", null, "有", "có"]],
          items: [
            { kind: "tf", lines: [["", "五"]], image: img("test-1"), a: "Sai", vi: "năm", why: "Trong hình chỉ có ba quả dâu." },
            { kind: "tf", lines: [["", "我的哥哥"]], image: img("test-2"), a: "Đúng", vi: "anh trai của tớ", why: "Trong hình là một anh đeo cặp." },
            { kind: "tf", lines: [["a", "月月，你几岁？"], ["b", "我六岁。"]], image: img("test-3"), a: "Sai", vi: "Nguyệt Nguyệt, bạn mấy tuổi? Tớ sáu tuổi.", why: "Trên bánh chỉ có năm cây nến." },
            { kind: "pick", lines: [["a", "你家___几口人？"], ["b", "四口人。"]], image: img("test-4"), a: "D", vi: "Nhà bạn có mấy người? Bốn người.", why: "有 là “có”." },
            { kind: "pick", lines: [["a", "你是___国人？"], ["b", "我是中国人。"]], image: img("test-5"), a: "C", vi: "Bạn là người nước nào? Tớ là người Trung Quốc.", why: "哪国 là “nước nào”." },
            { kind: "pick", lines: [["a", "哪个___你哥哥？"], ["b", "7号。"]], image: img("test-6"), a: "B", vi: "Ai là anh trai bạn? Số 7.", why: "是 là “là”." },
            { kind: "pick", lines: [["a", "你八岁吗？"], ["b", "不，我___岁。"]], image: img("test-7"), a: "A", vi: "Bạn tám tuổi à? Không, tớ chín tuổi.", why: "Trước 岁 là một con số." },
          ] },
        tricky: [["s", "suì", "Đọc “xuây” với s nhẹ, răng khép, giọng rơi xuống.", "岁"], ["j", "jǐ", "Giống “chỉ”, giọng xuống rồi lên.", "几"], ["d", "duō", "Bắt đầu bằng “đ” nhẹ, đọc “tua”, giọng cao và bằng.", "多"], ["y", "yě", "Giống “dể”, giọng xuống rồi lên.", "也"]],
      },
    ],
    walk: { intro: "Sáu vị khách đến dự tiệc. Nói đúng câu thì được một cây nến.", got: "Được một cây nến!", all: "Đủ sáu cây nến! Thổi nến nào!", some: "Được {n} cây nến rồi. Đi lại một vòng để đủ sáu cây nhé.",
      stops: [
        { time: "1", vi: "Gặp một bạn nhỏ mới đến. Hỏi tuổi bạn ấy.", a: "你几岁？", o: ["你家有几口人？", "你叫什么？"] }, { time: "2", vi: "Bạn hỏi mình mấy tuổi. Mình 6 tuổi.", a: "我6岁。", o: ["我是6岁。", "6岁我。"] },
        { time: "3", vi: "Muốn biết anh trai của bạn bao nhiêu tuổi.", a: "你哥哥多大？", o: ["你姐姐多大？", "你哥哥是谁？"] }, { time: "4", vi: "Anh ấy cũng 6 tuổi, giống mình.", a: "他也6岁。", o: ["也他6岁。", "他9岁。"] },
        { time: "5", vi: "Hỏi tuổi cô giáo thật lễ phép.", a: "老师，您多大？", o: ["老师，你几岁？", "老师，再见！"] }, { time: "6", vi: "Cô không muốn nói tuổi.", a: "是秘密！", o: ["我8岁。", "是相册！"] },
      ] },
    cando: [["Đếm từ 1 đến 100", "一百"], ["Hỏi tuổi một bạn nhỏ", "你几岁？"], ["Nói tuổi của mình", "我6岁。"], ["Hỏi tuổi người lớn", "您多大？"], ["Nói ai đó cũng bằng tuổi", "他也6岁。"]],
    questions: [
      mc("1", "Nguyệt Nguyệt mấy tuổi?", "6岁", ["8岁", "7岁"], "Bạn ấy nói: 我6岁。"), li("1", "几岁", "几岁", ["几口", "多大"]), tn("1", "岁", "suì", ["suī", "suǐ"]), or("1", "Xếp câu: Bạn mấy tuổi?", ["你", "几", "岁？"]), mc("1", "Số 25 đọc là gì?", "二十五", ["五十二", "二五十"], "Đọc hàng chục trước: 二十, rồi 五."),
      mc("2", "Cô giáo hỏi: 你哥哥多大？ Cô hỏi tuổi ai?", "哥哥", ["姐姐", "爸爸"]), or("2", "Xếp câu: Anh ấy cũng 6 tuổi.", ["他", "也", "6岁。"]), li("2", "多大", "多大", ["几岁", "大卫"]), tn("2", "也", "yě", ["yé", "yè"]), tf("2", "“也” đứng đầu câu: 也他6岁。", "Sai", "也 đứng sau người: 他也6岁。"),
      mc("3", "“Em trai” là từ nào?", "弟弟", ["妹妹", "哥哥"]), or("3", "Xếp câu: Chị gái bạn bao nhiêu tuổi?", ["你", "姐姐", "多大？"]), mc("3", "你弟弟几岁？ Trả lời thế nào?", "他1岁。", ["他是弟弟。", "我有弟弟。"]), li("3", "妹妹", "妹妹", ["姐姐", "弟弟"]), tn("3", "大", "dà", ["dā", "dá"]),
      mc("4", "Trong bài hát, 玛丽 mấy tuổi?", "8岁", ["9岁", "6岁"]), mc("4", "Cô giáo trả lời thế nào?", "是秘密！", ["我9岁。", "再见！"], "秘密 là “bí mật”."), tf("4", "爸爸35岁，妈妈也35岁。 Bố mẹ bằng tuổi nhau.", "Đúng", "也35岁: cũng 35 tuổi."), mc("4", "Trong album, ai 60 tuổi?", "爷爷", ["爸爸", "弟弟"]), or("4", "Xếp câu: Em gái cũng 1 tuổi.", ["妹妹", "也", "1岁。"]),
      mc("5", "你家___几口人？ Chọn từ đúng.", "有", ["是", "也"], "你家有几口人？"), mc("5", "Hỏi tuổi thầy cô, chọn câu lễ phép.", "您多大？", ["你几岁？", "你是谁？"]), li("5", "九岁", "九岁", ["八岁", "六岁"]), tf("5", "Tiếng Trung nói tuổi phải có 是: 我是6岁。", "Sai", "Nói 我6岁。 là đủ."),
    ],
    numbers: Array.from({ length: 100 }, (_, i) => H(i + 1)),
    extraSay: [...Array.from({ length: 100 }, (_, i) => H(i + 1)), ...Array.from({ length: 20 }, (_, i) => `我${i + 1}岁。`), "我", "岁", "爸爸", "妈妈", "哥哥", "姐姐", "弟弟", "妹妹"],
  };
})();
