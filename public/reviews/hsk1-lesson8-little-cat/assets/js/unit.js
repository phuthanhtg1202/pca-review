/* HSK 1 Lesson 8, 我爸爸也在医院工作 All content of the review page and the presentation. Source: 新HSK教程 1, pages 54–60. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  /* the ginger cat, sitting; x, y is where its paws stand */
  const cat = (x, y, s = 1) => `<g class="cat" transform="translate(${x} ${y}) scale(${s})"><path d="M34-14c34 4 38-34 20-44" fill="none" stroke="#e8892e" stroke-width="13" stroke-linecap="round"/><path d="M-32 0c-10-34 2-72 30-72S42-34 34 0z" fill="#ffab57"/><path d="M-14 0c-4-18 0-34 10-34S14-18 10 0z" fill="#fff3e2"/><path d="M-36-118l6 30M32-118l-6 30" stroke="#ffab57" stroke-width="2"/><path d="M-37-124l30 16-26 22zM35-124L5-108l26 22z" fill="#ffab57" stroke="#ffab57" stroke-width="6" stroke-linejoin="round"/><path d="M-32-116l14 8-12 10zM30-116l-14 8 12 10z" fill="#f7c6c6"/><ellipse cx="-1" cy="-84" rx="39" ry="32" fill="#ffab57"/><path d="M-1-116v13M-12-114l3 11M10-114l-3 11" stroke="#d9741d" stroke-width="5" stroke-linecap="round"/><circle cx="-16" cy="-86" r="5.500" fill="#3b0d2a"/><circle cx="14" cy="-86" r="5.500" fill="#3b0d2a"/><path d="M-5-75h8l-4 5z" fill="#8c1d55"/><path d="M-1-70c-1 7-9 7-11 3M-1-70c1 7 9 7 11 3" fill="none" stroke="#3b0d2a" stroke-width="2.500" stroke-linecap="round"/><path d="M-26-76l-22-4M-26-71l-21 4M24-76l22-4M24-71l21 4" stroke="#fff" stroke-width="2"/></g>`;
  /* where the cat can be: phrase, meaning, position, tap area */
  const SPOTS = {
    shangzi: ["桌子上", "trên bàn", 800, 352, .72, [690, 240, 220, 110]], xiazi: ["桌子下", "dưới gầm bàn", 800, 548, .78, [712, 390, 176, 164]], fangjian: ["房间里", "trong phòng", 1056, 560, .95, [950, 410, 210, 160]],
    waibian: ["房间外", "ngoài phòng", 512, 570, .95, [440, 420, 140, 160]], qian: ["书店前", "trước hiệu sách", 300, 596, 1, [210, 450, 190, 152]], li: ["书店里", "trong hiệu sách", 128, 520, .72, [52, 380, 150, 146]], hou: ["书店后", "sau hiệu sách", 226, 232, .9, [130, 96, 200, 118]],
  };
  const scene = (at, { hot } = {}) => { const S = SPOTS[at], c = S ? cat(S[2], S[3], S[4]) : "", on = (k) => (at === k ? c : "");
    return `<svg class="scene" viewBox="0 0 1200 640" role="img" aria-label="Con mèo: ${S ? S[1] : ""}"><rect width="1200" height="640" fill="#bfe0ee"/><circle cx="470" cy="96" r="44" fill="#ffe08a"/><rect y="560" width="600" height="80" fill="#7fae5b"/>${on("hou")}
      <path d="M30 210h400v370H30z" fill="#8c1d55"/><path d="M14 190h432l-22 58H36z" fill="#3b0d2a"/><rect x="120" y="120" width="0" height="0"/><rect x="120" y="262" width="210" height="62" rx="8" fill="#fff"/><text x="225" y="309" text-anchor="middle" font-size="46" fill="#3b0d2a" font-family="PCA Kai, KaiTi, serif">书店</text>
      <rect x="52" y="352" width="150" height="176" fill="#fff3e2"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${60 + i * 19}" y="${366 + (i % 3) * 6}" width="14" height="${50 - (i % 3) * 6}" fill="${["#0b6a86", "#ffab57", "#2f7a4d", "#8c1d55"][i % 4]}"/>`).join("")}<path d="M52 418h150" stroke="#b98a5e" stroke-width="6"/>${on("li")}<path d="M52 352h150v176H52z" fill="none" stroke="#3b0d2a" stroke-width="8"/><rect x="236" y="352" width="116" height="228" rx="6" fill="#ffab57"/><circle cx="334" cy="470" r="7" fill="#3b0d2a"/>
      <rect x="600" width="600" height="640" fill="#fbe9f1"/><rect x="600" y="540" width="600" height="100" fill="#e3b48f"/><rect x="592" width="18" height="640" fill="#3b0d2a"/><rect x="592" y="330" width="18" height="230" fill="#c98a4e"/><rect x="1000" y="84" width="150" height="150" rx="6" fill="#bfe0ee" stroke="#fff" stroke-width="12"/><path d="M1075 84v150M1000 159h150" stroke="#fff" stroke-width="8"/><rect x="690" y="110" width="120" height="86" fill="#fff" stroke="#c98a4e" stroke-width="8"/><path d="M700 186l30-40 22 24 16-18 32 34z" fill="#8c1d55"/>
      <ellipse cx="1050" cy="582" rx="130" ry="22" fill="#f0bdd3"/>${on("xiazi")}<rect x="664" y="352" width="272" height="24" rx="6" fill="#a9683a"/><path d="M688 376v188M912 376v188" stroke="#a9683a" stroke-width="18"/>${on("shangzi")}${on("fangjian")}${on("waibian")}${on("qian")}
      ${hot ? Object.entries(SPOTS).map(([k, s]) => `<g class="spot${k === at ? " is-on" : ""}" data-spot="${k}" role="button" tabindex="0" aria-label="${s[1]}"><rect x="${s[5][0]}" y="${s[5][1]}" width="${s[5][2]}" height="${s[5][3]}" rx="16"/></g>`).join("") : ""}</svg>`; };

  window.PCA_UNIT = {
    cat, scene, SPOTS,
    meta: {
      id: "hsk1-lesson8-little-cat", course: "HSK 1", lesson: "Bài 8",
      title: "我爸爸也在医院工作", titlePy: "wǒ bà ba yě zài yī yuàn gōng zuò", titleVi: "Bố tôi cũng làm ở bệnh viện",
      hero: "小猫在哪儿？", heroPy: "xiǎo māo zài nǎ r", line: "Tìm con mèo, hẹn nhau trước hiệu sách và kể người nhà làm việc ở đâu.",
      about: "Nói đồ vật ở trên, dưới, trong, ngoài; nói làm gì ở đâu với 在; nói có thể hay không với 能. Trang có một con mèo đi khắp nơi: chạm vào chỗ nào, mèo tới đó. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#8c1d55", navLabel: "Các phòng", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a doll’s house seen from the side, with a ginger cat that walks through it", navigation: "rooms side by side; the cat sits in the open one", signature: "send the cat somewhere and hear where it is", fonts: ["Baloo 2", "LXGW WenKai GB", "Andika"], palette: ["#8c1d55", "#3b0d2a", "#fbe9f1", "#ffab57", "#bfe0ee"] },
    hero: { image: img("hero"), focus: "50% 40%" },

    lexicon: {
      /* earlier lessons */ "课文": "kè wén", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "李": "Lǐ", "白": "Bái", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "家": "jiā", "学": "xué", "生": "shēng", "见": "jiàn", "陈天中": "Chén Tiān zhōng", "天中": "Tiān zhōng", "天": "tiān", "中": "zhōng", "白家月": "Bái Jiā yuè", "家月": "Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "陈": "Chén", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "胡": "Hú", "妈妈": "mā ma", "我们": "wǒ men", "练习": "liàn xí", "王一雪": "Wáng Yī xuě", "人": "rén", "的": "de", "这": "zhè", "哪": "nǎ", "他": "tā", "还": "hái", "忙": "máng", "吗": "ma", "对": "duì", "爸爸": "bà ba", "没有": "méi yǒu", "一个": "yí gè", "两个": "liǎng gè", "很忙": "hěn máng", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "呢": "ne", "岁": "suì", "两": "liǎng", "今天": "jīn tiān", "明天": "míng tiān", "做饭": "zuò fàn", "喜欢": "xǐ huan", "今": "jīn", "月": "yuè", "会": "huì", "做": "zuò", "菜": "cài", "新": "xīn", "去": "qù", "些": "xiē", "手机": "shǒu jī", "哪儿": "nǎ r", "超市": "chāo shì", "非常": "fēi cháng", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "下午": "xià wǔ", "课": "kè", "吧": "ba", "上课": "shàng kè", "下课": "xià kè", "在": "zài", "里": "li", "家里": "jiā li", "店里": "diàn li", "医院": "yī yuàn", "店": "diàn", "后": "hòu", "午饭": "wǔ fàn", "上": "shàng", "下": "xià", "院": "yuàn",
      "桌子上": "zhuō zi shang", "房间": "fáng jiān", "外": "wài", "房间外": "fáng jiān wài", "只": "zhī", "一只": "yì zhī", "小": "xiǎo", "猫": "māo", "小猫": "xiǎo māo", "没": "méi", "看见": "kàn jiàn", "桌子": "zhuō zi", "漂亮": "piào liang", "学校": "xué xiào", "书店": "shū diàn", "书店里": "shū diàn li", "房间里": "fáng jiān li", "医院里": "yī yuàn li", "学校里": "xué xiào li", "前": "qián", "能": "néng", "到": "dào", "饭": "fàn", "吃饭": "chī fàn", "大": "dà", "病人": "bìng rén", "多": "duō", "医生": "yī shēng", "胡医生": "Hú yī shēng", "小胡": "Xiǎo Hú", "工作": "gōng zuò", "它": "tā", "真": "zhēn", "不能": "bù néng", "书": "shū", "桌": "zhuō", "工": "gōng", "医": "yī", "作": "zuò", "小雪": "Xiǎo xuě",
    },

    cast: { ...{
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      tian: { zh: "陈天中", vi: "Trần Thiên Trung", image: "../_cast/assets/img/face-tian.webp", voice: "zh-CN-YunjianNeural" },
      liwen: { zh: "李文", vi: "Lý Văn", image: "../_cast/assets/img/face-liwen.webp", voice: "zh-CN-YunxiNeural" },
      liuming: { zh: "刘明", vi: "Lưu Minh", image: "../_cast/assets/img/face-liuming.webp", voice: "zh-CN-YunyangNeural" },
    }, hu: { zh: "胡医生", vi: "Bác sĩ Hồ", image: "../_cast/assets/img/face-hu.webp", voice: "zh-CN-YunxiNeural" } },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "小猫", app: "Mèo ở đâu?", tone: "xiǎo māo zài nǎ r", title: "Con mèo ở đâu?", say: "小猫在哪儿？", map: "小猫在哪儿？",
        place: "Bạch Gia Nguyệt và Trần Thiên Trung đến chơi nhà cô Vương.", image: img("scene-1"), book: "Sách trang 55 và 56",
        dialogue: [
          ["jiayue", "房间外有一只小猫。", "Ngoài phòng có một con mèo nhỏ."],
          ["tian", "我没看见，它在哪儿呢？", "Mình không thấy, nó ở đâu?"],
          ["jiayue", "它在桌子下呢。", "Nó ở dưới gầm bàn ấy."],
          ["tian", "这只小猫真漂亮！", "Con mèo này đẹp thật!"],
        ],
        words: [
          { zh: "房间", py: "fángjiān", pos: "danh từ", vi: "căn phòng", en: "room", hv: "phòng gian", image: img("w-fangjian"), ex: [["这是我的房间。", "Đây là phòng của tôi."]] },
          { zh: "外", py: "wài", pos: "danh từ", vi: "bên ngoài", en: "outside", hv: "ngoại", image: img("w-wai"), say: "房间外", ex: [["房间外", "ngoài phòng"]] },
          { zh: "只", py: "zhī", pos: "lượng từ", vi: "con (đếm con vật)", en: "for some animals", hv: "chích", image: img("w-zhi"), say: "一只", ex: [["两只小猫", "hai con mèo nhỏ"]] },
          { zh: "小", py: "xiǎo", pos: "tính từ", vi: "nhỏ, bé", en: "small", hv: "tiểu", image: img("w-xiao"), ex: [["我的房间很小。", "Phòng tôi rất nhỏ."]] },
          { zh: "猫", py: "māo", pos: "danh từ", vi: "con mèo", en: "cat", hv: "miêu", image: img("w-mao"), ex: [["我喜欢小猫。", "Tôi thích mèo con."]] },
          { zh: "没", py: "méi", pos: "phó từ", vi: "không, chưa", en: "not; not yet", hv: "một", image: img("w-mei"), ex: [["我没看见。", "Tôi không nhìn thấy."]] },
          { zh: "看见", py: "kànjiàn", pos: "động từ", vi: "nhìn thấy", en: "see", hv: "khán kiến", image: img("w-kanjian"), ex: [["你看见它吗？", "Bạn có thấy nó không?"]] },
          { zh: "桌子", py: "zhuōzi", pos: "danh từ", vi: "cái bàn", en: "table; desk", hv: "trác tử", image: img("w-zhuozi"), ex: [["手机在桌子上。", "Điện thoại ở trên bàn."]] },
          { zh: "下", py: "xià", pos: "danh từ", vi: "bên dưới", en: "under", hv: "hạ", image: img("w-xia"), say: "桌子下", ex: [["桌子下", "dưới gầm bàn"]], note: "Bài 7: 下课 là tan học. Đứng sau danh từ thì 下 là bên dưới." },
          { zh: "漂亮", py: "piàoliang", pos: "tính từ", vi: "đẹp, xinh", en: "pretty", hv: "phiêu lượng", image: img("w-piaoliang"), ex: [["小猫真漂亮！", "Mèo con đẹp thật!"]] },
        ],
        grammar: [
          { title: "Đồ vật trước, vị trí sau", formula: ["đồ vật", "上 / 下 / 里 / 外 / 前 / 后"], image: img("w-xia"),
            vi: "Tiếng Việt nói “trên bàn”, tiếng Trung nói ngược lại: bàn + trên.",
            arrows: [
              { from: "上桌子", to: "桌子上", why: "Tên đồ vật luôn đứng trước.", fix: true },
              { from: "小猫桌子下。", to: "小猫在桌子下。", why: "Nói cái gì ở đâu thì cần 在.", fix: true },
              { from: "小猫在房间外。", to: "房间外有一只小猫。", why: "Đổi chỗ: nơi chốn trước, 有 sau. Nghĩa là “ngoài phòng có…”." },
            ],
            ex: [["小雪的手机在桌子上呢。", "Điện thoại của Tiểu Tuyết ở trên bàn ấy."]],
            build: [["小猫", "con mèo nhỏ"], ["在", "ở"], ["桌子", "cái bàn"], ["下", "bên dưới"], ["呢。", "ấy"]], buildVi: "Con mèo nhỏ ở dưới gầm bàn ấy." },
        ],
        chain: { frame: "小猫在___。", vi: "Đổi chỗ con mèo.", title: "Con mèo ở đâu?", items: [["桌子上", "Con mèo ở trên bàn.", ""], ["房间里", "Con mèo ở trong phòng.", ""], ["房间外", "Con mèo ở ngoài phòng.", ""], ["书店前", "Con mèo ở trước hiệu sách.", ""]] },
        strokes: ["小", "外"],
      },
      {
        id: "2", time: "课文 2", zh: "书店", app: "Gặp ở đâu?", tone: "zài shū diàn qián jiàn ba", title: "Mình gặp nhau ở đâu?", say: "我们在哪儿见呢？", map: "书店前见",
        place: "Tan học, Bạch Gia Nguyệt gọi điện hẹn Lý Văn.", image: img("scene-2"), book: "Sách trang 56 đến 58",
        dialogue: [
          ["jiayue", "我们在哪儿见呢？", "Mình gặp nhau ở đâu đây?"],
          ["liwen", "在学校书店前见吧。", "Gặp trước hiệu sách của trường nhé."],
          ["jiayue", "好的。下午两点你能到吗？", "Được. Hai giờ chiều cậu đến được không?"],
          ["liwen", "我能到。我在学校吃午饭。", "Mình đến được. Mình ăn trưa ở trường."],
        ],
        words: [
          { zh: "在", py: "zài", pos: "giới từ", vi: "ở, tại (làm gì đó)", en: "at; in", hv: "tại", image: img("w-zai"), skip: true, ex: [["我在学校吃饭。", "Tôi ăn cơm ở trường."]] },
          { zh: "学校", py: "xuéxiào", pos: "danh từ", vi: "trường học", en: "school", hv: "học hiệu", image: img("w-xuexiao"), ex: [["我去学校上课。", "Tôi đến trường học."]] },
          { zh: "书店", py: "shūdiàn", pos: "danh từ", vi: "hiệu sách", en: "bookstore", hv: "thư điếm", image: img("w-shudian"), ex: [["书店里有很多人。", "Trong hiệu sách có rất nhiều người."]] },
          { zh: "前", py: "qián", pos: "danh từ", vi: "phía trước", en: "front", hv: "tiền", image: img("w-qian"), say: "书店前", ex: [["书店前", "trước hiệu sách"]] },
          { zh: "能", py: "néng", pos: "động từ năng nguyện", vi: "có thể, được", en: "can; be able to", hv: "năng", image: img("w-neng"), ex: [["我明天能去。", "Mai tôi đi được."]] },
          { zh: "到", py: "dào", pos: "động từ", vi: "đến nơi", en: "arrive", hv: "đáo", image: img("w-dao"), ex: [["我两点到学校。", "Hai giờ tôi đến trường."]], note: "去 là đi tới, 到 là đã tới nơi." },
          { zh: "午饭", py: "wǔfàn", pos: "danh từ", vi: "bữa trưa", en: "lunch", hv: "ngọ phạn", image: img("w-wufan"), ex: [["你在哪儿吃午饭？", "Bạn ăn trưa ở đâu?"]] },
        ],
        grammar: [
          { title: "在 + nơi chốn + làm gì", formula: ["ai", "在", "nơi chốn", "làm gì"], image: img("w-zai"),
            vi: "Tiếng Việt để nơi chốn ở cuối câu. Tiếng Trung đặt nơi chốn trước động từ.",
            arrows: [
              { from: "我吃午饭在学校。", to: "我在学校吃午饭。", why: "Nơi trước, việc sau.", fix: true },
              { from: "我们见在书店前。", to: "我们在书店前见。", why: "Cụm vị trí dài mấy cũng đứng trước động từ.", fix: true },
              { from: "他在医院。", to: "他在医院工作。", why: "Thêm động từ vào sau: từ “ở bệnh viện” thành “làm việc ở bệnh viện”." },
            ],
            ex: [["你在哪儿买菜？", "Bạn mua rau ở đâu?"]],
            build: [["我们", "chúng ta"], ["在", "ở"], ["学校书店", "hiệu sách của trường"], ["前", "phía trước"], ["见吧。", "gặp nhé"]], buildVi: "Mình gặp nhau trước hiệu sách của trường nhé." },
          { title: "能: có làm được không", formula: ["ai", "能 / 不能", "động từ"], image: img("w-neng"),
            vi: "会 là biết cách làm vì đã học. 能 là hoàn cảnh cho phép: có thời gian, có điều kiện.",
            arrows: [
              { from: "你到吗？", to: "你能到吗？", why: "Hỏi có đến được không." },
              { from: "我能去。", to: "我不能去。", why: "Không được: 不能, không nói 没能 ở đây." },
              { from: "我会做饭。", to: "我今天不能做饭。", why: "Biết nấu, nhưng hôm nay bận nên không nấu được." },
            ],
            ex: [["我不能去学校吃午饭。", "Tôi không đến trường ăn trưa được."]] },
        ],
        strokes: ["书", "能"],
      },
      {
        id: "3", time: "课文 3", zh: "医院", app: "Hai bác sĩ", tone: "wǒ bà ba yě zài yī yuàn gōng zuò", title: "Nhà có hai bác sĩ", say: "我爸爸也在医院工作。", map: "在医院工作",
        place: "Ở bệnh viện, Lưu Minh nói chuyện với đồng nghiệp trẻ là bác sĩ Hồ.", image: img("scene-3"), book: "Sách trang 58 và 59",
        dialogue: [
          ["liuming", "小胡，还没吃饭呢？", "Tiểu Hồ, vẫn chưa ăn cơm à?"],
          ["hu", "没吃呢。", "Chưa ăn ạ."],
          ["liuming", "大医院病人多，医生非常忙。", "Bệnh viện lớn đông bệnh nhân, bác sĩ bận lắm."],
          ["hu", "是的。我爸爸也在医院工作，他也非常忙。", "Vâng. Bố em cũng làm ở bệnh viện, ông cũng rất bận."],
          ["liuming", "你家有两个医生？", "Nhà em có hai bác sĩ à?"],
          ["hu", "对。", "Đúng ạ."],
        ],
        words: [
          { zh: "饭", py: "fàn", pos: "danh từ", vi: "cơm, bữa ăn", en: "meal; rice", hv: "phạn", image: img("w-fan"), say: "吃饭", ex: [["我们去吃饭吧。", "Mình đi ăn cơm đi."]] },
          { zh: "大", py: "dà", pos: "tính từ", vi: "to, lớn", en: "big", hv: "đại", image: img("w-da"), ex: [["这个学校很大。", "Trường này rất to."]] },
          { zh: "病人", py: "bìngrén", pos: "danh từ", vi: "bệnh nhân", en: "patient", hv: "bệnh nhân", image: img("w-bingren"), ex: [["今天病人很多。", "Hôm nay bệnh nhân rất đông."]] },
          { zh: "多", py: "duō", pos: "tính từ", vi: "nhiều, đông", en: "many; much", hv: "đa", image: img("w-duo"), ex: [["超市里人很多。", "Trong siêu thị rất đông người."]] },
          { zh: "医生", py: "yīshēng", pos: "danh từ", vi: "bác sĩ", en: "doctor", hv: "y sinh", image: img("w-yisheng"), ex: [["我爸爸是医生。", "Bố tôi là bác sĩ."]] },
          { zh: "工作", py: "gōngzuò", pos: "động từ", vi: "làm việc", en: "work", hv: "công tác", image: img("w-gongzuo"), ex: [["你在哪儿工作？", "Bạn làm việc ở đâu?"]] },
        ],
        grammar: [
          { title: "也 đứng trước 在", formula: ["ai", "也", "在 + nơi chốn", "工作"], image: img("scene-3"),
            vi: "Thứ tự trong câu đề bài: người, cũng, ở đâu, làm gì.",
            arrows: [
              { from: "我爸爸在医院工作也。", to: "我爸爸也在医院工作。", why: "也 không bao giờ đứng cuối câu.", fix: true },
              { from: "他是医生。", to: "他也是医生。", why: "Ông ấy cũng là bác sĩ." },
              { from: "他非常忙。", to: "他也非常忙。", why: "也 đứng trước cả 非常." },
            ],
            ex: [["我妈妈也在学校工作。", "Mẹ tôi cũng làm việc ở trường học."]],
            build: [["我爸爸", "bố tôi"], ["也", "cũng"], ["在", "ở"], ["医院", "bệnh viện"], ["工作。", "làm việc"]], buildVi: "Bố tôi cũng làm việc ở bệnh viện." },
          { title: "还没…呢: vẫn chưa", formula: ["还", "没", "động từ", "呢"], image: img("w-fan"),
            vi: "不 là không làm vì không muốn hay không phải thói quen. 没 là việc chưa xảy ra.",
            arrows: [
              { from: "我不吃饭。", to: "我没吃饭。", why: "Từ “tôi không ăn” thành “tôi chưa ăn”." },
              { from: "我没吃。", to: "我还没吃呢。", why: "Vẫn chưa ăn đấy, lát nữa sẽ ăn." },
              { from: "我不看见。", to: "我没看见。", why: "Không thấy là chuyện đã xảy ra nên dùng 没.", fix: true },
            ],
            ex: [["他还没到学校呢。", "Cậu ấy vẫn chưa đến trường."]] },
        ],
        strokes: ["医", "工"],
      },
      {
        id: "4", time: "练习", zh: "在哪儿", app: "Luyện tập", tone: "nǐ de shǒu jī zài nǎ r", title: "Của bạn ở đâu?", say: "你的手机在哪儿？", map: "在哪儿？",
        place: "Điền từ, nhìn ảnh nói câu, rồi hỏi đồ của nhau ở đâu.", image: img("scene-4"), book: "Sách trang 59 và 60", kind: "sound",
        words: [], grammar: [],
        fill: [
          ["胡医生的爸爸___医院工作。", "在", "Bố của bác sĩ Hồ làm việc ở bệnh viện."],
          ["我下午两点___到学校。", "能", "Hai giờ chiều tôi đến trường được."],
          ["小猫在___呢？", "哪儿", "Con mèo ở đâu nhỉ?"],
          ["小猫在___下。", "桌子", "Con mèo ở dưới gầm bàn."],
          ["我们去___，你去吗？", "书店", "Bọn mình đi hiệu sách, cậu đi không?"],
        ],
        look: [
          { image: img("look-1"), zh: "医生___。", a: "很忙", vi: "Bác sĩ rất bận." },
          { image: img("look-2"), zh: "我们在___见吧。", a: "书店里", vi: "Mình gặp nhau trong hiệu sách nhé." },
          { image: img("look-3"), zh: "你___超市吗？", a: "能去", vi: "Bạn đi siêu thị được không?" },
          { image: img("look-4"), zh: "桌子上___。", a: "有一只小猫", vi: "Trên bàn có một con mèo nhỏ." },
        ],
        pairTitle: "Hai người một cặp: giấu một món đồ rồi hỏi nhau",
        pair: [["你的手机在哪儿？", "Điện thoại của bạn ở đâu?"], ["我的手机在桌子上。你的手机呢？", "Điện thoại mình ở trên bàn. Của bạn thì sao?"], ["我的手机在家里。", "Điện thoại mình ở nhà."], ["你在哪儿吃午饭？", "Bạn ăn trưa ở đâu?"]],
        strokes: ["在", "前"],
      },
    ],

    walk: {
      intro: "Con mèo đi dạo qua sáu nơi. Mỗi nơi hãy nói một câu đúng để mèo đi tiếp.",
      got: "Meo! Đúng rồi.",
      stops: [
        { time: "Phòng", vi: "Có người hỏi con mèo ở đâu. Nó ở dưới bàn.", a: "它在桌子下呢。", o: ["它在下桌子呢。", "它有桌子下。"] },
        { time: "Cửa", vi: "Nói ngoài phòng có một con mèo.", a: "房间外有一只小猫。", o: ["外房间是一个小猫。", "小猫有房间外。"] },
        { time: "Trường", vi: "Hỏi bạn: mình gặp nhau ở đâu?", a: "我们在哪儿见？", o: ["我们见在哪儿？", "我们去见几点？"] },
        { time: "Hiệu sách", vi: "Hỏi hai giờ bạn đến được không.", a: "两点你能到吗？", o: ["两点你会岁吗？", "你到两点能吗？"] },
        { time: "Quán ăn", vi: "Nói mình ăn trưa ở trường.", a: "我在学校吃午饭。", o: ["我吃午饭在学校。", "我学校在午饭吃。"] },
        { time: "Bệnh viện", vi: "Nói bố mình cũng làm ở bệnh viện.", a: "我爸爸也在医院工作。", o: ["我爸爸在医院工作也。", "我爸爸也工作在医院。"] },
      ],
      all: "Đủ sáu nơi rồi. Con mèo về nằm trên bàn ngủ.",
      some: "Mèo đi được {n} nơi. Đi lại một vòng cho đủ sáu nơi nhé.",
    },

    cando: [
      ["Nói đồ vật ở trên, dưới, trong, ngoài.", "小猫在桌子下。"],
      ["Hẹn gặp ở đâu.", "在书店前见吧。"],
      ["Hỏi có đến được không.", "你能到吗？"],
      ["Nói ai làm việc ở đâu.", "我爸爸在医院工作。"],
      ["Nói việc chưa làm.", "我还没吃饭呢。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "“Trên bàn” nói thế nào?", a: "桌子上", o: ["上桌子", "桌子下"], why: "Đồ vật trước, vị trí sau." },
      { id: "q2", l: 1, mode: "mc", q: "Một con mèo: 一___猫", a: "只", o: ["个", "些"], why: "Đếm mèo, chó dùng 只." },
      { id: "q3", l: 1, mode: "listen", say: "小猫在房间外。", q: "Nghe. Con mèo ở đâu?", a: "ngoài phòng", o: ["trong phòng", "dưới bàn"] },
      { id: "q4", l: 1, mode: "listen", say: "我没看见。", q: "Nghe và chọn nghĩa đúng.", a: "Tôi không nhìn thấy.", o: ["Tôi nhìn thấy rồi.", "Tôi không muốn xem."] },
      { id: "q5", l: 1, mode: "order", q: "Ngoài phòng có một con mèo nhỏ.", a: ["房间外", "有", "一只", "小猫。"] },
      { id: "q6", l: 1, mode: "tone", say: "漂亮", q: "Nghe và chọn pinyin đúng.", a: "piàoliang", o: ["piāoliang", "biàoliáng"] },
      { id: "q7", l: 1, mode: "mc", q: "Nói cái gì ở đâu thì dùng chữ nào?", a: "在", o: ["是", "有"] },

      { id: "q8", l: 2, mode: "mc", q: "“Tôi ăn trưa ở trường” nói thế nào?", a: "我在学校吃午饭。", o: ["我吃午饭在学校。", "我在吃午饭学校。"], why: "Nơi chốn đứng trước động từ." },
      { id: "q9", l: 2, mode: "mc", q: "Hỏi bạn có đến được không.", a: "你能到吗？", o: ["你会到几点？", "你到能几点？"] },
      { id: "q10", l: 2, mode: "listen", say: "在学校书店前见吧。", q: "Nghe. Họ gặp nhau ở đâu?", a: "trước hiệu sách của trường", o: ["trong hiệu sách", "sau trường học"] },
      { id: "q11", l: 2, mode: "order", q: "Hai giờ chiều cậu đến được không?", a: ["下午两点", "你", "能", "到吗？"] },
      { id: "q12", l: 2, mode: "tone", say: "学校", q: "Nghe và chọn pinyin đúng.", a: "xuéxiào", o: ["xuěxiào", "xuéxiǎo"] },
      { id: "q13", l: 2, mode: "tf", q: "Lý Văn ăn trưa ở nhà.", a: "Sai", why: "我在学校吃午饭。" },
      { id: "q14", l: 2, mode: "mc", q: "Tôi biết nấu ăn: 我___做饭。", a: "会", o: ["能到", "在"], why: "Biết vì đã học thì dùng 会." },

      { id: "q15", l: 3, mode: "mc", q: "“Bố tôi cũng làm ở bệnh viện” nói thế nào?", a: "我爸爸也在医院工作。", o: ["我爸爸在医院工作也。", "也我爸爸在医院工作。"] },
      { id: "q16", l: 3, mode: "mc", q: "“Tôi vẫn chưa ăn cơm” nói thế nào?", a: "我还没吃饭呢。", o: ["我不吃饭吧。", "我没有饭吗？"] },
      { id: "q17", l: 3, mode: "listen", say: "大医院病人多，医生非常忙。", q: "Nghe. Câu nói về ai?", a: "bác sĩ ở bệnh viện lớn", o: ["cô giáo ở trường", "nhân viên hiệu sách"] },
      { id: "q18", l: 3, mode: "tf", q: "Nhà bác sĩ Hồ có hai bác sĩ.", a: "Đúng" },
      { id: "q19", l: 3, mode: "mc", q: "Trái nghĩa với 大 là gì?", a: "小", o: ["多", "外"] },
      { id: "q20", l: 3, mode: "order", q: "Mẹ tôi cũng làm việc ở trường.", a: ["我妈妈", "也", "在学校", "工作。"] },
      { id: "q21", l: 3, mode: "tone", say: "工作", q: "Nghe và chọn pinyin đúng.", a: "gōngzuò", o: ["gòngzuō", "gōngzhuò"] },
      { id: "q22", l: 3, mode: "mc", q: "Vì sao nói 我没看见, không nói 我不看见?", a: "vì việc đã xảy ra", o: ["vì không muốn xem", "vì là câu hỏi"] },

      { id: "q23", l: 4, mode: "mc", q: "胡医生的爸爸___医院工作。", a: "在", o: ["有", "是"] },
      { id: "q24", l: 4, mode: "mc", q: "桌子上___一只小猫。", a: "有", o: ["在", "能"], why: "Nơi chốn đứng đầu câu thì dùng 有." },
      { id: "q25", l: 4, mode: "listen", say: "你的手机在哪儿？", q: "Nghe và chọn câu trả lời hợp.", a: "我的手机在桌子上。", o: ["我的手机是新的。", "我在学校工作。"] },
      { id: "q26", l: 4, mode: "order", q: "Bạn mua rau ở đâu?", a: ["你", "在哪儿", "买菜？"] },
      { id: "q27", l: 4, mode: "tone", say: "医生", q: "Nghe và chọn pinyin đúng.", a: "yīshēng", o: ["yíshēng", "yīshěng"] },
      { id: "q28", l: 4, mode: "tf", q: "书店前 là phía trước hiệu sách.", a: "Đúng" },
    ],

    extraSay: Object.values(SPOTS).map((s) => `小猫在${s[0]}。`).concat("小猫在哪儿呢？"),
  };
  const items = window.PCA_UNIT.lessons[0].chain.items, uri = (k) => `data:image/svg+xml,${encodeURIComponent(scene(k).replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="640" ').replace('viewBox="0 0 1200 640"', `viewBox="${k === "qian" ? 0 : k === "waibian" ? 340 : 600} 40 600 560"`))}`;
  ["shangzi", "fangjian", "waibian", "qian"].forEach((k, i) => { items[i][2] = uri(k); });
})();
