// 故事分镜台 · Shotline
area(
  "story",
  "剧本 · 每行一个镜头，可指定景别",
  `远景，夜雨中的站台，最后一盏灯亮起。
女孩推开车门，雨声忽然消失。
特写，一张车票慢慢浮出字迹。
列车员：“你想在哪一站醒来？”
她转身望向车窗外的自己。`,
  9,
);
range("speed", "对白速度 · 字 / 秒", 4, 2, 8);
select("fps", "项目帧率", ["24", "25", "30", "60"]);
draw = () => {
  let t = 0,
    s = lines(val("story"));
  assert(s.length && s.length <= 200, "请输入 1–200 行剧本");
  let shots = s.map((x, i) => {
    let size =
        x.match(/大特写|特写|近景|中景|全景|远景/)?.[0] ||
        (/手指|字迹|眼睛/.test(x)
          ? "特写"
          : /望|说|[：:]/.test(x)
            ? "近景"
            : "中景"),
      words = x.match(/[“"]([^”"]+)[”"]/)?.[1],
      d = Math.ceil(
        (words
          ? 1 + [...words].length / num("speed")
          : Math.max(2, Math.sqrt(x.length) * 0.94)) * num("fps"),
      ),
      move = /推开|走|跑|转身/.test(x)
        ? "跟拍"
        : /浮出|靠近/.test(x)
          ? "缓推"
          : "固定",
      start = t;
    t += d;
    return [i + 1, size, move, start, d, x];
  });
  let f = num("fps");
  out.innerHTML =
    dark(
      row(
        `<strong>${(t / f).toFixed(2)} s</strong>`,
        `${t} FRAMES　/　${shots.length} SHOTS`,
      ) +
        `<div style="display:flex;gap:2px;margin-top:24px;overflow:hidden">${shots.map(([i, size, , , d]) => `<div style="width:${(100 * d) / t}%;min-width:0;overflow:hidden;background:hsl(${208 + i * 13} 70% 70%);color:#171b28;padding:14px 0;text-align:center;border-radius:4px">${i}<br>${size}</div>`).join("")}</div>`,
    ) +
    box(`对白 ${num("speed")} 字 / 秒　·　${f} fps　·　起点按帧对齐`) +
    table(
      ["镜号", "景别", "运动", "起点 / s", "时长 / s"],
      shots.map(([i, z, m, a, d]) => [
        i,
        z,
        m,
        (a / f).toFixed(2),
        (d / f).toFixed(2),
      ]),
    );
  result = csv([
    ["镜号", "景别", "运动", "起始帧", "帧数", "剧本", "帧率"],
    ...shots.map((a) => [...a, f]),
  ]);
};

run();
