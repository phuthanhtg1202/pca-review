/* YCT 3 Lesson 8 on the class screen: the snowy window, the rainy afternoon, the snow globe, the piggy banks to colour, six pictures to choose for, the snowman chant, Beijing in four months, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Nhìn kìa, tuyết rơi rồi!" }, 2: { title: "Trời mưa rồi, có chạy bộ không?" }, 3: { title: "Ra hay vào? Nóng hay lạnh?" }, 4: { title: "Đắp người tuyết thôi!" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "下雪了！", tone: "xià xuě le", title: "Cả lớp ra sân chơi tuyết nào!", sub: "Ôn cả bài 8", say: "下雪了！" } },
  plan: { 1: [["下雪了！", "Nói khi trời đổi thời tiết"], ["别出去跑步了。", "Khuyên bạn và nhờ bạn"], ["出来，出去", "Ra phía nào? Nóng hay lạnh?"], ["雪人", "Bài vè người tuyết và truyện Bắc Kinh"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "dialogue", "words:reveal", "structure", "globe", "write"],
    2: ["cover", "dialogue", "words:listen", "structure", "maker", "coins", "write"],
    3: ["cover", "matchup", "structure:1", "cards"],
    4: ["cover", "words:act", "song", "story"],
    5: ["cover", "test"],
    big: ["match", "day:1-3", "cando", "end"],
  },
  end: "Nhớ mặc thật ấm khi ra ngoài chơi tuyết. Hẹn gặp lại ở bài 9!",
});
