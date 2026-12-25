/* YCT 4 Lesson 7, games of this unit: the bus route with five stops near and far (book pages 33 and 34), and the pattern rows of the book (page 36) */
(() => {
  PcaYct.badge = '<svg class="flower" viewBox="0 0 48 48" aria-hidden="true"><circle class="o" cx="24" cy="20" r="15"/><path class="c" d="M24 35v11M17 17h14v7H17zM19 27v2M29 27v2"/></svg>';
  PcaYct.widget("route", { zh: "远不远？", vi: "Xa hay gần?", cls: "on-pale", note: "Chạm vào một bến. Xe buýt chạy tới đó và nói xa hay gần.",
    mount(el, { K, rich, zh, src, $, $$ }) {
      const S = [["我家", "Nhà tớ", "p-home", null], ["车站", "Bến xe", "w-chezhan", ["车站就在旁边。", "Bến xe ngay bên cạnh."]], ["我的学校", "Trường tớ", "p-school", ["我的学校很近。", "Trường tớ rất gần."]], ["哥哥的学校", "Trường của anh", "p-bigschool", ["哥哥的学校有一点儿远。", "Trường của anh hơi xa."]], ["动物园", "Sở thú", "w-zoo", ["动物园有一点儿远，你可以坐公共汽车。", "Sở thú hơi xa, bạn có thể đi xe buýt."]]];
      let at = 0;
      el.innerHTML = `<div class="rt" style="--n:${S.length}"><div class="rt-line"><span class="rt-bus" aria-hidden="true"><img src="${src("w-bus")}" alt=""></span></div><ol class="rt-road">${S.map(([z, v, p], i) => `<li><button type="button" data-stop="${i}" aria-pressed="${i === 0}"><img src="${src(p)}" alt=""><b>${zh(z)}</b><small>${v}</small></button></li>`).join("")}</ol><div class="rt-say" aria-live="polite"></div></div>`;
      const show = () => { $(".rt", el).style.setProperty("--at", at); $$("[data-stop]", el).forEach((b, i) => b.setAttribute("aria-pressed", String(i === at))); const s = S[at][3];
        $(".rt-say", el).innerHTML = s ? `<button type="button" data-say="${s[0]}">${rich(s[0])}<small>${s[1]}</small></button>` : "<p>Xe buýt đang đỗ trước nhà. Chạm vào một bến để chạy nhé!</p>"; };
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-stop]"); if (!b) return; at = +b.dataset.stop; show(); const s = S[at][3]; if (s) K.say(s[0]); });
      show();
    } });
  PcaYct.widget("pattern", { zh: "找一找", vi: "Tìm quy luật", cls: "on-main", note: "Mỗi hàng tranh xếp theo một quy luật. Chọn A, B, C hay D cho ô dấu hỏi, rồi đọc to cả hàng.",
    mount(el, { K, rich, zh, src, $ }) {
      const T = { bus: ["公共汽车", "xe buýt", "w-bus"], zoo: ["动物园", "sở thú", "w-zoo"], stop: ["车站", "bến xe", "w-chezhan"], kai: ["开", "lái xe", "w-kai"], lu: ["路", "con đường", "w-lu"], dui: ["对", "đúng", "w-dui"] };
      const O = ["stop", "lu", "bus", "kai"], R = [[["bus", "zoo", "stop", "bus", "zoo"], "stop"], [["zoo", "stop", "bus", "zoo", "stop"], "bus"], [["stop", "kai", "stop", "kai", "stop"], "kai"], [["dui", "lu", "dui", "lu", "dui"], "lu"]];
      let r = 0, done = false;
      const tile = (k, cls = "") => `<li class="${cls}"><img src="${src(T[k][2])}" alt=""><b>${zh(T[k][0])}</b></li>`, whole = () => `${[...R[r][0], R[r][1]].map((k) => T[k][0]).join("，")}。`;
      const draw = () => { el.innerHTML = `<div class="pt"><p class="pt-n">Hàng ${r + 1} / ${R.length}</p><ol class="pt-row">${R[r][0].map((k) => tile(k)).join("")}${done ? tile(R[r][1], "is-in") : '<li class="pt-q" aria-label="Ô dấu hỏi">?</li>'}</ol>
        <div class="pt-opts">${O.map((k, i) => `<button type="button" data-o="${k}"${done ? " disabled" : ""}><span>${"ABCD"[i]}</span><img src="${src(T[k][2])}" alt=""><b>${zh(T[k][0])}</b></button>`).join("")}</div>
        <div class="pt-say" aria-live="polite">${done ? `<button type="button" data-say="${whole()}">${rich(whole())}</button><button type="button" class="btn btn-a" data-next>${r < R.length - 1 ? "Hàng tiếp" : "Chơi lại"}</button>` : ""}</div></div>`; };
      el.addEventListener("click", (e) => { const o = e.target.closest("[data-o]");
        if (o) { if (o.dataset.o === R[r][1]) { done = true; draw(); K.say(whole()); } else { o.disabled = true; o.classList.add("is-wrong"); K.say("不对"); } return; }
        if (e.target.closest("[data-next]")) { r = (r + 1) % R.length; done = false; draw(); const f = $("[data-o]", el); if (f) f.focus({ preventScroll: true }); } });
      draw();
    } });
})();
