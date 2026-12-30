/* Basic YCT, for children. Content only; the slide kinds are in ../_kit/basic-kids.js and basic-kit.js */
window.BASIC_TOPIC = {
  id: "yct-ghep-van", py: "pīn yi pīn", hero: "art/hero",
  end: "Ghép được vần là em tự đọc được tiếng Trung rồi!",
  lexicon: {"再见": "zài jiàn", "妈": "mā", "爸": "bà", "马": "mǎ", "猫": "māo", "狗": "gǒu", "鸟": "niǎo", "拼一拼": "pīn yi pīn", "两块": "liǎng kuài", "动物": "dòng wù", "兔": "tù", "喝": "hē", "大": "dà", "水": "shuǐ", "饭": "fàn", "手": "shǒu"},
  pics: {"妈": "yct1.12/w-mama", "爸": "yct1.12/w-baba", "鸟": "yct1.7/w-niao", "狗": "yct1.7/w-gou", "猫": "yct1.7/w-mao", "兔": "yct1.7/z-tu", "马": "yct1.7/z-ma", "喝": "yct1.11/w-he", "大": "yct1.6/w-da", "水": "yct1.11/w-shui", "饭": "yct1.11/w-mifan", "手": "yct1.8/w-shou"},
  parts: [
    { zh: "两块", py: "liǎng kuài", title: "Hai mảnh ghép làm một", img: "art/scene-1", slides: [
      {k: "idea", h: "Ghép vần như ghép hình", img: "art/scene-1", pts: ["Mảnh một là âm đầu.", "Mảnh hai là vần, có dấu thanh ở trên.", ["Đọc nối thật nhanh: b, à, bà!", "爸"]]},
      {k: "blend", h: "Ghép thử nào!", it: [["b", "à", "爸", "bố"], ["m", "ā", "妈", "mẹ"], ["h", "ē", "喝", "uống"], ["d", "à", "大", "to, lớn"]]},
    ] },
    { zh: "动物", py: "dòng wù", title: "Ghép vần gọi con vật", img: "art/scene-2", slides: [
      {k: "blend", h: "Con gì đây?", it: [["m", "ǎ", "马", "con ngựa"], ["m", "āo", "猫", "con mèo"], ["g", "ǒu", "狗", "con chó"], ["t", "ù", "兔", "con thỏ"], ["n", "iǎo", "鸟", "con chim"]]},
      {k: "balls", h: "Đọc to rồi bấm để kiểm tra", it: [["bà", "爸"], ["mā", "妈"], ["hē", "喝"], ["mǎ", "马"], ["māo", "猫"], ["gǒu", "狗"], ["tù", "兔"], ["niǎo", "鸟"]]},
    ] },
  ],
  quiz: [
    {k: "ask", t: "py", q: "Ghép m với āo thành gì?", a: "māo", o: ["mǎ", "niǎo"], why: "猫, con mèo."},
    {k: "ask", t: "py", q: "Ghép t với ù thành gì?", a: "tù", o: ["dù", "tuō"], why: "兔, con thỏ."},
    {k: "ask", t: "py", q: "Hình này đọc là gì?", img: "yct1.7/w-gou", a: "gǒu", o: ["māo", "mǎ"], why: "狗, con chó."},
    {k: "pick", a: "鸟", v: "con chim", o: ["兔", "马"]},
  ],
};
