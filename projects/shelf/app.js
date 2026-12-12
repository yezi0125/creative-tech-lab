// 中文资料检索器 · Shelf
field("query", "查询", "篝火对歌");
area(
  "docs",
  "本地资料 · 每行一段",
  `篝火旁响起第一段对歌，玩家可以选择回应或旁听。
银饰设计稿用冷色高光表现敲花纹样。
山路亮起篝火，引导玩家在入夜前返回寨门。
对歌章节需要中英双语字幕。
分镜里用银饰的反光衔接下一个场景。`,
  10,
);
range("k", "最多返回", 4, 1, 10);
function tokens(x) {
  let chunks = x.toLowerCase().match(/[\u3400-\u9fff]+|[a-z0-9]+/g) || [];
  return chunks.flatMap((w) =>
    /[a-z0-9]/.test(w)
      ? [w]
      : [
          ...w,
          ...Array.from({ length: w.length - 1 }, (_, i) => w.slice(i, i + 2)),
        ],
  );
}
draw = () => {
  let docs = lines(val("docs")),
    q = [...new Set(tokens(val("query")))];
  assert(q.length && docs.length, "请输入查询词和资料");
  let df = new Map(),
    index = docs.map((text) => {
      let t = tokens(text),
        counts = new Map();
      for (let w of t) counts.set(w, (counts.get(w) || 0) + 1);
      for (let w of counts.keys()) df.set(w, (df.get(w) || 0) + 1);
      return { text, counts, n: t.length };
    });
  let N = docs.length,
    avg = index.reduce((s, x) => s + x.n, 0) / N || 1;
  let ranked = index
    .map(({ text, counts, n }, i) => {
      let hits = q.filter((w) => counts.has(w)),
        score = hits.reduce((s, w) => {
          let f = counts.get(w),
            d = df.get(w);
          return (
            s +
            (Math.log(1 + (N - d + 0.5) / (d + 0.5)) * f * 2.2) /
              (f + 1.2 * (0.25 + (0.75 * n) / avg))
          );
        }, 0);
      return { id: i + 1, text, hits, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);
  result = { query: val("query"), matches: ranked.slice(0, num("k")) };
  out.innerHTML =
    dark(
      row(
        `<strong>${ranked.length} / ${N} 命中</strong>`,
        `BM25　·　TOP ${num("k")}`,
      ),
    ) +
    result.matches
      .map((r) =>
        box(
          row(`<b>段落 ${r.id}</b>`, r.score.toFixed(3)) +
            bar((r.score / ranked[0].score) * 100) +
            `<p>${esc(r.text)}</p><small>${esc(r.hits.join(" / "))}</small>`,
        ),
      )
      .join("") +
    (!ranked.length ? "<p>没有共同词，试试更短的查询。</p>" : "");
};

run();
