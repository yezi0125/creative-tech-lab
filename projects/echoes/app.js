// 用户访谈编码台 · Echoes
area(
  "rules",
  "主题 = 关键词，用逗号分隔",
  `引导 = 不知道,入口,提示
性能 = 卡顿,慢,延迟
内容 = 对歌,故事,结局
分享 = 保存,转发,分享`,
  5,
);
area(
  "raw",
  "访谈原话 · 每行一条",
  `进入故事后，不知道在哪里点对歌。
打开入口有点慢，能增加提示吗？
想保存结局卡片发给朋友。
滑动时有卡顿。
希望故事再长一点，能转发到群聊。
角色的银饰很漂亮。`,
  8,
);
draw = () => {
  let rules = lines(val("rules")).map((r) => {
    let [k, s] = r.split("=").map((x) => x.trim()),
      arr = s
        ?.split(/[,，]/)
        .map((x) => x.trim())
        .filter(Boolean);
    assert(k && arr?.length, "请用 主题 = 关键词 的格式");
    return { k, arr };
  });
  assert(
    rules.length &&
      rules.length <= 25 &&
      new Set(rules.map((x) => x.k)).size === rules.length,
    "需要 1–25 个不同主题",
  );
  let rows = lines(val("raw")).map((text) => ({
    text,
    tags: rules
      .filter((x) =>
        x.arr.some((w) => text.toLowerCase().includes(w.toLowerCase())),
      )
      .map((x) => x.k),
  }));
  assert(rows.length, "请粘贴访谈原话");
  let topics = rules
      .map(({ k }) => [k, rows.filter((r) => r.tags.includes(k)).length])
      .sort((a, b) => b[1] - a[1]),
    pairs = [];
  topics.forEach(([k], i) =>
    topics.slice(i + 1).forEach(([v]) => {
      let n = rows.filter(
        (x) => x.tags.includes(k) && x.tags.includes(v),
      ).length;
      if (n) pairs.push([k, v, n]);
    }),
  );
  pairs.sort((a, b) => b[2] - a[2]);
  result = { rules, rows, topics, pairs };
  out.innerHTML =
    dark(
      row(
        `<strong>${rows.length} 条反馈</strong>`,
        `${rows.filter((r) => !r.tags.length).length} 条未归类`,
      ) +
        topics
          .map(([k, n]) => row(esc(k), n) + bar((n / rows.length) * 100))
          .join(""),
    ) +
    box(
      "高频共现　" +
        (pairs
          .slice(0, 3)
          .map(([a, b, n]) => `${esc(a)} × ${esc(b)} (${n})`)
          .join("　") || "无"),
    ) +
    table(
      ["原话", "主题"],
      rows.map((r) => [r.text, r.tags.join(" / ") || "未归类"]),
    );
};

run();
