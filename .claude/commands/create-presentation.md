---
description: 创建 HTML 电影级演示文稿
---

# 创建 HTML 电影级演示文稿

## 命令功能

创建基于 GSAP 动画的 HTML 演示文稿，替代传统 PPT。

## 使用方式

```bash
/create-presentation [选项]
```

## 选项

| 选项 | 说明 | 默认值 |
|------|------|--------|
| `--template` | 模板类型 (basic/product/data/story) | basic |
| `--title` | 演示标题 | "我的演示" |
| `--duration` | 总时长(秒) | 60 |
| `--interactive` | 交互式配置 | false |
| `--output` | 输出文件名 | presentation.html |

## 示例

```bash
# 交互式创建
/create-presentation --interactive

# 使用产品模板
/create-presentation --template product --title "产品发布会"

# 快速创建
/create-presentation --template basic
```

## 配置格式

生成的演示由 JSON 配置驱动：

```json
{
  "title": "演示标题",
  "subtitle": "副标题",
  "duration": 60,
  "scenes": [
    {
      "type": "opening",
      "title": "开始",
      "subtitle": "欢迎",
      "duration": 5
    }
  ]
}
```

## 场景类型

- `opening` - Logo/标题揭示
- `problem` - 问题痛点展示
- `solution` - 解决方案演示
- `data` - 数据统计展示
- `finale` - 结尾/CTA

## 输出

生成一个独立的 HTML 文件，双击即可在浏览器中播放。
