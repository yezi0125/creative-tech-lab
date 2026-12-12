const $ = (id) => document.getElementById(id),
  val = (id) => $(id).value,
  num = (id) => Number(val(id)),
  out = $("out"),
  controls = $("controls"),
  hint = $("err");
const esc = (x) =>
  String(x)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
const lines = (s) =>
  s
    .split(/\r?\n/)
    .map((x) => x.trim())
    .filter(Boolean);
const add = (s) => controls.insertAdjacentHTML("beforeend", s);
const field = (id, label, v = "", type = "text", attr = "") =>
  add(
    `<label for="${id}">${label}</label><input id="${id}" type="${type}" value="${esc(v)}" ${attr}>`,
  );
const area = (id, label, s, rows = 6) =>
  add(
    `<label for="${id}">${label}</label><textarea id="${id}" rows="${rows}" spellcheck="false">${esc(s)}</textarea>`,
  );
const select = (id, label, arr) =>
  add(
    `<label for="${id}">${label}</label><select id="${id}">${arr.map((a) => "<option>" + esc(a) + "</option>").join("")}</select>`,
  );
const range = (id, label, v, min, max) =>
  field(id, label, v, "range", `min="${min}" max="${max}"`);
const check = (id, label, on = true) =>
  add(
    `<label><input id="${id}" type="checkbox" ${on ? "checked" : ""}> ${label}</label>`,
  );
const row = (x, y) =>
  `<div class="row"><span>${x}</span><span>${y}</span></div>`;
const box = (s) => '<div class="box">' + s + "</div>",
  dark = (s) => '<div class="dark">' + s + "</div>";
const bar = (p) =>
  `<div class="bar"><i style="width:${Math.min(100, Math.max(0, p))}%"></i></div>`;
const table = (h, a) =>
  "<table><thead><tr>" +
  h.map((x) => "<th>" + esc(x) + "</th>").join("") +
  "</tr></thead><tbody>" +
  a
    .map(
      (r) =>
        "<tr>" + r.map((x) => "<td>" + esc(x) + "</td>").join("") + "</tr>",
    )
    .join("") +
  "</tbody></table>";
const csv = (a) =>
  "\uFEFF" +
  a
    .map((r) =>
      r
        .map(
          (x) =>
            '"' +
            String(x)
              .replace(/^[\s]*[=+@-]/, (m) => "'" + m)
              .replaceAll('"', '""') +
            '"',
        )
        .join(","),
    )
    .join("\r\n");
function assert(ok, msg) {
  if (!ok) throw Error(msg);
}
let result,
  draw,
  unbind = false;
function fail(e) {
  hint.textContent = e.message || String(e);
  $("save").disabled = true;
  out.replaceChildren();
}
function run() {
  try {
    hint.textContent = "";
    result = undefined;
    draw();
    $("save").disabled = result == null;
  } catch (e) {
    fail(e);
  }
}
function action(label, fn, primary = false) {
  let el = document.createElement("button");
  el.textContent = label;
  if (primary) el.className = "hot";
  el.onclick = async () => {
    try {
      await fn();
      run();
    } catch (e) {
      fail(e);
    }
  };
  $("actions").append(el);
}
function fileInput(id, label, accept, onFile) {
  field(id, label, "", "file", 'accept="' + accept + '"');
  $(id).onchange = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      await onFile(f);
      run();
    } catch (err) {
      fail(err);
    } finally {
      e.target.value = "";
    }
  };
}
async function picture(f) {
  assert(f.size < 30000000, "请使用 30 MB 以内的图片");
  let url = URL.createObjectURL(f);
  try {
    let i = new Image();
    i.src = url;
    await i.decode();
    return i;
  } finally {
    URL.revokeObjectURL(url);
  }
}
function canvas(w, h) {
  let c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}
$("save").onclick = () => {
  let a = document.createElement("a");
  a.download = slug + "." + ext;
  let payload =
    result instanceof HTMLCanvasElement
      ? result.toDataURL()
      : URL.createObjectURL(
          result instanceof Blob
            ? result
            : new Blob(
                [
                  typeof result === "string"
                    ? result
                    : JSON.stringify(result, null, 2),
                ],
                {
                  type:
                    ext === "svg"
                      ? "image/svg+xml"
                      : "text/plain;charset=utf-8",
                },
              ),
        );
  a.href = payload;
  a.click();
  if (payload.startsWith("blob:"))
    setTimeout(() => URL.revokeObjectURL(payload), 1500);
};
controls.oninput = (e) => {
  if (!unbind && e.target.type !== "file") run();
};
$("reset").onclick = () => location.reload();
