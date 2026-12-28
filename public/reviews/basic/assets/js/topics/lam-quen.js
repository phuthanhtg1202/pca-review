/* Basic 1: what Chinese, characters and pinyin are. Content only; the slide kinds are in ../_kit/basic-kit.js */
window.BASIC_TOPIC = {
  id: "lam-quen", py: "rèn shi Hàn yǔ", hero: "art/hero",
  end: "Bạn đã biết chữ Hán, pinyin và lợi thế của mình. Bài sau mình luyện bốn thanh nhé!",
  lexicon: { "认识汉语": "rèn shi Hàn yǔ", "认识": "rèn shi", "汉语": "Hàn yǔ", "普通话": "pǔ tōng huà", "中文": "Zhōng wén", "汉字": "Hàn zì", "拼音": "pīn yīn", "优势": "yōu shì", "学习": "xué xí", "再见": "zài jiàn", "你好": "nǐ hǎo", "谢谢": "xiè xie",
    "声母": "shēng mǔ", "韵母": "yùn mǔ", "声调": "shēng diào", "爸爸": "bà ba", "哥哥": "gē ge", "哥": "gē", "出租车": "chū zū chē", "电话": "diàn huà", "电脑": "diàn nǎo", "电影": "diàn yǐng", "电视": "diàn shì", "学生": "xué shēng", "大学": "dà xué", "中国": "Zhōng guó", "时间": "shí jiān", "注意": "zhù yì", "东西": "dōng xi", "小心": "xiǎo xīn", "老婆": "lǎo po", "大家": "dà jiā",
    "我": "wǒ", "学": "xué", "馬": "mǎ", "马": "mǎ", "愛": "ài", "爱": "ài", "學": "xué", "門": "mén", "门": "mén", "國": "guó", "国": "guó", "大": "dà", "好": "hǎo", "妈": "mā", "玻": "bō", "得": "dé", "特": "tè", "他": "tā", "是": "shì", "事": "shì", "女": "nǚ", "电": "diàn", "影": "yǐng", "脑": "nǎo", "视": "shì", "听": "tīng", "说": "shuō", "读": "dú", "写": "xiě", "中": "zhōng", "文": "wén", "字": "zì", "人": "rén", "话": "huà", "出": "chū", "租": "zū", "车": "chē" },
  parts: [
    { zh: "汉字", py: "Hàn zì", title: "Tiếng Trung và chữ Hán", img: "art/scene-1", write: ["中", "文"], slides: [
      { k: "idea", h: "Ba cái tên của tiếng Trung", img: "art/scene-1", pts: [["中文 là tiếng Trung, gồm cả nói và viết.", "中文"], ["汉语 là tiếng Hán, tên hay gặp trong sách học.", "汉语"], ["普通话 là tiếng phổ thông, cách nói chuẩn dùng chung ở Trung Quốc.", "普通话"], "Người học thường nghe cả ba tên. Học tiếng Trung chính là học tiếng phổ thông."] },
      { k: "mix", h: "Mỗi chữ một âm tiết", lead: "Đếm số chữ là gần như biết ngay số âm tiết.", it: [[["中", "文"], "中文", "tiếng Trung", "2 chữ, 2 âm tiết"], [["大", "学"], "大学", "trường đại học", "2 chữ, 2 âm tiết"], [["出", "租", "车"], "出租车", "xe taxi", "3 chữ, 3 âm tiết"]] },
      { k: "rule", h: "Phồn thể và giản thể", lead: "Trung Quốc đại lục dùng chữ giản thể, ít nét hơn. Đài Loan và Hồng Kông dùng chữ phồn thể. Mình học giản thể.", rows: [["馬", "马", "con ngựa"], ["愛", "爱", "yêu"], ["學", "学", "học"], ["門", "门", "cửa"], ["國", "国", "nước, quốc gia"]] },
      { k: "idea", h: "Cần học bao nhiêu chữ?", img: "art/cards", pts: ["2500 chữ thường dùng phủ gần 98% văn bản thường gặp.", "Riêng khoảng 1000 chữ hay gặp nhất đã phủ chừng 90%.", ["Hãy học chữ theo từ: 学 có trong 大学, 学生.", "学生"]] },
    ] },
    { zh: "拼音", py: "pīn yīn", title: "Pinyin là gì?", img: "art/scene-2", slides: [
      { k: "idea", h: "Pinyin ghi cách đọc", img: "art/scene-2", pts: ["Pinyin dùng chữ cái Latinh để ghi âm đọc của chữ Hán.", ["Nhìn chữ 好 thì khó đoán âm, nhìn pinyin hǎo là đọc được.", "好"], "Pinyin chỉ giúp đọc và gõ chữ. Sách báo Trung Quốc vẫn viết bằng chữ Hán."] },
      { k: "anat", h: "Một âm tiết có ba phần", i: "m", f: "ā", zh: "妈", parts: [["声母", "Thanh mẫu", "Phụ âm mở đầu: m"], ["韵母", "Vận mẫu", "Phần vần đi sau: a"], ["声调", "Thanh điệu", "Giọng cao thấp: thanh 1"]] },
      { k: "sounds", h: "Đừng đọc như chữ quốc ngữ", it: [["b", "玻", "Gần giống p trong “pin”, không phải b trong “ba”.", "爸爸", "bố"], ["d", "得", "Gần giống t trong “ta”, không phải d hay đ.", "大", "to, lớn"], ["g", "哥", "Gần giống c trong “ca”, không phải g trong “ga”.", "哥哥", "anh trai"], ["t", "特", "Gần giống th trong “tha”, hơi bật mạnh.", "他", "anh ấy"]], tip: "Cũng đừng đọc như tiếng Anh: c trong pinyin không đọc là k." },
      { k: "idea", h: "Dùng pinyin để gõ chữ", img: "art/typing", pts: [["Gõ nihao, máy hiện ra 你好. Thường không cần gõ thanh.", "你好"], ["是 và 事 đều đọc là shì, nên gõ xong phải chọn đúng chữ.", "是"], ["Muốn có ü, bấm phím v: gõ nv sẽ ra 女.", "女"]] },
    ] },
    { zh: "优势", py: "yōu shì", title: "Lợi thế của người Việt", img: "art/scene-3", slides: [
      { k: "idea", h: "Bạn đã biết nhiều hơn bạn nghĩ", img: "art/scene-3", pts: ["Rất nhiều từ tiếng Việt có gốc Hán, gọi là từ Hán Việt.", ["Âm Hán Việt giúp đoán nghĩa: 注意 là chú ý.", "注意"], "Nhưng đừng đọc theo âm Hán Việt. Hãy nhìn pinyin: zhùyì.", "Tiếng Việt cũng có thanh, nên tai bạn đã quen nghe giọng lên xuống."] },
      { k: "wall", h: "Đoán nghĩa thử nhé", it: [["学生", "học sinh"], ["大学", "đại học"], ["中国", "Trung Quốc"], ["电话", "điện thoại"], ["时间", "thời gian"], ["注意", "chú ý", "art/attention"]] },
      { k: "mix", h: "Biết một chữ, đoán nhiều từ", lead: "Chữ 电 là điện. Gặp nó trong từ mới, bạn đoán được ngay một nửa.", it: [[["电", "话"], "电话", "điện thoại", "话 là lời nói"], [["电", "影"], "电影", "phim", "Hán Việt: điện ảnh"], [["电", "脑"], "电脑", "máy tính", "脑 là não"], [["电", "视"], "电视", "ti vi", "视 là nhìn"]] },
      { k: "wall", h: "Cẩn thận, có bẫy!", it: [["东西", "đồ vật", "", "Từng chữ là đông và tây."], ["小心", "cẩn thận", "art/careful", "Không phải “tiểu tâm” là hẹp hòi."], ["大家", "mọi người", "", "Không phải “đại gia” là người giàu."], ["老婆", "vợ", "hsk2.8/w-qizi", "Vợ trẻ cũng gọi như vậy."]] },
    ] },
    { zh: "学习", py: "xué xí", title: "Lộ trình 16 bài", img: "art/scene-4", slides: [
      { k: "idea", h: "Đi từ âm, đến chữ, đến câu", img: "art/scene-4", pts: ["Bài 2 đến bài 7: nghe và đọc đúng pinyin.", "Bài 8 đến bài 10: viết nét và hiểu cấu tạo chữ.", "Bài 11 và bài 12: các bộ hay gặp.", "Bài 13 đến bài 16: câu nói dùng được ngay."] },
      { k: "wall", h: "Mỗi ngày bốn việc nhỏ", it: [["听", "nghe", "", "Nghe mẫu trước khi nói."], ["说", "nói", "", "Nói to, đủ thanh."], ["读", "đọc", "", "Che pinyin, đọc chữ."], ["写", "viết", "", "Viết vài chữ mỗi ngày."]] },
      { k: "phr", h: "Nói thử bốn câu đầu tiên", img: "art/hero", it: [["你好！", "Xin chào!", "hsk1.1/w-nihao"], ["我学习汉语。", "Tôi học tiếng Trung.", "hsk1.9/w-xuexi"], ["谢谢！", "Cảm ơn!", "hsk1.1/w-xiexie"], ["再见！", "Tạm biệt!", "hsk1.1/w-zaijian"]] },
    ] },
  ],
  quiz: [
    { k: "ask", q: "Pinyin dùng để làm gì?", a: "Ghi cách đọc của chữ Hán", o: ["Thay chữ Hán trong sách báo", "Ghi nghĩa tiếng Việt"], why: "Pinyin ghi âm đọc và giúp gõ chữ." },
    { k: "ask", bare: 1, q: "Chữ giản thể của 學 là chữ nào?", a: "学", o: ["字", "门"], why: "學 viết gọn thành 学, nghĩa là học." },
    { k: "ask", q: "Chữ b trong pinyin đọc gần giống âm nào?", hear: "玻", a: "p trong “pin”", o: ["b trong “ba”", "v trong “vui”"], why: "b trong pinyin không bật hơi và không rung cổ họng." },
    { k: "ask", q: "Đoán xem 电视 là gì?", hear: "电视", a: "Ti vi", o: ["Xe đạp", "Bức thư"], why: "电 là điện, 视 là nhìn." },
    { k: "ask", q: "Bạn đi cùng gọi to: 小心！ Bạn nên làm gì?", hear: "小心", a: "Dừng lại, nhìn quanh", o: ["Nói cảm ơn rồi chạy tiếp", "Hỏi xem ai hẹp hòi"], why: "小心 nghĩa là cẩn thận." },
    { k: "ask", q: "“Tôi đi mua 东西.” Người này đi mua gì?", hear: "东西", a: "Mua đồ", o: ["Mua bản đồ đông tây", "Mua la bàn"], why: "东西 là đồ vật nói chung." },
  ],
};
