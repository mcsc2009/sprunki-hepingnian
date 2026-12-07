# 《和平年》

基于《Incredibox / Sprunki》的粉丝同人音乐节奏游戏（非官方，粉丝作品）。

## 简介

在一个名为"和平年"（寓意年年和平）的平行世界里，没有恐怖模式，所有 Sprunki 都平安快乐地生活在一座音乐小镇。原作中作为灾难源头的 Black，在这里是温和可靠的守护者与音乐导师，甚至是 Gray & Wenda 的"撮合者"。

玩法完全对标原作：**拖拽角色到音轨 → 自由编排音乐 → 凑齐特定组合触发专属彩蛋动画**。

## 玩法

1. 打开 `index.html`（浏览器直接运行，无需服务器、无需联网）
2. 把底部 20 个角色拖到上方 7 条音轨，或点击角色自动放入
3. 点击「▶ 开始演奏」播放合奏，每个音轨可单独静音
4. 凑齐特定组合会弹出彩蛋动画，看完自动收录进「彩蛋图鉴」
5. 进度保存在浏览器本地

## 彩蛋（共 9 个）

| 彩蛋 | 组合 |
|---|---|
| 💗 甜蜜动画（官方 CP） | Pinki + Oren |
| 🖤 微妙靠近（同人 CP · Grenda） | Gray + Wenda |
| 🎩 Black 撮合（重点剧情） | Black + Gray + Wenda |
| ⚙️ 造物日常 | Clukr + Garnold |
| 🎺 朋友三人组 | Simon + Durple + Oren |
| 🤖 机器人家庭 | Fun Bot + Mr. Fun Computer |
| 🧸 照看者 | Sky + Tunner |
| 🎵 学口哨 | brud + Simon |
| 🌈 全员大合奏（终章） | 点击「全员合奏」按钮 |

## 技术说明

- 纯前端单文件（`index.html`），无需构建工具或后端
- 音效由 Web Audio API 实时合成，无需外部音频文件
- 角色图片为 GIF 动图，放在 `角色图片/` 目录
- 彩蛋动画用 CSS 演出，进度用 `localStorage` 保存

## 目录结构

```
.
├── index.html          # 游戏本体
├── 角色图片/            # 20 张角色动图
├── docs/
│   ├── 整体框架.md      # 设计文档
│   └── 框架概览.html    # 彩蛋机制可视化概览
└── README.md
```

## GitHub Pages 部署

在仓库 Settings → Pages 中，Source 选择 `main` 分支 / `root` 目录，保存后即可通过 `https://<用户名>.github.io/<仓库名>/` 在线游玩。

## 声明

本作为粉丝非商业同人作品，Sprunki 及所有角色版权归原作者所有。角色设定主要来自百度百科、Incredibox Sprunki Wiki 及作者在社交平台的回复。
