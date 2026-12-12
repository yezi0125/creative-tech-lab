// 字幕校时器 · Cuecheck
area(
  "subs",
  "SRT 字幕",
  `1
00:00:00,300 --> 00:00:02,800
你想在哪一站醒来？

2
00:00:02,500 --> 00:00:03,000
等天亮的那一站。

3
00:00:04,000 --> 00:00:06,300
我会记得叫醒你。`,
  10,
);
field("offset", "整体偏移 · 毫秒", 0, "number");
range("limit", "每秒字符上限", 10, 2, 25);
check("fix", "自动缩短上一条来消除重叠", false);
fileInput(
  "input",
  "打开字幕文件",
  ".srt",
  async (f) => ($("subs").value = await f.text()),
);
function time(t) {
  return new Date(t).toISOString().slice(11, 23).replace(".", ",");
}
draw = () => {
  let a = val("subs")
    .trim()
    .split(/\r?\n\s*\r?\n/)
    .map((block, i) => {
      let l = lines(block);
      if (/^\d+$/.test(l[0])) l.shift();
      let pair = (l.shift() || "").split(/\s*-->\s*/);
      assert(pair.length === 2 && l.length, `第 ${i + 1} 段缺少时间或正文`);
      let [s, e] = pair.map((v) => {
        assert(
          /^\d\d:[0-5]\d:[0-5]\d[,.]\d{3}$/.test(v),
          "时间格式应为 00:00:00,000",
        );
        return (
          Math.round(num("offset")) +
          v
            .split(/[:,.]/)
            .reduce((n, x, j) => n * [1, 60, 60, 1000][j] + Number(x), 0)
        );
      });
      return { s, e, text: l.join("\n") };
    })
    .sort((a, b) => a.s - b.s);
  let invalid = false,
    rows = a.map((r, i) => {
      let w = [];
      if (r.s < 0) {
        r.s = 0;
        w.push("已截到零点");
      }
      if (a[i + 1] && r.e > a[i + 1].s) {
        if ($("fix").checked) {
          r.e = a[i + 1].s;
          w.push("已缩短");
        } else w.push("时间重叠");
      }
      if (r.s >= r.e || r.e >= 86400000) {
        invalid = true;
        w.push("超界或无时长");
      } else if (
        (r.text.replace(/\s/g, "").length * 1000) / (r.e - r.s) >
        num("limit")
      )
        w.push("过快");
      return [i + 1, (r.s / 1000).toFixed(2), r.text, w.join(" · ") || "正常"];
    });
  out.innerHTML =
    dark(
      row(
        `<strong>${a.length} 条字幕</strong>`,
        `${num("limit")} CPS　/　${rows.filter((r) => r[3] !== "正常").length} 条提示`,
      ),
    ) + table(["#", "秒", "对白", "检查"], rows);
  if (invalid) hint.textContent = "请将时间控制在同一天内并确保每段有正时长。";
  else
    result = a
      .map((r, i) => `${i + 1}\n${time(r.s)} --> ${time(r.e)}\n${r.text}\n`)
      .join("\n");
};

run();
