/* Basic 13: classroom sentences. Content only; the slide kinds are in ../_kit/basic-kit.js */
window.BASIC_TOPIC = {
  id: "trong-lop", py: "kè táng yòng yǔ", hero: "art/hero",
  end: "Từ hôm nay, vào lớp mình thử hỏi cô bằng tiếng Trung nhé!",
  lexicon: { "课堂用语": "kè táng yòng yǔ", "老师说": "lǎo shī shuō", "学生说": "xué sheng shuō", "教室里": "jiào shì lǐ", "对话": "duì huà", "再见": "zài jiàn",
    "上课": "shàng kè", "下课": "xià kè", "请": "qǐng", "坐": "zuò", "打开": "dǎ kāi", "书": "shū", "看": "kàn", "黑板": "hēi bǎn", "听": "tīng", "跟": "gēn", "我": "wǒ", "读": "dú", "再": "zài", "一遍": "yí biàn", "写": "xiě", "懂": "dǒng", "了": "le", "吗": "ma", "安静": "ān jìng", "谁": "shéi", "知道": "zhī dào",
    "老师": "lǎo shī", "王老师": "wáng lǎo shī", "您": "nín", "你": "nǐ", "好": "hǎo", "有": "yǒu", "问题": "wèn tí", "不": "bù", "说": "shuō", "慢": "màn", "一点儿": "yì diǎnr", "这个": "zhè ge", "字": "zì", "怎么": "zěn me", "这": "zhè", "是": "shì", "不是": "bú shì", "什么": "shén me", "意思": "yì si", "用": "yòng", "汉语": "hàn yǔ", "对不起": "duì bu qǐ", "迟到": "chí dào", "可以": "kě yǐ", "去": "qù", "洗手间": "xǐ shǒu jiān", "完": "wán",
    "本子": "běn zi", "笔": "bǐ", "书包": "shū bāo", "桌子": "zhuō zi", "椅子": "yǐ zi", "电脑": "diàn nǎo", "没关系": "méi guān xi", "谢谢": "xiè xie", "猫": "māo", "面包": "miàn bāo" },
  parts: [
    { zh: "老师说", py: "lǎo shī shuō", title: "Cô giáo nói", img: "art/scene-1", slides: [
      { k: "phr", h: "Vào học và tan học", img: "art/scene-1", it: [["上课！", "Vào học!", "hsk1.7/w-shangke"], ["请坐。", "Mời các em ngồi.", "art/sit"], ["请安静。", "Các em trật tự nhé.", "art/quiet"], ["下课！", "Tan học!", "hsk1.7/w-xiake"]] },
      { k: "phr", h: "Mở sách, nhìn, nghe, viết", img: "art/scene-1", it: [["请打开书。", "Các em mở sách ra.", "hsk1.11/w-du"], ["看黑板。", "Nhìn lên bảng.", "hsk2.13/look-1"], ["请听。", "Các em nghe nhé.", "hsk1.14/w-ting"], ["请写。", "Các em viết nhé.", "hsk1.14/w-xie"]] },
      { k: "phr", h: "Đọc theo và kiểm tra", img: "art/follow", it: [["跟我读。", "Đọc theo cô."], ["再读一遍。", "Đọc lại một lần nữa."], ["懂了吗？", "Các em hiểu chưa?", "art/scene-1"], ["谁知道？", "Bạn nào biết?", "hsk1.11/w-zhidao"]] },
      { k: "mix", h: "请 đứng trước là thành lời mời lịch sự", lead: "Ghép 请 với một việc, bạn có ngay một câu.", it: [[["请", "坐"], "请坐", "mời ngồi", "坐 là ngồi"], [["请", "听"], "请听", "mời nghe", "听 là nghe"], [["请", "看"], "请看", "mời xem", "看 là nhìn, xem"], [["请", "写"], "请写", "mời viết", "写 là viết"]] },
    ] },
    { zh: "学生说", py: "xué sheng shuō", title: "Học viên nói", img: "art/scene-2", slides: [
      { k: "idea", h: "Nói với cô giáo sao cho lịch sự?", img: "art/scene-2", pts: [["Gọi 老师 trước rồi mới nói.", "老师"], ["Có thể gọi kèm họ. Họ đứng trước: 王老师 là cô Vương hoặc thầy Vương.", "王老师"], ["Dùng 您 thay cho 你 để tỏ ý kính trọng.", "您"], ["Muốn nhờ việc gì, thêm 请 ở đầu câu.", "请"]] },
      { k: "phr", h: "Khi chưa hiểu", img: "art/scene-2", it: [["老师，我有问题。", "Thưa cô, em có câu hỏi."], ["我不懂。", "Em không hiểu.", "hsk1.13/w-wenti"], ["请再说一遍。", "Cô nói lại một lần nữa ạ.", "art/scene-4"], ["请说慢一点儿。", "Cô nói chậm một chút ạ.", "hsk2.11/w-man"]] },
      { k: "phr", h: "Hỏi về chữ và nghĩa", img: "art/word", it: [["这个字怎么读？", "Chữ này đọc thế nào ạ?"], ["这个字怎么写？", "Chữ này viết thế nào ạ?", "hsk1.14/w-zi"], ["这是什么意思？", "Cái này nghĩa là gì ạ?", "hsk2.1/w-yisi"], ["用汉语怎么说？", "Nói bằng tiếng Trung thế nào ạ?", "hsk1.14/w-hanyu"]] },
      { k: "phr", h: "Xin lỗi, xin phép, báo xong", img: "art/late", it: [["对不起，我迟到了。", "Em xin lỗi, em đến muộn."], ["我可以去洗手间吗？", "Em đi vệ sinh được không ạ?", "hsk2.13/w-xishoujian"], ["我写完了。", "Em viết xong rồi ạ.", "hsk2.3/w-wan"]] },
      { k: "mix", h: "怎么 và một việc: hỏi cách làm", lead: "怎么 nghĩa là “thế nào”, đứng trước động từ.", it: [[["怎么", "读"], "怎么读", "đọc thế nào", "Hỏi cách phát âm"], [["怎么", "写"], "怎么写", "viết thế nào", "Hỏi cách viết chữ"], [["怎么", "说"], "怎么说", "nói thế nào", "Hỏi cách diễn đạt"]] },
    ] },
    { zh: "教室里", py: "jiào shì lǐ", title: "Đồ dùng trong lớp", img: "art/scene-3", slides: [
      { k: "wall", h: "Trong lớp có gì?", it: [["书", "sách"], ["本子", "vở"], ["笔", "bút"], ["书包", "cặp sách"], ["黑板", "bảng đen", "hsk2.13/look-1"], ["桌子", "bàn"], ["椅子", "ghế"], ["电脑", "máy tính"]] },
      { k: "talk", h: "Chỉ vào đồ vật và hỏi", img: "art/scene-3", it: [["a", "这是什么？", "Đây là cái gì?"], ["b", "这是书包。", "Đây là cặp sách ạ."], ["a", "这是本子吗？", "Đây có phải quyển vở không?"], ["b", "不是，这是书。", "Không ạ, đây là quyển sách."]] },
    ] },
    { zh: "对话", py: "duì huà", title: "Nói chuyện với cô", img: "art/scene-4", slides: [
      { k: "talk", h: "Đến lớp muộn", img: "art/late", it: [["b", "对不起，我迟到了。", "Em xin lỗi cô, em đến muộn."], ["a", "没关系，请坐。", "Không sao, em ngồi đi."], ["a", "请打开书，跟我读。", "Em mở sách ra, đọc theo cô nhé."], ["b", "好，谢谢老师！", "Vâng, em cảm ơn cô!"]] },
      { k: "talk", h: "Hỏi một chữ mới", img: "art/word", it: [["b", "老师，这个字怎么读？", "Thưa cô, chữ này đọc thế nào ạ?"], ["a", "这个字读“猫”。", "Chữ này đọc là māo."], ["b", "请再说一遍。", "Cô nói lại một lần nữa ạ."], ["a", "猫。懂了吗？", "Māo. Em hiểu chưa?"]] },
    ] },
  ],
  quiz: [
    { k: "ask", q: "Nghe cô nói. Bạn cần làm gì?", hear: "请打开书。", a: "Mở sách ra", o: ["Nhìn lên bảng", "Viết vào vở"], why: "打开 là mở ra, 书 là sách." },
    { k: "ask", q: "Nghe cô nói. Bạn cần làm gì?", hear: "跟我读。", a: "Đọc theo cô", o: ["Nghe và viết lại", "Ngồi xuống"], why: "跟我 là theo tôi, 读 là đọc." },
    { k: "ask", q: "Cô nói nhanh quá. Bạn nói câu nào?", a: "请说慢一点儿。", o: ["我写完了。", "请打开书。"], why: "慢 là chậm, 一点儿 là một chút." },
    { k: "ask", q: "Bạn thấy một chữ lạ và chưa biết phát âm. Bạn hỏi thế nào?", a: "这个字怎么读？", o: ["这个字怎么写？", "谁知道？"], why: "读 là đọc, còn 写 là viết." },
    { k: "ask", q: "Bạn vào lớp trễ mười phút. Bạn nói gì?", a: "我迟到了。", o: ["我有问题。", "我不懂。"], why: "迟到 là đến muộn. Nhớ nói thêm 对不起 nhé." },
    { k: "ask", q: "Bạn muốn biết “bánh mì” trong tiếng Trung là gì. Bạn hỏi thế nào?", a: "用汉语怎么说？", o: ["懂了吗？", "请安静。"], why: "Hỏi như vậy, cô sẽ trả lời: 面包." },
  ],
};
