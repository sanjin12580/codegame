// ============ 灵田·第五章（列表） ============
export default [
  {
    id: "py-5-1",
    lang: "python",
    type: "lesson",
    chapter: 5,
    title: "收纳灵药 · 列表",
    xp: 25,
    story:
      "灵田收获的药材越来越多，需「药篓」（列表）统一收纳。Python 的列表可装任意多个元素。",
    concept: [
      {
        heading: "列表 · 一篓装百药",
        body: "列表用方括号 [ ] 把多个值装在一起，值之间用逗号分隔。",
        code: 'ores = ["玄铁", "寒冰", "天火"]',
      },
      {
        heading: "索引与 len",
        body: "列表元素从索引 0 开始编号；len() 返回元素个数。",
        code: 'print(ores[0])   # 玄铁\nprint(len(ores)) # 3',
      },
      {
        heading: "遍历列表",
        body: "for 循环可直接依次取出列表的每个元素。",
        code: 'for item in ores:\n    print(item)',
      },
    ],
    starterCode: 'ores = ["玄铁", "寒冰", "天火"]\nprint(len(ores))',
    solution: 'ores = ["玄铁", "寒冰", "天火"]\nprint(len(ores))',
    mode: "program",
    tests: [
      { name: "输出列表长度 3", expect: "3" },
    ],
    hints: [
      "仙鹤传书：示例代码即完整解法。",
      "前辈点拨：len(ores) 返回 3。",
    ],
  },

  {
    id: "py-5-2",
    lang: "python",
    type: "challenge",
    chapter: 5,
    title: "清点灵药 · 遍历列表",
    xp: 35,
    story: "药篓中收入三种药材，需逐件登记。",
    task:
      "代码已定义列表 ores。请用 for 循环遍历它，依次输出每个元素（每行一个）。",
    starterCode: 'ores = ["玄铁", "寒冰", "天火"]\n# 用 for 循环遍历输出',
    solution: 'ores = ["玄铁", "寒冰", "天火"]\nfor item in ores:\n    print(item)',
    mode: "program",
    tests: [
      { name: "依次输出三个元素", expect: ["玄铁", "寒冰", "天火"] },
    ],
    bonusGoals: [
      { name: "使用了 for 循环", check: "uses:for" },
    ],
    hints: [
      "仙鹤传书：for item in ores:\n    print(item)",
      "前辈点拨：for 循环直接取出列表每个元素，无需索引。",
    ],
  },

  {
    id: "py-5-3",
    lang: "python",
    type: "challenge",
    chapter: 5,
    title: "修复药篓 · 索引纠错",
    xp: 40,
    story: "一块残碑刻着取药的仙术，本意取第一味与最后一味，却取错了。",
    task:
      "下面代码想输出第一个和最后一个元素，但索引写错了。修复两处，使输出为「玄铁」和「天火」。",
    starterCode: 'ores = ["玄铁", "寒冰", "天火"]\nprint(ores[1])  # 本意：第一个\nprint(ores[3])  # 本意：最后一个',
    solution: 'ores = ["玄铁", "寒冰", "天火"]\nprint(ores[0])\nprint(ores[2])',
    mode: "program",
    tests: [
      { name: "输出第一个「玄铁」", expect: "玄铁" },
      { name: "输出最后一个「天火」", expect: "天火" },
    ],
    hints: [
      "仙鹤传书：索引从 0 开始——第一个是 ores[0]，最后一个是 ores[2]。",
      "前辈点拨：ores[3] 越界会报错，改为 ores[2]。",
    ],
  },

  {
    id: "py-5-4",
    lang: "python",
    type: "quiz",
    chapter: 5,
    title: "药篓之法 · 过关测验",
    xp: 30,
    story: "田灵考你五问列表之道。",
    quiz: [
      { question: "列表 [10, 20, 30] 的第一个元素是？", options: ["10", "20", "30", "0"], answer: 0 },
      { question: "获取列表长度用？", options: ["len(列表)", "列表.length", "列表.size", "count(列表)"], answer: 0 },
      { question: "列表索引从哪个数开始？", options: ["0", "1", "2", "-1"], answer: 0 },
      { question: "最后一个元素的索引是？", options: ["len(列表) - 1", "len(列表)", "0", "-2"], answer: 0 },
      { question: "for item in 列表 中 item 表示？", options: ["依次取出每个元素", "索引号", "列表长度", "列表类型"], answer: 0 },
    ],
    hints: [
      "仙鹤传书：五题分别考：首元素、len、索引起点、末位、遍历。",
      "前辈点拨：for 循环直接取元素，比索引更 Python 风格。",
    ],
  },
];
