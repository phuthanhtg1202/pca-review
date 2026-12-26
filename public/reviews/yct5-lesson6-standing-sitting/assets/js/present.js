/* YCT 5 Lesson 6 on the class screen: David's class photo, Mary's lost cat, the poster maker, the teacher to say 对 or 不对 about, Let's write, the nine differences, the song, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Bạn nào là David?" }, 2: { title: "Mèo con Đa Đa đi đâu rồi?" }, 3: { title: "Đúng hay sai nào?" }, 4: { zh: "桌子上放着什么？", say: "你看，你看，桌子上放着什么？", title: "Tìm điểm khác rồi hát" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "站着的还是坐着的？", tone: "zhàn zhe de hái shi zuò zhe de", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 6", say: "站着的还是坐着的？" } },
  plan: { 1: [["站着的还是坐着的？", "Hỏi chọn người"], ["戴着眼镜、拿着书", "Tả ai đeo gì, cầm gì"], ["上面写着“多多”。", "Chữ viết ở đâu"], ["对不对？", "Nghe, chơi và viết"], ["桌子上放着什么？", "Tìm điểm khác và bài hát"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "photo", "game", "write"],
    2: ["cover", "words:act", "passage", "structure:1", "structure:2", "maker", "write"],
    3: ["cover", "matchup", "game", "dui", "boxes"],
    4: ["cover", "spot", "song"],
    5: ["cover", "test", "compose"],
    big: ["match", "day:1-3", "cando", "end"],
  },
  end: "Về nhà kể cho bố mẹ nghe: hôm nay con mặc gì, đeo gì, cầm gì. Hẹn gặp lại ở bài 7!",
});
