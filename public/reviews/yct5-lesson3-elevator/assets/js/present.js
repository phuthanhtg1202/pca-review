/* YCT 5 Lesson 3 on the class screen: the broken lift, Xiaohong's room, six pairs to ask about with 还是, the first floor and the top floor, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Thang máy hỏng rồi!" }, 2: { title: "Phòng của Tiểu Hồng có gì?" }, 3: { title: "Cái này hay cái kia?" }, 4: { zh: "一层还是顶层", say: "你喜欢住一层还是顶层？", title: "Tầng một hay tầng trên cùng?" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "你住几层？", tone: "nǐ zhù jǐ céng", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 3", say: "你住几层？" } },
  plan: { 1: [["你住3层还是4层？", "Hỏi chọn một trong hai"], ["不是……，也不是……", "Cả hai đều không phải"], ["窗户旁边放了一个大沙发。", "Kể trong phòng có gì"], ["优点，缺点", "Tầng một hay tầng thượng"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "lift", "game", "write"],
    2: ["cover", "words:act", "passage", "structure:1", "structure:2", "maker", "game", "write"],
    3: ["cover", "either", "matchup", "write"],
    4: ["cover", "words:reveal", "floors"],
    5: ["cover", "test", "readq", "compose"],
    big: ["match", "day:1-3", "cando", "end"],
  },
  end: "Về nhà kể cho bố mẹ nghe phòng của con có gì nhé. Hẹn gặp lại ở bài 4!",
});
