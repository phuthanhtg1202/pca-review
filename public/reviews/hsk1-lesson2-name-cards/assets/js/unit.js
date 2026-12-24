/* HSK 1 Lesson 2, 我叫李文. All content of the review page and the presentation. Source: 新HSK教程 1, pages 5–9. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk1-lesson2-name-cards", course: "HSK 1", lesson: "Bài 2",
      title: "我叫李文", titlePy: "wǒ jiào Lǐ Wén", titleVi: "Tôi tên là Lý Văn",
      hero: "我叫…", heroPy: "wǒ jiào", line: "Hỏi tên, nói tên mình, xin lỗi khi gọi nhầm và làm quen với bạn mới.",
      about: "Hỏi tên, giới thiệu tên, xin lỗi và làm quen. Trang làm theo bộ thẻ đeo tên: gõ tên mình lên thẻ, xem họ của mình viết chữ Hán thế nào, có âm thanh, viết chữ, trò chơi và bản trình chiếu. Màu xanh ngọc và cam san hô.",
      theme: "#08757c", navLabel: "Các thẻ tên", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a rack of lanyard name badges; the landing is one big badge the learner writes their own name on", navigation: "badges hanging from a cord; the open one hangs lower", signature: "the name badge", fonts: ["Playpen Sans", "LXGW WenKai GB", "Andika"], palette: ["#08757c", "#0b3a47", "#e0f3f1", "#ff7a5c", "#ffc93c"] },
    hero: { image: img("hero"), focus: "30% 40%" },

    lexicon: {
      "对不起": "duì bu qǐ", "没关系": "méi guān xi", "没事": "méi shì", "不客气": "bú kè qi", "谢谢": "xiè xie", "请问": "qǐng wèn", "什么": "shén me", "名字": "míng zi", "不是": "bú shì", "高兴": "gāo xìng", "认识": "rèn shi",
      "课文": "kè wén", "生词": "shēng cí", "语法": "yǔ fǎ", "绕口令": "rào kǒu lìng", "写字": "xiě zì", "姓": "xìng", "名": "míng",
      "学生": "xué shēng", "老师": "lǎo shī", "你好": "nǐ hǎo", "再见": "zài jiàn", "同学": "tóng xué", "们": "men",
      "陈天中": "Chén Tiān zhōng", "天中": "Tiān zhōng", "天": "tiān", "中": "zhōng", "白家月": "Bái Jiā yuè", "家月": "Jiā yuè", "王一飞": "Wáng Yī fēi", "一飞": "Yī fēi", "李文": "Lǐ Wén", "安妮": "Ān nī", "王老师": "Wáng lǎo shī",
      "陈": "Chén", "白": "Bái", "王": "Wáng", "李": "Lǐ", "文": "Wén",
      "我": "wǒ", "你": "nǐ", "您": "nín", "叫": "jiào", "是": "shì", "不": "bù", "很": "hěn", "也": "yě", "好": "hǎo", "高": "gāo", "字": "zì",
      "七": "qī", "加": "jiā", "一": "yī", "再": "zài", "减": "jiǎn", "完": "wán", "等于": "děng yú", "几": "jǐ", "还是": "hái shì", "请": "qǐng", "家": "jiā", "小": "xiǎo", "见": "jiàn",
      "阮": "Ruǎn", "黎": "Lí", "范": "Fàn", "黄": "Huáng", "潘": "Pān", "武": "Wǔ", "邓": "Dèng", "裴": "Péi", "杜": "Dù", "胡": "Hú", "吴": "Wú", "杨": "Yáng",
    },

    cast: {
      wang: { zh: "王一飞", vi: "cô Vương", image: face("wang"), voice: "zh-CN-XiaoxiaoNeural" },
      tian: { zh: "陈天中", vi: "Trần Thiên Trung (Thái Lan)", image: face("tian"), voice: "zh-CN-YunjianNeural" },
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt (Pháp)", image: face("jiayue"), voice: "zh-CN-XiaoyiNeural" },
      liwen: { zh: "李文", vi: "Lý Văn (Trung Quốc)", image: face("liwen"), voice: "zh-CN-YunxiNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "名字", tone: "nǐ jiào shén me míng zi", title: "Bạn tên là gì?", say: "你叫什么名字？",
        place: "Trong lớp, cô Vương Nhất Phi làm quen với học viên.", image: img("scene-1"), book: "Sách trang 5 và 6",
        dialogue: [
          ["wang", "请问，你叫什么名字？", "Cho cô hỏi, em tên là gì?"],
          ["tian", "我叫陈天中。", "Em tên là Trần Thiên Trung."],
        ],
        words: [
          { zh: "请问", py: "qǐngwèn", pos: "động từ", vi: "xin hỏi, cho hỏi", en: "excuse me", hv: "thỉnh vấn", image: img("w-qingwen"), ex: [["请问，你叫什么名字？", "Cho hỏi, bạn tên là gì?"]], note: "Nói trước câu hỏi để lịch sự hơn." },
          { zh: "你", py: "nǐ", pos: "đại từ", vi: "bạn, em, cậu (một người)", en: "you", hv: "nhĩ", image: img("w-ni"), ex: [["你好！", "Xin chào!"]] },
          { zh: "叫", py: "jiào", pos: "động từ", vi: "tên là, gọi là", en: "be called", hv: "khiếu", image: img("w-jiao"), ex: [["我叫李文。", "Tôi tên là Lý Văn."]] },
          { zh: "什么", py: "shénme", pos: "đại từ", vi: "gì, cái gì", en: "what", hv: "thập ma", image: img("w-shenme"), ex: [["你叫什么？", "Bạn tên gì?"]] },
          { zh: "名字", py: "míngzi", pos: "danh từ", vi: "tên", en: "name", hv: "danh tự", image: img("w-mingzi"), ex: [["你叫什么名字？", "Bạn tên là gì?"]], note: "Chữ 字 ở đây đọc nhẹ." },
          { zh: "我", py: "wǒ", pos: "đại từ", vi: "tôi, mình, em", en: "I; me", hv: "ngã", image: img("w-wo"), ex: [["我是学生。", "Tôi là học sinh."]] },
        ],
        grammar: [
          { title: "Trật tự câu giống tiếng Việt", formula: ["ai", "叫 / 是", "tên, nghề"], image: img("scene-1"),
            vi: "Người nói trước, động từ ở giữa, phần còn lại đứng sau. Khi hỏi cũng giữ nguyên trật tự đó.",
            arrows: [
              { from: "我李文叫。", to: "我叫李文。", why: "Động từ 叫 đứng ngay sau người nói.", fix: true },
              { from: "我叫李文。", to: "我叫白家月。", why: "Đổi tên ở cuối là có câu mới." },
              { from: "我叫李文。", to: "你叫什么名字？", why: "什么名字 đứng đúng chỗ của tên. Không đảo lên đầu câu." },
            ],
            ex: [["我是学生。", "Tôi là học sinh."], ["我叫白家月。", "Tôi tên là Bạch Gia Nguyệt."]],
            build: [["我", "tôi"], ["叫", "tên là"], ["陈天中。", "Trần Thiên Trung"]], buildVi: "Tôi tên là Trần Thiên Trung." },
          { title: "Thêm 请问 cho lịch sự", formula: ["请问，", "câu hỏi"], image: img("w-qingwen"),
            vi: "Giống “cho hỏi” trong tiếng Việt: nói 请问, nghỉ một chút, rồi hỏi.",
            arrows: [
              { from: "你叫什么名字？", to: "请问，你叫什么名字？", why: "Hỏi người mới gặp." },
              { from: "请问，你叫什么名字？", to: "请问，您叫什么名字？", why: "Hỏi người lớn tuổi: đổi 你 thành 您." },
            ],
            ex: [["请问，您叫什么名字？", "Dạ cho hỏi, cô / chú tên là gì ạ?"]] },
        ],
        chain: { frame: "我叫___。", vi: "Đóng vai từng người, giới thiệu tên.", title: "Mình là ai?", items: [["李文", "Tôi tên là Lý Văn.", face("liwen")], ["白家月", "Tôi tên là Bạch Gia Nguyệt.", face("jiayue")], ["陈天中", "Tôi tên là Trần Thiên Trung.", face("tian")], ["王一飞", "Tôi tên là Vương Nhất Phi.", face("wang")]] },
        strokes: ["我", "叫"],
      },
      {
        id: "2", time: "课文 2", zh: "对不起", tone: "duì bu qǐ", title: "Ôi, gọi nhầm tên rồi!", say: "对不起！",
        place: "Trong khuôn viên trường, Trần Thiên Trung chào Bạch Gia Nguyệt nhưng nhầm với người khác.", image: img("scene-2"), book: "Sách trang 7",
        dialogue: [
          ["tian", "你好，安妮！", "Chào Annie!"],
          ["jiayue", "你好，陈天中！我不是安妮，我是白家月。", "Chào Trần Thiên Trung! Mình không phải Annie, mình là Bạch Gia Nguyệt."],
          ["tian", "对不起！", "Xin lỗi!"],
          ["jiayue", "没关系！", "Không sao!"],
        ],
        words: [
          { zh: "不", py: "bù", pos: "phó từ", vi: "không", en: "not; no", hv: "bất", image: img("w-bu"), ex: [["我不叫安妮。", "Tôi không tên là Annie."]], note: "Trước thanh 4, 不 đọc thành bú: bú shì." },
          { zh: "是", py: "shì", pos: "động từ", vi: "là", en: "be", hv: "thị", image: img("w-shi"), ex: [["我是白家月。", "Tôi là Bạch Gia Nguyệt."]] },
          { zh: "对不起", py: "duìbuqǐ", pos: "động từ", vi: "xin lỗi", en: "sorry", hv: "đối bất khởi", image: img("w-duibuqi"), ex: [["老师，对不起！", "Em xin lỗi thầy / cô!"]], note: "Chữ 不 ở giữa đọc nhẹ." },
          { zh: "没关系", py: "méi guānxi", pos: "câu đáp", vi: "không sao đâu", en: "that’s all right", hv: "một quan hệ", image: img("w-meiguanxi"), ex: [["没关系！", "Không sao đâu!"]] },
          { zh: "没事", py: "méishì", pos: "động từ", vi: "không sao, không có gì", en: "it doesn’t matter", hv: "một sự", image: img("w-meishi"), ex: [["没事没事！", "Không sao, không sao!"]], note: "Thân mật hơn 没关系. Người ta hay nói hai lần." },
        ],
        grammar: [
          { title: "Nói “không phải là”: 不是", formula: ["ai", "不是", "tên, nghề"], image: img("scene-2"),
            vi: "Đặt 不 ngay trước động từ. Đọc là bú shì, không đọc bù shì.",
            arrows: [
              { from: "我是安妮。", to: "我不是安妮。", why: "Thêm 不 vào trước 是." },
              { from: "我是不安妮。", to: "我不是安妮。", why: "不 đứng trước 是, không đứng sau.", fix: true },
              { from: "我叫安妮。", to: "我不叫安妮。", why: "Với 叫 cũng vậy: 不 đứng trước." },
            ],
            ex: [["我不是老师，我是学生。", "Tôi không phải giáo viên, tôi là học sinh."]],
            build: [["我", "tôi"], ["不是", "không phải là"], ["安妮，", "Annie"], ["我是", "tôi là"], ["白家月。", "Bạch Gia Nguyệt"]], buildVi: "Tôi không phải Annie, tôi là Bạch Gia Nguyệt." },
          { title: "Xin lỗi thì có lời đáp", formula: ["对不起！", "没关系！"], join: "→", image: img("w-duibuqi"),
            vi: "Ai nói 对不起 thì người kia đáp 没关系 hoặc 没事.",
            arrows: [
              { from: "对不起！", to: "没关系！", why: "Lời đáp dùng được với mọi người." },
              { from: "对不起！", to: "没事！", why: "Lời đáp thân mật với bạn bè." },
            ],
            ex: [["没事没事！", "Không sao, không sao!"]] },
        ],
        strokes: ["不", "是"],
      },
      {
        id: "3", time: "课文 3", zh: "认识", tone: "hěn gāo xìng rèn shi nǐ", title: "Rất vui được quen bạn", say: "很高兴认识你！",
        place: "Trong khuôn viên trường, Lý Văn và Bạch Gia Nguyệt gặp nhau lần đầu.", image: img("scene-3"), book: "Sách trang 8 và 9",
        dialogue: [
          ["liwen", "你好！我叫李文。", "Chào bạn! Mình tên là Lý Văn."],
          ["jiayue", "你好！我叫白家月。", "Chào bạn! Mình tên là Bạch Gia Nguyệt."],
          ["liwen", "很高兴认识你。", "Rất vui được quen bạn."],
          ["jiayue", "认识你我也很高兴。", "Quen bạn mình cũng rất vui."],
        ],
        words: [
          { zh: "很", py: "hěn", pos: "phó từ", vi: "rất", en: "very", hv: "ngận", image: img("w-hen"), ex: [["我很高兴。", "Tôi rất vui."]] },
          { zh: "高兴", py: "gāoxìng", pos: "tính từ", vi: "vui, mừng", en: "glad; happy", hv: "cao hứng", image: img("w-gaoxing"), ex: [["我也很高兴。", "Tôi cũng rất vui."]] },
          { zh: "认识", py: "rènshi", pos: "động từ", vi: "quen, biết (người)", en: "know; meet", hv: "nhận thức", image: img("w-renshi"), ex: [["很高兴认识你！", "Rất vui được quen bạn!"]], note: "Giống chữ “nhận thức”, nhưng ở đây nghĩa là quen biết ai đó." },
          { zh: "也", py: "yě", pos: "phó từ", vi: "cũng", en: "also; too", hv: "dã", image: img("w-ye"), ex: [["我也是学生。", "Tôi cũng là học sinh."]] },
        ],
        grammar: [
          { title: "Tên người Trung Quốc: họ rồi đến tên", formula: ["姓", "名"], image: img("w-mingzi"),
            vi: "Giống tên người Việt: họ đứng trước. Họ thường có một chữ, tên có một hoặc hai chữ.",
            arrows: [
              { from: "文李", to: "李文", why: "Họ 李 (Lý) trước, tên 文 (Văn) sau.", fix: true },
              { from: "陈", to: "陈天中", why: "Họ 陈 (Trần), tên có hai chữ: 天中." },
              { from: "陈天中", to: "天中", why: "Bạn bè thân gọi tên, bỏ họ." },
            ],
            ex: [["我叫陈天中。", "Tôi tên là Trần Thiên Trung."]] },
          { title: "也 đứng sau người, trước 很", formula: ["ai", "也", "很高兴"], image: img("scene-3"),
            vi: "也 là “cũng”, đứng cùng chỗ với tiếng Việt.",
            arrows: [
              { from: "我很高兴。", to: "我也很高兴。", why: "Thêm 也 vào sau 我." },
              { from: "也我很高兴。", to: "我也很高兴。", why: "也 không đứng đầu câu.", fix: true },
              { from: "我是学生。", to: "我也是学生。", why: "Trước 是 cũng dùng như vậy." },
            ],
            ex: [["认识你我也很高兴。", "Quen bạn mình cũng rất vui."]],
            build: [["认识你", "quen bạn"], ["我", "mình"], ["也", "cũng"], ["很高兴。", "rất vui"]], buildVi: "Quen bạn mình cũng rất vui." },
        ],
        strokes: ["也", "高"],
      },
      {
        id: "4", time: "绕口令", zh: "七加一", tone: "qī jiā yī", title: "Bảy cộng một, lại trừ một", say: "七加一，再减一。", map: "七加一",
        place: "Bài vè luyện ba âm khó: j, q và x không có trong tiếng Việt.", image: img("scene-4"), book: "Sách trang 9", kind: "sound",
        twister: [
          { zh: "七加一，", vi: "Bảy cộng một,", image: img("twister-1") },
          { zh: "再减一，", vi: "rồi trừ một,", image: img("twister-2") },
          { zh: "加完减完等于几？", vi: "cộng trừ xong được mấy?", image: img("twister-3") },
          { zh: "加完减完还是七。", vi: "Cộng trừ xong vẫn là bảy.", image: img("twister-4") },
        ],
        words: [],
        grammar: [
          { title: "Bật hơi hay không bật hơi", formula: ["j, b, d, g", "thêm hơi: q, p, t, k"], join: "→",
            vi: "Giơ một tờ giấy mỏng trước miệng. Đọc q thì giấy bay, đọc j thì giấy đứng yên.",
            arrows: [
              { from: "jī", to: "qī", why: "Giữ nguyên miệng, bật thêm hơi: 七 (bảy)." },
              { from: "jiā", to: "xiā", why: "Không chặn hơi nữa, để hơi xì ra liên tục: âm x." },
            ], ex: [["七加一", "bảy cộng một"]] },
        ],
        tricky: [
          ["j", "jiào, jiā, jiǎn", "Gần “ch” tiếng Việt, môi dẹt, không bật hơi.", "叫"],
          ["q", "qǐng, qī", "Giống j nhưng bật hơi mạnh.", "请问"],
          ["x", "xìng", "Như “x” tiếng Việt nhưng khóe miệng kéo sang hai bên.", "高兴"],
          ["r", "rènshi", "Cong lưỡi, gần “r” của miền Nam nhưng không rung. Không đọc thành “d”.", "认识"],
          ["sh", "shì, shénme", "Cong lưỡi, gần “s” nặng của miền Trung và miền Nam.", "是"],
          ["zh", "Tiānzhōng", "Cong lưỡi, gần “tr” nặng, không bật hơi.", "陈天中"],
        ],
        strokes: ["七", "一"],
      },
    ],

    walk: {
      intro: "Đi một vòng khuôn viên trường và làm quen. Mỗi lần nói đúng, được thêm một thẻ tên.",
      got: "Đúng rồi, thêm một thẻ tên!",
      stops: [
        { time: "Cô Vương", vi: "Cô hỏi: 你叫什么名字？ Đáp thế nào?", a: "我叫李文。", o: ["你叫李文。", "没关系！"] },
        { time: "Bác bảo vệ", vi: "Hỏi tên một bác lớn tuổi thật lịch sự.", a: "请问，您叫什么名字？", o: ["什么名字您叫？", "你叫安妮？"] },
        { time: "Thiên Trung", vi: "Bạn ấy gọi mình là 安妮, nhưng mình là 白家月.", a: "我不是安妮。", o: ["我是不安妮。", "我也是安妮。"] },
        { time: "Annie", vi: "Đến lượt mình gọi nhầm tên bạn. Nói gì ngay?", a: "对不起！", o: ["没关系！", "不客气！"] },
        { time: "Gia Nguyệt", vi: "Bạn ấy lỡ giẫm vào chân mình và nói: 对不起！", a: "没事！", o: ["对不起！", "谢谢！"] },
        { time: "Lý Văn", vi: "Bạn mới nói: 很高兴认识你。", a: "认识你我也很高兴。", o: ["也认识你我很高兴。", "我不认识你。"] },
      ],
      all: "Đủ sáu thẻ tên. Mình đã quen cả nhóm bạn!",
      some: "Được {n} thẻ tên. Đi lại một vòng để quen đủ sáu người nhé.",
    },

    cando: [
      ["Hỏi tên người khác thật lịch sự.", "请问，你叫什么名字？"],
      ["Nói tên của mình.", "我叫李文。"],
      ["Nói “tôi không phải là…”.", "我不是安妮。"],
      ["Xin lỗi và đáp lại lời xin lỗi.", "没关系！"],
      ["Nói rất vui được làm quen.", "很高兴认识你！"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Cô Vương muốn biết tên học viên. Cô nói gì?", a: "请问，你叫什么名字？", o: ["请问，我叫什么名字？", "你好，再见！"] },
      { id: "q2", l: 1, mode: "mc", q: "Từ nào nghĩa là “tên”?", a: "名字", o: ["什么", "请问"] },
      { id: "q3", l: 1, mode: "listen", say: "我叫陈天中。", q: "Nghe và chọn câu đúng.", a: "我叫陈天中。", o: ["我叫白家月。", "你叫陈天中。"] },
      { id: "q4", l: 1, mode: "order", q: "Bạn tên là gì?", a: ["你", "叫", "什么", "名字？"], why: "什么名字 đứng ở cuối, đúng chỗ của tên." },
      { id: "q5", l: 1, mode: "tone", say: "请问", q: "Nghe và chọn pinyin đúng.", a: "qǐngwèn", o: ["qīngwèn", "qǐngwén"] },
      { id: "q6", l: 1, mode: "tf", q: "Khi hỏi tên, phải đưa 什么 lên đầu câu.", a: "Sai", why: "Trật tự câu hỏi giống câu trả lời: 你叫什么名字？" },
      { id: "q7", l: 1, mode: "mc", q: "Chọn câu đúng.", a: "我叫李文。", o: ["我李文叫。", "叫我李文是。"], why: "Người, rồi 叫, rồi tên." },

      { id: "q8", l: 2, mode: "mc", q: "Ai đó gọi nhầm tên mình. Mình nói gì?", a: "我不是安妮。", o: ["我是不安妮。", "不我是安妮。"], why: "不 đứng ngay trước 是." },
      { id: "q9", l: 2, mode: "mc", q: "Bạn nói 对不起！ Mình đáp thế nào?", a: "没关系！", o: ["不客气！", "谢谢！"], why: "不客气 dùng để đáp lời cảm ơn." },
      { id: "q10", l: 2, mode: "mc", bare: true, q: "Đọc 不是 thế nào cho đúng?", a: "bú shì", o: ["bù shì", "bǔ shī"], why: "Trước thanh 4, 不 đọc thành bú." },
      { id: "q11", l: 2, mode: "listen", say: "没事没事！", q: "Nghe và chọn nghĩa đúng.", a: "Không sao, không sao!", o: ["Xin lỗi, xin lỗi!", "Cảm ơn nhiều!"] },
      { id: "q12", l: 2, mode: "order", q: "Tôi không phải giáo viên.", a: ["我", "不", "是", "老师。"] },
      { id: "q13", l: 2, mode: "tf", q: "没事 và 没关系 đều dùng để đáp lời xin lỗi.", a: "Đúng", why: "没事 thân mật hơn." },
      { id: "q14", l: 2, mode: "tone", say: "对不起", q: "Nghe và chọn pinyin đúng.", a: "duìbuqǐ", o: ["duìbùqī", "duībuqǐ"] },
      { id: "q15", l: 2, mode: "mc", q: "Trong bài, người con gái tên là gì?", a: "白家月", o: ["安妮", "李文"] },

      { id: "q16", l: 3, mode: "mc", q: "Vừa biết tên nhau xong. Nói gì cho thân thiện?", a: "很高兴认识你！", o: ["对不起！", "你不是李文。"] },
      { id: "q17", l: 3, mode: "mc", q: "Trong tên 陈天中, đâu là họ?", a: "陈", o: ["天", "中"], why: "Họ đứng đầu." },
      { id: "q18", l: 3, mode: "order", q: "Mình cũng rất vui.", a: ["我", "也", "很", "高兴。"] },
      { id: "q19", l: 3, mode: "listen", say: "认识你我也很高兴。", q: "Nghe và chọn câu đúng.", a: "认识你我也很高兴。", o: ["很高兴认识你。", "我不认识你。"] },
      { id: "q20", l: 3, mode: "mc", q: "Chọn câu đúng cho “Tôi cũng là học sinh”.", a: "我也是学生。", o: ["也我是学生。", "我是学生也。"], why: "也 đứng sau người, trước động từ." },
      { id: "q21", l: 3, mode: "tone", say: "高兴", q: "Nghe và chọn pinyin đúng.", a: "gāoxìng", o: ["gàoxīng", "gāoxǐng"] },
      { id: "q22", l: 3, mode: "mc", q: "认识 trong bài nghĩa là gì?", a: "quen, biết một người", o: ["hiểu bài", "nhớ tên"] },
      { id: "q23", l: 3, mode: "tf", q: "Người Trung Quốc viết tên trước, họ sau.", a: "Sai", why: "Họ trước, tên sau, giống người Việt." },

      { id: "q24", l: 4, mode: "tone", say: "七", q: "Nghe và chọn âm đúng.", a: "qī", o: ["jī", "xī"] },
      { id: "q25", l: 4, mode: "listen", say: "七加一", q: "Nghe và chọn nghĩa đúng.", a: "bảy cộng một", o: ["bảy trừ một", "một cộng một"] },
      { id: "q26", l: 4, mode: "mc", bare: true, q: "Âm nào bật hơi mạnh?", a: "q", o: ["j", "x"], why: "Đọc q thì tờ giấy trước miệng bay lên." },
      { id: "q27", l: 4, mode: "mc", q: "加完减完等于几？", a: "还是七。", o: ["还是一。", "我是七。"], why: "Cộng một rồi trừ một thì vẫn là bảy." },
      { id: "q28", l: 4, mode: "order", q: "Bảy cộng một, rồi trừ một.", a: ["七", "加", "一，", "再", "减", "一。"] },
    ],

    /* family names the learners are likely to have */
    surnames: [["阮", "Nguyễn"], ["陈", "Trần"], ["黎", "Lê"], ["范", "Phạm"], ["黄", "Hoàng / Huỳnh"], ["潘", "Phan"], ["武", "Vũ / Võ"], ["邓", "Đặng"], ["裴", "Bùi"], ["杜", "Đỗ"], ["胡", "Hồ"], ["吴", "Ngô"], ["杨", "Dương"], ["李", "Lý"], ["王", "Vương"]],
    extraSay: ["阮", "陈", "黎", "范", "黄", "潘", "武", "邓", "裴", "杜", "胡", "吴", "杨", "李", "王", "我叫"],
  };
})();
