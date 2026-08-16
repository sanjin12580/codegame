// ============ 剑冢·第二章（条件判断） ============
// 知识点：if/else / 比较运算符 / 逻辑运算符

export default [
  {
    id: "java-2-1",
    lang: "java",
    type: "lesson",
    chapter: 2,
    title: "辨识敌友 · if 判断",
    xp: 25,
    story:
      "剑冢深处封印着一道魔障，它会读取来者的心性：心怀恶念则触发杀阵，心怀善念则放行。你需要用「判断」剑诀来决定出手还是让路。",
    concept: [
      {
        heading: "if · 如果",
        body:
          "if 剑诀：括号里的条件为真（true）时，执行大括号里的语句；为假（false）时跳过。",
        code: 'boolean isEnemy = false;\nif (isEnemy) {\n  System.out.println("出手");\n} else {\n  System.out.println("让路");\n}',
      },
      {
        heading: "else · 否则",
        body:
          "if 后面可跟 else：条件为假时执行 else 里的语句。这样正反两种情形都有应对。",
        code: 'int power = 80;\nif (power > 100) {\n  System.out.println("灵力充沛");\n} else {\n  System.out.println("灵力不足");\n}',
      },
      {
        heading: "boolean · 真假类型",
        body:
          "Java 用 boolean 类型存储真假值，只有 true 与 false 两个取值，常用于判断条件。",
        code: 'boolean isEnemy = false;',
      },
    ],
    starterCode: 'public class Main {\n  public static void main(String[] args) {\n    boolean isEnemy = false;\n    if (isEnemy) {\n      System.out.println("出手");\n    } else {\n      System.out.println("让路");\n    }\n  }\n}',
    solution: 'public class Main {\n  public static void main(String[] args) {\n    boolean isEnemy = false;\n    if (isEnemy) {\n      System.out.println("出手");\n    } else {\n      System.out.println("让路");\n    }\n  }\n}',
    mode: "program",
    tests: [
      { name: "输出「让路」", expect: "让路" },
    ],
    hints: [
      "仙鹤传书：isEnemy 为 false，所以执行 else 分支输出「让路」。",
      "前辈点拨：示例代码即完整解法。",
    ],
  },

  {
    id: "java-2-2",
    lang: "java",
    type: "challenge",
    chapter: 2,
    title: "测探灵力 · 比较运算",
    xp: 30,
    story:
      "你凝聚灵压轰击封印核心：灵压 ≥ 100 则封印现出裂缝，否则纹丝不动。",
    task:
      "代码已声明 int power = 120。请补全 else 分支：当 power 不足 100 时输出「结界纹丝不动」。",
    starterCode: 'public class Main {\n  public static void main(String[] args) {\n    int power = 120;\n    if (power >= 100) {\n      System.out.println("结界出现裂缝");\n    } else {\n      System.out.println();\n    }\n  }\n}',
    solution: 'public class Main {\n  public static void main(String[] args) {\n    int power = 120;\n    if (power >= 100) {\n      System.out.println("结界出现裂缝");\n    } else {\n      System.out.println("结界纹丝不动");\n    }\n  }\n}',
    mode: "program",
    tests: [
      { name: "输出「结界出现裂缝」", expect: "结界出现裂缝" },
    ],
    bonusGoals: [
      { name: "使用了 else", check: "uses:else" },
    ],
    hints: [
      "仙鹤传书：120 >= 100 为真，执行 if 分支。把 else 里的空括号补上文字。",
      "前辈点拨：else 分支里写 System.out.println(\"结界纹丝不动\");。",
    ],
  },

  {
    id: "java-2-3",
    lang: "java",
    type: "challenge",
    chapter: 2,
    title: "双重禁制 · 逻辑与",
    xp: 35,
    story:
      "封印最深处设下双重禁制：必须同时「持令牌」且「念对咒语」才能破除，缺一不可。这需要逻辑与 &&。",
    task:
      "代码已声明 hasToken 与 knowsSpell 均为 true。请补全 else 分支：两者不同时为真时输出「禁制纹丝不动」。",
    starterCode: 'public class Main {\n  public static void main(String[] args) {\n    boolean hasToken = true;\n    boolean knowsSpell = true;\n    if (hasToken && knowsSpell) {\n      System.out.println("禁制破除");\n    } else {\n      System.out.println();\n    }\n  }\n}',
    solution: 'public class Main {\n  public static void main(String[] args) {\n    boolean hasToken = true;\n    boolean knowsSpell = true;\n    if (hasToken && knowsSpell) {\n      System.out.println("禁制破除");\n    } else {\n      System.out.println("禁制纹丝不动");\n    }\n  }\n}',
    mode: "program",
    tests: [
      { name: "输出「禁制破除」", expect: "禁制破除" },
    ],
    bonusGoals: [
      { name: "使用了逻辑与 &&", check: "uses:&&" },
    ],
    hints: [
      "仙鹤传书：&& 表示「且」，两边都为 true 才为 true。",
      "前辈点拨：补全 else 分支文字即可，if 条件已是 hasToken && knowsSpell。",
    ],
  },

  {
    id: "java-2-4",
    lang: "java",
    type: "quiz",
    chapter: 2,
    title: "破禁之道 · 过关测验",
    xp: 30,
    story:
      "封印碎裂，守剑人再考五问，涉判断剑诀的奥义。",
    quiz: [
      {
        question: "if 条件为 true 时执行哪部分？",
        options: ["if 大括号内的语句", "else 大括号内的语句", "两部分都执行", "都不执行"],
        answer: 0,
      },
      {
        question: "判断两个整数相等应使用？",
        options: ["==", "=", "=>", "!="],
        answer: 0,
      },
      {
        question: "运算符 && 表示？",
        options: ["且（两边都为真才为真）", "或", "非", "相加"],
        answer: 0,
      },
      {
        question: "Java 中真假值用什么类型存储？",
        options: ["boolean", "bool", "int", "String"],
        answer: 0,
      },
      {
        question: "power = 80，判断 power > 100 的结果是？",
        options: ["false", "true", "报错", "undefined"],
        answer: 0,
      },
    ],
    hints: [
      "仙鹤传书：五题分别考：if 逻辑、相等比较、逻辑与、boolean、比较结果。",
      "前辈点拨：80 大于 100 为假，结果是 false。",
    ],
  },
];
