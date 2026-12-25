/* YCT 3 Lesson 9 on the class screen, one class session for children (about 46 slides).
   读一读 1    act out the words, the crying brother, 怎么…了, …丢了, change the thing, write
   读一读 2    two words out of a blur, the search, 找一找, 找到了, build, pairs, write
   玩一玩      join the pairs, lost and found, the rhyme
   小故事      the tiger looks for the little brother, tell it again
   练一练      the book's test
   复习        match, two stops, two questions, can-do faces */
PcaPresent.start({
  me: "didi", endSay: "笑一笑！再见！", endImage: "assets/img/hero.webp", mapTitle: "Tám mặt cười", coverArt: () => "",
  badge: '<svg class="flower" viewBox="0 0 64 64" aria-hidden="true"><circle class="st" cx="32" cy="32" r="28"/><path class="ln" d="M16 28q6-8 12 0M36 28q6-8 12 0"/><path class="mouth" d="M17 36h30q-2 16-15 16T17 36z"/></svg>',
  covers: { 1: { zh: "你怎么哭了？", title: "Sao em lại khóc?" }, 2: { zh: "找到了！", title: "Tìm thấy rồi, cười lên nào!" }, 3: { zh: "哭和笑", title: "Góc đồ thất lạc", say: "别哭了，笑一笑。" }, 4: { zh: "弟弟丢了", title: "Truyện: Mất em rồi!" }, 5: { zh: "练一练", title: "Làm bài trong sách nào!" }, big: { zh: "笑一笑！", title: "Ai cũng cười rồi!", sub: "Ôn cả bài 9", say: "笑一笑！" } },
  plan: { 1: [["怎么哭了", "Hỏi thăm bạn đang khóc"], ["丢了", "Nói mình mất đồ"], ["找一找", "Rủ nhau tìm"], ["找到了", "Mở hộp tìm đồ thất lạc"], ["小故事", "Truyện gấu trúc lạc em"]] },
  kinds: YCT.kinds,
  flow: { 1: ["cover", "plan", "words:act", "dialogue", "structure:1", "build:1", "structure:2", "chain", "write"], 2: ["cover", "words:reveal", "dialogue", "structure:1", "structure:2", "pair", "write"], 3: ["cover", "join", "game", "chant"], 4: ["cover", "story"], 5: ["cover", "listen", "read"], big: ["match", "day:2-4", "quiz:2", "cando", "end"] },
  end: "Trước khi về, quay sang bạn bên cạnh và nói 笑一笑！",
});
