/* YCT 4 Lesson 2 on the class screen: a comic in five episodes, from Mary's year and a half to the Monkey King's sums */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Tập 1: Câu hỏi của cô giáo" }, 2: { title: "Tập 2: Người máy tới rồi!" }, 3: { title: "Tập 3: Hát lên nào!" }, 4: { title: "Tập 4: Ai giỏi hơn?" }, 5: { title: "Tập cuối: giải cứu tám câu" }, big: { zh: "多长时间？", tone: "duō cháng shí jiān", title: "Đọc lại cả truyện!", sub: "Ôn cả bài 2", say: "多长时间？" } },
  plan: { 1: [["多长时间了？", "Hỏi bao lâu rồi"], ["难不难？", "Hỏi có khó không"], ["一个半小时", "Nói một tiếng rưỡi"], ["一起学汉语", "Bài hát đi học"], ["孙悟空和超人", "Truyện hai người hùng"]] },
  flow: {
    1: ["cover", "plan", "words", "dialogue", "structure:1", "structure:2", "game"],
    2: ["cover", "words:reveal", "dialogue", "structure:1", "robot", "matchup"],
    3: ["cover", "song", "maker"],
    4: ["cover", "story"],
    5: ["cover", "test"],
    big: ["match", "day:2-3", "cando", "end"],
  },
  end: "Hết tập này rồi. Tập sau mình đi mua quà nhé!",
});
