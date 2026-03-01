/**
 * noPPT - 演示文稿生成器
 * 完整的 HTML 生成引擎
 */

import { SceneTemplates, SceneBuilder, createScene } from './scenes.js';
import { Colors, EffectPresets } from './effects.js';
import fs from 'fs';
import path from 'path';

// ===== 默认模板 =====
const DEFAULT_TEMPLATE = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{{TITLE}}</title>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<style>
/* ===== Reset ===== */
*{margin:0;padding:0;box-sizing:border-box}
body{background:#050508;color:#fff;font-family:-apple-system,'PingFang SC','Hiragino Sans GB','Microsoft YaHei',sans-serif;overflow:hidden;width:100vw;height:100vh}
/* ===== Global Overlays ===== */
#loader{position:fixed;inset:0;z-index:999;background:#050508;display:flex;flex-direction:column;justify-content:center;align-items:center;transition:opacity .6s}
#loader .ring{width:36px;height:36px;border:2px solid rgba(79,142,255,.12);border-top-color:#4f8eff;border-radius:50%;animation:spin .8s linear infinite}
#loader .txt{margin-top:14px;font-size:11px;color:#333;letter-spacing:3px}
@keyframes spin{to{transform:rotate(360deg)}}
canvas#bg{position:fixed;inset:0;width:100%;height:100%;z-index:0}
#vignette{position:fixed;inset:0;z-index:1;pointer-events:none;background:radial-gradient(ellipse at center,transparent 40%,rgba(0,0,0,.7) 100%)}
#scanlines{position:fixed;inset:0;z-index:2;pointer-events:none;opacity:.02;background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(255,255,255,.05) 2px,rgba(255,255,255,.05) 4px)}
#gradBg{position:fixed;inset:0;z-index:0;opacity:.25;transition:background 2s;background:radial-gradient(ellipse at 30% 50%,rgba(79,142,255,.15),transparent 60%)}
#heroGlow{position:fixed;width:700px;height:700px;border-radius:50%;z-index:1;pointer-events:none;opacity:0;background:radial-gradient(circle,rgba(79,142,255,.2) 0%,rgba(168,85,247,.08) 40%,transparent 70%);left:50%;top:50%;transform:translate(-50%,-50%) scale(.4);filter:blur(50px)}
#beatPulse{position:fixed;width:100px;height:100px;border-radius:50%;border:1px solid rgba(79,142,255,.08);left:50%;top:50%;transform:translate(-50%,-50%) scale(1);z-index:1;pointer-events:none;opacity:0}
#progressWrap{position:fixed;bottom:0;left:0;width:100%;height:2px;background:rgba(255,255,255,0.04);z-index:90}
#progressBar{height:100%;width:0;background:linear-gradient(90deg,#4f8eff,#a855f7,#ff6b4a);border-radius:1px}
#timeCode{position:fixed;bottom:10px;right:20px;font-size:11px;color:#2a2a2a;z-index:90;font-variant-numeric:tabular-nums}
#controls{position:fixed;bottom:8px;left:20px;z-index:90;display:flex;gap:10px}
#controls button{background:rgba(255,255,255,.04);border:1px solid #222;color:#555;padding:3px 12px;border-radius:5px;cursor:pointer;font-size:11px;font-family:inherit;transition:all .2s}
#controls button:hover{color:#aaa;border-color:#444}
#whiteFlash{position:fixed;inset:0;background:rgba(255,255,255,.9);opacity:0;pointer-events:none;z-index:50}
#morphOverlay{position:fixed;inset:0;z-index:48;pointer-events:none;background:#050508;clip-path:circle(0% at 50% 50%);opacity:0}
#zoomLines{position:fixed;inset:0;z-index:5;pointer-events:none;opacity:0}
#hexFlash{position:fixed;inset:0;z-index:4;pointer-events:none;opacity:0;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='52'%3E%3Cpolygon points='30,2 56,15 56,37 30,50 4,37 4,15' fill='none' stroke='rgba(79,142,255,0.08)' stroke-width='0.5'/%3E%3C/svg%3E");background-size:60px 52px}
#neonLine1{position:fixed;height:2px;background:linear-gradient(90deg,transparent,#4f8eff,#a855f7,transparent);z-index:5;pointer-events:none;transform-origin:left;transform:scaleX(0);opacity:0;filter:blur(0.5px);top:30%;left:0;width:100%}
#neonLine2{position:fixed;height:2px;background:linear-gradient(90deg,transparent,#4f8eff,#a855f7,transparent);z-index:5;pointer-events:none;transform-origin:left;transform:scaleX(0);opacity:0;filter:blur(0.5px);top:70%;left:0;width:100%}
#glowOrb1{position:fixed;border-radius:50%;pointer-events:none;z-index:3;filter:blur(40px);opacity:0;width:300px;height:300px;background:rgba(79,142,255,.15);left:20%;top:30%}
#glowOrb2{position:fixed;border-radius:50%;pointer-events:none;z-index:3;filter:blur(40px);opacity:0;width:250px;height:250px;background:rgba(168,85,247,.12);right:15%;top:50%}
#spotlight{position:absolute;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,rgba(79,142,255,.08) 0%,transparent 70%);pointer-events:none;opacity:0;filter:blur(30px)}
#errorFlash{position:absolute;inset:0;background:rgba(255,50,50,.06);opacity:0;pointer-events:none;z-index:5}
#replayOverlay{position:fixed;inset:0;z-index:100;background:rgba(5,5,8,.92);display:none;flex-direction:column;justify-content:center;align-items:center;gap:20px;backdrop-filter:blur(12px)}
#replayOverlay button{background:rgba(79,142,255,.1);border:1px solid rgba(79,142,255,.3);color:#4f8eff;padding:10px 32px;border-radius:8px;cursor:pointer;font-size:14px;font-family:inherit;transition:all .3s}
/* ===== Typography ===== */
.hero-line{overflow:hidden;display:block}
.hero-line span{display:inline-block;font-size:clamp(36px,5vw,64px);font-weight:700;letter-spacing:-.02em;line-height:1.15}
.sub-line{overflow:hidden;display:block}
.sub-line span{display:inline-block;font-size:clamp(14px,1.8vw,20px);color:rgba(255,255,255,.45);letter-spacing:.08em;line-height:1.6}
.tag{display:inline-block;padding:3px 14px;border:1px solid rgba(79,142,255,.2);border-radius:20px;font-size:11px;color:rgba(79,142,255,.7);letter-spacing:.1em;margin:4px}
.stat-num{font-size:clamp(32px,4vw,56px);font-weight:700;background:linear-gradient(135deg,#4f8eff,#a855f7);-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-variant-numeric:tabular-nums}
.stat-label{font-size:12px;color:rgba(255,255,255,.3);letter-spacing:.15em;margin-top:4px}
/* ===== Decorative ===== */
.float-dot{position:absolute;width:4px;height:4px;border-radius:50%;background:rgba(79,142,255,.3)}
.float-ring{position:absolute;width:40px;height:40px;border-radius:50%;border:1px solid rgba(79,142,255,.08)}
.float-cross{position:absolute;width:12px;height:12px;opacity:.15}
.float-cross::before,.float-cross::after{content:'';position:absolute;background:rgba(79,142,255,.5)}
.float-cross::before{width:12px;height:1px;top:5.5px}
.float-cross::after{width:1px;height:12px;left:5.5px}
.float-line{position:absolute;width:60px;height:1px;background:linear-gradient(90deg,transparent,rgba(79,142,255,.15),transparent)}
.grid-overlay{position:absolute;inset:0;opacity:.03;background-image:linear-gradient(rgba(79,142,255,.3) 1px,transparent 1px),linear-gradient(90deg,rgba(79,142,255,.3) 1px,transparent 1px);background-size:60px 60px;pointer-events:none}
/* ===== Components ===== */
.scene{position:fixed;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;z-index:10;opacity:0;pointer-events:none}
.pain-card{position:absolute;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);border-radius:10px;padding:16px 20px;backdrop-filter:blur(8px);opacity:0}
.pain-card .icon{font-size:24px;margin-bottom:8px}
.pain-card .label{font-size:13px;color:rgba(255,255,255,.5);line-height:1.5}
.pain-card.error{border-color:rgba(255,80,80,.15);background:rgba(255,50,50,.04)}
.pain-card.error .label{color:rgba(255,120,120,.6)}
.pain-card.warn{border-color:rgba(255,180,50,.15);background:rgba(255,160,30,.04)}
.pain-card.warn .label{color:rgba(255,180,80,.6)}
.counter-box{display:inline-flex;flex-direction:column;align-items:center;gap:4px;opacity:0}
.mock-editor{position:relative;width:min(900px,85vw);height:min(480px,65vh);background:rgba(10,10,18,.85);border:1px solid rgba(255,255,255,.06);border-radius:12px;overflow:hidden;opacity:0}
.mock-sidebar{position:absolute;left:0;top:0;bottom:0;width:180px;background:rgba(255,255,255,.02);border-right:1px solid rgba(255,255,255,.05)}
.mock-sidebar .file{padding:6px 14px;font-size:11px;color:rgba(255,255,255,.25);border-left:2px solid transparent}
.mock-sidebar .file.active{color:rgba(79,142,255,.7);border-left-color:#4f8eff;background:rgba(79,142,255,.04)}
.mock-main{position:absolute;left:180px;top:0;right:280px;bottom:0;padding:24px 30px}
.mock-main .line{height:18px;margin-bottom:6px;border-radius:3px;opacity:.12}
.mock-main .line.text{background:rgba(255,255,255,.5);width:80%}
.mock-main .line.heading{background:rgba(79,142,255,.5);width:45%;height:22px}
.mock-main .line.short{width:55%}
.mock-main .diff-add{background:rgba(34,197,94,.12);border-left:2px solid rgba(34,197,94,.4);padding:2px 8px;margin:4px 0;border-radius:3px;font-size:11px;color:rgba(34,197,94,.6);opacity:0}
.mock-chat{position:absolute;right:0;top:0;bottom:0;width:280px;background:rgba(255,255,255,.015);border-left:1px solid rgba(255,255,255,.05);padding:16px;display:flex;flex-direction:column;gap:8px}
.mock-chat .msg{padding:8px 12px;border-radius:8px;font-size:11px;line-height:1.5;opacity:0}
.mock-chat .msg.user{background:rgba(79,142,255,.08);color:rgba(79,142,255,.7)}
.mock-chat .msg.ai{background:rgba(255,255,255,.04);color:rgba(255,255,255,.4)}
.mock-chat .typing{font-size:11px;color:rgba(79,142,255,.4);opacity:0}
.mock-chat .typing::after{content:'...';animation:dots 1.2s infinite}
@keyframes dots{0%,20%{content:'.'}40%{content:'..'}60%,100%{content:'...'}}
.orbit-ring{position:absolute;border-radius:50%;border:1px solid rgba(79,142,255,.06);opacity:0}
.shockwave{position:fixed;border-radius:50%;border:2px solid rgba(79,142,255,.4);pointer-events:none;z-index:15}
.char-split{display:inline-flex;overflow:hidden}
.char-split .char{display:inline-block;opacity:0;transform:translateY(100%) rotateX(-90deg);transform-origin:bottom center}
.shimmer-text{background:linear-gradient(90deg,#4f8eff 0%,#a855f7 25%,#ff6b4a 50%,#a855f7 75%,#4f8eff 100%);background-size:200% 100%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;animation:shimmer 3s linear infinite}
@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
.text-glow{animation:textGlow 2s ease-in-out infinite}
@keyframes textGlow{0%,100%{text-shadow:0 0 10px rgba(79,142,255,0)}50%{text-shadow:0 0 20px rgba(79,142,255,.3),0 0 40px rgba(168,85,247,.15)}}
.stat-breathe{animation:statBreathe 2s ease-in-out infinite}
@keyframes statBreathe{0%,100%{filter:brightness(1)}50%{filter:brightness(1.15)}}
.glow-border{position:relative;overflow:visible}
.glow-border::before{content:'';position:absolute;inset:-2px;border-radius:inherit;background:linear-gradient(90deg,#4f8eff,#a855f7,#ff6b4a,#4f8eff);background-size:300% 100%;animation:borderGlow 3s linear infinite;z-index:-1;opacity:0;transition:opacity 0.5s}
.glow-border.active::before{opacity:1}
@keyframes borderGlow{0%{background-position:0% 50%}100%{background-position:300% 50%}}
.camera-drift{animation:cameraDrift 8s ease-in-out infinite}
@keyframes cameraDrift{0%,100%{transform:translate(0) rotate(0deg)}25%{transform:translate(2px,-1px) rotate(0.15deg)}50%{transform:translate(-1px,2px) rotate(-0.1deg)}75%{transform:translate(1px,-1px) rotate(0.1deg)}}
</style>
</head>
<body>
<!-- Loading -->
<div id="loader"><div class="ring"></div><div class="txt">LOADING</div></div>

<!-- Background Layers -->
<canvas id="bg"></canvas>
<div id="vignette"></div>
<div id="scanlines"></div>
<div id="gradBg"></div>
<div id="heroGlow"></div>
<div id="beatPulse"></div>
<div id="whiteFlash"></div>
<div id="morphOverlay"></div>
<div id="zoomLines"></div>
<div id="hexFlash"></div>
<div id="neonLine1"></div>
<div id="neonLine2"></div>
<div id="glowOrb1"></div>
<div id="glowOrb2"></div>
<div class="spotlight" id="spotlight"></div>
<div class="error-flash" id="errorFlash"></div>

<!-- Progress & Controls -->
<div id="progressWrap"><div id="progressBar"></div></div>
<div id="timeCode">00:00 / {{TOTAL_TIME}}</div>
<div id="controls">
  <button id="playBtn">播放</button>
  <button id="pauseBtn">暂停</button>
  <button id="restartBtn">重播</button>
</div>

<!-- Replay Overlay -->
<div id="replayOverlay">
  <div class="hero-line"><span>演示结束</span></div>
  <button id="replayBtn">再次观看</button>
</div>

<!-- ========== SCENES ========== -->
{{SCENES_HTML}}

<!-- ========== JAVASCRIPT ===================
<script>
// ===== Global Variables =====
const W = window.innerWidth, H = window.innerHeight;
const DURATION = {{DURATION}};
let tl, ctx;
const particles = [], bursts = [];
let ambientFloatAnims = [];

// ===== Canvas Background =====
function initCanvas() {
  const canvas = document.getElementById('bg');
  ctx = canvas.getContext('2d');
  canvas.width = W;
  canvas.height = H;
  initParticles();
  animateParticles();
}

class Particle {
  constructor(layer) {
    this.layer = layer;
    this.reset();
  }
  reset() {
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.r = Math.random() * 1.5 + 0.5;
    this.alpha = Math.random() * 0.5 + 0.3;
    this.vx = (Math.random() - 0.5) * 0.3;
    this.vy = (Math.random() - 0.5) * 0.3;
    this.pulse = Math.random() * Math.PI * 2;
    this.pulseSpeed = 0.02 + Math.random() * 0.02;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.pulse += this.pulseSpeed;
    if (this.x < -10 || this.x > W + 10 || this.y < -10 || this.y > H + 10) this.reset();
  }
  draw() {
    const a = this.alpha * (0.7 + 0.3 * Math.sin(this.pulse));
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    const color = this.layer === 0 ? '79,142,255' : this.layer === 1 ? '168,85,247' : '255,107,74';
    ctx.fillStyle = 'rgba(' + color + ',' + a + ')';
    ctx.fill();
  }
}

function initParticles() {
  for (let i = 0; i < 40; i++) particles.push(new Particle(0));
  for (let i = 0; i < 30; i++) particles.push(new Particle(1));
  for (let i = 0; i < 25; i++) particles.push(new Particle(2));
}

function animateParticles() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => { p.update(); p.draw(); });
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      if (particles[i].layer !== particles[j].layer) continue;
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = dx * dx + dy * dy;
      if (dist < 12000) {
        const a = Math.max(0, (1 - dist / 12000) * 0.06);
        const color = particles[i].layer === 0 ? '79,142,255' : particles[i].layer === 1 ? '168,85,247' : '255,107,74';
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = 'rgba(' + color + ',' + a + ')';
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
  for (let i = bursts.length - 1; i >= 0; i--) {
    const b = bursts[i];
    b.x += b.vx; b.y += b.vy; b.vx *= 0.97; b.vy *= 0.97;
    b.life -= b.decay;
    if (b.life <= 0) { bursts.splice(i, 1); continue; }
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r * b.life, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(' + b.color + ',' + (b.life * 0.6) + ')'; ctx.fill();
  }
  requestAnimationFrame(animateParticles);
}

// ===== Effects =====
function particleBurst(x, y, count = 20, color = '79,142,255') {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 3 + 1;
    bursts.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, r: Math.random() * 2 + 0.5, life: 1, decay: Math.random() * 0.02 + 0.01, color });
  }
}

function epicBurst(x, y, count = 50, color = '79,142,255') {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 6 + 2;
    bursts.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 1, r: Math.random() * 3 + 1, life: 1.5, decay: Math.random() * 0.012 + 0.005, color, gravity: 0.03, trail: true });
  }
}

