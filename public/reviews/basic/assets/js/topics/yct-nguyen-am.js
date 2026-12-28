/* Basic YCT, for children. Content only; the slide kinds are in ../_kit/basic-kids.js and basic-kit.js */
window.BASIC_TOPIC = {
  id: "yct-nguyen-am", py: "yùn mǔ", hero: "art/hero",
  end: "Soi gương và đọc a o e i u ü mỗi sáng nhé!",
  lexicon: {"再见": "zài jiàn", "妈": "mā", "鱼": "yú", "韵母": "yùn mǔ", "张开嘴": "zhāng kāi zuǐ", "撮起嘴": "cuō qǐ zuǐ", "小嘴巴": "xiǎo zuǐ ba", "啊": "ā", "波": "bō", "鹅": "é", "衣": "yī", "乌": "wū", "摸": "mō", "喝": "hē", "鸡": "jī", "兔": "tù", "绿": "lǜ", "练习": "liàn xí"},
  pics: {"鸡": "yct1.7/test-2", "兔": "yct1.7/z-tu", "鱼": "yct1.7/w-yu", "摸": "yct1.7/w-zhe", "妈": "yct1.12/w-mama", "喝": "yct1.11/w-he"},
  parts: [
    { zh: "张开嘴", py: "zhāng kāi zuǐ", title: "a, o, e: mở miệng ra", img: "art/scene-1", slides: [
      {k: "snd", h: "Nhìn miệng, đọc theo", it: [["a", "啊", "Há miệng thật to, như khi khám họng.", "妈", "mẹ", "yct1.12/w-mama"], ["o", "波", "Môi tròn như quả trứng. Nghe chữ 波 rồi giữ âm cuối.", "摸", "sờ, vuốt", "yct1.7/w-zhe"], ["e", "鹅", "Giống ơ của tiếng Việt, miệng hơi cười.", "喝", "uống", "yct1.11/w-he"]]},
    ] },
    { zh: "小嘴巴", py: "xiǎo zuǐ ba", title: "i, u, ü: miệng nhỏ lại", img: "art/scene-2", slides: [
      {k: "snd", h: "Miệng nhỏ xinh", it: [["i", "衣", "Cười rộng, răng gần chạm nhau.", "鸡", "con gà", "yct1.7/test-2"], ["u", "乌", "Chu môi như thổi nến.", "兔", "con thỏ", "yct1.7/z-tu"], ["ü", "鱼", "Đọc i, giữ nguyên lưỡi, rồi chu môi lại.", "鱼", "con cá", "yct1.7/w-yu"]]},
      {k: "idea", h: "Bí mật của ü", img: "yct1.7/w-yu", pts: ["ü có hai con mắt ở trên.", ["Con cá viết là yú, không có mắt, nhưng vẫn đọc là ü.", "鱼"]]},
    ] },
    { zh: "练习", py: "liàn xí", title: "Chơi với sáu âm", img: "art/scene-3", slides: [
      {k: "balls", h: "Bấm bóng, làm khuôn miệng", it: [["a", "啊"], ["o", "波"], ["e", "鹅"], ["i", "衣"], ["u", "乌"], ["ü", "鱼"]], tip: "Một bạn làm khuôn miệng, cả lớp đoán âm."},
    ] },
  ],
  quiz: [
    {k: "ask", t: "py", q: "Nghe rồi chọn âm", hear: "啊", a: "a", o: ["e", "u"], why: "Miệng há to là a."},
    {k: "ask", t: "py", q: "Nghe rồi chọn âm", hear: "乌", a: "u", o: ["i", "ü"], why: "Môi chu ra là u."},
    {k: "ask", t: "py", q: "Nghe rồi chọn âm", hear: "衣", a: "i", o: ["a", "o"], why: "Miệng cười rộng là i."},
    {k: "pick", a: "鱼", v: "con cá", o: ["兔", "鸡"]},
  ],
};
