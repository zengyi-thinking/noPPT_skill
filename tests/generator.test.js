/**
 * noPPT - 测试用例
 * 验证生成器功能
 */

import { generateHTML, savePresentation } from '../lib/generator.js';
import { SceneBuilder, SceneTypes } from '../lib/scenes.js';
import { Colors } from '../lib/effects.js';
import fs from 'fs';
import path from 'path';

// ===== 测试配置 =====
const TEST_CONFIG = {
  title: 'noPPT 测试演示',
  output: 'test-output.html',
  scenes: [
    // Opening 场景
    {
      type: SceneTypes.OPENING,
      title: 'noPPT',
      subtitle: 'HTML 电影级演示文稿生成器',
      duration: 5,
      tags: ['HTML', 'GSAP', '动画'],
      bottomTags: ['简单', '强大', '免费']
    },
    // Problem 场景
    {
      type: SceneTypes.PROBLEM,
      title: '为什么需要 noPPT？',
      subtitle: '传统 PPT 的问题',
      duration: 7,
      stats: [
        { from: 0, to: 10, suffix: '+', label: '小时浪费' },
        { from: 0, to: 80, suffix: '%', label: '不满意' }
      ],
      painPoints: [
        { icon: '⚠️', text: '排版费时\\n模板难看', type: 'error' },
        { icon: '🔄', text: '版本混乱\\n协作困难', type: 'warn' }
      ]
    },
    // Solution 场景
    {
      type: SceneTypes.SOLUTION,
      title: 'noPPT 解决方案',
      subtitle: '一个配置文件 → 完整演示',
      duration: 11,
      files: [
        { name: '📄 config.json', active: true },
        { name: '📊 template.html' },
        { name: '🎬 output.html' }
      ],
      chatMessages: [
        { type: 'user', text: '帮我创建演示' },
        { type: 'ai', text: '正在生成...' },
        { type: 'ai', text: '✓ 生成完成！' }
      ],
      tags: ['快速', '专业', '可定制']
    },
    // Data 场景
    {
      type: SceneTypes.DATA,
      title: '数据说话',
      subtitle: '比传统方式更高效',
      duration: 8,
      stats: [
        { from: 0, to: 10, suffix: 'x', label: '速度提升', colorStyle: 'color:#4f8eff' },
        { from: 0, to: 100, suffix: '%', label: '满意度', colorStyle: 'color:#22c55e' },
        { from: 5, to: 1, suffix: '', label: '文件数量', colorStyle: 'color:#f59e0b' }
      ]
    },
    // Finale 场景
    {
      type: SceneTypes.FINALE,
      title: '开始使用 noPPT',
      subtitle: '让演示创作更简单',
      cta: '访问: github.com/yourusername/noppt',
      duration: 12,
      tags: ['开源', '免费', '强大']
    }
  ]
};

// ===== 运行测试 =====
function runTest() {
  console.log('🧪 开始测试 noPPT 生成器...\n');

  // 生成 HTML
  console.log('📝 生成演示文稿...');
  const html = generateHTML(TEST_CONFIG);

  // 验证输出
  const checks = [
    { name: '包含 DOCTYPE', test: () => html.includes('<!DOCTYPE html>') },
    { name: '包含 GSAP', test: () => html.includes('gsap.min.js') },
    { name: '包含场景', test: () => html.includes('class="scene"') },
    { name: '包含时间线', test: () => html.includes('tl = gsap.timeline') },
    { name: '包含特效函数', test: () => html.includes('function shockwave') },
    { name: '包含粒子系统', test: () => html.includes('class Particle') },
    { name: '包含标题', test: () => html.includes(TEST_CONFIG.title) },
    { name: '场景数量正确', test: () => (html.match(/class="scene"/g) || []).length === TEST_CONFIG.scenes.length }
  ];

  console.log('🔍 验证输出:');
  let passed = 0;
  checks.forEach(check => {
    const result = check.test();
    if (result) {
      console.log(`  ✅ ${check.name}`);
      passed++;
    } else {
      console.log(`  ❌ ${check.name}`);
    }
  });

  console.log(`\n📊 测试结果: ${passed}/${checks.length} 通过\n`);

  // 保存文件
  const outputPath = path.resolve(process.cwd(), TEST_CONFIG.output);
  console.log(`💾 保存到: ${outputPath}`);
  fs.writeFileSync(outputPath, html, 'utf-8');

  // 统计信息
  const stats = {
    fileSize: (html.length / 1024).toFixed(2) + ' KB',
    lines: html.split('\n').length,
    scenes: TEST_CONFIG.scenes.length,
    duration: TEST_CONFIG.scenes.reduce((sum, s) => sum + s.duration, 0)
  };

  console.log('\n📈 生成统计:');
  console.log(`  文件大小: ${stats.fileSize}`);
  console.log(`  代码行数: ${stats.lines}`);
  console.log(`  场景数量: ${stats.scenes}`);
  console.log(`  总时长: ${stats.duration}秒`);

  console.log('\n✅ 测试完成！');
  console.log(`\n📖 在浏览器中打开 ${outputPath} 查看效果\n`);

  return { html, stats, passed };
}

// 导出测试函数
export { runTest, TEST_CONFIG };

// 如果直接运行此文件
if (import.meta.url === `file://${process.argv[1]}`) {
  runTest();
}
