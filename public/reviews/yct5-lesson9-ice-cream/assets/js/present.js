/* YCT 5 Lesson 9 on the class screen: Mum and Yueyue choose Dad's present, the seller at the new ice-cream counter, six pictures for 已经……了,
   my favourite food with 既……又……, the food chant, the twins' party plan, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Tặng bố quà gì đây?" }, 2: { title: "Kem mới ra đây!" }, 3: { title: "Đã … rồi!" }, 4: { zh: "既便宜又好吃", say: "既便宜又好吃！", title: "Bài vè đồ ăn và tiệc sinh nhật" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "既好吃又便宜！", tone: "jì hǎo chī yòu pián yi", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 9", say: "冰激凌既好吃又便宜。" } },
  plan: { 1: [["我们送他什么礼物好呢？", "Hỏi nên tặng quà gì"], ["已经……了", "Nói việc đã xong"], ["既好吃又便宜", "Khen hai điều cùng lúc"], ["我最爱吃……", "Món mình thích nhất"], ["既便宜又好吃", "Bài vè và tiệc sinh nhật"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "gifts", "write"],
    2: ["cover", "words:act", "dialogue", "structure:1", "structure:2", "cone", "maker"],
    3: ["cover", "words:reveal", "point", "matchup", "fav"],
    4: ["cover", "song", "party"],
    5: ["cover", "ears", "test", "pen"],
    big: ["match", "day:1-3", "cando", "end"],
  },
  end: "Về nhà kể cho bố mẹ nghe món con thích nhất, nhớ dùng 既……又…… nhé. Hẹn gặp lại ở bài 10!",
});
