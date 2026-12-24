/* HSK 2 Lesson 14, 一个人过年多没意思啊. All content of the review page and the presentation. Source: 新HSK教程 2, pages 121–129. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk2-lesson14-lanterns", course: "HSK 2", lesson: "Bài 14",
      title: "一个人过年多没意思啊", titlePy: "yí gè rén guò nián duō méi yì si a", titleVi: "Ăn Tết một mình thì chán lắm",
      hero: "大家一起过年！", heroPy: "dà jiā yì qǐ guò nián", line: "Ai đang đứng dưới nhà? Thắp đủ năm chiếc đèn lồng để cả phố cùng đón Tết.",
      about: "楼下站着一个人, 多没意思啊, 跑上来. Trang là con phố cắt giấy ngày Tết: thắp từng chiếc đèn lồng để thấy ai đang ở đâu. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#c4201a", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a red papercut street on New Year's Eve", navigation: "a string of lanterns", signature: "light five lanterns; each one shows who is where, all five bring the fireworks", fonts: ["Pattaya", "LXGW WenKai GB", "Andika"], palette: ["#b01812", "#4a0705", "#c4201a", "#ffd060", "#fff0e6"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "房": "fáng", "孩": "hái", "跳": "tiào", "舞": "wǔ", "课文": "kè wén", "学生": "xué shēng", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "我": "wǒ", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "同": "tóng", "见": "jiàn", "小": "xiǎo", "请问": "qǐng wèn", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "请": "qǐng", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "多少": "duō shao", "孩子": "hái zi", "复习": "fù xí", "刘明": "Liú Míng", "有": "yǒu", "个": "gè", "没": "méi", "两": "liǎng", "本": "běn", "喜欢": "xǐ huan", "今": "jīn", "新": "xīn", "真": "zhēn", "去": "qù", "些": "xiē", "怎么": "zěn me", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "手": "shǒu", "明": "míng", "看": "kàn", "课": "kè", "吧": "ba", "在": "zài", "店": "diàn", "电": "diàn", "影": "yǐng", "房间": "fáng jiān", "学校": "xué xiào", "前": "qián", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "那个": "nà ge", "那": "nà", "边": "biān", "这儿": "zhè r", "那儿": "nà r", "售货员": "shòu huò yuán", "钱": "qián", "少": "shǎo", "衣服": "yī fu", "件": "jiàn", "这件": "zhè jiàn", "穿": "chuān", "女": "nǚ", "男": "nán", "好看": "hǎo kàn", "电影": "diàn yǐng", "这个": "zhè ge", "多少钱": "duō shao qián", "衣": "yī", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "中文": "Zhōng wén", "他": "tā", "还": "hái", "忙": "máng", "和": "hé", "爸爸": "bà ba", "没有": "méi yǒu", "几岁": "jǐ suì", "岁": "suì", "饭": "fàn", "他们": "tā men", "坐": "zuò", "上课": "shàng kè", "里": "li", "后": "hòu", "上": "shàng", "到": "dào", "唱": "chàng", "歌": "gē", "唱歌": "chàng gē", "友": "yǒu", "朋": "péng", "学中文": "xué Zhōng wén", "时候": "shí hou", "什么时候": "shén me shí hou", "饭店": "fàn diàn", "找": "zhǎo", "医": "yī", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "姐姐": "jiě jie", "学生们": "xué shēng men", "开": "kāi", "高": "gāo", "工作": "gōng zuò", "下": "xià", "漂亮": "piào liang", "工": "gōng", "了": "le", "来": "lái", "回": "huí", "高兴": "gāo xìng", "可以": "kě yǐ", "服务员": "fú wù yuán", "给": "gěi", "杯": "bēi", "中国": "Zhōng guó", "国": "guó", "年": "nián", "看见": "kàn jiàn", "写": "xiě", "都": "dōu", "字": "zì", "早": "zǎo", "儿子": "ér zi", "同学们": "tóng xué men", "爱": "ài", "今年": "jīn nián", "时间": "shí jiān", "出去": "chū qù", "飞": "fēi", "时": "shí", "名字": "míng zi", "名": "míng", "叫": "jiào", "谁": "shéi", "口": "kǒu", "事": "shì", "一天": "yì tiān", "猫": "māo", "小猫": "xiǎo māo", "第": "dì", "第一": "dì yī", "游": "yóu", "间": "jiān", "帮": "bāng", "介": "jiè", "思": "si", "就": "jiù", "次": "cì", "已经": "yǐ jīng", "有时": "yǒu shí", "意思": "yì si", "有事": "yǒu shì", "是谁": "shì shéi", "过": "guò", "教": "jiào", "啊": "a", "走": "zǒu", "起": "qǐ", "样": "yàng", "洗": "xǐ", "拿": "ná", "面": "miàn", "快": "kuài", "刘爷爷": "Liú yé ye", "爸": "bà", "得": "de", "咖啡": "kā fēi", "门": "mén", "后面": "hòu miàn", "本子": "běn zi", "错": "cuò", "就要": "jiù yào", "洗手": "xǐ shǒu", "教室": "jiào shì", "色": "sè", "所以": "suǒ yǐ", "跟": "gēn", "服": "fú", "从": "cóng", "跑": "pǎo", "头": "tóu", "着": "zhe", "进": "jìn", "裤子": "kù zi", "儿": "ér", "情": "qíng", "出": "chū", "乐": "lè", "画": "huà", "记": "jì", "楼": "lóu", "是个": "shì gè", "可": "kě", "漂": "piào", "里面": "lǐ miàn", "那间": "nà jiān", "远": "yuǎn", "黑": "hēi", "下来": "xià lái", "上来": "shàng lái", "上去": "shàng qù", "下去": "xià qù", "进来": "jìn lái", "起来": "qǐ lái", "大大的": "dà dà de", "有意思": "yǒu yì si", "这样": "zhè yàng", "个子": "gè zi",
      "站": "zhàn", "站着": "zhàn zhe", "站起来": "zhàn qǐ lái", "包": "bāo", "过年": "guò nián", "没意思": "méi yì si", "多没意思": "duō méi yì si", "位": "wèi", "这位": "zhè wèi", "一位": "yí wèi", "前面": "qián miàn", "房子": "fáng zi", "小孩儿": "xiǎo hái r", "女孩儿": "nǚ hái r", "姓": "xìng", "眼睛": "yǎn jing", "跳舞": "tiào wǔ", "跳得": "tiào de", "王老师": "Wáng lǎo shī", "楼下": "lóu xià", "楼上": "lóu shàng", "一个": "yí gè", "一家": "yì jiā", "看看": "kàn kan", "手里": "shǒu lǐ", "拿着": "ná zhe", "穿着": "chuān zhe", "坐着": "zuò zhe", "住着": "zhù zhe", "写着": "xiě zhe", "画着": "huà zhe", "黑色": "hēi sè", "男朋友": "nán péng you", "过去": "guò qù", "过来": "guò lái", "同乐": "Tóng lè", "杨同乐": "Yáng Tóng lè", "杨": "Yáng", "一飞": "Yī fēi", "真是": "zhēn shì", "上次": "shàng cì", "没想到": "méi xiǎng dào", "这么": "zhè me", "早早": "zǎo zǎo", "旁边": "páng biān", "学医": "xué yī", "认识": "rèn shi", "不错": "bú cuò", "不远": "bù yuǎn", "事情": "shì qing", "帮忙": "bāng máng", "没错": "méi cuò", "经常": "jīng cháng", "跑上来": "pǎo shàng lái", "跑上去": "pǎo shàng qù", "跑下来": "pǎo xià lái", "跑下去": "pǎo xià qù", "走上去": "zǒu shàng qù", "走上来": "zǒu shàng lái", "走出": "zǒu chū", "走进来": "zǒu jìn lái", "买回": "mǎi huí", "问问": "wèn wen", "吃个饭": "chī gè fàn", "学得": "xué de", "唱得": "chàng de", "高个子": "gāo gè zi", "大眼睛": "dà yǎn jing", "介绍": "jiè shào", "告诉": "gào su", "见到": "jiàn dào", "第一天": "dì yī tiān", "开始": "kāi shǐ", "喜欢上": "xǐ huan shàng", "大大": "dà dà", "几年": "jǐ nián", "回国": "huí guó", "十多年": "shí duō nián", "从小": "cóng xiǎo", "李": "Lǐ", "李明": "Lǐ Míng", "上海": "Shàng hǎi", "椅子上": "yǐ zi shang", "椅子": "yǐ zi", "本子上": "běn zi shang", "房间里": "fáng jiān lǐ", "教室里": "jiào shì lǐ", "门口": "mén kǒu", "一些": "yì xiē", "多好": "duō hǎo", "多好看": "duō hǎo kàn", "多高兴": "duō gāo xìng", "多": "duō", "一杯": "yì bēi", "不少": "bù shǎo", "大家": "dà jiā", "两个": "liǎng gè", "洗手间": "xǐ shǒu jiān", "怎么样": "zěn me yàng", "离": "lí", "住": "zhù", "几个": "jǐ gè", "中国人": "Zhōng guó rén", "记得": "jì de", "玩": "wán", "来玩": "lái wán", "一起": "yì qǐ", "没有人": "méi yǒu rén", "几位": "jǐ wèi", "哪儿": "nǎ r",
    },

    cast: {
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
      wang: { zh: "王一飞", vi: "cô Vương", image: "../_cast/assets/img/face-wang.webp", voice: "zh-CN-XiaoxiaoNeural" },
      tongle: { zh: "杨同乐", vi: "Dương Đồng Lạc", image: "../_cast/assets/img/face-tongle.webp", voice: "zh-CN-YunxiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "楼下站着一个人", tone: "nǐ jiā lóu xià zhàn zhe yí gè rén", title: "Ai đứng dưới nhà?", say: "你家楼下站着一个人。", map: "楼下站着一个人", app: "Dưới nhà",
        place: "Trên đường về nhà, Lý Văn và cô Vương Nhất Phi vừa đi vừa nói chuyện.", image: img("scene-1"), book: "Sách trang 122 và 123",
        dialogue: [
          ["liwen", "王老师，你家楼下站着一个人。", "Cô Vương ơi, dưới nhà cô có một người đang đứng."],
          ["wang", "我家楼下？我看看。", "Dưới nhà cô à? Để cô xem."],
          ["liwen", "那个人穿着黑色的裤子，手里还拿着一个黑色的包。", "Người đó mặc quần đen, tay còn cầm một chiếc túi đen."],
          ["wang", "我看见那个人了，他是我男朋友。", "Cô thấy rồi, đó là bạn trai cô."],
          ["liwen", "那我们快过去吧。", "Vậy mình mau qua đó đi."],
        ],
        words: [
          { zh: "站", py: "zhàn", pos: "động từ", vi: "đứng", en: "stand", hv: "trạm", image: img("w-zhan"), ex: [["门口站着两个人。", "Ở cửa có hai người đang đứng."]] },
          { zh: "包", py: "bāo", pos: "danh từ", vi: "túi, bao", en: "bag; bundle", hv: "bao", image: img("w-bao"), ex: [["这个包多少钱？", "Cái túi này bao nhiêu tiền?"]] },
        ],
        grammar: [
          { title: "楼下站着一个人: ở đâu có ai đang…", formula: ["nơi chốn", "động từ", "着", "một người / vật nào đó"], image: img("w-zhan"),
            vi: "Bắt đầu bằng nơi chốn, rồi động từ + 着. Người hoặc vật ở cuối là mới nhắc đến lần đầu.",
            arrows: [
              { from: "一个人在楼下站着。", to: "楼下站着一个人。", why: "Nơi chốn lên đầu, người ra sau." },
              { from: "爸爸手里有一杯咖啡。", to: "爸爸手里拿着一杯咖啡。", why: "Nói rõ: đang cầm." },
              { from: "在楼下站着李文。", to: "楼下站着一个人。", why: "Đầu câu bỏ 在, cuối câu là người chưa biết.", fix: true },
            ],
            ex: [["那间教室里坐着不少学生。", "Trong lớp kia có khá nhiều học sinh đang ngồi."]],
            build: [["你家楼下", "dưới nhà cô"], ["站", "đứng"], ["着", "đang"], ["一个人。", "một người"]], buildVi: "Dưới nhà cô có một người đang đứng." },
        ],
        strokes: ["站", "包"],
      },
      {
        id: "2", time: "课文 2", zh: "多没意思啊", tone: "nǐ yí gè rén zài zhè r duō méi yì si a", title: "Bất ngờ gặp nhau", say: "你一个人在这儿多没意思啊！", map: "多没意思啊", app: "Gặp nhau",
        place: "Dưới nhà, Vương Nhất Phi gặp Dương Đồng Lạc.", image: img("scene-2"), book: "Sách trang 123 đến 125",
        dialogue: [
          ["wang", "同乐，真是你啊！", "Đồng Lạc, đúng là anh rồi!"],
          ["wang", "你说有时间过来看我，没想到这么快就来了！", "Anh nói có thời gian sẽ qua thăm em, không ngờ đến nhanh thế!"],
          ["tongle", "就要过年了，你一个人在这儿多没意思啊！", "Sắp Tết rồi, em ở đây một mình thì chán lắm!"],
          ["tongle", "所以我就早早过来了。", "Nên anh qua sớm."],
          ["wang", "你能来，我太高兴了！", "Anh đến được, em vui quá!"],
          ["tongle", "一飞，你旁边这位是？", "Nhất Phi, vị bên cạnh em là…?"],
          ["wang", "这是李文，他在我们学校学医。李文，这是我男朋友杨同乐。", "Đây là Lý Văn, cậu ấy học y ở trường em. Lý Văn, đây là bạn trai cô, Dương Đồng Lạc."],
          ["tongle", "李文，很高兴认识你！", "Lý Văn, rất vui được quen em!"],
          ["liwen", "认识你我也很高兴！", "Em cũng rất vui được quen anh!"],
          ["liwen", "我家就在前面那个楼，有时间来玩。", "Nhà em ở ngay tòa nhà phía trước, rảnh thì sang chơi."],
        ],
        words: [
          { zh: "过年", py: "guònián", pos: "động từ", vi: "ăn Tết", en: "celebrate the Spring Festival", hv: "quá niên", image: img("w-guonian"), ex: [["今年你去哪儿过年？", "Năm nay bạn ăn Tết ở đâu?"]] },
          { zh: "没意思", py: "méi yìsi", pos: "cụm từ", vi: "chán, không thú vị", en: "boring", image: img("w-meiyisi"), ex: [["这个电影没意思。", "Phim này chán."]] },
          { zh: "位", py: "wèi", pos: "lượng từ", vi: "vị (nói lịch sự)", en: "(polite measure word for people)", hv: "vị", image: img("w-wei"), ex: [["您好，请问几位？", "Xin chào, xin hỏi mấy vị ạ?"]] },
          { zh: "前面", py: "qiánmiàn", pos: "danh từ", vi: "phía trước", en: "in front; ahead", hv: "tiền diện", image: img("w-qianmian"), ex: [["前面有一家饭店。", "Phía trước có một nhà hàng."]] },
        ],
        grammar: [
          { title: "多……啊: … biết bao!", formula: ["(ai / cái gì)", "多", "tính từ / cụm từ", "啊！"], image: img("w-meiyisi"),
            vi: "多 trong câu cảm thán nghĩa là rất, biết bao. Cuối câu thường có 啊.",
            arrows: [
              { from: "一个人过年很没意思。", to: "一个人过年多没意思啊！", why: "Đổi 很 thành 多, thêm 啊." },
              { from: "这件衣服很好看。", to: "这件衣服多好看啊！", why: "Khen cho thật mạnh." },
              { from: "多很好看啊！", to: "多好看啊！", why: "Có 多 thì bỏ 很.", fix: true },
            ],
            ex: [["我们一起去多好啊！", "Mình cùng đi thì hay biết bao!"]],
            build: [["一个人", "một mình"], ["过年", "ăn Tết"], ["多没意思", "chán biết bao"], ["啊！", "à"]], buildVi: "Ăn Tết một mình thì chán biết bao!" },
        ],
        chain: { frame: "大家一起过年，多___啊！", vi: "Cả nhà cùng ăn Tết, … biết bao!", title: "Khen cho thật mạnh", items: [["好", "Cả nhà cùng ăn Tết, hay biết bao!"], ["高兴", "Cả nhà cùng ăn Tết, vui biết bao!"], ["有意思", "Cả nhà cùng ăn Tết, thú vị biết bao!"]] },
        strokes: ["年", "前"],
      },
      {
        id: "3", time: "课文 3", zh: "她经常跑上来", tone: "tā jīng cháng pǎo shàng lái zhǎo wǒ wán", title: "Hàng xóm dưới tầng", say: "她经常跑上来找我玩。", map: "跑上来找我玩", app: "Trong nhà",
        place: "Trong nhà Vương Nhất Phi, hai người nói chuyện ở phòng khách.", image: img("scene-3"), book: "Sách trang 125 đến 127",
        dialogue: [
          ["tongle", "一飞，你住的房子真不错，很大，离学校也不远。", "Nhất Phi, nhà em ở đẹp thật, rộng, cũng không xa trường."],
          ["wang", "是啊！我楼下还住着一家中国人，他们人很好。", "Vâng! Dưới tầng em còn có một gia đình người Trung Quốc, họ tốt lắm."],
          ["tongle", "这样你有事情就可以找他们帮忙。", "Thế thì có việc em có thể nhờ họ giúp."],
          ["wang", "对，我也帮他们家的小孩儿学中文。", "Đúng rồi, em cũng giúp con nhà họ học tiếng Trung."],
          ["tongle", "我记得你跟我说过，是个女孩儿，学得也很好。", "Anh nhớ em từng kể, là một bé gái, học cũng rất giỏi."],
          ["wang", "没错，她经常跑上来找我玩。", "Đúng thế, em ấy hay chạy lên tìm em chơi."],
          ["tongle", "你问问他们什么时候有时间，我请他们吃个饭。", "Em hỏi xem bao giờ họ rảnh, anh mời họ ăn bữa cơm."],
        ],
        words: [
          { zh: "房子", py: "fángzi", pos: "danh từ", vi: "ngôi nhà", en: "house", hv: "phòng", image: img("w-fangzi"), ex: [["他们的房子很漂亮。", "Nhà của họ rất đẹp."]] },
          { zh: "小孩儿", py: "xiǎoháir", pos: "danh từ", vi: "trẻ con", en: "child; kid", hv: "tiểu hài", image: img("w-xiaohair"), ex: [["那个小孩儿真可爱。", "Đứa bé kia dễ thương thật."]] },
          { zh: "女孩儿", py: "nǚháir", pos: "danh từ", vi: "bé gái, cô gái", en: "girl", hv: "nữ hài", image: img("w-nvhair"), ex: [["那个女孩儿是谁？", "Cô gái kia là ai?"]] },
        ],
        grammar: [
          { title: "跑上来, 走出去: đi hướng nào", formula: ["động từ", "上 / 下 / 进 / 出 / 回 / 过", "(nơi chốn)", "来 / 去"], image: img("w-nvhair"),
            vi: "Về phía mình thì 来, ra xa mình thì 去. Nơi chốn phải đứng trước 来 hoặc 去. Riêng 起来 là đứng dậy, ngồi dậy.",
            arrows: [
              { from: "她跑。她上来。", to: "她跑上来。", why: "Gộp cách đi và hướng đi." },
              { from: "老师叫他的名字，他站着。", to: "老师叫他的名字，他就站起来了。", why: "Từ ngồi sang đứng: 起来." },
              { from: "同学们走出去教室了。", to: "同学们走出教室去了。", why: "Nơi chốn đứng trước 去.", fix: true },
            ],
            ex: [["楼不高，我们走上去吧。", "Nhà không cao, mình đi bộ lên đi."]],
            build: [["她", "em ấy"], ["经常", "hay"], ["跑上来", "chạy lên"], ["找我玩。", "tìm em chơi"]], buildVi: "Em ấy hay chạy lên tìm em chơi." },
        ],
        strokes: ["房", "孩"],
      },
      {
        id: "4", time: "课文 4", zh: "我男朋友姓杨", tone: "wǒ nán péng you xìng Yáng", title: "Kể về bạn trai", say: "我男朋友姓杨，叫杨同乐。", map: "我男朋友姓杨", app: "Nhật ký",
        place: "Trong phòng, Vương Nhất Phi viết nhật ký.", image: img("scene-4"), book: "Sách trang 127 đến 129", letter: "Đọc nhật ký. Chạm vào từng câu để nghe.",
        dialogue: [
          ["wang", "我男朋友姓杨，叫杨同乐。", "Bạn trai mình họ Dương, tên là Dương Đồng Lạc."],
          ["wang", "他高个子、大眼睛，唱歌唱得很好，跳舞跳得也不错。", "Anh ấy cao, mắt to, hát rất hay, nhảy cũng khá."],
          ["wang", "他和我姐姐一起工作，是姐姐介绍我们认识的。", "Anh ấy làm cùng chị mình, chính chị giới thiệu chúng mình quen nhau."],
          ["wang", "他告诉我，从见到我的第一天开始，他就喜欢上我了。", "Anh ấy bảo mình, từ ngày đầu tiên gặp mình, anh ấy đã thích mình rồi."],
        ],
        words: [
          { zh: "姓", py: "xìng", pos: "động từ", vi: "họ (là)", en: "be surnamed", hv: "tính", image: img("w-xing"), ex: [["您好，您姓什么？", "Xin chào, chị họ gì ạ?"]] },
          { zh: "眼睛", py: "yǎnjing", pos: "danh từ", vi: "mắt", en: "eye", hv: "nhãn tinh", image: img("w-yanjing"), ex: [["小猫的眼睛很大。", "Mắt mèo con rất to."]] },
          { zh: "跳舞", py: "tiàowǔ", pos: "động từ", vi: "nhảy múa", en: "dance", hv: "khiêu vũ", image: img("w-tiaowu"), ex: [["我们一起跳舞吧！", "Mình cùng nhảy đi!"]] },
        ],
        grammar: [],
        fill: [
          ["他儿子的___大大的，很漂亮。", "眼睛", "Mắt con trai anh ấy to tròn, rất đẹp."],
          ["他已经几年没回国了，今年想回国___。", "过年", "Anh ấy mấy năm rồi chưa về nước, năm nay muốn về ăn Tết."],
          ["我从小就跟老师学___，学了十多年了。", "跳舞", "Từ nhỏ tôi đã theo cô học múa, học hơn mười năm rồi."],
          ["我___李，叫李明，是从上海来的。", "姓", "Tôi họ Lý, tên là Lý Minh, đến từ Thượng Hải."],
          ["您好！请问，就您一___吗？", "位", "Xin chào! Xin hỏi, chỉ có mình chị thôi ạ?"],
        ],
        look: [
          { image: img("look-1"), zh: "上课前，她站___给大家唱了个歌。", a: "起来", vi: "Trước giờ học, bạn ấy đứng lên hát cho cả lớp một bài." },
          { image: img("look-2"), zh: "跟好朋友一起玩，他___高兴啊！", a: "多", vi: "Chơi cùng bạn thân, cậu ấy vui biết bao!" },
          { image: img("look-3"), zh: "他的本子上___一个房子。", a: "画着", vi: "Trên vở cậu ấy vẽ một ngôi nhà." },
          { image: img("look-4"), zh: "房子___站着几个人。", a: "前面", vi: "Trước ngôi nhà có mấy người đang đứng." },
        ],
        pairTitle: "Đi xem nhà cùng bạn",
        pair: [["你帮我看看，这个房子怎么样？", "Bạn xem giúp mình, ngôi nhà này thế nào?"], ["不错，房子很大，还有两个洗手间。", "Khá đấy, nhà rộng, còn có hai nhà vệ sinh."], ["楼下住着什么人？", "Dưới tầng có ai ở?"], ["住着一家中国人，人都很好。", "Có một gia đình người Trung Quốc, ai cũng tốt."]],
        strokes: ["姓", "跳"],
      },
    ],

    walk: {
      intro: "Chiều cuối năm, có khách đến thăm. Sáu câu, thắp sáu chiếc đèn.",
      got: "Thêm một chiếc đèn sáng!",
      stops: [
        { time: "Dưới nhà", vi: "Nói dưới nhà có một người đang đứng.", a: "楼下站着一个人。", o: ["楼下一个人着站。", "在楼下站一个人着。"] },
        { time: "Nhìn kỹ", vi: "Nói tay người đó cầm một cái túi.", a: "他手里拿着一个包。", o: ["他手里拿一个包着。", "他拿着手里一个包。"] },
        { time: "Gặp nhau", vi: "Nói ăn Tết một mình thì chán lắm.", a: "一个人过年多没意思啊！", o: ["一个人过年多很没意思！", "过年一个人没多意思啊！"] },
        { time: "Giới thiệu", vi: "Nói bạn trai mình họ Dương.", a: "我男朋友姓杨。", o: ["我男朋友杨姓。", "姓杨我男朋友。"] },
        { time: "Cầu thang", vi: "Rủ bạn đi bộ lên.", a: "我们走上去吧。", o: ["我们上走去吧。", "我们走去上吧。"] },
        { time: "Bữa cơm", vi: "Nói mình cùng ăn Tết thì hay biết bao.", a: "我们一起过年多好啊！", o: ["我们一起过年多很好！", "我们多一起过年好啊！"] },
      ],
      all: "Sáu chiếc đèn cùng sáng. Năm mới vui vẻ!",
      some: "Được {n} chiếc đèn rồi. Đi lại một vòng cho cả phố sáng nhé.",
    },

    cando: [
      ["Nói ở đâu có ai đang làm gì.", "楼下站着一个人。"],
      ["Khen, chê thật mạnh.", "多没意思啊！"],
      ["Tả hướng đi.", "她经常跑上来找我玩。"],
      ["Giới thiệu họ tên.", "我姓杨，叫杨同乐。"],
      ["Tả ngoại hình.", "他高个子、大眼睛。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Dưới nhà có một người đang đứng.", a: "楼下站着一个人。", o: ["楼下一个人站着在。", "在楼下站一个人着。"] },
      { id: "q2", l: 1, mode: "listen", say: "那个人穿着黑色的裤子，手里还拿着一个黑色的包。", q: "Nghe. Người đó cầm gì?", a: "túi đen", o: ["quyển vở đen", "ô đen"] },
      { id: "q3", l: 1, mode: "order", q: "Bố cầm một cốc cà phê.", a: ["爸爸手里", "拿", "着", "一杯咖啡。"] },
      { id: "q4", l: 1, mode: "mc", q: "Trái nghĩa với 坐:", a: "站", o: ["拿", "住"] },
      { id: "q5", l: 1, mode: "tone", say: "包", q: "Nghe và chọn pinyin đúng.", a: "bāo", o: ["báo", "bǎo"] },
      { id: "q6", l: 1, mode: "tf", q: "楼下的人是王一飞的男朋友。", a: "Đúng" },
      { id: "q7", l: 1, mode: "mc", q: "教室里坐___不少学生。", a: "着", o: ["过", "得"] },

      { id: "q8", l: 2, mode: "mc", q: "Ăn Tết một mình chán biết bao!", a: "一个人过年多没意思啊！", o: ["一个人过年多很没意思啊！", "一个人过年没多意思啊！"] },
      { id: "q9", l: 2, mode: "listen", say: "我家就在前面那个楼，有时间来玩。", q: "Nghe. Nhà Lý Văn ở đâu?", a: "tòa nhà phía trước", o: ["tòa nhà này", "tòa nhà bên cạnh"] },
      { id: "q10", l: 2, mode: "order", q: "Mình cùng đi thì hay biết bao!", a: ["我们", "一起去", "多好", "啊！"] },
      { id: "q11", l: 2, mode: "mc", q: "Nhà hàng hỏi lịch sự có mấy người:", a: "请问几位？", o: ["请问几个包？", "请问几岁？"] },
      { id: "q12", l: 2, mode: "tone", say: "过年", q: "Nghe và chọn pinyin đúng.", a: "guònián", o: ["guōnián", "guòniàn"] },
      { id: "q13", l: 2, mode: "tf", q: "李文在学校学中文。", a: "Sai", why: "李文在学校学医。" },
      { id: "q14", l: 2, mode: "mc", q: "Trái nghĩa với 后面:", a: "前面", o: ["里面", "旁边"] },

      { id: "q15", l: 3, mode: "mc", q: "Mình ở trên tầng. Cô bé chạy lên chỗ mình:", a: "她跑上来了。", o: ["她跑上去了。", "她跑下来了。"] },
      { id: "q16", l: 3, mode: "listen", say: "我楼下还住着一家中国人，他们人很好。", q: "Nghe. Ai sống ở tầng dưới?", a: "một gia đình Trung Quốc", o: ["một học sinh", "chị của cô ấy"] },
      { id: "q17", l: 3, mode: "order", q: "Các bạn đi ra khỏi lớp rồi.", a: ["同学们", "走出", "教室", "去了。"] },
      { id: "q18", l: 3, mode: "mc", q: "Nhà của họ rất đẹp.", a: "他们的房子很漂亮。", o: ["他们的孩子很漂亮。", "他们的包很漂亮。"] },
      { id: "q19", l: 3, mode: "tone", say: "房子", q: "Nghe và chọn pinyin đúng.", a: "fángzi", o: ["fāngzi", "fàngzi"] },
      { id: "q20", l: 3, mode: "tf", q: "楼下的女孩儿经常找王一飞玩。", a: "Đúng" },
      { id: "q21", l: 3, mode: "mc", q: "老师叫他的名字，他站___了。", a: "起来", o: ["上去", "下来"] },

      { id: "q22", l: 4, mode: "mc", q: "Bạn trai mình họ Dương.", a: "我男朋友姓杨。", o: ["我男朋友杨姓。", "我男朋友叫姓杨。"] },
      { id: "q23", l: 4, mode: "listen", say: "他高个子、大眼睛，唱歌唱得很好，跳舞跳得也不错。", q: "Nghe. Anh ấy trông thế nào?", a: "cao, mắt to", o: ["thấp, mắt to", "cao, tóc dài"] },
      { id: "q24", l: 4, mode: "order", q: "Chị giới thiệu chúng mình quen nhau.", a: ["是姐姐", "介绍", "我们", "认识的。"] },
      { id: "q25", l: 4, mode: "mc", q: "Nhìn bằng gì?", a: "眼睛", o: ["头", "手"] },
      { id: "q26", l: 4, mode: "tone", say: "跳舞", q: "Nghe và chọn pinyin đúng.", a: "tiàowǔ", o: ["tiāowǔ", "tiàowū"] },
      { id: "q27", l: 4, mode: "tf", q: "杨同乐唱歌唱得不好。", a: "Sai", why: "他唱歌唱得很好。" },
      { id: "q28", l: 4, mode: "mc", q: "Mình cùng nhảy đi!", a: "我们一起跳舞吧！", o: ["我们一起过年吧！", "我们跳一起舞吧！"] },
    ],

    /* lantern label, sentence, meaning */
    lamps: [["楼下", "楼下站着一个人。", "Dưới nhà có một người đang đứng."], ["手里", "他手里拿着一个包。", "Tay anh ấy cầm một chiếc túi."], ["楼上", "楼上住着一家中国人。", "Trên tầng có một gia đình người Trung Quốc ở."], ["椅子上", "椅子上坐着一个女孩儿。", "Trên ghế có một bé gái đang ngồi."], ["门口", "门口站着两个朋友。", "Ở cửa có hai người bạn đang đứng."]],
    /* [girl goes up?, I am upstairs?] */
    stairs: { "11": ["她跑上来了。", "Em ấy chạy lên (chỗ mình)."], "10": ["她跑上去了。", "Em ấy chạy lên (xa mình)."], "00": ["她跑下来了。", "Em ấy chạy xuống (chỗ mình)."], "01": ["她跑下去了。", "Em ấy chạy xuống (xa mình)."] },
  };
  const U = window.PCA_UNIT;
  U.alone = ["一个人过年多没意思啊！", "Ăn Tết một mình thì chán lắm! Thắp đèn lên nào."];
  U.party = ["大家一起过年，多高兴啊！", "Cả phố cùng đón Tết, vui biết bao!"];
  U.extraSay = [...U.lamps.map((l) => l[1]), ...Object.values(U.stairs).map((s) => s[0]), U.alone[0], U.party[0], "楼下有人！", "多没意思啊！", "跑上来！", "他姓什么？", "一起过年！", "谁在那儿？"];
  const man = (c, h, s = "") => `<path d="M-13-58L-15 0M13-58L15 0" stroke="${c[2]}" stroke-width="17"/><path d="M-26-128q26-16 52 0l5 74h-62z" fill="${c[0]}"/>${s}<circle cy="-152" r="25" fill="#ffdcc0"/>${h}<circle cx="-8" cy="-150" r="3"/><circle cx="9" cy="-150" r="3"/><path d="M-7-141q8 7 15 0" stroke="#4a0705" stroke-width="3" fill="none"/>`;
  const short = '<path d="M-27-152q-4-32 27-32t27 32q-12-14-27-16-15 2-27 16z" fill="#4a0705"/>', bob = '<path d="M-27-128q-10-58 27-58t27 58h-10v-28q-20-2-28-12-4 10-12 12v28z" fill="#4a0705"/>', buns = '<circle cx="-22" cy="-180" r="11" fill="#4a0705"/><circle cx="22" cy="-180" r="11" fill="#4a0705"/><path d="M-26-150q-4-32 26-32t26 32q-12-12-26-14-14 2-26 14z" fill="#4a0705"/>';
  U.lantern = '<svg class="ln" viewBox="0 0 120 170" aria-hidden="true"><path class="ln-c" d="M60 0V26M60 124v14" /><path class="ln-g" d="M36 24h48v12H36zM36 114h48v12H36z"/><path class="ln-b" d="M34 36h52q30 14 30 39t-30 39H34Q4 100 4 75t30-39z"/><path class="ln-r" d="M60 36v78M42 37q-18 38 0 76M78 37q18 38 0 76"/><path class="ln-t" d="M50 138h20l4 30H46z"/></svg>';
  U.street = (on) => { const v = (i) => (on[i] ? "" : ' class="is-off"'), all = on.every(Boolean); const burst = (x, y, r, c) => `<g transform="translate(${x} ${y})" stroke="${c}" stroke-width="6" stroke-linecap="round" class="fw">${[...Array(12)].map((_, i) => `<path d="M0 ${-r * .4}V${-r}" transform="rotate(${i * 30})"/>`).join("")}</g>`;
    return `<svg class="st" viewBox="0 0 900 460" aria-hidden="true">${all ? burst(120, 90, 74, "#ffd060") + burst(800, 84, 66, "#fff0e6") + burst(256, 56, 42, "#ffd060") : ""}
      <path d="M0 420h900v40H0z" fill="#8f110c"/>
      <path d="M300 118h330v302H300z" fill="#fff0e6"/><path d="M262 122q50-8 66-56h274q16 48 66 56l-14 14H276z" fill="#ffd060"/><path d="M328 66h274v-12H328zM290 236h350v12H290z" fill="#b01812"/><path d="M318 118v302M612 118v302" stroke="#b01812" stroke-width="14"/>
      <path d="M346 146h238v78H346z" fill="${on[2] ? "#ffd060" : "#8f110c"}"/><g${v(2)}><g transform="translate(396 262) scale(.52)">${man(["#b01812", 0, "#4a0705"], short)}</g><g transform="translate(464 262) scale(.52)">${man(["#2e8b7a", 0, "#4a0705"], bob)}</g><g transform="translate(530 248) scale(.4)">${man(["#5b7fd1", 0, "#4a0705"], buns)}</g></g><path d="M346 224h238v14H346z" fill="#fff0e6"/><path d="M346 146h238v78H346zM425 146v78M505 146v78" fill="none" stroke="#b01812" stroke-width="7"/>
      <path d="M396 278h138v142H396z" fill="#b01812"/><path d="M465 278v142" stroke="#fff0e6" stroke-width="5"/><path d="M372 270h18v132h-18zM540 270h18v132h-18z" fill="#c4201a"/><path d="M381 282l6 8-6 8-6-8zM381 312l6 8-6 8-6-8zM381 342l6 8-6 8-6-8zM549 282l6 8-6 8-6-8zM549 312l6 8-6 8-6-8zM549 342l6 8-6 8-6-8z" fill="#ffd060"/><path d="M465 314l26 26-26 26-26-26z" fill="#ffd060"/>
      <g${v(4)}><g transform="translate(422 424) scale(.8)">${man(["#ffd060", 0, "#2d4a73"], short)}</g><g transform="translate(506 424) scale(.8)">${man(["#5b7fd1", 0, "#4a0705"], bob, '<path d="M-24-118l-44 20M24-118l28-46" stroke="#5b7fd1" stroke-width="12" stroke-linecap="round"/>')}</g></g>
      <g transform="translate(180 430)"><g${v(0)}>${man(["#2f2f3d", 0, "#17171f"], short, '<path d="M-24-118l-14 52M24-118l16 54" stroke="#2f2f3d" stroke-width="13" stroke-linecap="round"/>')}</g><g${v(1)}><path d="M22-56h42v36H22z" fill="#ffd060"/><path d="M32-56q0-14 11-14t11 14" fill="none" stroke="#ffd060" stroke-width="5"/></g></g>
      <path d="M716 430v-54h96v54M716 376V300h12v76" fill="none" stroke="#ffd060" stroke-width="11" stroke-linejoin="round"/><g${v(3)}><g transform="translate(764 376)"><path d="M-10-6h38v52M-24-6h38v52" stroke="#fff" stroke-width="14" fill="none" stroke-linejoin="round"/><g transform="translate(0 56) scale(.95)"><path d="M-26-128q26-16 52 0l5 66h-62z" fill="#e85d86"/><circle cy="-152" r="25" fill="#ffdcc0"/>${buns}<circle cx="-8" cy="-150" r="3"/><circle cx="9" cy="-150" r="3"/><path d="M-7-141q8 7 15 0" stroke="#4a0705" stroke-width="3" fill="none"/></g></g></g></svg>`; };
  U.steps = (up, top) => `<svg class="sp" viewBox="0 0 640 380" aria-hidden="true"><path d="M0 0h640v380H0z" fill="#fff0e6"/><path d="M0 340h640v40H0zM430 130h210v24H430z" fill="#b01812"/><path d="M190 340v-35h48v-35h48v-35h48v-35h48v-35h48v-35h20v210z" fill="#ffd060"/><g transform="translate(${top ? "560 130" : "80 340"}) scale(.72)">${man(["#2e8b7a", 0, "#4a0705"], bob)}</g><g transform="translate(${top === up ? (up ? "356 200" : "270 270") : up ? "330 235" : "300 270"}) scale(.62)"><path d="M-10-58l-26 50M10-58l${up ? "30 30 -4 26" : "24 52"}" stroke="#4a0705" stroke-width="15" fill="none" stroke-linecap="round"/><g transform="scale(${up ? 1 : -1} 1)"><path d="M-26-128q26-16 52 0l5 74h-62z" fill="#e85d86"/><path d="M-22-116l-34 34M22-116l38-6" stroke="#e85d86" stroke-width="12" stroke-linecap="round"/></g><circle cy="-152" r="25" fill="#ffdcc0"/>${buns}<circle cx="-6" cy="-150" r="3"/><circle cx="10" cy="-150" r="3"/><path d="M-5-141q8 8 15 0" stroke="#4a0705" stroke-width="3" fill="none"/></g><path d="${up ? "M250 190L370 100M370 100l-34 4M370 100l-12 32" : "M370 90L250 180M250 180l34-4M250 180l12-32"}" stroke="#b01812" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
})();
