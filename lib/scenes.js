/**
 * noPPT - 场景模板系统
 * 基于 Word-Cursor-CG.html 提取的完整场景模板
 */

import { Effects, Colors, EffectPresets } from './effects.js';

// ===== 场景类型定义 =====
export const SceneTypes = {
  OPENING: 'opening',      // 开场 Logo 揭示
  PROBLEM: 'problem',      // 问题痛点展示
  SOLUTION: 'solution',    // 解决方案演示
  DATA: 'data',           // 数据统计展示
  FINALE: 'finale'        // 结尾 CTA
};

// ===== 场景模板 =====
export const SceneTemplates = {
  // ===== Opening 场景 =====
  opening: {
    name: 'Logo Reveal / 开场',
    description: '震撼的 Logo 和标题揭示，配合粒子特效和震荡波',
    defaultDuration: 5,

    // HTML 模板
    html: (config) => `
<!-- S${config.index}: ${config.title} (${config.startTime}s-${config.endTime}s) -->
<div class="scene" id="s${config.index}">
  <!-- 背景装饰 -->
  <div class="grid-overlay"></div>
  <div class="float-dot" style="top:15%;left:12%"></div>
  <div class="float-dot" style="top:70%;right:15%"></div>
  <div class="float-ring" style="top:20%;right:20%"></div>
  <div class="float-ring" style="bottom:25%;left:18%"></div>
  <div class="float-cross" style="top:30%;left:25%"></div>
  <div class="float-cross" style="bottom:20%;right:22%"></div>
  <div class="float-line" style="top:40%;left:8%"></div>
  <div class="float-line" style="bottom:35%;right:10%"></div>

  <!-- 浮动标签 -->
  ${(config.tags || []).map((tag, i) => `
  <div class="tag" id="s${config.index}tag${i}" style="position:absolute;top:${22 + i * 3}%;left:${15 + (i % 2) * 5}%;opacity:0">${tag}</div>
  `).join('')}

  <!-- 主标题 -->
  <div class="hero-line"><span id="s${config.index}logo1">${config.title.split(' ')[0] || config.title}</span></div>
  <div class="hero-line"><span id="s${config.index}logo2" style="color:#4f8eff">${config.title.split(' ').slice(1).join(' ') || ''}</span></div>

  <!-- 副标题 -->
  <div class="sub-line" style="margin-top:16px"><span id="s${config.index}sub">${config.subtitle || ''}</span></div>

  <!-- 底部标签 -->
  <div style="display:flex;gap:12px;margin-top:20px">
    ${(config.bottomTags || config.tags || []).map((tag, i) => `<div class="tag" id="s${config.index}t${i}">${tag}</div>`).join('')}
  </div>
</div>
    `,

    // GSAP 时间线代码
    timeline: (config) => `
// ========== S${config.index}: ${config.title} (${config.startTime}s-${config.endTime}s) ==========
tl.call(() => {
  setGradient('rgba(${Colors.primary},.15)', '30% 50%');
  startAmbientFloat();
  glowOrbsOn();
  lightBeams(4, 1.2);
}, null, ${config.startTime});

// 场景进入 - 从模糊缩放到清晰
tl.add(showScene('#s${config.index}', 0.01), ${config.startTime});
tl.fromTo('#s${config.index}', {
  scale: 2.2,
  filter: 'blur(18px)'
}, {
  scale: 1,
  filter: 'blur(0px)',
  duration: 1.2,
  ease: 'expo.out'
}, ${config.startTime});

// 六边形网格闪烁
tl.call(() => hexFlash(0.4), null, ${config.startTime} + 0.1);

// 霓虹线扫过
tl.call(() => neonLineDraw('#neonLine1', 0.5), null, ${config.startTime} + 0.3);
tl.call(() => neonLineDraw('#neonLine2', 0.5), null, ${config.startTime} + 0.5);

// 装饰元素进入
tl.fromTo('#s${config.index} .float-dot', { scale: 0, opacity: 0 }, { scale: 1, opacity: 0.3, duration: 0.5, stagger: 0.08, ease: 'back.out(2)' }, ${config.startTime} + 0.3);
tl.fromTo('#s${config.index} .float-ring', { scale: 0, opacity: 0 }, { scale: 1, opacity: 0.08, duration: 0.6, stagger: 0.1, ease: 'expo.out' }, ${config.startTime} + 0.35);
tl.fromTo('#s${config.index} .float-cross', { rotation: 0, opacity: 0 }, { rotation: 90, opacity: 0.15, duration: 0.6, stagger: 0.1, ease: 'expo.out' }, ${config.startTime} + 0.4);

// Logo 字符分割揭示
tl.call(() => charSplitReveal('#s${config.index}logo1', 0.6, 0.04), null, ${config.startTime} + 0.5);
tl.call(() => charSplitReveal('#s${config.index}logo2', 0.6, 0.04), null, ${config.startTime} + 0.7);

// 冲击时刻：多重特效
tl.call(() => {
  multiShockwave(W/2, H/2, 4, 600, '${Colors.primary}');
  epicBurst(W/2, H/2, 60, '${Colors.primary}');
  drawZoomLines(0.5);
  energyRing(W/2, H/2, 400, '${Colors.primary}', 1);
}, null, ${config.startTime} + 1.0);

// 英雄光晕
tl.to('#heroGlow', { opacity: 0.7, scale: 1.2, duration: 0.8, ease: 'expo.out' }, ${config.startTime} + 0.8);

// 副标题揭示
tl.add(lineReveal('#s${config.index}sub', 0.4, 0.8), ${config.startTime});

// 底部标签擦除进入
${(config.bottomTags || config.tags || []).map((_, i) => `tl.call(() => wipeReveal(document.getElementById('s${config.index}t${i}'), ${i * 0.1}), null, ${config.startTime} + 1.2);`).join('\n')}

// 浮动标签进入
${(config.tags || []).map((_, i) => `tl.fromTo('#s${config.index}tag${i}', { x: -30, opacity: 0 }, { x: 0, opacity: 0.5, duration: 0.35 }, ${config.startTime} + 1.8 + i * 0.2);`).join('\n')}

// 粒子爆发
tl.call(() => particleBurst(W/2, H/2, 35, '${Colors.primary}'), null, ${config.startTime} + 0.8);

// 脉冲环
tl.to('#beatPulse', { opacity: 0.1, duration: 0.3 }, ${config.startTime} + 0.5);

// 聚光灯跟随
tl.call(() => moveSpotlight(W/2, H * 0.42, 0.5), null, ${config.startTime} + 0.6);
tl.call(() => hideSpotlight(), null, ${config.startTime} + 4.2);

// 光线扫过
tl.call(() => flashStreak(), null, ${config.startTime} + 4.6);

// 场景退出
tl.add(hideScene('#s${config.index}', 0.3), ${config.startTime} + 4.6);
tl.to('#heroGlow', { opacity: 0, scale: 0.4, duration: 0.4 }, ${config.startTime} + 4.6);
tl.call(() => particleBurst(W/2, H/2, 20, '${Colors.primary}'), null, ${config.startTime} + 4.8);
    `
  },

  // ===== Problem 场景 =====
  problem: {
    name: 'Problem Statement / 问题陈述',
    description: '展示痛点问题，配合故障效果和屏幕震动',
    defaultDuration: 7,

    html: (config) => `
<!-- S${config.index}: ${config.title} (${config.startTime}s-${config.endTime}s) -->
<div class="scene" id="s${config.index}">
  <div class="grid-overlay"></div>
  <div class="float-dot" style="top:12%;right:18%"></div>
  <div class="float-ring" style="bottom:18%;left:12%"></div>
  <div class="float-cross" style="top:25%;left:30%"></div>

  <!-- 标题（带故障效果） -->
  <div class="hero-line"><span id="s${config.index}h1" style="font-size:clamp(20px,3vw,36px)">${config.title}</span></div>
  <div class="sub-line" style="margin-top:8px"><span id="s${config.index}sub">${config.subtitle || ''}</span></div>

  <!-- 统计数据 -->
  ${(config.stats || []).map((stat, i) => `
  <div class="counter-box" id="s${config.index}c${i}" style="margin:${i === 0 ? '20px' : '0'} 8px 0 0">
    <div class="stat-num" id="s${config.index}n${i}" style="color:${stat.color || 'inherit'}">${stat.from}</div>
    <div class="stat-label">${stat.label}</div>
  </div>
  `).join('')}

  <!-- 痛点卡片 -->
  ${(config.painPoints || []).map((point, i) => `
  <div class="pain-card ${point.type || ''}" id="s${config.index}p${i}" style="${point.style || 'bottom:15%;left:10%;width:200px'}">
    <div class="icon">${point.icon || '⚠️'}</div>
    <div class="label">${point.text.replace('\\n', '<br>')}</div>
  </div>
  `).join('')}
</div>
    `,

    timeline: (config) => `
// ========== S${config.index}: ${config.title} (${config.startTime}s-${config.endTime}s) ==========
tl.call(() => {
  setGradient('rgba(${Colors.red},.1)', '40% 50%');
  vignetteIntense(true);
}, null, ${config.startTime});

// 场景滑入
tl.add(slideInScene('#s${config.index}', 'left', 0.5), ${config.startTime});

// 装饰元素
tl.fromTo('#s${config.index} .float-dot', { scale: 0 }, { scale: 1, opacity: 0.3, duration: 0.4 }, ${config.startTime} + 0.1);
tl.fromTo('#s${config.index} .float-ring', { scale: 0 }, { scale: 1, opacity: 0.08, duration: 0.5 }, ${config.startTime} + 0.15);
tl.fromTo('#s${config.index} .float-cross', { rotation: 0, opacity: 0 }, { rotation: 90, opacity: 0.15, duration: 0.5 }, ${config.startTime} + 0.2);

// 标题进入 + 故障效果
tl.add(lineReveal('#s${config.index}h1', 0.4, 0), ${config.startTime} + 0.1);
tl.call(() => glitchOn('#s${config.index}h1 span'), null, ${config.startTime} + 0.5);
tl.call(() => glitchOff('#s${config.index}h1 span'), null, ${config.startTime} + 1.5);
tl.add(lineReveal('#s${config.index}sub', 0.35, 0.2), ${config.startTime} + 0.1);

// 统计数字动画
${(config.stats || []).map((stat, i) => `
tl.add(scaleIn('#s${config.index}c${i}', 0.35, ${i * 0.12}), ${config.startTime} + 0.5);
tl.call(() => countUp(document.querySelector('#s${config.index}n${i}'), ${stat.from}, ${stat.to}, 0.8, '${stat.suffix || ''}'), null, ${config.startTime} + 0.5 + i * 0.12);
tl.call(() => statBreathe('#s${config.index}n${i}'), null, ${config.startTime} + 1.5 + i * 0.12);
`).join('')}

// 痛点卡片进入
${(config.painPoints || []).map((_, i) => `tl.add(fadeUp('#s${config.index}p${i}', 0.35, ${i * 0.2}), ${config.startTime} + 1);`).join('\n')}

// 屏幕震动 + 错误闪烁
tl.call(() => {
  screenShake(0.4);
  tl.to('#errorFlash', { opacity: 1, duration: 0.08, yoyo: true, repeat: 3 }, ${config.startTime} + 0.3);
  shockwave(W/2, H/2, 300, '${Colors.red}', 0.6);
}, null, ${config.startTime} + 2);

// 场景退出
tl.call(() => flashStreak(), null, ${config.startTime} + 6.6);
tl.add(hideScene('#s${config.index}', 0.3), ${config.startTime} + 6.6);
tl.call(() => screenShake(0.15), null, ${config.startTime} + 6.8);
    `
  },

  // ===== Solution 场景 =====
  solution: {
    name: 'Solution Showcase / 解决方案',
    description: '展示产品/解决方案，配合发光边框和流畅动画',
    defaultDuration: 11,

    html: (config) => `
<!-- S${config.index}: ${config.title} (${config.startTime}s-${config.endTime}s) -->
<div class="scene" id="s${config.index}">
  <div class="grid-overlay"></div>
  <div class="float-dot" style="top:10%;left:15%"></div>
  <div class="float-dot" style="top:60%;right:12%"></div>
  <div class="float-ring" style="top:15%;right:25%"></div>

  <!-- 标题 -->
  <div class="hero-line"><span id="s${config.index}h1" style="font-size:clamp(18px,2.5vw,28px)">${config.title}</span></div>
  <div class="sub-line" style="margin-top:6px"><span id="s${config.index}sub">${config.subtitle || ''}</span></div>

  <!-- 模拟编辑器界面 -->
  <div class="mock-editor" id="s${config.index}editor" style="margin-top:16px">
    <!-- 左侧文件栏 -->
    <div class="mock-sidebar">
      <div class="file" style="padding:10px 14px;font-size:12px;color:rgba(255,255,255,.15);border-bottom:1px solid rgba(255,255,255,.04)">📁 工作区</div>
      ${(config.files || [{name: '📄 文档.docx', active: true}, {name: '📊 数据.xlsx'}, {name: '📄 演示.pptx'}]).map(file => `
      <div class="file ${file.active ? 'active' : ''}">${file.name}</div>
      `).join('')}
    </div>

    <!-- 中间编辑区 -->
    <div class="mock-main">
      ${(config.editorLines || [
        {type: 'heading'},
        {type: 'text'},
        {type: 'text'},
        {type: 'text', class: 'short'},
        {type: 'diff-add', text: '+ AI 智能优化建议'},
        {type: 'text', class: 'short'}
      ]).map(line => `
      <div class="line ${line.type} ${line.class || ''}" ${line.id ? `id="${line.id}"` : ''}>${line.text || ''}</div>
      `).join('')}
    </div>

    <!-- 右侧 AI 对话 -->
    <div class="mock-chat">
      ${(config.chatMessages || [
        {type: 'user', text: '帮我优化这段内容'},
        {type: 'ai', text: '好的，我来为您优化...'},
        {type: 'ai', text: '✓ 已完成优化', class: 'success'}
      ]).map(msg => `
      <div class="msg ${msg.type} ${msg.class || ''}" id="${msg.id || ''}">${msg.text}</div>
      `).join('')}
      <div class="typing" id="s${config.index}tp">AI 正在处理...</div>
    </div>
  </div>

  <!-- 标签 -->
  <div style="display:flex;gap:10px;margin-top:14px">
    ${(config.tags || []).map(tag => `<div class="tag" id="s${config.index}t${tag}">${tag}</div>`).join('')}
  </div>
</div>
    `,

    timeline: (config) => `
// ========== S${config.index}: ${config.title} (${config.startTime}s-${config.endTime}s) ==========
tl.call(() => {
  setGradient('rgba(${Colors.primary},.12)', '50% 50%');
}, null, ${config.startTime});

// 场景进入
tl.add(showScene('#s${config.index}', 0.4), ${config.startTime});

// 装饰元素
tl.fromTo('#s${config.index} .float-dot', { scale: 0 }, { scale: 1, opacity: 0.3, duration: 0.4, stagger: 0.06 }, ${config.startTime} + 0.1);
tl.fromTo('#s${config.index} .float-ring', { scale: 0 }, { scale: 1, opacity: 0.08, duration: 0.5 }, ${config.startTime} + 0.15);

// 标题揭示
tl.add(lineReveal('#s${config.index}h1', 0.4, 0), ${config.startTime} + 0.1);
tl.add(lineReveal('#s${config.index}sub', 0.35, 0.2), ${config.startTime} + 0.1);

// 编辑器滑入
tl.fromTo('#s${config.index}editor', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'expo.out' }, ${config.startTime} + 0.5);

// 编辑器激活 - 发光边框 + 震荡波
tl.call(() => {
  document.getElementById('s${config.index}editor').classList.add('glow-border', 'active');
  shockwave(W/2, H/2, 350, '${Colors.primary}', 0.7);
}, null, ${config.startTime} + 3);

// 对话消息进入
${(config.chatMessages || []).map((_, i) => `tl.add(fadeUp('#s${config.index} .msg:nth-child(${i + 1})', 0.3, ${i * 0.15}), ${config.startTime} + 1);`).join('\n')}

// 打字指示器
tl.to('#s${config.index}tp', { opacity: 0.6, duration: 0.2 }, ${config.startTime} + 2);

// 完成提示
tl.add(fadeUp('#s${config.index} .msg.success', 0.3, 0), ${config.startTime} + 4);
tl.to('#s${config.index}tp', { opacity: 0, duration: 0.2 }, ${config.startTime} + 4);

// 标签进入
${(config.tags || []).map((_, i) => `tl.fromTo('#s${config.index}t' + ${i}, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, delay: ${i * 0.1} }, ${config.startTime} + 5);`).join('\n')}

// 能量环
tl.call(() => energyRing(W/2, H/2, 300, '${Colors.primary}', 0.8), null, ${config.startTime} + 6);

// 场景退出
tl.call(() => document.getElementById('s${config.index}editor').classList.remove('active'), null, ${config.startTime} + 10.6);
tl.call(() => flashStreak(), null, ${config.startTime} + 10.6);
tl.add(hideScene('#s${config.index}', 0.3), ${config.startTime} + 10.6);
    `
  },

  // ===== Data 场景 =====
  data: {
    name: 'Data Visualization / 数据展示',
    description: '展示统计数据，配合数字计数和呼吸效果',
    defaultDuration: 8,

    html: (config) => `
<!-- S${config.index}: ${config.title} (${config.startTime}s-${config.endTime}s) -->
<div class="scene" id="s${config.index}">
  <div class="grid-overlay"></div>
  <div class="float-dot" style="top:8%;left:15%"></div>
  <div class="float-ring" style="top:12%;right:10%"></div>

  <!-- 标题 -->
  <div class="hero-line"><span id="s${config.index}h1">${config.title}</span></div>
  <div class="sub-line" style="margin-top:8px"><span id="s${config.index}sub">${config.subtitle || ''}</span></div>

  <!-- 统计卡片 -->
  <div style="display:flex;gap:24px;margin-top:32px">
    ${(config.stats || []).map((stat, i) => `
    <div class="counter-box" id="s${config.index}c${i}">
      <div class="stat-num" id="s${config.index}n${i}" style="${stat.colorStyle || ''}">${stat.from}</div>
      <div class="stat-label">${stat.label}</div>
    </div>
    `).join('')}
  </div>

  <!-- 额外内容区 -->
  ${(config.extraContent || []).map(content => `<div style="margin-top:24px">${content}</div>`).join('')}
</div>
    `,

    timeline: (config) => `
// ========== S${config.index}: ${config.title} (${config.startTime}s-${config.endTime}s) ==========
tl.call(() => {
  setGradient('rgba(${Colors.green},.08)', '50% 50%');
}, null, ${config.startTime});

// 场景进入
tl.add(showScene('#s${config.index}', 0.4), ${config.startTime});

// 装饰元素
tl.fromTo('#s${config.index} .float-dot', { scale: 0 }, { scale: 1, opacity: 0.3, duration: 0.4, stagger: 0.06 }, ${config.startTime} + 0.1);
tl.fromTo('#s${config.index} .float-ring', { scale: 0 }, { scale: 1, opacity: 0.08, duration: 0.5 }, ${config.startTime} + 0.15);

// 标题揭示
tl.add(lineReveal('#s${config.index}h1', 0.4, 0), ${config.startTime} + 0.1);
tl.add(lineReveal('#s${config.index}sub', 0.35, 0.2), ${config.startTime} + 0.1);

// 统计数字 - 并发进入
${(config.stats || []).map((stat, i) => `
tl.add(scaleIn('#s${config.index}c${i}', 0.35, ${i * 0.12}), ${config.startTime} + 0.5);
tl.call(() => {
  countUp(document.querySelector('#s${config.index}n${i}'), ${stat.from}, ${stat.to}, 0.8, '${stat.suffix || ''}', '${stat.prefix || ''}');
  setTimeout(() => statBreathe('#s${config.index}n${i}'), 800);
}, null, ${config.startTime} + 0.5 + i * 0.12);
`).join('')}

// 能量环强调
tl.call(() => pulseRing(W/2, H * 0.6, 250, '${Colors.green}', 0.8), null, ${config.startTime} + 3);

// 光线束
tl.call(() => lightBeams(2, 1, '${Colors.green}'), null, ${config.startTime} + 4);

// 场景退出
tl.call(() => flashStreak(), null, ${config.startTime} + 7.6);
tl.add(hideScene('#s${config.index}', 0.3), ${config.startTime} + 7.6);
    `
  },

  // ===== Finale 场景 =====
  finale: {
    name: 'Grand Finale / 盛大结尾',
    description: '结尾和 CTA，配合盛大特效',
    defaultDuration: 12,

    html: (config) => `
<!-- S${config.index}: ${config.title} (${config.startTime}s-${config.endTime}s) -->
<div class="scene" id="s${config.index}">
  <div class="grid-overlay"></div>

  <!-- 轨道环 -->
  <div class="orbit-ring" id="orb1" style="width:200px;height:200px;left:50%;top:50%;transform:translate(-50%,-50%)"></div>
  <div class="orbit-ring" id="orb2" style="width:350px;height:350px;left:50%;top:50%;transform:translate(-50%,-50%)"></div>
  <div class="orbit-ring" id="orb3" style="width:500px;height:500px;left:50%;top:50%;transform:translate(-50%,-50%)"></div>

  <!-- 装饰元素 -->
  <div class="float-dot" style="top:15%;left:12%"></div>
  <div class="float-dot" style="top:70%;right:15%"></div>
  <div class="float-ring" style="top:20%;right:20%"></div>
  <div class="float-cross" style="top:30%;left:25%"></div>
  <div class="float-cross" style="bottom:20%;right:22%"></div>

  <!-- 主标题（带闪光效果） -->
  <div class="hero-line"><span id="s${config.index}h1" class="shimmer-text">${config.title}</span></div>

  <!-- 副标题 -->
  <div class="sub-line" style="margin-top:14px"><span id="s${config.index}sub">${config.subtitle || ''}</span></div>
  <div class="sub-line"><span id="s${config.index}sub2">${config.cta || ''}</span></div>

  <!-- 标签 -->
  <div style="display:flex;gap:12px;margin-top:24px">
    ${(config.tags || []).map(tag => `<div class="tag" id="s${config.index}t${tag}">${tag}</div>`).join('')}
  </div>
</div>
    `,

    timeline: (config) => `
// ========== S${config.index}: ${config.title} (${config.startTime}s-${config.endTime}s) - GRAND FINALE ==========
tl.call(() => {
  setGradient('rgba(${Colors.primary},.15)', '50% 50%');
  morphTransition(0.8);
}, null, ${config.startTime});

// 场景进入 - 史诗级缩放
tl.add(showScene('#s${config.index}', 0.01), ${config.startTime});
tl.fromTo('#s${config.index}', {
  scale: 0.2,
  filter: 'blur(20px)',
  opacity: 0
}, {
  scale: 1,
  filter: 'blur(0px)',
  opacity: 1,
  duration: 1.4,
  ease: 'expo.out'
}, ${config.startTime});

// 六边形网格 + 霓虹线
tl.call(() => {
  hexFlash(0.5);
  neonLineDraw('#neonLine1', 0.6);
  neonLineDraw('#neonLine2', 0.6);
  cameraDriftOn('#s${config.index}');
}, null, ${config.startTime} + 0.1);

// 轨道环展开
tl.fromTo('#orb1', { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 0.1, duration: 0.8, ease: 'expo.out' }, ${config.startTime} + 0.3);
tl.fromTo('#orb2', { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 0.08, duration: 1, ease: 'expo.out' }, ${config.startTime} + 0.4);
tl.fromTo('#orb3', { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 0.06, duration: 1.2, ease: 'expo.out' }, ${config.startTime} + 0.5);

// 装饰元素
tl.fromTo('#s${config.index} .float-dot', { scale: 0 }, { scale: 1, opacity: 0.3, duration: 0.5, stagger: 0.1, ease: 'back.out(2)' }, ${config.startTime} + 0.7);
tl.fromTo('#s${config.index} .float-cross', { rotation: 0, opacity: 0 }, { rotation: 90, opacity: 0.15, duration: 0.6, stagger: 0.12 }, ${config.startTime} + 0.9);

// Logo 字符揭示
tl.call(() => charSplitReveal('#s${config.index}h1', 0.8, 0.04), null, ${config.startTime} + 0.8);

// 史诗级冲击时刻
tl.call(() => {
  multiShockwave(W/2, H/2, 4, 600, '${Colors.primary}');
  epicBurst(W/2, H/2, 70, '${Colors.primary}');
  drawZoomLines(0.5);
  lightBeams(5, 1.5);
}, null, ${config.startTime} + 1.4);

// 彗星雨
tl.call(() => cometShower(8), null, ${config.startTime} + 1.8);

// 文字发光
tl.call(() => {
  document.getElementById('#s${config.index}h1').classList.add('text-glow');
}, null, ${config.startTime} + 2);

// 缓慢缩放动画
tl.to('#s${config.index}h1', {
  scale: 1.05,
  duration: 8,
  ease: 'sine.inOut',
  yoyo: true,
  repeat: -1
}, ${config.startTime} + 2.5);

// 英雄光晕
tl.to('#heroGlow', { opacity: 0.8, scale: 1.3, duration: 1.5, ease: 'expo.out' }, ${config.startTime} + 1);
tl.call(() => glowOrbsOn(), null, ${config.startTime} + 1);

// 副标题
tl.add(lineReveal('#s${config.index}sub', 0.5, 0.9), ${config.startTime} + 0.8);
tl.add(lineReveal('#s${config.index}sub2', 0.5, 1.2), ${config.startTime} + 0.8);

// 标签擦除进入
${(config.tags || []).map((_, i) => `tl.call(() => wipeReveal(document.getElementById('s${config.index}t' + ${i}), ${i * 0.12}), null, ${config.startTime} + 3);`).join('\n')}

// 额外爆发
tl.call(() => {
  epicBurst(W * 0.3, H * 0.4, 25, '${Colors.purple}');
  multiShockwave(W * 0.3, H * 0.4, 2, 300, '${Colors.purple}');
  energyRing(W * 0.3, H * 0.4, 250, '${Colors.purple}', 0.8);
}, null, ${config.startTime} + 6);

tl.call(() => {
  epicBurst(W * 0.7, H * 0.6, 25, '${Colors.orange}');
  multiShockwave(W * 0.7, H * 0.6, 2, 300, '${Colors.orange}');
  energyRing(W * 0.7, H * 0.6, 250, '${Colors.orange}', 0.8);
}, null, ${config.startTime} + 7);

tl.call(() => {
  hexFlash(0.3);
  epicBurst(W/2, H/2, 40);
  multiShockwave(W/2, H/2, 3, 400);
  lightBeams(4, 1.2);
}, null, ${config.startTime} + 9);

// 结束 - 显示重播
tl.call(() => {
  document.getElementById('replayOverlay').style.display = 'flex';
}, null, ${config.endTime});
    `
  }
};

