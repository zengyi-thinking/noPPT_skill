# noPPT Skill 使用指南

## 快速开始

### 方法 1: 使用 npm 命令（推荐）

```bash
# 进入项目目录
cd d:\DevProject\noPPT_skill

# 运行交互式生成器
npm run dev

# 或直接运行
node cli.js
```

### 方法 2: 在 Claude Code 中使用

在 Claude Code 对话中输入：

```
/noPPT_skill 创建一个产品发布会演示
```

或者：

```
使用 noPPT 生成一个关于"AI 智能助手"的演示文稿
```

## 创建演示的步骤

### 交互式创建流程

```
╔═══════════════════════════════════════════════════════════════╗
║                    🎬 noPPT 演示文稿生成器                    ║
║              HTML 电影级演示 - 替代传统 PPT                   ║
╚═══════════════════════════════════════════════════════════════╝

📋 步骤 1/5: 基本信息
  ❓ 演示标题（如：产品发布会）: AI 智能助手
  ❓ 副标题（可选）: 重新定义工作方式
  ❓ 每个场景平均时长(秒，默认5): 6

🎬 步骤 2/5: 选择场景类型
  可用场景类型:
    1. opening   - Logo/标题揭示（震撼开场）
    2. problem   - 问题痛点展示（配合故障效果）
    3. solution  - 解决方案演示（产品展示）
    4. data      - 数据统计展示（数字动画）
    5. finale    - 盛大结尾（CTA）
  ❓ 选择第一个场景类型 (1-5，默认1): 1

📝 步骤 3/5: 配置场景 1
  ❓ 主标题（如：Product X）: AI 智能助手
  ❓ 副标题（如：AI-NATIVE EDITOR）: 下一代生产力工具
  ❓ 标签（用逗号分隔，如：AI,智能,创新）: AI驱动,智能高效

➕ 步骤 4/5: 添加更多场景？
  ❓ 是否添加更多场景？(y/n，默认n): y
    ...继续添加...

💾 步骤 5/5: 生成文件
  ⏳ 正在生成演示文稿...
  ✅ 演示文稿生成成功！
```

## 场景类型详解

### 1. Opening（开场）

**用途**: Logo/品牌揭示，震撼开场
**效果**: 缩放揭示 + 字符分割动画 + 震荡波 + 粒子爆发

**配置项**:
- `title` - 主标题
- `subtitle` - 副标题
- `tags` - 浮动标签（左上角）
- `bottomTags` - 底部标签

**示例**:
```json
{
  "type": "opening",
  "title": "Product X",
  "subtitle": "The Future of Work",
  "duration": 5,
  "tags": ["AI-NATIVE", "INTELLIGENT"],
  "bottomTags": ["LAUNCH", "2024"]
}
```

### 2. Problem（问题）

**用途**: 展示传统方式的痛点
**效果**: 故障效果 + 屏幕震动 + 红色警告

**配置项**:
- `title` - 问题标题
- `subtitle` - 副标题
- `stats` - 统计数据（计数动画）
- `painPoints` - 痛点卡片

**示例**:
```json
{
  "type": "problem",
  "title": "传统方式的痛点",
  "subtitle": "效率低下 · 费时费力",
  "duration": 7,
  "stats": [
    { "from": 0, "to": 10, "suffix": "+", "label": "工具切换" },
    { "from": 0, "to": 30, "suffix": "%", "label": "时间浪费" }
  ],
  "painPoints": [
    { "icon": "⚠️", "text": "格式混乱\\n需要设计", "type": "error" },
    { "icon": "🔄", "text": "版本冲突\\n协作困难", "type": "warn" }
  ]
}
```

### 3. Solution（解决方案）

**用途**: 展示你的产品/解决方案
**效果**: 编辑器界面 + AI 对话 + 发光边框

**配置项**:
- `title` - 方案标题
- `subtitle` - 副标题
- `files` - 文件列表（左侧边栏）
- `chatMessages` - AI 对话消息
- `tags` - 标签

