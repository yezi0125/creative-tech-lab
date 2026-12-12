// 甜虾提示词实验室 · Promptloom
let opts = {
    主体: ["站台上的纸灯", "山谷中的月亮", "雨夜的旧列车"],
    风格: ["木刻版画", "观念摄影", "纸艺拼贴"],
    构图: ["三分法构图", "对称构图", "右侧大幅留白"],
    光线: ["逆光轮廓", "柔和漫射光", "斜射晨光"],
    色彩: ["深蓝与朱红", "黑白灰阶", "森林绿与琥珀黄"],
  },
  keys = Object.keys(opts),
  seed = 0;
keys.forEach((k, i) => {
  check("l" + i, k + " · 锁定", i < 2);
  field("v" + i, "", opts[k][0]);
  $("v" + i).setAttribute("aria-label", k);
});
action("生成下一组", () => seed++, true);
draw = () => {
  let n = keys.filter((k, i) => !$("l" + i).checked).length;
  let unique = new Set();
  for (let j = 0; j < 3; j++) {
    let p = 0;
    unique.add(
      keys
        .map((k, i) => {
          let v = val("v" + i).trim();
          assert(v, "请填写所有字段");
          if ($("l" + i).checked) return v;
          let pool = [...new Set([v, ...opts[k]])];
          let m = p++;
          return pool[
            (j + seed * (m + 1) + Math.floor(seed / 3 ** m)) % pool.length
          ];
        })
        .join("，"),
    );
  }
  result = [...unique].join("\n\n");
  out.innerHTML =
    dark(
      row(`<strong>${unique.size} 套提示词</strong>`, `${5 - n} 个字段锁定`),
    ) +
    [...unique]
      .map((x, i) =>
        box(
          `<small>CONCEPT　0${i + 1}</small><p style="font-size:19px">${esc(x)}</p>`,
        ),
      )
      .join("");
};

run();
