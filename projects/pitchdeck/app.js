// 展会英语演练 · Pitchdeck
let prompts = [
  [
    "What is Baicao about?",
    "介绍作品形式和文化灵感",
    ["visual novel|interactive story", "Miao"],
    "It’s an interactive visual novel inspired by Miao culture in China.",
  ],
  [
    "Can I try it here?",
    "邀请观众扫码试玩",
    ["scan", "QR code", "play|try"],
    "You can scan this QR code to play.",
  ],
  [
    "Do my choices matter?",
    "解释分支如何变化",
    ["choice|choices|choose", "change|changes|affect", "story|ending|route"],
    "Your choices change the route through the story.",
  ],
  [
    "What should I do first?",
    "引导观众从角色开始",
    ["select|choose|pick", "character", "start|begin"],
    "Pick a character to start your journey.",
  ],
];
let i = 0,
  ans = ["It’s an interactive visual novel.", "", "", ""],
  show = false;
area("response", "你的英文回答", ans[0], 5);
action("上一题", () => move(-1));
action("下一题", () => move(1), true);
action("查看 / 收起示范", () => (show = !show));
function move(n) {
  i = (i + n + prompts.length) % prompts.length;
  $("response").value = ans[i];
  show = false;
}
draw = () => {
  ans[i] = val("response");
  let [q, h, terms, example] = prompts[i],
    hit = terms.map((r) => new RegExp("\\b(" + r + ")\\b", "i").test(ans[i])),
    ok = hit.filter(Boolean).length;
  out.innerHTML =
    dark(
      `<small>BOOTH TALK　/　0${i + 1} OF 04</small><h2 style="font:34px Georgia;margin-top:24px">${q}</h2><p>${h}</p>`,
    ) +
    box(
      row("要点覆盖", `${ok} / ${terms.length}`) +
        bar((ok / terms.length) * 100) +
        terms
          .map(
            (r, j) =>
              `<p>${hit[j] ? "✓ 已出现" : "○ 可补充"}　${r.replaceAll("|", " / ")}</p>`,
          )
          .join(""),
    ) +
    (show ? box(example) : "");
  result = prompts
    .map(
      ([q, , , ex], j) => q + "\n" + (ans[j] || "尚未回答") + "\n示范　" + ex,
    )
    .join("\n\n");
};

run();
