// ============ 第四章·炼制本命法宝 ============
// 知识点：函数定义与调用 / 函数参数 / 函数返回值 / 数组

export default [
  // ---- 4-1 lesson ----
  {
    id: "js-4-1",
    lang: "javascript",
    type: "lesson",
    chapter: 4,
    title: "铸造法诀 · 函数",
    xp: 20,
    story:
      "魔尊将至，你需要一件本命法宝。长老传你一套「铸造法诀」——把一组仙术指令打包成可以反复施展的招式，这便是函数。",
    concept: [
      {
        heading: "函数 · 可复用的招式",
        body:
          "function 声明一个函数：给它起个名字，把一组指令装进大括号。定义之后，写函数名加括号 greet() 即可施展（调用）。",
        code: 'function greet() {\n  console.log("法宝出炉");\n}\ngreet();',
      },
      {
        heading: "先定义，后调用",
        body:
          "函数定义只是「学会招式」，不会立刻执行；只有调用它（写上函数名和括号）才会真正施展。同一招式可以反复调用。",
        code: 'function greet() {\n  console.log("法宝出炉");\n}\ngreet();\ngreet();',
      },
    ],
    starterCode:
      'function greet() {\n  console.log("");\n}\ngreet();',
    solution:
      'function greet() {\n  console.log("法宝出炉");\n}\ngreet();',
    mode: "program",
    tests: [
      { name: "施展法诀，输出「法宝出炉」", expect: "法宝出炉" },
    ],
    bonusGoals: [
      { name: "使用了函数 function", check: "uses:function" },
    ],
    hints: [
      "仙鹤传书：把 greet 函数大括号里的空引号填上「法宝出炉」。",
      "前辈点拨：函数定义好之后，末尾的 greet(); 就是调用它——补全 console.log 里的文字即可。",
    ],
  },

  // ---- 4-2 challenge ----
  {
    id: "js-4-2",
    lang: "javascript",
    type: "challenge",
    chapter: 4,
    title: "注入材料 · 函数参数",
    xp: 25,
    story:
      "炼器炉已备好。铸造法诀需要注入不同的天材地宝——玄铁、寒冰、天火。函数可以接收「参数」，让同一招式应对不同的材料。",
    task:
      "代码中已有函数 forge(material)，它把传入的材料名输出出来。请调用它三次：分别传入「玄铁」「寒冰」「天火」，让面板输出三行铸炼记录。",
    starterCode:
      'function forge(material) {\n  console.log(material + "铸就");\n}\n',
    solution:
      'function forge(material) {\n  console.log(material + "铸就");\n}\nforge("玄铁");\nforge("寒冰");\nforge("天火");',
    mode: "program",
    tests: [
      { name: "输出「玄铁铸就」", expect: "玄铁铸就" },
      { name: "输出「寒冰铸就」", expect: "寒冰铸就" },
      { name: "输出「天火铸就」", expect: "天火铸就" },
    ],
    bonusGoals: [
      { name: "调用了三次函数", check: "uses:forge" },
    ],
    hints: [
      "仙鹤传书：调用函数时把材料名放进括号：forge(\"玄铁\")，依次三次。",
      "前辈点拨：在函数定义之后补三行调用，参数分别用双引号包住三种材料名。",
    ],
  },

  // ---- 4-3 challenge ----
  {
    id: "js-4-3",
    lang: "javascript",
    type: "challenge",
    chapter: 4,
    title: "法宝成型 · 返回值与数组",
    xp: 30,
    story:
      "法宝成形，还需将三块材料收纳进乾坤袋。乾坤袋能装下许多物品——这就是数组。你用函数清点袋中材料的数量。",
    task:
      "代码中已有数组 ores（三种材料）和函数 count(list)。请补全函数：让它返回 list.length（数组长度），然后用 console.log 输出 count(ores) 的结果。面板应显示数字 3。",
    starterCode:
      'let ores = ["玄铁", "寒冰", "天火"];\nfunction count(list) {\n\n}\nconsole.log(count(ores));',
    solution:
      'let ores = ["玄铁", "寒冰", "天火"];\nfunction count(list) {\n  return list.length;\n}\nconsole.log(count(ores));',
    mode: "program",
    tests: [
      { name: "输出材料数量 3", expect: "3" },
    ],
    bonusGoals: [
      { name: "使用了 return 返回", check: "uses:return" },
      { name: "仅用 5 行完成", check: "lines<=5" },
    ],
    hints: [
      "仙鹤传书：在 count 函数的大括号里写 return list.length; ——length 是数组的「长度」属性。",
      "前辈点拨：return 会把结果交还给调用者；console.log(count(ores)) 就会输出 3。",
    ],
  },

  // ---- 4-4 quiz ----
  {
    id: "js-4-4",
    lang: "javascript",
    type: "quiz",
    chapter: 4,
    title: "丹器之道 · 过关测验",
    xp: 25,
    story:
      "法宝在炉中嗡鸣，器灵苏醒：「能炼成法宝，你已非昔日少年。最后四问，答完便随我迎战魔尊。」",
    quiz: [
      {
        question: "定义函数使用哪个关键字？",
        options: ["function", "loop", "var", "if"],
        answer: 0,
      },
      {
        question: "function add(a, b) { return a + b; } 调用 add(1, 2) 返回什么？",
        options: ["3", '"12"', "undefined", "报错"],
        answer: 0,
      },
      {
        question: "函数参数（括号里的 a、b）的作用是？",
        options: ["接收调用时传入的值", "声明变量类型", "输出文字", "控制循环次数"],
        answer: 0,
      },
      {
        question: "数组 [1, 2, 3] 的 length 属性值是多少？",
        options: ["3", "2", "1", "报错"],
        answer: 0,
      },
    ],
    hints: [
      "仙鹤传书：四题分别考：函数关键字、函数调用、参数作用、数组长度。",
      "前辈点拨：add(1, 2) 中 1 传给 a、2 传给 b，返回 1 + 2 = 3。",
    ],
  },
];
