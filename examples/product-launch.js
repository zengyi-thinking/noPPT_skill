/**
 * 产品发布会演示 - 对标 Word-Cursor-CG.html 效果
 */

import { generateHTML } from '../lib/generator.js';
import { SceneTypes } from '../lib/scenes.js';
import fs from 'fs';
import path from 'path';

const config = {
  title: 'AI-NATIVE 编辑器',
  output: 'product-launch.html',
  scenes: [
    // 场景 1: 震撼开场
    {
      type: SceneTypes.OPENING,
      title: 'CURSOR',
      subtitle: 'AI-NATIVE EDITOR',
      duration: 6,
      tags: ['AI-NATIVE', 'INTELLIGENT', 'NEXT-GEN'],
      bottomTags: ['LAUNCH', '2024']
    },
    // 场景 2: 痛点分析
    {
      type: SceneTypes.PROBLEM,
      title: '传统方式的痛点',
      subtitle: '效率低下 · 体验分散',
      duration: 9,
      stats: [
        { from: 0, to: 10, suffix: '+', label: '工具切换次数' },
        { from: 0, to: 60, suffix: '%', label: '时间浪费' },
        { from: 0, to: 5, suffix: '', label: '混乱窗口' }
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
      duration: 14,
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
    // 场景 4: 数据证明
    {
      type: SceneTypes.DATA,
      title: '效率提升数据',
      subtitle: '真实用户反馈',
      duration: 12,
      stats: [
        { from: 0, to: 3, suffix: 'x', label: '写作效率提升', colorStyle: 'color:#4f8eff' },
        { from: 0, to: 85, suffix: '%', label: '时间节省', colorStyle: 'color:#22c55e' },
        { from: 0, to: 98, suffix: '%', label: '用户满意度', colorStyle: 'color:#a855f7' },
        { from: 0, to: 50000, suffix: '+', label: '活跃用户', colorStyle: 'color:#ff6b4a' }
      ]
    },
    // 场景 5: CTA 结尾
    {
      type: SceneTypes.FINALE,
      title: '开启 AI 写作新时代',
      subtitle: '加入 50,000+ 创作者',
      cta: '访问 cursor.so →',
      duration: 16,
      tags: ['免费试用', '立即开始', '改变未来']
    }
  ]
};

console.log('\\n🎬 生成产品发布会演示...\\n');

const html = generateHTML(config);

const outputPath = path.resolve(process.cwd(), 'examples', config.output);
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, html, 'utf-8');

const stats = {
  size: (html.length / 1024).toFixed(1) + ' KB',
  lines: html.split('\\n').length,
  scenes: config.scenes.length,
  duration: config.scenes.reduce((s, x) => s + x.duration, 0)
};

console.log('📊 生成统计:');
console.log(`   文件大小: ${stats.size}`);
console.log(`   代码行数: ${stats.lines}`);
console.log(`   场景数量: ${stats.scenes}`);
console.log(`   总时长: ${stats.duration}秒`);
console.log(`\\n💾 已保存到: ${outputPath}\\n`);

// 打开浏览器
try {
  const { exec } = require('child_process');
  exec(`start ${outputPath}`);
} catch (e) {}

console.log('✅ 演示生成完成！\\n');
