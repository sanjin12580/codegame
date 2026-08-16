// ============ 第一章·修复传送阵 ============
// 知识点：console.log 输出 / 变量 / 字符串拼接 / 数字运算

export default [
  // ---- 1-1 lesson ----
  {
    id: "js-1-1",
    lang: "javascript",
    type: "lesson",
    chapter: 1,
    title: "书写符文 · console.log",
    xp: 15,
    story:
      "仙门通往凡间的传送阵被魔障侵蚀，阵纹残缺，无法运转。长老将修复阵纹的任务交给你：" +
      "「阵纹以代码书写，学会输出符文，方能修补阵法。」你的第一道任务是——让传送阵宣告它已修复。",
    concept: [
      {
        heading: "输出符文 · console.log",
        body:
          "console.log 是编程中最常用的仙术：把括号内的内容输出到面板，用于查看仙术运行的结果。文字必须用引号包裹。",
        code: 'console.log("传送阵已修复");',
      },
      {
        heading: "一行一句咒语",
        body:
          "每道仙术指令占一行，行末以分号收功。多条指令按顺序依次施展，天地（计算机）会逐行执行。",
        code: 'console.log("阵纹闪烁");\nconsole.log("灵气贯通");',
      },
    ],
    starterCode: 'console.log("");',
    solution: 'console.log("传送阵已修复");',
    mode: "program",
    tests: [
      { name: "输出「传送阵已修复」", expect: "传送阵已修复" },
    ],
    hints: [
      "仙鹤传书：把空引号里的内容改成：传送阵已修复",
      "前辈点拨：正确的写法是 console.log(\"传送阵已修复\"); 引号内的文字要和任务一字不差。",
    ],
  },

  // ---- 1-2 challenge ----
  {
    id: "js-1-2",
    lang: "javascript",
    type: "challenge",
    chapter: 1,
    title: "存储灵力 · 变量",
    xp: 20,
    story:
      "传送阵的阵基需要持续注入灵力。可是灵力时强时弱，你需要一件能「存住」灵力的器物——这就是变量。",
    task:
      "代码中已用 let 声明了变量 name 并存入「你」字。请用 console.log 把 name 和「踏入传送阵」拼接输出，让阵灵知晓来者何人。",
    starterCode: 'let name = "你";\nconsole.log();',
    solution: 'let name = "你";\nconsole.log(name + "踏入传送阵");',
    mode: "program",
    tests: [
      { name: "输出「你踏入传送阵」", expect: "你踏入传送阵" },
    ],
    bonusGoals: [
      { name: "仅用 2 行完成（阵纹精简）", check: "lines<=2" },
    ],
    hints: [
      "仙鹤传书：变量存住灵力后，要用它：name + \"踏入传送阵\" 就是拼接。",
      "前辈点拨：console.log 括号里写 name + \"踏入传送阵\"，注意 + 号两边的内容要拼接成一个完整句子。",
    ],
  },

  // ---- 1-3 challenge ----
  {
    id: "js-1-3",
    lang: "javascript",
    type: "challenge",
    chapter: 1,
    title: "串联符文 · 字符串拼接",
    xp: 25,
    story:
      "传送阵的核心咒语被拆成了三段符文，散落在阵基各处。只有把三段符文按序串联，咒语才能完整生效。",
    task:
      "代码中已有三段符文（字符串）。请用 + 号把它们依次拼接，并用 console.log 输出完整咒语「天地无极 乾坤借法」。",
    starterCode:
      'let part1 = "天地";\nlet part2 = "无极";\nlet part3 = "乾坤";\nlet part4 = "借法";\nconsole.log();',
    solution:
      'let part1 = "天地";\nlet part2 = "无极";\nlet part3 = "乾坤";\nlet part4 = "借法";\nconsole.log(part1 + part2 + " " + part3 + part4);',
    mode: "program",
    tests: [
      { name: "输出「天地无极 乾坤借法」", expect: "天地无极 乾坤借法" },
    ],
    bonusGoals: [
      { name: "仅用 6 行完成", check: "lines<=6" },
    ],
    hints: [
      "仙鹤传书：+ 号可以把字符串像串珠子一样连起来；注意中间的空格也是一段符文。",
      "前辈点拨：console.log(part1 + part2 + \" \" + part3 + part4); 别忘了变量之间要有空格的那一段。",
    ],
  },

  // ---- 1-4 quiz ----
  {
    id: "js-1-4",
    lang: "javascript",
    type: "quiz",
    chapter: 1,
    title: "阵法初窥 · 过关测验",
    xp: 20,
    story:
      "传送阵重新亮起，阵灵化作一位白发老者，抚须笑道：「小友根基尚浅，老夫考你一考，答对便放你过阵。」",
    quiz: [
      {
        question: "要在面板输出文字「灵气入体」，应该怎么写？",
        options: [
          'console.log("灵气入体")',
          'output("灵气入体")',
          'print 灵气入体',
          'log(灵气入体)',
        ],
        answer: 0,
      },
      {
        question: "下列哪个关键字可以声明一个变量？",
        options: ["let", "int", "string", "variable"],
        answer: 0,
      },
      {
        question: '字符串 "天" + "地" 的结果是？',
        options: ['"天地"', '"天+地"', "报错", "undefined"],
        answer: 0,
      },
      {
        question: "console.log(1 + 2) 会输出什么？",
        options: ["3", '"12"', "12", "报错"],
        answer: 0,
      },
    ],
    hints: [
      "仙鹤传书：回忆一下玉简上记载的内容——输出用 console.log，变量用 let，+ 号既能拼接文字也能做数字运算。",
      "前辈点拨：四题分别对应：输出语句、变量声明、字符串拼接、数字运算。",
    ],
  },
];
