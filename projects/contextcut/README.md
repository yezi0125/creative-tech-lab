# Contextcut · 知识库切片器

按段落切分长文，检查重叠区间并导出可追溯的语料。

![知识库切片器运行截图](../../screens/contextcut.jpg)

### 复现实验

1. 下载完整作品集，打开 `projects/contextcut/index.html`。共享界面来自根目录的 `ui.js` 和 `ui.css`。
2. 缩小切片长度，比较重叠字符和片段数量。
3. 点击右上角导出 JSONL，对比修改前后的结果。重置会丢弃本页改动。

### 实现与边界

按 Unicode 码点切分，索引从零开始、右端不包含，非模型 token 数。 核心逻辑见 [app.js](app.js)。内置内容用于演示，没有联网请求或后端服务。

[测试脚本](../../tests/test_lab.py) · [回到项目索引](../../README.md)
