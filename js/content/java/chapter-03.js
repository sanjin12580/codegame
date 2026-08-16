// ============ 剑冢·第三章（循环） ============
// 知识点：for / while / 循环计数

export default [
  {
    id: "java-3-1",
    lang: "java",
    type: "lesson",
    chapter: 3,
    title: "周天运转 · for 循环",
    xp: 25,
    story:
      "剑冢深处的护山剑阵需按周天规律反复运转。若逐条书写剑诀，怕要写上千遍——幸而 Java 有「循环」之法。",
    concept: [
      {
        heading: "for 循环",
        body:
          "for 循环让一段剑诀反复执行指定次数：初始化（int i = 0）、条件（i < 3）、更新（i++，每次加 1）。",
        code: 'for (int i = 0; i < 3; i++) {\n  System.out.println("周天运转");\n}',
      },
      {
        heading: "循环变量",
        body:
          "循环变量 i 从 0 开始，每转一圈加 1。条件 i < 3 为真就继续，为假就停下——所以恰好转三圈。",
        code: 'for (int i = 0; i < 3; i++) {\n  System.out.println("第" + i + "圈");\n}',
      },
      {
        heading: "i++ 自增",
        body:
          "i++ 表示「i = i + 1」的简写，让循环变量每次加 1。",
        code: 'int i = 0;\ni++; // i 变成 1',
      },
    ],
    starterCode: 'public class Main {\n  public static void main(String[] args) {\n    for (int i = 0; i < 3; i++) {\n      System.out.println("第" + i + "圈");\n    }\n  }\n}',
    solution: 'public class Main {\n  public static void main(String[] args) {\n    for (int i = 0; i < 3; i++) {\n      System.out.println("第" + i + "圈");\n    }\n  }\n}',
    mode: "program",
    tests: [
      { name: "输出三圈", expect: ["第0圈", "第1圈", "第2圈"] },
    ],
    bonusGoals: [
      { name: "使用了 for 循环", check: "uses:for" },
    ],
    hints: [
      "仙鹤传书：示例代码即完整解法，运行看三圈记录。",
      "前辈点拨：i 从 0 开始，三次分别是 0、1、2。",
    ],
  },

  {
    id: "java-3-2",
    lang: "java",
    type: "challenge",
    chapter: 3,
    title: "持续注入 · while 循环",
    xp: 30,
    story:
      "剑阵出现裂缝，需持续注入灵力直至弥合。你不知道要注入多少次，只知道「裂缝未合就继续」——这正是 while 循环。",
    task:
      "代码已声明 int n = 0。请用 while 循环：当 n < 3 时，先 n++ 再输出「灵力汇聚」，让面板出现三行。",
    starterCode: 'public class Main {\n  public static void main(String[] args) {\n    int n = 0;\n    // 补全 while 循环\n  }\n}',
    solution: 'public class Main {\n  public static void main(String[] args) {\n    int n = 0;\n    while (n < 3) {\n      n++;\n      System.out.println("灵力汇聚");\n    }\n  }\n}',
    mode: "program",
    tests: [
      { name: "输出三行「灵力汇聚」", expect: "灵力汇聚" },
    ],
    bonusGoals: [
      { name: "使用了 while 循环", check: "uses:while" },
    ],
    hints: [
      "仙鹤传书：while (n < 3) { n++; System.out.println(\"灵力汇聚\"); }",
      "前辈点拨：先 n++ 再输出，否则 n 永远小于 3 会死循环。",
    ],
  },

  {
    id: "java-3-3",
    lang: "java",
    type: "challenge",
    chapter: 3,
    title: "剑阵计数 · 循环实战",
    xp: 35,
    story:
      "剑阵全面运转，守剑人要求记录每一圈：从第一圈到第五圈依次报数，不容差错。",
    task:
      "请用 for 循环输出五行：第1次运转、第2次运转、……、第5次运转。（循环变量从 1 开始，到 5 结束。）",
    starterCode: 'public class Main {\n  public static void main(String[] args) {\n    // 用 for 循环输出 5 行运转记录\n  }\n}',
    solution: 'public class Main {\n  public static void main(String[] args) {\n    for (int i = 1; i <= 5; i++) {\n      System.out.println("第" + i + "次运转");\n    }\n  }\n}',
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
      "仙鹤传书：for (int i = 1; i <= 5; i++)，条件 i <= 5 表示「小于等于 5」。",
      "前辈点拨：循环体内输出 \"第\" + i + \"次运转\"。",
    ],
  },

  {
    id: "java-3-4",
    lang: "java",
    type: "quiz",
    chapter: 3,
    title: "剑阵循环 · 过关测验",
    xp: 30,
    story:
      "剑阵运转如常，守剑人考你五问循环之道。",
    quiz: [
      {
        question: "for (int i = 0; i < 3; i++) 循环执行几次？",
        options: ["3 次", "4 次", "2 次", "无限次"],
        answer: 0,
      },
      {
        question: "while (true) { ... } 会发生什么？",
        options: ["死循环", "执行 1 次", "执行 0 次", "报错"],
        answer: 0,
      },
      {
        question: "i++ 表示什么？",
        options: ["i 加 1", "i 减 1", "i 乘 2", "i 不变"],
        answer: 0,
      },
      {
        question: "for 循环中，初始化部分 int i = 0 的 i 从几开始？",
        options: ["0", "1", "3", "-1"],
        answer: 0,
      },
      {
        question: "循环变量 i 在循环结束后还能被访问吗？（循环内声明）",
        options: ["不能，超出作用域", "能", "看情况", "会报错但能用"],
        answer: 0,
      },
    ],
    hints: [
      "仙鹤传书：五题分别考：循环次数、死循环、自增、起始值、作用域。",
      "前辈点拨：i 从 0 开始、条件 i < 3，执行 0、1、2 共三次。",
    ],
  },
];
