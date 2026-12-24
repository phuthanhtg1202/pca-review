/* YCT 1 (YCT标准教程 1), Lesson 6: 你的个子真高！ All content of the review page and the presentation. Source: book pages 24–28,
   test scripts and answers on pages 61–62. For children of about 6 to 10.
   window.PCA_KID draws the child used by the body game, the song and the "describe a friend" maker (review page and presentation). */
(() => {
  /* a child drawn in code: o = { h: "low" for short, eye/ear/nose: "xiao" for small, hair: "duan" for short, hl: [parts to light up] }.
     Every part is a <g data-part> so a tap can name it: toufa tou yanjing erduo bizi zuiba shou jianbang xigai jiao */
  window.PCA_KID = (o = {}) => {
    const tall = o.h !== "low", top = tall ? 14 : 66, cy = top + 50, hip = top + 178, foot = 298, knee = (hip + foot) / 2, hl = new Set(o.hl || []);
    const big = (k) => o[k] !== "xiao", er = big("ear") ? [12, 18] : [7, 10], ey = big("eye") ? 9 : 4.5, no = big("nose") ? 7.5 : 3.8, long = o.hair !== "duan";
    const skin = o.skin || "#f2c9a0", hairC = o.hairC || "#2f221b", shirt = o.shirt || "#d9822b", pants = "#0d2b52";
    const g = (k, inner) => `<g class="kp${hl.has(k) ? " is-hl" : ""}" data-part="${k}">${inner}</g>`;
    const two = (f) => f(-1) + f(1);
    return `<svg class="kid" viewBox="0 0 200 320" role="img" aria-label="${o.label || "Một bạn nhỏ"}">
      <ellipse cx="100" cy="${foot + 8}" rx="62" ry="7" fill="rgba(13,43,82,.12)"/>
      ${two((s) => `<rect x="${100 + s * 13 - 9}" y="${hip}" width="18" height="${foot - hip - 4}" rx="7" fill="${pants}"/>`)}
      ${g("xigai", two((s) => `<circle cx="${100 + s * 13}" cy="${knee}" r="10" fill="#1b4377"/>`))}
      ${g("jiao", two((s) => `<ellipse cx="${100 + s * 17}" cy="${foot + 2}" rx="16" ry="8" fill="#d23b41"/>`))}
      <rect x="64" y="${top + 94}" width="72" height="${hip - top - 88}" rx="20" fill="${shirt}"/>
      ${two((s) => `<path d="M${100 + s * 33} ${top + 108}L${100 + s * 55} ${top + 166}" stroke="${shirt}" stroke-width="15" stroke-linecap="round"/>`)}
      ${g("jianbang", two((s) => `<circle cx="${100 + s * 31}" cy="${top + 104}" r="13" fill="${shirt}"/>`))}
      ${g("shou", two((s) => `<circle cx="${100 + s * 56}" cy="${top + 172}" r="12" fill="${skin}"/>`))}
      ${long ? g("toufa", `<path d="M55 ${cy}Q50 ${cy - 54} 100 ${cy - 52}Q150 ${cy - 54} 145 ${cy}L150 ${cy + 74}Q131 ${cy + 84} 128 ${cy + 58}L72 ${cy + 58}Q69 ${cy + 84} 50 ${cy + 74}Z" fill="${hairC}"/>`) : ""}
      <rect x="91" y="${cy + 36}" width="18" height="18" fill="${skin}"/>
      ${g("erduo", two((s) => `<ellipse cx="${100 + s * 44}" cy="${cy + 4}" rx="${er[0]}" ry="${er[1]}" fill="${skin}" stroke="#d39a74" stroke-width="2"/>`))}
      ${g("tou", `<circle cx="100" cy="${cy}" r="44" fill="${skin}"/>`)}
      ${g("toufa", `<path d="M56 ${cy - 4}Q58 ${cy - 52} 100 ${cy - 50}Q142 ${cy - 52} 144 ${cy - 4}Q124 ${cy - 26} 100 ${cy - 22}Q76 ${cy - 26} 56 ${cy - 4}Z" fill="${hairC}"/>`)}
      ${g("yanjing", two((s) => `<circle cx="${100 + s * 16}" cy="${cy + 2}" r="${ey}" fill="#10233d"/><circle cx="${100 + s * 16 + ey * .3}" cy="${cy + 2 - ey * .35}" r="${ey * .32}" fill="#fff"/>`))}
      ${two((s) => `<circle cx="${100 + s * 27}" cy="${cy + 20}" r="6" fill="#f4a3a0" opacity=".6"/>`)}
      ${g("bizi", `<ellipse cx="100" cy="${cy + 14}" rx="${no}" ry="${no * .8}" fill="#e0a07a"/>`)}
      ${g("zuiba", `<path d="M87 ${cy + 26}Q100 ${cy + 38} 113 ${cy + 26}" fill="none" stroke="transparent" stroke-width="14"/><path d="M87 ${cy + 26}Q100 ${cy + 38} 113 ${cy + 26}" fill="none" stroke="#b0413e" stroke-width="4" stroke-linecap="round"/>`)}
    </svg>`;
  };

  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "yct1-lesson6-tall", course: "YCT 1", lesson: "Bài 6",
      title: "你的个子真高！", titlePy: "nǐ de gèzi zhēn gāo", titleVi: "Bạn cao thật đấy!",
      hero: "你的个子真高！", heroPy: "nǐ de gè zi zhēn gāo", line: "Ở cổng sở thú có một cây thước đo thật cao. Ai cao, ai thấp, ai có cái mũi dài nhất? Cùng đo nào!",
      about: "Gọi tên tóc, mắt, mũi, tai, tay; tả to, nhỏ, dài với 很 và 不; khen bạn với 真. Trang làm theo một buổi đi sở thú: mỗi phần là một vạch trên cây thước đo, có hình người tự vẽ để chạm, bài hát, truyện nòng nọc tìm mẹ và bản trình chiếu. Màu xanh trời, vàng hươu cao cổ và cam.",
      theme: "#1d5fa8", navLabel: "Các vạch thước đo", startLabel: "Vào sở thú",
      home: "../../index.html",
    },
    design: { concept: "a sunny safari zoo with a giant height chart at the gate; the landing is the chart itself, where the little sister, Yueyue, the teacher, the elephant and the giraffe each have a mark", navigation: "a yellow measuring tape across the top; each part is a giraffe spot on it, the open one turns orange", signature: "a child drawn in code: tap a part to hear its name, play 'point to the right place', light up the song, and dress up a friend to describe", fonts: ["Coiny", "LXGW WenKai GB", "Andika"], palette: ["#1d5fa8", "#0d2b52", "#e5f0fb", "#f6c445", "#d9822b", "#4caf6a"] },
    hero: { image: img("hero"), focus: "50% 35%" },

    lexicon: {
      /* earlier lessons */ "睛": "jing", "子": "zi", "朵": "duo", "准": "zhǔn", "同学": "tóng xué", "再见": "zài jiàn", "好": "hǎo", "妈": "mā", "学": "xué", "老": "lǎo", "师": "shī", "再": "zài", "见": "jiàn", "一": "yī", "没": "méi", "点": "diǎn", "作": "zuò", "读": "dú", "唱": "chàng", "对": "duì", "月": "yuè", "同学们": "tóng xué men", "游": "yóu", "教": "jiào", "身": "shēn", "画": "huà", "位": "wèi", "发": "fā", "个子高": "gè zi gāo",
      "你的": "nǐ de", "个子": "gè zi", "个": "gè", "真": "zhēn", "高": "gāo", "妹妹": "mèi mei", "眼睛": "yǎn jing", "很": "hěn", "小": "xiǎo", "头发": "tóu fa", "头": "tóu",
      "鼻子": "bí zi", "耳朵": "ěr duo", "耳": "ěr", "手": "shǒu", "大": "dà", "长": "cháng", "不": "bù", "不大": "bú dà", "不是": "bú shì", "这": "zhè", "是": "shì",
      "我": "wǒ", "你": "nǐ", "的": "de", "他": "tā", "她": "tā", "谁": "shéi", "吗": "ma", "哥哥": "gē ge", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù",
      "肩膀": "jiān bǎng", "膝盖": "xī gài", "脚": "jiǎo", "嘴巴": "zuǐ ba", "和": "hé", "身体": "shēn tǐ", "部位": "bù wèi",
      "我们": "wǒ men", "你们": "nǐ men", "们": "men", "妈妈": "mā ma", "有": "yǒu", "四": "sì", "条": "tiáo", "腿": "tuǐ", "没有": "méi yǒu", "尾巴": "wěi ba", "爱": "ài",
      "小蝌蚪": "xiǎo kē dǒu", "找": "zhǎo", "鸭子": "yā zi", "鱼": "yú", "乌龟": "wū guī", "青蛙": "qīng wā",
      "老师": "lǎo shī", "星星": "Xīng xing", "月月": "Yuè yue",
      "学一学": "xué yi xué", "读一读": "dú yi dú", "唱一唱": "chàng yi chàng", "练一练": "liàn yi liàn", "画一画": "huà yi huà", "复习": "fù xí", "游戏": "yóu xì", "作业": "zuò yè", "对不对": "duì bu duì",
    },

    cast: {
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: face("xingxing"), voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: face("yueyue"), voice: "zh-CN-XiaoyiNeural" },
      teacher: { zh: "老师", vi: "cô giáo", image: face("yct-teacher"), voice: "zh-CN-XiaoxiaoNeural" },
      gege: { zh: "哥哥", vi: "anh trai", image: img("face-gege"), voice: "zh-CN-YunxiaNeural" },
      daxiang: { zh: "大象", vi: "chú voi", image: img("face-daxiang"), voice: "zh-CN-YunxiaNeural" },
      changjinglu: { zh: "长颈鹿", vi: "hươu cao cổ", image: img("face-changjinglu"), voice: "zh-CN-XiaoyiNeural" },
      kedou: { zh: "小蝌蚪", vi: "các bạn nòng nọc", image: img("face-kedou"), voice: "zh-CN-XiaoyiNeural" },
      yazi: { zh: "鸭子", vi: "vịt mẹ", image: img("face-yazi"), voice: "zh-CN-XiaoxiaoNeural" },
      yu: { zh: "鱼", vi: "bác cá", image: img("face-yu"), voice: "zh-CN-YunxiaNeural" },
      wugui: { zh: "乌龟", vi: "bác rùa", image: img("face-wugui"), voice: "zh-CN-YunxiaNeural" },
      qingwa: { zh: "青蛙", vi: "ếch mẹ", image: img("face-qingwa"), voice: "zh-CN-XiaoxiaoNeural" },
    },

    /* the parts the drawn child can name: [word, part key, Vietnamese, from the word list (true) or from the song] */
    body: [["头发", "toufa", "tóc", true], ["眼睛", "yanjing", "mắt", true], ["鼻子", "bizi", "mũi", true], ["耳朵", "erduo", "tai", true], ["手", "shou", "tay", true],
      ["头", "tou", "đầu"], ["肩膀", "jianbang", "vai"], ["膝盖", "xigai", "đầu gối"], ["脚", "jiao", "bàn chân"], ["嘴巴", "zuiba", "miệng"]],

    /* the landing's height chart: [who, height in %, sentence, Vietnamese] */
    ruler: [["妹妹", 14, "妹妹的个子不高。", "Em gái không cao."], ["月月", 34, "月月的个子不高。", "Nguyệt Nguyệt không cao."], ["老师", 52, "老师的个子很高。", "Cô giáo cao."],
      ["大象", 72, "大象的个子很高。", "Chú voi cao."], ["长颈鹿", 96, "长颈鹿的个子真高！", "Hươu cao cổ cao thật đấy!"]],

    /* Let's draw: the friend maker. Each row: key, word, the two choices [value, said with 很/不, Vietnamese] */
    draw: [
      ["h", "个子", [["gao", "个子很高", "cao"], ["low", "个子不高", "không cao"]]],
      ["eye", "眼睛", [["da", "眼睛很大", "mắt to"], ["xiao", "眼睛很小", "mắt nhỏ"]]],
      ["ear", "耳朵", [["da", "耳朵很大", "tai to"], ["xiao", "耳朵很小", "tai nhỏ"]]],
      ["hair", "头发", [["chang", "头发很长", "tóc dài"], ["duan", "头发不长", "tóc không dài"]]],
      ["nose", "鼻子", [["da", "鼻子很大", "mũi to"], ["xiao", "鼻子很小", "mũi nhỏ"]]],
    ],

    lessons: [
      {
        id: "1", time: "学一学", zh: "这是我的眼睛", tone: "zhè shì wǒ de yǎn jing", title: "Chỉ đúng chỗ!", say: "这是我的眼睛。",
        place: "Trong nhà gương của sở thú, Nguyệt Nguyệt và Tinh Tinh chỉ vào mình và nói tên từng chỗ.", image: img("scene-1"), book: "Sách trang 24",
        dialogue: [
          ["yueyue", "这是我的眼睛。", "Đây là mắt của tớ."],
          ["xingxing", "这是我的耳朵。", "Đây là tai của tớ."],
          ["yueyue", "这是我的头发。", "Đây là tóc của tớ."],
          ["xingxing", "这是我的手！", "Đây là tay của tớ!"],
        ],
        words: [
          { zh: "头发", py: "tóufa", pos: "danh từ", vi: "tóc", en: "hair", hv: "đầu phát", image: img("w-toufa"), ex: [["这是我的头发。", "Đây là tóc của tớ."]], note: "Chữ 发 đọc nhẹ." },
          { zh: "眼睛", py: "yǎnjing", pos: "danh từ", vi: "mắt", en: "eye", hv: "nhãn tình", image: img("w-yanjing"), ex: [["这是我的眼睛。", "Đây là mắt của tớ."]], note: "Chữ 睛 đọc nhẹ." },
          { zh: "鼻子", py: "bízi", pos: "danh từ", vi: "mũi", en: "nose", hv: "tị tử", image: img("w-bizi"), ex: [["大象的鼻子很长。", "Mũi voi rất dài."]], note: "Chữ 子 đọc nhẹ." },
          { zh: "耳朵", py: "ěrduo", pos: "danh từ", vi: "tai", en: "ear", hv: "nhĩ đóa", image: img("w-erduo"), ex: [["这是我的耳朵。", "Đây là tai của tớ."]], note: "Chữ 朵 đọc nhẹ." },
          { zh: "手", py: "shǒu", pos: "danh từ", vi: "tay, bàn tay", en: "hand", hv: "thủ", image: img("w-shou"), ex: [["这是我的手！", "Đây là tay của tớ!"]] },
          { zh: "的", py: "de", pos: "trợ từ", vi: "của (đứng giữa người và đồ của người đó)", en: "possessive word", hv: "đích", image: img("w-de"), ex: [["妹妹的眼睛", "mắt của em gái"]], note: "Đọc nhẹ và ngắn." },
        ],
        grammar: [
          { title: "我的 + bộ phận: … của tớ", formula: ["我", "的", "眼睛"], image: img("w-de"),
            vi: "Tiếng Việt nói “mắt của tớ”. Tiếng Trung nói ngược lại: người trước, rồi 的, rồi đến bộ phận.",
            arrows: [
              { from: "眼睛的我", to: "我的眼睛", why: "Người (我) đứng trước, 的 ở giữa.", fix: true },
              { from: "我的眼睛", to: "妹妹的眼睛", why: "Đổi 我 thành người khác." },
              { from: "我的手", to: "这是我的手。", why: "Thêm 这是 vào đầu: Đây là tay của tớ." },
            ],
            ex: [["这是我的耳朵。", "Đây là tai của tớ."]],
            build: [["这", "đây"], ["是", "là"], ["我的", "của tớ"], ["耳朵。", "tai"]], buildVi: "Đây là tai của tớ." },
        ],
        strokes: ["手", "头"],
      },
      {
        id: "2", time: "读一读 1", zh: "妹妹的眼睛很小", tone: "mèi mei de yǎn jing hěn xiǎo", title: "Em gái bé xíu", say: "妹妹的眼睛很小。",
        place: "Anh trai nằm bên nôi, kể cho Nguyệt Nguyệt nghe về em gái mới sinh.", image: img("scene-2"), book: "Sách trang 25",
        dialogue: [
          ["gege", "妹妹的眼睛很小，耳朵很小，手不大，头发不长。", "Mắt em gái nhỏ, tai nhỏ, tay không to, tóc không dài."],
          ["yueyue", "妹妹的眼睛大吗？", "Mắt em gái có to không?"],
          ["gege", "不大，很小。", "Không to, nhỏ lắm."],
          ["yueyue", "头发长吗？", "Tóc có dài không?"],
          ["gege", "头发不长。", "Tóc không dài."],
        ],
        words: [
          { zh: "小", py: "xiǎo", pos: "tính từ", vi: "nhỏ, bé", en: "small", hv: "tiểu", image: img("w-xiao"), ex: [["很小", "rất nhỏ"]] },
          { zh: "大", py: "dà", pos: "tính từ", vi: "to, lớn", en: "big", hv: "đại", image: img("w-da"), ex: [["很大", "rất to"]] },
          { zh: "长", py: "cháng", pos: "tính từ", vi: "dài", en: "long", hv: "trường", image: img("w-chang"), ex: [["不长", "không dài"]] },
        ],
        grammar: [
          { title: "Bộ phận + 很 + to, nhỏ, dài", formula: ["眼睛", "很", "小"], image: img("w-xiao"),
            vi: "Bộ phận đứng trước, rồi 很, rồi tính từ. 很 nghĩa là “rất”, đọc nhẹ thôi.",
            arrows: [
              { from: "眼睛小很", to: "眼睛很小", why: "很 đứng trước 小.", fix: true },
              { from: "眼睛很小", to: "耳朵很小", why: "Đổi bộ phận." },
              { from: "耳朵很小", to: "耳朵很大", why: "Đổi tính từ: nhỏ thành to." },
            ],
            ex: [["妹妹的眼睛很小。", "Mắt em gái rất nhỏ."]],
            build: [["妹妹的", "của em gái"], ["眼睛", "mắt"], ["很", "rất"], ["小。", "nhỏ"]], buildVi: "Mắt em gái rất nhỏ." },
          { title: "不 + tính từ: không to, không dài", formula: ["头发", "不", "长"], image: img("w-chang"),
            vi: "Muốn nói “không”, thay 很 bằng 不.",
            arrows: [
              { from: "头发很长", to: "头发不长", why: "很 thành 不: tóc không dài." },
              { from: "不长头发", to: "头发不长", why: "不 đứng ngay trước 长.", fix: true },
              { from: "手很大", to: "手不大", why: "不大 đọc là bú dà." },
            ],
            ex: [["手不大，头发不长。", "Tay không to, tóc không dài."]] },
          { title: "Hỏi với 吗: … có … không?", formula: ["眼睛", "大", "吗？"], image: img("scene-2"),
            vi: "Câu tả thêm 吗 ở cuối là thành câu hỏi. Khi hỏi thì bỏ 很 đi.",
            arrows: [
              { from: "妹妹的眼睛大。", to: "妹妹的眼睛大吗？", why: "Thêm 吗 vào cuối câu." },
              { from: "头发长吗？", to: "头发不长。", why: "Trả lời: 很长 hoặc 不长." },
              { from: "吗头发长？", to: "头发长吗？", why: "吗 luôn đứng cuối câu.", fix: true },
            ],
            ex: [["妹妹的眼睛大吗？", "Mắt em gái có to không?"]] },
        ],
        strokes: ["小", "大", "长"],
      },
      {
        id: "3", time: "读一读 2", zh: "你的个子真高", tone: "nǐ de gè zi zhēn gāo", title: "Ai cao, ai mũi dài?", say: "你的个子真高！",
        place: "Ở sở thú, chú voi ngẩng lên nhìn hươu cao cổ, còn hươu cao cổ cúi xuống nhìn cái mũi của chú voi.", image: img("scene-3"), book: "Sách trang 25 và 26",
        dialogue: [
          ["daxiang", "你的个子真高！", "Bạn cao thật đấy!"],
          ["changjinglu", "你的鼻子真长！", "Mũi bạn dài thật đấy!"],
          ["teacher", "谁的个子高？", "Ai cao?"],
          ["yueyue", "长颈鹿的个子高。", "Hươu cao cổ cao."],
          ["teacher", "谁的鼻子长？", "Mũi ai dài?"],
          ["xingxing", "大象的鼻子长。", "Mũi voi dài."],
        ],
        words: [
          { zh: "个子", py: "gèzi", pos: "danh từ", vi: "dáng người, chiều cao (của người)", en: "height", hv: "cá tử", image: img("w-gezi"), ex: [["个子很高", "người cao"]], note: "Chữ 子 đọc nhẹ." },
          { zh: "真", py: "zhēn", pos: "phó từ", vi: "thật (là), quá", en: "really", hv: "chân", image: img("w-zhen"), ex: [["真长", "dài thật"]] },
          { zh: "高", py: "gāo", pos: "tính từ", vi: "cao", en: "tall", hv: "cao", image: img("w-gao"), ex: [["真高", "cao thật"]] },
        ],
        grammar: [
          { title: "真 + tính từ: … thật đấy!", formula: ["个子", "真", "高！"], image: img("w-zhen"),
            vi: "真 đứng ở chỗ của 很, nhưng nghe ngạc nhiên hơn, như “thật là … !”. Hay dùng để khen bạn.",
            arrows: [
              { from: "你的个子很高。", to: "你的个子真高！", why: "很 thành 真: ngạc nhiên hơn." },
              { from: "你的个子高真！", to: "你的个子真高！", why: "真 đứng trước 高.", fix: true },
              { from: "你的个子真高！", to: "你的鼻子真长！", why: "Hươu cao cổ khen lại chú voi." },
            ],
            ex: [["你的鼻子真长！", "Mũi bạn dài thật đấy!"]],
            build: [["你的", "của bạn"], ["个子", "dáng người"], ["真", "thật"], ["高！", "cao"]], buildVi: "Bạn cao thật đấy!" },
          { title: "谁的 … ? Của ai?", formula: ["谁", "的", "个子", "高？"], image: img("scene-3"),
            vi: "谁 là “ai”. Muốn trả lời thì thay 谁 bằng tên.",
            arrows: [
              { from: "谁的个子高？", to: "长颈鹿的个子高。", why: "Thay 谁 bằng 长颈鹿." },
              { from: "谁的鼻子长？", to: "大象的鼻子长。", why: "Mũi voi dài." },
              { from: "的谁鼻子长？", to: "谁的鼻子长？", why: "谁 trước, 的 sau.", fix: true },
            ],
            ex: [["谁的个子高？", "Ai cao?"]] },
        ],
        pairTitle: "Hai bạn một cặp: khen nhau với 很 và 真",
        pairNote: "Như trong sách: nói ít nhất hai câu về bạn ngồi cạnh, có 很 và có 真.",
        pair: [["你的眼睛很大！", "Mắt bạn to quá!"], ["你的头发真长！", "Tóc bạn dài thật!"], ["你的手很小。", "Tay bạn nhỏ."], ["你的个子真高！", "Bạn cao thật đấy!"]],
        strokes: ["高", "个"],
      },
      {
        id: "4", time: "唱一唱", zh: "身体部位", tone: "shēn tǐ bù wèi", title: "Hát và kể chuyện", say: "头、肩膀、膝盖、脚。",
        place: "Cả lớp đứng dậy hát bài 身体部位 và chạm tay đúng chỗ, rồi nghe truyện nòng nọc đi tìm mẹ.", image: img("scene-4"), book: "Sách trang 26 và 27",
        song: {
          zh: "身体部位", vi: "Các bộ phận cơ thể",
          lines: [["头、肩膀、膝盖、脚、膝盖、脚，", "Đầu, vai, đầu gối, chân, đầu gối, chân,"], ["头、肩膀、膝盖、脚、膝盖、脚。", "Đầu, vai, đầu gối, chân, đầu gối, chân."],
            ["眼睛、耳朵、嘴巴和鼻子，", "Mắt, tai, miệng và mũi,"], ["头、肩膀、膝盖、脚、膝盖、脚。", "Đầu, vai, đầu gối, chân, đầu gối, chân."]],
        },
        storyTitle: "小蝌蚪找妈妈", storyVi: "Nòng nọc tìm mẹ",
        /* the mini story, page 27: four pictures, each with its lines of the dialogue below */
        story: [{ image: img("story-1"), n: 2, vi: "Gặp vịt mẹ" }, { image: img("story-2"), n: 2, vi: "Gặp bác cá" }, { image: img("story-3"), n: 2, vi: "Gặp bác rùa" }, { image: img("story-4"), n: 3, vi: "Gặp ếch mẹ" }],
        dialogue: [
          ["kedou", "你是我们的妈妈吗？", "Bác là mẹ của chúng cháu phải không?"],
          ["yazi", "我不是。你们的妈妈眼睛很大。", "Không phải đâu. Mẹ các cháu mắt to lắm."],
          ["kedou", "你是我们的妈妈吗？", "Bác là mẹ của chúng cháu phải không?"],
          ["yu", "我不是。你们的妈妈有四条腿。", "Không phải đâu. Mẹ các cháu có bốn cái chân."],
          ["kedou", "你是我们的妈妈吗？", "Bác là mẹ của chúng cháu phải không?"],
          ["wugui", "我不是。你们的妈妈没有尾巴。", "Không phải đâu. Mẹ các cháu không có đuôi."],
          ["kedou", "你是我们的妈妈吗？", "Bác là mẹ của chúng cháu phải không?"],
          ["qingwa", "我是你们的妈妈。我爱你们。", "Mẹ là mẹ của các con đây. Mẹ yêu các con."],
          ["kedou", "妈妈！妈妈！", "Mẹ ơi! Mẹ ơi!"],
        ],
        words: [],
        grammar: [
          { title: "我们的, 你们的: của chúng tớ, của các bạn", formula: ["你们", "的", "妈妈"], image: img("story-4"),
            vi: "们 đứng sau 我, 你 khi nói về nhiều người. Nòng nọc rất đông, nên nói 我们.",
            arrows: [
              { from: "我的妈妈", to: "我们的妈妈", why: "Nhiều bạn nòng nọc: 我们." },
              { from: "你是我们的妈妈吗？", to: "我不是。", why: "Vịt, cá, rùa đều đáp: 我不是。" },
              { from: "你们妈妈的", to: "你们的妈妈", why: "的 đứng giữa.", fix: true },
            ],
            ex: [["我是你们的妈妈。", "Mẹ là mẹ của các con."]] },
        ],
        strokes: ["耳"],
      },
      {
        id: "5", time: "练一练", zh: "对不对", tone: "duì bu duì", title: "Làm bài trong sách", say: "这是我的耳朵。",
        place: "Làm lại bài kiểm tra trong sách: nghe rồi nhìn hình, đọc rồi chọn hình, và luyện mấy âm khó của bài.", image: img("scene-5"), book: "Sách trang 28",
        words: [], grammar: [],
        /* page 28: 1–4 listen, true or false (scripts and answers, pages 61–62); 5–8 read and pick the picture */
        test: [
          { kind: "listen", say: "眼睛", image: img("test-1"), a: "Đúng", vi: "mắt", why: "Trong hình là một con mắt." },
          { kind: "listen", say: "头发", image: img("test-2"), a: "Sai", vi: "tóc", why: "Chú trong hình không có tóc." },
          { kind: "listen", say: "手", image: img("test-3"), a: "Đúng", vi: "tay", why: "Trong hình là hai bàn tay." },
          { kind: "listen", say: "鼻子", image: img("test-4"), a: "Sai", vi: "mũi", why: "Đây là hai cái tai thỏ, không phải mũi." },
          { kind: "pick", say: "我的鼻子很长。", a: "A", vi: "Mũi tớ rất dài.", why: "Chú voi có cái mũi dài." },
          { kind: "pick", say: "她的头发很长。", a: "D", vi: "Tóc bạn ấy rất dài.", why: "Bạn gái chống cằm có tóc dài." },
          { kind: "pick", say: "他的个子不高。", a: "C", vi: "Bạn ấy không cao.", why: "Bạn trai nhón chân mà vẫn chưa tới hộp thư." },
          { kind: "pick", say: "这是我的耳朵。", a: "B", vi: "Đây là tai của tớ.", why: "Bạn trai đang chỉ vào hai tai mình." },
        ],
        pics: [["A", img("test-a"), "chú voi"], ["B", img("test-b"), "bạn trai chỉ vào tai"], ["C", img("test-c"), "bạn trai nhón chân bên hộp thư"], ["D", img("test-d"), "bạn gái tóc dài chống cằm"]],
        tricky: [
          ["zh", "zhēn", "Cong lưỡi, gần “tr” tiếng Việt, không bật hơi.", "真"],
          ["ch", "cháng", "Cong lưỡi như zh nhưng bật hơi mạnh.", "长"],
          ["sh", "shǒu", "Cong lưỡi, gần “s” của miền Nam.", "手"],
          ["er", "ěrduo", "Đọc “ơ” rồi cong lưỡi lên ngay.", "耳朵"],
          ["j", "yǎnjing", "Gần “ch” tiếng Việt, môi dẹt, không bật hơi.", "眼睛"],
          ["ao", "gāo", "Đọc liền “a” sang “o”, như “ao” tiếng Việt nhưng tròn môi hơn.", "高"],
        ],
        strokes: [],
      },
    ],

    walk: {
      intro: "Đi một vòng sở thú cùng Nguyệt Nguyệt. Mỗi câu đúng được tô một đốm vàng trên cổ hươu cao cổ.",
      got: "Đúng rồi, thêm một đốm vàng!",
      stops: [
        { time: "Cổng sở thú", vi: "Bạn mới cao hơn Nguyệt Nguyệt cả cái đầu. Khen bạn ấy thế nào?", a: "你的个子真高！", o: ["你的个子不高。", "你的鼻子真长！"] },
        { time: "Chuồng voi", vi: "Chú voi có cái mũi dài ơi là dài. Nói gì với chú voi?", a: "你的鼻子真长！", o: ["你的耳朵很小。", "你的个子真高！"] },
        { time: "Nhà em bé", vi: "Em gái mới sinh, mắt nhỏ xíu. Kể thế nào?", a: "妹妹的眼睛很小。", o: ["妹妹的眼睛很大。", "妹妹的头发很长。"] },
        { time: "Hồ nước", vi: "Nòng nọc gặp con ếch, muốn hỏi có phải mẹ không.", a: "你是我们的妈妈吗？", o: ["我是你们的妈妈。", "我不是。"] },
        { time: "Lá sen", vi: "Ếch mẹ trả lời các con thế nào?", a: "我是你们的妈妈。", o: ["我不是。", "你是我们的妈妈吗？"] },
        { time: "Nhà gương", vi: "Chỉ vào tai mình và nói:", a: "这是我的耳朵。", o: ["这是我的手。", "这是我的眼睛。"] },
      ],
      all: "Sáu đốm vàng đã đủ. Hươu cao cổ cảm ơn bạn!",
      some: "Được {n} đốm vàng. Đi lại một vòng để tô đủ sáu đốm nhé.",
    },

    cando: [
      ["Gọi tên tóc, mắt, mũi, tai, tay.", "头发、眼睛、鼻子、耳朵、手"],
      ["Chỉ vào mình và nói: đây là … của tớ.", "这是我的耳朵。"],
      ["Tả to, nhỏ, dài với 很 và 不.", "妹妹的眼睛很小。"],
      ["Khen bạn với 真.", "你的个子真高！"],
      ["Hát bài 身体部位 và chạm đúng chỗ.", "头、肩膀、膝盖、脚。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Chữ nào là “mắt”?", a: "眼睛", o: ["耳朵", "鼻子"] },
      { id: "q2", l: 1, mode: "listen", say: "耳朵", q: "Nghe và chọn từ đúng.", a: "耳朵", o: ["头发", "手"] },
      { id: "q3", l: 1, mode: "tone", say: "鼻子", q: "Nghe và chọn pinyin đúng.", a: "bízi", o: ["bìzi", "bǐzi"] },
      { id: "q4", l: 1, mode: "order", q: "Đây là tay của tớ.", a: ["这", "是", "我的", "手。"] },
      { id: "q5", l: 1, mode: "tf", q: "头发 là “tóc”.", a: "Đúng" },

      { id: "q6", l: 2, mode: "mc", q: "Em gái có đôi mắt nhỏ xíu. Câu nào đúng?", a: "妹妹的眼睛很小。", o: ["妹妹的眼睛很大。", "妹妹的头发很长。"] },
      { id: "q7", l: 2, mode: "listen", say: "头发不长。", q: "Nghe và chọn nghĩa đúng.", a: "Tóc không dài.", o: ["Tóc rất dài.", "Tay không to."] },
      { id: "q8", l: 2, mode: "order", q: "Tay không to.", a: ["手", "不", "大。"] },
      { id: "q9", l: 2, mode: "tone", say: "不大", q: "Nghe và chọn pinyin đúng.", a: "búdà", o: ["bùdà", "bùdǎ"], why: "Trước thanh 4, 不 đọc thành bú." },
      { id: "q10", l: 2, mode: "mc", q: "Muốn hỏi “Mắt em gái có to không?”, nói thế nào?", a: "妹妹的眼睛大吗？", o: ["妹妹的眼睛大。", "吗妹妹的眼睛大？"], why: "吗 đứng cuối câu." },

      { id: "q11", l: 3, mode: "mc", q: "Hươu cao cổ nói gì với chú voi?", a: "你的鼻子真长！", o: ["你的个子真高！", "你的眼睛很小。"] },
      { id: "q12", l: 3, mode: "mc", q: "Chú voi nói gì với hươu cao cổ?", a: "你的个子真高！", o: ["你的鼻子真长！", "你的头发不长。"] },
      { id: "q13", l: 3, mode: "listen", say: "谁的个子高？", q: "Nghe và chọn nghĩa đúng.", a: "Ai cao?", o: ["Mũi ai dài?", "Bạn cao thật đấy!"] },
      { id: "q14", l: 3, mode: "tone", say: "个子", q: "Nghe và chọn pinyin đúng.", a: "gèzi", o: ["gēzi", "gězi"] },
      { id: "q15", l: 3, mode: "order", q: "Bạn cao thật đấy!", a: ["你的", "个子", "真", "高！"] },

      { id: "q16", l: 4, mode: "mc", q: "Trong bài hát, 肩膀 là gì?", a: "vai", o: ["đầu gối", "bàn chân"] },
      { id: "q17", l: 4, mode: "listen", say: "膝盖", q: "Nghe và chọn nghĩa đúng.", a: "đầu gối", o: ["vai", "miệng"] },
      { id: "q18", l: 4, mode: "mc", q: "Mẹ của các bạn nòng nọc là con gì?", a: "con ếch", o: ["con vịt", "con rùa"] },
      { id: "q19", l: 4, mode: "tf", q: "Bác rùa nói: 我是你们的妈妈。", a: "Sai", why: "Bác rùa nói 我不是。 Ếch mới là mẹ." },
      { id: "q20", l: 4, mode: "order", q: "Mẹ yêu các con.", a: ["我", "爱", "你们。"] },

      { id: "q21", l: 5, mode: "listen", say: "眼睛", q: "Nghe và chọn chữ đúng.", a: "眼睛", o: ["耳朵", "头发"] },
      { id: "q22", l: 5, mode: "mc", q: "Bạn trai chỉ vào hai tai mình. Câu nào hợp?", a: "这是我的耳朵。", o: ["这是我的手。", "我的鼻子很长。"] },
      { id: "q23", l: 5, mode: "tf", q: "Chú voi nói: 我的鼻子很长。 Câu này hợp với chú voi.", a: "Đúng", why: "Mũi voi dài thật." },
      { id: "q24", l: 5, mode: "mc", q: "她的头发很长。 Câu này nói về ai?", a: "bạn gái tóc dài", o: ["bạn trai tóc ngắn", "chú voi mũi dài"] },
    ],

    /* read aloud by the height chart, the body game, the song, the friend maker and the book's test */
    extraSay: ["妹妹的个子不高。", "月月的个子不高。", "老师的个子很高。", "大象的个子很高。", "长颈鹿的个子真高！",
      "头", "肩膀", "膝盖", "脚", "嘴巴", "头、肩膀、膝盖、脚、膝盖、脚，", "头、肩膀、膝盖、脚、膝盖、脚。", "眼睛、耳朵、嘴巴和鼻子，", "身体部位", "小蝌蚪找妈妈",
      "他的个子很高", "他的个子不高", "她的个子很高", "她的个子不高", "眼睛很大", "眼睛很小", "耳朵很大", "耳朵很小", "头发很长", "头发不长", "鼻子很大", "鼻子很小",
      "眼睛", "头发", "手", "鼻子", "我的鼻子很长。", "她的头发很长。", "他的个子不高。", "这是我的耳朵。"],
  };
})();
