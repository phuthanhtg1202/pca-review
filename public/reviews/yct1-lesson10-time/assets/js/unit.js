/* YCT 1 (YCT标准教程 1), Lesson 10: 现在几点？ All content of the review page and the presentation. Source: book pages 44–48,
   test scripts and answers on pages 61–62. For children of about 6 to 10.
   From the book: key sentences, the words 现在 点 分 见 早上 太早了 明天, both "Let's read" talks, the pair-work times, "I am the clock",
   the three writing lines with 起床 and 去学校, the mini story's four places, the song 现在几点？ and the test.
   Written for this page: Xingxing who cannot read Earth clocks, the extra lines of each talk, 两点, the times of the mini story
   (read from its pictures; the North Pole time is made up), the clock game, the live world clocks, the questions and every Vietnamese line.
   window.PCA_CLOCK draws a clock in code and says a time in Chinese, for the review page and the presentation. */
(() => {
  const HOUR = ["十二", "一", "两", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"], ONE = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
  const num = (n) => (n < 10 ? ONE[n] : (n < 20 ? "" : ONE[(n / 10) | 0]) + "十" + ONE[n % 10]);
  /* h 0–23 or 1–12, m 0–59: ["十一点", "十分"]; o'clock has no minute piece */
  const parts = (h, m) => [`${HOUR[h % 12]}点`, ...(m ? [`${num(m)}分`] : [])];
  const say = (h, m) => parts(h, m).join("");
  const hm = (h, m) => `${h % 12 || 12}:${String(m).padStart(2, "0")}`;
  /* a brass clock: o = { nums, size class, hot: colour of the minute hand, tilt } */
  const draw = (h, m, o = {}) => { const ink = o.ink || "#161a46", hot = o.hot || "#e0532f", face = o.face || "#fffaf0", rim = o.rim || "#d9a12b";
    const p = (a, r) => `${(100 + r * Math.sin(a)).toFixed(1)} ${(100 - r * Math.cos(a)).toFixed(1)}`;
    const marks = Array.from({ length: 60 }, (_, i) => (i % 5 ? (o.fine === false ? "" : `<path d="M${p(i * Math.PI / 30, 84)}L${p(i * Math.PI / 30, 88)}" stroke="${ink}" stroke-opacity=".35" stroke-width="1.6"/>`) : "")).join("");
    const nums = Array.from({ length: 12 }, (_, i) => { const a = (i + 1) * Math.PI / 6, [x, y] = p(a, 70).split(" "); return o.nums === false ? `<circle cx="${x}" cy="${y}" r="5" fill="${ink}"/>` : `<text x="${x}" y="${(+y + 7.5).toFixed(1)}" font-family="Rowdies, Arial Rounded MT Bold, Arial, sans-serif" font-weight="700" font-size="20" text-anchor="middle" fill="${ink}">${i + 1}</text>`; }).join("");
    return `<svg class="clock${o.cls ? ` ${o.cls}` : ""}" viewBox="0 0 200 200" role="img" aria-label="${hm(h, m)}"${o.tilt ? ` style="transform:rotate(${o.tilt}deg)"` : ""}><circle cx="100" cy="100" r="95" fill="${rim}"/><circle cx="100" cy="100" r="86" fill="${face}"/>${marks}${nums}
      <g stroke-linecap="round"><path class="ck-h" d="M100 100V56" stroke="${ink}" stroke-width="10" transform="rotate(${((h % 12) * 30 + m / 2).toFixed(1)} 100 100)"/><path class="ck-m" d="M100 100V30" stroke="${hot}" stroke-width="6" transform="rotate(${m * 6} 100 100)"/></g><circle cx="100" cy="100" r="8" fill="${ink}"/><circle cx="100" cy="100" r="3" fill="${rim}"/></svg>`; };
  /* the time right now in a place: [h, m] */
  const now = (zone) => { const d = new Date(); if (!zone) return [d.getHours(), d.getMinutes()]; try { const f = new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(d); return [+f.find((x) => x.type === "hour").value, +f.find((x) => x.type === "minute").value]; } catch { return [d.getHours(), d.getMinutes()]; } };
  /* "I am the clock": a child whose short arm is the hour hand and long arm the minute hand; and a torn calendar page */
  const stick = (h, m) => { const a = ((h % 12) * 30 + m / 2) * Math.PI / 180, b = m * 6 * Math.PI / 180, end = (x, r) => [100 + r * Math.sin(x), 104 - r * Math.cos(x)].map((v) => v.toFixed(1));
    const arm = (x, r, c) => { const [ex, ey] = end(x, r); return `<path d="M100 104L${ex} ${ey}" stroke="${c}" stroke-width="11" stroke-linecap="round"/><circle cx="${ex}" cy="${ey}" r="9" fill="#f2c9a0"/>`; };
    return `<svg class="stick" viewBox="0 0 200 230" role="img" aria-label="${hm(h, m)}"><circle cx="100" cy="104" r="92" fill="none" stroke="#d9a12b" stroke-width="5" stroke-dasharray="3 12" stroke-linecap="round"/>
      ${Array.from({ length: 12 }, (_, i) => { const [x, y] = end((i + 1) * Math.PI / 6, 84); return `<text x="${x}" y="${+y + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="#3f4fb0">${i + 1}</text>`; }).join("")}
      <rect x="82" y="112" width="36" height="66" rx="14" fill="#e0532f"/><path d="M90 176V222M110 176V222" stroke="#161a46" stroke-width="12" stroke-linecap="round"/>
      ${arm(a, 46, "#161a46")}${arm(b, 74, "#e0532f")}<circle cx="100" cy="86" r="24" fill="#f2c9a0"/><path d="M76 82Q78 56 100 58Q122 56 124 82Q112 70 100 72Q88 70 76 82Z" fill="#2f221b"/><circle cx="92" cy="88" r="3" fill="#161a46"/><circle cx="108" cy="88" r="3" fill="#161a46"/><path d="M92 97Q100 103 108 97" stroke="#b0413e" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`; };
  const cal = (d) => `<span class="cal"><i></i><b>${d}</b></span>`;
  window.PCA_CLOCK = { draw, parts, say, hm, now, stick, cal };

  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  /* every hour and minute piece can be heard on its own: the clock game and the live clocks say 现在 + hour + minute */
  const pieces = ["现在", ...HOUR.slice(1).map((h) => `${h}点`), ...Array.from({ length: 59 }, (_, i) => `${num(i + 1)}分`), "北京", "纽约", "悉尼", "越南"];
  window.PCA_UNIT = {
    meta: {
      id: "yct1-lesson10-time", course: "YCT 1", lesson: "Bài 10",
      title: "现在几点？", titlePy: "xiàn zài jǐ diǎn", titleVi: "Bây giờ là mấy giờ?",
      hero: "现在几点？", heroPy: "xiàn zài jǐ diǎn", line: "Hành tinh của Tinh Tinh không có đồng hồ. Nguyệt Nguyệt dạy bạn ấy xem giờ của Trái Đất, rồi cả hai lên đĩa bay đi một vòng quanh thế giới.",
      about: "Hỏi giờ với 现在几点？, nói giờ với 点 và 分, hẹn giờ gặp với 明天几点见？, nói 早上 và 太早了！, kể mình mấy giờ dậy, mấy giờ đi học, hát bài 现在几点？ và xem giờ ở bốn nơi trên thế giới. Trang làm theo một bức tường đồng hồ thế giới: mỗi phần là một chiếc đồng hồ, có âm thanh, viết chữ, trò chỉnh kim đồng hồ và bản trình chiếu. Màu chàm đêm, vàng đồng và kem.",
      theme: "#3f4fb0", navLabel: "Bức tường đồng hồ", startLabel: "Lên đĩa bay",
      home: "../../index.html",
    },
    design: {
      concept: "a night trip around the world: Xingxing comes from a planet with no clocks, so Yueyue teaches him Earth time, then they fly the saucer from Beijing to New York, Sydney and the North Pole; the landing is a giant brass clock that shows the child's real time right now",
      navigation: "a world-clock wall like at an airport: one round brass clock per part, its hands set to the time of that part; the open clock glows gold",
      signature: "the clock game: turn the hands, hear 现在…点…分, or hear a time and set it; the live clocks for 北京, 纽约, 悉尼 and Việt Nam; and 'I am the clock' with a stick child whose arms are the hands",
      fonts: ["Rowdies", "LXGW WenKai GB", "Andika"],
      palette: ["#3f4fb0", "#161a46", "#fdf3dc", "#d9a12b", "#e0532f", "#7fd3f7"],
      motifs: ["brass clock faces", "clock hands", "stars and a crescent moon", "a flying saucer's round portholes"],
    },
    hero: { image: img("hero"), focus: "50% 30%" },

    lexicon: {
      /* earlier lessons */ "大家": "dà jiā", "同学": "tóng xué", "再": "zài", "这": "zhè", "店": "diàn", "作": "zuò", "小朋友": "xiǎo péng yǒu", "月": "yuè", "四十": "sì shí", "二十": "èr shí", "听": "tīng", "同学们": "tóng xué men", "十五": "shí wǔ", "哥哥": "gē ge", "一号": "yī hào", "事": "shì", "一天": "yì tiān", "小猫": "xiǎo māo", "小狗": "xiǎo gǒu", "游": "yóu", "教": "jiào", "鱼": "yú", "儿": "ér", "十点": "shí diǎn", "准": "zhǔn", "男孩": "nán hái", "女孩": "nǚ hái", "李芳": "Lǐ Fāng", "张伟强": "Zhāng Wěi qiáng", "什": "shén", "么": "me", "星": "xīng", "复": "fù", "习": "xí", "戏": "xì", "业": "yè", "艾玛": "Ài mǎ", "大象": "dà xiàng", "长颈鹿": "cháng jǐng lù", "小蝌蚪": "xiǎo kē dǒu", "鸭子": "yā zi", "乌龟": "wū guī", "青蛙": "qīng wā", "明明": "Míng ming", "熊猫": "xióng māo", "熊医生": "xióng yī shēng", "乐乐": "Lè le", "商": "shāng",
      "现在": "xiàn zài", "现": "xiàn", "在": "zài", "几": "jǐ", "点": "diǎn", "几点": "jǐ diǎn", "分": "fēn", "见": "jiàn", "早": "zǎo", "上": "shàng", "早上": "zǎo shang",
      "太": "tài", "了": "le", "太早了": "tài zǎo le", "太好了": "tài hǎo le", "明天": "míng tiān", "明": "míng", "天": "tiān", "两": "liǎng", "两点": "liǎng diǎn", "一点": "yī diǎn",
      "一": "yī", "二": "èr", "三": "sān", "四": "sì", "五": "wǔ", "六": "liù", "七": "qī", "八": "bā", "九": "jiǔ", "十": "shí", "十一": "shí yī", "十二": "shí èr",
      "起床": "qǐ chuáng", "起": "qǐ", "床": "chuáng", "去": "qù", "学校": "xué xiào", "学": "xué", "校": "xiào", "我": "wǒ", "你": "nǐ", "我们": "wǒ men", "们": "men",
      "妈妈": "mā ma", "妈": "mā", "爸爸": "bà ba", "爸": "bà", "对": "duì", "好": "hǎo", "星星": "Xīng xing", "月月": "Yuè yue", "老师": "lǎo shī", "老": "lǎo", "师": "shī",
      "纽约": "Niǔ yuē", "北京": "Běi jīng", "悉尼": "Xī ní", "北极": "běi jí", "越南": "Yuè nán", "北": "běi", "京": "jīng", "极": "jí",
      "唱": "chàng", "唱一唱": "chàng yi chàng", "读一读": "dú yi dú", "读": "dú", "写": "xiě", "写一写": "xiě yi xiě", "小故事": "xiǎo gù shi", "小": "xiǎo", "故事": "gù shi",
      "练一练": "liàn yi liàn", "练": "liàn", "考考你": "kǎo kao nǐ", "考": "kǎo", "号": "hào", "十四号": "shí sì hào", "二十一号": "èr shí yī hào", "四号": "sì hào",
      "星期二": "xīng qī èr", "星期": "xīng qī", "商店": "shāng diàn", "这儿": "zhè r", "有": "yǒu", "个": "gè", "人": "rén", "几个": "jǐ ge",
      "复习": "fù xí", "游戏": "yóu xì", "作业": "zuò yè", "再见": "zài jiàn", "是": "shì", "的": "de", "什么": "shén me", "钟": "zhōng",
    },

    cast: {
      xingxing: { zh: "星星", vi: "Tinh Tinh", image: face("xingxing"), voice: "zh-CN-YunxiaNeural" },
      yueyue: { zh: "月月", vi: "Nguyệt Nguyệt", image: face("yueyue"), voice: "zh-CN-XiaoyiNeural" },
      teacher: { zh: "老师", vi: "cô giáo", image: face("yct-teacher"), voice: "zh-CN-XiaoxiaoNeural" },
      mama: { zh: "妈妈", vi: "mẹ của Nguyệt Nguyệt", image: img("face-mama"), voice: "zh-CN-XiaoxiaoNeural" },
    },

    lessons: [
      {
        id: "1", time: "读一读 1", zh: "现在几点", clock: [11, 10], tone: "xiàn zài jǐ diǎn", title: "Mẹ ơi, mấy giờ rồi?", say: "现在几点？",
        place: "Buổi trưa ở nhà Nguyệt Nguyệt. Mẹ đang rửa bát. Tinh Tinh nhìn chiếc đồng hồ trên bàn mãi mà không biết đọc.", image: img("scene-1"), book: "Sách trang 44 và 45",
        map: "现在十一点十分。",
        dialogue: [
          ["yueyue", "妈妈，现在几点？", "Mẹ ơi, bây giờ là mấy giờ ạ?"],
          ["mama", "十一点十分。", "Mười một giờ mười phút."],
          ["xingxing", "十一点十分？", "Mười một giờ mười phút á?"],
          ["yueyue", "对！现在十一点十分。", "Đúng rồi! Bây giờ là mười một giờ mười phút."],
        ],
        words: [
          { zh: "现在", py: "xiànzài", pos: "danh từ", vi: "bây giờ", en: "now", hv: "hiện tại", image: img("w-xianzai"), ex: [["现在几点？", "Bây giờ là mấy giờ?"]], note: "Hán Việt là “hiện tại”: lúc này, ngay bây giờ." },
          { zh: "点", py: "diǎn", pos: "lượng từ", vi: "giờ", en: "o'clock", hv: "điểm", image: img("w-dian"), ex: [["五点", "năm giờ"], ["十二点", "mười hai giờ"]], note: "Nói số trước, rồi 点: giống “5 giờ” trong tiếng Việt." },
          { zh: "分", py: "fēn", pos: "lượng từ", vi: "phút", en: "minute", hv: "phân", image: img("w-fen"), ex: [["一点十分", "một giờ mười phút"]], note: "Số phút đứng trước 分. Giờ chẵn thì không cần 分." },
        ],
        grammar: [
          { title: "Hỏi giờ: 现在几点？", formula: ["现在", "几", "点？"], image: img("w-xianzai"),
            vi: "几 là “mấy”. Đặt 几 vào chỗ con số là thành câu hỏi giờ. Trả lời thì thay 几 bằng số.",
            arrows: [
              { from: "现在五点。", to: "现在几点？", why: "Thay số 五 bằng 几 là thành câu hỏi." },
              { from: "现在点几？", to: "现在几点？", why: "几 đứng trước 点, giống “mấy giờ”.", fix: true },
              { from: "现在几点？", to: "现在十一点。", why: "Trả lời: thay 几 bằng số giờ." },
            ],
            ex: [["现在几点？", "Bây giờ là mấy giờ?"]],
            build: [["现在", "bây giờ"], ["几", "mấy"], ["点？", "giờ"]], buildVi: "Bây giờ là mấy giờ?" },
          { title: "Giờ trước, phút sau: … 点 … 分", formula: ["số", "点", "số", "分"], image: img("w-fen"),
            vi: "Nói số giờ rồi 点, nói số phút rồi 分. Giờ chẵn chỉ cần 点. Đọc to cả bảng, đây là các giờ trong trò chơi theo cặp của sách.",
            arrows: [],
            table: [["Giờ", "Đọc là"], ["1:00", "一点"], ["4:15", "四点十五分"], ["5:00", "五点"], ["5:40", "五点四十分"], ["7:20", "七点二十分"], ["8:45", "八点四十五分"], ["10:50", "十点五十分"], ["11:58", "十一点五十八分"]],
            ex: [["十一点十分。", "Mười một giờ mười phút."]] },
          { title: "Hai giờ là 两点", formula: ["两", "点"], image: img("w-dian"),
            vi: "Số 2 khi nói giờ không đọc 二 mà đọc 两 (liǎng). Phút thì vẫn đọc 二: 二十分 là hai mươi phút.",
            arrows: [
              { from: "二点", to: "两点", why: "2 giờ nói là 两点.", fix: true },
              { from: "两点", to: "两点二十分", why: "Hai mươi phút vẫn là 二十分." },
              { from: "两点", to: "十二点", why: "12 giờ vẫn là 十二点, không đổi." },
            ],
            ex: [["现在两点。", "Bây giờ là hai giờ."]] },
        ],
        chain: { frame: "现在___。", vi: "Nhìn đồng hồ, nói cả câu.", title: "Bây giờ là mấy giờ?", items: [["一点", "Bây giờ là một giờ."], ["五点", "Bây giờ là năm giờ."], ["十二点", "Bây giờ là mười hai giờ."], ["十一点十分", "Bây giờ là mười một giờ mười phút."]] },
        strokes: ["点", "分"],
      },
      {
        id: "2", time: "读一读 2", zh: "明天几点见", clock: [5, 0], tone: "míng tiān jǐ diǎn jiàn", title: "Mai mấy giờ gặp nhau?", say: "明天几点见？",
        place: "Ở sân bóng, đội áo đỏ chụm đầu hẹn giờ tập ngày mai. Tinh Tinh mặc áo số 8, nhưng chưa biết giờ nào là sớm, giờ nào là muộn.", image: img("scene-2"), book: "Sách trang 44 và 45",
        map: "明天几点见？",
        dialogue: [
          ["yueyue", "明天几点见？", "Mai mấy giờ gặp nhau?"],
          ["xingxing", "早上五点。", "Năm giờ sáng."],
          ["yueyue", "太早了！明天八点见。", "Sớm quá! Mai tám giờ gặp nhé."],
          ["xingxing", "好，明天八点见！", "Được, mai tám giờ gặp!"],
        ],
        words: [
          { zh: "见", py: "jiàn", pos: "động từ", vi: "gặp", en: "to meet", hv: "kiến", image: img("w-jian"), ex: [["六点见。", "Sáu giờ gặp nhé."]], note: "Chữ 见 trong 再见: tạm biệt, hẹn gặp lại." },
          { zh: "早上", py: "zǎoshang", pos: "danh từ", vi: "buổi sáng", en: "morning", hv: "tảo thượng", image: img("w-zaoshang"), ex: [["早上五点", "năm giờ sáng"]], note: "早 là sớm. 上 đọc nhẹ, không thanh." },
          { zh: "太早了", py: "tài zǎo le", pos: "câu cảm thán", vi: "sớm quá!", en: "It's too early!", image: img("w-taizaole"), ex: [["早上五点？太早了！", "Năm giờ sáng á? Sớm quá!"]], note: "Nói khi giờ hẹn sớm quá, khi mình còn buồn ngủ." },
          { zh: "明天", py: "míngtiān", pos: "danh từ", vi: "ngày mai", en: "tomorrow", hv: "minh thiên", image: img("w-mingtian"), ex: [["明天见！", "Mai gặp nhé!"]], note: "天 là ngày. 明天 là ngày mai." },
        ],
        grammar: [
          { title: "Hẹn giờ gặp: 明天几点见？", formula: ["明天", "几点", "见？"], image: img("scene-2"),
            vi: "Nói ngày trước, rồi giờ, cuối cùng mới đến 见. Giờ đứng trước việc làm, không đứng cuối câu như tiếng Việt.",
            arrows: [
              { from: "明天见。", to: "明天几点见？", why: "Thêm 几点 vào trước 见 để hỏi giờ." },
              { from: "明天见几点？", to: "明天几点见？", why: "几点 đứng trước 见.", fix: true },
              { from: "明天几点见？", to: "明天八点见。", why: "Trả lời: thay 几 bằng số giờ." },
            ],
            ex: [["明天几点见？", "Mai mấy giờ gặp nhau?"]],
            build: [["明天", "ngày mai"], ["几点", "mấy giờ"], ["见？", "gặp"]], buildVi: "Mai mấy giờ gặp nhau?" },
          { title: "Buổi sáng mấy giờ: 早上 + giờ", formula: ["早上", "五点"], image: img("w-zaoshang"),
            vi: "Tiếng Việt nói “năm giờ sáng”. Tiếng Trung nói ngược lại: “sáng năm giờ”, 早上 đứng trước.",
            arrows: [
              { from: "五点", to: "早上五点", why: "Thêm 早上 ở trước để biết là buổi sáng." },
              { from: "五点早上", to: "早上五点", why: "早上 đứng trước giờ.", fix: true },
              { from: "早上五点", to: "早上七点十分", why: "Đổi giờ, đổi phút." },
            ],
            ex: [["早上五点。", "Năm giờ sáng."]],
            build: [["早上", "buổi sáng"], ["五点。", "năm giờ"]], buildVi: "Năm giờ sáng." },
          { title: "Quá …: 太 … 了！", formula: ["太", "早", "了！"], image: img("w-taizaole"),
            vi: "太 … 了 là “quá …”. Kẹp một chữ vào giữa: 太早了 là sớm quá, 太好了 là tốt quá, tuyệt quá.",
            arrows: [
              { from: "早", to: "太早了！", why: "Kẹp 早 vào giữa 太 và 了." },
              { from: "太早！", to: "太早了！", why: "Đừng quên 了 ở cuối.", fix: true },
              { from: "太早了！", to: "太好了！", why: "Đổi 早 thành 好: tuyệt quá!" },
            ],
            ex: [["早上五点？太早了！", "Năm giờ sáng á? Sớm quá!"]] },
        ],
        chain: { frame: "明天___见！", vi: "Đổi giờ hẹn, nói cả câu.", title: "Mai mấy giờ gặp?", items: [["八点", "Mai tám giờ gặp nhé!"], ["九点", "Mai chín giờ gặp nhé!"], ["十点十分", "Mai mười giờ mười phút gặp nhé!"], ["早上五点", "Mai năm giờ sáng gặp nhé!"]] },
        pairTitle: "Hai bạn một cặp, hẹn giờ gặp nhau",
        pairNote: "Bạn A hỏi giờ. Bạn B nói một giờ thật sớm. Bạn A kêu 太早了！ rồi chọn giờ khác.",
        pair: [["明天几点见？", "Mai mấy giờ gặp nhau?"], ["早上五点。", "Năm giờ sáng."], ["太早了！明天八点见。", "Sớm quá! Mai tám giờ gặp nhé."], ["好，明天八点见！", "Được, mai tám giờ gặp!"]],
        strokes: ["见", "早"],
      },
      {
        id: "3", time: "唱一唱", zh: "我几点起床", clock: [7, 0], tone: "wǒ jǐ diǎn qǐ chuáng", title: "Hát về giờ, kể giờ của mình", say: "现在几点？",
        place: "Pháo hoa nổ trên trời đêm. Các bạn nắm tay thành vòng tròn, vừa hát vừa xoay như kim đồng hồ. Rồi cô giáo hỏi mỗi bạn mấy giờ dậy, mấy giờ đi học.", image: img("scene-3"), book: "Sách trang 46 và 47",
        map: "我早上六点起床。",
        dialogue: [
          ["teacher", "你早上几点起床？", "Buổi sáng con dậy lúc mấy giờ?"],
          ["yueyue", "我早上六点起床。", "Con dậy lúc sáu giờ sáng."],
          ["teacher", "你几点去学校？", "Con đi học lúc mấy giờ?"],
          ["yueyue", "我七点去学校。", "Con đi học lúc bảy giờ."],
        ],
        words: [
          { zh: "起床", py: "qǐchuáng", pos: "động từ", vi: "thức dậy, ra khỏi giường", en: "to get up", hv: "khởi sàng", image: img("w-qichuang"), ex: [["我早上六点起床。", "Tớ dậy lúc sáu giờ sáng."]], note: "床 là cái giường. 起床 là “rời giường”." },
          { zh: "学校", py: "xuéxiào", pos: "danh từ", vi: "trường học", en: "school", hv: "học hiệu", image: img("w-xuexiao"), ex: [["我七点去学校。", "Tớ đi học lúc bảy giờ."]], note: "去学校 là đi đến trường, đi học." },
        ],
        grammar: [
          { title: "Mấy giờ làm gì: người + giờ + việc", formula: ["我", "七点", "去学校"], image: img("w-xuexiao"),
            vi: "Giờ đứng ngay sau người, trước việc làm. Tiếng Việt nói “tớ đi học lúc 7 giờ”, tiếng Trung nói “tớ 7 giờ đi học”.",
            arrows: [
              { from: "我去学校。", to: "我七点去学校。", why: "Chen giờ vào giữa 我 và 去学校." },
              { from: "我去学校七点。", to: "我七点去学校。", why: "Giờ không đứng cuối câu.", fix: true },
              { from: "我七点去学校。", to: "你几点去学校？", why: "Hỏi bạn: 我 thành 你, số thành 几." },
            ],
            ex: [["我七点去学校。", "Tớ đi học lúc bảy giờ."]],
            build: [["我", "tớ"], ["七点", "bảy giờ"], ["去", "đi"], ["学校。", "trường"]], buildVi: "Tớ đi học lúc bảy giờ." },
          { title: "Dậy lúc mấy giờ: 我早上…点起床", formula: ["我", "早上", "六点", "起床"], image: img("w-qichuang"),
            vi: "Thứ tự là: người, 早上, giờ, rồi việc làm. Đây là câu thứ ba trong phần viết của sách.",
            arrows: [
              { from: "我六点起床。", to: "我早上六点起床。", why: "Thêm 早上 vào trước giờ." },
              { from: "我起床早上六点。", to: "我早上六点起床。", why: "早上 và giờ đều đứng trước 起床.", fix: true },
              { from: "我早上六点起床。", to: "你早上几点起床？", why: "Hỏi bạn: 我 thành 你, số thành 几." },
            ],
            ex: [["你早上几点起床？", "Buổi sáng bạn dậy lúc mấy giờ?"]],
            build: [["我", "tớ"], ["早上", "buổi sáng"], ["六点", "sáu giờ"], ["起床。", "thức dậy"]], buildVi: "Tớ dậy lúc sáu giờ sáng." },
        ],
        /* the song 现在几点？, page 47 (the kit's twister shape, shown as a song by page.js and present.js) */
        twister: [
          { zh: "现在几点？现在几点？", vi: "Bây giờ mấy giờ? Bây giờ mấy giờ?", image: img("scene-3") },
          { zh: "现在一点，一一一。", vi: "Bây giờ một giờ, một, một, một.", image: img("song-1") },
          { zh: "现在几点？现在几点？", vi: "Bây giờ mấy giờ? Bây giờ mấy giờ?", image: img("scene-3") },
          { zh: "现在三点，三三三。", vi: "Bây giờ ba giờ, ba, ba, ba.", image: img("song-3") },
        ],
        /* Let's write, page 46: the child sets each time on a little clock */
        myday: [
          { key: "now", frame: ["现在", ""], vi: "Bây giờ là …", start: null },
          { key: "school", frame: ["我", "去学校。"], vi: "Tớ đi học lúc …", start: [7, 0] },
          { key: "up", frame: ["我早上", "起床。"], vi: "Buổi sáng tớ dậy lúc …", start: [6, 0] },
        ],
        strokes: ["现", "在"],
      },
      {
        id: "4", time: "小故事", zh: "北京现在几点", clock: [1, 0], tone: "Běi jīng xiàn zài jǐ diǎn", title: "Một vòng quanh thế giới", say: "北京现在几点？",
        place: "Nửa đêm giao thừa, Tinh Tinh và Nguyệt Nguyệt lên đĩa bay. Ở New York pháo hoa đang nổ, còn ở Bắc Kinh mọi người đang ăn trưa. Mỗi nơi một giờ khác nhau!", image: img("scene-4"), book: "Sách trang 46",
        map: "纽约现在十二点。",
        dialogue: [
          ["xingxing", "纽约现在几点？", "Ở New York bây giờ là mấy giờ?"],
          ["yueyue", "纽约现在十二点。", "Ở New York bây giờ là mười hai giờ."],
          ["xingxing", "北京现在几点？", "Ở Bắc Kinh bây giờ là mấy giờ?"],
          ["yueyue", "北京现在一点。", "Ở Bắc Kinh bây giờ là một giờ."],
          ["xingxing", "悉尼现在几点？", "Ở Sydney bây giờ là mấy giờ?"],
          ["yueyue", "悉尼现在四点。", "Ở Sydney bây giờ là bốn giờ."],
        ],
        wordsNote: "Tên bốn nơi trong truyện. Chỉ cần nghe và nhận ra, chưa cần viết.",
        words: [
          { zh: "纽约", py: "Niǔyuē", pos: "tên riêng", vi: "New York (Mỹ)", en: "New York", image: img("story-1"), ex: [["纽约现在十二点。", "Ở New York bây giờ là mười hai giờ."]], skip: true },
          { zh: "北京", py: "Běijīng", pos: "tên riêng", vi: "Bắc Kinh (Trung Quốc)", en: "Beijing", hv: "Bắc Kinh", image: img("story-2"), ex: [["北京现在一点。", "Ở Bắc Kinh bây giờ là một giờ."]], skip: true },
          { zh: "悉尼", py: "Xīní", pos: "tên riêng", vi: "Sydney (Úc)", en: "Sydney", image: img("story-3"), ex: [["悉尼现在四点。", "Ở Sydney bây giờ là bốn giờ."]], skip: true },
          { zh: "北极", py: "běijí", pos: "danh từ", vi: "Bắc Cực", en: "the North Pole", hv: "Bắc Cực", image: img("story-4"), ex: [["北极现在五点。", "Ở Bắc Cực bây giờ là năm giờ."]], skip: true, note: "北 là phía bắc, giống trong 北京." },
        ],
        grammar: [
          { title: "Hỏi giờ ở một nơi: tên nơi + 现在几点？", formula: ["北京", "现在", "几点？"], image: img("scene-4"),
            vi: "Muốn hỏi giờ ở đâu, nói tên nơi đó ở đầu câu, rồi hỏi như bình thường.",
            arrows: [
              { from: "现在几点？", to: "北京现在几点？", why: "Thêm tên nơi vào đầu câu." },
              { from: "现在几点北京？", to: "北京现在几点？", why: "Tên nơi đứng đầu, không đứng cuối.", fix: true },
              { from: "北京现在几点？", to: "北京现在一点。", why: "Trả lời: thay 几 bằng số giờ." },
            ],
            ex: [["北京现在几点？", "Ở Bắc Kinh bây giờ là mấy giờ?"]],
            build: [["北京", "Bắc Kinh"], ["现在", "bây giờ"], ["几点？", "mấy giờ"]], buildVi: "Ở Bắc Kinh bây giờ là mấy giờ?" },
        ],
        /* the mini story, page 46: four pictures, one clock each; New York is at midnight on New Year's Eve */
        story: [
          { zh: "纽约", vi: "New York, Mỹ: nửa đêm giao thừa, pháo hoa nổ.", image: img("story-1"), t: [12, 0], say: "纽约现在十二点。" },
          { zh: "北京", vi: "Bắc Kinh, Trung Quốc: một giờ chiều, cả nhà ăn trưa.", image: img("story-2"), t: [1, 0], say: "北京现在一点。" },
          { zh: "悉尼", vi: "Sydney, Úc: bốn giờ chiều, hai bạn cắm trại.", image: img("story-3"), t: [4, 0], say: "悉尼现在四点。" },
          { zh: "北极", vi: "Bắc Cực: trời tối, gấu trắng ngủ say.", image: img("story-4"), t: [5, 0], say: "北极现在五点。" },
        ],
        /* live clocks: the real time in each place right now */
        world: [
          { zh: "北京", vi: "Bắc Kinh", zone: "Asia/Shanghai" },
          { zh: "纽约", vi: "New York", zone: "America/New_York" },
          { zh: "悉尼", vi: "Sydney", zone: "Australia/Sydney" },
          { zh: "越南", vi: "Việt Nam", zone: "Asia/Ho_Chi_Minh" },
        ],
        strokes: [],
      },
      {
        id: "5", time: "练一练", zh: "考考你", clock: [4, 0], tone: "kǎo kao nǐ", title: "Làm bài kiểm tra trong sách", say: "现在几点？",
        place: "Trên đĩa bay trở về, Tinh Tinh tự làm bài kiểm tra trong sách: nghe rồi chọn đồng hồ, rồi đọc câu và chọn từ điền vào chỗ trống.", image: img("scene-5"), book: "Sách trang 48",
        map: "星期二我们几点见？",
        words: [], grammar: [],
        /* Listening, page 48: three pictures each; the clocks and the calendar pages are drawn in code */
        test: [
          { say: "四点", a: "C", vi: "bốn giờ", o: [["A", [11, 25]], ["B", [8, 20]], ["C", [4, 0]]] },
          { say: "七点", a: "B", vi: "bảy giờ", o: [["A", [1, 55]], ["B", [7, 0]], ["C", [10, 35]]] },
          { say: "十四号", a: "A", vi: "ngày 14", why: "号 là ngày trong tháng.", o: [["A", 14], ["B", 21], ["C", 4]] },
        ],
        /* Reading, page 48: choose the word for each gap */
        bank: [["A", "我们"], ["B", "商店"], ["C", "三"], ["D", "现在"]],
        read: [
          { q: ["爸爸，（　）几点？", "十二点。"], a: "D", full: "爸爸，现在几点？", vi: "Bố ơi, bây giờ là mấy giờ? Mười hai giờ.", clock: [12, 0], tilt: -18 },
          { q: ["星期二（　）几点见？", "八点。"], a: "A", full: "星期二我们几点见？", vi: "Thứ ba chúng mình mấy giờ gặp nhau? Tám giờ.", clock: [8, 0] },
          { q: ["这儿有几个人？", "这儿有（　）个人。"], a: "C", full: "这儿有三个人。", vi: "Ở đây có mấy người? Ở đây có ba người.", image: img("test-feet") },
          { q: ["明天几点去（　）？", "八点。"], a: "B", full: "明天几点去商店？", vi: "Mai mấy giờ đi cửa hàng? Tám giờ.", clock: [8, 0], tilt: 12 },
        ],
        tricky: [
          ["x", "xiànzài", "Miệng bè ra như cười, đầu lưỡi chạm răng dưới, không đọc như “x” tiếng Việt.", "现在"],
          ["ian", "diǎn, jiàn, tiān", "ian đọc gần “iên” tiếng Việt, không đọc “i-an”.", "点"],
          ["z", "zài, zǎo", "Đầu lưỡi chạm chân răng, đọc gần “ch” nhẹ, không bật hơi.", "早"],
          ["sh", "zǎoshang", "Cong lưỡi lên. 上 ở đây đọc nhẹ và ngắn.", "早上"],
          ["f", "fēn", "Giống “ph” tiếng Việt, giữ giọng cao và ngang.", "分"],
        ],
        strokes: [],
      },
    ],

    walk: {
      intro: "Đóng vai Nguyệt Nguyệt, đưa Tinh Tinh đi qua một ngày và một vòng quanh thế giới. Mỗi câu đúng làm một chiếc đồng hồ sáng lên.",
      got: "Đúng rồi, thêm một chiếc đồng hồ sáng!",
      stops: [
        { time: "11:10", vi: "Ở nhà. Nguyệt Nguyệt muốn hỏi mẹ bây giờ mấy giờ. Nói thế nào?", a: "妈妈，现在几点？", o: ["妈妈，现在点几？", "妈妈，几点现在？"] },
        { time: "11:10", vi: "Đồng hồ chỉ 11:10. Nguyệt Nguyệt đọc cho Tinh Tinh nghe.", a: "现在十一点十分。", o: ["现在十点十一分。", "现在十一分十点。"] },
        { time: "Sân bóng", vi: "Cả đội muốn hẹn giờ tập ngày mai. Hỏi thế nào?", a: "明天几点见？", o: ["明天见几点？", "几点明天见？"] },
        { time: "5:00", vi: "Tinh Tinh nói 早上五点。 Sớm quá! Nguyệt Nguyệt kêu lên:", a: "太早了！", o: ["太早！", "早太了！"] },
        { time: "7:00", vi: "Cô giáo hỏi mấy giờ đi học. Nguyệt Nguyệt đi học lúc bảy giờ.", a: "我七点去学校。", o: ["我去学校七点。", "七点我学校去。"] },
        { time: "Đĩa bay", vi: "Bay đến Bắc Kinh. Tinh Tinh muốn hỏi giờ ở Bắc Kinh.", a: "北京现在几点？", o: ["现在几点北京？", "北京几点现在？"] },
      ],
      all: "Sáu chiếc đồng hồ đều sáng! Tinh Tinh đã biết xem giờ của Trái Đất.",
      some: "Được {n} chiếc đồng hồ sáng. Đi lại một vòng để thắp sáng đủ sáu chiếc nhé.",
    },

    cando: [
      ["Hỏi bây giờ là mấy giờ.", "现在几点？"],
      ["Đọc giờ trên đồng hồ, có giờ và phút.", "现在十一点十分。"],
      ["Hẹn giờ gặp bạn ngày mai.", "明天几点见？"],
      ["Kêu lên khi giờ hẹn sớm quá.", "太早了！"],
      ["Kể mình mấy giờ dậy, mấy giờ đi học.", "我早上六点起床。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Muốn hỏi “bây giờ là mấy giờ?”, nói thế nào?", a: "现在几点？", o: ["现在点几？", "现在十点。"] },
      { id: "q2", l: 1, mode: "listen", say: "十一点十分。", q: "Nghe và chọn giờ đúng.", a: "11:10", o: ["10:11", "11:00"] },
      { id: "q3", l: 1, mode: "order", q: "Bây giờ là năm giờ.", a: ["现在", "五", "点。"] },
      { id: "q4", l: 1, mode: "tone", say: "现在", q: "Nghe và chọn pinyin đúng.", a: "xiànzài", o: ["xiānzài", "xiànzǎi"] },
      { id: "q5", l: 1, mode: "mc", q: "2 giờ nói thế nào?", a: "两点", o: ["二点", "二分"], why: "Khi nói giờ, 2 giờ là 两点." },

      { id: "q6", l: 2, mode: "mc", q: "Bạn muốn hỏi “mai mấy giờ gặp nhau?”. Câu nào đúng?", a: "明天几点见？", o: ["明天见几点？", "几点明天见？"] },
      { id: "q7", l: 2, mode: "listen", say: "早上五点。", q: "Nghe và chọn nghĩa đúng.", a: "Năm giờ sáng.", o: ["Mai năm giờ.", "Năm giờ mười phút."] },
      { id: "q8", l: 2, mode: "tf", q: "太早了！ nghĩa là “muộn quá!”.", a: "Sai", why: "太早了 là “sớm quá!”." },
      { id: "q9", l: 2, mode: "order", q: "Mai tám giờ gặp nhé.", a: ["明天", "八点", "见。"] },
      { id: "q10", l: 2, mode: "tone", say: "早上", q: "Nghe và chọn pinyin đúng.", a: "zǎoshang", o: ["zàoshang", "zāoshang"] },

      { id: "q11", l: 3, mode: "mc", q: "Bài hát: 现在一点，… Câu tiếp theo là gì?", a: "一一一。", o: ["三三三。", "几几几。"] },
      { id: "q12", l: 3, mode: "listen", say: "我早上六点起床。", q: "Nghe và chọn nghĩa đúng.", a: "Tớ dậy lúc sáu giờ sáng.", o: ["Tớ đi học lúc sáu giờ.", "Tớ dậy lúc bảy giờ sáng."] },
      { id: "q13", l: 3, mode: "order", q: "Tớ đi học lúc bảy giờ.", a: ["我", "七点", "去", "学校。"] },
      { id: "q14", l: 3, mode: "mc", q: "起床 nghĩa là gì?", a: "thức dậy", o: ["đi học", "ngày mai"] },
      { id: "q15", l: 3, mode: "tf", q: "Câu 我去学校七点。 đúng thứ tự.", a: "Sai", why: "Giờ đứng trước việc làm: 我七点去学校。" },

      { id: "q16", l: 4, mode: "mc", q: "Muốn hỏi giờ ở Bắc Kinh, nói thế nào?", a: "北京现在几点？", o: ["现在几点北京？", "北京几点现在？"] },
      { id: "q17", l: 4, mode: "listen", say: "悉尼现在四点。", q: "Nghe. Ở đâu, mấy giờ?", a: "Sydney, 4 giờ", o: ["New York, 4 giờ", "Sydney, 10 giờ"] },
      { id: "q18", l: 4, mode: "mc", q: "Chữ nào là “Bắc Kinh”?", a: "北京", o: ["北极", "纽约"] },
      { id: "q19", l: 4, mode: "tf", q: "Cùng một lúc, ở mọi nơi trên Trái Đất đồng hồ đều chỉ cùng một giờ.", a: "Sai", why: "Mỗi nơi có giờ riêng. Trong truyện, New York mười hai giờ đêm thì Bắc Kinh một giờ chiều." },

      { id: "q20", l: 5, mode: "listen", say: "四点", q: "Nghe và chọn giờ đúng.", a: "4:00", o: ["8:20", "11:25"] },
      { id: "q21", l: 5, mode: "listen", say: "十四号", q: "Nghe và chọn ngày đúng.", a: "ngày 14", o: ["ngày 4", "ngày 21"] },
      { id: "q22", l: 5, mode: "mc", q: "爸爸，（　）几点？ Điền từ nào?", a: "现在", o: ["我们", "商店"] },
      { id: "q23", l: 5, mode: "mc", q: "Có ba đôi bàn chân. 这儿有（　）个人。 Điền từ nào?", a: "三", o: ["现在", "商店"] },
      { id: "q24", l: 5, mode: "order", q: "Thứ ba chúng mình mấy giờ gặp nhau?", a: ["星期二", "我们", "几点", "见？"] },
    ],

    /* read aloud in the clock game, the live clocks, the story, the song and the book's test */
    extraSay: [...pieces, "纽约现在十二点。", "北京现在一点。", "悉尼现在四点。", "北极现在五点。", "四点", "七点", "十四号", "二十一号", "四号",
      "爸爸，现在几点？", "十二点。", "星期二我们几点见？", "八点。", "这儿有几个人？", "这儿有三个人。", "明天几点去商店？", "我们", "商店", "三",
      "太好了！", "我", "去学校。", "我早上", "起床。", "现在三点。", "现在一点。", "现在两点。"],
  };
})();
