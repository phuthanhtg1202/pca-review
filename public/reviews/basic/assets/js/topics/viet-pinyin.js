/* Basic 6: the spelling rules of pinyin. Content only; the slide kinds are in ../_kit/basic-kit.js */
window.BASIC_TOPIC = {
  id: "viet-pinyin", py: "pīn xiě guī zé", hero: "art/hero",
  end: "Đặt dấu đúng chỗ, thêm y và w, bỏ hai chấm đúng lúc. Bạn viết được pinyin rồi!",
  lexicon: { "拼写规则": "pīn xiě guī zé", "标调": "biāo diào", "开头": "kāi tóu", "省略": "shěng lüè", "连写": "lián xiě", "再见": "zài jiàn", "谢谢": "xiè xie", "努力": "nǔ lì", "旅行": "lǚ xíng", "西安": "Xī ān", "女儿": "nǚ ér", "海鸥": "hǎi ōu", "天安门": "Tiān ān mén", "朋友": "péng you", "老师": "lǎo shī", "学生": "xué shēng", "北京": "Běi jīng", "中国": "Zhōng guó", "李文": "Lǐ Wén", "王老师": "Wáng lǎo shī", "你好": "nǐ hǎo",
    "好": "hǎo", "多": "duō", "谢": "xiè", "你": "nǐ", "六": "liù", "九": "jiǔ", "水": "shuǐ", "贵": "guì", "猫": "māo", "快": "kuài", "山": "shān", "国": "guó", "雪": "xuě", "狗": "gǒu", "牛": "niú", "球": "qiú", "对": "duì", "回": "huí", "衣": "yī", "五": "wǔ", "雨": "yǔ", "音": "yīn", "英": "yīng", "鸭": "yā", "也": "yě", "药": "yào", "羊": "yáng", "有": "yǒu", "我": "wǒ", "外": "wài", "晚": "wǎn", "位": "wèi", "问": "wèn", "鱼": "yú", "月": "yuè", "远": "yuǎn", "云": "yún",
    "句": "jù", "去": "qù", "学": "xué", "元": "yuán", "路": "lù", "绿": "lǜ", "女": "nǚ", "炉": "lú", "驴": "lǘ", "春": "chūn", "休": "xiū", "先": "xiān", "是": "shì" },
  parts: [
    { zh: "标调", py: "biāo diào", title: "Đặt dấu thanh", img: "art/scene-1", slides: [
      { k: "idea", h: "Dấu thanh đặt ở đâu?", img: "art/scene-1", pts: ["Dấu thanh luôn nằm trên một nguyên âm.", "Tìm theo thứ tự: a, o, e, i, u, ü. Gặp chữ nào trước thì đặt dấu trên chữ đó.", "Riêng iu và ui thì đặt dấu trên chữ đứng sau.", "Thanh nhẹ không ghi dấu."] },
      { k: "rule", h: "Tìm lần lượt a, o, e, i, u, ü", rows: [["hao", "hǎo", "Có a: đặt trên a. 好 là tốt.", "好"], ["duo", "duō", "Không có a, có o: đặt trên o. 多 là nhiều.", "多"], ["xie", "xiè", "Có i và e: ưu tiên e. 谢 là cảm ơn.", "谢"], ["ni", "nǐ", "Chỉ có i: đặt trên i và bỏ dấu chấm. 你 là bạn.", "你"], ["nü", "nǚ", "Chỉ có ü: vẫn giữ hai chấm. 女 là nữ.", "女"]] },
      { k: "rule", h: "iu và ui: đặt trên chữ sau", lead: "Hai vần này không theo thứ tự. Chữ nào đứng sau thì chữ đó mang dấu.", rows: [["liu", "liù", "u đứng sau. 六 là số sáu.", "六"], ["jiu", "jiǔ", "u đứng sau. 九 là số chín.", "九"], ["shui", "shuǐ", "i đứng sau. 水 là nước.", "水"], ["gui", "guì", "i đứng sau. 贵 là đắt.", "贵"]] },
      { k: "grid", h: "Nhìn xem dấu nằm ở đâu", tip: "Bấm vào từng ô để nghe, rồi chỉ ra chữ cái mang dấu.", rows: [["Có a", ["māo", "猫", 1], ["kuài", "快", 1], ["shān", "山", 1]], ["Có o hoặc e", ["guó", "国", 1], ["gǒu", "狗", 1], ["xuě", "雪", 1]], ["iu", ["niú", "牛", 1], ["qiú", "球", 1], ["jiǔ", "九", 1]], ["ui", ["duì", "对", 1], ["huí", "回", 1], ["shuǐ", "水", 1]]] },
    ] },
    { zh: "开头", py: "kāi tóu", title: "Mở đầu bằng y và w", img: "art/scene-2", slides: [
      { k: "rule", h: "Vần đứng một mình", lead: "Trước i, u, ü không có phụ âm thì thêm y hoặc w.", rows: [["i", "yī", "Thêm y. 衣 là áo.", "衣"], ["in", "yīn", "Thêm y. 音 là âm thanh.", "音"], ["ing", "yīng", "Thêm y. 英 có trong tên nước Anh.", "英"], ["u", "wǔ", "Thêm w. 五 là số năm.", "五"], ["ü", "yǔ", "Thêm y, bỏ hai chấm. 雨 là mưa.", "雨"]] },
      { k: "rule", h: "Sau i còn nguyên âm: đổi i thành y", rows: [["ia", "yā", "鸭 là con vịt.", "鸭"], ["ie", "yě", "也 là cũng.", "也"], ["iao", "yào", "药 là thuốc.", "药"], ["iou", "yǒu", "有 là có.", "有"], ["iang", "yáng", "羊 là con cừu, con dê.", "羊"]] },
      { k: "rule", h: "Sau u còn nguyên âm: đổi u thành w", rows: [["uo", "wǒ", "我 là tôi.", "我"], ["uai", "wài", "外 là bên ngoài.", "外"], ["uan", "wǎn", "晚 là muộn, tối.", "晚"], ["uei", "wèi", "位 dùng khi đếm người, lịch sự.", "位"], ["uen", "wèn", "问 là hỏi.", "问"]] },
      { k: "rule", h: "Vần có ü: thêm y, bỏ hai chấm", lead: "Viết là yu nhưng vẫn đọc là ü: lưỡi như khi nói i, môi tròn lại.", rows: [["ü", "yú", "鱼 là con cá.", "鱼"], ["üe", "yuè", "月 là tháng, mặt trăng.", "月"], ["üan", "yuǎn", "远 là xa.", "远"], ["ün", "yún", "云 là mây.", "云"]] },
    ] },
    { zh: "省略", py: "shěng lüè", title: "Viết gọn lại", img: "art/scene-3", slides: [
      { k: "rule", h: "Sau j, q, x: ü bỏ hai chấm", lead: "Sau j, q, x không bao giờ có âm u, nên cứ đọc là ü.", rows: [["jü", "jù", "句 là câu.", "句"], ["qü", "qù", "去 là đi.", "去"], ["xüe", "xué", "学 là học.", "学"]] },
      { k: "vs", h: "Sau n và l: phải giữ hai chấm", ab: [["u", "Môi tròn, lưỡi lùi về sau"], ["ü", "Lưỡi như khi nói i, môi tròn"]], pairs: [["路", "con đường", "绿", "màu xanh lá"], ["炉", "bếp lò", "驴", "con lừa"], ["努力", "cố gắng", "女儿", "con gái"]], tip: "Bỏ hai chấm ở đây là thành chữ khác." },
      { k: "rule", h: "Ba vần viết gọn: iu, ui, un", lead: "Sau phụ âm, bỏ bớt chữ ở giữa. Khi đọc vẫn lướt nhẹ qua âm đã bỏ.", rows: [["liou", "liù", "iou viết gọn thành iu. 六 là số sáu.", "六"], ["duei", "duì", "uei viết gọn thành ui. 对 là đúng.", "对"], ["chuen", "chūn", "uen viết gọn thành un. 春 là mùa xuân.", "春"]] },
    ] },
    { zh: "连写", py: "lián xiě", title: "Viết thành từ, thành câu", img: "art/scene-4", slides: [
      { k: "rule", h: "Viết liền theo từ", lead: "Các âm tiết của một từ viết liền nhau. Giữa hai từ mới có khoảng trống.", rows: [["péng you", "péngyou", "朋友 là một từ: bạn bè.", "朋友"], ["lǎo shī", "lǎoshī", "老师 là một từ: thầy cô.", "老师"], ["wǒ shì xué shēng", "wǒ shì xuéshēng", "我是学生 có ba từ: tôi, là, học sinh.", "我是学生"]] },
      { k: "idea", h: "Viết xian thì đọc thế nào?", img: "art/xian", pts: [["Xiān là một âm tiết: 先, nghĩa là trước.", "先"], ["Xī'ān là hai âm tiết: 西安, thành phố Tây An.", "西安"], "Dấu ' giữa từ báo cho bạn biết: tách ra mà đọc."] },
      { k: "rule", h: "Khi nào cần dấu tách âm?", lead: "Âm tiết đứng sau bắt đầu bằng a, o hoặc e thì đặt dấu ' ở trước nó.", rows: [["tiān + ān + mén", "Tiān'ānmén", "Trước a. 天安门 là Thiên An Môn.", "天安门"], ["hǎi + ōu", "hǎi'ōu", "Trước o. 海鸥 là chim hải âu.", "海鸥"], ["nǚ + ér", "nǚ'ér", "Trước e. 女儿 là con gái.", "女儿"]] },
      { k: "rule", h: "Khi nào viết hoa?", rows: [["běijīng", "Běijīng", "Tên thành phố: 北京.", "北京"], ["zhōngguó", "Zhōngguó", "Tên nước: 中国.", "中国"], ["lǐ wén", "Lǐ Wén", "Họ và tên viết rời, cùng viết hoa: 李文.", "李文"], ["nǐ hǎo!", "Nǐ hǎo!", "Chữ đầu câu: 你好！", "你好！"]] },
    ] },
  ],
  quiz: [
    { k: "ask", t: "py", q: "Nghe số chín. Dấu thanh đặt ở đâu?", hear: "九", a: "jiǔ", o: ["jǐu", "jiu"], why: "Vần iu đặt dấu trên chữ đứng sau, là u." },
    { k: "ask", t: "py", q: "Nghe từ “tôi”. Cách viết nào đúng?", hear: "我", a: "wǒ", o: ["uǒ", "yǒ"], why: "Không có phụ âm đầu, uo đổi thành wo." },
    { k: "ask", t: "py", q: "Nghe từ “nữ”. Cách viết nào đúng?", hear: "女", a: "nǚ", o: ["nǔ", "nyǔ"], why: "Sau n phải giữ hai chấm của ü." },
    { k: "ask", t: "py", q: "Nghe từ “đi”. Cách viết nào đúng?", hear: "去", a: "qù", o: ["qǜ", "qiù"], why: "Sau q, ü bỏ hai chấm nhưng vẫn đọc là ü." },
    { k: "ask", t: "py", q: "Chim hải âu viết thế nào?", img: "art/seagull", hear: "海鸥", a: "hǎi'ōu", o: ["hǎiōu", "hǎi ōu"], why: "Âm tiết sau bắt đầu bằng o nên cần dấu tách âm." },
    { k: "ask", t: "py", q: "Tên thành phố này viết thế nào?", hear: "北京", a: "Běijīng", o: ["běijīng", "Běi jīng"], why: "北京 là tên riêng: viết hoa chữ đầu và viết liền." },
  ],
};
