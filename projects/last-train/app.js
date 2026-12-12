// 失物列车 · Last Train
let map = {
  start: [
    "23:57",
    "末班车没有司机。衣袋里有一张明天的车票，背面写着你的笔迹。「别让她下车。」",
    ["把票藏进袖口", "window"],
    ["把票交给查票员", "desk"],
  ],
  window: [
    "23:58",
    "车窗上映出两个你。年幼的那个举起车票，发出无声的请求。",
    ["贴近玻璃，和她对齐", "home"],
    ["撕掉车票", "loop"],
  ],
  desk: [
    "23:59",
    "查票员把票翻过来。背面变成了另一行字。「我可以自己回家了。」",
    ["拉开车门", "dawn"],
    ["请求再坐一站", "loop"],
  ],
  home: [
    "00:00",
    "玻璃渐渐变暖。你终于想起，小时候走丢的那个晚上，有个陌生人牵住了你的手。",
    "回声",
  ],
  dawn: [
    "00:01",
    "她走进第一缕天光，没有回头。你的掌心多了一枚小小的、已经停走的手表。",
    "放晴",
  ],
  loop: [
    "23:57",
    "列车广播响了。「失物招领，一张明天的车票。」这一次，你站在了窗外。",
    "环线",
  ],
};
let history = ["start"],
  choices = [],
  unlocked = new Set();
action("撤回选择", () => {
  if (history.length > 1) {
    history.pop();
    choices.pop();
  }
});
action("再次乘车", () => {
  history = ["start"];
  choices = [];
});
draw = () => {
  let [time, line, ...opts] = map[history.at(-1)],
    end = typeof opts[0] === "string";
  if (end) unlocked.add(opts[0]);
  controls.innerHTML = `<h2>行程记录</h2>${history.map((x, i) => `<p>${map[x][0]}　${choices[i] || "当前位置"}</p>`).join("")}<hr><p>已发现结局　${unlocked.size} / 3</p>${bar((unlocked.size / 3) * 100)}${[...unlocked].join(" · ")}`;
  out.innerHTML = `<div style="background:linear-gradient(160deg,#131c3d,#524485 65%,#da8c74);color:white;padding:7%;border-radius:14px"><small>PLATFORM 09　/　${time}</small><svg viewBox="0 0 600 180"><circle cx="420" cy="60" r="43" fill="#ffdfb1"/>${Array.from({ length: 34 }, (_, i) => `<rect x="${i * 19}" y="${78 + ((i * 79) % 70)}" width="18" height="106" fill="#202344"/>`).join("")}<path d="M0 146L600 131V180H0" fill="#141932"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${i * 61}" y="151" width="43" height="16" fill="${i === 4 ? "#fff2bd" : "#626b98"}"/>`).join("")}</svg><h2 style="font-size:22px;margin:26px 0">${line}</h2>${end ? "终章　/　" + opts[0] : opts.map((a, i) => `<button style="display:block;background:#151b3977;margin-top:9px;width:100%">${a[0]}</button>`).join("")}</div>`;
  out.querySelectorAll("button").forEach(
    (b, i) =>
      (b.onclick = () => {
        choices.push(opts[i][0]);
        history.push(opts[i][1]);
        run();
      }),
  );
  result = history
    .map(
      (x, i) =>
        map[x][0] +
        " " +
        map[x][1] +
        "\n" +
        (choices[i] || (end ? opts[0] : "未完")),
    )
    .join("\n\n");
};

run();
