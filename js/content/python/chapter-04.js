// ============ 灵田·第四章（函数） ============
export default [
  {
    id: "py-4-1",
    lang: "python",
    type: "lesson",
    chapter: 4,
    title: "炼制法诀 · 函数",
    xp: 25,
    story:
      "把一组仙术打包成可反复施展的「法诀」——这就是函数。定义一次，随处调用。",
    concept: [
      {
        heading: "def 定义函数",
        body:
          "用 def 关键字定义函数，函数名后跟括号与冒号，函数体缩进。",
        code: 'def greet():\n    print("法宝出炉")',
      },
      {
        heading: "调用函数",
        body:
          "定义只是「学会招式」，调用（写函数名加括号）才真正施展。",
        code: 'greet()\ngreet()',
      },
      {
        heading: "参数与返回值",
        body:
          "函数可接收参数，用 return 返回结果。",
        code: 'def add(a, b):\n    return a + b',
      },
    ],
    starterCode: 'def greet():\n    print("法宝出炉")\n\ngreet()',
    solution: 'def greet():\n    print("法宝出炉")\n\ngreet()',
    mode: "program",
    tests: [
      { name: "输出「法宝出炉」", expect: "法宝出炉" },
    ],
    hints: [
      "仙鹤传书：示例代码即完整解法。",
      "前辈点拨：定义 greet 后调用 greet() 才会执行。",
    ],
  },

  {
    id: "py-4-2",
    lang: "python",
    type: "challenge",
    chapter: 4,
    title: "注入材料 · 函数参数",
    xp: 35,
    story:
      "炼制法诀需要传入不同材料。函数接收「参数」，让同一招式应对不同输入。",
    task:
      "请定义函数 add(a, b)：返回 a 与 b 之和。系统会用多组数字测试。",
    starterCode: 'def add(a, b):\n    # 返回 a + b',
    solution: 'def add(a, b):\n    return a + b',
    mode: "function",
    fn: "add",
    tests: [
      { name: "add(1,2) = 3", args: [1, 2], expect: 3 },
      { name: "add(10,20) = 30", args: [10, 20], expect: 30 },
      { name: "add(-5,5) = 0", args: [-5, 5], expect: 0 },
    ],
    bonusGoals: [
      { name: "使用了 return", check: "uses:return" },
    ],
    hints: [
      "仙鹤传书：函数体只需 return a + b。",
      "前辈点拨：return 把结果交还给调用者。",
    ],
  },

  {
    id: "py-4-3",
    lang: "python",
    type: "challenge",
    chapter: 4,
    title: "灵药相较 · 返回值",
    xp: 40,
    story:
      "两种灵药比药力，需判出更高者。写一个函数返回两个数中的较大值。",
    task:
      "请定义函数 max_value(a, b)：返回 a 与 b 中较大的那个（用 if 判断）。",
    starterCode: 'def max_value(a, b):\n    # 返回较大值',
    solution: 'def max_value(a, b):\n    if a > b:\n        return a\n    return b',
    mode: "function",
    fn: "max_value",
    tests: [
      { name: "max_value(3,5) = 5", args: [3, 5], expect: 5 },
      { name: "max_value(10,2) = 10", args: [10, 2], expect: 10 },
      { name: "max_value(7,7) = 7", args: [7, 7], expect: 7 },
    ],
    bonusGoals: [
      { name: "使用了 if", check: "uses:if" },
      { name: "使用了 return", check: "uses:return" },
    ],
    hints: [
      "仙鹤传书：if a > b:\n    return a\nreturn b",
      "前辈点拨：a == b 时走哪个分支结果都一样。",
    ],
  },

  {
    id: "py-4-4",
    lang: "python",
    type: "quiz",
    chapter: 4,
    title: "法诀之道 · 过关测验",
    xp: 30,
    story: "田灵考你五问函数之道。",
    quiz: [
      { question: "Python 定义函数用哪个关键字？", options: ["def", "function", "fun", "lambda"], answer: 0 },
      { question: "函数参数的作用是？", options: ["接收调用时传入的值", "声明变量类型", "输出文字", "控制循环"], answer: 0 },
      { question: "return a + b 的作用是？", options: ["把结果交给调用者", "结束程序", "打印结果", "清空变量"], answer: 0 },
      { question: "调用函数 add(1, 2) 的写法是？", options: ["add(1, 2)", "Add(1,2)", "add 1 2", "call add"], answer: 0 },
      { question: "函数体用什么表示？", options: ["缩进", "大括号", "分号", "冒号"], answer: 0 },
    ],
    hints: [
      "仙鹤传书：五题分别考：def、参数、return、调用、缩进。",
      "前辈点拨：Python 函数体靠缩进划分。",
    ],
  },
];
