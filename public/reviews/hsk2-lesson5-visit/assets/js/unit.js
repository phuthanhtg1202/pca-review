/* HSK 2 Lesson 5, 第一次去中国朋友家. All content of the review page and the presentation. Source: 新HSK教程 2, pages 37–45. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk2-lesson5-visit", course: "HSK 2", lesson: "Bài 5",
      title: "第一次去中国朋友家", titlePy: "dì yī cì qù Zhōng guó péng you jiā", titleVi: "Lần đầu đến nhà bạn Trung Quốc",
      hero: "快进来！", heroPy: "kuài jìn lái", line: "Gọi bạn xuống, mời khách vào nhà, tặng quà và ăn một bữa cơm.",
      about: "上来 hay 上去, 进来 hay 进去: tùy người nói đứng ở đâu. Trang có ngôi nhà cắt ngang: chọn chỗ mình đứng, gọi bạn, bạn đi tới hoặc đi xa. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#bfe4f7", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a family house cut open like a doll's house", navigation: "doorplates along the garden fence", signature: "stand upstairs, downstairs or outside, then call your friend: 来 or 去 changes", fonts: ["Merienda", "LXGW WenKai GB", "Andika"], palette: ["#2f6b24", "#17330f", "#edf6e8", "#ffb48f", "#bfe4f7"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "面": "miàn", "礼": "lǐ", "谢谢": "xiè xie", "课文": "kè wén", "你们": "nǐ men", "学生": "xué shēng", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "我": "wǒ", "吃": "chī", "家": "jiā", "学": "xué", "生": "shēng", "谢": "xiè", "客": "kè", "气": "qì", "同": "tóng", "再": "zài", "什么": "shén me", "不是": "bú shì", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "妈妈": "mā ma", "王一雪": "Wáng Yī xuě", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "孩子": "hái zi", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "本": "běn", "书": "shū", "八": "bā", "会": "huì", "菜": "cài", "新": "xīn", "真": "zhēn", "去": "qù", "哪儿": "nǎ r", "东西": "dōng xi", "怎么": "zěn me", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "手": "shǒu", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "店": "diàn", "电": "diàn", "影": "yǐng", "学校": "xué xiào", "前": "qián", "胡医生": "Hú yī shēng", "作": "zuò", "前边": "qián bian", "那": "nà", "边": "biān", "售货员": "shòu huò yuán", "水果": "shuǐ guǒ", "苹果": "píng guǒ", "这家": "zhè jiā", "好吃": "hǎo chī", "电影": "diàn yǐng", "水": "shuǐ", "果": "guǒ", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "中文": "Zhōng wén", "他": "tā", "还": "hái", "爸爸": "bà ba", "做": "zuò", "饭": "fàn", "他们": "tā men", "坐": "zuò", "里": "li", "上": "shàng", "桌子": "zhuō zi", "到": "dào", "吃饭": "chī fàn", "桌": "zhuō", "友": "yǒu", "朋": "péng", "时候": "shí hou", "饭店": "fàn diàn", "车": "chē", "起床": "qǐ chuáng", "说": "shuō", "要": "yào", "好不好": "hǎo bu hǎo", "不想": "bù xiǎng", "学生们": "xué shēng men", "孩子们": "hái zi men", "床": "chuáng", "一飞": "Yī fēi", "休息": "xiū xi", "上班": "shàng bān", "班": "bān", "半": "bàn", "下": "xià", "外": "wài", "漂亮": "piào liang", "外边": "wài bian", "了": "le", "冷": "lěng", "雪": "xuě", "来": "lái", "公司": "gōng sī", "回": "huí", "回家": "huí jiā", "喝": "hē", "没来": "méi lái", "家月": "Jiā yuè", "月": "yuè", "晚饭": "wǎn fàn", "看电影": "kàn diàn yǐng", "可以": "kě yǐ", "一下": "yí xià", "服务员": "fú wù yuán", "给": "gěi", "茶": "chá", "天中": "Tiān zhōng", "中国": "Zhōng guó", "国": "guó", "她们": "tā men", "晚": "wǎn", "很多": "hěn duō", "九": "jiǔ", "多吃点儿": "duō chī diǎn r", "北京": "Běi jīng", "时间": "shí jiān", "飞": "fēi", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "完": "wán", "哥哥": "gē ge", "现在": "xiàn zài", "事": "shì", "家里": "jiā li", "店里": "diàn li", "一天": "yì tiān", "第": "dì", "第一": "dì yī", "中文书": "Zhōng wén shū", "游": "yóu", "间": "jiān", "介": "jiè", "打": "dǎ", "就": "jiù", "次": "cì", "已经": "yǐ jīng", "介绍": "jiè shào", "有时": "yǒu shí", "过": "guò", "教": "jiào", "公交车": "gōng jiāo chē", "车站": "chē zhàn", "打车": "dǎ chē", "教室": "jiào shì", "别": "bié", "起": "qǐ", "出": "chū", "休": "xiū", "息": "xi", "回来": "huí lái", "这么": "zhè me", "做好": "zuò hǎo", "洗": "xǐ", "洗手": "xǐ shǒu", "洗洗手": "xǐ xi shǒu", "自己": "zì jǐ", "拿": "ná", "送": "sòng", "回去": "huí qù", "每": "měi", "每天": "měi tiān", "吃完": "chī wán", "进": "jìn", "绿": "lǜ", "色": "sè", "去过": "qù guo", "商场": "shāng chǎng", "因为": "yīn wèi", "书包": "shū bāo", "绿色": "lǜ sè",
      "快": "kuài", "快点儿": "kuài diǎn r", "下来": "xià lái", "上来": "shàng lái", "上去": "shàng qù", "下去": "xià qù", "下面": "xià miàn", "等": "děng", "一会儿": "yí huì r", "进来": "jìn lái", "进去": "jìn qù", "出来": "chū lái", "出去": "chū qù", "爷爷": "yé ye", "奶奶": "nǎi nai", "礼物": "lǐ wù", "准备": "zhǔn bèi", "奶茶": "nǎi chá", "跟": "gēn", "走": "zǒu", "走回": "zǒu huí", "酒店": "jiǔ diàn", "起来": "qǐ lái", "没事": "méi shì", "一雪姐": "Yī xuě jiě", "客气": "kè qi", "别客气": "bié kè qi", "好吃的": "hǎo chī de", "好喝": "hǎo hē", "喝过": "hē guo", "回国": "huí guó", "饭菜": "fàn cài", "刘爷爷": "Liú yé ye", "第一次": "dì yī cì", "拿来": "ná lái", "拿出": "ná chū", "送来": "sòng lái", "买回": "mǎi huí", "都": "dōu", "前一天": "qián yì tiān", "十一点前": "shí yī diǎn qián", "一本": "yì běn", "一个": "yí gè", "爸": "bà", "妈": "mā", "快坐": "kuài zuò", "看看": "kàn kan", "同学们": "tóng xué men", "桌子下面": "zhuō zi xià miàn", "太多": "tài duō",
    },

    cast: { ...{
      anni: { zh: "安妮", vi: "Annie", image: "../_cast/assets/img/face-anni.webp", voice: "zh-CN-XiaoxiaoNeural" },
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
    }, grandpa: { zh: "刘爷爷", vi: "Ông Lưu", image: "../_cast/assets/img/face-grandpa.webp", voice: "zh-CN-YunjianNeural" } },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "快下来吧", tone: "Jiā yuè kuài xià lái ba", title: "Xuống nhanh đi!", say: "家月，快下来吧！", map: "快下来吧", app: "Dưới khách sạn",
        place: "Annie đứng dưới sảnh khách sạn, gọi điện lên phòng cho Bạch Gia Nguyệt.", image: img("scene-1"), book: "Sách trang 38 và 39",
        dialogue: [
          ["anni", "家月，快下来吧，第一次去中国朋友家，别晚了。", "Gia Nguyệt, xuống nhanh đi, lần đầu đến nhà bạn Trung Quốc, đừng muộn."],
          ["jiayue", "还有时间，你上来吧。", "Còn thời gian mà, bạn lên đây đi."],
          ["anni", "我不上去了，就在下面等你。", "Mình không lên đâu, đợi bạn ở dưới này."],
          ["jiayue", "那我一会儿就下去。", "Vậy lát nữa mình xuống."],
          ["anni", "你快点儿吧。", "Bạn nhanh lên nhé."],
          ["jiayue", "没事，一雪姐说十一点前到就可以。", "Không sao, chị Nhất Tuyết nói đến trước mười một giờ là được."],
        ],
        words: [
          { zh: "快", py: "kuài", pos: "phó từ, tính từ", vi: "nhanh", en: "quickly; fast", hv: "khoái", image: img("w-kuai"), ex: [["快来吃饭！", "Mau lại ăn cơm!"]] },
          { zh: "下来", py: "xiàlái", pos: "động từ", vi: "xuống đây", en: "come down", hv: "hạ lai", image: img("w-xialai"), ex: [["我在下面，你下来吧。", "Tôi ở dưới, bạn xuống đây đi."]] },
          { zh: "上来", py: "shànglái", pos: "động từ", vi: "lên đây", en: "come up", hv: "thượng lai", image: img("w-shanglai"), ex: [["我在上面，你上来吧。", "Tôi ở trên, bạn lên đây đi."]] },
          { zh: "上去", py: "shàngqù", pos: "động từ", vi: "lên đó", en: "go up", hv: "thượng khứ", image: img("w-shangqu"), skip: true, ex: [["他在上面，我们上去吧。", "Anh ấy ở trên, mình lên đó đi."]] },
          { zh: "下去", py: "xiàqù", pos: "động từ", vi: "xuống đó", en: "go down", hv: "hạ khứ", image: img("w-xiaqu"), skip: true, ex: [["我一会儿就下去。", "Lát nữa tôi xuống."]] },
          { zh: "下面", py: "xiàmiàn", pos: "danh từ", vi: "ở dưới", en: "below; downstairs", hv: "hạ diện", image: img("w-xiamian"), ex: [["书包在桌子下面。", "Cặp sách ở dưới bàn."]] },
          { zh: "等", py: "děng", pos: "động từ", vi: "đợi", en: "wait for", hv: "đẳng", image: img("w-deng"), ex: [["我在车站等你。", "Tôi đợi bạn ở bến xe."]] },
          { zh: "一会儿", py: "yíhuìr", pos: "cụm từ", vi: "một lát", en: "a little while", image: img("w-yihuir"), ex: [["我休息一会儿。", "Tôi nghỉ một lát."]] },
        ],
        grammar: [
          { title: "来 về phía mình, 去 ra xa mình", formula: ["上 / 下 / 进 / 出 / 回 / 过", "来 hoặc 去"], image: img("w-xialai"),
            vi: "Hướng đi do người nói quyết định. Đi về phía người nói: 来. Đi xa người nói: 去.",
            arrows: [
              { from: "我在下面，你下来吧。", to: "我在上面，你下去吧。", why: "Mình đứng ở đâu thì chữ đổi theo." },
              { from: "我在外边，你出来吧。", to: "我在家里，你出去吧。", why: "Cùng là đi ra." },
              { from: "我在上面，你上去吧。", to: "我在上面，你上来吧。", why: "Lên chỗ mình thì dùng 来.", fix: true },
            ],
            ex: [["她拿来一本中文书。", "Cô ấy mang tới một quyển sách tiếng Trung."]],
            build: [["我", "mình"], ["就在下面", "ngay ở dưới này"], ["等你，", "đợi bạn"], ["快下来吧。", "xuống nhanh đi"]], buildVi: "Mình đợi bạn ở dưới này, xuống nhanh đi." },
        ],
        strokes: ["快", "等"],
      },
      {
        id: "2", time: "课文 2", zh: "快进来", tone: "nǐ men tài kè qi le", title: "Mời vào, mời vào!", say: "你们太客气了！", map: "快进来", app: "Đến nhà bạn",
        place: "Ở nhà Vương Nhất Tuyết. Ông bà của hai đứa trẻ cũng ở nhà.", image: img("scene-2"), book: "Sách trang 40 và 41",
        dialogue: [
          ["yixue", "家月、安妮，快进来！我给你们介绍一下，这是孩子们的爷爷、奶奶。", "Gia Nguyệt, Annie, vào nhanh đi! Để chị giới thiệu, đây là ông bà nội của bọn trẻ."],
          ["jiayue", "你们好！", "Cháu chào ông bà ạ!"],
          ["yixue", "爸，妈，这是白家月，这是安妮。她们都是一飞的学生。", "Bố, mẹ, đây là Bạch Gia Nguyệt, đây là Annie. Hai em đều là học sinh của Nhất Phi."],
          ["grandpa", "家月、安妮，你们好！", "Gia Nguyệt, Annie, chào hai cháu!"],
          ["jiayue", "这是送你们的礼物。", "Đây là quà cháu tặng ông bà."],
          ["grandpa", "你们太客气了，还拿这么多礼物来！", "Các cháu khách sáo quá, còn mang nhiều quà thế này đến!"],
          ["jiayue", "一雪姐，这是给孩子们准备的礼物。", "Chị Nhất Tuyết, đây là quà chuẩn bị cho bọn trẻ."],
          ["yixue", "谢谢！你们别客气，快坐吧！", "Cảm ơn hai em! Đừng khách sáo, ngồi đi nào!"],
        ],
        words: [
          { zh: "进来", py: "jìnlái", pos: "động từ", vi: "vào đây", en: "come in", hv: "tiến lai", image: img("w-jinlai"), ex: [["外边冷，快进来！", "Ngoài lạnh, vào nhanh đi!"]] },
          { zh: "爷爷", py: "yéye", pos: "danh từ", vi: "ông nội", en: "grandfather", image: img("w-yeye"), ex: [["爷爷在喝茶。", "Ông đang uống trà."]] },
          { zh: "奶奶", py: "nǎinai", pos: "danh từ", vi: "bà nội", en: "grandmother", image: img("w-nainai"), ex: [["奶奶做的菜很好吃。", "Món bà nấu rất ngon."]] },
          { zh: "礼物", py: "lǐwù", pos: "danh từ", vi: "quà", en: "gift", hv: "lễ vật", image: img("w-liwu"), ex: [["这是送你的礼物。", "Đây là quà tặng bạn."]] },
          { zh: "准备", py: "zhǔnbèi", pos: "động từ", vi: "chuẩn bị", en: "prepare", hv: "chuẩn bị", image: img("w-zhunbei"), ex: [["妈妈在准备晚饭。", "Mẹ đang chuẩn bị bữa tối."]] },
        ],
        grammar: [
          { title: "拿礼物来, 进教室来: nơi chốn đứng giữa", formula: ["进", "教室", "来"], image: img("w-liwu"),
            vi: "Có nơi chốn thì nơi chốn đứng trước 来 hoặc 去. Đồ vật thì đứng trước hay sau 来 đều được.",
            arrows: [
              { from: "快进来！", to: "快进教室来！", why: "Thêm nơi chốn vào giữa." },
              { from: "他拿来一本书。", to: "他拿一本书来。", why: "Đồ vật: hai cách đều đúng." },
              { from: "他回去公司了。", to: "他回公司去了。", why: "公司 là nơi chốn, đứng trước 去.", fix: true },
            ],
            ex: [["爸爸买回了很多水果。", "Bố mua về rất nhiều hoa quả."]],
            build: [["你们", "các cháu"], ["拿", "mang"], ["这么多礼物", "nhiều quà thế này"], ["来！", "đến"]], buildVi: "Các cháu mang nhiều quà thế này đến!" },
        ],
        strokes: ["进", "礼"],
      },
      {
        id: "3", time: "课文 3", zh: "都十二点了", tone: "dōu shí èr diǎn le wǒ men chī fàn ba", title: "Đã mười hai giờ rồi", say: "都十二点了，我们吃饭吧。", map: "都十二点了", app: "Ăn cơm",
        place: "Cả nhà ngồi quanh bàn cơm.", image: img("scene-3"), book: "Sách trang 42 và 43",
        dialogue: [
          ["yixue", "都十二点了，我们吃饭吧。", "Đã mười hai giờ rồi, mình ăn cơm thôi."],
          ["jiayue", "这么多好吃的，您太客气了！", "Nhiều món ngon quá, chị chu đáo quá!"],
          ["yixue", "都是我自己做的，你们多吃点儿。", "Đều là chị tự nấu, hai em ăn nhiều vào nhé."],
          ["jiayue", "奶茶也很好喝，是您自己做的吗？", "Trà sữa cũng ngon lắm, chị tự làm ạ?"],
          ["yixue", "不是，奶茶是爷爷买的。", "Không, trà sữa là ông mua đấy."],
          ["jiayue", "在哪儿买的？我还没喝过这么好喝的奶茶。", "Mua ở đâu ạ? Em chưa uống trà sữa nào ngon thế này."],
          ["yixue", "就在前边的商场，吃完饭你们可以跟我去看看。", "Ở ngay trung tâm phía trước, ăn xong hai em có thể đi xem với chị."],
        ],
        words: [
          { zh: "奶茶", py: "nǎichá", pos: "danh từ", vi: "trà sữa", en: "bubble tea", hv: "nãi trà", image: img("w-naicha"), ex: [["我想喝奶茶。", "Tôi muốn uống trà sữa."]] },
          { zh: "跟", py: "gēn", pos: "giới từ", vi: "cùng, theo", en: "with; follow", hv: "cân", image: img("w-gen"), ex: [["你跟我来。", "Bạn đi theo tôi."]] },
        ],
        grammar: [
          { title: "都……了: đã … rồi", formula: ["都", "giờ / tuổi / việc đã xong", "了"], image: img("w-dou"),
            vi: "Thấy muộn, thấy nhiều, hoặc hơi sốt ruột thì thêm 都 ở trước. 都 ở đây không có nghĩa là “đều”.",
            arrows: [
              { from: "十二点了。", to: "都十二点了！", why: "Đã muộn rồi đấy." },
              { from: "他去上班了。", to: "他都去上班了。", why: "Anh ấy đi làm từ trước rồi." },
              { from: "都八点半，你还不起床？", to: "都八点半了，你还不起床？", why: "Có 都 thì cuối có 了.", fix: true },
            ],
            ex: [["我都去过北京了，不想再去了。", "Tôi đi Bắc Kinh rồi, không muốn đi nữa."]],
            build: [["都", "đã"], ["十二点了，", "mười hai giờ rồi"], ["我们", "mình"], ["吃饭吧。", "ăn cơm thôi"]], buildVi: "Đã mười hai giờ rồi, mình ăn cơm thôi." },
        ],
        chain: { frame: "都___了，快点儿吧！", vi: "Giục bạn nhanh lên", title: "Đã … rồi, nhanh lên!", items: [["八点", "Đã tám giờ rồi, nhanh lên!"], ["九点半", "Đã chín giờ rưỡi rồi, nhanh lên!"], ["十一点", "Đã mười một giờ rồi, nhanh lên!"]] },
        strokes: ["茶", "跟"],
      },
      {
        id: "4", time: "课文 4", zh: "走回酒店", tone: "wǒ men shì zǒu huí jiǔ diàn de", title: "Tin nhắn gửi Lý Văn", say: "我们是走回酒店的。", map: "走回酒店", app: "Tin nhắn",
        place: "Ở khách sạn, Bạch Gia Nguyệt nhắn tin cho Lý Văn.", image: img("scene-4"), book: "Sách trang 43 đến 45", letter: "Đọc tin nhắn. Chạm vào từng câu để nghe.",
        dialogue: [
          ["jiayue", "回国前一天，我们去一雪姐家了。", "Hôm trước khi về nước, bọn mình đến nhà chị Nhất Tuyết."],
          ["jiayue", "到她家的时候，饭菜都做好了。", "Lúc đến nơi thì cơm nước đã xong cả rồi."],
          ["jiayue", "刘爷爷还准备了奶茶。", "Ông Lưu còn chuẩn bị trà sữa."],
          ["jiayue", "因为吃了太多东西，我们吃完饭是走回酒店的。", "Vì ăn nhiều quá nên ăn xong bọn mình đi bộ về khách sạn."],
        ],
        words: [
          { zh: "走", py: "zǒu", pos: "động từ", vi: "đi, đi bộ", en: "walk; go", hv: "tẩu", image: img("w-zou"), ex: [["我每天走回家。", "Ngày nào tôi cũng đi bộ về nhà."]] },
          { zh: "酒店", py: "jiǔdiàn", pos: "danh từ", vi: "khách sạn", en: "hotel", hv: "tửu điếm", image: img("w-jiudian"), ex: [["这家酒店很漂亮。", "Khách sạn này rất đẹp."]] },
        ],
        grammar: [],
        fill: [
          ["你喝过___吗？好不好喝？", "奶茶", "Bạn uống trà sữa bao giờ chưa? Có ngon không?"],
          ["桌子___有一个绿色的书包。", "下面", "Dưới bàn có một cái cặp xanh lá."],
          ["同学们，___我来。看，这是我们的新教室。", "跟", "Các em, đi theo cô. Nhìn này, đây là phòng học mới."],
          ["我不想打车，想___回学校。", "走", "Mình không muốn đi taxi, muốn đi bộ về trường."],
          ["公交车还没来，我们再___一下吧。", "等", "Xe buýt chưa đến, mình đợi thêm chút đi."],
        ],
        look: [
          { image: img("look-1"), zh: "___，你还不起来？", a: "都八点了", vi: "Đã tám giờ rồi, bạn còn chưa dậy à?" },
          { image: img("look-2"), zh: "他们要看电影，现在已经___了。", a: "进去", vi: "Họ xem phim, bây giờ đã vào trong rồi." },
          { image: img("look-3"), zh: "晚饭___就做好了，你去洗洗手吧。", a: "一会儿", vi: "Lát nữa là xong bữa tối, con đi rửa tay đi." },
          { image: img("look-4"), zh: "她___一个苹果。", a: "拿出了", vi: "Cô ấy lấy ra một quả táo." },
        ],
        pairTitle: "Đóng vai: khách đến nhà",
        pair: [["天中，快进来！", "Thiên Trung, vào nhanh đi!"], ["谢谢，你家真漂亮！这是送你的礼物。", "Cảm ơn, nhà bạn đẹp quá! Quà tặng bạn này."], ["你太客气了！这是我爷爷、奶奶。", "Bạn khách sáo quá! Đây là ông bà mình."], ["爷爷、奶奶，你们好！", "Cháu chào ông bà ạ!"]],
        strokes: ["走", "店"],
      },
    ],

    walk: {
      intro: "Đi làm khách một buổi, từ khách sạn đến bàn cơm. Sáu câu cho đúng phép.",
      got: "Mời vào nhà!",
      stops: [
        { time: "Dưới sảnh", vi: "Bạn ở trên phòng, mình ở dưới. Gọi bạn xuống.", a: "快下来吧！", o: ["快下去吧！", "快上来吧！"] },
        { time: "Bạn chưa xong", vi: "Nói mình đợi ở dưới này.", a: "我在下面等你。", o: ["我等你在下面。", "我在下面跟你。"] },
        { time: "Đến cửa nhà", vi: "Chủ nhà ở trong. Chủ nhà nói gì?", a: "快进来！", o: ["快进去！", "快出去！"] },
        { time: "Tặng quà", vi: "Đưa quà cho ông bà.", a: "这是送你们的礼物。", o: ["这是礼物的你们送。", "这是送礼物的你们。"] },
        { time: "Ngồi vào bàn", vi: "Đã mười hai giờ. Mời mọi người ăn.", a: "都十二点了，吃饭吧。", o: ["都十二点，吃饭了吗。", "十二点都了，吃饭吧。"] },
        { time: "Ra về", vi: "Kể rằng mình đi bộ về khách sạn.", a: "我是走回酒店的。", o: ["我是回走酒店的。", "我走酒店回的。"] },
      ],
      all: "Đủ sáu câu. Chủ nhà mời bạn lần sau lại đến!",
      some: "Được {n} chỗ rồi. Đi lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Gọi bạn lên, xuống, ra, vào cho đúng hướng.", "你快下来吧！"],
      ["Mời khách vào nhà.", "快进来，别客气！"],
      ["Tặng quà.", "这是送你们的礼物。"],
      ["Giục vì đã muộn.", "都十二点了！"],
      ["Kể mình về bằng cách nào.", "我是走回来的。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Bạn ở trên phòng, mình đứng dưới. Gọi bạn:", a: "你下来吧。", o: ["你下去吧。", "你上来吧。"] },
      { id: "q2", l: 1, mode: "listen", say: "我不上去了，就在下面等你。", q: "Nghe. Người nói đang ở đâu?", a: "ở dưới", o: ["ở trên", "trong phòng"] },
      { id: "q3", l: 1, mode: "order", q: "Lát nữa mình xuống.", a: ["我", "一会儿", "就", "下去。"] },
      { id: "q4", l: 1, mode: "mc", q: "Tôi đợi bạn ở bến xe.", a: "我在车站等你。", o: ["我等你在车站。", "我在车站跟你。"] },
      { id: "q5", l: 1, mode: "tone", say: "下来", q: "Nghe và chọn pinyin đúng.", a: "xiàlái", o: ["xiálái", "xiàlài"] },
      { id: "q6", l: 1, mode: "tf", q: "安妮在等白家月。", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "Mình ở ngoài sân, bạn ở trong nhà. Gọi bạn ra:", a: "你出来吧。", o: ["你出去吧。", "你进来吧。"] },

      { id: "q8", l: 2, mode: "mc", q: "Mời khách vào nhà:", a: "快进来！", o: ["快进去！", "快出来！"] },
      { id: "q9", l: 2, mode: "listen", say: "这是给孩子们准备的礼物。", q: "Nghe. Quà cho ai?", a: "bọn trẻ", o: ["ông bà", "cô Vương"] },
      { id: "q10", l: 2, mode: "order", q: "Đây là quà cháu tặng ông bà.", a: ["这是", "送", "你们的", "礼物。"] },
      { id: "q11", l: 2, mode: "mc", q: "Anh ấy về công ty rồi.", a: "他回公司去了。", o: ["他回去公司了。", "他公司回去了。"] },
      { id: "q12", l: 2, mode: "tone", say: "礼物", q: "Nghe và chọn pinyin đúng.", a: "lǐwù", o: ["líwù", "lǐwú"] },
      { id: "q13", l: 2, mode: "tf", q: "白家月没准备礼物。", a: "Sai", why: "她准备了很多礼物。" },
      { id: "q14", l: 2, mode: "mc", q: "Bố của bố gọi là gì?", a: "爷爷", o: ["奶奶", "哥哥"] },

      { id: "q15", l: 3, mode: "mc", q: "Đã tám giờ rưỡi rồi, bạn còn chưa dậy?", a: "都八点半了，你还不起床？", o: ["都八点半，你还不起床？", "八点半都了，你还不起床？"] },
      { id: "q16", l: 3, mode: "listen", say: "不是，奶茶是爷爷买的。", q: "Nghe. Trà sữa ở đâu ra?", a: "ông mua", o: ["chị Nhất Tuyết làm", "bà làm"] },
      { id: "q17", l: 3, mode: "order", q: "Bạn đi xem với tôi nhé.", a: ["你", "跟我", "去", "看看吧。"] },
      { id: "q18", l: 3, mode: "mc", q: "Mời khách ăn nhiều vào:", a: "你们多吃点儿。", o: ["你们吃多了。", "你们太多吃。"] },
      { id: "q19", l: 3, mode: "tone", say: "奶茶", q: "Nghe và chọn pinyin đúng.", a: "nǎichá", o: ["nàichá", "nǎichā"] },
      { id: "q20", l: 3, mode: "tf", q: "饭菜都是王一雪自己做的。", a: "Đúng" },
      { id: "q21", l: 3, mode: "mc", q: "我还没喝过___好喝的奶茶。", a: "这么", o: ["什么", "怎么"] },

      { id: "q22", l: 4, mode: "mc", q: "Bọn mình đi bộ về khách sạn.", a: "我们是走回酒店的。", o: ["我们是回走酒店的。", "我们酒店走回的。"] },
      { id: "q23", l: 4, mode: "listen", say: "到她家的时候，饭菜都做好了。", q: "Nghe. Lúc đến nơi thì sao?", a: "cơm đã nấu xong", o: ["chưa nấu cơm", "mọi người ăn xong rồi"] },
      { id: "q24", l: 4, mode: "order", q: "Ông Lưu còn chuẩn bị trà sữa.", a: ["刘爷爷", "还", "准备了", "奶茶。"] },
      { id: "q25", l: 4, mode: "mc", q: "Nơi khách du lịch ngủ lại:", a: "酒店", o: ["饭店里", "商场"] },
      { id: "q26", l: 4, mode: "tone", say: "酒店", q: "Nghe và chọn pinyin đúng.", a: "jiǔdiàn", o: ["jiūdiàn", "jiǔdiān"] },
      { id: "q27", l: 4, mode: "tf", q: "她们是坐公交车回酒店的。", a: "Sai", why: "她们是走回酒店的。" },
      { id: "q28", l: 4, mode: "mc", q: "Cô ấy lấy ra một quả táo.", a: "她拿出了一个苹果。", o: ["她拿去了苹果一个。", "她出拿一个苹果。"] },
    ],

    /* where I stand, and the calls that make sense from there: [word, sentence, meaning, from, to] */
    spots: [["Trên lầu", [["上来", "Bạn lên đây đi.", "down", "up"], ["下去", "Bạn xuống đó đi.", "up", "down"]]], ["Dưới nhà", [["下来", "Bạn xuống đây đi.", "up", "down"], ["上去", "Bạn lên đó đi.", "down", "up"], ["进来", "Bạn vào đây đi.", "out", "down"], ["出去", "Bạn ra ngoài đi.", "down", "out"]]], ["Ngoài sân", [["出来", "Bạn ra đây đi.", "down", "out"], ["进去", "Bạn vào trong đi.", "out", "down"]]]],
  };
  const U = window.PCA_UNIT;
  U.call = (w) => `你${w}吧！`; U.extraSay = U.spots.flatMap((s) => s[1].map((c) => U.call(c[0])));
  U.at = { up: [330, 286], top: [470, 286], foot: [600, 560], down: [420, 560], door: [716, 560], out: [860, 574] }; U.me = [[150, 286], [170, 560], [1000, 574]];
  U.path = (a, b) => { const o = ["up", "top", "foot", "down", "door", "out"]; if (a === "up" && b === "down") return ["up", "top", "foot", "down"]; if (a === "down" && b === "up") return ["down", "foot", "top", "up"]; return a === "down" ? ["down", "door", "out"] : ["out", "door", "down"]; };
  const kid = (c, h, long) => `<path d="M-10-44l-4 40M10-44l4 40" stroke="#2d4a73" stroke-width="15" stroke-linecap="round"/><path d="M-20-2h16M6-2h16" stroke="#17330f" stroke-width="9" stroke-linecap="round"/><path d="M-22-102q22-14 44 0l6 60h-56z" fill="${c}"/><path d="M-20-94l-14 36M20-94l14 36" stroke="${c}" stroke-width="12" stroke-linecap="round"/><circle cx="-36" cy="-54" r="7" fill="#f3c8a2"/><circle cx="36" cy="-54" r="7" fill="#f3c8a2"/>${long ? `<path d="M-30-134q-2 44-8 52h76q-6-8-8-52z" fill="${h}"/>` : ""}<circle cy="-128" r="26" fill="#f7d3b2"/><path d="M-28-126q-4-34 28-34t28 34q-10-14-22-16-14 12-34 16z" fill="${h}"/><circle cx="-9" cy="-124" r="3.200" fill="#17330f"/><circle cx="9" cy="-124" r="3.200" fill="#17330f"/><path d="M-8-113q8 7 16 0" stroke="#a5402d" stroke-width="3.500" fill="none" stroke-linecap="round"/>`;
  U.house = (s, who = "") => { const [mx, my] = U.me[s]; return `<svg class="hs" viewBox="0 0 1180 640" aria-hidden="true"><path d="M0 574h1180v66H0z" fill="#79b85a"/><circle cx="1110" cy="380" r="86" fill="#4f9a3f"/><circle cx="1166" cy="420" r="58" fill="#5fae4b"/><path d="M1108 430h20v146h-20z" fill="#8a5a33"/><path d="M20 90L370-20l350 110z" fill="#c4512d" transform="translate(0 30)"/><path d="M600 20h52v70h-52z" fill="#a43f20"/><path d="M50 118h640v458H50z" fill="#fff8ec"/><path d="M50 118h640v174H50z" fill="#ffe0cc"/><path d="M50 286h404v16H50zM540 286h150v16H540z" fill="#8a5a33"/><path d="M50 560h640v16H50z" fill="#8a5a33"/>
    <path d="M458 292h40v44h26v45h26v45h26v45h26v45h26v44H458z" fill="#d9a066"/><path d="M458 292h40v44h26v45h26v45h26v45h26v45h26v44" fill="none" stroke="#8a5a33" stroke-width="7"/>
    <rect x="80" y="150" width="70" height="66" fill="#bfe4f7" stroke="#8a5a33" stroke-width="7"/><path d="M200 286v-54h100v54z" fill="#5b8fd6"/><path d="M200 236q0-24 30-24h20v24z" fill="#fff"/><rect x="192" y="196" width="10" height="90" fill="#8a5a33"/>
    <rect x="560" y="156" width="80" height="70" fill="#bfe4f7" stroke="#8a5a33" stroke-width="7"/><path d="M250 560v-54h110v54M238 506h134" stroke="#8a5a33" stroke-width="10" fill="none"/><path d="M284 500q-8-26 20-26t20 26z" fill="#e2482d"/><path d="M82 340h96v70H82z" fill="#ffb48f" stroke="#8a5a33" stroke-width="7"/><path d="M300 302v40" stroke="#17330f" stroke-width="4"/><path d="M270 366q0-26 30-26t30 26z" fill="#ffcf4d"/>
    <path d="M684 430h14v130h-14z" fill="#fff8ec"/><path d="M698 424h64v140h-64z" fill="#2f6b24"/><circle cx="750" cy="498" r="5" fill="#ffcf4d"/><path d="M690 118v312M690 430h8" stroke="#8a5a33" stroke-width="12" fill="none"/>
    ${[0, 1, 2].map((i) => { const [x, y] = U.me[i]; return `<g class="sp" data-spot="${i}"><ellipse cx="${x}" cy="${y}" rx="52" ry="13" fill="#fff" opacity="${i === s ? 0 : .85}"/><ellipse cx="${x}" cy="${y}" rx="52" ry="13" fill="none" stroke="#2f6b24" stroke-width="4" stroke-dasharray="10 8" opacity="${i === s ? 0 : 1}"/><rect x="${x - 60}" y="${y - 150}" width="120" height="160" fill="transparent"/></g>`; }).join("")}
    <g transform="translate(${mx} ${my})"><ellipse rx="52" ry="13" fill="#ffb48f"/>${kid("#e2482d", "#c58a3a", true)}</g><g class="pal" style="transform:translate(${(U.at[who] || U.at.up).map((v) => `${v}px`).join(",")})">${kid("#2f7fc1", "#2a1714", false)}</g></svg>`; };
  /* walk the friend along the stairs or through the door */
  U.go = (box, a, b) => { const g = box.querySelector(".pal"), P = U.path(a, b).map((k) => ({ transform: `translate(${U.at[k][0]}px,${U.at[k][1]}px)` })); g.style.transform = P[P.length - 1].transform; if (!matchMedia("(prefers-reduced-motion: reduce)").matches && g.animate) g.animate(P, { duration: 1700, easing: "linear" }); };
})();
