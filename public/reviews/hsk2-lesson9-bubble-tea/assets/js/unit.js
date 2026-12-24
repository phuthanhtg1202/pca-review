/* HSK 2 Lesson 9, 我去买杯奶茶. All content of the review page and the presentation. Source: 新HSK教程 2, pages 73–82. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk2-lesson9-bubble-tea", course: "HSK 2", lesson: "Bài 9",
      title: "我去买杯奶茶", titlePy: "wǒ qù mǎi bēi nǎi chá", titleVi: "Mình đi mua cốc trà sữa",
      hero: "离我家很近！", heroPy: "lí wǒ jiā hěn jìn", line: "Đi mua quần, mua trà sữa, rồi đi bộ về nhà mất bao lâu?",
      about: "没有他那么高, 咖啡店离这儿有点儿远, 走半个多小时. Trang có con đường là chiếc ống hút, mỗi hạt trân châu là năm phút đi bộ. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#f2cf9f", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a town whose road is a drinking straw", navigation: "pearls in a straw", signature: "choose a place; every tapioca pearl on the way is five minutes on foot", fonts: ["Pacifico", "LXGW WenKai GB", "Andika"], palette: ["#6b3517", "#3a1a08", "#e6f8fc", "#8fe0f3", "#f2cf9f"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "门": "mén", "路": "lù", "课文": "kè wén", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "我": "wǒ", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "再": "zài", "小": "xiǎo", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "七": "qī", "一": "yī", "几": "jǐ", "王一雪": "Wáng Yī xuě", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "孩子": "hái zi", "一个": "yí gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "两": "liǎng", "三": "sān", "五": "wǔ", "今天": "jīn tiān", "喜欢": "xǐ huan", "今": "jīn", "会": "huì", "新": "xīn", "真": "zhēn", "去": "qù", "手机": "shǒu jī", "哪儿": "nǎ r", "东西": "dōng xi", "怎么": "zěn me", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "店": "diàn", "电": "diàn", "学校": "xué xiào", "胡医生": "Hú yī shēng", "作": "zuò", "那个": "nà ge", "那": "nà", "边": "biān", "这儿": "zhè r", "那儿": "nà r", "售货员": "shòu huò yuán", "那边": "nà biān", "衣服": "yī fu", "件": "jiàn", "这件": "zhè jiàn", "怎么样": "zěn me yàng", "贵": "guì", "穿": "chuān", "女": "nǚ", "男": "nán", "分": "fēn", "衣": "yī", "中": "zhōng", "我们": "wǒ men", "中文": "Zhōng wén", "他": "tā", "还": "hái", "忙": "máng", "爸爸": "bà ba", "岁": "suì", "他们": "tā men", "坐": "zuò", "里": "li", "后": "hòu", "上": "shàng", "桌子": "zhuō zi", "到": "dào", "桌": "zhuō", "电视": "diàn shì", "看电视": "kàn diàn shì", "学中文": "xué Zhōng wén", "时候": "shí hou", "什么时候": "shén me shí hou", "开车": "kāi chē", "车": "chē", "医": "yī", "弟弟": "dì di", "睡": "shuì", "昨天": "zuó tiān", "要": "yào", "不想": "bù xiǎng", "姐姐": "jiě jie", "学生们": "xué shēng men", "觉": "jiào", "开": "kāi", "休息": "xiū xi", "日": "rì", "班": "bān", "半": "bàn", "医院": "yī yuàn", "下": "xià", "院": "yuàn", "这里": "zhè lǐ", "了": "le", "冷": "lěng", "雪": "xuě", "来": "lái", "公司": "gōng sī", "回": "huí", "回家": "huí jiā", "喝": "hē", "热": "rè", "看看": "kàn kan", "一下": "yí xià", "服务员": "fú wù yuán", "给": "gěi", "杯": "bēi", "一杯": "yì bēi", "茶": "chá", "二十": "èr shí", "很忙": "hěn máng", "年": "nián", "写": "xiě", "都": "dōu", "晚": "wǎn", "女儿": "nǚ ér", "儿子": "ér zi", "下班": "xià bān", "同学们": "tóng xué men", "时间": "shí jiān", "住": "zhù", "晚上": "wǎn shang", "时": "shí", "点儿": "diǎn r", "完": "wán", "妹妹": "mèi mei", "口": "kǒu", "现在": "xiàn zài", "店里": "diàn li", "钟": "zhōng", "游": "yóu", "间": "jiān", "打": "dǎ", "就": "jiù", "次": "cì", "过": "guò", "教": "jiào", "打车": "dǎ chē", "啊": "a", "教室": "jiào shì", "别": "bié", "走": "zǒu", "出": "chū", "样": "yàng", "休": "xiū", "息": "xi", "每": "měi", "每天": "měi tiān", "累": "lèi", "黑": "hēi", "色": "sè", "过去": "guò qù", "条": "tiáo", "裤子": "kù zi", "因为": "yīn wèi", "所以": "suǒ yǐ", "黑色": "hēi sè", "商场里": "shāng chǎng li", "等": "děng", "奶茶": "nǎi chá", "跟": "gēn", "走回": "zǒu huí", "酒店": "jiǔ diàn", "刘爷爷": "Liú yé ye", "爸": "bà", "服": "fú", "生日": "shēng rì", "忘": "wàng", "忘了": "wàng le", "长": "cháng", "步": "bù", "从": "cóng", "往": "wǎng", "跑": "pǎo", "运动": "yùn dòng", "得": "de", "跑步": "pǎo bù", "左边": "zuǒ bian", "左": "zuǒ", "右边": "yòu bian", "右": "yòu", "比": "bǐ",
      "坏": "huài", "坏了": "huài le", "旁边": "páng biān", "男孩儿": "nán hái r", "这样": "zhè yàng", "个子": "gè zi", "那么": "nà me", "这么": "zhè me", "高": "gāo", "门口": "mén kǒu", "咖啡": "kā fēi", "咖啡店": "kā fēi diàn", "奶茶店": "nǎi chá diàn", "离": "lí", "近": "jìn", "远": "yuǎn", "走路": "zǒu lù", "周": "zhōu", "这周": "zhè zhōu", "不会": "bú huì", "不太": "bú tài", "没有": "méi yǒu", "多长时间": "duō cháng shí jiān", "半个": "bàn gè", "半个小时": "bàn gè xiǎo shí", "半个多小时": "bàn gè duō xiǎo shí", "一个小时": "yí gè xiǎo shí", "一个多小时": "yí gè duō xiǎo shí", "小时": "xiǎo shí", "分钟": "fēn zhōng", "上下班": "shàng xià bān", "坐了坐": "zuò le zuò", "走回家": "zǒu huí jiā", "一家": "yì jiā", "买到": "mǎi dào", "里边": "lǐ bian", "出来": "chū lái", "有点儿": "yǒu diǎn r", "不远": "bù yuǎn", "等一下": "děng yí xià", "上次": "shàng cì", "两年": "liǎng nián", "回去": "huí qù", "坐车": "zuò chē", "睡觉": "shuì jiào", "没关系": "méi guān xi", "还是": "hái shi", "好喝": "hǎo hē", "好看": "hǎo kàn", "远不远": "yuǎn bu yuǎn", "公交站": "gōng jiāo zhàn", "茶杯": "chá bēi", "觉得": "jué de", "超市": "chāo shì", "商场": "shāng chǎng", "商店": "shāng diàn", "个子高": "gè zi gāo", "穿上": "chuān shàng", "一周": "yì zhōu", "两个": "liǎng gè", "喝完": "hē wán",
    },

    cast: {
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
      liuming: { zh: "刘明", vi: "Lưu Minh", image: "../_cast/assets/img/face-liuming.webp", voice: "zh-CN-YunyangNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "没有他那么高", tone: "ér zi de gè zi méi yǒu tā nà me gāo", title: "Mua quần cho con", say: "儿子的个子没有他那么高。", map: "没有他那么高", app: "Mua quần",
        place: "Trong cửa hàng, hai vợ chồng xem quần cho con trai.", image: img("scene-1"), book: "Sách trang 74 đến 76",
        dialogue: [
          ["yixue", "儿子的裤子坏了，我们给他买条新的吧。", "Quần của con hỏng rồi, mình mua cho con cái mới đi."],
          ["liuming", "好啊。", "Được đấy."],
          ["yixue", "你看这条黑色的怎么样？", "Anh thấy cái màu đen này thế nào?"],
          ["liuming", "没有你上次买的那条好看。", "Không đẹp bằng cái em mua lần trước."],
          ["yixue", "旁边那个男孩儿就穿了这样的裤子，我觉得很好看啊！", "Cậu bé bên cạnh cũng mặc quần thế này, em thấy đẹp mà!"],
          ["liuming", "儿子的个子没有他那么高，穿上就不会太好看。", "Con mình không cao bằng cậu ấy, mặc vào sẽ không đẹp lắm."],
          ["yixue", "好吧，我们再去那边看看。", "Thôi được, mình sang bên kia xem tiếp."],
        ],
        words: [
          { zh: "坏", py: "huài", pos: "tính từ", vi: "hỏng, xấu", en: "broken; bad", hv: "hoại", image: img("w-huai"), ex: [["我的手机坏了。", "Điện thoại của tôi hỏng rồi."]] },
          { zh: "旁边", py: "pángbiān", pos: "danh từ", vi: "bên cạnh", en: "side; next to", hv: "bàng biên", image: img("w-pangbian"), ex: [["我坐在他旁边。", "Tôi ngồi cạnh anh ấy."]] },
          { zh: "男孩儿", py: "nánháir", pos: "danh từ", vi: "con trai, cậu bé", en: "boy", hv: "nam hài", image: img("w-nanhair"), ex: [["那个男孩儿在跑步。", "Cậu bé kia đang chạy bộ."]] },
          { zh: "这样", py: "zhèyàng", pos: "đại từ", vi: "như thế này", en: "like this", image: img("w-zheyang"), ex: [["你看，这样写。", "Bạn xem, viết thế này."]] },
          { zh: "个子", py: "gèzi", pos: "danh từ", vi: "vóc người, chiều cao", en: "height", image: img("w-gezi"), ex: [["姐姐的个子很高。", "Vóc người của chị rất cao."]] },
          { zh: "那么", py: "nàme", pos: "đại từ", vi: "đến thế", en: "so; like that", image: img("w-name"), ex: [["今天没有昨天那么热。", "Hôm nay không nóng bằng hôm qua."]] },
          { zh: "高", py: "gāo", pos: "tính từ", vi: "cao", en: "tall; high", hv: "cao", image: img("w-gao"), ex: [["那个男孩儿真高！", "Cậu bé kia cao thật!"]] },
        ],
        grammar: [
          { title: "A 没有 B……: A không … bằng B", formula: ["A", "没有", "B", "(那么 / 这么)", "tính từ"], image: img("w-gao"),
            vi: "Bên kém đứng trước 没有. Thêm 那么 hoặc 这么 để nhấn B … đến thế.",
            arrows: [
              { from: "姐姐比弟弟高。", to: "弟弟没有姐姐高。", why: "Đổi bên, đổi 比 thành 没有." },
              { from: "昨天没有今天冷。", to: "昨天没有今天这么冷。", why: "Nói về bây giờ thì dùng 这么." },
              { from: "弟弟不比姐姐那么高。", to: "弟弟没有姐姐那么高。", why: "那么 đi với 没有.", fix: true },
            ],
            ex: [["妹妹有姐姐高吗？", "Em gái có cao bằng chị không?"]],
            build: [["儿子的个子", "chiều cao của con"], ["没有", "không bằng"], ["他", "cậu ấy"], ["那么高。", "cao đến thế"]], buildVi: "Con mình không cao bằng cậu ấy." },
        ],
        strokes: ["高", "坏"],
      },
      {
        id: "2", time: "课文 2", zh: "离这儿有点儿远", tone: "kā fēi diàn lí zhè r yǒu diǎn r yuǎn", title: "Trà sữa hay cà phê?", say: "咖啡店离这儿有点儿远。", map: "离这儿有点儿远", app: "Mua đồ uống",
        place: "Ở cửa ra vào, hai vợ chồng đi ra ngoài.", image: img("scene-2"), book: "Sách trang 76 và 77",
        dialogue: [
          ["yixue", "门口有家奶茶店。你想喝杯奶茶吗？", "Ở cửa có tiệm trà sữa. Anh muốn uống trà sữa không?"],
          ["liuming", "我想喝咖啡，还是去咖啡店吧。", "Anh muốn uống cà phê, đi quán cà phê đi."],
          ["yixue", "咖啡店离这儿有点儿远。", "Quán cà phê hơi xa chỗ này."],
          ["liuming", "没关系，那家店的咖啡很好喝。", "Không sao, cà phê quán đó rất ngon."],
          ["yixue", "那你等一下，我去买杯奶茶。", "Vậy anh đợi chút, em đi mua cốc trà sữa."],
          ["liuming", "你不想喝咖啡吗？", "Em không muốn uống cà phê à?"],
          ["yixue", "喝了咖啡，晚上就别想睡觉了。", "Uống cà phê rồi thì tối nay khỏi ngủ."],
        ],
        words: [
          { zh: "门口", py: "ménkǒu", pos: "danh từ", vi: "cửa ra vào", en: "doorway; entrance", hv: "môn khẩu", image: img("w-menkou"), ex: [["我在学校门口等你。", "Tôi đợi bạn ở cổng trường."]] },
          { zh: "咖啡", py: "kāfēi", pos: "danh từ", vi: "cà phê", en: "coffee", image: img("w-kafei"), ex: [["爸爸每天喝一杯咖啡。", "Mỗi ngày bố uống một cốc cà phê."]] },
          { zh: "离", py: "lí", pos: "động từ", vi: "cách", en: "be away from", hv: "ly", image: img("w-li"), ex: [["我家离学校很远。", "Nhà tôi cách trường rất xa."]] },
        ],
        grammar: [
          { title: "A 离 B 远 / 近: cách bao xa", formula: ["A", "离", "B", "很近 / 不远 / 有点儿远"], image: img("w-li"),
            vi: "离 đứng giữa hai nơi. Nói về thời gian cũng được: còn cách một ngày nào đó bao lâu.",
            arrows: [
              { from: "学校在这儿，医院在那儿。", to: "学校离医院不远。", why: "Hai nơi, một chữ 离." },
              { from: "咖啡店离这儿很近。", to: "现在离我的生日还有三天。", why: "Khoảng cách thời gian." },
              { from: "我家很远离学校。", to: "我家离学校很远。", why: "Xa hay gần nói cuối câu.", fix: true },
            ],
            ex: [["公司离我家很远，我每天开车去。", "Công ty xa nhà tôi, ngày nào tôi cũng lái xe đi."]],
            build: [["咖啡店", "quán cà phê"], ["离", "cách"], ["这儿", "chỗ này"], ["有点儿远。", "hơi xa"]], buildVi: "Quán cà phê hơi xa chỗ này." },
        ],
        strokes: ["门", "离"],
      },
      {
        id: "3", time: "课文 3", zh: "走半个多小时", tone: "zǒu bàn gè duō xiǎo shí jiù dào le", title: "Đi bộ về nhà", say: "走半个多小时就到了。", map: "走半个多小时", app: "Đi bộ về",
        place: "Ở cửa quán cà phê, hai vợ chồng bàn cách về nhà.", image: img("scene-3"), book: "Sách trang 77 đến 79",
        dialogue: [
          ["liuming", "我们打车回去吧。", "Mình gọi taxi về đi."],
          ["yixue", "这里离家很近，还是走路吧。", "Chỗ này gần nhà mà, đi bộ đi."],
          ["liuming", "要走多长时间？", "Phải đi bao lâu?"],
          ["yixue", "走半个多小时就到了。", "Đi hơn nửa tiếng là đến."],
          ["liuming", "好的。每天上下班都坐车，今天运动运动吧。", "Được. Ngày nào đi làm cũng ngồi xe, hôm nay vận động chút vậy."],
        ],
        words: [
          { zh: "近", py: "jìn", pos: "tính từ", vi: "gần", en: "near", hv: "cận", image: img("w-jin"), ex: [["超市离我家很近。", "Siêu thị rất gần nhà tôi."]] },
          { zh: "走路", py: "zǒulù", pos: "động từ", vi: "đi bộ", en: "walk", hv: "tẩu lộ", image: img("w-zoulu"), ex: [["我每天走路去学校。", "Ngày nào tôi cũng đi bộ đến trường."]] },
        ],
        grammar: [
          { title: "走半个小时: làm bao lâu", formula: ["động từ", "(了)", "bao lâu", "(việc gì)"], image: img("w-zoulu"),
            vi: "Thời gian bao lâu đứng sau động từ. Có tân ngữ là vật thì tân ngữ đứng sau thời gian, hoặc nói lại động từ.",
            arrows: [
              { from: "他们学中文，两年。", to: "他们学了两年中文。", why: "Bao lâu đứng trước 中文." },
              { from: "我看了一个小时电视。", to: "我看电视看了一个小时。", why: "Hoặc nói lại động từ." },
              { from: "我半个小时走。", to: "我走半个小时。", why: "Bao lâu đứng sau động từ.", fix: true },
            ],
            ex: [["我们休息十分钟吧。", "Mình nghỉ mười phút đi."]],
            build: [["走", "đi bộ"], ["半个多小时", "hơn nửa tiếng"], ["就", "là"], ["到了。", "đến"]], buildVi: "Đi bộ hơn nửa tiếng là đến." },
        ],
        chain: { frame: "我每天走___。", vi: "Ngày nào mình cũng đi bộ …", title: "Bạn đi bộ bao lâu?", items: [["十分钟", "Ngày nào mình cũng đi bộ mười phút."], ["半个小时", "Ngày nào mình cũng đi bộ nửa tiếng."], ["一个多小时", "Ngày nào mình cũng đi bộ hơn một tiếng."]] },
        strokes: ["近", "路"],
      },
      {
        id: "4", time: "课文 4", zh: "这周休息", tone: "zhè zhōu Liú Míng xiū xi", title: "Nhật ký tan làm", say: "我们没有买到喜欢的衣服。", map: "这周休息", app: "Nhật ký",
        place: "Trong phòng, Vương Nhất Tuyết viết nhật ký.", image: img("scene-4"), book: "Sách trang 80 đến 82", letter: "Đọc nhật ký. Chạm vào từng câu để nghe.",
        dialogue: [
          ["yixue", "这周刘明休息，我下班后跟他去了一家商店。", "Tuần này Lưu Minh được nghỉ, tan làm em cùng anh ấy đi một cửa hàng."],
          ["yixue", "商店里边的衣服没有大商场里的好看。", "Quần áo trong cửa hàng không đẹp bằng ở trung tâm lớn."],
          ["yixue", "我们没有买到喜欢的衣服，从商店出来就到咖啡店坐了坐。", "Không mua được đồ ưng ý, ra khỏi cửa hàng là ghé quán cà phê ngồi một lát."],
          ["yixue", "因为想运动运动，所以喝完东西，我们就走回家了。", "Vì muốn vận động một chút, nên uống xong là đi bộ về nhà."],
        ],
        words: [
          { zh: "周", py: "zhōu", pos: "danh từ", vi: "tuần", en: "week", hv: "chu", image: img("w-zhou"), ex: [["这周我很忙。", "Tuần này tôi rất bận."]] },
        ],
        grammar: [],
        fill: [
          ["你女儿十多岁，___这么高啊！", "个子", "Con gái bạn hơn mười tuổi mà cao thế!"],
          ["咖啡店不远，我们是___过去的。", "走路", "Quán cà phê không xa, chúng tôi đi bộ đến."],
          ["我们住的酒店___有个公交站。", "旁边", "Cạnh khách sạn chúng tôi ở có một trạm xe buýt."],
          ["我也喜欢___的茶杯，你在哪儿买的？", "这样", "Tôi cũng thích cốc trà như thế này, bạn mua ở đâu?"],
          ["我觉得今天没有昨天___累。", "那么", "Tôi thấy hôm nay không mệt bằng hôm qua."],
        ],
        look: [
          { image: img("look-1"), zh: "我的桌子___教室门口很近。", a: "离", vi: "Bàn của tôi rất gần cửa lớp." },
          { image: img("look-2"), zh: "你看，超市离这儿很___。", a: "近", vi: "Bạn xem, siêu thị rất gần đây." },
          { image: img("look-3"), zh: "她觉得那件衣服___这件好看。", a: "没有", vi: "Cô ấy thấy cái áo kia không đẹp bằng cái này." },
          { image: img("look-4"), zh: "左边的孩子没有右边的___高。", a: "那么", vi: "Bé bên trái không cao bằng bé bên phải." },
        ],
        pairTitle: "Hỏi đường: đi bao lâu thì đến?",
        pair: [["我们怎么去商场？", "Mình đi trung tâm thương mại bằng gì?"], ["走路去吧，商场离这儿很近。", "Đi bộ đi, trung tâm rất gần đây."], ["要走多长时间？", "Phải đi bao lâu?"], ["走二十分钟就到了。", "Đi hai mươi phút là đến."]],
        strokes: ["周", "这"],
      },
    ],

    walk: {
      intro: "Một buổi chiều đi phố, từ tiệm quần áo về đến nhà. Sáu câu đổi lấy một cốc trà sữa đầy.",
      got: "Thêm một hạt trân châu!",
      stops: [
        { time: "Tiệm quần áo", vi: "Nói cái này không đẹp bằng cái kia.", a: "这条没有那条好看。", o: ["这条不有那条好看。", "没有这条那条好看。"] },
        { time: "Thử quần", vi: "Nói con mình không cao bằng cậu ấy.", a: "儿子没有他那么高。", o: ["儿子没有那么他高。", "儿子比他没有高。"] },
        { time: "Ra cửa", vi: "Nói đi mua cốc trà sữa.", a: "我去买杯奶茶。", o: ["我买去杯奶茶。", "我去奶茶买杯。"] },
        { time: "Tìm quán cà phê", vi: "Nói quán hơi xa chỗ này.", a: "咖啡店离这儿有点儿远。", o: ["咖啡店有点儿远离这儿。", "离咖啡店这儿有点儿远。"] },
        { time: "Trên đường về", vi: "Hỏi phải đi bao lâu.", a: "要走多长时间？", o: ["要多长时间走？", "要走什么时间？"] },
        { time: "Gần đến nhà", vi: "Trả lời: đi mười phút là đến.", a: "走十分钟就到了。", o: ["十分钟走就到了。", "就走到了十分钟。"] },
      ],
      all: "Sáu hạt trân châu. Cốc trà sữa của bạn đây!",
      some: "Được {n} hạt rồi. Đi lại một vòng cho đầy cốc nhé.",
    },

    cando: [
      ["Nói thứ này không bằng thứ kia.", "儿子没有他那么高。"],
      ["Nói nơi nào gần, nơi nào xa.", "咖啡店离这儿有点儿远。"],
      ["Hỏi mất bao lâu.", "要走多长时间？"],
      ["Trả lời mất bao lâu.", "走半个多小时就到了。"],
      ["Rủ bạn đi uống gì đó.", "你想喝杯奶茶吗？"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "姐姐比弟弟高。Nói cách khác:", a: "弟弟没有姐姐高。", o: ["姐姐没有弟弟高。", "弟弟比姐姐高。"] },
      { id: "q2", l: 1, mode: "listen", say: "儿子的裤子坏了，我们给他买条新的吧。", q: "Nghe. Vì sao mua quần mới?", a: "quần cũ hỏng", o: ["sinh nhật con", "quần cũ xấu"] },
      { id: "q3", l: 1, mode: "order", q: "Con mình không cao bằng cậu ấy.", a: ["儿子的个子", "没有", "他", "那么高。"] },
      { id: "q4", l: 1, mode: "mc", q: "Điện thoại của tôi hỏng rồi.", a: "我的手机坏了。", o: ["我的手机高了。", "我的手机忘了。"] },
      { id: "q5", l: 1, mode: "tone", say: "旁边", q: "Nghe và chọn pinyin đúng.", a: "pángbiān", o: ["pàngbiān", "pángbiǎn"] },
      { id: "q6", l: 1, mode: "tf", q: "刘明觉得黑色的裤子很好看。", a: "Sai", why: "他觉得没有上次买的好看。" },
      { id: "q7", l: 1, mode: "mc", q: "昨天没有今天___冷。", a: "这么", o: ["什么", "怎么"] },

      { id: "q8", l: 2, mode: "mc", q: "Nhà tôi cách trường rất xa.", a: "我家离学校很远。", o: ["我家很远离学校。", "我家从学校很远。"] },
      { id: "q9", l: 2, mode: "listen", say: "喝了咖啡，晚上就别想睡觉了。", q: "Nghe. Vì sao không uống cà phê?", a: "sợ mất ngủ", o: ["đắt quá", "không ngon"] },
      { id: "q10", l: 2, mode: "order", q: "Quán cà phê hơi xa chỗ này.", a: ["咖啡店", "离", "这儿", "有点儿远。"] },
      { id: "q11", l: 2, mode: "mc", q: "Tôi đợi bạn ở cổng trường.", a: "我在学校门口等你。", o: ["我在门口学校等你。", "我等你学校门口在。"] },
      { id: "q12", l: 2, mode: "tone", say: "咖啡", q: "Nghe và chọn pinyin đúng.", a: "kāfēi", o: ["kǎfēi", "kāfèi"] },
      { id: "q13", l: 2, mode: "tf", q: "王一雪想喝奶茶。", a: "Đúng" },
      { id: "q14", l: 2, mode: "mc", q: "现在___我的生日还有三天。", a: "离", o: ["从", "往"] },

      { id: "q15", l: 3, mode: "mc", q: "Mình nghỉ mười phút đi.", a: "我们休息十分钟吧。", o: ["我们十分钟休息吧。", "我们休息吧十分钟。"] },
      { id: "q16", l: 3, mode: "listen", say: "走半个多小时就到了。", q: "Nghe. Đi bộ bao lâu?", a: "hơn 30 phút", o: ["20 phút", "hơn một tiếng"] },
      { id: "q17", l: 3, mode: "order", q: "Họ học tiếng Trung hai năm.", a: ["他们", "学了", "两年", "中文。"] },
      { id: "q18", l: 3, mode: "mc", q: "Trái nghĩa với 远:", a: "近", o: ["高", "长"] },
      { id: "q19", l: 3, mode: "tone", say: "走路", q: "Nghe và chọn pinyin đúng.", a: "zǒulù", o: ["zòulù", "zǒulǔ"] },
      { id: "q20", l: 3, mode: "tf", q: "他们打车回家。", a: "Sai", why: "他们走路回家。" },
      { id: "q21", l: 3, mode: "mc", q: "Hỏi mất bao lâu:", a: "要走多长时间？", o: ["要走什么时候？", "要走几点钟？"] },

      { id: "q22", l: 4, mode: "mc", q: "Tuần này tôi rất bận.", a: "这周我很忙。", o: ["这年我很忙。", "我很忙周这。"] },
      { id: "q23", l: 4, mode: "listen", say: "我们没有买到喜欢的衣服。", q: "Nghe. Họ mua được gì?", a: "không mua được gì", o: ["một cái quần", "hai cái áo"] },
      { id: "q24", l: 4, mode: "order", q: "Uống xong mình đi bộ về nhà.", a: ["喝完东西，", "我们", "就", "走回家了。"] },
      { id: "q25", l: 4, mode: "mc", q: "一周有___天。", a: "七", o: ["五", "十"] },
      { id: "q26", l: 4, mode: "tone", say: "个子", q: "Nghe và chọn pinyin đúng.", a: "gèzi", o: ["gēzi", "gězi"] },
      { id: "q27", l: 4, mode: "tf", q: "他们在咖啡店坐了坐。", a: "Đúng" },
      { id: "q28", l: 4, mode: "mc", q: "Quần áo ở đây không đẹp bằng ở trung tâm lớn.", a: "这儿的衣服没有大商场的好看。", o: ["这儿的衣服比大商场的好看。", "大商场的衣服没有这儿的好看。"] },
    ],

    /* place, pearls from home, sentence, meaning, question */
    places: [
      ["奶茶店", 1, "奶茶店离我家很近，走五分钟就到了。", "Tiệm trà sữa rất gần nhà mình, đi năm phút là đến."],
      ["超市", 2, "超市离我家不远，走十分钟就到了。", "Siêu thị không xa nhà mình, đi mười phút là đến."],
      ["咖啡店", 4, "咖啡店离我家有点儿远，要走二十分钟。", "Quán cà phê hơi xa nhà mình, phải đi hai mươi phút."],
      ["学校", 6, "学校离我家有点儿远，要走半个小时。", "Trường hơi xa nhà mình, phải đi nửa tiếng."],
      ["商场", 12, "商场离我家很远，要走一个小时。", "Trung tâm thương mại rất xa nhà mình, phải đi một tiếng."],
    ],
    flips: [["姐姐比弟弟高。", "Chị cao hơn em trai.", "弟弟没有姐姐那么高。", "Em trai không cao bằng chị."], ["昨天比今天热。", "Hôm qua nóng hơn hôm nay.", "今天没有昨天那么热。", "Hôm nay không nóng bằng hôm qua."], ["咖啡比奶茶贵。", "Cà phê đắt hơn trà sữa.", "奶茶没有咖啡那么贵。", "Trà sữa không đắt bằng cà phê."]],
  };
  const U = window.PCA_UNIT;
  U.ask = (i) => `${U.places[i][0]}离你家远不远？`;
  U.extraSay = [...U.places.map((p) => p[2]), ...U.places.map((_, i) => U.ask(i)), ...U.flips.flatMap((f) => [f[0], f[2]]), "离这儿远吗？", "走多长时间？", "喝杯奶茶吧！"];
  const P = (i) => { const r = Math.floor(i / 4), c = i % 4; return [r % 2 ? 630 - c * 140 : 210 + c * 140, 580 - r * 210]; };
  const shop = [
    '<path d="M-54-92H54V0H-54z" fill="#fff"/><path d="M-62-112H62l8 30h-140z" fill="#e85d86"/><path d="M-30-112l-6 30M0-112v30M30-112l6 30" stroke="#fff" stroke-width="9"/><path d="M10-62h30V0H10z" fill="#6b3517"/><path d="M-42-58h36l-5 46h-26z" fill="#d9a066"/><path d="M-26-58l6-20" stroke="#8fe0f3" stroke-width="6"/><circle cx="-29" cy="-20" r="4"/><circle cx="-19" cy="-19" r="4"/><circle cx="-24" cy="-28" r="4"/>',
    '<path d="M-58-84H58V0H-58z" fill="#bfe8c4"/><path d="M-64-100H64v18H-64z" fill="#2f8a4b"/><path d="M-46-62h40v40h-40z" fill="#fff"/><path d="M10-62h36V0H10z" fill="#fff"/><path d="M28-62V0" stroke="#2f8a4b" stroke-width="4"/><circle cx="-36" cy="-34" r="8" fill="#e2482d"/><circle cx="-18" cy="-34" r="8" fill="#ffb52e"/>',
    '<path d="M-54-96H54V0H-54z" fill="#6b3517"/><path d="M-62-104H62v14H-62z" fill="#3a1a08"/><path d="M-40-66h36v28q0 12-18 12t-18-12z" fill="#fff"/><path d="M-4-60q14-2 12 10t-14 8" fill="none" stroke="#fff" stroke-width="5"/><path d="M-30-72q-5-7 0-13M-16-72q-5-7 0-13" stroke="#f2cf9f" stroke-width="4" fill="none"/><path d="M14-62h30V0H14z" fill="#f2cf9f"/>',
    '<path d="M-60-74H60V0H-60z" fill="#ffe08a"/><path d="M-26-108l26-20 26 20v34h-52z" fill="#ffc93f"/><path d="M0-128v-26h26v15H0" fill="#e2482d" stroke="#3a1a08" stroke-width="4"/><circle cy="-96" r="10" fill="#fff"/><path d="M-14-42h28V0h-28z" fill="#6b3517"/><path d="M-50-54h22v22h-22zM28-54h22v22H28z" fill="#fff"/>',
    '<path d="M-68-104h64V0h-64z" fill="#7a9be0"/><path d="M-10-132h76V0h-76z" fill="#5677c4"/><g fill="#fff"><path d="M-58-90h18v18h-18zM-32-90h18v18h-18zM-58-60h18v18h-18zM-32-60h18v18h-18zM4-116h18v18H4zM34-116h18v18H34zM4-86h18v18H4zM34-86h18v18H34z"/><path d="M8-46h40V0H8z"/></g>',
  ];
  const me = '<g transform="scale(.62)"><ellipse rx="34" ry="8" fill="#3a1a08" opacity=".25"/><path d="M-10-44l-4 40M10-44l4 40" stroke="#2d4a73" stroke-width="15" stroke-linecap="round"/><path d="M-22-102q22-14 44 0l6 60h-56z" fill="#e2482d"/><path d="M-20-94l-14 36M20-94l14 36" stroke="#e2482d" stroke-width="12" stroke-linecap="round"/><path d="M-30-134q-2 44-8 52h76q-6-8-8-52z" fill="#3a1a08"/><circle cy="-128" r="26" fill="#f7d3b2"/><path d="M-28-126q-4-34 28-34t28 34q-10-14-22-16-14 12-34 16z" fill="#3a1a08"/><circle cx="-9" cy="-124" r="3.200" fill="#17330f"/><circle cx="9" cy="-124" r="3.200" fill="#17330f"/><path d="M-8-113q8 7 16 0" stroke="#a5402d" stroke-width="3.500" fill="none" stroke-linecap="round"/></g>';
  U.town = (on) => { const n = on < 0 ? 0 : U.places[on][1], [x, y] = n ? P(n - 1) : [120, 580], road = "M60 580H680a105 105 0 0 0 0-210H165a105 105 0 0 1 0-210H730";
    return `<svg class="tw" viewBox="0 0 830 650" aria-hidden="true"><path d="${road}" fill="none" stroke="#5cc4de" stroke-width="62" stroke-linecap="round"/><path d="${road}" fill="none" stroke="#c9f3fc" stroke-width="50" stroke-linecap="round"/><path d="M60 566H680a91 91 0 0 0 0-182H165a119 119 0 0 1 0-238H730" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>
      ${[...Array(12)].map((_, i) => { const [a, b] = P(i); return `<circle class="pl${i < n ? " is-in" : ""}" style="transition-delay:${i * 90}ms" cx="${a}" cy="${b}" r="17"/>`; }).join("")}
      <g transform="translate(62 552)"><path d="M-46-62H46V0H-46z" fill="#fff"/><path d="M-60-58L0-112 60-58z" fill="#e2482d"/><path d="M-12-38h24V0h-24z" fill="#6b3517"/></g>
      ${U.places.map((p, i) => { const [a, b] = P(p[1] - 1); return `<g class="pc${i === on ? " is-on" : ""}" data-place="${i}" transform="translate(${a} ${b - 30})"><path d="M-74-150H74V50H-74z" fill="transparent"/>${shop[i]}</g>`; }).join("")}<g class="me" style="transform:translate(${x}px,${y + 14}px)">${me}</g></svg>`; };
  U.stroll = (box, on) => { const g = box.querySelector(".me"), n = U.places[on][1]; if (!g || !g.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return; const q = [[120, 580]]; for (let i = 0; i < n; i++) { if (i === 4) q.push([750, 545], [785, 475], [750, 405]); if (i === 8) q.push([95, 335], [60, 265], [95, 195]); q.push(P(i)); } g.animate(q.map(([a, b]) => ({ transform: `translate(${a}px,${b + 14}px)` })), { duration: 500 + n * 200, easing: "linear" }); };
})();
