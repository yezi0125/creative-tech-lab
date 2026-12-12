// 像素伙伴画室 · Dotpet
let frames = [0, 1].map((blink) =>
  Array.from({ length: 256 }, (_, k) => {
    let x = k % 16,
      y = k >> 4;
    return ((y === 8 || (!blink && y === 7)) && (x === 5 || x === 10)) ||
      (y === 10 && (x === 7 || x === 8))
      ? "#262039"
      : y === 9 && (x === 4 || x === 11)
        ? "#ff836b"
        : (x - 7.5) ** 2 + (y - 8) ** 2 < 40 ||
            (y >= 1 && y < 6 && Math.abs(x - 7.5) > 2 && Math.abs(x - 7.5) < 5)
          ? "#a798fa"
          : "";
  }),
);
let frame = 0,
  timer,
  playing = false;
field("brush", "画笔颜色", "#262039", "color");
check("erase", "橡皮擦", false);
action("切换帧", () => (frame = 1 - frame));
action("复制到另一帧", () => (frames[1 - frame] = frames[frame].slice()));
action("清空当前帧", () => frames[frame].fill(""));
action("播放 / 暂停", () => (playing = !playing), true);
draw = () => {
  clearInterval(timer);
  out.innerHTML =
    row(`<b>正在编辑　0${frame + 1}</b>`, playing ? "播放中" : "预览暂停") +
    '<div class="grid" style="grid-template-columns:3fr 1fr;align-items:center"><div id="edit"></div><div id="mini"></div></div>';
  let c = canvas(448, 448),
    sheet = canvas(32, 16),
    preview = canvas(112, 112),
    p = frame;
  $("edit").append(c);
  $("mini").append(preview);
  c.style.touchAction = "none";
  function paint(el, which, size, off = 0, grid = false) {
    let g = el.getContext("2d");
    g.clearRect(off, 0, size * 16, size * 16);
    frames[which].forEach((color, k) => {
      let x = off + (k % 16) * size,
        y = (k >> 4) * size;
      if (color) {
        g.fillStyle = color;
        g.fillRect(x, y, size, size);
      }
      if (grid) {
        g.strokeStyle = "#28254324";
        g.strokeRect(x, y, size, size);
      }
    });
  }
  function update() {
    paint(c, frame, 28, 0, true);
    paint(sheet, 0, 1);
    paint(sheet, 1, 1, 16);
    paint(preview, p, 7);
  }
  update();
  if (playing)
    timer = setInterval(() => {
      p = 1 - p;
      paint(preview, p, 7);
    }, 450);
  c.onpointerdown = c.onpointermove = (e) => {
    if (!(e.buttons & 1)) return;
    let x = Math.floor((e.offsetX / c.clientWidth) * 16),
      y = Math.floor((e.offsetY / c.clientHeight) * 16);
    if (x >= 0 && x < 16 && y >= 0 && y < 16) {
      frames[frame][x + y * 16] = $("erase").checked ? "" : val("brush");
      update();
    }
  };
  result = sheet;
};

run();
