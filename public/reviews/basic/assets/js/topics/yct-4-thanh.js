/* Basic YCT, for children. Content only; the slide kinds are in ../_kit/basic-kids.js and basic-kit.js */
window.BASIC_TOPIC = {
  id: "yct-4-thanh", py: "sì shēng", hero: "art/hero",
  end: "Đọc 妈 鱼 马 爸 cho bố mẹ nghe, nhớ múa tay nhé!",
  lexicon: {"再见": "zài jiàn", "谢谢": "xiè xie", "妈妈": "mā ma", "爸爸": "bà ba", "妈": "mā", "爸": "bà", "鱼": "yú", "马": "mǎ", "猫": "māo", "一": "yī", "四": "sì", "四声": "sì shēng", "听一听": "tīng yi tīng", "唱一唱": "chàng yi chàng", "牛": "niú", "手": "shǒu", "大": "dà", "吃": "chī", "谢": "xiè"},
  pics: {"妈": "yct1.12/w-mama", "爸": "yct1.12/w-baba", "鱼": "yct1.7/w-yu", "马": "yct1.7/z-ma", "手": "yct1.8/w-shou", "吃": "yct1.11/w-chi"},
  parts: [
    { zh: "四声", py: "sì shēng", title: "Bốn đường bay của giọng", img: "art/scene-1", slides: [
      {k: "tone", n: 1, zh: "妈", py: "mā", vi: "mẹ", img: "yct1.12/w-mama", how: "Dang tay như máy bay: cao và thẳng.", like: "Giữ giọng thật đều."},
      {k: "tone", n: 2, zh: "鱼", py: "yú", vi: "con cá", img: "yct1.7/w-yu", how: "Đưa tay leo dốc: từ giữa đi lên.", like: "Giống khi em hỏi “Hả?”"},
      {k: "tone", n: 3, zh: "马", py: "mǎ", vi: "con ngựa", img: "yct1.7/z-ma", how: "Tay đi cầu trượt: xuống thấp rồi lên.", like: "Xuống thật thấp trước đã."},
      {k: "tone", n: 4, zh: "爸", py: "bà", vi: "bố", img: "yct1.12/w-baba", how: "Chặt tay xuống, dậm chân: rơi thật nhanh.", like: "Đọc ngắn và mạnh."},
    ] },
    { zh: "听一听", py: "tīng yi tīng", title: "Tai thính, tay nhanh", img: "art/scene-2", slides: [
      {k: "balls", h: "Bấm bóng, múa tay theo giọng", it: [["mā", "妈"], ["yú", "鱼"], ["mǎ", "马"], ["bà", "爸"], ["māo", "猫"], ["niú", "牛"], ["shǒu", "手"], ["dà", "大"]], tip: "Máy bay, leo dốc, cầu trượt hay dậm chân?"},
      {k: "wall", h: "Hai chữ giống nhau, chữ sau đọc nhẹ", it: [["妈妈", "mẹ"], ["爸爸", "bố"], ["谢谢", "cảm ơn"]]},
    ] },
  ],
  quiz: [
    {k: "ask", t: "tone", q: "Nghe rồi chọn đường bay", hear: "猫", a: "māo", o: ["máo", "mǎo", "mào"], why: "猫 là con mèo, thanh 1."},
    {k: "ask", t: "tone", q: "Nghe rồi chọn đường bay", hear: "牛", a: "niú", o: ["niū", "niǔ", "niù"], why: "牛 là con bò, thanh 2."},
    {k: "ask", t: "tone", q: "Nghe rồi chọn đường bay", hear: "手", a: "shǒu", o: ["shōu", "shóu", "shòu"], why: "手 là bàn tay, thanh 3."},
    {k: "pick", a: "马", v: "con ngựa", o: ["妈", "鱼"]},
  ],
};
