# Typecheck · 文字对比实验室

预览界面文字，测量对比度并给出可用的前景色。

![文字对比实验室运行截图](../../screens/typecheck.jpg)

### 复现实验

1. 下载完整作品集，打开 `projects/typecheck/index.html`。共享界面来自根目录的 `ui.js` 和 `ui.css`。
2. 调整文字颜色，再应用建议色。
3. 点击右上角导出 CSS，对比修改前后的结果。重置会丢弃本页改动。

### 实现与边界

依据 WCAG 2.2 的不透明 sRGB 颜色计算，只判断文字对比度。 核心逻辑见 [app.js](app.js)。内置内容用于演示，没有联网请求或后端服务。

[测试脚本](../../tests/test_lab.py) · [回到项目索引](../../README.md)
