// ============ 第六章·炼器图谱（对象与字符串） ============
// 知识点：对象字面量 / 属性访问 / 字符串 length 与方法 / function 模式多测试

export default [
  // ---- 6-1 lesson ----
  {
    id: "js-6-1",
    lang: "javascript",
    type: "lesson",
    chapter: 6,
    title: "炼器图谱 · 对象",
    xp: 25,
    story:
      "每件法宝都有一堆属性——名字、品级、灵力。散落的属性难以管理，长老教你用「对象」把相关属性装进一张图谱里。",
    concept: [
      {
        heading: "对象 · 一物一图谱",
        body:
          "对象用花括号 { } 包裹若干「键: 值」对，键值之间用冒号，多对之间用逗号。键是属性的名字，值是该属性的数据。",
        code: 'let sword = {\n  name: "青霜剑",\n  rank: "上品",\n  power: 100\n};',
      },
      {
        heading: "访问属性 · 点号取物",
        body:
          "用「对象名.键」即可取出对应属性的值，就像从图谱上查找某一栏。",
        code: 'let sword = { name: "青霜剑", rank: "上品" };\nconsole.log(sword.name); // 青霜剑',
      },
      {
        heading: "对象里也能放数字",
        body:
          "属性值可以是字符串、数字等任意类型。上面的 power 就是数字 100，可以直接参与运算。",
        code: 'let sword = { name: "青霜剑", power: 100 };\nconsole.log(sword.power + 50); // 150',
      },
    ],
    starterCode: 'let sword = { name: "青霜剑", rank: "上品", power: 100 };\nconsole.log(sword.name);',
    solution: 'let sword = { name: "青霜剑", rank: "上品", power: 100 };\nconsole.log(sword.name);',
    mode: "program",
    tests: [
      { name: "输出法宝名「青霜剑」", expect: "青霜剑" },
    ],
    hints: [
      "仙鹤传书：示例代码即完整解法，直接运行查看对象属性。",
      "前辈点拨：sword.name 取的是 name 键对应的值「青霜剑」。",
    ],
  },

  // ---- 6-2 challenge ----
  {
    id: "js-6-2",
    lang: "javascript",
    type: "challenge",
    chapter: 6,
    title: "鉴定法宝 · 拼接属性",
    xp: 30,
    story:
      "你从旧物堆中翻出一瓶「筑基丹」，需将它的名称与数量登记在案。用对象存属性，再把属性拼接成一句记录。",
    task:
      "代码中已有对象 dan（含 name 与 count）。请用 console.log 输出「筑基丹 x 3」（把 name、字符串 \" x \"、count 拼接起来）。",
    starterCode: 'let dan = { name: "筑基丹", count: 3 };\nconsole.log();',
    solution: 'let dan = { name: "筑基丹", count: 3 };\nconsole.log(dan.name + " x " + dan.count);',
    mode: "program",
    tests: [
      { name: "输出「筑基丹 x 3」", expect: "筑基丹 x 3" },
    ],
    bonusGoals: [
      { name: "仅用 2 行完成", check: "lines<=2" },
    ],
    hints: [
      "仙鹤传书：用 + 把 dan.name、\" x \"、dan.count 三个部分连起来。",
      "前辈点拨：dan.count 是数字 3，与字符串拼接时会自动转成文字「3」。",
    ],
  },

  // ---- 6-3 challenge（function 模式，多测试） ----
  {
    id: "js-6-3",
    lang: "javascript",
    type: "challenge",
    chapter: 6,
    title: "铭刻剑名 · 字符串长度",
    xp: 35,
    story:
      "给宝剑铭刻剑名，需先量度剑名长度，方能在剑身上排版。你写一个法诀，能算出任意剑名有多少个字。",
    task:
      "请定义函数 swordInfo(name)：接收一个字符串 name，返回它的长度（用 name.length）。系统会用它测试多组剑名。",
    starterCode: 'function swordInfo(name) {\n  // 返回 name 的长度\n}',
    solution: 'function swordInfo(name) {\n  return name.length;\n}',
    mode: "function",
    fn: "swordInfo",
    tests: [
      { name: "swordInfo(\"青霜剑\") = 3", args: ["青霜剑"], expect: 3 },
      { name: "swordInfo(\"干将\") = 2", args: ["干将"], expect: 2 },
      { name: "swordInfo(\"轩辕夏禹剑\") = 5", args: ["轩辕夏禹剑"], expect: 5 },
    ],
    bonusGoals: [
      { name: "使用了 return", check: "uses:return" },
    ],
    hints: [
      "仙鹤传书：字符串的 .length 属性返回字符个数，用 return 把它交还。",
      "前辈点拨：函数体只需一行 return name.length;。",
    ],
  },

  // ---- 6-4 quiz ----
  {
    id: "js-6-4",
    lang: "javascript",
    type: "quiz",
    chapter: 6,
    title: "图谱铭刻 · 过关测验",
    xp: 30,
    story:
      "器灵再考五问，涉及对象与字符串的玄机。答对，你便真正掌握了「图谱」与「铭刻」两门小术。",
    quiz: [
      {
        question: "访问对象 sword 的 name 属性，应写？",
        options: ["sword.name", "sword->name", "name.sword", "sword(name)"],
        answer: 0,
      },
      {
        question: "对象 { a: 1, b: 2 } 里，键 b 的值是？",
        options: ["2", "1", "b", "a"],
        answer: 0,
      },
      {
        question: '字符串 "灵剑" 的 .length 是多少？',
        options: ["2", "1", "4", "3"],
        answer: 0,
      },
      {
        question: "对象里的属性值类型可以是？",
        options: ["字符串、数字等多种类型", "只能是字符串", "只能是数字", "只能是布尔值"],
        answer: 0,
      },
      {
        question: "function 关键字的作用是？",
        options: ["定义一个函数", "声明一个变量", "创建一个数组", "开始一个循环"],
        answer: 0,
      },
    ],
    hints: [
      "仙鹤传书：五题分别考：属性访问、键值、字符串长度、属性类型、函数关键字。",
      "前辈点拨：「灵剑」是两个字，length 为 2。",
    ],
  },
];