function shockwave(x, y, maxSize = 400, color = '79,142,255', dur = 0.8) {
  const el = document.createElement('div');
  el.className = 'shockwave';
  el.style.left = x + 'px'; el.style.top = y + 'px';
  el.style.borderColor = 'rgba(' + color + ',0.4)';
  document.body.appendChild(el);
  gsap.fromTo(el, { width: 0, height: 0, marginLeft: 0, marginTop: 0, opacity: 1 }, {
    width: maxSize, height: maxSize, marginLeft: -maxSize / 2, marginTop: -maxSize / 2, opacity: 0, duration: dur, ease: 'power2.out', onComplete: () => el.remove()
  });
}

function multiShockwave(x, y, count = 3, maxSize = 500, color = '79,142,255') {
  for (let i = 0; i < count; i++) {
    setTimeout(() => shockwave(x, y, maxSize - i * 80, color, 0.8 + i * 0.15), i * 100);
  }
}

function energyRing(x, y, maxR = 300, color = '79,142,255', dur = 1) {
  const el = document.createElement('div');
  el.className = 'shockwave';
  el.style.left = x + 'px'; el.style.top = y + 'px';
  el.style.borderWidth = '3px';
  el.style.borderColor = 'rgba(' + color + ',0.5)';
  document.body.appendChild(el);
  gsap.fromTo(el, { width: 0, height: 0, marginLeft: 0, marginTop: 0, opacity: 0.8 }, {
    width: maxR, height: maxR, marginLeft: -maxR / 2, marginTop: -maxR / 2, opacity: 0, duration: dur, ease: 'expo.out', onComplete: () => el.remove()
  });
}

