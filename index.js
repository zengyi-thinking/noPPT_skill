#!/usr/bin/env node

/**
 * noPPT - 用 HTML 创造电影级演示文稿
 * Claude Code Skill
 */

import { PresentationGenerator, createPresentation, createFromJSON } from './src/generator.js';
import { Effects, Colors, Presets, SceneTemplates } from './src/effects.js';
import fs from 'fs';
import path from 'path';

// ===== CLI 接口 =====
class NoPPTCLI {
  constructor() {
    this.commands = {
      'create': this.createCommand.bind(this),
      'template': this.templateCommand.bind(this),
      'preview': this.previewCommand.bind(this),
      'export': this.exportCommand.bind(this),
      'help': this.helpCommand.bind(this)
    };
  }

  // 主运行函数
  async run(args) {
    const [command, ...params] = args;

    if (!command || command === 'help') {
      return this.help();
    }

    const handler = this.commands[command];
    if (handler) {
      return await handler(params);
    } else {
      console.error(`未知命令: ${command}`);
      return this.help();
    }
  }

  // 创建演示文稿
  async createCommand(params) {
    const configPath = params[0];

    if (!configPath) {
      console.error('用法: noppt create <config.json>');
      console.error('   或: noppt create --interactive');
      return;
    }

    try {
      let config;

      if (configPath === '--interactive') {
        config = await this.interactiveConfig();
      } else {
        config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
      }

      const generator = new PresentationGenerator(config);
      const html = generator.generate();

      const outputPath = config.output || 'presentation.html';
      fs.writeFileSync(outputPath, html, 'utf-8');

      console.log(`✅ 演示文稿已生成: ${outputPath}`);
      console.log(`   标题: ${config.title}`);
      console.log(`   时长: ${config.duration}秒`);
      console.log(`   场景: ${config.scenes.length}个`);

      return outputPath;
    } catch (error) {
      console.error('❌ 生成失败:', error.message);
      throw error;
    }
  }

  // 交互式配置
  async interactiveConfig() {
    const readline = require('readline');
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    const question = (prompt) => new Promise(resolve => rl.question(prompt, resolve));

    console.log('\n🎬 noPPT 交互式配置\n');

    const title = await question('演示标题: ');
    const subtitle = await question('副标题 (可选): ');
    const duration = parseInt(await question('总时长(秒): ')) || 60;

    const scenes = [];
    let addScene = true;

    while (addScene) {
      console.log(`\n--- 场景 ${scenes.length + 1} ---`);
      const sceneType = await question('类型 (opening/problem/solution/data/finale): ');
      const sceneTitle = await question('标题: ');
      const sceneSubtitle = await question('副标题 (可选): ');
      const sceneDuration = parseInt(await question('时长(秒): ')) || 5;

      const scene = {
        type: sceneType || 'opening',
        title: sceneTitle,
        subtitle: sceneSubtitle,
        duration: sceneDuration
      };

      // 添加统计数据
      const addStats = await question('添加统计? (y/n): ');
      if (addStats.toLowerCase() === 'y') {
        scene.stats = [];
        let addStat = true;
        while (addStat) {
          const from = await question('  起始值: ');
          const to = await question('  结束值: ');
          const suffix = await question('  后缀 (如 %): ');
          const label = await question('  标签: ');
          scene.stats.push({ from: parseFloat(from), to: parseFloat(to), suffix, label, id: scene.stats.length });
          addStat = (await question('  再添加一个? (y/n): ')).toLowerCase() === 'y';
        }
      }

      scenes.push(scene);
      addScene = (await question('\n再添加场景? (y/n): ')).toLowerCase() === 'y';
    }

    rl.close();

    return {
      title,
      subtitle,
      duration,
      scenes
    };
  }

  // 生成模板
  async templateCommand(params) {
    const type = params[0] || 'basic';
    const outputPath = params[1] || `template-${type}.json`;

    let template;

    switch (type) {
      case 'product':
        template = this.getProductTemplate();
        break;
      case 'data':
        template = this.getDataTemplate();
        break;
      case 'story':
        template = this.getStoryTemplate();
        break;
      default:
        template = this.getBasicTemplate();
    }

    fs.writeFileSync(outputPath, JSON.stringify(template, null, 2), 'utf-8');
    console.log(`✅ 模板已生成: ${outputPath}`);
    console.log('   编辑此文件后运行: noppt create ' + outputPath);
  }