// ===== 场景构建器 =====
export class SceneBuilder {
  constructor(config = {}) {
    this.config = {
      type: SceneTypes.OPENING,
      title: '',
      subtitle: '',
      duration: 5,
      index: 0,
      startTime: 0,
      ...config
    };
  }

  // 设置场景类型
  setType(type) {
    this.config.type = type;
    return this;
  }

  // 设置标题
  setTitle(title, subtitle = '') {
    this.config.title = title;
    this.config.subtitle = subtitle;
    return this;
  }

  // 设置时长
  setDuration(duration) {
    this.config.duration = duration;
    return this;
  }

  // 添加标签
  addTags(...tags) {
    this.config.tags = [...(this.config.tags || []), ...tags];
    return this;
  }

  // 添加统计数据
  addStats(stats) {
    this.config.stats = stats;
    return this;
  }

  // 添加痛点
  addPainPoints(points) {
    this.config.painPoints = points;
    return this;
  }

  // 添加文件列表
  addFiles(files) {
    this.config.files = files;
    return this;
  }

  // 添加聊天消息
  addChatMessages(messages) {
    this.config.chatMessages = messages;
    return this;
  }

  // 设置 CTA
  setCTA(cta) {
    this.config.cta = cta;
    return this;
  }

  // 计算时间
  setTime(index, previousEndTime = 0) {
    this.config.index = index;
    this.config.startTime = previousEndTime;
    this.config.endTime = previousEndTime + this.config.duration;
    return this;
  }

  // 生成 HTML
  toHTML() {
    const template = SceneTemplates[this.config.type];
    if (!template) {
      throw new Error(`Unknown scene type: ${this.config.type}`);
    }
    return template.html(this.config);
  }

  // 生成时间线
  toTimeline() {
    const template = SceneTemplates[this.config.type];
    if (!template) {
      throw new Error(`Unknown scene type: ${this.config.type}`);
    }
    return template.timeline(this.config);
  }
}

// 便捷函数
export function createScene(type, config = {}) {
  return new SceneBuilder({ type, ...config });
}

export function buildScene(type) {
  return new SceneBuilder().setType(type);
}
