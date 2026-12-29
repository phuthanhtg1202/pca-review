/* Basic 16: simple sentences. Content only; the slide kinds are in ../_kit/basic-kit.js */
window.BASIC_TOPIC = {
  id: "cau-co-ban", py: "jī běn jù zi", hero: "art/hero",
  end: "Bạn đã học hết 16 bài Basic. Hôm nay hãy nói ba câu tiếng Trung về chính mình nhé!",
  lexicon: { "基本句子": "jī běn jù zi", "代词": "dài cí", "语序": "yǔ xù", "问答": "wèn dá", "量词": "liàng cí", "再见": "zài jiàn",
    "我们": "wǒ men", "你们": "nǐ men", "他们": "tā men", "她们": "tā men", "它们": "tā men", "们": "men",
    "我": "wǒ", "你": "nǐ", "您": "nín", "他": "tā", "她": "tā", "它": "tā",
    "妈妈": "mā ma", "老师": "lǎo shī", "学生": "xué sheng", "学校": "xué xiào", "学习": "xué xí", "汉语": "hàn yǔ", "中国": "zhōng guó", "喜欢": "xǐ huan", "因为": "yīn wèi",
    "明天": "míng tiān", "早上": "zǎo shang", "苹果": "píng guǒ", "红色": "hóng sè", "手机": "shǒu jī", "漂亮": "piào liang", "衣服": "yī fu",
    "不是": "bú shì", "不去": "bú qù", "不": "bù", "没有": "méi yǒu", "没": "méi",
    "什么": "shén me", "为什么": "wèi shén me", "怎么": "zěn me", "哪儿": "nǎr", "谁": "shéi", "几": "jǐ",
    "一个": "yí ge", "这个": "zhè ge", "一只": "yì zhī", "一件": "yí jiàn", "一条": "yì tiáo", "一本": "yì běn",
    "个": "gè", "只": "zhī", "件": "jiàn", "条": "tiáo", "本": "běn", "杯": "bēi", "两": "liǎng", "二": "èr", "三": "sān", "一": "yī",
    "喝": "hē", "茶": "chá", "看": "kàn", "书": "shū", "吃": "chī", "饭": "fàn", "去": "qù", "学": "xué", "爱": "ài", "在": "zài", "家": "jiā", "的": "de", "是": "shì", "很": "hěn", "忙": "máng", "了": "le", "有": "yǒu", "吗": "ma", "呢": "ne", "人": "rén", "猫": "māo", "鱼": "yú", "这": "zhè", "那": "nà" },
  parts: [
    { zh: "代词", py: "dài cí", title: "Ai làm gì?", img: "art/scene-1", slides: [
      { k: "wall", h: "Sáu từ để gọi người và vật", it: [["我", "tôi"], ["你", "bạn"], ["您", "ông, bà, thầy, cô", "", "cách gọi lịch sự"], ["他", "anh ấy"], ["她", "cô ấy"], ["它", "nó", "", "đồ vật, con vật"]] },
      { k: "rule", h: "Thêm 们 khi có nhiều người", lead: "们 là thanh nhẹ, đọc ngắn và nhẹ.", rows: [["我", "我们", "chúng tôi, chúng ta"], ["你", "你们", "các bạn"], ["他", "他们", "họ (toàn nam, hoặc có cả nam và nữ)"], ["她", "她们", "họ (toàn nữ)"], ["它", "它们", "chúng (đồ vật, con vật)"]] },
      { k: "phr", h: "Câu cơ bản: giống tiếng Việt", img: "art/scene-1", it: [["我喝茶。", "Tôi uống trà.", "hsk1.13/w-cha"], ["她看书。", "Cô ấy đọc sách.", "hsk2.10/d-kao0"], ["他学习汉语。", "Anh ấy học tiếng Trung.", "hsk1.9/w-xuexi"], ["我爱妈妈。", "Tôi yêu mẹ.", "hsk1.4/w-mama"]] },
    ] },
    { zh: "语序", py: "yǔ xù", title: "Trật tự khác tiếng Việt", img: "art/scene-2", slides: [
      { k: "idea", h: "Xếp câu theo thứ tự này", img: "art/scene-2", pts: ["Ai + khi nào + ở đâu + làm gì.", ["我明天在学校学习。 Ngày mai tôi học ở trường.", "我明天在学校学习。"], ["Thời gian cũng có thể đứng đầu câu: 明天我去。", "明天我去。"], ["Nơi muốn đến vẫn đứng sau 去: 我去学校。", "我去学校。"]] },
      { k: "rule", h: "Khi nào, ở đâu: đứng trước động từ", lead: "Tiếng Việt thường để ở cuối câu, tiếng Trung đưa lên trước động từ.", rows: [["明天", "我明天去", "Tiếng Việt: Tôi đi ngày mai."], ["早上", "她早上喝茶", "Tiếng Việt: Cô ấy uống trà buổi sáng."], ["在学校", "我在学校学习", "Tiếng Việt: Tôi học ở trường."], ["在家", "我们在家吃饭", "Tiếng Việt: Chúng tôi ăn cơm ở nhà."]] },
      { k: "rule", h: "Phần miêu tả đứng trước, có 的", lead: "Tiếng Việt nói “sách của tôi”, tiếng Trung nói “tôi 的 sách”.", rows: [["书", "我的书", "sách của tôi"], ["苹果", "红色的苹果", "táo màu đỏ"], ["手机", "老师的手机", "điện thoại của cô giáo"], ["妈妈", "我妈妈", "mẹ tôi (với người thân, thường bỏ 的)"]] },
    ] },
    { zh: "问答", py: "wèn dá", title: "Kể, phủ định và hỏi", img: "art/scene-3", slides: [
      { k: "vs", h: "Dùng 是 hay 很?", ab: [["是", "Là: đứng trước danh từ"], ["很", "Đứng trước tính từ, không cần 是"]], pairs: [["她是老师。", "Cô ấy là giáo viên.", "她很漂亮。", "Cô ấy xinh."], ["我是学生。", "Tôi là học sinh.", "我很忙。", "Tôi bận."]], tip: "Đừng nói 她是漂亮. 很 nghĩa là rất, nhưng trong câu như vậy nghĩa của nó thường rất nhẹ." },
      { k: "rule", h: "Nói “không”: 不 và 没有", rows: [["我喝茶", "我不喝茶", "Không làm, không muốn: 不 + động từ."], ["她是老师", "她不是老师", "Phủ định 是 chỉ dùng 不."], ["他很忙", "他不忙", "Tính từ: thay 很 bằng 不."], ["我有手机", "我没有手机", "Phủ định 有 là 没有, không nói 不有."], ["他去了", "他没去", "Chưa làm hoặc đã không làm: 没 + động từ, bỏ 了."]] },
      { k: "idea", h: "Câu hỏi với 吗 và 呢", img: "art/ask", pts: [["Thêm 吗 vào cuối câu kể là thành câu hỏi.", "你喝茶吗？"], ["你喝茶吗？ Bạn uống trà không?", "你喝茶吗？"], ["Trả lời: 喝 là có, 不喝 là không.", "不喝。"], ["Hỏi lại bằng 呢: 我喝茶，你呢？ Còn bạn?", "我喝茶，你呢？"]] },
      { k: "wall", h: "Sáu từ để hỏi", it: [["什么", "cái gì"], ["谁", "ai"], ["哪儿", "ở đâu"], ["几", "mấy"], ["怎么", "thế nào, bằng cách nào"], ["为什么", "vì sao"]] },
      { k: "rule", h: "Từ để hỏi đứng tại chỗ", lead: "Muốn hỏi phần nào, thay từ để hỏi vào đúng phần đó.", rows: [["我喝茶", "你喝什么？", "什么 thay cho 茶."], ["他是老师", "他是谁？", "谁 thay cho 老师."], ["我去学校", "你去哪儿？", "哪儿 thay cho 学校."], ["我有三本书", "你有几本书？", "几 thay cho 三."]] },
      { k: "talk", h: "Làm quen", img: "art/meet", it: [["a", "你是学生吗？", "Em là học sinh à?"], ["b", "是。您呢？", "Vâng ạ. Còn cô?"], ["a", "我是老师。你为什么学汉语？", "Cô là giáo viên. Vì sao em học tiếng Trung?"], ["b", "因为我喜欢中国。", "Vì em thích Trung Quốc."]] },
    ] },
    { zh: "量词", py: "liàng cí", title: "Lượng từ: cái, con, quyển", img: "art/scene-4", slides: [
      { k: "idea", h: "Số + lượng từ + danh từ", img: "art/scene-4", pts: [["Thứ tự giống tiếng Việt: ba quyển sách là 三本书.", "三本书"], "Không bỏ lượng từ: đừng nói 三书.", ["Đếm hai thứ thì dùng 两, không dùng 二: 两本书.", "两本书"], ["个 là lượng từ dùng nhiều nhất: 一个人.", "一个人"]] },
      { k: "wall", h: "Mỗi loại một lượng từ", it: [["一个人", "một người", "hsk1.2/w-wo"], ["两本书", "hai quyển sách", "art/two-books"], ["三杯茶", "ba cốc trà", "art/three-teas"], ["一只猫", "một con mèo", "hsk1.8/w-mao"], ["一件衣服", "một chiếc áo", "hsk1.10/w-jian"], ["一条鱼", "một con cá", "hsk2.6/w-yu"]] },
      { k: "rule", h: "这 và 那 cũng cần lượng từ", lead: "Tiếng Việt đặt “này, đó” ở cuối, tiếng Trung đặt 这, 那 lên đầu.", rows: [["人", "这个人", "người này: 这 + 个 + 人"], ["书", "那本书", "quyển sách đó: 那 + 本 + 书"], ["猫", "这只猫", "con mèo này: 这 + 只 + 猫"], ["衣服", "那件衣服", "chiếc áo đó: 那 + 件 + 衣服"]] },
      { k: "talk", h: "Con mèo này của ai?", img: "art/whose-cat", it: [["a", "这只猫是谁的？", "Con mèo này của ai?"], ["b", "是我的。", "Của em ạ."], ["a", "它很漂亮！你有几只猫？", "Nó đẹp quá! Em có mấy con mèo?"], ["b", "我有两只猫。", "Em có hai con mèo."]] },
    ] },
  ],
  quiz: [
    { k: "ask", q: "“Ngày mai tôi đi.” Câu nào đúng?", a: "我明天去。", o: ["我去明天。", "去我明天。"], why: "Thời gian đứng trước động từ." },
    { k: "ask", q: "“Sách của tôi” nói thế nào?", a: "我的书", o: ["书的我", "书我的"], why: "Chủ của đồ vật đứng trước, rồi đến 的." },
    { k: "ask", q: "“Cô ấy xinh.” Câu nào đúng?", a: "她很漂亮。", o: ["她是漂亮。", "她漂亮很。"], why: "Trước tính từ dùng 很, không dùng 是." },
    { k: "ask", q: "Nghe rồi chọn nghĩa đúng.", hear: "你去哪儿？", a: "Bạn đi đâu?", o: ["Bạn đi với ai?", "Bạn đi khi nào?"], why: "哪儿 là ở đâu, đứng ngay sau 去." },
    { k: "ask", q: "“Tôi không có điện thoại.” Câu nào đúng?", a: "我没有手机。", o: ["我不有手机。", "我手机不。"], why: "Phủ định của 有 luôn là 没有." },
    { k: "ask", q: "Một con mèo: dùng lượng từ nào?", img: "hsk1.8/w-mao", a: "一只猫", o: ["一本猫", "一杯猫"], why: "只 dùng cho mèo và nhiều con vật khác. 本 đếm sách, 杯 đếm cốc." },
  ],
};
