/* Basic YCT, for children. Content only; the slide kinds are in ../_kit/basic-kids.js and basic-kit.js */
window.BASIC_TOPIC = {
  id: "yct-phu-am-1", py: "shēng mǔ yī", hero: "art/hero",
  end: "Tìm trong nhà ba thứ bắt đầu bằng b, m, d nhé!",
  lexicon: {"再见": "zài jiàn", "老师": "lǎo shī", "妈妈": "mā ma", "爸爸": "bà ba", "妈": "mā", "爸": "bà", "鸟": "niǎo", "一": "yī", "声母": "shēng mǔ", "小嘴巴": "xiǎo zuǐ ba", "小舌头": "xiǎo shé tou", "玻": "bō", "坡": "pō", "摸": "mō", "佛": "fó", "得": "dé", "特": "tè", "讷": "nè", "勒": "lè", "朋友": "péng you", "飞机": "fēi jī", "弟弟": "dì di", "头发": "tóu fa"},
  pics: {"鸟": "yct1.7/w-niao", "妈妈": "yct1.12/w-mama", "爸爸": "yct1.12/w-baba", "弟弟": "yct1.5/w-didi"},
  parts: [
    { zh: "小嘴巴", py: "xiǎo zuǐ ba", title: "b p m f: dùng môi", img: "art/scene-1", slides: [
      {k: "snd", h: "Nhìn, nghe, đọc theo", it: [["b", "玻", "Mím môi rồi bật nhẹ. Không có gió.", "爸爸", "bố"], ["p", "坡", "Mím môi rồi bật mạnh. Tờ giấy trước miệng phải bay!", "朋友", "bạn bè"], ["m", "摸", "Mím môi, kêu như con bò: mmm.", "妈妈", "mẹ"], ["f", "佛", "Răng chạm môi dưới, giống ph của tiếng Việt.", "飞机", "máy bay"]]},
      {k: "idea", h: "Trò chơi tờ giấy bay", img: "art/paper", pts: ["Cầm một tờ giấy mỏng trước miệng.", ["Đọc b: giấy đứng yên.", "玻"], ["Đọc p: giấy bay lên!", "坡"]]},
    ] },
    { zh: "小舌头", py: "xiǎo shé tou", title: "d t n l: dùng đầu lưỡi", img: "art/scene-2", slides: [
      {k: "snd", h: "Nhìn, nghe, đọc theo", it: [["d", "得", "Gần giống t của tiếng Việt. Không có gió.", "弟弟", "em trai"], ["t", "特", "Giống th của tiếng Việt, gió thổi mạnh.", "头发", "tóc"], ["n", "讷", "Giống n của tiếng Việt.", "鸟", "con chim"], ["l", "勒", "Giống l của tiếng Việt.", "老师", "thầy cô"]]},
      {k: "balls", h: "Bấm bóng, đọc to", it: [["b", "玻"], ["p", "坡"], ["m", "摸"], ["f", "佛"], ["d", "得"], ["t", "特"], ["n", "讷"], ["l", "勒"]]},
    ] },
  ],
  quiz: [
    {k: "ask", t: "py", q: "Nghe rồi chọn âm đầu", hear: "爸爸", a: "b", o: ["p", "m"], why: "爸爸 bắt đầu bằng b."},
    {k: "ask", t: "py", q: "Âm nào làm tờ giấy bay?", a: "p", o: ["b", "m"], why: "p bật gió thật mạnh."},
    {k: "ask", t: "py", q: "Nghe rồi chọn âm đầu", hear: "头发", a: "t", o: ["d", "l"], why: "头发 bắt đầu bằng t."},
    {k: "pick", a: "鸟", v: "con chim", o: ["弟弟", "飞机"]},
  ],
};