function pulseRing(x, y, maxR = 300, color = '79,142,255', dur = 1) {
  energyRing(x, y, maxR, color, dur);
}

function neonLineDraw(id, dur = 0.4) {
  const el = document.querySelector(id);
  if (!el) return;
  gsap.fromTo(el, { scaleX: 0, opacity: 1 }, { scaleX: 1, opacity: 0, duration: dur, ease: 'power2.out' });
}

function charSplitReveal(el, dur = 0.8, stagger = 0.03) {
  const element = typeof el === 'string' ? document.querySelector(el) : el;
  if (!element) return;
  const text = element.textContent;
  element.innerHTML = '';
  element.className = 'char-split';
  text.split('').forEach((char, i) => {
    const span = document.createElement('span');
    span.className = 'char';
    span.textContent = char === ' ' ? '\\u00A0' : char;
    element.appendChild(span);
  });
  gsap.to(element.querySelectorAll('.char'), { opacity: 1, y: 0, rotateX: 0, duration: dur, stagger: stagger, ease: 'expo.out' });
}

function typewrite(el, text, speed = 0.04) {
  const element = typeof el === 'string' ? document.querySelector(el) : el;
  if (!element) return;
  element.textContent = '';
  let i = 0;
  const timer = setInterval(() => {
    if (i < text.length) { element.textContent += text.charAt(i); i++; } else { clearInterval(timer); }
  }, speed * 1000);
}

