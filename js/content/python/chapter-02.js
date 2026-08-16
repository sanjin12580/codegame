// ============ 灵田·第二章（条件判断） ============
export default [
  {
    id: "py-2-1",
    lang: "python",
    type: "lesson",
    chapter: 2,
    title: "辨识敌友 · if 判断",
    xp: 25,
    story:
      "灵田深处有一道禁制，会读取来者的心性：心怀恶念则触发杀阵，心怀善念则放行。用 if 判断来决定。",
    concept: [
      {
        heading: "if · 如果",
        body:
          "if 仙术：条件为真（True）时执行缩进的语句块。Python 用缩进表示代码块，不用大括号。",
        code: 'is_enemy = False\nif is_enemy:\n    print("出手")\nelse:\n    print("让路")',
      },
      {
        heading: "else · 否则",
        body:
          "if 后面可跟 else：条件为假时执行 else 块。注意 if 和 else 后都要加冒号。",
        code: 'power = 80\nif power > 100:\n    print("灵力充沛")\nelse:\n    print("灵力不足")',
      },
      {
        heading: "缩进很重要",
        body:
          "Python 靠缩进划分代码块，同一块的语句必须对齐（通常 4 个空格）。",
        code: 'if True:\n    print("第一句")\n    print("第二句")  # 同块',
      },
    ],
    starterCode: 'is_enemy = False\nif is_enemy:\n    print("出手")\nelse:\n    print("让路")',
    solution: 'is_enemy = False\nif is_enemy:\n    print("出手")\nelse:\n    print("让路")',
    mode: "program",
    tests: [
      { name: "输出「让路」", expect: "让路" },
    ],
    hints: [
      "仙鹤传书：is_enemy 为 False，执行 else 分支。",
      "前辈点拨：示例代码即完整解法。",
    ],
  },

  {
    id: "py-2-2",
    lang: "python",
    type: "challenge",
    chapter: 2,
    title: "测探灵力 · 比较运算",
    xp: 30,
    story:
      "你凝聚灵压轰击禁制核心：灵压 ≥ 100 则现出裂缝，否则纹丝不动。",
    task:
      "代码已赋值 power = 120。请补全 else 分支：当 power 不足 100 时输出「结界纹丝不动」。",
    starterCode: 'power = 120\nif power >= 100:\n    print("结界出现裂缝")\nelse:\n    print()',
    solution: 'power = 120\nif power >= 100:\n    print("结界出现裂缝")\nelse:\n    print("结界纹丝不动")',
    mode: "program",
    tests: [
      { name: "输出「结界出现裂缝」", expect: "结界出现裂缝" },
    ],
    bonusGoals: [
      { name: "使用了 else", check: "uses:else" },
    ],
    hints: [
      "仙鹤传书：120 >= 100 为真，执行 if 分支；补全 else 分支文字。",
      "前辈点拨：else 分支写 print(\"结界纹丝不动\")。",
    ],
  },

  {
    id: "py-2-3",
    lang: "python",
    type: "challenge",
    chapter: 2,
    title: "双重禁制 · 逻辑与",
    xp: 35,
    story:
      "禁制最深处设下双重禁制：必须同时「持令牌」且「念对咒语」才能破除。Python 用 and 表示「且」。",
    task:
      "代码已赋值 has_token 与 knows_spell 均为 True。请补全 else 分支，输出「禁制纹丝不动」。",
    starterCode: 'has_token = True\nknows_spell = True\nif has_token and knows_spell:\n    print("禁制破除")\nelse:\n    print()',
    solution: 'has_token = True\nknows_spell = True\nif has_token and knows_spell:\n    print("禁制破除")\nelse:\n    print("禁制纹丝不动")',
    mode: "program",
    tests: [
      { name: "输出「禁制破除」", expect: "禁制破除" },
    ],
    bonusGoals: [
      { name: "使用了 and", check: "uses:and" },
    ],
    hints: [
      "仙鹤传书：and 表示「且」，两边都为 True 才为 True。",
      "前辈点拨：补全 else 分支文字即可。",
    ],
  },

  {
    id: "py-2-4",
    lang: "python",
    type: "quiz",
    chapter: 2,
    title: "破禁之道 · 过关测验",
    xp: 30,
    story: "禁制碎裂，田灵考你五问判断之道。",
    quiz: [
      { question: "if 条件为 True 时执行哪部分？", options: ["if 缩进块", "else 缩进块", "两部分都执行", "都不执行"], answer: 0 },
      { question: "判断两个值相等用？", options: ["==", "=", "=>", "!="], answer: 0 },
      { question: "Python 中「且」用哪个关键字？", options: ["and", "&&", "or", "not"], answer: 0 },
      { question: "Python 代码块用什么划分？", options: ["缩进", "大括号 { }", "分号", "小括号"], answer: 0 },
      { question: "power = 80，判断 power > 100 的结果是？", options: ["False", "True", "报错", "None"], answer: 0 },
    ],
    hints: [
      "仙鹤传书：五题分别考：if 逻辑、相等、and、缩进、比较结果。",
      "前辈点拨：80 大于 100 为假，结果是 False。",
    ],
  },
];
