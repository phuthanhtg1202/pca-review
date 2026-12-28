/* Basic YCT, for children. Content only; the slide kinds are in ../_kit/basic-kids.js and basic-kit.js */
window.BASIC_TOPIC = {
  id: "yct-chu-tranh", py: "xiàng xíng zì", hero: "art/hero",
  end: "Ra ngoài, em tìm xem có 日 山 木 ở đâu nhé!",
  lexicon: {"再见": "zài jiàn", "一": "yī", "象形字": "xiàng xíng zì", "天和地": "tiān hé dì", "人和口": "rén hé kǒu", "加一加": "jiā yi jiā", "日": "rì", "月": "yuè", "山": "shān", "水": "shuǐ", "火": "huǒ", "木": "mù", "人": "rén", "口": "kǒu", "林": "lín", "森": "sēn", "明": "míng", "从": "cóng"},
  parts: [
    { zh: "天和地", py: "tiān hé dì", title: "Trời và đất", img: "art/scene-1", write: ["日", "山", "木"], slides: [
      {k: "pict", h: "Hình biến thành chữ!", it: [["日", "mặt trời", "Mặt trời ngày xưa vẽ tròn, giờ viết vuông."], ["月", "mặt trăng", "Nhìn giống trăng khuyết."], ["山", "núi", "Ba đỉnh núi, đỉnh giữa cao nhất."], ["水", "nước", "Dòng nước chảy, có sóng hai bên."], ["火", "lửa", "Ngọn lửa có hai tia lửa bắn ra."], ["木", "cây", "Có cành ở trên và rễ ở dưới."]]},
    ] },
    { zh: "人和口", py: "rén hé kǒu", title: "Chính là em!", img: "art/scene-2", slides: [
      {k: "pict", h: "Hình biến thành chữ!", it: [["人", "người", "Một người đang bước đi."], ["口", "miệng", "Cái miệng mở to."]]},
      {k: "balls", h: "Bấm bóng, đọc chữ", it: [["日", "日"], ["月", "月"], ["山", "山"], ["水", "水"], ["火", "火"], ["木", "木"], ["人", "人"], ["口", "口"]], tip: "Đọc chữ nào thì diễn hình chữ đó."},
    ] },
    { zh: "加一加", py: "jiā yi jiā", title: "Cộng chữ lại", img: "art/scene-3", slides: [
      {k: "mix", h: "Chữ cộng chữ ra chữ mới", it: [[["木", "木"], "林", "rừng cây", "Hai cây đứng cạnh nhau."], [["木", "木", "木"], "森", "rừng rậm", "Ba cây, rất nhiều cây."], [["日", "月"], "明", "sáng", "Có cả mặt trời lẫn mặt trăng."], [["人", "人"], "从", "đi theo", "Người này theo người kia."]]},
    ] },
  ],
  quiz: [
    {k: "ask", q: "Chữ nào là núi?", bare: 1, a: "山", o: ["日", "水"], why: "山 có ba đỉnh núi."},
    {k: "ask", q: "Chữ nào là mặt trời?", bare: 1, a: "日", o: ["月", "口"], why: "日 là mặt trời, có một nét ở giữa."},
    {k: "ask", q: "Nghe rồi chọn chữ", bare: 1, hear: "火", a: "火", o: ["水", "木"], why: "火 là lửa."},
    {k: "ask", q: "Hai cây 木 đứng cạnh nhau là gì?", a: "林", o: ["森", "明"], why: "林 là rừng cây."},
  ],
};