  // 预览演示
  async previewCommand(params) {
    const htmlPath = params[0] || 'presentation.html';

    if (!fs.existsSync(htmlPath)) {
      console.error('❌ 文件不存在:', htmlPath);
      return;
    }

    console.log('📂 在浏览器中打开:', htmlPath);
    const { exec } = require('child_process');
    const fullPath = path.resolve(htmlPath);

    switch (process.platform) {
      case 'darwin':
        exec(`open ${fullPath}`);
        break;
      case 'win32':
        exec(`start ${fullPath}`);
        break;
      default:
        exec(`xdg-open ${fullPath}`);
    }
  }

  // 导出为视频 (需要额外配置)
  async exportCommand(params) {
    console.log('🎬 视频导出功能需要安装 Puppeteer 和 FFmpeg');
    console.log('   请参考文档进行配置');
  }

  // 帮助信息
  helpCommand() {
    console.log(`
╔═══════════════════════════════════════════════════════════════╗
║                    🎬 noPPT - HTML 演示文稿生成器               ║
╠═══════════════════════════════════════════════════════════════╣
║  创建电影级的 HTML 演示，替代传统 PPT                          ║
║  支持丰富动画、粒子系统、时间线控制                            ║
╠═══════════════════════════════════════════════════════════════╣
║  命令:                                                        ║
║    noppt create <config.json>     从配置文件生成演示            ║
║    noppt create --interactive    交互式创建                    ║
║    noppt template [type]         生成配置模板                  ║
║                                   (basic/product/data/story)   ║
║    noppt preview <file.html>     在浏览器中预览                ║
║    noppt help                    显示帮助                      ║
╠═══════════════════════════════════════════════════════════════╣
║  示例:                                                        ║
║    noppt template product > my-presentation.json              ║
║    # 编辑 my-presentation.json                                ║
║    noppt create my-presentation.json                          ║
║    noppt preview presentation.html                            ║
╚═══════════════════════════════════════════════════════════════╝
    `);
  }

  // ===== 模板定义 =====
  getBasicTemplate() {
    return {
      title: '我的演示',
      subtitle: '副标题',
      duration: 30,
      output: 'presentation.html',
      scenes: [
        {
          type: 'opening',
          title: '欢迎',
          subtitle: '开始今天的分享',
          duration: 5,
          tags: ['HTML', 'CSS', 'JavaScript']
        },
        {
          type: 'problem',
          title: '问题陈述',
          subtitle: '我们面临的挑战',
          duration: 8,
          stats: [
            { from: 0, to: 100, suffix: '%', label: '问题严重性', id: 0 }
          ],
          painPoints: [
            { icon: '⚠️', text: '痛点描述一', type: 'error' },
            { icon: '🔄', text: '痛点描述二', type: 'warn' }
          ]
        },
        {
          type: 'solution',
          title: '解决方案',
          subtitle: '我们的应对之道',
          duration: 10,
          tags: ['创新', '高效', '智能'],
          files: [
            { name: '📄 方案.docx', active: true },
            { name: '📊 数据.xlsx' }
          ]
        },
        {
          type: 'finale',
          title: '谢谢观看',
          subtitle: '期待与您合作',
          cta: '联系我们: example@email.com',
          duration: 7,
          tags: ['联系方式', '官网']
        }
      ]
    };
  }

