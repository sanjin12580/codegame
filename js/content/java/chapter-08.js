// ============ 剑冢·第八章（综合项目） ============
export default [
  {
    id: "java-8-1",
    lang: "java",
    type: "lesson",
    chapter: 8,
    title: "铸就神兵 · 综合运用",
    xp: 35,
    story:
      "决战在即，你需铸就最后一柄神兵。铸剑需把方法、数组、循环、判断融会贯通。",
    concept: [
      {
        heading: "综合之道",
        body:
          "真正的剑诀是把基础招式组合：数组存材料，循环清点，判断筛选，方法封装可复用计算。",
        code: 'public static int strongCount(int[] arr) {\n  int n = 0;\n  for (int i = 0; i < arr.length; i++) {\n    if (arr[i] >= 50) n++;\n  }\n  return n;\n}',
      },
      {
        heading: "方法让计算复用",
        body:
          "把计算装进方法，就能对任意数据反复施展。",
        code: 'System.out.println(strongCount(new int[]{30, 55, 80})); // 2',
      },
      {
        heading: "先小步，再合体",
        body:
          "复杂任务拆成小步：明确数据（数组）→ 过程（循环）→ 规则（判断）→ 封装（方法）。",
        code: '',
      },
    ],
    starterCode: 'public class Main {\n  public static void main(String[] args) {\n    int[] powers = new int[]{30, 55, 80, 20, 60};\n    int count = 0;\n    for (int i = 0; i < powers.length; i++) {\n      if (powers[i] >= 50) count++;\n    }\n    System.out.println(count);\n  }\n}',
    solution: 'public class Main {\n  public static void main(String[] args) {\n    int[] powers = new int[]{30, 55, 80, 20, 60};\n    int count = 0;\n    for (int i = 0; i < powers.length; i++) {\n      if (powers[i] >= 50) count++;\n    }\n    System.out.println(count);\n  }\n}',
    mode: "program",
    tests: [
      { name: "输出强灵力个数 3", expect: "3" },
    ],
    hints: [
      "仙鹤传书：示例代码即完整解法——≥50 的有 55、80、60 共 3 个。",
      "前辈点拨：遍历每个值，判断 ≥50 则计数。",
    ],
  },

  {
    id: "java-8-2",
    lang: "java",
    type: "challenge",
    chapter: 8,
    title: "灵剑总和 · 求和方法",
    xp: 45,
    story:
      "核算剑匣中所有灵剑灵力之和。写一个通用的求和方法，无论剑匣长短都能算出总数。",
    task:
      "请定义方法 sum(int[] arr)：返回数组所有元素之和。系统会用多组数据测试。",
    starterCode: 'public class Main {\n  public static int sum(int[] arr) {\n    // 累加并返回总和\n  }\n}',
    solution: 'public class Main {\n  public static int sum(int[] arr) {\n    int total = 0;\n    for (int i = 0; i < arr.length; i++) {\n      total += arr[i];\n    }\n    return total;\n  }\n}',
    mode: "function",
    fn: "sum",
    tests: [
      { name: "sum([1,2,3]) = 6", args: [[1, 2, 3]], expect: 6 },
      { name: "sum([10,20,30,40]) = 100", args: [[10, 20, 30, 40]], expect: 100 },
      { name: "sum([5]) = 5", args: [[5]], expect: 5 },
    ],
    bonusGoals: [
      { name: "使用了 for 循环", check: "uses:for" },
      { name: "使用了 return", check: "uses:return" },
    ],
    hints: [
      "仙鹤传书：先 total = 0，for 循环累加每个元素，最后 return total。",
      "前辈点拨：int total = 0; for (...) { total += arr[i]; } return total;",
    ],
  },

  {
    id: "java-8-3",
    lang: "java",
    type: "challenge",
    chapter: 8,
    title: "剑冢稽查 · 统计实战",
    xp: 50,
    story:
      "统计剑冢中「灵力达标（≥50）」的剑数量。循环、判断、计数三合一。",
    task:
      "数组 powers 存有各剑灵力。请统计其中 ≥50 的数量并输出。",
    starterCode: 'public class Main {\n  public static void main(String[] args) {\n    int[] powers = new int[]{30, 55, 80, 20, 60};\n    // 统计 >= 50 的数量并输出\n  }\n}',
    solution: 'public class Main {\n  public static void main(String[] args) {\n    int[] powers = new int[]{30, 55, 80, 20, 60};\n    int count = 0;\n    for (int i = 0; i < powers.length; i++) {\n      if (powers[i] >= 50) count++;\n    }\n    System.out.println(count);\n  }\n}',
    mode: "program",
    tests: [
      { name: "输出达标数量 3", expect: "3" },
    ],
    bonusGoals: [
      { name: "使用了 for 循环", check: "uses:for" },
      { name: "使用了 if 判断", check: "uses:if" },
    ],
    hints: [
      "仙鹤传书：遍历 powers，if (powers[i] >= 50) 则 count++。",
      "前辈点拨：55、80、60 三个 ≥50，最终输出 3。",
    ],
  },

  {
    id: "java-8-4",
    lang: "java",
    type: "quiz",
    chapter: 8,
    title: "剑冢圆满 · 结业测验",
    xp: 50,
    story: "神兵铸成！守剑人行结业大礼前，还有最后五问。",
    quiz: [
      { question: "求数组总和最合理的做法是？", options: ["循环遍历并累加", "直接 arr + 1", "只取第一个", "用 length 相加"], answer: 0 },
      { question: "return 的作用是？", options: ["把结果交给调用者", "结束程序", "打印文字", "清空变量"], answer: 0 },
      { question: "int total = 0 声明在循环外的意义是？", options: ["循环后仍保留累加结果", "让循环更快", "没有意义", "防止循环执行"], answer: 0 },
      { question: "arr.length 表示？", options: ["数组元素个数", "第一个元素", "最后一个元素", "数组类型"], answer: 0 },
      { question: "综合任务的正确思路是？", options: ["拆成小步：数据→循环→判断→封装", "一次写完不检查", "跳过方法", "复制粘贴十遍"], answer: 0 },
    ],
    hints: [
      "仙鹤传书：五题分别考：求和思路、return、累加变量、length、工程化思维。",
      "前辈点拨：循环外声明累加变量，循环后它才保留最终值。",
    ],
  },
];
