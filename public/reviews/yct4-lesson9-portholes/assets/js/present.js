/* YCT 4 Lesson 9 on the class screen: the world map, the first flight, three folders and a chant, the homesick panda, the test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Bạn từng tới đó chưa?" }, 2: { title: "Mười ba tiếng trên trời" }, 3: { title: "Cất cánh nào!" }, 4: { title: "Gấu trúc con nhớ nhà" }, 5: { title: "Thắt dây an toàn, làm bài" }, big: { zh: "到北京了！", tone: "dào běi jīng le", title: "Hạ cánh rồi!", sub: "Ôn cả bài 9", say: "我是坐飞机去的。" } },
  plan: { 1: [["什么时候去的？", "Hỏi đi lúc nào"], ["坐飞机去的", "Kể đi bằng gì"], ["第一次", "Nói lần đầu tiên"], ["坐飞机", "Bài vè máy bay"], ["我们的家在哪儿？", "Truyện gấu trúc con"]] },
  flow: {
    1: ["cover", "plan", "words", "dialogue", "structure:1", "trips"],
    2: ["cover", "words:reveal", "dialogue", "structure:1", "structure:2", "matchup"],
    3: ["cover", "maker", "song"],
    4: ["cover", "story"],
    5: ["cover", "test"],
    big: ["match", "day:2-3", "cando", "end"],
  },
  end: "Hỏi bố mẹ xem lần đầu đi máy bay là lúc nào, mai kể cho cả lớp nhé!",
});