function countUp(el, from, to, duration = 0.8, suffix = '', prefix = '') {
  const element = typeof el === 'string' ? document.querySelector(el) : el;
  if (!element) return;
  gsap.to({ val: from }, { val: to, duration: duration, ease: 'power2.out', onUpdate: function() {
    element.textContent = prefix + Math.round(this.targets()[0].val) + suffix;
  }});
}

function statBreathe(el) {
  const element = typeof el === 'string' ? document.querySelector(el) : el;
  if (!element) return;
  element.classList.add('stat-breathe');
}

function screenShake(dur = 0.3) {
  gsap.fromTo('body', { x: 0, y: 0 }, { x: '+=4', y: '+=2', duration: dur / 10, repeat: 9, yoyo: true, ease: 'power1.inOut', onComplete: () => gsap.set('body', { x: 0, y: 0 }) });
}

function whiteFlash(dur = 0.3) {
  gsap.fromTo('#whiteFlash', { opacity: 1 }, { opacity: 0, duration: dur, ease: 'power2.out' });
}

function moveSpotlight(x, y, dur = 0.3) {
  gsap.to('#spotlight', { left: x, top: y, x: '-50%', y: '-50%', opacity: 1, duration: dur, ease: 'power2.out' });
}

function hideSpotlight() {
  gsap.to('#spotlight', { opacity: 0, duration: 0.2 });
}

