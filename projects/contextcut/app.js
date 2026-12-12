// 知识库切片器 · Contextcut
area(
  "text",
  "粘贴原文",
  `展厅门口的扫码牌只写着作品名。观众在这里停了几秒，却没有人知道应该先选角色还是先听故事。

第一轮修改，把「开始体验」放在角色卡之前。进入寨门后只给一个动作，让玩家先听一段歌，再决定是否回应。

第二轮修改，为每个结局增加一张带编号的收藏卡。测试下一版时需要记录选择路径和退出位置。

复盘时，区分现场网络故障和玩家主动退出，避免把两类原因混在一起。`,
  10,
);
range("size", "片段上限", 64, 20, 500);
range("over", "重叠长度", 10, 0, 60);
draw = () => {
  let a = [...val("text")],
    s = num("size"),
    o = num("over"),
    chunks = [];
  assert(a.length && o < s, "需要原文，且重叠必须小于片段上限");
  for (let i = 0; i < a.length;) {
    let end = Math.min(i + s, a.length);
    if (end < a.length)
      for (let k = end; k > i + Math.max(o, s * 0.55); k--) {
        if (/[。！？\n.!?]/.test(a[k - 1])) {
          end = k;
          break;
        }
      }
    chunks.push({
      id: chunks.length + 1,
      start: i,
      end,
      text: a.slice(i, end).join(""),
    });
    assert(chunks.length <= 5000, "超过 5000 段，请增加片段长度");
    if (end === a.length) break;
    i = end - o;
  }
  result = chunks.map((c) => JSON.stringify(c)).join("\n");
  out.innerHTML =
    dark(
      row(
        `<strong>${chunks.length} 段</strong>`,
        `上限 ${s}　/　重叠 ${o}　/　原文 ${a.length} 字符`,
      ),
    ) +
    chunks
      .slice(0, 12)
      .map((c) =>
        box(
          `<small>#${c.id}　[${c.start}, ${c.end})</small><p><b>${c.start ? esc([...c.text].slice(0, o).join("")) : ""}</b>${esc([...c.text].slice(c.start ? o : 0).join(""))}</p>`,
        ),
      )
      .join("") +
    (chunks.length > 12 ? "预览前 12 段，导出包含全部。" : "");
};

run();
