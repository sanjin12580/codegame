// ============ 灵田·第六章（字符串与类型） ============
export default [
  {
    id: "py-6-1",
    lang: "python",
    type: "lesson",
    chapter: 6,
    title: "铭刻药名 · 字符串",
    xp: 25,
    story: "给灵药铭刻药名，需先懂得字符串与类型转换。",
    concept: [
      {
        heading: "字符串与 len",
        body: "字符串用引号包裹；len() 获取字符个数。",
        code: 'name = "青霜剑"\nprint(len(name))  # 3',
      },
      {
        heading: "类型转换",
        body: "str() 转文字，int() 转整数，float() 转小数。",
        code: 'print(str(100))    # "100"\nprint(int("5") + 1) # 6',
      },
      {
        heading: "拼接",
        body: "用 + 拼接字符串；数字需先 str() 转换。",
        code: 'count = 3\nprint("共" + str(count) + "株")',
      },
    ],
    starterCode: 'name = "青霜剑"\nprint(len(name))',
    solution: 'name = "青霜剑"\nprint(len(name))',
    mode: "program",
    tests: [
      { name: "输出剑名长度 3", expect: "3" },
    ],
    hints: [
      "仙鹤传书：示例代码即完整解法。",
      "前辈点拨：len(\"青霜剑\") 返回 3。",
    ],
  },

  {
    id: "py-6-2",
    lang: "python",
    type: "challenge",
    chapter: 6,
    title: "灵丹账册 · 类型拼接",
    xp: 30,
    story: "登记灵丹账册：把药名、数量、品级拼成一句记录。",
    task:
      "代码已定义 name、count、grade。请输出「筑基丹 x3 · 上品」（数字用 str() 转换）。",
    starterCode: 'name = "筑基丹"\ncount = 3\ngrade = "上品"\nprint()',
    solution: 'name = "筑基丹"\ncount = 3\ngrade = "上品"\nprint(name + " x" + str(count) + " · " + grade)',
    mode: "program",
    tests: [
      { name: "输出「筑基丹 x3 · 上品」", expect: "筑基丹 x3 · 上品" },
    ],
    bonusGoals: [
      { name: "使用了 str()", check: "uses:str" },
    ],
    hints: [
      "仙鹤传书：name + \" x\" + str(count) + \" · \" + grade",
      "前辈点拨：count 是数字，拼接前用 str(count) 转文字。",
    ],
  },

  {
    id: "py-6-3",
    lang: "python",
    type: "challenge",
    chapter: 6,
    title: "量度药名 · 函数返回值",
    xp: 40,
    story: "写一个法诀，能算出任意药名的字数。",
    task:
      "请定义函数 sword_len(name)：返回 name 的字符个数（用 len(name)）。",
    starterCode: 'def sword_len(name):\n    # 返回 name 的长度',
    solution: 'def sword_len(name):\n    return len(name)',
    mode: "function",
    fn: "sword_len",
    tests: [
      { name: "sword_len(\"青霜剑\") = 3", args: ["青霜剑"], expect: 3 },
      { name: "sword_len(\"干将\") = 2", args: ["干将"], expect: 2 },
      { name: "sword_len(\"轩辕夏禹剑\") = 5", args: ["轩辕夏禹剑"], expect: 5 },
    ],
    bonusGoals: [
      { name: "使用了 return", check: "uses:return" },
    ],
    hints: [
      "仙鹤传书：函数体只需 return len(name)。",
      "前辈点拨：len() 返回字符个数。",
    ],
  },

  {
    id: "py-6-4",
    lang: "python",
    type: "quiz",
    chapter: 6,
    title: "铭刻之法 · 过关测验",
    xp: 30,
    story: "田灵考你五问类型之道。",
    quiz: [
      { question: "获取字符串长度用？", options: ["len(s)", "s.length", "s.size", "count(s)"], answer: 0 },
      { question: "把数字转成文字用？", options: ["str()", "int()", "text()", "num()"], answer: 0 },
      { question: "把文字 \"5\" 转成整数用？", options: ["int(\"5\")", "str(\"5\")", "num(\"5\")", "float(\"5\")"], answer: 0 },
      { question: "Python 中存储小数用哪个类型？", options: ["float", "int", "bool", "str"], answer: 0 },
      { question: "\"天\" + \"地\" 的结果是？", options: ["\"天地\"", "\"天+地\"", "报错", "None"], answer: 0 },
    ],
    hints: [
      "仙鹤传书：五题分别考：len、str、int、float、拼接。",
      "前辈点拨：+ 把两个字符串连成「天地」。",
    ],
  },
];
