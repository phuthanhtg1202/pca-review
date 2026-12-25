/* YCT 4 (YCT标准教程 4), Lesson 11: 它长得很快。 All content of the review page and the presentation. Source: book pages 53–57,
   the translations, test script and answers at the back of the book. For children of about 8 to 11. The unit's own games: play.js.
   Written here, not in the book: the lines of the colour-and-guess cards (part 3), the class game's sample words and the practice questions. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  const COL = { 白: ["白", "trắng"], 黑: ["黑", "đen"], 红: ["红", "đỏ"] }, CLO = { 裙子: ["条", "chiếc váy"], 裤子: ["条", "chiếc quần"], 衣服: ["件", "chiếc áo"] };
  const MOON = { 红色: ["天空", "天边的红霞", "đỏ", "bầu trời", "ráng đỏ chân trời"], 白色: ["天空", "天上的白云", "trắng", "bầu trời", "mây trắng trên trời"], 蓝色: ["天空", "蓝天", "xanh lam", "bầu trời", "trời xanh"], 绿色: ["大地", "绿地", "xanh lá", "mặt đất", "thảm cỏ xanh"] };
  window.PCA_UNIT = {
    meta: {
      id: "yct4-lesson11-panda", course: "YCT 4", lesson: "Bài 11", kit: "yct", digits: true,
      title: "它长得很快。", titlePy: "Tā zhǎng de hěn kuài", titleVi: "Nó lớn rất nhanh.", hero: "它长得很快。", heroPy: "tā zhǎng de hěn kuài",
      line: "Gấu trúc Bàn Bàn mới một tuổi mà đã cao hơn cả chúng mình. Kéo thước đo xem nó lớn nhanh thế nào!",
      about: "Chọn quần áo với 一件衣服, 一条裙子, 一条裤子, hỏi 为什么 và trả lời 因为, nói ai đó lớn thế nào với 长得很快, 长得比我们高. Trang làm theo vườn tre của gấu trúc: thước đo chiều cao, tủ quần áo trắng đen, bài vè em gái lớn rồi và chiếc váy của Mặt Trăng.",
      theme: "#2f7d4f", navLabel: "Đốt tre", startLabel: "Vào vườn tre", home: "../../index.html",
    },
    design: { concept: "a bamboo grove with a growth chart on a post", navigation: "bamboo joints, one per part", signature: "pull the growth chart and Pangpang grows from a pink baby to a panda taller than us", fonts: ["Grandstander", "LXGW WenKai GB", "Andika"], palette: ["#2f7d4f", "#173d2a", "#eef6ea", "#f29bb5", "#ffc93c"] },
    hero: { image: img("hero"), focus: "50% 40%" },
    /* the growth chart (play.js): what is said, its Vietnamese, the picture, Pangpang's height and ours on the chart (out of 100) */
    grow: [["那时候它很小。", "Lúc đó nó rất nhỏ.", "grow-1", 8, 60], ["但是它长得很快。", "Nhưng nó lớn rất nhanh.", "grow-2", 40, 60], ["现在它一岁了。", "Bây giờ nó một tuổi rồi.", "grow-3", 72, 60], ["它长得比我们高，比我们胖。", "Nó cao hơn, béo hơn chúng mình.", "grow-3", 92, 60]],
    lexicon: {
      /* earlier lessons */ "裙": "qún", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "好": "hǎo", "们": "men", "不": "bù", "妈": "mā", "马": "mǎ", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "同": "tóng", "再": "zài", "见": "jiàn", "不是": "bú shì", "天": "tiān", "一": "yī", "人": "rén", "个": "gè", "两": "liǎng", "三": "sān", "今": "jīn", "去": "qù", "怎么": "zěn me", "明": "míng", "看": "kàn", "在": "zài", "边": "biān", "售货员": "shòu huò yuán", "衣": "yī", "爸爸": "bà ba", "星期": "xīng qī", "里": "li", "后": "hòu", "上": "shàng", "医生": "yī shēng", "读": "dú", "弟弟": "dì di", "睡": "shuì", "对": "duì", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "觉": "jiào", "来": "lái", "可": "kě", "以": "yǐ", "月": "yuè", "服务员": "fú wù yuán", "给": "gěi", "她们": "tā men", "晚": "wǎn", "同学们": "tóng xué men", "爱": "ài", "时": "shí", "黄": "Huáng", "事": "shì", "家里": "jiā li", "猫": "māo", "小狗": "xiǎo gǒu", "就": "jiù", "教": "jiào", "但": "dàn", "起": "qǐ", "样": "yàng", "地": "de", "送": "sòng", "色": "sè", "服": "fú", "鱼": "yú", "运动": "yùn dòng", "头": "tóu", "动": "dòng", "最": "zuì", "出": "chū", "红": "hóng", "绿": "lǜ", "乐": "lè", "漂": "piào", "孩": "hái", "的时候": "de shí hou", "颜": "yán", "发": "fā", "也很快": "yě hěn kuài", "个子高": "gè zi gāo", "子": "zi", "白衣服": "bái yī fu", "先": "xiān", "什": "shén", "么": "me", "成": "chéng", "认": "rèn", "识": "shi", "练": "liàn", "故事": "gù shi", "讲": "jiǎng", "准": "zhǔn", "星": "xīng", "现": "xiàn", "喜": "xǐ", "欢": "huān", "期": "qī", "为": "wèi", "亮": "liàng", "变": "biàn", "爬": "pá", "黄色的": "huáng sè de", "蓝": "lán", "竹": "zhú", "熊": "xióng", "眼": "yǎn", "睛": "jīng", "竹子": "zhú zi", "得很快": "de hěn kuài", "那时": "nà shí", "新买的": "xīn mǎi de", "红色的": "hóng sè de", "白色的": "bái sè de", "程": "chéng", "空": "kōng", "标准": "biāo zhǔn", "不好": "bù hǎo", "猜": "cāi", "妹": "mèi", "男孩": "nán hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "怎": "zěn", "骆驼": "luò tuo", "大了": "dà le", "很小": "hěn xiǎo", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "我看看": "wǒ kàn kan", "大熊": "dà xióng", "绿色的": "lǜ sè de", "什么颜色": "shén me yán sè", "买什么": "mǎi shén me",
      "它": "tā", "长": "zhǎng", "得": "de", "长得": "zhǎng de", "很": "hěn", "快": "kuài", "很快": "hěn kuài", "长大": "zhǎng dà", "长大了": "zhǎng dà le", "长长的": "cháng cháng de", "长长": "cháng cháng", "高高的": "gāo gāo de", "高高": "gāo gāo",
      "今天": "jīn tiān", "你": "nǐ", "穿": "chuān", "哪": "nǎ", "件": "jiàn", "哪件": "nǎ jiàn", "一件": "yí jiàn", "这件": "zhè jiàn", "那件": "nà jiàn", "衣服": "yī fu", "我": "wǒ", "要": "yào", "那": "nà", "条": "tiáo", "那条": "nà tiáo", "这条": "zhè tiáo", "一条": "yì tiáo",
      "白": "bái", "黑": "hēi", "裙子": "qún zi", "裤子": "kù zi", "白裙子": "bái qún zi", "黑裤子": "hēi kù zi", "白色": "bái sè", "黑色": "hēi sè", "和": "hé", "为什么": "wèi shén me", "因为": "yīn wèi", "是": "shì", "大": "dà", "熊猫": "xióng māo", "大熊猫": "dà xióng māo",
      "你们": "nǐ men", "还": "hái", "认识": "rèn shi", "吗": "ma", "就是": "jiù shì", "去年": "qù nián", "出生": "chū shēng", "的": "de", "胖胖": "Pàng pang", "那时候": "nà shí hou", "时候": "shí hou", "小": "xiǎo", "但是": "dàn shì", "现在": "xiàn zài", "一岁": "yí suì", "岁": "suì", "了": "le",
      "比": "bǐ", "我们": "wǒ men", "高": "gāo", "胖": "pàng", "还是": "hái shi", "可爱": "kě ài", "真可爱": "zhēn kě ài", "真": "zhēn", "哪年": "nǎ nián", "年": "nián",
      "妹妹": "mèi mei", "我的": "wǒ de", "她": "tā", "漂亮": "piào liang", "个子": "gè zi", "头发": "tóu fa", "也": "yě", "她的": "tā de",
      "月亮": "yuè liang", "有": "yǒu", "红色": "hóng sè", "蓝色": "lán sè", "绿色": "lǜ sè", "黄色": "huáng sè", "把": "bǎ", "送给": "sòng gěi", "天空": "tiān kōng", "吧": "ba", "变成": "biàn chéng", "天边": "tiān biān", "红霞": "hóng xiá", "天上": "tiān shàng", "白云": "bái yún", "蓝天": "lán tiān", "大地": "dà dì", "绿地": "lǜ dì", "什么": "shén me", "太阳": "tài yang",
      "女": "nǚ", "男": "nán", "这": "zhè", "怎么样": "zěn me yàng", "好看": "hǎo kàn", "妈妈": "mā ma", "什么时候": "shén me shí hou", "买": "mǎi", "那年": "nà nián", "太": "tài", "他": "tā", "他的": "tā de", "是的": "shì de", "太快了": "tài kuài le", "你好": "nǐ hǎo", "运动服": "yùn dòng fú", "对不起": "duì bu qǐ", "最后": "zuì hòu",
      "哥哥": "gē ge", "晚上": "wǎn shang", "出来": "chū lai", "睡觉": "shuì jiào", "白天": "bái tiān", "星期天": "xīng qī tiān", "好不好": "hǎo bu hǎo", "让": "ràng", "看看": "kàn kan", "觉得": "jué de", "你说的": "nǐ shuō de", "说": "shuō", "新": "xīn", "只": "zhī", "这只": "zhè zhī", "小猫": "xiǎo māo", "眼睛": "yǎn jing", "家里人": "jiā lǐ rén", "都": "dōu", "喜欢": "xǐ huan", "快乐": "kuài lè", "舒服": "shū fu",
      "斑马": "bān mǎ", "粉色": "fěn sè", "棕色": "zōng sè", "黑白": "hēi bái", "颜色": "yán sè", "说一说": "shuō yi shuō", "猜一猜": "cāi yi cāi", "涂一涂": "tú yi tú", "比赛": "bǐ sài", "黑白比赛": "hēi bái bǐ sài", "女孩": "nǚ hái", "穿一穿": "chuān yi chuān", "送一送": "sòng yi sòng", "先生": "xiān sheng", "学生": "xué sheng", "喜爱": "xǐ ài", "可以": "kě yǐ", "明天": "míng tiān", "短": "duǎn", "今年": "jīn nián", "明年": "míng nián", "两岁": "liǎng suì", "三岁": "sān suì", "读一读": "dú yi dú", "讲故事": "jiǎng gù shi", "练一练": "liàn yi liàn",
    },
    cast: { ...{
      mama: { zh: "妈妈", vi: "Mẹ", image: "../_cast/assets/img/face-yct-mama.webp", voice: "zh-CN-XiaoxiaoNeural" },
      teacher: { zh: "老师", vi: "Cô giáo", image: "../_cast/assets/img/face-yct-teacher.webp", voice: "zh-CN-XiaoxiaoNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
    }, nvhai: { zh: "女孩", vi: "Bé gái", voice: "zh-CN-XiaoyiNeural" }, yueliang: { zh: "月亮", vi: "Mặt Trăng", voice: "zh-CN-XiaoyiNeural" }, taiyang: { zh: "太阳", vi: "Mặt Trời", voice: "zh-CN-YunxiaNeural" } },
    lessons: [
      {
        id: "1", time: "读一读 1", zh: "今天你穿哪件衣服", tone: "jīn tiān nǐ chuān nǎ jiàn yī fu", title: "Hôm nay mặc gì?", say: "今天你穿哪件衣服？", place: "Sáng nay cả lớp đi thăm gấu trúc. Mẹ hỏi con mặc gì, và câu trả lời làm mẹ bật cười.", image: img("scene-1"), book: "Sách trang 53 và 54",
        dialogue: [["mama", "今天你穿哪件衣服？", "Hôm nay con mặc chiếc áo nào?"], ["nvhai", "我要穿那条白裙子和那条黑裤子。", "Con sẽ mặc chiếc váy trắng kia và chiếc quần đen kia."], ["mama", "为什么？", "Sao thế?"], ["nvhai", "因为今天我是大熊猫。", "Vì hôm nay con là gấu trúc lớn."]],
        words: [
          w("裙子", "qúnzi", "danh từ", "váy", "dress, skirt", "quần tử", "w-qunzi", [["白裙子", "váy trắng"]]),
          w("裤子", "kùzi", "danh từ", "quần dài", "trousers", "khố tử", "w-kuzi", [["黑裤子", "quần đen"]]),
          w("白", "bái", "tính từ", "trắng", "white", "bạch", "w-bai", [["白色", "màu trắng"]]),
          w("黑", "hēi", "tính từ", "đen", "black", "hắc", "w-hei", [["黑色", "màu đen"]]),
          w("件", "jiàn", "lượng từ", "chiếc (áo, việc)", "a measure word", "kiện", "w-jian", [["一件", "một chiếc"], ["哪件", "chiếc nào"]]),
        ],
        grammar: [
          { title: "件 và 条: chiếc áo, chiếc váy", formula: ["那", "条", "白裙子"], image: img("w-jian"), vi: "Giữa 这, 那, 哪, số đếm và đồ vật phải có lượng từ. Áo dùng 件, váy và quần dùng 条.",
            arrows: [{ from: "我要穿那白裙子。", to: "我要穿那条白裙子。", why: "Giữa 那 và 白裙子 phải có 条.", fix: true }, { from: "一条衣服", to: "一件衣服", why: "Áo dùng 件, không dùng 条.", fix: true }, { from: "哪件衣服？", to: "今天你穿哪件衣服？", why: "Hỏi chọn chiếc nào thì dùng 哪件." }],
            ex: [["我要穿那件衣服。", "Con sẽ mặc chiếc áo kia."]], build: [["我要穿", "con sẽ mặc"], ["那条", "chiếc"], ["白裙子。", "váy trắng"]], buildVi: "Con sẽ mặc chiếc váy trắng kia." },
          { title: "为什么? 因为… Hỏi và nói lý do", formula: ["为什么", "？", "因为", "……"], image: img("scene-1"), vi: "Hỏi lý do thì dùng 为什么. Trả lời thì mở đầu bằng 因为, giống “vì” của tiếng Việt.",
            arrows: [{ from: "为什么？", to: "因为今天我是大熊猫。", why: "Câu hỏi 为什么 thì trả lời bằng 因为." }, { from: "我因为是大熊猫。", to: "因为我是大熊猫。", why: "因为 đứng đầu câu trả lời.", fix: true }],
            ex: [["你为什么要穿白裙子？", "Sao con lại muốn mặc váy trắng?"]], build: [["因为", "vì"], ["今天", "hôm nay"], ["我是", "con là"], ["大熊猫。", "gấu trúc lớn"]], buildVi: "Vì hôm nay con là gấu trúc lớn." },
        ],
        maker: { zh: "穿一穿", vi: "Tủ quần áo trắng đen", note: "Chọn màu và đồ mặc, rồi đọc to: con sẽ mặc chiếc nào? Nhìn xem dùng 件 hay 条.",
          rows: [{ vi: "Màu gì?", opts: Object.entries(COL).map(([k, [z, v]]) => [k, z, v]) }, { vi: "Mặc gì?", opts: Object.entries(CLO).map(([k, [, v]]) => [k, k, v, img({ 裙子: "w-qunzi", 裤子: "w-kuzi", 衣服: "w-yifu" }[k])]) }],
          out: ([c, k]) => [`我要穿那${CLO[k][0]}${c}${k}。`, `Con sẽ mặc ${CLO[k][1]} ${COL[c][1]} kia.`] },
        strokes: ["黑", "条"],
      },
      {
        id: "2", time: "读一读 2", zh: "它长得很快", tone: "tā zhǎng de hěn kuài", title: "Gấu trúc Bàn Bàn", say: "它长得很快。", place: "Cô giáo dẫn cả lớp đến chuồng gấu trúc. Các bạn còn nhận ra Bàn Bàn không?", image: img("scene-2"), book: "Sách trang 54", letter: "Nghe cô giáo kể về Bàn Bàn. Chạm vào từng câu để nghe.",
        dialogue: [["teacher", "你们还认识它吗？", "Các em còn nhận ra nó không?"], ["teacher", "它就是去年出生的熊猫胖胖。", "Nó chính là gấu trúc Bàn Bàn sinh năm ngoái."], ["teacher", "那时候它很小，但是它长得很快。", "Lúc đó nó rất nhỏ, nhưng nó lớn rất nhanh."], ["teacher", "现在它一岁了，长得比我们高，比我们胖。", "Bây giờ nó một tuổi rồi, lớn cao hơn chúng mình, béo hơn chúng mình."], ["teacher", "它还是很可爱。", "Nó vẫn rất đáng yêu."]],
        words: [
          w("长", "zhǎng", "động từ", "lớn lên", "to grow", "trưởng", "w-zhang", [["长得很快", "lớn rất nhanh"], ["长大", "lớn lên"]], "长 còn đọc là cháng: dài, như 头发长长的."),
          w("出生", "chūshēng", "động từ", "ra đời, được sinh ra", "to be born", "xuất sinh", "w-chusheng", [["你是哪年出生的？", "Bạn sinh năm nào?"]]),
          w("可爱", "kě'ài", "tính từ", "đáng yêu", "cute, lovely", "khả ái", "w-keai", [["真可爱", "thật đáng yêu"]]),
        ],
        grammar: [
          { title: "长得很快: lớn thế nào", formula: ["它", "长得", "很", "快"], image: img("w-zhang"), vi: "Muốn nói lớn lên thế nào thì thêm 得 sau 长, rồi nói 很快, 很漂亮, 很可爱.",
            arrows: [{ from: "它长很快。", to: "它长得很快。", why: "Sau 长 phải có 得.", fix: true }, { from: "她长得很快。", to: "她长得很漂亮。", why: "Đổi từ sau 很: lớn lên rất xinh." }],
            ex: [["妹妹长得很可爱。", "Em gái lớn lên rất đáng yêu."]], build: [["它", "nó"], ["长得", "lớn"], ["很", "rất"], ["快。", "nhanh"]], buildVi: "Nó lớn rất nhanh." },
          { title: "长得比我们高: so với chúng mình", formula: ["它", "长得", "比我们", "高"], image: img("grow-3"), vi: "Muốn so sánh thì nói 比 và người được so, rồi tính từ. Câu có 比 thì bỏ 很.",
            arrows: [{ from: "它长得比我们很高。", to: "它长得比我们高。", why: "Câu có 比 thì không dùng 很.", fix: true }, { from: "它长得很高。", to: "它长得比我们高。", why: "Thêm 比我们 để so với chúng mình." }],
            ex: [["它长得比我们胖。", "Nó lớn lên béo hơn chúng mình."]], build: [["现在", "bây giờ"], ["它", "nó"], ["长得", "lớn"], ["比我们高。", "cao hơn chúng mình"]], buildVi: "Bây giờ nó cao hơn chúng mình." },
        ],
        strokes: ["长", "快"],
      },
      {
        id: "3", time: "说一说", zh: "妹妹长大了", tone: "mèi mei zhǎng dà le", title: "Em gái lớn rồi", say: "我的妹妹长大了。", place: "Chị lấy ảnh em gái hồi bé ra so: em lớn nhanh quá!", image: img("scene-3"), book: "Sách trang 53 và 55", words: [], grammar: [], strokes: ["爱", "发"],
        song: { zh: "妹妹长大了", vi: "Vè em gái lớn rồi", image: img("song-sister"), act: "Câu 3 đưa tay lên đầu khoe cao, câu 4 vuốt tóc dài.", note: "Đọc theo nhịp, câu nào cũng có 长. Để ý: 长大, 长得 đọc zhǎng; 长长的 đọc cháng.",
          lines: [["我的妹妹长大了。", "Em gái tớ lớn rồi.", "dang hai tay"], ["她长得很漂亮，很可爱。", "Em lớn lên rất xinh, rất đáng yêu.", "xoè váy"], ["她的个子高高的，头发长长的。", "Em cao cao, tóc dài dài.", "tay lên đầu"], ["她的个子长得很快，头发长得也很快。", "Em cao rất nhanh, tóc cũng dài rất nhanh.", "vuốt tóc"]] },
        game: { zh: "黑白比赛", vi: "Thi kể đồ trắng, đồ đen", image: img("game-blackwhite"), how: ["Chia lớp thành hai đội.", "Hai đội lần lượt nói tên một thứ màu trắng hoặc màu đen bằng tiếng Trung.", "Đội nào nói được nhiều hơn thì thắng."], say: [["白裙子", "váy trắng"], ["黑裤子", "quần đen"], ["白云", "mây trắng"], ["熊猫是黑白的。", "Gấu trúc màu đen trắng."]] },
        cards: { zh: "涂一涂，猜一猜", vi: "Tô màu rồi đoán", note: "Tô màu gấu trúc và ngựa vằn trong sách, rồi đoán: lúc mới sinh chúng màu gì?",
          items: [{ image: img("card-panda"), q: "Gấu trúc con mới sinh: bé xíu, da hồng, chưa có lông đen.", lines: [["a", "熊猫出生的时候是黑白的吗？", "Gấu trúc lúc mới sinh màu đen trắng à?"], ["b", "不是，它是粉色的，很小。", "Không phải, nó màu hồng, rất nhỏ."]] }, { image: img("card-zebra"), q: "Ngựa vằn con mới sinh: sọc nâu và trắng.", lines: [["a", "斑马出生的时候是什么颜色的？", "Ngựa vằn lúc mới sinh màu gì?"], ["b", "它是棕色和白色的。", "Nó màu nâu và trắng."]] }] },
      },
      {
        id: "4", time: "讲故事", zh: "月亮的裙子", tone: "yuè liang de qún zi", title: "Chiếc váy của Mặt Trăng", say: "我有红色的裙子。", place: "Mặt Trăng có rất nhiều váy, nhưng không biết mặc chiếc nào. Mặt Trời giúp bạn ấy.", image: img("scene-4"), book: "Sách trang 56", words: [], grammar: [], strokes: ["送", "变"],
        story: { zh: "月亮的裙子", vi: "Chiếc váy của Mặt Trăng", note: "Đọc truyện, rồi đóng vai Mặt Trăng và Mặt Trời.", ask: "Bạn thích truyện nào về Mặt Trời hay Mặt Trăng? Kể cho cả lớp nghe.",
          pics: [{ image: img("story-1"), vi: "Váy đỏ", lines: [["yueliang", "我有红色的裙子。", "Tớ có váy màu đỏ."], ["taiyang", "把它送给天空吧，变成天边的红霞。", "Tặng nó cho bầu trời đi, thành ráng đỏ ở chân trời."]] },
            { image: img("story-2"), vi: "Váy trắng", lines: [["yueliang", "我有白色的裙子。", "Tớ có váy màu trắng."], ["taiyang", "把它送给天空吧，变成天上的白云。", "Tặng nó cho bầu trời đi, thành mây trắng trên trời."]] },
            { image: img("story-3"), vi: "Váy xanh lam", lines: [["yueliang", "我有蓝色的裙子。", "Tớ có váy màu xanh lam."], ["taiyang", "把它送给天空吧，变成蓝天。", "Tặng nó cho bầu trời đi, thành trời xanh."]] },
            { image: img("story-4"), vi: "Váy xanh lá", lines: [["yueliang", "我有绿色的裙子。", "Tớ có váy màu xanh lá."], ["taiyang", "把它送给大地吧，变成绿地。", "Tặng nó cho mặt đất đi, thành thảm cỏ xanh."]] },
            { image: img("story-5"), vi: "Váy vàng", lines: [["yueliang", "我穿什么裙子？", "Tớ mặc váy gì đây?"], ["taiyang", "我有黄色的裙子，把它送给你！", "Tớ có váy màu vàng, tặng cho cậu!"]] }] },
        maker: { zh: "送一送", vi: "Váy của Mặt Trăng thành gì?", note: "Chọn một chiếc váy, nghe Mặt Trời nói nó sẽ biến thành gì.",
          rows: [{ vi: "Váy màu gì?", opts: Object.entries(MOON).map(([k, m]) => [k, k, m[2], img({ 红色: "story-1", 白色: "story-2", 蓝色: "story-3", 绿色: "story-4" }[k])]) }],
          out: ([k]) => [`把它送给${MOON[k][0]}吧，变成${MOON[k][1]}。`, `Tặng nó cho ${MOON[k][3]} đi, thành ${MOON[k][4]}.`] },
      },
      {
        id: "5", time: "练一练", zh: "这条裙子怎么样", tone: "zhè tiáo qún zi zěn me yàng", title: "Làm bài trong sách", say: "这条红色的裙子怎么样？", place: "Bàn Bàn đã ăn no tre. Mình làm bài kiểm tra trong sách nhé.", image: img("scene-5"), book: "Sách trang 57", words: [], grammar: [], strokes: [],
        test: { note: "Câu 1 đến 4: nghe rồi chọn hình. Câu 5 đến 8: đọc rồi chọn từ điền vào chỗ trống.", bank: [["A", img("test-a"), null, "áo khoác trắng"], ["B", img("test-b"), null, "áo len sọc đỏ trắng"], ["C", img("test-c"), null, "quần bò nhỏ"], ["D", img("test-d"), null, "váy đỏ"]],
          items: [
            { kind: "pick", listen: true, lines: [["a", "这条红色的裙子怎么样？"], ["b", "很漂亮，比黑色的好看。"]], a: "D", vi: "Chiếc váy đỏ này thế nào? Rất đẹp, đẹp hơn chiếc màu đen.", why: "Váy đỏ." },
            { kind: "pick", listen: true, lines: [["b", "妈妈，这条裤子是什么时候买的？"], ["mama", "是你出生那年买的。"]], a: "C", vi: "Mẹ ơi, chiếc quần này mua khi nào? Mua năm con ra đời.", why: "Chiếc quần bé xíu." },
            { kind: "pick", listen: true, lines: [["b", "这件衣服太小了，是他的吗？"], ["a", "是的，他长得太快了！"]], a: "B", vi: "Chiếc áo này nhỏ quá, của bạn ấy à? Đúng rồi, bạn ấy lớn nhanh quá!", why: "Áo len sọc." },
            { kind: "pick", listen: true, lines: [["b", "你好，这件运动服有黑色的吗？"], ["a", "对不起，这是最后一件了。"]], a: "A", vi: "Chào cô, bộ đồ thể thao này có màu đen không? Xin lỗi, đây là chiếc cuối cùng rồi.", why: "Chỉ còn chiếc áo khoác trắng." },
            { kind: "abc", read: true, lines: [["a", "哥哥，为什么月亮晚上出来？"], ["b", "因为它（　）要睡觉。"]], opts: ["晚上", "白天", "星期天"], a: "B", vi: "Anh ơi, sao Mặt Trăng ra vào buổi tối? Vì ban ngày nó phải ngủ.", why: "因为它白天要睡觉。" },
            { kind: "abc", read: true, lines: [["nvhai", "我今天穿这件（　），好不好？"], ["mama", "让我看看。"]], opts: ["黑裤子", "衣服", "白裙子"], a: "B", vi: "Hôm nay con mặc chiếc áo này được không? Để mẹ xem nào.", why: "这件 đi với 衣服. Quần và váy dùng 条." },
            { kind: "abc", read: true, lines: [["b", "你觉得白色的裤子怎么样？"], ["a", "你说的是那（　）新买的吗？"]], opts: ["件", "条", "只"], a: "B", vi: "Bạn thấy chiếc quần trắng thế nào? Bạn nói chiếc mới mua kia à?", why: "Quần dùng 条: 那条." },
            { kind: "abc", read: true, lines: [["b", "这只小猫的眼睛是黑的，很（　）。"], ["a", "是，我们家里人都很喜欢它。"]], opts: ["快乐", "可爱", "舒服"], a: "B", vi: "Mắt chú mèo con này màu đen, rất đáng yêu. Ừ, cả nhà mình đều rất thích nó.", why: "很可爱: rất đáng yêu." },
          ] },
        tricky: [["zh", "zhǎng", "长 nghĩa là lớn lên thì đọc zhǎng, giọng xuống rồi lên: 长大, 长得很快.", "长大"], ["ch", "cháng", "长 nghĩa là dài thì đọc cháng, giọng đi lên: 头发长长的.", "长长的"], ["q", "qún", "q đọc gần như “ch” bật hơi, môi tròn vì có ü: qún, không phải “quần”.", "裙子"], ["ü", "lǜ", "Tròn môi như thổi sáo khi đọc 绿.", "绿色"]],
      },
    ],
    walk: { intro: "Leo sáu đốt tre lên tới ngọn. Nói đúng câu thì leo lên một đốt.", got: "Lên một đốt rồi!", all: "Lên tới ngọn tre rồi!", some: "Bạn đã leo {n} đốt. Leo thêm một vòng cho đủ sáu đốt nhé.",
      stops: [
        { time: "1", vi: "Hỏi bạn hôm nay mặc chiếc áo nào.", a: "今天你穿哪件衣服？", o: ["今天你穿哪条衣服？", "今天你买什么衣服？"] }, { time: "2", vi: "Nói con sẽ mặc chiếc váy trắng kia.", a: "我要穿那条白裙子。", o: ["我要穿那件白裙子。", "我要穿那白裙子。"] }, { time: "3", vi: "Trả lời câu 为什么: vì hôm nay con là gấu trúc lớn.", a: "因为今天我是大熊猫。", o: ["为什么今天我是大熊猫。", "今天因为我大熊猫。"] },
        { time: "4", vi: "Gấu trúc lớn rất nhanh.", a: "它长得很快。", o: ["它长很快。", "它很快长得。"] }, { time: "5", vi: "Nó cao hơn chúng mình.", a: "它长得比我们高。", o: ["它长得比我们很高。", "我们长得比它高。"] }, { time: "6", vi: "Khen em gái lớn lên rất đáng yêu.", a: "她长得很可爱。", o: ["她长得很快。", "她可爱长得。"] },
      ] },
    cando: [["Hỏi mặc chiếc nào", "今天你穿哪件衣服？"], ["Dùng 件 và 条", "那条白裙子和那件衣服"], ["Hỏi và nói lý do", "为什么？因为……"], ["Nói lớn thế nào", "它长得很快。"], ["So với chúng mình", "它长得比我们高。"]],
    questions: [
      mc("1", "Bé gái muốn mặc gì? (bài 1)", "白裙子和黑裤子", ["黑裙子和白裤子", "白衣服和黑裤子"]), mc("1", "Chọn lượng từ: 一___衣服", "件", ["条", "只"]), or("1", "Xếp câu: Con sẽ mặc chiếc váy trắng kia.", ["我", "要穿", "那条", "白裙子。"]), li("1", "裤子", "裤子", ["裙子", "衣服"]), tn("1", "黑", "hēi", ["héi", "hèi"]),
      mc("2", "Bàn Bàn ra đời khi nào?", "去年", ["今年", "明年"]), mc("2", "Bây giờ Bàn Bàn mấy tuổi?", "一岁", ["两岁", "三岁"]), or("2", "Xếp câu: Nó lớn rất nhanh.", ["它", "长得", "很", "快。"]), li("2", "出生", "出生", ["学生", "先生"]), tf("2", "Bàn Bàn bây giờ thấp hơn chúng mình.", "Sai", "它长得比我们高。"),
      mc("3", "Tóc em gái thế nào?", "头发长长的", ["头发很短", "头发是白的"]), tn("3", "长大", "zhǎngdà", ["chángdà", "zhàngdà"]), li("3", "可爱", "可爱", ["可以", "喜爱"]), or("3", "Xếp câu: Em lớn lên rất xinh.", ["她", "长得", "很", "漂亮。"]),
      mc("4", "Váy đỏ của Mặt Trăng thành gì?", "天边的红霞", ["天上的白云", "绿地"]), mc("4", "Váy xanh lá tặng cho ai?", "大地", ["天空", "太阳"]), tf("4", "Mặt Trời tặng Mặt Trăng chiếc váy màu vàng.", "Đúng", "我有黄色的裙子，把它送给你！"), li("4", "蓝天", "蓝天", ["白天", "今天"]),
      mc("5", "这条红色的裙子怎么样？", "很漂亮，比黑色的好看。", ["是你出生那年买的。", "这是最后一件了。"]), mc("5", "你说的是那___新买的裤子吗？", "条", ["件", "只"]), mc("5", "这只小猫很___。", "可爱", ["快乐", "舒服"]), li("5", "白天", "白天", ["白云", "明天"]), tf("5", "“他长得太快了” là bạn ấy lớn nhanh quá.", "Đúng"), tn("5", "裙子", "qúnzi", ["qūnzi", "qǔnzi"]),
    ],
    extraSay: ["那时候它很小。", "但是它长得很快。", "现在它一岁了。", "它长得比我们高，比我们胖。", "长大", "长长的"],
  };
})();
