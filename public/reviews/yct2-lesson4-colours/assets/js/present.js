/* YCT 2 Lesson 4 on the class screen: colours from the traffic light, the cat with two colours of eyes, lost property, animals to paint, the ducklings' road and the red light game */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { zh: "眼睛很漂亮。", say: "眼睛很漂亮。", title: "Mắt mèo có mấy màu?" }, 2: { title: "Cặp của ai để quên?" }, 3: { title: "Con vật nhiều màu" }, 4: { title: "Đèn gì thì được qua?" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "红，黄，绿！", tone: "hóng huáng lǜ", title: "Mấy màu nhớ hết chưa?", sub: "Ôn cả bài 4", say: "红，黄，绿！" } },
  plan: { 1: [["红色、黄色、绿色", "Nói màu sắc"], ["一只猫，两本书", "Đếm với 只 và 本"], ["什么颜色的？", "Tô màu con vật"], ["过马路", "Truyện vịt con sang đường"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "light", "words:act", "passage", "structure:1", "game"],
    2: ["cover", "words:reveal", "dialogue", "structure:1", "write"],
    3: ["cover", "paint", "pair", "game"],
    4: ["cover", "story", "game"],
    5: ["cover", "test"],
    big: ["flash", "match", "day:2-4", "cando", "end"],
  },
  end: "Nhớ nhìn đèn trước khi sang đường. Hẹn gặp lại ở bài 5!",
});
