/**
 * noPPT - 演示文稿生成器
 * 根据配置生成完整的 HTML 演示文稿
 */

import fs from 'fs';
import path from 'path';
import { Effects, Colors, Presets, SceneTemplates } from './effects.js';

export class PresentationGenerator {
  constructor(config) {
    this.config = {
      title: config.title || '我的演示',
      subtitle: config.subtitle || '',
      duration: config.duration || 60,
      scenes: config.scenes || [],
      theme: config.theme || 'dark',
      ...config
    };
    this.scenes = [];
    this.currentTime = 0;
  }

  // 生成完整 HTML
  generate() {
    const template = this.loadTemplate();
    const scenesHTML = this.generateScenes();
    const timelineJS = this.generateTimeline();

    return template
      .replace('{{TITLE}}', this.config.title)
      .replace('{{DURATION}}', this.config.duration)
      .replace('{{TOTAL_TIME}}', this.formatTime(this.config.duration))
      .replace('{{SCENES_CONFIG}}', JSON.stringify(this.config.scenes, null, 2))
      .replace('<!-- Scenes will be injected here -->', scenesHTML)
      .replace('// This function will be replaced with actual scene animations', timelineJS);
  }

  // 加载基础模板
  loadTemplate() {
    const templatePath = path.join(process.cwd(), 'src/templates/base.html');
    if (fs.existsSync(templatePath)) {
      return fs.readFileSync(templatePath, 'utf-8');
    }
    return this.getDefaultTemplate();
  }

  // 生成所有场景 HTML
  generateScenes() {
    return this.config.scenes.map((scene, index) => {
      return this.generateScene(scene, index);
    }).join('\n');
  }

  // 生成单个场景
  generateScene(scene, index) {
    const template = SceneTemplates[scene.type] || SceneTemplates.opening;
    let html = template.html;

    // 替换占位符
    html = html.replace(/\{\{NUM\}\}/g, index);
    html = html.replace(/\{\{TITLE\}\}/g, scene.title || '');
    html = html.replace(/\{\{SUBTITLE\}\}/g, scene.subtitle || '');
    html = html.replace(/\{\{CTA\}\}/g, scene.cta || '');

    // 生成标签
    if (scene.tags) {
      const tags = scene.tags.map(tag =>
        `<div class="tag">${tag}</div>`
      ).join('');
      html = html.replace('{{TAGS}}', tags);
    }

    // 生成统计数据
    if (scene.stats) {
      const stats = scene.stats.map(stat => `
        <div class="counter-box" id="s${index}c${stat.id}">
          <div class="stat-num" id="s${index}n${stat.id}">${stat.from}</div>
          <div class="stat-label">${stat.label}</div>
        </div>
      `).join('');
      html = html.replace('{{STATS}}', stats);
    }

    // 生成痛点卡片
    if (scene.painPoints) {
      const cards = scene.painPoints.map((point, i) => `
        <div class="pain-card ${point.type || ''}" id="s${index}p${i}" style="${point.style || ''}">
          <div class="icon">${point.icon}</div>
          <div class="label">${point.text}</div>
        </div>
      `).join('');
      html = html.replace('{{PAIN_CARDS}}', cards);
    }

    // 生成文件列表
    if (scene.files) {
      const files = scene.files.map(file =>
        `<div class="file ${file.active ? 'active' : ''}">${file.name}</div>`
      ).join('');
      html = html.replace('{{FILES}}', files);
    }

    // 生成编辑器内容
    if (scene.editorContent) {
      const content = scene.editorContent.map(line =>
        `<div class="line ${line.type}">${line.text || ''}</div>`
      ).join('');
      html = html.replace('{{EDITOR_CONTENT}}', content);
    }

    // 生成聊天消息
    if (scene.chatMessages) {
      const messages = scene.chatMessages.map(msg =>
        `<div class="msg ${msg.type}">${msg.text}</div>`
      ).join('');
      html = html.replace('{{CHAT_MESSAGES}}', messages);
    }

    return html;
  }

