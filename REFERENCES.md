# 设计与技术参考

以下资料用于理解问题、术语和格式。运行原型无需安装这些项目。

| 项目 | 参考资料 | 本次采用的范围 |
| --- | --- | --- |
| Inkmap | [ink · Writing with Ink](https://github.com/inkle/ink/blob/master/Documentation/WritingWithInk.md) | 选择和去向。这里采用自定义极简文本，不能导入 ink 文件。 |
| Shotline | [OpenTimelineIO](https://github.com/AcademySoftwareFoundation/OpenTimelineIO) | 用帧记录起始位置和持续时间。导出为独立 CSV。 |
| Promptbench | [Promptfoo](https://github.com/promptfoo/promptfoo) | 同一组断言对照多版输出。这里只支持文本包含和排除检查。 |
| Nodewire | [ComfyUI 工作流格式](https://github.com/Comfy-Org/docs/blob/main/specs/workflow_json.mdx) | 识别节点和连接。API 模式用长度为 2 且末位为整数的数组推测连接，字面数组可能误报。 |
| Shelf | [Elastic · Practical BM25](https://www.elastic.co/blog/practical-bm25-part-3-considerations-for-picking-b-and-k1-in-elasticsearch/) | 词频饱和和长度归一化，k1 = 1.2，b = 0.75。中文用单字和连续双字。 |
| Typecheck | [W3C · WCAG 2.2](https://www.w3.org/TR/WCAG22/#contrast-minimum) | 普通文字 AA 4.5、大号文字 AA 3。用未取整数值判定。 |
| Waveclip | [MDN · decodeAudioData](https://developer.mozilla.org/en-US/docs/Web/API/BaseAudioContext/decodeAudioData) | 浏览器解码音频，再混合声道、加线性淡化、写入 WAV。 |
