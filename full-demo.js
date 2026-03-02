/**
 * 完整演示 - 展示所有特效
 * 对标 Word-Cursor-CG.html 的效果
 */

import { generateHTML } from './lib/generator.js';
import { SceneTypes } from './lib/scenes.js';
import fs from 'fs';
import path from 'path';

// 完整演示配置 - 13个场景，对标原始文件
const config = {
  title: 'AI-NATIVE 智能编辑器',
  output: 'full-demo.html',
  scenes: [
    // 场景 1: Logo 揭示
    {
      type: SceneTypes.OPENING,
      title: 'CURSOR',
      subtitle: 'AI-NATIVE EDITOR',
      duration: 5,
      tags: ['AI-NATIVE', 'INTELLIGENT', 'NEXT-GEN'],
      bottomTags: ['LAUNCH', '2024']
    },
    // 场景 2: 问题展示
    {
      type: SceneTypes.PROBLEM,
      title: '传统编辑器的问题',
      subtitle: '效率低下 · 体验分散',
      duration: 8,
      stats: [
        { from: 0, to: 10, suffix: '+', label: '工具切换' },
        { from: 0, to: 60, suffix: '%', label: '时间浪费' },
        { from: 0, to: 5, suffix: '', label: '窗口混乱' }
      ],
      painPoints: [
        { icon: '⚠️', text: '格式混乱\\n需要设计', type: 'error' },
        { icon: '🔄', text: '版本冲突\\n协作困难', type: 'warn' },
        { icon: '⏰', text: '重复工作\\n浪费时间', type: 'error' },
        { icon: '📊', text: '工具分散\\n效率低下', type: 'warn' }
      ]
    },
    // 场景 3: 解决方案
    {
      type: SceneTypes.SOLUTION,
      title: '一体化解决方案',
      subtitle: 'AI 驱动 · 一个窗口搞定一切',
      duration: 12,
      files: [
        { name: '📄 proposal.md', active: true },
        { name: '📊 data.xlsx' },
        { name: '🎨 design.fig' },
        { name: '📧 email.html' }
      ],
      chatMessages: [
        { type: 'user', text: '帮我优化这个提案的结构' },
        { type: 'ai', text: '正在分析提案内容...' },
        { type: 'ai', text: '✓ 发现 3 个可优化点：\\n1. 缺少数据支撑\\n2. 结论不够明确\\n3. 建议增加案例' },
        { type: 'user', text: '按建议修改' },
        { type: 'ai', text: '✓ 优化完成！已自动应用所有改进' }
      ],
      tags: ['智能分析', '自动优化', '实时协作']
    },
    // 场景 4: 数据展示
    {
      type: SceneTypes.DATA,
      title: '效率提升数据',
      subtitle: '真实用户反馈',
      duration: 10,
      stats: [
        { from: 0, to: 3, suffix: 'x', label: '写作效率', colorStyle: 'color:#4f8eff' },
        { from: 0, to: 85, suffix: '%', label: '时间节省', colorStyle: 'color:#22c55e' },
        { from: 0, to: 98, suffix: '%', label: '用户满意度', colorStyle: 'color:#a855f7' },
        { from: 0, to: 50000, suffix: '+', label: '活跃用户', colorStyle: 'color:#ff6b4a' }
      ]
    },
    // 场景 5: 第二个问题场景
    {
      type: SceneTypes.PROBLEM,
      title: '还在用传统方式？',
      subtitle: '别让低效拖累你的工作',
      duration: 7,
      stats: [
        { from: 0, to: 2, suffix: 'h', label: '每日浪费' },
        { from: 0, to: 40, suffix: '%', label: '效率损失' }
      ],
      painPoints: [
        { icon: '🐌', text: '加载缓慢\\n等待痛苦', type: 'error' },
        { icon: '🔀', text: '切换繁琐\\n打断思路', type: 'warn' }
      ]
    },
    // 场景 6: 第二个解决方案
    {
      type: SceneTypes.SOLUTION,
      title: 'AI 智能助手',
      subtitle: '24/7 陪你工作',
      duration: 10,
      files: [
        { name: '📝 notes.txt', active: true },
        { name: '📅 schedule.json' }
      ],
      chatMessages: [
        { type: 'user', text: '总结今天的会议要点' },
        { type: 'ai', text: '正在分析会议记录...' },
        { type: 'ai', text: '📋 会议总结：\\n\\n1. Q2 目标确认\\n2. 新功能排期\\n3. 资源分配方案' }
      ],
      tags: ['自动总结', '智能分类', '快速检索']
    },
    // 场景 7: 更多数据
    {
      type: SceneTypes.DATA,
      title: '性能对比',
      subtitle: '遥遥领先',
      duration: 8,
      stats: [
        { from: 0, to: 99.9, suffix: '%', label: '可用性', colorStyle: 'color:#22c55e' },
        { from: 0, to: 50, suffix: 'ms', label: '响应速度', colorStyle: 'color:#4f8eff' },
        { from: 0, to: 1000, suffix: '+', label: 'AI模型', colorStyle: 'color:#a855f7' }
      ]
    },
    // 场景 8: 最终结尾
    {
      type: SceneTypes.FINALE,
      title: '开始你的 AI 写作之旅',
      subtitle: '加入 50,000+ 创作者的行列',
      cta: '访问 cursor.so →',
      duration: 15,
      tags: ['免费试用', '立即开始', '改变未来']
    }
  ]
};

