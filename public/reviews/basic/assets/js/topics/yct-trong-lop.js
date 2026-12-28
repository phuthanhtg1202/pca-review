/* Basic YCT, for children. Content only; the slide kinds are in ../_kit/basic-kids.js and basic-kit.js */
window.BASIC_TOPIC = {
  id: "yct-trong-lop", py: "shàng kè le", hero: "art/hero",
  end: "Tiết sau, em nghe lệnh tiếng Trung của cô nhé!",
  lexicon: {"再见": "zài jiàn", "再": "zài", "见": "jiàn", "老师": "lǎo shī", "谢谢": "xiè xie", "我": "wǒ", "上课了": "shàng kè le", "上课": "shàng kè", "下课了": "xià kè le", "做动作": "zuò dòng zuò", "我会说": "wǒ huì shuō", "起立": "qǐ lì", "坐下": "zuò xià", "举手": "jǔ shǒu", "听": "tīng", "看": "kàn", "说": "shuō", "读": "dú", "写": "xiě", "老师说": "lǎo shī shuō", "我可以去洗手间吗": "wǒ kě yǐ qù xǐ shǒu jiān ma", "可以": "kě yǐ", "我不懂": "wǒ bù dǒng", "我会了": "wǒ huì le", "请帮帮我": "qǐng bāng bang wǒ"},
  pics: {"听": "yct1.8/w-erduo", "看": "yct1.7/w-kan", "读": "yct1.9/test-2c", "写": "yct1.5/scene-5", "起立": "art/qili", "坐下": "art/zuoxia", "举手": "art/jushou", "说": "art/shuo"},
  parts: [
    { zh: "做动作", py: "zuò dòng zuò", title: "Nghe lệnh, làm ngay!", img: "art/scene-1", slides: [
      {k: "cards", h: "Cô nói, em làm", it: [["起立", "đứng lên", "", "Cả lớp đứng lên!"], ["坐下", "ngồi xuống", "", "Ngồi xuống nhẹ nhàng"], ["举手", "giơ tay", "", "Giơ tay thật cao"]]},
      {k: "cards", h: "Tai, mắt, miệng, tay", it: [["听", "nghe", "", "Khum tay bên tai"], ["看", "nhìn", "", "Đưa tay che trán nhìn xa"], ["说", "nói", "", "Đưa tay lên miệng"], ["读", "đọc", "", "Mở hai tay như quyển sách"], ["写", "viết", "", "Viết chữ trên không"]]},
      {k: "balls", h: "Trò chơi: cô bấm, em làm", it: [["起立", "起立"], ["坐下", "坐下"], ["举手", "举手"], ["听", "听"], ["看", "看"], ["说", "说"], ["读", "读"], ["写", "写"]], tip: "Bạn làm nhanh nhất được lên bấm bóng!"},
    ] },
    { zh: "我会说", py: "wǒ huì shuō", title: "Em nói với cô", img: "art/scene-2", slides: [
      {k: "phr", h: "Giơ tay rồi nói", img: "art/scene-2", it: [["我不懂。", "Em không hiểu ạ."], ["请帮帮我。", "Cô giúp em với ạ."], ["我会了！", "Em biết làm rồi ạ!"]]},
      {k: "talk", h: "Xin cô ra ngoài", img: "art/scene-2", it: [["b", "老师，我可以去洗手间吗？", "Cô ơi, em đi vệ sinh được không ạ?"], ["a", "可以。", "Được em."], ["b", "谢谢老师！", "Em cảm ơn cô ạ!"]]},
    ] },
  ],
  quiz: [
    {k: "pick", a: "起立", v: "đứng lên", o: ["写", "听"]},
    {k: "pick", a: "看", v: "nhìn", o: ["读", "坐下"]},
    {k: "ask", q: "Em muốn phát biểu. Em làm gì?", a: "举手", o: ["坐下", "写"], why: "举手 là giơ tay."},
    {k: "ask", q: "Em không hiểu bài. Em nói gì?", a: "我不懂。", o: ["我会了！", "再见！"], why: "我不懂 là em không hiểu."},
  ],
};