function lightBeams(count = 4, dur = 1, color = '79,142,255') {
  for (let i = 0; i < count; i++) {
    const beam = document.createElement('div');
    beam.className = 'light-beam';
    beam.style.left = (20 + i * 20) + '%';
    beam.style.background = 'linear-gradient(to bottom,transparent,rgba(' + color + ',.15),rgba(168,85,247,.1),transparent)';
    document.body.appendChild(beam);
    gsap.fromTo(beam, { opacity: 0 }, { opacity: 1, duration: dur * 0.5, yoyo: true, repeat: 1, ease: 'power1.inOut', onComplete: () => beam.remove() });
  }
}

function drawZoomLines(dur = 0.5) {
  const container = document.getElementById('zoomLines');
  for (let i = 0; i < 12; i++) {
    const line = document.createElement('div');
    const angle = (i / 12) * Math.PI * 2;
    const length = Math.sqrt(W * W + H * H) / 2;
    line.style.cssText = 'position:fixed;left:50%;top:50%;width:2px;height:' + length + 'px;background:linear-gradient(to bottom,rgba(79,142,255,.3),transparent);transform-origin:top center;transform:rotate(' + (angle * 180 / Math.PI) + 'rad);opacity:0';
    container.appendChild(line);
    gsap.to(line, { opacity: 0.6, duration: dur * 0.3, yoyo: true, repeat: 1, ease: 'power1.out', onComplete: () => line.remove() });
  }
  gsap.to(container, { opacity: 1, duration: dur * 0.2, yoyo: true, repeat: 1 });
}

