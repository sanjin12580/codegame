// ============ 灵田·第七章（综合应用） ============
export default [
  {
    id: "py-7-1",
    lang: "python",
    type: "lesson",
    chapter: 7,
    title: "星罗棋布 · 嵌套循环",
    xp: 30,
    story:
      "灵田的灵植按纵横排列，每一行每一列都要点灵。一层循环只排一行，排满需「循环套循环」。",
    concept: [
      {
        heading: "嵌套循环",
        body: "在外层循环体内再写一个循环，就是嵌套循环。外层每转一圈，内层完整转一轮。",
        code: 'for i in range(1, 4):\n    for j in range(1, 4):\n        print("星位 " + str(i) + "-" + str(j))',
      },
      {
        heading: "执行次数",
        body: "外层固定时，内层跑完整一轮；总共 3 × 3 = 9 次。",
        code: '',
      },
      {
        heading: "内层可读外层变量",
        body: "内层循环可读取外层变量 i，标记「第 i 行第 j 列」。",
        code: 'for i in range(1, 4):\n    for j in range(1, 4):\n        print(str(i) + str(j))  # 11, 12...',
      },
    ],
    starterCode: 'for i in range(1, 4):\n    for j in range(1, 4):\n        print("星位 " + str(i) + "-" + str(j))',
    solution: 'for i in range(1, 4):\n    for j in range(1, 4):\n        print("星位 " + str(i) + "-" + str(j))',
    mode: "program",
    tests: [
      {
        name: "输出 9 个星位",
        expect: ["星位 1-1", "星位 1-2", "星位 1-3", "星位 2-1", "星位 2-2", "星位 2-3", "星位 3-1", "星位 3-2", "星位 3-3"],
      },
    ],
    hints: [
      "仙鹤传书：示例代码即完整解法。",
      "前辈点拨：外层 i 控行，内层 j 控列，共 3×3 次。",
    ],
  },

  {
    id: "py-7-2",
    lang: "python",
    type: "challenge",
    chapter: 7,
    title: "灵植方阵 · 嵌套实战",
    xp: 40,
    story: "排一方 3×3 灵植图：每行三个编号，共三行。",
    task:
      "请用嵌套 for 循环输出三行：11 12 13、21 22 23、31 32 33（行内用空格分隔）。",
    starterCode: 'for i in range(1, 4):\n    row = ""\n    # 内层循环：拼入 i 与 j\n    print(row)',
    solution: 'for i in range(1, 4):\n    row = ""\n    for j in range(1, 4):\n        row += str(i) + str(j) + " "\n    print(row)',
    mode: "program",
    tests: [
      { name: "第一行", expect: "11 12 13" },
      { name: "第二行", expect: "21 22 23" },
      { name: "第三行", expect: "31 32 33" },
    ],
    bonusGoals: [
      { name: "使用了嵌套 for", check: "uses:for" },
    ],
    hints: [
      "仙鹤传书：内层循环 row += str(i) + str(j) + \" \"",
      "前辈点拨：str(i) + str(j) 拼成两位编号，加空格分隔。",
    ],
  },

  {
    id: "py-7-3",
    lang: "python",
    type: "challenge",
    chapter: 7,
    title: "灵力精算 · 综合实战",
    xp: 45,
    story: "清点 1 到 10 号灵植中「偶数号」的灵力总和，循环、判断、累加合一。",
    task:
      "请计算 1 到 10 之间所有偶数之和，输出结果（应为 30）。",
    starterCode: 'total = 0\n# for 循环 + if 判断偶数 + 累加\nprint(total)',
    solution: 'total = 0\nfor i in range(1, 11):\n    if i % 2 == 0:\n        total += i\nprint(total)',
    mode: "program",
    tests: [
      { name: "输出偶数之和 30", expect: "30" },
    ],
    bonusGoals: [
      { name: "使用了 for 循环", check: "uses:for" },
      { name: "使用了 if 判断", check: "uses:if" },
    ],
    hints: [
      "仙鹤传书：i % 2 == 0 判断偶数，total += i 累加。",
      "前辈点拨：for i in range(1, 11): 遍历 1 到 10。",
    ],
  },

  {
    id: "py-7-4",
    lang: "python",
    type: "quiz",
    chapter: 7,
    title: "灵植推演 · 过关测验",
    xp: 35,
    story: "田灵考你五问综合之道。",
    quiz: [
      { question: "外层 3 次、内层 4 次，内层共执行几次？", options: ["12 次", "7 次", "3 次", "4 次"], answer: 0 },
      { question: "7 % 2 的结果是？", options: ["1", "0", "3", "2"], answer: 0 },
      { question: "判断 i 是偶数应写？", options: ["i % 2 == 0", "i / 2 == 0", "i % 2 == 1", "i * 2 == 0"], answer: 0 },
      { question: "total += i 等价于？", options: ["total = total + i", "total = i", "i = i + total", "total = total - i"], answer: 0 },
      { question: "内层循环能读取外层循环变量吗？", options: ["能", "不能", "会报错", "只能读数字"], answer: 0 },
    ],
    hints: [
      "仙鹤传书：五题分别考：嵌套次数、取余、偶数判断、累加、作用域。",
      "前辈点拨：7 除以 2 余 1；嵌套总次数相乘。",
    ],
  },
];
