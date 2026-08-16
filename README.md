# ☯ CodeGame · 仙侠编程录

一个**浏览器即玩的编程学习游戏**：以仙侠世界为背景，玩家扮演被选中修行的凡人，通过学会「编程仙术」一步步突破境界、修复阵法、破除结界、炼制法宝，最终拯救被「代码魔障」污染的世界。

- **水墨国风界面**：Vue 3 + Vite + [shuimo-ui](https://github.com/shuimo-design/shuimo-ui) 水墨组件库（宣纸背景、水墨边框、印章按钮、楷体标题）。
- **像素仙侠世界**：自研 Canvas 像素引擎（水墨配色），角色在宗门场景自由移动、与 NPC 对话、走向各章节入口（石碑/法阵/卷轴）进入关卡。
- **三语言全量课程**：JavaScript 33 关、Java 32 关、Python 32 关（各 8 章，共 97 关），含修 bug 关 / 函数调用关 / 测验关。
- **游戏化引导**：剧情 → 概念讲解 → 动手写码 → 自动判题 → 星级结算（法器评级）→ 逐关解锁 + 修为境界 + 徽章系统。
- **多执行器**：JS（Web Worker）、Java（自研教学子集解释器）、Python（Pyodide，联网加载）。

## 快速开始

```bash
npm install         # 首次：安装依赖
./start.sh          # 开发模式（Vite 热更新，端口 8000）
# 打开 http://localhost:8000
```

生产构建与预览：

```bash
npm run build       # 产物输出到 dist/
npm run preview     # 预览构建产物
```

**操作**：WASD / 方向键移动，E / 空格与 NPC 或章节入口交互；进入关卡后写代码点「⚡ 运行仙术」（Ctrl/Cmd+Enter）。

## 运行测试

```bash
npm test            # node --test test/（测核心逻辑：引擎/判题/执行器/内容/像素引擎）
```

## 项目结构

```
codegame/
├── index.html          Vite 入口（挂载 #app）
├── vite.config.js      Vite + Vue 配置
├── src/                Vue UI 层（水墨界面）
│   ├── main.js         入口
│   ├── App.vue         根组件（顶栏 + 世界/关卡/弹层）
│   ├── game.js         核心装配（引擎/执行器/内容）
│   ├── style.css       水墨国风样式
│   ├── composables/useGame.js   引擎状态桥接
│   └── components/     TopBar/WorldScreen/StageScreen/DialogBox/ChapterPanel/ResultModal/CodeEditor
├── js/                 ★ 纯 JS 核心逻辑（UI 无关，可独立测试）
│   ├── game/           像素引擎（Canvas/精灵/瓦片/世界/特效）
│   ├── core/           关卡状态机/存档/评分
│   ├── executors/      JS 执行器 / Java 解释器 / Pyodide Python / 判题
│   └── content/        三语言课程数据（每章一个文件）
│       ├── javascript/ 第一门课（8 章 33 关）
│       └── python/     预留（扩展说明见其 README）
└── test/               storage / executor / schema 三套测试
```

## 如何新增一门语言（如 Python）

1. **内容**：在 `js/content/<语言>/` 下按章建文件，关卡结构遵循通用 schema（见 `js/content/javascript/chapter-01.js`）；
2. **注册内容**：在 `js/content/index.js` 的 `COURSES` 中追加；
3. **注册执行器**：实现 `run({code, mode, fn, args})` 接口（浏览器跑 Python 推荐 Pyodide + Web Worker），在 `js/main.js` 中 `register("<语言>", executor)`。

引擎、UI、判题逻辑全部无需改动（`test/schema.test.js` 会验证该扩展性）。

## 关卡 schema（多语言通用）

```js
{
  id: "js-1-1",              // 语言-章-关，全局唯一
  lang: "javascript",
  type: "lesson"|"challenge"|"quiz",
  chapter: 1,                // 0=序章
  title: "书写符文 · console.log",
  story: "……",               // 仙侠剧情引导
  concept: [{heading, body, code}],   // lesson 用
  task: "……",                // challenge 用
  starterCode: "…", solution: "…",
  mode: "program"|"function",
  tests: [{name, expect}],            // program: stdout 存在匹配行
  fn/args: ...,                        // function 模式用
  bonusGoals: [{name, check}],         // check: "lines<=N" | "uses:for" 等
  quiz: [{question, options, answer}], // quiz 用
  hints: ["hint1", "hint2"],           // 分级提示
  xp: 20,                              // 满星 XP
}
```

## 游戏机制

- **星级 = 法器评级**：主目标通过 1 星（下品），每个隐藏奖励目标 +1 星，最高 3 星（上品）；看过参考答案则封顶 1 星。
- **求助**：随时点击「查看答案」直接显示参考答案（看过答案后本关最高只得下品 1 星）。
- **修为境界**：凡人→练气→筑基→金丹→元婴→化神→大乘，按累计 XP 突破。
- **徽章**：首战告捷 / 阵法师 / 破禁者 / 执阵者 / 丹器双绝 / 器成上品 / 救世者。
- **存档**：localStorage 自动保存，刷新页面进度不丢。

## 路线图

- P2 第二语言 Python（Pyodide 执行器）
- P3 积木双模式（Blockly 积木 ↔ 代码）
- P4 可视化执行反馈（阵法/符箓动画）
