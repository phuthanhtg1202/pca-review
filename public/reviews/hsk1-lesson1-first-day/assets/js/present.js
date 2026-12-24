/* HSK 1 Lesson 1 on the class screen. Each part of the day runs its own way:
   8:00  office      words come out of a blur, then the dialogue, structure, the 3+3 tone change, strokes, real names
   8:30  class       hear each word first, what's missing?, who gets 您?, dialogue, roles, mystery boxes
   11:30 goodbye     dialogue first, act the words out, hear-and-answer, structure, 不 changes tone, the wheel
   12:00 twister     four tones as four lines, ears game, pinyin rules, the twister line by line, characters vanish
   review            the day on a map, two teams, match, flash, a day's walk, mixed questions, can-do flowers */
PcaPresent.start({
  covers: { 1: { title: "Cô Vương gặp ai trong văn phòng?" }, 2: { title: "Cả lớp ơi, chào nhau nào!" }, 3: { title: "Trước khi về, nói gì nhỉ?" }, 4: { zh: "妈麻马骂", title: "Một âm ma, bốn nghĩa khác nhau!", say: "妈种麻，我放马。马吃麻，妈骂马。" },
    big: { zh: "你好！再见！", tone: "nǐ hǎo zài jiàn", title: "Đi lại cả một ngày ở trường", sub: "Ôn cả bài 1", say: "你好！" } },
  plan: {
    1: [["生词", "你好 và cách gọi 王老师"], ["课文", "Cô Vương và Tiểu Ngữ chào nhau"], ["语法", "Gọi tên rồi chào, gọi thầy cô theo họ"], ["写字", "Viết 你 và 好"]],
    2: [["生词", "Bảy từ để gọi mọi người trong lớp"], ["语法", "Chọn 你, 您, 你们 hay 大家"], ["课文", "Cả lớp chào nhau"], ["写字", "Viết 老师, 学生 và 您"]],
    3: [["课文", "Cảm ơn và tạm biệt cuối giờ"], ["生词", "谢谢, 不客气, 同学, 再见"], ["语法", "Lời cảm ơn và lời đáp"], ["发音", "Vì sao đọc là bú kèqi"]],
    4: [["声调", "Bốn thanh của âm ma"], ["拼音", "Ghép âm và đặt dấu"], ["绕口令", "Đọc vè, càng lúc càng nhanh"]],
  },
  names: { 1: [["Tên bạn kia", "你好！", "Chào …!"], ["Tên mình", "你好！", "Chào …!"]], 2: [["Tên bạn kia", "你好！", "Chào …!"], ["Họ thầy cô + 老师", "您好！", "Em chào thầy / cô … ạ!"]], 3: [["Tên bạn kia", "谢谢！", "…, cảm ơn bạn!"], ["", "不客气！", "Không có gì!"], ["Tên bạn kia", "再见！", "…, tạm biệt!"]] },
  replies: [["谢谢！", "不客气！", "Không có gì!"], ["同学们，再见！", "老师，再见！", "Em chào thầy / cô ạ!"], ["大家好！", "老师，您好！", "Chúng em chào thầy / cô ạ!"], ["谢谢你们！", "不客气！", "Không có gì!"]],
  teams: ["Đội Đỏ", "Đội Vàng"],
  flow: {
    1: ["cover", "plan", "words:reveal", "dialogue", "structure:1", "structure:2", "build", "structure:3", "write", "roles", "names", "quiz:3", "order:2", "review"],
    2: ["cover", "plan", "words:listen", "missing", "structure:1", "day:1-4", "structure:2", "build", "dialogue", "roles", "write", "names", "mystery", "quiz:4", "review"],
    3: ["cover", "plan", "dialogue", "words:act", "reply", "structure:1", "structure:2", "build", "structure:3", "spin", "order:2", "roles", "write", "names", "quiz:3", "review"],
    4: ["cover", "plan", "tones", "ears:6", "structure", "twister", "words:tone", "write", "quiz:3", "review"],
    big: ["cover", "map", "teams", "match", "flash", "day:4-10", "quiz:5", "cando", "end"],
  },
  end: "Hết một ngày đi học. Hẹn gặp lại ở bài 2!",
});
