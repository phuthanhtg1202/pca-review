/* HSK 3 Lesson 3, 这个小区挺好的. All content of the review page and the presentation. Source: 新HSK教程 3, pages 19–28. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  window.PCA_UNIT = {
    meta: {
      id: "hsk3-lesson3-moving", course: "HSK 3", lesson: "Bài 3",
      title: "这个小区挺好的", titlePy: "zhè gè xiǎo qū tǐng hǎo de", titleVi: "Khu nhà này khá ổn",
      hero: "搬家了！", line: "Bao giờ mới chuyển nhà? Chọn một ngày trên đường. Sớm hơn dự định thì nói 就, muộn hơn thì nói 才.",
      about: "挺好的, 忙坏了, 就 và 才. Trang là thùng giấy chuyển nhà: chọn ngày cho xe tải, sớm thì 就, muộn thì 才. Có âm thanh, viết chữ, trò chơi và bản trình chiếu.",
      theme: "#e3b877", navLabel: "Các phần của bài", startLabel: "Bắt đầu buổi học",
    },
    design: { concept: "moving day in cardboard: boxes, packing tape and a small truck", navigation: "a strip of green packing tape", signature: "send the truck to a day; earlier than planned says 就, later than planned says 才", fonts: ["Saira Stencil One","LXGW WenKai GB","Andika"], palette: ["#0b6b4f","#2b1a0c","#e3b877","#e0452c","#fbf4e8"] },
    hero: { image: img("hero"), focus: "50% 45%" },

    lexicon: {
      /* earlier lessons */ "初": "chū", "区": "qū", "卡": "kǎ", "箱": "xiāng", "课文": "kè wén", "你们": "nǐ men", "大家": "dà jiā", "同学": "tóng xué", "再见": "zài jiàn", "小语": "Xiǎo yǔ", "王一飞": "Wáng Yī fēi", "王": "Wáng", "好": "hǎo", "们": "men", "你": "nǐ", "不": "bù", "我": "wǒ", "放": "fàng", "吃": "chī", "大": "dà", "家": "jiā", "学": "xué", "生": "shēng", "小": "xiǎo", "请问": "qǐng wèn", "什么": "shén me", "不是": "bú shì", "陈天中": "Chén Tiān zhōng", "天": "tiān", "白家月": "Bái Jiā yuè", "李文": "Lǐ Wén", "安妮": "Ān nī", "文": "Wén", "是": "shì", "很": "hěn", "也": "yě", "一": "yī", "几": "jǐ", "请": "qǐng", "王一雪": "Wáng Yī xuě", "的": "de", "这": "zhè", "哪": "nǎ", "她": "tā", "吗": "ma", "太": "tài", "想": "xiǎng", "十": "shí", "一个": "yí gè", "两个": "liǎng gè", "复习": "fù xí", "刘明": "Liú Míng", "杨同乐": "Yáng Tóng lè", "有": "yǒu", "个": "gè", "没": "méi", "多": "duō", "两": "liǎng", "本": "běn", "书": "shū", "五": "wǔ", "今天": "jīn tiān", "喜欢": "xǐ huan", "不喜欢": "bù xǐ huan", "今": "jīn", "菜": "cài", "新": "xīn", "真": "zhēn", "去": "qù", "些": "xiē", "哪儿": "nǎ r", "东西": "dōng xi", "非常": "fēi cháng", "怎么": "zěn me", "好的": "hǎo de", "刘小雪": "Liú Xiǎo xuě", "刘小明": "Liú Xiǎo míng", "买": "mǎi", "机": "jī", "明": "míng", "看": "kàn", "点": "diǎn", "课": "kè", "吧": "ba", "在": "zài", "房间": "fáng jiān", "学校": "xué xiào", "能": "néng", "胡医生": "Hú yī shēng", "作": "zuò", "一家": "yì jiā", "那": "nà", "售货员": "shòu huò yuán", "钱": "qián", "这些": "zhè xiē", "水果": "shuǐ guǒ", "少": "shǎo", "便宜": "pián yi", "衣服": "yī fu", "件": "jiàn", "一件": "yí jiàn", "怎么样": "zěn me yàng", "分": "fēn", "这家": "zhè jiā", "好吃": "hǎo chī", "这本": "zhè běn", "这个": "zhè ge", "一些": "yì xiē", "水": "shuǐ", "衣": "yī", "果": "guǒ", "中": "zhōng", "朋友": "péng you", "我们": "wǒ men", "他": "tā", "忙": "máng", "和": "hé", "没有": "méi yǒu", "星期": "xīng qī", "做": "zuò", "饭": "fàn", "他们": "tā men", "坐": "zuò", "里": "li", "上": "shàng", "到": "dào", "友": "yǒu", "朋": "péng", "时候": "shí hou", "什么时候": "shén me shí hou", "找": "zhǎo", "车": "chē", "医": "yī", "问": "wèn", "说": "shuō", "要": "yào", "学生们": "xué shēng men", "觉": "jiào", "床": "chuáng", "开": "kāi", "医院": "yī yuàn", "下": "xià", "院": "yuàn", "这里": "zhè lǐ", "了": "le", "觉得": "jué de", "冷": "lěng", "雪": "xuě", "来": "lái", "公司": "gōng sī", "回": "huí", "热": "rè", "可以": "kě yǐ", "可": "kě", "以": "yǐ", "打": "dǎ", "月": "yuè", "一下": "yí xià", "服务员": "fú wù yuán", "给": "gěi", "中国": "Zhōng guó", "国": "guó", "很忙": "hěn máng", "明天": "míng tiān", "年": "nián", "火车": "huǒ chē", "都": "dōu", "听": "tīng", "火": "huǒ", "早": "zǎo", "明年": "míng nián", "她们": "tā men", "晚": "wǎn", "太晚了": "tài wǎn le", "儿子": "ér zi", "下午": "xià wǔ", "很多": "hěn duō", "同学们": "tóng xué men", "北京": "Běi jīng", "小时": "xiǎo shí", "时间": "shí jiān", "住": "zhù", "早上": "zǎo shang", "北": "běi", "京": "jīng", "时": "shí", "点儿": "diǎn r", "完": "wán", "护照": "hù zhào", "分钟": "fēn zhōng", "事": "shì", "钟": "zhōng", "房间里": "fáng jiān li", "游": "yóu", "间": "jiān", "帮": "bāng", "就": "jiù", "是的": "shì de", "教": "jiào", "但": "dàn", "啊": "a", "走": "zǒu", "起": "qǐ", "样": "yàng", "回来": "huí lái", "洗": "xǐ", "面": "miàn", "快": "kuài", "准备": "zhǔn bèi", "刘爷爷": "Liú yé ye", "地": "de", "得": "de", "但是": "dàn shì", "路": "lù", "错": "cuò", "准备好": "zhǔn bèi hǎo", "开始": "kāi shǐ", "这么": "zhè me", "色": "sè", "服": "fú", "离": "lí", "近": "jìn", "着": "zhe", "慢": "màn", "最": "zuì", "几天": "jǐ tiān", "很快": "hěn kuài", "儿": "ér", "情": "qíng", "每": "měi", "每天": "měi tiān", "虽然": "suī rán", "事情": "shì qing", "地铁": "dì tiě", "楼": "lóu", "楼下": "lóu xià", "站": "zhàn", "网": "wǎng", "累": "lèi", "花": "huā", "可能": "kě néng", "十点": "shí diǎn", "房": "fáng", "远": "yuǎn", "上来": "shàng lái", "位": "wèi", "不远": "bù yuǎn", "忘": "wàng", "一张": "yì zhāng", "张": "zhāng", "每个星期": "měi gè xīng qī", "的时候": "de shí hou", "这个月": "zhè ge yuè", "颜": "yán", "好吃的": "hǎo chī de", "花了": "huā le", "饭馆": "fàn guǎn", "周": "zhōu", "照": "zhào", "子": "zi", "一雪": "Yī xuě", "箱子": "xiāng zi", "应该": "yīng gāi", "带": "dài", "行": "xíng", "饿": "è", "渴": "kě", "服务": "fú wù", "用": "yòng", "不用": "bú yòng",
      "打算": "dǎ suàn", "小雪": "Xiǎo xuě", "有点儿": "yǒu diǎn r", "近点儿": "jìn diǎn r", "上网": "shàng wǎng", "看看": "kàn kan", "地铁站": "dì tiě zhàn", "还不远": "hái bù yuǎn", "里面": "lǐ mian", "一层": "yì céng", "两层": "liǎng céng", "几层": "jǐ céng", "还开着": "hái kāi zhe", "开着": "kāi zhe", "这几天": "zhè jǐ tiān", "忙坏了": "máng huài le", "累坏了": "lèi huài le", "渴坏了": "kě huài le", "饿坏了": "è huài le", "冷坏了": "lěng huài le", "热坏了": "rè huài le", "坏了": "huài le", "坏": "huài", "忘关": "wàng guān", "吃的": "chī de", "不可能": "bù kě néng", "新买的": "xīn mǎi de", "不能": "bù néng", "还不能": "hái bù néng", "打扫好": "dǎ sǎo hǎo", "星期天": "xīng qī tiān", "真的": "zhēn de", "不少": "bù shǎo", "慢慢": "màn màn", "还能便宜": "hái néng pián yi", "走路": "zǒu lù", "几分钟": "jǐ fēn zhōng", "今天下午": "jīn tiān xià wǔ", "自己": "zì jǐ", "这个星期": "zhè gè xīng qī", "下个星期": "xià gè xīng qī", "下个月": "xià gè yuè", "这周": "zhè zhōu", "下周": "xià zhōu", "纸箱": "zhǐ xiāng", "几位": "jǐ wèi", "帮忙": "bāng máng", "最多": "zuì duō", "最少": "zuì shǎo", "一天": "yì tiān", "搬完": "bān wán", "做完": "zuò wán", "这么多": "zhè me duō", "搬家公司": "bān jiā gōng sī", "不错": "bú cuò", "还没有": "hái méi yǒu", "还没": "hái méi", "还有": "hái yǒu", "一直": "yì zhí", "颜色": "yán sè", "起床": "qǐ chuáng", "舒服": "shū fu", "好用": "hǎo yòng", "哪里": "nǎ lǐ", "初中": "chū zhōng", "咱们": "zán men", "换": "huàn", "房子": "fáng zi", "小区": "xiǎo qū", "环境": "huán jìng", "挺": "tǐng", "空调": "kōng tiáo", "洗衣机": "xǐ yī jī", "层": "céng", "花园": "huā yuán", "灯": "dēng", "关": "guān", "冰箱": "bīng xiāng", "卫生间": "wèi shēng jiān", "打扫": "dǎ sǎo", "搬家": "bān jiā", "办": "bàn", "信用卡": "xìn yòng kǎ", "还": "huán", "听说": "tīng shuō", "银行": "yín háng", "才": "cái", "纸": "zhǐ", "搬": "bān", "需要": "xū yào",
    },

    cast: {
      yixue: { zh: "王一雪", vi: "Vương Nhất Tuyết", image: "../_cast/assets/img/face-yixue.webp", voice: "zh-CN-XiaoyiNeural" },
      liuming: { zh: "刘明", vi: "Lưu Minh", image: "../_cast/assets/img/face-liuming.webp", voice: "zh-CN-YunyangNeural" },
    },

    lessons: [
      {
        id: "1", time: "课文 1", zh: "环境挺好的", tone: "huán jìng tǐng hǎo de", title: "Tìm nhà mới", say: "这个小区环境挺好的。", map: "环境挺好的", app: "Tìm nhà",
        place: "Ở nhà, Lưu Minh và Vương Nhất Tuyết nói chuyện.", image: img("scene-1"), book: "Sách trang 20 và 21",
        dialogue: [
          ["yixue", "小雪的初中离家有点儿远，咱们换一个近点儿的房子吧。", "Trường cấp hai của Tiểu Tuyết hơi xa nhà, mình đổi sang căn nhà gần hơn đi."],
          ["liuming", "好啊，我上网看看。你觉得这个小区怎么样？", "Được đấy, để anh lên mạng xem. Em thấy khu này thế nào?"],
          ["yixue", "环境挺好的，离地铁站还不远。", "Môi trường khá tốt, lại không xa ga tàu điện."],
          ["liuming", "房子里面也不错，空调和洗衣机都是新的。", "Trong nhà cũng ổn, điều hòa với máy giặt đều mới."],
          ["yixue", "是不错，但是我不喜欢住一层。", "Ổn thật, nhưng em không thích ở tầng một."],
          ["liuming", "这个一层带一个小花园，我觉得咱们可以去看看。", "Tầng một này có kèm khu vườn nhỏ, anh thấy mình có thể đến xem."],
        ],
        words: [
          { zh: "初中", py: "chūzhōng", pos: "danh từ", vi: "cấp hai", en: "middle school", hv: "sơ trung", image: img("w-chuzhong"), ex: [["我儿子上初中了。", "Con trai tôi lên cấp hai rồi."]] },
          { zh: "咱们", py: "zánmen", pos: "đại từ", vi: "chúng ta (cả người nghe)", en: "we; us", image: img("w-zanmen"), ex: [["咱们走吧。", "Chúng mình đi thôi."]] },
          { zh: "换", py: "huàn", pos: "động từ", vi: "đổi, thay", en: "change", hv: "hoán", image: img("w-huan"), ex: [["我想换一件衣服。", "Tôi muốn thay một bộ quần áo."]] },
          { zh: "房子", py: "fángzi", pos: "danh từ", vi: "ngôi nhà, căn hộ", en: "house", hv: "phòng tử", image: img("w-fangzi"), ex: [["这个房子真大。", "Ngôi nhà này to thật."]] },
          { zh: "小区", py: "xiǎoqū", pos: "danh từ", vi: "khu dân cư, khu chung cư", en: "residential complex", hv: "tiểu khu", image: img("w-xiaoqu"), ex: [["这个小区很新。", "Khu nhà này rất mới."]] },
          { zh: "环境", py: "huánjìng", pos: "danh từ", vi: "môi trường, khung cảnh", en: "surroundings", hv: "hoàn cảnh", image: img("w-huanjing"), ex: [["我喜欢这里的环境。", "Tôi thích khung cảnh ở đây."]] },
          { zh: "挺", py: "tǐng", pos: "phó từ", vi: "khá, rất (khẩu ngữ)", en: "quite", image: img("w-ting"), ex: [["今天挺冷的。", "Hôm nay khá lạnh đấy."]] },
          { zh: "空调", py: "kōngtiáo", pos: "danh từ", vi: "điều hòa", en: "air conditioner", hv: "không điều", image: img("w-kongtiao"), ex: [["房间里有空调。", "Trong phòng có điều hòa."]] },
          { zh: "洗衣机", py: "xǐyījī", pos: "danh từ", vi: "máy giặt", en: "washing machine", hv: "tẩy y cơ", image: img("w-xiyiji"), ex: [["洗衣机在卫生间。", "Máy giặt ở trong nhà vệ sinh."]] },
          { zh: "层", py: "céng", pos: "lượng từ", vi: "tầng", en: "floor", hv: "tầng", image: img("w-ceng"), ex: [["你家住几层？", "Nhà bạn ở tầng mấy?"]] },
          { zh: "花园", py: "huāyuán", pos: "danh từ", vi: "vườn hoa", en: "garden", hv: "hoa viên", image: img("w-huayuan"), ex: [["我家有一个小花园。", "Nhà tôi có một khu vườn nhỏ."]] },
        ],
        grammar: [
          { title: "挺……的: khá … đấy", formula: ["挺", "tính từ / 喜欢", "的"], image: img("w-ting"),
            vi: "挺 dùng khi nói chuyện, nghĩa gần như 很. Cuối câu thường có 的.",
            arrows: [
              { from: "这个小区环境很好。", to: "这个小区环境挺好的。", why: "Cách nói thân mật hơn." },
              { from: "我很喜欢这个颜色。", to: "我挺喜欢这个颜色的。", why: "Đi được với 喜欢." },
              { from: "今天很挺冷的。", to: "今天挺冷的。", why: "Có 挺 thì bỏ 很.", fix: true },
            ],
            ex: [["这家饭馆的菜挺好吃的。", "Món ăn ở quán này khá ngon đấy."]],
            build: [["这个小区", "khu nhà này"], ["环境", "khung cảnh"], ["挺好", "khá đẹp"], ["的。", "đấy"]], buildVi: "Khu nhà này khung cảnh khá đẹp đấy.",
          },
        ],
        chain: { frame: "这个房子挺___的。", vi: "Nhận xét căn nhà.", title: "Căn nhà thế nào?", items: [["大", "Căn nhà này khá rộng đấy."], ["便宜", "Căn nhà này khá rẻ đấy."], ["舒服", "Căn nhà này khá thoải mái đấy."], ["远", "Căn nhà này khá xa đấy."]] },
        strokes: ["初", "区"],
      },
      {
        id: "2", time: "课文 2", zh: "我忙坏了", tone: "wǒ máng huài le", title: "Nhà mới chưa xong", say: "我这几天忙坏了。", map: "我忙坏了", app: "Dọn nhà mới",
        place: "Ở nhà mới, Vương Nhất Tuyết đang dọn phòng thì Lưu Minh bước vào.", image: img("scene-2"), book: "Sách trang 21 đến 23",
        dialogue: [
          ["yixue", "我今天早上来的时候，灯还开着。", "Sáng nay lúc em đến, đèn vẫn đang bật."],
          ["liuming", "我这几天忙坏了，可能走的时候忘关了。", "Mấy hôm nay anh bận muốn chết, chắc lúc về quên tắt."],
          ["yixue", "冰箱不能用，这些吃的东西放在哪儿？", "Tủ lạnh không dùng được, mấy đồ ăn này để ở đâu?"],
          ["liuming", "不可能吧？冰箱是新买的，我来看看。", "Không thể nào? Tủ lạnh mới mua mà, để anh xem."],
          ["yixue", "洗衣机也坏了吗？", "Máy giặt cũng hỏng rồi à?"],
          ["liuming", "没坏，但是卫生间没打扫好，还不能洗衣服。", "Không hỏng, nhưng nhà vệ sinh chưa dọn xong, chưa giặt đồ được."],
          ["yixue", "星期天我们真的能搬家吗？", "Chủ nhật mình chuyển nhà được thật không?"],
        ],
        words: [
          { zh: "灯", py: "dēng", pos: "danh từ", vi: "đèn", en: "light", hv: "đăng", image: img("w-deng"), ex: [["房间里的灯开着。", "Đèn trong phòng đang bật."]] },
          { zh: "关", py: "guān", pos: "động từ", vi: "tắt, đóng", en: "turn off; close", hv: "quan", image: img("w-guan"), ex: [["请关一下灯。", "Bạn tắt đèn giúp."]] },
          { zh: "冰箱", py: "bīngxiāng", pos: "danh từ", vi: "tủ lạnh", en: "fridge", hv: "băng tương", image: img("w-bingxiang"), ex: [["冰箱里有水果。", "Trong tủ lạnh có trái cây."]] },
          { zh: "卫生间", py: "wèishēngjiān", pos: "danh từ", vi: "nhà vệ sinh", en: "bathroom", hv: "vệ sinh gian", image: img("w-weishengjian"), ex: [["请问，卫生间在哪儿？", "Xin hỏi nhà vệ sinh ở đâu?"]] },
          { zh: "打扫", py: "dǎsǎo", pos: "động từ", vi: "quét dọn", en: "clean", hv: "đả tảo", image: img("w-dasao"), ex: [["我每个星期打扫房间。", "Tuần nào tôi cũng dọn phòng."]] },
          { zh: "搬家", py: "bānjiā", pos: "động từ", vi: "chuyển nhà", en: "move house", hv: "ban gia", image: img("w-banjia"), ex: [["我们下个月搬家。", "Tháng sau chúng tôi chuyển nhà."]] },
        ],
        grammar: [
          { title: "……坏了: … muốn chết", formula: ["ai", "tính từ", "坏了"], image: img("w-guan"),
            vi: "坏了 đứng sau tính từ để nói quá lên, thường là chuyện không vui.",
            arrows: [
              { from: "我这几天非常忙。", to: "我这几天忙坏了。", why: "Bận không thở nổi." },
              { from: "我很渴，哪里能买水？", to: "我渴坏了，哪里能买水？", why: "Khát lắm rồi." },
              { from: "大家都很累坏了。", to: "大家都累坏了。", why: "Có 坏了 thì bỏ 很.", fix: true },
            ],
            ex: [["没有空调，我们都热坏了。", "Không có điều hòa, chúng tôi nóng muốn chết."]],
            build: [["这几天", "mấy hôm nay"], ["大家", "mọi người"], ["都", "đều"], ["累坏了。", "mệt lử"]], buildVi: "Mấy hôm nay mọi người đều mệt lử.",
          },
        ],
        strokes: ["灯", "关"],
      },
      {
        id: "3", time: "课文 3", zh: "走路几分钟就能到", tone: "zǒu lù jǐ fēn zhōng jiù néng dào", title: "Đi làm thẻ", say: "中国银行很近，走路几分钟就能到。", map: "走路几分钟就能到", app: "Ngân hàng",
        place: "Ở nhà, Lưu Minh và Vương Nhất Tuyết nói chuyện trong phòng khách.", image: img("scene-3"), book: "Sách trang 23 và 24",
        dialogue: [
          ["yixue", "这个月花了不少钱。", "Tháng này tiêu nhiều tiền quá."],
          ["liuming", "是的，我们买了很多搬家时要用的东西。", "Ừ, mình mua nhiều đồ dùng cho việc chuyển nhà mà."],
          ["yixue", "咱们办张信用卡吧，花的钱可以慢慢还。", "Mình làm thẻ tín dụng đi, tiền tiêu rồi trả dần cũng được."],
          ["yixue", "听说中国银行的服务不错，办了信用卡买东西还能便宜。", "Nghe nói Ngân hàng Trung Quốc phục vụ tốt, làm thẻ rồi mua đồ còn được rẻ hơn."],
          ["liuming", "好啊！中国银行很近，走路几分钟就能到。咱们什么时候去？", "Được đấy! Ngân hàng Trung Quốc gần lắm, đi bộ vài phút là đến. Bao giờ mình đi?"],
          ["yixue", "今天下午？", "Chiều nay nhé?"],
          ["liuming", "我下午要去医院，很晚才能回来。", "Chiều nay anh phải đến bệnh viện, muộn lắm mới về được."],
          ["yixue", "那我下午自己去吧。", "Vậy chiều em tự đi."],
        ],
        words: [
          { zh: "办", py: "bàn", pos: "động từ", vi: "làm (thủ tục), giải quyết", en: "do; handle", hv: "biện", image: img("w-ban"), ex: [["我去办护照。", "Tôi đi làm hộ chiếu."]] },
          { zh: "信用卡", py: "xìnyòngkǎ", pos: "danh từ", vi: "thẻ tín dụng", en: "credit card", hv: "tín dụng tạp", image: img("w-xinyongka"), ex: [["可以用信用卡吗？", "Dùng thẻ tín dụng được không?"]] },
          { zh: "还", py: "huán", pos: "động từ", vi: "trả lại", en: "return", hv: "hoàn", image: img("w-huan2"), ex: [["明天我还你钱。", "Mai tôi trả tiền bạn."]] },
          { zh: "听说", py: "tīngshuō", pos: "động từ", vi: "nghe nói", en: "hear about", hv: "thính thuyết", image: img("w-tingshuo"), ex: [["听说你搬家了。", "Nghe nói bạn chuyển nhà rồi."]] },
          { zh: "银行", py: "yínháng", pos: "danh từ", vi: "ngân hàng", en: "bank", hv: "ngân hàng", image: img("w-yinhang"), ex: [["我去银行办卡。", "Tôi đến ngân hàng làm thẻ."]] },
          { zh: "才", py: "cái", pos: "phó từ", vi: "mới (muộn, chậm)", en: "not until", hv: "tài", image: img("w-cai"), ex: [["他十点才起床。", "Mười giờ anh ấy mới dậy."]] },
        ],
        grammar: [
          { title: "就 hay 才: sớm hay muộn", formula: ["thời gian", "就 / 才", "làm gì"], image: img("w-cai"),
            vi: "就: thấy sớm, nhanh, dễ. 才: thấy muộn, chậm, khó. Cùng một giờ, chọn từ nào là do người nói cảm thấy.",
            arrows: [
              { from: "我早上五点起床了。", to: "我早上五点就起床了。", why: "Mới năm giờ mà đã dậy." },
              { from: "他很晚回来。", to: "他很晚才回来。", why: "Muộn lắm mới về." },
              { from: "他十点才起床了。", to: "他十点才起床。", why: "Câu có 才 không thêm 了.", fix: true },
            ],
            ex: [["坐火车去北京，五个小时才能到。", "Đi tàu hỏa đến Bắc Kinh, năm tiếng mới tới."]],
            build: [["走路", "đi bộ"], ["几分钟", "vài phút"], ["就", "là"], ["能到。", "đến được"]], buildVi: "Đi bộ vài phút là đến.",
          },
        ],
        strokes: ["才", "办"],
      },
      {
        id: "4", time: "课文 4", zh: "什么时候搬家", tone: "shén me shí hou bān jiā", title: "Tuần này hay tháng sau?", say: "我觉得这个星期就能搬家。", map: "什么时候搬家", app: "Kế hoạch",
        place: "Ở nhà, Lưu Minh và Vương Nhất Tuyết bàn chuyện chuyển nhà.", image: img("scene-4"), book: "Sách trang 24 đến 26",
        dialogue: [
          ["liuming", "我觉得这个星期就能搬家。", "Anh thấy ngay tuần này là chuyển được rồi."],
          ["liuming", "我明天去买一些纸箱，很快就能准备好。", "Mai anh đi mua ít thùng giấy, nhanh thôi là chuẩn bị xong."],
          ["liuming", "搬家那天，我想请几位朋友来帮忙，最多一天就能搬完。", "Hôm chuyển nhà anh định nhờ mấy người bạn đến giúp, nhiều nhất một ngày là chuyển xong."],
          ["yixue", "我觉得下个月才能搬家。", "Em thấy tháng sau mới chuyển được."],
          ["yixue", "这周开始准备，下周去打扫新家，这么多事情最少需要两个星期才能做完。", "Tuần này bắt đầu chuẩn bị, tuần sau đi dọn nhà mới, bao nhiêu việc thế này ít nhất phải hai tuần mới xong."],
          ["yixue", "搬家那天，我们应该找一家搬家公司。", "Hôm chuyển nhà, mình nên thuê một công ty chuyển nhà."],
        ],
        words: [
          { zh: "纸", py: "zhǐ", pos: "danh từ", vi: "giấy", en: "paper", hv: "chỉ", image: img("w-zhi"), ex: [["我需要一张纸。", "Tôi cần một tờ giấy."]] },
          { zh: "搬", py: "bān", pos: "động từ", vi: "khiêng, chuyển", en: "move; carry", hv: "ban", image: img("w-ban2"), ex: [["请帮我搬一下这个箱子。", "Khiêng giúp tôi cái thùng này."]] },
          { zh: "需要", py: "xūyào", pos: "động từ", vi: "cần", en: "need", hv: "nhu yếu", image: img("w-xuyao"), ex: [["你需要帮忙吗？", "Bạn cần giúp không?"]] },
        ],
        grammar: [
        ],
        fill: [
          ["你走的时候要___灯。", "关", "Lúc bạn về nhớ tắt đèn."],
          ["我要去银行___一张信用卡。", "办", "Tôi phải ra ngân hàng làm một cái thẻ tín dụng."],
          ["这本书不是我的，明天我要___给朋友。", "还", "Quyển sách này không phải của tôi, mai tôi phải trả bạn."],
          ["我太忙了，没时间打扫新家，可能下个月___能搬家。", "才", "Tôi bận quá, không có thời gian dọn nhà mới, có khi tháng sau mới chuyển được."],
          ["虽然有点儿远，但是我们很喜欢这个小区的___。", "环境", "Tuy hơi xa nhưng chúng tôi rất thích khung cảnh khu này."],
        ],
        look: [
          { image: img("look-1"), zh: "这个小区很新，环境也___好的。", a: "挺", vi: "Khu này rất mới, khung cảnh cũng khá đẹp." },
          { image: img("look-2"), zh: "用护照就能___信用卡。", a: "办", vi: "Dùng hộ chiếu là làm được thẻ tín dụng." },
          { image: img("look-3"), zh: "她们刚搬家，每天都___坏了。", a: "忙", vi: "Các bạn ấy vừa chuyển nhà, ngày nào cũng bận muốn chết." },
          { image: img("look-4"), zh: "咱们需要很多___箱。", a: "纸", vi: "Chúng mình cần nhiều thùng giấy." },
        ],
        pairTitle: "Bạn thích ngôi nhà của mình không?",
        pair: [["你家离学校远吗？", "Nhà bạn có xa trường không?"], ["不远，走路十分钟就能到。", "Không xa, đi bộ mười phút là đến."], ["小区的环境怎么样？", "Khung cảnh khu nhà thế nào?"], ["挺好的，楼下还有一个小花园。", "Khá đẹp, dưới nhà còn có một vườn hoa nhỏ."]],
        strokes: ["纸", "搬"],
      },
    ],

    walk: {
      intro: "Tìm nhà, dọn nhà, rồi chuyển nhà. Sáu câu, xếp đủ sáu thùng lên xe.", got: "Thêm một thùng lên xe!",
      stops: [
        { time: "Xem nhà", vi: "Khen khung cảnh khu này khá đẹp.", a: "这个小区环境挺好的。", o: ["这个小区环境挺的好。","这个小区挺环境好的。"] },
        { time: "Nhà mới", vi: "Than mấy hôm nay bận muốn chết.", a: "我这几天忙坏了。", o: ["我这几天坏了忙。","我这几天很忙坏了。"] },
        { time: "Trong bếp", vi: "Nói tủ lạnh không dùng được.", a: "冰箱不能用。", o: ["冰箱不用能。","冰箱能不用。"] },
        { time: "Trên đường", vi: "Nói đi bộ vài phút là đến.", a: "走路几分钟就能到。", o: ["走路几分钟才能到。","走路就几分钟能到了吗？"] },
        { time: "Buổi tối", vi: "Nói muộn lắm anh ấy mới về.", a: "他很晚才回来。", o: ["他很晚就回来。","他才很晚回来了。"] },
        { time: "Ngày chuyển nhà", vi: "Hỏi bạn có cần giúp không.", a: "你需要帮忙吗？", o: ["你帮忙需要吗？","你需要帮忙了吧我？"] },
      ],
      all: "Đủ sáu thùng rồi. Xe chạy thôi!", some: "Mới xếp được {n} thùng. Đi lại một vòng cho đủ sáu nhé.",
    },

    cando: [
      ["Khen một nơi khá tốt.", "这个小区挺好的。"],
      ["Nói mệt, bận muốn chết.", "我忙坏了。"],
      ["Nói sớm với 就, muộn với 才.", "他早上五点就起床了。"],
      ["Kể đồ trong nhà.", "空调和洗衣机都是新的。"],
      ["Bàn chuyện chuyển nhà.", "我们下个月才能搬家。"],
    ],

    questions: [
      { id: "q1", l: 1, mode: "mc", q: "Khu nhà này khung cảnh khá đẹp.", a: "这个小区环境挺好的。", o: ["这个小区环境挺很好。","这个小区挺的环境好。"] },
      { id: "q2", l: 1, mode: "listen", say: "房子里面也不错，空调和洗衣机都是新的。", q: "Nghe. Cái gì còn mới?", a: "điều hòa và máy giặt", o: ["tủ lạnh và đèn","giường và bàn"] },
      { id: "q3", l: 1, mode: "order", q: "Mình đổi sang căn nhà gần hơn đi.", a: ["咱们","换一个","近点儿的","房子吧。"] },
      { id: "q4", l: 1, mode: "mc", q: "你家住几___？", a: "层", o: ["换","初"] },
      { id: "q5", l: 1, mode: "tone", say: "环境", q: "Nghe và chọn pinyin đúng.", a: "huánjìng", o: ["huānjìng","huánjǐng"] },
      { id: "q6", l: 1, mode: "tf", q: "王一雪喜欢住一层。", a: "Sai", why: "她说：我不喜欢住一层。" },
      { id: "q7", l: 1, mode: "mc", q: "Cái gì làm phòng mát?", a: "空调", o: ["洗衣机","花园"] },
      { id: "q8", l: 2, mode: "mc", q: "Mấy hôm nay tôi bận muốn chết.", a: "我这几天忙坏了。", o: ["我这几天很忙坏了。","我这几天坏忙了。"] },
      { id: "q9", l: 2, mode: "listen", say: "没坏，但是卫生间没打扫好，还不能洗衣服。", q: "Nghe. Vì sao chưa giặt đồ được?", a: "nhà vệ sinh chưa dọn xong", o: ["máy giặt hỏng","không có nước"] },
      { id: "q10", l: 2, mode: "order", q: "Không có điều hòa, chúng tôi nóng muốn chết.", a: ["没有空调，","我们","都","热坏了。"] },
      { id: "q11", l: 2, mode: "mc", q: "Để đồ ăn ở đâu cho mát?", a: "冰箱", o: ["灯","卫生间"] },
      { id: "q12", l: 2, mode: "tone", say: "打扫", q: "Nghe và chọn pinyin đúng.", a: "dǎsǎo", o: ["dàsǎo","dǎsào"] },
      { id: "q13", l: 2, mode: "tf", q: "刘明走的时候忘关灯了。", a: "Đúng" },
      { id: "q14", l: 2, mode: "mc", q: "走的时候请___灯。", a: "关", o: ["搬","换"] },
      { id: "q15", l: 3, mode: "mc", q: "Đi bộ vài phút là đến.", a: "走路几分钟就能到。", o: ["走路几分钟才能到。","走路才几分钟到能。"] },
      { id: "q16", l: 3, mode: "listen", say: "我下午要去医院，很晚才能回来。", q: "Nghe. Anh ấy về lúc nào?", a: "rất muộn", o: ["rất sớm","buổi trưa"] },
      { id: "q17", l: 3, mode: "order", q: "Mới năm giờ sáng tôi đã dậy.", a: ["我","早上五点","就","起床了。"] },
      { id: "q18", l: 3, mode: "mc", q: "他十点___起床，太晚了。", a: "才", o: ["就","挺"] },
      { id: "q19", l: 3, mode: "tone", say: "银行", q: "Nghe và chọn pinyin đúng.", a: "yínháng", o: ["yīnháng","yínhǎng"] },
      { id: "q20", l: 3, mode: "tf", q: "中国银行离他们家很远。", a: "Sai", why: "走路几分钟就能到。" },
      { id: "q21", l: 3, mode: "mc", q: "Nghe nói bạn chuyển nhà rồi.", a: "听说你搬家了。", o: ["说听你搬家了。","你听搬家说了。"] },
      { id: "q22", l: 4, mode: "mc", q: "Tháng sau mới chuyển nhà được.", a: "下个月才能搬家。", o: ["下个月就能搬家。","才下个月搬家能。"] },
      { id: "q23", l: 4, mode: "listen", say: "搬家那天，我们应该找一家搬家公司。", q: "Nghe. Cô ấy muốn nhờ ai?", a: "công ty chuyển nhà", o: ["mấy người bạn","bố mẹ"] },
      { id: "q24", l: 4, mode: "order", q: "Nhiều nhất một ngày là chuyển xong.", a: ["最多","一天","就能","搬完。"] },
      { id: "q25", l: 4, mode: "mc", q: "Khiêng giúp tôi cái thùng này.", a: "请帮我搬一下这个箱子。", o: ["请帮我办一下这个箱子。","请帮我换一下这个箱子。"] },
      { id: "q26", l: 4, mode: "tone", say: "需要", q: "Nghe và chọn pinyin đúng.", a: "xūyào", o: ["xúyào","xūyāo"] },
      { id: "q27", l: 4, mode: "tf", q: "刘明觉得下个月才能搬家。", a: "Sai", why: "他觉得这个星期就能搬家。" },
      { id: "q28", l: 4, mode: "mc", q: "我去买一些___箱。", a: "纸", o: ["灯","层"] },
    ],

    /* the plan is stop 2; before it the speaker feels early (就), after it late (才) */
    days: [["明天", "ngày mai"], ["这个星期", "tuần này"], ["下个星期", "tuần sau"], ["下个月", "tháng sau"], ["明年", "sang năm"]],
  };
  const U = window.PCA_UNIT;
  U.when = (i) => { const [z, v] = U.days[i], w = i < 2 ? "就" : i > 2 ? "才" : ""; return { w, p: ["我们", z, w, "能搬家。"], zh: i === 2 ? `我们打算${z}搬家。` : `我们${z}${w}能搬家。`, vi: i === 2 ? "Chúng tôi dự định tuần sau chuyển nhà." : i < 2 ? `Ngay ${v} là chúng tôi chuyển nhà được rồi!` : `${v[0].toUpperCase()}${v.slice(1)} chúng tôi mới chuyển nhà được.` }; };
  U.extraSay = [...U.days.map((_, i) => U.when(i).zh), "环境挺好的！", "忙坏了！", "几分钟就到！", "什么时候搬家？", "搬家了！", "你们什么时候搬家？"];
  const box = (x, y, w, h, c = "#d39c55") => `<g transform="translate(${x} ${y})"><path d="M0 0h${w}v${h}H0z" fill="${c}"/><path d="M0 0l10-12h${w}L${w} 0z" fill="#efcf97"/><path d="M${w} 0l10-12v${h}l-10 12z" fill="#b27d3c"/><path d="M${w * .42} 0h${w * .16}v${h * .4}h-${w * .16}z" fill="#0b6b4f"/><path d="M${w * .42} 0l10-12h${w * .16}l-10 12z" fill="#0f8a66"/></g>`;
  /* the truck carries more boxes the longer they wait */
  U.truck = (i) => `<svg class="tk" viewBox="0 0 420 250" aria-hidden="true">${[[60, 150, 62, 50], [132, 156, 54, 44], [196, 146, 58, 54], [74, 98, 56, 48, "#c98f49"], [150, 102, 60, 48], [100, 50, 58, 44, "#c98f49"]].slice(0, i + 2).map((b) => box(...b)).join("")}<path d="M36 200h236v18H36z" fill="#2b1a0c"/><path d="M36 150h10v52H36z" fill="#0b6b4f"/><path d="M264 104h74q14 0 20 12l24 48q6 8 6 18v36H264z" fill="#e0452c"/><path d="M286 122h46q8 0 12 8l16 34h-74z" fill="#dff1f7"/><path d="M296 160l16-36h12l-16 36z" fill="#fff"/><path d="M376 184h14v14h-14z" fill="#ffd84d"/><path d="M262 206h130v14H262z" fill="#2b1a0c"/>${[100, 322].map((x) => `<g class="wh" style="transform-origin:${x}px 220px"><circle cx="${x}" cy="220" r="27" fill="#2b1a0c"/><circle cx="${x}" cy="220" r="12" fill="#fbf4e8"/><path d="M${x - 2} 208h4v24h-4zM${x - 12} 218h24v4h-24z" fill="#2b1a0c"/></g>`).join("")}</svg>`;
  U.home = `<svg class="hm" viewBox="0 0 330 300" aria-hidden="true"><path d="M52 120h210v160H52z" fill="#fbf4e8"/><path d="M262 120l34-22v160l-34 22z" fill="#e4cfa6"/><path d="M30 124L156 30l128 94z" fill="#e0452c"/><path d="M156 30l40-20 122 90-34 24z" fill="#b5321c"/><path d="M80 150h54v46H80zM180 150h54v46h-54z" fill="#ffd84d"/><path d="M105 150h4v46h-4zM205 150h4v46h-4zM80 171h54v4H80zM180 171h54v4h-54z" fill="#2b1a0c"/><path d="M136 212h42v68h-42z" fill="#0b6b4f"/><circle cx="168" cy="248" r="4" fill="#ffd84d"/><path d="M0 280h330v20H0z" fill="#0b6b4f"/><g fill="#0f8a66"><circle cx="30" cy="262" r="24"/><circle cx="64" cy="268" r="17"/><circle cx="232" cy="266" r="20"/><circle cx="288" cy="260" r="26"/></g><g fill="#ff9fb4"><circle cx="24" cy="252" r="6"/><circle cx="42" cy="266" r="6"/><circle cx="66" cy="260" r="5"/><circle cx="230" cy="258" r="6"/><circle cx="284" cy="248" r="6"/><circle cx="300" cy="266" r="6"/></g></svg>`;
})();
