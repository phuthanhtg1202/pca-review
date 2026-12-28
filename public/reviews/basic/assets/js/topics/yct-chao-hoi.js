/* Basic YCT, for children. Content only; the slide kinds are in ../_kit/basic-kids.js and basic-kit.js */
window.BASIC_TOPIC = {
  id: "yct-chao-hoi", py: "nǐ hǎo", hero: "art/hero",
  end: "Hôm nay gặp ai, em chào 你好 nhé!",
  lexicon: {"再见": "zài jiàn", "再": "zài", "见": "jiàn", "你好": "nǐ hǎo", "你": "nǐ", "好": "hǎo", "老师": "lǎo shī", "谢谢": "xiè xie", "大家好": "dà jiā hǎo", "早上好": "zǎo shang hǎo", "不客气": "bú kè qi", "对不起": "duì bu qǐ", "没关系": "méi guān xi", "有礼貌": "yǒu lǐ mào", "见面": "jiàn miàn", "老师好": "lǎo shī hǎo"},
  parts: [
    { zh: "见面", py: "jiàn miàn", title: "Gặp nhau", img: "art/scene-1", slides: [
      {k: "cards", h: "Chào nhau nào!", it: [["你好", "xin chào", "", "Vẫy tay và cười thật tươi"], ["老师好", "em chào thầy cô ạ", "yct1.1/w-laoshi", "Đứng thẳng rồi chào"], ["大家好", "chào cả lớp", "yct1.8/w-women", "Dang hai tay ra"], ["早上好", "chào buổi sáng", "yct1.9/w-jintian", "Vươn vai như vừa ngủ dậy"], ["再见", "tạm biệt", "", "Vẫy tay thật chậm"]]},
      {k: "talk", h: "Em chào cô, cô chào em", img: "art/scene-1", it: [["b", "老师好！", "Em chào cô ạ!"], ["a", "你好！", "Chào em!"], ["b", "老师再见！", "Em tạm biệt cô ạ!"], ["a", "再见！", "Tạm biệt em!"]]},
    ] },
    { zh: "有礼貌", py: "yǒu lǐ mào", title: "Bạn nhỏ lễ phép", img: "art/scene-2", slides: [
      {k: "cards", h: "Từ phép màu", it: [["谢谢", "cảm ơn", "yct1.8/w-xiexie", "Nhận đồ bằng hai tay"], ["不客气", "không có gì", "art/bukeqi", "Xua tay và mỉm cười"], ["对不起", "xin lỗi", "art/duibuqi", "Hơi cúi đầu"], ["没关系", "không sao đâu", "art/meiguanxi", "Vỗ nhẹ vai bạn"]]},
      {k: "vs", h: "Nghe câu này, đáp câu kia", ab: [["Bạn nói", "Bấm để nghe"], ["Em đáp", "Cả lớp cùng nói"]], pairs: [["你好", "xin chào", "你好", "xin chào"], ["谢谢", "cảm ơn", "不客气", "không có gì"], ["对不起", "xin lỗi", "没关系", "không sao đâu"]]},
    ] },
  ],
  quiz: [
    {k: "pick", a: "再见", v: "tạm biệt", o: ["谢谢", "老师"]},
    {k: "ask", q: "Bạn cho em quả bóng. Em nói gì?", img: "yct1.8/w-xiexie", a: "谢谢", o: ["再见", "对不起"], why: "谢谢 là cảm ơn."},
    {k: "ask", q: "Em lỡ làm đổ nước. Em nói gì?", img: "art/duibuqi", a: "对不起", o: ["你好", "谢谢"], why: "对不起 là xin lỗi."},
    {k: "ask", q: "Nghe rồi đáp lại nhé!", hear: "谢谢", a: "不客气", o: ["没关系", "再见"], why: "Nghe 谢谢 thì đáp 不客气."},
  ],
};
