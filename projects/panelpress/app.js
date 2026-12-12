// 漫画拼版工坊 · Panelpress
select("layout", "分格比例", ["横向主格", "纵向主格", "四格均分"]);
range("gap", "留白宽度", 20, 0, 75);
check("flip", "从右向左阅读", false);
let imgs = [],
  idx = 0;
fileInput(
  "pic",
  "导入所选格图片",
  "image/*",
  async (f) => (imgs[idx] = await picture(f)),
);
action("移除本格图片", () => (imgs[idx] = null));
draw = () => {
  let c = canvas(1200, 1500),
    ctx = c.getContext("2d"),
    gap = num("gap"),
    mode = $("layout").selectedIndex,
    rects = [
      [
        [0, 0, 1, 0.56],
        [0, 0.56, 0.5, 0.44],
        [0.5, 0.56, 0.5, 0.44],
      ],
      [
        [0, 0, 0.6, 1],
        [0.6, 0, 0.4, 0.5],
        [0.6, 0.5, 0.4, 0.5],
      ],
      [
        [0, 0, 0.5, 0.5],
        [0.5, 0, 0.5, 0.5],
        [0, 0.5, 0.5, 0.5],
        [0.5, 0.5, 0.5, 0.5],
      ],
    ][mode];
  idx = Math.min(idx, rects.length - 1);
  ctx.fillStyle = "#fffdf7";
  ctx.fillRect(0, 0, 1200, 1500);
  let cells = rects.map(([x, y, w, h], j) => {
    if ($("flip").checked) x = 1 - x - w;
    x = x * (1200 - gap) + gap;
    y = y * (1500 - gap) + gap;
    w = w * (1200 - gap) - gap;
    h = h * (1500 - gap) - gap;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    let im = imgs[j];
    if (im) {
      let s = Math.max(w / im.width, h / im.height);
      ctx.drawImage(
        im,
        x + (w - s * im.width) / 2,
        y + (h - s * im.height) / 2,
        s * im.width,
        s * im.height,
      );
    } else {
      ctx.fillStyle = ["#f2644d", "#25375b", "#9bcac3", "#f4b668"][j];
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#fff3d8";
      ctx.beginPath();
      ctx.arc(x + w * 0.66, y + h * 0.35, Math.min(w, h) * 0.24, 0, 7);
      ctx.fill();
      ctx.fillStyle = "#1e2234";
      for (let i = 0; i < 24; i++)
        ctx.fillRect(
          x + (i * w) / 24,
          y + h * (0.48 + ((i * (j + 3)) % 11) / 35),
          w / 24 + 2,
          h,
        );
      ctx.font = "bold 55px sans-serif";
      ctx.fillStyle = "white";
      ctx.fillText("0" + (j + 1), x + 35, y + 76);
    }
    ctx.restore();
    return [x, y, w, h];
  });
  out.innerHTML = row(`<b>当前选中　第 ${idx + 1} 格</b>`, "1200 × 1500 px");
  c.style.cssText = "width:380px;cursor:pointer;margin-top:12px";
  out.append(c);
  c.onclick = (e) => {
    let i = cells.findIndex(([x, y, w, h]) => {
      let a = (e.offsetX / c.clientWidth) * 1200,
        b = (e.offsetY / c.clientHeight) * 1500;
      return a >= x && a < x + w && b >= y && b < y + h;
    });
    if (i >= 0) {
      idx = i;
      run();
    }
  };
  result = c;
};

run();
