# Python 课程占位目录

此目录预留给 Python 课程。**新增语言只需三步，引擎零改动：**

1. **编写内容**：在此目录下按章节建文件（如 `chapter-01.js`），每文件 `export default [ 关卡对象... ]`，关卡结构见 `../javascript/chapter-01.js`（多语言通用 schema：`id / lang / type / chapter / title / story / concept | task / starterCode / solution / tests / bonusGoals / quiz / hints / xp`）。
2. **注册内容**：在 `../index.js` 中 `import` 该文件，并加入 `COURSES` 对象（如 `python: { name: "Python", title: "Python 仙术", levels: [...] }`）。
3. **注册执行器**：实现与 `../../executors/javascript.js` 相同的 `run({code, mode, fn, args})` 接口（浏览器中运行 Python 推荐 [Pyodide](https://pyodide.org/) 的 Web Worker 方案），然后在入口处调用 `register("python", pythonExecutor)`。

仙侠剧情文案模板（story / hints / 章节主题）可直接复用 `javascript/` 下的写法。
