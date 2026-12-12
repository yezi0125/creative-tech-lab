// 影像取色室 · Chromafield
let img = canvas(720, 330),
  g = img.getContext("2d");
g.fillStyle = "#f3c595";
g.fillRect(0, 0, 720, 330);
g.fillStyle = "#e86446";
g.beginPath();
g.arc(510, 130, 99, 0, 7);
g.fill();
["#ba7566", "#3e6c76", "#1e3445"].forEach((co, i) => {
  g.fillStyle = co;
  g.beginPath();
  g.moveTo(0, 330);
  for (let x = 0; x <= 720; x++)
    g.lineTo(
      x,
      135 + 59 * i + 43 * Math.sin(x / 142 + i * 1.5) + 13 * Math.cos(x / 48),
    );
  g.lineTo(720, 330);
  g.fill();
});
fileInput("img", "本地图片", "image/*", async (f) => (img = await picture(f)));
range("count", "最大色数", 5, 2, 9);
draw = () => {
  let c = canvas(
      144,
      Math.max(1, Math.min(180, Math.round((144 * img.height) / img.width))),
    ),
    ctx = c.getContext("2d");
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.drawImage(img, 0, 0, c.width, c.height);
  let bytes = ctx.getImageData(0, 0, c.width, c.height).data,
    px = Array.from({ length: bytes.length / 4 }, (_, i) =>
      Array.from(bytes.subarray(i * 4, i * 4 + 3)),
    ),
    dist = (p, q) =>
      (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2,
    centers = [px[0]],
    min = px.map(() => Infinity);
  while (centers.length < num("count")) {
    let best = 0;
    px.forEach((p, i) => {
      min[i] = Math.min(min[i], dist(p, centers.at(-1)));
      if (min[i] > min[best]) best = i;
    });
    if (!min[best]) break;
    centers.push(px[best]);
  }
  let sums;
  for (let pass = 0; pass < 12; pass++) {
    sums = centers.map(() => [0, 0, 0, 0]);
    for (let p of px) {
      let j = 0;
      for (let i = 1; i < centers.length; i++)
        if (dist(p, centers[i]) < dist(p, centers[j])) j = i;
      let u = sums[j];
      for (let k = 0; k < 3; k++) u[k] += p[k];
      u[3]++;
    }
    sums = sums.filter((u) => u[3]);
    centers = sums.map((u) => u.slice(0, 3).map((x) => x / u[3]));
  }
  let palette = centers
    .map((p, i) => ({
      hex:
        "#" +
        p.map((x) => Math.round(x).toString(16).padStart(2, "0")).join(""),
      pct: (sums[i][3] * 100) / px.length,
    }))
    .sort((a, b) => b.pct - a.pct);
  out.innerHTML = "";
  img.style.cssText =
    "max-height:280px;width:auto;max-width:100%;border-radius:12px;object-fit:contain;display:block;margin:auto";
  out.append(img);
  out.insertAdjacentHTML(
    "beforeend",
    `<div style="display:flex;height:44px;border-radius:10px;overflow:hidden">${palette.map((p) => `<div style="width:${p.pct}%;background:${p.hex}"></div>`).join("")}</div>` +
      palette
        .map((p) =>
          row(
            `<i style="display:inline-block;background:${p.hex};width:29px;height:16px;border-radius:4px;vertical-align:middle"></i>　${p.hex}`,
            p.pct.toFixed(1) + "%",
          ),
        )
        .join(""),
  );
  result =
    ":root {\n" +
    palette.map((p, i) => `  --tone-${i + 1}: ${p.hex};`).join("\n") +
    "\n}";
};

run();
