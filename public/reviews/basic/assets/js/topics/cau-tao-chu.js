/* Basic 10: how Chinese characters are built. Content only; the slide kinds are in ../_kit/basic-kit.js */
window.BASIC_TOPIC = {
  id: "cau-tao-chu", py: "hàn zì jié gòu", hero: "art/hero",
  end: "Gặp chữ mới, hãy tách thành từng phần. Phần nào chỉ nghĩa, phần nào chỉ âm?",
  lexicon: { "汉字结构": "hàn zì jié gòu", "象形指事": "xiàng xíng zhǐ shì", "会意字": "huì yì zì", "形声字": "xíng shēng zì", "结构": "jié gòu", "再见": "zài jiàn",
    "日": "rì", "月": "yuè", "山": "shān", "水": "shuǐ", "火": "huǒ", "木": "mù", "口": "kǒu", "人": "rén", "一": "yī", "二": "èr", "三": "sān", "上": "shàng", "下": "xià", "本": "běn",
    "林": "lín", "森": "sēn", "从": "cóng", "明": "míng", "休": "xiū", "男": "nán", "看": "kàn", "田": "tián", "力": "lì", "手": "shǒu", "目": "mù", "女": "nǚ", "马": "mǎ", "门": "mén", "青": "qīng",
    "妈": "mā", "吗": "ma", "们": "men", "请": "qǐng", "情": "qíng", "清": "qīng", "晴": "qíng", "好": "hǎo", "你": "nǐ", "字": "zì", "是": "shì", "树": "shù", "谢": "xiè", "意": "yì", "花": "huā", "热": "rè", "灬": "huǒ", "末": "mò", "周末": "zhōu mò", "这": "zhè", "店": "diàn", "问": "wèn", "国": "guó", "回": "huí", "四": "sì", "中": "zhōng", "心": "xīn", "亻": "rén", "氵": "shuǐ", "忄": "xīn", "讠": "yán" },
  parts: [
    { zh: "象形指事", py: "xiàng xíng zhǐ shì", title: "Chữ từ hình vẽ", img: "art/scene-1", slides: [
      { k: "idea", h: "Chữ Hán được tạo ra thế nào?", img: "art/scene-1", pts: ["Tượng hình: vẽ lại đồ vật.", "Chỉ sự: dùng nét để chỉ một ý khó vẽ.", "Hội ý: ghép nghĩa của các phần.", "Hình thanh: một phần chỉ nghĩa, một phần chỉ âm."] },
      { k: "wall", h: "Tượng hình: mỗi chữ từng là một hình vẽ", it: [["日", "mặt trời, ngày", "yct1.1/n-yi", "Vòng tròn có chấm ở giữa"], ["月", "mặt trăng, tháng", "hsk1.7/w-wanshang", "Vầng trăng khuyết"], ["山", "núi", "art/shan", "Ba đỉnh núi"], ["水", "nước", "art/shui", "Dòng nước đang chảy"], ["火", "lửa", "art/huo", "Ngọn lửa bốc lên"], ["木", "cây, gỗ", "art/mu", "Cây có cành và rễ"], ["口", "miệng", "yct1.4/w-kou", "Cái miệng mở"], ["人", "người", "", "Người đứng nhìn nghiêng"]] },
      { k: "wall", plain: 1, h: "Chỉ sự: nét vẽ chỉ ra ý", it: [["一", "một", "", "Một nét ngang"], ["二", "hai", "", "Hai nét ngang"], ["三", "ba", "", "Ba nét ngang"], ["上", "trên", "", "Dấu nằm trên vạch mốc"], ["下", "dưới", "", "Dấu nằm dưới vạch mốc"], ["本", "gốc rễ, quyển", "", "Cây có thêm một vạch ở gốc"]] },
      { k: "strokes", h: "Nhìn nét đỏ để nhớ nghĩa", it: [["上", "上", 2, "Nét đỏ là vạch mốc. Phần còn lại nằm phía trên.", "trên"], ["下", "下", 0, "Nét đỏ là vạch mốc. Phần còn lại nằm phía dưới.", "dưới"], ["本", "本", 4, "Nét đỏ đánh dấu phần gốc của cây 木.", "gốc rễ"], ["末", "末", 0, "Nét đỏ đánh dấu phần ngọn của cây 木.", "ngọn, cuối"]], tip: "Ngày nay 本 còn dùng để đếm sách, còn 末 có trong 周末, cuối tuần." },
    ] },
    { zh: "会意字", py: "huì yì zì", title: "Ghép nghĩa thành chữ mới", img: "art/scene-2", slides: [
      { k: "idea", h: "Hội ý là gì?", img: "art/scene-2", pts: ["Ghép hai hay ba phần có nghĩa để tạo một nghĩa mới.", ["人 là người, 木 là cây. Người tựa vào cây là 休, nghỉ ngơi.", "休"], "Khi đứng bên trái, 人 thu hẹp lại thành 亻."] },
      { k: "mix", h: "Lặp lại một phần", it: [[["木", "木"], "林", "rừng", "Hai cây đứng cạnh nhau."], [["木", "木", "木"], "森", "rừng rậm", "Ba cây, càng nhiều cây hơn."], [["人", "人"], "从", "đi theo, từ", "Người này đi theo người kia."]] },
      { k: "mix", h: "Ghép hai phần khác nhau", it: [[["日", "月"], "明", "sáng", "Mặt trời và mặt trăng đều sáng."], [["亻", "木"], "休", "nghỉ ngơi", "Người tựa vào cây."], [["田", "力"], "男", "nam, con trai", "Dùng sức làm việc trên ruộng."], [["手", "目"], "看", "nhìn, xem", "Đưa tay che trên mắt để nhìn xa."]] },
    ] },
    { zh: "形声字", py: "xíng shēng zì", title: "Phần nghĩa và phần âm", img: "art/scene-3", slides: [
      { k: "idea", h: "Đa số chữ Hán là hình thanh", img: "art/scene-3", pts: ["Một phần cho biết chữ thuộc nhóm nghĩa nào.", "Phần còn lại gợi ý cách đọc.", ["妈: 女 là phụ nữ, chỉ nghĩa. 马 đọc là mǎ, chỉ âm.", "妈"], "Biết các phần rồi, bạn sẽ đoán được nhiều chữ mới."] },
      { k: "mix", h: "Phần nào chỉ nghĩa, phần nào chỉ âm?", it: [[["女", "马"], "妈", "mẹ", "女 chỉ nghĩa: phụ nữ. 马 chỉ âm."], [["口", "马"], "吗", "từ để hỏi", "口 chỉ nghĩa: lời nói. 马 chỉ âm."], [["亻", "门"], "们", "các, những", "亻 chỉ nghĩa: người. 门 chỉ âm."]] },
      { k: "mix", h: "Bốn chữ cùng có 青 chỉ âm", it: [[["氵", "青"], "清", "trong, sạch", "氵 là nước."], [["日", "青"], "晴", "trời nắng", "日 là mặt trời."], [["忄", "青"], "情", "tình cảm", "忄 là trái tim."], [["讠", "青"], "请", "mời", "讠 là lời nói."]] },
      { k: "idea", h: "Đoán âm cũng cần cẩn thận", pts: ["Phần chỉ âm chỉ là gợi ý. Thanh có thể khác.", ["青 đọc là qīng, còn 请 đọc là qǐng.", "请"], "Âm đọc đã đổi qua hàng nghìn năm, nên có chữ nay đọc khác hẳn phần chỉ âm.", "Hãy đoán trước, rồi tra từ điển để chắc chắn."] },
    ] },
    { zh: "结构", py: "jié gòu", title: "Bố cục trong ô vuông", img: "art/scene-4", write: ["明", "字", "国"], slides: [
      { k: "shape", h: "Sáu bố cục thường gặp", it: [["one", "Chữ đơn", "人中"], ["lr", "Trái và phải", "妈好"], ["tb", "Trên và dưới", "字是"], ["lmr", "Trái, giữa, phải", "树谢"], ["half", "Bao một phần", "这问"], ["full", "Bao kín", "国回"]] },
      { k: "rule", h: "Cùng một bộ, khác dáng", lead: "Khi làm một phần của chữ, nhiều bộ thu gọn lại để vừa ô vuông.", rows: [["人", "亻", "Đứng bên trái, như trong 你.", "你"], ["水", "氵", "Thành ba chấm bên trái, như trong 清.", "清"], ["心", "忄", "Đứng bên trái, như trong 情.", "情"], ["火", "灬", "Thành bốn chấm ở dưới, như trong 热.", "热"]] },
      { k: "wall", plain: 1, h: "Chữ này thuộc bố cục nào?", it: [["你", "bạn", "", "Trái và phải"], ["花", "hoa", "", "Trên và dưới"], ["山", "núi", "", "Chữ đơn"], ["店", "cửa hàng", "", "Bao một phần"], ["四", "bốn", "", "Bao kín"], ["谢", "cảm ơn", "", "Trái, giữa, phải"]] },
    ] },
  ],
  quiz: [
    { k: "ask", q: "Chữ nào bắt nguồn từ hình ba đỉnh núi?", a: "山", o: ["水", "火"], why: "山 là núi. Đỉnh ở giữa cao nhất." },
    { k: "ask", q: "Hai cây đứng cạnh nhau là chữ nào?", a: "林", o: ["森", "休"], why: "林 là rừng. Thêm một cây nữa là 森." },
    { k: "ask", q: "亻 và 木 ghép thành 休. Chữ này nghĩa là gì?", hear: "休", a: "nghỉ ngơi", o: ["cái cây", "đi theo"], why: "休 là người tựa vào cây để nghỉ." },
    { k: "ask", q: "Trong chữ 妈, phần 马 cho biết điều gì?", hear: "妈", a: "cách đọc", o: ["ý nghĩa", "số nét"], why: "马 chỉ âm, 女 chỉ nghĩa." },
    { k: "ask", q: "晴 có 日 ở bên trái. Nghĩa là gì?", hear: "晴", a: "trời nắng", o: ["lời mời", "nước trong"], why: "日 là mặt trời, nên 晴 là trời nắng." },
    { k: "ask", q: "Chữ nào có bố cục bao kín?", a: "国", o: ["问", "好"], why: "国 có khung kín bốn phía. Chữ 问 hở ở phía dưới." },
  ],
};
