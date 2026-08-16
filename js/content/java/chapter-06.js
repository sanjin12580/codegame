// ============ 剑冢·第六章（字符串与更多类型） ============
export default [
  {
    id: "java-6-1",
    lang: "java",
    type: "lesson",
    chapter: 6,
    title: "铭刻剑名 · 字符串",
    xp: 25,
    story:
      "给灵剑铭刻剑名，需先懂得「字符串」——Java 用 String 类型存储文字。",
    concept: [
      {
        heading: "String 类型",
        body:
          "String 存储文字（字符串），用双引号包裹。",
        code: 'String sword = "青霜剑";',
      },
      {
        heading: "拼接与长度",
        body:
          "用 + 拼接字符串；用 .length() 获取字符个数。",
        code: 'String s = "青霜剑";\nSystem.out.println(s.length()); // 3',
      },
      {
        heading: "更多基本类型",
        body:
          "double 存小数，boolean 存真假，char 存单个字符。",
        code: 'double rate = 0.5;\nboolean ok = true;\nchar mark = \'甲\';',
      },
    ],
    starterCode: 'public class Main {\n  public static void main(String[] args) {\n    String s = "青霜剑";\n    System.out.println(s.length());\n  }\n}',
    solution: 'public class Main {\n  public static void main(String[] args) {\n    String s = "青霜剑";\n    System.out.println(s.length());\n  }\n}',
    mode: "program",
    tests: [
      { name: "输出剑名长度 3", expect: "3" },
    ],
    hints: [
      "仙鹤传书：示例代码即完整解法。",
      "前辈点拨：s.length() 返回「青霜剑」的字数 3。",
    ],
  },

  {
    id: "java-6-2",
    lang: "java",
    type: "challenge",
    chapter: 6,
    title: "灵丹账册 · 类型拼接",
    xp: 30,
    story:
      "你登记灵丹账册：需把丹药名、数量、品级拼成一句记录。",
    task:
      "代码已声明 name、count、grade。请用 println 输出「筑基丹 x3 · 上品」。",
    starterCode: 'public class Main {\n  public static void main(String[] args) {\n    String name = "筑基丹";\n    int count = 3;\n    String grade = "上品";\n    System.out.println();\n  }\n}',
    solution: 'public class Main {\n  public static void main(String[] args) {\n    String name = "筑基丹";\n    int count = 3;\n    String grade = "上品";\n    System.out.println(name + " x" + count + " · " + grade);\n  }\n}',
    mode: "program",
    tests: [
      { name: "输出「筑基丹 x3 · 上品」", expect: "筑基丹 x3 · 上品" },
    ],
    bonusGoals: [
      { name: "使用了 + 拼接", check: "uses:+" },
    ],
    hints: [
      "仙鹤传书：name + \" x\" + count + \" · \" + grade 依次拼接。",
      "前辈点拨：数字 count 与字符串拼接时会自动转成文字。",
    ],
  },

  {
    id: "java-6-3",
    lang: "java",
    type: "challenge",
    chapter: 6,
    title: "量度剑名 · 方法返回值",
    xp: 40,
    story:
      "写一个法诀，能算出任意剑名的字数，好让铸剑师排版铭文。",
    task:
      "请定义方法 swordLen(String name)：返回 name 的字符个数（用 name.length()）。",
    starterCode: 'public class Main {\n  public static int swordLen(String name) {\n    // 返回 name 的长度\n  }\n}',
    solution: 'public class Main {\n  public static int swordLen(String name) {\n    return name.length();\n  }\n}',
    mode: "function",
    fn: "swordLen",
    tests: [
      { name: "swordLen(\"青霜剑\") = 3", args: ["青霜剑"], expect: 3 },
      { name: "swordLen(\"干将\") = 2", args: ["干将"], expect: 2 },
      { name: "swordLen(\"轩辕夏禹剑\") = 5", args: ["轩辕夏禹剑"], expect: 5 },
    ],
    bonusGoals: [
      { name: "使用了 return", check: "uses:return" },
    ],
    hints: [
      "仙鹤传书：方法体只需 return name.length();",
      "前辈点拨：String 的 length() 方法返回字符个数。",
    ],
  },

  {
    id: "java-6-4",
    lang: "java",
    type: "quiz",
    chapter: 6,
    title: "铭刻之法 · 过关测验",
    xp: 30,
    story: "守剑人考你五问类型之道。",
    quiz: [
      { question: "Java 中存储文字用哪个类型？", options: ["String", "int", "char[]", "text"], answer: 0 },
      { question: "String 获取字符个数用？", options: ["s.length()", "s.size", "s.count()", "len(s)"], answer: 0 },
      { question: "存储小数用哪个类型？", options: ["double", "int", "boolean", "char"], answer: 0 },
      { question: "存储真假值用哪个类型？", options: ["boolean", "bool", "int", "String"], answer: 0 },
      { question: "\"天\" + \"地\" 的结果是？", options: ["\"天地\"", "\"天+地\"", "报错", "null"], answer: 0 },
    ],
    hints: [
      "仙鹤传书：五题分别考：String、length()、double、boolean、拼接。",
      "前辈点拨：+ 号把两个字符串连成「天地」。",
    ],
  },
];
