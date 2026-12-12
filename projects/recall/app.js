// 错题复习盒 · Recall
let cards = [],
  turn = 1,
  reveal = false;
area(
  "list",
  "导入词表 · 正面 | 背面",
  `prototype | 原型
interactive | 互动的
exhibition | 展览
narrative | 叙事
feedback | 反馈`,
  6,
);
function start() {
  let pool = lines(val("list")).map((x) => {
    let [front, back] = x.split("|").map((s) => s.trim());
    assert(front && back, "请用 | 分隔正面和背面");
    return { front, back, box: 0, due: 1 };
  });
  assert(pool.length, "请添加词卡");
  cards = pool;
  turn = 1;
  reveal = false;
}
start();
unbind = true;
action("按词表重新开始", start);
fileInput("load", "恢复进度", ".json", async (f) => {
  let j = JSON.parse(await f.text());
  assert(
    j.cards?.length &&
      Number.isSafeInteger(j.turn) &&
      j.cards.every(
        (x) =>
          typeof x.front === "string" &&
          typeof x.back === "string" &&
          [0, 1, 2, 3].includes(x.box) &&
          Number.isSafeInteger(x.due),
      ),
    "进度格式有误",
  );
  turn = j.turn;
  cards = j.cards;
  reveal = false;
  $("list").value = cards.map((c) => c.front + " | " + c.back).join("\n");
});
draw = () => {
  let queue = cards.filter((c) => c.due <= turn).sort((a, b) => a.box - b.box),
    c = queue[0];
  result = { turn, cards };
  out.innerHTML =
    dark(
      row(`ROUND ${turn}`, `待复习 ${queue.length} / ${cards.length}`) +
        `<div style="text-align:center;padding:46px 0"><strong style="font:38px Georgia">${c ? esc(c.front) : "本轮完成"}</strong><p>${c ? (reveal ? esc(c.back) : "先回想词义，再翻面") : "下一轮将优先复习错题"}</p></div>`,
    ) +
    `<div class="buttons">${!c ? '<button id="next">进入下一轮</button>' : reveal ? '<button id="again">再练</button><button class="hot" id="yes">记住了</button>' : '<button class="hot" id="flip">翻面</button>'}</div>` +
    box(
      [0, 1, 2, 3]
        .map((i) =>
          row(
            ["新词 / 再练", "初识", "熟悉", "巩固"][i],
            cards.filter((x) => x.box === i).length,
          ),
        )
        .join(""),
    );
  function mark(ok) {
    c.box = ok ? Math.min(3, c.box + 1) : 0;
    c.due = turn + [1, 2, 4, 8][c.box];
    reveal = false;
    run();
  }
  if (!c)
    $("next").onclick = () => {
      turn = Math.min(...cards.map((x) => x.due));
      run();
    };
  else if (!reveal)
    $("flip").onclick = () => {
      reveal = true;
      run();
    };
  else {
    $("again").onclick = () => mark(false);
    $("yes").onclick = () => mark(true);
  }
};

run();
