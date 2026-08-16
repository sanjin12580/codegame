// ============ 灵田·第一章（输出与变量） ============
// 知识点：print / 变量 / 字符串拼接 / 类型转换

export default [
  {
    id: "py-1-1",
    lang: "python",
    type: "lesson",
    chapter: 1,
    title: "灵田初探 · 输出",
    xp: 25,
    story:
      "你踏入灵田（Python）。这里灵气如诗，代码简洁如行云流水。你的第一道仙术是 print——把括号里的内容输出到灵力流转面板。",
    concept: [
      {
        heading: "print · 输出仙术",
        body:
          "print 把括号里的内容输出。文字用引号包裹，Python 不需要分号收尾。",
        code: 'print("灵气入体")',
      },
      {
        heading: "变量 · 无需声明类型",
        body:
          "Python 的变量不用写类型，直接赋值即可，简洁如诗。",
        code: 'power = 100\nname = "青霜剑"',
      },
      {
        heading: "拼接与转换",
        body:
          "字符串与数字拼接时，需先用 str() 把数字转成文字。",
        code: 'power = 100\nprint("灵力值：" + str(power))',
      },
    ],
    starterCode: 'print("灵气入体")',
    solution: 'print("灵气入体")',
    mode: "program",
    tests: [
      { name: "输出「灵气入体」", expect: "灵气入体" },
    ],
    hints: [
      "仙鹤传书：示例代码即完整解法，直接运行。",
      "前辈点拨：print 括号里的文字原样输出。",
    ],
  },

  {
    id: "py-1-2",
    lang: "python",
    type: "challenge",
    chapter: 1,
    title: "存储灵力 · 变量",
    xp: 30,
    story:
      "你测得一道灵力值为 100。把它存进变量，再输出成一句记录。",
    task:
      "代码已赋值 power = 100。请补全 print，输出「灵力值：100」（提示：用 str(power) 把数字转成文字拼接）。",
    starterCode: 'power = 100\nprint()',
    solution: 'power = 100\nprint("灵力值：" + str(power))',
    mode: "program",
    tests: [
      { name: "输出「灵力值：100」", expect: "灵力值：100" },
    ],
    bonusGoals: [
      { name: "使用了 str() 转换", check: "uses:str" },
    ],
    hints: [
      "仙鹤传书：print(\"灵力值：\" + str(power))",
      "前辈点拨：str(power) 把数字 100 变成文字「100」再拼接。",
    ],
  },

  {
    id: "py-1-3",
    lang: "python",
    type: "challenge",
    chapter: 1,
    title: "修复仙术 · 运算纠错",
    xp: 35,
    story:
      "灵田石板上刻着一道算错的仙术：本意是「基础灵力 + 额外灵力」的总和，却算成了减法。找出错误并修复。",
    task:
      "下面代码本意输出总灵力（power + bonus = 150），但现在算错了。把运算符改对，使输出为「150」。",
    starterCode: 'power = 100\nbonus = 50\nprint(power - bonus)',
    solution: 'power = 100\nbonus = 50\nprint(power + bonus)',
    mode: "program",
    tests: [
      { name: "输出总灵力 150", expect: "150" },
    ],
    hints: [
      "仙鹤传书：总和应使用 + 号。",
      "前辈点拨：把 power - bonus 改成 power + bonus。",
    ],
  },

  {
    id: "py-1-4",
    lang: "python",
    type: "quiz",
    chapter: 1,
    title: "灵田初识 · 过关测验",
    xp: 30,
    story: "灵田的田灵现形，考你五问基本功。",
    quiz: [
      { question: "Python 中输出文字用哪个函数？", options: ["print()", "console.log()", "echo", "output()"], answer: 0 },
      { question: "Python 声明变量需要写类型吗？", options: ["不需要，直接赋值", "需要写 int", "需要写 var", "需要写 let"], answer: 0 },
      { question: "把数字 100 转成文字，用？", options: ["str(100)", "int(100)", "text(100)", "num(100)"], answer: 0 },
      { question: "Python 语句末尾需要分号吗？", options: ["不需要", "需要", "看情况", "必须"], answer: 0 },
      { question: '"天" + "地" 的结果是？', options: ['"天地"', '"天+地"', "报错", "None"], answer: 0 },
    ],
    hints: [
      "仙鹤传书：五题分别考：print、变量、str、分号、拼接。",
      "前辈点拨：Python 简洁，变量不用类型、语句不用分号。",
    ],
  },
];
