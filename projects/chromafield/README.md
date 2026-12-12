# Chromafield · 影像取色室

从海报或照片中提取主色、像素占比和 CSS 色板。

![影像取色室运行截图](../../screens/chromafield.jpg)

### 复现实验

1. 下载完整作品集，打开 `projects/chromafield/index.html`。共享界面来自根目录的 `ui.js` 和 `ui.css`。
2. 导入一张图片，修改聚类数量，查看主色排序。
3. 点击右上角导出 CSS，对比修改前后的结果。重置会丢弃本页改动。

### 实现与边界

在缩略图上做 RGB 空间 K-means，透明区域合成到白底。 核心逻辑见 [app.js](app.js)。内置内容用于演示，没有联网请求或后端服务。

[测试脚本](../../tests/test_lab.py) · [回到项目索引](../../README.md)
