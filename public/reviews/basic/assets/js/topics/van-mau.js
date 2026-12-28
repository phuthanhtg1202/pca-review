/* Basic 4: the finals. Content only; the slide kinds are in ../_kit/basic-kit.js */
window.BASIC_TOPIC = {
  id: "van-mau", py: "yùn mǔ", hero: "art/hero",
  end: "Mở miệng đủ to, tròn môi đủ tròn. Mỗi ngày đọc to hai bảng vận mẫu một lần nhé!",
  lexicon: { "韵母": "yùn mǔ", "声母": "shēng mǔ", "声调": "shēng diào", "单韵母": "dān yùn mǔ", "复韵母": "fù yùn mǔ", "鼻韵母": "bí yùn mǔ", "总表": "zǒng biǎo", "再见": "zài jiàn",
    "好": "hǎo", "啊": "ā", "波": "bō", "鹅": "é", "衣": "yī", "乌": "wū", "鱼": "yú", "去": "qù", "爸爸": "bà ba", "外婆": "wài pó", "喝": "hē", "一": "yī", "机场": "jī chǎng", "书": "shū", "绿色": "lǜ sè", "基": "jī", "资": "zī", "知": "zhī", "汉字": "hàn zì", "知道": "zhī dào",
    "爱": "ài", "来": "lái", "买": "mǎi", "菜": "cài", "杯": "bēi", "飞": "fēi", "北": "běi", "累": "lèi", "猫": "māo", "高": "gāo", "跑": "pǎo", "狗": "gǒu", "口": "kǒu", "楼": "lóu", "走": "zǒu",
    "鸭": "yā", "叶": "yè", "挖": "wā", "窝": "wō", "家": "jiā", "谢谢": "xiè xie", "说话": "shuō huà", "桌子": "zhuō zi", "腰": "yāo", "歪": "wāi", "月": "yuè", "耳": "ěr", "票": "piào", "快": "kuài", "雪": "xuě", "耳朵": "ěr duo",
    "安": "ān", "恩": "ēn", "昂": "áng", "灯": "dēng", "饭": "fàn", "门": "mén", "忙": "máng", "冷": "lěng", "烟": "yān", "羊": "yáng", "弯": "wān", "王": "wáng", "钱": "qián", "想": "xiǎng", "喜欢": "xǐ huan", "忘": "wàng",
    "音": "yīn", "英": "yīng", "东": "dōng", "用": "yòng", "今天": "jīn tiān", "苹果": "píng guǒ", "中国": "zhōng guó", "熊猫": "xióng māo", "温": "wēn", "翁": "wēng", "远": "yuǎn", "云": "yún", "准备": "zhǔn bèi", "老翁": "lǎo wēng", "运动": "yùn dòng",
    "放": "fàng", "新": "xīn", "星": "xīng", "真": "zhēn", "蒸": "zhēng", "六": "liù", "水": "shuǐ", "春": "chūn", "熬": "áo", "欧": "ōu", "优": "yōu", "微": "wēi", "牛": "niú", "四": "sì" },
  parts: [
    { zh: "单韵母", py: "dān yùn mǔ", title: "Sáu vận mẫu đơn", img: "art/scene-1", slides: [
      { k: "anat", h: "Vận mẫu là gì?", i: "h", f: "ǎo", zh: "好", parts: [["声母", "Thanh mẫu", "Phụ âm đứng đầu: h"], ["韵母", "Vận mẫu", "Phần còn lại, giống vần: ao"], ["声调", "Thanh điệu", "Đường giọng, ghi trên vận mẫu"]] },
      { k: "sounds", h: "Mở miệng: a o e", it: [["a", "啊", "Há miệng to, đọc như a tiếng Việt.", "爸爸", "bố"], ["o", "波", "Tròn môi, gần giống “uô” đọc lướt.", "外婆", "bà ngoại", "hsk2.5/w-nainai"], ["e", "鹅", "Không tròn môi, gần giống ơ hơi ngả sang ưa.", "喝", "uống"]], tip: "Chữ e đứng một mình không đọc như e tiếng Việt. Âm o ở đây nghe trong bo." },
      { k: "sounds", h: "Khép miệng: i u ü", it: [["i", "衣", "Đọc như i tiếng Việt, môi kéo sang hai bên.", "一", "một"], ["u", "乌", "Đọc như u tiếng Việt, môi tròn.", "书", "sách"], ["ü", "鱼", "Lưỡi như i, môi tròn như u.", "绿色", "màu xanh lá"]], tip: "Âm ü gần giống “uy” đọc liền thành một âm." },
      { k: "idea", h: "Tìm âm ü trước gương", img: "art/mirror", pts: [["Đọc i thật dài.", "衣"], "Giữ nguyên lưỡi, từ từ tròn môi lại.", ["Âm nghe được chính là ü.", "鱼"], ["Sau j, q, x, y ta viết u nhưng vẫn đọc ü.", "去"]] },
      { k: "sounds", h: "Chữ i có ba cách đọc", it: [["ji", "基", "Đọc như i tiếng Việt.", "机场", "sân bay"], ["zi", "资", "Sau z, c, s: gần giống ư, lưỡi sát răng.", "汉字", "chữ Hán"], ["zhi", "知", "Sau zh, ch, sh, r: gần giống ư, giữ lưỡi uốn.", "知道", "biết"]] },
    ] },
    { zh: "复韵母", py: "fù yùn mǔ", title: "Vận mẫu kép", img: "art/scene-2", slides: [
      { k: "grid", h: "Bốn vần gần giống tiếng Việt", rows: [["", "Gần giống", "", "", "", ""], ["ai", "ai", ["ài", "爱", 1], ["lái", "来", 1], ["mǎi", "买", 1], ["cài", "菜", 1]], ["ei", "ây", ["bēi", "杯", 1], ["fēi", "飞", 1], ["běi", "北", 1], ["lèi", "累", 1]], ["ao", "ao", ["māo", "猫", 1], ["hǎo", "好", 1], ["pǎo", "跑", 1], ["gāo", "高", 1]], ["ou", "âu", ["gǒu", "狗", 1], ["kǒu", "口", 1], ["lóu", "楼", 1], ["zǒu", "走", 1]]] },
      { k: "sounds", h: "Lướt nhanh rồi mở miệng", it: [["ia", "鸭", "Đọc i rồi lướt nhanh sang a.", "家", "nhà"], ["ie", "叶", "Đọc i rồi lướt sang ê.", "谢谢", "cảm ơn"], ["ua", "挖", "Gần giống “oa”, không như “ua” trong “mua”.", "说话", "nói chuyện"], ["uo", "窝", "Gần giống “uô”.", "桌子", "cái bàn"]], tip: "Khi không có thanh mẫu, i viết thành y và u viết thành w, như 鸭 và 挖." },
      { k: "sounds", h: "Bốn vần cần luyện thêm", it: [["iao", "腰", "Đọc i rồi lướt sang ao.", "票", "vé"], ["uai", "歪", "Gần giống “oai”.", "快", "nhanh"], ["üe", "月", "Đọc ü rồi lướt sang ê.", "雪", "tuyết"], ["er", "耳", "Đọc ơ rồi cuốn đầu lưỡi lên.", "耳朵", "tai"]] },
    ] },
    { zh: "鼻韵母", py: "bí yùn mǔ", title: "Vận mẫu mũi", img: "art/scene-3", slides: [
      { k: "sounds", h: "Đuôi n và đuôi ng", it: [["an", "安", "Gần giống “an”.", "饭", "cơm"], ["en", "恩", "Gần giống “ân”.", "门", "cửa"], ["ang", "昂", "Gần giống “ang”.", "忙", "bận"], ["eng", "灯", "Gần giống “âng”.", "冷", "lạnh"]], tip: "Đuôi n: đầu lưỡi chạm lợi trên. Đuôi ng: cuống lưỡi nâng lên." },
      { k: "sounds", h: "Vần có i, o và đuôi mũi", it: [["in", "音", "Gần giống “in”.", "今天", "hôm nay"], ["ing", "英", "Đọc i rồi khép bằng ng, không đọc “inh”.", "苹果", "quả táo"], ["ong", "东", "Gần giống “ung”, môi tròn.", "中国", "Trung Quốc"], ["iong", "用", "Đọc i rồi lướt sang ung.", "熊猫", "gấu trúc"]] },
      { k: "sounds", h: "Lướt qua i hoặc u", it: [["ian", "烟", "Gần giống “iên”, a đọc gần như e.", "钱", "tiền"], ["iang", "羊", "Đọc i rồi lướt sang ang.", "想", "muốn, nhớ"], ["uan", "弯", "Gần giống “oan”.", "喜欢", "thích"], ["uang", "王", "Gần giống “oang”.", "忘", "quên"]], tip: "Chữ ian viết có a nhưng không đọc là “i-an”." },
      { k: "sounds", h: "Bốn vần còn lại", it: [["uen", "温", "Gần giống “uân”.", "准备", "chuẩn bị"], ["ueng", "翁", "Gần giống “uâng”. Rất ít gặp.", "老翁", "ông lão", "art/laoweng"], ["üan", "远", "Đọc ü rồi lướt sang an, gần giống “uyen”.", "远", "xa"], ["ün", "云", "Đọc ü rồi khép bằng n, gần giống “uyn”.", "运动", "vận động"]] },
      { k: "vs", h: "Nghe kỹ đuôi n và ng", ab: [["-n", "Đầu lưỡi chạm lợi trên"], ["-ng", "Cuống lưỡi nâng, đầu lưỡi tự do"]], pairs: [["饭", "cơm", "放", "đặt, để"], ["新", "mới", "星", "ngôi sao"], ["真", "thật", "蒸", "hấp"]], tip: "Đọc xong, giữ nguyên lưỡi một giây để tự kiểm tra." },
    ] },
    { zh: "总表", py: "zǒng biǎo", title: "Bảng vận mẫu đầy đủ", img: "art/scene-4", slides: [
      { k: "rule", h: "Ba vần được viết gọn", lead: "Có thanh mẫu đứng trước thì bỏ chữ ở giữa, nhưng vẫn đọc lướt qua.", rows: [["l + iou", "liù", "iou viết là iu: 六 là số sáu", "六"], ["sh + uei", "shuǐ", "uei viết là ui: 水 là nước", "水"], ["ch + uen", "chūn", "uen viết là un: 春 là mùa xuân", "春"]] },
      { k: "grid", h: "Vận mẫu đơn, kép và er", tip: "Các ô o và ei có kèm b phía trước để dễ nghe.", rows: [["Đơn", ["a", "啊"], ["o", "波"], ["e", "鹅"], ["i", "衣"], ["u", "乌"], ["ü", "鱼"]], ["Kép", ["ai", "爱"], ["ei", "杯"], ["ao", "熬"], ["ou", "欧"], ["er", "耳"], ""], ["Đầu là i", ["ia", "鸭"], ["ie", "叶"], ["iao", "腰"], ["iou", "优"], "", ""], ["Đầu là u", ["ua", "挖"], ["uo", "窝"], ["uai", "歪"], ["uei", "微"], "", ""], ["Đầu là ü", ["üe", "月"], "", "", "", "", ""]] },
      { k: "grid", h: "16 vận mẫu mũi", tip: "Các ô eng và ong có kèm d phía trước để dễ nghe.", rows: [["", ["an", "安"], ["en", "恩"], ["ang", "昂"], ["eng", "灯"], ["ong", "东"]], ["Đầu là i", ["ian", "烟"], ["in", "音"], ["iang", "羊"], ["ing", "英"], ["iong", "用"]], ["Đầu là u", ["uan", "弯"], ["uen", "温"], ["uang", "王"], ["ueng", "翁"], ""], ["Đầu là ü", ["üan", "远"], ["ün", "云"], "", "", ""]] },
    ] },
  ],
  quiz: [
    { k: "ask", q: "Đọc ü như thế nào?", a: "Lưỡi như i, môi tròn lại", o: ["Lưỡi như u, môi kéo sang hai bên", "Há miệng to như a"], why: "Đọc i, giữ nguyên lưỡi rồi tròn môi lại." },
    { k: "ask", t: "py", q: "Nghe rồi chọn: cách viết nào đúng?", hear: "绿色", a: "lǜsè", o: ["lùsè", "lìsè"], why: "绿色 là màu xanh lá, có âm ü." },
    { k: "ask", q: "Chữ i trong pinyin của 四 đọc gần giống âm nào?", hear: "四", a: "ư", o: ["i", "ê"], why: "Sau z, c, s, chữ i đọc gần giống ư." },
    { k: "ask", t: "py", q: "Nghe rồi chọn: đuôi n hay ng?", hear: "饭", a: "fàn", o: ["fàng", "fèng"], why: "饭 là cơm. Đuôi n, đầu lưỡi chạm lợi trên." },
    { k: "ask", t: "py", q: "Nghe rồi chọn: đuôi n hay ng?", hear: "星", a: "xīng", o: ["xīn", "xiān"], why: "星 là ngôi sao. Đuôi ng, cuống lưỡi nâng lên." },
    { k: "ask", t: "py", q: "“Con bò” viết pinyin thế nào cho đúng?", hear: "牛", a: "niú", o: ["nióu", "núi"], why: "牛 là con bò. n + iou viết gọn là niu, dấu đặt trên u." },
  ],
};
