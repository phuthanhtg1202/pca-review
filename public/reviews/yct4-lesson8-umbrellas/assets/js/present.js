/* YCT 4 Lesson 8 on the class screen: which umbrella, the tortoise at the wheel, the animals that know, the slow watch, the test */
PcaYct.show({
  endSay: "同学们，再见！", covers: { 1: { title: "Mây đen kéo tới" }, 2: { title: "Xe chậm nhất thế giới" }, 3: { title: "Ai biết trời sắp mưa?" }, 4: { title: "Muộn phim rồi!" }, 5: { title: "Làm bài ngày mưa" }, big: { zh: "不下雨了！", tone: "bú xià yǔ le", title: "Tạnh mưa rồi!", sub: "Ôn cả bài 8", say: "要下雨了。" } },
  plan: { 1: [["要下雨了", "Nói sắp có chuyện gì"], ["别拿那个", "Dặn đừng làm gì"], ["开得太慢了", "Chê chậm quá"], ["动物早知道", "Bài vè báo mưa"], ["乌龟的表", "Truyện rùa và thỏ"]] },
  flow: {
    1: ["cover", "plan", "words", "dialogue", "structure:1", "structure:2", "umbrella", "maker"],
    2: ["cover", "words:reveal", "dialogue", "structure:1", "structure:2"],
    3: ["cover", "song", "matchup"],
    4: ["cover", "story", "maker"],
    5: ["cover", "test"],
    big: ["match", "day:2-3", "cando", "end"],
  },
  end: "Trước khi về, nhìn trời xem 要下雨了吗？ Nhớ mang ô nhé!",
});
