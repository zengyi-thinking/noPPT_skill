/**
 * noPPT - 特效库
 * 提供丰富的视觉和动画特效
 */

export const Effects = {
  // ===== 粒子特效 =====
  particle: {
    burst: `particleBurst(x, y, count, color)`,
    epic: `epicBurst(x, y, count, color)`,
    trail: `createTrail(x, y, color)`
  },

  // ===== 震荡与冲击 =====
  shock: {
    wave: `shockwave(x, y, maxSize, color, dur)`,
    multi: `multiShockwave(x, y, count, maxSize, color)`,
    screen: `screenShake(dur)`
  },

  // ===== 线条与光线 =====
  line: {
    neon: `neonLineDraw(id, dur)`,
    beam: `lightBeams(count, dur, color)`,
    connect: `connLine(el1, el2, color)`
  },

  // ===== 能量环 =====
  energy: {
    ring: `energyRing(x, y, maxR, color, dur)`,
    pulse: `pulseRing(x, y, maxR, color, dur)`,
    glow: `glowOrbsOn() / glowOrbsOff()`
  },

  // ===== 文字特效 =====
  text: {
    charSplit: `charSplitReveal(el, dur, stagger)`,
    typewriter: `typewrite(el, text, speed, delay)`,
    shimmer: `shimmerText(el, dur)`,
    glitch: `glitchOn(el) / glitchOff(el)`
  },

  // ===== 数字计数 =====
  counter: {
    up: `countUp(el, from, to, duration, suffix, prefix)`,
    breathe: `statBreathe(el)`
  },

  // ===== 场景转场 =====
  transition: {
    fade: `showScene(id, dur) / hideScene(id, dur)`,
    slide: `slideInScene(id, direction, dur)`,
    wipe: `wipeReveal(el, delay)`,
    morph: `morphTransition(dur)`,
    radial: `radialWipeIn(id, dur)`
  },

  // ===== 元素动画 =====
  element: {
    lineReveal: `lineReveal(el, dur, delay)`,
    fadeUp: `fadeUp(el, dur, delay, y)`,
    scaleIn: `scaleIn(el, dur, delay)`,
    rotateIn: `rotateIn(el, dur, delay)`
  },

  // ===== 视觉效果 =====
  visual: {
    whiteFlash: `whiteFlash(dur)`,
    hexFlash: `hexFlash(dur)`,
    zoomLines: `drawZoomLines(dur)`,
    cometShower: `cometShower(count)`
  }
};

// ===== 颜色方案 =====
export const Colors = {
  primary: '79,142,255',    // 蓝色
  purple: '168,85,247',     // 紫色
  orange: '255,107,74',     // 橙色
  green: '34,197,94',       // 绿色
  red: '239,68,68',         // 红色
  yellow: '245,158,11',     // 黄色
  teal: '20,184,166'        // 青色
};

// ===== 预设特效组合 =====
export const Presets = {
  // Logo 揭示
  logoReveal: (x, y) => `
    // 冲击时刻
    multiShockwave(${x}, ${y}, 4, 600, '${Colors.primary}');
    epicBurst(${x}, ${y}, 60);
    drawZoomLines(0.5);
    energyRing(${x}, ${y}, 400, '${Colors.primary}', 1);
    charSplitReveal('#logo1', 0.6, 0.04);
    charSplitReveal('#logo2', 0.6, 0.04);
  `,

  // 标题出现
  titleReveal: (selector) => `
    lineReveal('${selector}h1', 0.6, 0);
    lineReveal('${selector}sub', 0.4, 0.3);
  `,

  // 痛点展示
  painShow: (cards) => `
    screenShake(0.3);
    ${cards.map((c, i) => `fadeUp('${c}', 0.35, ${i * 0.2});`).join('\n    ')}
    tl.to('#errorFlash', { opacity: 1, duration: 0.08, yoyo: true, repeat: 3 });
  `,

  // 数据统计
  statsShow: (counters) => `
    ${counters.map((c, i) => `
    scaleIn('${c.id}', 0.35, ${i * 0.12});
    countUp(document.querySelector('${c.id} .stat-num'), ${c.from}, ${c.to}, 0.8, '${c.suffix || ''}');
    statBreathe('${c.id} .stat-num');
    `).join('\n    ')}
  `,

  // 产品展示
  productShow: (id) => `
    document.getElementById('${id}').classList.add('glow-border', 'active');
    shockwave(W/2, H/2, 350, '${Colors.primary}', 0.7);
    energyRing(W/2, H/2, 300, '${Colors.primary}', 0.8);
  `,

  // 场景转场
  sceneChange: (fromId, toId, direction = 'left') => `
    hideScene('#${fromId}', 0.3);
    slideInScene('#${toId}', '${direction}', 0.5);
    flashStreak();
  `
};

