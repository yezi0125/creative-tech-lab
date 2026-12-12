// 声音切片台 · Waveclip
let rate = 22050,
  samples = Float32Array.from({ length: rate * 4 }, (_, i) => {
    let t = i / rate;
    return (
      0.72 *
      Math.sin(
        2 *
          Math.PI *
          [262, 330, 392, 494, 440, 392, 330, 294][Math.floor(2 * t)] *
          t,
      ) *
      Math.exp(-5 * (t % 0.5)) *
      Math.min(1, (t % 0.5) * 100)
    );
  }),
  url;
fileInput("audio", "音频文件", "audio/*", async (f) => {
  assert(f.size <= 30000000, "文件超过 30 MB");
  let ctx = new AudioContext();
  try {
    let a = await ctx.decodeAudioData(await f.arrayBuffer());
    let mix = new Float32Array(a.length);
    for (let ch = 0; ch < a.numberOfChannels; ch++) {
      let data = a.getChannelData(ch);
      for (let i = 0; i < a.length; i++) mix[i] += data[i] / a.numberOfChannels;
    }
    samples = mix;
    rate = a.sampleRate;
  } finally {
    await ctx.close();
  }
});
range("start", "起点 · %", 12, 0, 99);
range("end", "终点 · %", 85, 1, 100);
range("fade", "首尾淡化 · 毫秒", 60, 0, 400);
draw = () => {
  let a = Math.floor((samples.length * num("start")) / 100),
    b = Math.floor((samples.length * num("end")) / 100),
    n = b - a;
  assert(n > 0, "终点必须在起点之后");
  let buf = new ArrayBuffer(44 + 2 * n),
    v = new DataView(buf),
    fade = Math.floor(Math.min(n / 2, (num("fade") * rate) / 1000));
  for (let [i, s] of [
    [0, "RIFF"],
    [8, "WAVEfmt "],
    [36, "data"],
  ])
    for (let j = 0; j < s.length; j++) v.setUint8(i + j, s.charCodeAt(j));
  for (let [i, x] of [
    [4, 36 + n * 2],
    [16, 16],
    [24, rate],
    [28, rate * 2],
    [40, n * 2],
  ])
    v.setUint32(i, x, true);
  for (let [i, x] of [
    [20, 1],
    [22, 1],
    [32, 2],
    [34, 16],
  ])
    v.setUint16(i, x, true);
  for (let i = 0; i < n; i++) {
    let weight = fade ? Math.min(1, i / fade, (n - 1 - i) / fade) : 1;
    v.setInt16(
      44 + i * 2,
      Math.max(-1, Math.min(1, samples[i + a])) * 32767 * weight,
      true,
    );
  }
  result = new Blob([buf], { type: "audio/wav" });
  if (url) URL.revokeObjectURL(url);
  url = URL.createObjectURL(result);
  let peaks = Array.from({ length: 240 }, (_, i) => {
    let m = 0;
    for (
      let j = Math.floor((i * samples.length) / 240);
      j < ((i + 1) * samples.length) / 240;
      j++
    )
      m = Math.max(m, Math.abs(samples[j]));
    return `<path stroke="${(i / 240) * 100 >= num("start") && (i / 240) * 100 < num("end") ? "#8cf4be" : "#586278"}" stroke-width="2" d="M${i * 3} ${150 - m * 160}v${m * 320 + 1}"/>`;
  });
  out.innerHTML =
    dark(
      row(
        `<strong>${(n / rate).toFixed(2)} s</strong>`,
        `${rate} Hz　/　16 BIT`,
      ) +
        `<svg viewBox="0 0 720 300">${peaks.join("")}</svg>` +
        row(
          (a / rate).toFixed(2) + " s → " + (b / rate).toFixed(2) + " s",
          "FADE " + num("fade") + " ms",
        ),
    ) + `<div><audio controls src="${url}"></audio></div>`;
};

run();
