/* ===================================================================
   DETECTOR.JS — Interactive Particle Detector Event Display (Hero)
   Authentic JUNO spherical PMT cross-section + cosmic muon tracks,
   Cherenkov photon hits, and magnetic-field curved secondaries.
   Replaces the generic particle spiderweb with real physics flair.
   =================================================================== */

(function () {
  'use strict';

  const canvas = document.getElementById('detector-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const energyOut = document.getElementById('tel-energy');
  const angleOut = document.getElementById('tel-angle');
  const pmtOut = document.getElementById('tel-pmt');

  const reducedMotion = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };

  let W = 400;
  let H = 300;
  let animId = null;
  let lastTime = 0;
  let eventTimer = 0;
  let events = [];

  function getPalette() {
    const style = getComputedStyle(document.documentElement);
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    return {
      bg: style.getPropertyValue('--bg-primary').trim() || (isLight ? '#f7f5f0' : '#0b0c0e'),
      ringOuter: isLight ? 'rgba(20, 22, 25, 0.22)' : 'rgba(255, 255, 255, 0.16)',
      ringInner: isLight ? 'rgba(20, 22, 25, 0.12)' : 'rgba(255, 255, 255, 0.09)',
      axis: isLight ? 'rgba(20, 22, 25, 0.1)' : 'rgba(255, 255, 255, 0.07)',
      accent: style.getPropertyValue('--accent').trim() || (isLight ? '#1d4ed8' : '#38bdf8'),
      warm: style.getPropertyValue('--accent-warm').trim() || (isLight ? '#b45309' : '#e59a38'),
      muted: style.getPropertyValue('--text-muted').trim() || '#6b7280'
    };
  }

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(260, Math.floor(rect.width));
    H = Math.max(200, Math.floor(rect.height));
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reducedMotion.matches) renderFrame();
  }

  /* Spawn a realistic cosmic muon crossing the JUNO central detector */
  function spawnEvent(clickX, clickY) {
    const cx = W / 2;
    const cy = H / 2;
    const R = Math.min(W, H) * 0.39;

    let entryAngle;
    let impactParam;
    if (typeof clickX === 'number' && typeof clickY === 'number') {
      const dx = clickX - cx;
      const dy = clickY - cy;
      entryAngle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.25;
      impactParam = Math.max(-R * 0.65, Math.min(R * 0.65, (Math.random() - 0.5) * R * 0.6));
    } else {
      // Cosmic muons predominantly enter from upper hemisphere
      entryAngle = -Math.PI / 2 + (Math.random() - 0.5) * 1.35;
      impactParam = (Math.random() - 0.5) * R * 1.15;
    }

    const dirX = -Math.cos(entryAngle);
    const dirY = -Math.sin(entryAngle);
    const perpX = -dirY;
    const perpY = dirX;

    // Chord intersection points with outer radius R * 1.12
    const outerR = R * 1.15;
    const halfChord = Math.sqrt(Math.max(100, outerR * outerR - impactParam * impactParam));
    const mx = cx + perpX * impactParam;
    const my = cy + perpY * impactParam;

    const x1 = mx - dirX * halfChord;
    const y1 = my - dirY * halfChord;
    const x2 = mx + dirX * halfChord;
    const y2 = my + dirY * halfChord;

    // Generate PMT hit flashes near track entry/exit & Cherenkov cone
    const hits = [];
    const hitCount = 14 + Math.floor(Math.random() * 14);
    for (let i = 0; i < hitCount; i++) {
      const theta = Math.atan2(y2 - cy, x2 - cx) + (Math.random() - 0.5) * 1.5;
      hits.push({
        angle: theta,
        delay: 0.15 + Math.random() * 0.35,
        intensity: 0.45 + Math.random() * 0.55
      });
    }

    // Secondary delta-ray / curved track in magnetic field
    const tMid = 0.35 + Math.random() * 0.3;
    const vx = x1 + (x2 - x1) * tMid;
    const vy = y1 + (y2 - y1) * tMid;
    const secondary = {
      vx,
      vy,
      angle: Math.atan2(y2 - y1, x2 - x1) + (Math.random() > 0.5 ? 0.55 : -0.55),
      curvature: (Math.random() > 0.5 ? 1 : -1) * (0.018 + Math.random() * 0.018),
      len: 28 + Math.random() * 34
    };

    const energyGeV = (42 + Math.random() * 210).toFixed(1);
    const zenithDeg = Math.abs(Math.round((entryAngle + Math.PI / 2) * (180 / Math.PI)));
    const pmtHits = 1800 + Math.floor(Math.random() * 4400);

    if (energyOut) energyOut.textContent = `${energyGeV} GeV`;
    if (angleOut) angleOut.textContent = `θ = ${zenithDeg}°`;
    if (pmtOut) pmtOut.textContent = `${pmtHits.toLocaleString('en-US')} PE`;

    events.push({
      x1, y1, x2, y2,
      progress: reducedMotion.matches ? 1 : 0,
      age: 0,
      maxAge: 4.8,
      hits,
      secondary
    });

    if (events.length > 4) events.shift();
  }

  function drawDetectorGeometry(pal) {
    const cx = W / 2;
    const cy = H / 2;
    const R = Math.min(W, H) * 0.39;

    // Crosshairs
    ctx.strokeStyle = pal.axis;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - R * 1.28, cy);
    ctx.lineTo(cx + R * 1.28, cy);
    ctx.moveTo(cx, cy - R * 1.22);
    ctx.lineTo(cx, cy + R * 1.22);
    ctx.stroke();

    // Water Pool Veto outer dashed ring
    ctx.save();
    ctx.setLineDash([4, 5]);
    ctx.strokeStyle = pal.ringOuter;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Central Detector Stainless Steel Truss (PMT array perimeter)
    ctx.strokeStyle = pal.ringOuter;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();

    // PMT tick marks around perimeter (36 sectors)
    for (let i = 0; i < 36; i++) {
      const a = (Math.PI * 2 / 36) * i;
      const r1 = R - 3;
      const r2 = R + (i % 3 === 0 ? 5 : 2.5);
      ctx.strokeStyle = i % 9 === 0 ? pal.ringOuter : pal.ringInner;
      ctx.lineWidth = i % 9 === 0 ? 1.2 : 0.8;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
      ctx.stroke();
    }

    // Inner Acrylic Vessel fiducial sphere
    ctx.strokeStyle = pal.ringInner;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 0.68, 0, Math.PI * 2);
    ctx.stroke();

    // Subtle polar labels
    ctx.fillStyle = pal.muted;
    ctx.font = '11px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('0°', cx, cy - R * 1.24);
    ctx.fillText('180°', cx, cy + R * 1.24);
    ctx.textAlign = 'left';
    ctx.fillText('90°', cx + R * 1.2, cy);
    ctx.textAlign = 'right';
    ctx.fillText('270°', cx - R * 1.2, cy);
  }

  function drawEvents(pal) {
    const cx = W / 2;
    const cy = H / 2;
    const R = Math.min(W, H) * 0.39;

    events.forEach(ev => {
      const fade = ev.age < 3.2 ? 1 : Math.max(0, 1 - (ev.age - 3.2) / (ev.maxAge - 3.2));
      const p = ev.progress;
      const curX = ev.x1 + (ev.x2 - ev.x1) * p;
      const curY = ev.y1 + (ev.y2 - ev.y1) * p;

      // Primary cosmic muon track
      ctx.save();
      ctx.globalAlpha = fade * 0.92;
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ev.x1, ev.y1);
      ctx.lineTo(curX, curY);
      ctx.stroke();

      // Leading particle head while traversing
      if (p < 1) {
        ctx.fillStyle = pal.warm;
        ctx.beginPath();
        ctx.arc(curX, curY, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Curved secondary delta-electron track (magnetic/scattering arc)
      if (p > 0.45) {
        const s = ev.secondary;
        const sp = Math.min(1, (p - 0.45) / 0.55);
        ctx.strokeStyle = pal.warm;
        ctx.lineWidth = 1.3;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        let px = s.vx;
        let py = s.vy;
        let ang = s.angle;
        ctx.moveTo(px, py);
        const steps = Math.floor(20 * sp);
        const stepLen = s.len / 20;
        for (let k = 0; k < steps; k++) {
          ang += s.curvature * stepLen;
          px += Math.cos(ang) * stepLen;
          py += Math.sin(ang) * stepLen;
          ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Cherenkov PMT perimeter hits
      ev.hits.forEach(h => {
        if (ev.age < h.delay) return;
        const hx = cx + Math.cos(h.angle) * R;
        const hy = cy + Math.sin(h.angle) * R;
        ctx.globalAlpha = fade * h.intensity * 0.85;
        ctx.fillStyle = h.intensity > 0.78 ? pal.warm : pal.accent;
        ctx.beginPath();
        ctx.arc(hx, hy, 2.2 + h.intensity * 2.1, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();
    });
  }

  function renderFrame() {
    const pal = getPalette();
    ctx.clearRect(0, 0, W, H);
    drawDetectorGeometry(pal);
    drawEvents(pal);
  }

  function tick(ts) {
    if (reducedMotion.matches) {
      animId = null;
      renderFrame();
      return;
    }

    const dt = lastTime ? Math.min((ts - lastTime) / 1000, 0.05) : 1 / 60;
    lastTime = ts;

    eventTimer += dt;
    if (eventTimer >= 2.8) {
      eventTimer = 0;
      spawnEvent();
    }

    events.forEach(ev => {
      ev.age += dt;
      if (ev.progress < 1) {
        ev.progress = Math.min(1, ev.progress + dt * 2.1);
      }
    });
    events = events.filter(ev => ev.age < ev.maxAge);

    renderFrame();
    animId = requestAnimationFrame(tick);
  }

  function start() {
    if (reducedMotion.matches) {
      if (events.length === 0) spawnEvent();
      renderFrame();
      return;
    }
    if (!animId) {
      lastTime = 0;
      animId = requestAnimationFrame(tick);
    }
  }

  function stop() {
    if (animId) {
      cancelAnimationFrame(animId);
      animId = null;
    }
  }

  canvas.addEventListener('click', function (e) {
    const rect = canvas.getBoundingClientRect();
    spawnEvent(e.clientX - rect.left, e.clientY - rect.top);
    eventTimer = 0;
    if (reducedMotion.matches) renderFrame();
  });

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('themechange', renderFrame);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop();
    else start();
  });

  resize();
  spawnEvent();
  start();
})();
