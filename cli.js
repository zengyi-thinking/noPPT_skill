#!/usr/bin/env node

/**
 * noPPT - 交互式演示文稿生成器
 * 使用方式: node cli.js 或 npm run dev
 */

import readline from 'readline';
import { generateHTML } from './lib/generator.js';
import { SceneTypes } from './lib/scenes.js';
import fs from 'fs';
import path from 'path';

// ===== ANSI 颜色代码 =====
const c = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m'
};

// ===== 打印带颜色的文本 =====
function print(color, ...text) {
  console.log((c[color] || '') + text.join(' ') + c.reset);
}

function printHeader() {
  console.clear();
  print('cyan', '╔═══════════════════════════════════════════════════════════════╗');
  print('cyan', '║                    🎬 noPPT 演示文稿生成器                    ║');
  print('cyan', '║              HTML 电影级演示 - 替代传统 PPT                   ║');
  print('cyan', '╚═══════════════════════════════════════════════════════════════╝');
  console.log();
}

// ===== 创建问答界面 =====
function createQuestion() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  return function(question) {
    return new Promise(resolve => {
      rl.question(c.yellow + '  ❓ ' + question + c.reset + ': ', answer => {
        resolve(answer.trim());
      });
    });
  };
}

// ===== 主流程 =====
async function main() {
  printHeader();

  print('green', '欢迎使用 noPPT！我会帮你创建电影级的 HTML 演示文稿。');
  print('cyan', '→ 按提示输入信息，直接回车使用默认值');
  console.log();

  const question = createQuestion();

  // ===== 基本信息 =====
  print('bright', '📋 步骤 1/5: 基本信息');
  console.log();

  const title = await question('演示标题（如：产品发布会）');
  const subtitle = await question('副标题（可选）');
  const duration = parseInt(await question('每个场景平均时长(秒，默认5)')) || 5;

  console.log();
  print('bright', '🎬 步骤 2/5: 选择场景类型');
  console.log();
  print('cyan', '  可用场景类型:');
  print('white', '    1. opening   - Logo/标题揭示（震撼开场）');
  print('white', '    2. problem   - 问题痛点展示（配合故障效果）');
  print('white', '    3. solution  - 解决方案演示（产品展示）');
  print('white', '    4. data      - 数据统计展示（数字动画）');
  print('white', '    5. finale    - 盛大结尾（CTA）');
  console.log();

  const sceneTypeChoice = await question('选择第一个场景类型 (1-5，默认1)');
  const sceneTypeMap = {
    '1': SceneTypes.OPENING,
    '2': SceneTypes.PROBLEM,
    '3': SceneTypes.SOLUTION,
    '4': SceneTypes.DATA,
    '5': SceneTypes.FINALE
  };

  let firstSceneType = sceneTypeMap[sceneTypeChoice] || SceneTypes.OPENING;

  // ===== 场景详情 =====
  const scenes = [];

  // 场景 1
  console.log();
  print('bright', '📝 步骤 3/5: 配置场景 1');
  console.log();

  if (firstSceneType === SceneTypes.OPENING) {
    const s1Title = await question('主标题（如：Product X）') || title;
    const s1Subtitle = await question('副标题（如：AI-NATIVE EDITOR）') || subtitle;
    const s1Tags = await question('标签（用逗号分隔，如：AI,智能,创新）') || '';

    scenes.push({
      type: SceneTypes.OPENING,
      title: s1Title,
      subtitle: s1Subtitle,
      duration: duration,
      tags: s1Tags ? s1Tags.split(',').map(t => t.trim()) : [],
      bottomTags: s1Tags ? s1Tags.split(',').map(t => t.trim()) : []
    });
  } else if (firstSceneType === SceneTypes.PROBLEM) {
    const s1Title = await question('问题标题（如：传统方式的痛点）') || '问题陈述';
    const s1Subtitle = await question('副标题（如：效率低下 · 费时费力）') || '';
    const addStats = await question('添加统计数据？(y/n，默认y)') || 'y';

    let stats = [];
    if (addStats.toLowerCase() === 'y') {
      print('cyan', '    → 输入格式: 起始值,结束值,后缀,标签');
      print('white', '    示例: 0,100,%,满意度');
      const statsInput = await question('  第一组统计数据（留空跳过）');
      if (statsInput) {
        const parts = statsInput.split(',').map(s => s.trim());
        if (parts.length >= 3) {
          stats.push({ from: parseFloat(parts[0]), to: parseFloat(parts[1]), suffix: parts[2], label: parts[3] || '' });
        }
      }
    }

    scenes.push({
      type: SceneTypes.PROBLEM,
      title: s1Title,
      subtitle: s1Subtitle,
      duration: duration,
      stats: stats
    });
  } else {
    scenes.push({
      type: firstSceneType,
      title: title,
      subtitle: subtitle,
      duration: duration
    });
  }

  // ===== 添加更多场景 =====
  console.log();
  print('bright', '➕ 步骤 4/5: 添加更多场景？');
  console.log();

  let addMore = await question('是否添加更多场景？(y/n，默认n)') || 'n';

  while (addMore.toLowerCase() === 'y') {
    print('cyan', '  可用场景: 1.opening 2.problem 3.solution 4.data 5.finale');
    const sTypeChoice = await question('  选择场景类型 (1-5)');
    const sType = sceneTypeMap[sTypeChoice];

    if (sType === SceneTypes.FINALE) {
      scenes.push({
        type: SceneTypes.FINALE,
        title: await question('  标题（如：谢谢观看）') || '谢谢观看',
        subtitle: await question('  副标题') || '',
        cta: await question('  行动号召（如：访问 example.com）') || '',
        duration: duration
      });
    } else if (sType === SceneTypes.SOLUTION) {
      scenes.push({
        type: SceneTypes.SOLUTION,
        title: await question('  标题（如：我们的解决方案）') || '解决方案',
        subtitle: await question('  副标题') || '',
        duration: duration + 5,
        tags: (await question('  标签（逗号分隔）') || '').split(',').filter(t => t)
      });
    } else {
      scenes.push({
        type: sType,
        title: await question('  标题') || '场景 ' + (scenes.length + 1),
        subtitle: await question('  副标题') || '',
        duration: duration
      });
    }

    addMore = await question('  继续添加？(y/n)') || 'n';
    console.log();
  }

  // 如果没有 finale，自动添加一个
  if (!scenes.some(s => s.type === SceneTypes.FINALE)) {
    scenes.push({
      type: SceneTypes.FINALE,
      title: '谢谢观看',
      subtitle: '',
      cta: '再次生成: npm run dev',
      duration: 8
    });
  }

  // ===== 输出文件 =====
  console.log();
  print('bright', '💾 步骤 5/5: 生成文件');
  console.log();

  const outputFile = await question('输出文件名（默认: presentation.html）') || 'presentation.html';

  // 生成 HTML
  print('yellow', '⏳ 正在生成演示文稿...');

  const config = {
    title: title || '我的演示',
    output: outputFile,
    scenes: scenes
  };

  const html = generateHTML(config);

  // 保存文件
  const outputPath = path.resolve(process.cwd(), outputFile);
  fs.writeFileSync(outputPath, html, 'utf-8');

  const stats = {
    size: (html.length / 1024).toFixed(1) + ' KB',
    lines: html.split('\n').length,
    scenes: scenes.length,
    duration: scenes.reduce((sum, s) => sum + s.duration, 0)
  };

  console.log();
  print('green', '✅ 演示文稿生成成功！');
  console.log();
  print('cyan', '  📁 文件位置: ' + outputPath);
  print('cyan', '  📊 文件大小: ' + stats.size);
  print('cyan', '  📈 代码行数: ' + stats.lines);
  print('cyan', '  🎬 场景数量: ' + stats.scenes);
  print('cyan', '  ⏱️  总时长: ' + stats.duration + '秒');
  console.log();

  // 询问是否预览
  const openNow = await question('是否在浏览器中打开？(y/n)') || 'n';
  if (openNow.toLowerCase() === 'y') {
    try {
      const { exec } = require('child_process');
      exec(`start ${outputPath}`);
      print('green', '  ✓ 已在浏览器中打开');
    } catch (e) {
      print('yellow', '  ⚠ 无法自动打开，请手动打开文件');
    }
  }

  console.log();
  print('cyan', '💡 提示: 重新运行 npm run dev 可创建新演示');
  print('cyan', '💡 提示: 修改 examples/ 中的配置文件可作为模板');
  console.log();

  process.exit(0);
}

// ===== 错误处理 =====
process.on('uncaughtException', (error) => {
  console.error();
  print('red', '❌ 发生错误:', error.message);
  process.exit(1);
});

// ===== 运行 =====
main();
