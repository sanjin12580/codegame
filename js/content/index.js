// ============ content/index.js · 课程加载器 ============
// 新增语言步骤：
//   1. 新建 content/<语言>/ 目录，每章一个文件，export default 关卡数组；
//   2. 在此文件 import 并加入 COURSES；
//   3. 在 js/executors/registry.js 中注册对应语言执行器（如 Python 用 Pyodide）。
// 引擎（engine.js）无需任何改动。

import chapter00 from "./javascript/chapter-00.js";
import chapter01 from "./javascript/chapter-01.js";
import chapter02 from "./javascript/chapter-02.js";
import chapter03 from "./javascript/chapter-03.js";
import chapter04 from "./javascript/chapter-04.js";
import chapter05 from "./javascript/chapter-05.js";
import chapter06 from "./javascript/chapter-06.js";
import chapter07 from "./javascript/chapter-07.js";
import chapter08 from "./javascript/chapter-08.js";

import jchapter01 from "./java/chapter-01.js";
import jchapter02 from "./java/chapter-02.js";
import jchapter03 from "./java/chapter-03.js";
import jchapter04 from "./java/chapter-04.js";
import jchapter05 from "./java/chapter-05.js";
import jchapter06 from "./java/chapter-06.js";
import jchapter07 from "./java/chapter-07.js";
import jchapter08 from "./java/chapter-08.js";

import pychapter01 from "./python/chapter-01.js";
import pychapter02 from "./python/chapter-02.js";
import pychapter03 from "./python/chapter-03.js";
import pychapter04 from "./python/chapter-04.js";
import pychapter05 from "./python/chapter-05.js";
import pychapter06 from "./python/chapter-06.js";
import pychapter07 from "./python/chapter-07.js";
import pychapter08 from "./python/chapter-08.js";

export const COURSES = {
  javascript: {
    name: "JavaScript",
    title: "JavaScript 仙术",
    // 通关后展示的技能清单（与章节知识点对应）
    skills: [
      "输出与变量",
      "条件判断",
      "循环",
      "函数与方法",
      "数组",
      "对象与字符串",
      "综合应用",
      "综合项目",
    ],
    levels: [
      ...chapter00,
      ...chapter01,
      ...chapter02,
      ...chapter03,
      ...chapter04,
      ...chapter05,
      ...chapter06,
      ...chapter07,
      ...chapter08,
    ],
  },
  java: {
    name: "Java",
    title: "Java 剑诀",
    skills: [
      "输出与变量",
      "条件判断",
      "循环",
      "方法",
      "数组",
      "字符串与类型",
      "综合应用",
      "综合项目",
    ],
    levels: [
      ...jchapter01,
      ...jchapter02,
      ...jchapter03,
      ...jchapter04,
      ...jchapter05,
      ...jchapter06,
      ...jchapter07,
      ...jchapter08,
    ],
  },
  python: {
    name: "Python",
    title: "Python 灵诀",
    skills: [
      "输出与变量",
      "条件判断",
      "循环",
      "函数",
      "列表",
      "字符串与类型",
      "综合应用",
      "综合项目",
    ],
    levels: [
      ...pychapter01,
      ...pychapter02,
      ...pychapter03,
      ...pychapter04,
      ...pychapter05,
      ...pychapter06,
      ...pychapter07,
      ...pychapter08,
    ],
  },
};

// 全部关卡按语言汇总（引擎使用）
export function allLevels() {
  return Object.values(COURSES).flatMap(c => c.levels);
}

export function courseOf(lang) {
  return COURSES[lang] || null;
}
