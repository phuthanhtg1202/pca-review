/* YCT 6 Lesson 10 on the class screen: Dad and the full moon, what is on the moon, Mary's two photos, the sky map and the festival food, the mooncake song, the book's test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { zh: "月亮离我们多远？", say: "月亮离我们多远？", title: "Mặt Trăng cách mình bao xa?" }, 2: { title: "Đi biển hay lên thảo nguyên?" }, 3: { title: "Đo bầu trời, nối ngày lễ!" }, 4: { zh: "小月饼", say: "我把快乐送给大家。", title: "Cả lớp hát mừng Trung thu!" }, 5: { title: "Làm bài trong sách nào!" }, big: { zh: "月亮真圆！", tone: "yuè liang zhēn yuán", title: "Ôn lại cả bài nào!", sub: "Ôn cả bài 10", say: "今天的月亮真圆！" } },
  plan: { 1: [["月亮离我们多远？", "Hỏi hai nơi cách nhau bao xa"], ["什么都没有。", "Nói chẳng có gì cả"], ["我们去过草原。", "Kể nơi đã từng đến"], ["中秋节吃月饼。", "Ngày lễ nào ăn món gì"], ["小月饼", "Bài hát và bài kiểm tra"]] },
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "craters", "write"],
    2: ["cover", "wall", "dialogue", "structure:1", "structure:2", "spin", "write"],
    3: ["cover", "matchup", "festival", "sky", "write"],
    4: ["cover", "song", "maker"],
    5: ["cover", "test", "chars"],
    big: ["match", "day:1-3", "cando", "end"],
  },
  end: "Tối nay ngắm trăng rồi đố bố mẹ: 月亮离我们多远？ Hẹn gặp lại ở bài 11!",
});
