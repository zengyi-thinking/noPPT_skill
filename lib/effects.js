/**
 * noPPT - 特效库
 * 基于 Word-Cursor-CG.html 提取的完整特效系统
 */

// ===== 颜色常量 =====
export const Colors = {
  primary: '79,142,255',    // 蓝色 - 主色
  purple: '168,85,247',     // 紫色 - 创意
  orange: '255,107,74',     // 橙色 - 强调
  green: '34,197,94',       // 绿色 - 成功
  red: '239,68,68',         // 红色 - 错误
  yellow: '245,158,11',     // 黄色 - 警告
  teal: '20,184,166'        // 青色
};

// ===== 粒子系统 =====
export const ParticleEffects = {
  // 粒子爆发
  burst: `particleBurst(x, y, count, color)
// 创建指定数量的粒子从指定位置爆发
// x, y: 位置坐标
// count: 粒子数量 (默认 20)
// color: 颜色 RGB 值，如 '79,142,255'`,

  // 大型爆发（带重力和拖尾）
  epic: `epicBurst(x, y, count, color)
// 创建带重力效果和拖尾的大型粒子爆发
// 适用于高潮时刻和重要揭示`,

  // 粒子拖尾
  trail: `createTrail(x, y, color)
// 创建跟随鼠标或元素的粒子拖尾效果`
};

// ===== 震荡冲击 =====
export const ShockEffects = {
  // 单个震荡波
  wave: `shockwave(x, y, maxSize, color, duration)
// 创建从中心向外扩散的圆环震荡波
// maxSize: 最大尺寸 (默认 400px)
// duration: 持续时间 (默认 0.8s)`,

  // 多重震荡波
  multi: `multiShockwave(x, y, count, maxSize, color)
// 创建多个交错扩散的震荡波
// count: 波纹数量 (默认 3)
// 每个波纹有不同的大小和延迟`,

  // 屏幕震动
  screen: `screenShake(duration)
// 整个屏幕震动效果
// duration: 震动持续时间 (默认 0.3s)
// 用于强调错误、冲击等关键时刻`
};

// ===== 线条光线 =====
export const LineEffects = {
  // 霓虹线绘制
  neon: `neonLineDraw(elementId, duration)
// 霓虹灯效果的线条从左到右绘制
// elementId: 元素的 CSS 选择器
// duration: 绘制时间 (默认 0.4s)`,

  // 光线束
  beams: `lightBeams(count, duration, color)
// 创建从屏幕顶部/底部射入的光线束
// count: 光线数量 (默认 4)
// 适用于转场和高亮时刻`,

  // 连接线
  connect: `connLine(fromEl, toEl, color)
// 在两个元素之间绘制渐变连接线`
};

// ===== 能量效果 =====
export const EnergyEffects = {
  // 能量环
  ring: `energyRing(x, y, maxRadius, color, duration)
// 创建从中心向外扩大的能量环
// maxRadius: 最大半径 (默认 300px)
// border-width: 3px`,

  // 脉冲环
  pulse: `pulseRing(x, y, maxRadius, color, duration)
// 创建脉冲式的环形扩散效果
// 适用于强调和节奏点`,

  // 发光球体
  orbs: `glowOrbsOn() / glowOrbsOff()
// 控制背景发光球体的显示/隐藏
// 创建氛围感的环境光效`
};

// ===== 文字特效 =====
export const TextEffects = {
  // 字符分割揭示
  charSplit: `charSplitReveal(element, duration, stagger)
// 逐字符 3D 翻转揭示效果
// 每个字符独立翻转进入
// duration: 每个字符动画时间
// stagger: 字符间延迟 (默认 0.03s)
// 适用于标题和重要文字`,

  // 打字机效果
  typewriter: `typewrite(element, text, speed, delay)
// 逐字打字机输入效果
// speed: 每字符时间 (默认 0.04s)
// delay: 开始延迟`,

  // 闪烁文字
  shimmer: `shimmerText(element)
// 渐变色流动的闪烁效果
// 适用于 Logo 和关键词`,

  // 故障效果
  glitch: `glitchOn(element) / glitchOff(element)
// 赛博朋克风格的文字故障效果
// 适用于痛点、错误等场景`
};

