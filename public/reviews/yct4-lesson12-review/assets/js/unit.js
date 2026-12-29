/* YCT 4 (YCT标准教程 4), Lesson 12: 复习, the review of the whole book. All content of the review page and the presentation. Source: book pages 58–59 and the word list on pages 60–61.
   For children of about 6 to 10. The unit's own games: play.js. The four folder names 学习, 生活, 健康, 交通 put the book's English labels (study, daily life, health, transportation) into Chinese. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  window.PCA_UNIT = {
    meta: {
      id: "yct4-lesson12-review", course: "YCT 4", lesson: "Bài 12", kit: "yct", digits: true,
      title: "复习", titlePy: "fùxí", titleVi: "Ôn cả sách YCT 4", hero: "一起复习吧！", heroPy: "yì qǐ fù xí ba",
      line: "Xem hình, nói to từ đó, rồi bỏ vào đúng ngăn hồ sơ!",
      about: "Ôn cả sách qua chiếc tủ gỗ nhiều ngăn: xếp 21 hình vào bốn ngăn hồ sơ (học tập, cuộc sống, sức khỏe, đi lại), vỗ tay đoán 14 từ trong tủ ngăn kéo, nối 10 cặp đèn lồng trái nghĩa, hỏi đáp theo tranh, vòng ôn 11 bài đã học và giấy khen in được.",
      theme: "#b5541c", navLabel: "Ngăn tủ", startLabel: "Mở tủ", home: "../../index.html",
    },
    design: { concept: "an old wooden cabinet with many drawers", navigation: "a row of drawer fronts with brass knobs", signature: "four lavender folders to sort the 21 pictures of the book", fonts: ["Shantell Sans", "LXGW WenKai GB", "Andika"], palette: ["#b5541c", "#3d1f0e", "#fff3e3", "#d8362a", "#8a6cc4"] },
    hero: { image: img("hero"), focus: "50% 40%" },
    /* page 58: the four folders and the 21 pictures in the book's order */
    folders: [["study", "学习", "Học tập"], ["life", "生活", "Cuộc sống"], ["health", "健康", "Sức khỏe"], ["transport", "交通", "Đi lại"]],
    pics: [["看电影", "xem phim", "s-kandianying", "life"], ["手机", "điện thoại di động", "s-shouji", "life"], ["看书", "đọc sách", "s-kanshu", "study"], ["裤子", "cái quần", "s-kuzi", "life"], ["电脑", "máy tính", "s-diannao", "study"], ["果汁", "nước hoa quả", "s-guozhi", "life"], ["教室", "lớp học", "s-jiaoshi", "study"],
      ["裙子", "cái váy", "s-qunzi", "life"], ["生病", "bị ốm", "s-shengbing", "health"], ["飞机", "máy bay", "s-feiji", "transport"], ["读不懂", "đọc không hiểu", "s-dubudong", "study"], ["感冒", "bị cảm", "s-ganmao", "health"], ["洗澡", "tắm", "s-xizao", "life"], ["公共汽车", "xe buýt", "s-gonggongqiche", "transport"],
      ["车站", "bến xe", "s-chezhan", "transport"], ["吃药", "uống thuốc", "s-chiyao", "health"], ["雨伞", "cái ô", "s-yusan", "life"], ["上网", "lên mạng", "s-shangwang", "study"], ["路", "con đường", "s-lu", "transport"], ["头疼", "đau đầu", "s-touteng", "health"], ["杯子", "cái cốc", "s-beizi", "life"]],
    /* page 59: the drawers of the cabinet, row by row, as in the book (null: a drawer with only a knob). Every word has two sentences with a clap where the word goes; the first comes from the book's key sentences wherever one has the word. */
    drawers: [
      { zh: "就", vi: "đã (sớm thế đã…)", o: ["完", "次"], clues: [["早上八点半___开门。", "Tám giờ rưỡi sáng đã mở cửa rồi."], ["我六点___起床了。", "Sáu giờ tớ đã dậy rồi."]] },
      { zh: "次", vi: "lần", o: ["件", "条"], clues: [["我坐过一___飞机。", "Tớ đã đi máy bay một lần."], ["我去过两___动物园。", "Tớ đã đi sở thú hai lần."]] },
      { zh: "一点儿", vi: "một chút", o: ["时候", "次"], clues: [["我吃了___面包。", "Tớ đã ăn một chút bánh mì."], ["我喝了___水。", "Tớ đã uống một chút nước."]] },
      { zh: "条", vi: "con, chiếc (vật dài)", o: ["件", "次"], clues: [["去动物园走这___路，对吗？", "Đi sở thú thì đi con đường này, đúng không?"], ["我有一___新裤子。", "Tớ có một chiếc quần mới."]] },
      { zh: "件", vi: "chiếc, bộ (quần áo)", o: ["条", "次"], clues: [["今天你穿哪___衣服？", "Hôm nay bạn mặc bộ quần áo nào?"], ["妈妈买了一___新衣服。", "Mẹ mua một bộ quần áo mới."]] },
      { zh: "难", vi: "khó", o: ["忙", "完"], clues: [["写汉字很___。", "Viết chữ Hán rất khó."], ["这个题不___。", "Câu hỏi này không khó."]] },
      null,
      { zh: "忙", vi: "bận", o: ["难", "快"], clues: [["因为爸爸有很多事情，所以很___。", "Vì bố có nhiều việc nên rất bận."], ["妈妈今天很___。", "Hôm nay mẹ rất bận."]] },
      null, null,
      { zh: "完", vi: "xong, hết", o: ["就", "开"], clues: [["老虎杯子都卖___了。", "Cốc con hổ bán hết rồi."], ["我吃___饭了。", "Tớ ăn cơm xong rồi."]] },
      null,
      { zh: "迟到", vi: "đến muộn", o: ["休息", "时间"], clues: [["快走吧，要___了！", "Đi nhanh lên, sắp muộn rồi!"], ["上课不要___。", "Đi học đừng đến muộn."]] },
      { zh: "休息", vi: "nghỉ ngơi", o: ["迟到", "上网"], clues: [["爸爸为什么不___？", "Tại sao bố không nghỉ ngơi?"], ["你生病了，在家___吧。", "Bạn ốm rồi, ở nhà nghỉ đi."]] },
      { zh: "时候", vi: "lúc, khi", o: ["时间", "一点儿"], clues: [["你是什么___去的？", "Bạn đi lúc nào?"], ["你什么___来？", "Khi nào bạn đến?"]] },
      { zh: "时间", vi: "thời gian", o: ["时候", "次"], clues: [["你学汉语多长___了？", "Bạn học tiếng Trung bao lâu rồi?"], ["我今天没有___。", "Hôm nay tớ không có thời gian."]] },
      { zh: "它", vi: "nó (con vật, đồ vật)", o: ["他", "她"], clues: [["___长得很快。", "Nó lớn rất nhanh."], ["我有一只小猫，___很可爱。", "Tớ có một chú mèo nhỏ, nó rất đáng yêu."]] },
      { zh: "为什么", vi: "tại sao", o: ["什么时候", "多少"], clues: [["爸爸___不休息？", "Tại sao bố không nghỉ ngơi?"], ["你___不吃药？", "Sao bạn không uống thuốc?"]] },
    ],
    /* page 59: the words on top and the lanterns below, in the book's order; 远 and 近 are joined in the book as the example */
    tops: [["远", "xa"], ["快", "nhanh"], ["黑", "đen"], ["多", "nhiều"], ["好", "tốt"], ["左", "trái"], ["前", "trước"], ["买", "mua"], ["进", "vào"], ["开", "mở"]],
    lanterns: [["关", "đóng", "开"], ["出", "ra", "进"], ["白", "trắng", "黑"], ["近", "gần", "远"], ["慢", "chậm", "快"], ["坏", "xấu, hỏng", "好"], ["卖", "bán", "买"], ["右", "phải", "左"], ["后", "sau", "前"], ["少", "ít", "多"]],
    lookback: [["我们有一百零八个学生。", "Bài 1: số lớn", "yct4-lesson1-hundred"], ["你学汉语多长时间了？", "Bài 2: bao lâu rồi", "yct4-lesson2-comic"], ["早上八点半就开门。", "Bài 3: giờ mở cửa", "yct4-lesson3-gift-shop"], ["我感冒了。", "Bài 4: bị ốm", "yct4-lesson4-cold"], ["把门关上。", "Bài 5: câu có 把", "yct4-lesson5-close-door"], ["你去过我们的新教室吗？", "Bài 6: đã từng đi", "yct4-lesson6-new-classroom"], ["你们每天怎么去学校？", "Bài 7: đi bằng gì", "yct4-lesson7-bus-route"], ["要下雨了。", "Bài 8: sắp… rồi", "yct4-lesson8-rain"], ["你是什么时候去的？", "Bài 9: 是……的", "yct4-lesson9-first-flight"], ["爸爸为什么不休息？", "Bài 10: tại sao", "yct4-lesson10-busy"], ["它长得很快。", "Bài 11: lớn nhanh", "yct4-lesson11-panda"]],
    lexicon: {
      /* earlier lessons */ "脑": "nǎo", "你们": "nǐ men", "大家": "dà jiā", "学生": "xué shēng", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "天": "tiān", "是": "shì", "很": "hěn", "一": "yī", "几": "jǐ", "妈妈": "mā ma", "的": "de", "这": "zhè", "哪": "nǎ", "吗": "ma", "十": "shí", "有": "yǒu", "个": "gè", "没": "méi", "两": "liǎng", "百": "bǎi", "零": "líng", "书": "shū", "三": "sān", "六": "liù", "八": "bā", "今天": "jīn tiān", "今": "jīn", "新": "xīn", "真": "zhēn", "去": "qù", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "在": "zài", "店": "diàn", "电": "diàn", "影": "yǐng", "能": "néng", "边": "biān", "售货员": "shòu huò yuán", "商店": "shāng diàn", "一百": "yì bǎi", "穿": "chuān", "分": "fēn", "这个": "zhè ge", "水": "shuǐ", "衣": "yī", "果": "guǒ", "中": "zhōng", "我们": "wǒ men", "爸爸": "bà ba", "没有": "méi yǒu", "饭": "fàn", "上课": "shàng kè", "上": "shàng", "到": "dào", "医生": "yī shēng", "弟弟": "dì di", "起床": "qǐ chuáng", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "不要": "bú yào", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "床": "chuáng", "半": "bàn", "下": "xià", "雨": "yǔ", "了": "le", "来": "lái", "病": "bìng", "喝": "hē", "可": "kě", "以": "yǐ", "月": "yuè", "服务员": "fú wù yuán", "杯": "bēi", "很忙": "hěn máng", "都": "dōu", "字": "zì", "汉语": "Hàn yǔ", "早": "zǎo", "她们": "tā men", "晚": "wǎn", "很多": "hěn duō", "同学们": "tóng xué men", "爱": "ài", "早上": "zǎo shang", "晚上": "wǎn shang", "飞": "fēi", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "哥哥": "gē ge", "妹妹": "mèi mei", "事": "shì", "只": "zhī", "一只": "yì zhī", "猫": "māo", "小猫": "xiǎo māo", "小狗": "xiǎo gǒu", "间": "jiān", "过": "guò", "教": "jiào", "走": "zǒu", "起": "qǐ", "洗": "xǐ", "拿": "ná", "面": "miàn", "爸": "bà", "门": "mén", "词": "cí", "休": "xiū", "息": "xi", "服": "fú", "鱼": "yú", "头": "tóu", "动": "dòng", "很慢": "hěn màn", "很快": "hěn kuài", "儿": "ér", "情": "qíng", "每": "měi", "写汉字": "xiě hàn zì", "站": "zhàn", "一次": "yí cì", "网": "wǎng", "包": "bāo", "长": "cháng", "一条": "yì tiáo", "这条": "zhè tiáo", "这只": "zhè zhī", "远不远": "yuǎn bu yuǎn", "子": "zi", "什": "shén", "么": "me", "复": "fù", "习": "xí", "我的": "wǒ de", "校": "xiào", "到了": "dào le", "把": "bǎ", "不懂": "bù dǒng", "准": "zhǔn", "星": "xīng", "几点": "jǐ diǎn", "汉": "hàn", "为": "wèi", "室": "shì", "园": "yuán", "在家": "zài jiā", "十一": "shí yī", "一点": "yì diǎn", "吃了": "chī le", "喝了": "hē le", "不吃": "bù chī", "熊猫": "xióng māo", "八个": "bā gè", "动物": "dòng wù", "活": "huó", "不下雨": "bú xià yǔ", "八点": "bā diǎn", "得很快": "de hěn kuài", "站在": "zhàn zài", "这条路": "zhè tiáo lù", "商": "shāng", "澡": "zǎo", "长时间": "cháng shí jiān", "程": "chéng", "物": "wù", "感": "gǎn", "交": "jiāo", "通": "tōng", "拍": "pāi", "棒": "bàng", "病了": "bìng le", "公": "gōng", "虎": "hǔ", "汽车": "qì chē", "标准": "biāo zhǔn", "健": "jiàn", "连": "lián", "猜": "cāi", "怎么了": "zěn me le", "不休息": "bù xiū xi", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "问一问": "wèn yi wèn", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "怎": "zěn", "骆驼": "luò tuo", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "汁": "zhī", "很多事": "hěn duō shì",
      "复习": "fù xí", "一起": "yì qǐ", "吧": "ba", "学习": "xué xí", "生活": "shēng huó", "健康": "jiàn kāng", "交通": "jiāo tōng", "和": "hé",
      "教室": "jiào shì", "上网": "shàng wǎng", "看书": "kàn shū", "电脑": "diàn nǎo", "读不懂": "dú bu dǒng", "读": "dú", "懂": "dǒng", "果汁": "guǒ zhī", "裤子": "kù zi", "裙子": "qún zi", "裙": "qún", "洗澡": "xǐ zǎo", "雨伞": "yǔ sǎn", "伞": "sǎn", "杯子": "bēi zi", "手机": "shǒu jī", "看电影": "kàn diàn yǐng", "电影": "diàn yǐng",
      "头疼": "tóu téng", "疼": "téng", "感冒": "gǎn mào", "生病": "shēng bìng", "吃药": "chī yào", "药": "yào", "飞机": "fēi jī", "公共汽车": "gōng gòng qì chē", "车站": "chē zhàn", "车": "chē", "路": "lù",
      "就": "jiù", "次": "cì", "一点儿": "yì diǎn r", "条": "tiáo", "件": "jiàn", "难": "nán", "忙": "máng", "完": "wán", "迟到": "chí dào", "休息": "xiū xi", "时候": "shí hou", "时间": "shí jiān", "它": "tā", "为什么": "wèi shén me", "什么时候": "shén me shí hou", "多少": "duō shao", "他": "tā", "她": "tā",
      "远": "yuǎn", "快": "kuài", "黑": "hēi", "多": "duō", "好": "hǎo", "左": "zuǒ", "前": "qián", "买": "mǎi", "进": "jìn", "开": "kāi", "关": "guān", "出": "chū", "白": "bái", "近": "jìn", "慢": "màn", "坏": "huài", "卖": "mài", "右": "yòu", "后": "hòu", "少": "shǎo",
      "左边": "zuǒ bian", "右边": "yòu bian", "前边": "qián bian", "反义词": "fǎn yì cí", "拍手猜词": "pāi shǒu cāi cí", "分一分": "fēn yi fēn", "说一说": "shuō yi shuō", "猜一猜": "cāi yi cāi", "连一连": "lián yi lián",
      "我们有一百零八个学生": "wǒ men yǒu yì bǎi líng bā ge xué sheng", "一百零八": "yì bǎi líng bā", "多长时间": "duō cháng shí jiān", "早上八点半": "zǎo shang bā diǎn bàn", "开门": "kāi mén", "关门": "guān mén", "把门关上": "bǎ mén guān shang", "关上": "guān shang",
      "去过": "qù guo", "坐过": "zuò guo", "新教室": "xīn jiào shì", "每天": "měi tiān", "怎么": "zěn me", "要下雨了": "yào xià yǔ le", "下雨": "xià yǔ", "去的": "qù de", "长得": "zhǎng de", "长得很快": "zhǎng de hěn kuài",
      "老虎": "lǎo hǔ", "卖完": "mài wán", "面包": "miàn bāo", "动物园": "dòng wù yuán", "衣服": "yī fu", "写": "xiě", "汉字": "hàn zì", "题": "tí", "事情": "shì qing", "因为": "yīn wèi", "所以": "suǒ yǐ", "可爱": "kě ài", "跑得": "pǎo de", "跑": "pǎo", "得": "de",
      "你真棒": "nǐ zhēn bàng", "十一课": "shí yī kè", "不远": "bù yuǎn", "不快": "bú kuài", "不多": "bù duō", "不是": "bú shì", "不关门": "bù guān mén", "中午": "zhōng wǔ", "下午": "xià wǔ", "三点": "sān diǎn", "学校": "xué xiào", "去学校": "qù xué xiào", "北京": "Běi jīng", "坐飞机": "zuò fēi jī", "坐": "zuò",
    },
    cast: {
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
    },
    lessons: [
      {
        id: "1", time: "分一分", zh: "学习和生活", tone: "xué xí hé shēng huó", title: "Ngăn học tập và ngăn cuộc sống", say: "我的手机能上网。", place: "Chiếc tủ gỗ có bốn ngăn hồ sơ. Mở hai ngăn đầu: đồ học tập và đồ dùng hằng ngày.", image: img("scene-1"), book: "Sách trang 58",
        sort: ["study", "life"],
        words: [w("教室", "jiàoshì", "danh từ", "lớp học", "classroom", "giáo thất", "s-jiaoshi", [["我们的新教室", "lớp học mới của chúng mình"]]), w("上网", "shàngwǎng", "động từ", "lên mạng", "to go online", "thượng võng", "s-shangwang", [["手机能上网", "điện thoại lên mạng được"]]), w("看书", "kànshū", "cụm từ", "đọc sách", "to read a book", "khán thư", "s-kanshu", [["在看书", "đang đọc sách"]]), w("电脑", "diànnǎo", "danh từ", "máy tính", "computer", "điện não", "s-diannao", [["新电脑", "máy tính mới"]]), w("读不懂", "dú bu dǒng", "cụm từ", "đọc không hiểu", "can't understand (reading)", "độc bất đổng", "s-dubudong", [["这个题我读不懂。", "Câu hỏi này tớ đọc không hiểu."]]),
          w("果汁", "guǒzhī", "danh từ", "nước hoa quả", "juice", "quả trấp", "s-guozhi", [["喝果汁", "uống nước hoa quả"]]), w("裤子", "kùzi", "danh từ", "cái quần", "trousers", "khố tử", "s-kuzi", [["一条裤子", "một chiếc quần"]]), w("裙子", "qúnzi", "danh từ", "cái váy", "dress, skirt", "quần tử", "s-qunzi", [["一条裙子", "một chiếc váy"]]), w("洗澡", "xǐzǎo", "động từ", "tắm", "to take a bath", "tẩy táo", "s-xizao", [["晚上洗澡", "tắm buổi tối"]]),
          w("雨伞", "yǔsǎn", "danh từ", "cái ô", "umbrella", "vũ tản", "s-yusan", [["拿雨伞", "cầm ô"]]), w("杯子", "bēizi", "danh từ", "cái cốc", "cup, mug", "bôi tử", "s-beizi", [["老虎杯子", "cốc hình con hổ"]]), w("手机", "shǒujī", "danh từ", "điện thoại di động", "mobile phone", "thủ cơ", "s-shouji", [["新手机", "điện thoại mới"]]), w("看电影", "kàn diànyǐng", "cụm từ", "xem phim", "to see a film", "khán điện ảnh", "s-kandianying", [["去看电影", "đi xem phim"]])],
        grammar: [], strokes: ["脑", "伞"],
      },
      {
        id: "2", time: "说一说", zh: "健康和交通", tone: "jiàn kāng hé jiāo tōng", title: "Ngăn sức khỏe và ngăn đi lại", say: "我坐公共汽车去学校。", place: "Hai ngăn còn lại: khi bị ốm và khi đi đâu đó. Rồi xếp đủ 21 hình vào bốn ngăn.", image: img("scene-2"), book: "Sách trang 58",
        sort: ["study", "life", "health", "transport"],
        words: [w("头疼", "tóuténg", "cụm từ", "đau đầu", "headache", "đầu đông", "s-touteng", [["我头疼。", "Tớ đau đầu."]]), w("感冒", "gǎnmào", "động từ", "bị cảm", "to have a cold", "cảm mạo", "s-ganmao", [["我感冒了。", "Tớ bị cảm rồi."]]), w("生病", "shēngbìng", "động từ", "bị ốm", "to be sick", "sinh bệnh", "s-shengbing", [["生病了", "bị ốm rồi"]]), w("吃药", "chīyào", "cụm từ", "uống thuốc", "to take medicine", "ngật dược", "s-chiyao", [["要吃药", "phải uống thuốc"]], "Người Trung Quốc nói 吃药 (ăn thuốc), không nói 喝药."),
          w("飞机", "fēijī", "danh từ", "máy bay", "plane", "phi cơ", "s-feiji", [["坐飞机", "đi máy bay"]]), w("公共汽车", "gōnggòng qìchē", "danh từ", "xe buýt", "bus", "công cộng khí xa", "s-gonggongqiche", [["坐公共汽车", "đi xe buýt"]]), w("车站", "chēzhàn", "danh từ", "bến xe", "bus stop", "xa trạm", "s-chezhan", [["去车站", "ra bến xe"]]), w("路", "lù", "danh từ", "con đường", "road", "lộ", "s-lu", [["这条路", "con đường này"]])],
        grammar: [], strokes: ["药", "车"],
        cards: { zh: "说一说", vi: "Ốm thì nói gì, đi bằng gì", note: "Bạn A hỏi, bạn B trả lời. Rồi đổi vai, nói chuyện thật của bạn.",
          items: [{ image: img("ask-1"), q: "Bạn ấy bị sao thế?", lines: [["a", "你怎么了？", "Bạn bị sao thế?"], ["b", "我头疼。", "Tớ đau đầu."]] }, { image: img("ask-2"), q: "Bị cảm thì làm gì?", lines: [["a", "你感冒了吗？", "Bạn bị cảm à?"], ["b", "我感冒了，要吃药。", "Tớ bị cảm rồi, phải uống thuốc."]] },
            { image: img("ask-3"), q: "Hằng ngày đến trường bằng gì?", lines: [["a", "你们每天怎么去学校？", "Hằng ngày các bạn đến trường bằng gì?"], ["b", "我坐公共汽车去学校。", "Tớ đi xe buýt đến trường."]] }, { image: img("ask-4"), q: "Đi Bắc Kinh bằng gì?", lines: [["a", "你们是怎么去北京的？", "Các bạn đi Bắc Kinh bằng gì?"], ["b", "我们是坐飞机去的。", "Chúng tớ đi bằng máy bay."]] }] },
      },
      {
        id: "3", time: "猜一猜", zh: "拍手猜词", tone: "pāi shǒu cāi cí", title: "Tủ ngăn kéo: vỗ tay đoán từ", say: "要迟到了！", place: "Tủ gỗ có mười bốn ngăn kéo, mỗi ngăn giấu một từ. Các bạn nói câu, đến chỗ có từ đó thì vỗ tay. Bạn đoán xem là từ gì!", image: img("scene-3"), book: "Sách trang 59",
        words: [], strokes: ["忙", "完"],
        grammar: [
          { title: "条, 件, 次: đếm cho đúng", formula: ["số", "条 / 件 / 次", "đồ vật"], image: img("w-liangci"), vi: "条 đếm vật dài như con đường, chiếc quần. 件 đếm quần áo. 次 đếm số lần.",
            arrows: [{ from: "去动物园走这路。", to: "去动物园走这条路。", why: "Con đường là vật dài: dùng 条." }, { from: "今天你穿哪衣服？", to: "今天你穿哪件衣服？", why: "Quần áo đếm bằng 件." }, { from: "我坐过飞机。", to: "我坐过一次飞机。", why: "Thêm 一次: đã đi một lần." }],
            ex: [["去动物园走这条路，对吗？", "Đi sở thú thì đi con đường này, đúng không?"]], build: [["今天", "hôm nay"], ["你", "bạn"], ["穿", "mặc"], ["哪件", "bộ nào"], ["衣服？", "quần áo"]], buildVi: "Hôm nay bạn mặc bộ quần áo nào?" },
          { title: "就, 完 và 为什么", formula: ["早上八点半", "就", "开门"], image: img("w-weishenme"), vi: "就 đứng trước động từ: sớm thế đã… . 完 đứng sau động từ: xong, hết. 为什么 hỏi tại sao.",
            arrows: [{ from: "早上八点半开门。", to: "早上八点半就开门。", why: "Thêm 就: sớm thế đã mở cửa." }, { from: "老虎杯子都卖了。", to: "老虎杯子都卖完了。", why: "Thêm 完: bán hết rồi." }, { from: "爸爸不休息。", to: "爸爸为什么不休息？", why: "Thêm 为什么: hỏi tại sao." }],
            ex: [["因为爸爸有很多事情，所以很忙。", "Vì bố có nhiều việc nên rất bận."]], build: [["爸爸", "bố"], ["为什么", "tại sao"], ["不", "không"], ["休息？", "nghỉ ngơi"]], buildVi: "Tại sao bố không nghỉ ngơi?" },
        ],
      },
      {
        id: "4", time: "连一连", zh: "反义词", tone: "fǎn yì cí", title: "Đèn lồng trái nghĩa", say: "学校不远，很近。", place: "Mười chữ ở trên, mười chiếc đèn lồng ở dưới. Nối mỗi chữ với chữ ngược nghĩa, rồi hỏi đáp với bạn.", image: img("scene-4"), book: "Sách trang 59",
        words: [], grammar: [], strokes: ["远", "近"],
        cards: { zh: "问一问", vi: "Hỏi đáp bằng từ trái nghĩa", note: "Bạn A hỏi bằng một chữ, bạn B trả lời bằng chữ ngược nghĩa.",
          items: [{ image: img("opp-1"), q: "远 hay 近?", lines: [["a", "学校远不远？", "Trường có xa không?"], ["b", "不远，很近。", "Không xa, rất gần."]] }, { image: img("opp-2"), q: "快 hay 慢?", lines: [["a", "他跑得快吗？", "Bạn ấy chạy có nhanh không?"], ["b", "不快，他跑得很慢。", "Không nhanh, bạn ấy chạy rất chậm."]] }, { image: img("opp-3"), q: "黑 hay 白?", lines: [["a", "这只小猫是黑的吗？", "Chú mèo này màu đen à?"], ["b", "不是，它是白的。", "Không, nó màu trắng."]] },
            { image: img("opp-4"), q: "多 hay 少?", lines: [["a", "你们学校的学生多吗？", "Trường các bạn có nhiều học sinh không?"], ["b", "不多，我们有一百零八个学生。", "Không nhiều, chúng tớ có một trăm linh tám học sinh."]] }, { image: img("opp-5"), q: "开 hay 关?", lines: [["a", "商店中午关门吗？", "Cửa hàng buổi trưa có đóng cửa không?"], ["b", "中午不关门，下午三点关门。", "Buổi trưa không đóng, ba giờ chiều mới đóng."]] }, { image: img("opp-6"), q: "左 hay 右?", lines: [["a", "车站在左边吗？", "Bến xe ở bên trái à?"], ["b", "不是，车站在右边。", "Không, bến xe ở bên phải."]] }] },
        tricky: [["j", "jìn", "近 (gần) và 进 (vào) đọc giống hệt nhau, giọng rơi. Nhìn chữ mới biết nghĩa.", "近"], ["m", "mǎi", "买 (mua) giọng xuống rồi lên. 卖 (bán) mài giọng rơi thẳng.", "买"], ["k", "kāi", "Bật hơi mạnh, giọng cao và bằng.", "开"], ["g", "guān", "Không bật hơi, gần như “quan”, giọng cao và bằng.", "关"]],
      },
    ],
    walk: { intro: "Mở sáu ngăn kéo cuối. Nói đúng câu thì được một dấu.", got: "Đóng dấu rồi!", all: "Đủ sáu dấu! Bạn đã học xong YCT 4.", some: "Bạn có {n} dấu. Mở thêm một vòng cho đủ sáu dấu nhé.",
      stops: [
        { time: "1", vi: "Tớ bị cảm rồi.", a: "我感冒了。", o: ["我吃药了。", "我看电影了。"] }, { time: "2", vi: "Hỏi bạn hằng ngày đến trường bằng gì.", a: "你们每天怎么去学校？", o: ["你们每天几点去学校？", "你是什么时候去的？"] }, { time: "3", vi: "Tám giờ rưỡi sáng đã mở cửa rồi.", a: "早上八点半就开门。", o: ["早上八点半就关门。", "晚上八点半就开门。"] },
        { time: "4", vi: "Tại sao bố không nghỉ ngơi?", a: "爸爸为什么不休息？", o: ["爸爸什么时候休息？", "爸爸在休息。"] }, { time: "5", vi: "Sắp mưa rồi.", a: "要下雨了。", o: ["下雨了吗？", "不下雨了。"] }, { time: "6", vi: "Hôm nay bạn mặc bộ quần áo nào?", a: "今天你穿哪件衣服？", o: ["今天你买哪件衣服？", "今天你穿哪条裤子？"] },
      ] },
    cando: [["Gọi tên đồ học tập và đồ dùng", "手机、电脑、雨伞"], ["Nói khi bị ốm", "我感冒了，要吃药。"], ["Nói đi bằng gì", "我坐公共汽车去学校。"], ["Hỏi tại sao, hỏi khi nào", "你是什么时候去的？"], ["Nói từ trái nghĩa", "学校不远，很近。"]],
    questions: [
      mc("1", "Hình máy tính là từ nào?", "电脑", ["电影", "手机"]), li("1", "雨伞", "雨伞", ["杯子", "裙子"]), li("1", "看电影", "看电影", ["看书", "上网"]), mc("1", "“洗澡” bỏ vào ngăn nào?", "生活", ["学习", "交通"]), or("1", "Xếp câu: Điện thoại của tớ lên mạng được.", ["我的", "手机", "能", "上网。"]), tn("1", "裙", "qún", ["qūn", "qǔn"]),
      mc("2", "你怎么了？", "我头疼。", ["我坐飞机。", "我在车站。"]), li("2", "公共汽车", "公共汽车", ["飞机", "车站"]), mc("2", "Bị ốm thì nên làm gì?", "吃药", ["上网", "看电影"]), tf("2", "“我们是坐飞机去的” là chúng tớ đi bằng máy bay.", "Đúng"), or("2", "Xếp câu: Tớ đi xe buýt đến trường.", ["我", "坐", "公共汽车", "去学校。"]), tn("2", "药", "yào", ["yāo", "yǎo"]),
      mc("3", "今天你穿哪___衣服？", "件", ["条", "次"]), mc("3", "去动物园走这___路，对吗？", "条", ["件", "次"]), mc("3", "老虎杯子都卖___了。", "完", ["就", "难"]), li("3", "迟到", "迟到", ["休息", "时间"]), or("3", "Xếp câu: Tại sao bố không nghỉ ngơi?", ["爸爸", "为什么", "不", "休息？"]), tn("3", "忙", "máng", ["māng", "mǎng"]),
      mc("4", "“远” ngược nghĩa với chữ nào?", "近", ["进", "快"]), mc("4", "“买” ngược nghĩa với chữ nào?", "卖", ["开", "白"]), mc("4", "“开” ngược nghĩa với chữ nào?", "关", ["出", "后"]), tf("4", "“快” và “慢” là một cặp trái nghĩa.", "Đúng"), li("4", "卖", "卖", ["买", "来"]), tn("4", "买", "mǎi", ["mài", "māi"]),
    ],
    extraSay: ["我们有一百零八个学生。", "你学汉语多长时间了？", "早上八点半就开门。", "我感冒了。", "把门关上。", "你去过我们的新教室吗？", "你们每天怎么去学校？", "要下雨了。", "你是什么时候去的？", "爸爸为什么不休息？", "它长得很快。", "你真棒！"],
  };
})();
