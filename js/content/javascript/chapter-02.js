// ============ 第二章·破除魔障结界 ============
// 知识点：if/else / 比较运算符 / 逻辑运算符 / 多分支

export default [
  // ---- 2-1 lesson ----
  {
    id: "js-2-1",
    lang: "javascript",
    type: "lesson",
    chapter: 2,
    title: "辨识敌友 · if 判断",
    xp: 15,
    story:
      "穿过传送阵，前方是一道漆黑如墨的结界——魔障布下的拦路禁制。结界会读取来者的心意：心怀恶意者，万劫不复；心怀善意者，放行通过。你必须学会「判断」。",
    concept: [
      {
        heading: "if · 如果",
        body:
          "if 是编程中的「抉择仙术」：括号里的条件为真（true）时，执行大括号里的指令；为假（false）时跳过。",
        code: 'let isEnemy = false;\nif (isEnemy) {\n  console.log("出手");\n} else {\n  console.log("让路");\n}',
      },
      {
        heading: "else · 否则",
        body:
          "if 后面可以跟 else：条件为假时，执行 else 里的指令。这样无论真假，仙术都有应对。注意大括号 { } 圈住要执行的指令块。",
        code: 'let spirit = 80;\nif (spirit > 100) {\n  console.log("灵力充沛");\n} else {\n  console.log("灵力不足");\n}',
      },
    ],
    starterCode:
      'let isEnemy = false;\nif (isEnemy) {\n  console.log("出手");\n} else {\n  console.log("");\n}',
    solution:
      'let isEnemy = false;\nif (isEnemy) {\n  console.log("出手");\n} else {\n  console.log("让路");\n}',
    mode: "program",
    tests: [
      { name: "结界判定放行，输出「让路」", expect: "让路" },
    ],
    hints: [
      "仙鹤传书：isEnemy 是 false，所以会执行 else 里的指令——把空引号填上「让路」。",
      "前辈点拨：else 大括号里的 console.log 应输出「让路」二字，与任务要求一致。",
    ],
  },

  // ---- 2-2 challenge ----
  {
    id: "js-2-2",
    lang: "javascript",
    type: "challenge",
    chapter: 2,
    title: "测探灵力 · 比较运算符",
    xp: 25,
    story:
      "结界深处，一颗「魔障核心」正在吞噬天地灵气。你凝聚灵压轰击核心：灵压足够强，结界便出现裂缝；灵压不足，则纹丝不动。",
    task:
      "代码中已有变量 power（你的灵压）。请用 if/else 判断：若 power >= 100，输出「结界出现裂缝」；否则输出「结界纹丝不动」。",
    starterCode:
      'let power = 120;\nif (power >= 100) {\n  console.log("结界出现裂缝");\n} else {\n  console.log("");\n}',
    solution:
      'let power = 120;\nif (power >= 100) {\n  console.log("结界出现裂缝");\n} else {\n  console.log("结界纹丝不动");\n}',
    mode: "program",
    tests: [
      { name: "灵压足够，输出「结界出现裂缝」", expect: "结界出现裂缝" },
    ],
    bonusGoals: [
      { name: "使用了 else（双路应对）", check: "uses:else" },
    ],
    hints: [
      "仙鹤传书：120 >= 100 为真，执行 if 里的指令。把 else 里的空引号补上「结界纹丝不动」即可。",
      "前辈点拨：比较运算符 >= 表示「大于等于」；条件为真走 if，为假走 else，两处都要写完整。",
    ],
  },

  // ---- 2-3 challenge ----
  {
    id: "js-2-3",
    lang: "javascript",
    type: "challenge",
    chapter: 2,
    title: "多重禁制 · 逻辑运算符",
    xp: 30,
    story:
      "结界最深处设下双重禁制：必须同时持有「通行令牌」并念出「正确咒语」，禁制才会破除。缺一不可——这需要逻辑判断。",
    task:
      "代码中已有变量 hasToken（有无令牌）与 knowsSpell（咒语是否正确）。请用 if 判断：两者都为真时，输出「禁制破除」；否则输出「禁制纹丝不动」。",
    starterCode:
      'let hasToken = true;\nlet knowsSpell = true;\nif (hasToken && knowsSpell) {\n  console.log("禁制破除");\n} else {\n  console.log("");\n}',
    solution:
      'let hasToken = true;\nlet knowsSpell = true;\nif (hasToken && knowsSpell) {\n  console.log("禁制破除");\n} else {\n  console.log("禁制纹丝不动");\n}',
    mode: "program",
    tests: [
      { name: "双重条件满足，输出「禁制破除」", expect: "禁制破除" },
    ],
    bonusGoals: [
      { name: "使用了逻辑与 &&", check: "uses:&&" },
    ],
    hints: [
      "仙鹤传书：&& 表示「且」——两边都为 true 才为 true。两个条件都满足，会执行 if 里的指令。",
      "前辈点拨：把 else 里的空引号补上「禁制纹丝不动」；注意 if 条件是 hasToken && knowsSpell。",
    ],
  },

  // ---- 2-4 quiz ----
  {
    id: "js-2-4",
    lang: "javascript",
    type: "quiz",
    chapter: 2,
    title: "破禁之道 · 过关测验",
    xp: 25,
    story:
      "结界轰然碎裂，一道虚影浮现：「能破我禁制，算你有些悟性。最后考你几问，答对便放你前行。」",
    quiz: [
      {
        question: "if (条件) 中条件为 true 时，执行哪一部分？",
        options: ["if 大括号内的指令", "else 大括号内的指令", "两部分都执行", "两部分都不执行"],
        answer: 0,
      },
      {
        question: "判断两个值是否严格相等，应使用哪个运算符？",
        options: ["===", "=", "=>", "!="],
        answer: 0,
      },
      {
        question: "运算符 && 表示什么？",
        options: ["且（两边都为真才为真）", "或（一边为真即为真）", "非（取反）", "相加"],
        answer: 0,
      },
      {
        question: "灵压 power = 80，判断 power > 100 的结果是？",
        options: ["false", "true", "报错", "undefined"],
        answer: 0,
      },
    ],
    hints: [
      "仙鹤传书：四题分别考：if 的执行逻辑、严格相等符号、逻辑与、比较结果。",
      "前辈点拨：80 大于 100 是假的，结果为 false。",
    ],
  },
];
