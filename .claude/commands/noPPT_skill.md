---
description: 创建 HTML 电影级演示文稿，替代传统 PPT
triggers:
  - 创建演示
  - 制作PPT
  - 生成演示文稿
  - 产品发布会
  - 数据报告
  - 幻灯片
  - noppt
  - noPPT
  - noPPT_skill
---

# noPPT Skill - HTML 电影级演示文稿生成器

## 功能概述

基于 GSAP 动画引擎，创建电影级 HTML 演示文稿，包含：
- **20+ 专业特效**：粒子系统、震荡波、字符揭示、屏幕震动、故障效果
- **5 种场景模板**：开场、问题、解决方案、数据、结尾
- **单文件输出**：无需外部依赖，双击即播
- **时间线控制**：进度条、重播、场景切换

## 使用方法

### 快速开始
```
/noPPT_skill 创建一个产品发布会演示
```

### 交互式创建
```
/noPPT_skill
```
然后按提示输入：
1. 演示标题
2. 场景类型选择
3. 每个场景的内容
4. 生成 HTML 文件

## 场景类型

| 类型 | 效果 | 适用场景 |
|------|------|----------|
| `opening` | 缩放揭示 + 字符分割 + 粒子爆发 | Logo/品牌展示 |
| `problem` | 故障效果 + 屏幕震动 + 红色警告 | 痛点分析 |
| `solution` | AI 对话 + 发光边框 + 代码展示 | 产品/方案演示 |
| `data` | 数字计数动画 + 呼吸效果 | 数据统计 |
| `finale` | 轨道环 + 彗星雨 + 多重爆发 | 结尾/CTA |

## 实现步骤

当用户调用此技能时：

1. **收集信息**
   - 演示标题和副标题
   - 目标场景类型（或推荐完整流程）
   - 每个场景的具体内容

2. **生成配置**
   - 创建 JSON 配置对象
   - 配置场景参数（标题、内容、时长）

3. **编译 HTML**
   - 调用 `lib/generator.js` 的 `generateHTML()` 函数
   - 生成完整的 HTML 文件

4. **保存并预览**
   - 保存为 `[title].html`
   - 在浏览器中打开预览

## 核心代码

```javascript
import { generateHTML } from './lib/generator.js';
import { SceneTypes } from './lib/scenes.js';

const config = {
  title: '演示标题',
  scenes: [
    {
      type: SceneTypes.OPENING,
      title: 'Product X',
      subtitle: 'The Future',
      duration: 5,
      tags: ['AI', 'Smart']
    }
  ]
};

const html = generateHTML(config);
// 保存为 presentation.html
```

## 示例输出

生成的 HTML 文件包含：
- `<!DOCTYPE html>` 完整文档结构
- GSAP 3.12.5 动画库（CDN）
- Canvas 三层粒子系统
- 20+ 特效函数
- 响应式 CSS 样式
- 时间线控制和进度条
- 重播功能

## 参考文件

- `Word-Cursor-CG.html` - 原始参考文件（13场景，122秒）
- `demo.html` - 测试输出（4场景，32秒）
- `USAGE.md` - 详细使用文档
