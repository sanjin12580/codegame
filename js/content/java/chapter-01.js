// ============ 剑冢·第一章（输出与变量） ============
// 知识点：class/main 骨架 / System.out.println / 变量 / 字符串拼接

export default [
  {
    id: "java-1-1",
    lang: "java",
    type: "lesson",
    chapter: 1,
    title: "剑冢初探 · 输出",
    xp: 25,
    story:
      "你踏入剑冢（Java）。这里埋着历代剑修的佩剑，每柄剑都刻着严谨的「剑诀」。剑诀以类（class）为鞘、以方法（main）为柄。你的第一道剑诀是 System.out.println——把括号里的内容输出。",
    concept: [
      {
        heading: "类的骨架",
        body:
          "Java 的一切代码都写在「类」里，就像剑诀必须封在剑鞘中。public class Main 定义一个名为 Main 的类，大括号 { } 是其剑鞘。",
        code: 'public class Main {\n  // 剑诀写在这里\n}',
      },
      {
        heading: "main 方法 · 剑诀的入口",
        body:
          "main 方法是程序的入口，天地（JVM）从这里开始施展剑诀。固定写法：public static void main(String[] args) { ... }。",
        code: 'public class Main {\n  public static void main(String[] args) {\n    // 从这里开始\n  }\n}',
      },
      {
        heading: "输出剑诀 · System.out.println",
        body:
          "System.out.println 把括号里的内容输出到面板。文字用双引号包裹，句末必须加分号收剑。",
        code: 'System.out.println("灵气入体");',
      },
    ],
    starterCode: 'public class Main {\n  public static void main(String[] args) {\n    System.out.println("灵气入体");\n  }\n}',
    solution: 'public class Main {\n  public static void main(String[] args) {\n    System.out.println("灵气入体");\n  }\n}',
    mode: "program",
    tests: [
      { name: "输出「灵气入体」", expect: "灵气入体" },
    ],
    hints: [
      "仙鹤传书：示例代码即完整解法，直接运行。",
      "前辈点拨：注意 System.out.println 的大小写与句末分号。",
    ],
  },

  {
    id: "java-1-2",
    lang: "java",
    type: "challenge",
    chapter: 1,
    title: "存储灵力 · 变量",
    xp: 30,
    story:
      "你测得一道灵力值为 100。Java 中，存储一个整数需要先声明类型：int。把灵力存进变量，再输出成一句记录。",
    task:
      "代码已声明 int power = 100。请补全 println，输出「灵力值：100」（把字符串 \"灵力值：\" 与变量 power 拼接）。",
    starterCode: 'public class Main {\n  public static void main(String[] args) {\n    int power = 100;\n    System.out.println();\n  }\n}',
    solution: 'public class Main {\n  public static void main(String[] args) {\n    int power = 100;\n    System.out.println("灵力值：" + power);\n  }\n}',
    mode: "program",
    tests: [
      { name: "输出「灵力值：100」", expect: "灵力值：100" },
    ],
    bonusGoals: [
      { name: "使用了变量 power", check: "uses:power" },
    ],
    hints: [
      "仙鹤传书：用 + 把 \"灵力值：\" 和 power 拼起来放进 println 括号。",
      "前辈点拨：System.out.println(\"灵力值：\" + power); 数字会自动转成文字。",
    ],
  },

  {
    id: "java-1-3",
    lang: "java",
    type: "challenge",
    chapter: 1,
    title: "修复剑诀 · 运算纠错",
    xp: 35,
    story:
      "剑冢里有一块残缺的石碑，刻着一道算错的剑诀：本意是「基础灵力 + 额外灵力」的总和，却算成了减法。找出错误并修复。",
    task:
      "下面代码本意是输出总灵力（power + bonus = 150），但现在算错了。请把错误的运算符改对，使输出为「150」。",
    starterCode: 'public class Main {\n  public static void main(String[] args) {\n    int power = 100;\n    int bonus = 50;\n    System.out.println(power - bonus);\n  }\n}',
    solution: 'public class Main {\n  public static void main(String[] args) {\n    int power = 100;\n    int bonus = 50;\n    System.out.println(power + bonus);\n  }\n}',
    mode: "program",
    tests: [
      { name: "输出总灵力 150", expect: "150" },
    ],
    bonusGoals: [
      { name: "仅用 6 行完成", check: "lines<=6" },
    ],
    hints: [
      "仙鹤传书：总和应使用 + 号，而不是 - 号。",
      "前辈点拨：把 power - bonus 改成 power + bonus 即可输出 150。",
    ],
  },

  {
    id: "java-1-4",
    lang: "java",
    type: "quiz",
    chapter: 1,
    title: "剑诀初识 · 过关测验",
    xp: 30,
    story:
      "剑冢的守剑人现形，考你五问 Java 剑诀的基本功。",
    quiz: [
      {
        question: "Java 程序的入口方法是？",
        options: ["main 方法", "start 方法", "run 方法", "begin 方法"],
        answer: 0,
      },
      {
        question: "Java 中声明一个整数变量用哪个类型？",
        options: ["int", "string", "num", "Integer"],
        answer: 0,
      },
      {
        question: "输出文字到面板应使用？",
        options: ["System.out.println", "console.log", "print()", "echo"],
        answer: 0,
      },
      {
        question: "Java 中每条语句以什么结尾？",
        options: ["分号 ;", "冒号 :", "句号 .", "换行"],
        answer: 0,
      },
      {
        question: "String 类型用于存储？",
        options: ["文字（字符串）", "整数", "小数", "真假值"],
        answer: 0,
      },
    ],
    hints: [
      "仙鹤传书：五题分别考：入口方法、int、输出语句、分号、String。",
      "前辈点拨：Java 语句末尾必须加分号，入口是 main。",
    ],
  },
];
