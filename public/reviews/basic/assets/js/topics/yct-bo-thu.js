/* Basic YCT, for children. Content only; the slide kinds are in ../_kit/basic-kids.js and basic-kit.js */
window.BASIC_TOPIC = {
  id: "yct-bo-thu", py: "piān páng", hero: "art/hero",
  end: "Gặp chữ mới, em tìm bộ trước nhé!",
  lexicon: {"再见": "zài jiàn", "你": "nǐ", "妈妈": "mā ma", "妈": "mā", "猫": "māo", "狗": "gǒu", "三": "sān", "姐": "jiě", "妹": "mèi", "们": "men", "偏旁": "piān páng", "人": "rén", "人和口": "rén hé kǒu", "动物和花草": "dòng wù hé huā cǎo", "动物": "dòng wù", "花草": "huā cǎo", "口字旁": "kǒu zì páng", "女字旁": "nǚ zì páng", "单人旁": "dān rén páng", "反犬旁": "fǎn quǎn páng", "三点水": "sān diǎn shuǐ", "草字头": "cǎo zì tóu", "吃": "chī", "喝": "hē", "叫": "jiào", "姐姐": "jiě jie", "妹妹": "mèi mei", "他": "tā", "你们": "nǐ men", "猪": "zhū", "河": "hé", "海": "hǎi", "洗": "xǐ", "草": "cǎo", "花": "huā", "茶": "chá"},
  pics: {"吃": "yct1.11/w-chi", "喝": "yct1.11/w-he", "叫": "yct1.2/w-jiao", "妈妈": "yct1.12/w-mama", "姐姐": "yct1.4/w-jiejie", "妹妹": "yct1.4/w-meimei", "你": "yct1.1/w-ni", "他": "yct1.3/w-ta", "你们": "yct1.8/w-nimen", "狗": "yct1.7/w-gou", "猫": "yct1.7/w-mao", "猪": "yct1.7/z-zhu"},
  parts: [
    { zh: "人和口", py: "rén hé kǒu", title: "Bộ về con người", img: "art/scene-1", slides: [
      {k: "idea", h: "Bộ là gì?", img: "art/scene-1", pts: ["Bộ là một mảnh nhỏ trong chữ.", "Bộ mách em chữ đó nói về điều gì."]},
      {k: "rad", r: "口", vi: "Bộ khẩu", name: "口字旁", mean: "Cái miệng", it: [["吃", "ăn"], ["喝", "uống"], ["叫", "gọi, tên là"]]},
      {k: "rad", r: "女", vi: "Bộ nữ", name: "女字旁", mean: "Bạn gái, người phụ nữ", it: [["妈妈", "mẹ", "", "妈"], ["姐姐", "chị gái", "", "姐"], ["妹妹", "em gái", "", "妹"]]},
      {k: "rad", r: "亻", vi: "Bộ nhân đứng", name: "单人旁", mean: "Con người", it: [["你", "bạn"], ["他", "bạn ấy, cậu ấy"], ["你们", "các bạn", "", "们"]]},
    ] },
    { zh: "动物", py: "dòng wù", title: "Bộ về con vật, nước và cỏ", img: "art/scene-2", slides: [
      {k: "rad", r: "犭", vi: "Bộ khuyển", name: "反犬旁", mean: "Con vật có lông", it: [["狗", "con chó"], ["猫", "con mèo"], ["猪", "con lợn"]]},
      {k: "rad", r: "氵", vi: "Ba chấm thủy", name: "三点水", mean: "Ba giọt nước", it: [["河", "sông", "yct1.7/scene-2"], ["海", "biển", "yct1.12/hero"], ["洗", "rửa"]]},
      {k: "rad", r: "艹", vi: "Bộ thảo", name: "草字头", mean: "Cỏ mọc trên đầu chữ", it: [["草", "cỏ", "yct1.7/w-na"], ["花", "hoa"], ["茶", "trà"]]},
    ] },
  ],
  quiz: [
    {k: "ask", q: "Chữ nào nói về nước?", bare: 1, a: "河", o: ["狗", "妈"], why: "河 là sông, có ba chấm thủy."},
    {k: "ask", q: "Chữ nào là con vật?", bare: 1, a: "猫", o: ["吃", "花"], why: "猫 là con mèo, có bộ khuyển."},
    {k: "ask", q: "吃 và 喝 có chung bộ nào?", a: "Bộ khẩu", o: ["Bộ nữ", "Ba chấm thủy"], why: "Ăn và uống đều dùng miệng."},
    {k: "pick", a: "狗", v: "con chó", o: ["猪", "猫"]},
  ],
};
