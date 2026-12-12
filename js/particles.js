/* ===================================================================
   PARTICLES.JS — Canvas particle network animation
   Frame-rate independent (60/120/144/240 Hz) & reduced-motion aware
   =================================================================== */

(function () {
  'use strict';

  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: null, y: null };
  let animationId = null;
  let lastTime = 0;

  /* --- Configuration --- */
  const CONFIG = {
    particleCount: 70,
    particleMinRadius: 1,
    particleMaxRadius: 2.5,
    particleSpeed: 0.3,
    connectionDistance: 150,
    particleOpacity: 0.4,
    lineOpacity: 0.08,
    mouseRadius: 200,
    color: '96, 165, 250', /* --accent in RGB */
    responsive: [
      { breakpoint: 480, particleCount: 25, connectionDistance: 100 },
      { breakpoint: 768, particleCount: 40, connectionDistance: 120 }
    ]
  };

  let activeConfig = CONFIG;
  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };

  /* --- Get responsive config (ordered smallest breakpoint first) --- */
  function computeConfig() {
    const width = window.innerWidth;
    for (const bp of CONFIG.responsive) {
      if (width <= bp.breakpoint) {
        return { ...CONFIG, ...bp };
      }
    }
    return CONFIG;
  }

  /* --- Particle class --- */
  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.radius = Math.random() * (CONFIG.particleMaxRadius - CONFIG.particleMinRadius) + CONFIG.particleMinRadius;
      this.vx = (Math.random() - 0.5) * activeConfig.particleSpeed * 2;
      this.vy = (Math.random() - 0.5) * activeConfig.particleSpeed * 2;
      this.opacity = Math.random() * CONFIG.particleOpacity + 0.1;
    }

    update(frameScale) {
      this.x += this.vx * frameScale;
      this.y += this.vy * frameScale;

      /* Bounce cleanly off edges without getting stuck outside */
      if (this.x < 0) {
        this.x = 0;
        this.vx *= -1;
      } else if (this.x > canvas.width) {
        this.x = canvas.width;
        this.vx *= -1;
      }

      if (this.y < 0) {
        this.y = 0;
        this.vy *= -1;
      } else if (this.y > canvas.height) {
        this.y = canvas.height;
        this.vy *= -1;
      }

      /* Subtle mouse interaction */
      if (mouse.x !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < CONFIG.mouseRadius) {
          const force = (CONFIG.mouseRadius - dist) / CONFIG.mouseRadius;
          this.x += dx * force * 0.01 * frameScale;
          this.y += dy * force * 0.01 * frameScale;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${CONFIG.color}, ${this.opacity})`;
      ctx.fill();
    }
  }

  /* --- Initialize particles --- */
  function initParticles() {
    activeConfig = computeConfig();
    particles = [];
    for (let i = 0; i < activeConfig.particleCount; i++) {
      particles.push(new Particle());
    }
  }

  /* --- Draw connections --- */
  function drawConnections() {
    const maxDist = activeConfig.connectionDistance;
    const maxDistSq = maxDist * maxDist;

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const distSq = dx * dx + dy * dy;

        if (distSq < maxDistSq) {
          const dist = Math.sqrt(distSq);
          const opacity = (1 - dist / maxDist) * CONFIG.lineOpacity;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(${CONFIG.color}, ${opacity})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  /* --- Render single frame --- */
  function renderStaticFrame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => p.draw());
    drawConnections();
  }

  /* --- Animation loop --- */
  function animate(timestamp) {
    if (reducedMotionQuery.matches) {
      animationId = null;
      renderStaticFrame();
      return;
    }

    const dt = lastTime ? Math.min((timestamp - lastTime) / 1000, 0.05) : (1 / 60);
    lastTime = timestamp;
    const frameScale = dt * 60;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particles.length; i++) {
      particles[i].update(frameScale);
      particles[i].draw();
    }

    drawConnections();
    animationId = requestAnimationFrame(animate);
  }

  function startAnimation() {
    if (reducedMotionQuery.matches) {
      stopAnimation();
      renderStaticFrame();
      return;
    }
    if (!animationId) {
      lastTime = 0;
      animationId = requestAnimationFrame(animate);
    }
  }

  function stopAnimation() {
    if (animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
  }

  /* --- Resize handler --- */
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
    if (reducedMotionQuery.matches) {
      renderStaticFrame();
    }
  }

  /* --- Mouse tracking --- */
  function handleMouseMove(e) {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }

  function handleMouseLeave() {
    mouse.x = null;
    mouse.y = null;
  }

  /* --- Init --- */
  let resizeTimeout;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(resizeCanvas, 200);
  }, { passive: true });

  window.addEventListener('mousemove', handleMouseMove, { passive: true });
  window.addEventListener('mouseleave', handleMouseLeave, { passive: true });

  if (reducedMotionQuery.addEventListener) {
    reducedMotionQuery.addEventListener('change', startAnimation);
  }

  resizeCanvas();
  startAnimation();

  /* --- Visibility API: pause when tab is not visible --- */
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      stopAnimation();
    } else {
      startAnimation();
    }
  });
})();
