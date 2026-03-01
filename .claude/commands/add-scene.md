---
description: 添加演示场景
---

# 添加演示场景

## 命令功能

在现有演示配置中添加新场景。

## 使用方式

```bash
/add-scene [场景类型] [参数...]
```

## 场景类型

### opening - 开场场景
```bash
/add-scene opening --title "标题" --subtitle "副标题" --duration 5 --tags "标签1,标签2"
```

### problem - 问题场景
```bash
/add-scene problem --title "问题标题" --stats "0,100,%" --pain-points "痛点1,痛点2"
```

### solution - 解决方案场景
```bash
/add-scene solution --title "方案标题" --files "文件1,文件2" --tags "标签"
```

### data - 数据场景
```bash
/add-scene data --title "数据标题" --stats "0,100,%;0,50,+"
```

### finale - 结尾场景
```bash
/add-scene finale --title "谢谢" --cta "联系我们" --tags "标签"
```

## 示例

```bash
# 添加开场
/add-scene opening --title "Product Launch" --tags "AI,Next-Gen"

# 添加痛点场景
/add-scene problem --title "痛点分析" --pain-points "格式混乱,版本冲突"

# 添加数据场景
/add-scene data --stats "0,23.5,M;0,156,%"
```
