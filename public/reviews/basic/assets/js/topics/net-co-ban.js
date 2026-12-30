/* Basic 8: the strokes. Stroke numbers follow hanzi-writer-data. */
window.BASIC_TOPIC = {
  id: "net-co-ban", py: "bǐ huà", hero: "art/hero",
  end: "Chữ nào cũng ghép từ những nét như thế này. Mỗi ngày viết một dòng chữ 永 nhé!",
  lexicon: { "笔画": "bǐ huà", "准备": "zhǔn bèi", "基本笔画": "jī běn bǐ huà", "复合笔画": "fù hé bǐ huà", "数笔画": "shǔ bǐ huà", "再见": "zài jiàn", "田字格": "tián zì gé", "米字格": "mǐ zì gé",
    "横": "héng", "竖": "shù", "撇": "piě", "捺": "nà", "点": "diǎn", "提": "tí", "折": "zhé", "钩": "gōu", "弯": "wān", "斜": "xié", "卧": "wò",
    "一": "yī", "十": "shí", "人": "rén", "六": "liù", "打": "dǎ", "口": "kǒu", "小": "xiǎo", "田": "tián", "米": "mǐ", "月": "yuè", "又": "yòu", "字": "zì", "水": "shuǐ", "长": "cháng", "儿": "ér", "子": "zǐ", "去": "qù", "女": "nǚ", "我": "wǒ", "心": "xīn", "永": "yǒng", "马": "mǎ", "大": "dà", "三": "sān" },
  parts: [
    { zh: "准备", py: "zhǔn bèi", title: "Trước khi viết", img: "art/scene-1", slides: [
      { k: "idea", h: "Nét là gì?", img: "art/scene-1", pts: ["Từ lúc đặt bút đến lúc nhấc bút là một nét.", ["Tiếng Trung gọi nét là 笔画.", "笔画"], "Chữ Hán nào cũng ghép từ một số ít nét. Biết nét rồi, chữ nào cũng chia nhỏ ra được.", "Mỗi nét có một hướng đi. Viết ngược hướng, chữ sẽ bị lệch."] },
      { k: "idea", h: "Cầm bút cho đúng", img: "art/pen", pts: ["Ngón cái và ngón trỏ giữ hai bên thân bút, ngón giữa đỡ bên dưới.", "Cầm cách đầu bút khoảng 3 cm.", "Thả lỏng tay. Ngồi thẳng lưng, giấy đặt ngay ngắn."] },
      { k: "idea", h: "Tập viết trong ô vuông", img: "art/grid", pts: [["田字格 là ô có hai đường kẻ, giống chữ 田.", "田字格"], ["米字格 có thêm hai đường chéo, giống chữ 米.", "米字格"], "Mỗi chữ nằm gọn trong một ô, dù ít nét hay nhiều nét.", "Nhìn đường kẻ giữa để biết đặt nét ở đâu."] },
    ] },
    { zh: "基本笔画", py: "jī běn bǐ huà", title: "Tám nét cơ bản", img: "art/scene-2", write: ["十", "人", "大"], slides: [
      { k: "strokes", h: "Bốn nét đầu tiên", it: [["横", "一", 0, "Từ trái sang phải, hơi chếch lên.", "nét ngang"], ["竖", "十", 1, "Từ trên thẳng xuống.", "nét sổ"], ["撇", "人", 0, "Từ trên xuống bên trái, nhẹ dần.", "nét phẩy"], ["捺", "人", 1, "Từ trên xuống bên phải, cuối nét đậm hơn.", "nét mác"]] },
      { k: "strokes", h: "Bốn nét tiếp theo", tip: "Nét gập và nét móc không đứng một mình, chúng luôn nối vào nét khác.", it: [["点", "六", 0, "Đặt bút, ấn nhẹ rồi nhấc.", "nét chấm"], ["提", "打", 2, "Từ dưới bên trái hất lên bên phải.", "nét hất"], ["折", "口", 1, "Đang đi thì đổi hướng, không nhấc bút.", "nét gập"], ["钩", "小", 0, "Cuối nét hất nhanh một cái móc nhỏ.", "nét móc"]] },
    ] },
    { zh: "复合笔画", py: "fù hé bǐ huà", title: "Các nét ghép hay gặp", img: "art/scene-3", write: ["口", "月", "女"], slides: [
      { k: "strokes", h: "Bắt đầu bằng nét ngang", tip: "Nét ghép có đổi hướng nhưng vẫn chỉ là một nét.", it: [["横折", "田", 1, "Ngang, rồi gập thẳng xuống.", "ngang gập"], ["横折钩", "月", 1, "Ngang, gập xuống, cuối nét móc vào trong.", "ngang gập móc"], ["横撇", "又", 0, "Ngang ngắn, rồi phẩy xuống bên trái.", "ngang phẩy"], ["横钩", "字", 2, "Ngang, cuối nét móc nhỏ xuống.", "ngang móc"]] },
      { k: "strokes", h: "Nét đi xuống rồi đổi hướng", it: [["竖钩", "水", 0, "Sổ thẳng, cuối nét móc sang trái.", "sổ móc"], ["竖提", "长", 2, "Sổ thẳng, rồi hất lên bên phải.", "sổ hất"], ["竖弯钩", "儿", 1, "Sổ xuống, cong sang phải, rồi móc lên.", "sổ cong móc"], ["弯钩", "子", 1, "Hơi cong khi đi xuống, rồi móc sang trái.", "cong móc"]] },
      { k: "strokes", h: "Nét phẩy ghép và nét móc dài", it: [["撇折", "去", 3, "Phẩy xuống trái, rồi gập sang phải.", "phẩy gập"], ["撇点", "女", 0, "Phẩy xuống trái, rồi chấm dài xuống bên phải.", "phẩy chấm"], ["斜钩", "我", 4, "Kéo xiên dài xuống phải, rồi móc lên.", "xiên móc"], ["卧钩", "心", 1, "Cong nằm như cái thìa, rồi móc vào trong.", "móc nằm"]] },
    ] },
    { zh: "数笔画", py: "shǔ bǐ huà", title: "Đếm nét và chữ 永", img: "art/scene-4", write: ["永"], slides: [
      { k: "order", h: "Đếm nét cùng nhau", lead: "Đếm số lần đặt bút, không đếm số đoạn thẳng.", it: [["口", "cái miệng", "Nhìn như 4 cạnh nhưng chỉ có 3 nét. Cạnh trên và cạnh phải là một nét."], ["女", "phụ nữ", "Có 3 nét. Nét đầu tiên đổi hướng một lần."], ["马", "con ngựa", "Chỉ có 3 nét. Nét thứ hai đổi hướng nhiều lần nhưng không nhấc bút."]] },
      { k: "order", h: "Chữ 永: ít nét mà đủ kiểu", lead: "Người học thư pháp từ xưa tập chữ này để luyện các nét chính.", it: [["永", "mãi mãi", "Có 5 nét: chấm, ngang gập móc, ngang phẩy, phẩy, mác."]] },
      { k: "idea", h: "Mỗi ngày năm phút", img: "hsk1.14/w-xie", pts: ["Viết chậm, đọc tên nét khi viết.", "Đếm nét trước khi viết chữ mới.", "Viết một dòng, rồi khoanh chữ đẹp nhất của mình."] },
    ] },
  ],
  quiz: [
    { k: "ask", q: "Nét nào kéo từ trên xuống bên trái?", a: "撇", o: ["捺", "横"], why: "撇 là nét phẩy, kéo xuống bên trái. 捺 là nét mác, kéo xuống bên phải." },
    { k: "ask", q: "“Nét hất” tiếng Trung là gì?", a: "提", o: ["点", "竖"], why: "提 đi từ dưới bên trái hất lên bên phải." },
    { k: "ask", q: "Chữ 口 có mấy nét?", a: "3 nét", o: ["4 nét", "2 nét"], why: "Cạnh trên và cạnh phải là một nét ngang gập." },
    { k: "ask", q: "Chữ nào có nét ngang gập móc?", a: "月", o: ["口", "十"], why: "Nét thứ hai của 月 là 横折钩. Trong 口 nét gập không có móc." },
    { k: "ask", q: "Nét dài nhất của chữ 心 là nét gì?", a: "卧钩", o: ["竖钩", "斜钩"], why: "卧钩 là móc nằm, cong như cái thìa." },
    { k: "ask", q: "Chữ nào có đúng hai nét?", a: "人", o: ["大", "三"], why: "人 có một nét phẩy và một nét mác. 大 và 三 có 3 nét." },
  ],
};
