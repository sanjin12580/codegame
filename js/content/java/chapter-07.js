// ============ 剑冢·第七章（综合应用） ============
export default [
  {
    id: "java-7-1",
    lang: "java",
    type: "lesson",
    chapter: 7,
    title: "万剑归宗 · 嵌套循环",
    xp: 30,
    story:
      "剑冢大阵由纵横交错的剑位构成——每一行、每一列都要插剑。一层循环只排一行，排满方阵需「循环套循环」。",
    concept: [
      {
        heading: "嵌套循环",
        body:
          "在外层循环体内再写一个循环，就是嵌套循环。外层每转一圈，内层完整转一轮。",
        code: 'for (int i = 1; i <= 3; i++) {\n  for (int j = 1; j <= 3; j++) {\n    System.out.println("剑位 " + i + "-" + j);\n  }\n}',
      },
      {
        heading: "执行次数",
        body:
          "外层 i 固定时，内层 j 跑完整一轮；总共 3 × 3 = 9 次。",
        code: '',
      },
      {
        heading: "内层可读外层变量",
        body:
          "内层循环可以读取外层变量 i，从而标记「第 i 行第 j 列」。",
        code: 'for (int i = 1; i <= 3; i++) {\n  for (int j = 1; j <= 3; j++) {\n    System.out.println(i + "" + j); // 11, 12...\n  }\n}',
      },
    ],
    starterCode: 'public class Main {\n  public static void main(String[] args) {\n    for (int i = 1; i <= 3; i++) {\n      for (int j = 1; j <= 3; j++) {\n        System.out.println("剑位 " + i + "-" + j);\n      }\n    }\n  }\n}',
    solution: 'public class Main {\n  public static void main(String[] args) {\n    for (int i = 1; i <= 3; i++) {\n      for (int j = 1; j <= 3; j++) {\n        System.out.println("剑位 " + i + "-" + j);\n      }\n    }\n  }\n}',
    mode: "program",
    tests: [
      {
        name: "输出 9 个剑位",
        expect: ["剑位 1-1", "剑位 1-2", "剑位 1-3", "剑位 2-1", "剑位 2-2", "剑位 2-3", "剑位 3-1", "剑位 3-2", "剑位 3-3"],
      },
    ],
    hints: [
      "仙鹤传书：示例代码即完整解法。",
      "前辈点拨：外层 i 控行，内层 j 控列，共 3×3 次。",
    ],
  },

  {
    id: "java-7-2",
    lang: "java",
    type: "challenge",
    chapter: 7,
    title: "剑位方阵 · 嵌套实战",
    xp: 40,
    story:
      "守剑人要你排一方 3×3 剑位图：每行三个编号，共三行。",
    task:
      "请用嵌套 for 循环输出三行：11 12 13、21 22 23、31 32 33（行内用空格分隔）。",
    starterCode: 'public class Main {\n  public static void main(String[] args) {\n    for (int i = 1; i <= 3; i++) {\n      String row = "";\n      // 内层循环：拼入 i 与 j\n      System.out.println(row);\n    }\n  }\n}',
    solution: 'public class Main {\n  public static void main(String[] args) {\n    for (int i = 1; i <= 3; i++) {\n      String row = "";\n      for (int j = 1; j <= 3; j++) {\n        row = row + i + "" + j + " ";\n      }\n      System.out.println(row);\n    }\n  }\n}',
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
      "仙鹤传书：内层循环里 row = row + i + \"\" + j + \" \";",
      "前辈点拨：i + \"\" + j 把两个数拼成两位编号。",
    ],
  },

  {
    id: "java-7-3",
    lang: "java",
    type: "challenge",
    chapter: 7,
    title: "灵力精算 · 综合实战",
    xp: 45,
    story:
      "清点 1 到 10 号剑位中「偶数号」的灵力总和，循环、判断、累加三者合一。",
    task:
      "请计算 1 到 10 之间所有偶数（2、4、6、8、10）之和，输出结果（应为 30）。",
    starterCode: 'public class Main {\n  public static void main(String[] args) {\n    int total = 0;\n    // for 循环 + if 判断偶数 + 累加\n    System.out.println(total);\n  }\n}',
    solution: 'public class Main {\n  public static void main(String[] args) {\n    int total = 0;\n    for (int i = 1; i <= 10; i++) {\n      if (i % 2 == 0) {\n        total += i;\n      }\n    }\n    System.out.println(total);\n  }\n}',
    mode: "program",
    tests: [
      { name: "输出偶数之和 30", expect: "30" },
    ],
    bonusGoals: [
      { name: "使用了 for 循环", check: "uses:for" },
      { name: "使用了 if 判断", check: "uses:if" },
      { name: "使用了取余 %", check: "uses:%" },
    ],
    hints: [
      "仙鹤传书：i % 2 == 0 判断偶数，total += i 累加。",
      "前辈点拨：for (int i = 1; i <= 10; i++) { if (i % 2 == 0) { total += i; } }",
    ],
  },

  {
    id: "java-7-4",
    lang: "java",
    type: "quiz",
    chapter: 7,
    title: "剑阵推演 · 过关测验",
    xp: 35,
    story: "守剑人考你五问综合之道。",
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
