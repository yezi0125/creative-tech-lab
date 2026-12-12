// 产品留存分析 · Cohort
let sample = [];
for (let i = 0; i < 30; i++) {
  let day = 1 + (i % 5);
  for (let d of [0, 1, 3, 7])
    if (day + d <= 10 && (!d || (i * 7 + d * 3) % 13 < 10 - d))
      sample.push(`P${i + 1},2026-11-${String(day + d).padStart(2, "0")}`);
}
field("cut", "统计截止日", "2026-11-10", "date");
area("events", "匿名用户 ID,日期 · 每行一次访问", sample.join("\n"), 9);
fileInput(
  "import",
  "导入两列 CSV（无表头）",
  ".csv",
  async (f) => ($("events").value = await f.text()),
);
const date = (n) => new Date(n * 864e5).toISOString().slice(0, 10);
function day(s) {
  let n = Date.parse(s) / 864e5;
  assert(Number.isInteger(n) && date(n) === s, "请使用有效日期 YYYY-MM-DD");
  return n;
}
draw = () => {
  let end = day(val("cut")),
    users = new Map(),
    groups = new Map();
  for (let row of lines(val("events"))) {
    let a = row
      .replace("，", ",")
      .split(",")
      .map((s) => s.trim());
    assert(a.length === 2 && a[0], "需要两列，用户 ID 和日期");
    let d = day(a[1]);
    if (d > end) continue;
    if (!users.has(a[0])) users.set(a[0], new Set());
    users.get(a[0]).add(d);
  }
  assert(users.size, "截止日以前没有事件");
  for (let dates of users.values()) {
    let first = Math.min(...dates);
    if (!groups.has(first)) groups.set(first, []);
    groups.get(first).push(dates);
  }
  let rows = [...groups]
    .sort((a, b) => a[0] - b[0])
    .map(([d, u]) => [
      date(d),
      u.length,
      ...[1, 3, 7].map((i) =>
        d + i > end ? null : u.filter((x) => x.has(d + i)).length / u.length,
      ),
    ]);
  let head = ["首次访问", "人数", "D1", "D3", "D7"],
    pct = (x) => (x === null ? "—" : (x * 100).toFixed(1) + "%");
  result = csv([
    head,
    ...rows.map(([d, n, ...a]) => [
      d,
      n,
      ...a.map((x) => (x === null ? "" : pct(x))),
    ]),
  ]);
  out.innerHTML =
    dark(
      row(
        `<strong>${users.size} 位用户</strong>`,
        `${groups.size} 个分群 · ${val("cut")}`,
      ),
    ) +
    `<div><table><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr>${rows.map(([d, n, ...a]) => `<tr><td>${d}</td><td>${n}</td>${a.map((x) => `<td style="background:rgba(105,84,217,${x === null ? 0 : 0.07 + 0.55 * x});text-align:center;border:3px solid white;padding:18px 0">${pct(x)}</td>`).join("")}</tr>`).join("")}</table></div>` +
    box("— 表示尚未到观察日。每个用户同一天重复访问只计一次。");
};

run();
