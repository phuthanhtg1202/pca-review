/* Basic YCT, for children. Content only; the slide kinds are in ../_kit/basic-kids.js and basic-kit.js */
window.BASIC_TOPIC = {
  id: "yct-net-chu", py: "bǐ huà", hero: "art/hero",
  end: "Chữ nào cũng bắt đầu từ một nét. Em viết đẹp lắm!",
  lexicon: {"再见": "zài jiàn", "一": "yī", "二": "èr", "三": "sān", "六": "liù", "八": "bā", "十": "shí", "笔画": "bǐ huà", "六种": "liù zhǒng", "写一写": "xiě yi xiě", "横折": "héng zhé", "横": "héng", "竖": "shù", "撇": "piě", "捺": "nà", "点": "diǎn", "人": "rén", "口": "kǒu", "大": "dà", "小": "xiǎo"},
  parts: [
    { zh: "六种", py: "liù zhǒng", title: "Sáu nét đầu tiên", img: "art/scene-1", slides: [
      {k: "strokes", h: "Vẽ nét to trên không", it: [["横", "一",0,"Đi ngang, trái sang phải.", "ngang"], ["竖", "十",1,"Đứng thẳng, trên xuống dưới.", "sổ"], ["点", "六",0,"Một giọt mưa.", "chấm"]]},
      {k: "strokes", h: "Thêm ba nét nữa", it: [["撇", "人",0,"Cầu trượt sang trái.", "phẩy"], ["捺", "人",1,"Cầu trượt sang phải.", "mác"], ["横折", "口",1,"Đi ngang rồi rẽ xuống.", "ngang gập"]]},
    ] },
    { zh: "写一写", py: "xiě yi xiě", title: "Nét nào viết trước?", img: "art/scene-2", write: ["十", "人", "口", "大"], slides: [
      {k: "order", h: "Trên trước, dưới sau", lead: "Viết từ trên xuống dưới, như đi cầu thang.", it: [["二", "số 2", ""], ["三", "số 3", ""]]},
      {k: "order", h: "Ngang trước, sổ sau", lead: "Nét ngang đi trước nét sổ.", it: [["十", "số 10", ""], ["大", "to, lớn", "Ngang, phẩy, rồi mác."]]},
      {k: "order", h: "Trái trước, phải sau", lead: "Bên trái trước, rồi đến bên phải.", it: [["人", "người", ""], ["八", "số 8", ""]]},
    ] },
  ],
  quiz: [
    {k: "ask", q: "Nét này đi ngang. Tên là gì?", a: "横", o: ["竖", "点"], why: "横 là nét ngang."},
    {k: "ask", q: "Chữ nào có 3 nét ngang?", bare: 1, a: "三", o: ["二", "十"], why: "三 là số 3, có 3 nét ngang."},
    {k: "ask", q: "Viết 十, nét nào trước?", a: "横", o: ["竖", "撇"], why: "Ngang trước, sổ sau."},
    {k: "ask", q: "Chữ 口 có mấy nét?", a: "3 nét", o: ["4 nét", "2 nét"], why: "Nét ngang gập chỉ tính là một nét."},
  ],
};
