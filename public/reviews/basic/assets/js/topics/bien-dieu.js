/* Basic 7: tone changes in running speech. Content only; the slide kinds are in ../_kit/basic-kit.js */
window.BASIC_TOPIC = {
  id: "bien-dieu", py: "biàn diào", hero: "art/hero",
  end: "Không cần tính toán khi nói. Nghe nhiều và đọc cả cụm, thanh sẽ tự đổi đúng.",
  lexicon: { "变调": "biàn diào", "三声": "sān shēng", "半三声": "bàn sān shēng", "不和一": "bù hé yī", "儿化": "ér huà", "儿化轻声": "ér huà qīng shēng", "再见": "zài jiàn",
    "你好": "nǐ hǎo", "你好吗": "nǐ hǎo ma", "水果": "shuǐ guǒ", "水果酒": "shuǐ guǒ jiǔ", "很": "hěn", "很好": "hěn hǎo", "可以": "kě yǐ", "我很好": "wǒ hěn hǎo", "谢谢": "xiè xie", "老师": "lǎo shī", "北京": "běi jīng", "手机": "shǒu jī", "美国": "měi guó", "法国": "fǎ guó", "旅游": "lǚ yóu", "考试": "kǎo shì", "米饭": "mǐ fàn", "请问": "qǐng wèn", "你们": "nǐ men", "我们": "wǒ men", "椅子": "yǐ zi",
    "不是": "bú shì", "不去": "bú qù", "不吃": "bù chī", "不来": "bù lái", "不好": "bù hǎo", "一块": "yí kuài", "一个": "yí ge", "一天": "yì tiān", "一年": "yì nián", "一起": "yì qǐ", "第一": "dì yī", "一月": "yī yuè", "星期一": "xīng qī yī",
    "哪儿": "nǎr", "玩儿": "wánr", "花儿": "huār", "一点儿": "yì diǎnr", "一点": "yì diǎn", "看一看": "kàn yi kàn", "听一听": "tīng yi tīng", "好不好": "hǎo bu hǎo", "是不是": "shì bu shì", "去不去": "qù bu qù",
    "我": "wǒ", "你": "nǐ", "好": "hǎo", "老": "lǎo", "不": "bù", "一": "yī", "儿": "ér", "哪": "nǎ", "玩": "wán", "花": "huā", "个": "gè", "去": "qù", "吧": "ba", "二": "èr", "三": "sān" },
  parts: [
    { zh: "三声", py: "sān shēng", title: "Hai thanh 3 gặp nhau", img: "art/scene-1", slides: [
      { k: "idea", h: "Biến điệu là gì?", img: "art/bap-benh", pts: ["Khi nói liền, thanh của một chữ có thể đổi vì chữ đứng sau.", "Thanh 3 rất thấp. Hai thanh 3 liền nhau khó đọc, nên chữ trước đi lên thành thanh 2.", ["Viết là nǐ hǎo, nhưng đọc là ní hǎo.", "你好"]] },
      { k: "rule", h: "3 + 3 đọc thành 2 + 3", lead: "Chỉ đổi khi đọc. Khi viết pinyin vẫn ghi hai thanh 3.", rows: [["nǐ hǎo", "ní hǎo", "你好 xin chào", "你好"], ["shuǐ guǒ", "shuí guǒ", "水果 trái cây", "水果"], ["hěn hǎo", "hén hǎo", "很好 rất tốt", "很好"], ["kě yǐ", "ké yǐ", "可以 có thể, được", "可以"]] },
      { k: "rule", h: "Ba thanh 3 liền nhau", lead: "Hai chữ nào đi với nhau thì đổi trước. Chữ cuối luôn giữ thanh 3.", rows: [["wǒ hěn hǎo", "wǒ hén hǎo", "我很好: tôi rất khỏe. 很 đi với 好, còn 我 đọc thấp.", "我很好"], ["wǒ hěn hǎo", "wó hén hǎo", "Khi nói nhanh, liền một hơi, đọc thế này cũng đúng."], ["shuǐ guǒ jiǔ", "shuí guó jiǔ", "水果酒: rượu trái cây. Hai chữ đầu đều thành thanh 2.", "水果酒"]] },
      { k: "talk", h: "Nghe xem chữ nào đi lên", img: "art/chao", it: [["a", "你好！", "Chào em!"], ["b", "老师，你好！", "Em chào cô ạ!"], ["a", "你好吗？", "Em khỏe không?"], ["b", "我很好，谢谢！", "Em rất khỏe, cảm ơn cô!"]] },
    ] },
    { zh: "半三声", py: "bàn sān shēng", title: "Nửa thanh 3", img: "art/scene-2", slides: [
      { k: "idea", h: "Chỉ xuống, không nhấc lên", img: "art/scene-2", pts: ["Trước thanh 1, 2, 4 và thanh nhẹ, chỉ đọc nửa đầu của thanh 3.", ["Như 老师: giọng xuống thấp rồi sang ngay chữ sau.", "老师"], "Khi nói chuyện, cách đọc này hay gặp nhất.", "Thanh 3 đầy đủ, có nhấc lên, chỉ nghe rõ khi chữ đứng một mình hoặc ở cuối câu."] },
      { k: "grid", h: "Chữ đầu thấp, chữ sau đọc rõ thanh", rows: [["Trước thanh 1", ["lǎoshī", "老师", 1], ["Běijīng", "北京", 1], ["shǒujī", "手机", 1]], ["Trước thanh 2", ["Měiguó", "美国", 1], ["Fǎguó", "法国", 1], ["lǚyóu", "旅游", 1]], ["Trước thanh 4", ["kǎoshì", "考试", 1], ["mǐfàn", "米饭", 1], ["qǐngwèn", "请问", 1]], ["Trước thanh nhẹ", ["nǐmen", "你们", 1], ["wǒmen", "我们", 1], ["yǐzi", "椅子", 1]]] },
    ] },
    { zh: "不和一", py: "bù hé yī", title: "Chữ không và chữ một", img: "art/scene-3", slides: [
      { k: "rule", h: "不 trước thanh 4 đọc thành bú", lead: "Trước thanh 1, 2, 3 vẫn đọc là bù.", rows: [["bù shì", "不是", "Không phải. Chữ sau là thanh 4."], ["bù qù", "不去", "Không đi. Chữ sau là thanh 4."], ["bù chī", "不吃", "Không ăn. Chữ sau là thanh 1, giữ nguyên."], ["bù lái", "不来", "Không đến. Chữ sau là thanh 2, giữ nguyên."], ["bù hǎo", "不好", "Không tốt. Chữ sau là thanh 3, giữ nguyên."]] },
      { k: "rule", h: "一 đổi thanh theo chữ sau", lead: "Trước thanh 4 đọc là yí. Trước thanh 1, 2, 3 đọc là yì.", rows: [["yī kuài", "一块", "Một đồng. Trước thanh 4 là yí."], ["yī gè", "一个", "Một cái. 个 vốn là thanh 4, nên vẫn là yí."], ["yī tiān", "一天", "Một ngày. Trước thanh 1 là yì."], ["yī nián", "一年", "Một năm. Trước thanh 2 là yì."], ["yī qǐ", "一起", "Cùng nhau. Trước thanh 3 là yì."]] },
      { k: "wall", h: "Khi nào 一 giữ nguyên yī?", plain: 1, it: [["一，二，三", "một, hai, ba", "", "Khi đếm từng số"], ["第一", "thứ nhất", "", "Số thứ tự"], ["一月", "tháng một", "", "Tên tháng"], ["星期一", "thứ hai", "", "一 đứng cuối từ"]] },
      { k: "grid", h: "Đọc ngang để so sánh", rows: [["Chữ sau là", "Thanh 1", "Thanh 2", "Thanh 3", "Thanh 4"], ["不", ["bù chī", "不吃", 1], ["bù lái", "不来", 1], ["bù hǎo", "不好", 1], ["bú qù", "不去", 1]], ["一", ["yì tiān", "一天", 1], ["yì nián", "一年", 1], ["yì qǐ", "一起", 1], ["yí kuài", "一块", 1]]], tip: "Điểm chung: trước thanh 4, cả 不 và 一 đều thành thanh 2." },
    ] },
    { zh: "儿化轻声", py: "ér huà qīng shēng", title: "Cuốn lưỡi và đọc nhẹ", img: "art/scene-4", slides: [
      { k: "rule", h: "儿化: thêm r, cuốn lưỡi ở cuối", lead: "Chữ 儿 không đọc thành tiếng riêng. Miền Bắc Trung Quốc hay dùng.", rows: [["哪", "哪儿", "Ở đâu. Đọc nǎ rồi cuốn lưỡi."], ["花", "花儿", "Bông hoa. Đọc huā rồi cuốn lưỡi."], ["玩", "玩儿", "Chơi. Âm n mất đi, chỉ còn cuốn lưỡi."], ["一点", "一点儿", "Một chút. Âm n cũng mất đi."]] },
      { k: "rule", h: "一 và 不 đứng giữa thì đọc nhẹ", lead: "Khi một chữ được lặp lại, 一 hoặc 不 ở giữa đọc ngắn và nhẹ.", rows: [["kàn yī kàn", "看一看", "Xem thử một chút"], ["tīng yī tīng", "听一听", "Nghe thử một chút"], ["hǎo bù hǎo", "好不好", "Được không?"], ["shì bù shì", "是不是", "Có phải không?"], ["qù bù qù", "去不去", "Có đi không?"]] },
      { k: "phr", h: "Ghép lại thành câu", img: "art/cong-vien", it: [["你去哪儿？", "Bạn đi đâu thế?"], ["我们去玩儿，好不好？", "Mình đi chơi, được không?"], ["你去不去？", "Bạn có đi không?"], ["我们一起去吧！", "Chúng mình cùng đi nhé!"]] },
    ] },
  ],
  quiz: [
    { k: "ask", t: "py", q: "Khi nói, “trái cây” đọc thế nào?", hear: "水果", a: "shuí guǒ", o: ["shuǐ guō", "shuì guǒ"], why: "Hai thanh 3 liền nhau, chữ đầu đọc thành thanh 2. Khi viết vẫn là shuǐ guǒ." },
    { k: "ask", q: "Trong từ 老师, chữ 老 đọc thế nào?", a: "Xuống thấp, không nhấc lên", o: ["Đi lên như thanh 2", "Rơi từ cao xuống"], why: "Sau 老 là thanh 1, nên chỉ đọc nửa thanh 3." },
    { k: "ask", t: "py", q: "“Không đi” đọc thế nào?", a: "bú qù", o: ["bù qù", "bǔ qù"], why: "去 là thanh 4, nên 不 đọc thành bú: 不去." },
    { k: "ask", t: "py", q: "“Một năm” đọc thế nào?", a: "yì nián", o: ["yí nián", "yī nián"], why: "Trước thanh 2, 一 đọc là yì: 一年." },
    { k: "ask", t: "py", q: "“Thứ nhất” đọc thế nào?", a: "dì yī", o: ["dì yí", "dì yì"], why: "Số thứ tự thì 一 giữ nguyên: 第一." },
    { k: "ask", t: "py", q: "Nghe rồi chọn: bạn nghe thấy từ nào?", hear: "哪儿", a: "nǎr", o: ["nàr", "nǎ"], why: "哪儿 là ở đâu, thanh 3 và có cuốn lưỡi." },
  ],
};
