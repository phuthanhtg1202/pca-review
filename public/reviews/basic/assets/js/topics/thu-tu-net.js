/* Basic 9: stroke order. Every order slide follows hanzi-writer-data. */
window.BASIC_TOPIC = {
  id: "thu-tu-net", py: "bǐ shùn", hero: "art/hero",
  end: "Viết đúng thứ tự vài lần, tay sẽ tự nhớ chữ. Hôm nay chọn ba chữ để tập nhé!",
  lexicon: { "笔顺": "bǐ shùn", "基本规则": "jī běn guī zé", "里外中间": "lǐ wài zhōng jiān", "特别规则": "tè bié guī zé", "练习": "liàn xí", "再见": "zài jiàn",
    "先横后竖": "xiān héng hòu shù", "先撇后捺": "xiān piě hòu nà", "从上到下": "cóng shàng dào xià", "从左到右": "cóng zuǒ dào yòu", "从外到内": "cóng wài dào nèi", "先里后封口": "xiān lǐ hòu fēng kǒu", "先中间后两边": "xiān zhōng jiān hòu liǎng biān",
    "十": "shí", "人": "rén", "三": "sān", "你": "nǐ", "月": "yuè", "国": "guó", "小": "xiǎo", "水": "shuǐ", "这": "zhè", "我": "wǒ", "玉": "yù", "门": "mén", "中": "zhōng", "王": "wáng", "火": "huǒ", "女": "nǚ", "子": "zǐ", "好": "hǎo", "大": "dà", "日": "rì", "文": "wén", "辶": "chuò" },
  parts: [
    { zh: "基本规则", py: "jī běn guī zé", title: "Bốn quy tắc đầu tiên", img: "art/scene-1", write: ["十", "人", "三", "你"], slides: [
      { k: "idea", h: "Vì sao phải viết đúng thứ tự?", img: "art/scene-1", pts: ["Chữ cân và đẹp hơn, viết cũng nhanh hơn.", "Viết đúng một thứ tự nhiều lần thì tay tự nhớ chữ.", "Khi viết tay để tra từ trên điện thoại, máy dễ nhận ra chữ hơn."] },
      { k: "order", h: "Ngang trước, sổ sau", lead: "先横后竖", it: [["十", "số mười", "Nét ngang trước, rồi nét sổ cắt qua."]] },
      { k: "order", h: "Phẩy trước, mác sau", lead: "先撇后捺", it: [["人", "người", "Phẩy bên trái trước, mác bên phải sau."]] },
      { k: "order", h: "Trên trước, dưới sau", lead: "从上到下", it: [["三", "số ba", "Ba nét ngang, viết lần lượt từ trên xuống."]] },
      { k: "order", h: "Trái trước, phải sau", lead: "从左到右", it: [["你", "bạn", "Viết xong 2 nét bên trái rồi mới sang 5 nét bên phải."]] },
    ] },
    { zh: "里外中间", py: "lǐ wài zhōng jiān", title: "Trong, ngoài và giữa", img: "art/scene-2", write: ["月", "国", "小", "水"], slides: [
      { k: "order", h: "Ngoài trước, trong sau", lead: "从外到内", it: [["月", "mặt trăng, tháng", "Khung ngoài 2 nét, rồi 2 nét ngang bên trong."]] },
      { k: "order", h: "Vào nhà trước, đóng cửa sau", lead: "先里后封口", it: [["国", "đất nước", "Khung để hở đáy, viết 玉 bên trong, cuối cùng mới đóng nét đáy."]] },
      { k: "order", h: "Giữa trước, hai bên sau", lead: "先中间后两边", it: [["小", "nhỏ", "Nét sổ móc ở giữa, rồi bên trái, rồi bên phải."], ["水", "nước", "Nét sổ móc ở giữa, rồi phần bên trái, rồi phần bên phải."]] },
    ] },
    { zh: "特别规则", py: "tè bié guī zé", title: "Bốn quy tắc thêm", img: "art/scene-3", write: ["门", "中", "玉", "这"], slides: [
      { k: "order", h: "Phần 辶 viết sau cùng", lead: "Viết phần bên trên trước, rồi mới viết 辶 đỡ bên dưới.", it: [["这", "này, đây", "Viết 文 trước (4 nét), rồi mới viết 辶 (3 nét)."]] },
      { k: "order", h: "Chấm trên phải hoặc bên trong: viết sau", lead: "Để dành cái chấm đến nét cuối cùng.", it: [["我", "tôi", "Chấm trên bên phải là nét thứ 7."], ["玉", "ngọc", "Viết xong 王 rồi mới thêm chấm."]] },
      { k: "order", h: "Chấm trên trái: viết trước", lead: "Chấm ở trên bên trái thì đặt bút đầu tiên.", it: [["门", "cửa", "Chấm trước, rồi nét sổ bên trái, cuối cùng là ngang gập móc."]] },
      { k: "order", h: "Nét sổ xuyên giữa: viết cuối", lead: "Viết xong phần khung rồi mới kéo nét sổ xuyên qua.", it: [["中", "giữa", "Viết khung trước (3 nét), rồi kéo một nét sổ từ trên xuống dưới."]] },
    ] },
    { zh: "练习", py: "liàn xí", title: "Gặp chữ mới thì làm sao?", img: "art/scene-4", write: ["王", "火", "好"], slides: [
      { k: "rule", h: "Nhìn quy tắc, nhớ chữ mẫu", rows: [["先横后竖", "十", "Ngang trước, sổ sau"], ["从上到下", "三", "Trên trước, dưới sau"], ["从左到右", "你", "Trái trước, phải sau"], ["先里后封口", "国", "Vào trước, đóng cửa sau"], ["先中间后两边", "小", "Giữa trước, hai bên sau"]] },
      { k: "order", h: "Ba chữ hay viết sai", lead: "Đoán nét tiếp theo trước khi nhìn nhé!", it: [["王", "vua, họ Vương", "Nét sổ viết trước nét ngang cuối. Nét đáy luôn để sau cùng."], ["火", "lửa", "Hai nét nhỏ ở hai bên viết trước, rồi mới viết 人 ở giữa."], ["女", "phụ nữ", "Nét ngang viết sau cùng, không viết đầu tiên."]] },
      { k: "idea", h: "Ba bước với chữ mới", img: "art/trace", pts: ["Chia chữ thành các phần: trái và phải, trên và dưới, hay trong và ngoài.", "Viết trên không, vừa viết vừa đếm nét.", ["Viết ra giấy ba lần, lần cuối không nhìn mẫu. Thử với 好 nhé!", "好"]] },
    ] },
  ],
  quiz: [
    { k: "ask", q: "Chữ 十 viết nét nào trước?", a: "Nét ngang", o: ["Nét sổ", "Nét nào trước cũng được"], why: "Ngang trước, sổ sau." },
    { k: "ask", q: "Chữ 小 viết nét nào trước?", a: "Nét ở giữa", o: ["Nét bên trái", "Nét bên phải"], why: "Giữa trước, hai bên sau." },
    { k: "ask", q: "Nét cuối cùng của chữ 国 là nét nào?", a: "Nét ngang ở đáy khung", o: ["Cái chấm bên trong", "Nét sổ bên trái"], why: "Viết xong phần bên trong rồi mới đóng cửa." },
    { k: "ask", q: "Chữ nào viết cái chấm trước tiên?", a: "门", o: ["我", "玉"], why: "Chấm của 门 ở trên bên trái nên viết trước. Chấm của 我 và 玉 viết sau cùng." },
    { k: "ask", q: "Chữ 你 có mấy nét?", a: "7 nét", o: ["6 nét", "8 nét"], why: "Bên trái 2 nét, bên phải 5 nét." },
    { k: "ask", q: "Trong chữ 这, phần nào viết sau cùng?", a: "Phần đỡ bên dưới", o: ["Phần bên trên", "Phần nào sau cũng được"], why: "Viết 文 trước, rồi mới viết 辶." },
  ],
};