// ===== 场景模板 =====
export const SceneTemplates = {
  // 开场场景
  opening: {
    name: 'Logo Reveal',
    duration: 5,
    html: `
      <div class="scene" id="s0">
        <div class="grid-overlay"></div>
        <div class="float-dot" style="top:15%;left:12%"></div>
        <div class="float-dot" style="top:70%;right:15%"></div>
        <div class="float-ring" style="top:20%;right:20%"></div>
        <div class="float-ring" style="bottom:25%;left:18%"></div>
        <div class="hero-line"><span id="s0h1">{{TITLE}}</span></div>
        <div class="sub-line" style="margin-top:16px"><span id="s0sub">{{SUBTITLE}}</span></div>
        <div style="display:flex;gap:12px;margin-top:20px">
          {{TAGS}}
        </div>
      </div>
    `,
    timeline: `
      // Logo 揭示
      tl.add(showScene('#s0', 0.01), {{START_TIME}});
      tl.fromTo('#s0', { scale: 2.2, filter: 'blur(18px)' }, { scale: 1, filter: 'blur(0px)', duration: 1.2, ease: 'expo.out' }, {{START_TIME}});
      tl.add(lineReveal('#s0sub', 0.4, 0.8), {{START_TIME}});
      ${Presets.logoReveal('W/2', 'H/2')}
    `
  },

  // 问题场景
  problem: {
    name: 'Problem Statement',
    duration: 7,
    html: `
      <div class="scene" id="s{{NUM}}">
        <div class="grid-overlay"></div>
        <div class="hero-line"><span id="s{{NUM}}h1">{{TITLE}}</span></div>
        <div class="sub-line" style="margin-top:12px"><span id="s{{NUM}}sub">{{SUBTITLE}}</span></div>
        <div style="display:flex;gap:16px;margin-top:24px">
          {{STATS}}
        </div>
        {{PAIN_CARDS}}
      </div>
    `,
    timeline: `
      tl.add(showScene('#s{{NUM}}', 0.4), {{START_TIME}});
      tl.add(lineReveal('#s{{NUM}}h1', 0.4, 0), {{START_TIME}});
      tl.add(lineReveal('#s{{NUM}}sub', 0.35, 0.2), {{START_TIME}});
      ${Presets.statsShow([])}
      ${Presets.painShow([])}
    `
  },

  // 解决方案场景
  solution: {
    name: 'Solution Showcase',
    duration: 10,
    html: `
      <div class="scene" id="s{{NUM}}">
        <div class="grid-overlay"></div>
        <div class="hero-line"><span id="s{{NUM}}h1" style="font-size:clamp(18px,2.5vw,28px)">{{TITLE}}</span></div>
        <div class="sub-line" style="margin-top:6px"><span id="s{{NUM}}sub">{{SUBTITLE}}</span></div>
        <div class="mock-editor" id="s{{NUM}}editor" style="margin-top:16px">
          <div class="mock-sidebar">
            <div class="file" style="padding:10px 14px;font-size:12px;color:rgba(255,255,255,.15);border-bottom:1px solid rgba(255,255,255,.04)">📁 工作区</div>
            {{FILES}}
          </div>
          <div class="mock-main">
            {{EDITOR_CONTENT}}
          </div>
          <div class="mock-chat">
            {{CHAT_MESSAGES}}
          </div>
        </div>
        <div style="display:flex;gap:10px;margin-top:14px">
          {{TAGS}}
        </div>
      </div>
    `,
    timeline: `
      tl.add(showScene('#s{{NUM}}', 0.4), {{START_TIME}});
      ${Presets.titleReveal('s{{NUM}}')}
      tl.fromTo('#s{{NUM}}editor', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'expo.out' }, {{START_TIME}} + 0.5);
      ${Presets.productShow('s{{NUM}}editor')}
    `
  },

  // 数据展示场景
  data: {
    name: 'Data Visualization',
    duration: 8,
    html: `
      <div class="scene" id="s{{NUM}}">
        <div class="grid-overlay"></div>
        <div class="hero-line"><span id="s{{NUM}}h1">{{TITLE}}</span></div>
        <div class="sub-line" style="margin-top:8px"><span id="s{{NUM}}sub">{{SUBTITLE}}</span></div>
        <div style="display:flex;gap:16px;margin-top:24px">
          {{STATS}}
        </div>
        {{CHARTS}}
      </div>
    `,
    timeline: `
      tl.add(showScene('#s{{NUM}}', 0.4), {{START_TIME}});
      ${Presets.titleReveal('s{{NUM}}')}
      ${Presets.statsShow([])}
    `
  },

  // 结尾场景
  finale: {
    name: 'Grand Finale',
    duration: 16,
    html: `
      <div class="scene" id="s{{NUM}}">
        <div class="grid-overlay"></div>
        <div class="orbit-ring" id="orb1" style="width:200px;height:200px;left:50%;top:50%;transform:translate(-50%,-50%)"></div>
        <div class="orbit-ring" id="orb2" style="width:350px;height:350px;left:50%;top:50%;transform:translate(-50%,-50%)"></div>
        <div class="orbit-ring" id="orb3" style="width:500px;height:500px;left:50%;top:50%;transform:translate(-50%,-50%)"></div>
        <div class="hero-line"><span id="s{{NUM}}h1" class="shimmer-text">{{TITLE}}</span></div>
        <div class="sub-line" style="margin-top:14px"><span id="s{{NUM}}sub">{{SUBTITLE}}</span></div>
        <div class="sub-line"><span id="s{{NUM}}sub2">{{CTA}}</span></div>
        <div style="display:flex;gap:10px;margin-top:20px">
          {{TAGS}}
        </div>
      </div>
    `,
    timeline: `
      tl.call(() => morphTransition(0.8), null, {{START_TIME}});
      tl.add(showScene('#s{{NUM}}', 0.01), {{START_TIME}});
      tl.fromTo('#s{{NUM}}', { scale: 0.2, filter: 'blur(20px)', opacity: 0 }, { scale: 1, filter: 'blur(0px)', opacity: 1, duration: 1.4, ease: 'expo.out' }, {{START_TIME}});
      tl.fromTo('#orb1', { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 0.1, duration: 0.8, ease: 'expo.out' }, {{START_TIME}} + 0.3);
      tl.fromTo('#orb2', { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 0.08, duration: 1, ease: 'expo.out' }, {{START_TIME}} + 0.4);
      tl.fromTo('#orb3', { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 0.06, duration: 1.2, ease: 'expo.out' }, {{START_TIME}} + 0.5);
      tl.call(() => { multiShockwave(W/2, H/2, 4, 600); epicBurst(W/2, H/2, 70); drawZoomLines(0.5); lightBeams(5, 1.5); }, null, {{START_TIME}} + 1.4);
      tl.call(() => charSplitReveal('#s{{NUM}}h1', 0.8, 0.04), null, {{START_TIME}} + 0.8);
      tl.add(lineReveal('#s{{NUM}}sub', 0.5, 0.9), {{START_TIME}} + 0.8);
      tl.add(lineReveal('#s{{NUM}}sub2', 0.5, 1.2), {{START_TIME}} + 0.8);
      tl.to('#s{{NUM}}h1', { scale: 1.05, duration: 8, ease: 'sine.inOut', yoyo: true, repeat: -1 }, {{START_TIME}} + 1.5);
    `
  }
};
