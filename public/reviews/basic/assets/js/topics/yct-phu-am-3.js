/* Basic YCT, for children. Content only; the slide kinds are in ../_kit/basic-kids.js and basic-kit.js */
window.BASIC_TOPIC = {
  id: "yct-phu-am-3", py: "shēng mǔ sān", hero: "art/hero",
  end: "Em đã biết hết 21 âm đầu rồi đó!",
  lexicon: {"再见": "zài jiàn", "再": "zài", "见": "jiàn", "三": "sān", "声母": "shēng mǔ", "小蛇": "xiǎo shé", "卷舌头": "juǎn shé tou", "资": "zī", "雌": "cí", "思": "sī", "知": "zhī", "吃": "chī", "诗": "shī", "日": "rì", "草莓": "cǎo méi", "竹子": "zhú zi", "水": "shuǐ", "热": "rè", "人": "rén", "手": "shǒu"},
  pics: {"草莓": "yct1.1/n-shi", "手": "yct1.8/w-shou", "水": "yct1.11/w-shui", "吃": "yct1.11/w-chi", "人": "yct1.3/w-ren"},
  parts: [
    { zh: "小蛇", py: "xiǎo shé", title: "z c s: lưỡi thẳng như con rắn", img: "art/scene-1", slides: [
      {k: "snd", h: "Nhìn, nghe, đọc theo", it: [["z", "资", "Lưỡi chạm răng rồi bật nhẹ. Không có gió.", "再见", "tạm biệt"], ["c", "雌", "Giống z nhưng bật gió mạnh.", "草莓", "dâu tây"], ["s", "思", "Kêu như con rắn: sss.", "三", "số ba"]]},
    ] },
    { zh: "卷舌头", py: "juǎn shé tou", title: "zh ch sh r: cong lưỡi lên", img: "art/scene-2", slides: [
      {k: "snd", h: "Nhìn, nghe, đọc theo", it: [["zh", "知", "Cong lưỡi lên rồi bật nhẹ.", "竹子", "cây tre"], ["ch", "吃", "Cong lưỡi lên, bật gió mạnh.", "吃", "ăn"], ["sh", "诗", "Cong lưỡi lên, thổi gió: shhh.", "手", "bàn tay"], ["r", "日", "Cong lưỡi lên, rung nhẹ trong cổ.", "人", "người"]]},
      {k: "idea", h: "Bàn tay làm cái lưỡi", img: "art/scene-2", pts: [["Tay duỗi thẳng: z c s.", "思"], ["Đầu ngón tay cong lên: zh ch sh r.", "诗"], "Có thêm chữ h là phải cong lưỡi."]},
      {k: "balls", h: "Bấm bóng, đọc to", it: [["z", "资"], ["c", "雌"], ["s", "思"], ["zh", "知"], ["ch", "吃"], ["sh", "诗"], ["r", "日"]]},
    ] },
  ],
  quiz: [
    {k: "ask", t: "py", q: "Âm nào kêu như con rắn?", a: "s", o: ["r", "z"], why: "sss là tiếng con rắn."},
    {k: "ask", t: "py", q: "Nghe rồi chọn âm đầu", hear: "吃", a: "ch", o: ["zh", "r"], why: "吃 bắt đầu bằng ch."},
    {k: "ask", t: "py", q: "Âm nào phải cong lưỡi?", a: "zh", o: ["z", "c"], why: "Có chữ h đi theo thì cong lưỡi."},
    {k: "pick", a: "草莓", v: "dâu tây", o: ["竹子", "手"]},
  ],
};