  getProductTemplate() {
    return {
      title: '产品发布演示',
      subtitle: '重新定义工作方式',
      duration: 90,
      output: 'product-launch.html',
      scenes: [
        {
          type: 'opening',
          title: 'Product Name',
          subtitle: 'AI-NATIVE DOCUMENT EDITOR',
          duration: 8,
          tags: ['AI-POWERED', 'ALL-IN-ONE', 'NEXT-GEN']
        },
        {
          type: 'problem',
          title: '传统工作的痛点',
          subtitle: '效率低下 · 重复劳动 · 工具分散',
          duration: 15,
          stats: [
            { from: 0, to: 5, suffix: '+', label: '应用切换', id: 0 },
            { from: 0, to: 30, suffix: '%', label: '时间浪费', id: 1 },
            { from: 0, to: 100, suffix: '', label: '重复操作', id: 2 }
          ],
          painPoints: [
            { icon: '⚠️', text: '格式错乱 · 版本混乱', type: 'error' },
            { icon: '💥', text: '公式错误 · 数据丢失', type: 'error' },
            { icon: '🎨', text: '模板老旧 · 审美灾难', type: 'warn' }
          ]
        },
        {
          type: 'solution',
          title: '一体化解决方案',
          subtitle: '一个窗口 · 一个 AI · 无限可能',
          duration: 20,
          tags: ['实时协作', 'AI 辅助', '云端同步'],
          files: [
            { name: '📁 工作区', active: false },
            { name: '📄 年度报告.docx', active: true },
            { name: '📊 Q4数据.xlsx' },
            { name: '📄 产品介绍.pptx' }
          ],
          editorContent: [
            { type: 'heading', text: '' },
            { type: 'text', text: '' },
            { type: 'text', text: '' }
          ],
          chatMessages: [
            { type: 'user', text: '帮我润色这段报告' },
            { type: 'ai', text: '好的，我来为您优化...' }
          ]
        },
        {
          type: 'data',
          title: '数据说话',
          subtitle: '真实的效率提升',
          duration: 12,
          stats: [
            { from: 0, to: 3, suffix: 'x', label: '效率提升', id: 0 },
            { from: 0, to: 50, suffix: '%', label: '时间节省', id: 1 },
            { from: 0, to: 100, suffix: '%', label: '用户满意度', id: 2 }
          ]
        },
        {
          type: 'finale',
          title: '开启新篇章',
          subtitle: '从今天起，用更好的方式工作',
          cta: '立即试用 · 免费开始',
          duration: 15,
          tags: ['立即体验', '联系销售']
        }
      ]
    };
  }

  getDataTemplate() {
    return {
      title: '数据分析报告',
      subtitle: 'Q4 季度总结',
      duration: 60,
      output: 'data-report.html',
      scenes: [
        {
          type: 'opening',
          title: 'Q4 数据报告',
          subtitle: '2024年第四季度业务分析',
          duration: 6,
          tags: ['数据分析', '业务洞察']
        },
        {
          type: 'data',
          title: '核心指标',
          subtitle: '关键数据一览',
          duration: 10,
          stats: [
            { from: 0, to: 23.5, suffix: 'M', label: '总收入', id: 0 },
            { from: 0, to: 156, suffix: '%', label: '同比增长', id: 1 },
            { from: 0, to: 96.3, suffix: '%', label: '客户满意度', id: 2 }
          ]
        },
        {
          type: 'solution',
          title: '详细分析',
          subtitle: '各业务线表现',
          duration: 15,
          files: [
            { name: '📊 销售数据.xlsx', active: true },
            { name: '👥 用户分析.xlsx' },
            { name: '🌍 区域报告.xlsx' }
          ]
        },
        {
          type: 'finale',
          title: '总结与展望',
          subtitle: '持续增长，再创佳绩',
          cta: '查看完整报告 →',
          duration: 8,
          tags: ['下载PDF', '分享']
        }
      ]
    };
  }

  getStoryTemplate() {
    return {
      title: '品牌故事',
      subtitle: '我们的历程',
      duration: 75,
      output: 'brand-story.html',
      scenes: [
        {
          type: 'opening',
          title: '品牌名称',
          subtitle: '始于初心，忠于品质',
          duration: 10,
          tags: ['品牌故事', '企业文化']
        },
        {
          type: 'problem',
          title: '初心',
          subtitle: '我们为什么开始',
          duration: 12,
          painPoints: [
            { icon: '💡', text: '发现市场的空白' },
            { icon: '❤️', text: '想要做出更好的产品' }
          ]
        },
        {
          type: 'solution',
          title: '历程',
          subtitle: '一路走来的里程碑',
          duration: 20,
          files: [
            { name: '📅 2020: 成立', active: true },
            { name: '📈 2022: 融资' },
            { name: '🏆 2024: 获奖' }
          ]
        },
        {
          type: 'data',
          title: '成就',
          subtitle: '用数字证明',
          duration: 10,
          stats: [
            { from: 0, to: 100, suffix: 'K+', label: '用户', id: 0 },
            { from: 0, to: 50, suffix: '+', label: '国家', id: 1 }
          ]
        },
        {
          type: 'finale',
          title: '未来可期',
          subtitle: '与您一起创造更多可能',
          cta: '加入我们',
          duration: 10,
          tags: ['招聘', '合作']
        }
      ]
    };
  }
}

// ===== CLI 入口 =====
if (import.meta.url === `file://${process.argv[1]}`) {
  const cli = new NoPPTCLI();
  cli.run(process.argv.slice(2));
}

export { NoPPTCLI, PresentationGenerator, Effects, Colors, Presets, SceneTemplates };