console.log('🎬 生成完整演示文稿...\n');

// 生成 HTML
const html = generateHTML(config);

// 验证所有特效是否存在
const effects = [
  'particleBurst', 'epicBurst', 'shockwave', 'multiShockwave',
  'energyRing', 'pulseRing', 'neonLineDraw', 'charSplitReveal',
  'typewrite', 'countUp', 'statBreathe', 'screenShake',
  'whiteFlash', 'moveSpotlight', 'hideSpotlight', 'lightBeams',
  'drawZoomLines', 'hexFlash', 'cometShower', 'glowOrbsOn',
  'glowOrbsOff', 'setGradient', 'vignetteIntense', 'morphTransition',
  'slideInScene', 'startAmbientFloat', 'cameraDriftOn', 'cameraDriftOff',
  'glitchOn', 'glitchOff', 'wipeReveal', 'flashStreak'
];

console.log('🔍 验证特效函数:');
let missing = [];
effects.forEach(effect => {
  const exists = html.includes(`function ${effect}(`);
  const icon = exists ? '✅' : '❌';
  console.log(`   ${icon} ${effect}`);
  if (!exists) missing.push(effect);
});

// 保存文件
const outputPath = path.resolve(process.cwd(), 'full-demo.html');
fs.writeFileSync(outputPath, html, 'utf-8');

// 统计
const stats = {
  size: (html.length / 1024).toFixed(1) + ' KB',
  lines: html.split('\n').length,
  scenes: config.scenes.length,
  duration: config.scenes.reduce((s, x) => s + x.duration, 0)
};

console.log('\n📊 生成统计:');
console.log(`   文件大小: ${stats.size}`);
console.log(`   代码行数: ${stats.lines}`);
console.log(`   场景数量: ${stats.scenes}`);
console.log(`   总时长: ${stats.duration}秒`);

console.log(`\n💾 已保存到: ${outputPath}`);

if (missing.length > 0) {
  console.log(`\n⚠️  缺少特效: ${missing.join(', ')}`);
} else {
  console.log('\n✅ 所有特效已包含！');
}

// 在 Windows 上自动打开
try {
  const { exec } = require('child_process');
  exec(`start ${outputPath}`);
} catch (e) {
  // 忽略错误
}

console.log('\n🎉 完整演示生成完成！\n');
