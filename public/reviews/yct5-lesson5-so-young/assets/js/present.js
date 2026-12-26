/* YCT 5 Lesson 5 on the class screen: meeting Aunt Bai, the two photos on the wall, six pictures for 多么……啊！, the family chant and tree, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Đây là con trai anh à?" }, 2: { title: "Ảnh này chụp từ bao giờ?" }, 3: { title: "… biết bao!" }, 4: { zh: "家庭歌", say: "爸爸的爸爸叫爷爷。", title: "Bố của bố gọi là gì?" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "多么年轻啊！", tone: "duō me nián qīng a", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 5", say: "他们多么年轻啊！" } },
  plan: { 1: [["这是你儿子吗？", "Hỏi người đứng cạnh là ai"], ["你儿子真帅！", "Khen với 真"], ["这张照片是二十年前照的。", "Ảnh chụp lúc nào"], ["他们多么年轻啊！", "Khen với 多么……啊"], ["家庭歌", "Bài vè và cây gia đình"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "game", "write"],
    2: ["cover", "words:act", "dialogue", "structure:1", "structure:2", "album", "game", "write"],
    3: ["cover", "matchup", "maker", "write"],
    4: ["cover", "song", "words:reveal", "tree", "game"],
    5: ["cover", "hear3", "gaps", "compose"],
    big: ["match", "day:1-3", "cando", "end"],
  },
  end: "Về nhà tìm một tấm ảnh gia đình, kể cho bố mẹ nghe ảnh chụp từ bao giờ nhé. Hẹn gặp lại ở bài 6!",
});
