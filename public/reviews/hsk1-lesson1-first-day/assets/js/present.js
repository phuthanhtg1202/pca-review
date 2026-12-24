/* HSK 1 Lesson 1 on the class screen, sized for ONE class session: every text, word and task of the book once,
   plus the few extras a beginner needs. Each part still runs its own way:
   8:00  office      words come out of a blur, dialogue, how to call a teacher, the 3+3 tone change, write 你好
   8:30  class       hear each word first, who gets 您 or 你们?, dialogue, roles
   11:30 goodbye     dialogue first, act the words out, hear-and-answer, 不 changes tone, roles, real names in pairs
   12:00 twister     four tones as four lines, ears game, the twister line by line, characters vanish
   review            match, three situations from the day, can-do flowers
   More slide kinds for a longer lesson (teams, spin, flash, mystery, missing, quiz:n, order:n, build, review, map): _kit/present-kit.js */
PcaPresent.start({
  covers: { 1: { title: "Cô Vương gặp ai trong văn phòng?" }, 2: { title: "Cả lớp ơi, chào nhau nào!" }, 3: { title: "Trước khi về, nói gì nhỉ?" }, 4: { zh: "妈麻马骂", title: "Một âm ma, bốn nghĩa khác nhau!", say: "妈种麻，我放马。马吃麻，妈骂马。" },
    big: { zh: "你好！再见！", tone: "nǐ hǎo zài jiàn", title: "Đi lại cả một ngày ở trường", sub: "Ôn cả bài 1", say: "你好！" } },
  plan: { 1: [["课文", "Ba đoạn ngắn: chào nhau, cảm ơn, tạm biệt"], ["生词", "13 từ mới"], ["语法", "Gọi 王老师, chọn 你, 您, 你们 hay 大家"], ["绕口令", "Bốn thanh và bài vè 妈麻马骂"]] },
  names: { 3: [["Tên bạn kia", "你好！", "Chào …!"], ["Tên mình", "你好！", "Chào …!"], ["Tên bạn kia", "谢谢！", "…, cảm ơn bạn!"], ["", "不客气！再见！", "Không có gì! Tạm biệt!"]] },
  replies: [["谢谢！", "不客气！", "Không có gì!"], ["同学们，再见！", "老师，再见！", "Em chào thầy / cô ạ!"], ["大家好！", "老师，您好！", "Chúng em chào thầy / cô ạ!"], ["谢谢你们！", "不客气！", "Không có gì!"]],
  me: "students", mapTitle: "Một ngày đi học",
  teams: ["Đội Đỏ", "Đội Vàng"],
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "write"],
    2: ["cover", "words:listen", "structure:1", "structure:2", "day:0-2", "dialogue", "roles"],
    3: ["cover", "dialogue", "words:act", "reply", "structure:2", "roles", "names"],
    4: ["cover", "tones", "ears:2", "twister"],
    big: ["match", "day:3-6", "cando", "end"],
  },
  end: "Hết một ngày đi học. Hẹn gặp lại ở bài 2!",
});
