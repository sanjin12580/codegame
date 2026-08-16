// ============ 第八章·大乘圆满（综合项目） ============
// 知识点：函数 + 数组 + 循环 + 条件 综合运用（结业章）

export default [
  // ---- 8-1 lesson ----
  {
    id: "js-8-1",
    lang: "javascript",
    type: "lesson",
    chapter: 8,
    title: "炼制灵丹 · 综合运用",
    xp: 35,
    story:
      "决战魔尊在即，你需炼制最后一炉「九转金丹」。炼丹需要把此前所学——函数、数组、循环、判断——融会贯通，方可成丹。",
    concept: [
      {
        heading: "综合之道",
        body:
          "真正的仙术，是把多个基础招式组合成完整的法门：用数组存材料，用循环清点，用判断筛选，用函数封装可复用的计算。",
        code: 'let powers = [30, 55, 80, 20, 60];\nfunction strongCount(arr) {\n  let n = 0;\n  for (let i = 0; i < arr.length; i++) {\n    if (arr[i] >= 50) n++;\n  }\n  return n;\n}',
      },
      {
        heading: "函数让计算可复用",
        body:
          "把一段计算装进函数，就能对不同数据反复施展。上面的 strongCount 可以统计任意数组里「≥50」的元素个数。",
        code: 'console.log(strongCount([30, 55, 80, 20, 60])); // 3',
      },
      {
        heading: "先小步，再合体",
        body:
          "遇到复杂任务，先拆成小步：明确数据（数组）→ 明确过程（循环）→ 明确规则（判断）→ 封装结果（函数返回）。",
        code: '',
      },
    ],
    starterCode:
      'let powers = [30, 55, 80, 20, 60];\nlet count = 0;\nfor (let i = 0; i < powers.length; i++) {\n  if (powers[i] >= 50) count++;\n}\nconsole.log(count);',
    solution:
      'let powers = [30, 55, 80, 20, 60];\nlet count = 0;\nfor (let i = 0; i < powers.length; i++) {\n  if (powers[i] >= 50) count++;\n}\nconsole.log(count);',
    mode: "program",
    tests: [
      { name: "输出强灵力个数 3", expect: "3" },
    ],
    hints: [
      "仙鹤传书：示例代码即完整解法——统计 ≥50 的元素共有 3 个。",
      "前辈点拨：循环遍历每个灵力值，判断 ≥50 则 count 加一。",
    ],
  },

  // ---- 8-2 challenge（function 模式，多测试） ----
  {
    id: "js-8-2",
    lang: "javascript",
    type: "challenge",
    chapter: 8,
    title: "灵石矿脉 · 求和法诀",
    xp: 45,
    story:
      "你发现一条灵石矿脉，需核算每日开采灵石的总数。写一个通用的「求和法诀」，无论矿脉长短都能算出总数。",
    task:
      "请定义函数 sum(arr)：接收一个数字数组，返回所有元素的总和。系统会用多组矿脉数据测试。",
    starterCode: 'function sum(arr) {\n  // 累加并返回总和\n}',
    solution:
      'function sum(arr) {\n  let total = 0;\n  for (let i = 0; i < arr.length; i++) {\n    total += arr[i];\n  }\n  return total;\n}',
    mode: "function",
    fn: "sum",
    tests: [
      { name: "sum([1,2,3]) = 6", args: [[1, 2, 3]], expect: 6 },
      { name: "sum([10,20,30,40]) = 100", args: [[10, 20, 30, 40]], expect: 100 },
      { name: "sum([5]) = 5", args: [[5]], expect: 5 },
    ],
    bonusGoals: [
      { name: "使用了 for 循环", check: "uses:for" },
      { name: "使用了 return", check: "uses:return" },
    ],
    hints: [
      "仙鹤传书：先设 total = 0，用 for 循环把每个元素加到 total，最后 return total。",
      "前辈点拨：函数体共四行：声明、循环、累加、返回。",
    ],
  },

  // ---- 8-3 challenge（综合） ----
  {
    id: "js-8-3",
    lang: "javascript",
    type: "challenge",
    chapter: 8,
    title: "护山大阵 · 灵力稽查",
    xp: 50,
    story:
      "护山大阵的阵眼需要统计「灵力达标（≥50）」的阵旗数量。代码已给出数组 powers，请统计达标阵旗数量并输出。",
    task:
      "数组 powers 中存有各阵旗的灵力值。请用循环 + 判断统计其中灵力 ≥50 的数量，用 console.log 输出。",
    starterCode:
      'let powers = [30, 55, 80, 20, 60];\n// 统计 >= 50 的数量并输出',
    solution:
      'let powers = [30, 55, 80, 20, 60];\nlet count = 0;\nfor (let i = 0; i < powers.length; i++) {\n  if (powers[i] >= 50) count++;\n}\nconsole.log(count);',
    mode: "program",
    tests: [
      { name: "输出达标数量 3", expect: "3" },
    ],
    bonusGoals: [
      { name: "使用了 for 循环", check: "uses:for" },
      { name: "使用了 if 判断", check: "uses:if" },
      { name: "仅用 7 行完成", check: "lines<=7" },
    ],
    hints: [
      "仙鹤传书：遍历 powers，用 if (powers[i] >= 50) 判断，达标则计数加一。",
      "前辈点拨：55、80、60 三个值 ≥50，最终应输出 3。",
    ],
  },

  // ---- 8-4 quiz（结业测验） ----
  {
    id: "js-8-4",
    lang: "javascript",
    type: "quiz",
    chapter: 8,
    title: "大乘圆满 · 结业测验",
    xp: 50,
    story:
      "丹成！你已修完剑阁（JavaScript）全部功法。器灵现身，行结业大礼前，还有最后五问。",
    quiz: [
      {
        question: "把数组所有元素求和，最合理的做法是？",
        options: ["循环遍历并累加", "直接 arr + 1", "只取第一个元素", "用 length 相加"],
        answer: 0,
      },
      {
        question: "函数用 return 返回值的目的是？",
        options: ["把计算结果交给调用者", "结束程序", "打印文字", "清空变量"],
        answer: 0,
      },
      {
        question: "let total = 0; 在循环外声明的意义是？",
        options: ["在循环结束后仍保留累加结果", "让循环更快", "没有意义", "防止循环执行"],
        answer: 0,
      },
      {
        question: "arr.length 在循环条件中的含义是？",
        options: ["数组元素个数", "第一个元素", "最后一个元素", "数组类型"],
        answer: 0,
      },
      {
        question: "综合任务的最佳思路是？",
        options: ["拆成小步：数据→循环→判断→封装", "一次写完不检查", "跳过函数直接用", "复制粘贴十遍"],
        answer: 0,
      },
    ],
    hints: [
      "仙鹤传书：五题分别考：求和思路、return 作用、累加变量、length、工程化思维。",
      "前辈点拨：循环外声明累加变量，循环结束后它才保留最终总和。",
    ],
  },
];