  // 生成时间线动画代码
  generateTimeline() {
    let code = 'let startTime = 0;\n\n';
    let currentTime = 0;

    this.config.scenes.forEach((scene, index) => {
      const sceneDuration = scene.duration || 5;
      const sceneId = `s${index}`;

      code += `// ========== Scene ${index}: ${scene.title} (${this.formatTime(currentTime)}-${this.formatTime(currentTime + sceneDuration)}) ==========\n`;

      // 场景进入
      code += `tl.add(showScene('#${sceneId}', 0.4), ${currentTime});\n`;

      // 标题动画
      if (scene.title) {
        code += `tl.add(lineReveal('#${sceneId}h1', 0.4, 0), ${currentTime});\n`;
      }
      if (scene.subtitle) {
        code += `tl.add(lineReveal('#${sceneId}sub', 0.35, 0.2), ${currentTime});\n`;
      }

      // 统计数字动画
      if (scene.stats) {
        scene.stats.forEach((stat, i) => {
          code += `tl.add(scaleIn('#${sceneId}c${i}', 0.35, ${i * 0.12}), ${currentTime + 0.5});\n`;
          code += `tl.call(() => countUp(document.querySelector('#${sceneId}n${i}'), ${stat.from}, ${stat.to}, 0.8, '${stat.suffix || ''}'), null, ${currentTime + 0.5 + i * 0.12});\n`;
        });
      }

      // 痛点卡片动画
      if (scene.painPoints) {
        scene.painPoints.forEach((point, i) => {
          code += `tl.add(fadeUp('#${sceneId}p${i}', 0.35, ${i * 0.2}), ${currentTime + 1});\n`;
        });
      }

      // 特效调用
      if (scene.effects) {
        scene.effects.forEach(effect => {
          code += `tl.call(() => ${effect.code}, null, ${currentTime + (effect.delay || 0)});\n`;
        });
      }

      // 场景退出
      code += `tl.add(hideScene('#${sceneId}', 0.3), ${currentTime + sceneDuration - 0.4});\n`;
      code += `tl.call(() => flashStreak(), null, ${currentTime + sceneDuration - 0.4});\n\n`;

      currentTime += sceneDuration;
    });

    // 结束
    code += `// Show replay overlay\ntl.call(() => {\n`;
    code += `  document.getElementById('replayOverlay').style.display = 'flex';\n`;
    code += `}, null, ${currentTime});\n`;

    return code;
  }