function hexFlash(dur = 0.4) {
  const el = document.getElementById('hexFlash');
  gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: dur * 0.3, yoyo: true, repeat: 1 });
}

function cometShower(count = 8) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const comet = document.createElement('div');
      comet.className = 'comet';
      comet.style.cssText = 'position:fixed;color:#4f8eff;width:4px;height:4px;border-radius:50%;';
      document.body.appendChild(comet);
      gsap.fromTo(comet, { left: Math.random() * W + 'px', top: '-20px' }, {
        left: Math.random() * W + 'px', top: H + 100 + 'px', duration: 1.5 + Math.random(), ease: 'power1.in', onComplete: () => comet.remove()
      });
    }, i * 150);
  }
}

function glowOrbsOn() {
  gsap.to('#glowOrb1', { opacity: 0.6, scale: 1, duration: 2, ease: 'power2.out' });
  gsap.to('#glowOrb2', { opacity: 0.5, scale: 1, duration: 2, ease: 'power2.out' });
}

function glowOrbsOff() {
  gsap.to('#glowOrb1', { opacity: 0, scale: 0.5, duration: 1 });
  gsap.to('#glowOrb2', { opacity: 0, scale: 0.5, duration: 1 });
}

function setGradient(color, pos) {
  document.getElementById('gradBg').style.background = 'radial-gradient(ellipse at ' + pos + ',' + color + ',transparent 60%)';
}

