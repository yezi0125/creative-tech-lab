// 无障碍路线沙盘 · Walkway
let W = 12,
  H = 8,
  M = Array.from({ length: W * H }, (_, i) =>
    i % W === 5 && i !== 89
      ? i === 41
        ? 2
        : 1
      : [14, 15, 16, 30, 31, 32, 56, 68, 63, 64, 74, 75].includes(i)
        ? 1
        : 0,
  ),
  start = 37,
  end = 46;
select("tool", "点击网格绘制", ["障碍", "台阶", "通道", "入口", "展位"]);
check("avoid", "避开台阶");
add('<p class="hint">深色表示障碍，黄色表示台阶。入口与展位必须分开。</p>');
action("清空地图", () => M.fill(0));
function route(avoid) {
  let q = [start],
    prev = new Map([[start, null]]);
  for (let x of q) {
    if (x === end) {
      let p = [];
      while (x != null) {
        p.unshift(x);
        x = prev.get(x);
      }
      return p;
    }
    for (let y of [x - 1, x + 1, x - W, x + W])
      if (
        y >= 0 &&
        y < M.length &&
        !prev.has(y) &&
        Math.abs((y % W) - (x % W)) <= 1 &&
        M[y] !== 1 &&
        (!avoid || !M[y])
      ) {
        q.push(y);
        prev.set(y, x);
      }
  }
  return [];
}
draw = () => {
  let normal = route(false),
    accessible = route(true),
    p = $("avoid").checked ? accessible : normal,
    dist = (x) => (x.length ? x.length - 1 + " 步" : "不通");
  result = {
    width: W,
    height: H,
    start,
    end,
    legend: ["通道", "障碍", "台阶"],
    map: M,
    normal,
    accessible,
  };
  out.innerHTML =
    dark(
      row(
        `<strong>${dist(p)}</strong>`,
        p === normal ? "常规路线" : "无台阶路线",
      ),
    ) +
    `<div style="display:grid;grid-template-columns:repeat(12,1fr);gap:4px">${M.map((v, i) => `<button aria-label="格 ${i}" style="padding:0;border:none;aspect-ratio:1;border-radius:5px;font-size:13px;color:${i === start || i === end ? "white" : "#252533"};background:${i === start || i === end ? "#44398c" : v === 2 ? "#ffc56f" : v ? "#292b41" : p.includes(i) ? "#92dfc8" : "#eeeff4"}">${i === start ? "入" : i === end ? "展" : v === 2 ? "≡" : p.includes(i) ? "·" : ""}</button>`).join("")}</div>` +
    box(row("普通通道", dist(normal)) + row("避开台阶", dist(accessible)));
  out.querySelectorAll("button").forEach(
    (b, i) =>
      (b.onclick = () => {
        let t = $("tool").selectedIndex;
        if (i === start || i === end) return;
        if (t === 3) start = i;
        if (t === 4) end = i;
        M[i] = [1, 2, 0, 0, 0][t];
        run();
      }),
  );
};

run();
