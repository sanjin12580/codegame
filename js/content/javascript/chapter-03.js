// ============ 第三章·催动星辰大阵 ============
// 知识点：for 循环 / while 循环 / 循环计数 / 循环综合

export default [
  // ---- 3-1 lesson ----
  {
    id: "js-3-1",
    lang: "javascript",
    type: "lesson",
    chapter: 3,
    title: "周天运转 · for 循环",
    xp: 20,
    story:
      "山门之上，护山大阵「星辰大阵」的阵眼开始转动。大阵需要按周天规律反复运转，才能将魔障拒之门外。若是逐条书写指令，怕要写上千遍——幸而，编程有「循环」之法。",
    concept: [
      {
        heading: "for 循环 · 周而复始",
        body:
          "for 循环让一段指令反复执行指定次数。它由三部分组成：起始（let i = 0）、条件（i < 3）、变化（i++，即每次加 1）。",
        code: 'for (let i = 0; i < 3; i++) {\n  console.log("周天运转");\n}',
      },
      {
        heading: "循环变量",
        body:
          "循环变量 i 从 0 开始，每转一圈加 1。条件 i < 3 为真就继续转，为假就停下——所以上面的仙术恰好运转 3 圈。",
        code: 'for (let i = 0; i < 3; i++) {\n  console.log("第" + i + "圈");\n}',
      },
    ],
    starterCode:
      'for (let i = 0; i < 3; i++) {\n  console.log("第" + i + "圈");\n}',
    solution:
      'for (let i = 0; i < 3; i++) {\n  console.log("第" + i + "圈");\n}',
    mode: "program",
    tests: [
      { name: "输出三行：第0圈 / 第1圈 / 第2圈", expect: ["第0圈", "第1圈", "第2圈"] },
    ],
    bonusGoals: [
      { name: "使用了 for 循环", check: "uses:for" },
    ],
    hints: [
      "仙鹤传书：示例代码就是完整解法——点击运行即可，看看面板里是不是转了三圈。",
      "前辈点拨：i 从 0 开始，循环体内输出「第」+ i +「圈」，三次分别是 0、1、2。",
    ],
  },

  // ---- 3-2 challenge ----
  {
    id: "js-3-2",
    lang: "javascript",
    type: "challenge",
    chapter: 3,
    title: "持续注入 · while 循环",
    xp: 25,
    story:
      "星辰大阵的阵基出现裂缝，需要你持续注入灵力，直至裂缝弥合。你不知道要注入多少次，只知道「裂缝未合就继续」——这正是 while 循环的用武之地。",
    task:
      "代码中已有变量 n 记录注入次数。请用 while 循环：当 n < 3 时，把 n 加 1，并输出「灵力汇聚」。让面板出现三行「灵力汇聚」。",
    starterCode:
      'let n = 0;\nwhile (n < 3) {\n  n++;\n  console.log("灵力汇聚");\n}',
    solution:
      'let n = 0;\nwhile (n < 3) {\n  n++;\n  console.log("灵力汇聚");\n}',
    mode: "program",
    tests: [
      { name: "输出三行「灵力汇聚」", expect: "灵力汇聚" },
    ],
    bonusGoals: [
      { name: "使用了 while 循环", check: "uses:while" },
    ],
    hints: [
      "仙鹤传书：while 括号里是继续循环的条件——n < 3 为真就继续转。示例代码本身就是解法。",
      "前辈点拨：循环体里要先 n++（加 1），否则 n 永远小于 3，会陷入死循环。",
    ],
  },

  // ---- 3-3 challenge ----
  {
    id: "js-3-3",
    lang: "javascript",
    type: "challenge",
    chapter: 3,
    title: "大阵计数 · 循环实战",
    xp: 30,
    story:
      "星辰大阵全面运转，阵灵要求你记录每一圈的运转：从第一圈到第五圈，依次报数，不容差错。",
    task:
      "请用 for 循环输出五行：第1次运转、第2次运转、……、第5次运转。（提示：循环变量从 1 开始，到 5 结束。）",
    starterCode:
      'for (let i = 1; i <= 5; i++) {\n  console.log("第" + i + "次运转");\n}',
    solution:
      'for (let i = 1; i <= 5; i++) {\n  console.log("第" + i + "次运转");\n}',
    mode: "program",
    tests: [
      {
        name: "输出五行运转记录",
        expect: ["第1次运转", "第2次运转", "第3次运转", "第4次运转", "第5次运转"],
      },
    ],
    bonusGoals: [
      { name: "使用了 for 循环", check: "uses:for" },
      { name: "仅用 3 行完成（阵纹精简）", check: "lines<=3" },
    ],
    hints: [
      "仙鹤传书：循环从 1 开始：for (let i = 1; i <= 5; i++)，条件是 i <= 5。",
      "前辈点拨：i <= 5 表示「小于等于 5」，这样 1、2、3、4、5 一共转五圈。",
    ],
  },

  // ---- 3-4 quiz ----
  {
    id: "js-3-4",
    lang: "javascript",
    type: "quiz",
    chapter: 3,
    title: "阵法循环 · 过关测验",
    xp: 25,
    story:
      "大阵运转如常，星光洒落。阵灵的声音在耳畔响起：「循环之道，你悟了几成？且答我四问。」",
    quiz: [
      {
        question: "for (let i = 0; i < 3; i++) 这个循环会执行几次？",
        options: ["3 次", "4 次", "2 次", "无限次"],
        answer: 0,
      },
      {
        question: "while (true) { ... } 会发生什么？",
        options: ["死循环，永不停止", "执行 1 次", "执行 0 次", "直接报错"],
        answer: 0,
      },
      {
        question: "循环中 i++ 表示什么？",
        options: ["i 的值加 1", "i 的值减 1", "i 的值乘 2", "i 保持不变"],
        answer: 0,
      },
      {
        question: "for (let i = 0; i < 3; i++) 中，循环变量 i 从几开始？",
        options: ["0", "1", "3", "-1"],
        answer: 0,
      },
    ],
    hints: [
      "仙鹤传书：四题分别考：循环次数、死循环、自增运算、起始值。",
      "前辈点拨：i 从 0 开始、条件 i < 3，所以执行 0、1、2 共三次。",
    ],
  },
];
