// ============ 第五章·收纳百宝（数组） ============
// 知识点：数组声明 / 索引访问 / length / 遍历 / 修 bug

export default [
  // ---- 5-1 lesson ----
  {
    id: "js-5-1",
    lang: "javascript",
    type: "lesson",
    chapter: 5,
    title: "收纳百宝 · 数组",
    xp: 25,
    story:
      "法宝已炼成，可你游历途中收获的天材地宝越来越多，一件件单独存放实在太占地方。长老赐你一只「乾坤袋」——能一次收纳许多物品，这便是数组。",
    concept: [
      {
        heading: "数组 · 一袋装百宝",
        body:
          "数组用方括号 [ ] 把多个值装在一起，值之间用逗号分隔。每个值叫「元素」。",
        code: 'let ores = ["玄铁", "寒冰", "天火"];',
      },
      {
        heading: "索引 · 从 0 开始编号",
        body:
          "数组里的每个元素都有编号（索引），**从 0 开始**：ores[0] 是第一个「玄铁」，ores[1] 是第二个「寒冰」，依此类推。",
        code: 'let ores = ["玄铁", "寒冰", "天火"];\nconsole.log(ores[0]); // 玄铁',
      },
      {
        heading: "length · 元素个数",
        body:
          "数组的 length 属性告诉你它装了多少个元素。注意：最后一个元素的索引是 length - 1。",
        code: 'let ores = ["玄铁", "寒冰", "天火"];\nconsole.log(ores.length); // 3',
      },
    ],
    starterCode: 'let ores = ["玄铁", "寒冰", "天火"];\nconsole.log(ores.length);',
    solution: 'let ores = ["玄铁", "寒冰", "天火"];\nconsole.log(ores.length);',
    mode: "program",
    tests: [
      { name: "输出矿石数量 3", expect: "3" },
    ],
    hints: [
      "仙鹤传书：示例代码就是完整解法——直接运行，看乾坤袋里装了几件宝贝。",
      "前辈点拨：ores.length 会返回数组元素个数，正是 3。",
    ],
  },

  // ---- 5-2 challenge ----
  {
    id: "js-5-2",
    lang: "javascript",
    type: "challenge",
    chapter: 5,
    title: "清点矿脉 · 遍历数组",
    xp: 30,
    story:
      "你在矿脉中寻得三种矿石，需逐件登记入册。用 for 循环配合数组，即可「遍历」——依次取出每一件。",
    task:
      "代码中已有数组 ores。请用 for 循环遍历它，用 console.log 依次输出每一种矿石（每行一个，顺序不变）。",
    starterCode:
      'let ores = ["玄铁", "寒冰", "天火"];\n// 用 for 循环遍历数组，输出每个元素',
    solution:
      'let ores = ["玄铁", "寒冰", "天火"];\nfor (let i = 0; i < ores.length; i++) {\n  console.log(ores[i]);\n}',
    mode: "program",
    tests: [
      { name: "依次输出三种矿石", expect: ["玄铁", "寒冰", "天火"] },
    ],
    bonusGoals: [
      { name: "使用了 for 循环", check: "uses:for" },
      { name: "仅用 5 行完成", check: "lines<=5" },
    ],
    hints: [
      "仙鹤传书：循环变量 i 从 0 开始，条件 i < ores.length，循环体内输出 ores[i]。",
      "前辈点拨：i < ores.length 表示遍历到最后一个元素（索引 length-1）为止。",
    ],
  },

  // ---- 5-3 challenge（修 bug） ----
  {
    id: "js-5-3",
    lang: "javascript",
    type: "challenge",
    chapter: 5,
    title: "修复藏宝图 · 索引纠错",
    xp: 35,
    story:
      "你在藏宝图上看到一段前人留下的残缺代码：本想输出第一件和最后一件宝物，却怎么也印不对。找出其中的 bug，修复它。",
    task:
      "下面代码想输出数组的第一个元素和最后一个元素，但索引写错了。请修复两处 console.log 里的索引，使输出为「玄铁」和「天火」。",
    starterCode:
      'let ores = ["玄铁", "寒冰", "天火"];\nconsole.log(ores[1]); // 本意：第一个\nconsole.log(ores[3]); // 本意：最后一个',
    solution:
      'let ores = ["玄铁", "寒冰", "天火"];\nconsole.log(ores[0]);\nconsole.log(ores[2]);',
    mode: "program",
    tests: [
      { name: "输出第一个「玄铁」", expect: "玄铁" },
      { name: "输出最后一个「天火」", expect: "天火" },
    ],
    bonusGoals: [
      { name: "仅用 3 行完成", check: "lines<=3" },
    ],
    hints: [
      "仙鹤传书：数组索引从 0 开始——第一个是 ores[0]；最后一个的索引是 length - 1，即 ores[2]。",
      "前辈点拨：ores[3] 超出了范围，会得到 undefined，改成 ores[2] 才是「天火」。",
    ],
  },

  // ---- 5-4 quiz ----
  {
    id: "js-5-4",
    lang: "javascript",
    type: "quiz",
    chapter: 5,
    title: "乾坤袋之法 · 过关测验",
    xp: 30,
    story:
      "乾坤袋的器灵现形，考校你数组之道：「答对五问，乾坤袋便认你为主，可随心收纳天下奇珍。」",
    quiz: [
      {
        question: "数组 [10, 20, 30] 的第一个元素是？",
        options: ["10", "20", "30", "undefined"],
        answer: 0,
      },
      {
        question: "数组 [1, 2, 3, 4] 的 length 是多少？",
        options: ["4", "3", "5", "0"],
        answer: 0,
      },
      {
        question: "数组的索引从哪个数开始？",
        options: ["0", "1", "2", "-1"],
        answer: 0,
      },
      {
        question: "arr[arr.length - 1] 表示什么？",
        options: ["最后一个元素", "第一个元素", "数组长度", "会报错"],
        answer: 0,
      },
      {
        question: "访问超出范围的索引（如 arr[99]）会得到？",
        options: ["undefined", "会报错崩溃", "null", "0"],
        answer: 0,
      },
    ],
    hints: [
      "仙鹤传书：五题分别考：索引从 0 开始、length 计数、末位索引、越界结果。",
      "前辈点拨：末位索引 = length - 1；越界访问返回 undefined 而不会崩溃。",
    ],
  },
];