**示例**:
```json
{
  "type": "solution",
  "title": "一体化解决方案",
  "subtitle": "一个窗口搞定一切",
  "duration": 10,
  "files": [
    { "name": "📄 document.docx", "active": true },
    { "name": "📊 data.xlsx" }
  ],
  "chatMessages": [
    { "type": "user", "text": "帮我分析数据" },
    { "type": "ai", "text": "正在分析..." },
    { "type": "ai", "text": "✓ 分析完成" }
  ],
  "tags": ["智能", "高效"]
}
```

### 4. Data（数据）

**用途**: 展示数据和统计
**效果**: 数字计数动画 + 呼吸效果

**配置项**:
- `title` - 数据标题
- `subtitle` - 副标题
- `stats` - 统计数据数组

**示例**:
```json
{
  "type": "data",
  "title": "数据说话",
  "subtitle": "真实的效率提升",
  "duration": 8,
  "stats": [
    { "from": 0, "to": 3, "suffix": "x", "label": "效率提升", "colorStyle": "color:#4f8eff" },
    { "from": 0, "to": 100, "suffix": "%", "label": "满意度", "colorStyle": "color:#22c55e" }
  ]
}
```

### 5. Finale（结尾）

**用途**: 盛大结尾和行动号召
**效果**: 轨道环 + 彗星雨 + 多重爆发 + 文字闪光

**配置项**:
- `title` - 结束标题
- `subtitle` - 副标题
- `cta` - 行动号召文字
- `tags` - 标签

**示例**:
```json
{
  "type": "finale",
  "title": "开始使用",
  "subtitle": "开启智能工作新时代",
  "cta": "访问: example.com →",
  "duration": 12,
  "tags": ["免费试用", "联系我们"]
}
```

## 编程方式使用

### 导入库

```javascript
import { generateHTML } from './lib/generator.js';
import { SceneTypes } from './lib/scenes.js';
```

### 生成演示

```javascript
const html = generateHTML({
  title: '我的演示',
  scenes: [
    {
      type: SceneTypes.OPENING,
      title: 'Product X',
      subtitle: 'The Future',
      duration: 5,
      tags: ['AI', 'Smart']
    },
    {
      type: SceneTypes.PROBLEM,
      title: '问题',
      duration: 7,
      stats: [
        { from: 0, to: 100, suffix: '%', label: '效率' }
      ]
    },
    {
      type: SceneTypes.SOLUTION,
      title: '方案',
      duration: 10,
      files: [
        { name: '📄 file.txt', active: true }
      ]
    },
    {
      type: SceneTypes.FINALE,
      title: '谢谢',
      cta: '联系我们',
      duration: 8
    }
  ]
});

// 保存到文件
import fs from 'fs';
fs.writeFileSync('presentation.html', html);
```

## 常见问题

### Q: 如何修改颜色方案？
A: 在 `lib/effects.js` 中的 `Colors` 对象中修改颜色值。

### Q: 如何添加新的场景类型？
A: 在 `lib/scenes.js` 中添加新的场景模板。

### Q: 生成的 HTML 文件很大？
A: 这是正常的，因为包含了完整的 CSS、JS 和动画代码。文件是独立运行的，不需要外部依赖。

### Q: 如何添加背景音乐？
A: 在生成的 HTML 中添加 `<audio>` 标签，参考原始 Word-Cursor-CG.html。

## 效果对比

| 特性 | Word-Cursor-CG.html | noPPT 生成 |
|------|---------------------|-------------|
| 粒子背景 | ✅ | ✅ |
| 震荡波特效 | ✅ | ✅ |
| 字符分割动画 | ✅ | ✅ |
| 数字计数 | ✅ | ✅ |
| 屏幕震动 | ✅ | ✅ |
| 故障效果 | ✅ | ✅ |
| 时间线控制 | ✅ | ✅ |
| 进度条 | ✅ | ✅ |
| 重播功能 | ✅ | ✅ |

## 技术支持

如有问题，请：
1. 查看 [README.md](README.md) 了解更多信息
2. 查看 [Word-Cursor-CG.html](Word-Cursor-CG.html) 原始参考文件
3. 运行 `npm test` 生成测试演示
