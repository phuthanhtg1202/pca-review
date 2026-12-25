/* YCT 2 (YCT标准教程 2), Lesson 2: 你早上几点起床？ All content of the review page and the presentation. Source: book pages 8–12,
   test scripts and answers at the back of the book. For children of about 6 to 10. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct2-lesson2-morning", course: "YCT 2", lesson: "Bài 2", kit: "yct", digits: true,
      title: "你早上几点起床？", titlePy: "nǐ zǎoshang jǐ diǎn qǐchuáng", titleVi: "Buổi sáng bạn dậy lúc mấy giờ?", hero: "你早上几点起床？", heroPy: "nǐ zǎo shang jǐ diǎn qǐ chuáng",
      line: "Kéo mặt trời đi qua bầu trời để xem một ngày của Tinh Tinh, từ lúc dậy đến lúc ngủ.",
      about: "Hỏi và nói mấy giờ dậy, mấy giờ ngủ với 早上, 晚上, 几点, nói khoảng thời gian với 到, hỏi lại với 呢, nói ý muốn với 要. Trang làm theo một ngày: kéo mặt trời để đổi giờ, thời gian biểu ba loại ngày của riêng mình, bài vè gọi dậy và truyện sóc con đi gọi bạn mùa đông.",
      theme: "#4a3aa7", navLabel: "Các giờ trong ngày", startLabel: "Bắt đầu ngày mới", home: "../../index.html",
    },
    design: { concept: "one day from sunrise to moonrise; dragging the sun on the landing changes the hour, the sky and what Xingxing does", navigation: "the hours of the day, from a pale morning to a dark night", signature: "the sun slider; a weekly schedule the child sets by tapping the hours", fonts: ["Comfortaa", "LXGW WenKai GB", "Andika"], palette: ["#4a3aa7", "#1f1850", "#f0edff", "#ffc247", "#ef6f53"] },
    hero: { image: img("hero"), focus: "50% 40%" },
    lexicon: {
      /* earlier lessons */ "不客气": "bú kè qi", "谢谢": "xiè xie", "你们": "nǐ men", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "王": "Wáng", "李": "Lǐ", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "谢": "xiè", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "什么": "shén me", "天": "tiān", "是": "shì", "很": "hěn", "一": "yī", "几": "jǐ", "请": "qǐng", "妈妈": "mā ma", "人": "rén", "的": "de", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "没": "méi", "多": "duō", "二": "èr", "两": "liǎng", "三": "sān", "五": "wǔ", "六": "liù", "今天": "jīn tiān", "今": "jīn", "去": "qù", "哪儿": "nǎ r", "明": "míng", "看": "kàn", "点": "diǎn", "在": "zài", "学校": "xué xiào", "苹果": "píng guǒ", "女": "nǚ", "男": "nán", "水": "shuǐ", "果": "guǒ", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "和": "hé", "爸爸": "bà ba", "几岁": "jǐ suì", "岁": "suì", "星期": "xīng qī", "做": "zuò", "它": "tā", "饭": "fàn", "坐": "zuò", "后": "hòu", "上": "shàng", "医生": "yī shēng", "读": "dú", "唱": "chàng", "友": "yǒu", "朋": "péng", "医": "yī", "弟弟": "dì di", "睡": "shuì", "问": "wèn", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "觉": "jiào", "床": "chuáng", "高": "gāo", "下": "xià", "来": "lái", "喝": "hē", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "四": "sì", "月": "yuè", "问题": "wèn tí", "请坐": "qǐng zuò", "米饭": "mǐ fàn", "中国": "Zhōng guó", "国": "guó", "明天": "míng tiān", "星期六": "xīng qī liù", "早": "zǎo", "上学": "shàng xué", "她们": "tā men", "晚": "wǎn", "下午": "xià wǔ", "同学们": "tóng xué men", "时间": "shí jiān", "星期天": "xīng qī tiān", "时": "shí", "没关系": "méi guān xi", "哥哥": "gē ge", "几口": "jǐ kǒu", "口": "kǒu", "星期几": "xīng qī jǐ", "星期一": "xīng qī yī", "星期二": "xīng qī èr", "一天": "yì tiān", "猫": "māo", "小猫": "xiǎo māo", "狗": "gǒu", "小狗": "xiǎo gǒu", "间": "jiān", "教": "jiào", "起": "qǐ", "面": "miàn", "爸": "bà", "题": "tí", "条": "tiáo", "爷爷": "yé ye", "鱼": "yú", "儿": "ér", "出": "chū", "每": "měi", "乐": "lè", "孩": "hái", "中国人": "Zhōng guó rén", "来玩": "lái wán", "长": "cháng", "张": "zhāng", "星期五": "xīng qī wǔ", "客气": "kè qi", "一到": "yí dào", "米": "mǐ", "子": "zi", "什": "shén", "么": "me", "我的": "wǒ de", "校": "xiào", "姐": "jiě", "练": "liàn", "做一做": "zuò yi zuò", "准": "zhǔn", "星": "xīng", "两点": "liǎng diǎn", "苹": "píng", "期": "qī", "冬": "dōng", "关": "guān", "亮": "liàng", "去吧": "qù ba", "山": "shān", "吃什么": "chī shén me", "表": "biǎo", "经": "jīng", "关系": "guān xì", "不吃": "bù chī", "熊猫": "xióng māo", "熊": "xióng", "喝水": "hē shuǐ", "羊": "yáng", "程": "chéng", "都不": "dōu bù", "象": "xiàng", "强": "qiáng", "出去玩": "chū qù wán", "已": "yǐ", "怎么都不": "zěn me dōu bù", "练一练": "liàn yi liàn", "标准": "biāo zhǔn", "面条": "miàn tiáo", "芳": "fāng", "鼠": "shǔ", "松": "sōng", "丽": "lì", "唱一唱": "chàng yi chàng", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "伟强": "Wěi qiáng", "伟": "wěi", "乌": "wū", "龟": "guī", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "弟": "dì", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "不可以": "bù kě yǐ", "吃面条": "chī miàn tiáo",
      "起床": "qǐ chuáng", "睡觉": "shuì jiào", "早上": "zǎo shang", "晚上": "wǎn shang", "到": "dào", "呢": "ne", "要": "yào", "几点": "jǐ diǎn", "点多": "diǎn duō", "小鱼": "xiǎo yú", "太阳": "tài yáng", "月亮": "yuè liang", "已经": "yǐ jīng", "快快": "kuài kuài", "快": "kuài", "啦": "la", "出去": "chū qù", "出来": "chū lai", "朋友们": "péng you men", "大熊": "dà xióng", "青蛙": "qīng wā", "怎么": "zěn me", "它们": "tā men", "冬天": "dōng tiān", "每天": "měi tiān", "都": "dōu", "玩": "wán", "吧": "ba", "松鼠": "sōng shǔ", "山羊": "shān yáng", "不起床": "bù qǐ chuáng", "不睡觉": "bú shuì jiào", "不去": "bú qù", "传问题": "chuán wèn tí", "我的一天": "wǒ de yì tiān", "时间表": "shí jiān biǎo",
    },
    cast: { ...{
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
      mama: { zh: "妈妈", vi: "Mẹ", image: "../_cast/assets/img/face-yct-mama.webp", voice: "zh-CN-XiaoxiaoNeural" },
    }, shu: { zh: "小松鼠", vi: "sóc con", voice: "zh-CN-XiaoyiNeural" }, shuma: { zh: "松鼠妈妈", vi: "sóc mẹ", voice: "zh-CN-XiaoxiaoNeural" }, yang: { zh: "山羊爷爷", vi: "ông dê", voice: "zh-CN-YunjianNeural" } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "你几点起床", tone: "nǐ zǎo shang jǐ diǎn qǐ chuáng", title: "Mấy giờ thì dậy?", say: "你早上几点起床？", place: "Trên đường đến trường, Nguyệt Nguyệt hỏi Tinh Tinh dậy lúc mấy giờ.", image: img("scene-1"), book: "Sách trang 8 và 9",
        dialogue: [["yueyue", "你早上几点起床？", "Buổi sáng cậu dậy lúc mấy giờ?"], ["xingxing", "星期一到星期五我7点起床。", "Từ thứ Hai đến thứ Sáu tớ dậy lúc 7 giờ."], ["yueyue", "星期六和星期天呢？", "Còn thứ Bảy và Chủ nhật?"], ["xingxing", "星期六和星期天我12点起床。", "Thứ Bảy và Chủ nhật tớ dậy lúc 12 giờ."]],
        words: [
          w("早上", "zǎoshang", "danh từ", "buổi sáng", "morning", "tảo thượng", "w-zaoshang", [["早上7点", "7 giờ sáng"]], "Tiếng 上 đọc nhẹ."),
          w("起床", "qǐchuáng", "động từ", "dậy, ra khỏi giường", "get up", "khởi sàng", "w-qichuang", [["我7点起床。", "Tớ dậy lúc 7 giờ."]]),
          w("到", "dào", "động từ", "đến (từ … đến …)", "to, until", "đáo", "w-dao", [["三点到五点", "3 giờ đến 5 giờ"], ["星期一到星期五", "thứ Hai đến thứ Sáu"]]),
          w("呢", "ne", "trợ từ", "còn … thì sao?", "what about…?", "ni", "w-ne", [["我是中国人，你呢？", "Tớ là người Trung Quốc, còn bạn?"]], "Đọc nhẹ, đứng cuối câu hỏi."),
        ],
        grammar: [
          { title: "Giờ đứng trước việc", formula: ["我", "早上7点", "起床"], image: img("w-qichuang"), vi: "Tiếng Việt nói “dậy lúc 7 giờ”. Tiếng Trung nói giờ trước, việc sau.",
            arrows: [{ from: "我起床7点。", to: "我7点起床。", why: "7点 đứng trước 起床.", fix: true }, { from: "我7点起床。", to: "你几点起床？", why: "Thay 7 bằng 几 là thành câu hỏi." }, { from: "我7点起床。", to: "我早上7点起床。", why: "Buổi trước, giờ sau." }],
            ex: [["我早上7点起床。", "Tớ dậy lúc 7 giờ sáng."]], build: [["你", "bạn"], ["早上", "buổi sáng"], ["几点", "mấy giờ"], ["起床？", "dậy"]], buildVi: "Buổi sáng bạn dậy lúc mấy giờ?" },
          { title: "…呢？ Còn … thì sao?", formula: ["你", "呢？"], image: img("w-ne"), vi: "Không muốn hỏi lại cả câu dài thì chỉ cần nói người hoặc ngày đó rồi thêm 呢.",
            arrows: [{ from: "我7点起床，你几点起床？", to: "我7点起床，你呢？", why: "你呢 ngắn hơn, nghĩa giống hệt." }, { from: "星期六你几点起床？", to: "星期六呢？", why: "Hỏi tiếp về ngày khác." }], ex: [["我7点起床，你呢？", "Tớ dậy lúc 7 giờ, còn bạn?"]] },
        ],
        game: { zh: "传问题", vi: "Trò chơi chuyền câu hỏi", image: img("game-pass"), how: ["Cả lớp ngồi thành một hàng dài.", "Bạn đầu tiên nói giờ mình dậy rồi hỏi bạn kế tiếp bằng 你呢.", "Bạn kế tiếp trả lời và chuyền câu hỏi đi, càng nhanh càng vui."], say: [["我7点起床，你呢？", "Tớ dậy lúc 7 giờ, còn bạn?"], ["我8点起床，你呢？", "Tớ dậy lúc 8 giờ, còn bạn?"]] },
        strokes: ["早", "到"],
      },
      {
        id: "2", time: "读一读 2", zh: "可以不睡觉吗", tone: "wǒ kě yǐ bú shuì jiào ma", title: "Tối nay con không ngủ nhé?", say: "今天晚上我可以不睡觉吗？", place: "Đến giờ đi ngủ, Minh Minh vẫn nằm nhìn bể cá.", image: img("scene-2"), book: "Sách trang 8 và 9",
        dialogue: [["mingming", "妈妈，今天晚上我可以不睡觉吗？", "Mẹ ơi, tối nay con không ngủ được không?"], ["mama", "你要做什么？", "Con muốn làm gì?"], ["mingming", "我要看小鱼几点睡觉。", "Con muốn xem cá con ngủ lúc mấy giờ."]],
        words: [
          w("晚上", "wǎnshang", "danh từ", "buổi tối", "evening", "vãn thượng", "w-wanshang", [["今天晚上", "tối nay"]], "Tiếng 上 đọc nhẹ."),
          w("睡觉", "shuìjiào", "động từ", "ngủ, đi ngủ", "sleep", "thụy giác", "w-shuijiao", [["我晚上9点睡觉。", "Tớ ngủ lúc 9 giờ tối."]]),
          w("要", "yào", "động từ", "muốn", "want", "yếu", "w-yao", [["你要做什么？", "Bạn muốn làm gì?"], ["我要喝水。", "Tớ muốn uống nước."]]),
        ],
        grammar: [
          { title: "要 + việc: muốn làm gì", formula: ["我", "要", "喝水"], image: img("w-yao"), vi: "要 đứng trước việc mình muốn làm.",
            arrows: [{ from: "我喝水。", to: "我要喝水。", why: "Thêm 要: muốn uống nước." }, { from: "我要喝水。", to: "你要做什么？", why: "Hỏi: bạn muốn làm gì?" }, { from: "我要小鱼看。", to: "我要看小鱼。", why: "要, rồi việc, rồi đến vật.", fix: true }],
            ex: [["我要看小鱼几点睡觉。", "Con muốn xem cá con ngủ lúc mấy giờ."]], build: [["你", "bạn"], ["要", "muốn"], ["做", "làm"], ["什么？", "gì"]], buildVi: "Bạn muốn làm gì?" },
        ],
        strokes: ["晚", "要"],
      },
      {
        id: "3", time: "做一做", zh: "我的一天", tone: "wǒ de yì tiān", title: "Thời gian biểu của tớ", say: "星期天呢？", place: "Mỗi bạn làm một thời gian biểu cho ngày thường, thứ Bảy và Chủ nhật.", image: img("scene-3"), book: "Sách trang 10", words: [], strokes: ["起"],
        grammar: [{ title: "星期一到星期五: từ … đến …", formula: ["星期一", "到", "星期五"], image: img("w-dao"), vi: "到 đứng giữa hai ngày hoặc hai giờ.",
          arrows: [{ from: "三点", to: "三点到五点", why: "Từ 3 giờ đến 5 giờ." }, { from: "星期一", to: "星期一到星期五", why: "Từ thứ Hai đến thứ Sáu." }], ex: [["星期一到星期五我7点起床。", "Từ thứ Hai đến thứ Sáu tớ dậy lúc 7 giờ."]] }],
        pairTitle: "Hai bạn một cặp: hỏi thời gian biểu của nhau", pair: [["你星期天几点起床？", "Chủ nhật bạn dậy lúc mấy giờ?"], ["我8点起床，你呢？", "Tớ dậy lúc 8 giờ, còn bạn?"], ["你晚上几点睡觉？", "Buổi tối bạn ngủ lúc mấy giờ?"], ["我9点睡觉。", "Tớ ngủ lúc 9 giờ."]],
      },
      {
        id: "4", time: "唱一唱", zh: "快快起床", tone: "kuài kuài qǐ chuáng", title: "Vè gọi dậy và truyện sóc con", say: "快快起床！", place: "Sóc con chạy khắp rừng gọi bạn dậy đi chơi, mà chẳng ai chịu dậy.", image: img("scene-4"), book: "Sách trang 10 và 11", grammar: [], strokes: ["床"],
        words: [w("太阳", "tàiyáng", "danh từ", "mặt trời", "sun", "thái dương", "w-taiyang", [["太阳已经很高。", "Mặt trời đã lên cao."]]), w("月亮", "yuèliang", "danh từ", "mặt trăng", "moon", "nguyệt lượng", "w-yueliang", [["月亮已经很高。", "Mặt trăng đã lên cao."]], "Tiếng 亮 đọc nhẹ."), w("冬天", "dōngtiān", "danh từ", "mùa đông", "winter", "đông thiên", "w-dongtian", [["冬天它们每天睡觉。", "Mùa đông chúng ngủ suốt ngày."]])],
        song: { zh: "快快起床，快快睡觉", vi: "Vè gọi dậy, vè đi ngủ", image: img("song-sunmoon"), act: "Đoạn 1 đứng bật dậy, đoạn 2 đọc nhỏ dần rồi nhắm mắt.", note: "Đoạn đầu đọc to và nhanh như chuông báo thức. Đoạn sau đọc khẽ dần như ru ngủ.",
          lines: [["快快起床，快快起床，7点啦，7点啦。", "Dậy mau, dậy mau, 7 giờ rồi, 7 giờ rồi."], ["太阳已经很高，太阳已经很高。", "Mặt trời đã lên cao, đã lên cao."], ["快起床，快起床！", "Dậy mau, dậy mau!"], ["快快睡觉，快快睡觉，9点啦，9点啦。", "Ngủ mau, ngủ mau, 9 giờ rồi, 9 giờ rồi."], ["月亮已经很高，月亮已经很高。", "Mặt trăng đã lên cao, đã lên cao."], ["快睡觉，快睡觉！", "Ngủ mau, ngủ mau!"]] },
        story: { zh: "你怎么不起床？", vi: "Sao bạn chưa dậy?", note: "Đọc truyện rồi đóng vai. Đoán xem vì sao các bạn của sóc con không dậy.",
          pics: [
            { image: img("story-1"), vi: "Tuyết rơi, sóc con xin đi chơi", lines: [["shu", "妈妈，我要和朋友们出去玩！", "Mẹ ơi, con muốn ra ngoài chơi với các bạn!"], ["shuma", "去吧。", "Con đi đi."]] }, { image: img("story-2"), vi: "Sóc con gọi các bạn", lines: [["shu", "你们在哪儿？快出来玩吧！", "Các bạn ở đâu? Mau ra chơi đi!"]] },
            { image: img("story-3"), vi: "Trước hang gấu", lines: [["shu", "大熊哥哥，你今天怎么不起床？", "Anh gấu ơi, sao hôm nay anh chưa dậy?"]] }, { image: img("story-4"), vi: "Bên bờ ao đóng băng", lines: [["shu", "青蛙弟弟，你今天怎么不起床？", "Em ếch ơi, sao hôm nay em chưa dậy?"]] },
            { image: img("story-5"), vi: "Ông dê kể cho sóc con nghe", lines: [["shu", "它们今天怎么都不起床？", "Sao hôm nay các bạn ấy đều không dậy ạ?"], ["yang", "冬天它们每天睡觉，不起床。", "Mùa đông các bạn ấy ngủ suốt ngày, không dậy đâu."]] },
          ] },
      },
      {
        id: "5", time: "练一练", zh: "你早上几点起床", tone: "nǐ jǐ diǎn shuì jiào", title: "Làm bài trong sách", say: "你早上几点起床？", place: "Còn sớm, ngồi vào bàn làm bài kiểm tra trong sách nhé.", image: img("scene-5"), book: "Sách trang 12", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe hai bạn nói rồi chọn hình. Câu 5 đến 8: đọc rồi chọn hình A, B, C hay D.", bank: [["A", img("test-a"), null, "bạn gái vươn vai trên giường"], ["B", img("test-b"), null, "bạn nhỏ xua tay không ăn"], ["C", img("test-c"), null, "bàn tay giơ hai ngón"], ["D", img("test-d"), null, "đồng hồ mười giờ"]],
          items: [
            { kind: "abc", lines: [["a", "你明天几点去学校？"], ["b", "9点。"]], pics: [img("test-1a"), img("test-1b"), img("test-1c")], a: "B", vi: "Ngày mai bạn đến trường lúc mấy giờ? 9 giờ.", why: "Đồng hồ B chỉ 9 giờ." },
            { kind: "abc", lines: [["a", "今天晚上我们吃什么？"], ["b", "吃米饭可以吗？"]], pics: [img("test-2a"), img("test-2b"), img("test-2c")], a: "C", vi: "Tối nay mình ăn gì? Ăn cơm được không?", why: "米饭 là cơm." },
            { kind: "abc", lines: [["a", "再见！"], ["b", "再见！我们星期四见！"]], pics: [img("test-3a"), img("test-3b"), img("test-3c")], a: "B", vi: "Tạm biệt! Tạm biệt! Thứ Năm gặp lại nhé!", why: "Bạn ở hình B đang vẫy tay." },
            { kind: "abc", lines: [["mingming", "爸爸，星期一我可以不去学校吗？"], ["", "不可以。"]], pics: [img("test-4a"), img("test-4b"), img("test-4c")], a: "B", vi: "Bố ơi, thứ Hai con không đi học được không? Không được.", why: "Bàn tay chặn lại nghĩa là không được." },
            { kind: "pick", lines: [["a", "我晚上9点睡觉，你呢？"], ["b", "我10点多睡觉。"]], a: "D", vi: "Tớ ngủ lúc 9 giờ tối, còn bạn? Hơn 10 giờ tớ mới ngủ.", why: "10点多: hơn 10 giờ." }, { kind: "pick", lines: [["a", "你要吃苹果吗？"], ["b", "不吃，谢谢！"]], a: "B", vi: "Bạn muốn ăn táo không? Tớ không ăn, cảm ơn!", why: "不吃 là không ăn." },
            { kind: "pick", lines: [["a", "你早上几点起床？"], ["b", "7点。"]], a: "A", vi: "Buổi sáng bạn dậy lúc mấy giờ? 7 giờ.", why: "Bạn gái vừa thức dậy." }, { kind: "pick", lines: [["a", "你星期几去中国？"], ["b", "星期二。"]], a: "C", vi: "Thứ mấy bạn đi Trung Quốc? Thứ Ba.", why: "星期二 có số 二, giơ hai ngón tay." },
          ] },
        tricky: [["q", "qǐ", "Bật hơi mạnh, đọc như “chỉ” có luồng hơi, giọng xuống rồi lên.", "起"], ["z", "zǎo", "Không uốn lưỡi, đọc “chảo” thật nhẹ, giọng xuống rồi lên.", "早"], ["sh", "shuì", "Uốn lưỡi, đọc “suây”, giọng rơi.", "睡"], ["ch", "chuáng", "Uốn lưỡi và bật hơi, giọng đi lên.", "床"]],
      },
    ],
    walk: { intro: "Đi hết một ngày với Tinh Tinh. Nói đúng câu thì thắp được một vì sao.", got: "Một vì sao sáng lên!", all: "Cả sáu vì sao đều sáng. Chúc ngủ ngon!", some: "Có {n} vì sao sáng rồi. Đi lại một ngày để sáng đủ sáu vì sao nhé.",
      stops: [
        { time: "7:00", vi: "Gọi em trai dậy thật nhanh.", a: "快快起床！", o: ["快快睡觉！", "请坐。"] }, { time: "8:00", vi: "Hỏi bạn sáng dậy lúc mấy giờ.", a: "你早上几点起床？", o: ["你几点睡觉？", "你几岁？"] }, { time: "12:00", vi: "Nói giờ dậy của mình rồi hỏi lại bạn.", a: "我7点起床，你呢？", o: ["我起床7点。", "你呢我7点？"] },
        { time: "17:00", vi: "Khát nước quá, nói mình muốn gì.", a: "我要喝水。", o: ["我要睡觉。", "我不喝水。"] }, { time: "20:00", vi: "Xin mẹ tối nay không ngủ.", a: "今天晚上我可以不睡觉吗？", o: ["今天早上我可以不起床吗？", "我要睡觉。"] }, { time: "21:00", vi: "Nói mình ngủ lúc 9 giờ tối.", a: "我晚上9点睡觉。", o: ["我早上9点起床。", "我9点去学校。"] },
      ] },
    cando: [["Hỏi bạn dậy lúc mấy giờ", "你早上几点起床？"], ["Nói giờ mình dậy", "我7点起床。"], ["Hỏi lại với 呢", "我7点起床，你呢？"], ["Nói từ thứ mấy đến thứ mấy", "星期一到星期五"], ["Nói mình muốn làm gì", "我要喝水。"]],
    questions: [
      mc("1", "Thứ Hai đến thứ Sáu, Tinh Tinh dậy lúc mấy giờ?", "7点", ["12点", "9点"], "星期一到星期五我7点起床。"), mc("1", "Thứ Bảy, Tinh Tinh dậy lúc mấy giờ?", "12点", ["7点", "8点"]), or("1", "Xếp câu: Buổi sáng bạn dậy lúc mấy giờ?", ["你", "早上", "几点", "起床？"]), li("1", "起床", "起床", ["睡觉", "早上"]), tn("1", "早", "zǎo", ["zāo", "zào"]),
      mc("2", "Minh Minh muốn làm gì?", "看小鱼", ["吃小鱼", "喝水"], "我要看小鱼几点睡觉。"), or("2", "Xếp câu: Bạn muốn làm gì?", ["你", "要", "做", "什么？"]), li("2", "晚上", "晚上", ["早上", "上学"]), tn("2", "要", "yào", ["yāo", "yáo"]), tf("2", "睡觉 nghĩa là thức dậy.", "Sai", "睡觉 là ngủ."),
      mc("3", "“Từ 3 giờ đến 5 giờ” là câu nào?", "三点到五点", ["三点和五点", "五点到三点"]), or("3", "Xếp câu: Tớ ngủ lúc 9 giờ tối.", ["我", "晚上", "9点", "睡觉。"]), mc("3", "我8点起床，你___？", "呢", ["吗", "几"], "你呢: còn bạn?"), tf("3", "Tiếng Trung nói việc trước, giờ sau: 我起床7点。", "Sai", "Nói 我7点起床。"), tn("3", "到", "dào", ["dāo", "dǎo"]),
      mc("4", "太阳已经很高。 Lúc này là lúc nào?", "早上", ["晚上", "冬天"], "Mặt trời lên cao rồi, dậy thôi."), mc("4", "Vì sao gấu và ếch không dậy?", "冬天它们每天睡觉。", ["它们去学校。", "它们要喝水。"]), li("4", "月亮", "月亮", ["太阳", "月月"]), or("4", "Xếp câu: Sao hôm nay bạn chưa dậy?", ["你", "今天", "怎么", "不起床？"]), tf("4", "Sóc mẹ cho sóc con ra ngoài chơi.", "Đúng", "Sóc mẹ nói: 去吧。"),
      mc("5", "你星期几去中国？ Trả lời thế nào?", "星期二。", ["两点。", "二月。"]), mc("5", "你要吃苹果吗？ Mình không muốn ăn.", "不吃，谢谢！", ["不客气！", "没关系！"]), li("5", "几点", "几点", ["几岁", "几口"]), tf("5", "10点多 là hơn 10 giờ.", "Đúng"),
    ],
    /* the sun slider: hour, picture, sentence, Vietnamese, how high the sun or the moon stands (0 to 1), night */
    day: [[7, "w-qichuang", "我早上7点起床。", "Tớ dậy lúc 7 giờ sáng.", .15, 0], [8, "d-school", "我8点去学校。", "Tớ đến trường lúc 8 giờ.", .5, 0], [12, "d-lunch", "我12点吃米饭。", "Tớ ăn cơm lúc 12 giờ.", 1, 0], [15, "d-water", "我下午3点喝水。", "Tớ uống nước lúc 3 giờ chiều.", .6, 0], [18, "d-dinner", "我晚上6点吃面条。", "Tớ ăn mì lúc 6 giờ tối.", .15, .5], [21, "w-shuijiao", "我晚上9点睡觉。", "Tớ ngủ lúc 9 giờ tối.", .8, 1]],
    /* My Schedule, book page 10: three kinds of day, four things, the hours to choose from (0: not at all) */
    plan: { days: [["星期一到星期五", "Thứ Hai đến thứ Sáu", [7, 8, 12, 9]], ["星期六", "Thứ Bảy", [8, 0, 12, 10]], ["星期天", "Chủ nhật", [9, 0, 11, 9]]], acts: [["起床", "dậy", "w-qichuang", [6, 7, 8, 9, 10, 11, 12]], ["去学校", "đến trường", "d-school", [7, 8, 9, 0]], ["吃米饭", "ăn cơm", "d-lunch", [11, 12, 1]], ["睡觉", "ngủ", "w-shuijiao", [8, 9, 10, 11]]] },
    extraSay: ["我早上7点起床。", "我8点去学校。", "我12点吃米饭。", "我下午3点喝水。", "我晚上6点吃面条。", "我晚上9点睡觉。", "星期一到星期五", "星期六", "星期天", ...[6, 7, 8, 9, 10, 11, 12].map((n) => `我${n}点起床。`), ...[7, 8, 9].map((n) => `我${n}点去学校。`), "我不去学校。", ...[11, 12, 1].map((n) => `我${n}点吃米饭。`), ...[8, 9, 10, 11].map((n) => `我${n}点睡觉。`)],
  };
})();
