/* HSK 1 Lesson 14, 我看了一个电影 All content of the review page and the presentation. Source: 新HSK教程 1, pages 103–111. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk1-lesson14-train", course: "HSK 1", lesson: "Bài 14",
      title: "我看了一个电影", titlePy: "wǒ kàn le yí gè diàn yǐng", titleVi: "Tôi đã xem một bộ phim",
      hero: "你做什么了？", heroPy: "nǐ zuò shén me le", line: "Kể việc đã làm xong, và nói cả nhóm “đều” thế nào.",
      about: "Dùng 了 sau động từ để kể việc đã làm, 没 khi chưa làm, 都 để nói tất cả. Trang có một đoàn tàu: chạm vào từng ô cửa sổ xem hành khách đã làm gì. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#2a56d6", navLabel: "Các ga", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a white fast train crossing green fields, a story in every window", navigation: "stations on one line", signature: "tap a window, hear what the passenger did or did not do", fonts: ["Saira Condensed", "LXGW WenKai GB", "Andika"], palette: ["#2a56d6", "#101c40", "#eaf2ff", "#c9ec6a", "#ffffff"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "课文": "kè wén", "你们": "nǐ men", "学生": "xué shēng", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "同": "tóng", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "不是": "bú shì", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "七": "qī", "一": "yī", "几": "jǐ", "练习": "liàn xí", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "本": "běn", "书": "shū", "六": "liù", "今天": "jīn tiān", "今": "jīn", "会": "huì", "新": "xīn", "去": "qù", "些": "xiē", "手机": "shǒu jī", "怎么": "zěn me", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "手": "shǒu", "明": "míng", "点": "diǎn", "吧": "ba", "在": "zài", "店": "diàn", "电": "diàn", "影": "yǐng", "胡医生": "Hú yī shēng", "作": "zuò", "售货员": "shòu huò yuán", "苹果": "píng guǒ", "商店": "shāng diàn", "女": "nǚ", "这个": "zhè ge", "果": "guǒ", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "中文": "Zhōng wén", "他": "tā", "还": "hái", "和": "hé", "呢": "ne", "星期": "xīng qī", "做饭": "zuò fàn", "它": "tā", "饭": "fàn", "读": "dú", "朋友们": "péng you men", "友": "yǒu", "朋": "péng", "开车": "kāi chē", "大学": "dà xué", "睡觉": "shuì jiào", "睡": "shuì", "昨天": "zuó tiān", "问": "wèn", "对": "duì", "要": "yào", "学生们": "xué shēng men", "觉": "jiào", "一飞": "Yī fēi", "工作": "gōng zuò", "下": "xià", "漂亮": "piào liang", "工": "gōng", "了": "le", "雪": "xuě", "来": "lái", "生病": "shēng bìng", "病": "bìng", "回": "huí", "回家": "huí jiā", "家月": "Jiā yuè", "王老师": "Wáng lǎo shī", "月": "yuè", "看电影": "kàn diàn yǐng", "服务员": "fú wù yuán", "面包": "miàn bāo", "鸡蛋": "jī dàn", "饺子": "jiǎo zi", "天中": "Tiān zhōng", "陈": "Chén", "中国": "Zhōng guó", "国": "guó", "很忙": "hěn máng", "明天": "míng tiān", "电脑": "diàn nǎo", "年": "nián", "星期六": "xīng qī liù",
      "上火车": "shàng huǒ chē", "火车": "huǒ chē", "看见": "kàn jiàn", "没看见": "méi kàn jiàn", "中午": "zhōng wǔ", "车": "chē", "开": "kāi", "有些": "yǒu xiē", "有的": "yǒu de", "写": "xiě", "都": "dōu", "听见": "tīng jiàn", "听不见": "tīng bu jiàn", "没听见": "méi tīng jiàn", "不要": "bú yào", "说话": "shuō huà", "话": "huà", "听": "tīng", "哪些": "nǎ xiē", "字": "zì", "汉语": "Hàn yǔ", "汉字": "Hàn zì", "火": "huǒ", "早": "zǎo", "明年": "míng nián", "中学": "zhōng xué", "小学": "xiǎo xué", "中学生": "zhōng xué shēng", "小学生": "xiǎo xué shēng", "上学": "shàng xué", "他们": "tā men", "她们": "tā men", "它们": "tā men", "晚": "wǎn", "太晚了": "tài wǎn le", "忙": "máng", "大家": "dà jiā", "电影": "diàn yǐng", "睡了一觉": "shuì le yí jiào", "睡了觉": "shuì le jiào", "一些": "yì xiē", "女儿": "nǚ ér", "儿子": "ér zi", "东西": "dōng xi", "中文课": "zhōng wén kè", "上课": "shàng kè", "课": "kè", "下班": "xià bān", "班": "bān", "不会": "bú huì", "上午": "shàng wǔ", "下午": "xià wǔ", "很多": "hěn duō", "请": "qǐng", "请大家": "qǐng dà jiā", "姐姐": "jiě jie", "弟弟": "dì di", "一个": "yí gè", "一本": "yì běn", "同学们": "tóng xué men", "看": "kàn", "这些": "zhè xiē", "后": "hòu", "上": "shàng", "做": "zuò", "说": "shuō", "老师": "lǎo shī", "问题": "wèn tí",
    },

    cast: {
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      tian: { zh: "陈天中", vi: "Trần Thiên Trung", image: "../_cast/assets/img/face-tian.webp", voice: "zh-CN-YunjianNeural" },
      wang: { zh: "王一飞", vi: "cô Vương", image: "../_cast/assets/img/face-wang.webp", voice: "zh-CN-XiaoxiaoNeural" },
      liuming: { zh: "刘明", vi: "Lưu Minh", image: "../_cast/assets/img/face-liuming.webp", voice: "zh-CN-YunyangNeural" },
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "在火车上", tone: "wǒ kàn le yí gè diàn yǐng", title: "Trên tàu bạn làm gì?", say: "我看了一个电影。", map: "在火车上", app: "Trên tàu",
        place: "Sau giờ học, Bạch Gia Nguyệt hỏi Trần Thiên Trung về chuyến đi lần trước.", image: img("scene-1"), book: "Sách trang 104 đến 106",
        dialogue: [
          ["jiayue", "你们上火车后看见王老师了吗？", "Các bạn lên tàu rồi có thấy cô Vương không?"],
          ["tian", "没看见。中午车开后，有些人在看书，有些人睡觉了。", "Không thấy. Buổi trưa tàu chạy rồi, có người đọc sách, có người ngủ."],
          ["jiayue", "你呢？", "Còn bạn?"],
          ["tian", "我看了一个电影。", "Mình xem một bộ phim."],
        ],
        words: [
          { zh: "上", py: "shàng", pos: "động từ", vi: "lên (xe, tàu)", en: "get on", hv: "thượng", image: img("w-shang"), say: "上火车", ex: [["我们上火车吧。", "Chúng ta lên tàu đi."]] },
          { zh: "火车", py: "huǒchē", pos: "danh từ", vi: "tàu hỏa", en: "train", hv: "hỏa xa", image: img("w-huoche"), ex: [["火车来了！", "Tàu đến rồi!"]] },
          { zh: "中午", py: "zhōngwǔ", pos: "danh từ", vi: "buổi trưa", en: "noon", hv: "trung ngọ", image: img("w-zhongwu"), ex: [["中午我们吃饺子。", "Buổi trưa chúng tôi ăn sủi cảo."]] },
          { zh: "开", py: "kāi", pos: "động từ", vi: "chạy, khởi hành (tàu xe)", en: "depart", hv: "khai", image: img("w-kai"), ex: [["火车几点开？", "Mấy giờ tàu chạy?"]] },
          { zh: "有些", py: "yǒuxiē", pos: "đại từ", vi: "một số, có những", en: "some", image: img("w-youxie"), ex: [["有些人在看书。", "Có một số người đang đọc sách."]] },
          { zh: "有的", py: "yǒude", pos: "đại từ", vi: "có người, có cái", en: "some", image: img("w-youde"), ex: [["有的大，有的小。", "Cái to, cái nhỏ."]], note: "Trong bài này 有些 và 有的 dùng như nhau." },
          { zh: "了", py: "le", pos: "trợ từ", vi: "đã, xong (sau động từ)", en: "done", image: img("w-le"), skip: true, ex: [["我买了一个新电脑。", "Tôi đã mua một cái máy tính mới."]] },
        ],
        grammar: [
          { title: "Động từ + 了: đã làm xong", formula: ["động từ", "了", "bao nhiêu", "cái gì"], image: img("w-le"),
            vi: "Kể việc đã làm thì đặt 了 ngay sau động từ. Chưa làm thì dùng 没 và bỏ 了.",
            arrows: [
              { from: "我看一个电影了。", to: "我看了一个电影。", why: "了 đứng sau 看.", fix: true },
              { from: "我昨天没去了商店。", to: "我昨天没去商店。", why: "Có 没 thì bỏ 了.", fix: true },
              { from: "我买电脑。", to: "我买了一个新电脑。", why: "Việc đã xong." },
            ],
            ex: [["我写了很多汉字。", "Tôi đã viết rất nhiều chữ Hán."]],
            build: [["我", "tôi"], ["看了", "đã xem"], ["一个", "một"], ["电影。", "bộ phim"]], buildVi: "Tôi đã xem một bộ phim." },
          { title: "Từ tách được: 睡觉, 上课, 说话", formula: ["động từ", "了", "…", "phần sau"], image: img("w-shuohua"),
            vi: "睡觉 gồm 睡 và 觉. Muốn thêm gì thì tách ra, đặt vào giữa.",
            arrows: [
              { from: "我睡觉了一个。", to: "我睡了一觉。", why: "Tách ra: 睡 … 觉.", fix: true },
              { from: "我们说话了很多。", to: "我们说了很多话。", why: "很多 đứng trước 话.", fix: true },
            ],
            ex: [["我上午上了中文课。", "Buổi sáng tôi đã học tiếng Trung."]],
            table: [["睡觉", "睡了觉", "睡了一觉"], ["上课", "上了课", "上中文课"], ["生病", "生了病", "生了大病"], ["说话", "说了话", "说了很多话"]] },
        ],
        strokes: ["火", "车"],
      },
      {
        id: "2", time: "课文 2", zh: "都会写了", tone: "wǒ men dōu huì xiě le", title: "Cả lớp đều biết viết", say: "我们都会写了。", map: "都会写了", app: "Trong lớp",
        place: "Trong giờ học, cô Vương hỏi các bạn học đến đâu rồi.", image: img("scene-2"), book: "Sách trang 106 đến 108",
        dialogue: [
          ["wang", "你们会说汉语了，也会写汉字了吗？", "Các em biết nói tiếng Trung rồi, đã biết viết chữ Hán chưa?"],
          ["jiayue", "我们都会写了。", "Chúng em đều biết viết rồi ạ."],
          ["tian", "老师，我听不见。", "Cô ơi, em không nghe thấy."],
          ["wang", "请大家不要说话！请听老师的问题：你们都会写哪些汉字了？", "Cả lớp đừng nói chuyện nữa! Nghe câu hỏi của cô: các em biết viết những chữ Hán nào rồi?"],
          ["tian", "我会写这些字了，您看！", "Em biết viết mấy chữ này rồi, cô xem ạ!"],
        ],
        words: [
          { zh: "写", py: "xiě", pos: "động từ", vi: "viết", en: "write", hv: "tả", image: img("w-xie"), ex: [["我在写汉字。", "Tôi đang viết chữ Hán."]] },
          { zh: "都", py: "dōu", pos: "phó từ", vi: "đều, tất cả", en: "all; both", hv: "đô", image: img("w-dou"), ex: [["我们都去。", "Chúng tôi đều đi."]] },
          { zh: "听见", py: "tīngjiàn", pos: "động từ", vi: "nghe thấy", en: "hear", hv: "thính kiến", image: img("w-tingjian"), ex: [["你听见了吗？", "Bạn nghe thấy chưa?"]] },
          { zh: "不要", py: "búyào", pos: "phó từ", vi: "đừng", en: "don't", hv: "bất yếu", image: img("w-buyao"), ex: [["不要看手机！", "Đừng xem điện thoại!"]] },
          { zh: "说话", py: "shuōhuà", pos: "động từ", vi: "nói chuyện", en: "talk", hv: "thuyết thoại", image: img("w-shuohua"), ex: [["他们在说话。", "Họ đang nói chuyện."]] },
          { zh: "听", py: "tīng", pos: "động từ", vi: "nghe", en: "listen", hv: "thính", image: img("w-ting"), ex: [["请听老师说。", "Hãy nghe cô nói."]] },
          { zh: "哪些", py: "nǎxiē", pos: "đại từ", vi: "những … nào", en: "which", image: img("w-naxie"), ex: [["你会写哪些字？", "Bạn biết viết những chữ nào?"]] },
          { zh: "字", py: "zì", pos: "danh từ", vi: "chữ", en: "character", hv: "tự", image: img("w-zi"), ex: [["这个字怎么读？", "Chữ này đọc thế nào?"]] },
          { zh: "汉语", py: "Hànyǔ", pos: "danh từ", vi: "tiếng Trung", en: "Chinese language", hv: "Hán ngữ", image: img("w-hanyu"), ex: [["我会说汉语。", "Tôi biết nói tiếng Trung."]] },
          { zh: "汉字", py: "Hànzì", pos: "danh từ", vi: "chữ Hán", en: "Chinese character", hv: "Hán tự", image: img("w-hanzi"), ex: [["汉字很漂亮。", "Chữ Hán rất đẹp."]] },
        ],
        grammar: [
          { title: "都: tất cả đều", formula: ["mọi người", "都", "không / chưa", "động từ"], image: img("w-dou"),
            vi: "Nói tới ai thì đặt người đó trước 都. Câu phủ định thì 不, 没 đứng sau 都.",
            arrows: [
              { from: "都我们会写。", to: "我们都会写。", why: "Người đứng trước 都.", fix: true },
              { from: "同学们没都听见。", to: "同学们都没听见。", why: "Không ai nghe thấy: 都没.", fix: true },
              { from: "他忙，我也忙。", to: "我们都忙。", why: "Gộp lại thành 都." },
            ],
            ex: [["我和我的朋友们都去。", "Tôi và các bạn tôi đều đi."]],
            build: [["我们", "chúng em"], ["都", "đều"], ["会写", "biết viết"], ["汉字了。", "chữ Hán rồi"]], buildVi: "Chúng em đều biết viết chữ Hán rồi." },
        ],
        chain: { frame: "我们都会___了。", vi: "Đổi việc cả nhóm đều biết.", title: "Chúng tôi đều biết …", items: [["写汉字", "Chúng tôi đều biết viết chữ Hán rồi.", img("w-xie")], ["说汉语", "Chúng tôi đều biết nói tiếng Trung rồi.", img("w-hanyu")], ["做饭", "Chúng tôi đều biết nấu ăn rồi.", img("w-youde")]] },
        strokes: ["写", "字"],
      },
      {
        id: "3", time: "课文 3", zh: "上学后", tone: "tā men dōu máng le", title: "Các con sắp đi học", say: "他们都忙了。", map: "上学后", app: "Ở nhà",
        place: "Buổi tối ở nhà, Lưu Minh và Vương Nhất Tuyết nói chuyện các con đi học.", image: img("scene-3"), book: "Sách trang 108 và 109",
        dialogue: [
          ["liuming", "明年女儿上中学。", "Sang năm con gái lên cấp hai."],
          ["yixue", "对。儿子也上小学了。", "Ừ. Con trai cũng vào tiểu học rồi."],
          ["liuming", "我们家有了一个中学生。", "Nhà mình có một học sinh cấp hai rồi."],
          ["yixue", "还有了一个小学生。", "Còn có thêm một học sinh tiểu học nữa."],
          ["liuming", "上学后，他们都忙了。", "Đi học rồi thì hai đứa đều bận."],
          ["yixue", "是的。太晚了，睡觉吧。", "Ừ. Muộn quá rồi, đi ngủ thôi."],
        ],
        words: [
          { zh: "明年", py: "míngnián", pos: "danh từ", vi: "sang năm", en: "next year", hv: "minh niên", image: img("w-mingnian"), ex: [["明年我去中国。", "Sang năm tôi đi Trung Quốc."]] },
          { zh: "上", py: "shàng", pos: "động từ", vi: "vào học, đi học (lớp, trường)", en: "attend", hv: "thượng", image: img("w-shangxue"), say: "上中学", skip: true, ex: [["她上大学了。", "Chị ấy vào đại học rồi."]] },
          { zh: "中学", py: "zhōngxué", pos: "danh từ", vi: "trường trung học", en: "middle school", hv: "trung học", image: img("w-zhongxue"), ex: [["我姐姐在中学工作。", "Chị tôi làm việc ở trường trung học."]] },
          { zh: "小学", py: "xiǎoxué", pos: "danh từ", vi: "trường tiểu học", en: "primary school", hv: "tiểu học", image: img("w-xiaoxue"), ex: [["弟弟上小学。", "Em trai học tiểu học."]] },
          { zh: "中学生", py: "zhōngxuéshēng", pos: "danh từ", vi: "học sinh trung học", en: "middle school student", hv: "trung học sinh", image: img("w-zhongxuesheng"), ex: [["她是中学生。", "Em ấy là học sinh trung học."]] },
          { zh: "小学生", py: "xiǎoxuéshēng", pos: "danh từ", vi: "học sinh tiểu học", en: "pupil", hv: "tiểu học sinh", image: img("w-xiaoxuesheng"), ex: [["我们不是小学生。", "Chúng tôi không phải học sinh tiểu học."]] },
          { zh: "上学", py: "shàngxué", pos: "động từ", vi: "đi học", en: "go to school", hv: "thượng học", image: img("w-shangxue"), ex: [["我七点上学。", "Bảy giờ tôi đi học."]] },
          { zh: "他们", py: "tāmen", pos: "đại từ", vi: "họ, các anh ấy", en: "they", image: img("w-tamen"), ex: [["他们是我的同学。", "Họ là bạn học của tôi."]], note: "Ba từ cùng đọc tāmen: 他们 có nam, 她们 toàn nữ, 它们 đồ vật, con vật." },
          { zh: "晚", py: "wǎn", pos: "tính từ", vi: "muộn", en: "late", hv: "vãn", image: img("w-wan"), ex: [["太晚了，回家吧。", "Muộn quá rồi, về nhà thôi."]] },
        ],
        grammar: [
          { title: "了 đứng đâu, nghĩa nào?", formula: ["việc / tình trạng", "了"], image: img("w-wan"),
            vi: "Sau động từ: việc đã làm. Cuối câu: tình hình mới, trước chưa thế.",
            arrows: [
              { from: "他们很忙。", to: "他们都忙了。", why: "Trước chưa bận, giờ bận rồi." },
              { from: "我看电影。", to: "我看了一个电影。", why: "Việc xem đã xong." },
              { from: "我们家有一个中学生。", to: "我们家有了一个中学生。", why: "Bây giờ mới có." },
            ],
            ex: [["太晚了，睡觉吧。", "Muộn quá rồi, đi ngủ thôi."]],
            build: [["上学后，", "đi học rồi"], ["他们", "các con"], ["都", "đều"], ["忙了。", "bận"]], buildVi: "Đi học rồi thì các con đều bận." },
        ],
        strokes: ["学", "他"],
      },
      {
        id: "4", time: "练习", zh: "你做什么了？", tone: "nǐ xīng qī liù zuò shén me le", title: "Kể cuối tuần của bạn", say: "你星期六做什么了？", map: "做什么了", app: "Luyện tập",
        place: "Điền từ, nhìn ảnh nói câu, rồi kể cho nhau nghe thứ Bảy đã làm gì.", image: img("scene-4"), book: "Sách trang 110 và 111", kind: "sound",
        words: [], grammar: [],
        fill: [
          ["我写___很多汉字。", "了", "Tôi đã viết rất nhiều chữ Hán."],
          ["他没___老师说什么。", "听见", "Bạn ấy không nghe thấy cô nói gì."],
          ["我看了一本书，___人在睡觉。", "有的", "Tôi đọc một quyển sách, có người thì ngủ."],
          ["明年___后，他们很忙。", "上学", "Sang năm đi học rồi, các con sẽ rất bận."],
          ["上学后，他们___忙了。", "都", "Đi học rồi thì hai đứa đều bận."],
        ],
        look: [
          { image: img("look-1"), zh: "姐姐和弟弟___。", a: "都上学了", vi: "Chị và em trai đều đi học rồi." },
          { image: img("look-2"), zh: "我们昨天___，没去看电影。", a: "上了中文课", vi: "Hôm qua chúng tôi học tiếng Trung, không đi xem phim." },
          { image: img("look-3"), zh: "鸡蛋、面包我___。", a: "都想吃", vi: "Trứng và bánh mì tôi đều muốn ăn." },
          { image: img("look-4"), zh: "老师说：“___！”", a: "请大家不要说话", vi: "Cô giáo nói: “Cả lớp đừng nói chuyện nữa!”" },
        ],
        pairTitle: "Hai người một cặp: thứ Bảy vừa rồi bạn làm gì?",
        pair: [["你星期六做什么了？", "Thứ Bảy bạn làm gì?"], ["上午我上了中文课。", "Buổi sáng mình học tiếng Trung."], ["下午呢？", "Còn buổi chiều?"], ["下午我去商店买了一些东西。", "Buổi chiều mình đi cửa hàng mua ít đồ."]],
        strokes: ["都", "听"],
      },
    ],

    walk: {
      intro: "Chuyến tàu có sáu ga. Mỗi ga kể đúng một việc thì tàu chạy tiếp.",
      got: "Tàu chạy tiếp!",
      stops: [
        { time: "Ga 1", vi: "Nói mình không nhìn thấy cô Vương.", a: "我没看见王老师。", o: ["我没看见了王老师。", "我不看见了王老师。"] },
        { time: "Ga 2", vi: "Kể mình đã xem một bộ phim.", a: "我看了一个电影。", o: ["我看一个了电影。", "我电影看一个了。"] },
        { time: "Ga 3", vi: "Nói có người đọc sách, có người ngủ.", a: "有些人在看书，有些人睡觉了。", o: ["都人在看书，都人睡觉了。", "哪些人在看书，哪些人睡觉了。"] },
        { time: "Ga 4", vi: "Nói chúng tôi đều biết viết rồi.", a: "我们都会写了。", o: ["都我们会写了。", "我们会都写了。"] },
        { time: "Ga 5", vi: "Nhắc cả lớp đừng nói chuyện.", a: "请大家不要说话！", o: ["请大家没说话！", "请大家说不要话！"] },
        { time: "Ga 6", vi: "Muộn quá rồi, đi ngủ thôi.", a: "太晚了，睡觉吧。", o: ["太晚，睡了觉吧。", "很晚了吗，睡觉。"] },
      ],
      all: "Đến nơi rồi! Bạn đã kể đủ sáu chuyện.",
      some: "Đã qua {n} ga. Đi lại một chuyến cho đủ sáu ga nhé.",
    },

    cando: [
      ["Kể việc đã làm.", "我看了一个电影。"],
      ["Nói việc chưa làm.", "我没看见王老师。"],
      ["Nói tất cả đều thế.", "我们都会写了。"],
      ["Nói người thế này, người thế kia.", "有些人看书，有些人睡觉。"],
      ["Nhắc người khác đừng làm.", "请不要说话！"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Kể: tôi đã xem một bộ phim.", a: "我看了一个电影。", o: ["我看一个了电影。", "我了看一个电影。"] },
      { id: "q2", l: 1, mode: "mc", q: "看见王老师了吗？ Trả lời là không:", a: "没看见。", o: ["没看见了。", "不看见了。"], why: "Có 没 thì bỏ 了." },
      { id: "q3", l: 1, mode: "listen", say: "有些人在看书，有些人睡觉了。", q: "Nghe. Mọi người làm gì?", a: "người đọc sách, người ngủ", o: ["ai cũng xem phim", "ai cũng ngủ"] },
      { id: "q4", l: 1, mode: "mc", q: "“Tàu hỏa” là gì?", a: "火车", o: ["开车", "中午"] },
      { id: "q5", l: 1, mode: "order", q: "Tôi đã mua một cái máy tính mới.", a: ["我", "买了", "一个", "新电脑。"] },
      { id: "q6", l: 1, mode: "tone", say: "火车", q: "Nghe và chọn pinyin đúng.", a: "huǒchē", o: ["huòchē", "huǒchě"] },
      { id: "q7", l: 1, mode: "mc", q: "“Ngủ một giấc” nói thế nào?", a: "睡了一觉", o: ["睡觉了一", "一睡觉了"] },
      { id: "q8", l: 1, mode: "tf", q: "Trong bài này 有些 và 有的 dùng như nhau.", a: "Đúng" },

      { id: "q9", l: 2, mode: "mc", q: "Chúng tôi đều đi.", a: "我们都去。", o: ["都我们去。", "我们去都。"] },
      { id: "q10", l: 2, mode: "mc", q: "Không ai nghe thấy. Chọn câu đúng:", a: "同学们都没听见。", o: ["同学们没都听见。", "都同学们没听见。"] },
      { id: "q11", l: 2, mode: "listen", say: "老师，我听不见。", q: "Nghe. Bạn ấy bị sao?", a: "không nghe thấy", o: ["không biết viết", "không nhìn thấy"] },
      { id: "q12", l: 2, mode: "order", q: "Cả lớp đừng nói chuyện!", a: ["请", "大家", "不要", "说话！"] },
      { id: "q13", l: 2, mode: "tone", say: "汉字", q: "Nghe và chọn pinyin đúng.", a: "Hànzì", o: ["Hǎnzì", "Hànzhì"] },
      { id: "q14", l: 2, mode: "mc", q: "你会写___字？ Hỏi “những chữ nào”:", a: "哪些", o: ["有些", "这些"] },
      { id: "q15", l: 2, mode: "tf", q: "听 là nghe, 听见 là nghe thấy.", a: "Đúng" },

      { id: "q16", l: 3, mode: "mc", q: "Sang năm là gì?", a: "明年", o: ["今天", "明天"] },
      { id: "q17", l: 3, mode: "listen", say: "明年女儿上中学。", q: "Nghe. Sang năm con gái thế nào?", a: "lên cấp hai", o: ["vào tiểu học", "vào đại học"] },
      { id: "q18", l: 3, mode: "mc", q: "Một nhóm toàn bạn nữ thì viết là gì?", a: "她们", o: ["他们", "它们"] },
      { id: "q19", l: 3, mode: "order", q: "Đi học rồi thì hai đứa đều bận.", a: ["上学后，", "他们", "都", "忙了。"] },
      { id: "q20", l: 3, mode: "tone", say: "小学生", q: "Nghe và chọn pinyin đúng.", a: "xiǎoxuéshēng", o: ["xiàoxuéshēng", "xiǎoxuěshēng"] },
      { id: "q21", l: 3, mode: "tf", q: "Con trai và con gái đều lên cấp hai.", a: "Sai", why: "儿子上小学: con trai vào tiểu học." },
      { id: "q22", l: 3, mode: "mc", q: "Muộn quá rồi!", a: "太晚了！", o: ["太忙了！", "太早了！"] },

      { id: "q23", l: 4, mode: "mc", q: "我写___很多汉字。", a: "了", o: ["都", "没"] },
      { id: "q24", l: 4, mode: "listen", say: "你星期六做什么了？", q: "Nghe và chọn câu trả lời hợp.", a: "我看了一本书。", o: ["今天星期六。", "我不是老师。"] },
      { id: "q25", l: 4, mode: "order", q: "Buổi sáng tôi đã học tiếng Trung.", a: ["我", "上午", "上了", "中文课。"] },
      { id: "q26", l: 4, mode: "mc", q: "明年他们都___了。", a: "上学", o: ["哪些", "汉字"] },
      { id: "q27", l: 4, mode: "tone", say: "说话", q: "Nghe và chọn pinyin đúng.", a: "shuōhuà", o: ["shuóhuà", "shōuhuà"] },
      { id: "q28", l: 4, mode: "tf", q: "我没去商店 nghĩa là tôi đã đi cửa hàng.", a: "Sai", why: "没去: đã không đi." },
    ],

    /* six windows: did, did not, both in Vietnamese */
    train: [
      { k: "film", yes: "我看了一个电影。", no: "我没看电影。", vi: ["Tôi đã xem một bộ phim.", "Tôi không xem phim."] },
      { k: "nap", yes: "我睡了一觉。", no: "我没睡觉。", vi: ["Tôi đã ngủ một giấc.", "Tôi không ngủ."] },
      { k: "book", yes: "我看了一本书。", no: "我没看书。", vi: ["Tôi đã đọc một quyển sách.", "Tôi không đọc sách."] },
      { k: "write", yes: "我写了很多汉字。", no: "我没写汉字。", vi: ["Tôi đã viết rất nhiều chữ Hán.", "Tôi không viết chữ Hán."] },
      { k: "eat", yes: "我吃了一个苹果。", no: "我没吃苹果。", vi: ["Tôi đã ăn một quả táo.", "Tôi không ăn táo."] },
      { k: "talk", yes: "我说了很多话。", no: "我没说话。", vi: ["Tôi đã nói rất nhiều.", "Tôi không nói gì."] },
    ],
    /* four students, hands up: from none to all */
    hands: [["他们都不会写。", "Các bạn ấy đều không biết viết."], ["有的会写，有的不会写。", "Có bạn biết viết, có bạn không."], ["他们都会写了。", "Các bạn ấy đều biết viết rồi."]],
  };
  const U = window.PCA_UNIT; U.extraSay = ["你在火车上做什么了？", ...U.train.flatMap((t) => [t.yes, t.no]), ...U.hands.map((h) => h[0])];

  const P = { film: ["#2b1b12", "#e8604c", 0], nap: ["#5a3a22", "#7a5bd0", 1], book: ["#1c1c24", "#c9ec6a", 0], write: ["#2b1b12", "#ffd34d", 1], eat: ["#a5522a", "#4db6ac", 0], talk: ["#1c1c24", "#ff9ec4", 1] };
  const PROP = {
    film: '<path d="M-44 6h88v56h-88z" fill="#101c40"/><path d="M-36 13h72v42h-72z" fill="#ffd34d"/><path d="M-9 22l24 12-24 12z" fill="#101c40"/>',
    nap: '<path d="M26-96h30l-30 28h30M60-122h20l-20 19h20" fill="none" stroke="#2a56d6" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>',
    book: '<path d="M0 20c-14-10-34-10-52-6v46c18-4 38-4 52 6 14-10 34-10 52-6V14C34 10 14 10 0 20z" fill="#e8604c"/><path d="M0 22c-12-8-28-9-45-6v36c17-3 33-2 45 6 12-8 28-9 45-6V16C28 13 12 14 0 22z" fill="#fff"/><path d="M0 22v36" stroke="#c4d3f2" stroke-width="3"/>',
    write: '<path d="M-50 26h84v38h-84z" fill="#fff" stroke="#101c40" stroke-width="3"/><path d="M-40 38h20M-30 32v22M-12 38h20M-2 34v18" stroke="#101c40" stroke-width="4" stroke-linecap="round"/><path d="M30 46L58-2" stroke="#e8604c" stroke-width="8" stroke-linecap="round"/><path d="M26 54l2-10 7 4z" fill="#101c40"/>',
    eat: '<path d="M34-14c12-8 34-4 34 18S50 38 34 32C18 38 2 24 2 4s20-26 32-18z" fill="#d8342c"/><path d="M34-14c0-8 4-14 10-16" stroke="#5a3a22" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M4-2c10 0 12 12 4 16-6-2-7-10-4-16z" fill="#fff6da"/>',
    talk: '<path d="M34-124h52q12 0 12 12v26q0 12-12 12H60l-16 16v-16H34q-12 0-12-12v-26q0-12 12-12z" fill="#2a56d6"/><g fill="#fff"><circle cx="42" cy="-99" r="5"/><circle cx="60" cy="-99" r="5"/><circle cx="78" cy="-99" r="5"/></g>',
  };
  /* one passenger, drawn from the chest up */
  U.person = (k, off) => { const [hair, top, long] = P[k], nap = k === "nap" && !off; return `<g>${long ? `<path d="M-46-50c-6-66 98-66 92 0l6 66H-52z" fill="${hair}"/>` : ""}<path d="M-62 90c0-56 26-74 62-74s62 18 62 74z" fill="${top}"/><path d="M-13-6h26v26q-13 12-26 0z" fill="#e2ad85"/><g${nap ? ' transform="rotate(14)"' : ""}><circle cy="-44" r="40" fill="#f3c9a5"/><path d="M-42-46c-4-36 20-50 42-50s46 14 42 50c-18-4-26-14-32-24-10 14-30 22-52 24z" fill="${hair}"/>${nap ? '<path d="M-24-38q8 7 16 0M8-38q8 7 16 0" fill="none" stroke="#101c40" stroke-width="4" stroke-linecap="round"/>' : '<circle cx="-15" cy="-38" r="4.500" fill="#101c40"/><circle cx="15" cy="-38" r="4.500" fill="#101c40"/>'}${k === "talk" && !off ? '<ellipse cy="-20" rx="9" ry="8" fill="#8e2b2b"/>' : '<path d="M-10-22q10 9 20 0" fill="none" stroke="#101c40" stroke-width="4" stroke-linecap="round"/>'}</g>${off ? "" : PROP[k]}</g>`; };
  /* the train: six windows; sel = the lit one, no = did not */
  U.trainSvg = (sel, no) => `<svg class="tr" viewBox="0 0 1500 330" aria-hidden="true"><path d="M0 318h1500" stroke="#101c40" stroke-width="8"/><path d="M0 330h1500" stroke="#101c40" stroke-width="10" stroke-dasharray="16 26"/>${[90, 330, 560, 800, 1030, 1250].map((x) => `<circle cx="${x}" cy="298" r="18" fill="#101c40"/><circle cx="${x + 62}" cy="298" r="18" fill="#101c40"/>`).join("")}
    <path d="M-10 40H1210c130 0 240 96 276 214q8 34-26 34H-10z" fill="#fff"/><path d="M-10 226H1462q20 10 24 28 8 34-26 34H-10z" fill="#2a56d6"/><path d="M-10 214H1448l12 14H-10z" fill="#c9ec6a"/><path d="M1290 84c66 26 112 68 138 116h-138z" fill="#101c40"/><path d="M660 40v248" stroke="#c4d3f2" stroke-width="6"/>
    ${U.train.map((t, i) => { const x = 36 + i * 206 + (i > 2 ? 14 : 0), on = i === sel; return `<g><clipPath id="tw${i}${on}"><rect x="${x}" y="66" width="180" height="136" rx="18"/></clipPath><rect x="${x}" y="66" width="180" height="136" rx="18" fill="${on ? "#fff3bf" : "#cfe2ff"}"/><g clip-path="url(#tw${i}${on})"><g transform="translate(${x + 84} 160) scale(.72)">${U.person(t.k, on && no)}</g></g><rect x="${x}" y="66" width="180" height="136" rx="18" fill="none" stroke="${on ? "#101c40" : "#2a56d6"}" stroke-width="${on ? 9 : 5}"/></g>`; }).join("")}</svg>`;
  U.big = (i, no) => `<svg class="pp" viewBox="-120 -130 240 220" aria-hidden="true">${U.person(U.train[i].k, no)}</svg>`;
})();
