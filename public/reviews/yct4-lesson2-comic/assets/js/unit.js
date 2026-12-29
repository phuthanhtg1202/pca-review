/* YCT 4 (YCT标准教程 4), Lesson 2: 你学汉语多长时间了？ All content of the review page and the presentation. Source: book pages 8–12,
   test scripts and answers at the back of the book. For children of about 6 to 10. The unit's own game: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct4-lesson2-comic", course: "YCT 4", lesson: "Bài 2", kit: "yct", digits: true,
      title: "你学汉语多长时间了？", titlePy: "Nǐ xué Hànyǔ duō cháng shíjiān le", titleVi: "Bạn học tiếng Trung bao lâu rồi?", hero: "你学汉语多长时间了？", heroPy: "nǐ xué hàn yǔ duō cháng shí jiān le",
      line: "Thêm từng nửa tiếng rồi nghe người máy đổi ra phút.",
      about: "Hỏi làm việc gì bao lâu rồi với 多长时间了, nói nửa với 半, hỏi 难不难, đổi giờ ra phút: 一个半小时是90分钟. Trang làm theo một cuốn truyện tranh: người máy đổi giờ, bài hát đi học, bảng tự kể việc học và cuộc thi làm toán của 孙悟空 với siêu nhân.",
      theme: "#b81d66", navLabel: "Các khung truyện", startLabel: "Mở truyện", home: "../../index.html",
    },
    design: { concept: "a superhero comic book about learning Chinese", navigation: "tilted comic panels", signature: "the robot turns hours and half hours into minutes", fonts: ["Bangers", "LXGW WenKai GB", "Andika"], palette: ["#b81d66", "#15152b", "#fff6cf", "#ffd92e", "#1fa3d8"] },
    hero: { image: img("hero"), focus: "50% 30%" },
    lexicon: {
      /* earlier lessons */ "翻": "fān", "不客气": "bú kè qi", "你们": "nǐ men", "大家": "dà jiā", "老师": "lǎo shī", "再见": "zài jiàn", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "我": "wǒ", "吃": "chī", "大": "dà", "学": "xué", "老": "lǎo", "师": "shī", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "天": "tiān", "是": "shì", "很": "hěn", "一": "yī", "几": "jǐ", "请": "qǐng", "妈妈": "mā ma", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "一个": "yí gè", "两个": "liǎng gè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "三": "sān", "五": "wǔ", "六": "liù", "今天": "jīn tiān", "今": "jīn", "会": "huì", "真": "zhēn", "去": "qù", "些": "xiē", "怎么": "zěn me", "买": "mǎi", "机": "jī", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "店": "diàn", "学校": "xué xiào", "能": "néng", "售货员": "shòu huò yuán", "少": "shǎo", "商店": "shāng diàn", "分": "fēn", "不太": "bú tài", "这个": "zhè ge", "我们": "wǒ men", "他": "tā", "还": "hái", "和": "hé", "爸爸": "bà ba", "没有": "méi yǒu", "岁": "suì", "做": "zuò", "饭": "fàn", "他们": "tā men", "上": "shàng", "到": "dào", "医生": "yī shēng", "唱": "chàng", "弟弟": "dì di", "对": "duì", "小朋友": "xiǎo péng yǒu", "好不好": "hǎo bu hǎo", "不想": "bù xiǎng", "姐姐": "jiě jie", "觉": "jiào", "知": "zhī", "高": "gāo", "下": "xià", "了": "le", "来": "lái", "热": "rè", "四": "sì", "月": "yuè", "问题": "wèn tí", "服务员": "fú wù yuán", "年": "nián", "都": "dōu", "字": "zì", "她们": "tā men", "同学们": "tóng xué men", "北": "běi", "京": "jīng", "时": "shí", "没关系": "méi guān xi", "哥哥": "gē ge", "妹妹": "mèi mei", "事": "shì", "钟": "zhōng", "小猫": "xiǎo māo", "小狗": "xiǎo gǒu", "间": "jiān", "思": "si", "就": "jiù", "有时": "yǒu shí", "意思": "yì si", "教": "jiào", "起": "qǐ", "快": "kuài", "得": "de", "色": "sè", "鱼": "yú", "步": "bù", "跑": "pǎo", "跑步": "pǎo bù", "儿": "ér", "每": "měi", "三岁": "sān suì", "跳": "tiào", "舞": "wǔ", "长": "cháng", "两年": "liǎng nián", "客气": "kè qi", "半个": "bàn gè", "什": "shén", "么": "me", "习": "xí", "校": "xiào", "练": "liàn", "片": "piàn", "故事": "gù shi", "懂了": "dǒng le", "讲": "jiǎng", "准": "zhǔn", "星": "xīng", "欢": "huān", "汉": "hàn", "关": "guān", "听说": "tīng shuō", "十分钟": "shí fēn zhōng", "卡": "kǎ", "关系": "guān xì", "熊猫": "xióng māo", "五个": "wǔ gè", "三个": "sān gè", "意": "yì", "瓜": "guā", "商": "shāng", "不比": "bù bǐ", "长时间": "cháng shí jiān", "程": "chéng", "学好": "xué hǎo", "拍": "pāi", "棒": "bàng", "道": "dào", "多少分": "duō shao fēn", "练一练": "liàn yi liàn", "太长了": "tài cháng le", "空": "kōng", "标准": "biāo zhǔn", "不好": "bù hǎo", "半小时": "bàn xiǎo shí", "丽": "lì", "十分": "shí fēn", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "怎": "zěn", "骆驼": "luò tuo", "长了": "cháng le", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "我看看": "wǒ kàn kan", "四个": "sì gè", "西": "xī",
      "时间": "shí jiān", "多长时间": "duō cháng shí jiān", "有时间": "yǒu shí jiān", "时间长": "shí jiān cháng", "半": "bàn", "一年半": "yì nián bàn", "半年": "bàn nián", "一个半": "yí gè bàn", "难": "nán", "不难": "bù nán", "难不难": "nán bu nán", "读": "dú", "小时": "xiǎo shí", "题": "tí", "懂": "dǒng", "不懂": "bù dǒng", "分钟": "fēn zhōng", "觉得": "jué de", "听": "tīng", "说": "shuō", "写字": "xiě zì", "写": "xiě", "不太难": "bú tài nán", "汉语": "hàn yǔ", "多少": "duō shao", "什么": "shén me", "同学": "tóng xué", "问": "wèn", "哪儿": "nǎ r", "一起": "yì qǐ", "学习": "xué xí", "有意思": "yǒu yì si", "没问题": "méi wèn tí", "真棒": "zhēn bàng", "也": "yě", "快来吧": "kuài lái ba", "欢迎": "huān yíng", "孙悟空": "sūn wù kōng", "超人": "chāo rén", "天上": "tiān shang", "飞": "fēi", "比": "bǐ", "比飞": "bǐ fēi", "不比飞": "bù bǐ fēi", "做题": "zuò tí", "不到": "bú dào", "不是": "bú shì", "两个半": "liǎng gè bàn", "怎么读": "zěn me dú", "知道": "zhī dào", "绿色": "lǜ sè", "绿": "lǜ", "还有": "hái yǒu", "一半": "yí bàn", "西瓜": "xī guā", "真热": "zhēn rè", "不会": "bú huì", "看看": "kàn kan", "跳舞": "tiào wǔ", "很快": "hěn kuài", "就能": "jiù néng", "学会": "xué huì", "北京": "běi jīng", "三年": "sān nián", "这些": "zhè xiē", "真的": "zhēn de", "每个": "měi gè", "问问": "wèn wen", "高老师": "gāo lǎo shī", "您": "nín", "下课": "xià kè", "吃饭": "chī fàn", "每天": "měi tiān", "请你": "qǐng nǐ", "机器人": "jī qì rén", "你真棒": "nǐ zhēn bàng", "太难了": "tài nán le", "学了": "xué le", "几点": "jǐ diǎn", "唱一唱": "chàng yi chàng", "有意思了": "yǒu yì si le", "半个小时": "bàn gè xiǎo shí",
    },
    cast: { ...{
      teacher: { zh: "老师", vi: "Cô giáo", image: "../_cast/assets/img/face-yct-teacher.webp", voice: "zh-CN-XiaoxiaoNeural" },
      mali: { zh: "玛丽", vi: "Mary", image: "../_cast/assets/img/face-yct-mali.webp", voice: "zh-CN-XiaoyiNeural" },
      david: { zh: "大卫", vi: "David", image: "../_cast/assets/img/face-yct-david.webp", voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
    }, robot: { zh: "机器人", vi: "Người máy", image: img("face-robot"), voice: "zh-CN-YunjianNeural" }, wukong: { zh: "孙悟空", vi: "Tôn Ngộ Không", voice: "zh-CN-YunxiaNeural" }, chaoren: { zh: "超人", vi: "Siêu nhân", voice: "zh-CN-YunjianNeural" } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "一年半了", tone: "yì nián bàn le", title: "Mary học bao lâu rồi?", say: "你学汉语多长时间了？", place: "Tập 1: Cô giáo gặp Mary sau giờ học. Cô có một câu hỏi bí mật.", image: img("scene-1"), book: "Sách trang 8 và 9",
        dialogue: [["teacher", "你学汉语多长时间了？", "Em học tiếng Trung bao lâu rồi?"], ["mali", "一年半了。", "Một năm rưỡi rồi ạ."], ["teacher", "你觉得汉语难不难？", "Em thấy tiếng Trung khó không?"], ["mali", "听、说、读不太难，写字很难。", "Nghe, nói, đọc không khó lắm, viết chữ thì rất khó ạ."]],
        words: [
          w("时间", "shíjiān", "danh từ", "thời gian", "time", "thời gian", "w-shijian", [["时间长", "thời gian dài"], ["有时间", "có thời gian"]]),
          w("半", "bàn", "số từ", "nửa, rưỡi", "half", "bán", "w-ban", [["半年", "nửa năm"], ["一个半", "một cái rưỡi"]]),
          w("难", "nán", "tính từ", "khó", "difficult", "nan", "w-nan", [["不难", "không khó"], ["太难了", "khó quá"]]),
          w("读", "dú", "động từ", "đọc", "to read", "độc", "w-du", [["请你读", "mời bạn đọc"], ["读和写", "đọc và viết"]]),
        ],
        grammar: [
          { title: "……多长时间了？: bao lâu rồi?", formula: ["你", "学汉语", "多长时间", "了"], image: img("w-shijian"), vi: "Hỏi việc gì đã được bao lâu thì để 多长时间了 ở cuối. Trả lời cũng để thời gian ở cuối.",
            arrows: [{ from: "你多长时间学汉语了？", to: "你学汉语多长时间了？", why: "Hỏi bao lâu thì hỏi ở cuối câu.", fix: true }, { from: "你学汉语多长时间了？", to: "我学汉语一年半了。", why: "Thay 多长时间 bằng 一年半." }],
            ex: [["我学汉语一年半了。", "Tớ học tiếng Trung một năm rưỡi rồi."]], build: [["你", "bạn"], ["学汉语", "học tiếng Trung"], ["多长时间", "bao lâu"], ["了？", "rồi"]], buildVi: "Bạn học tiếng Trung bao lâu rồi?" },
          { title: "难不难: khó hay không khó?", formula: ["汉语", "难", "不", "难"], image: img("w-nan"), vi: "Nói từ đó hai lần, ở giữa có 不, thế là thành câu hỏi. Không cần 吗 nữa.",
            arrows: [{ from: "汉语难吗？", to: "汉语难不难？", why: "Hai câu hỏi giống nhau." }, { from: "汉语难不难吗？", to: "汉语难不难？", why: "Đã có 难不难 thì bỏ 吗.", fix: true }],
            ex: [["你觉得汉语难不难？", "Bạn thấy tiếng Trung khó không?"]], build: [["你", "bạn"], ["觉得", "thấy"], ["写字", "viết chữ"], ["难不难？", "khó không"]], buildVi: "Bạn thấy viết chữ khó không?" },
        ],
        game: { zh: "拍卡片", vi: "Trò đập thẻ", how: ["Xếp thẻ từ mới của bài lên bàn.", "Thầy cô đọc một từ, ai đập đúng thẻ nhanh nhất thì được giữ thẻ.", "Người thắng đọc từ cho cả lớp chơi tiếp."], say: [["时间", "thời gian"], ["半年", "nửa năm"], ["太难了", "khó quá"], ["请你读", "mời bạn đọc"]] },
        strokes: ["半", "读"],
      },
      {
        id: "2", time: "读一读 2", zh: "一个半小时", tone: "yí gè bàn xiǎo shí", title: "Người máy giỏi toán", say: "一个半小时是90分钟。", place: "Tập 2: David ôm đầu trước bài toán. May quá, người máy tới rồi!", image: img("scene-2"), book: "Sách trang 8 và 9",
        dialogue: [["david", "这个题我不懂。", "Bài này tớ không hiểu."], ["robot", "什么题？", "Bài nào?"], ["david", "一个小时是60分钟，一个半小时是30分钟吗？", "Một tiếng là 60 phút, vậy một tiếng rưỡi là 30 phút à?"], ["robot", "不是，一个半小时是90分钟。", "Không phải, một tiếng rưỡi là 90 phút."]],
        words: [
          w("小时", "xiǎoshí", "danh từ", "tiếng, giờ đồng hồ", "hour", "tiểu thời", "w-xiaoshi", [["一个小时", "một tiếng"], ["一个半小时", "một tiếng rưỡi"]]),
          w("题", "tí", "danh từ", "bài, câu hỏi", "question", "đề", "w-ti", [["这个题", "bài này"], ["什么题？", "bài nào?"]]),
          w("懂", "dǒng", "động từ", "hiểu", "to understand", "đổng", "w-dong", [["不懂", "không hiểu"], ["懂了吗？", "hiểu chưa?"]]),
        ],
        grammar: [
          { title: "半 đứng ở đâu?", formula: ["一个", "半", "小时"], image: img("w-ban"), vi: "Nửa tiếng: 半个小时. Một tiếng rưỡi: 一个半小时. 半 nằm giữa 个 và 小时.",
            arrows: [{ from: "一个小时半", to: "一个半小时", why: "Khác tiếng Việt: 半 đứng trước 小时.", fix: true }, { from: "一个小时", to: "半个小时", why: "Chỉ có nửa tiếng thì 半 đứng đầu." }, { from: "一年半", to: "一个半小时", why: "年 không cần 个, nên 半 đứng cuối." }],
            ex: [["一个半小时是90分钟。", "Một tiếng rưỡi là 90 phút."]], build: [["一个", "một"], ["半小时", "tiếng rưỡi"], ["是", "là"], ["90分钟。", "90 phút"]], buildVi: "Một tiếng rưỡi là 90 phút." },
        ],
        match: { vi: "Nối câu với câu trả lời", note: "Đọc câu, rồi chọn câu trả lời.", bank: [["A", null, "什么题？", "Bài nào?"], ["B", null, "对，不难。", "Đúng, không khó."], ["C", null, "不是，是210分钟。", "Không phải, là 210 phút."]],
          items: [{ kind: "pick", lines: [["", "三个半小时是90分钟吗？"]], a: "C", vi: "Ba tiếng rưỡi là 90 phút à?", why: "3 tiếng là 180 phút, thêm 30 phút." }, { kind: "pick", lines: [["", "学汉语不难，对吗？"]], a: "B", vi: "Học tiếng Trung không khó, đúng không?", why: "对: đúng." }, { kind: "pick", lines: [["", "这个题我不懂。"]], a: "A", vi: "Bài này tớ không hiểu.", why: "Hỏi lại xem bài nào." }] },
        strokes: ["小", "时"],
      },
      {
        id: "3", time: "唱一唱", zh: "一起学汉语", tone: "yì qǐ xué hàn yǔ", title: "Cùng học, cùng hát", say: "一起学习有意思。", place: "Tập 3: Cả lớp hát vang. Nghe, nói, đọc, viết, bạn nào giỏi việc gì?", image: img("scene-3"), book: "Sách trang 9 và 10", words: [], grammar: [], strokes: ["难", "学"],
        song: { zh: "一起学习有意思", vi: "Học cùng nhau thật vui", image: img("song-1"), note: "Chia hai nhóm: một nhóm hỏi, một nhóm trả lời.", act: "Nhóm 1 hỏi, nhóm 2 trả lời.",
          lines: [["同学好，我问你，", "Chào các bạn, tớ hỏi này,"], ["你们在哪儿学汉语？", "các bạn học tiếng Trung ở đâu?"], ["在学校，学汉语，", "Ở trường, học tiếng Trung,"], ["一起学习有意思。", "học cùng nhau thật vui.", "khoác vai"], ["学汉语，难不难？", "Học tiếng Trung khó không?"], ["多长时间你学习？", "Bạn học bao lâu rồi?"], ["我学了，一年半，", "Tớ học được một năm rưỡi,"], ["听说读写没问题。", "nghe nói đọc viết đều ổn.", "chỉ tai, miệng, mắt, tay"], ["你真棒，你真棒，", "Bạn giỏi quá, bạn giỏi quá,", "giơ ngón cái"], ["我也想来学汉语。", "tớ cũng muốn đến học tiếng Trung."], ["快来吧，欢迎你，", "Đến nhanh đi, hoan nghênh bạn,", "vẫy tay"], ["一起学习有意思。", "học cùng nhau thật vui."]] },
        maker: { zh: "我学汉语", vi: "Kể việc học của mình", note: "Chọn ba ô cho đúng với bạn. Hỏi thêm các bạn trong nhóm rồi viết thành danh sách tặng thầy cô.",
          rows: [{ vi: "Học bao lâu rồi", opts: [["半年", "半年", "nửa năm"], ["一年", "一年", "một năm"], ["一年半", "一年半", "một năm rưỡi"]] }, { vi: "Mỗi ngày học", opts: [["三十分钟", "三十分钟", "30 phút"], ["一个小时", "一个小时", "một tiếng"], ["一个半小时", "一个半小时", "một tiếng rưỡi"]] }, { vi: "Thấy thế nào", opts: [["不难", "不难", "không khó"], ["很难", "很难", "rất khó"], ["很有意思", "很有意思", "rất vui"]] }],
          out: ([a, b, c]) => [`我学汉语${a}了，每天学${b}，我觉得汉语${c}。`, `Tớ học tiếng Trung ${{ "半年": "nửa năm", "一年": "một năm", "一年半": "một năm rưỡi" }[a]} rồi, mỗi ngày học ${{ "三十分钟": "30 phút", "一个小时": "một tiếng", "一个半小时": "một tiếng rưỡi" }[b]}, tớ thấy tiếng Trung ${{ "不难": "không khó", "很难": "rất khó", "很有意思": "rất vui" }[c]}.`] },
      },
      {
        id: "4", time: "讲故事", zh: "孙悟空和超人", tone: "sūn wù kōng hé chāo rén", title: "Tôn Ngộ Không đấu siêu nhân", say: "今天不比飞，比做题。", place: "Tập 4: Hai người hùng bay giỏi như nhau. Hôm nay họ thi thứ khác!", image: img("scene-4"), book: "Sách trang 11", words: [], grammar: [], strokes: ["飞", "天"],
        story: { zh: "孙悟空和超人", vi: "Tôn Ngộ Không và siêu nhân", note: "Đọc truyện theo cặp, rồi đóng vai.", ask: "Tôn Ngộ Không nói chưa tới một phút. Vì sao? Vì trong truyện Tây Du Ký, một ngày trên trời dài bằng một năm dưới đất!",
          pics: [{ image: img("story-1"), vi: "Hai người hùng chào nhau", lines: [["", "这是孙悟空和超人。", "Đây là Tôn Ngộ Không và siêu nhân."]] }, { image: img("story-2"), vi: "Bay trên trời", lines: [["", "他们都能在天上飞。", "Họ đều biết bay trên trời."]] }, { image: img("story-3"), vi: "Cầm tờ đề", lines: [["", "今天不比飞，比做题。", "Hôm nay không thi bay, thi làm bài."]] }, { image: img("story-4"), vi: "Đọc đề", lines: [["", "五个半小时是多少分钟？", "Năm tiếng rưỡi là bao nhiêu phút?"]] }, { image: img("story-5"), vi: "Giơ đáp án", lines: [["wukong", "不到1分钟。", "Chưa tới một phút."], ["chaoren", "150分钟。", "150 phút."]] }, { image: img("story-6"), vi: "Cả hai há hốc miệng", lines: [["", "是330分钟。", "Là 330 phút."]] }] },
      },
      {
        id: "5", time: "练一练", zh: "做题", tone: "zuò tí", title: "Tập cuối: làm bài", say: "这个题不难。", place: "Tập cuối! Bạn là siêu nhân làm bài. Giải cứu tám câu trong sách nhé.", image: img("scene-5"), book: "Sách trang 12", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe, hình đúng hay sai? Câu 5 đến 8: đọc rồi chọn hình.", bank: [["A", img("test-a"), null, "hai bạn ngồi đọc sách ngoài trời"], ["B", img("test-b"), null, "bạn trai giơ ba ngón tay"], ["C", img("test-c"), null, "hai thầy trò ăn cơm"], ["D", img("test-d"), null, "bạn trai ôm đầu bên chồng sách"]],
          items: [
            { kind: "tf", lines: [["b", "这个字怎么读？你知道吗？"], ["a", "知道，这是“绿色”的“绿”。"]], image: img("test-1"), a: "Đúng", vi: "Chữ này đọc thế nào? Bạn biết không? Biết, đây là chữ 绿 trong 绿色.", why: "Hai người đang học chữ." }, { kind: "tf", lines: [["b", "真热，还有西瓜吗？"], ["a", "还有一半。"]], image: img("test-2"), a: "Sai", vi: "Nóng quá, còn dưa hấu không? Còn một nửa.", why: "Hình là cả quả dưa, không phải một nửa." }, { kind: "tf", lines: [["b", "老师，这个题我不会。"], ["a", "我看看。"]], image: img("test-3"), a: "Đúng", vi: "Cô ơi, bài này em không biết làm. Để cô xem.", why: "Cô giáo đang giúp bạn trai." }, { kind: "tf", lines: [["b", "跳舞难不难？"], ["a", "不难，我很快就能学会。"]], image: img("test-4"), a: "Đúng", vi: "Nhảy múa khó không? Không khó, tớ học nhanh lắm.", why: "Hai bạn đang múa." },
            { kind: "pick", lines: [["a", "你来北京多长时间了？"], ["b", "三年了。"]], a: "B", vi: "Bạn đến Bắc Kinh bao lâu rồi? Ba năm rồi.", why: "Bạn trai giơ ba ngón tay." }, { kind: "pick", lines: [["a", "这些题真的很难吗？"], ["b", "每个题都很难，我不懂。"]], a: "D", vi: "Mấy bài này khó thật à? Bài nào cũng khó, tớ không hiểu.", why: "Bạn trai ôm đầu." }, { kind: "pick", lines: [["a", "你会做这个题吗？"], ["b", "我也不会，这个题太难了，我们一起去问问老师吧。"]], a: "A", vi: "Bạn biết làm bài này không? Tớ cũng không biết, bài này khó quá, mình cùng đi hỏi thầy nhé.", why: "Hai bạn cùng xem một bài." }, { kind: "pick", lines: [["a", "高老师，我们一起吃饭吧，您几点下课？"], ["b", "好，我11点半下课。"]], a: "C", vi: "Thầy Cao ơi, mình cùng đi ăn nhé, mấy giờ thầy tan học? Được, 11 rưỡi thầy tan.", why: "Hai người đang ăn cơm." },
          ] },
        tricky: [["sh", "shí", "Uốn lưỡi, đọc “sứ” rồi đi lên.", "时"], ["n", "nán", "Đọc “nán”, giọng đi lên. Đừng đọc “lán”.", "难"], ["b", "bàn", "Đọc “pan” không bật hơi, giọng đi xuống mạnh.", "半"], ["d", "dǒng", "Đọc gần như “tủng”, giọng xuống rồi lên.", "懂"]],
      },
    ],
    walk: { intro: "Lật qua sáu trang truyện. Nói đúng câu thì trang sau mới mở.", got: "Lật trang!", all: "Đọc hết truyện rồi! Bạn là người hùng tiếng Trung.", some: "Bạn đã lật {n} trang. Đọc lại một lượt cho đủ sáu trang nhé.",
      stops: [
        { time: "1", vi: "Hỏi bạn học tiếng Trung bao lâu rồi.", a: "你学汉语多长时间了？", o: ["你几点学汉语？", "你多长时间学汉语了？"] }, { time: "2", vi: "Bạn học một năm rưỡi rồi.", a: "一年半了。", o: ["半年了。", "一个半小时了。"] }, { time: "3", vi: "Hỏi tiếng Trung có khó không.", a: "汉语难不难？", o: ["汉语难不难吗？", "汉语好不好？"] },
        { time: "4", vi: "Bạn không hiểu bài này.", a: "这个题我不懂。", o: ["这个题不难。", "这个题我会。"] }, { time: "5", vi: "Một tiếng rưỡi là 90 phút.", a: "一个半小时是90分钟。", o: ["一个小时半是90分钟。", "半个小时是90分钟。"] }, { time: "6", vi: "Rủ bạn cùng đi hỏi thầy cô.", a: "我们一起去问问老师吧。", o: ["老师问我们。", "我不想问老师。"] },
      ] },
    cando: [["Hỏi bao lâu rồi", "你学汉语多长时间了？"], ["Nói đã học bao lâu", "我学汉语一年半了。"], ["Hỏi khó không", "汉语难不难？"], ["Nói một tiếng rưỡi", "一个半小时"], ["Nói mình không hiểu", "这个题我不懂。"]],
    questions: [
      mc("1", "Mary học tiếng Trung bao lâu rồi?", "一年半", ["半年", "两年"]), mc("1", "Mary thấy việc gì rất khó?", "写字", ["听", "读"], "听、说、读不太难，写字很难。"), or("1", "Xếp câu: Bạn học tiếng Trung bao lâu rồi?", ["你", "学汉语", "多长时间", "了？"]), li("1", "时间", "时间", ["分钟", "小时"]), tn("1", "难", "nán", ["nān", "nàn"]),
      mc("2", "半个小时是多少分钟？", "30分钟", ["60分钟", "15分钟"]), mc("2", "两个半小时是多少分钟？", "150分钟", ["250分钟", "120分钟"], "2 tiếng là 120 phút, thêm 30 phút."), or("2", "Xếp câu: Bài này tớ không hiểu.", ["这个题", "我", "不懂。"]), li("2", "一个半小时", "一个半小时", ["半个小时", "一个小时"]), tn("2", "懂", "dǒng", ["dōng", "dòng"]),
      mc("3", "你们在哪儿学汉语？", "在学校", ["在天上", "在商店"]), tf("3", "听说读写 là nghe, nói, đọc, viết.", "Đúng"), or("3", "Xếp câu: Học cùng nhau rất vui.", ["一起", "学习", "有意思。"]), li("3", "没问题", "没问题", ["没关系", "不客气"]), tn("3", "读", "dú", ["dū", "dù"]),
      mc("4", "孙悟空和超人今天比什么？", "比做题", ["比飞", "比跑步"]), mc("4", "五个半小时是多少分钟？", "330分钟", ["150分钟", "300分钟"]), tf("4", "Siêu nhân làm đúng.", "Sai", "超人说150分钟。"), or("4", "Xếp câu: Họ đều biết bay trên trời.", ["他们", "都能", "在天上", "飞。"]),
      mc("5", "你来北京多长时间了？", "三年了。", ["三点了。", "我三岁。"]), li("5", "太难了", "太难了", ["不太难", "太长了"]), mc("5", "Còn một nửa quả dưa.", "西瓜还有一半。", ["西瓜没有了。", "我买了一个西瓜。"]), or("5", "Xếp câu: Mình cùng đi hỏi cô giáo nhé.", ["我们", "一起", "去问问", "老师吧。"]), tf("5", "“不难” là không khó.", "Đúng"),
    ],
    extraSay: [...["一", "两", "三", "四", "五", "六"].map((n, i) => `${n}个小时是${(i + 1) * 60}分钟。`), ...["半个小时", "一个半小时", "两个半小时", "三个半小时", "四个半小时", "五个半小时"].map((t, i) => `${t}是${i * 60 + 30}分钟。`), "半个小时是多少分钟？", "两个半小时是多少分钟？", "三个半小时是多少分钟？", "五个半小时是多少分钟？"],
  };
})();
