/* YCT 6 (YCT标准教程 6), Lesson 2: 他数学好极了。 All content of the review page and the presentation.
   Source: book pages 13–20, the vocabulary list, the translations, the test script and answers at the back of the book.
   For children of about 9 to 12. The unit's own games: play.js. The book gives no key for Let's calculate and Let's match,
   and prints only three verses of the chant: those answers and the later verses are written for this page. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const w = (zh, py, pos, vi, en, hv, pic, ex, note) => ({ zh, py, pos, vi, en, hv, image: img(pic), ex, ...(note ? { note } : {}) });
  const mc = (l, q, a, o, why) => ({ l, mode: "mc", q, a, o, why }), li = (l, say, a, o, why) => ({ l, mode: "listen", say, q: "Nghe và chọn chữ đúng.", a, o, why }), tn = (l, say, a, o) => ({ l, mode: "tone", say, q: "Nghe và chọn pinyin đúng.", a, o }), or = (l, q, a) => ({ l, mode: "order", q, a }), tf = (l, q, a, why) => ({ l, mode: "tf", q, a, why });
  const pick = (zh, a, vi, why) => ({ kind: "pick", lines: [["", zh]], a, vi, why });
  /* the frog chant for n frogs; the book prints the first three verses */
  const D = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"], cn = (n) => (n < 10 ? D[n] : `${n < 20 ? "" : D[Math.floor(n / 10)]}十${n % 10 ? D[n % 10] : ""}`), of = (n) => (n === 2 ? "两" : cn(n));
  const verse = (n) => [`${of(n)}只青蛙${of(n)}张嘴，`, `${of(2 * n)}只眼睛${of(4 * n)}条腿，`, n === 1 ? "扑通一声跳下水。" : `${"扑通".repeat(n)}跳下水。`];
  const verses = Array.from({ length: 10 }, (_, i) => verse(i + 1));
  const days = [["星期一", "Thứ Hai"], ["星期二", "Thứ Ba"], ["星期三", "Thứ Tư"], ["星期四", "Thứ Năm"], ["星期五", "Thứ Sáu"]], half = [["上午", "sáng"], ["下午", "chiều"]];
  const subjects = [["数学", "Toán"], ["汉语", "Tiếng Trung"], ["英语", "Tiếng Anh"], ["体育", "Thể dục"], ["音乐", "Âm nhạc"], ["画画儿", "Vẽ"]];
  /* parts: [the two circles, the box]; null is what we look for */
  const plus = (a, b, s, o) => ({ parts: [a, b], sum: s, o, q: a == null || b == null ? `${a ?? b}加多少等于${s}？` : `${a}加${b}等于多少？`, a: a == null || b == null ? `${a ?? b}加${s - (a ?? b)}等于${s}。` : `${a}加${b}等于${a + b}。`, r: a == null || b == null ? s - (a ?? b) : a + b });
  const chain = (a, op1, b, op2, c, o) => { const f = (x, p, y) => (p === "加" ? x + y : x - y), m = f(a, op1, b), r = f(m, op2, c); return { chain: `${a} ${op1 === "加" ? "+" : "−"} ${b} ${op2 === "加" ? "+" : "−"} ${c}`, q: `${a}${op1}${b}${op2}${c}等于多少？`, steps: [`${a}${op1}${b}等于${m}，`, `${m}${op2}${c}等于${r}。`], a: `${a}${op1}${b}等于${m}，${m}${op2}${c}等于${r}。`, r, o }; };
  const sums = [plus(8, 2, 10, [6, 12]), plus(55, 45, 100, [90, 110]), plus(3000, 500, 3500, [8000, 2500]), plus(5, null, 15, [20, 5]), plus(89, null, 99, [11, 100]), plus(100, null, 220, [100, 320]), chain(100, "减", 10, "加", 20, [70, 130]), chain(10000, "减", 1000, "加", 100, [8900, 10100]), chain(10000, "减", 300, "加", 2000, [7700, 12300])];
  const first = [chain(10000, "加", 2000, "减", 300, [12300, 9700])];
  const paws = [[1, "一", "một"], [10, "十", "mười"], [100, "一百", "một trăm"], [1000, "一千", "một nghìn"], [10000, "一万", "mười nghìn"], [100000, "十万", "một trăm nghìn"], [1000000, "一百万", "một triệu"], [10000000, "一千万", "mười triệu"], [220, "二百二十", "hai trăm hai mươi"], [2200, "两千二百", "hai nghìn hai trăm"], [22000, "两万两千", "hai mươi hai nghìn"], [220000, "二十二万", "hai trăm hai mươi nghìn"]];
  window.PCA_UNIT = {
    meta: {
      id: "yct6-lesson2-maths", course: "YCT 6", lesson: "Bài 2", kit: "yct", digits: true, tests: true,
      title: "他数学好极了。", titlePy: "Tā shùxué hǎo jíle", titleVi: "Anh ấy giỏi toán cực kỳ.", hero: "他数学好极了。", heroPy: "tā shù xué hǎo jí le",
      line: "Bao nhiêu con ếch thì bấy nhiêu cái miệng. Còn mắt với chân thì sao? Đếm thử xem!",
      about: "Đọc số lớn với 万, làm tính cộng trừ bằng tiếng Trung với 加, 减 và 等于, khen cực kỳ với 极了, nói giảng cho rõ với 讲明白, khoe việc mình làm giỏi với 得, nói mong ước với 希望, dùng 刚才, 容易, 参加 và 比赛. Trang làm theo một đầm sen: đếm ếch theo bài vè 数青蛙, mười hai dấu chân số, chín phép tính, thời khóa biểu của em và bài kiểm tra trong sách.",
      theme: "#0f6b66", navLabel: "Lá sen", startLabel: "Ra đầm sen", home: "../../index.html",
    },
    design: { concept: "a lily pond at midday where frogs learn sums: teal water, round leaves, a pink lotus", navigation: "round lily pads on the water; the open part has a lotus on its pad", signature: "add or take away frogs on the pond and the chant 数青蛙 counts mouths, eyes and legs with you", fonts: ["Gluten", "LXGW WenKai GB", "Andika"], palette: ["#0f6b66", "#0a3440", "#edf7ea", "#ffd24a", "#c2356b"] },
    hero: { image: img("hero"), focus: "40% 35%" },
    verses,
    lexicon: {
      /* earlier lessons */ "不客气": "bú kè qi", "谢谢": "xiè xie", "大家": "dà jiā", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "白": "Bái", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "我": "wǒ", "吃": "chī", "家": "jiā", "学": "xué", "老": "lǎo", "师": "shī", "谢": "xiè", "客": "kè", "气": "qì", "再": "zài", "见": "jiàn", "小": "xiǎo", "语": "yǔ", "请问": "qǐng wèn", "什么": "shén me", "天": "tiān", "文": "Wén", "是": "shì", "很": "hěn", "一": "yī", "几": "jǐ", "请": "qǐng", "妈妈": "mā ma", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "孩子": "hái zi", "一个": "yí gè", "两个": "liǎng gè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "书": "shū", "今天": "jīn tiān", "喜欢": "xǐ huan", "不喜欢": "bù xǐ huan", "今": "jīn", "会": "huì", "真": "zhēn", "去": "qù", "哪儿": "nǎ r", "怎么": "zěn me", "好的": "hǎo de", "买": "mǎi", "手": "shǒu", "明": "míng", "看": "kàn", "吧": "ba", "在": "zài", "电": "diàn", "能": "néng", "不能": "bù néng", "那个": "nà ge", "那": "nà", "玩": "wán", "售货员": "shòu huò yuán", "少": "shǎo", "怎么样": "zěn me yàng", "穿": "chuān", "男": "nán", "不太": "bú tài", "这个": "zhè ge", "中": "zhōng", "我们": "wǒ men", "他": "tā", "和": "hé", "爸爸": "bà ba", "没有": "méi yǒu", "星期": "xīng qī", "不会": "bú huì", "做": "zuò", "它": "tā", "电话": "diàn huà", "里": "li", "后": "hòu", "上": "shàng", "桌子上": "zhuō zi shang", "桌子": "zhuō zi", "医生": "yī shēng", "桌": "zhuō", "学习": "xué xí", "读": "dú", "时候": "shí hou", "知道": "zhī dào", "不知道": "bù zhī dào", "车": "chē", "弟弟": "dì di", "哪里": "nǎ lǐ", "问": "wèn", "对": "duì", "说": "shuō", "要": "yào", "不要": "bú yào", "小朋友": "xiǎo péng yǒu", "觉": "jiào", "开": "kāi", "知": "zhī", "下": "xià", "外": "wài", "漂亮": "piào liang", "天气": "tiān qì", "这里": "zhè lǐ", "了": "le", "觉得": "jué de", "来": "lái", "看看": "kàn kan", "不太好": "bú tài hǎo", "可": "kě", "以": "yǐ", "打": "dǎ", "月": "yuè", "问题": "wèn tí", "没问题": "méi wèn tí", "服务员": "fú wù yuán", "给": "gěi", "鸡蛋": "jī dàn", "二十": "èr shí", "中国": "Zhōng guó", "国": "guó", "明天": "míng tiān", "看见": "kàn jiàn", "写": "xiě", "都": "dōu", "话": "huà", "听": "tīng", "字": "zì", "汉语": "Hàn yǔ", "汉字": "Hàn zì", "她们": "tā men", "同学们": "tóng xué men", "爱": "ài", "时间": "shí jiān", "时": "shí", "完": "wán", "谁": "shéi", "妹妹": "mèi mei", "九千": "jiǔ qiān", "数": "shù", "号": "hào", "小猫": "xiǎo māo", "小狗": "xiǎo gǒu", "游": "yóu", "间": "jiān", "帮": "bāng", "次": "cì", "已经": "yǐ jīng", "有时": "yǒu shí", "懂": "dǒng", "教": "jiào", "样": "yàng", "洗": "xǐ", "自己": "zì jǐ", "面": "miàn", "地": "de", "足": "zú", "泳": "yǒng", "足球": "zú qiú", "球": "qiú", "游泳": "yóu yǒng", "题": "tí", "考": "kǎo", "洗手": "xǐ shǒu", "别": "bié", "休": "xiū", "息": "xi", "爷爷": "yé ye", "服": "fú", "鱼": "yú", "离": "lí", "头": "tóu", "经常": "jīng cháng", "动": "dòng", "最": "zuì", "舒服": "shū fu", "不舒服": "bù shū fu", "游得": "yóu de", "儿": "ér", "每": "měi", "等": "děng", "乐": "lè", "画": "huà", "画画": "huà huà", "记": "jì", "晴": "qíng", "记得": "jì de", "是个": "shì gè", "漂": "piào", "花": "huā", "孩": "hái", "跳": "tiào", "包": "bāo", "喜欢上": "xǐ huan shàng", "长": "cháng", "一张": "yì zhāng", "小鸟": "xiǎo niǎo", "以后": "yǐ hòu", "做完": "zuò wán", "的时候": "de shí hou", "奶奶": "nǎi nai", "客气": "kè qi", "发": "fā", "真好": "zhēn hǎo", "照": "zhào", "子": "zi", "头发": "tóu fa", "短": "duǎn", "特别": "tè bié", "越来越": "yuè lái yuè", "越": "yuè", "什": "shén", "么": "me", "习": "xí", "我的": "wǒ de", "你的": "nǐ de", "姐": "jiě", "常": "cháng", "习惯": "xí guàn", "告诉我": "gào su wǒ", "练": "liàn", "把": "bǎ", "有时间": "yǒu shí jiān", "不懂": "bù dǒng", "看不懂": "kàn bù dǒng", "难": "nán", "句": "jù", "行": "xíng", "用": "yòng", "自": "zì", "准": "zhǔn", "很好": "hěn hǎo", "十二": "shí èr", "声": "shēng", "星": "xīng", "喜": "xǐ", "欢": "huān", "期": "qī", "汉": "hàn", "选": "xuǎn", "关": "guān", "太阳": "tài yáng", "而": "ér", "亮": "liàng", "我家": "wǒ jiā", "体": "tǐ", "风": "fēng", "每个": "měi gè", "白了": "bái le", "刮": "guā", "图": "tú", "鸡": "jī", "十一": "shí yī", "蛋": "dàn", "糕": "gāo", "打算": "dǎ suàn", "相": "xiàng", "经": "jīng", "聊": "liáo", "服务": "fú wù", "员": "yuán", "双": "shuāng", "鞋": "xié", "朵": "duo", "耳": "ěr", "熊猫": "xióng māo", "眼": "yǎn", "睛": "jīng", "五个": "wǔ gè", "帮我": "bāng wǒ", "几只": "jǐ zhī", "哭": "kū", "三个": "sān gè", "四只": "sì zhī", "可爱": "kě ài", "下个月": "xià gè yuè", "阿姨": "ā yí", "叔叔": "shū shu", "月亮": "yuè liang", "要不要": "yào bu yào", "常用": "cháng yòng", "程": "chéng", "将": "jiāng", "学好": "xué hǎo", "于": "yú", "个人": "gè rén", "算": "suàn", "英": "yīng", "通": "tōng", "去哪儿": "qù nǎr", "道": "dào", "暖": "nuǎn", "小明": "Xiǎo míng", "老虎": "lǎo hǔ", "千万": "qiān wàn", "巧": "qiǎo", "已": "yǐ", "店员": "diàn yuán", "定": "dìng", "空": "kōng", "猴子": "hóu zi", "标准": "biāo zhǔn", "关了": "guān le", "健": "jiàn", "连": "lián", "好吃极了": "hǎo chī jí le", "排": "pái", "给我": "gěi wǒ", "几条": "jǐ tiáo", "听懂": "tīng dǒng", "男孩": "nán hái", "女孩": "nǚ hái", "月月": "Yuè yue", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "明明": "Míng ming", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "星星": "Xīng xing", "考考你": "kǎo kao nǐ", "龙": "lóng", "灰姑娘": "huī gū niang", "后妈": "hòu mā", "仙女": "xiān nǚ", "王子": "wáng zǐ", "弟": "dì", "玛丽": "Mǎ lì", "大卫": "Dà wèi", "兔": "tù", "小鸭子": "xiǎo yā zi", "老爷爷": "lǎo yé ye", "白雪公主": "bái xuě gōng zhǔ", "丑小鸭": "chǒu xiǎo yā", "天鹅": "tiān é", "鸭爸爸": "yā bà ba", "鸭妈妈": "yā mā ma", "大鸭子": "dà yā zi", "怎": "zěn", "骆驼": "luò tuo", "蝴蝶": "hú dié", "蚂蚁": "mǎ yǐ", "蜜蜂": "mì fēng", "做什么": "zuò shén me", "画儿": "huàr", "胖老虎": "pàng lǎo hǔ", "瘦老虎": "shòu lǎo hǔ", "在这": "zài zhè", "买了": "mǎi le", "再来": "zài lái", "运": "yùn", "每个人": "měi gè rén", "玩儿": "wánr", "护士叔叔": "hù shi shū shu", "给你": "gěi nǐ", "小蜥蜴": "xiǎo xī yì", "小蜈蚣": "xiǎo wú gōng", "己": "jǐ", "真好吃": "zhēn hǎo chī", "买的": "mǎi de", "刮风了": "guā fēng le", "裙": "qún", "长长": "cháng cháng", "在这里": "zài zhè lǐ", "大明": "Dà míng", "狐狸": "hú li", "公鸡医生": "gōng jī yī shēng", "最喜欢": "zuì xǐ huan", "午": "wǔ", "兔子": "tù zi", "候": "hòu", "太小": "tài xiǎo", "熊猫宝宝": "xióng māo bǎo bao", "叶公": "Yè gōng", "哥": "gē", "小红": "Xiǎo hóng", "白阿姨": "Bái ā yí", "我想": "wǒ xiǎng", "去哪儿了": "qù nǎ r le", "我喜欢": "wǒ xǐ huan", "我最喜欢": "wǒ zuì xǐ huan", "六条": "liù tiáo", "阿宝": "Ā bǎo", "特": "tè", "阿": "Ā", "我觉得": "wǒ jué de", "告": "gào", "力": "lì", "杰克": "Jié kè", "暖和了": "nuǎn huo le", "不刮风了": "bù guā fēng le", "筷": "kuài", "惯": "guàn", "针": "zhēn", "给我们": "gěi wǒ men", "什么运动": "shén me yùn dòng", "诉": "su", "告诉老师": "gào su lǎo shī", "音": "yīn", "这张": "zhè zhāng", "两张": "liǎng zhāng", "这双鞋": "zhè shuāng xié", "聪": "cōng", "小力": "Xiǎo lì",
      "他数学好极了": "tā shù xué hǎo jí le", "他数学": "tā shù xué", "数学": "shù xué", "数学题": "shù xué tí", "数学比赛": "shù xué bǐ sài", "数青蛙": "shǔ qīng wā", "青蛙": "qīng wā", "极了": "jí le", "好极了": "hǎo jí le", "极": "jí", "容易": "róng yì", "太容易了": "tài róng yì le", "不太容易": "bú tài róng yì", "容": "róng", "易": "yì", "刚才": "gāng cái", "刚": "gāng", "才": "cái", "讲": "jiǎng", "讲明白": "jiǎng míng bai", "明白": "míng bai", "骑": "qí", "骑得": "qí de", "希望": "xī wàng", "希": "xī", "望": "wàng", "参加": "cān jiā", "参": "cān", "万": "wàn", "加": "jiā", "减": "jiǎn", "自行车": "zì xíng chē", "骑自行车": "qí zì xíng chē", "比赛": "bǐ sài", "赛": "sài", "比": "bǐ",
      "一万": "yí wàn", "两万": "liǎng wàn", "两千": "liǎng qiān", "一千": "yì qiān", "一百": "yì bǎi", "三百": "sān bǎi", "七百": "qī bǎi", "二百": "èr bǎi", "十万": "shí wàn", "一百万": "yì bǎi wàn", "一千万": "yì qiān wàn", "二十二万": "èr shí èr wàn", "二百二十": "èr bǎi èr shí", "两千二百": "liǎng qiān èr bǎi", "两万两千": "liǎng wàn liǎng qiān", "一万一千七百": "yí wàn yì qiān qī bǎi", "等于": "děng yú", "多少": "duō shao", "二": "èr", "十": "shí", "四": "sì", "五": "wǔ", "六": "liù", "七": "qī", "八": "bā", "九": "jiǔ", "三": "sān", "零": "líng", "千": "qiān", "百": "bǎi",
      "我考考你": "wǒ kǎo kao nǐ", "考考": "kǎo kao", "考什么": "kǎo shén me", "告诉": "gào su", "难题": "nán tí", "而且": "ér qiě", "能讲": "néng jiǎng", "都会": "dōu huì", "不会做": "bú huì zuò", "做的": "zuò de", "常常": "cháng cháng", "运动": "yùn dòng", "将来": "jiāng lái", "哥哥": "gē ge", "学数学": "xué shù xué", "聪明": "cōng ming",
      "一只": "yì zhī", "两只": "liǎng zhī", "三只": "sān zhī", "只": "zhī", "张嘴": "zhāng zuǐ", "一张嘴": "yì zhāng zuǐ", "张": "zhāng", "嘴": "zuǐ", "条": "tiáo", "腿": "tuǐ", "条腿": "tiáo tuǐ", "眼睛": "yǎn jing", "扑通": "pū tōng", "一声": "yì shēng", "跳下水": "tiào xià shuǐ", "水": "shuǐ", "青": "qīng", "蛙": "wā",
      "上午": "shàng wǔ", "下午": "xià wǔ", "上课": "shàng kè", "上数学课": "shàng shù xué kè", "课": "kè", "体育": "tǐ yù", "音乐": "yīn yuè", "英语": "Yīng yǔ", "画画儿": "huà huà r", "星期一": "xīng qī yī", "星期二": "xīng qī èr", "星期三": "xīng qī sān", "星期四": "xīng qī sì", "星期五": "xīng qī wǔ",
      "蛋糕": "dàn gāo", "外面": "wài miàn", "裙子": "qún zi", "姐姐": "jiě jie", "冷": "lěng", "好吃": "hǎo chī", "短短的": "duǎn duǎn de", "长长的": "cháng cháng de", "暖和": "nuǎn huo", "打针": "dǎ zhēn", "刮风": "guā fēng", "空调": "kōng tiáo", "洗手间": "xǐ shǒu jiān", "健康": "jiàn kāng", "休息": "xiū xi", "照张相": "zhào zhāng xiàng", "怎么玩儿": "zěn me wán r", "地图": "dì tú", "巧克力": "qiǎo kè lì", "准时": "zhǔn shí", "一定": "yí dìng", "一双": "yì shuāng", "筷子": "kuài zi", "包子": "bāo zi", "一次": "yí cì", "不用": "bú yòng", "多么": "duō me", "晴天": "qíng tiān", "写汉字": "xiě Hàn zì", "听说": "tīng shuō", "耳朵": "ěr duo", "得": "de", "一会儿": "yí huì r", "离开": "lí kāi", "尝": "cháng", "送": "sòng",
      "读一读": "dú yi dú", "短文": "duǎn wén", "算一算": "suàn yi suàn", "玩一玩": "wán yi wán", "练一练": "liàn yi liàn", "连一连": "lián yi lián", "说一说": "shuō yi shuō", "选一选": "xuǎn yi xuǎn", "听一听": "tīng yi tīng", "排一排": "pái yi pái", "组句": "zǔ jù",
    },
    cast: {
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: "../_cast/assets/img/face-yueyue.webp", voice: "zh-CN-XiaoyiNeural" },
      mingming: { zh: "明明", vi: "Minh Minh", image: "../_cast/assets/img/face-yct-mingming.webp", voice: "zh-CN-YunxiaNeural" },
      didi: { zh: "弟弟", vi: "Em trai", image: "../_cast/assets/img/face-yct-didi.webp", voice: "zh-CN-YunxiaNeural" },
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: "../_cast/assets/img/face-xingxing.webp", voice: "zh-CN-YunxiaNeural" },
    },
    lessons: [
      {
        id: "1", time: "读一读", zh: "我考考你", tone: "wǒ kǎo kao nǐ", title: "Tớ đố cậu", say: "一万加两千减三百是多少？", place: "Ngoài hành lang, Nguyệt Nguyệt đố Minh Minh một phép tính. Sao bạn ấy lại vội đi tìm cô giáo?", image: img("scene-1"), book: "Sách trang 13 và 14",
        dialogue: [["yueyue", "我考考你。", "Tớ đố cậu nhé."], ["mingming", "考什么？", "Đố gì?"], ["yueyue", "一万加两千减三百是多少？", "Mười nghìn cộng hai nghìn trừ ba trăm là bao nhiêu?"], ["mingming", "太容易了，是一万一千七百。", "Dễ quá, là mười một nghìn bảy trăm."], ["yueyue", "你真聪明！我去告诉老师。", "Cậu thông minh thật! Tớ đi nói với cô giáo."], ["mingming", "告诉老师？", "Nói với cô giáo á?"], ["yueyue", "老师不知道，刚才问我们。", "Cô giáo không biết, vừa nãy cô hỏi chúng tớ."], ["mingming", "老师不知道？！", "Cô giáo mà không biết á?!"]],
        words: [
          w("容易", "róngyì", "tính từ", "dễ", "easy", "dung dị", "w-rongyi", [["很容易", "rất dễ"], ["汉语很容易学。", "Tiếng Trung rất dễ học."]]),
          w("刚才", "gāngcái", "danh từ", "vừa nãy, lúc nãy", "just now", "cương tài", "w-gangcai", [["刚才的问题", "câu hỏi vừa nãy"], ["你刚才去哪儿了？", "Vừa nãy bạn đi đâu thế?"]]),
          w("万", "wàn", "số từ", "vạn, mười nghìn", "ten thousand", "vạn", "w-wan", [["一万", "mười nghìn"], ["两万", "hai mươi nghìn"]], "Tiếng Việt đếm theo nghìn, tiếng Trung đếm theo vạn: 10.000 là 一万."),
          w("加", "jiā", "động từ", "cộng, thêm", "add, plus", "gia", "w-jia", [["三加二是五。", "Ba cộng hai là năm."]]),
          w("减", "jiǎn", "động từ", "trừ, bớt", "subtract, minus", "giảm", "w-jian", [["三减二是一。", "Ba trừ hai là một."]]),
        ],
        grammar: [
          { title: "……加……减……是多少？: làm tính bằng tiếng Trung", formula: ["一万", "加", "两千", "减", "三百", "是", "多少"], image: img("w-jia"), vi: "Đọc phép tính theo thứ tự như khi viết: 加 là cộng, 减 là trừ. Dấu bằng đọc là 是 hoặc 等于. Hỏi kết quả bằng 多少.",
            arrows: [{ from: "一万加两千是一万两千。", to: "一万加两千是多少？", why: "Thay kết quả bằng 多少 để hỏi." }, { from: "8加2是10。", to: "8加2等于10。", why: "等于: bằng, dùng được như 是." }, { from: "十千加两千。", to: "一万加两千。", why: "10.000 là 一万, không nói 十千.", fix: true }],
            ex: [["一万加两千减三百是多少？", "Mười nghìn cộng hai nghìn trừ ba trăm là bao nhiêu?"]], build: [["一万", "mười nghìn"], ["加两千", "cộng hai nghìn"], ["减三百", "trừ ba trăm"], ["是多少？", "là bao nhiêu?"]], buildVi: "Mười nghìn cộng hai nghìn trừ ba trăm là bao nhiêu?" },
          { title: "刚才: vừa nãy", formula: ["老师", "刚才", "问", "我们"], image: img("w-gangcai"), vi: "刚才 chỉ lúc vừa qua. Nó đứng trước hoặc sau người, nhưng luôn đứng trước động từ.",
            arrows: [{ from: "老师问我们刚才。", to: "老师刚才问我们。", why: "刚才 đứng trước động từ, không đứng cuối câu như “vừa nãy” tiếng Việt.", fix: true }, { from: "你去哪儿了？", to: "你刚才去哪儿了？", why: "Thêm 刚才: hỏi đúng lúc vừa nãy." }, { from: "你刚才去哪儿了？", to: "刚才你去哪儿了？", why: "Để 刚才 lên đầu câu cũng đúng." }],
            ex: [["刚才的问题很容易。", "Câu hỏi vừa nãy rất dễ."]] },
        ],
        sums: first,
        pairTitle: "Một bạn nói từ, một bạn ghép cụm", pairNote: "Trò của sách: một bạn đọc một từ mới, bạn kia nói ngay một cụm có từ đó. Đổi vai sau năm từ. Câu trả lời ở đây chỉ là ví dụ.",
        pair: [["容易", "dễ"], ["汉语很容易学。", "Tiếng Trung rất dễ học."], ["刚才", "vừa nãy"], ["你刚才去哪儿了？", "Vừa nãy bạn đi đâu thế?"], ["加", "cộng"], ["三加二是五。", "Ba cộng hai là năm."]],
        strokes: ["万", "加", "才"],
      },
      {
        id: "2", time: "短文", zh: "我有一个哥哥", tone: "wǒ yǒu yí gè gē ge", title: "Anh trai giỏi toán", say: "他数学好极了。", place: "Em trai đang bí một bài toán. Anh trai giảng một lúc là hiểu. Nhưng em có môn khác giỏi hơn anh!", image: img("scene-2"), book: "Sách trang 13 và 15", letter: "Đọc bài nói ngắn của em trai. Chạm vào từng câu để nghe. Câu hỏi của sách: 弟弟骑自行车骑得怎么样？",
        dialogue: [["didi", "我有一个哥哥，他数学好极了。", "Tớ có một anh trai, anh ấy giỏi toán cực kỳ."], ["didi", "我不会做的难题，他都会做，而且能讲明白。", "Bài khó tớ không làm được, anh ấy đều làm được, mà còn giảng rất rõ."], ["didi", "他常常参加数学比赛。", "Anh ấy hay tham gia thi toán."], ["didi", "我不喜欢学数学，我喜欢运动。", "Tớ không thích học toán, tớ thích thể thao."], ["didi", "我骑自行车骑得好极了。", "Tớ đạp xe giỏi cực kỳ."], ["didi", "我希望将来参加自行车比赛。", "Tớ hy vọng sau này được thi đua xe đạp."]],
        words: [
          w("数学", "shùxué", "danh từ", "môn toán", "maths", "số học", "w-shuxue", [["数学题", "bài toán"], ["数学比赛", "cuộc thi toán"]]),
          w("极了", "jíle", "phó từ", "cực kỳ, … lắm", "extremely", "cực liễu", "w-jile", [["好极了", "tốt cực kỳ"], ["聪明极了", "thông minh cực kỳ"]], "Luôn đứng sau tính từ."),
          w("讲", "jiǎng", "động từ", "giảng, kể", "explain, tell", "giảng", "w-jiang", [["讲数学题", "giảng bài toán"]]),
          w("明白", "míngbai", "động từ, tính từ", "hiểu; rõ ràng", "understand; clear", "minh bạch", "w-mingbai", [["明白了", "hiểu rồi"], ["讲明白", "giảng cho rõ"]]),
          w("参加", "cānjiā", "động từ", "tham gia", "take part in", "tham gia", "w-canjia", [["参加比赛", "tham gia thi đấu"]]),
          w("比赛", "bǐsài", "danh từ, động từ", "cuộc thi; thi đấu", "competition; to compete", "tỉ trại", "w-bisai", [["自行车比赛", "cuộc đua xe đạp"], ["我们比赛吧！", "Mình thi nhé!"]]),
          w("骑", "qí", "động từ", "cưỡi, đi (xe đạp)", "ride", "kỵ", "w-qi", [["骑自行车", "đi xe đạp"]]),
          w("自行车", "zìxíngchē", "danh từ", "xe đạp", "bike", "tự hành xa", "w-zixingche", [["我的自行车", "xe đạp của tớ"]]),
          w("希望", "xīwàng", "động từ, danh từ", "hy vọng, mong", "hope", "hy vọng", "w-xiwang", [["有希望", "có hy vọng"], ["我希望去中国学习。", "Tớ mong được sang Trung Quốc học."]]),
        ],
        grammar: [
          { title: "……极了: … cực kỳ", formula: ["他数学", "好", "极了"], image: img("w-jile"), vi: "Khen hoặc chê hết mức: tính từ + 极了. Đã có 极了 thì không dùng 很 nữa.",
            arrows: [{ from: "他数学很好。", to: "他数学好极了。", why: "Bỏ 很, thêm 极了 vào sau: mạnh hơn nhiều." }, { from: "他数学极了好。", to: "他数学好极了。", why: "极了 đứng sau tính từ.", fix: true }, { from: "他数学很好极了。", to: "他数学好极了。", why: "Không dùng 很 cùng với 极了.", fix: true }],
            ex: [["蛋糕好吃极了。", "Bánh ngọt ngon cực kỳ."], ["外面冷极了。", "Bên ngoài lạnh cực kỳ."]], build: [["他", "anh ấy"], ["数学", "môn toán"], ["好极了。", "giỏi cực kỳ"]], buildVi: "Anh ấy giỏi toán cực kỳ." },
          { title: "能讲明白: giảng cho rõ", formula: ["他", "能", "讲", "明白"], image: img("w-jiang"), vi: "Động từ + kết quả: 讲 là giảng, 明白 là kết quả: người nghe hiểu. Giống 听懂, 看见, 做完.",
            arrows: [{ from: "他能讲。", to: "他能讲明白。", why: "Thêm 明白: giảng xong là hiểu." }, { from: "他能明白讲。", to: "他能讲明白。", why: "Việc làm trước, kết quả sau.", fix: true }, { from: "他讲明白了。", to: "他没讲明白。", why: "没: giảng rồi mà chưa rõ." }],
            ex: [["他能讲明白。", "Anh ấy giảng rất rõ."], ["老师，我明白了！", "Cô ơi, em hiểu rồi ạ!"]] },
          { title: "骑自行车骑得……: làm việc gì giỏi thế nào", formula: ["我", "骑自行车", "骑", "得", "好极了"], image: img("w-qi"), vi: "Có đồ vật đi sau động từ thì phải nói động từ hai lần: 骑自行车 + 骑得 + thế nào.",
            arrows: [{ from: "我骑得好极了。", to: "我骑自行车骑得好极了。", why: "Nói rõ là đi xe đạp thì nhắc lại 骑." }, { from: "我骑自行车得好极了。", to: "我骑自行车骑得好极了。", why: "得 phải đứng ngay sau động từ.", fix: true }, { from: "我骑自行车骑得好极了。", to: "你骑自行车骑得怎么样？", why: "Thay phần cuối bằng 怎么样 để hỏi." }],
            ex: [["我骑自行车骑得好极了。", "Tớ đạp xe giỏi cực kỳ."]] },
        ],
        pairTitle: "Môn yêu thích của bạn", pairNote: "Hai câu hỏi của sách: bạn thích môn nào nhất, bạn giỏi môn thể thao nào? Câu trả lời ở đây chỉ là ví dụ.",
        pair: [["你最喜欢上什么课？", "Bạn thích học môn gì nhất?"], ["我最喜欢上音乐课。", "Tớ thích học nhạc nhất."], ["你喜欢什么运动？", "Bạn thích môn thể thao nào?"], ["我喜欢游泳，我游得好极了。", "Tớ thích bơi, tớ bơi giỏi cực kỳ."], ["你想参加比赛吗？", "Bạn có muốn đi thi không?"], ["想，我希望将来参加游泳比赛。", "Có, tớ mong sau này được đi thi bơi."]],
        strokes: ["自", "行", "车"],
      },
      {
        id: "3", time: "算一算", zh: "8加2等于多少", tone: "bā jiā èr děng yú duō shao", title: "Tính trên lá sen", say: "8加2等于多少？", place: "Mèo in dấu chân có số, chuột con đứng nhìn. Đọc số lớn, rồi giải chín phép tính.", image: img("scene-3"), book: "Sách trang 16 và 17", words: [], grammar: [], strokes: ["比", "千"],
        paws, sums,
        match: { zh: "连一连", vi: "Nối cho đủ câu với 极了", note: "Đọc từng từ, chọn phần sau hợp nhất. Có vài từ nối được nhiều cách, ví dụ chị cũng có thể 漂亮极了; hãy chọn sao cho cả năm câu đều dùng hết.",
          bank: [["A", null, "聪明极了", "thông minh cực kỳ"], ["B", null, "好吃极了", "ngon cực kỳ"], ["C", null, "冷极了", "lạnh cực kỳ"], ["D", null, "漂亮极了", "đẹp cực kỳ"], ["E", null, "难极了", "khó cực kỳ"]],
          items: [pick("蛋糕___。", "B", "Bánh ngọt ngon cực kỳ.", "好吃 dùng cho đồ ăn."), pick("姐姐___。", "A", "Chị gái thông minh cực kỳ.", "聪明 dùng cho người."), pick("外面___。", "C", "Bên ngoài lạnh cực kỳ.", "冷: thời tiết lạnh."), pick("数学___。", "E", "Toán khó cực kỳ.", "难: khó."), pick("裙子___。", "D", "Váy đẹp cực kỳ.", "漂亮: đẹp.")] },
      },
      {
        id: "4", time: "玩一玩", zh: "数青蛙", tone: "shǔ qīng wā", title: "Đếm ếch", say: "一只青蛙一张嘴，两只眼睛四条腿，扑通一声跳下水。", place: "Ếch nhảy xuống nước, cả lớp đếm miệng, mắt và chân. Sau đó tự xếp thời khóa biểu mình thích.", image: img("scene-4"), book: "Sách trang 17 và 18", words: [], grammar: [], strokes: ["水", "只"],
        song: { zh: "数青蛙", vi: "Bài vè: Đếm ếch", image: img("song-frogs"), act: "张嘴: chỉ miệng. 眼睛: chỉ mắt. 腿: vỗ đùi. 扑通: nhún một cái cho mỗi con ếch.", note: "Mỗi bạn trong nhóm đọc một câu. Ai đọc sai thì cả nhóm đọc lại từ đầu.",
          lines: [["一只青蛙一张嘴，", "một con ếch một cái miệng,"], ["两只眼睛四条腿，", "hai con mắt bốn cái chân,"], ["扑通一声跳下水。", "tõm một tiếng nhảy xuống nước."], ["两只青蛙两张嘴，", "hai con ếch hai cái miệng,"], ["四只眼睛八条腿，", "bốn con mắt tám cái chân,"], ["扑通扑通跳下水。", "tõm tõm nhảy xuống nước."], ["三只青蛙三张嘴，", "ba con ếch ba cái miệng,"], ["六只眼睛十二条腿，", "sáu con mắt mười hai cái chân,"], ["扑通扑通扑通跳下水。", "tõm tõm tõm nhảy xuống nước."]] },
        week: { days, half, subjects },
      },
      {
        id: "5", time: "练一练", zh: "我明白了", tone: "wǒ míng bai le", title: "Làm bài trong sách", say: "老师，我明白了！", place: "Nhảy qua những chiếc lá cuối cùng: nghe ba câu chọn một, điền từ và ghép câu.", image: img("scene-5"), book: "Sách trang 19 và 20", words: [], grammar: [], strokes: ["白"],
        hear3: { items: [
          { image: img("test-1"), o: ["我给哥哥打了一个电话。", "五个减两个，是三个。", "那个孩子的头发短短的。"], vi: ["Tớ gọi điện cho anh trai.", "Năm cái bớt hai cái, là ba cái.", "Tóc bạn nhỏ kia ngắn ngắn."], a: "B", why: "Bạn gái đang đếm ngón tay." },
          { image: img("test-2"), o: ["这个很容易，我告诉你怎么玩儿。", "这张地图我看不懂，你来看看？", "桌子上的书是你的吗？"], vi: ["Cái này dễ lắm, tôi chỉ bạn cách chơi.", "Bản đồ này tôi xem không hiểu, bạn xem giúp nhé?", "Sách trên bàn là của bạn à?"], a: "A", why: "Cô ấy đang ngồi trước bàn cờ." },
          { image: img("test-3"), o: ["她今天穿的裙子漂亮极了！", "不刮风了，天气暖和了。", "这双鞋太小了，不舒服。"], vi: ["Chiếc váy hôm nay bạn ấy mặc đẹp cực kỳ!", "Hết gió rồi, trời ấm lên rồi.", "Đôi giày này nhỏ quá, khó chịu."], a: "A", why: "Bạn gái mặc váy hoa." },
          { image: img("test-4"), o: ["姐姐今天买的巧克力真好吃！", "阿姨，能帮我们照张相吗？", "刚才打针的时候我没有哭。"], vi: ["Sô-cô-la hôm nay chị mua ngon thật!", "Cô ơi, cô chụp giúp chúng cháu một tấm ảnh được không ạ?", "Lúc nãy tiêm, tớ không khóc."], a: "C", why: "Bạn gái đang được tiêm: 打针." },
          { image: img("test-5"), o: ["你把空调关了吧。", "我们经常用汉语聊天。", "她希望自己越来越聪明。"], vi: ["Bạn tắt điều hòa đi.", "Chúng tớ hay nói chuyện bằng tiếng Trung.", "Bạn ấy mong mình ngày càng thông minh."], a: "C", why: "Bạn gái nhắm mắt, chắp tay ước: 希望." },
          { image: img("test-6"), o: ["每个人都希望自己健康。", "请问，男洗手间在哪里？", "我们在这里休息一会儿吧。"], vi: ["Ai cũng mong mình khỏe mạnh.", "Xin hỏi, nhà vệ sinh nam ở đâu ạ?", "Mình nghỉ ở đây một lát nhé."], a: "B", why: "Hình là biển nhà vệ sinh nam." },
        ] },
        gaps: [
          { lines: [["xingxing", "听说你买了只小白兔？"], ["yueyue", "对，它耳朵长长的，可爱___，有时间去我家看看吧。"]], o: ["极了", "很", "多么"], a: "极了", vi: "Nghe nói bạn mua một con thỏ trắng? Đúng thế, tai nó dài dài, đáng yêu cực kỳ, rảnh thì đến nhà tớ xem nhé." },
          { lines: [["xingxing", "一定要记得下个月6号的游泳比赛。"], ["yueyue", "好的，我会准时___的。"]], o: ["离开", "打算", "参加"], a: "参加", vi: "Nhớ cuộc thi bơi ngày 6 tháng sau nhé. Được, tớ sẽ tham gia đúng giờ." },
          { lines: [["xingxing", "谢谢，我___了。"], ["yueyue", "不客气，以后有问题再来问我。"]], o: ["明白", "习惯", "觉得"], a: "明白", vi: "Cảm ơn, tớ hiểu rồi. Không có gì, sau này có gì cứ hỏi tớ." },
          { lines: [["xingxing", "服务员，请给我们加一双___。"], ["yueyue", "好的，没问题。"]], o: ["包子", "筷子", "鸡蛋"], a: "筷子", vi: "Cô phục vụ ơi, cho chúng tôi thêm một đôi đũa. Vâng, không vấn đề gì ạ." },
          { lines: [["xingxing", "这个题要不要再给你___一次？"], ["yueyue", "不用了，我已经会了，谢谢！"]], o: ["送", "讲", "尝"], a: "讲", vi: "Có cần giảng lại bài này cho cậu lần nữa không? Không cần đâu, tớ biết làm rồi, cảm ơn!" },
        ],
        compose: [
          { w: ["是", "个", "晴天", "希望", "明天", "我"], a: ["我希望明天是个晴天。"], vi: "Tớ mong ngày mai trời nắng." },
          { w: ["骑自行车", "我", "得", "特别", "好", "骑"], a: ["我骑自行车骑得特别好。"], vi: "Tớ đạp xe đặc biệt giỏi." },
          { w: ["哪儿", "你", "去", "了", "刚才"], a: ["刚才你去哪儿了？", "你刚才去哪儿了？"], vi: "Vừa nãy bạn đi đâu thế?" },
          { w: ["觉得", "我", "写汉字", "不太容易"], a: ["我觉得写汉字不太容易。"], vi: "Tớ thấy viết chữ Hán không dễ lắm." },
          { w: ["参加", "我", "不", "足球", "明天", "比赛", "的"], a: ["我不参加明天的足球比赛。", "明天的足球比赛我不参加。"], vi: "Tớ không tham gia trận bóng đá ngày mai." },
        ],
        tricky: [["r", "róngyì", "r uốn lưỡi, rung nhẹ, giọng đi lên. Đừng đọc thành “d” hay “z”.", "容易"], ["q", "qí", "q: lưỡi dẹt sau răng dưới, bật hơi mạnh, giọng đi lên.", "骑"], ["z", "zìxíngchē", "z đọc thẳng lưỡi, không bật hơi. ch thì uốn lưỡi và bật hơi.", "自行车"], ["c", "cānjiā", "c thẳng lưỡi, bật hơi. Cả hai giọng cao và bằng.", "参加"]],
      },
    ],
    walk: { intro: "Nhảy qua sáu chiếc lá sen. Nói đúng câu thì hoa sen nở.", got: "Hoa nở rồi!", all: "Sáu bông sen đều nở. 好极了！", some: "Đã nở {n} bông sen. Nhảy thêm một vòng cho đủ sáu nhé.",
      stops: [
        { time: "1", vi: "Nói với bạn: tớ đố cậu nhé.", a: "我考考你。", o: ["你考考我。", "我告诉你。"] }, { time: "2", vi: "Hỏi: 8 cộng 2 bằng bao nhiêu?", a: "8加2等于多少？", o: ["8减2等于多少？", "8加2等于什么？"] }, { time: "3", vi: "Khen anh ấy giỏi toán cực kỳ.", a: "他数学好极了。", o: ["他数学极了好。", "他数学很好极了。"] },
        { time: "4", vi: "Anh ấy giảng rất rõ.", a: "他能讲明白。", o: ["他能明白讲。", "他不能讲明白。"] }, { time: "5", vi: "Khoe bạn đạp xe giỏi cực kỳ.", a: "我骑自行车骑得好极了。", o: ["我骑自行车得好极了。", "我骑得自行车好极了。"] }, { time: "6", vi: "Nói điều bạn mong: sau này được đi thi.", a: "我希望将来参加比赛。", o: ["我刚才参加比赛。", "我参加希望将来比赛。"] },
      ] },
    cando: [["Đọc số lớn và làm tính", "一万加两千减三百是多少？"], ["Khen cực kỳ", "他数学好极了。"], ["Nói giảng cho rõ", "他能讲明白。"], ["Khoe việc mình làm giỏi", "我骑自行车骑得好极了。"], ["Nói điều mình mong", "我希望将来参加自行车比赛。"]],
    questions: [
      mc("1", "一万加两千减三百是多少？", "一万一千七百", ["一万两千三百", "九千七百"]), mc("1", "老师刚才做什么了？", "问我们", ["告诉我们", "考考老师"], "老师不知道，刚才问我们。"), or("1", "Xếp câu: Vừa nãy bạn đi đâu thế?", ["你", "刚才", "去", "哪儿了？"]), tf("1", "10.000 đọc là 十千.", "Sai", "10.000 là 一万."), li("1", "容易", "容易", ["刚才", "聪明"]), tn("1", "刚才", "gāngcái", ["gángcái", "gāngcāi"]),
      mc("2", "弟弟骑自行车骑得怎么样？", "骑得好极了。", ["骑得不太好。", "他不会骑。"]), mc("2", "谁常常参加数学比赛？", "哥哥", ["弟弟", "老师"]), or("2", "Xếp câu: Anh ấy giỏi toán cực kỳ.", ["他", "数学", "好", "极了。"]), or("2", "Xếp câu: Tớ đạp xe giỏi cực kỳ.", ["我", "骑自行车", "骑得", "好极了。"]), tf("2", "弟弟喜欢学数学。", "Sai", "我不喜欢学数学，我喜欢运动。"), li("2", "希望", "希望", ["参加", "比赛"]), tn("2", "明白", "míngbai", ["mīngbai", "míngbái"]),
      mc("3", "22000 đọc là gì?", "两万两千", ["二十二千", "二十二万"]), mc("3", "89加多少等于99？", "十", ["十一", "一百"]), mc("3", "Một triệu đọc là gì?", "一百万", ["一千万", "十万"]), mc("3", "蛋糕___。", "好吃极了", ["冷极了", "聪明极了"]), li("3", "减", "减", ["加", "万"]),
      mc("4", "三只青蛙有几条腿？", "十二条", ["六条", "八条"], "六只眼睛十二条腿。"), mc("4", "两只青蛙有几只眼睛？", "四只", ["两只", "八只"]), tf("4", "两只青蛙两张嘴: hai con ếch hai cái miệng.", "Đúng"), or("4", "Xếp câu: hai con mắt bốn cái chân", ["两只", "眼睛", "四条", "腿"]), li("4", "青蛙", "青蛙", ["眼睛", "自行车"]),
      mc("5", "好的，我会准时___的。", "参加", ["离开", "打算"]), mc("5", "请给我们加一双___。", "筷子", ["包子", "鸡蛋"]), or("5", "Xếp câu: Tớ mong ngày mai trời nắng.", ["我", "希望", "明天", "是个晴天。"]), or("5", "Xếp câu: Tớ thấy viết chữ Hán không dễ lắm.", ["我", "觉得", "写汉字", "不太容易。"]), tf("5", "这个题要不要再给你讲一次？ là đề nghị giảng lại bài.", "Đúng", "讲一次: giảng một lần."),
    ],
    /* what the unit's games say (play.js): the frogs, the paw prints, the sums, the timetable */
    extraSay: ["数青蛙", "算一算", "好极了！", ...verses.flat(), ...paws.map((p) => p[1]), ...[...first, ...sums].flatMap((s) => [s.q, s.a, ...(s.steps || [])]), ...days.flatMap((d) => half.map((h) => `${d[0]}${h[0]}，`)), ...subjects.map((s) => `我想上${s[0]}课。`)],
  };
})();
