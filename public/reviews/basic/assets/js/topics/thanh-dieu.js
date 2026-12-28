/* Basic 2: the four tones and the light tone. Content only; the slide kinds are in ../_kit/basic-kit.js */
window.BASIC_TOPIC = {
  id: "thanh-dieu", py: "sì shēng", hero: "art/hero",
  end: "Nghe đúng thanh, nói đúng nghĩa. Mỗi ngày đọc to bốn dòng ma, ba, yi, tang nhé!",
  lexicon: { "四声": "sì shēng", "一声": "yī shēng", "二声": "èr shēng", "三声": "sān shēng", "轻声": "qīng shēng", "练习": "liàn xí", "再见": "zài jiàn", "妈妈": "mā ma", "爸爸": "bà ba", "谢谢": "xiè xie", "你们": "nǐ men", "朋友": "péng you", "椅子": "yǐ zi",
    "妈": "mā", "麻": "má", "马": "mǎ", "骂": "mà", "八": "bā", "拔": "bá", "把": "bǎ", "爸": "bà", "衣": "yī", "姨": "yí", "椅": "yǐ", "意": "yì", "汤": "tāng", "糖": "táng", "躺": "tǎng", "烫": "tàng", "书": "shū", "熟": "shú", "鼠": "shǔ", "树": "shù",
    "买": "mǎi", "卖": "mài", "睡觉": "shuì jiào", "水饺": "shuǐ jiǎo", "眼睛": "yǎn jing", "眼镜": "yǎn jìng", "老师": "lǎo shī", "喝": "hē", "茶": "chá", "好": "hǎo", "看": "kàn", "吗": "ma" },
  parts: [
    { zh: "四声", py: "sì shēng", title: "Bốn đường giọng", img: "art/scene-1", slides: [
      { k: "idea", h: "Vì sao phải học thanh?", img: "art/scene-1", pts: ["Cùng một âm ma, đổi giọng là đổi nghĩa.", ["妈 là mẹ, còn 马 là con ngựa.", "马"], "Tiếng Việt có 6 thanh nên tai mình đã quen nghe giọng lên xuống. Tiếng Trung chỉ có 4 thanh và một thanh nhẹ.", "Đừng đọc theo dấu tiếng Việt: hình dấu giống nhau nhưng giọng khác nhau."] },
      { k: "tone", n: 1, zh: "妈", py: "mā", vi: "mẹ", img: "hsk1.1/t-ma1", how: "Cao và phẳng, giữ đều như ngân một nốt nhạc.", like: "Gần giống tiếng Việt không dấu, nhưng cao hơn và kéo dài hơn." },
      { k: "tone", n: 2, zh: "麻", py: "má", vi: "cây gai, cây lanh", img: "hsk1.1/t-ma2", how: "Từ giữa đi lên cao, như hỏi lại: “Hả?”", like: "Gần giống dấu sắc, nhưng bắt đầu thấp hơn và lên từ từ." },
      { k: "tone", n: 3, zh: "马", py: "mǎ", vi: "con ngựa", img: "hsk1.1/t-ma3", how: "Xuống thật thấp rồi mới nhấc lên.", like: "Gần giống dấu hỏi. Khi đứng trước chữ khác, thường chỉ xuống thấp, không nhấc lên." },
      { k: "tone", n: 4, zh: "骂", py: "mà", vi: "mắng", img: "hsk1.1/t-ma4", how: "Từ cao rơi thẳng xuống, ngắn và dứt khoát.", like: "Viết giống dấu huyền nhưng không đọc như dấu huyền. Hãy đọc như đang ra lệnh: “Đi!”" },
    ] },
    { zh: "轻声", py: "qīng shēng", title: "Thanh nhẹ", img: "art/scene-2", slides: [
      { k: "idea", h: "Thanh nhẹ là gì?", img: "art/scene-2", pts: ["Đọc ngắn và nhẹ, không có đường giọng riêng.", "Trong pinyin không ghi dấu: māma, không phải māmā.", "Hay gặp ở chữ thứ hai của từ lặp, và ở các chữ nhỏ cuối câu như 吗."] },
      { k: "wall", h: "Chữ sau đọc thật nhẹ", it: [["妈妈", "mẹ"], ["爸爸", "bố"], ["谢谢", "cảm ơn"], ["你们", "các bạn"], ["朋友", "bạn bè"], ["椅子", "cái ghế"]] },
    ] },
    { zh: "练习", py: "liàn xí", title: "Luyện tai, luyện miệng", img: "art/scene-3", slides: [
      { k: "grid", h: "Đọc ngang từng dòng, tay vẽ theo giọng", rows: [["", "Thanh 1", "Thanh 2", "Thanh 3", "Thanh 4"], ["ma", ["mā", "妈", 1], ["má", "麻", 1], ["mǎ", "马", 1], ["mà", "骂", 1]], ["ba", ["bā", "八", 1], ["bá", "拔", 1], ["bǎ", "把", 1], ["bà", "爸", 1]], ["yi", ["yī", "衣", 1], ["yí", "姨", 1], ["yǐ", "椅", 1], ["yì", "意", 1]], ["tang", ["tāng", "汤", 1], ["táng", "糖", 1], ["tǎng", "躺", 1], ["tàng", "烫", 1]], ["shu", ["shū", "书", 1], ["shú", "熟", 1], ["shǔ", "鼠", 1], ["shù", "树", 1]]] },
      { k: "vs", h: "Sai thanh là sai nghĩa", ab: [["mǎi", "Xuống thấp rồi nhấc lên"], ["mài", "Rơi thẳng xuống"]], pairs: [["买", "mua", "卖", "bán"], ["水饺", "sủi cảo", "睡觉", "ngủ"], ["眼睛", "mắt", "眼镜", "kính đeo mắt"]], tip: "Đọc từng cặp ba lần: chậm, vừa, nhanh." },
    ] },
  ],
  quiz: [
    { k: "ask", t: "tone", q: "Nghe rồi chọn: đây là thanh mấy?", hear: "糖", a: "táng", o: ["tāng", "tǎng", "tàng"], why: "糖 là kẹo, thanh 2." },
    { k: "ask", t: "tone", q: "Nghe rồi chọn: đây là thanh mấy?", hear: "树", a: "shù", o: ["shū", "shú", "shǔ"], why: "树 là cây, thanh 4." },
    { k: "ask", t: "tone", q: "Nghe rồi chọn: đây là thanh mấy?", hear: "好", a: "hǎo", o: ["hāo", "háo", "hào"], why: "好 là tốt, thanh 3." },
    { k: "ask", q: "Bạn muốn mua đồ. Nói chữ nào?", a: "买", o: ["卖", "妈"], why: "买 thanh 3 là mua, 卖 thanh 4 là bán." },
    { k: "ask", t: "py", q: "Cách viết nào đúng cho “mẹ”?", hear: "妈妈", a: "māma", o: ["māmā", "màma"], why: "Chữ thứ hai là thanh nhẹ, không ghi dấu." },
  ],
};
