/* YCT 3 (YCT标准教程 3), Lesson 6: 我能自己穿。 All content of the review page and the presentation. Source: book pages 28–32,
   test scripts p68, test answers p70, translations p65. For children of about 6 to 10. The unit's own games: play.js.
   Written for this page, not in the book: the Vietnamese, the chant 我能自己穿 (the lesson has no song), the four help cards,
   the morning jobs and the shoe game, the 4th match line, the extra practice questions and the answers to the match (the book gives none). */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  const JOB = { 穿衣服: "mặc áo", 穿鞋: "đi giày", 睡觉: "đi ngủ", 去学校: "đi học", 回家: "về nhà", 起床: "dậy" };
  window.PCA_UNIT = {
    meta: {
      id: "yct3-lesson6-dress-myself", course: "YCT 3", lesson: "Bài 6", kit: "yct", digits: true,
      title: "我能自己穿。", titlePy: "wǒ néng zìjǐ chuān", titleVi: "Tớ tự mặc được.", hero: "我能自己穿。", heroPy: "wǒ néng zì jǐ chuān",
      line: "Trời sáng rồi! Sáng nay em tự làm hết nhé. Chạm từng việc buổi sáng để nghe chị gái và em nói gì.",
      about: "Hỏi giúp bạn với 我帮你…，好不好？, nói mình tự làm được với 我能自己…, xin phép với 我能…吗？ và đáp 不能, hỏi đồ ở đâu với 在桌子下边. Trang làm theo một buổi sáng đi học: bốn việc buổi sáng, thử giày của cả nhà, truyện rết con đi giày và bài kiểm tra trong sách.",
      theme: "#a3166b", navLabel: "Dây phơi của bài", startLabel: "Dậy thôi!", home: "../../index.html",
    },
    design: { concept: "a sunny children's bedroom on a school morning; the landing is a clothesline holding the four morning jobs", navigation: "clothes hanging from pegs on a washing line", signature: "the four morning jobs: the big sister offers help, the little sister answers 我能自己…", fonts: ["Grandstander", "LXGW WenKai GB", "Andika"], palette: ["#a3166b", "#4a0a31", "#fbe9f2", "#ffc93c", "#1b9aaa"] },
    hero: { image: img("hero"), focus: "50% 30%" },
    lexicon: {
      /* earlier lessons */ "谢谢": "xiè xie", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "大": "dà", "家": "jiā", "学": "xué", "老": "lǎo", "师": "shī", "谢": "xiè", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "也": "yě", "一": "yī", "妈妈": "mā ma", "的": "de", "哪": "nǎ", "她": "tā", "吗": "ma", "想": "xiǎng", "十": "shí", "三": "sān", "六": "liù", "去": "qù", "看": "kàn", "在": "zài", "售货员": "shòu huò yuán", "件": "jiàn", "分": "fēn", "不大": "bú dà", "我们": "wǒ men", "他": "tā", "还": "hái", "和": "hé", "爸爸": "bà ba", "做": "zuò", "上": "shàng", "桌子上": "zhuō zi shang", "医生": "yī shēng", "桌": "zhuō", "读": "dú", "唱": "chàng", "弟弟": "dì di", "睡": "shuì", "说": "shuō", "要": "yào", "不要": "bú yào", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "觉": "jiào", "床": "chuáng", "了": "le", "来": "lái", "回": "huí", "可": "kě", "以": "yǐ", "月": "yuè", "服务员": "fú wù yuán", "早": "zǎo", "她们": "tā men", "同学们": "tóng xué men", "早上": "zǎo shang", "谁": "shéi", "事": "shì", "钟": "zhōng", "小猫": "xiǎo māo", "里边": "lǐ bian", "小狗": "xiǎo gǒu", "教": "jiào", "起": "qǐ", "试": "shì", "爸": "bà", "鱼": "yú", "步": "bù", "跑": "pǎo", "儿": "ér", "子": "zi", "什": "shén", "么": "me", "我的": "wǒ de", "你的": "nǐ de", "你看": "nǐ kàn", "校": "xiào", "姐": "jiě", "练": "liàn", "故事": "gù shi", "准": "zhǔn", "星": "xīng", "喜": "xǐ", "欢": "huān", "十分钟": "shí fēn zhōng", "去吗": "qù ma", "熊猫": "xióng māo", "三十分钟": "sān shí fēn zhōng", "程": "chéng", "标准": "biāo zhǔn", "不好": "bù hǎo", "连": "lián", "十分": "shí fēn", "妹": "mèi", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "弟": "dì", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "骆驼": "luò tuo", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "好了": "hǎo le", "做什么": "zuò shén me",
      "帮": "bāng", "帮助": "bāng zhù", "帮你": "bāng nǐ", "帮我": "bāng wǒ", "穿": "chuān", "能": "néng", "不能": "bù néng", "自己": "zì jǐ", "衣服": "yī fu", "鞋": "xié", "脚": "jiǎo",
      "起床": "qǐ chuáng", "妹妹": "mèi mei", "好不好": "hǎo bu hǎo", "太好了": "tài hǎo le", "下边": "xià bian", "上边": "shàng bian", "桌子": "zhuō zi", "椅子": "yǐ zi", "哪儿": "nǎr", "在哪儿": "zài nǎr",
      "跑步": "pǎo bù", "分钟": "fēn zhōng", "三十": "sān shí", "还要": "hái yào", "一起": "yì qǐ", "喂": "wèi", "想去": "xiǎng qù", "找": "zhǎo", "什么": "shén me", "睡觉": "shuì jiào", "呢": "ne",
      "小蜥蜴": "xiǎo xī yì", "蜥蜴": "xī yì", "小蜈蚣": "xiǎo wú gōng", "蜈蚣": "wú gōng", "可以": "kě yǐ", "看见": "kàn jiàn", "会": "huì", "做事": "zuò shì", "喜欢": "xǐ huan", "比": "bǐ", "哥哥": "gē ge",
      "里": "lǐ", "太": "tài", "下": "xià", "水": "shuǐ", "衣": "yī", "女": "nǚ", "自": "zì", "白": "bái", "日": "rì", "让": "ràng", "己": "jǐ", "边": "biān", "服": "fú", "回家": "huí jiā", "学校": "xué xiào", "去学校": "qù xué xiào",
      "说一说": "shuō yi shuō", "连一连": "lián yi lián", "小故事": "xiǎo gù shi", "读一读": "dú yi dú", "练一练": "liàn yi liàn", "唱一唱": "chàng yi chàng", "帮一帮": "bāng yi bāng", "寻宝": "xún bǎo", "试一试": "shì yi shì", "早上好": "zǎo shang hǎo",
    },
    cast: { ...{
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      jiejie: { zh: "姐姐", vi: "Chị gái", image: "../_cast/assets/img/face-yct-jiejie.webp", voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
      mama: { zh: "妈妈", vi: "Mẹ", image: "../_cast/assets/img/face-yct-mama.webp", voice: "zh-CN-XiaoxiaoNeural" },
      baba: { zh: "爸爸", vi: "Bố", image: "../_cast/assets/img/face-yct-baba.webp", voice: "zh-CN-YunjianNeural" },
      didi: { zh: "弟弟", vi: "Em trai", image: "../_cast/assets/img/face-yct-didi.webp", voice: "zh-CN-YunxiaNeural" },
      teacher: { zh: "老师", vi: "Cô giáo", image: "../_cast/assets/img/face-yct-teacher.webp", voice: "zh-CN-XiaoxiaoNeural" },
    }, xiyi: { zh: "小蜥蜴", vi: "Thằn lằn", voice: "zh-CN-YunxiaNeural" }, wugong: { zh: "小蜈蚣", vi: "Rết con", voice: "zh-CN-XiaoyiNeural" } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "妹妹，起床了", tone: "mèi mei, qǐ chuáng le", title: "Em tự mặc áo", say: "我能自己穿。", place: "Trời sáng rồi. Chị gái vào gọi em Nguyệt Nguyệt dậy đi học.", image: img("scene-1"), book: "Sách trang 28 và 29",
        dialogue: [["jiejie", "妹妹，起床了！我帮你穿衣服，好不好？", "Em ơi, dậy thôi! Chị giúp em mặc áo nhé?"], ["yueyue", "不，我能自己穿。", "Không ạ, em tự mặc được."], ["jiejie", "太好了！", "Giỏi quá!"]],
        words: [
          w("起床", "qǐchuáng", "động từ", "thức dậy, ra khỏi giường", "get up", "khởi sàng", "w-qichuang", [["妹妹，起床了！", "Em ơi, dậy thôi!"]]),
          w("帮", "bāng", "động từ", "giúp", "help", "bang", "w-bang", [["我帮你。", "Tớ giúp bạn."]], "Cũng nói 帮助 (bāngzhù): giúp đỡ."),
          w("穿", "chuān", "động từ", "mặc (áo), đi (giày)", "wear, put on", "xuyên", "w-chuan", [["穿衣服", "mặc áo"], ["穿鞋", "đi giày"]], "Áo và giày đều dùng 穿."),
          w("衣服", "yīfu", "danh từ", "quần áo", "clothes", "y phục", "w-yifu", [["穿衣服", "mặc áo"]], "服 đọc nhẹ, không có thanh."),
          w("自己", "zìjǐ", "đại từ", "tự mình", "oneself", "tự kỷ", "w-ziji", [["自己穿", "tự mặc"], ["我自己", "chính tớ"]]),
        ],
        grammar: [
          { title: "我帮你…，好不好？ Tớ giúp bạn nhé?", formula: ["我", "帮你", "穿衣服", "，好不好？"], image: img("scene-1"), vi: "Muốn giúp ai thì nói 我帮你 và việc mình giúp, rồi hỏi 好不好？ để xem bạn có muốn không.",
            arrows: [{ from: "我帮你。", to: "我帮你穿衣服，好不好？", why: "Thêm việc giúp và 好不好 để hỏi ý bạn." }, { from: "我你帮穿衣服。", to: "我帮你穿衣服。", why: "帮 đứng ngay sau 我.", fix: true }, { from: "我帮你穿衣服，好不好？", to: "我帮你穿鞋，好不好？", why: "Đổi việc muốn giúp." }],
            ex: [["好，谢谢！", "Vâng, cảm ơn!"], ["不，我能自己穿。", "Không, tớ tự mặc được."]], build: [["我", "tớ"], ["帮你", "giúp bạn"], ["穿衣服", "mặc áo"], ["，好不好？", "nhé"]], buildVi: "Tớ giúp bạn mặc áo nhé?" },
          { title: "我能自己 + việc: tớ tự … được", formula: ["我", "能", "自己", "穿"], image: img("w-ziji"), vi: "能 là “làm được”. 自己 là “tự mình”, đứng ngay trước việc làm.",
            arrows: [{ from: "我穿。", to: "我能自己穿。", why: "能: làm được. 自己: tự mình." }, { from: "我能穿自己。", to: "我能自己穿。", why: "自己 đứng trước việc làm.", fix: true }, { from: "我能自己穿。", to: "我能自己起床。", why: "Đổi việc khác." }],
            ex: [["我能自己穿衣服。", "Tớ tự mặc áo được."]], build: [["我", "tớ"], ["能", "được"], ["自己", "tự"], ["穿。", "mặc"]], buildVi: "Tớ tự mặc được." },
        ],
        game: { zh: "寻宝", vi: "Đi tìm thẻ từ", image: img("game-treasure"), how: ["Một bạn ra ngoài cửa. Cô giấu một thẻ từ ở đâu đó trong lớp.", "Bạn ấy vào tìm. Cả lớp cùng đọc từ trên thẻ.", "Bạn ấy đến gần thẻ thì cả lớp đọc to lên, đi xa thì đọc nhỏ lại."], say: [["帮助", "giúp đỡ"], ["穿", "mặc, đi"], ["能", "được"], ["自己", "tự mình"], ["衣服", "quần áo"], ["鞋", "giày"]] },
        strokes: ["穿", "帮"],
      },
      {
        id: "2", time: "读一读 2", zh: "你的鞋在哪儿", tone: "nǐ de xié zài nǎr", title: "Giày của chị", say: "我能穿你的鞋吗？", place: "Em muốn đi giày của chị. Giày của chị ở đâu nhỉ?", image: img("scene-2"), book: "Sách trang 29",
        dialogue: [["yueyue", "姐姐，你的鞋在哪儿？", "Chị ơi, giày của chị ở đâu?"], ["jiejie", "在桌子下边。", "Ở dưới gầm bàn."], ["yueyue", "我能穿你的鞋吗？", "Em đi giày của chị được không?"], ["jiejie", "不能。我的鞋大，你的脚小。", "Không được. Giày của chị to, chân em nhỏ."]],
        words: [
          w("鞋", "xié", "danh từ", "giày, dép", "shoes", "hài", "w-xie", [["我的鞋", "giày của tớ"], ["穿鞋", "đi giày"]]),
          w("能", "néng", "động từ", "có thể, được", "can", "năng", "w-neng", [["能。", "Được."], ["不能。", "Không được."]], "Trả lời câu hỏi có 能: được thì nói 能, không được thì nói 不能."),
          w("脚", "jiǎo", "danh từ", "bàn chân", "foot", "cước", "w-jiao", [["你的脚小。", "Chân em nhỏ."]]),
          w("下边", "xiàbian", "danh từ", "phía dưới", "under, below", "hạ biên", "w-xiabian", [["在桌子下边", "ở dưới gầm bàn"]], "边 ở đây đọc nhẹ."),
        ],
        grammar: [
          { title: "我能…吗？ Tớ … được không?", formula: ["我", "能", "穿你的鞋", "吗？"], image: img("scene-2"), vi: "Muốn hỏi mình có được làm gì không thì đặt 能 trước việc và 吗 ở cuối câu. Đáp 能 hoặc 不能.",
            arrows: [{ from: "我穿你的鞋。", to: "我能穿你的鞋吗？", why: "Thêm 能 và 吗 thành câu hỏi được không." }, { from: "我能穿你的鞋吗？", to: "不能。", why: "Không được thì đáp 不能." }, { from: "我能穿你的鞋吗？", to: "我能穿你的衣服吗？", why: "Đổi thứ muốn mặc." }],
            ex: [["能。", "Được."], ["不能。", "Không được."]], build: [["我", "em"], ["能", "được"], ["穿你的鞋", "đi giày của chị"], ["吗？", "không"]], buildVi: "Em đi giày của chị được không?" },
          { title: "在 + đồ vật + 下边: ở dưới …", formula: ["鞋", "在", "桌子", "下边"], image: img("w-xiabian"), vi: "Hỏi 在哪儿？ thì đáp 在, rồi đồ vật, rồi 下边.",
            arrows: [{ from: "你的鞋在哪儿？", to: "在桌子下边。", why: "Hỏi ở đâu, đáp chỗ." }, { from: "在下边桌子。", to: "在桌子下边。", why: "Đồ vật đứng trước, 下边 đứng sau.", fix: true }, { from: "在桌子下边。", to: "在椅子下边。", why: "Đổi chỗ khác." }],
            ex: [["在桌子下边。", "Ở dưới gầm bàn."]], build: [["在", "ở"], ["桌子", "cái bàn"], ["下边。", "phía dưới"]], buildVi: "Ở dưới gầm bàn." },
        ],
        strokes: ["能", "脚"],
      },
      {
        id: "3", time: "连一连", zh: "我能自己", tone: "wǒ néng zì jǐ", title: "Tự làm được không?", say: "我能自己穿衣服。", place: "Nối câu hỏi với câu đáp, rồi kể việc nào em tự làm được.", image: img("scene-3"), book: "Sách trang 30", words: [], strokes: ["自", "己"],
        grammar: [{ title: "我能自己… / 我不能自己…", formula: ["我", "不能", "自己", "去学校"], image: img("m-school"), vi: "Thêm 不 vào trước 能 là “không … được”.",
          arrows: [{ from: "我能自己去学校。", to: "我不能自己去学校。", why: "不能: không làm được." }, { from: "我能不自己穿。", to: "我不能自己穿。", why: "不 đứng ngay trước 能.", fix: true }, { from: "我能自己穿。", to: "我能自己穿衣服。", why: "Thêm thứ mình mặc." }],
          ex: [["我能自己穿衣服。", "Tớ tự mặc áo được."], ["我不能自己去学校。", "Tớ chưa tự đi học được."]] }],
        match: { zh: "连一连", vi: "Nối câu hỏi với câu đáp", note: "Đọc câu bên trái, tìm câu đáp hợp nhất. Câu 1 đến 3 trong sách, câu 4 trang làm thêm.", bank: [["A", null, "谢谢，我自己可以。", "Cảm ơn, tớ tự làm được."], ["B", null, "不能。", "Không được."], ["C", null, "在桌子下边。", "Ở dưới gầm bàn."], ["D", null, "能，我能自己穿。", "Được, tớ tự đi được."]],
          items: [{ kind: "pick", lines: [["", "我能穿你的衣服吗？"]], a: "B", vi: "Tớ mặc áo của bạn được không?", why: "Hỏi 能…吗 thì đáp 能 hoặc 不能." }, { kind: "pick", lines: [["", "你的鞋在哪儿？"]], a: "C", vi: "Giày của bạn ở đâu?", why: "Hỏi 在哪儿 thì đáp chỗ." }, { kind: "pick", lines: [["", "我帮你，好不好？"]], a: "A", vi: "Tớ giúp bạn nhé?", why: "Tự làm được thì cảm ơn và nói 我自己可以." }, { kind: "pick", lines: [["", "你能自己穿鞋吗？"]], a: "D", vi: "Bạn tự đi giày được không?", why: "Đáp 能 và nói lại cả câu." }] },
        maker: { zh: "说一说", vi: "Tớ tự làm được không?", note: "Theo bài “Let's color and say” trang 30. Chọn 能 hay 不能, rồi chọn việc. Nói to câu về chính em.",
          rows: [{ vi: "Được không?", opts: [["能", "能", "được"], ["不能", "不能", "không được"]] }, { vi: "Việc gì?", opts: [["穿衣服", "穿衣服", "mặc áo", img("m-clothes")], ["穿鞋", "穿鞋", "đi giày", img("m-shoes")], ["睡觉", "睡觉", "đi ngủ", img("c-sleep")], ["去学校", "去学校", "đi học", img("m-school")], ["回家", "回家", "về nhà", img("c-home")], ["起床", "起床", "dậy", img("m-bed")]] }],
          out: ([a, b]) => [`我${a}自己${b}。`, `Tớ ${a === "能" ? "" : "chưa "}tự ${JOB[b]} được.`] },
      },
      {
        id: "4", time: "小故事", zh: "我在穿鞋呢", tone: "wǒ zài chuān xié ne", title: "Rết con đi giày", say: "我在穿鞋呢！", place: "Thằn lằn rủ rết con đi chạy bộ. Nhưng rết con mãi chưa ra…", image: img("scene-4"), book: "Sách trang 31", strokes: ["鞋"],
        words: [
          w("跑步", "pǎobù", "động từ", "chạy bộ", "run, jog", "bào bộ", "w-paobu", [["我要去跑步。", "Tớ sắp đi chạy bộ."]], "Từ đã học ở bài 3."),
          w("分钟", "fēnzhōng", "danh từ", "phút", "minute", "phân chung", "w-fenzhong", [["三十分钟", "ba mươi phút"]]),
        ],
        grammar: [{ title: "在 + việc + 呢: đang … mà", formula: ["我", "在", "穿鞋", "呢"], image: img("story-3"), vi: "Ôn bài 3: đang làm gì thì nói 在 trước việc và 呢 ở cuối câu.",
          arrows: [{ from: "你在做什么？", to: "我在穿鞋呢！", why: "Hỏi đang làm gì, đáp 在 + việc + 呢." }, { from: "我穿鞋在呢。", to: "我在穿鞋呢。", why: "在 đứng trước việc, 呢 ở cuối.", fix: true }, { from: "我在穿鞋呢。", to: "我在睡觉呢。", why: "Đổi việc đang làm." }],
          ex: [["你在睡觉吗？", "Bạn đang ngủ à?"], ["我在穿鞋呢！", "Tớ đang đi giày mà!"]] }],
        story: { zh: "我在穿鞋呢！", vi: "Tớ đang đi giày mà!", note: "Đọc truyện rồi đóng vai thằn lằn và rết con.", ask: "Rết con có rất nhiều chân. Vì sao bạn ấy cần thêm ba mươi phút? Hôm nay em sẽ giúp ai, giúp việc gì?",
          pics: [
            { image: img("story-1"), vi: "Thằn lằn gọi điện rủ đi chạy bộ", lines: [["xiyi", "喂，我要去跑步，你想和我一起去吗？", "A lô, tớ sắp đi chạy bộ, cậu muốn đi cùng tớ không?"], ["wugong", "想去。", "Muốn chứ."], ["xiyi", "好，我去找你。", "Được, tớ đến tìm cậu."]] },
            { image: img("story-2"), vi: "Thằn lằn gõ cửa nhà rết con", lines: [["xiyi", "好了吗？", "Xong chưa?"], ["wugong", "还要三十分钟。", "Còn ba mươi phút nữa."]] },
            { image: img("story-3"), vi: "Thằn lằn đợi mãi", lines: [["xiyi", "你在做什么？在睡觉吗？", "Cậu đang làm gì thế? Đang ngủ à?"], ["wugong", "我在穿鞋呢！", "Tớ đang đi giày mà!"]] },
            { image: img("story-4"), vi: "Rết con với rất nhiều đôi giày", lines: [["xiyi", "我帮你穿，好不好？", "Tớ giúp cậu đi nhé?"], ["wugong", "不，我能自己穿。", "Không, tớ tự đi được."]] },
          ] },
        cards: { zh: "帮一帮", vi: "Hôm nay giúp ai?", note: "Sách hỏi: hôm nay em giúp cô giáo hay bạn bè việc gì? Nhìn hình, hai bạn đóng vai. Nói xong hãy mở ra để so.",
          items: [
            { image: img("card-1"), q: "Em trai loay hoay mãi không đi được giày.", lines: [["jiejie", "弟弟，我帮你穿鞋，好不好？", "Em ơi, chị giúp em đi giày nhé?"], ["didi", "好，谢谢姐姐！", "Vâng, em cảm ơn chị!"]] },
            { image: img("card-2"), q: "Cô giáo ôm một chồng sách cao.", lines: [["a", "老师，我帮您，好不好？", "Cô ơi, em giúp cô nhé?"], ["teacher", "好，谢谢你！", "Ừ, cô cảm ơn em!"]] },
            { image: img("card-3"), q: "Bạn tìm mãi không thấy cuốn sách.", lines: [["b", "我帮你找，好不好？", "Tớ giúp cậu tìm nhé?"], ["a", "太好了，谢谢！", "Tốt quá, cảm ơn cậu!"]] },
            { image: img("card-4"), q: "Bạn đang tự mặc áo khoác.", lines: [["a", "我帮你穿衣服，好不好？", "Tớ giúp cậu mặc áo nhé?"], ["b", "不，我能自己穿。", "Không cần, tớ tự mặc được."]] },
          ] },
        song: { zh: "我能自己穿", vi: "Vè buổi sáng", image: img("song-morning"), act: "Vừa đọc vừa làm động tác dậy, mặc áo, đi giày.", note: "Bài vè này trang soạn thêm từ các câu trong bài (sách không có bài hát ở bài 6). Một bạn làm mẹ hỏi, cả lớp đáp.",
          lines: [["起床了，起床了！", "Dậy thôi, dậy thôi!"], ["我能自己穿衣服。", "Tớ tự mặc áo được."], ["穿鞋了，穿鞋了！", "Đi giày thôi, đi giày thôi!"], ["我能自己穿鞋。", "Tớ tự đi giày được."], ["我帮你，好不好？", "Mẹ giúp con nhé?", "Một bạn làm mẹ"], ["不，不，我能自己穿！", "Không, không, con tự làm được!", "Cả lớp đáp"]] },
      },
      {
        id: "5", time: "练一练", zh: "你看见我的鞋了吗", tone: "nǐ kàn jiàn wǒ de xié le ma", title: "Làm bài trong sách", say: "我能自己穿。", place: "Mặc áo, đi giày xong rồi. Ngồi vào bàn làm bài kiểm tra trong sách nào.", image: img("scene-5"), book: "Sách trang 32", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi nhìn hình, đúng hay sai? Câu 5 đến 8: trong sách là điền một chữ vào chỗ trống; ở đây chọn câu có chữ đúng, A, B hay C.",
          items: [
            { kind: "tf", lines: [["", "我会自己穿衣服了。"]], image: img("test-1"), a: "Đúng", vi: "Tớ biết tự mặc áo rồi.", why: "Bạn gái đang tự cài cúc áo." }, { kind: "tf", lines: [["", "他可以帮助妈妈做事了。"]], image: img("test-2"), a: "Đúng", vi: "Bạn ấy giúp được mẹ làm việc rồi.", why: "Bạn nhỏ đang cầm chổi quét nhà giúp." },
            { kind: "tf", lines: [["", "她们喜欢穿妈妈的鞋。"]], image: img("test-3"), a: "Sai", vi: "Các bạn ấy thích đi giày của mẹ.", why: "Các bạn ấy đang để chân trần, không đi giày của mẹ." }, { kind: "tf", lines: [["", "哥哥的鞋比我的鞋大。"]], image: img("test-4"), a: "Đúng", vi: "Giày của anh to hơn giày của tớ.", why: "Đôi giày to đứng cạnh đôi giày nhỏ." },
            { kind: "abc", read: true, lines: [["a", "你看见我的鞋了吗？"]], opts: ["在椅子里边。", "在椅子太边。", "在椅子下边。"], a: "C", vi: "Bạn thấy giày của tớ không? Ở dưới ghế.", why: "下边: phía dưới." },
            { kind: "abc", read: true, lines: [["b", "妈妈，我自己穿。"]], opts: ["起床了，来，穿水服。", "起床了，来，穿衣服。", "起床了，来，穿女服。"], a: "B", vi: "Dậy rồi, nào, mặc áo vào. Mẹ ơi, con tự mặc.", why: "衣服: quần áo." },
            { kind: "abc", read: true, lines: [["b", "你和谁一起去？"]], opts: ["我自己去。", "我白己去。", "我日己去。"], a: "A", vi: "Bạn đi với ai? Tớ tự đi.", why: "自己: tự mình." },
            { kind: "abc", read: true, lines: [["b", "你自己穿。"]], opts: ["你让帮我穿吗？", "你能帮我穿吗？", "你脚帮我穿吗？"], a: "B", vi: "Bạn giúp tớ mặc được không? Bạn tự mặc đi.", why: "能…吗: được không." },
          ] },
        tricky: [["ch", "chuān", "Uốn lưỡi, bật hơi mạnh, gần như “chuan”, giọng cao và bằng.", "穿"], ["z", "zì", "Đầu lưỡi chạm răng, như “chư” không uốn lưỡi, giọng rơi xuống.", "自"], ["j", "jiǎo", "Gần như “chi-eo” đọc liền, không bật hơi, giọng xuống rồi lên.", "脚"], ["x", "xié", "Lưỡi chạm răng dưới, đọc “xi-ê” liền nhau, giọng đi lên.", "鞋"]],
      },
    ],
    walk: { intro: "Chị gái phơi sáu món đồ trên dây. Trả lời đúng thì lấy được một món để mặc.", got: "Lấy được một món đồ!", all: "Đủ sáu món! Em tự mặc đồ xong rồi!", some: "Được {n} món rồi. Đi lại một vòng để đủ sáu món nhé.",
      stops: [
        { time: "1", vi: "Muốn giúp em mặc áo. Nói thế nào?", a: "我帮你穿衣服，好不好？", o: ["我能穿你的衣服吗？", "你的衣服在哪儿？"] }, { time: "2", vi: "Em tự mặc được, không cần giúp.", a: "不，我能自己穿。", o: ["好，谢谢！", "在桌子下边。"] }, { time: "3", vi: "Hỏi chị: giày của chị ở đâu?", a: "你的鞋在哪儿？", o: ["你的鞋大吗？", "我能穿你的鞋吗？"] },
        { time: "4", vi: "Giày ở dưới gầm bàn.", a: "在桌子下边。", o: ["在桌子上边。", "在椅子下边。"] }, { time: "5", vi: "Giày của chị to, chân em nhỏ. Em đi được không?", a: "不能。", o: ["能。", "太好了！"] }, { time: "6", vi: "Thằn lằn hỏi rết con đang làm gì.", a: "我在穿鞋呢！", o: ["我在睡觉呢！", "我去找你。"] },
      ] },
    cando: [["Hỏi xem mình giúp bạn được không", "我帮你，好不好？"], ["Nói mình tự làm được", "我能自己穿。"], ["Hỏi đồ vật ở đâu và trả lời", "在桌子下边。"], ["Hỏi mình được làm gì không", "我能穿你的鞋吗？"], ["Nói việc mình chưa tự làm được", "我不能自己去学校。"]],
    questions: [
      mc("1", "Chị gái muốn làm gì?", "帮妹妹穿衣服", ["和妹妹一起跑步", "找妹妹的鞋"], "Chị nói: 我帮你穿衣服，好不好？"), li("1", "自己", "自己", ["衣服", "起床"]), tn("1", "穿", "chuān", ["chuán", "chuàn"]), or("1", "Xếp câu: Tớ tự mặc được.", ["我", "能", "自己", "穿。"]), tf("1", "Em gái để chị giúp mặc áo.", "Sai", "Em nói: 不，我能自己穿。"),
      mc("2", "Giày của chị ở đâu?", "在桌子下边。", ["在椅子下边。", "在桌子上边。"]), li("2", "鞋", "鞋", ["脚", "能"]), tn("2", "脚", "jiǎo", ["jiāo", "jiào"]), or("2", "Xếp câu: Em đi giày của chị được không?", ["我", "能", "穿", "你的鞋", "吗？"]), tf("2", "Em gái đi vừa giày của chị.", "Sai", "Chị nói: 不能。我的鞋大，你的脚小。"),
      mc("3", "我帮你，好不好？ Tự làm được thì đáp thế nào?", "谢谢，我自己可以。", ["在桌子下边。", "你的鞋在哪儿？"]), mc("3", "“Tớ chưa tự đi học được.” là câu nào?", "我不能自己去学校。", ["我能自己去学校。", "我能不自己去学校。"]), li("3", "不能", "不能", ["不好", "不要"]), tn("3", "能", "néng", ["něng", "nèng"]), tf("3", "Hỏi 我能穿你的衣服吗？ có thể đáp 不能。", "Đúng", "Hỏi 能…吗 thì đáp 能 hoặc 不能."),
      mc("4", "Rết con đang làm gì?", "穿鞋", ["睡觉", "跑步"], "Rết nói: 我在穿鞋呢！"), mc("4", "Thằn lằn rủ rết con đi đâu?", "去跑步", ["去学校", "回家"], "喂，我要去跑步…"), li("4", "跑步", "跑步", ["睡觉", "起床"]), or("4", "Xếp câu: Tớ đang đi giày mà!", ["我", "在", "穿鞋", "呢！"]), tf("4", "Rết con cần thêm ba mươi phút nữa.", "Đúng", "还要三十分钟。"),
      mc("5", "你看见我的鞋了吗？ 在椅子___边。", "下", ["里", "太"], "在椅子下边。"), mc("5", "起床了，来，穿___服。", "衣", ["水", "女"], "穿衣服。"), mc("5", "你和谁一起去？ 我___己去。", "自", ["白", "日"], "我自己去。"), li("5", "衣服", "衣服", ["一起", "自己"]),
    ],
    morning: [["m-bed", "起床", "Dậy", "妹妹，起床了！", "Em ơi, dậy thôi!", "好！我能自己起床。", "Vâng! Em tự dậy được."], ["m-clothes", "穿衣服", "Mặc áo", "我帮你穿衣服，好不好？", "Chị giúp em mặc áo nhé?", "不，我能自己穿。", "Không ạ, em tự mặc được."],
      ["m-shoes", "穿鞋", "Đi giày", "我帮你穿鞋，好不好？", "Chị giúp em đi giày nhé?", "不，我能自己穿。", "Không ạ, em tự đi được."], ["m-school", "去学校", "Đi học", "我和你一起去学校，好不好？", "Chị đi học cùng em nhé?", "好，我们一起去！", "Vâng, mình cùng đi!"]],
    shoes: [["s-baba", "baba", "爸爸", "Bố", 1.5, "不能。我的鞋大，你的脚小。", "Không được. Giày của bố to, chân con nhỏ."], ["s-jiejie", "jiejie", "姐姐", "Chị", 1.25, "不能。我的鞋大，你的脚小。", "Không được. Giày của chị to, chân em nhỏ."],
      ["s-xingxing", "xingxing", "星星", "Tinh Tinh", 1, "能！我的鞋不大，也不小。", "Được! Giày của tớ không to cũng không nhỏ."], ["s-didi", "didi", "弟弟", "Em trai", .72, "不能。我的鞋小，你的脚大。", "Không được. Giày của em nhỏ, chân chị to."]],
    extraSay: ["妹妹，起床了！", "好！我能自己起床。", "我帮你穿衣服，好不好？", "不，我能自己穿。", "我帮你穿鞋，好不好？", "我和你一起去学校，好不好？", "好，我们一起去！", "太好了！", "我能穿你的鞋吗？", "不能。我的鞋大，你的脚小。", "能！我的鞋不大，也不小。", "不能。我的鞋小，你的脚大。"],
  };
})();
