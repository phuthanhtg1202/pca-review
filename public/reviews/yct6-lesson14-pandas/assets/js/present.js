/* YCT 6 Lesson 14 on the class screen: asking the way, the park map and the compass, Jack's pandas, matching and jobs, the four-directions dice, the panda's letter, the graduation messages, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Nhà gấu trúc ở đâu?" }, 2: { zh: "走来走去", tone: "zǒu lái zǒu qù", say: "有的熊猫一直睡觉，有的走来走去。", title: "Con ngủ suốt, con đi đi lại lại" }, 3: { zh: "你将来想当什么？", tone: "nǐ jiāng lái xiǎng dāng shén me", say: "你将来想当什么？", title: "Sau này bạn muốn làm gì?" }, 4: { zh: "东南西北", tone: "dōng nán xī běi", say: "东南西北", title: "Tung xúc xắc, đi theo hướng!" }, 5: { zh: "毕业留言", tone: "bì yè liú yán", say: "毕业留言", title: "Lời nhắn ngày tốt nghiệp" }, big: { zh: "到了！", tone: "dào le", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 14", say: "到了！这儿是熊猫馆。" } },
  plan: { 1: [["打扰一下", "Hỏi đường lịch sự"], ["往东走，向右转", "Chỉ đường"], ["有的……有的……", "Kể có con … có con …"], ["东南西北", "Xúc xắc bốn hướng"], ["毕业留言", "Lời nhắn và bài kiểm tra"]] },
  flow: {
    1: ["cover", "plan", "words:listen", "dialogue", "structure:1", "way", "structure:2", "compass", "write"],
    2: ["cover", "words:reveal", "passage", "structure:1", "pandas", "structure:2", "structure:3", "matchup"],
    3: ["cover", "matchup", "jobs", "pair"],
    4: ["cover", "dice", "letter", "write"],
    5: ["cover", "story", "maker", "listen", "gaps", "chars"],
    big: ["match", "teams", "day:3-6", "cando", "end"],
  },
  end: "Về nhà chỉ cho bố mẹ đâu là đông, tây, nam, bắc nhé. Hẹn gặp lại ở bài 15!",
});
