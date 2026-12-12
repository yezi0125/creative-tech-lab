// 工作流依赖检查 · Nodewire
area(
  "wf",
  "API 或工作流 JSON",
  `{
 "1":{"class_type":"LoadImage","inputs":{}},
 "2":{"class_type":"ImageScale","inputs":{"image":["1",0]}},
 "3":{"class_type":"PreviewImage","inputs":{"images":["2",0]}},
 "4":{"class_type":"SaveImage","inputs":{"images":["9",0]}}
}`,
  12,
);
fileInput(
  "file",
  "导入工作流",
  ".json",
  async (f) => ($("wf").value = await f.text()),
);
draw = () => {
  let j = JSON.parse(val("wf")),
    nodes = new Map(),
    edges = [];
  function node(id, name) {
    assert(
      id != null && name && !nodes.has(String(id)),
      "缺少类型或节点 ID 重复",
    );
    nodes.set(String(id), String(name));
  }
  if (Array.isArray(j.nodes)) {
    j.nodes.forEach((n) => node(n.id, n.type));
    edges = (j.links || []).map((l) =>
      Array.isArray(l) ? [l[1], l[3]] : [l.origin_id, l.target_id],
    );
  } else
    for (let [k, v] of Object.entries(j)) {
      node(k, v.class_type);
      for (let x of Object.values(v.inputs || {}))
        if (
          Array.isArray(x) &&
          x.length === 2 &&
          Number.isInteger(x[1]) &&
          ["string", "number"].includes(typeof x[0])
        )
          edges.push([x[0], k]);
    }
  assert(nodes.size && nodes.size <= 500, "支持 1–500 个节点");
  let pending = new Set(nodes.keys()),
    layers = [],
    broken = [],
    deps = new Map([...pending].map((x) => [x, new Set()]));
  for (let e of edges) {
    let [a, b] = e.map(String);
    if (!nodes.has(a) || !nodes.has(b)) broken.push([a, b]);
    if (nodes.has(b)) deps.get(b).add(a);
  }
  while (pending.size) {
    let layer = [...pending].filter((x) =>
      [...deps.get(x)].every((y) => nodes.has(y) && !pending.has(y)),
    );
    if (!layer.length) break;
    layers.push(layer);
    layer.forEach((x) => pending.delete(x));
  }
  let cycles = [...pending].filter((k) => {
    let q = new Set(deps.get(k));
    for (let x of q) {
      if (x === k) return true;
      for (let y of deps.get(x) || []) q.add(y);
    }
    return false;
  });
  result = {
    nodes: Object.fromEntries(nodes),
    edges,
    broken,
    cycles,
    layers,
    blocked: [...pending],
  };
  out.innerHTML =
    dark(
      row(
        `<strong>${nodes.size} 个节点</strong>`,
        `${edges.length} 条连接　/　${pending.size} 个阻塞`,
      ) +
        layers
          .map(
            (l, i) =>
              `<p>0${i + 1}　 ${l.map((k) => esc("#" + k + " " + nodes.get(k))).join("　·　")}</p>`,
          )
          .join(""),
    ) +
    box(
      `<b>断边</b>　${esc(broken.map((a) => a.join(" → ")).join("，") || "无")}<br><b>环路节点</b>　${esc(cycles.join(", ") || "无")}`,
    ) +
    table(
      ["ID", "类型", "依赖", "状态"],
      [...nodes].map(([k, v]) => [
        k,
        v,
        [...deps.get(k)].join(", ") || "—",
        pending.has(k) ? "阻塞" : "可排序",
      ]),
    );
};

run();
