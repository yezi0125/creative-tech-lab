// 模型输出评测台 · Promptbench
area(
  "rules",
  "规则 · 每行一项，+ 必含 / - 禁用",
  `+ 银饰
+ 对歌
+ 扫码
- 保证`,
  4,
);
area("a", "版本 A", "体验苗寨银饰，保证你会喜欢这个故事。", 3);
area("b", "版本 B", "跟随银饰的线索，在篝火边对歌。", 3);
check("case", "忽略英文大小写");
draw = () => {
  let norm = (x) => ($("case").checked ? x.toLowerCase() : x),
    rules = lines(val("rules"));
  assert(
    rules.length && rules.every((r) => /^[+-]\s*\S/.test(r)),
    "规则需要以 + 或 - 开头",
  );
  let tests = rules.map((r) => {
    let test = (id) =>
      norm(val(id)).includes(norm(r.slice(1).trim())) === (r[0] === "+");
    return { rule: r, A: test("a"), B: test("b") };
  });
  let score = (k) => (tests.filter((t) => t[k]).length / tests.length) * 100;
  result = {
    tests,
    inputs: [val("a"), val("b")],
    ignoreCase: $("case").checked,
    scoreA: score("A"),
    scoreB: score("B"),
  };
  out.innerHTML =
    `<div class="grid">${["A", "B"].map((k) => dark(`<small>VERSION ${k}</small><p><strong>${score(k).toFixed(1)}%</strong></p>${bar(score(k))}`)).join("")}</div>` +
    box(
      row(
        "通过率变化",
        `<b>${(score("B") - score("A")).toFixed(1)} 个百分点</b>`,
      ),
    ) +
    table(
      ["断言", "A", "B", "变化"],
      tests.map((t) => [
        t.rule,
        t.A ? "通过" : "失败",
        t.B ? "通过" : "失败",
        t.A === t.B ? "—" : t.B ? "修复" : "退步",
      ]),
    );
};

run();
