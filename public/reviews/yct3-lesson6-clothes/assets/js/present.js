/* YCT 3 Lesson 6 on the class screen, one class session for children (about 46 slides).
   读一读 1    three words, the talk, 帮你…好不好, 能自己, build, change the job, write
   读一读 2    three words acted, the talk, 能…吗, 在…下边, build, pairs, write
   说一说      join question and answer, a hundred shoes
   小故事      the lizard waits for the centipede, tell it again
   练一练      the book's test
   复习        match, two stops, two questions, can-do shirts */
PcaPresent.start({
  me: "meimei", endSay: "我能自己回家！再见！", endImage: "assets/img/hero.webp", mapTitle: "Dây phơi của bài 6", coverArt: () => "",
  badge: '<svg class="flower" viewBox="0 0 64 60" aria-hidden="true"><path class="st" d="M12 14l12-6c4 5 12 5 16 0l12 6 4 14-9 3-2-5v28H19V26l-2 5-9-3z"/><path fill="#c98f5a" d="M18 0h5v15h-5zM41 0h5v15h-5z"/></svg>',
  covers: { 1: { zh: "我能自己穿！", title: "Em tự mặc được!", say: "不，我能自己穿。" }, 2: { zh: "你的鞋在哪儿？", title: "Giày của chị ở đâu ạ?" }, 3: { zh: "我能，我不能", title: "Làm được, chưa làm được" }, 4: { zh: "我在穿鞋呢！", title: "Truyện: Tớ đang đi giày mà!" }, 5: { zh: "练一练", title: "Làm bài trong sách nào!" }, big: { zh: "穿好鞋了！", title: "Sẵn sàng ra khỏi nhà", sub: "Ôn cả bài 6", say: "我穿好鞋了！" } },
  plan: { 1: [["我帮你", "Hỏi bạn có cần giúp không"], ["能自己", "Nói mình tự làm được"], ["在哪儿", "Tìm giày dưới gầm bàn"], ["穿鞋", "Xỏ giày cho bạn rết"], ["小故事", "Truyện thằn lằn chờ rết"]] },
  kinds: YCT.kinds,
  flow: { 1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "build:2", "chain", "write"], 2: ["cover", "words:act", "dialogue", "structure:1", "structure:2", "build:1", "pair", "write"], 3: ["cover", "join", "game"], 4: ["cover", "story"], 5: ["cover", "listen", "read"], big: ["match", "day:2-4", "quiz:2", "cando", "end"] },
  end: "Sáng mai thử tự mặc áo, tự đi giày, rồi nói 我能自己穿 nhé!",
});
