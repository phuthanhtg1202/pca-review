/* Basic 15: numbers, dates and the clock. Content only; the slide kinds are in ../_kit/basic-kit.js */
window.BASIC_TOPIC = {
  id: "so-dem", py: "shù zì hé shí jiān", hero: "art/hero",
  end: "Mỗi khi xem giờ hay xem lịch, hãy thử đọc bằng tiếng Trung nhé!",
  lexicon: { "数字和时间": "shù zì hé shí jiān", "数字": "shù zì", "时间": "shí jiān", "号码": "hào mǎ", "日期": "rì qī", "和": "hé", "零": "líng", "一": "yī", "二": "èr", "三": "sān", "四": "sì", "五": "wǔ", "六": "liù", "七": "qī", "八": "bā", "九": "jiǔ", "十": "shí", "幺": "yāo", "一百": "yì bǎi", "百": "bǎi", "两": "liǎng", "个": "ge", "人": "rén",
    "你": "nǐ", "我": "wǒ", "我们": "wǒ men", "的": "de", "是": "shì", "电话": "diàn huà", "多少": "duō shao", "请": "qǐng", "再说一遍": "zài shuō yí biàn", "这个": "zhè ge", "钱": "qián", "块": "kuài", "元": "yuán", "书": "shū", "本": "běn",
    "年": "nián", "月": "yuè", "日": "rì", "号": "hào", "星期": "xīng qī", "天": "tiān", "几": "jǐ", "昨天": "zuó tiān", "今天": "jīn tiān", "明天": "míng tiān", "去年": "qù nián", "今年": "jīn nián", "明年": "míng nián",
    "点": "diǎn", "分": "fēn", "半": "bàn", "一刻": "yí kè", "现在": "xiàn zài", "早上": "zǎo shang", "上午": "shàng wǔ", "中午": "zhōng wǔ", "下午": "xià wǔ", "晚上": "wǎn shang", "老师": "lǎo shī", "上课": "shàng kè", "坐": "zuò", "再见": "zài jiàn" },
  parts: [
    { zh: "数字", py: "shù zì", title: "Đếm từ 0 đến 100", img: "art/scene-1", slides: [
      { k: "wall", h: "Từ 0 đến 5", it: [["零", "0, không", "hsk1.8/w-mei"], ["一", "1, một"], ["二", "2, hai"], ["三", "3, ba"], ["四", "4, bốn"], ["五", "5, năm"]] },
      { k: "wall", plain: 1, h: "Từ 6 đến 10, và 100", it: [["六", "6, sáu (Hán Việt: lục)"], ["七", "7, bảy (Hán Việt: thất)"], ["八", "8, tám (Hán Việt: bát)"], ["九", "9, chín (Hán Việt: cửu)"], ["十", "10, mười (Hán Việt: thập)"], ["百", "trăm (Hán Việt: bách)"]] },
      { k: "phr", h: "Người Trung Quốc đếm 6 đến 9 bằng một tay", img: "yct1.1/h-6", it: [["六", "Giơ ngón cái và ngón út", "yct1.1/h-6"], ["七", "Chụm các đầu ngón tay", "yct1.1/h-7"], ["八", "Giơ ngón cái và ngón trỏ", "yct1.1/h-8"], ["九", "Cong ngón trỏ như móc câu", "yct1.1/h-9"]] },
      { k: "rule", h: "Ghép số từ 11 đến 100", lead: "Ghép đều như xếp gạch, không có “mươi”, “mốt” hay “lăm”.", rows: [["十 + 一", "十一", "11. Mười trước, số lẻ sau."], ["二 + 十", "二十", "20. Hai lần mười."], ["二十 + 五", "二十五", "25. Đọc đúng ba chữ: hai, mười, năm."], ["九十 + 九", "九十九", "99. Số lớn nhất có hai chữ số."], ["一 + 百", "一百", "100. Phải có 一, không nói 百 một mình."]] },
      { k: "vs", h: "Hai chữ cùng nghĩa là 2", ab: [["二", "Dùng khi đếm số và chỉ thứ tự"], ["两", "Dùng để nói có hai cái, hai người, hai giờ"]], pairs: [["二十", "20", "两个人", "hai người"], ["二月", "tháng Hai", "两个月", "hai tháng"], ["十二个", "mười hai cái", "两个", "hai cái"]], tip: "Số 2 đứng một mình trước 个, 本, 点 thì dùng 两." },
    ] },
    { zh: "号码", py: "hào mǎ", title: "Số điện thoại và giá tiền", img: "art/scene-2", slides: [
      { k: "rule", h: "Số điện thoại: đọc từng số một", lead: "Số 1 thường đọc là yāo để không nghe nhầm với số 7, qī.", rows: [["1", "yāo", "Không đọc yī như khi đếm.", "幺"], ["138", "yāo sān bā", "Ba số đầu của một số di động Trung Quốc.", "幺三八"], ["110", "yāo yāo líng", "Số gọi công an ở Trung Quốc.", "幺幺零"], ["120", "yāo èr líng", "Số gọi cấp cứu. Số 2 vẫn đọc èr.", "幺二零"]] },
      { k: "phr", h: "Hỏi số điện thoại", img: "hsk1.6/scene-1", it: [["你的电话号码是多少？", "Số điện thoại của bạn là bao nhiêu?", "hsk1.6/w-dianhua"], ["我的电话号码是……", "Số điện thoại của mình là…"], ["请再说一遍。", "Bạn nói lại một lần nữa nhé."]] },
      { k: "phr", h: "Hỏi giá và trả lời", img: "art/scene-2", it: [["这个多少钱？", "Cái này bao nhiêu tiền?"], ["两块。", "2 tệ. (dùng 两, không dùng 二)"], ["十五块。", "15 tệ. (nói 块, trên nhãn giá thường viết 元)"], ["一百二十块。", "120 tệ."]] },
    ] },
    { zh: "日期", py: "rì qī", title: "Ngày, tháng, năm và thứ", img: "art/scene-3", slides: [
      { k: "rule", h: "Đọc ngày: từ lớn tới bé", lead: "Năm trước, rồi tháng, rồi ngày. Ngược với tiếng Việt.", rows: [["2026年", "二零二六年", "Năm: đọc từng số, rồi thêm 年."], ["8月", "八月", "Tháng: số + 月. Tháng Một là 一月."], ["15日", "十五号", "Ngày: viết 日, khi nói thường đọc 号."], ["8月15日", "八月十五号", "Ngày 15 tháng 8: nói tháng trước."]] },
      { k: "wall", plain: 1, h: "Các thứ: lấy số trong tiếng Việt trừ 1", it: [["星期一", "Thứ Hai"], ["星期二", "Thứ Ba"], ["星期三", "Thứ Tư"], ["星期四", "Thứ Năm"], ["星期五", "Thứ Sáu"], ["星期六", "Thứ Bảy"], ["星期天", "Chủ nhật"], ["星期日", "Chủ nhật (hay dùng khi viết)"]] },
      { k: "phr", h: "Hỏi ngày, hỏi thứ", img: "art/scene-3", it: [["今天几月几号？", "Hôm nay là ngày mấy tháng mấy?"], ["今天八月十五号。", "Hôm nay là ngày 15 tháng 8."], ["今天星期几？", "Hôm nay là thứ mấy?"], ["今天星期六。", "Hôm nay là thứ Bảy."]] },
      { k: "wall", h: "Trước, nay và sau", it: [["昨天", "hôm qua"], ["今天", "hôm nay"], ["明天", "ngày mai"], ["去年", "năm ngoái"], ["今年", "năm nay"], ["明年", "sang năm"]] },
    ] },
    { zh: "时间", py: "shí jiān", title: "Giờ và các buổi trong ngày", img: "art/scene-4", slides: [
      { k: "rule", h: "Đọc giờ", lead: "Giờ là 点, phút là 分. Khi nói, chữ 分 thường được bỏ đi.", rows: [["8:00", "八点", "Số + 点."], ["8:05", "八点零五分", "Dưới 10 phút thì thêm 零."], ["8:15", "八点一刻", "一刻 là 15 phút. Cũng nói 八点十五分."], ["8:30", "八点半", "半 là một nửa, tức là 30 phút."], ["2:00", "两点", "Dùng 两, không dùng 二."]] },
      { k: "wall", h: "Các buổi trong ngày", it: [["早上", "sáng sớm", "", "Lúc ngủ dậy, ăn sáng"], ["上午", "buổi sáng", "", "Đến trước 12 giờ trưa"], ["中午", "buổi trưa", "", "Khoảng 12 giờ"], ["下午", "buổi chiều", "", "Từ sau trưa đến chiều tối"], ["晚上", "buổi tối", "", "Từ khi trời tối"]] },
      { k: "idea", h: "Nói giờ cũng từ lớn tới bé", img: "hsk1.6/w-mingtian", pts: [["Ngày trước, rồi buổi, rồi giờ: 明天下午两点.", "明天下午两点"], "Tiếng Việt nói ngược lại: 2 giờ chiều mai.", ["Thêm thứ cũng vậy: 星期五晚上八点.", "星期五晚上八点"]] },
      { k: "talk", h: "Bây giờ là mấy giờ?", img: "art/jidian", it: [["b", "老师，现在几点？", "Cô ơi, bây giờ là mấy giờ ạ?"], ["a", "现在七点五十分。", "Bây giờ là 7 giờ 50 phút."], ["b", "我们几点上课？", "Mấy giờ lớp mình vào học ạ?"], ["a", "八点上课。请坐！", "8 giờ vào học. Em ngồi đi!"]] },
    ] },
  ],
  quiz: [
    { k: "ask", q: "Nghe rồi chọn số đúng.", hear: "四十", a: "40", o: ["14", "44", "10"], why: "四十 là 40, còn 十四 là 14." },
    { k: "ask", q: "“Hai người” nói thế nào?", a: "两个人", o: ["二个人", "两人个"], why: "Trước 个 thì dùng 两, không dùng 二." },
    { k: "ask", t: "py", q: "Số 1 trong số điện thoại đọc là gì?", a: "yāo", o: ["yī", "qī"], why: "Đọc yāo để không nghe nhầm yī với qī." },
    { k: "ask", q: "“Thứ Hai” là từ nào?", a: "星期一", o: ["星期二", "星期天"], why: "Thứ Hai là ngày đầu tuần nên dùng 一. 星期二 là thứ Ba." },
    { k: "ask", q: "“Ngày 15 tháng 8” nói thế nào?", a: "八月十五号", o: ["十五号八月", "十五月八号"], why: "Tháng nói trước, ngày nói sau." },
    { k: "ask", q: "“2 giờ rưỡi chiều” nói thế nào?", a: "下午两点半", o: ["两点半下午", "下午二点半"], why: "Buổi đứng trước giờ, và 2 giờ là 两点." },
  ],
};
