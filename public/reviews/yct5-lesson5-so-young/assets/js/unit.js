/* YCT 5 (YCT标准教程 5), Lesson 5: 他们多么年轻啊！ All content of the review page and the presentation. Source: book pages 35–42,
   the text translations, listening script and test answers at the back of the book. For children of about 6 to 10. The unit's own games: play.js. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  /* the family tree of the chant (book page 40): who, how the chant names them, picture */
  const tree = [
    ["yeye", "爷爷", "ông nội", "爸爸的爸爸", "f-yeye"], ["nainai", "奶奶", "bà nội", "爸爸的妈妈", "f-nainai"], ["waigong", "外公", "ông ngoại", "妈妈的爸爸", "f-waigong"], ["waipo", "外婆", "bà ngoại", "妈妈的妈妈", "f-waipo"],
    ["bobo", "伯伯", "bác (anh của bố)", "爸爸的哥哥", "f-bobo"], ["shushu", "叔叔", "chú (em trai của bố)", "爸爸的弟弟", "w-shushu"], ["gugu", "姑姑", "cô (chị em gái của bố)", "爸爸的姐妹", "f-gugu"], ["baba", "爸爸", "bố", "", "../_cast/assets/img/face-yct-baba.webp"],
    ["mama", "妈妈", "mẹ", "", "../_cast/assets/img/face-yct-mama.webp"], ["jiujiu", "舅舅", "cậu (anh em trai của mẹ)", "妈妈的兄弟", "f-jiujiu"], ["ayi", "阿姨", "dì (chị em gái của mẹ)", "妈妈的姐妹", "w-ayi"], ["wo", "我", "tớ", "", "../_cast/assets/img/face-yct-mingming.webp"],
  ];
  /* the book's test, page 41 (listening, script page 128) and page 42 (reading and writing) */
  const hear = [
    { image: img("test-1"), a: "B", o: [["你明天去哪儿？", "Ngày mai bạn đi đâu?"], ["您好！这是您的。", "Chào bác! Cái này của bác ạ."], ["你能帮我们照张相吗？", "Bạn chụp giúp chúng tớ một tấm ảnh được không?"]], why: "Chú đưa thư đưa giấy cho người nhận." },
    { image: img("test-2"), a: "C", o: [["这些苹果很便宜。", "Mấy quả táo này rẻ lắm."], ["欢迎您下次再来，再见。", "Mời bác lần sau lại đến, tạm biệt."], ["孩子，七点半了，起床吧。", "Con ơi, bảy giờ rưỡi rồi, dậy đi."]], why: "Mẹ gọi bạn nhỏ dậy." },
    { image: img("test-3"), a: "B", o: [["我们一起去游泳吧。", "Chúng mình cùng đi bơi nhé."], ["笑一笑，我给你照张相。", "Cười lên nào, tớ chụp cho cậu một tấm ảnh."], ["别站在椅子上，快下来！", "Đừng đứng trên ghế, xuống mau!"]], why: "Bạn gái cầm máy ảnh chụp chú chó." },
    { image: img("test-4"), a: "B", o: [["我想买一本汉语书。", "Tớ muốn mua một quyển sách tiếng Trung."], ["奶奶有时候看她年轻时的照片。", "Bà thỉnh thoảng xem ảnh hồi bà còn trẻ."], ["我看一会儿电视再学习，可以吗？", "Con xem ti vi một lúc rồi mới học, được không ạ?"]], why: "Bà cầm tấm ảnh hồi bà còn trẻ." },
    { image: img("test-5"), a: "A", o: [["喂，我们俩在这儿呢。", "Này, hai đứa tớ ở đây này."], ["太冷了，喝杯热茶吧。", "Lạnh quá, uống cốc trà nóng đi."], ["妈妈，你做的面包真好吃。", "Mẹ ơi, bánh mì mẹ làm ngon thật."]], why: "Hai bạn khum tay gọi to." },
    { image: img("test-6"), a: "C", o: [["把桌子上的鸡蛋给我。", "Đưa tớ quả trứng trên bàn."], ["大象的鼻子长，耳朵大。", "Voi có vòi dài, tai to."], ["生日那天，爸爸送给我一只小兔子。", "Hôm sinh nhật, bố tặng tớ một chú thỏ con."]], why: "Chú thỏ con nằm trong giỏ quà." },
  ];
  const gaps = [
    { lines: [["a", "小明，可以走了吗？"], ["b", "对不起，请再等我___。"]], o: ["一会儿", "一点儿", "一些"], a: "一会儿", vi: "Tiểu Minh ơi, đi được chưa? Xin lỗi, chờ tớ thêm một lát nữa nhé." },
    { lines: [["b", "这___照片上的人是谁？"], ["a", "这是我小时候的照片，可爱吧？"]], o: ["本", "张", "条"], a: "张", vi: "Người trong tấm ảnh này là ai? Đây là ảnh hồi tớ còn nhỏ, đáng yêu không?" },
    { lines: [["b", "你们家的照片真多！"], ["a", "因为我妈妈特别喜欢___。"]], o: ["照相", "年轻", "电视"], a: "照相", vi: "Nhà cậu nhiều ảnh thật! Vì mẹ tớ rất thích chụp ảnh." },
    { lines: [["a", "你看！熊猫___可爱啊！"], ["b", "是啊，大家都喜欢熊猫。"]], o: ["太", "多么", "很多"], a: "多么", vi: "Cậu xem kìa! Gấu trúc đáng yêu biết bao! Đúng thế, ai cũng thích gấu trúc." },
    { lines: [["a", "你喜欢上网吗？"], ["b", "我每天写完作业___上一会儿网。"]], o: ["也", "还", "都"], a: "都", vi: "Cậu có thích lên mạng không? Ngày nào làm xong bài tập tớ cũng lên mạng một lúc." },
  ];
  const compose = [
    { tiles: ["照相", "爸爸", "非常", "喜欢"], end: "。", a: ["爸爸非常喜欢照相"], vi: "Bố rất thích chụp ảnh." },
    { tiles: ["可爱", "小猫", "多么", "啊", "只", "这"], end: "！", a: ["这只小猫多么可爱啊"], vi: "Chú mèo con này đáng yêu biết bao!" },
    { tiles: ["妈妈", "年轻", "你", "真"], end: "！", a: ["你妈妈真年轻"], vi: "Mẹ cậu trẻ thật!" },
    { tiles: ["孩子", "的", "照片上", "我", "是"], end: "。", a: ["照片上的孩子是我", "我是照片上的孩子"], vi: "Đứa trẻ trong ảnh là tớ." },
    { tiles: ["的", "照片", "十年前", "是", "这张", "照"], end: "。", a: ["这张照片是十年前照的"], vi: "Tấm ảnh này chụp từ mười năm trước." },
  ];
  window.PCA_UNIT = {
    meta: {
      id: "yct5-lesson5-so-young", course: "YCT 5", lesson: "Bài 5", kit: "yct", digits: true,
      title: "他们多么年轻啊！", titlePy: "tā men duō me nián qīng a", titleVi: "Hồi đó ông bà trẻ biết bao!", hero: "他们多么年轻啊！", heroPy: "tā men duō me nián qīng a",
      line: "Trên tường nhà Minh Minh có hai tấm ảnh gia đình. Chạm vào từng tấm để nghe ảnh chụp từ bao giờ.",
      about: "Hỏi người thân với 这是你……吗？, khen với 真帅, 真年轻, nói ảnh chụp lúc nào với 是……前照的, khen thật nhiều với 多么……啊！ và gọi tên họ hàng bên nội bên ngoại. Trang làm như một cuốn album ảnh gia đình: hai tấm ảnh xưa và nay trên tường, cây gia đình để chạm và đố, bài hát 家庭歌 và bài kiểm tra trong sách.",
      theme: "#b5485d", navLabel: "Dây ảnh", startLabel: "Mở album thôi", home: "../../index.html",
    },
    design: { concept: "a family photo album: cream album pages, rose-red covers, little gold photo corners on every picture", navigation: "a string of photos held by wooden pegs, one photo for each part; the part you are in hangs lower and turns rose", signature: "two frames on the wall, twenty years ago and last year: tap one and Mingming tells you about it", fonts: ["Varela Round", "LXGW WenKai GB", "Andika"], palette: ["#b5485d", "#5a2a35", "#f7efe4", "#e8b04b", "#3f8f8a"] },
    hero: { image: img("hero"), focus: "50% 35%" },
    lexicon: {
      /* earlier lessons */ "孙": "sūn", "你们": "nǐ men", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "王": "Wáng", "李": "Lǐ", "白": "Bái", "们": "men", "不": "bù", "妈": "mā", "吃": "chī", "家": "jiā", "学": "xué", "生": "shēng", "谢": "xiè", "气": "qì", "同": "tóng", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "什么": "shén me", "天": "tiān", "七": "qī", "一": "yī", "请": "qǐng", "哪": "nǎ", "十": "shí", "有": "yǒu", "个": "gè", "二": "èr", "两": "liǎng", "书": "shū", "六": "liù", "今": "jīn", "会": "huì", "去": "qù", "些": "xiē", "明": "míng", "看": "kàn", "点": "diǎn", "吧": "ba", "在": "zài", "电": "diàn", "作": "zuò", "那": "nà", "玩": "wán", "售货员": "shòu huò yuán", "女": "nǚ", "男": "nán", "这个": "zhè ge", "果": "guǒ", "中": "zhōng", "做": "zuò", "医生": "yī shēng", "桌": "zhuō", "读": "dú", "唱": "chàng", "歌": "gē", "对": "duì", "小朋友": "xiǎo péng yǒu", "姐姐": "jiě jie", "床": "chuáng", "高": "gāo", "日": "rì", "半": "bàn", "下": "xià", "外": "wài", "了": "le", "来": "lái", "喝": "hē", "热": "rè", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "月": "yuè", "服务员": "fú wù yuán", "杯": "bēi", "茶": "chá", "二十": "èr shí", "国": "guó", "写": "xiě", "听": "tīng", "汉语": "Hàn yǔ", "她们": "tā men", "同学们": "tóng xué men", "爱": "ài", "小时": "xiǎo shí", "时": "shí", "点儿": "diǎn r", "名": "míng", "完": "wán", "说一说": "shuō yi shuō", "猫": "māo", "小狗": "xiǎo gǒu", "游": "yóu", "次": "cì", "有时": "yǒu shí", "是谁": "shì shéi", "教": "jiào", "走": "zǒu", "起": "qǐ", "面": "miàn", "爸": "bà", "泳": "yǒng", "得": "de", "笑": "xiào", "送": "sòng", "鱼": "yú", "儿": "ér", "每": "měi", "得多": "de duō", "漂": "piào", "孩": "hái", "包": "bāo", "喜欢上": "xǐ huan shàng", "小鸟": "xiǎo niǎo", "真好": "zhēn hǎo", "子": "zi", "什": "shén", "习": "xí", "业": "yè", "我的": "wǒ de", "姐": "jiě", "兴": "xìng", "常": "cháng", "练": "liàn", "片": "piàn", "准": "zhǔn", "星": "xīng", "苹": "píng", "喜": "xǐ", "欢": "huān", "汉": "hàn", "为": "wèi", "选": "xuǎn", "太阳": "tài yáng", "亮": "liàng", "鸡": "jī", "蛋": "dàn", "奶": "nǎi", "一点": "yì diǎn", "视": "shì", "朵": "duo", "耳": "ěr", "熊": "xióng", "那时": "nà shí", "月亮": "yuè liang", "程": "chéng", "去哪儿": "qù nǎr", "象": "xiàng", "鼻": "bí", "公": "gōng", "七点": "qī diǎn", "老虎": "lǎo hǔ", "店员": "diàn yuán", "练一练": "liàn yi liàn", "猴子": "hóu zi", "标准": "biāo zhǔn", "连": "lián", "在这儿": "zài zhè r", "妹": "mèi", "唱一唱": "chàng yi chàng", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "读一读": "dú yi dú", "写一写": "xiě yi xiě", "龙": "lóng", "我的家": "wǒ de jiā", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "弟": "dì", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "兔": "tù", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "连一连": "lián yi lián", "骆驼": "luò tuo", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "叫什么": "jiào shén me", "选一选": "xuǎn yi xuǎn", "太冷": "tài lěng", "真漂亮": "zhēn piào liang", "椅": "yǐ", "胖老虎": "pàng lǎo hǔ", "瘦老虎": "shòu lǎo hǔ", "在这": "zài zhè", "迎": "yíng", "一起去": "yì qǐ qù", "护士叔叔": "hù shi shū shu", "玩一玩": "wán yi wán", "饺": "jiǎo", "给你": "gěi nǐ", "听一听": "tīng yi tīng", "小蜥蜴": "xiǎo xī yì", "小蜈蚣": "xiǎo wú gōng", "这是": "zhè shì", "生日那天": "shēng rì nà tiān", "真好吃": "zhēn hǎo chī", "因": "yīn", "裙": "qún", "大明": "Dà míng", "狐狸": "hú li", "公鸡医生": "gōng jī yī shēng", "候": "hòu", "熊猫宝宝": "xióng māo bǎo bao", "叶公": "Yè gōng", "很便宜": "hěn pián yi", "宜": "yí", "便": "pián", "哥": "gē", "都喜欢": "dōu xǐ huan", "小红": "Xiǎo hóng", "很喜欢": "hěn xǐ huan", "等我": "děng wǒ", "上一会儿网": "shàng yí huì r wǎng", "去游泳": "qù yóu yǒng",
      "他们": "tā men", "他": "tā", "多么": "duō me", "多": "duō", "么": "me", "年轻": "nián qīng", "啊": "a", "年轻人": "nián qīng rén", "年轻时": "nián qīng shí",
      "儿子": "ér zi", "女儿": "nǚ ér", "阿姨": "ā yí", "白阿姨": "Bái ā yí", "李阿姨": "Lǐ ā yí", "帅": "shuài", "真帅": "zhēn shuài", "更帅": "gèng shuài", "更": "gèng", "女孩儿": "nǚ hái r", "那个": "nà ge", "妹妹": "mèi mei", "是啊": "shì a", "谢谢": "xiè xie", "不是": "bú shì", "你好": "nǐ hǎo", "真年轻": "zhēn nián qīng",
      "照相": "zhào xiàng", "照张相": "zhào zhāng xiàng", "照": "zhào", "相": "xiàng", "帮我": "bāng wǒ", "帮": "bāng", "张": "zhāng", "一张": "yì zhāng", "这张": "zhè zhāng", "两张": "liǎng zhāng", "桌子": "zhuō zi", "照片": "zhào piàn", "照片上": "zhào piàn shang", "这些": "zhè xiē", "小时候": "xiǎo shí hou", "时候": "shí hou", "那时候": "nà shí hou", "什么时候": "shén me shí hou",
      "孩子": "hái zi", "男孩子": "nán hái zi", "可爱": "kě ài", "可爱的": "kě ài de", "叔叔": "shū shu", "王叔叔": "Wáng shū shu", "孙子": "sūn zi", "爷爷": "yé ye", "奶奶": "nǎi nai", "两个": "liǎng ge", "二十年前": "èr shí nián qián", "十年前": "shí nián qián", "前": "qián", "年": "nián", "照的": "zhào de", "去年": "qù nián",
      "家庭歌": "jiā tíng gē", "家庭": "jiā tíng", "叫": "jiào", "伯伯": "bó bo", "姑姑": "gū gu", "外公": "wài gōng", "外婆": "wài pó", "舅舅": "jiù jiu", "兄弟": "xiōng dì", "姐妹": "jiě mèi", "哥哥": "gē ge", "弟弟": "dì di", "爸爸": "bà ba", "妈妈": "mā ma", "爸爸的": "bà ba de", "妈妈的": "mā ma de",
      "今天": "jīn tiān", "天气": "tiān qì", "这只": "zhè zhī", "一只": "yì zhī", "只": "zhī", "小猫": "xiǎo māo", "中国": "Zhōng guó", "饺子": "jiǎo zi", "这条": "zhè tiáo", "裙子": "qún zi", "玩得": "wán de", "好吃": "hǎo chī", "高兴": "gāo xìng", "漂亮": "piào liang",
      "明天": "míng tiān", "哪儿": "nǎ r", "您好": "nín hǎo", "您的": "nín de", "您": "nín", "能": "néng", "我们": "wǒ men", "苹果": "píng guǒ", "便宜": "pián yi", "欢迎": "huān yíng", "下次": "xià cì", "再来": "zài lái", "七点半": "qī diǎn bàn", "起床": "qǐ chuáng",
      "一起": "yì qǐ", "游泳": "yóu yǒng", "笑一笑": "xiào yi xiào", "给": "gěi", "给我": "gěi wǒ", "别": "bié", "站": "zhàn", "站在": "zhàn zài", "椅子": "yǐ zi", "椅子上": "yǐ zi shang", "下来": "xià lai", "快": "kuài", "想": "xiǎng", "买": "mǎi", "一本": "yì běn", "汉语书": "Hàn yǔ shū", "有时候": "yǒu shí hou", "一会儿": "yí huì r", "电视": "diàn shì", "学习": "xué xí",
      "喂": "wèi", "我们俩": "wǒ men liǎ", "俩": "liǎ", "这儿": "zhè r", "呢": "ne", "太冷了": "tài lěng le", "冷": "lěng", "喝杯": "hē bēi", "热茶": "rè chá", "面包": "miàn bāo", "做的": "zuò de", "把": "bǎ", "桌子上": "zhuō zi shang", "鸡蛋": "jī dàn", "大象": "dà xiàng", "鼻子": "bí zi", "长": "cháng", "耳朵": "ěr duo", "大": "dà",
      "生日": "shēng rì", "那天": "nà tiān", "送给": "sòng gěi", "小兔子": "xiǎo tù zi", "兔子": "tù zi",
      "小明": "Xiǎo míng", "走了": "zǒu le", "对不起": "duì bu qǐ", "等": "děng", "一点儿": "yì diǎn r", "一些": "yì xiē", "本": "běn", "条": "tiáo", "人": "rén", "谁": "shéi", "你们家": "nǐ men jiā", "真多": "zhēn duō", "因为": "yīn wèi", "特别": "tè bié", "喜欢": "xǐ huan", "你看": "nǐ kàn", "熊猫": "xióng māo", "太": "tài", "很多": "hěn duō", "大家": "dà jiā", "都": "dōu",
      "上网": "shàng wǎng", "上": "shàng", "网": "wǎng", "每天": "měi tiān", "写完": "xiě wán", "作业": "zuò yè", "也": "yě", "还": "hái", "非常": "fēi cháng", "很": "hěn", "说": "shuō", "和": "hé", "我": "wǒ", "你": "nǐ", "她": "tā", "的": "de", "是": "shì", "这": "zhè", "吗": "ma", "真": "zhēn", "好": "hǎo",
      "妈妈的妹妹": "mā ma de mèi mei", "名人": "míng rén", "我家": "wǒ jiā", "我叔叔": "wǒ shū shu", "我爸爸": "wǒ bà ba", "很好": "hěn hǎo", "一张照片": "yì zhāng zhào piàn",
    },
    cast: { ...{
      baba: { zh: "爸爸", vi: "Bố", image: "../_cast/assets/img/face-yct-baba.webp", voice: "zh-CN-YunjianNeural" },
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
      mama: { zh: "妈妈", vi: "Mẹ", image: "../_cast/assets/img/face-yct-mama.webp", voice: "zh-CN-XiaoxiaoNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
    },
      bai: { zh: "白阿姨", vi: "Cô Bạch", image: img("face-bai"), voice: "zh-CN-XiaoxiaoNeural" },
    },
    lessons: [
      {
        id: "1", time: "读一读", zh: "你儿子真帅！", tone: "nǐ ér zi zhēn shuài", title: "Gặp cô Bạch ngoài phố", say: "这是你儿子吗？", place: "Bố và Minh Minh đi dạo thì gặp cô Bạch và một cô gái trẻ.", image: img("scene-1"), book: "Sách trang 35 và 36",
        dialogue: [["bai", "这是你儿子吗？", "Đây là con trai anh à?"], ["baba", "是啊。这是白阿姨。", "Đúng vậy. (Nói với con) Đây là cô Bạch."], ["mingming", "白阿姨好。", "Cháu chào cô Bạch ạ."], ["bai", "你好。你儿子真帅！", "Chào cháu. (Nói với bố) Con trai anh đẹp trai thật!"], ["baba", "谢谢！这是你女儿吗？", "Cảm ơn chị! Đây là con gái chị à?"], ["bai", "不是，是我妹妹。", "Không phải, là em gái tôi."], ["baba", "你妹妹真年轻！", "Em gái chị trẻ thật!"]],
        words: [
          w("儿子", "érzi", "danh từ", "con trai", "son", "nhi tử", "w-erzi", [["这是我儿子。", "Đây là con trai tôi."]]),
          w("阿姨", "āyí", "danh từ", "cô, dì", "aunt", "a di", "w-ayi", [["这是李阿姨。", "Đây là cô Lý."]]),
          w("帅", "shuài", "tính từ", "đẹp trai", "handsome", "soái", "w-shuai", [["很帅", "rất đẹp trai"]]),
          w("女儿", "nǚ'ér", "danh từ", "con gái", "daughter", "nữ nhi", "w-nver", [["这是你女儿吗？", "Đây là con gái bạn à?"]]),
          w("年轻", "niánqīng", "tính từ", "trẻ", "young", "niên khinh", "w-nianqing", [["很年轻", "rất trẻ"], ["年轻人", "người trẻ"]]),
        ],
        grammar: [
          { title: "这是你……吗？: hỏi đây có phải người thân", formula: ["这是", "你女儿", "吗？"], image: img("w-nver"), vi: "Muốn hỏi người đứng cạnh có phải con, em của ai đó: 这是你……吗？ Không phải thì nói 不是, rồi nói đúng người.",
            arrows: [{ from: "这是你女儿。", to: "这是你女儿吗？", why: "Thêm 吗 ở cuối để hỏi." }, { from: "这是你女儿吗？", to: "不是，是我妹妹。", why: "Trả lời: không phải, là em gái tôi." }],
            ex: [["这是你儿子吗？", "Đây là con trai anh à?"], ["是啊。", "Đúng vậy."]], build: [["这是", "đây là"], ["你儿子", "con trai anh"], ["吗？", "à"]], buildVi: "Đây là con trai anh à?" },
          { title: "真 + tính từ: … thật!", formula: ["你儿子", "真", "帅！"], image: img("w-shuai"), vi: "Muốn khen ai đó thì đặt 真 ngay trước tính từ: 真帅, 真年轻.",
            arrows: [{ from: "你儿子帅。", to: "你儿子真帅！", why: "Thêm 真: đẹp trai thật!" }, { from: "你儿子帅真！", to: "你儿子真帅！", why: "真 đứng trước tính từ.", fix: true }, { from: "你儿子真帅！", to: "你妹妹真年轻！", why: "Đổi người và tính từ: em gái chị trẻ thật!" }],
            ex: [["你妹妹真年轻！", "Em gái chị trẻ thật!"]], build: [["你妹妹", "em gái chị"], ["真", "thật"], ["年轻！", "trẻ"]], buildVi: "Em gái chị trẻ thật!" },
        ],
        game: { zh: "说一说", vi: "Kể tên người thân", how: ["Hai bạn một cặp: thay nhau nói tên một người thân bằng tiếng Trung, ai hết từ trước thì thua: 爸爸, 妈妈, 哥哥, 姐姐, 弟弟, 妹妹, 爷爷, 奶奶, 儿子, 女儿…", "Chọn một người nổi tiếng mà bạn thích, giới thiệu gia đình người đó với cả lớp.", "Bạn hỏi: 这是你儿子吗？ Bạn kia trả lời: 是啊。 hoặc 不是，是……"],
          say: [["这是他儿子。", "Đây là con trai anh ấy."], ["这是他女儿。", "Đây là con gái anh ấy."], ["他女儿真漂亮！", "Con gái anh ấy xinh thật!"], ["她妹妹真年轻！", "Em gái cô ấy trẻ thật!"]] },
        strokes: ["女", "年"],
      },
      {
        id: "2", time: "说一说", zh: "二十年前", tone: "èr shí nián qián", title: "Hai tấm ảnh trên tường", say: "这张照片是二十年前照的。", place: "Minh Minh kể về hai tấm ảnh gia đình treo trên tường.", image: img("scene-2"), book: "Sách trang 35 và 37", letter: "Minh Minh kể chuyện. Chạm vào từng câu để nghe.",
        dialogue: [["mingming", "我爷爷和奶奶很喜欢照相。", "Ông bà nội tớ rất thích chụp ảnh."], ["mingming", "这张照片是二十年前照的，那时候他们多么年轻啊！", "Tấm ảnh này chụp từ hai mươi năm trước, hồi đó ông bà trẻ biết bao!"], ["mingming", "照片上的两个男孩子是我爸爸和我叔叔。", "Hai cậu bé trong ảnh là bố tớ và chú tớ."], ["mingming", "这是去年照的，照片上的男孩子是我。", "Tấm này chụp năm ngoái, cậu bé trong ảnh là tớ."], ["mingming", "爷爷奶奶说，他们的儿子帅，孙子更帅。", "Ông bà nói, con trai ông bà đẹp trai, cháu trai còn đẹp trai hơn."]],
        words: [
          w("照相", "zhàoxiàng", "động từ", "chụp ảnh", "take a photo", "chiếu tướng", "w-zhaoxiang", [["帮我照张相", "chụp giúp tôi một tấm ảnh"]]),
          w("张", "zhāng", "lượng từ", "tấm, tờ (cho vật mỏng, phẳng)", "piece (for flat things)", "trương", "w-zhang", [["一张照片", "một tấm ảnh"], ["这张桌子", "cái bàn này"]]),
          w("照片", "zhàopiàn", "danh từ", "tấm ảnh", "photo", "chiếu phiến", "w-zhaopian", [["这些照片", "những tấm ảnh này"], ["小时候的照片", "ảnh hồi nhỏ"]]),
          w("多么", "duōme", "phó từ", "biết bao, thật là", "so", "đa ma", "w-duome", [["多么年轻", "trẻ biết bao"]]),
          w("孩子", "háizi", "danh từ", "đứa trẻ, con", "child", "hài tử", "w-haizi", [["可爱的孩子", "đứa trẻ đáng yêu"]]),
          w("叔叔", "shūshu", "danh từ", "chú", "uncle", "thúc thúc", "w-shushu", [["我叔叔", "chú tôi"], ["王叔叔", "chú Vương"]]),
          w("孙子", "sūnzi", "danh từ", "cháu trai (con của con trai)", "grandson", "tôn tử", "w-sunzi", [["我爷爷有两个孙子。", "Ông nội tôi có hai cháu trai."]]),
        ],
        grammar: [
          { title: "是……前照的: ảnh chụp lúc nào", formula: ["这张照片", "是二十年前", "照的"], image: img("w-zhaopian"), vi: "Muốn nói tấm ảnh chụp lúc nào: kẹp thời gian giữa 是 và 照的.",
            arrows: [{ from: "这张照片二十年前照。", to: "这张照片是二十年前照的。", why: "Cần có 是 trước thời gian và 的 ở cuối.", fix: true }, { from: "这张照片是二十年前照的。", to: "这是去年照的。", why: "Đổi thời gian: 去年 là năm ngoái." }],
            ex: [["这张照片是二十年前照的。", "Tấm ảnh này chụp từ hai mươi năm trước."], ["这是去年照的。", "Tấm này chụp năm ngoái."]], build: [["这张照片", "tấm ảnh này"], ["是", "là"], ["二十年前", "hai mươi năm trước"], ["照的。", "chụp"]], buildVi: "Tấm ảnh này chụp từ hai mươi năm trước." },
          { title: "多么……啊！: … biết bao!", formula: ["他们", "多么", "年轻", "啊！"], image: img("w-duome"), vi: "Muốn khen thật nhiều, thật vui: 多么 đứng trước tính từ, 啊 ở cuối câu.",
            arrows: [{ from: "他们很年轻。", to: "他们多么年轻啊！", why: "Đổi 很 thành 多么, thêm 啊: trẻ biết bao!" }, { from: "他们多么年轻！", to: "他们多么年轻啊！", why: "Nhớ có 啊 ở cuối.", fix: true }, { from: "他们多么年轻啊！", to: "这个孩子多么可爱啊！", why: "Đổi người và tính từ." }],
            ex: [["那时候他们多么年轻啊！", "Hồi đó ông bà trẻ biết bao!"]], build: [["那时候", "hồi đó"], ["他们", "ông bà"], ["多么", "biết bao"], ["年轻", "trẻ"], ["啊！", "!"]], buildVi: "Hồi đó ông bà trẻ biết bao!" },
        ],
        game: { zh: "说一说", vi: "Kể về ảnh gia đình", image: img("album-now"), how: ["Mang một tấm ảnh gia đình đến lớp, hoặc vẽ một tấm.", "Đứng lên kể: ảnh chụp lúc nào, trong ảnh có ai.", "Các bạn nghe xong hỏi lại một câu: 这是你……吗？"],
          say: [["这张照片是去年照的。", "Tấm ảnh này chụp năm ngoái."], ["照片上的男孩子是我。", "Cậu bé trong ảnh là tớ."], ["这是我爸爸，这是我妈妈。", "Đây là bố tớ, đây là mẹ tớ."], ["我妈妈多么漂亮啊！", "Mẹ tớ xinh biết bao!"]] },
        strokes: ["照", "张"],
      },
      {
        id: "3", time: "连一连", zh: "多么可爱啊！", tone: "duō me kě ài a", title: "Biết bao!", say: "这只小猫多么可爱啊！", place: "Sáu bức tranh, sáu câu khen. Ghép mỗi câu với một từ cho đúng tranh.", image: img("scene-3"), book: "Sách trang 38", words: [], grammar: [], strokes: ["多"],
        match: { zh: "连一连", vi: "Ghép câu với 多么……啊！", note: "Nhìn tranh, đọc câu, rồi chọn chữ cái của từ hợp với tranh.",
          bank: [["A", null, "好吃", "ngon"], ["B", null, "帅", "đẹp trai"], ["C", null, "高兴", "vui"], ["D", null, "可爱", "đáng yêu"], ["E", null, "好", "đẹp (trời)"], ["F", null, "漂亮", "đẹp, xinh"]],
          items: [
            { kind: "pick", image: img("match-1"), lines: [["", "今天的天气多么___啊！"]], a: "E", vi: "Thời tiết hôm nay đẹp biết bao!", why: "Mặt trời chiếu trên cánh đồng xanh." },
            { kind: "pick", image: img("match-2"), lines: [["", "这只小猫多么___啊！"]], a: "D", vi: "Chú mèo con này đáng yêu biết bao!", why: "Chú mèo ngồi ngoan." },
            { kind: "pick", image: img("match-3"), lines: [["", "中国的饺子多么___啊！"]], a: "A", vi: "Sủi cảo Trung Quốc ngon biết bao!", why: "Bạn trai ăn sủi cảo ngon lành." },
            { kind: "pick", image: img("match-4"), lines: [["", "这条裙子多么___啊！"]], a: "F", vi: "Chiếc váy này đẹp biết bao!", why: "Bạn gái ướm váy trước gương." },
            { kind: "pick", image: img("match-5"), lines: [["", "他们玩得多么___啊！"]], a: "C", vi: "Các bạn chơi vui biết bao!", why: "Các bạn chạy nhảy ngoài bãi cỏ." },
            { kind: "pick", image: img("match-6"), lines: [["", "我哥哥多么___啊！"]], a: "B", vi: "Anh trai tớ đẹp trai biết bao!", why: "Anh trai cầm quả bóng rổ." },
          ] },
        maker: { zh: "多么……啊！", vi: "Khen theo cách của bạn", note: "Chọn một người và một từ khen, rồi đọc to câu khen cho bạn ngồi cạnh nghe.", no: "帅 dùng để khen con trai. Chọn từ khác cho em gái nhé.",
          rows: [{ vi: "Ai?", opts: [["你妹妹", "你妹妹", "em gái bạn"], ["你儿子", "你儿子", "con trai bạn"], ["这个孩子", "这个孩子", "đứa trẻ này"], ["他们", "他们", "họ"]] }, { vi: "Thế nào?", opts: [["年轻", "年轻", "trẻ"], ["帅", "帅", "đẹp trai"], ["可爱", "可爱", "đáng yêu"], ["漂亮", "漂亮", "xinh"]] }],
          out: ([a, b]) => { if (a === "你妹妹" && b === "帅") return null; const V = { 你妹妹: "Em gái bạn", 你儿子: "Con trai bạn", 这个孩子: "Đứa trẻ này", 他们: "Họ", 年轻: "trẻ", 帅: "đẹp trai", 可爱: "đáng yêu", 漂亮: "xinh" }; return [`${a}多么${b}啊！`, `${V[a]} ${V[b]} biết bao!`]; } },
      },
      {
        id: "4", time: "唱一唱", zh: "家庭歌", tone: "jiā tíng gē", title: "Bài vè gia đình", say: "爸爸的爸爸叫爷爷。", place: "Cây gia đình của Minh Minh có hai nhánh: bên bố và bên mẹ.", image: img("scene-4"), book: "Sách trang 39 và 40", grammar: [], strokes: ["叫", "姐"],
        song: { zh: "家庭歌", vi: "Bài vè: Bài ca gia đình", image: img("song-chant"), act: "Năm câu đầu chỉ tay sang nhánh cây bên bố, bốn câu sau chỉ sang nhánh bên mẹ.", note: "Đọc theo nhịp vỗ tay. Đọc đến tên người thân nào thì chỉ vào người đó trên cây.",
          lines: [["爸爸的爸爸叫爷爷，", "Bố của bố gọi là ông nội,", "Bên bố"], ["爸爸的妈妈叫奶奶，", "Mẹ của bố gọi là bà nội,", "Bên bố"], ["爸爸的哥哥叫伯伯，", "Anh trai của bố gọi là bác,", "Bên bố"], ["爸爸的弟弟叫叔叔，", "Em trai của bố gọi là chú,", "Bên bố"], ["爸爸的姐妹叫姑姑。", "Chị em gái của bố gọi là cô.", "Bên bố"],
            ["妈妈的爸爸叫外公。", "Bố của mẹ gọi là ông ngoại.", "Bên mẹ"], ["妈妈的妈妈叫外婆，", "Mẹ của mẹ gọi là bà ngoại,", "Bên mẹ"], ["妈妈的兄弟叫舅舅，", "Anh em trai của mẹ gọi là cậu,", "Bên mẹ"], ["妈妈的姐妹叫阿姨。", "Chị em gái của mẹ gọi là dì.", "Bên mẹ"]] },
        words: [
          w("伯伯", "bóbo", "danh từ", "bác (anh trai của bố)", "uncle (father's elder brother)", "bá bá", "f-bobo", [["爸爸的哥哥叫伯伯。", "Anh trai của bố gọi là bác."]], "Từ trong bài vè, không có trong bảng từ mới."),
          w("姑姑", "gūgu", "danh từ", "cô (chị em gái của bố)", "aunt (father's sister)", "cô cô", "f-gugu", [["爸爸的姐妹叫姑姑。", "Chị em gái của bố gọi là cô."]], "Từ trong bài vè, không có trong bảng từ mới."),
          w("外公", "wàigōng", "danh từ", "ông ngoại", "grandpa (mother's father)", "ngoại công", "f-waigong", [["妈妈的爸爸叫外公。", "Bố của mẹ gọi là ông ngoại."]], "Từ trong bài vè, không có trong bảng từ mới."),
          w("外婆", "wàipó", "danh từ", "bà ngoại", "grandma (mother's mother)", "ngoại bà", "f-waipo", [["妈妈的妈妈叫外婆。", "Mẹ của mẹ gọi là bà ngoại."]], "Từ trong bài vè, không có trong bảng từ mới."),
          w("舅舅", "jiùjiu", "danh từ", "cậu (anh em trai của mẹ)", "uncle (mother's brother)", "cữu cữu", "f-jiujiu", [["妈妈的兄弟叫舅舅。", "Anh em trai của mẹ gọi là cậu."]], "Từ trong bài vè, không có trong bảng từ mới."),
        ],
        tree,
        game: { zh: "玩一玩", vi: "Đố: người đó là ai?", image: img("game-play"), how: ["Vẽ cây gia đình của bạn vào khung trong sách trang 39, rồi kể cho bạn bên cạnh hay cả lớp nghe.", "Một bạn lên bảng, nhìn cây gia đình và nói một người, ví dụ: 爸爸的爸爸.", "Cả lớp thi nhau nói người đó là ai: 爷爷! Bạn nói đúng nhanh nhất lên bảng đố tiếp."],
          say: [["爸爸的爸爸", "bố của bố"], ["爷爷！", "Ông nội!"], ["妈妈的兄弟", "anh em trai của mẹ"], ["舅舅！", "Cậu!"], ["妈妈的姐妹", "chị em gái của mẹ"], ["阿姨！", "Dì!"]] },
      },
      {
        id: "5", time: "练一练", zh: "照片上的孩子是我", tone: "zhào piàn shang de hái zi shì wǒ", title: "Làm bài trong sách", say: "照片上的孩子是我。", place: "Mở album ra, làm bài kiểm tra trong sách: nghe, đọc và viết.", image: img("scene-5"), book: "Sách trang 41 và 42", words: [], grammar: [], strokes: ["孩", "子"],
        hear, gaps, compose,
        tricky: [["ü", "nǚ", "Tròn môi như “u” mà đọc “i”, giọng xuống rồi lên.", "女"], ["sh", "shuài", "Uốn lưỡi, giọng rơi mạnh.", "帅"], ["zh", "zhào", "Uốn lưỡi, không bật hơi, giọng rơi.", "照"], ["s", "sūn", "Đầu lưỡi sau răng, không uốn lưỡi, giọng ngang cao.", "孙"]],
      },
    ],
    walk: { intro: "Dán sáu tấm ảnh vào album. Nói đúng câu thì tấm ảnh được dán vào trang.", got: "Dán xong một tấm!", all: "Album đã đủ sáu tấm ảnh!", some: "Dán được {n} tấm rồi. Đi thêm một vòng cho đủ sáu nhé.",
      stops: [
        { time: "1", vi: "Hỏi: đây là con trai anh à?", a: "这是你儿子吗？", o: ["这是你女儿吗？", "这是我儿子。"] }, { time: "2", vi: "Khen: con trai anh đẹp trai thật!", a: "你儿子真帅！", o: ["你儿子真年轻！", "你儿子帅真！"] }, { time: "3", vi: "Không phải con gái, là em gái tôi.", a: "不是，是我妹妹。", o: ["是，是我女儿。", "不是，是我姐姐。"] },
        { time: "4", vi: "Tấm ảnh này chụp từ hai mươi năm trước.", a: "这张照片是二十年前照的。", o: ["这张照片是去年照的。", "这张照片二十年前照。"] }, { time: "5", vi: "Hồi đó ông bà trẻ biết bao!", a: "那时候他们多么年轻啊！", o: ["那时候他们多么年轻吗？", "那时候他们年轻多么啊！"] }, { time: "6", vi: "Anh trai của bố gọi là bác.", a: "爸爸的哥哥叫伯伯。", o: ["爸爸的弟弟叫伯伯。", "爸爸的哥哥叫舅舅。"] },
      ] },
    cando: [["Hỏi người đứng cạnh là ai", "这是你儿子吗？"], ["Khen ai đó", "你儿子真帅！"], ["Nói ảnh chụp lúc nào", "这张照片是二十年前照的。"], ["Khen thật nhiều", "他们多么年轻啊！"], ["Gọi tên họ hàng", "爸爸的哥哥叫伯伯。"]],
    questions: [
      mc("1", "Cô Bạch hỏi bố Minh Minh câu gì?", "这是你儿子吗？", ["这是你女儿吗？", "这是你妹妹吗？"]), mc("1", "那个女孩儿是白阿姨的女儿吗？", "不是，是她妹妹。", ["是，是她女儿。", "不是，是她儿子。"], "不是，是我妹妹。"), or("1", "Xếp câu: Con trai anh đẹp trai thật!", ["你儿子", "真", "帅！"]), li("1", "年轻", "年轻", ["女儿", "阿姨"]), tn("1", "帅", "shuài", ["shuāi", "shuǎi"]), tf("1", "Bố Minh Minh nói: 你妹妹真年轻！", "Đúng"),
      mc("2", "Tấm ảnh thứ nhất chụp từ bao giờ?", "二十年前", ["去年", "十年前"], "这张照片是二十年前照的。"), mc("2", "照片上的两个男孩子是谁？", "我爸爸和我叔叔", ["我和我弟弟", "我爷爷和我叔叔"]), or("2", "Xếp câu: Hồi đó ông bà trẻ biết bao!", ["那时候", "他们", "多么", "年轻", "啊！"]), li("2", "照片", "照片", ["照相", "孩子"]), tn("2", "孙子", "sūnzi", ["sǔnzi", "sùnzi"]), tf("2", "Ông bà nói cháu trai còn đẹp trai hơn con trai.", "Đúng", "孙子更帅。"), mc("2", "一___照片", "张", ["本", "条"]),
      mc("3", "这只小猫多么___啊！", "可爱", ["好吃", "帅"]), mc("3", "中国的饺子多么___啊！", "好吃", ["漂亮", "高兴"]), or("3", "Xếp câu: Chiếc váy này đẹp biết bao!", ["这条裙子", "多么", "漂亮", "啊！"]), li("3", "高兴", "高兴", ["好吃", "可爱"]), tf("3", "多么 đứng sau tính từ.", "Sai", "多么 đứng trước tính từ: 多么可爱啊！"),
      mc("4", "爸爸的弟弟叫什么？", "叔叔", ["伯伯", "舅舅"]), mc("4", "妈妈的妈妈叫什么？", "外婆", ["奶奶", "阿姨"]), mc("4", "Anh trai của bố gọi là gì?", "伯伯", ["叔叔", "舅舅"]), li("4", "姑姑", "姑姑", ["舅舅", "阿姨"]), tn("4", "舅舅", "jiùjiu", ["jiūjiu", "jiǔjiu"]), tf("4", "妈妈的姐妹叫姑姑。", "Sai", "妈妈的姐妹叫阿姨。"),
      mc("5", "对不起，请再等我___。", "一会儿", ["一点儿", "一些"]), mc("5", "我每天写完作业___上一会儿网。", "都", ["也", "还"]), or("5", "Xếp câu: Bố rất thích chụp ảnh.", ["爸爸", "非常", "喜欢", "照相。"]), li("5", "兔子", "兔子", ["孩子", "鼻子"]), tf("5", "Tranh 4: bà xem ảnh hồi bà còn trẻ.", "Đúng", "奶奶有时候看她年轻时的照片。"),
    ],
    extraSay: [
      ...hear.flatMap((h) => h.o.map((o) => o[0])), ...gaps.map((g) => g.lines.map(([, t]) => t.replace("___", g.a)).join("")), ...gaps.flatMap((g) => g.lines.map(([, t]) => t.replace("___", g.a))),
      ...compose.flatMap((c) => c.a.map((a) => a + c.end)), ...tree.filter((t) => t[3]).flatMap((t) => [`${t[3]}叫${t[1]}。`, t[3]]), ...tree.map((t) => t[1]),
      "这两张照片是什么时候照的？", "一张是二十年前照的，一张是去年照的。", "那个女孩儿是白阿姨的女儿吗？", "不是，是她妹妹。",
    ],
  };
})();