// ===== 数字动画 =====
export const NumberEffects = {
  // 计数动画
  countUp: `countUp(element, from, to, duration, suffix, prefix)
// 数字从起始值滚动到结束值
// element: 数字容器元素
// from: 起始值
// to: 结束值
// duration: 动画时间 (默认 0.8s)
// suffix: 后缀 (如 '%', 'M', '+')
// prefix: 前缀`,

  // 呼吸效果
  breathe: `statBreathe(element)
// 数字持续的明暗呼吸效果
// 适用于统计展示场景`
};

// ===== 场景转场 =====
export const TransitionEffects = {
  // 淡入淡出
  fade: `showScene(sceneId, duration) / hideScene(sceneId, duration)
// 场景的淡入/淡出切换
// duration: 过渡时间 (默认 0.5s)`,

  // 滑动进入
  slide: `slideInScene(sceneId, direction, duration)
// 从指定方向滑入场景
// direction: 'left' | 'right' | 'up' | 'down'`,

  // 擦除揭示
  wipe: `wipeReveal(element, delay)
// 元素从左到右擦除揭示
// delay: 延迟时间`,

  // 变形转场
  morph: `morphTransition(duration)
// 圆形遮罩的变形转场效果`,

  // 径向擦除
  radial: `radialWipeIn(sceneId, duration)
// 从中心向外扩展的圆形揭示
// 适用于高潮场景进入`
};

// ===== 元素动画 =====
export const ElementAnimations = {
  // 行揭示
  lineReveal: `lineReveal(element, duration, delay)
// 文本行从下方滑入并淡入
// 适用于标题和副标题`,

  // 淡入上升
  fadeUp: `fadeUp(element, duration, delay, distance)
// 元素淡入并向上移动
// distance: 移动距离 (默认 20px)`,

  // 缩放进入
  scaleIn: `scaleIn(element, duration, delay)
// 元素从缩小状态弹入
// 使用 back.out 缓动效果`,

  // 旋转进入
  rotateIn: `rotateIn(element, duration, delay, angle)
// 元素旋转进入
// angle: 旋转角度`
};

// ===== 视觉效果 =====
export const VisualEffects = {
  // 白屏闪光
  whiteFlash: `whiteFlash(duration)
// 全屏白色闪光
// 适用于场景切换和冲击时刻`,

  // 六边形网格闪烁
  hexFlash: `hexFlash(duration)
// 六边形网格背景的闪烁效果
// 适用于科技感场景`,

  // 缩放线（速度线）
  zoomLines: `drawZoomLines(duration)
// 放射状的速度线效果
// 适用于快速进入和强调`,

  // 彗星雨
  cometShower: `cometShower(count)
// 多个彗星从屏幕划过
// 适用于结尾和盛大的高潮时刻`
};

// ===== 辅助效果 =====
export const UtilityEffects = {
  // 聚光灯
  spotlight: `moveSpotlight(x, y, duration) / hideSpotlight()
// 移动/隐藏聚光灯效果
// 用于突出特定区域`,

  // 错误闪烁
  errorFlash: `errorFlash(duration, repeat)
// 红色错误闪烁效果
// repeat: 闪烁次数`,

  // 渐变背景
  gradientBg: `setGradient(color, position)
// 设置径向渐变背景
// color: 渐变颜色
// position: 中心位置 (如 '30% 50%')`
};

// ===== 完整特效导出 =====
export const Effects = {
  ...ParticleEffects,
  ...ShockEffects,
  ...LineEffects,
  ...EnergyEffects,
  ...TextEffects,
  ...NumberEffects,
  ...TransitionEffects,
  ...ElementAnimations,
  ...VisualEffects,
  ...UtilityEffects
};

