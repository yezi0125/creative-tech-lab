# Creative Tech Lab  ·  创意技术作品集

**yezi0125　/　20 个可交互原型　/　4 个方向**

围绕互动小说、AI 创作流程、视觉设计与产品分析，探索一个问题 **创意怎样变成能验证、能改进的工具？** 每个原型都能直接操作、替换示例并导出结果。

[打开总览大图](screens/overview.jpg)　·　[测试方法和结果](TESTING.md)　·　[技术参考](REFERENCES.md)

![20 个原型总览](screens/overview.jpg)

## 三个可以直接复现的案例

| 问题 | 动手验证 | 判断依据 |
| --- | --- | --- |
| [剧情写完了，读者能走到结局吗？](projects/inkmap/) | 把渡口的去向由雾桥改成山顶 | 渡口不再困住读者，雾桥变成孤立章节。检查可达性和能否结束要从两个方向遍历。 |
| [工作流能按什么顺序执行？](projects/nodewire/) | 把保存节点引用的 9 改成 2 | 断边消失。再把 2 的输入改为 4，可观察 2 和 4 成环、3 被阻塞。 |
| [哪些分群可以比较第七天留存？](projects/cohort/) | 把样例截止日从 11 月 10 日改成 11 月 8 日 | 只有 11 月 1 日这组到达第七天。其他组显示横线，不能用零填补。 |

## 本地体验

在 GitHub 选择 **Code → Download ZIP**，解压后双击根目录的 `index.html`。也可以在项目根目录运行 `python3 -m http.server 8000 --bind 127.0.0.1`，访问 `http://127.0.0.1:8000/`。

不需要密钥或构建工具。输入在浏览器内处理，刷新前请导出。各项目有独立的 `app.js`，共用 `ui.js` 和 `ui.css`。请保留完整目录结构。GitHub 文件浏览页可以查看源码和截图。


## 互动叙事与影视

| 编号 | 项目与源码 | 可以做什么 | 输出 |
| --- | --- | --- | --- |
| 01 | [故事分镜台 · Shotline](projects/shotline/) | 把中文剧本拆成镜头，按对白和动作估算时长，导出拍摄清单。 | [CSV](screens/shotline.jpg) |
| 02 | [剧情分支体检 · Inkmap](projects/inkmap/) | 找出互动小说里走不到的章节、断开的选项和无法结束的循环。 | [JSON](screens/inkmap.jpg) |
| 03 | [失物列车 · Last Train](projects/last-train/) | 在最后一班夜车上追索另一位乘客的记忆，选择决定结局。 | [TXT](screens/last-train.jpg) |
| 04 | [漫画拼版工坊 · Panelpress](projects/panelpress/) | 把多张静帧排成一页漫画，调整主格、间距与阅读方向。 | [PNG](screens/panelpress.jpg) |
| 05 | [字幕校时器 · Cuecheck](projects/cuecheck/) | 批量移动 SRT 时间轴，检查重叠、阅读速度和越界。 | [SRT](screens/cuecheck.jpg) |

## AI 应用工具

| 编号 | 项目与源码 | 可以做什么 | 输出 |
| --- | --- | --- | --- |
| 06 | [模型输出评测台 · Promptbench](projects/promptbench/) | 用相同规则对照两版输出，定位具体失败项。 | [JSON](screens/promptbench.jpg) |
| 07 | [工作流依赖检查 · Nodewire](projects/nodewire/) | 解析 ComfyUI 节点与连线，诊断依赖缺口和环路。 | [JSON](screens/nodewire.jpg) |
| 08 | [中文资料检索器 · Shelf](projects/shelf/) | 对本地笔记构建词频索引，解释每条结果为何命中。 | [JSON](screens/shelf.jpg) |
| 09 | [甜虾提示词实验室 · Promptloom](projects/promptloom/) | 锁定主体与风格，为同一创意批量生成可比较的构图方案。 | [TXT](screens/promptloom.jpg) |
| 10 | [知识库切片器 · Contextcut](projects/contextcut/) | 按段落切分长文，检查重叠区间并导出可追溯的语料。 | [JSONL](screens/contextcut.jpg) |

## 视觉与声音设计

| 编号 | 项目与源码 | 可以做什么 | 输出 |
| --- | --- | --- | --- |
| 11 | [影像取色室 · Chromafield](projects/chromafield/) | 从海报或照片中提取主色、像素占比和 CSS 色板。 | [CSS](screens/chromafield.jpg) |
| 12 | [文字对比实验室 · Typecheck](projects/typecheck/) | 预览界面文字，测量对比度并给出可用的前景色。 | [CSS](screens/typecheck.jpg) |
| 13 | [参数海报机 · Orbitprint](projects/orbitprint/) | 用曲线、重复和旋转构造系列视觉，导出可编辑的矢量海报。 | [SVG](screens/orbitprint.jpg) |
| 14 | [像素伙伴画室 · Dotpet](projects/dotpet/) | 在两帧网格上绘制角色表情，预览眨眼效果并生成精灵图。 | [PNG](screens/dotpet.jpg) |
| 15 | [声音切片台 · Waveclip](projects/waveclip/) | 从波形选择片段，试听并导出带淡入淡出的音频。 | [WAV](screens/waveclip.jpg) |

## 学习与产品验证

| 编号 | 项目与源码 | 可以做什么 | 输出 |
| --- | --- | --- | --- |
| 16 | [错题复习盒 · Recall](projects/recall/) | 按作答结果移动词卡，把难题排到最前面。 | [JSON](screens/recall.jpg) |
| 17 | [展会英语演练 · Pitchdeck](projects/pitchdeck/) | 围绕作品介绍、试玩引导与海外观众问答练习英语表达。 | [TXT](screens/pitchdeck.jpg) |
| 18 | [无障碍路线沙盘 · Walkway](projects/walkway/) | 在虚拟展厅里编辑障碍与台阶，比较两条通行路线。 | [JSON](screens/walkway.jpg) |
| 19 | [用户访谈编码台 · Echoes](projects/echoes/) | 按自定义词表标注反馈，回看原话和主题共现。 | [JSON](screens/echoes.jpg) |
| 20 | [产品留存分析 · Cohort](projects/cohort/) | 根据匿名事件计算分群留存，区分未到观察期和真实流失。 | [CSV](screens/cohort.jpg) |

## 开发说明

本合集根据创作与学习场景，由 AI 辅助完成选题整理、代码生成、示例编写与测试。各项为小型原型，共享基础界面。AI 工具组提供离线预处理、检查、检索和评测，不包含在线大模型推理。访谈、访问事件和模型回答均为演示样例，不代表生产数据、已上线产品或赛事获奖记录。
