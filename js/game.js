/* ===================================================================
   GAME.JS — JUNO Cosmic Muon Defender Mini-Game
   An Easter egg arcade game hidden in the JUNO highlight card.
   =================================================================== */

(function () {
  'use strict';

  /* ── Constants ── */
  const GAME_DURATION = 60;       // seconds
  const MAX_LIVES = 3;
  const MAX_MUONS = 30;
  const SPAWN_INTERVAL_START = 900;  // ms between spawns at start
  const SPAWN_INTERVAL_END = 300;    // ms between spawns at end
  const MUON_BASE_SPEED = 1.2;
  const MUON_SPEED_INCREASE = 0.8;   // additional speed by end of game
  const MUON_RADIUS = 8;
  const MUON_HIT_RADIUS = 28;        // generous click target
  const MUON_HIT_RADIUS_TOUCH = 42;  // even bigger for touch
  const JUNO_RADIUS = 30;
  const PARTICLE_COUNT = 8;          // explosion particles per hit

  /* ── Colour Palette (matches site theme) ── */
  const COLORS = {
    junoCoreStart: '#60a5fa',
    junoCoreEnd: '#a78bfa',
    junoGlow: 'rgba(96, 165, 250, 0.25)',
    muonSlow: '#ff6b6b',
    muonMedium: '#ffa94d',
    muonFast: '#ffd43b',
    trail: 'rgba(255, 107, 107, 0.3)',
    explosion: ['#60a5fa', '#a78bfa', '#ffd43b', '#ff6b6b', '#4ade80'],
    hudBg: 'rgba(10, 14, 23, 0.7)',
    textPrimary: '#f1f5f9',
    textAccent: '#60a5fa',
    textMuted: '#94a3b8',
    screenOverlay: 'rgba(10, 14, 23, 0.88)',
    btnBg: '#60a5fa',
    btnText: '#0a0e17',
    liveFull: '#4ade80',
    liveEmpty: '#374151',
  };

  /* ── State ── */
  let canvas, ctx;
  let gameState = 'idle'; // idle | start | playing | over
  let score = 0;
  let lives = MAX_LIVES;
  let timeLeft = GAME_DURATION;
  let muons = [];
  let particles = [];  // explosion particles
  let spawnTimer = 0;
  let lastTime = 0;
  let animFrameId = null;
  let shakeAmount = 0;
  let highScore = parseInt(localStorage.getItem('junoHighScore') || '0', 10);
  let isTouchDevice = false;
  let gameOverReason = 'time'; // 'time' or 'lives'

  /* ── Wrapper & Card references ── */
  let wrapper, card, closeBtn;

  /* ── Helpers ── */
  function t(key) {
    return (window.i18n && window.i18n.t) ? window.i18n.t(key) : key;
  }

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function dist(x1, y1, x2, y2) {
    return Math.hypot(x2 - x1, y2 - y1);
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  // Display-space dimensions (logical, not physical pixels)
  function displayW() {
    return canvas._displayW || (canvas.width / (window.devicePixelRatio || 1));
  }
  function displayH() {
    return canvas._displayH || (canvas.height / (window.devicePixelRatio || 1));
  }

  /* ── Muon Factory ── */
  function createMuon() {
    const W = displayW();
    const H = displayH();
    const cx = W / 2;
    const cy = H / 2;

    // Spawn from random edge
    let sx, sy;
    const edge = Math.floor(Math.random() * 4);
    switch (edge) {
      case 0: sx = rand(0, W); sy = -MUON_RADIUS; break;       // top
      case 1: sx = W + MUON_RADIUS; sy = rand(0, H); break;    // right
      case 2: sx = rand(0, W); sy = H + MUON_RADIUS; break;    // bottom
      case 3: sx = -MUON_RADIUS; sy = rand(0, H); break;       // left
    }

    const progress = 1 - (timeLeft / GAME_DURATION);
    const speed = MUON_BASE_SPEED + MUON_SPEED_INCREASE * progress;
    const angle = Math.atan2(cy - sy, cx - sx);
    // Add slight randomness to trajectory
    const jitter = rand(-0.25, 0.25);

    return {
      x: sx,
      y: sy,
      vx: Math.cos(angle + jitter) * speed,
      vy: Math.sin(angle + jitter) * speed,
      speed: speed,
      radius: isTouchDevice ? MUON_RADIUS * 1.3 : MUON_RADIUS,
      trail: [],
      alive: true,
    };
  }

  /* ── Explosion Particles ── */
  function spawnExplosion(x, y) {
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const angle = (Math.PI * 2 / PARTICLE_COUNT) * i + rand(-0.3, 0.3);
      const speed = rand(2, 5);
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1.0,
        decay: rand(0.02, 0.05),
        color: COLORS.explosion[Math.floor(rand(0, COLORS.explosion.length))],
        radius: rand(2, 5),
      });
    }
  }

  /* ── Drawing ── */
  function drawJuno() {
    const cx = displayW() / 2;
    const cy = displayH() / 2;
    const r = JUNO_RADIUS;

    // Outer glow
    const glow = ctx.createRadialGradient(cx, cy, r * 0.5, cx, cy, r * 2.5);
    glow.addColorStop(0, COLORS.junoGlow);
    glow.addColorStop(1, 'transparent');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Outer ring
    ctx.strokeStyle = 'rgba(96, 165, 250, 0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r + 6, 0, Math.PI * 2);
    ctx.stroke();

    // Main sphere
    const grad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
    grad.addColorStop(0, '#93c5fd');
    grad.addColorStop(0.5, COLORS.junoCoreStart);
    grad.addColorStop(1, COLORS.junoCoreEnd);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    // Highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.beginPath();
    ctx.arc(cx - r * 0.25, cy - r * 0.25, r * 0.45, 0, Math.PI * 2);
    ctx.fill();

    // Label
    ctx.fillStyle = COLORS.textPrimary;
    ctx.font = `bold ${Math.max(11, r * 0.45)}px 'Space Grotesk', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('JUNO', cx, cy);
  }

  function drawMuon(m) {
    // Trail
    ctx.lineWidth = m.radius * 0.6;
    for (let i = 1; i < m.trail.length; i++) {
      const alpha = (i / m.trail.length) * 0.4;
      ctx.strokeStyle = getMuonColor(m.speed, alpha);
      ctx.beginPath();
      ctx.moveTo(m.trail[i - 1].x, m.trail[i - 1].y);
      ctx.lineTo(m.trail[i].x, m.trail[i].y);
      ctx.stroke();
    }

    // Muon body
    const bodyGrad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.radius);
    bodyGrad.addColorStop(0, '#ffffff');
    bodyGrad.addColorStop(0.4, getMuonColor(m.speed, 1));
    bodyGrad.addColorStop(1, getMuonColor(m.speed, 0));
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
    ctx.fill();
  }

  function getMuonColor(speed, alpha) {
    const maxSpeed = MUON_BASE_SPEED + MUON_SPEED_INCREASE;
    const ratio = (speed - MUON_BASE_SPEED) / MUON_SPEED_INCREASE;
    let r, g, b;
    if (ratio < 0.5) {
      // red → orange
      r = 255; g = Math.floor(107 + ratio * 2 * 62); b = Math.floor(107 - ratio * 2 * 107);
    } else {
      // orange → yellow
      r = 255; g = Math.floor(169 + (ratio - 0.5) * 2 * 43); b = Math.floor((ratio - 0.5) * 2 * 59);
    }
    return `rgba(${r},${g},${b},${alpha})`;
  }

  function drawParticles() {
    particles.forEach(p => {
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius * p.life, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  function drawHUD() {
    const pad = 12;
    const W = displayW();

    // Background strip
    ctx.fillStyle = COLORS.hudBg;
    ctx.fillRect(0, 0, W, 38);

    ctx.font = "bold 13px 'Space Grotesk', sans-serif";
    ctx.textBaseline = 'middle';

    // Score (left)
    ctx.fillStyle = COLORS.textMuted;
    ctx.textAlign = 'left';
    ctx.fillText(t('game.score') + ':', pad, 19);
    ctx.fillStyle = COLORS.textAccent;
    ctx.fillText(score, pad + ctx.measureText(t('game.score') + ': ').width, 19);

    // Timer (center)
    ctx.textAlign = 'center';
    ctx.fillStyle = timeLeft <= 10 ? '#ff6b6b' : COLORS.textMuted;
    const mins = Math.floor(timeLeft / 60);
    const secs = Math.floor(timeLeft % 60);
    ctx.fillText(`${mins}:${secs.toString().padStart(2, '0')}`, W / 2, 19);

    // Lives (right)
    ctx.textAlign = 'right';
    for (let i = 0; i < MAX_LIVES; i++) {
      const lx = W - pad - (MAX_LIVES - i - 1) * 22;
      ctx.fillStyle = i < lives ? COLORS.liveFull : COLORS.liveEmpty;
      ctx.fillText('🛡️', lx, 19);
    }
  }

  /* ── Screens ── */
  function drawStartScreen() {
    const W = displayW();
    const H = displayH();

    // Background
    ctx.fillStyle = COLORS.screenOverlay;
    ctx.fillRect(0, 0, W, H);

    // Decorative muon particles in background
    const now = Date.now() / 1000;
    for (let i = 0; i < 12; i++) {
      const angle = (Math.PI * 2 / 12) * i + now * 0.3;
      const r = Math.min(W, H) * 0.35;
      const px = W / 2 + Math.cos(angle) * r;
      const py = H / 2 + Math.sin(angle) * r;
      const alpha = 0.15 + Math.sin(now * 2 + i) * 0.1;
      ctx.fillStyle = `rgba(96, 165, 250, ${alpha})`;
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Title
    ctx.fillStyle = COLORS.textPrimary;
    ctx.font = "bold 22px 'Space Grotesk', sans-serif";
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(t('game.title'), W / 2, H * 0.28);

    // Subtitle
    ctx.fillStyle = COLORS.textMuted;
    ctx.font = "14px 'Inter', sans-serif";
    const introLines = t('game.intro').split('\n');
    introLines.forEach((line, i) => {
      ctx.fillText(line, W / 2, H * 0.42 + i * 22);
    });

    // Controls hint
    ctx.fillStyle = COLORS.textMuted;
    ctx.font = "12px 'Inter', sans-serif";
    const controlText = isTouchDevice ? t('game.controls.touch') : t('game.controls.mouse');
    ctx.fillText(controlText, W / 2, H * 0.62);

    // Start button (drawn, click detected in handler)
    drawButton(t('game.start'), W / 2, H * 0.78, 140, 40);
  }

  function drawGameOverScreen() {
    const W = displayW();
    const H = displayH();

    ctx.fillStyle = COLORS.screenOverlay;
    ctx.fillRect(0, 0, W, H);

    // Title
    ctx.fillStyle = COLORS.textPrimary;
    ctx.font = "bold 22px 'Space Grotesk', sans-serif";
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const title = gameOverReason === 'time' ? t('game.over') : t('game.defeated');
    ctx.fillText(title, W / 2, H * 0.2);

    // Final score
    ctx.fillStyle = COLORS.textMuted;
    ctx.font = "14px 'Inter', sans-serif";
    ctx.fillText(t('game.final'), W / 2, H * 0.36);
    ctx.fillStyle = COLORS.textAccent;
    ctx.font = "bold 36px 'Space Grotesk', sans-serif";
    ctx.fillText(score, W / 2, H * 0.48);

    // High score
    ctx.fillStyle = COLORS.textMuted;
    ctx.font = "13px 'Inter', sans-serif";
    ctx.fillText(`${t('game.best')}: ${highScore}`, W / 2, H * 0.6);

    // Buttons
    drawButton(t('game.replay'), W / 2 - 80, H * 0.78, 130, 36);
    drawButton(t('game.close'), W / 2 + 80, H * 0.78, 130, 36, true);
  }

  function drawButton(text, x, y, w, h, outline) {
    const bx = x - w / 2;
    const by = y - h / 2;

    if (outline) {
      ctx.strokeStyle = COLORS.textAccent;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(bx, by, w, h, 8);
      ctx.stroke();
      ctx.fillStyle = COLORS.textAccent;
    } else {
      ctx.fillStyle = COLORS.btnBg;
      ctx.beginPath();
      ctx.roundRect(bx, by, w, h, 8);
      ctx.fill();
      ctx.fillStyle = COLORS.btnText;
    }

    ctx.font = "bold 14px 'Space Grotesk', sans-serif";
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y);
  }

  function isInButton(mx, my, bx, by, bw, bh) {
    return mx >= bx - bw / 2 && mx <= bx + bw / 2 &&
           my >= by - bh / 2 && my <= by + bh / 2;
  }

  /* ── Game Loop ── */
  function update(dt) {
    if (gameState !== 'playing') return;

    // Timer
    timeLeft -= dt;
    if (timeLeft <= 0) {
      timeLeft = 0;
      endGame('time');
      return;
    }

    // Spawn muons
    spawnTimer -= dt * 1000;
    if (spawnTimer <= 0 && muons.length < MAX_MUONS) {
      muons.push(createMuon());
      const progress = 1 - (timeLeft / GAME_DURATION);
      spawnTimer = lerp(SPAWN_INTERVAL_START, SPAWN_INTERVAL_END, progress);
    }

    const cx = displayW() / 2;
    const cy = displayH() / 2;

    // Update muons
    muons.forEach(m => {
      if (!m.alive) return;

      m.x += m.vx;
      m.y += m.vy;

      // Trail
      m.trail.push({ x: m.x, y: m.y });
      if (m.trail.length > 8) m.trail.shift();

      // Hit JUNO?
      if (dist(m.x, m.y, cx, cy) < JUNO_RADIUS + m.radius * 0.5) {
        m.alive = false;
        lives--;
        shakeAmount = 8;
        if (lives <= 0) {
          endGame('lives');
        }
      }
    });

    // Clean dead muons
    muons = muons.filter(m => m.alive);

    // Update explosion particles
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.96;
      p.vy *= 0.96;
      p.life -= p.decay;
    });
    particles = particles.filter(p => p.life > 0);

    // Decay shake
    if (shakeAmount > 0) shakeAmount *= 0.85;
    if (shakeAmount < 0.5) shakeAmount = 0;
  }

  function render() {
    const W = displayW();
    const H = displayH();

    ctx.clearRect(0, 0, W, H);

    // Apply shake
    if (shakeAmount > 0) {
      ctx.save();
      ctx.translate(rand(-shakeAmount, shakeAmount), rand(-shakeAmount, shakeAmount));
    }

    if (gameState === 'playing' || gameState === 'over') {
      // Background subtle gradient
      const bgGrad = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * 0.6);
      bgGrad.addColorStop(0, 'rgba(96, 165, 250, 0.03)');
      bgGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      drawJuno();
      muons.forEach(m => { if (m.alive) drawMuon(m); });
      drawParticles();
    }

    if (shakeAmount > 0) {
      ctx.restore();
    }

    // Overlays
    if (gameState === 'playing') drawHUD();
    if (gameState === 'start') drawStartScreen();
    if (gameState === 'over') drawGameOverScreen();
  }

  function gameLoop(timestamp) {
    if (!lastTime) lastTime = timestamp;
    const dt = Math.min((timestamp - lastTime) / 1000, 0.1); // cap at 100ms
    lastTime = timestamp;

    update(dt);
    render();

    animFrameId = requestAnimationFrame(gameLoop);
  }

  /* ── Game Control ── */
  function startGame() {
    score = 0;
    lives = MAX_LIVES;
    timeLeft = GAME_DURATION;
    muons = [];
    particles = [];
    spawnTimer = 0;
    shakeAmount = 0;
    gameOverReason = 'time';
    gameState = 'playing';
  }

  function endGame(reason) {
    gameState = 'over';
    gameOverReason = reason;
    if (score > highScore) {
      highScore = score;
      localStorage.setItem('junoHighScore', highScore.toString());
    }
  }

  function resetToStart() {
    gameState = 'start';
    muons = [];
    particles = [];
    shakeAmount = 0;
    lastTime = 0;
  }

  /* ── Input Handling ── */
  function getCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    // Game logic uses display (logical) coordinates, not physical pixels,
    // because ctx.scale(dpr) is applied. So we map to display space.
    const displayW = canvas._displayW || rect.width;
    const displayH = canvas._displayH || rect.height;
    const scaleX = displayW / rect.width;
    const scaleY = displayH / rect.height;

    if (e.touches && e.touches.length > 0) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY,
      };
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }

  function handleInteraction(e) {
    e.preventDefault();
    e.stopPropagation();

    const pos = getCanvasCoords(e);
    const W = displayW();
    const H = displayH();

    if (gameState === 'start') {
      // Check start button
      if (isInButton(pos.x, pos.y, W / 2, H * 0.78, 140, 40)) {
        startGame();
      }
      return;
    }

    if (gameState === 'playing') {
      // Try to hit muons (check closest first)
      const hitRadius = isTouchDevice ? MUON_HIT_RADIUS_TOUCH : MUON_HIT_RADIUS;
      let hitIndex = -1;
      let minDist = Infinity;

      muons.forEach((m, i) => {
        if (!m.alive) return;
        const d = dist(pos.x, pos.y, m.x, m.y);
        if (d < hitRadius && d < minDist) {
          minDist = d;
          hitIndex = i;
        }
      });

      if (hitIndex >= 0) {
        const m = muons[hitIndex];
        spawnExplosion(m.x, m.y);
        m.alive = false;
        score++;
      }
      return;
    }

    if (gameState === 'over') {
      // Replay button
      if (isInButton(pos.x, pos.y, W / 2 - 80, H * 0.78, 130, 36)) {
        startGame();
        return;
      }
      // Close button
      if (isInButton(pos.x, pos.y, W / 2 + 80, H * 0.78, 130, 36)) {
        closeGame();
        return;
      }
    }
  }

  /* ── Open / Close ── */
  function openGame() {
    if (!wrapper || !card) return;

    // Detect touch
    isTouchDevice = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;

    card.classList.add('juno-hidden');
    wrapper.classList.add('active');

    // Wait for CSS transition, then init canvas
    setTimeout(() => {
      resizeCanvas();
      resetToStart();
      lastTime = 0;
      if (!animFrameId) animFrameId = requestAnimationFrame(gameLoop);
    }, 350);
  }

  function closeGame() {
    if (!wrapper || !card) return;

    // Stop game loop
    if (animFrameId) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }

    gameState = 'idle';
    muons = [];
    particles = [];

    wrapper.classList.remove('active');
    card.classList.remove('juno-hidden');
  }

  function resizeCanvas() {
    if (!canvas || !wrapper) return;
    const rect = wrapper.getBoundingClientRect();
    // Use devicePixelRatio for crisp rendering
    const dpr = window.devicePixelRatio || 1;
    const displayW = Math.floor(rect.width);
    const displayH = Math.min(320, Math.floor(rect.width * 0.65));

    canvas.style.width = displayW + 'px';
    canvas.style.height = displayH + 'px';
    canvas.width = displayW * dpr;
    canvas.height = displayH * dpr;

    // Reset transform before applying scale to avoid cumulative scaling
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);

    // Store display dimensions for coordinate calculations
    canvas._displayW = displayW;
    canvas._displayH = displayH;
  }

  /* ── Visibility ── */
  function handleVisibility() {
    if (document.hidden && gameState === 'playing') {
      // Pause: we just stop updating by resetting lastTime on resume
      lastTime = 0;
    }
  }

  /* ── Initialization ── */
  function init() {
    card = document.getElementById('juno-card');
    wrapper = document.getElementById('juno-game-wrapper');

    if (!card || !wrapper) return;

    // Create canvas
    canvas = document.createElement('canvas');
    canvas.className = 'juno-game-canvas';
    canvas.id = 'juno-game-canvas';
    wrapper.appendChild(canvas);
    ctx = canvas.getContext('2d');

    // Create close button
    closeBtn = document.createElement('button');
    closeBtn.className = 'juno-game-close';
    closeBtn.innerHTML = '✕';
    closeBtn.setAttribute('aria-label', 'Close game');
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeGame();
    });
    wrapper.appendChild(closeBtn);

    // Create game hint on card
    const hint = document.createElement('div');
    hint.className = 'juno-game-hint';
    hint.setAttribute('data-i18n', 'game.hint');
    hint.textContent = t('game.hint');
    card.appendChild(hint);

    // Card click → open game
    card.addEventListener('click', openGame);
    card.style.cursor = 'pointer';

    // Canvas input
    canvas.addEventListener('click', handleInteraction);
    canvas.addEventListener('touchstart', handleInteraction, { passive: false });

    // Visibility
    document.addEventListener('visibilitychange', handleVisibility);

    // Resize
    window.addEventListener('resize', () => {
      if (gameState !== 'idle') resizeCanvas();
    });

    // Listen for lang changes to update live text
    window.addEventListener('langchange', () => {
      // Update hint text
      if (hint) hint.textContent = t('game.hint');
    });
  }

  // Polyfill roundRect if needed
  if (!CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
      if (typeof r === 'number') r = [r, r, r, r];
      this.moveTo(x + r[0], y);
      this.lineTo(x + w - r[1], y);
      this.quadraticCurveTo(x + w, y, x + w, y + r[1]);
      this.lineTo(x + w, y + h - r[2]);
      this.quadraticCurveTo(x + w, y + h, x + w - r[2], y + h);
      this.lineTo(x + r[3], y + h);
      this.quadraticCurveTo(x, y + h, x, y + h - r[3]);
      this.lineTo(x, y + r[0]);
      this.quadraticCurveTo(x, y, x + r[0], y);
      this.closePath();
      return this;
    };
  }

  /* ── Boot ── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
