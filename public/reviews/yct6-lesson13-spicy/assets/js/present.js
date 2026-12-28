/* YCT 6 Lesson 13 on the class screen: the family in the kitchen, the fridge, Jack's sister and the class vote, the picture rows with 越……越……, what is hardest to bear, the chant of five tastes, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Hôm nay ăn món gì?" }, 2: { title: "Không có sô-cô-la thì sao?" }, 3: { zh: "越飞越高！", tone: "yuè fēi yuè gāo", say: "飞机越飞越高。", title: "Càng … càng …" }, 4: { zh: "酸甜苦辣咸", tone: "suān tián kǔ là xián", say: "酸甜苦辣咸", title: "Năm vị trong gian bếp" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "越辣越好！", tone: "yuè là yuè hǎo", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 13", say: "我爱吃辣的，越辣越好。" } },
  plan: { 1: [["辣的、甜的", "Nói món cay, món ngọt"], ["越……越……", "Nói càng … càng …"], ["受不了", "Nói không chịu nổi"], ["讨论一下", "Thảo luận và giơ tay"], ["酸甜苦辣咸", "Bài vè và bài kiểm tra"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "fridge", "pair", "write"],
    2: ["cover", "words:act", "passage", "structure:1", "structure:2", "vote", "write"],
    3: ["cover", "yue", "bear", "matchup"],
    4: ["cover", "song", "swap"],
    5: ["cover", "test", "compose"],
    big: ["match", "spin", "day:1-3", "cando", "end"],
  },
  end: "Về nhà kể tên một món cay và một món ngọt bằng tiếng Trung nhé. Hẹn gặp lại ở bài 14!",
});
