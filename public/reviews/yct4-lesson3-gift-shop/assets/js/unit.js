/* YCT 4 (YCT标准教程 4), Lesson 3: 早上八点半就开门。 All content of the review page and the presentation. Source: book pages 13–17,
   test scripts, translations and answers at the back of the book. For children of about 8 to 11. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  const U = window.PCA_UNIT = {
    meta: {
      id: "yct4-lesson3-gift-shop", course: "YCT 4", lesson: "Bài 3", kit: "yct", digits: true,
      title: "早上八点半就开门。", titlePy: "Zǎoshang bā diǎn bàn jiù kāimén.", titleVi: "Tám rưỡi sáng đã mở cửa rồi.", hero: "早上八点半就开门。", heroPy: "zǎo shang bā diǎn bàn jiù kāi mén",
      line: "Cửa hàng quà tặng mấy giờ mở cửa? Chạm vào một giờ trên đồng hồ để xem cửa hàng mở hay đóng.",
      about: "Hỏi cửa hàng mấy giờ mở cửa, đóng cửa, nói việc xảy ra sớm với 就, nói đã bán hết với 卖完了 và tìm các cặp ngược nghĩa 开 关, 买 卖, 哭 笑, 来 去. Trang làm theo một cửa hàng quà tặng nhỏ: đồng hồ mở cửa và đóng cửa, trò lật thẻ ngược nghĩa, kể về cửa hàng trong tranh và truyện khỉ con không đóng được cửa.",
      theme: "#c8502c", navLabel: "Biển treo cửa", startLabel: "Vào cửa hàng", home: "../../index.html",
    },
    design: { concept: "a little gift shop on a street corner, with its opening hours and a clock above the door", navigation: "hanging door signs on strings; the sign of the open part is turned to 开门", signature: "tap a time and the shop door opens or closes: 早上八点半就开门, 下午三点就关门", fonts: ["Paytone One", "LXGW WenKai GB", "Andika"], palette: ["#c8502c", "#4a1f12", "#fff1e4", "#2f9e8f", "#f4b740"] },
    hero: { image: img("hero"), focus: "40% 40%" },
    hours: [["7:00", "现在早上七点，商店还没开门。", "Bây giờ 7 giờ sáng, cửa hàng chưa mở cửa.", false], ["8:30", "早上八点半就开门了！", "Mới 8 giờ rưỡi sáng đã mở cửa rồi!", true], ["12:00", "中午不关门。", "Buổi trưa không đóng cửa.", true], ["14:00", "现在下午两点，你快去吧！", "Bây giờ 2 giờ chiều, bạn đi nhanh lên!", true], ["15:00", "下午三点就关门了。", "Mới 3 giờ chiều đã đóng cửa rồi.", false], ["18:00", "商店关门了，明天再来吧。", "Cửa hàng đóng cửa rồi, mai lại đến nhé.", false]],
    opposites: [[{ zh: "开", vi: "mở", pic: "o-kai" }, { zh: "关", vi: "đóng", pic: "o-guan" }], [{ zh: "买", vi: "mua", pic: "o-mai-buy" }, { zh: "卖", vi: "bán", pic: "o-mai-sell" }], [{ zh: "哭", vi: "khóc", pic: "o-ku" }, { zh: "笑", vi: "cười", pic: "o-xiao" }], [{ zh: "来", vi: "đến", pic: "o-lai" }, { zh: "去", vi: "đi", pic: "o-qu" }]],
    sayshop: [["开门", "现在十二点半，商店开门了。", "Bây giờ 12 giờ rưỡi, cửa hàng đang mở cửa."], ["关门", "这个商店下午四点半关门。", "Cửa hàng này 4 giờ rưỡi chiều đóng cửa."], ["中午", "这个商店中午不关门。", "Cửa hàng này buổi trưa không đóng cửa."], ["就", "这个商店早上七点就开门。", "Cửa hàng này 7 giờ sáng đã mở cửa."], ["卖", "这个商店卖苹果、香蕉和书包。", "Cửa hàng này bán táo, chuối và cặp sách."], ["完", "苹果还没卖完。", "Táo vẫn chưa bán hết."], ["杯子", "桌子上有一个杯子。", "Trên quầy có một cái cốc."]],
    lexicon: {
      /* earlier lessons */ "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "们": "men", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "同": "tóng", "见": "jiàn", "小": "xiǎo", "天": "tiān", "很": "hěn", "七": "qī", "一": "yī", "几": "jǐ", "妈妈": "mā ma", "十": "shí", "二": "èr", "两": "liǎng", "本": "běn", "书": "shū", "三": "sān", "六": "liù", "八": "bā", "今": "jīn", "些": "xiē", "明": "míng", "看": "kàn", "店": "diàn", "电": "diàn", "作": "zuò", "那": "nà", "边": "biān", "售货员": "shòu huò yuán", "这本": "zhè běn", "水": "shuǐ", "果": "guǒ", "中": "zhōng", "我们": "wǒ men", "还": "hái", "做": "zuò", "坐": "zuò", "里": "li", "上": "shàng", "桌子": "zhuō zi", "到": "dào", "医生": "yī shēng", "桌": "zhuō", "读": "dú", "看电视": "kàn diàn shì", "友": "yǒu", "朋": "péng", "找": "zhǎo", "弟弟": "dì di", "睡": "shuì", "对": "duì", "说": "shuō", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "觉": "jiào", "床": "chuáng", "高": "gāo", "下": "xià", "外": "wài", "这里": "zhè lǐ", "高兴": "gāo xìng", "可": "kě", "以": "yǐ", "四": "sì", "月": "yuè", "服务员": "fú wù yuán", "杯": "bēi", "天中": "Tiān zhōng", "写": "xiě", "早": "zǎo", "她们": "tā men", "晚": "wǎn", "九": "jiǔ", "时间": "shí jiān", "时": "shí", "哥哥": "gē ge", "妹妹": "mèi mei", "口": "kǒu", "事": "shì", "小猫": "xiǎo māo", "小狗": "xiǎo gǒu", "间": "jiān", "教": "jiào", "但": "dàn", "起": "qǐ", "面": "miàn", "礼": "lǐ", "爸": "bà", "足": "zú", "球": "qiú", "词": "cí", "色": "sè", "鱼": "yú", "步": "bù", "跑": "pǎo", "运动": "yùn dòng", "动": "dòng", "儿": "ér", "出": "chū", "网": "wǎng", "漂": "piào", "包": "bāo", "颜": "yán", "子": "zi", "先": "xiān", "什": "shén", "么": "me", "业": "yè", "你看": "nǐ kàn", "兴": "xìng", "练": "liàn", "片": "piàn", "故事": "gù shi", "讲": "jiǎng", "句": "jù", "句子": "jù zi", "准": "zhǔn", "十二": "shí èr", "现": "xiàn", "苹": "píng", "昨": "zuó", "为": "wèi", "选": "xuǎn", "亮": "liàng", "去吧": "qù ba", "图": "tú", "吃什么": "chī shén me", "视": "shì", "卡": "kǎ", "十二点": "shí èr diǎn", "关系": "guān xì", "员": "yuán", "鞋": "xié", "熊": "xióng", "吃完了": "chī wán le", "商": "shāng", "程": "chéng", "物": "wù", "拍": "pāi", "香": "xiāng", "虎": "hǔ", "练一练": "liàn yi liàn", "猴": "hóu", "标准": "biāo zhǔn", "关了": "guān le", "连": "lián", "没开": "méi kāi", "什么东西": "shén me dōng xi", "蕉": "jiāo", "男孩": "nán hái", "女孩": "nǚ hái", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "连一连": "lián yi lián", "怎": "zěn", "骆驼": "luò tuo", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "西": "xī",
      "早上": "zǎo shang", "八点半": "bā diǎn bàn", "八点": "bā diǎn", "点": "diǎn", "半": "bàn", "就": "jiù", "开门": "kāi mén", "关门": "guān mén", "开": "kāi", "关": "guān", "门": "mén", "中午": "zhōng wǔ", "卖": "mài", "完": "wán", "卖完": "mài wán", "杯子": "bēi zi", "老虎": "lǎo hǔ", "老虎杯子": "lǎo hǔ bēi zi", "都": "dōu", "了": "le",
      "我": "wǒ", "想": "xiǎng", "去": "qù", "买": "mǎi", "礼物": "lǐ wù", "商店": "shāng diàn", "几点": "jǐ diǎn", "吗": "ma", "不": "bù", "不关门": "bù guān mén", "但是": "dàn shì", "下午": "xià wǔ", "三点": "sān diǎn", "你": "nǐ", "快": "kuài", "吧": "ba", "快去吧": "kuài qù ba", "两个": "liǎng ge", "个": "gè", "这个": "zhè ge", "不是": "bú shì", "这": "zhè", "是": "shì", "猫": "māo",
      "今天": "jīn tiān", "这个商店": "zhè ge shāng diàn", "什么": "shén me", "做完": "zuò wán", "六点": "liù diǎn", "起床": "qǐ chuáng", "现在": "xiàn zài", "七点": "qī diǎn", "还没": "hái méi", "两点": "liǎng diǎn", "明天": "míng tiān", "再来": "zài lái", "十二点半": "shí èr diǎn bàn", "四点半": "sì diǎn bàn", "苹果": "píng guǒ", "香蕉": "xiāng jiāo", "书包": "shū bāo", "和": "hé", "桌子上": "zhuō zi shang", "有": "yǒu", "一个": "yí ge", "营业时间": "yíng yè shí jiān",
      "哭": "kū", "笑": "xiào", "来": "lái", "小猴子": "xiǎo hóu zi", "猴子": "hóu zi", "坐在": "zuò zài", "门口": "mén kǒu", "吃": "chī", "水果": "shuǐ guǒ", "吃完": "chī wán", "踢足球": "tī zú qiú", "踢": "tī", "足球": "zú qiú", "咦": "yí", "怎么": "zěn me", "关不上": "guān bu shàng", "呢": "ne", "这是": "zhè shì", "东西": "dōng xi", "对不起": "duì bu qǐ", "它": "tā", "不能": "bù néng", "在这里": "zài zhè lǐ", "关上": "guān shang", "高高兴兴": "gāo gāo xìng xìng", "门关上了": "mén guān shang le",
      "香蕉卖完了": "xiāng jiāo mài wán le", "昨天": "zuó tiān", "晚上": "wǎn shang", "九点": "jiǔ diǎn", "睡觉": "shuì jiào", "好": "hǎo", "把": "bǎ", "再": "zài", "出去": "chū qu", "先生": "xiān sheng", "的": "de", "颜色": "yán sè", "可以": "kě yǐ", "没关系": "méi guān xi", "累": "lèi", "很快": "hěn kuài", "写完": "xiě wán", "爸爸": "bà ba", "朋友": "péng you", "送": "sòng", "漂亮": "piào liang", "上网": "shàng wǎng", "看了": "kàn le", "这本书": "zhè běn shū", "能": "néng", "到家": "dào jiā", "为什么": "wèi shén me", "在": "zài", "外面": "wài miàn",
      "一起": "yì qǐ", "跑步": "pǎo bù", "好吗": "hǎo ma", "没": "méi", "穿": "chuān", "运动鞋": "yùn dòng xié", "家里": "jiā li", "没有": "méi yǒu", "一些": "yì xiē", "好的": "hǎo de", "看完": "kàn wán", "电视": "diàn shì", "这儿": "zhè r", "水果店": "shuǐ guǒ diàn", "买些": "mǎi xiē", "旁边": "páng biān", "那家": "nà jiā", "就有": "jiù yǒu",
      "熊猫": "xióng māo", "熊猫杯子": "xióng māo bēi zi", "拍卡片": "pāi kǎ piàn", "卡片": "kǎ piàn", "说一说": "shuō yi shuō", "找反义词": "zhǎo fǎn yì cí", "几点开门": "jǐ diǎn kāi mén", "开和关": "kāi hé guān", "去商店": "qù shāng diàn", "买礼物": "mǎi lǐ wù", "作业": "zuò yè", "同学们": "tóng xué men", "再见": "zài jiàn", "店员": "diàn yuán", "明明": "Míng ming", "月月": "Yuè yue",
    },
    cast: { ...{
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
    }, dianyuan: { zh: "店员", vi: "Chú bán hàng", voice: "zh-CN-YunjianNeural" }, houzi: { zh: "小猴子", vi: "Khỉ con", voice: "zh-CN-YunxiaNeural" } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "商店几点开门", tone: "shāng diàn jǐ diǎn kāi mén", title: "Cửa hàng mấy giờ mở cửa?", say: "早上八点半就开门。", place: "Minh Minh muốn đi mua quà. Bạn ấy hỏi Nguyệt Nguyệt cửa hàng đầu phố mấy giờ mở cửa.", image: img("scene-1"), book: "Sách trang 13 và 14",
        dialogue: [["mingming", "我想去买礼物，商店几点开门？", "Tớ muốn đi mua quà, cửa hàng mấy giờ mở cửa?"], ["yueyue", "早上八点半就开门。", "Tám rưỡi sáng đã mở cửa rồi."], ["mingming", "中午关门吗？", "Buổi trưa có đóng cửa không?"], ["yueyue", "中午不关门，但是下午三点就关门。你快去吧。", "Buổi trưa không đóng cửa, nhưng mới 3 giờ chiều đã đóng cửa rồi. Bạn đi nhanh lên nhé."]],
        words: [
          w("开", "kāi", "động từ", "mở", "to open", "khai", "w-kai", [["开门", "mở cửa"]]),
          w("关", "guān", "động từ", "đóng", "to close", "quan", "w-guan", [["关门", "đóng cửa"]]),
          w("门", "mén", "danh từ", "cái cửa", "door", "môn", "w-men", [["开门", "mở cửa"], ["关门", "đóng cửa"]], "开门, 关门 cũng có nghĩa là cửa hàng mở cửa, đóng cửa."),
          w("中午", "zhōngwǔ", "danh từ", "buổi trưa", "noon", "trung ngọ", "w-zhongwu", [["今天中午", "trưa nay"]]),
          w("就", "jiù", "phó từ", "đã (sớm thế)", "as early as, just", "tựu", "w-jiu", [["六点就起床", "sáu giờ đã dậy"]], "就 đứng trước động từ, nói việc xảy ra sớm hơn mình nghĩ."),
        ],
        grammar: [
          { title: "Giờ + 就 + việc làm: sớm thế!", formula: ["早上八点半", "就", "开门"], image: img("w-jiu"), vi: "就 đứng sau giờ và trước động từ. Câu có 就 nghe như “mới … đã … rồi”, tức là sớm hơn mình nghĩ.",
            arrows: [{ from: "商店八点半开门。", to: "商店八点半就开门。", why: "Thêm 就: mới tám rưỡi đã mở, sớm thế!" }, { from: "就八点半开门。", to: "八点半就开门。", why: "就 đứng sau giờ, trước động từ.", fix: true }, { from: "下午三点关门。", to: "下午三点就关门。", why: "Ba giờ chiều đã đóng cửa rồi, sớm quá!" }],
            ex: [["我六点就起床。", "Tớ sáu giờ đã dậy rồi."]], build: [["我", "tớ"], ["六点", "sáu giờ"], ["就", "đã"], ["起床。", "dậy"]], buildVi: "Tớ sáu giờ đã dậy rồi." },
          { title: "几点开门？ … 吗？", formula: ["商店", "几点", "开门？"], image: img("w-men"), vi: "Hỏi giờ thì đặt 几点 vào chỗ của giờ. Hỏi có hay không thì thêm 吗 ở cuối câu, trả lời không thì thêm 不.",
            arrows: [{ from: "商店八点半开门。", to: "商店几点开门？", why: "Thay giờ bằng 几点 để hỏi." }, { from: "中午关门。", to: "中午关门吗？", why: "Thêm 吗 để hỏi có hay không." }, { from: "中午关门吗？", to: "中午不关门。", why: "Trả lời không thì thêm 不 trước 关门." }],
            ex: [["商店几点关门？", "Cửa hàng mấy giờ đóng cửa?"]], build: [["商店", "cửa hàng"], ["几点", "mấy giờ"], ["关门？", "đóng cửa"]], buildVi: "Cửa hàng mấy giờ đóng cửa?" },
        ],
        game: { zh: "拍卡片", vi: "Chạm thẻ thật nhanh", image: img("game-touch"), how: ["Cô giáo dán các thẻ hình lên bảng: cái cửa, cái cốc, buổi trưa, mở, đóng.", "Cô đọc một từ. Hai bạn chạy lên, ai chạm đúng thẻ trước thì được điểm.", "Bạn chạm đúng đọc to từ đó, cả lớp đọc theo."], say: [["开！", "Mở!"], ["杯子！", "Cái cốc!"], ["中午！", "Buổi trưa!"]] },
        pairTitle: "Hai bạn một cặp: hỏi giờ mở cửa của cửa hàng gần nhà", pair: [["商店几点开门？", "Cửa hàng mấy giờ mở cửa?"], ["早上七点就开门。", "Bảy giờ sáng đã mở cửa rồi."], ["中午关门吗？", "Buổi trưa có đóng cửa không?"], ["中午不关门。", "Buổi trưa không đóng cửa."]],
        strokes: ["开", "门"],
      },
      {
        id: "2", time: "读一读 2", zh: "老虎杯子都卖完了", tone: "lǎo hǔ bēi zi dōu mài wán le", title: "Cốc con hổ bán hết rồi", say: "老虎杯子都卖完了。", place: "Nguyệt Nguyệt vào cửa hàng quà tặng, muốn mua hai cái cốc con hổ.", image: img("scene-2"), book: "Sách trang 13 và 14",
        dialogue: [["yueyue", "我买两个老虎杯子。", "Cháu mua hai cái cốc con hổ ạ."], ["dianyuan", "老虎杯子都卖完了。", "Cốc con hổ bán hết cả rồi."], ["yueyue", "这个不是吗？", "Cái này không phải sao ạ?"], ["dianyuan", "不是，这是猫。", "Không phải, đây là con mèo."]],
        words: [
          w("杯子", "bēizi", "danh từ", "cái cốc, cái ly", "cup, glass, mug", "bôi tử", "w-beizi", [["老虎杯子", "cốc con hổ"]], "Tiếng 子 đọc nhẹ."),
          w("卖", "mài", "động từ", "bán", "to sell", "mại", "w-mai", [["这个商店卖什么？", "Cửa hàng này bán gì?"]], "买 mǎi là mua, 卖 mài là bán. Chỉ khác thanh điệu."),
          w("完", "wán", "động từ", "xong, hết", "over, finished", "hoàn", "w-wan", [["卖完了", "bán hết rồi"], ["做完了", "làm xong rồi"]]),
        ],
        grammar: [
          { title: "Động từ + 完: xong, hết", formula: ["老虎杯子", "都", "卖", "完", "了"], image: img("w-wan"), vi: "完 đứng ngay sau động từ: 卖完 là bán hết, 吃完 là ăn xong. 都 nghĩa là tất cả, 了 cho biết việc đã xong.",
            arrows: [{ from: "老虎杯子都卖了。", to: "老虎杯子都卖完了。", why: "Thêm 完: bán hết sạch, không còn cái nào." }, { from: "老虎杯子都完卖了。", to: "老虎杯子都卖完了。", why: "完 đứng sau động từ.", fix: true }, { from: "我吃完了。", to: "我写完了。", why: "Đổi động từ: ăn xong, viết xong." }],
            ex: [["爸爸，我写完了。", "Bố ơi, con viết xong rồi."]], build: [["香蕉", "chuối"], ["都", "đều"], ["卖完", "bán hết"], ["了。", "rồi"]], buildVi: "Chuối bán hết cả rồi." },
          { title: "买 mǎi và 卖 mài", formula: ["我", "买", "两个老虎杯子"], image: img("w-mai"), vi: "Người mua nói 买 (giọng xuống rồi lên), cửa hàng thì 卖 (giọng rơi xuống). Đọc sai thanh là thành nghĩa ngược lại!",
            arrows: [{ from: "我卖两个杯子。", to: "我买两个杯子。", why: "Khách mua hàng thì nói 买.", fix: true }, { from: "我买杯子。", to: "商店卖杯子。", why: "Người mua 买, cửa hàng 卖." }, { from: "这个商店卖什么？", to: "这个商店卖杯子。", why: "Hỏi bán gì, trả lời bằng món hàng." }],
            ex: [["这个商店卖什么？", "Cửa hàng này bán gì?"]], build: [["这个商店", "cửa hàng này"], ["卖", "bán"], ["什么？", "gì"]], buildVi: "Cửa hàng này bán gì?" },
        ],
        pairTitle: "Hai bạn một cặp: một bạn bán hàng, một bạn mua hàng", pair: [["我买一个熊猫杯子。", "Tớ mua một cái cốc gấu trúc."], ["熊猫杯子都卖完了。", "Cốc gấu trúc bán hết rồi."], ["这个不是吗？", "Cái này không phải sao?"], ["不是，这是老虎。", "Không phải, đây là con hổ."]],
        strokes: ["完", "虎"],
      },
      {
        id: "3", time: "连一连", zh: "开和关", tone: "kāi hé guān", title: "Tìm cặp ngược nghĩa", say: "开门，关门。", place: "Cổng mở rồi lại đóng, khỉ con bay đến rồi lại bay đi. Tìm các cặp ngược nghĩa, rồi kể về cửa hàng trong tranh.", image: img("scene-3"), book: "Sách trang 15", words: [], grammar: [], strokes: ["关"],
      },
      {
        id: "4", time: "讲故事", zh: "门怎么关不上呢", tone: "mén zěn me guān bu shàng ne", title: "Sao cửa không đóng được?", say: "门怎么关不上呢？", place: "Buổi trưa, khỉ con ăn hoa quả xong muốn đóng cửa đi đá bóng. Nhưng cửa không chịu đóng!", image: img("scene-4"), book: "Sách trang 16", grammar: [], strokes: ["足", "球"],
        words: [w("门口", "ménkǒu", "danh từ", "cửa ra vào, trước cửa", "doorway", "môn khẩu", "w-menkou", [["坐在门口", "ngồi ở cửa"]]), w("踢足球", "tī zúqiú", "cụm từ", "đá bóng", "to play football", "thích túc cầu", "w-tizuqiu", [["去踢足球", "đi đá bóng"]]), w("关不上", "guān bu shàng", "cụm từ", "không đóng được", "can't be shut", "quan bất thượng", "w-guanbushang", [["门关不上。", "Cửa không đóng được."]], "Tiếng 不 ở giữa đọc nhẹ. Đóng được rồi thì nói 关上了.")],
        story: { zh: "门怎么关不上呢？", vi: "Sao cửa không đóng được?", note: "Đọc truyện với bạn. Một bạn đóng vai khỉ con, một bạn kể chuyện.", ask: "Vì sao cửa không đóng được? Vỏ hoa quả kẹt ở cửa! Khỉ con nói: 对不起，它不能在这里。",
          pics: [
            { image: img("story-1"), vi: "Khỉ con ăn hoa quả ở cửa", lines: [["", "中午，小猴子坐在门口吃水果。", "Buổi trưa, khỉ con ngồi ở cửa ăn hoa quả."]] }, { image: img("story-2"), vi: "Khỉ con muốn đóng cửa", lines: [["", "吃完水果，小猴子想关门去踢足球。", "Ăn xong hoa quả, khỉ con muốn đóng cửa đi đá bóng."]] },
            { image: img("story-3"), vi: "Cửa không đóng được", lines: [["houzi", "咦，门怎么关不上呢？", "Ơ, sao cửa không đóng được nhỉ?"]] }, { image: img("story-4"), vi: "Khỉ con cúi xuống nhìn", lines: [["houzi", "这是什么东西？", "Đây là cái gì thế này?"]] },
            { image: img("story-5"), vi: "Bỏ vỏ vào thùng rác", lines: [["houzi", "对不起，它不能在这里。", "Xin lỗi nhé, nó không được ở đây."]] }, { image: img("story-6"), vi: "Cửa đóng rồi, đi đá bóng thôi", lines: [["", "门关上了，小猴子高高兴兴去踢足球了。", "Cửa đóng được rồi, khỉ con vui vẻ đi đá bóng."]] },
          ] },
      },
      {
        id: "5", time: "练一练", zh: "商店中午关门吗", tone: "shāng diàn zhōng wǔ guān mén ma", title: "Làm bài trong sách", say: "商店中午关门吗？", place: "Mua quà xong rồi, ngồi vào bàn làm bài kiểm tra trong sách.", image: img("scene-5"), book: "Sách trang 17", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi nhìn hình, đúng hay sai? Câu 5 đến 8: chọn câu đúng với hình.",
          items: [
            { kind: "tf", lines: [["b", "商店中午关门吗？"], ["a", "不关门。"]], image: img("test-1"), a: "Đúng", vi: "Cửa hàng buổi trưa có đóng cửa không? Không đóng cửa.", why: "Cửa hàng trong hình đang mở cửa." }, { kind: "tf", lines: [["b", "中午我们一起跑步，好吗？"], ["a", "对不起，我没穿运动鞋。"]], image: img("test-2"), a: "Sai", vi: "Trưa nay mình cùng chạy bộ nhé? Xin lỗi, tớ không đi giày thể thao.", why: "Bạn gái không đi giày thể thao nên không chạy." },
            { kind: "tf", lines: [["a", "家里没有水果了，你去买一些吧。"], ["b", "好的，我看完电视就去。"]], image: img("test-3"), a: "Đúng", vi: "Nhà hết hoa quả rồi, con đi mua một ít nhé. Vâng, con xem xong tivi sẽ đi ngay.", why: "Bạn ấy đang xem tivi." }, { kind: "tf", lines: [["b", "这儿有水果店吗？我想买些苹果。"], ["a", "旁边那家商店就有。"]], image: img("test-4"), a: "Đúng", vi: "Ở đây có cửa hàng hoa quả không? Tớ muốn mua ít táo. Cửa hàng bên cạnh có đấy.", why: "Trong hình là cửa hàng hoa quả." },
            { kind: "abc", read: true, image: img("test-5"), lines: [["", "看图，选句子。"]], opts: ["香蕉卖完了。", "我买这个杯子。", "昨天晚上我九点就睡觉了。"], a: "C", vi: "Tối qua tớ chín giờ đã đi ngủ rồi.", why: "Trong hình bạn nhỏ đang ngủ." }, { kind: "abc", read: true, image: img("test-6"), lines: [["", "看图，选句子。"]], opts: ["好，把门关了再出去。", "先生，这个杯子的颜色可以吗？", "没关系，我不累，很快就写完了。"], a: "B", vi: "Thưa ông, màu của cái cốc này được không ạ?", why: "Trong hình là một cái cốc." },
            { kind: "abc", read: true, image: img("test-7"), lines: [["", "看图，选句子。"]], opts: ["爸爸，我写完了。", "这是朋友送的杯子，漂亮吗？", "我上网看了这本书，你看了吗？"], a: "C", vi: "Tớ đã đọc quyển sách này trên mạng, bạn đọc chưa?", why: "Trong hình là một quyển sách." }, { kind: "abc", read: true, image: img("test-8"), lines: [["", "看图，选句子。"]], opts: ["我七点就能到家。", "你为什么把门关了？", "中午在外面吃什么了？"], a: "B", vi: "Sao bạn lại đóng cửa?", why: "Trong hình là một cánh cửa." },
          ] },
        tricky: [["k / g", "kāi · guān", "开 bật hơi mạnh. 关 không bật hơi, đọc gần như “quan”. Cả hai giọng cao và bằng.", "开，关"], ["zh", "zhōngwǔ", "Uốn lưỡi, đọc gần như “trung”, giọng cao và bằng.", "中午"], ["j", "jiù", "Không bật hơi, đọc gần như “chiêu”, giọng rơi xuống.", "就"], ["ǎi / ài", "mǎi · mài", "买 giọng xuống rồi lên là mua. 卖 giọng rơi xuống là bán.", "买，卖"]],
      },
    ],
    walk: { intro: "Sáu cửa hàng trên phố còn đóng cửa. Nói đúng câu thì cửa hàng mở cửa cho bạn vào.", got: "Cửa hàng mở cửa rồi!", all: "Cả sáu cửa hàng đều mở cửa!", some: "Đã mở {n} cửa hàng. Đi thêm một vòng nữa nhé.",
      stops: [
        { time: "1", vi: "Hỏi cửa hàng mấy giờ mở cửa.", a: "商店几点开门？", o: ["商店几点关门？", "商店开门吗？"] }, { time: "2", vi: "Mới 8 rưỡi sáng đã mở cửa rồi.", a: "早上八点半就开门。", o: ["早上八点半开门就。", "就早上八点半开门。"] }, { time: "3", vi: "Buổi trưa không đóng cửa.", a: "中午不关门。", o: ["中午关门。", "中午不开门。"] },
        { time: "4", vi: "Mua hai cái cốc con hổ.", a: "我买两个老虎杯子。", o: ["我卖两个老虎杯子。", "我买两老虎杯子。"] }, { time: "5", vi: "Cốc con hổ bán hết cả rồi.", a: "老虎杯子都卖完了。", o: ["老虎杯子都完卖了。", "老虎杯子都买完了。"] }, { time: "6", vi: "Cửa không đóng được, khỉ con thắc mắc.", a: "门怎么关不上呢？", o: ["门关上了。", "门怎么开不上呢？"] },
      ] },
    cando: [["Hỏi mấy giờ mở cửa", "商店几点开门？"], ["Nói việc xảy ra sớm", "早上八点半就开门。"], ["Nói mở cửa, đóng cửa", "中午不关门。"], ["Nói đã bán hết", "老虎杯子都卖完了。"], ["Tìm cặp ngược nghĩa", "开，关；买，卖"]],
    questions: [
      mc("1", "Cửa hàng mấy giờ mở cửa?", "早上八点半", ["早上八点", "下午三点"], "月月 nói: 早上八点半就开门。"), mc("1", "Buổi trưa cửa hàng có đóng cửa không?", "不关门", ["关门", "三点关门"], "中午不关门。"), or("1", "Xếp câu: Tám rưỡi sáng đã mở cửa rồi.", ["早上", "八点半", "就", "开门。"]), li("1", "开门", "开门", ["关门", "中午"]), tn("1", "关", "guān", ["guǎn", "guàn"]),
      mc("2", "Nguyệt Nguyệt muốn mua gì?", "两个老虎杯子", ["两个猫杯子", "一个老虎杯子"]), mc("2", "老虎杯子都卖___了。", "完", ["就", "开"]), or("2", "Xếp câu: Cốc con hổ bán hết cả rồi.", ["老虎杯子", "都", "卖完", "了。"]), li("2", "卖", "卖", ["买", "开"], "卖 mài giọng rơi xuống là bán."), tn("2", "卖", "mài", ["mǎi", "mái"]),
      mc("3", "Ngược nghĩa với 开 là gì?", "关", ["买", "来"]), mc("3", "Ngược nghĩa với 买 là gì?", "卖", ["去", "笑"]), mc("3", "Ngược nghĩa với 哭 là gì?", "笑", ["关", "去"]), mc("3", "Cửa hàng trong tranh 7 giờ sáng đã mở. Câu nào đúng?", "这个商店早上七点就开门。", ["这个商店中午关门。", "这个商店早上七点关门。"]), li("3", "去", "去", ["来", "哭"]),
      mc("4", "Buổi trưa khỉ con làm gì ở cửa?", "吃水果", ["踢足球", "看电视"]), mc("4", "Ăn xong hoa quả, khỉ con muốn làm gì?", "去踢足球", ["去买礼物", "去睡觉"]), or("4", "Xếp câu: Sao cửa không đóng được nhỉ?", ["门", "怎么", "关不上", "呢？"]), li("4", "门口", "门口", ["开门", "中午"]), tf("4", "Cuối truyện cửa vẫn không đóng được.", "Sai", "门关上了: cửa đóng được rồi."),
      mc("5", "昨天晚上我九点___睡觉了。", "就", ["完", "开"], "Chín giờ đã đi ngủ, sớm thế!"), mc("5", "商店中午关门吗？", "不关门。", ["我买杯子。", "卖完了。"]), li("5", "写完了", "写完了", ["卖完了", "做完了"]), tf("5", "“把门关了” là mở cửa ra.", "Sai", "关 là đóng: 把门关了 là đóng cửa lại."),
    ],
    extraSay: ["开，关！", "买，卖！", "哭，笑！", "来，去！", "开", "关", "买", "卖", "哭", "笑", "来", "去", "营业时间"],
  };
  U.extraSay.push(...U.hours.map((h) => h[1]), ...U.sayshop.map((s) => s[1]));
})();
