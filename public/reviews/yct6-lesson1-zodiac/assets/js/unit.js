/* YCT 6 (YCT标准教程 6), Lesson 1: 我属猴。 with the book's Warm-up. All content of the review page and the presentation.
   Source: book pages 1–12 (Warm-up 1–4, Lesson 1 5–12), the vocabulary list, the translations, the test script and answers at the back of the book.
   For children of about 9 to 12. The unit's own games: play.js. The book gives no key for the Warm-up:
   the word chain, the sample answers, the sentences for the six pictures and the lines of the card are written for this page. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  const pick = (zh, a, vi, why) => ({ kind: "pick", lines: [["", zh]], a, vi, why });
  const two = (n, va, vb) => [["A", img(`pick-${n}a`), null, va], ["B", img(`pick-${n}b`), null, vb]];
  window.PCA_UNIT = {
    meta: {
      id: "yct6-lesson1-zodiac", course: "YCT 6", lesson: "Bài 1", kit: "yct", digits: true, tests: true,
      title: "我属猴。", titlePy: "Wǒ shǔ hóu", titleVi: "Tớ tuổi khỉ.", hero: "我属猴。", heroPy: "wǒ shǔ hóu",
      line: "Đêm Tết, sân nhà treo mười hai chiếc đèn lồng con giáp. Đèn của bạn là con gì?",
      about: "Khởi động với bảng hỏi bạn, chuỗi từ nối đuôi, chữ nhiều âm đọc và sáu tranh nói câu của YCT 5, rồi khen hai điều cùng lúc với 又……又……, nói tuổi con giáp với 属, tả trên cửa treo gì, tay cầm gì với 着, dùng 收到, 祝贺, 毕业, 初中 và 春节. Trang làm theo sân nhà đêm Tết: vòng đèn lồng mười hai con giáp, bài vè con giáp, chọn tranh đúng, thẻ giới thiệu bản thân, tin nhắn và bài kiểm tra trong sách.",
      theme: "#a21d4c", navLabel: "Dây đèn lồng", startLabel: "Vào sân nhà", home: "../../index.html",
    },
    design: { concept: "a courtyard home on Spring Festival night: plum sky, peony-pink walls, paper lanterns shaped like the zodiac animals", navigation: "a string of round lanterns; the lantern of the open part is lit", signature: "a ring of twelve zodiac lanterns: turn the year of birth and your animal lights up and says 我属……", fonts: ["Sansita Swashed", "LXGW WenKai GB", "Andika"], palette: ["#a21d4c", "#2b1445", "#fff3e6", "#ffb52e", "#1f7f6a"] },
    hero: { image: img("hero"), focus: "40% 35%" },
    /* the twelve animals in order: character, Vietnamese, picture, how to act it (Let's recognize, Let's chant, the landing) */
    zodiac: [["鼠", "chuột", "z-shu", "chụm tay trước miệng, gặm gặm"], ["牛", "trâu, bò", "z-niu", "đặt hai ngón trỏ lên đầu làm sừng"], ["虎", "hổ", "z-hu", "giơ hai bàn tay làm móng vuốt"], ["兔", "thỏ (người Việt là mèo)", "z-tu", "giơ hai tay lên đầu làm tai, nhảy nhẹ"], ["龙", "rồng", "z-long", "uốn hai tay bay lượn"], ["蛇", "rắn", "z-she", "áp hai bàn tay, uốn sang hai bên"],
      ["马", "ngựa", "z-ma", "nắm dây cương, phi nước đại"], ["羊", "dê, cừu", "z-yang", "cuộn hai tay bên tai làm sừng"], ["猴", "khỉ", "z-hou", "gãi đầu, che mắt nhìn xa"], ["鸡", "gà", "z-ji", "vỗ hai cánh tay"], ["狗", "chó", "z-gou", "chụm hai tay trước ngực, vẫy đuôi"], ["猪", "lợn", "z-zhu", "đẩy mũi lên, đi lạch bạch"]],
    lexicon: {
      /* earlier lessons */
      "我属猴": "wǒ shǔ hóu", "属": "shǔ", "猴": "hóu", "猴子": "hóu zi", "小猴子": "xiǎo hóu zi", "猴年": "hóu nián", "又": "yòu", "又……又……": "yòu yòu", "勇敢": "yǒng gǎn", "勇": "yǒng", "敢": "gǎn", "聪明": "cōng ming", "聪": "cōng", "另外": "lìng wài", "另": "lìng", "外": "wài",
      "收到": "shōu dào", "收": "shōu", "祝贺": "zhù hè", "祝": "zhù", "贺": "hè", "毕业": "bì yè", "毕": "bì", "业": "yè", "初中": "chū zhōng", "初中生": "chū zhōng shēng", "初": "chū", "信封": "xìn fēng", "信封里": "xìn fēng li", "封": "fēng", "信": "xìn", "一封信": "yì fēng xìn", "春节": "Chūn jié", "过春节": "guò Chūn jié", "春": "chūn", "节": "jié", "挂": "guà", "挂着": "guà zhe", "灯笼": "dēng long", "红灯笼": "hóng dēng long", "大灯笼": "dà dēng long", "灯": "dēng", "笼": "long", "节日": "jié rì", "日": "rì",
      "鼠": "shǔ", "牛": "niú", "虎": "hǔ", "老虎": "lǎo hǔ", "兔": "tù", "龙": "lóng", "蛇": "shé", "马": "mǎ", "羊": "yáng", "鸡": "jī", "狗": "gǒu", "小狗": "xiǎo gǒu", "猪": "zhū", "十二生肖": "shí èr shēng xiào", "小学毕业": "xiǎo xué bì yè", "上初中": "shàng chū zhōng", "小学": "xiǎo xué", "门上": "mén shang", "桌子上": "zhuō zi shang", "本子上": "běn zi shang", "杯子上": "bēi zi shang", "手里": "shǒu li", "着": "zhe", "写着": "xiě zhe", "画着": "huà zhe", "放着": "fàng zhe", "拿着": "ná zhe", "穿着": "chuān zhe", "戴着": "dài zhe",
      "小力": "Xiǎo lì", "明明": "Míng ming", "照的": "zhào de", "照片": "zhào piàn", "一张照片": "yì zhāng zhào piàn", "还有": "hái yǒu", "一只": "yì zhī", "这只": "zhè zhī", "红包": "hóng bāo", "包饺子": "bāo jiǎo zi", "还是": "hái shì", "既": "jì", "只要": "zhǐ yào", "就能": "jiù néng", "考得": "kǎo de", "很好": "hěn hǎo", "不但": "bú dàn", "而且": "ér qiě", "便宜": "pián yi", "方便": "fāng biàn", "先": "xiān", "然后": "rán hòu", "如果": "rú guǒ", "那么": "nà me", "长城": "Cháng chéng", "长大": "zhǎng dà", "头发": "tóu fa", "沙发": "shā fā", "睡觉": "shuì jiào", "觉得": "jué de", "暖和": "nuǎn huo", "教室": "jiào shì", "教汉语": "jiāo Hàn yǔ", "我和妈妈": "wǒ hé mā ma",
      "影子": "yǐng zi", "自己": "zì jǐ", "姓名": "xìng míng", "年龄": "nián líng", "属相": "shǔ xiàng", "年级": "nián jí", "爱好": "ài hào", "一句": "yí jù", "姐妹": "jiě mèi", "虫子": "chóng zi", "没事儿": "méi shì r", "把": "bǎ", "把它": "bǎ tā", "电梯": "diàn tī", "暑假": "shǔ jià", "习惯": "xí guàn", "打算": "dǎ suàn", "好吃": "hǎo chī", "尝尝": "cháng chang", "体育馆": "tǐ yù guǎn", "锻炼": "duàn liàn", "散步": "sàn bù", "发烧": "fā shāo", "肚子": "dù zi", "一样": "yí yàng", "跟": "gēn", "天天": "tiān tiān", "又大又好": "yòu dà yòu hǎo", "又高又漂亮": "yòu gāo yòu piào liang", "又唱又跳": "yòu chàng yòu tiào", "让": "ràng", "中": "zhōng", "过": "guò", "得": "de", "给它": "gěi tā", "数": "shǔ",
      "热身": "rè shēn", "读一读": "dú yi dú", "短文": "duǎn wén", "玩一玩": "wán yi wán", "练一练": "liàn yi liàn", "连一连": "lián yi lián", "说一说": "shuō yi shuō", "选一选": "xuǎn yi xuǎn", "写一写": "xiě yi xiě", "认一认": "rèn yi rèn", "听一听": "tīng yi tīng", "写拼音": "xiě pīn yīn", "组句": "zǔ jù",
    },
    cast: CAST(yueyue, david, mali, xingxing),
    lessons: [
      {
        id: "1", time: "热身", zh: "热身", tone: "rè shēn", title: "Khởi động", say: "你对什么感兴趣？", place: "Năm mới, sách mới! Hỏi ba bạn trong lớp, nối đuôi mười từ, đọc chữ hai âm rồi nhìn tranh nói câu.", image: img("scene-1"), book: "Sách trang 1 đến 4", words: [], grammar: [], strokes: [],
        pairTitle: "Hỏi ba bạn: tên, sở thích, thói quen, dự định", pairNote: "Kẻ bảng bốn cột như trong sách: 名字, 兴趣, 习惯, 打算. Hỏi ba bạn, ghi lại, rồi kể cho cả lớp. Câu trả lời ở đây chỉ là ví dụ.",
        pair: [["你叫什么名字？", "Bạn tên là gì?"], ["我叫月月。", "Tớ tên là Nguyệt Nguyệt."], ["你对什么感兴趣？", "Bạn thích gì?"], ["我对画画儿很感兴趣。", "Tớ rất thích vẽ."], ["你有什么好习惯？", "Bạn có thói quen tốt nào?"], ["我每天早上都跑步。", "Sáng nào tớ cũng chạy bộ."], ["周末你打算做什么？", "Cuối tuần bạn định làm gì?"], ["我打算和爸爸去爬山。", "Tớ định đi leo núi với bố."]],
        /* Let's say (book page 1): word, meaning, the sound of its last character, two words that do not fit */
        link: [["同学", "bạn học", "xué"], ["学习", "học tập", "xí", ["朋友", "老师"]], ["喜欢", "thích", "huān", ["高兴", "漂亮"]], ["欢迎", "chào mừng", "yíng", ["花园", "回家"]], ["影子", "cái bóng", "zi", ["眼睛", "一起"]], ["自己", "tự mình", "jǐ", ["知道", "时间"]], ["鸡蛋", "trứng gà", "dàn", ["今天", "七月"]], ["蛋糕", "bánh ngọt", "gāo", ["当然", "汤"]], ["高兴", "vui", "xìng", ["给", "可爱"]], ["姓名", "họ tên", "míng", ["先生", "想"]]],
        /* Let's write Pinyin (book page 2): one character, two readings; the dotted character is in ⟦ ⟧ */
        poly: [[["头⟦发⟧", "tóc", "fa"], ["沙⟦发⟧", "ghế sofa", "fā"], ["fa", "fā", "fà"]], [["方⟦便⟧", "tiện lợi", "biàn"], ["⟦便⟧宜", "rẻ", "pián"], ["biàn", "pián", "bián"]], [["⟦长⟧大", "lớn lên", "zhǎng"], ["⟦长⟧城", "Vạn Lý Trường Thành", "cháng"], ["cháng", "zhǎng", "zhàng"]], [["睡⟦觉⟧", "ngủ", "jiào"], ["⟦觉⟧得", "cảm thấy", "jué"], ["jué", "jiào", "jiāo"]], [["暖⟦和⟧", "ấm áp", "huo"], ["我⟦和⟧妈妈", "tớ và mẹ", "hé"], ["hé", "huo", "hè"]], [["⟦教⟧室", "phòng học", "jiào"], ["⟦教⟧汉语", "dạy tiếng Trung", "jiāo"], ["jiāo", "jiào", "jué"]]],
        match: { zh: "连一连", vi: "Nối câu với tranh", note: "Đọc từng câu của sách, rồi chọn bức tranh đúng.",
          bank: [["A", img("warm-glasses"), null, "bạn gái đeo kính, mặc áo trắng"], ["B", img("warm-friends"), null, "hai chị em cao bằng nhau"], ["C", img("warm-grandpa"), null, "ông đi dạo trong công viên"], ["D", img("warm-ill"), null, "bạn trai ôm bụng"], ["E", img("warm-gym"), null, "bạn trai tập trong nhà thể thao"]],
          items: [pick("我跟姐姐一样高。", "B", "Tớ cao bằng chị tớ.", "一样高: cao bằng nhau."), pick("我经常去体育馆锻炼身体。", "E", "Tớ hay đến nhà thể thao tập luyện.", "体育馆: nhà thể thao."), pick("她戴着眼镜，穿着白衣服。", "A", "Bạn ấy đeo kính, mặc áo trắng.", "戴着眼镜: đang đeo kính."), pick("我爷爷每天都去公园散步。", "C", "Ngày nào ông tớ cũng ra công viên đi dạo.", "散步: đi dạo."), pick("妈妈，我发烧了，肚子也很疼。", "D", "Mẹ ơi, con sốt rồi, bụng cũng đau lắm.", "肚子疼: đau bụng.")] },
        cards: { zh: "说一说", vi: "Nhìn tranh, dùng từ cho sẵn nói một câu", note: "Sách cho mỗi tranh một cặp từ của YCT 5. Tự nói một câu trước, rồi bấm “Xem lời nói” để so. Câu ở đây chỉ là ví dụ.",
          items: [
            { image: img("desc-1"), q: "1. 还是: số 6 hay số 9?", lines: [["yueyue", "这是6还是9？", "Đây là số 6 hay số 9?"], ["xingxing", "我也不知道！", "Tớ cũng không biết!"]] },
            { image: img("desc-2"), q: "2. 既……又……: kem đang giảm giá", lines: [["yueyue", "这儿的冰激凌怎么样？", "Kem ở đây thế nào?"], ["xingxing", "既好吃又便宜。", "Vừa ngon vừa rẻ."]] },
            { image: img("desc-3"), q: "3. 只要……就……: chăm học, bài được 100 điểm", lines: [["yueyue", "我怎么才能考得很好？", "Làm sao để tớ thi thật tốt?"], ["xingxing", "只要认真学习，就能考得很好。", "Chỉ cần chăm học là thi sẽ tốt."]] },
            { image: img("desc-4"), q: "4. 不但……而且……: ngồi tàu hỏa", lines: [["yueyue", "你为什么喜欢坐火车？", "Sao cậu thích đi tàu hỏa?"], ["xingxing", "坐火车不但便宜，而且很舒服。", "Đi tàu hỏa không những rẻ mà còn thoải mái."]] },
            { image: img("desc-5"), q: "5. 先……然后……: vé Thiên Tân đi Bắc Kinh, Bắc Kinh đi Thượng Hải", lines: [["yueyue", "你们打算去哪儿？", "Các cậu định đi đâu?"], ["xingxing", "我们先去北京，然后去上海。", "Bọn tớ đi Bắc Kinh trước, rồi đi Thượng Hải."]] },
            { image: img("desc-6"), q: "6. 如果……那么……: mơ đến Trường Thành", lines: [["yueyue", "如果去中国，你想去哪儿？", "Nếu đến Trung Quốc, cậu muốn đi đâu?"], ["xingxing", "如果去中国，那么我要去长城。", "Nếu đến Trung Quốc thì tớ sẽ đi Trường Thành."]] },
          ] },
      },
      {
        id: "2", time: "读一读", zh: "你喜欢什么动物", tone: "nǐ xǐ huan shén me dòng wù", title: "Bạn thích con gì?", say: "猴子又聪明又可爱。", place: "Trong công viên có cuộn đá khắc mười hai con giáp. Nguyệt Nguyệt chỉ con khỉ, David chỉ con hổ.", image: img("scene-2"), book: "Sách trang 5 và 6",
        dialogue: [["yueyue", "你喜欢什么动物？", "Cậu thích con vật nào?"], ["david", "我喜欢老虎。", "Tớ thích hổ."], ["yueyue", "为什么？", "Vì sao?"], ["david", "老虎又勇敢又漂亮。", "Hổ vừa dũng cảm vừa đẹp."], ["yueyue", "我喜欢猴子。", "Tớ thích khỉ."], ["david", "为什么？", "Vì sao?"], ["yueyue", "猴子又聪明又可爱。另外，我属猴。", "Khỉ vừa thông minh vừa đáng yêu. Với lại, tớ tuổi khỉ."], ["david", "我属虎！", "Tớ tuổi hổ!"]],
        words: [
          w("又……又……", "yòu yòu", "cấu trúc", "vừa … vừa …", "both … and …", "hựu … hựu …", "w-you", [["又大又好", "vừa to vừa tốt"], ["又高又漂亮", "vừa cao vừa đẹp"]]),
          w("勇敢", "yǒnggǎn", "tính từ", "dũng cảm", "brave", "dũng cảm", "w-yonggan", [["非常勇敢", "rất dũng cảm"], ["老虎很勇敢。", "Hổ rất dũng cảm."]]),
          w("聪明", "cōngming", "tính từ", "thông minh", "clever", "thông minh", "w-congming", [["又聪明又可爱", "vừa thông minh vừa đáng yêu"], ["你真聪明！", "Bạn thông minh thật!"]]),
          w("另外", "lìngwài", "liên từ", "ngoài ra, với lại", "besides", "lánh ngoại", "w-lingwai", [["我喜欢老虎，另外，我属虎。", "Tớ thích hổ, với lại, tớ tuổi hổ."]]),
          w("属", "shǔ", "động từ", "tuổi (con giáp)", "be born in the year of", "thuộc", "w-shu", [["我属猴。", "Tớ tuổi khỉ."], ["你属什么？", "Bạn tuổi con gì?"]]),
          w("猴子", "hóuzi", "danh từ", "con khỉ", "monkey", "hầu tử", "w-houzi", [["一只小猴子", "một con khỉ nhỏ"], ["猴子很聪明。", "Khỉ rất thông minh."]]),
        ],
        grammar: [
          { title: "又……又……: vừa … vừa …", formula: ["老虎", "又", "勇敢", "又", "漂亮"], image: img("w-you"), vi: "Một người hay vật có hai điều cùng lúc: đặt 又 trước mỗi điều. Trong mẫu này không cần 很.",
            arrows: [{ from: "老虎很勇敢，也很漂亮。", to: "老虎又勇敢又漂亮。", why: "Gộp hai điều lại bằng 又……又……." }, { from: "猴子又聪明可爱。", to: "猴子又聪明又可爱。", why: "Mỗi điều cần một chữ 又.", fix: true }, { from: "猴子又很聪明又很可爱。", to: "猴子又聪明又可爱。", why: "Sau 又 không dùng 很.", fix: true }],
            ex: [["老虎又勇敢又漂亮。", "Hổ vừa dũng cảm vừa đẹp."], ["他又累又饿。", "Anh ấy vừa mệt vừa đói."]], build: [["猴子", "khỉ"], ["又聪明", "vừa thông minh"], ["又可爱。", "vừa đáng yêu"]], buildVi: "Khỉ vừa thông minh vừa đáng yêu." },
          { title: "我属……: tuổi con gì", formula: ["我", "属", "猴"], image: img("w-shu"), vi: "Nói tuổi con giáp: người + 属 + con vật. Hỏi thì nói 你属什么？ Muốn nói thêm một điều nữa thì dùng 另外.",
            arrows: [{ from: "我是猴。", to: "我属猴。", why: "我是猴 nghĩa là “tớ là con khỉ”. Tuổi con giáp phải dùng 属.", fix: true }, { from: "我属猴。", to: "你属什么？", why: "Thay con vật bằng 什么 để hỏi." }, { from: "我喜欢猴子。", to: "我喜欢猴子，另外，我属猴。", why: "另外: nói thêm một lý do nữa." }],
            ex: [["你属什么？", "Cậu tuổi con gì?"], ["我属虎！", "Tớ tuổi hổ!"]] },
        ],
        pairTitle: "Hỏi tuổi con giáp của cả nhà bạn", pairNote: "Hỏi hai câu của sách: bạn tuổi con gì, người nhà bạn tuổi con gì? Câu trả lời ở đây chỉ là ví dụ.",
        pair: [["你属什么？", "Bạn tuổi con gì?"], ["我属马。", "Tớ tuổi ngựa."], ["你爸爸妈妈属什么？", "Bố mẹ bạn tuổi con gì?"], ["我爸爸属龙，我妈妈属蛇。", "Bố tớ tuổi rồng, mẹ tớ tuổi rắn."], ["你最喜欢什么动物？为什么？", "Bạn thích con vật nào nhất? Vì sao?"], ["我最喜欢小狗，因为小狗又聪明又可爱。", "Tớ thích chó con nhất, vì chó con vừa thông minh vừa đáng yêu."]],
        strokes: ["又", "明", "外"],
      },
      {
        id: "3", time: "短文", zh: "一只小猴子", tone: "yì zhī xiǎo hóu zi", title: "Lá thư của người bạn Trung Quốc", say: "姐姐拿着一只小猴子。", place: "Chị của Mary nhận được thư từ Trung Quốc. Trong phong bì còn có một tấm ảnh chụp ngày Tết.", image: img("scene-3"), book: "Sách trang 5 và 7", letter: "Đọc bài nói ngắn của Mary. Chạm vào từng câu để nghe. Câu hỏi của sách: 姐姐初中毕业了吗？",
        dialogue: [["mali", "今天，我姐姐收到了中国朋友的信。", "Hôm nay, chị tớ nhận được thư của người bạn Trung Quốc."], ["mali", "朋友祝贺她小学毕业，要上初中了。", "Bạn ấy chúc mừng chị tốt nghiệp tiểu học, sắp lên cấp hai."], ["mali", "信封里还有一张照片，是她在朋友家照的。", "Trong phong bì còn có một tấm ảnh, chụp ở nhà người bạn."], ["mali", "那天是中国猴年的春节，门上挂着红灯笼，", "Hôm đó là Tết năm con khỉ ở Trung Quốc, trên cửa treo đèn lồng đỏ,"], ["mali", "姐姐拿着朋友给她的节日礼物——一只小猴子！", "chị tớ cầm món quà Tết bạn tặng: một chú khỉ nhỏ!"]],
        words: [
          w("收到", "shōudào", "động từ", "nhận được", "receive", "thu đáo", "w-shoudao", [["收到礼物", "nhận được quà"], ["收到一封信", "nhận được một lá thư"]]),
          w("祝贺", "zhùhè", "động từ", "chúc mừng", "congratulate", "chúc hạ", "w-zhuhe", [["祝贺你！", "Chúc mừng bạn!"], ["祝贺你小学毕业！", "Chúc mừng bạn tốt nghiệp tiểu học!"]]),
          w("毕业", "bìyè", "động từ", "tốt nghiệp", "graduate", "tất nghiệp", "w-biye", [["小学毕业", "tốt nghiệp tiểu học"], ["我毕业了！", "Tớ tốt nghiệp rồi!"]]),
          w("初中", "chūzhōng", "danh từ", "cấp hai, trung học cơ sở", "junior high school", "sơ trung", "w-chuzhong", [["上初中", "lên cấp hai"], ["初中生", "học sinh cấp hai"], ["初中毕业", "tốt nghiệp cấp hai"]]),
          w("信封", "xìnfēng", "danh từ", "phong bì", "envelope", "tín phong", "w-xinfeng", [["信封里有一张照片。", "Trong phong bì có một tấm ảnh."]]),
          w("春节", "Chūnjié", "danh từ", "Tết âm lịch", "Spring Festival", "xuân tiết", "w-chunjie", [["春节快乐！", "Chúc mừng năm mới!"], ["过春节", "ăn Tết"]]),
          w("挂", "guà", "động từ", "treo", "hang", "quải", "w-gua", [["挂灯笼", "treo đèn lồng"], ["门上挂着灯笼。", "Trên cửa treo đèn lồng."]]),
          w("灯笼", "dēnglong", "danh từ", "đèn lồng", "lantern", "đăng lung", "w-denglong", [["红灯笼", "đèn lồng đỏ"], ["一个大灯笼", "một chiếc đèn lồng to"]]),
          w("节日", "jiérì", "danh từ", "ngày lễ, ngày Tết", "festival", "tiết nhật", "w-jieri", [["节日快乐", "chúc ngày lễ vui vẻ"], ["节日礼物", "quà ngày lễ"]]),
        ],
        grammar: [
          { title: "门上挂着红灯笼: ở đâu có treo gì", formula: ["门上", "挂", "着", "红灯笼"], image: img("w-gua"), vi: "Tả một nơi: nơi chốn đứng đầu, rồi động từ + 着, rồi đến đồ vật. 着 cho biết đồ vật vẫn đang ở đó.",
            arrows: [{ from: "门上有红灯笼。", to: "门上挂着红灯笼。", why: "挂着 nói rõ hơn 有: đèn đang được treo." }, { from: "在门上挂着红灯笼。", to: "门上挂着红灯笼。", why: "Nơi chốn đứng đầu câu, không cần 在.", fix: true }, { from: "门上挂着红灯笼。", to: "桌子上放着一个苹果。", why: "Đổi nơi, đổi động từ, giữ 着." }],
            ex: [["本子上写着小力。", "Trên vở có viết tên Tiểu Lực."], ["桌子上放着一个苹果。", "Trên bàn đặt một quả táo."]], build: [["门上", "trên cửa"], ["挂着", "treo"], ["红灯笼。", "đèn lồng đỏ"]], buildVi: "Trên cửa treo đèn lồng đỏ." },
          { title: "姐姐拿着一只小猴子: ai đang cầm, mặc gì", formula: ["姐姐", "拿", "着", "一只小猴子"], image: img("scene-3"), vi: "Tả một người: người + động từ + 着 + đồ vật. Hay dùng với 拿 (cầm), 穿 (mặc), 戴 (đeo).",
            arrows: [{ from: "姐姐拿一只小猴子。", to: "姐姐拿着一只小猴子。", why: "Thêm 着: đang cầm trên tay." }, { from: "姐姐拿着一只小猴子。", to: "他穿着一条白裤子。", why: "Đổi 拿 thành 穿: đang mặc." }, { from: "你手里拿着一本书。", to: "你手里拿着什么？", why: "Thay đồ vật bằng 什么 để hỏi." }],
            ex: [["姐姐拿着一只小猴子。", "Chị tớ cầm một chú khỉ nhỏ."], ["他穿着一条白裤子。", "Bạn ấy mặc quần trắng."]] },
          { title: "祝贺……: chúc mừng việc gì", formula: ["朋友", "祝贺", "她", "小学毕业"], image: img("w-zhuhe"), vi: "祝贺 dùng cho việc vui đã có: tốt nghiệp, thi đỗ. 祝 dùng cho lời chúc về sau: 祝你天天快乐！",
            arrows: [{ from: "祝贺你！", to: "祝贺你小学毕业！", why: "Thêm việc vui vào sau người." }, { from: "祝贺你天天快乐！", to: "祝你天天快乐！", why: "Lời chúc cho sau này thì dùng 祝.", fix: true }],
            ex: [["朋友祝贺她小学毕业。", "Bạn ấy chúc mừng chị tốt nghiệp tiểu học."]] },
        ],
        pairTitle: "Người Trung Quốc làm gì vào Tết?", pairNote: "Kể cho bạn bên cạnh điều bạn biết về Tết ở Trung Quốc, rồi so với Tết ở Việt Nam. Câu trả lời ở đây chỉ là ví dụ.",
        pair: [["春节的时候，中国人做什么？", "Tết đến, người Trung Quốc làm gì?"], ["他们挂红灯笼，包饺子。", "Họ treo đèn lồng đỏ, gói sủi cảo."], ["爷爷奶奶给孩子什么？", "Ông bà cho trẻ con cái gì?"], ["给孩子红包！", "Cho lì xì!"], ["春节的时候，我们也有红包！", "Tết đến chúng mình cũng có lì xì!"], ["我们也说：“春节快乐！”", "Chúng mình cũng nói: “Chúc mừng năm mới!”"]],
        strokes: ["节", "春", "收"],
      },
      {
        id: "4", time: "玩一玩", zh: "十二生肖", tone: "shí èr shēng xiào", title: "Mười hai con giáp", say: "鼠、牛、虎、兔、龙、蛇，马、羊、猴、鸡、狗、猪。", place: "Mười hai con vật, tám cặp tranh, một tấm thẻ và một tin nhắn chúc Tết.", image: img("scene-4"), book: "Sách trang 8, 9 và 10", words: [], grammar: [], strokes: ["马", "牛", "中", "日"],
        song: { zh: "十二生肖", vi: "Bài vè: Mười hai con giáp", image: img("scene-4"), act: "Mỗi bạn chọn một con giáp. Nghe đến tên con vật của mình thì lên trước lớp làm động tác.", note: "Đọc theo nhịp vỗ tay, sáu con một hơi. Lần sau đọc nhanh hơn.",
          lines: [["鼠、牛、虎，", "chuột, trâu, hổ,"], ["兔、龙、蛇，", "thỏ, rồng, rắn,"], ["马、羊、猴，", "ngựa, dê, khỉ,"], ["鸡、狗、猪。", "gà, chó, lợn."]] },
        match: { zh: "选一选", vi: "Chọn tranh đúng với câu", note: "Đọc câu, chọn tranh A hoặc B, rồi đọc to cả câu.",
          items: [
            { ...pick("本子上写着小力。", "A", "Trên vở có viết tên Tiểu Lực.", "Vở xanh ghi 小力."), own: two(1, "vở xanh của Tiểu Lực", "vở tím của Tiểu Hoa") },
            { ...pick("杯子上画着一只猫。", "B", "Trên cốc có vẽ một con mèo.", "Cốc bên phải vẽ mèo."), own: two(2, "cốc vẽ hổ", "cốc vẽ mèo") },
            { ...pick("她拿着一个本子。", "A", "Bạn ấy cầm một quyển vở.", "本子: quyển vở."), own: two(3, "bạn gái cầm vở", "bạn gái cầm cốc") },
            { ...pick("他穿着一条白裤子。", "B", "Bạn ấy mặc quần trắng.", "白裤子: quần trắng."), own: two(4, "quần xanh", "quần trắng") },
            { ...pick("门上挂着红灯笼。", "A", "Trên cửa treo đèn lồng đỏ.", "灯笼: đèn lồng."), own: two(5, "cửa treo đèn lồng", "cửa treo khỉ bông") },
            { ...pick("桌子上放着一个苹果。", "B", "Trên bàn đặt một quả táo.", "苹果: quả táo."), own: two(6, "bàn có chuối", "bàn có táo") },
            { ...pick("他又累又饿。", "A", "Anh ấy vừa mệt vừa đói.", "Anh leo núi mệt và nghĩ đến đồ ăn."), own: two(7, "anh leo núi", "anh đang ăn") },
            { ...pick("这只狗又可爱又漂亮。", "B", "Con chó này vừa đáng yêu vừa đẹp.", "狗: con chó."), own: two(8, "con khỉ", "con chó") },
          ] },
        /* Let's write (book page 10): the two messages, one blank at a time */
        chars: { note: "Tiểu Minh nhắn: 礼物收到了，又可爱又漂亮，谢谢！祝你猴年天天快乐！ Bạn ấy trả lời: 也祝你春节快乐！ Nhìn pinyin, viết chữ ra giấy rồi chọn chữ đúng.", tiles: ["收", "又", "祝", "猴", "节"],
          items: [{ t: "礼物___到了，谢谢！", py: "shōu", a: "收", vi: "Nhận được quà rồi, cảm ơn!" }, { t: "礼物___可爱又漂亮。", py: "yòu", a: "又", vi: "Món quà vừa đáng yêu vừa đẹp." }, { t: "礼物又可爱___漂亮。", py: "yòu", a: "又", vi: "Món quà vừa đáng yêu vừa đẹp." }, { t: "___你猴年天天快乐！", py: "zhù", a: "祝", vi: "Chúc bạn năm con khỉ ngày nào cũng vui!" }, { t: "祝你___年天天快乐！", py: "hóu", a: "猴", vi: "Chúc bạn năm con khỉ ngày nào cũng vui!" }, { t: "也祝你春___快乐！", py: "jié", a: "节", vi: "Cũng chúc bạn năm mới vui vẻ!" }] },
      },
      {
        id: "5", time: "练一练", zh: "祝贺你", tone: "zhù hè nǐ", title: "Làm bài trong sách", say: "祝贺你！", place: "Thắp nốt những chiếc đèn cuối cùng bằng bài kiểm tra trong sách.", image: img("scene-5"), book: "Sách trang 11 và 12", words: [], grammar: [], strokes: ["日"],
        test: { note: "Phần Nghe: nghe rồi chọn đúng hay sai với hình. Phần Đọc và phần Viết ở ngay dưới.",
          items: [
            { kind: "tf", image: img("test-1"), lines: [["xingxing", "这个冰激凌又好吃又便宜。"], ["yueyue", "是吗？我也尝尝。"]], a: "Đúng", vi: "Kem này vừa ngon vừa rẻ. Thế à? Tớ cũng nếm thử.", why: "Hình là bạn gái đang ăn kem." },
            { kind: "tf", image: img("test-2"), lines: [["yueyue", "她们都戴着一样的眼镜。"], ["xingxing", "因为她们是姐妹。"]], a: "Sai", vi: "Hai bạn ấy đều đeo kính giống nhau. Vì họ là chị em.", why: "Hai bạn trong hình không đeo kính." },
            { kind: "tf", image: img("test-3"), lines: [["yueyue", "你手里拿着什么？"], ["xingxing", "给明明的礼物。"]], a: "Đúng", vi: "Tay cậu đang cầm gì thế? Quà cho Minh Minh.", why: "Bạn trai cầm món quà sau lưng." },
            { kind: "tf", image: img("test-4"), lines: [["xingxing", "你为什么喜欢狗？"], ["yueyue", "因为狗又可爱又勇敢。"]], a: "Đúng", vi: "Sao cậu thích chó? Vì chó vừa đáng yêu vừa dũng cảm.", why: "Hình là bạn gái ôm chó." },
            { kind: "tf", image: img("test-5"), lines: [["yueyue", "她是你姐姐吗？"], ["xingxing", "是的，她快初中毕业了。"]], a: "Sai", vi: "Chị ấy là chị cậu à? Ừ, chị ấy sắp tốt nghiệp cấp hai rồi.", why: "Hình là một em bé ôm gấu trúc, chưa học cấp hai." },
          ] },
        gaps: [
          { lines: [["yueyue", "你看，门上挂___什么？"], ["xingxing", "一个红灯笼。"]], o: ["着", "得", "过"], a: "着", vi: "Cậu nhìn kìa, trên cửa treo gì thế? Một chiếc đèn lồng đỏ." },
          { lines: [["xingxing", "那些照片放哪儿了？"], ["yueyue", "在那个蓝色的___里，看见了吗？"]], o: ["节日", "信封", "电梯"], a: "信封", vi: "Mấy tấm ảnh đó để đâu rồi? Trong cái phong bì màu xanh kia, thấy chưa?" },
          { lines: [["xingxing", "___唱又跳的，什么事让你这么高兴啊？"], ["yueyue", "姐姐打电话说她明天回来。"]], o: ["还", "再", "又"], a: "又", vi: "Vừa hát vừa nhảy, chuyện gì mà cậu vui thế? Chị tớ gọi điện nói mai chị về." },
          { lines: [["yueyue", "今年什么时候过___？"], ["xingxing", "2月10号。"]], o: ["暑假", "春节", "节日"], a: "春节", vi: "Năm nay khi nào ăn Tết? Ngày 10 tháng 2." },
          { lines: [["yueyue", "啊！苹果里有个___。"], ["xingxing", "没事儿，把它给我，你吃香蕉吧。"]], o: ["猴子", "孩子", "虫子"], a: "虫子", vi: "Á! Trong táo có con sâu. Không sao, đưa nó cho tớ, cậu ăn chuối đi." },
        ],
        compose: [
          { w: ["猴年", "今年", "是"], a: ["今年是猴年。"], vi: "Năm nay là năm con khỉ." },
          { w: ["春节", "节日", "最喜欢", "我", "的", "是"], a: ["我最喜欢的节日是春节。", "春节是我最喜欢的节日。"], vi: "Ngày lễ tớ thích nhất là Tết." },
          { w: ["一张", "有", "照片", "信封里"], a: ["信封里有一张照片。"], vi: "Trong phong bì có một tấm ảnh." },
          { w: ["毕业", "小学", "已经", "我", "了"], a: ["我已经小学毕业了。"], vi: "Tớ đã tốt nghiệp tiểu học rồi." },
          { w: ["漂亮", "勇敢", "又", "老虎", "又"], a: ["老虎又漂亮又勇敢。", "老虎又勇敢又漂亮。"], vi: "Hổ vừa đẹp vừa dũng cảm." },
        ],
        tricky: [["sh", "shǔ", "sh uốn lưỡi, giọng xuống thấp rồi lên. Đọc sai thành shū là “quyển sách”.", "属"], ["c", "cōngming", "c đọc như “ch” thẳng lưỡi và bật hơi mạnh. Chữ 明 trong từ này đọc nhẹ.", "聪明"], ["zh", "zhùhè", "zh uốn lưỡi, không bật hơi. Cả hai giọng đều rơi.", "祝贺"], ["ch", "Chūnjié", "ch uốn lưỡi, bật hơi. Giọng đầu cao và bằng, giọng sau đi lên.", "春节"]],
      },
    ],
    walk: { intro: "Đi một vòng quanh sân nhà đêm Tết. Nói đúng câu thì một chiếc đèn lồng sáng lên.", got: "Đèn sáng rồi!", all: "Sáu chiếc đèn đều sáng. 春节快乐！", some: "Đã sáng {n} chiếc đèn. Đi thêm một vòng cho đủ sáu nhé.",
      stops: [
        { time: "1", vi: "Hỏi bạn thích con vật nào.", a: "你喜欢什么动物？", o: ["你属什么？", "什么动物喜欢你？"] }, { time: "2", vi: "Khen con hổ hai điều cùng lúc.", a: "老虎又勇敢又漂亮。", o: ["老虎又勇敢漂亮。", "老虎勇敢又漂亮又。"] }, { time: "3", vi: "Nói bạn tuổi khỉ.", a: "我属猴。", o: ["我是猴。", "我喜欢猴子。"] },
        { time: "4", vi: "Tả cửa nhà: có treo đèn lồng đỏ.", a: "门上挂着红灯笼。", o: ["门上挂过红灯笼。", "红灯笼挂着门上。"] }, { time: "5", vi: "Chúc mừng bạn tốt nghiệp tiểu học.", a: "祝贺你小学毕业！", o: ["祝你小学！", "你毕业祝贺小学！"] }, { time: "6", vi: "Chúc mọi người năm mới vui vẻ.", a: "春节快乐！", o: ["生日快乐！", "春节毕业！"] },
      ] },
    cando: [["Hỏi và nói thích con vật nào", "你喜欢什么动物？"], ["Khen hai điều cùng lúc", "猴子又聪明又可爱。"], ["Nói tuổi con giáp", "我属猴。"], ["Tả trên cửa treo gì, tay cầm gì", "门上挂着红灯笼。"], ["Chúc mừng bạn", "祝贺你小学毕业！"]],
    questions: [
      mc("1", "这儿的冰激凌既好吃又便宜。 nghĩa là gì?", "Kem ở đây vừa ngon vừa rẻ.", ["Kem ở đây ngon nhưng đắt.", "Kem ở đây không ngon."]), mc("1", "长城: chữ 长 đọc thế nào?", "cháng", ["zhǎng", "zhàng"], "长大 mới đọc là zhǎng."), mc("1", "只要认真学习，___能考得很好。", "就", ["还", "再"]), or("1", "Xếp câu: Tớ cao bằng chị tớ.", ["我", "跟姐姐", "一样", "高。"]), li("1", "打算", "打算", ["习惯", "兴趣"]),
      mc("2", "女孩儿属什么？", "属猴", ["属虎", "属马"], "另外，我属猴。"), mc("2", "大卫为什么喜欢老虎？", "因为老虎又勇敢又漂亮。", ["因为他属猴。", "因为老虎又聪明又可爱。"]), or("2", "Xếp câu: Khỉ vừa thông minh vừa đáng yêu.", ["猴子", "又聪明", "又可爱。"]), tf("2", "David tuổi hổ.", "Đúng", "我属虎！"), li("2", "勇敢", "勇敢", ["聪明", "另外"]), tn("2", "聪明", "cōngming", ["cóngming", "cōngmíng"]),
      mc("3", "姐姐初中毕业了吗？", "没有，她小学毕业了。", ["是的，她初中毕业了。", "没有，她要上小学。"], "朋友祝贺她小学毕业，要上初中了。"), mc("3", "信封里有什么？", "信和一张照片", ["一只小猴子", "一个红灯笼"]), mc("3", "门上挂___红灯笼。", "着", ["得", "过"]), or("3", "Xếp câu: Chị tớ cầm một chú khỉ nhỏ.", ["姐姐", "拿着", "一只", "小猴子。"]), li("3", "毕业", "毕业", ["祝贺", "节日"]), tn("3", "灯笼", "dēnglong", ["dènglong", "dēnglóng"]),
      mc("4", "Sau 虎 là con gì?", "兔", ["龙", "猪"]), mc("4", "Con cuối cùng trong mười hai con giáp là con gì?", "猪", ["狗", "鸡"]), mc("4", "杯子上___着一只猫。", "画", ["穿", "收"]), mc("4", "也祝你春___快乐！ (jié)", "节", ["中", "日"]), li("4", "羊", "羊", ["马", "牛"]), tf("4", "他又累又饿: anh ấy vừa mệt vừa đói.", "Đúng"),
      mc("5", "___唱又跳的，什么事让你这么高兴啊？", "又", ["还", "再"]), mc("5", "啊！苹果里有个___。", "虫子", ["猴子", "孩子"]), or("5", "Xếp câu: Năm nay là năm con khỉ.", ["今年", "是", "猴年。"]), or("5", "Xếp câu: Tớ đã tốt nghiệp tiểu học rồi.", ["我", "已经", "小学", "毕业了。"]), tf("5", "信封里有一张照片: trong phong bì có một món quà.", "Sai", "照片: tấm ảnh."),
    ],
    /* what the unit's games say (play.js): the zodiac ring, the word chain, the two readings, the card */
    extraSay: ["鼠", "牛", "虎", "兔", "龙", "蛇", "马", "羊", "猴", "鸡", "狗", "猪", "十二生肖", "你属什么？", "春节快乐！",
      "我属鼠。", "我属牛。", "我属虎。", "我属兔。", "我属龙。", "我属蛇。", "我属马。", "我属羊。", "我属猴。", "我属鸡。", "我属狗。", "我属猪。",
      "同学", "学习", "喜欢", "欢迎", "影子", "自己", "鸡蛋", "蛋糕", "高兴", "姓名", "头发", "沙发", "方便", "便宜", "长大", "长城", "睡觉", "觉得", "暖和", "我和妈妈", "教室", "教汉语",
      "很高兴认识你！", "你真聪明！", "礼物收到了，又可爱又漂亮，谢谢！祝你猴年天天快乐！"],
  };
})();
