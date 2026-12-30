/* Basic YCT, for children. Content only; the slide kinds are in ../_kit/basic-kids.js and basic-kit.js */
window.BASIC_TOPIC = {
  id: "yct-phu-am-2", py: "shēng mǔ èr", hero: "art/hero",
  end: "Đọc 狗 鸡 猫 cho cả nhà nghe nhé!",
  lexicon: {"再见": "zài jiàn", "谢谢": "xiè xie", "猫": "māo", "狗": "gǒu", "一": "yī", "二": "èr", "声母": "shēng mǔ", "小嗓子": "xiǎo sǎng zi", "笑一笑": "xiào yi xiào", "哥": "gē", "科": "kē", "喝": "hē", "基": "jī", "欺": "qī", "希": "xī", "看": "kàn", "鸡": "jī", "去": "qù", "小": "xiǎo", "高兴": "gāo xìng", "哥哥": "gē ge"},
  pics: {"鸡": "yct1.7/test-2", "狗": "yct1.7/w-gou", "看": "yct1.7/w-kan", "喝": "yct1.11/w-he", "去": "yct1.8/w-qu"},
  parts: [
    { zh: "小嗓子", py: "xiǎo sǎng zi", title: "g k h: ở trong cổ họng", img: "art/scene-1", slides: [
      {k: "snd", h: "Nhìn, nghe, đọc theo", it: [["g", "哥", "Giống c của cô. Không có gió.", "狗", "con chó"], ["k", "科", "Giống g nhưng bật gió thật mạnh.", "看", "nhìn, xem"], ["h", "喝", "Như hà hơi vào gương cho mờ.", "喝", "uống"]]},
    ] },
    { zh: "笑一笑", py: "xiào yi xiào", title: "j q x: vừa đọc vừa cười", img: "art/scene-2", slides: [
      {k: "snd", h: "Nhìn, nghe, đọc theo", it: [["j", "基", "Cười lên, gần giống ch. Không có gió.", "鸡", "con gà"], ["q", "欺", "Cười lên, giống j nhưng bật gió mạnh.", "去", "đi"], ["x", "希", "Cười lên, thổi gió nhẹ qua răng.", "谢谢", "cảm ơn", "yct1.8/w-xiexie"]]},
      {k: "idea", h: "Ba bạn hay cười", img: "art/scene-2", pts: ["j q x lúc nào cũng cười.", ["Nhìn chữ q, đừng đọc là qu. Hãy cười và bật gió!", "欺"]]},
      {k: "balls", h: "Bấm bóng, đọc to", it: [["g", "哥"], ["k", "科"], ["h", "喝"], ["j", "基"], ["q", "欺"], ["x", "希"]]},
    ] },
  ],
  quiz: [
    {k: "ask", t: "py", q: "Nghe rồi chọn âm đầu", hear: "狗", a: "g", o: ["k", "h"], why: "狗 bắt đầu bằng g."},
    {k: "ask", t: "py", q: "Nghe rồi chọn âm đầu", hear: "看", a: "k", o: ["g", "x"], why: "看 bắt đầu bằng k."},
    {k: "ask", t: "py", q: "Âm nào phải cười khi đọc?", a: "q", o: ["k", "h"], why: "j q x đều phải cười."},
    {k: "pick", a: "鸡", v: "con gà", o: ["狗", "喝"]},
  ],
};
