# 验证记录

2026-12-12 · Chromium 158.0.8127.0 · Python Playwright · 20 / 20 项通过

逐页加载样例，执行下表交互并下载输出，检查非空和对应格式。随后以 390 × 844 的视口重新载入，检查页面是否横向溢出。总览验证 20 个独立链接以及各组筛选结果。截图使用初始样例。范围不含 Safari 真机、用户研究、生产性能和完整格式兼容性。

## 复现

在仓库根目录使用 Python 3.10 或更新版本。

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install playwright pillow
python -m playwright install chromium
python tests/test_lab.py
```

可以通过环境变量 `CHROMIUM_PATH` 指定已有 Chromium。加上 `--capture` 会刷新截图。

## 一次修复记录

首轮通过 19 项。导出的海报无法解析，检查发现嵌套模板中的 SVG 标签在格式化后出现多余空格，同类问题也影响夜车窗景。更换源码格式化方式后，对导出的 XML 和网页中实际存在的图形数量分别增加检查，重新运行全部用例。

| 项目 | 验证点 | 结果 |
| --- | --- | --- |
| Shotline | 识别指定特写并核对连续起始帧 | 通过 |
| Inkmap | 验证循环、修复后路径和结局 | 通过 |
| Last Train | 检查 44 个窗景元素并走完三个结局 | 通过 |
| Panelpress | 切换四格、选格、加载实图和检查 PNG | 通过 |
| Cuecheck | 修复重叠并拦截负时长 | 通过 |
| Promptbench | 核对两个版本分数和修复后的满分 | 通过 |
| Nodewire | 区分断边、环和下游阻塞，拒绝错误 JSON | 通过 |
| Shelf | 验证中文命中与无匹配查询 | 通过 |
| Promptloom | 锁定主体并核对三条不同提示词 | 通过 |
| Contextcut | 用含表情的文本逐段核对区间及重叠 | 通过 |
| Chromafield | 导入单色 PNG 并验证色值与占比 | 通过 |
| Typecheck | 验证黑白 21 比 1 和建议色阈值 | 通过 |
| Orbitprint | 转义特殊字符、解析 XML 并计数椭圆 | 通过 |
| Dotpet | 第二帧着色并核对精灵表尺寸 | 通过 |
| Waveclip | 拦截倒置区间，解析 WAV 声道、位深和时长 | 通过 |
| Recall | 检查记住与再练的到期轮次 | 通过 |
| Pitchdeck | 验证关键词覆盖并切换问题 | 通过 |
| Walkway | 对比有无台阶路径和清空后距离 | 通过 |
| Echoes | 检查单条去重与双主题共现 | 通过 |
| Cohort | 检查同日去重、50% 留存和待观察标记 | 通过 |
