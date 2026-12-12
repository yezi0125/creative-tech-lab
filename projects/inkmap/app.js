// 剧情分支体检 · Inkmap
area(
  "graph",
  "章节 > 可选去向（逗号分隔）",
  `寨门 > 对歌, 渡口
对歌 > 山顶, 渡口
渡口 > 雾桥
雾桥 > 渡口
山顶 >
旧巷 > 银铺`,
  8,
);
let path = [];
action("回到起点", () => (path = []));
draw = () => {
  let g = new Map();
  for (let line of lines(val("graph"))) {
    let a = line.split(">").map((s) => s.trim());
    assert(
      a.length === 2 && a[0] && !g.has(a[0]),
      "每行需有一个 > 且章节名唯一",
    );
    g.set(a[0], [
      ...new Set(
        a[1]
          .split(/[,，]/)
          .map((s) => s.trim())
          .filter(Boolean),
      ),
    ]);
  }
  let keys = [...g.keys()];
  assert(keys.length && keys.length <= 100, "支持 1–100 个章节");
  let rev = new Map(keys.map((x) => [x, []])),
    broken = [];
  for (let [x, ys] of g)
    for (let y of ys)
      rev.has(y) ? rev.get(y).push(x) : broken.push(x + " → " + y);
  function reach(src, map) {
    let seen = new Set(src);
    for (let x of seen)
      for (let y of map.get(x) || []) if (map.has(y)) seen.add(y);
    return seen;
  }
  let seen = reach([keys[0]], g),
    ends = keys.filter((x) => !g.get(x).length),
    live = reach(ends, rev);
  if (
    !path.length ||
    path[0] !== keys[0] ||
    path.some((x, i) => !g.has(x) || (i && !g.get(path[i - 1]).includes(x)))
  )
    path = [keys[0]];
  let cur = path.at(-1),
    options = g.get(cur).filter((x) => g.has(x));
  let lost = keys.filter((x) => !seen.has(x)),
    traps = [...seen].filter((x) => !live.has(x));
  // Lay out short stories by minimum distance from the entry, with unreachable scenes in the last column.
  function diagram() {
    if (keys.length > 14) return "";
    const depths = new Map([[keys[0], 0]]);
    for (const [x, d] of depths)
      for (const y of g.get(x))
        if (g.has(y) && !depths.has(y)) depths.set(y, d + 1);
    const buckets = [];
    for (const [x, d] of depths) (buckets[d] ??= []).push(x);
    if (lost.length) buckets.push(lost);
    const h = Math.max(
        180,
        Math.max(...buckets.map((a) => a.length)) * 76 + 45,
      ),
      w = Math.max(500, buckets.length * 155);
    let points = new Map(),
      nodes = "",
      links = "";
    buckets.forEach((group, i) =>
      group.forEach((x, j) => {
        let cx = ((i + 0.5) * w) / buckets.length,
          cy = ((j + 0.5) * h) / group.length;
        points.set(x, [cx, cy]);
        let color =
          x === cur
            ? "#ad3929"
            : !seen.has(x)
              ? "#696f7a"
              : !live.has(x)
                ? "#f3b979"
                : "#bee6d9";
        nodes +=
          '<g transform="translate(' +
          cx +
          " " +
          cy +
          ')"><rect x="-52" y="-19" rx="9" width="104" height="38" fill="' +
          color +
          '"/><text y="5" text-anchor="middle" fill="' +
          (x === cur || !seen.has(x) ? "white" : "#192438") +
          '" font-size="15">' +
          esc([...x].slice(0, 6).join("")) +
          "</text></g>";
      }),
    );
    for (let [x, ys] of g)
      for (let y of ys)
        if (points.has(y)) {
          let [a, b] = points.get(x),
            [c, d] = points.get(y);
          let line =
            c > a
              ? "M" +
                (a + 52) +
                " " +
                b +
                " C" +
                (a + c) / 2 +
                " " +
                b +
                " " +
                (a + c) / 2 +
                " " +
                d +
                " " +
                (c - 56) +
                " " +
                d
              : "M" +
                a +
                " " +
                (b - 19) +
                " Q" +
                ((a + c) / 2 + 45) +
                " " +
                (Math.min(b, d) - 62) +
                " " +
                (c + 10) +
                " " +
                (d - 23);
          links +=
            '<path d="' +
            line +
            '" marker-end="url(#arrow)" stroke="#818696" stroke-width="2" fill="none"/>';
        }
    return (
      '<svg viewBox="0 0 ' +
      w +
      " " +
      h +
      '"><defs><marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6Z" fill="#818696"/></marker></defs>' +
      links +
      nodes +
      "</svg>"
    );
  }

  result = { graph: Object.fromEntries(g), broken, lost, traps, path };
  out.innerHTML =
    dark(
      row(
        `<strong>${seen.size} / ${g.size} 可达</strong>`,
        `${ends.length} 个结局`,
      ) +
        `<p>${esc(path.join("　→　"))}</p><div class="buttons">${options.map((x, i) => `<button style="color:#181826" data-i="${i}">${esc(x)} ↗</button>`).join("") || (ends.includes(cur) ? "抵达结局" : "无有效选项")}</div>`,
    ) +
    diagram() +
    [
      ["断开连接", broken],
      ["孤立章节", lost],
      ["从起点可达但无法结束", traps],
    ]
      .map(([k, v]) => box(row(k, `<b>${esc(v.join("、") || "无")}</b>`)))
      .join("") +
    table(
      ["章节", "去向"],
      [...g].map(([x, ys]) => [x, ys.join(" / ") || "结局"]),
    );
  out.querySelectorAll("button").forEach(
    (b) =>
      (b.onclick = () => {
        path.push(options[b.dataset.i]);
        run();
      }),
  );
};

run();
