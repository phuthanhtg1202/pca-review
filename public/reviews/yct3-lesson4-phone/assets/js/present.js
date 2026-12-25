/* YCT 3 Lesson 4 on the class screen: the toy phone first, the call to the hospital, the call to school, match and the hidden-picture hunt, the cup-phone chant and four calls to act out, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Reng reng! Ai gọi thế?" }, 2: { title: "Cô Trương có ở đó không?" }, 3: { title: "Bạn tìm gì? Bạn tìm ai?" }, 4: { title: "Điện thoại lon, a lô a lô!" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "喂，您好！", tone: "wèi, nín hǎo", title: "Cả lớp đã biết gọi điện chưa?", sub: "Ôn cả bài 4", say: "喂，您好！" } },
  plan: { 1: [["喂，您好！", "Nhấc máy và chào"], ["张老师在吗？", "Hỏi ai đó có ở đó không"], ["你找谁？", "Nối từ và tìm hình trốn"], ["两个小娃娃", "Vè điện thoại lon và đóng vai"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "dialogue", "words:reveal", "structure:1", "call", "write"],
    2: ["cover", "dialogue", "words:listen", "structure:1", "structure:2", "pair"],
    3: ["cover", "matchup", "hunt", "game"],
    4: ["cover", "song", "maker", "cards"],
    5: ["cover", "test"],
    big: ["flash", "match", "cando", "end"],
  },
  end: "Cúp máy thôi! Hẹn gặp lại ở bài 5!",
});
