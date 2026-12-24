/* HSK 1 Lesson 13, 请给我一杯茶 All content of the review page and the presentation. Source: 新HSK教程 1, pages 95–102. */
(() => {
  const img = (n) => `assets/img/${n}.webp`, face = (n) => `../_cast/assets/img/face-${n}.webp`;
  const waitress = { zh: "服务员", vi: "Cô phục vụ", image: face("waitress"), voice: "zh-CN-XiaoyiNeural" }, waiter = { zh: "服务员", vi: "Anh phục vụ", image: face("waiter"), voice: "zh-CN-YunxiNeural" };
  window.PCA_UNIT = {
    meta: {
      id: "hsk1-lesson13-cafe", course: "HSK 1", lesson: "Bài 13",
      title: "请给我一杯茶", titlePy: "qǐng gěi wǒ yì bēi chá", titleVi: "Cho tôi một tách trà",
      hero: "您要什么？", heroPy: "nín yào shén me", line: "Xin phép hỏi, gọi đồ uống và gọi món ở quán.",
      about: "Dùng 可以 để xin phép, 一下 cho việc làm nhanh, 请给我… để gọi món. Trang có thực đơn thật: chọn một món uống, một món ăn, câu gọi món tự ghép lại và đọc lên. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#7d2230", navLabel: "Thực đơn", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "a small café with a mint awning, a paper menu and a tray", navigation: "menu boards hanging from a rail", signature: "choose from the menu and the order is spoken", fonts: ["Lobster", "LXGW WenKai GB", "Andika"], palette: ["#7d2230", "#2d1216", "#eef7f2", "#9fe0c3", "#ffffff"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      "可以": "kě yǐ", "可": "kě", "以": "yǐ", "打": "dǎ",
      /* earlier lessons */ "课文": "kè wén", "你好": "nǐ hǎo", "你们": "nǐ men", "学生": "xué shēng", "老师": "lǎo shī", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "白": "Bái", "好": "hǎo", "们": "men", "您": "nín", "你": "nǐ", "不": "bù", "妈": "mā", "我": "wǒ", "吃": "chī", "家": "jiā", "学": "xué", "生": "shēng", "老": "lǎo", "师": "shī", "小": "xiǎo", "什么": "shén me", "陈天中": "Chén Tiān zhōng", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "一": "yī", "妈妈": "mā ma", "练习": "liàn xí", "王一雪": "Wáng Yī xuě", "的": "de", "这": "zhè", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "多少": "duō shao", "一个": "yí gè", "两个": "liǎng gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "二": "èr", "两": "liǎng", "本": "běn", "八": "bā", "菜": "cài", "新": "xīn", "去": "qù", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "手": "shǒu", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "店": "diàn", "电": "diàn", "影": "yǐng", "胡医生": "Hú yī shēng", "作": "zuò", "那": "nà", "这儿": "zhè r", "售货员": "shòu huò yuán", "水果": "shuǐ guǒ", "少": "shǎo", "斤": "jīn", "女": "nǚ", "电影": "diàn yǐng", "这个": "zhè ge", "水": "shuǐ", "果": "guǒ", "我们": "wǒ men", "和": "hé", "饭": "fàn", "电话": "diàn huà", "午饭": "wǔ fàn", "不知道": "bù zhī dào", "说": "shuō", "学生们": "xué shēng men", "知": "zhī", "一飞": "Yī fēi", "休息": "xiū xi", "下": "xià", "了": "le", "雪": "xuě", "喝": "hē", "热": "rè", "热水": "rè shuǐ", "家月": "Jiā yuè", "王老师": "Wáng lǎo shī", "四": "sì", "月": "yuè", "晚饭": "wǎn fàn", "看电影": "kàn diàn yǐng",
      "可以": "kě yǐ", "再": "zài", "问题": "wèn tí", "没问题": "méi wèn tí", "卖": "mài", "卖不卖": "mài bu mài", "打电话": "dǎ diàn huà", "一下": "yí xià", "服务员": "fú wù yuán", "女士": "nǚ shì", "请": "qǐng", "请坐": "qǐng zuò", "请问": "qǐng wèn", "坐": "zuò", "给": "gěi", "杯": "bēi", "一杯": "yì bēi", "要": "yào", "早饭": "zǎo fàn", "面包": "miàn bāo", "鸡蛋": "jī dàn", "先生": "xiān sheng", "一半": "yí bàn", "茶": "chá", "小店": "xiǎo diàn", "一斤": "yì jīn", "半斤": "bàn jīn", "四十": "sì shí", "二十": "èr shí", "问": "wèn", "那个": "nà ge", "饺子": "jiǎo zi", "牛奶": "niú nǎi", "米饭": "mǐ fàn", "苹果": "píng guǒ", "手机": "shǒu jī", "知道": "zhī dào", "商店": "shāng diàn", "还": "hái", "太多了": "tài duō le", "半": "bàn",
    },

    cast: { ...{
      jiayue: { zh: "白家月", vi: "Bạch Gia Nguyệt", image: "../_cast/assets/img/face-jiayue.webp", voice: "zh-CN-XiaoyiNeural" },
      wang: { zh: "王一飞", vi: "cô Vương", image: "../_cast/assets/img/face-wang.webp", voice: "zh-CN-XiaoxiaoNeural" },
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
      liuming: { zh: "刘明", vi: "Lưu Minh", image: "../_cast/assets/img/face-liuming.webp", voice: "zh-CN-YunyangNeural" },
    }, waitress, waiter },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "可以问吗？", tone: "wǒ kě yǐ wèn ma", title: "Em hỏi thêm được không?", say: "我可以问一下吗？", map: "可以吗", app: "Xin phép",
        place: "Sau giờ học, Bạch Gia Nguyệt hỏi cô Vương.", image: img("scene-1"), book: "Sách trang 96 và 97",
        dialogue: [
          ["jiayue", "王老师，我可以再问您一个问题吗？", "Cô Vương ơi, em hỏi cô thêm một câu được không ạ?"],
          ["wang", "可以。你有什么问题？", "Được chứ. Em có câu hỏi gì?"],
          ["jiayue", "那个小店卖不卖手机？", "Cửa hàng nhỏ kia có bán điện thoại không ạ?"],
          ["wang", "我不知道。你可以打电话问一下。", "Cô không biết. Em có thể gọi điện hỏi thử."],
        ],
        words: [
          { zh: "可以", py: "kěyǐ", pos: "động từ năng nguyện", vi: "có thể, được phép", en: "can; may", hv: "khả dĩ", image: img("w-keyi"), ex: [["我可以坐吗？", "Tôi ngồi được không?"]], note: "Đọc là kéyǐ vì hai thanh 3 đi liền nhau." },
          { zh: "再", py: "zài", pos: "phó từ", vi: "lại, thêm lần nữa", en: "again; once more", hv: "tái", image: img("w-zai"), skip: true, say: "再问", ex: [["请再说一下。", "Xin nói lại một chút."]] },
          { zh: "问题", py: "wèntí", pos: "danh từ", vi: "câu hỏi, vấn đề", en: "question; problem", hv: "vấn đề", image: img("w-wenti"), ex: [["我有一个问题。", "Tôi có một câu hỏi."]], note: "没问题 là “không vấn đề gì”." },
          { zh: "卖", py: "mài", pos: "động từ", vi: "bán", en: "sell", hv: "mại", image: img("w-mai"), ex: [["这儿卖水果。", "Ở đây bán hoa quả."]], note: "买 mǎi là mua, 卖 mài là bán: chữ bán có thêm 十 ở trên." },
          { zh: "打电话", py: "dǎdiànhuà", pos: "cụm từ", vi: "gọi điện thoại", en: "make a call", hv: "đả điện thoại", image: img("w-dadianhua"), ex: [["妈妈在打电话。", "Mẹ đang gọi điện thoại."]] },
          { zh: "一下", py: "yíxià", pos: "số lượng từ", vi: "một chút, thử", en: "a bit; a try", image: img("w-yixia"), ex: [["请休息一下。", "Mời nghỉ một chút."]] },
        ],
        grammar: [
          { title: "可以: được, có thể", formula: ["ai", "可以", "động từ"], image: img("w-keyi"),
            vi: "Đặt 可以 trước động từ. Muốn xin phép thì thêm 吗. Thêm 一下 sau động từ cho nhẹ nhàng: làm thử, làm nhanh thôi.",
            arrows: [
              { from: "我问可以吗？", to: "我可以问吗？", why: "可以 đứng trước động từ.", fix: true },
              { from: "你看。", to: "你看一下。", why: "Thêm 一下: xem qua một chút." },
              { from: "我可以坐吗？", to: "可以，请坐！", why: "Đồng ý thì trả lời 可以." },
            ],
            ex: [["你可以打电话问一下。", "Bạn có thể gọi điện hỏi thử."]],
            build: [["我", "em"], ["可以", "được phép"], ["再问您", "hỏi cô thêm"], ["一个问题吗？", "một câu"]], buildVi: "Em hỏi cô thêm một câu được không ạ?" },
        ],
        strokes: ["可", "以"],
      },
      {
        id: "2", time: "课文 2", zh: "请给我…", tone: "qǐng gěi wǒ yì bēi niú nǎi", title: "Cho chị một cốc sữa", say: "请给我一杯牛奶。", map: "请给我", app: "Gọi đồ uống",
        place: "Ở quán cà phê, Vương Nhất Tuyết gọi bữa sáng.", image: img("scene-2"), book: "Sách trang 98 và 99",
        dialogue: [
          ["waitress", "女士，请坐！您喝什么？", "Mời chị ngồi! Chị uống gì ạ?"],
          ["yixue", "我看一下。请给我一杯牛奶。", "Để chị xem qua. Cho chị một cốc sữa."],
          ["waitress", "好的。您还要什么？", "Vâng. Chị dùng thêm gì ạ?"],
          ["yixue", "我还没吃早饭，再要这个面包和鸡蛋吧。", "Chị chưa ăn sáng, lấy thêm bánh mì và trứng này nhé."],
        ],
        words: [
          { zh: "服务员", py: "fúwùyuán", pos: "danh từ", vi: "nhân viên phục vụ", en: "waiter; waitress", hv: "phục vụ viên", image: img("w-fuwuyuan"), ex: [["她是服务员。", "Cô ấy là nhân viên phục vụ."]] },
          { zh: "女士", py: "nǚshì", pos: "danh từ", vi: "bà, chị, cô (lịch sự)", en: "madam; lady", hv: "nữ sĩ", image: img("w-nvshi"), ex: [["女士，您好！", "Chào chị ạ!"]] },
          { zh: "请", py: "qǐng", pos: "động từ", vi: "xin mời, làm ơn", en: "please", hv: "thỉnh", image: img("w-qing"), ex: [["请看！", "Mời xem!"]] },
          { zh: "坐", py: "zuò", pos: "động từ", vi: "ngồi", en: "sit", hv: "tọa", image: img("w-zuo"), ex: [["请坐这儿。", "Mời ngồi đây."]] },
          { zh: "给", py: "gěi", pos: "động từ", vi: "cho, đưa cho", en: "give", hv: "cấp", image: img("w-gei"), ex: [["给你！", "Cho bạn này!"]] },
          { zh: "杯", py: "bēi", pos: "lượng từ", vi: "cốc, tách", en: "cup; glass", hv: "bôi", image: img("w-bei"), say: "一杯", ex: [["一杯热水", "một cốc nước nóng"]] },
          { zh: "要", py: "yào", pos: "động từ", vi: "muốn, cần, lấy", en: "want; ask for", hv: "yếu", image: img("w-yao"), ex: [["我要这个。", "Tôi lấy cái này."]] },
          { zh: "早饭", py: "zǎofàn", pos: "danh từ", vi: "bữa sáng", en: "breakfast", hv: "tảo phạn", image: img("w-zaofan"), ex: [["你吃早饭了吗？", "Bạn ăn sáng chưa?"]] },
          { zh: "这个", py: "zhège", pos: "đại từ", vi: "cái này", en: "this", image: img("w-zhege"), skip: true, ex: [["我要这个。", "Tôi lấy cái này."]] },
          { zh: "面包", py: "miànbāo", pos: "danh từ", vi: "bánh mì", en: "bread", hv: "miến bao", image: img("w-mianbao"), ex: [["我想吃面包。", "Tôi muốn ăn bánh mì."]] },
          { zh: "鸡蛋", py: "jīdàn", pos: "danh từ", vi: "trứng gà", en: "egg", hv: "kê đản", image: img("w-jidan"), ex: [["我要两个鸡蛋。", "Tôi lấy hai quả trứng."]] },
        ],
        grammar: [
          { title: "给 và 问: cho ai cái gì, hỏi ai điều gì", formula: ["给", "ai", "cái gì"], image: img("w-gei"),
            vi: "Người đứng trước, đồ vật đứng sau. 问 cũng vậy: 问 + ai + điều gì.",
            arrows: [
              { from: "请给一杯茶我。", to: "请给我一杯茶。", why: "Người trước, đồ sau.", fix: true },
              { from: "我问两个问题老师。", to: "我问老师两个问题。", why: "问 cũng theo thứ tự đó.", fix: true },
            ],
            ex: [["白家月给安妮一个苹果。", "Bạch Gia Nguyệt cho Annie một quả táo."]],
            build: [["请", "làm ơn"], ["给", "cho"], ["我", "tôi"], ["一杯牛奶。", "một cốc sữa"]], buildVi: "Cho tôi một cốc sữa." },
        ],
        chain: { frame: "请给我___。", vi: "Đổi món muốn gọi.", title: "Cho tôi …", items: [["一杯茶", "Cho tôi một tách trà.", img("w-cha")], ["一杯牛奶", "Cho tôi một cốc sữa.", img("w-bei")], ["一个面包", "Cho tôi một cái bánh mì.", img("w-mianbao")], ["两个鸡蛋", "Cho tôi hai quả trứng.", img("w-jidan")]] },
        strokes: ["请", "给"],
      },
      {
        id: "3", time: "课文 3", zh: "我要一半", tone: "wǒ yào yí bàn ba", title: "Nhiều quá, lấy một nửa", say: "我要一半吧。", map: "要一半", app: "Gọi món",
        place: "Ở nhà hàng, Lưu Minh gọi sủi cảo.", image: img("scene-3"), book: "Sách trang 99 và 100",
        dialogue: [
          ["waiter", "先生，请坐！您要什么？", "Mời anh ngồi! Anh dùng gì ạ?"],
          ["liuming", "我要一斤饺子。", "Cho tôi một cân sủi cảo."],
          ["waiter", "好的。一斤饺子四十个。", "Vâng. Một cân là bốn mươi cái ạ."],
          ["liuming", "四十个太多了，我要一半吧。", "Bốn mươi cái nhiều quá, tôi lấy một nửa thôi."],
          ["waiter", "半斤二十个。您想喝什么？", "Nửa cân là hai mươi cái. Anh muốn uống gì ạ?"],
          ["liuming", "请给我一杯茶吧。", "Cho tôi một tách trà nhé."],
        ],
        words: [
          { zh: "先生", py: "xiānsheng", pos: "danh từ", vi: "ông, anh (lịch sự)", en: "sir; Mr.", hv: "tiên sinh", image: img("w-xiansheng"), ex: [["先生，您喝什么？", "Anh uống gì ạ?"]], note: "Khách nam gọi 先生, khách nữ gọi 女士." },
          { zh: "一半", py: "yíbàn", pos: "số từ", vi: "một nửa", en: "half", hv: "nhất bán", image: img("w-yiban"), ex: [["我吃一半，你吃一半。", "Tôi ăn một nửa, bạn ăn một nửa."]] },
          { zh: "茶", py: "chá", pos: "danh từ", vi: "trà", en: "tea", hv: "trà", image: img("w-cha"), ex: [["你想喝茶吗？", "Bạn muốn uống trà không?"]], note: "Một cân Trung Quốc 斤 là nửa ki lô. Sủi cảo hay bán theo 斤." },
        ],
        grammar: [
          { title: "Gọi món: 要, số, lượng từ, món", formula: ["我要", "số", "lượng từ", "món"], image: img("w-yiban"),
            vi: "Lượng từ đổi theo món: uống dùng 杯, cái dùng 个, cân dùng 斤.",
            arrows: [
              { from: "我要一茶。", to: "我要一杯茶。", why: "Đừng quên lượng từ 杯.", fix: true },
              { from: "我要一斤饺子。", to: "我要半斤饺子。", why: "Nửa cân: 半 đứng trước 斤." },
              { from: "四十个很多。", to: "四十个太多了。", why: "Nhiều quá mức mình cần." },
            ],
            ex: [["太多了，我要一半吧。", "Nhiều quá, tôi lấy một nửa thôi."]],
            table: [["杯", "一杯茶", "一杯牛奶"], ["个", "一个面包", "两个鸡蛋"], ["斤", "一斤饺子", "半斤饺子"]],
            build: [["太多了，", "nhiều quá"], ["我", "tôi"], ["要", "lấy"], ["一半吧。", "một nửa thôi"]], buildVi: "Nhiều quá, tôi lấy một nửa thôi." },
        ],
        strokes: ["茶", "半"],
      },
      {
        id: "4", time: "练习", zh: "点菜", tone: "nǐ men yào hē shén me", title: "Quán của lớp mình", say: "请坐！你们要喝什么？", map: "点菜", app: "Luyện tập",
        place: "Điền từ, nhìn ảnh nói câu, rồi mở quán ngay trong lớp.", image: img("scene-4"), book: "Sách trang 101 và 102", kind: "sound",
        words: [], grammar: [],
        fill: [
          ["请___我一杯热水。", "给", "Cho tôi một cốc nước nóng."],
          ["我们___一斤饺子。", "要", "Chúng tôi lấy một cân sủi cảo."],
          ["我___坐这儿吗？", "可以", "Tôi ngồi đây được không?"],
          ["没___，请坐。", "问题", "Không vấn đề gì, mời ngồi."],
          ["你可以去问___。", "一下", "Bạn có thể đi hỏi thử."],
        ],
        look: [
          { image: img("look-1"), zh: "我___？", a: "可以问一个问题吗", vi: "Tôi hỏi một câu được không?" },
          { image: img("look-2"), zh: "你好！我___坐这儿吗？", a: "可以", vi: "Chào bạn! Mình ngồi đây được không?" },
          { image: img("look-3"), zh: "我要热水，请___。", a: "给我一杯热水", vi: "Tôi cần nước nóng, cho tôi một cốc nước nóng." },
          { image: img("look-4"), zh: "您要什么？ 我要___。", a: "半斤饺子", vi: "Anh dùng gì ạ? Tôi lấy nửa cân sủi cảo." },
        ],
        pairTitle: "Ba người một nhóm: một phục vụ, hai khách",
        pair: [["请坐！你们要喝什么？", "Mời ngồi! Hai bạn uống gì?"], ["我要一杯茶。", "Mình lấy một tách trà."], ["请给我一杯牛奶。", "Cho mình một cốc sữa."], ["好的。你们还要什么？", "Vâng. Hai bạn dùng thêm gì?"]],
        strokes: ["坐", "要"],
      },
    ],

    walk: {
      intro: "Bạn vào quán ăn sáng. Mỗi lúc nói đúng một câu thì được phục vụ tiếp.",
      got: "Vâng, có ngay!",
      stops: [
        { time: "Vào cửa", vi: "Hỏi mình ngồi đây được không.", a: "我可以坐这儿吗？", o: ["我坐可以这儿吗？", "这儿我给坐吗？"] },
        { time: "Thực đơn", vi: "Nói để mình xem qua.", a: "我看一下。", o: ["我一下看。", "我卖一下。"] },
        { time: "Đồ uống", vi: "Gọi một tách trà.", a: "请给我一杯茶。", o: ["请给一杯茶我。", "请我给茶一杯。"] },
        { time: "Món ăn", vi: "Lấy một cái bánh mì.", a: "我要一个面包。", o: ["我要一杯面包。", "我面包要一个。"] },
        { time: "Bớt lại", vi: "Nhiều quá, chỉ lấy một nửa.", a: "太多了，我要一半吧。", o: ["太多了，我要再多。", "我一半要太多。"] },
        { time: "Hỏi thêm", vi: "Xin hỏi thêm một câu.", a: "我可以再问一个问题吗？", o: ["我再问题可以吗？", "我可以一个再吗？"] },
      ],
      all: "Bữa sáng đủ món rồi. Ăn ngon nhé!",
      some: "Đã qua {n} lượt. Vào quán lại một vòng cho đủ bữa nhé.",
    },

    cando: [
      ["Xin phép làm gì đó.", "我可以坐这儿吗？"],
      ["Xin hỏi thêm một câu.", "我可以再问您一个问题吗？"],
      ["Gọi đồ uống.", "请给我一杯茶。"],
      ["Gọi món ăn.", "我要半斤饺子。"],
      ["Mời khách ngồi, hỏi khách dùng gì.", "请坐！您要什么？"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Xin phép ngồi xuống.", a: "我可以坐吗？", o: ["我坐可以？", "我给坐吗？"] },
      { id: "q2", l: 1, mode: "mc", q: "“Gọi điện thoại” là gì?", a: "打电话", o: ["看电影", "打问题"] },
      { id: "q3", l: 1, mode: "listen", say: "你可以打电话问一下。", q: "Nghe. Cô khuyên làm gì?", a: "gọi điện hỏi", o: ["đến tận nơi", "mua điện thoại"] },
      { id: "q4", l: 1, mode: "mc", q: "卖 nghĩa là gì?", a: "bán", o: ["mua", "hỏi"] },
      { id: "q5", l: 1, mode: "order", q: "Em hỏi cô thêm một câu được không ạ?", a: ["我", "可以", "再问您", "一个问题吗？"] },
      { id: "q6", l: 1, mode: "tone", say: "问题", q: "Nghe và chọn pinyin đúng.", a: "wèntí", o: ["wéntì", "wèndí"] },
      { id: "q7", l: 1, mode: "tf", q: "你看一下 nghĩa là bạn xem qua một chút.", a: "Đúng" },

      { id: "q8", l: 2, mode: "mc", q: "Cho tôi một tách trà.", a: "请给我一杯茶。", o: ["请给一杯茶我。", "请我一杯茶给。"] },
      { id: "q9", l: 2, mode: "mc", q: "Phục vụ mời khách ngồi. Câu nào?", a: "请坐！", o: ["请给！", "请卖！"] },
      { id: "q10", l: 2, mode: "listen", say: "请给我一杯牛奶。", q: "Nghe. Khách gọi gì?", a: "một cốc sữa", o: ["một tách trà", "hai cốc sữa"] },
      { id: "q11", l: 2, mode: "order", q: "Tôi hỏi thầy hai câu.", a: ["我", "问", "老师", "两个问题。"] },
      { id: "q12", l: 2, mode: "tone", say: "面包", q: "Nghe và chọn pinyin đúng.", a: "miànbāo", o: ["miánbāo", "miànbào"] },
      { id: "q13", l: 2, mode: "mc", q: "Từ nào là bữa sáng?", a: "早饭", o: ["午饭", "晚饭"] },
      { id: "q14", l: 2, mode: "tf", q: "Vương Nhất Tuyết đã ăn sáng rồi mới vào quán.", a: "Sai", why: "我还没吃早饭: chưa ăn sáng." },

      { id: "q15", l: 3, mode: "mc", q: "Gọi khách nam lịch sự là gì?", a: "先生", o: ["女士", "学生"] },
      { id: "q16", l: 3, mode: "listen", say: "太多了，我要一半吧。", q: "Nghe. Khách muốn gì?", a: "lấy một nửa", o: ["lấy thêm", "không lấy nữa"] },
      { id: "q17", l: 3, mode: "mc", q: "Một cân có 四十个. Nửa cân có mấy cái?", a: "二十个", o: ["十四个", "八十个"] },
      { id: "q18", l: 3, mode: "mc", q: "一___茶", a: "杯", o: ["个", "本"] },
      { id: "q19", l: 3, mode: "order", q: "Cho tôi một tách trà nhé.", a: ["请", "给我", "一杯", "茶吧。"] },
      { id: "q20", l: 3, mode: "tone", say: "一半", q: "Nghe và chọn pinyin đúng.", a: "yíbàn", o: ["yìbǎn", "yíbān"] },
      { id: "q21", l: 3, mode: "tf", q: "半斤 nhiều hơn 一斤.", a: "Sai", why: "半斤 là nửa cân." },

      { id: "q22", l: 4, mode: "mc", q: "我可以坐这儿吗？ Trả lời đồng ý:", a: "没问题，请坐。", o: ["不可以坐。", "我不知道您。"] },
      { id: "q23", l: 4, mode: "mc", q: "我要热水，请___我一杯热水。", a: "给", o: ["问", "卖"] },
      { id: "q24", l: 4, mode: "listen", say: "您还要什么？", q: "Nghe. Người phục vụ hỏi gì?", a: "dùng thêm gì", o: ["mấy người", "bao nhiêu tiền"] },
      { id: "q25", l: 4, mode: "order", q: "Tôi lấy nửa cân sủi cảo.", a: ["我", "要", "半斤", "饺子。"] },
      { id: "q26", l: 4, mode: "tone", say: "服务员", q: "Nghe và chọn pinyin đúng.", a: "fúwùyuán", o: ["fùwúyuán", "fúwùyuǎn"] },
      { id: "q27", l: 4, mode: "listen", say: "女士，请坐！您喝什么？", q: "Nghe và chọn câu trả lời hợp.", a: "请给我一杯茶。", o: ["我是服务员。", "我不卖手机。"] },
      { id: "q28", l: 4, mode: "tf", q: "Uống trà thì dùng lượng từ 杯.", a: "Đúng" },
    ],

    menu: { drink: [["茶", "一杯茶", "một tách trà"], ["牛奶", "一杯牛奶", "một cốc sữa"], ["热水", "一杯热水", "một cốc nước nóng"]], food: [["面包", "一个面包", "một cái bánh mì"], ["鸡蛋", "两个鸡蛋", "hai quả trứng"], ["饺子", "半斤饺子", "nửa cân sủi cảo"]] },
  };
  const U = window.PCA_UNIT, M = U.menu;
  U.order = (d, f) => `请给我${M.drink[d][1]}和${M.food[f][1]}。`; U.orderVi = (d, f) => `Cho tôi ${M.drink[d][2]} và ${M.food[f][2]}.`;
  U.extraSay = ["好的。", "您要什么？", "一斤饺子四十个。", "半斤饺子二十个。"]; M.drink.forEach((_, d) => M.food.forEach((__, f) => U.extraSay.push(U.order(d, f))));
  const steam = '<path d="M-22-96q-12-16 0-32t0-32M8-96q-12-16 0-32t0-32" fill="none" stroke="#cfe9dd" stroke-width="7" stroke-linecap="round"/>';
  U.food = {
    "茶": `<g>${steam}<ellipse cy="4" rx="100" ry="16" fill="#d9ece3"/><path d="M-62-84H58c0 56-20 84-44 88h-32c-24-4-44-32-44-88z" fill="#fff" stroke="#2d1216" stroke-width="5"/><path d="M56-70c44-8 44 48-8 46" fill="none" stroke="#2d1216" stroke-width="9"/><ellipse cx="-2" cy="-84" rx="60" ry="13" fill="#b5651d" stroke="#2d1216" stroke-width="5"/></g>`,
    "牛奶": '<g><path d="M-44-150h88L36 6h-72z" fill="#d6ebf5" stroke="#2d1216" stroke-width="5" stroke-linejoin="round"/><path d="M-39-112h78L33 2h-66z" fill="#fff"/><ellipse cy="-112" rx="39" ry="8" fill="#f1f4f6"/></g>',
    "热水": `<g>${steam}<path d="M-54-90H46V-8q0 14-14 14h-72q-14 0-14-14z" fill="#9fe0c3" stroke="#2d1216" stroke-width="5"/><path d="M46-72c44 0 44 52 0 52" fill="none" stroke="#2d1216" stroke-width="9"/><ellipse cx="-4" cy="-90" rx="50" ry="11" fill="#d6ebf5" stroke="#2d1216" stroke-width="5"/></g>`,
    "面包": '<g><ellipse cy="4" rx="116" ry="17" fill="#d9ece3"/><path d="M-88-2c-22-40-6-86 88-86S110-42 88-2z" fill="#d98f45" stroke="#2d1216" stroke-width="5" stroke-linejoin="round"/><path d="M-46-70q10 16 4 34M-6-78q10 18 4 38M36-74q10 16 4 34" fill="none" stroke="#fbe0b0" stroke-width="9" stroke-linecap="round"/></g>',
    "鸡蛋": '<g><ellipse cy="2" rx="118" ry="24" fill="#d9ece3"/><path d="M-96-14c4-26 40-24 58-26s46 2 44 20-26 18-52 20-54 8-50-14z" fill="#fff" stroke="#2d1216" stroke-width="4"/><ellipse cx="-44" cy="-24" rx="19" ry="12" fill="#ffb52e"/><path d="M4-8c2-24 36-26 54-26s42 6 38 22-24 16-46 18S0 12 4-8z" fill="#fff" stroke="#2d1216" stroke-width="4"/><ellipse cx="50" cy="-18" rx="19" ry="12" fill="#ffb52e"/></g>',
    "饺子": '<g><ellipse cy="0" rx="128" ry="28" fill="#d9ece3"/>' + [[-66, -14], [0, -10], [66, -14], [-34, -42], [34, -42]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M-40 6C-36-34 36-34 40 6 22 18-22 18-40 6z" fill="#fff6e4" stroke="#2d1216" stroke-width="4"/><path d="M-26-10q4 8 2 14M-8-17q4 10 2 16M10-17q4 10 2 16M26-10q2 8 0 12" fill="none" stroke="#c9ad7c" stroke-width="4" stroke-linecap="round"/></g>`).join("") + "</g>",
  };
  U.icon = (k) => `<svg class="fd" viewBox="-135 -170 270 200" aria-hidden="true">${U.food[k]}</svg>`;
  U.tray = (d, f) => `<svg class="tray" viewBox="0 0 640 300" aria-hidden="true"><path d="M30 232h580l-34 48H64z" fill="#c98d4f"/><path d="M14 214h612v24H14z" rx="12" fill="#e0a766"/><g transform="translate(180 214)">${U.food[M.drink[d][0]]}</g><g transform="translate(430 212)">${U.food[M.food[f][0]]}</g></svg>`;
})();
