/* YCT 5 Lesson 7 on the class screen: the classmate's question at the ball rack, Mingming's short speech and the sweat meter, four pictures for 不但……而且……, the three-friend sentence game, the sports in the park, the chant 爱运动, the guessing game, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Giờ thể dục năm nay chọn môn gì?" }, 2: { title: "Vì sao Minh Minh thích thể thao?" }, 3: { zh: "不但……而且……", say: "不但，而且", title: "Không những… mà còn…" }, 4: { zh: "爱运动", say: "我们爱流汗，嘿，我们爱运动！", title: "Các môn thể thao và bài vè" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "爱运动！", tone: "ài yùn dòng", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 7", say: "我们爱运动！" } },
  plan: { 1: [["你选网球还是乒乓球？", "Hỏi bạn chọn gì"], ["打得很好", "Nói ai chơi giỏi"], ["经常，锻炼，流汗", "Bài nói ngắn"], ["不但……而且……", "Nói hai điều cùng lúc"], ["爱运动", "Các môn thể thao và bài vè"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "rack"],
    2: ["cover", "words:act", "dialogue", "structure:1", "structure:2", "sweat", "maker"],
    3: ["cover", "matchup", "maker"],
    4: ["cover", "matchup", "song", "game"],
    5: ["cover", "hearing", "test", "compose"],
    big: ["match", "day:1-3", "cando", "end"],
  },
  end: "Cuối tuần này cùng đi đổ mồ hôi nhé! Hẹn gặp lại ở bài 8!",
});
