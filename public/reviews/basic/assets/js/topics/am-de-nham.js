/* Basic 5: sounds that learners mix up. Every pair of words differs only in the sound being practised. Content only; the slide kinds are in ../_kit/basic-kit.js */
window.BASIC_TOPIC = {
  id: "am-de-nham", py: "yì hùn yīn", hero: "art/hero",
  end: "Tai nghe ra thì miệng mới đọc đúng. Mỗi ngày chọn một cặp âm và luyện năm phút nhé!",
  lexicon: { "易混音": "yì hùn yīn", "送气": "sòng qì", "舌尖舌面": "shé jiān shé miàn", "平翘舌": "píng qiào shé", "韵母": "yùn mǔ", "再见": "zài jiàn",
    "爸": "bà", "怕": "pà", "白": "bái", "排": "pái", "饱": "bǎo", "跑": "pǎo", "肚": "dù", "兔": "tù", "读": "dú", "图": "tú", "低": "dī", "踢": "tī", "狗": "gǒu", "口": "kǒu", "古": "gǔ", "苦": "kǔ", "关": "guān", "宽": "kuān",
    "鸡": "jī", "七": "qī", "句": "jù", "去": "qù", "见": "jiàn", "欠": "qiàn", "西": "xī", "钱": "qián", "咸": "xián", "请": "qǐng", "醒": "xǐng", "字": "zì", "次": "cì", "早": "zǎo", "草": "cǎo", "坐": "zuò", "错": "cuò", "四": "sì", "细": "xì", "丝": "sī", "三": "sān", "先": "xiān",
    "找": "zhǎo", "纸": "zhǐ", "紫": "zǐ", "站": "zhàn", "赞": "zàn", "出": "chū", "粗": "cū", "炒": "chǎo", "翅": "chì", "刺": "cì", "山": "shān", "是": "shì", "睡": "shuì", "岁": "suì", "肉": "ròu", "漏": "lòu", "入": "rù", "路": "lù", "让": "ràng", "浪": "làng",
    "饭": "fàn", "放": "fàng", "伤": "shāng", "蓝": "lán", "狼": "láng", "针": "zhēn", "蒸": "zhēng", "深": "shēn", "声": "shēng", "晨": "chén", "城": "chéng", "心": "xīn", "星": "xīng", "宾": "bīn", "冰": "bīng", "林": "lín", "铃": "líng", "绿": "lǜ", "努": "nǔ", "女": "nǚ", "炉": "lú", "驴": "lǘ" },
  parts: [
    { zh: "送气", py: "sòng qì", title: "Bật hơi hay không?", img: "art/scene-1", slides: [
      { k: "idea", h: "Thử với một tờ giấy", img: "art/to-giay", pts: ["Cầm một mảnh giấy mỏng trước miệng, cách khoảng một gang tay.", ["Đọc 爸: giấy gần như đứng yên.", "爸"], ["Đọc 怕: hơi bật ra, giấy bay lên.", "怕"], "Các cặp b/p, d/t, g/k chỉ khác nhau ở luồng hơi này."] },
      { k: "vs", h: "b và p", ab: [["b", "Gần giống p trong “pin”, không bật hơi"], ["p", "Môi như b, rồi bật hơi thật mạnh"]], pairs: [["爸", "bố", "怕", "sợ"], ["白", "trắng", "排", "xếp thành hàng"], ["饱", "no bụng", "跑", "chạy"]], tip: "Đừng đọc b nặng và trầm như b tiếng Việt." },
      { k: "vs", h: "d và t", ab: [["d", "Gần giống t trong “ta”, không bật hơi"], ["t", "Gần giống th trong “tha”, bật hơi mạnh"]], pairs: [["肚", "bụng", "兔", "con thỏ"], ["读", "đọc", "图", "bức tranh, hình"], ["低", "thấp", "踢", "đá bằng chân"]], tip: "Thấy chữ d, hãy nghĩ tới t của tiếng Việt." },
      { k: "vs", h: "g và k", ab: [["g", "Gần giống c trong “ca”, không bật hơi"], ["k", "Chặn hơi như c, rồi bật ra thật mạnh"]], pairs: [["狗", "con chó", "口", "miệng"], ["古", "cổ xưa", "苦", "đắng"], ["关", "đóng", "宽", "rộng"]], tip: "k không phải là kh tiếng Việt: phải chặn hơi trước rồi mới bật ra." },
    ] },
    { zh: "舌尖舌面", py: "shé jiān shé miàn", title: "Đầu lưỡi hay mặt lưỡi?", img: "art/scene-2", slides: [
      { k: "vs", h: "j và q", ab: [["j", "Mặt lưỡi áp vòm miệng, gần giống ch trong “chi”"], ["q", "Vị trí như j, nhưng bật hơi mạnh"]], pairs: [["鸡", "con gà", "七", "số bảy"], ["句", "câu", "去", "đi"], ["见", "gặp, thấy", "欠", "nợ, thiếu"]], tip: "Kéo hai khóe miệng ra như đang cười. Đầu lưỡi để thấp, sau răng dưới." },
      { k: "vs", h: "q và x", ab: [["q", "Chặn hơi lại rồi bật ra"], ["x", "Hơi xì ra liên tục, không bị chặn"]], pairs: [["七", "số bảy", "西", "phía tây"], ["钱", "tiền", "咸", "mặn"], ["请", "mời, xin", "醒", "tỉnh dậy"]], tip: "Thử kéo dài: x kéo dài được, q thì không." },
      { k: "vs", h: "z và c", ab: [["z", "Đầu lưỡi sau răng, “t” nối nhanh sang “x”"], ["c", "Vị trí như z, nhưng bật hơi mạnh"]], pairs: [["字", "chữ", "次", "lần"], ["早", "sớm", "草", "cỏ"], ["坐", "ngồi", "错", "sai"]], tip: "Chữ c không bao giờ đọc như c trong “ca”." },
      { k: "vs", h: "s và x", ab: [["s", "Đầu lưỡi gần răng, gần giống x trong “xa”"], ["x", "Mặt lưỡi nâng lên, miệng như đang cười"]], pairs: [["四", "số bốn", "细", "mảnh, nhỏ"], ["丝", "sợi tơ", "西", "phía tây"], ["三", "số ba", "先", "trước"]], tip: "Trong si, chữ i đọc gần giống “ư”. Trong xi, chữ i đọc đúng là “i”." },
    ] },
    { zh: "平翘舌", py: "píng qiào shé", title: "Lưỡi thẳng hay lưỡi cong?", img: "art/scene-3", slides: [
      { k: "idea", h: "Có h là cong lưỡi", img: "art/cong-luoi", pts: [["z, c, s, như chữ 三: lưỡi thẳng, đầu lưỡi ở sau răng.", "三"], ["zh, ch, sh, như chữ 山: cong đầu lưỡi lên phía vòm miệng.", "山"], "Mẹo nhớ: thấy thêm chữ h thì cong lưỡi lên.", "Người miền Nam và miền Trung phân biệt tr với ch, s với x sẽ thấy rất quen."] },
      { k: "vs", h: "zh và z", ab: [["zh", "Cong lưỡi, gần giống tr miền Nam"], ["z", "Lưỡi thẳng, đầu lưỡi sau răng"]], pairs: [["找", "tìm", "早", "sớm"], ["纸", "giấy", "紫", "màu tím"], ["站", "đứng", "赞", "khen"]], tip: "Hai âm này đều không bật hơi." },
      { k: "vs", h: "ch và c", ab: [["ch", "Cong lưỡi như zh, bật hơi mạnh"], ["c", "Lưỡi thẳng như z, bật hơi mạnh"]], pairs: [["出", "ra ngoài", "粗", "to, thô"], ["炒", "xào", "草", "cỏ"], ["翅", "cánh", "刺", "cái gai"]], tip: "ch ở đây không phải là ch trong “cha”: phải cong lưỡi và bật hơi." },
      { k: "vs", h: "sh và s", ab: [["sh", "Cong lưỡi, gần giống s trong “sông” của miền Nam"], ["s", "Lưỡi thẳng, gần giống x trong “xa”"]], pairs: [["山", "núi", "三", "số ba"], ["是", "là", "四", "số bốn"], ["睡", "ngủ", "岁", "tuổi"]], tip: "Luyện nhanh: 四是四，nghĩa là “bốn là bốn”." },
      { k: "vs", h: "r và l", ab: [["r", "Cong lưỡi như sh, cổ họng rung"], ["l", "Đầu lưỡi chạm lợi trên, gần giống l tiếng Việt"]], pairs: [["肉", "thịt", "漏", "rò, dột"], ["入", "vào", "路", "con đường"], ["让", "nhường", "浪", "sóng"]], tip: "Đặt tay lên cổ: đọc r thấy rung, đọc sh thì không. Đầu lưỡi không rung." },
    ] },
    { zh: "韵母", py: "yùn mǔ", title: "Vần dễ nhầm", img: "art/scene-4", slides: [
      { k: "vs", h: "an và ang", ab: [["an", "Kết thúc: đầu lưỡi chạm lợi trên"], ["ang", "Kết thúc: miệng mở, hơi dồn lên mũi"]], pairs: [["饭", "cơm", "放", "đặt, để"], ["山", "núi", "伤", "vết thương"], ["蓝", "xanh dương", "狼", "con sói"]], tip: "Gần giống “an” và “ang” tiếng Việt. Nhớ đọc rõ âm cuối." },
      { k: "vs", h: "en và eng", ab: [["en", "Gần giống “ân”, lưỡi chạm lợi trên"], ["eng", "Gần giống “âng”, miệng vẫn mở"]], pairs: [["针", "cây kim", "蒸", "hấp"], ["深", "sâu", "声", "tiếng, âm thanh"], ["晨", "sáng sớm", "城", "thành phố"]], tip: "Đừng đọc e như “e” trong “em”." },
      { k: "vs", h: "in và ing", ab: [["in", "Gần giống “in” trong “tin”"], ["ing", "Đọc i rồi nối sang ng, không đọc thành “inh”"]], pairs: [["心", "trái tim", "星", "ngôi sao"], ["宾", "khách", "冰", "băng, đá"], ["林", "rừng", "铃", "cái chuông"]], tip: "Đọc in: lưỡi đưa ra trước. Đọc ing: lưỡi lùi về sau." },
      { k: "vs", h: "u và ü", ab: [["u", "Tròn môi, gần giống “u” tiếng Việt"], ["ü", "Đọc “i”, giữ yên lưỡi rồi tròn môi lại"]], pairs: [["路", "con đường", "绿", "màu xanh lá"], ["努", "cố gắng", "女", "nữ"], ["炉", "bếp lò", "驴", "con lừa"]], tip: "ü gần giống “uy” đọc gọn thành một âm." },
    ] },
  ],
  quiz: [
    { k: "ask", t: "py", q: "Nghe rồi chọn âm đúng", hear: "兔", a: "tù", o: ["dù", "kù"], why: "兔 là con thỏ. Âm t bật hơi, 肚 là bụng thì không." },
    { k: "ask", t: "py", q: "Nghe rồi chọn âm đúng", hear: "请", a: "qǐng", o: ["jǐng", "xǐng"], why: "请 là mời. Âm q chặn hơi rồi bật ra." },
    { k: "ask", t: "py", q: "Nghe rồi chọn âm đúng", hear: "草", a: "cǎo", o: ["zǎo", "chǎo"], why: "草 là cỏ. Lưỡi thẳng và bật hơi." },
    { k: "ask", t: "py", q: "Nghe rồi chọn âm đúng", hear: "城", a: "chéng", o: ["chén", "céng"], why: "城 là thành phố. Cong lưỡi ở đầu, âm cuối là ng." },
    { k: "ask", t: "py", q: "Nghe rồi chọn âm đúng", hear: "绿", a: "lǜ", o: ["lù", "rù"], why: "绿 là màu xanh lá. Vần ü, môi tròn mà lưỡi như đọc “i”." },
    { k: "ask", t: "py", q: "“Số bốn” đọc là gì?", a: "sì", o: ["shì", "xì"], why: "四 là số bốn, 是 là “là”, 细 là mảnh, nhỏ." },
  ],
};
