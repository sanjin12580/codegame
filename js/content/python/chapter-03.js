// ============ 灵田·第三章（循环） ============
export default [
  {
    id: "py-3-1",
    lang: "python",
    type: "lesson",
    chapter: 3,
    title: "周天运转 · for 循环",
    xp: 25,
    story:
      "灵田的灵泉需按周天规律反复灌溉。Python 用 for 循环 + range 让一段仙术反复执行。",
    concept: [
      {
        heading: "for + range",
        body:
          "range(n) 生成 0 到 n-1 的序列，for 循环依次取出每个数。",
        code: 'for i in range(3):\n    print("第" + str(i) + "圈")',
      },
      {
        heading: "range 的起止",
        body:
          "range(a, b) 生成从 a 到 b-1 的序列（不含 b）。",
        code: 'for i in range(1, 4):\n    print(i)  # 1, 2, 3',
      },
      {
        heading: "循环变量",
        body:
          "循环变量 i 在每次循环中依次取序列里的值，无需手动加一。",
        code: 'for i in range(3):\n    print(i)  # 0, 1, 2',
      },
    ],
    starterCode: 'for i in range(3):\n    print("第" + str(i) + "圈")',
    solution: 'for i in range(3):\n    print("第" + str(i) + "圈")',
    mode: "program",
    tests: [
      { name: "输出三圈", expect: ["第0圈", "第1圈", "第2圈"] },
    ],
    hints: [
      "仙鹤传书：示例代码即完整解法。",
      "前辈点拨：range(3) 生成 0、1、2 三个数。",
    ],
  },

  {
    id: "py-3-2",
    lang: "python",
    type: "challenge",
    chapter: 3,
    title: "持续灌溉 · while 循环",
    xp: 30,
    story:
      "灵泉裂缝需持续灌溉直至弥合。你不知道要多少次，只知道「未合就继续」——用 while 循环。",
    task:
      "代码已赋值 n = 0。请用 while 循环：当 n < 3 时，先 n = n + 1 再输出「灵力汇聚」，让面板出现三行。",
    starterCode: 'n = 0\n# 补全 while 循环',
    solution: 'n = 0\nwhile n < 3:\n    n = n + 1\n    print("灵力汇聚")',
    mode: "program",
    tests: [
      { name: "输出三行「灵力汇聚」", expect: "灵力汇聚" },
    ],
    bonusGoals: [
      { name: "使用了 while", check: "uses:while" },
    ],
    hints: [
      "仙鹤传书：while n < 3:\n    n = n + 1\n    print(\"灵力汇聚\")",
      "前辈点拨：先 n = n + 1 再输出，否则 n 永远小于 3 会死循环。",
    ],
  },

  {
    id: "py-3-3",
    lang: "python",
    type: "challenge",
    chapter: 3,
    title: "灵泉计数 · 循环实战",
    xp: 35,
    story:
      "记录灵泉每一次灌溉：从第一次到第五次依次报数。",
    task:
      "请用 for 循环输出五行：第1次运转、第2次运转、……、第5次运转。（用 range(1, 6)。）",
    starterCode: '# 用 for 循环输出 5 行运转记录',
    solution: 'for i in range(1, 6):\n    print("第" + str(i) + "次运转")',
    mode: "program",
    tests: [
      {
        name: "输出五行运转记录",
        expect: ["第1次运转", "第2次运转", "第3次运转", "第4次运转", "第5次运转"],
      },
    ],
    bonusGoals: [
      { name: "使用了 for 循环", check: "uses:for" },
    ],
    hints: [
      "仙鹤传书：for i in range(1, 6): 生成 1 到 5。",
      "前辈点拨：循环体内 print(\"第\" + str(i) + \"次运转\")。",
    ],
  },

  {
    id: "py-3-4",
    lang: "python",
    type: "quiz",
    chapter: 3,
    title: "灵泉循环 · 过关测验",
    xp: 30,
    story: "灵泉运转如常，田灵考你五问循环之道。",
    quiz: [
      { question: "range(3) 生成哪些数？", options: ["0、1、2", "1、2、3", "0、1、2、3", "3 个 3"], answer: 0 },
      { question: "range(1, 6) 生成哪些数？", options: ["1 到 5", "1 到 6", "0 到 5", "6 个 1"], answer: 0 },
      { question: "while True 会？", options: ["死循环", "执行 1 次", "不执行", "报错"], answer: 0 },
      { question: "for i in range(3) 中 i 依次是？", options: ["0、1、2", "1、2、3", "3、2、1", "0、0、0"], answer: 0 },
      { question: "Python 循环体用什么表示？", options: ["缩进", "大括号", "分号", "逗号"], answer: 0 },
    ],
    hints: [
      "仙鹤传书：五题分别考：range、起止、死循环、循环变量、缩进。",
      "前辈点拨：range(n) 从 0 开始，到 n-1 结束。",
    ],
  },
];
