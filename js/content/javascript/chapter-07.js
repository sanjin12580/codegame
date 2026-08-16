// ============ 第七章·星辰大阵（综合应用） ============
// 知识点：嵌套循环 / 取余 % / 累加 / 条件与循环综合

export default [
  // ---- 7-1 lesson ----
  {
    id: "js-7-1",
    lang: "javascript",
    type: "lesson",
    chapter: 7,
    title: "周天星辰 · 嵌套循环",
    xp: 30,
    story:
      "星辰大阵由纵横交错的星位构成——每一行、每一列都要点星。一层循环只能排一行，排满整个方阵需要「循环里再套循环」。",
    concept: [
      {
        heading: "嵌套循环 · 循环套循环",
        body:
          "在外层循环体内再写一个循环，就是嵌套循环。外层每转一圈，内层会完整地转一轮。",
        code: 'for (let i = 1; i <= 3; i++) {\n  for (let j = 1; j <= 3; j++) {\n    console.log("星位 " + i + "-" + j);\n  }\n}',
      },
      {
        heading: "执行顺序",
        body:
          "外层 i 固定为 1 时，内层 j 从 1 到 3 跑一遍；然后 i 变 2，内层 j 再跑一遍……总共 3 × 3 = 9 次。",
        code: '',
      },
      {
        heading: "内层能用外层变量",
        body:
          "内层循环可以读取外层循环变量 i，从而标记「第 i 行第 j 列」的星位。",
        code: 'for (let i = 1; i <= 3; i++) {\n  for (let j = 1; j <= 3; j++) {\n    console.log(i + "" + j); // 11, 12, 13...\n  }\n}',
      },
    ],
    starterCode:
      'for (let i = 1; i <= 3; i++) {\n  for (let j = 1; j <= 3; j++) {\n    console.log("星位 " + i + "-" + j);\n  }\n}',
    solution:
      'for (let i = 1; i <= 3; i++) {\n  for (let j = 1; j <= 3; j++) {\n    console.log("星位 " + i + "-" + j);\n  }\n}',
    mode: "program",
    tests: [
      { name: "输出 9 个星位", expect: ["星位 1-1", "星位 1-2", "星位 1-3", "星位 2-1", "星位 2-2", "星位 2-3", "星位 3-1", "星位 3-2", "星位 3-3"] },
    ],
    bonusGoals: [
      { name: "使用了嵌套 for（两个 for）", check: "uses:for" },
    ],
    hints: [
      "仙鹤传书：示例代码即完整解法，运行后数一数是不是 9 个星位。",
      "前辈点拨：外层 i 控制行，内层 j 控制列，共 3×3 次。",
    ],
  },

  // ---- 7-2 challenge ----
  {
    id: "js-7-2",
    lang: "javascript",
    type: "challenge",
    chapter: 7,
    title: "星辰方阵 · 嵌套循环",
    xp: 40,
    story:
      "阵灵要你点亮一方 3×3 的星图：每行三个星位，用「行列」两位编号标记，共三行。需借嵌套循环之力。",
    task:
      "请用嵌套 for 循环输出三行，每行依次是：11 12 13、21 22 23、31 32 33（行内用空格分隔）。提示：外层变量为行 i，内层变量为列 j，拼接 i 与 j 并加空格。",
    starterCode:
      'for (let i = 1; i <= 3; i++) {\n  let row = "";\n  // 内层循环：把 i+j 拼进 row\n  console.log(row);\n}',
    solution:
      'for (let i = 1; i <= 3; i++) {\n  let row = "";\n  for (let j = 1; j <= 3; j++) {\n    row += i + "" + j + " ";\n  }\n  console.log(row);\n}',
    mode: "program",
    tests: [
      { name: "第一行", expect: "11 12 13" },
      { name: "第二行", expect: "21 22 23" },
      { name: "第三行", expect: "31 32 33" },
    ],
    bonusGoals: [
      { name: "使用了嵌套循环", check: "uses:for" },
      { name: "仅用 7 行完成", check: "lines<=7" },
    ],
    hints: [
      "仙鹤传书：在内层循环里写 row += i + \"\" + j + \" \"; 就能把每个星位编号拼进一行。",
      "前辈点拨：i + \"\" + j 会把数字拼成「11」这样的两位编号，最后加空格分隔。",
    ],
  },

  // ---- 7-3 challenge ----
  {
    id: "js-7-3",
    lang: "javascript",
    type: "challenge",
    chapter: 7,
    title: "灵力精算 · 综合实战",
    xp: 45,
    story:
      "阵灵请你清点 1 到 10 号灵脉中「偶数号」灵脉的灵力总和，好给大阵配平能量。这需要循环、判断、累加三者合一。",
    task:
      "请计算 1 到 10 之间所有偶数（2、4、6、8、10）的和，用 console.log 输出结果。提示：用 for 循环 + if 判断 i % 2 === 0（偶数），再累加。",
    starterCode:
      'let total = 0;\nfor (let i = 1; i <= 10; i++) {\n  // 判断偶数并累加\n}\nconsole.log(total);',
    solution:
      'let total = 0;\nfor (let i = 1; i <= 10; i++) {\n  if (i % 2 === 0) {\n    total += i;\n  }\n}\nconsole.log(total);',
    mode: "program",
    tests: [
      { name: "输出偶数之和 30", expect: "30" },
    ],
    bonusGoals: [
      { name: "使用了 for 循环", check: "uses:for" },
      { name: "使用了 if 判断", check: "uses:if" },
      { name: "使用了取余 %", check: "uses:%" },
    ],
    hints: [
      "仙鹤传书：i % 2 是「i 除以 2 的余数」，余数为 0 就是偶数。",
      "前辈点拨：在 if 大括号里写 total += i; 把偶数累加，循环结束后输出 total。",
    ],
  },

  // ---- 7-4 quiz ----
  {
    id: "js-7-4",
    lang: "javascript",
    type: "quiz",
    chapter: 7,
    title: "阵法推演 · 过关测验",
    xp: 35,
    story:
      "星辰大阵运转如虹，阵灵最后考你五问，涉及嵌套循环与取余的奥义。",
    quiz: [
      {
        question: "外层循环 3 次、内层循环 4 次，内层循环体共执行几次？",
        options: ["12 次", "7 次", "3 次", "4 次"],
        answer: 0,
      },
      {
        question: "表达式 7 % 2 的结果是？",
        options: ["1", "0", "3", "2"],
        answer: 0,
      },
      {
        question: "判断一个数 i 是偶数，应写？",
        options: ["i % 2 === 0", "i / 2 === 0", "i % 2 === 1", "i * 2 === 0"],
        answer: 0,
      },
      {
        question: "累加变量 total += i 等价于？",
        options: ["total = total + i", "total = i", "total = total - i", "i = i + total"],
        answer: 0,
      },
      {
        question: "嵌套循环中，内层循环能读取外层循环变量吗？",
        options: ["能", "不能", "会报错", "只有数字才行"],
        answer: 0,
      },
    ],
    hints: [
      "仙鹤传书：五题分别考：嵌套次数相乘、取余、偶数判断、累加、作用域。",
      "前辈点拨：7 除以 2 余 1；嵌套总次数 = 外层次数 × 内层次数。",
    ],
  },
];
