/* Basic 14: polite words. Content only; the slide kinds are in ../_kit/basic-kit.js */
window.BASIC_TOPIC = {
  id: "chao-hoi", py: "lǐ mào yòng yǔ", hero: "art/hero",
  end: "Hôm nay hãy chào một người và cảm ơn một người bằng tiếng Trung nhé!",
  lexicon: { "礼貌用语": "lǐ mào yòng yǔ", "礼貌": "lǐ mào", "问好": "wèn hǎo", "认识": "rèn shi", "告别": "gào bié", "你好": "nǐ hǎo", "您好": "nín hǎo", "你们": "nǐ men", "大家": "dà jiā", "早上": "zǎo shang", "下午": "xià wǔ", "晚上": "wǎn shang", "喂": "wéi", "同学们": "tóng xué men", "同学": "tóng xué",
    "你": "nǐ", "您": "nín", "好": "hǎo", "吗": "ma", "呢": "ne", "我": "wǒ", "心": "xīn", "叫": "jiào", "什么": "shén me", "名字": "míng zi", "贵姓": "guì xìng", "姓": "xìng", "贵": "guì", "很": "hěn", "也": "yě", "高兴": "gāo xìng", "好久不见": "hǎo jiǔ bú jiàn", "陈天中": "chén tiān zhōng", "天中": "tiān zhōng",
    "谢谢": "xiè xie", "不客气": "bú kè qi", "对不起": "duì bu qǐ", "没关系": "méi guān xi", "没事": "méi shì", "不好意思": "bù hǎo yì si", "请问": "qǐng wèn", "请": "qǐng", "进": "jìn", "坐": "zuò", "喝茶": "hē chá", "洗手间": "xǐ shǒu jiān", "在": "zài", "哪儿": "nǎr", "这个字": "zhè ge zì", "怎么": "zěn me", "读": "dú",
    "再见": "zài jiàn", "明天": "míng tiān", "见": "jiàn", "晚安": "wǎn ān", "加油": "jiā yóu", "生日": "shēng rì", "新年": "xīn nián", "周末": "zhōu mò", "快乐": "kuài lè",
    "老师": "lǎo shī", "医生": "yī shēng", "先生": "xiān sheng", "女士": "nǚ shì", "王": "wáng", "李": "lǐ", "张": "zhāng", "陈": "chén" },
  parts: [
    { zh: "问好", py: "wèn hǎo", title: "Chào nhau", img: "art/scene-1", write: ["你", "好"], slides: [
      { k: "phr", h: "Chào ai, nói câu nào?", img: "art/scene-1", it: [["你好！", "Chào bạn! (một người)", "hsk1.1/w-nihao"], ["您好！", "Cháu chào bà! Em chào thầy! (kính trọng)", "hsk1.1/w-nin"], ["你们好！", "Chào các bạn! (nhiều người)", "hsk1.1/w-nimen"], ["大家好！", "Chào cả nhà! Chào mọi người!", "hsk1.1/w-dajia"]] },
      { k: "vs", h: "Khi nào dùng 您?", ab: [["你", "Bạn bè, người bằng tuổi, người nhỏ tuổi hơn"], ["您", "Người lớn tuổi, thầy cô, khách hàng, người mới gặp cần giữ lễ"]], pairs: [["你好！", "chào bạn", "您好！", "chào ông, bà, thầy, cô"], ["你叫什么名字？", "bạn tên gì?", "您贵姓？", "quý danh của ông, bà là gì?"]], tip: "Mẹo nhớ: 您 là 你 có thêm 心 (trái tim) ở dưới. Kính trọng thì để người ấy trong tim." },
      { k: "wall", h: "Chào theo giờ và chào qua điện thoại", it: [["早上好！", "Chào buổi sáng!", "hsk1.7/w-zaoshang"], ["下午好！", "Chào buổi chiều!", "hsk1.7/w-xiawu"], ["晚上好！", "Chào buổi tối! (lúc gặp nhau)", "hsk1.7/w-wanshang"], ["喂？", "A lô? (khi nghe điện thoại)", "hsk1.3/w-wei"]] },
    ] },
    { zh: "认识", py: "rèn shi", title: "Làm quen và hỏi thăm", img: "art/scene-2", slides: [
      { k: "phr", h: "Hỏi tên, hỏi họ", img: "art/scene-2", it: [["你叫什么名字？", "Bạn tên là gì?", "hsk1.2/w-mingzi"], ["我叫陈天中。", "Mình tên là Trần Thiên Trung.", "cast/tian"], ["您贵姓？", "Xin hỏi quý danh? (hỏi họ, rất lịch sự)", "hsk2.14/w-xing"], ["我姓王。", "Tôi họ Vương. (không nói 我贵姓)", "cast/wang"]] },
      { k: "talk", h: "Lần đầu gặp nhau", img: "art/scene-2", it: [["a", "你好！你叫什么名字？", "Chào em! Em tên là gì?"], ["b", "我叫陈天中。您贵姓？", "Em là Trần Thiên Trung. Cô họ gì ạ?"], ["a", "我姓王。很高兴认识你！", "Cô họ Vương. Rất vui được gặp em!"], ["b", "我也很高兴！", "Em cũng rất vui ạ!"]] },
      { k: "talk", h: "Lâu ngày gặp lại", img: "art/haojiu", it: [["b", "王老师，好久不见！", "Cô Vương ơi, lâu rồi không gặp cô!"], ["a", "好久不见！你好吗？", "Lâu rồi không gặp! Em khỏe không?"], ["b", "我很好，谢谢！您呢？", "Em rất khỏe, cảm ơn cô! Còn cô ạ?"], ["a", "我也很好。", "Cô cũng rất khỏe."]] },
    ] },
    { zh: "礼貌", py: "lǐ mào", title: "Cảm ơn, xin lỗi, nhờ giúp", img: "art/scene-3", slides: [
      { k: "phr", h: "Câu nói và câu đáp", img: "art/scene-3", it: [["谢谢！", "Cảm ơn!", "hsk1.1/w-xiexie"], ["不客气！", "Không có gì! (đáp lại lời cảm ơn)", "hsk1.1/w-bukeqi"], ["对不起！", "Xin lỗi!", "hsk1.2/w-duibuqi"], ["没关系！", "Không sao! (đáp lại lời xin lỗi)", "hsk1.2/w-meiguanxi"]] },
      { k: "idea", h: "Xin lỗi cũng có hai mức", img: "hsk2.1/w-buhaoyisi", pts: [["对不起: khi mình có lỗi thật, làm phiền hoặc làm đau người khác.", "对不起"], ["不好意思: nhẹ hơn, như “ngại quá”. Dùng cho lỗi nhỏ, hoặc trước khi nhờ ai.", "不好意思"], ["Người nghe đáp 没关系 hoặc 没事 đều được.", "没事"]] },
      { k: "phr", h: "请 đứng trước việc mình mời", img: "art/qing", it: [["请进！", "Mời vào!", "hsk2.5/w-jinlai"], ["请坐！", "Mời ngồi!"], ["请喝茶！", "Mời uống trà!", "hsk1.13/w-cha"], ["请问，洗手间在哪儿？", "Cho hỏi, nhà vệ sinh ở đâu ạ?", "hsk1.2/w-qingwen"]] },
      { k: "talk", h: "Hỏi cô một chữ", img: "art/scene-3", it: [["b", "请问，这个字怎么读？", "Cho em hỏi, chữ này đọc thế nào ạ?"], ["a", "这个字读“您”。", "Chữ này đọc là “nín”."], ["b", "谢谢老师！", "Em cảm ơn cô!"], ["a", "不客气！", "Không có gì!"]] },
    ] },
    { zh: "告别", py: "gào bié", title: "Tạm biệt, chúc và gọi người", img: "art/scene-4", slides: [
      { k: "phr", h: "Lúc chia tay", img: "art/scene-4", it: [["再见！", "Tạm biệt! (nghĩa gốc: gặp lại)", "hsk1.1/w-zaijian"], ["明天见！", "Mai gặp nhé! (thời gian + 见)", "hsk1.7/w-jian"], ["晚安！", "Chúc ngủ ngon! (chỉ nói trước khi đi ngủ)", "art/wanan"]] },
      { k: "wall", h: "Lời chúc và lời cổ vũ", it: [["加油！", "Cố lên!", "yct1.8/w-jiayou"], ["生日快乐！", "Chúc mừng sinh nhật!", "hsk2.6/w-kuaile"], ["新年快乐！", "Chúc mừng năm mới!", "hsk2.13/w-xinnian"], ["周末快乐！", "Cuối tuần vui vẻ!", "hsk1.5/w-xiuxi"]] },
      { k: "rule", h: "Gọi người: họ trước, chức danh sau", lead: "Tiếng Việt nói “cô Vương”, tiếng Trung nói “Vương cô giáo”.", rows: [["王 + 老师", "王老师", "Thầy Vương, cô Vương"], ["李 + 医生", "李医生", "Bác sĩ Lý"], ["张 + 先生", "张先生", "Ông Trương, anh Trương"], ["陈 + 女士", "陈女士", "Bà Trần, chị Trần"]] },
      { k: "idea", h: "Trong lớp gọi nhau thế nào?", img: "hsk1.1/scene-2", pts: [["Gọi thầy hay cô đều là 老师. Không gọi thẳng tên.", "老师"], ["Cô chào cả lớp: 同学们好！", "同学们好！"], ["Cả lớp chào lại: 老师好！", "老师好！"], ["Bạn bè gọi tên nhau, ví dụ 天中.", "天中"]] },
    ] },
  ],
  quiz: [
    { k: "ask", q: "Gặp một cụ bà, bạn chào thế nào cho kính trọng?", img: "hsk1.1/w-nin", a: "您好！", o: ["你好！", "喂？"], why: "您 là cách nói kính trọng của 你." },
    { k: "ask", q: "Bạn học làm rơi sách của bạn và nói 对不起. Bạn đáp thế nào?", a: "没关系", o: ["不客气", "加油"], why: "没关系 đáp lời xin lỗi, còn 不客气 đáp lời cảm ơn." },
    { k: "ask", q: "Nghe rồi chọn câu đáp phù hợp.", hear: "谢谢！", a: "不客气！", o: ["没关系！", "你好！"], why: "Người ta cảm ơn thì mình đáp 不客气." },
    { k: "ask", q: "Sắp đi ngủ, bạn chúc cả nhà câu nào?", a: "晚安！", o: ["晚上好！", "早上好！"], why: "晚上好 là lời chào khi gặp nhau buổi tối, 晚安 là lời chúc trước khi ngủ." },
    { k: "ask", q: "Cô giáo họ Vương. Bạn gọi cô thế nào?", a: "王老师", o: ["老师王", "王女士老师"], why: "Họ đứng trước, chức danh đứng sau." },
    { k: "ask", q: "Có người hỏi: 您贵姓？ Bạn trả lời thế nào?", a: "我姓陈。", o: ["我贵姓陈。", "我很好。"], why: "贵 chỉ dùng khi hỏi người khác. Nói về mình thì dùng 我姓." },
  ],
};
