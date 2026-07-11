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

## 数据保存边界

- 学习进度、错题、设置、首次指导状态和更新通知状态保存在浏览器 `localStorage`。
- 数据只属于当前浏览器和设备；GitHub Pages 不会把不同同学的错题库同步到一起。
- 清理浏览器网站数据后，本机学习记录会被清除。

## 项目结构

- `index.html`：页面、样式、20 种氨基酸数据与训练逻辑。
- `assets/structures/`：SVG、PNG、MOL 和 SDF 结构资源。
- `tests/`：桌面、手机、轮次去重、更新通知和抽屉布局回归测试。
- `CHANGELOG.md`：面向用户的版本变化。

## 本地验证

```powershell
& 'D:\AI space\tools\bin\playwright-node.cmd' 'tests\aa-academy.spec.cjs'
& 'D:\AI space\tools\bin\playwright-node.cmd' 'tests\right-drawer-layout.spec.cjs'
```

两个脚本均输出 `PASS` 才视为回归通过。主测试会在 `tests/artifacts/` 生成视觉检查截图。

## 仓库

- GitHub：`https://github.com/caiwu557-ai/AA-Astro`
- 默认发布来源：`main` 分支根目录。
