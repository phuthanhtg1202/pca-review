/* Basic YCT, for children. Content only; the slide kinds are in ../_kit/basic-kids.js and basic-kit.js */
window.BASIC_TOPIC = {
  id: "yct-so-dem", py: "yī èr sān", hero: "art/hero",
  end: "Về nhà, em đếm cầu thang bằng tiếng Trung nhé!",
  lexicon: {"再见": "zài jiàn", "你": "nǐ", "我": "wǒ", "一": "yī", "二": "èr", "三": "sān", "四": "sì", "五": "wǔ", "六": "liù", "七": "qī", "八": "bā", "九": "jiǔ", "十": "shí", "数一数": "shǔ yi shǔ", "几岁": "jǐ suì", "岁": "suì", "一到五": "yī dào wǔ", "六到十": "liù dào shí", "你几岁": "nǐ jǐ suì", "我六岁": "wǒ liù suì", "到": "dào", "几": "jǐ"},
  parts: [
    { zh: "一到五", py: "yī dào wǔ", title: "Từ 1 đến 5", img: "art/scene-1", write: ["一", "二", "三"], slides: [
      {k: "cards", h: "Đếm cùng nhau", it: [["一", "1, một ông mặt trời", "yct1.1/n-yi", "Giơ 1 ngón tay"], ["二", "2, hai chiếc giày", "yct1.1/n-er", "Giơ 2 ngón tay"], ["三", "3, ba bạn mèo", "yct1.1/n-san", "Giơ 3 ngón tay"], ["四", "4, bốn quả táo", "yct1.1/n-si", "Giơ 4 ngón tay"], ["五", "5, năm chú gà con", "yct1.1/n-wu", "Xòe cả bàn tay"]]},
    ] },
    { zh: "六到十", py: "liù dào shí", title: "Từ 6 đến 10, đếm bằng một tay", img: "art/scene-2", slides: [
      {k: "cards", h: "Tay đếm kiểu Trung Quốc", it: [["六", "6", "yct1.1/h-6", "Ngón cái và ngón út xòe ra"], ["七", "7", "yct1.1/h-7", "Chụm ba ngón tay lại"], ["八", "8", "yct1.1/h-8", "Ngón cái và ngón trỏ mở ra"], ["九", "9", "yct1.1/h-9", "Ngón trỏ cong như móc câu"], ["十", "10", "yct1.1/h-10", "Hai ngón trỏ bắt chéo"]]},
      {k: "balls", h: "Bấm bóng, đọc to", it: [["一", "一"], ["二", "二"], ["三", "三"], ["四", "四"], ["五", "五"], ["六", "六"], ["七", "七"], ["八", "八"], ["九", "九"], ["十", "十"]], tip: "Đọc xuôi, rồi đọc ngược từ 10 về 1!"},
    ] },
    { zh: "几岁", py: "jǐ suì", title: "Em mấy tuổi?", img: "art/scene-3", slides: [
      {k: "talk", h: "Hỏi tuổi bạn", img: "art/scene-3", it: [["a", "你几岁？", "Em mấy tuổi?"], ["b", "我六岁。", "Em 6 tuổi ạ."]]},
      {k: "idea", h: "Đến lượt em!", img: "yct1.5/w-sui", pts: ["Giơ tay báo số tuổi của mình.", ["Rồi nói: 我六岁。", "我六岁。"], "Em mấy tuổi thì thay số đó vào nhé."]},
    ] },
  ],
  quiz: [
    {k: "pick", q: "Nghe số rồi chọn hình", a: "四", v: "4", o: ["二", "六"]},
    {k: "pick", q: "Nghe số rồi chọn hình", a: "八", v: "8", o: ["九", "五"]},
    {k: "ask", q: "Có mấy bạn mèo?", img: "yct1.1/n-san", a: "三", o: ["二", "五"], why: "三 là 3."},
    {k: "ask", q: "Tay này là số mấy?", img: "yct1.1/h-6", a: "六", o: ["八", "十"], why: "六 là 6."},
    {k: "ask", q: "Sau 九 là số nào?", a: "十", o: ["七", "八"], why: "九 rồi đến 十."},
  ],
};
