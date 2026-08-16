// ============ 灵田·第八章（综合项目） ============
export default [
  {
    id: "py-8-1",
    lang: "python",
    type: "lesson",
    chapter: 8,
    title: "炼制灵丹 · 综合运用",
    xp: 35,
    story:
      "决战在即，你需炼制最后一炉灵丹。炼丹需把函数、列表、循环、判断融会贯通。",
    concept: [
      {
        heading: "综合之道",
        body: "真正的仙术是把基础招式组合：列表存材料，循环清点，判断筛选，函数封装计算。",
        code: 'def strong_count(arr):\n    n = 0\n    for x in arr:\n        if x >= 50:\n            n += 1\n    return n',
      },
      {
        heading: "函数让计算复用",
        body: "把计算装进函数，就能对任意数据反复施展。",
        code: 'print(strong_count([30, 55, 80]))  # 2',
      },
      {
        heading: "先小步，再合体",
        body: "复杂任务拆小步：数据（列表）→ 过程（循环）→ 规则（判断）→ 封装（函数）。",
        code: '',
      },
    ],
    starterCode: 'powers = [30, 55, 80, 20, 60]\ncount = 0\nfor p in powers:\n    if p >= 50:\n        count += 1\nprint(count)',
    solution: 'powers = [30, 55, 80, 20, 60]\ncount = 0\nfor p in powers:\n    if p >= 50:\n        count += 1\nprint(count)',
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
    id: "py-8-2",
    lang: "python",
    type: "challenge",
    chapter: 8,
    title: "灵药总和 · 求和函数",
    xp: 45,
    story: "核算药篓中所有灵药数量之和。写一个通用求和函数。",
    task:
      "请定义函数 total_sum(arr)：返回列表所有元素之和。系统会用多组数据测试。",
    starterCode: 'def total_sum(arr):\n    # 累加并返回总和',
    solution: 'def total_sum(arr):\n    total = 0\n    for x in arr:\n        total += x\n    return total',
    mode: "function",
    fn: "total_sum",
    tests: [
      { name: "total_sum([1,2,3]) = 6", args: [[1, 2, 3]], expect: 6 },
      { name: "total_sum([10,20,30,40]) = 100", args: [[10, 20, 30, 40]], expect: 100 },
      { name: "total_sum([5]) = 5", args: [[5]], expect: 5 },
    ],
    bonusGoals: [
      { name: "使用了 for 循环", check: "uses:for" },
      { name: "使用了 return", check: "uses:return" },
    ],
    hints: [
      "仙鹤传书：先 total = 0，for 循环累加每个元素，最后 return total。",
      "前辈点拨：total = 0; for x in arr: total += x; return total",
    ],
  },

  {
    id: "py-8-3",
    lang: "python",
    type: "challenge",
    chapter: 8,
    title: "灵田清点 · 统计实战",
    xp: 50,
    story: "清点灵田中所有灵植的灵力总和。循环、累加合一。",
    task:
      "列表 powers 存有各灵植灵力。请计算总和并输出（30+55+80+20+60 = 245）。",
    starterCode: 'powers = [30, 55, 80, 20, 60]\n# 计算总和并输出',
    solution: 'powers = [30, 55, 80, 20, 60]\ntotal = 0\nfor p in powers:\n    total += p\nprint(total)',
    mode: "program",
    tests: [
      { name: "输出灵力总和 245", expect: "245" },
    ],
    bonusGoals: [
      { name: "使用了 for 循环", check: "uses:for" },
    ],
    hints: [
      "仙鹤传书：total = 0 然后 for p in powers: total += p。",
      "前辈点拨：30+55+80+20+60 = 245。",
    ],
  },

  {
    id: "py-8-4",
    lang: "python",
    type: "quiz",
    chapter: 8,
    title: "灵田圆满 · 结业测验",
    xp: 50,
    story: "灵丹炼成！田灵行结业大礼前，还有最后五问。",
    quiz: [
      { question: "求列表总和最合理的做法是？", options: ["循环遍历并累加", "直接 arr + 1", "只取第一个", "用 len 相加"], answer: 0 },
      { question: "return 的作用是？", options: ["把结果交给调用者", "结束程序", "打印文字", "清空变量"], answer: 0 },
      { question: "total = 0 写在循环外的意义是？", options: ["循环后仍保留累加结果", "让循环更快", "没有意义", "防止循环执行"], answer: 0 },
      { question: "for x in arr 中 x 表示？", options: ["依次取出每个元素", "索引号", "列表长度", "列表类型"], answer: 0 },
      { question: "综合任务的正确思路是？", options: ["拆小步：数据→循环→判断→封装", "一次写完不检查", "跳过函数", "复制粘贴十遍"], answer: 0 },
    ],
    hints: [
      "仙鹤传书：五题分别考：求和思路、return、累加变量、遍历、工程化思维。",
      "前辈点拨：循环外声明累加变量，循环后它才保留最终值。",
    ],
  },
];
