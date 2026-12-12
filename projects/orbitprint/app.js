// 参数海报机 · Orbitprint
field("headline", "标题 · 最多 10 字", "存在的余数", "text", 'maxlength="10"');
range("count", "曲线数量", 64, 6, 160);
range("angle", "旋转步长 · 度", 7, 1, 45);
field("ink", "线条", "#d7ff6b", "color");
field("paper", "纸色", "#1a2143", "color");
draw = () => {
  let n = num("count"),
    a = num("angle"),
    t = val("headline");
  result = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000"><rect width="800" height="1000" fill="${val("paper")}"/><g fill="${val("ink")}" font-family="sans-serif"><text x="54" y="65" font-size="18" letter-spacing="4">ORBIT   /   STUDIES IN TIME</text><text x="746" y="65" text-anchor="end" font-size="22">N° ${n}</text><g transform="translate(400 478)" stroke="${val("ink")}" fill="none" stroke-width="1.7">${Array.from({ length: n }, (_, i) => `<ellipse cx="${110 + Math.sin(i / 11) * 28}" cy="0" rx="223" ry="${68 + 36 * Math.cos(i / 10)}" transform="rotate(${i * a})"/>`).join("")}</g><text x="50" y="908" font-size="${Math.min(90, 680 / Math.max(t.length, 1))}" font-weight="bold">${esc(t)}</text><text x="56" y="960" font-size="19" letter-spacing="2">GENERATIVE PRINT　/　${n} CURVES　×　${a}°</text></g></svg>`;
  out.innerHTML = result;
  out.firstChild.style.width = "390px";
};

run();
