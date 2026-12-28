/* YCT 6 Lesson 5 on the class screen: the elephant in the classroom, ten floors without a key, the red pen and the clocks, the horse-tiger, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { zh: "大象从教室里走出来？", tone: "dà xiàng cóng jiào shì li zǒu chū lái", say: "大象从教室里走出来？", title: "Con voi đi học?" }, 2: { zh: "钥匙忘在汽车里了。", tone: "yào shi wàng zài qì chē li le", say: "钥匙忘在汽车里了。", title: "Leo mười tầng, quên chìa khóa!" }, 3: { title: "Bầu chọn người cẩu thả nhất!" }, 4: { title: "Đầu hổ, mình ngựa?" }, 5: { title: "Làm bài thật cẩn thận nào!" }, big: { zh: "你太马虎了！", tone: "nǐ tài mǎ hu le", title: "Trả hết chìa khóa nào!", sub: "Ôn cả bài 5", say: "你太马虎了！" } },
  plan: { 1: [["句子写错了。", "Nói mình viết sai"], ["钥匙忘在汽车里了。", "Kể chuyện để quên đồ"], ["谁最马虎？", "Sửa chữ sai, chọn 才 hay 就"], ["马虎的故事", "Truyện ngựa và hổ"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "words:act", "missing", "dialogue", "structure:1", "build:2", "structure:2", "pair", "cloze", "write"],
    2: ["cover", "words:listen", "game", "passage", "stairs", "structure:1", "structure:2", "pair", "maker", "write"],
    3: ["cover", "redpen", "matchup", "cards", "clocks"],
    4: ["cover", "story"],
    5: ["cover", "hear3", "readq", "compose"],
    big: ["mystery", "day:0-3", "teams", "cando", "end"],
  },
  end: "Về nhà, trước khi đi ngủ xem lại cặp sách: đủ vở chưa, đúng sách chưa? Hẹn gặp lại ở bài 6!",
});
