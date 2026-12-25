/* YCT 4 (YCT标准教程 4), Lesson 7: 你们每天怎么去学校？ All content of the review page and the presentation. Source: book pages 33–37,
   text translation, test scripts and answers at the back of the book. For children of about 6 to 10. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  const WHO = { 我: "Tớ", 哥哥: "Anh", 爸爸: "Bố", 妈妈: "Mẹ" }, HOW = { 坐公共汽车: "đi xe buýt", 开车: "lái xe", 坐校车: "đi xe đưa đón" }, TO = { 学校: "đến trường", 动物园: "đi sở thú", 车站: "ra bến xe" };
  window.PCA_UNIT = {
    meta: {
      id: "yct4-lesson7-bus-route", course: "YCT 4", lesson: "Bài 7", kit: "yct", digits: true,
      title: "你们每天怎么去学校？", titlePy: "nǐmen měi tiān zěnme qù xuéxiào", titleVi: "Mỗi ngày các bạn đi học bằng gì?", hero: "你们每天怎么去学校？", heroPy: "nǐ men měi tiān zěn me qù xué xiào",
      line: "Lên xe buýt nào! Chạm vào từng bến để biết nơi nào gần, nơi nào xa.",
      about: "Hỏi đi bằng gì với 怎么去, nói cách đi với 坐公共汽车去 và 开车去, nói xa gần với 很近 và 有一点儿远, hỏi lại cho chắc với 对吗, chỉ chỗ với 就在旁边. Trang làm theo một tuyến xe buýt: năm bến để chạm, máy ghép câu đi học, bốn loại xe để đoán, trò tìm quy luật, bài hát 我爱开公共汽车 và trò Bingo.",
      theme: "#0f6b5c", navLabel: "Các bến xe buýt", startLabel: "Lên xe thôi", home: "../../index.html",
    },
    design: { concept: "a bus route through a small town; the page is a road with a yellow line, every part is a bus stop", navigation: "a row of bus stop signs, one for each part", signature: "five stops on one road: tap a stop, the bus drives there and says if it is near or far", fonts: ["Rowdies", "LXGW WenKai GB", "Andika"], palette: ["#0f6b5c", "#08362f", "#e9f6f1", "#ffc21a", "#d9480f"] },
    hero: { image: img("hero"), focus: "50% 45%" },
    lexicon: {
      /* earlier lessons */ "汽": "qì", "大家": "dà jiā", "再见": "zài jiàn", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "大": "dà", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "天": "tiān", "是": "shì", "很": "hěn", "一": "yī", "几": "jǐ", "妈妈": "mā ma", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "有": "yǒu", "个": "gè", "去": "qù", "明": "míng", "看": "kàn", "点": "diǎn", "在": "zài", "店": "diàn", "前": "qián", "不能": "bù néng", "那": "nà", "玩": "wán", "边": "biān", "售货员": "shòu huò yuán", "女": "nǚ", "男": "nán", "分": "fēn", "这个": "zhè ge", "果": "guǒ", "我们": "wǒ men", "爸爸": "bà ba", "后": "hòu", "医生": "yī shēng", "读": "dú", "唱": "chàng", "弟弟": "dì di", "说": "shuō", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "觉": "jiào", "知": "zhī", "了": "le", "可": "kě", "以": "yǐ", "月": "yuè", "服务员": "fú wù yuán", "她们": "tā men", "同学们": "tóng xué men", "时": "shí", "点儿": "diǎn r", "黄": "Huáng", "谁": "shéi", "妹妹": "mèi mei", "说一说": "shuō yi shuō", "钟": "zhōng", "猫": "māo", "小猫": "xiǎo māo", "小狗": "xiǎo gǒu", "间": "jiān", "是谁": "shì shéi", "过": "guò", "教": "jiào", "但": "dàn", "爸": "bà", "得": "de", "色": "sè", "鱼": "yú", "动": "dòng", "儿": "ér", "每": "měi", "红": "hóng", "站": "zhàn", "对了": "duì le", "一条": "yì tiáo", "这条": "zhè tiáo", "什": "shén", "么": "me", "我的": "wǒ de", "你的": "nǐ de", "校": "xiào", "到了": "dào le", "练": "liàn", "层": "céng", "自": "zì", "准": "zhǔn", "星": "xīng", "几点": "jǐ diǎn", "园": "yuán", "一点": "yì diǎn", "双": "shuāng", "熊": "xióng", "动物": "dòng wù", "站在": "zhàn zài", "商": "shāng", "那条": "nà tiáo", "红色的": "hóng sè de", "程": "chéng", "物": "wù", "个人": "gè rén", "去哪儿": "qù nǎr", "道": "dào", "公": "gōng", "练一练": "liàn yi liàn", "标准": "biāo zhǔn", "猜": "cāi", "大巴": "dà bā", "您好": "nín hǎo", "丽": "lì", "唱一唱": "chàng yi chàng", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "猜一猜": "cāi yi cāi", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "怎": "zěn", "骆驼": "luò tuo", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "大熊": "dà xióng",
      "公共汽车": "gōng gòng qì chē", "公共": "gōng gòng", "汽车": "qì chē", "动物园": "dòng wù yuán", "车站": "chē zhàn", "开": "kāi", "开车": "kāi chē", "对": "duì", "对吗": "duì ma", "不对": "bú duì",
      "路": "lù", "大路": "dà lù", "小路": "xiǎo lù", "远": "yuǎn", "近": "jìn", "很远": "hěn yuǎn", "不远": "bù yuǎn", "很近": "hěn jìn", "不近": "bú jìn", "远不远": "yuǎn bu yuǎn", "旁边": "páng biān", "条": "tiáo", "这条路": "zhè tiáo lù", "一条路": "yì tiáo lù",
      "你们": "nǐ men", "每天": "měi tiān", "怎么": "zěn me", "学校": "xué xiào", "坐": "zuò", "哥哥": "gē ge", "自己": "zì jǐ", "有一点儿": "yǒu yì diǎnr", "一点儿": "yì diǎnr", "但是": "dàn shì", "可以": "kě yǐ", "就": "jiù", "就在": "jiù zài", "在哪儿": "zài nǎr", "哪儿": "nǎr",
      "校车": "xiào chē", "大巴车": "dà bā chē", "双层巴士": "shuāng céng bā shì", "红色": "hóng sè", "黄色": "huáng sè", "车": "chē", "什么车": "shén me chē",
      "爱": "ài", "我爱车": "wǒ ài chē", "老师": "lǎo shī", "啊": "a", "同学": "tóng xué", "坐好": "zuò hǎo", "再开": "zài kāi", "远的": "yuǎn de", "近的": "jìn de", "来": "lái", "送": "sòng", "您": "nín", "走好": "zǒu hǎo", "玩好": "wán hǎo", "等": "děng", "走": "zǒu",
      "知道": "zhī dào", "不知道": "bù zhī dào", "前边": "qián biān", "后边": "hòu biān", "再走": "zài zǒu", "分钟": "fēn zhōng", "到": "dào", "就到了": "jiù dào le", "见过": "jiàn guo", "大熊猫": "dà xióng māo", "熊猫": "xióng māo", "可爱": "kě ài", "那个": "nà ge", "那个人": "nà ge rén", "学生": "xué sheng", "她的": "tā de",
      "能": "néng", "开进去": "kāi jìn qu", "进去": "jìn qu", "进": "jìn", "送你": "sòng nǐ", "时间": "shí jiān", "还早": "hái zǎo", "还": "hái", "早": "zǎo", "想": "xiǎng", "商店": "shāng diàn", "看看": "kàn kan", "男的": "nán de", "女的": "nǚ de", "觉得": "jué de", "的路": "de lù",
      "我家": "wǒ jiā", "家": "jiā", "宾果": "bīn guǒ", "这是": "zhè shì", "什么": "shén me", "吧": "ba", "都": "dōu",
    },
    cast: {
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      mali: { zh: "玛丽", vi: "Mary", image: "../_cast/assets/img/face-yct-mali.webp", voice: "zh-CN-XiaoyiNeural" },
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
    },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "你们每天怎么去学校", tone: "nǐ men měi tiān zěn me qù xué xiào", title: "Ở bến xe buổi sáng", say: "你们每天怎么去学校？", place: "Sáng sớm ở bến xe buýt. Tinh Tinh hỏi Mary đi học bằng gì, còn anh của Mary lái xe chạy qua.", image: img("scene-1"), book: "Sách trang 33 và 34",
        dialogue: [["xingxing", "你们每天怎么去学校？", "Mỗi ngày các bạn đi học bằng gì?"], ["mali", "我坐公共汽车去学校，哥哥自己开车去学校。", "Tớ đi xe buýt đến trường, anh tớ tự lái xe đến trường."], ["xingxing", "学校远吗？", "Trường có xa không?"], ["mali", "我的学校很近，哥哥的学校有一点儿远。", "Trường tớ rất gần, trường của anh tớ hơi xa."]],
        words: [
          w("公共汽车", "gōnggòng qìchē", "danh từ", "xe buýt", "bus", "công cộng khí xa", "w-bus", [["坐公共汽车", "đi xe buýt"], ["我坐公共汽车去学校。", "Tớ đi xe buýt đến trường."]]),
          w("开", "kāi", "động từ", "lái (xe)", "drive", "khai", "w-kai", [["开车", "lái xe"], ["哥哥自己开车。", "Anh tự lái xe."]]),
          w("远", "yuǎn", "tính từ", "xa", "far", "viễn", "w-yuan", [["很远，不远", "rất xa, không xa"]]),
          w("近", "jìn", "tính từ", "gần", "near", "cận", "w-jin", [["很近，不近", "rất gần, không gần"]], "近 và 进 (vào) đọc giống nhau."),
        ],
        grammar: [
          { title: "Cách đi + 去 + nơi đến", formula: ["我", "坐公共汽车", "去", "学校"], image: img("w-bus"), vi: "Tiếng Việt nói “đến trường bằng xe buýt”. Tiếng Trung nói cách đi trước: “ngồi xe buýt” rồi mới “đi trường”.",
            arrows: [{ from: "我去学校坐公共汽车。", to: "我坐公共汽车去学校。", why: "Cách đi đứng trước 去.", fix: true }, { from: "你们每天怎么去学校？", to: "我坐公共汽车去学校。", why: "Hỏi bằng 怎么去, đáp bằng cách đi." }, { from: "我坐公共汽车去学校。", to: "哥哥自己开车去学校。", why: "Đổi cách đi: 开车. 自己 là tự mình." }],
            ex: [["哥哥自己开车去学校。", "Anh tự lái xe đến trường."]], build: [["我", "tớ"], ["坐公共汽车", "ngồi xe buýt"], ["去", "đi"], ["学校。", "trường"]], buildVi: "Tớ đi xe buýt đến trường." },
          { title: "很近 và 有一点儿远", formula: ["哥哥的学校", "有一点儿", "远"], image: img("w-yuan"), vi: "很 là rất. 有一点儿 là hơi, một chút, thường dùng cho điều mình không thích lắm.",
            arrows: [{ from: "我的学校很近。", to: "哥哥的学校有一点儿远。", why: "很: rất. 有一点儿: hơi." }, { from: "哥哥的学校一点儿远。", to: "哥哥的学校有一点儿远。", why: "Đừng quên 有.", fix: true }],
            ex: [["我的学校很近，哥哥的学校有一点儿远。", "Trường tớ rất gần, trường của anh hơi xa."]], build: [["哥哥的学校", "trường của anh"], ["有一点儿", "hơi"], ["远。", "xa"]], buildVi: "Trường của anh hơi xa." },
        ],
        maker: { zh: "怎么去", vi: "Ai đi đâu, bằng gì?", note: "Chọn người, cách đi và nơi đến, rồi đọc câu của mình.",
          rows: [{ vi: "Ai?", opts: [["我", "我", "tớ"], ["哥哥", "哥哥", "anh"], ["爸爸", "爸爸", "bố"], ["妈妈", "妈妈", "mẹ"]] }, { vi: "Đi bằng gì?", opts: [["坐公共汽车", "坐公共汽车", "đi xe buýt", img("w-bus")], ["开车", "开车", "lái xe", img("w-kai")], ["坐校车", "坐校车", "đi xe đưa đón", img("match-3")]] }, { vi: "Đi đâu?", opts: [["学校", "学校", "trường", img("p-school")], ["动物园", "动物园", "sở thú", img("w-zoo")], ["车站", "车站", "bến xe", img("w-chezhan")]] }],
          out: ([a, b, c]) => [`${a}${b}去${c}。`, `${WHO[a]} ${HOW[b]} ${TO[c]}.`] },
        strokes: ["远", "近"],
      },
      {
        id: "2", time: "读一读 2", zh: "去动物园走这条路", tone: "qù dòng wù yuán zǒu zhè tiáo lù", title: "Đường đến sở thú", say: "去动物园走这条路，对吗？", place: "Mary và Nguyệt Nguyệt cầm bản đồ đi sở thú. Hai bạn hỏi Minh Minh cho chắc.", image: img("scene-2"), book: "Sách trang 33 và 34",
        dialogue: [["mali", "去动物园走这条路，对吗？", "Đi sở thú thì đi đường này, đúng không?"], ["mingming", "对，但是有一点儿远，你可以坐公共汽车。", "Đúng, nhưng hơi xa, bạn có thể đi xe buýt."], ["yueyue", "车站在哪儿？", "Bến xe ở đâu?"], ["mingming", "车站就在旁边。", "Bến xe ngay bên cạnh."]],
        words: [
          w("动物园", "dòngwùyuán", "danh từ", "sở thú", "zoo", "động vật viên", "w-zoo", [["去动物园", "đi sở thú"]]),
          w("路", "lù", "danh từ", "đường", "road", "lộ", "w-lu", [["大路，小路", "đường lớn, đường nhỏ"]]),
          w("条", "tiáo", "lượng từ", "(con, cái: cho vật dài)", "a measure word", "điều", "w-tiao", [["一条路", "một con đường"], ["走这条路", "đi đường này"]], "Đếm con đường dùng 条."),
          w("对", "duì", "tính từ", "đúng", "right", "đối", "w-dui", [["对吗？不对。", "Đúng không? Không đúng."]]),
          w("车站", "chēzhàn", "danh từ", "bến xe (buýt)", "bus stop", "xa trạm", "w-chezhan", [["在车站", "ở bến xe"]]),
          w("旁边", "pángbiān", "danh từ", "bên cạnh", "beside", "bàng biên", "w-pangbian", [["学校旁边", "bên cạnh trường"]]),
        ],
        grammar: [
          { title: "…，对吗？ Hỏi lại cho chắc", formula: ["去动物园", "走这条路", "对吗？"], image: img("w-dui"), vi: "Nghĩ là đúng rồi nhưng muốn chắc thì nói câu của mình, thêm 对吗 ở cuối.",
            arrows: [{ from: "去动物园走这条路。", to: "去动物园走这条路，对吗？", why: "Thêm 对吗 để hỏi lại cho chắc." }, { from: "去动物园走这条路，对吗？", to: "对，但是有一点儿远。", why: "Đúng thì đáp 对, sai thì đáp 不对." }, { from: "去动物园走这个路。", to: "去动物园走这条路。", why: "Con đường đếm bằng 条.", fix: true }],
            ex: [["去动物园走这条路，对吗？", "Đi sở thú thì đi đường này, đúng không?"]], build: [["去动物园", "đi sở thú"], ["走这条路，", "đi đường này"], ["对吗？", "đúng không?"]], buildVi: "Đi sở thú thì đi đường này, đúng không?" },
          { title: "就在旁边: ngay bên cạnh", formula: ["车站", "就", "在", "旁边"], image: img("w-pangbian"), vi: "在旁边 là ở bên cạnh. Thêm 就 để nói: gần lắm, ngay đây thôi.",
            arrows: [{ from: "车站在哪儿？", to: "车站就在旁边。", why: "Hỏi 在哪儿, đáp 在 + chỗ." }, { from: "车站在旁边。", to: "车站就在旁边。", why: "Thêm 就: ngay, gần lắm." }, { from: "车站就在旁边。", to: "商店就在学校旁边。", why: "Thêm nơi trước 旁边." }],
            ex: [["商店就在学校旁边。", "Cửa hàng ngay bên cạnh trường."]], build: [["车站", "bến xe"], ["就在", "ngay ở"], ["旁边。", "bên cạnh"]], buildVi: "Bến xe ngay bên cạnh." },
        ],
        strokes: ["路", "对"],
      },
      {
        id: "3", time: "猜一猜", zh: "这是什么车", tone: "zhè shì shén me chē", title: "Đoán tên các loại xe", say: "这是什么车？", place: "Bãi xe của thị trấn có bốn chiếc xe to. Bạn có biết tên từng chiếc không?", image: img("scene-3"), book: "Sách trang 35",
        match: { zh: "猜一猜", vi: "Xe này tên là gì?", note: "Nhìn từng chiếc xe rồi chọn tên đúng A, B, C hay D.", bank: [["A", null, "公共汽车", "xe buýt"], ["B", null, "校车", "xe đưa đón học sinh"], ["C", null, "大巴车", "xe khách lớn"], ["D", null, "双层巴士", "xe buýt hai tầng"]],
          items: [{ kind: "pick", image: img("match-1"), lines: [["", "___"]], a: "A", why: "Xe buýt thành phố, có số tuyến." }, { kind: "pick", image: img("match-2"), lines: [["", "___"]], a: "C", why: "Xe khách lớn đi đường xa." }, { kind: "pick", image: img("match-3"), lines: [["", "___"]], a: "B", why: "Xe màu vàng đưa đón học sinh." }, { kind: "pick", image: img("match-4"), lines: [["", "___"]], a: "D", why: "Xe màu đỏ có hai tầng." }] },
        words: [
          w("校车", "xiàochē", "danh từ", "xe đưa đón học sinh", "school bus", "hiệu xa", "match-3", [["坐校车", "đi xe đưa đón"]]),
          w("大巴车", "dàbāchē", "danh từ", "xe khách lớn", "coach", "đại ba xa", "match-2", [["坐大巴车", "đi xe khách"]]),
          w("双层巴士", "shuāngcéng bāshì", "danh từ", "xe buýt hai tầng", "double-decker bus", "song tằng ba sĩ", "match-4", [["红色的双层巴士", "xe buýt hai tầng màu đỏ"]]),
        ],
        grammar: [],
        cards: { zh: "说一说", vi: "Bạn đi học bằng gì?", note: "Hai bạn một cặp: một bạn hỏi, một bạn nhìn tranh trả lời. Rồi nói về chính mình.",
          items: [{ image: img("card-1"), q: "Bạn gái đứng chờ ở bến xe.", lines: [["a", "你每天怎么去学校？", "Mỗi ngày bạn đi học bằng gì?"], ["b", "我坐公共汽车去学校。", "Tớ đi xe buýt đến trường."]] }, { image: img("card-2"), q: "Anh trai lái chiếc xe vàng.", lines: [["a", "哥哥怎么去学校？", "Anh đi học bằng gì?"], ["b", "哥哥自己开车去学校。", "Anh tự lái xe đến trường."]] }, { image: img("card-3"), q: "Chiếc xe vàng dừng trước cổng nhà.", lines: [["a", "你怎么去学校？", "Bạn đi học bằng gì?"], ["b", "我坐校车去学校。", "Tớ đi xe đưa đón đến trường."]] },
            { image: img("card-4"), q: "Trường ở ngay cạnh nhà.", lines: [["a", "学校远吗？", "Trường có xa không?"], ["b", "不远，学校就在我家旁边。", "Không xa, trường ngay cạnh nhà tớ."]] }, { image: img("card-5"), q: "Hai bạn xem bản đồ ở ngã ba.", lines: [["a", "去动物园走这条路，对吗？", "Đi sở thú thì đi đường này, đúng không?"], ["b", "不对，走那条路。", "Không đúng, đi đường kia."]] }] },
        strokes: ["车", "站"],
      },
      {
        id: "4", time: "唱一唱", zh: "我爱开公共汽车", tone: "wǒ ài kāi gōng gòng qì chē", title: "Bài hát của bác tài", say: "我爱开公共汽车。", place: "Hôm nay cả lớp làm bác tài xe buýt. Hát xong thì chơi trò tìm quy luật và Bingo!", image: img("scene-4"), book: "Sách trang 35 và 36", words: [], grammar: [], strokes: ["开"],
        song: { zh: "我爱开公共汽车", vi: "Bài hát: Tớ thích lái xe buýt", image: img("song-bus"), act: "Hát và làm bác tài: hai tay cầm vô lăng, bấm còi bíp bíp.", note: "Trong sách có hình xe buýt để tô: tô xe buýt màu bạn thích rồi hát.",
          lines: [["我爱车，我爱车，我爱开公共汽车。", "Tớ yêu xe, tớ yêu xe, tớ thích lái xe buýt.", "Cầm vô lăng"], ["老师啊，同学啊，你们坐好我再开。", "Thầy cô ơi, các bạn ơi, ngồi yên rồi tớ mới lái.", "Vẫy tay mời lên xe"], ["远的来，近的来，送你们去动物园。", "Ai ở xa, ai ở gần, lên xe tớ đưa đi sở thú.", "Chỉ xa rồi chỉ gần"], ["您走好，您玩好，我在车站等您来。", "Đi cẩn thận, chơi vui nhé, tớ chờ ở bến xe.", "Vẫy tay tạm biệt"]] },
        game: { zh: "宾果", vi: "Trò Bingo đường đến trường", image: img("game-bingo"),
          how: ["Mỗi bạn kẻ bảng ba ô nhân ba ô, vẽ vào mỗi ô một cách đi học hay một nơi: 公共汽车, 校车, 开车, 车站, 学校, 动物园…", "Cô đọc một câu, ví dụ 我坐公共汽车去学校。 Ai có ô đó thì khoanh lại.", "Khoanh đủ ba ô thẳng hàng thì hô to “Bingo!”."],
          say: [["我坐公共汽车去学校。", "Tớ đi xe buýt đến trường."], ["哥哥自己开车去学校。", "Anh tự lái xe đến trường."], ["我坐校车去学校。", "Tớ đi xe đưa đón đến trường."], ["我的学校很近。", "Trường tớ rất gần."], ["车站就在旁边。", "Bến xe ngay bên cạnh."], ["动物园有一点儿远。", "Sở thú hơi xa."]] },
      },
      {
        id: "5", time: "练一练", zh: "学校旁边", tone: "xué xiào páng biān", title: "Làm bài trong sách", say: "车站就在学校旁边。", place: "Xe buýt đỗ ở bến. Ngồi trên ghế chờ, làm bài kiểm tra trong sách.", image: img("scene-5"), book: "Sách trang 37", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi chọn câu trả lời. Câu 5 đến 8: đọc rồi chọn hình.", bank: [["A", img("test-a"), null, "xe buýt ở bến"], ["B", img("test-b"), null, "gấu trúc"], ["C", img("test-c"), null, "cô giáo và học sinh"], ["D", img("test-d"), null, "con đường trong rừng"]],
          items: [
            { kind: "abc", lines: [["a", "走这条路，对吗？"], ["b", "不对，你的车不能开进去。"], ["", "男的觉得走这条路对吗？"]], opts: ["不知道", "对", "不对"], a: "C", vi: "Đi đường này đúng không? Không đúng, xe của bạn không vào được.", why: "Bạn nam nói 不对." },
            { kind: "abc", lines: [["b", "我开车送你到车站吧。"], ["a", "时间还早，我坐公共汽车就可以。"], ["", "男的想送女的到哪儿？"]], opts: ["动物园", "车站", "学校"], a: "B", vi: "Tớ lái xe đưa cậu ra bến xe nhé. Còn sớm, tớ đi xe buýt là được.", why: "送你到车站: đưa ra bến xe." },
            { kind: "abc", lines: [["b", "学校到车站远吗？"], ["a", "很近，走5分钟就能到。"], ["", "女的觉得学校到车站远吗？"]], opts: ["很远", "很近", "不知道"], a: "B", vi: "Từ trường ra bến xe có xa không? Rất gần, đi bộ 5 phút là tới.", why: "Bạn nữ nói 很近." },
            { kind: "abc", lines: [["b", "那个商店远不远？我想去看看。"], ["a", "不远，就在学校旁边。"], ["", "商店在哪儿？"]], opts: ["学校前边", "学校后边", "学校旁边"], a: "C", vi: "Cửa hàng kia có xa không? Không xa, ngay cạnh trường.", why: "就在学校旁边." },
            { kind: "pick", lines: [["a", "您好，您知道去动物园的路吗？"], ["b", "知道。就在前边，再走5分钟就到了。"]], a: "D", vi: "Chào bác, bác biết đường đến sở thú không? Biết. Ngay phía trước, đi thêm 5 phút là tới.", why: "Hỏi đường: hình con đường." },
            { kind: "pick", lines: [["a", "你们怎么去动物园？"], ["b", "坐公共汽车。"]], a: "A", vi: "Các bạn đi sở thú bằng gì? Đi xe buýt.", why: "Hình A là xe buýt." },
            { kind: "pick", lines: [["a", "你见过大熊猫吗？"], ["b", "我在动物园见过，很可爱。"]], a: "B", vi: "Bạn từng thấy gấu trúc chưa? Tớ thấy ở sở thú rồi, đáng yêu lắm.", why: "Hình B là gấu trúc." },
            { kind: "pick", lines: [["a", "你妈妈旁边那个人是谁？"], ["b", "是她的学生。"]], a: "C", vi: "Người bên cạnh mẹ bạn là ai? Là học sinh của mẹ.", why: "Mẹ là cô giáo, bên cạnh là học sinh." },
          ] },
        tricky: [["ü", "yuǎn", "Tròn môi như “uy”, giọng xuống rồi lên.", "远"], ["j", "jìn", "Đọc gần như “chin”, không bật hơi, giọng rơi.", "近"], ["zh", "zhàn", "Cong lưỡi, đọc như “chan” nặng, giọng rơi.", "站"], ["q", "qì", "Bật hơi mạnh, giọng rơi.", "汽"]],
      },
    ],
    walk: { intro: "Lái xe buýt qua sáu bến. Nói đúng câu thì đón được một bạn lên xe.", got: "Đón được một bạn!", all: "Xe buýt đầy bạn rồi, xuất phát!", some: "Đón được {n} bạn rồi. Chạy thêm một vòng cho đủ sáu bến nhé.",
      stops: [
        { time: "1", vi: "Hỏi bạn mỗi ngày đi học bằng gì.", a: "你每天怎么去学校？", o: ["你每天几点去学校？", "你每天去哪儿？"] }, { time: "2", vi: "Tớ đi xe buýt đến trường.", a: "我坐公共汽车去学校。", o: ["我去学校坐公共汽车。", "我开公共汽车去学校。"] }, { time: "3", vi: "Trường của anh hơi xa.", a: "哥哥的学校有一点儿远。", o: ["哥哥的学校很近。", "哥哥的学校一点儿远。"] },
        { time: "4", vi: "Hỏi cho chắc: đi sở thú đường này đúng không?", a: "去动物园走这条路，对吗？", o: ["去动物园走这个路，对吗？", "动物园在哪儿？"] }, { time: "5", vi: "Hỏi bến xe ở đâu.", a: "车站在哪儿？", o: ["车站远吗？", "学校在哪儿？"] }, { time: "6", vi: "Bến xe ngay bên cạnh.", a: "车站就在旁边。", o: ["车站有一点儿远。", "车站就在学校。"] },
      ] },
    cando: [["Hỏi bạn đi học bằng gì", "你每天怎么去学校？"], ["Nói mình đi bằng gì", "我坐公共汽车去学校。"], ["Nói xa hay gần", "我的学校很近。"], ["Hỏi đường cho chắc", "去动物园走这条路，对吗？"], ["Nói chỗ ở ngay bên cạnh", "车站就在旁边。"]],
    questions: [
      mc("1", "Mary đi học bằng gì?", "坐公共汽车", ["开车", "坐校车"], "我坐公共汽车去学校。"), mc("1", "Ai tự lái xe đi học?", "哥哥", ["她", "妈妈"], "哥哥自己开车去学校。"), or("1", "Xếp câu: Tớ đi xe buýt đến trường.", ["我", "坐公共汽车", "去", "学校。"]), li("1", "近", "近", ["远", "开"]), tn("1", "远", "yuǎn", ["yuān", "yuàn"]),
      mc("2", "Đi sở thú thì đi đường này, đúng không?", "对，但是有一点儿远", ["不对", "不知道"]), mc("2", "Bến xe ở đâu?", "就在旁边", ["在学校", "很远"], "车站就在旁边。"), or("2", "Xếp câu: Bến xe ngay bên cạnh.", ["车站", "就在", "旁边。"]), li("2", "动物园", "动物园", ["车站", "学校"]), tn("2", "路", "lù", ["lū", "lú"]),
      mc("3", "Xe buýt hai tầng là gì?", "双层巴士", ["大巴车", "校车"]), mc("3", "Xe màu vàng đưa đón học sinh là gì?", "校车", ["公共汽车", "双层巴士"]), li("3", "车站", "车站", ["开车", "汽车"]), tn("3", "站", "zhàn", ["zhān", "zhǎn"]), tf("3", "我去学校坐公共汽车。 là câu đúng.", "Sai", "Cách đi đứng trước 去: 我坐公共汽车去学校。"),
      mc("4", "Trong bài hát, xe buýt đưa các bạn đi đâu?", "动物园", ["学校", "车站"], "送你们去动物园。"), mc("4", "Bác tài chờ mọi người ở đâu?", "车站", ["动物园", "学校"], "我在车站等您来。"), mc("4", "车站，开，车站，开，车站，___", "开", ["路", "对"]), li("4", "开", "开", ["来", "对"]), tf("4", "Bác tài nói: các bạn ngồi yên rồi bác mới lái.", "Đúng", "你们坐好我再开。"),
      mc("5", "你们怎么去动物园？", "坐公共汽车。", ["很近。", "不知道。"]), mc("5", "学校到车站远吗？", "很近，走5分钟就能到。", ["对，就在旁边。", "我坐公共汽车。"]), li("5", "学校旁边", "学校旁边", ["学校前边", "学校后边"]), tf("5", "“不对，你的车不能开进去” nghĩa là xe vào đường này được.", "Sai", "不对: không đúng, xe không vào được."),
    ],
    extraSay: [
      ...Object.keys(WHO).flatMap((a) => Object.keys(HOW).flatMap((b) => Object.keys(TO).map((c) => `${a}${b}去${c}。`))),
      "车站就在旁边。", "我的学校很近。", "哥哥的学校有一点儿远。", "动物园有一点儿远，你可以坐公共汽车。", "不对", "对了！",
      "公共汽车，动物园，车站，公共汽车，动物园，车站。", "动物园，车站，公共汽车，动物园，车站，公共汽车。", "车站，开，车站，开，车站，开。", "对，路，对，路，对，路。",
      "公共汽车", "校车", "大巴车", "双层巴士",
    ],
  };
})();
