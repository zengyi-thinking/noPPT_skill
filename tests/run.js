/**
 * noPPT - 快速测试脚本
 * 生成演示并显示结果
 */

import { generateHTML } from '../lib/generator.js';
import { SceneTypes } from '../lib/scenes.js';
import fs from 'fs';
import path from 'path';

console.log('\n🎬 noPPT 演示生成器测试\n'.repeat(20));

// 测试配置
const config = {
  title: 'noPPT - HTML 电影级演示',
  output: 'demo.html',
  scenes: [
    {
      type: SceneTypes.OPENING,
      title: 'noPPT',
      subtitle: 'HTML 电影级演示文稿生成器',
      duration: 5,
      tags: ['简单', '强大', '免费'],
      bottomTags: ['HTML', 'CSS', 'GSAP']
    },
    {
      type: SceneTypes.PROBLEM,
      title: '为什么选择 noPPT？',
      subtitle: '告别传统 PPT 的烦恼',
      duration: 7,
      stats: [
        { from: 0, to: 10, suffix: '+', label: '小时节省' },
        { from: 0, to: 100, suffix: '%', label: '专业度' }
      ],
      painPoints: [
        { icon: '⚠️', text: '模板难看\\n需要设计', type: 'error' },
        { icon: '🔄', text: '格式混乱\\n版本冲突', type: 'warn' }
      ]
    },
    {
      type: SceneTypes.SOLUTION,
      title: '简单配置，专业效果',
      subtitle: '一个 JSON 文件 = 完整演示',
      duration: 10,
      files: [
        { name: '📄 config.json', active: true },
        { name: '🎬 presentation.html' }
      ],
      chatMessages: [
        { type: 'user', text: '创建产品发布会' },
        { type: 'ai', text: '正在生成演示...' },
        { type: 'ai', text: '✓ 生成完成！包含 4 个场景' }
      ],
      tags: ['快速', '专业', '可定制']
    },
    {
      type: SceneTypes.FINALE,
      title: '开始使用 noPPT',
      subtitle: '让演示创作更简单',
      cta: '访问 github.com →',
      duration: 10
    }
  ]
};

// 生成 HTML
console.log('📝 生成演示文稿...');
const html = generateHTML(config);

// 验证
const checks = [
  { name: 'DOCTYPE 声明', test: () => html.includes('<!DOCTYPE html>') },
  { name: 'GSAP 库', test: () => html.includes('gsap.min.js') },
  { name: 'Canvas 粒子系统', test: () => html.includes('class Particle') },
  { name: '场景容器', test: () => html.includes('class="scene"') },
  { name: '特效函数', test: () => html.includes('function shockwave') },
  { name: '标题', test: () => html.includes(config.title) },
  { name: '场景数量', test: () => (html.match(/class="scene"/g) || []).length === config.scenes.length }
];

console.log('🔍 验证输出:');
let passed = 0;
checks.forEach(check => {
  const result = check.test();
  const icon = result ? '✅' : '❌';
  console.log(`   ${icon} ${check.name}`);
  if (result) passed++;
});

// 保存文件
const outputPath = path.resolve(process.cwd(), 'demo.html');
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
console.log('\n📖 在浏览器中打开查看效果\n');

// 在 Windows 上自动打开
try {
  const { exec } = require('child_process');
  exec(`start ${outputPath}`);
} catch (e) {
  // 忽略错误
}

console.log('✅ 测试完成！\n');
