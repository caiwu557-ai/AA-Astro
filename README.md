# Amino Acid Academy V5

一个面向氨基酸英文名、中文名、缩写、侧链分类和结构式的单页训练工具。

## 训练机制

- 固定题型采用无放回轮次队列，20 种氨基酸在同一轮内不重复。
- 混合模式优先覆盖全部氨基酸，再进入下一遍不同题型。
- 分类判断明确采用侧链极性 / 电荷四分类；芳香族、含硫等作为独立结构标签。
- 首次访问提供三步指导；每个新版本首次访问显示一次更新通知。

## 布局

- 电脑模式：左侧“设置与帮助”，右侧“学习资料”，中间为主训练区。
- 手机模式：主界面独立设计；设置与学习资料从左右全屏滑入。

## 结构式资源

本地保留 SVG、PNG、MOL 和 SDF：

- `assets/structures/svg/`
- `assets/structures/png/`
- `assets/structures/mol/`
- `assets/structures/amino_acids.sdf`

直接打开 `index.html` 即可运行。