  // 格式化时间
  formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  // 获取默认模板
  getDefaultTemplate() {
    return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{{TITLE}}</title>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{background:#050508;color:#fff;font-family:-apple-system,'PingFang SC',sans-serif;overflow:hidden;width:100vw;height:100vh}
.scene{position:fixed;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;z-index:10;opacity:0;pointer-events:none}
.hero-line{overflow:hidden;display:block}
.hero-line span{display:inline-block;font-size:clamp(36px,5vw,64px);font-weight:700;letter-spacing:-.02em;line-height:1.15}
.sub-line{overflow:hidden;display:block}
.sub-line span{display:inline-block;font-size:clamp(14px,1.8vw,20px);color:rgba(255,255,255,.45);letter-spacing:.08em;line-height:1.6}
.tag{display:inline-block;padding:3px 14px;border:1px solid rgba(79,142,255,.2);border-radius:20px;font-size:11px;color:rgba(79,142,255,.7);margin:4px}
.stat-num{font-size:clamp(32px,4vw,56px);font-weight:700;background:linear-gradient(135deg,#4f8eff,#a855f7);-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-variant-numeric:tabular-nums}
.stat-label{font-size:12px;color:rgba(255,255,255,.3);letter-spacing:.15em;margin-top:4px}
.counter-box{display:inline-flex;flex-direction:column;align-items:center;gap:4px;opacity:0}
.pain-card{position:absolute;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);border-radius:10px;padding:16px 20px;backdrop-filter:blur(8px);opacity:0}
.pain-card.error{border-color:rgba(255,80,80,.15);background:rgba(255,50,50,.04)}
.grid-overlay{position:absolute;inset:0;opacity:.03;background-image:linear-gradient(rgba(79,142,255,.3) 1px,transparent 1px),linear-gradient(90deg,rgba(79,142,255,.3) 1px,transparent 1px);background-size:60px 60px;pointer-events:none}
#progressWrap{position:fixed;bottom:0;left:0;width:100%;height:2px;background:rgba(255,255,255,0.04);z-index:90}
#progressBar{height:100%;width:0;background:linear-gradient(90deg,#4f8eff,#a855f7,#ff6b4a)}
#timeCode{position:fixed;bottom:10px;right:20px;font-size:11px;color:#2a2a2a;z-index:90;font-variant-numeric:tabular-nums}
#controls{position:fixed;bottom:8px;left:20px;z-index:90;display:flex;gap:10px}
#controls button{background:rgba(255,255,255,.04);border:1px solid #222;color:#555;padding:3px 12px;border-radius:5px;cursor:pointer;font-size:11px}
#loader{position:fixed;inset:0;z-index:999;background:#050508;display:flex;flex-direction:column;justify-content:center;align-items:center}
#loader .ring{width:36px;height:36px;border:2px solid rgba(79,142,255,.12);border-top-color:#4f8eff;border-radius:50%;animation:spin 0.8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
#replayOverlay{position:fixed;inset:0;z-index:100;background:rgba(5,5,8,.92);display:none;flex-direction:column;justify-content:center;align-items:center;gap:20px}
#replayOverlay button{background:rgba(79,142,255,.1);border:1px solid rgba(79,142,255,.3);color:#4f8eff;padding:10px 32px;border-radius:8px;cursor:pointer}
</style>
</head>
<body>
<div id="loader"><div class="ring"></div></div>
<div id="progressWrap"><div id="progressBar"></div></div>
<div id="timeCode">00:00 / {{TOTAL_TIME}}</div>
<div id="controls">
  <button id="playBtn">播放</button>
  <button id="pauseBtn">暂停</button>
  <button id="restartBtn">重播</button>
</div>
<div id="replayOverlay">
  <div class="hero-line"><span>演示结束</span></div>
  <button id="replayBtn">再次观看</button>
</div>
<!-- Scenes will be injected here -->
<script>
const W = window.innerWidth, H = window.innerHeight;
const DURATION = {{DURATION}};
let tl = gsap.timeline({ paused: true });

// Scene helpers
function showScene(id, dur) { return gsap.to(id, { opacity: 1, duration: dur, ease: 'power2.out' }); }
function hideScene(id, dur) { return gsap.to(id, { opacity: 0, duration: dur, ease: 'power2.in' }); }
function lineReveal(el, dur, delay) { return gsap.fromTo(el, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: dur, delay, ease: 'expo.out' }); }
function fadeUp(el, dur, delay, y = 20) { return gsap.fromTo(el, { y, opacity: 0 }, { y: 0, opacity: 1, duration: dur, delay, ease: 'expo.out' }); }
function scaleIn(el, dur, delay) { return gsap.fromTo(el, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: dur, delay, ease: 'back.out(1.4)' }); }
function countUp(el, from, to, duration, suffix = '') {
  gsap.to({ val: from }, { val: to, duration, ease: 'power2.out', onUpdate: function() {
    el.textContent = Math.round(this.targets()[0].val) + suffix;
  }});
}
function flashStreak() { /* placeholder */ }

// Progress bar
tl.to('#progressBar', { width: '100%', duration: DURATION, ease: 'none' }, 0);

// Time code
const timeCodeEl = document.getElementById('timeCode');
gsap.ticker.add(() => {
  const t = tl.time(), m = Math.floor(t/60), s = Math.floor(t%60);
  const tm = Math.floor(DURATION/60), ts = Math.floor(DURATION%60);
  timeCodeEl.textContent = \`\${String(m).padStart(2,'0')}:\${String(s).padStart(2,'0')} / \${String(tm).padStart(2,'0')}:\${String(ts).padStart(2,'0')}\`;
});

// Controls
document.getElementById('playBtn').onclick = () => tl.play();
document.getElementById('pauseBtn').onclick = () => tl.pause();
document.getElementById('restartBtn').onclick = () => { tl.restart(); document.getElementById('replayOverlay').style.display = 'none'; };
document.getElementById('replayBtn').onclick = () => { tl.restart(); document.getElementById('replayOverlay').style.display = 'none'; };

// Timeline
{{SCENES_CONFIG}}

// Hide loader and start
setTimeout(() => {
  document.getElementById('loader').style.opacity = '0';
  setTimeout(() => { document.getElementById('loader').style.display = 'none'; tl.play(); }, 600);
}, 500);
</script>
</body>
</html>`;
  }
}

// 便捷函数：快速创建演示文稿
export function createPresentation(config) {
  const generator = new PresentationGenerator(config);
  return generator.generate();
}

// 便捷函数：从 JSON 配置文件创建
export function createFromJSON(jsonPath) {
  const config = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
  return createPresentation(config);
}