// ===== 预设特效组合 =====
export const EffectPresets = {
  // Logo 揭示
  logoReveal: (x = 'W/2', y = 'H/2') => `
    // 震荡波冲击
    multiShockwave(${x}, ${y}, 4, 600, '${Colors.primary}');
    // 粒子爆发
    epicBurst(${x}, ${y}, 60, '${Colors.primary}');
    // 速度线
    drawZoomLines(0.5);
    // 能量环
    energyRing(${x}, ${y}, 400, '${Colors.primary}', 1);
  `,

  // 痛点展示
  painShow: () => `
    // 屏幕震动
    screenShake(0.3);
    // 错误闪烁
    tl.to('#errorFlash', { opacity: 1, duration: 0.08, yoyo: true, repeat: 3 });
    // 红色震荡波
    shockwave(W/2, H/2, 300, '${Colors.red}', 0.6);
  `,

  // 解决方案揭示
  solutionShow: (elementId) => `
    // 激活发光边框
    document.getElementById('${elementId}').classList.add('glow-border', 'active');
    // 蓝色震荡波
    shockwave(W/2, H/2, 350, '${Colors.primary}', 0.7);
    // 能量环
    energyRing(W/2, H/2, 300, '${Colors.primary}', 0.8);
    // 粒子爆发
    particleBurst(W/2, H/2, 25, '${Colors.primary}');
  `,

  // 数据展示
  dataShow: (stats) => `
    ${stats.map((stat, i) => `
    // 缩放进入
    scaleIn('${stat.id}', 0.35, ${i * 0.12});
    // 计数动画
    countUp(document.querySelector('${stat.id} .stat-num'), ${stat.from}, ${stat.to}, 0.8, '${stat.suffix || ''}');
    // 呼吸效果
    statBreathe('${stat.id} .stat-num');
    `).join('\n    ')}
  `,

  // 场景转场
  sceneTransition: (direction = 'left') => `
    hideScene(currentScene, 0.3);
    slideInScene(nextScene, '${direction}', 0.5);
    flashStreak();
  `,

  // 盛大结尾
  grandFinale: (x = 'W/2', y = 'H/2') => `
    // 多重特效组合
    multiShockwave(${x}, ${y}, 4, 600);
    epicBurst(${x}, ${y}, 70);
    drawZoomLines(0.5);
    lightBeams(5, 1.5);
    hexFlash(0.5);
    neonLineDraw('#neonLine1', 0.6);
    neonLineDraw('#neonLine2', 0.6);
    cometShower(8);
  `
};

// ===== 特效调用助手 =====
export class EffectBuilder {
  constructor() {
    this.effects = [];
  }

  // 添加特效
  add(effectName, ...args) {
    this.effects.push({ name: effectName, args });
    return this;
  }

  // 添加延迟
  delay(seconds) {
    this.effects.push({ type: 'delay', duration: seconds });
    return this;
  }

  // 并行执行
  parallel(...effects) {
    this.effects.push({ type: 'parallel', effects });
    return this;
  }

  // 生成 GSAP 代码
  generate(timelineVar = 'tl', startTime = 0) {
    let code = '';
    let currentTime = startTime;

    this.effects.forEach(effect => {
      if (effect.type === 'delay') {
        currentTime += effect.duration;
      } else if (effect.type === 'parallel') {
        // 并行特效在同一时间点
        effect.effects.forEach(e => {
          code += `${timelineVar}.call(() => ${e.name}(${e.args.join(', ')}), null, ${currentTime});\n`;
        });
      } else {
        code += `${timelineVar}.call(() => ${effect.name}(${effect.args.join(', ')}), null, ${currentTime});\n`;
      }
    });

    return code;
  }
}

// 便捷构建器
export function buildEffects() {
  return new EffectBuilder();
}