function vignetteIntense(enable) {
  const el = document.getElementById('vignette');
  if (enable) el.classList.add('vignette-intense');
  else el.classList.remove('vignette-intense');
}

function morphTransition(dur = 0.6) {
  const el = document.getElementById('morphOverlay');
  gsap.fromTo(el, { clipPath: 'circle(0% at 50% 50%)', opacity: 1 }, { clipPath: 'circle(75% at 50% 50%)', opacity: 0, duration: dur, ease: 'expo.inOut' });
}

function slideInScene(id, dir, dur) {
  const from = { x: dir === 'left' ? -50 : dir === 'right' ? 50 : 0, y: dir === 'up' ? 50 : dir === 'down' ? -50 : 0, opacity: 0 };
  gsap.fromTo(id, from, { x: 0, y: 0, opacity: 1, duration: dur, ease: 'expo.out' });
}

function startAmbientFloat() {
  ambientFloatAnims.forEach(anim => anim.kill());
  document.querySelectorAll('.float-dot, .float-ring, .float-cross, .float-line').forEach((el, i) => {
    ambientFloatAnims.push(gsap.to(el, { x: '+=3', y: '+=-4', duration: 3 + Math.random() * 2, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: Math.random() }));
  });
}

function cameraDriftOn(id) {
  const el = document.querySelector(id);
  if (el) el.classList.add('camera-drift');
}

function cameraDriftOff(id) {
  const el = document.querySelector(id);
  if (el) el.classList.remove('camera-drift');
}

function glitchOn(el) {
  const element = typeof el === 'string' ? document.querySelector(el) : el;
  if (element) element.classList.add('glitch');
}

function glitchOff(el) {
  const element = typeof el === 'string' ? document.querySelector(el) : el;
  if (element) element.classList.remove('glitch');
}

function wipeReveal(el, delay) {
  const element = typeof el === 'string' ? document.getElementById(el) : el;
  if (!element) return;
  element.classList.add('wipe-reveal');
  setTimeout(() => element.classList.add('revealed'), delay * 1000);
}

function flashStreak() {
  const streak = document.createElement('div');
  streak.style.cssText = 'position:fixed;inset:0;z-index:3;pointer-events:none;opacity:0;background:linear-gradient(90deg,transparent 0%,rgba(79,142,255,.08) 40%,rgba(168,85,247,.06) 60%,transparent 100%);';
  document.body.appendChild(streak);
  gsap.fromTo(streak, { opacity: 1 }, { opacity: 0, duration: 0.15, yoyo: true, repeat: 1, ease: 'power2.inOut', onComplete: () => streak.remove() });
}

