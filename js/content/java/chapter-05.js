// ============ 剑冢·第五章（数组） ============
export default [
  {
    id: "java-5-1",
    lang: "java",
    type: "lesson",
    chapter: 5,
    title: "收纳灵剑 · 数组",
    xp: 25,
    story:
      "剑冢藏剑万千，需要「剑匣」（数组）来统一收纳。Java 的数组一次可装多个同类型的值。",
    concept: [
      {
        heading: "数组声明与初始化",
        body:
          "int[] 表示「整数数组」。可以用 new int[]{...} 直接放入一组元素。",
        code: 'int[] ores = new int[]{10, 20, 30};',
      },
      {
        heading: "索引与 length",
        body:
          "数组元素从索引 0 开始编号：ores[0] 是第一个。ores.length 返回元素个数。",
        code: 'System.out.println(ores[0]);     // 10\nSystem.out.println(ores.length); // 3',
      },
      {
        heading: "遍历数组",
        body:
          "用 for 循环配合 length 就能依次取出每个元素。",
        code: 'for (int i = 0; i < ores.length; i++) {\n  System.out.println(ores[i]);\n}',
      },
    ],
    starterCode: 'public class Main {\n  public static void main(String[] args) {\n    int[] ores = new int[]{10, 20, 30};\n    System.out.println(ores.length);\n  }\n}',
    solution: 'public class Main {\n  public static void main(String[] args) {\n    int[] ores = new int[]{10, 20, 30};\n    System.out.println(ores.length);\n  }\n}',
    mode: "program",
    tests: [
      { name: "输出数组长度 3", expect: "3" },
    ],
    hints: [
      "仙鹤传书：示例代码即完整解法。",
      "前辈点拨：ores.length 返回 3。",
    ],
  },

  {
    id: "java-5-2",
    lang: "java",
    type: "challenge",
    chapter: 5,
    title: "清点灵剑 · 遍历数组",
    xp: 35,
    story:
      "剑匣中收入三柄灵剑，需逐柄登记其编号。",
    task:
      "代码已声明数组 ores。请用 for 循环遍历它，依次输出每个元素（每行一个）。",
    starterCode: 'public class Main {\n  public static void main(String[] args) {\n    int[] ores = new int[]{10, 20, 30};\n    // 用 for 循环遍历输出\n  }\n}',
    solution: 'public class Main {\n  public static void main(String[] args) {\n    int[] ores = new int[]{10, 20, 30};\n    for (int i = 0; i < ores.length; i++) {\n      System.out.println(ores[i]);\n    }\n  }\n}',
    mode: "program",
    tests: [
      { name: "依次输出三个元素", expect: ["10", "20", "30"] },
    ],
    bonusGoals: [
      { name: "使用了 for 循环", check: "uses:for" },
    ],
    hints: [
      "仙鹤传书：for (int i = 0; i < ores.length; i++) { System.out.println(ores[i]); }",
      "前辈点拨：循环变量 i 作为索引，逐项访问 ores[i]。",
    ],
  },

  {
    id: "java-5-3",
    lang: "java",
    type: "challenge",
    chapter: 5,
    title: "修复剑匣 · 索引纠错",
    xp: 40,
    story:
      "一块残碑刻着取剑的剑诀，本意取第一柄与最后一柄，却取错了。找出索引错误并修复。",
    task:
      "下面代码想输出第一个和最后一个元素，但索引写错了。修复两处索引，使输出为「10」和「30」。",
    starterCode: 'public class Main {\n  public static void main(String[] args) {\n    int[] ores = new int[]{10, 20, 30};\n    System.out.println(ores[1]); // 本意：第一个\n    System.out.println(ores[3]); // 本意：最后一个\n  }\n}',
    solution: 'public class Main {\n  public static void main(String[] args) {\n    int[] ores = new int[]{10, 20, 30};\n    System.out.println(ores[0]);\n    System.out.println(ores[2]);\n  }\n}',
    mode: "program",
    tests: [
      { name: "输出第一个 10", expect: "10" },
      { name: "输出最后一个 30", expect: "30" },
    ],
    hints: [
      "仙鹤传书：索引从 0 开始——第一个是 ores[0]，最后一个是 ores[2]。",
      "前辈点拨：ores[3] 越界会报错，改为 ores[2]。",
    ],
  },

  {
    id: "java-5-4",
    lang: "java",
    type: "quiz",
    chapter: 5,
    title: "剑匣之法 · 过关测验",
    xp: 30,
    story: "守剑人考你五问数组之道。",
    quiz: [
      { question: "int[] a = new int[]{1,2,3} 的第一个元素是？", options: ["1", "2", "3", "0"], answer: 0 },
      { question: "数组 a 的元素个数用？", options: ["a.length", "a.size()", "a.count", "length(a)"], answer: 0 },
      { question: "数组索引从哪个数开始？", options: ["0", "1", "2", "-1"], answer: 0 },
      { question: "最后一个元素的索引是？", options: ["a.length - 1", "a.length", "a.length + 1", "0"], answer: 0 },
      { question: "访问越界索引会？", options: ["运行时报错", "返回 0", "返回 null", "自动循环"], answer: 0 },
    ],
    hints: [
      "仙鹤传书：五题分别考：首元素、length、索引起点、末位、越界。",
      "前辈点拨：Java 数组越界会抛出运行时错误。",
    ],
  },
];
