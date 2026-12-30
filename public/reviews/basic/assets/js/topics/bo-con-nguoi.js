/* Basic 11: radicals about people. Content only; the slide kinds are in ../_kit/basic-kit.js */
window.BASIC_TOPIC = {
  id: "bo-con-nguoi", py: "piān páng yī", hero: "art/hero",
  end: "Gặp chữ mới, hãy tìm bộ trước. Bộ sẽ gợi ý nghĩa cho bạn.",
  lexicon: { "偏旁": "piān páng", "一": "yī", "人们": "rén men", "身体": "shēn tǐ", "说和想": "shuō hé xiǎng", "再见": "zài jiàn",
    "单人旁": "dān rén páng", "女字旁": "nǚ zì páng", "口字旁": "kǒu zì páng", "提手旁": "tí shǒu páng", "竖心旁": "shù xīn páng", "心字底": "xīn zì dǐ", "言字旁": "yán zì páng", "目字旁": "mù zì páng", "足字旁": "zú zì páng", "月字旁": "yuè zì páng", "子字旁": "zǐ zì páng", "病字头": "bìng zì tóu",
    "妈妈": "mā ma", "姐姐": "jiě jie", "妹妹": "mèi mei", "孩子": "hái zi", "眼睛": "yǎn jing", "睡觉": "shuì jiào", "跳舞": "tiào wǔ", "肚子": "dù zi", "快乐": "kuài lè", "意思": "yì si",
    "人": "rén", "手": "shǒu", "心": "xīn", "言": "yán", "肉": "ròu", "口": "kǒu", "女": "nǚ", "子": "zǐ", "目": "mù", "足": "zú", "月": "yuè", "亻": "rén", "扌": "shǒu", "忄": "xīn", "讠": "yán", "疒": "nè",
    "你": "nǐ", "他": "tā", "住": "zhù", "她": "tā", "学": "xué", "字": "zì", "病": "bìng", "疼": "téng", "瘦": "shòu", "看": "kàn", "打": "dǎ", "找": "zhǎo", "接": "jiē", "跑": "pǎo", "踢": "tī", "脸": "liǎn", "脚": "jiǎo", "吃": "chī", "喝": "hē", "唱": "chàng", "叫": "jiào", "说": "shuō", "读": "dú", "请": "qǐng", "忙": "máng", "慢": "màn", "想": "xiǎng", "忘": "wàng", "您": "nín", "路": "lù", "课": "kè", "懂": "dǒng", "跳": "tiào", "痛": "tòng", "妈": "mā", "姐": "jiě", "孩": "hái", "眼": "yǎn", "睡": "shuì", "肚": "dù", "快": "kuài" },
  parts: [
    { zh: "人们", py: "rén men", title: "Người, nữ, con và bệnh", img: "art/scene-1", slides: [
      { k: "idea", h: "Bộ giúp mình học chữ thế nào?", img: "art/scene-1", pts: ["Bộ thường cho biết chữ thuộc nhóm nghĩa nào.", ["妈 có bộ 女, nên liên quan đến phụ nữ.", "妈妈"], "Bộ cũng giúp tra từ điển và nhớ cách viết.", "Bộ chỉ gợi ý, không phải lúc nào cũng nói hết nghĩa."] },
      { k: "rad", r: "亻", vi: "Nhân đứng", name: "单人旁", mean: "Dạng đứng của 人. Chỉ người và việc người làm.", it: [["你", "bạn"], ["他", "anh ấy"], ["住", "ở, sống"]] },
      { k: "rad", r: "女", vi: "Nữ", name: "女字旁", mean: "Chỉ phụ nữ, nhất là người trong nhà.", it: [["妈妈", "mẹ", "", "妈"], ["姐姐", "chị gái", "", "姐"], ["她", "cô ấy"]] },
      { k: "rad", r: "子", vi: "Tử", name: "子字旁", mean: "Nghĩa là con, trẻ nhỏ. Có thể đứng bên trái hoặc ở dưới.", it: [["孩子", "đứa trẻ", "", "孩"], ["学", "học"], ["字", "chữ"]] },
      { k: "rad", r: "疒", vi: "Nạch", name: "病字头", mean: "Chỉ bệnh và tình trạng cơ thể. Bao phía trên và bên trái.", it: [["病", "bệnh, ốm"], ["疼", "đau"], ["瘦", "gầy", "art/shou"]] },
    ] },
    { zh: "身体", py: "shēn tǐ", title: "Mắt, tay, chân, cơ thể", img: "art/scene-2", slides: [
      { k: "rule", h: "Cùng một bộ, khác dáng", lead: "Khi đứng bên trái, nhiều bộ thu hẹp lại cho vừa ô chữ.", rows: [["人", "亻", "Nhân đứng, trong 你.", "你"], ["手", "扌", "Bộ Thủ, trong 打.", "打"], ["心", "忄", "Tâm đứng, trong 忙.", "忙"], ["言", "讠", "Bộ Ngôn giản thể, trong 说.", "说"]] },
      { k: "rad", r: "目", vi: "Mục", name: "目字旁", mean: "Nghĩa là mắt. Chỉ việc nhìn và đôi mắt.", it: [["看", "nhìn, xem"], ["眼睛", "mắt", "", "眼"], ["睡觉", "ngủ", "", "睡"]] },
      { k: "rad", r: "扌", vi: "Thủ", name: "提手旁", mean: "Dạng đứng của 手, tay. Chỉ việc làm bằng tay.", it: [["打", "đánh, chơi bóng"], ["找", "tìm"], ["接", "đón, nhận"]] },
      { k: "rad", r: "足", vi: "Túc", name: "足字旁", mean: "Nghĩa là chân. Khi đứng bên trái, bộ hẹp lại, nét cuối hất lên.", it: [["跑", "chạy"], ["踢", "đá"], ["跳舞", "nhảy múa", "", "跳"]] },
      { k: "rad", r: "月", vi: "Nhục", name: "月字旁", mean: "Trong chữ về cơ thể, bộ này vốn là 肉, thịt. Nó chỉ viết giống 月, trăng.", it: [["脸", "mặt", "art/lian"], ["脚", "bàn chân", "art/jiao"], ["肚子", "bụng", "art/duzi", "肚"]] },
    ] },
    { zh: "说和想", py: "shuō hé xiǎng", title: "Lời nói và suy nghĩ", img: "art/scene-3", write: ["你", "说", "想"], slides: [
      { k: "rad", r: "口", vi: "Khẩu", name: "口字旁", mean: "Nghĩa là miệng. Chỉ việc ăn, uống, hát, gọi.", it: [["吃", "ăn"], ["喝", "uống"], ["唱", "hát"]] },
      { k: "rad", r: "讠", vi: "Ngôn", name: "言字旁", mean: "Dạng giản thể của 言, lời nói. Chỉ việc nói và đọc.", it: [["说", "nói"], ["读", "đọc"], ["请", "mời"]] },
      { k: "rad", r: "忄", vi: "Tâm đứng", name: "竖心旁", mean: "Dạng đứng của 心, tim. Chỉ cảm xúc và trạng thái.", it: [["快乐", "vui vẻ", "", "快"], ["忙", "bận"], ["慢", "chậm"]] },
      { k: "rad", r: "心", vi: "Tâm", name: "心字底", mean: "Vẫn là trái tim, nhưng nằm ở dưới. Chỉ suy nghĩ và tình cảm.", it: [["想", "nghĩ, nhớ, muốn"], ["忘", "quên"], ["您", "ông, bà (kính trọng)"]] },
      { k: "wall", h: "Tìm bộ trong mỗi chữ", it: [["妹妹", "em gái", "", "Bộ Nữ"], ["叫", "gọi, tên là", "", "Bộ Khẩu"], ["路", "đường", "", "Bộ Túc"], ["课", "bài học, tiết học", "", "Bộ Ngôn"], ["懂", "hiểu", "", "Bộ Tâm đứng"], ["意思", "ý nghĩa", "", "Bộ Tâm"]] },
    ] },
  ],
  quiz: [
    { k: "ask", q: "Chữ có bộ 讠 thường liên quan đến điều gì?", a: "lời nói", o: ["bàn tay", "bệnh tật"], why: "讠 là bộ Ngôn, như trong 说 và 读." },
    { k: "ask", q: "Chữ nào có bộ Khẩu?", a: "喝", o: ["跑", "打"], why: "喝 là uống. Uống thì dùng miệng." },
    { k: "ask", q: "Bạn gặp chữ mới: 痛. Bạn đoán nghĩa là gì?", hear: "痛", a: "đau", o: ["chạy", "hát"], why: "痛 có bộ Nạch 疒, nên liên quan đến bệnh và đau." },
    { k: "ask", q: "Bộ 月 trong 脸, 脚, 肚子 chỉ điều gì?", a: "cơ thể", o: ["mặt trăng", "tháng"], why: "Đây là bộ Nhục, vốn là 肉, không phải trăng." },
    { k: "ask", q: "Tìm đồ thì dùng tay. Chữ nào là “tìm”?", a: "找", o: ["说", "忙"], why: "找 có bộ Thủ 扌 ở bên trái." },
    { k: "ask", q: "Trong chữ 想, bộ Tâm nằm ở đâu?", hear: "想", a: "ở dưới", o: ["bên trái", "ở trên"], why: "想 có 心 ở dưới. Khi đứng bên trái, bộ này viết là 忄." },
  ],
};
