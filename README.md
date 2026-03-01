# noPPT - HTML 电影级演示文稿生成器

> 用 HTML 创造令人惊叹的演示，替代传统 PPT

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GSAP](https://img.shields.io/badge/GSAP-3.12.5-green.svg)](https://gsap.com/)

## 灵感来源

本项目灵感来自 [Word-Cursor-CG.html](./Word-Cursor-CG.html) - 一个优秀的 HTML 演示示例。

### 原始分析报告

#### 核心组成

| 组成部分 | 技术实现 | 功能描述 |
|---------|---------|---------|
| **动画引擎** | GSAP 3.12.5 | 主时间线控制，所有动画的核心驱动 |
| **Canvas 背景** | 原生 Canvas API | 粒子网络动画（3层粒子，连线效果） |
| **场景系统** | 13个场景 (s0-s12) | 按时间线切换的演示页面，总时长122秒 |
| **特效系统** | 自定义 JS 函数 | 震荡波、粒子爆发、霓虹线、字符揭示等20+特效 |
| **音频系统** | Web Audio API | 背景音乐 + 实时音效合成 |
| **UI 组件** | CSS + DOM | 进度条、时间码、节拍可视化、控制按钮 |
| **视觉元素** | CSS 模拟组件 | 编辑器/Excel/PPT界面、卡片、标签等 |

## 特性

- 🎬 **电影级动画** - 基于 GSAP 的时间线动画系统
- ✨ **丰富特效** - 粒子系统、震荡波、霓虹线、能量环等 20+ 特效
- 🎨 **现代设计** - 暗色主题、渐变色彩、玻璃拟态
- 📱 **响应式** - 自适应各种屏幕尺寸
- 🔊 **音频支持** - 背景音乐和音效同步
- ⚡ **即开即用** - 无需服务器，双击浏览器即可播放

## Claude Code Skill 集成

### 作为 Claude Code Skill 使用

将此项目添加到你的 Claude Code 环境中：

```bash
# 1. 克隆项目
git clone https://github.com/yourusername/noppt.git
cd noppt

# 2. 在 Claude Code 中使用
/create-presentation --template product --title "我的产品发布会"
```

### 可用命令

| 命令 | 说明 |
|------|------|
| `/create-presentation` | 创建新的演示文稿 |
| `/add-scene` | 添加场景到现有演示 |
| `/preview-presentation` | 在浏览器中预览 |

## 快速开始

### Node.js 方式

```bash
# 安装
npm install

# 运行测试
npm test

# 生成演示
npm run create examples/product-launch.json

# 预览
npm run preview test-output.html
```

### 编程方式

```javascript
import { generateHTML } from './lib/generator.js';
import { SceneTypes } from './lib/scenes.js';

const html = generateHTML({
  title: '我的演示',
  scenes: [
    {
      type: SceneTypes.OPENING,
      title: '欢迎使用 noPPT',
      subtitle: 'HTML 电影级演示',
      duration: 5,
      tags: ['简单', '强大']
    },
    {
      type: SceneTypes.PROBLEM,
      title: '传统 PPT 的问题',
      subtitle: '费时、费力、不专业',
      duration: 7,
      stats: [
        { from: 0, to: 10, suffix: '小时', label: '制作时间' }
      ]
    },
    {
      type: SceneTypes.FINALE,
      title: '谢谢观看',
      cta: '访问 github.com/yourusername/noppt',
      duration: 8
    }
  ]
});

// 保存到文件
import fs from 'fs';
fs.writeFileSync('presentation.html', html);
```

## 场景类型

| 类型 | 说明 | 配置选项 |
|------|------|----------|
| `opening` | Logo/标题揭示 | title, subtitle, tags, bottomTags |
| `problem` | 问题痛点展示 | title, subtitle, stats, painPoints |
| `solution` | 解决方案演示 | title, subtitle, files, chatMessages, tags |
| `data` | 数据统计展示 | title, subtitle, stats |
| `finale` | 结尾/CTA | title, subtitle, cta, tags |

## 配置示例

```json
{
  "title": "产品发布会",
  "output": "launch.html",
  "scenes": [
    {
      "type": "opening",
      "title": "Product X",
      "subtitle": "重新定义工作方式",
      "duration": 5,
      "tags": ["AI", "NEXT-GEN"]
    },
    {
      "type": "problem",
      "title": "传统方式的痛点",
      "subtitle": "效率低下 · 重复劳动",
      "duration": 7,
      "stats": [
        { "from": 0, "to": 5, "suffix": "+", "label": "工具切换" },
        { "from": 0, "to": 30, "suffix": "%", "label": "时间浪费" }
      ],
      "painPoints": [
        { "icon": "⚠️", "text": "格式混乱", "type": "error" },
        { "icon": "🔄", "text": "版本冲突", "type": "warn" }
      ]
    },
    {
      "type": "solution",
      "title": "一体化解决方案",
      "subtitle": "一个窗口搞定一切",
      "duration": 10,
      "files": [
        { "name": "📄 文档.docx", "active": true },
        { "name": "📊 数据.xlsx" }
      ],
      "chatMessages": [
        { "type": "user", "text": "帮我分析" },
        { "type": "ai", "text": "正在分析..." }
      ],
      "tags": ["智能", "高效"]
    },
    {
      "type": "data",
      "title": "数据证明",
      "subtitle": "真实的效率提升",
      "duration": 8,
      "stats": [
        { "from": 0, "to": 3, "suffix": "x", "label": "效率提升" },
        { "from": 0, "to": 100, "suffix": "%", "label": "用户满意度" }
      ]
    },
    {
      "type": "finale",
      "title": "立即体验",
      "subtitle": "开启智能编辑新时代",
      "cta": "访问: example.com",
      "duration": 10
    }
  ]
}
```

## 项目结构

```
noppt/
├── Word-Cursor-CG.html      # 原始参考文件
├── skill.json               # Skill 配置
├── README.md                # 文档
├── package.json             # NPM 配置
├── .claude/                 # Claude Code 配置
│   ├── commands/            # 命令定义
│   └── config.md            # Skill 配置
├── lib/                     # 核心库
│   ├── generator.js         # 生成器
│   ├── scenes.js            # 场景模板
│   └── effects.js           # 特效库
├── tests/                   # 测试
│   └── generator.test.js    # 测试用例
└── examples/                # 示例
    └── product-launch.json  # 产品发布示例
```

## 开发

```bash
# 克隆仓库
git clone https://github.com/yourusername/noppt.git
cd noppt

# 安装依赖
npm install

# 运行测试
npm test

# 开发模式
npm run dev
```

## 特效库

### 粒子特效
```javascript
particleBurst(x, y, count, color)   // 粒子爆发
epicBurst(x, y, count, color)       // 大型爆发
```

### 震荡冲击
```javascript
shockwave(x, y, maxSize, color, dur)     // 震荡波
multiShockwave(x, y, count, maxSize)    // 多重震荡
screenShake(dur)                         // 屏幕震动
```

### 线条光线
```javascript
neonLineDraw(id, dur)              // 霓虹线
lightBeams(count, dur, color)      // 光线束
```

### 文字特效
```javascript
charSplitReveal(el, dur, stagger)  // 字符分割
typewrite(el, text, speed)         // 打字机
```

### 数字动画
```javascript
countUp(el, from, to, dur, suffix)  // 计数
statBreathe(el)                    // 呼吸效果
```

## 颜色方案

```javascript
Colors.primary   // 蓝色: 79,142,255
Colors.purple    // 紫色: 168,85,247
Colors.orange    // 橙色: 255,107,74
Colors.green     // 绿色: 34,197,94
Colors.red       // 红色: 239,68,68
Colors.yellow    // 黄色: 245,158,11
```

## 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 贡献

欢迎提交 Issue 和 Pull Request！

## 致谢

- [GSAP](https://gsap.com/) - 强大的动画库
- [Word-Cursor-CG.html](./Word-Cursor-CG.html) - 灵感来源
- [Claude Code](https://github.com/anthropics/claude-code) - AI 编程助手
