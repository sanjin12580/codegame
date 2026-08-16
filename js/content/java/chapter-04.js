// ============ 剑冢·第四章（方法） ============
// 知识点：方法定义与调用 / 参数 / 返回值

export default [
  {
    id: "java-4-1",
    lang: "java",
    type: "lesson",
    chapter: 4,
    title: "铸造法诀 · 方法",
    xp: 25,
    story:
      "你把一组剑诀招式打包成可反复施展的「法诀」——这就是方法（函数）。定义一次，随处调用。",
    concept: [
      {
        heading: "方法定义",
        body:
          "方法声明包括：修饰符 public static、返回类型（void 表示无返回）、方法名、参数列表、方法体。",
        code: 'public static void greet() {\n  System.out.println("法宝出炉");\n}',
      },
      {
        heading: "调用方法",
        body:
          "定义方法只是「学会招式」，调用它（写方法名加括号）才会真正施展。同一招式可反复调用。",
        code: 'greet();\ngreet();',
      },
      {
        heading: "main 也是方法",
        body:
          "main 本身就是一个特殊的方法——程序的入口。你可以在 main 里调用自己定义的其他方法。",
        code: 'public static void main(String[] args) {\n  greet();\n}',
      },
    ],
    starterCode: 'public class Main {\n  public static void greet() {\n    System.out.println("法宝出炉");\n  }\n  public static void main(String[] args) {\n    greet();\n  }\n}',
    solution: 'public class Main {\n  public static void greet() {\n    System.out.println("法宝出炉");\n  }\n  public static void main(String[] args) {\n    greet();\n  }\n}',
    mode: "program",
    tests: [
      { name: "输出「法宝出炉」", expect: "法宝出炉" },
    ],
    bonusGoals: [
      { name: "定义了方法", check: "uses:public" },
    ],
    hints: [
      "仙鹤传书：示例代码即完整解法，运行看 main 调用 greet 的效果。",
      "前辈点拨：main 里写 greet(); 即可调用上面的方法。",
    ],
  },

  {
    id: "java-4-2",
    lang: "java",
    type: "challenge",
    chapter: 4,
    title: "注入材料 · 方法参数",
    xp: 35,
    story:
      "铸造法诀需要传入不同的材料。方法可以接收「参数」，让同一招式应对不同输入。",
    task:
      "请定义方法 add(int a, int b)：返回 a 与 b 之和。系统会用多组数字测试它。",
    starterCode: 'public class Main {\n  public static int add(int a, int b) {\n    // 返回 a + b\n  }\n}',
    solution: 'public class Main {\n  public static int add(int a, int b) {\n    return a + b;\n  }\n}',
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
      "仙鹤传书：方法体只需一行 return a + b;",
      "前辈点拨：返回类型 int 表示方法要返回一个整数，用 return 交还结果。",
    ],
  },

  {
    id: "java-4-3",
    lang: "java",
    type: "challenge",
    chapter: 4,
    title: "剑锋相较 · 返回值",
    xp: 40,
    story:
      "两柄剑比锋，需判出灵力更高者。写一个方法，返回两个数中的较大值。",
    task:
      "请定义方法 max(int a, int b)：返回 a 与 b 中较大的那个。用 if 判断实现。",
    starterCode: 'public class Main {\n  public static int max(int a, int b) {\n    // 返回较大值\n  }\n}',
    solution: 'public class Main {\n  public static int max(int a, int b) {\n    if (a > b) {\n      return a;\n    }\n    return b;\n  }\n}',
    mode: "function",
    fn: "max",
    tests: [
      { name: "max(3,5) = 5", args: [3, 5], expect: 5 },
      { name: "max(10,2) = 10", args: [10, 2], expect: 10 },
      { name: "max(7,7) = 7", args: [7, 7], expect: 7 },
    ],
    bonusGoals: [
      { name: "使用了 if 判断", check: "uses:if" },
      { name: "使用了 return", check: "uses:return" },
    ],
    hints: [
      "仙鹤传书：if (a > b) { return a; } 否则 return b;",
      "前辈点拨：a == b 时走哪个分支结果都一样（返回 7）。",
    ],
  },

  {
    id: "java-4-4",
    lang: "java",
    type: "quiz",
    chapter: 4,
    title: "法诀之道 · 过关测验",
    xp: 30,
    story:
      "守剑人考你五问方法之道。",
    quiz: [
      {
        question: "定义方法的关键字组合是？",
        options: ["public static + 返回类型 + 方法名", "function", "def", "lambda"],
        answer: 0,
      },
      {
        question: "返回类型为 void 表示？",
        options: ["方法不返回任何值", "返回整数", "返回字符串", "方法报错"],
        answer: 0,
      },
      {
        question: "方法参数的作用是？",
        options: ["接收调用时传入的值", "声明变量类型", "输出文字", "控制循环"],
        answer: 0,
      },
      {
        question: "return a + b 的作用是？",
        options: ["把结果交给调用者", "结束程序", "打印结果", "清空变量"],
        answer: 0,
      },
      {
        question: "在 main 里调用自己定义的方法 add，应写？",
        options: ["add(1, 2)", "Add(1, 2)", "add 1 2", "call add(1,2)"],
        answer: 0,
      },
    ],
    hints: [
      "仙鹤传书：五题分别考：方法定义、void、参数、return、调用。",
      "前辈点拨：调用方法用 方法名(参数)。",
    ],
  },
];
