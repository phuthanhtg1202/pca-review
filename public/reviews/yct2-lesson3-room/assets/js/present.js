/* YCT 2 Lesson 3 on the class screen: look for the pencil, the dwarfs' room, build your own room, up down left right, the lost glasses, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Ai lấy bút chì của tớ thế?" }, 2: { title: "Phòng ai mà bé xíu vậy?" }, 3: { title: "Phòng của mình, mình xếp" }, 4: { title: "Trên, dưới, trái, phải!" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "找东西", tone: "zhǎo dōng xi", title: "Còn món nào chưa tìm thấy?", sub: "Ôn cả bài 3", say: "找东西" } },
  plan: { 1: [["你的铅笔呢？", "Hỏi đồ đâu rồi"], ["在桌子上。", "Trên bàn, trong cặp"], ["没有电视", "Phòng có gì, không có gì"], ["上下左右", "Vè và truyện tìm đồ"], ["练一练", "Bài kiểm tra trong sách"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:2", "hide", "game"],
    2: ["cover", "wall", "dialogue", "structure:1", "pair"],
    3: ["cover", "maker", "write"],
    4: ["cover", "song", "points", "story"],
    5: ["cover", "test"],
    big: ["flash", "match", "day:0-2", "cando", "end"],
  },
  end: "Phòng gọn rồi! Hẹn gặp lại ở bài 4!",
});
