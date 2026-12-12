# Promptbench · 模型输出评测台

用相同规则对照两版输出，定位具体失败项。

![模型输出评测台运行截图](../../screens/promptbench.jpg)

### 复现实验

1. 下载完整作品集，打开 `projects/promptbench/index.html`。共享界面来自根目录的 `ui.js` 和 `ui.css`。
2. 在 B 版加入缺失词，查看通过率和逐条差异。
3. 点击右上角导出 JSON，对比修改前后的结果。重置会丢弃本页改动。

### 实现与边界

离线字符串断言，示例为手写文本，不调用模型。 核心逻辑见 [app.js](app.js)。内置内容用于演示，没有联网请求或后端服务。

[测试脚本](../../tests/test_lab.py) · [回到项目索引](../../README.md)
