/* Basic 12: radicals of nature, houses and things. Content only; the slide kinds are in ../_kit/basic-kit.js */
window.BASIC_TOPIC = {
  id: "bo-thien-nhien", py: "piān páng èr", hero: "art/hero",
  end: "Gặp chữ lạ, hãy tìm bộ trước. Bộ thường gợi ý chữ đó nói về điều gì.",
  lexicon: { "偏旁": "piān páng", "二": "èr", "水和天气": "shuǐ hé tiān qì", "草木土火": "cǎo mù tǔ huǒ", "房子和路": "fáng zi hé lù", "日常用品": "rì cháng yòng pǐn", "再见": "zài jiàn",
    "三点水": "sān diǎn shuǐ", "两点水": "liǎng diǎn shuǐ", "雨字头": "yǔ zì tóu", "日字旁": "rì zì páng", "木字旁": "mù zì páng", "草字头": "cǎo zì tóu", "提土旁": "tí tǔ páng", "火字旁": "huǒ zì páng", "四点底": "sì diǎn dǐ", "宝盖头": "bǎo gài tóu", "门字框": "mén zì kuàng", "走之底": "zǒu zhī dǐ", "左耳旁": "zuǒ ěr páng", "右耳旁": "yòu ěr páng", "金字旁": "jīn zì páng", "食字旁": "shí zì páng", "绞丝旁": "jiǎo sī páng", "衣字旁": "yī zì páng", "示字旁": "shì zì páng", "反犬旁": "fǎn quǎn páng", "立刀旁": "lì dāo páng",
    "洗": "xǐ", "游": "yóu", "汉": "hàn", "冷": "lěng", "冰": "bīng", "凉": "liáng", "雪": "xuě", "雷": "léi", "晴": "qíng", "早": "zǎo", "晚": "wǎn", "椅": "yǐ", "桌": "zhuō", "杯": "bēi", "茶": "chá", "菜": "cài", "花": "huā", "坐": "zuò", "块": "kuài", "场": "chǎng", "灯": "dēng", "炒": "chǎo", "烤": "kǎo", "热": "rè", "点": "diǎn", "照": "zhào", "家": "jiā", "室": "shì", "客": "kè", "问": "wèn", "间": "jiān", "进": "jìn", "远": "yuǎn", "近": "jìn", "院": "yuàn", "阴": "yīn", "那": "nà",
    "钱": "qián", "钟": "zhōng", "错": "cuò", "铁": "tiě", "饭": "fàn", "饺": "jiǎo", "馆": "guǎn", "红": "hóng", "绿": "lǜ", "给": "gěi", "裤": "kù", "裙": "qún", "袜": "wà", "礼": "lǐ", "祝": "zhù", "福": "fú", "猫": "māo", "狗": "gǒu", "猪": "zhū", "狼": "láng", "到": "dào", "别": "bié", "刻": "kè", "银": "yín", "饼": "bǐng", "衤": "yī", "礻": "shì" },
  parts: [
    { zh: "水和天气", py: "shuǐ hé tiān qì", title: "Nước và thời tiết", img: "art/scene-1", write: ["冷"], slides: [
      { k: "rad", r: "氵", vi: "Ba chấm thủy", name: "三点水", mean: "Chữ nói về nước, sông hồ, tắm rửa.", it: [["洗", "rửa, giặt"], ["游", "bơi", "hsk2.7/w-youyong"], ["汉", "Hán (gốc là tên sông)", "hsk1.14/w-hanyu"]] },
      { k: "rad", r: "冫", vi: "Bộ Băng", name: "两点水", mean: "Chỉ có hai chấm. Chữ nói về lạnh và băng.", it: [["冷", "lạnh"], ["冰", "băng, đá lạnh", "yct1.11/w-bingshui"], ["凉", "mát, nguội", "art/liang"]] },
      { k: "rad", r: "雨", vi: "Bộ Vũ", name: "雨字头", mean: "Mưa nằm trên đầu chữ. Chữ nói về mưa, tuyết, sấm.", it: [["雪", "tuyết"], ["雷", "sấm", "art/lei"]] },
      { k: "rad", r: "日", vi: "Bộ Nhật", name: "日字旁", mean: "Mặt trời. Chữ nói về nắng, ngày giờ.", it: [["晴", "trời nắng", "hsk1.14/w-ting"], ["早", "sớm", "hsk1.7/w-zaoshang"], ["晚", "muộn, tối"]] },
    ] },
    { zh: "草木土火", py: "cǎo mù tǔ huǒ", title: "Cây cỏ, đất và lửa", img: "art/scene-2", write: ["茶"], slides: [
      { k: "rad", r: "木", vi: "Bộ Mộc", name: "木字旁", mean: "Cây, gỗ và đồ làm từ gỗ. Có khi nằm dưới đáy chữ.", it: [["椅", "ghế", "hsk1.9/w-yizi"], ["桌", "bàn", "hsk1.8/w-zhuozi"], ["杯", "cốc, ly", "hsk1.10/w-beizi"]] },
      { k: "rad", r: "艹", vi: "Thảo đầu", name: "草字头", mean: "Hai ngọn cỏ trên đầu chữ. Chữ nói về cây cỏ, rau, hoa lá.", it: [["茶", "trà"], ["菜", "rau, món ăn"], ["花", "hoa", "art/hua"]] },
      { k: "rad", r: "土", vi: "Bộ Thổ", name: "提土旁", mean: "Đất. Khi đứng bên trái, nét ngang dưới viết hất lên.", it: [["场", "bãi, sân", "hsk1.15/w-jichang"], ["块", "cục, miếng; đồng (tiền)"], ["坐", "ngồi"]] },
      { k: "rad", r: "火", vi: "Bộ Hỏa", name: "火字旁", mean: "Lửa. Chữ nói về nấu nướng, ánh sáng.", it: [["灯", "đèn", "art/deng"], ["炒", "xào", "hsk1.5/w-zuofan"], ["烤", "nướng, quay", "hsk2.1/w-kaoya"]] },
      { k: "rad", r: "灬", vi: "Bốn chấm hỏa", name: "四点底", mean: "Cũng là lửa, nhưng nằm dưới đáy chữ.", it: [["热", "nóng"], ["点", "giờ, chấm"], ["照", "chiếu sáng, chụp ảnh", "yct1.5/w-xiangce"]] },
    ] },
    { zh: "房子和路", py: "fáng zi hé lù", title: "Nhà cửa và đường đi", img: "art/scene-3", write: ["家"], slides: [
      { k: "rad", r: "宀", vi: "Bộ Miên", name: "宝盖头", mean: "Mái nhà. Chữ nói về nhà ở, căn phòng.", it: [["家", "nhà"], ["室", "phòng", "hsk2.2/w-jiaoshi"], ["客", "khách", "hsk2.5/scene-2"]] },
      { k: "rad", r: "门", vi: "Bộ Môn", name: "门字框", mean: "Cánh cửa bao quanh chữ. Trong 问, cửa còn gợi âm đọc.", it: [["问", "hỏi"], ["间", "gian phòng; ở giữa"]] },
      { k: "rad", r: "辶", vi: "Bộ Sước", name: "走之底", mean: "Đi lại, đường sá. Bộ này viết sau cùng.", it: [["进", "vào"], ["远", "xa"], ["近", "gần"]] },
      { k: "rad", r: "阝", vi: "Phụ và Ấp", name: "左耳旁", mean: "Bên trái là bộ Phụ (gò đất). Bên phải là bộ Ấp (nơi người ở), gọi là 右耳旁.", it: [["院", "sân; viện", "hsk1.7/w-yiyuan"], ["阴", "râm, trời âm u"], ["那", "kia, đó"]] },
    ] },
    { zh: "日常用品", py: "rì cháng yòng pǐn", title: "Đồ dùng, con vật, con dao", img: "art/scene-4", write: ["饭"], slides: [
      { k: "rad", r: "钅", vi: "Bộ Kim", name: "金字旁", mean: "Kim loại: tiền, chuông, sắt thép. Vài chữ nay không còn rõ nghĩa này, như 错.", it: [["钱", "tiền"], ["钟", "chuông, đồng hồ", "yct1.10/w-taizaole"], ["错", "sai"]] },
      { k: "rad", r: "饣", vi: "Bộ Thực", name: "食字旁", mean: "Ăn uống. Chữ nói về món ăn, quán ăn.", it: [["饭", "cơm, bữa ăn"], ["饺", "sủi cảo", "hsk1.5/w-jiaozi"], ["馆", "quán, nhà hàng", "hsk2.8/w-fanguan"]] },
      { k: "rad", r: "纟", vi: "Bộ Mịch", name: "绞丝旁", mean: "Sợi tơ. Tơ hay đem nhuộm, nên nhiều chữ chỉ màu có bộ này.", it: [["红", "đỏ", "hsk2.4/w-hongse"], ["绿", "xanh lá", "hsk2.4/w-lvse"], ["给", "cho, đưa cho"]] },
      { k: "rad", r: "衤", vi: "Bộ Y", name: "衣字旁", mean: "Quần áo, đồ mặc trên người.", it: [["裤", "quần", "hsk2.4/w-kuzi"], ["裙", "váy", "hsk2.4/hero"], ["袜", "tất, vớ", "art/wa"]] },
      { k: "rad", r: "礻", vi: "Bộ Thị (Kỳ)", name: "示字旁", mean: "Thờ cúng, lễ nghi, lời chúc.", it: [["礼", "lễ, quà", "hsk2.5/w-liwu"], ["祝", "chúc", "hsk2.6/hero"], ["福", "phúc", "hsk2.14/w-guonian"]] },
      { k: "vs", h: "Một chấm hay hai chấm?", ab: [["衤", "Bộ Y có 5 nét, bên phải có hai nét nhỏ. Nghĩ đến quần áo."], ["礻", "Bộ Thị có 4 nét, bên phải chỉ có một chấm. Nghĩ đến lễ, chúc phúc."]], pairs: [["裤", "quần", "礼", "lễ, quà"], ["裙", "váy", "祝", "chúc"], ["袜", "tất, vớ", "福", "phúc"]], tip: "Mẹo nhớ: quần áo cần nhiều vải hơn, nên bộ Y nhiều hơn một nét." },
      { k: "rad", r: "犭", vi: "Bộ Khuyển", name: "反犬旁", mean: "Gốc là con chó. Chữ thường chỉ các con thú.", it: [["狗", "chó"], ["猫", "mèo"], ["猪", "lợn, heo", "yct1.7/z-zhu"]] },
      { k: "rad", r: "刂", vi: "Bộ Đao", name: "立刀旁", mean: "Con dao, đứng bên phải chữ. Trong 到, dao chỉ gợi âm đọc.", it: [["刻", "khắc; 15 phút", "hsk1.7/w-fenzhong"], ["别", "chia ra; đừng", "hsk2.2/w-bie"], ["到", "đến"]] },
    ] },
  ],
  quiz: [
    { k: "ask", q: "Ba chấm thủy thường nói về điều gì?", a: "nước", o: ["lửa", "cây cỏ"], why: "Ví dụ 洗 là rửa, 游 là bơi." },
    { k: "ask", bare: 1, q: "Đoán nhé: chữ nào là đồ để mặc?", a: "裙", o: ["祝", "饺"], why: "裙 là váy, có bộ Y. Còn 祝 có bộ Thị, ít hơn một nét." },
    { k: "ask", bare: 1, q: "Chữ mới đây! Chữ nào là một con thú?", a: "狼", o: ["银", "饼"], why: "狼 là con sói, có bộ Khuyển. 银 là bạc, 饼 là bánh." },
    { k: "ask", bare: 1, q: "Chữ nào chỉ một kim loại?", a: "铁", o: ["灯", "椅"], why: "铁 là sắt, có bộ Kim. 灯 là đèn, 椅 là ghế." },
    { k: "ask", bare: 1, q: "Chữ nào có mái nhà ở trên?", a: "家", o: ["花", "雪"], why: "家 là nhà, có bộ Miên. 花 có thảo đầu, 雪 có bộ Vũ." },
    { k: "ask", q: "Bốn chấm dưới đáy chữ 热 vốn là gì?", a: "lửa", o: ["giọt mưa", "hạt gạo"], why: "Có lửa ở dưới nên nóng. Bốn chấm này là một dạng của bộ Hỏa." },
  ],
};