// ===== Scene Helpers =====
function showScene(id, dur) { return gsap.to(id, { opacity: 1, duration: dur, ease: 'power2.out' }); }
function hideScene(id, dur) { return gsap.to(id, { opacity: 0, duration: dur, ease: 'power2.in' }); }
function lineReveal(el, dur, delay) { return gsap.fromTo(el, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: dur, delay, ease: 'expo.out' }); }
function fadeUp(el, dur, delay, y = 20) { return gsap.fromTo(el, { y, opacity: 0 }, { y: 0, opacity: 1, duration: dur, delay, ease: 'expo.out' }); }
function scaleIn(el, dur, delay) { return gsap.fromTo(el, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: dur, delay, ease: 'back.out(1.4)' }); }

// ===== Init =====
function init() {
  initCanvas();
  tl = gsap.timeline({ paused: true });

  // Progress
  tl.to('#progressBar', { width: '100%', duration: DURATION, ease: 'none' }, 0);

  // Time code
  const timeCodeEl = document.getElementById('timeCode');
  gsap.ticker.add(() => {
    const t = tl.time(), m = Math.floor(t / 60), s = Math.floor(t % 60);
    const tm = Math.floor(DURATION / 60), ts = Math.floor(DURATION % 60);
    timeCodeEl.textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0') + ' / ' + String(tm).padStart(2, '0') + ':' + String(ts).padStart(2, '0');
  });

  // Controls
  document.getElementById('playBtn').onclick = () => tl.play();
  document.getElementById('pauseBtn').onclick = () => tl.pause();
  document.getElementById('restartBtn').onclick = () => { tl.restart(); document.getElementById('replayOverlay').style.display = 'none'; };
  document.getElementById('replayBtn').onclick = () => { tl.restart(); document.getElementById('replayOverlay').style.display = 'none'; };

  // Timeline
  {{TIMELINE_CODE}}

  // Start
  setTimeout(() => {
    document.getElementById('loader').style.opacity = '0';
    setTimeout(() => { document.getElementById('loader').style.display = 'none'; tl.play(); }, 600);
  }, 1000);
}

document.addEventListener('DOMContentLoaded', init);
</script>
</body>
</html>`;

// ===== 生成器类 =====
export class PresentationGenerator {
  constructor(config) {
    this.config = {
      title: '演示文稿',
      output: 'presentation.html',
      ...config
    };
    this.scenes = [];
  }

  // 添加场景
  addScene(sceneConfig) {
    const index = this.scenes.length;
    const startTime = index > 0 ? this.scenes[index - 1].endTime : 0;

    const scene = new SceneBuilder({
      ...sceneConfig,
      index,
      startTime
    }).setTime(index, startTime);

    this.scenes.push(scene.config);
    return this;
  }

  // 生成完整 HTML
  generate() {
    const duration = this.scenes.reduce((sum, s) => sum + s.duration, 0);

    // 生成场景 HTML
    const scenesHTML = this.scenes.map(scene => {
      const template = SceneTemplates[scene.type];
      return template ? template.html(scene) : '';
    }).join('\n');

    // 生成时间线代码
    const timelineCode = this.scenes.map(scene => {
      const template = SceneTemplates[scene.type];
      return template ? template.timeline(scene) : '';
    }).join('\n');

    return DEFAULT_TEMPLATE
      .replace(/\{\{TITLE\}\}/g, this.config.title)
      .replace(/\{\{DURATION\}\}/g, duration)
      .replace(/\{\{TOTAL_TIME\}\}/g, this.formatTime(duration))
      .replace(/\{\{SCENES_HTML\}\}/g, scenesHTML)
      .replace(/\{\{TIMELINE_CODE\}\}/g, timelineCode);
  }

  // 保存到文件
  save(filePath) {
    const html = this.generate();
    fs.writeFileSync(filePath, html, 'utf-8');
    return filePath;
  }

  // 格式化时间
  formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }
}

// ===== 快捷创建函数 =====
export function createPresentation(config) {
  const gen = new PresentationGenerator(config);

  // 添加场景
  (config.scenes || []).forEach(scene => {
    gen.addScene(scene);
  });

  return gen;
}

export function generateHTML(config) {
  const gen = createPresentation(config);
  return gen.generate();
}

export function savePresentation(config, outputPath) {
  const gen = createPresentation(config);
  return gen.save(outputPath);
}
