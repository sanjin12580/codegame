// ============ src/game.js · 核心装配（引擎/执行器/内容，无 DOM） ============
// 复用现有纯 JS 核心模块，供 Vue 组件使用。

import { COURSES, allLevels } from '../js/content/index.js';
import { register } from '../js/executors/registry.js';
import jsExecutor from '../js/executors/javascript.js';
import javaExecutor from '../js/executors/java/index.js';
import pythonExecutor from '../js/executors/python.js';
import { Engine } from '../js/core/engine.js';

// 注册语言执行器
register('javascript', jsExecutor);
register('java', javaExecutor);
register('python', pythonExecutor);

export const courses = COURSES;
export const levels = allLevels();
export const langNames = Object.fromEntries(
  Object.entries(COURSES).map(([k, v]) => [k, v.name])
);
export const engine = new Engine({ levels, langNames });
