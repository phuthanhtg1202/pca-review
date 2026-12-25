/* HSK 1 Lesson 11, 我读大学呢 All content of the review page and the presentation. Source: 新HSK教程 1, pages 78–85. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk1-lesson11-windows", course: "HSK 1", lesson: "Bài 11",
      title: "我读大学呢", titlePy: "wǒ dú dà xué ne", titleVi: "Tôi đang học đại học",
      hero: "你在做什么呢？", heroPy: "nǐ zài zuò shén me ne", line: "Nói ai đang làm gì, hỏi có hay không và kể mình sắp làm gì.",
      about: "Nói việc đang làm với 在, 正在, 呢; hỏi kiểu 是不是, 去不去; nói dự định với 要. Trang là một khu nhà buổi tối: bật đèn ô cửa nào sẽ thấy người ở đó đang làm gì. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#0d5a8a", navLabel: "Các ô cửa", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "an apartment house in the evening; each window shows somebody doing something right now", navigation: "a row of windows, the open one is lit", signature: "switch a light on and hear what is going on", fonts: ["Unbounded", "LXGW WenKai GB", "Andika"], palette: ["#0d5a8a", "#06243a", "#e4f1f8", "#ffe14d", "#ffffff"] },
    hero: { image: img("hero"), focus: "50% 40%" },

    lexicon: {
      /* earlier lessons */ "课文": "kè wén", "你们": "nǐ men", "学生": "xué shēng", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "李": "Lǐ", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "小": "xiǎo", "什么": "shén me", "不是": "bú shì", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "一": "yī", "几": "jǐ", "妈妈": "mā ma", "练习": "liàn xí", "王一雪": "Wáng Yī xuě", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "想": "xiǎng", "孩子": "hái zi", "一个": "yí gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "书": "shū", "五": "wǔ", "六": "liù", "今天": "jīn tiān", "今": "jīn", "会": "huì", "菜": "cài", "新": "xīn", "去": "qù", "哪儿": "nǎ r", "东西": "dōng xi", "非常": "fēi cháng", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "店": "diàn", "电": "diàn", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "小雪": "Xiǎo xuě", "那": "nà", "玩": "wán", "边": "biān", "这儿": "zhè r", "那儿": "nà r", "售货员": "shòu huò yuán", "水果": "shuǐ guǒ", "衣服": "yī fu", "件": "jiàn", "这件": "zhè jiàn", "贵": "guì", "不贵": "bú guì", "好看": "hǎo kàn", "这个": "zhè ge", "水": "shuǐ", "衣": "yī", "果": "guǒ", "中": "zhōng", "还是": "hái shì", "朋友": "péng you", "我们": "wǒ men", "中文": "Zhōng wén", "他": "tā", "喂": "wèi", "还": "hái", "忙": "máng", "和": "hé", "爸爸": "bà ba", "没有": "méi yǒu", "几岁": "jǐ suì", "呢": "ne", "岁": "suì", "星期": "xīng qī", "做饭": "zuò fàn", "不会": "bú huì", "做": "zuò", "它": "tā", "饭": "fàn", "电话": "diàn huà", "超市": "chāo shì", "他们": "tā men", "坐": "zuò", "上课": "shàng kè", "里": "li", "后": "hòu", "午饭": "wǔ fàn", "上": "shàng", "桌子上": "zhuō zi shang", "桌子": "zhuō zi", "到": "dào", "吃饭": "chī fàn", "医生": "yī shēng", "桌": "zhuō", "学习": "xué xí", "读书": "dú shū", "读": "dú", "朋友们": "péng you men", "唱": "chàng", "歌": "gē", "唱歌": "chàng gē", "电视": "diàn shì", "看电视": "kàn diàn shì", "友": "yǒu", "朋": "péng", "学中文": "xué Zhōng wén",
      "时候": "shí hou", "什么时候": "shén me shí hou", "饭店": "fàn diàn", "知道": "zhī dào", "不知道": "bù zhī dào", "知道不知道": "zhī dào bu zhī dào", "正在": "zhèng zài", "找": "zhǎo", "开车": "kāi chē", "车": "chē", "坐车": "zuò chē", "后边": "hòu bian", "是不是": "shì bu shì", "大学": "dà xué", "大学生": "dà xué shēng", "忙不忙": "máng bu máng", "学医": "xué yī", "医": "yī", "弟弟": "dì di", "起床": "qǐ chuáng", "睡觉": "shuì jiào", "睡": "shuì", "那里": "nà lǐ", "哪里": "nǎ lǐ", "昨天": "zuó tiān", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "不要": "bú yào", "小朋友": "xiǎo péng yǒu", "去不去": "qù bu qù", "好不好": "hǎo bu hǎo", "贵不贵": "guì bu guì", "有没有": "yǒu méi yǒu", "好看不好看": "hǎo kàn bu hǎo kàn", "不想": "bù xiǎng", "不去": "bú qù", "吃不吃": "chī bu chī", "学不学": "xué bu xué", "姐姐": "jiě jie", "打电话": "dǎ diàn huà", "学生们": "xué shēng men", "孩子们": "hái zi men", "觉": "jiào", "床": "chuáng", "开": "kāi", "知": "zhī",
    },

    cast: {
      wang: { zh: "王一飞", vi: "Vương Nhất Phi", image: "../_cast/assets/img/face-wang.webp", voice: "zh-CN-XiaoxiaoNeural" },
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
      liuming: { zh: "刘明", vi: "Lưu Minh", image: "../_cast/assets/img/face-liuming.webp", voice: "zh-CN-YunyangNeural" },
      xiaoxue: { zh: "刘小雪", vi: "Lưu Tiểu Tuyết", image: "../_cast/assets/img/face-xiaoxue.webp", voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "正在找呢", tone: "zhèng zài zhǎo ne", title: "Đang tìm quán ăn", say: "正在找呢。", map: "正在找呢", app: "Đang tìm",
        place: "Lý Văn đang trên đường tìm quán ăn thì Vương Nhất Phi gọi tới.", image: img("scene-1"), book: "Sách trang 79 và 80",
        dialogue: [
          ["wang", "喂，李文，你什么时候能到饭店？", "Alô, Lý Văn, khi nào cậu đến được quán ăn?"],
          ["liwen", "还不知道，正在找呢。它是不是在超市后边？", "Chưa biết nữa, mình đang tìm đây. Có phải nó ở sau siêu thị không?"],
          ["wang", "是的。你开车没开车？", "Đúng rồi. Cậu có lái xe không?"],
          ["liwen", "我没开车，坐车呢。", "Mình không lái, đang ngồi xe."],
        ],
        words: [
          { zh: "时候", py: "shíhou", pos: "danh từ", vi: "lúc, khi", en: "time", hv: "thời hậu", image: img("w-shihou"), say: "什么时候", ex: [["你什么时候去？", "Khi nào bạn đi?"]] },
          { zh: "饭店", py: "fàndiàn", pos: "danh từ", vi: "quán ăn, nhà hàng", en: "restaurant", hv: "phạn điếm", image: img("w-fandian"), ex: [["我们去饭店吃饭。", "Mình đi nhà hàng ăn cơm."]] },
          { zh: "知道", py: "zhīdào", pos: "động từ", vi: "biết", en: "know", hv: "tri đạo", image: img("w-zhidao"), ex: [["我不知道。", "Tôi không biết."]] },
          { zh: "正在", py: "zhèngzài", pos: "phó từ", vi: "đang", en: "in the process of", hv: "chính tại", image: img("w-zhengzai"), ex: [["我正在吃饭。", "Tôi đang ăn cơm."]] },
          { zh: "找", py: "zhǎo", pos: "động từ", vi: "tìm", en: "look for", hv: "trảo", image: img("w-zhao"), ex: [["你找什么？", "Bạn tìm gì?"]] },
          { zh: "开车", py: "kāichē", pos: "động từ", vi: "lái xe", en: "drive", hv: "khai xa", image: img("w-kaiche"), ex: [["我不会开车。", "Tôi không biết lái xe."]] },
          { zh: "车", py: "chē", pos: "danh từ", vi: "xe", en: "vehicle", hv: "xa", image: img("w-che"), ex: [["这是我爸爸的车。", "Đây là xe của bố tôi."]] },
        ],
        grammar: [
          { title: "是不是, 去不去: hỏi có hay không", formula: ["từ", "不 / 没", "từ đó lặp lại"], image: img("w-zhao"),
            vi: "Lặp lại động từ hoặc tính từ, ở giữa thêm 不 hay 没. Đã có rồi thì không thêm 吗.",
            arrows: [
              { from: "你去超市吗？", to: "你去不去超市？", why: "Hai câu cùng nghĩa: bạn có đi siêu thị không?" },
              { from: "你去不去超市吗？", to: "你去不去超市？", why: "Đã lặp động từ thì bỏ 吗.", fix: true },
              { from: "你开车吗？", to: "你开车没开车？", why: "Việc đã xảy ra hay chưa thì chen 没." },
            ],
            ex: [["它是不是在超市后边？", "Có phải nó ở sau siêu thị không?"]],
            build: [["这件", "cái này"], ["衣服", "áo"], ["贵", "đắt"], ["不贵？", "không"]], buildVi: "Cái áo này có đắt không?" },
        ],
        chain: { frame: "你去不去___？", vi: "Đổi nơi muốn hỏi.", title: "Bạn có đi không?", items: [["饭店", "Bạn có đi nhà hàng không?", img("w-fandian")], ["超市", "Bạn có đi siêu thị không?", img("look-1")], ["大学", "Bạn có đến trường đại học không?", img("w-daxue")], ["那里", "Bạn có đến đó không?", img("w-nali")]] },
        strokes: ["车", "开"],
      },
      {
        id: "2", time: "课文 2", zh: "大学生", tone: "wǒ hái shì dà xué shēng", title: "Mình còn là sinh viên", say: "我读大学呢。", map: "读大学呢", app: "Sinh viên",
        place: "Ở nhà hàng, Vương Nhất Phi và Lý Văn trò chuyện.", image: img("scene-2"), book: "Sách trang 80 đến 82",
        dialogue: [
          ["wang", "你还在读大学吗？", "Cậu vẫn đang học đại học à?"],
          ["liwen", "对，我读大学呢，还是大学生。", "Đúng, mình đang học đại học, vẫn là sinh viên."],
          ["wang", "你们学习忙不忙？", "Các cậu học có bận không?"],
          ["liwen", "非常忙，我学医，我们的课很多。", "Bận lắm, mình học y, có rất nhiều tiết."],
        ],
        words: [
          { zh: "在", py: "zài", pos: "phó từ", vi: "đang", en: "shows an action in progress", hv: "tại", image: img("w-zai"), skip: true, ex: [["妈妈在做饭。", "Mẹ đang nấu cơm."]], note: "Đứng trước nơi chốn thì 在 là “ở”. Đứng trước động từ thì là “đang”." },
          { zh: "读", py: "dú", pos: "động từ", vi: "học (ở trường); đọc", en: "attend school", hv: "độc", image: img("w-du"), ex: [["姐姐读大学。", "Chị tôi học đại học."]] },
          { zh: "大学", py: "dàxué", pos: "danh từ", vi: "trường đại học", en: "university", hv: "đại học", image: img("w-daxue"), ex: [["这个大学很大。", "Trường đại học này rất to."]] },
          { zh: "大学生", py: "dàxuéshēng", pos: "danh từ", vi: "sinh viên", en: "university student", hv: "đại học sinh", image: img("w-daxuesheng"), ex: [["我是大学生。", "Tôi là sinh viên."]] },
          { zh: "学", py: "xué", pos: "động từ", vi: "học (môn gì)", en: "study", hv: "học", image: img("w-xue"), ex: [["我学中文。", "Tôi học tiếng Trung."]] },
          { zh: "医", py: "yī", pos: "danh từ", vi: "ngành y", en: "medicine", hv: "y", image: img("w-yi"), say: "学医", ex: [["他学医。", "Anh ấy học y."]] },
        ],
        grammar: [
          { title: "Đang làm gì: 在, 正在, 呢", formula: ["ai", "在 / 正在", "động từ", "呢"], image: img("w-zai"),
            vi: "Có ba cách nói, nghĩa gần như nhau: chỉ 在, có cả 在 và 呢, hoặc chỉ 呢. Phủ định dùng 没.",
            arrows: [
              { from: "我看电视。", to: "我在看电视。", why: "Từ “tôi xem” thành “tôi đang xem”." },
              { from: "我在看电视。", to: "我看电视呢。", why: "Bỏ 在, thêm 呢 ở cuối cũng là đang." },
              { from: "我不在买菜。", to: "我没买菜，买水果呢。", why: "Không phải đang mua rau thì dùng 没.", fix: true },
            ],
            ex: [["学生们正在上课呢。", "Học sinh đang trong giờ học."]],
            table: [["在", "他在睡觉。"], ["在…呢", "他在睡觉呢。"], ["正在…呢", "他正在睡觉呢。"], ["…呢", "他睡觉呢。"]],
            build: [["学生们", "học sinh"], ["正在", "đang"], ["上课", "học bài"], ["呢。", "đấy"]], buildVi: "Học sinh đang trong giờ học đấy." },
        ],
        strokes: ["大", "学"],
      },
      {
        id: "3", time: "课文 3", zh: "在睡觉", tone: "dì di hái zài shuì jiào", title: "Em trai dậy chưa?", say: "弟弟还在睡觉。", map: "弟弟在睡觉", app: "Dậy chưa?",
        place: "Sáng thứ Bảy, Lưu Minh sắp đi làm, hỏi con gái về cậu em.", image: img("scene-3"), book: "Sách trang 82 đến 84",
        dialogue: [
          ["liuming", "弟弟起床没起床呢？", "Em trai dậy chưa con?"],
          ["xiaoxue", "没起床呢，还在睡觉。", "Chưa dậy ạ, vẫn đang ngủ."],
          ["liuming", "还睡呢？他今天去不去那里？", "Vẫn ngủ à? Hôm nay nó có đến đó không?"],
          ["xiaoxue", "去哪里？", "Đến đâu ạ?"],
          ["liuming", "去超市。", "Đi siêu thị."],
          ["xiaoxue", "我昨天问他，他对我说，他不去，他今天要和小朋友玩。", "Hôm qua con hỏi, em nói với con là em không đi, hôm nay em muốn chơi với các bạn."],
        ],
        words: [
          { zh: "弟弟", py: "dìdi", pos: "danh từ", vi: "em trai", en: "younger brother", hv: "đệ đệ", image: img("w-didi"), ex: [["我有一个弟弟。", "Tôi có một em trai."]] },
          { zh: "起床", py: "qǐchuáng", pos: "động từ", vi: "ngủ dậy", en: "get up", hv: "khởi sàng", image: img("w-qichuang"), ex: [["我六点起床。", "Tôi dậy lúc sáu giờ."]] },
          { zh: "睡觉", py: "shuìjiào", pos: "động từ", vi: "ngủ", en: "sleep", hv: "thụy giác", image: img("w-shuijiao"), ex: [["弟弟在睡觉呢。", "Em trai đang ngủ."]], note: "Nói gọn chỉ cần 睡: 还睡呢？" },
          { zh: "哪里", py: "nǎlǐ", pos: "đại từ", vi: "ở đâu", en: "where", image: img("w-nali2"), ex: [["你去哪里？", "Bạn đi đâu?"]], note: "哪里 giống 哪儿. Khi nói liền, nghe như náli." },
          { zh: "那里", py: "nàlǐ", pos: "đại từ", vi: "chỗ kia, đó", en: "there", image: img("w-nali"), ex: [["我的车在那里。", "Xe của tôi ở đằng kia."]] },
          { zh: "昨天", py: "zuótiān", pos: "danh từ", vi: "hôm qua", en: "yesterday", hv: "tạc thiên", image: img("w-zuotian"), ex: [["昨天星期五。", "Hôm qua là thứ Sáu."]] },
          { zh: "问", py: "wèn", pos: "động từ", vi: "hỏi", en: "ask", hv: "vấn", image: img("w-wen"), ex: [["我问老师。", "Tôi hỏi thầy cô."]] },
          { zh: "对", py: "duì", pos: "giới từ", vi: "với, đối với", en: "to; towards", hv: "đối", image: img("w-dui"), skip: true, ex: [["他对我说。", "Cậu ấy nói với tôi."]] },
          { zh: "说", py: "shuō", pos: "động từ", vi: "nói", en: "speak; say", hv: "thuyết", image: img("w-shuo"), ex: [["你说什么？", "Bạn nói gì?"]] },
          { zh: "要", py: "yào", pos: "động từ năng nguyện", vi: "muốn, sẽ", en: "want; intend", hv: "yếu", image: img("w-yao"), ex: [["我要去玩。", "Tôi muốn đi chơi."]] },
          { zh: "小朋友", py: "xiǎopéngyǒu", pos: "danh từ", vi: "trẻ em, bạn nhỏ", en: "child", hv: "tiểu bằng hữu", image: img("w-xiaopengyou"), ex: [["小朋友们在玩。", "Các bạn nhỏ đang chơi."]] },
        ],
        grammar: [
          { title: "要: muốn làm, định làm", formula: ["ai", "要", "động từ"], image: img("w-yao"),
            vi: "想 là đang nghĩ, còn mong. 要 thì chắc hơn: đã quyết sẽ làm.",
            arrows: [
              { from: "我想去超市。", to: "我要去超市。", why: "Từ “muốn đi” thành “sẽ đi, nhất định đi”." },
              { from: "他玩今天要。", to: "他今天要玩。", why: "Thời gian, rồi 要, rồi động từ.", fix: true },
              { from: "我要去。", to: "我不想去。", why: "Nói không muốn thì dùng 不想." },
            ],
            ex: [["他今天要和小朋友玩。", "Hôm nay cậu ấy muốn chơi với các bạn nhỏ."]],
            build: [["妈妈", "mẹ"], ["今天", "hôm nay"], ["要", "sẽ"], ["去超市。", "đi siêu thị"]], buildVi: "Hôm nay mẹ sẽ đi siêu thị." },
        ],
        strokes: ["问", "说"],
      },
      {
        id: "4", time: "练习", zh: "做什么呢？", tone: "nǐ zài zuò shén me ne", title: "Bạn đang làm gì?", say: "你在做什么呢？", map: "做什么呢？", app: "Luyện tập",
        place: "Điền từ, nhìn ảnh nói câu, rồi hỏi nhau có làm hay không.", image: img("scene-4"), book: "Sách trang 84 và 85", kind: "sound",
        words: [], grammar: [],
        fill: [
          ["你___超市？", "去不去", "Bạn có đi siêu thị không?"],
          ["她没在看电视，___学习呢。", "正在", "Chị ấy không xem ti vi, đang học bài."],
          ["姐姐，我们去___玩吧，好不好？", "那里", "Chị ơi, mình ra đó chơi đi, được không?"],
          ["我不去，我___读书。", "要", "Chị không đi, chị muốn đọc sách."],
          ["爸爸在___呢。", "睡觉", "Bố đang ngủ."],
        ],
        look: [
          { image: img("look-1"), zh: "我们___。", a: "在买东西呢", vi: "Chúng tôi đang mua đồ." },
          { image: img("look-2"), zh: "桌子上___书？", a: "有没有", vi: "Trên bàn có sách không?" },
          { image: img("look-3"), zh: "弟弟___睡觉，在学习呢。", a: "没在", vi: "Em trai không ngủ, đang học bài." },
          { image: img("look-4"), zh: "她没看电视，___。", a: "在读书呢", vi: "Chị ấy không xem ti vi, đang đọc sách." },
        ],
        pairTitle: "Hai người một cặp: hỏi có làm hay không",
        pair: [["你去不去吃午饭？", "Bạn có đi ăn trưa không?"], ["我不去。", "Mình không đi."], ["你在做什么？", "Bạn đang làm gì?"], ["我在学中文呢。你学不学？", "Mình đang học tiếng Trung. Bạn học không?"]],
        strokes: ["在", "要"],
      },
    ],

    walk: {
      intro: "Cả khu nhà đang mất điện. Nói đúng một câu thì một nhà có đèn trở lại.",
      got: "Đèn sáng rồi!",
      stops: [
        { time: "Tầng 1", vi: "Hỏi khi nào bạn đến được quán ăn.", a: "你什么时候能到饭店？", o: ["你能什么饭店到？", "你几岁能到饭店？"] },
        { time: "Tầng 2", vi: "Hỏi bạn có đi siêu thị không.", a: "你去不去超市？", o: ["你去不去超市吗？", "你去超市不？去？"] },
        { time: "Tầng 3", vi: "Nói mình đang tìm đây.", a: "我正在找呢。", o: ["我找正在呢。", "我呢正在找。"] },
        { time: "Tầng 4", vi: "Nói mình vẫn là sinh viên.", a: "我还是大学生。", o: ["我是还大学生。", "我还大学生在。"] },
        { time: "Tầng 5", vi: "Nói em trai vẫn đang ngủ.", a: "弟弟还在睡觉。", o: ["弟弟在还睡觉。", "弟弟睡觉还在呢吗。"] },
        { time: "Sân thượng", vi: "Nói hôm nay mình muốn đi chơi với bạn.", a: "我今天要和朋友玩。", o: ["我要玩和朋友今天。", "我今天和要朋友玩。"] },
      ],
      all: "Cả khu nhà sáng đèn. Mọi người cảm ơn bạn!",
      some: "Đã có {n} nhà sáng đèn. Đi thêm một vòng cho đủ sáu nhà nhé.",
    },

    cando: [
      ["Hỏi khi nào.", "你什么时候去？"],
      ["Hỏi có hay không.", "你去不去？"],
      ["Nói đang làm gì.", "我在学习呢。"],
      ["Nói mình học gì.", "我学医。"],
      ["Nói mình định làm gì.", "我今天要去玩。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Hỏi khi nào bạn đến.", a: "你什么时候到？", o: ["你到哪儿？", "你几个时候到吗？"] },
      { id: "q2", l: 1, mode: "mc", q: "Câu nào đúng?", a: "你去不去超市？", o: ["你去不去超市吗？", "你不去去超市？"], why: "Đã lặp 去不去 thì không thêm 吗." },
      { id: "q3", l: 1, mode: "listen", say: "它是不是在超市后边？", q: "Nghe. Câu hỏi về điều gì?", a: "có phải ở sau siêu thị", o: ["có phải ở trong siêu thị", "siêu thị mở lúc nào"] },
      { id: "q4", l: 1, mode: "listen", say: "我没开车，坐车呢。", q: "Nghe. Người này đang làm gì?", a: "ngồi xe", o: ["lái xe", "đi bộ"] },
      { id: "q5", l: 1, mode: "order", q: "Cái áo này có đắt không?", a: ["这件", "衣服", "贵", "不贵？"] },
      { id: "q6", l: 1, mode: "tone", say: "饭店", q: "Nghe và chọn pinyin đúng.", a: "fàndiàn", o: ["fāndiàn", "fàntiàn"] },
      { id: "q7", l: 1, mode: "mc", q: "“Tôi không biết” nói thế nào?", a: "我不知道。", o: ["我没知道。", "我不会知。"] },

      { id: "q8", l: 2, mode: "mc", q: "Câu nào nghĩa là “Tôi đang xem ti vi”?", a: "我看电视呢。", o: ["我看电视吗？", "我想看电视。"] },
      { id: "q9", l: 2, mode: "mc", q: "你们学习忙___忙？", a: "不", o: ["没", "吗"], why: "Tính từ chỉ dùng 不 ở giữa." },
      { id: "q10", l: 2, mode: "listen", say: "我学医，我们的课很多。", q: "Nghe. Người này học ngành gì?", a: "y", o: ["tiếng Trung", "nấu ăn"] },
      { id: "q11", l: 2, mode: "order", q: "Học sinh đang trong giờ học đấy.", a: ["学生们", "正在", "上课", "呢。"] },
      { id: "q12", l: 2, mode: "tone", say: "大学", q: "Nghe và chọn pinyin đúng.", a: "dàxué", o: ["dāxué", "dàxuě"] },
      { id: "q13", l: 2, mode: "tf", q: "Lý Văn đã đi làm rồi.", a: "Sai", why: "还是大学生: vẫn là sinh viên." },
      { id: "q14", l: 2, mode: "mc", q: "Bạn hỏi có đang mua rau không. Mình trả lời không phải.", a: "我没买菜，买水果呢。", o: ["我不在菜买。", "我不是买菜吗？"] },

      { id: "q15", l: 3, mode: "mc", q: "“Em trai vẫn đang ngủ” nói thế nào?", a: "弟弟还在睡觉。", o: ["弟弟在还睡觉。", "弟弟起床呢。"] },
      { id: "q16", l: 3, mode: "mc", q: "Trái nghĩa với 睡觉 là gì?", a: "起床", o: ["上课", "找"] },
      { id: "q17", l: 3, mode: "listen", say: "他今天要和小朋友玩。", q: "Nghe. Hôm nay cậu bé muốn làm gì?", a: "chơi với các bạn nhỏ", o: ["đi siêu thị", "ngủ cả ngày"] },
      { id: "q18", l: 3, mode: "mc", q: "他___我说，他不去。", a: "对", o: ["在", "是"] },
      { id: "q19", l: 3, mode: "tf", q: "Hôm nay em trai đi siêu thị với bố.", a: "Sai", why: "他不去。" },
      { id: "q20", l: 3, mode: "order", q: "Hôm nay mẹ sẽ đi siêu thị.", a: ["妈妈", "今天", "要", "去超市。"] },
      { id: "q21", l: 3, mode: "tone", say: "起床", q: "Nghe và chọn pinyin đúng.", a: "qǐchuáng", o: ["jǐchuáng", "qīchuáng"] },
      { id: "q22", l: 3, mode: "mc", q: "哪里 giống từ nào?", a: "哪儿", o: ["那儿", "这儿"] },

      { id: "q23", l: 4, mode: "mc", q: "她没在看电视，___学习呢。", a: "正在", o: ["什么", "昨天"] },
      { id: "q24", l: 4, mode: "mc", q: "桌子上___书？", a: "有没有", o: ["是不去", "在不在吗"] },
      { id: "q25", l: 4, mode: "listen", say: "你在做什么呢？", q: "Nghe và chọn câu trả lời hợp.", a: "我在读书呢。", o: ["我是医生。", "我昨天去。"] },
      { id: "q26", l: 4, mode: "order", q: "Mình đang học tiếng Trung đấy.", a: ["我", "在", "学中文", "呢。"] },
      { id: "q27", l: 4, mode: "tone", say: "知道", q: "Nghe và chọn pinyin đúng.", a: "zhīdào", o: ["zhídǎo", "jīdào"] },
      { id: "q28", l: 4, mode: "tf", q: "Nói đang làm thì phải có cả 在 và 呢.", a: "Sai", why: "Chỉ cần một trong hai cũng được." },
    ],

    /* the house: who is doing what behind each window */
    rooms: [
      ["sleep", "弟弟在睡觉呢。", "Em trai đang ngủ."], ["cook", "妈妈正在做饭呢。", "Mẹ đang nấu cơm."], ["tv", "爸爸在看电视。", "Bố đang xem ti vi."], ["study", "姐姐在学习呢。", "Chị đang học bài."],
      ["sing", "她正在唱歌。", "Chị ấy đang hát."], ["call", "他打电话呢。", "Anh ấy đang gọi điện."], ["eat", "他们在吃饭呢。", "Họ đang ăn cơm."], ["play", "小朋友在玩呢。", "Bạn nhỏ đang chơi."],
    ],
  };
  const U = window.PCA_UNIT; U.extraSay = U.rooms.map((r) => r[1]).concat(["在做什么呢？", "他在睡觉。", "他在睡觉呢。", "他正在睡觉呢。", "他睡觉呢。"]);
  const R = { sleep: "w-shuijiao", cook: "w-zai", tv: "r-tv", study: "look-3", sing: "r-sing", call: "r-call", eat: "r-eat", play: "r-play" };
  U.room = (k) => PCA_PIC(R[k], 160, 120);
})();
