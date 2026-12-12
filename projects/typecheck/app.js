// 文字对比实验室 · Typecheck
field("fg", "文字颜色", "#9876c2", "color");
field("bg", "背景颜色", "#fff3e1", "color");
field("phrase", "预览文字", "从这里开始，一起看见。");
let suggestion;
const rgb = (h) =>
    h
      .slice(1)
      .match(/../g)
      .map((n) => parseInt(n, 16)),
  lum = (c) =>
    rgb(c)
      .map((x) => x / 255)
      .reduce(
        (s, x, i) =>
          s +
          [0.2126, 0.7152, 0.0722][i] *
            (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4),
        0,
      );
function ratio(x, y) {
  let a = lum(x),
    b = lum(y);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}
action("采用普通文字 AA 建议色", () => ($("fg").value = suggestion), true);
draw = () => {
  let f = val("fg"),
    b = val("bg"),
    r = ratio(f, b);
  outer: for (let i = 0; i <= 255; i++)
    for (let end of [0, 255]) {
      let c =
        "#" +
        rgb(f)
          .map((x) =>
            Math.round(x + ((end - x) * i) / 255)
              .toString(16)
              .padStart(2, "0"),
          )
          .join("");
      if (ratio(c, b) >= 4.5) {
        suggestion = c;
        break outer;
      }
    }
  out.innerHTML =
    `<div style="padding:45px 6%;background:${b};color:${f};border-radius:12px"><strong style="font-size:clamp(27px,4vw,56px)">Aa 字</strong><br>${esc(val("phrase"))}</div>` +
    dark(row(`<strong>${r.toFixed(3)} : 1</strong>`, f + " / " + b)) +
    table(
      ["文字级别", "AA", "AAA"],
      [
        ["普通文字", r >= 4.5 ? "通过" : "未通过", r >= 7 ? "通过" : "未通过"],
        ["大号文字", r >= 3 ? "通过" : "未通过", r >= 4.5 ? "通过" : "未通过"],
      ],
    ) +
    box(
      `沿黑白方向试色　<b>${suggestion}</b>　(${ratio(suggestion, b).toFixed(3)} : 1)`,
    );
  result = `.preview {\n  color: ${f};\n  background-color: ${b};\n}\n/* AA foreground suggestion: ${suggestion} */`;
};

run();
