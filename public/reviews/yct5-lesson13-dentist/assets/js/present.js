/* YCT 5 Lesson 13 on the class screen: the dentist's chair, the bad tooth at the back, the night Mingming fell ill, 先 in its place, the two baskets, the chart of going to the doctor, the pill riddle, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Ối, đau răng quá!" }, 2: { title: "Tối qua bỗng nhiên bị ốm" }, 3: { zh: "先做什么？", tone: "xiān zuò shén me", say: "我想先去房间洗个热水澡。", title: "Làm gì trước nào?" }, 4: { zh: "猜一猜", tone: "cāi yi cāi", say: "猜一猜，是什么？", title: "Đố vui: là cái gì?" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "牙不疼了！", tone: "yá bù téng le", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 13", say: "好了！牙不疼了。" } },
  plan: { 1: [["我牙疼。", "Nói chỗ đau"], ["我先帮你补牙。", "Nói việc làm trước"], ["突然, 马上, 一直", "Kể một đêm bị ốm"], ["医生和病人", "Câu của bác sĩ, câu của người bệnh"], ["吃药", "Bài vè và bài kiểm tra"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "chair", "pair", "write"],
    2: ["cover", "words:act", "passage", "structure:1", "structure:2", "night", "cards", "write"],
    3: ["cover", "xian", "sort", "chart"],
    4: ["cover", "song", "riddle", "game"],
    5: ["cover", "listen", "test", "pinyin"],
    big: ["match", "day:1-3", "cando", "end"],
  },
  end: "Nhớ đánh răng thật kỹ nhé. Hẹn gặp lại ở bài 14!",
});
