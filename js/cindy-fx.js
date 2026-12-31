/**
 * Cindy.app Exact Scroll & Pointer Motion Engine
 * Replicates:
 * 1. Top 3px scroll progress bar + auto-hide solid navbar
 * 2. 4-Layer Chamfered Ribbon-Split Portal Transition (.hero-portal) originating from .logo-cursor
 * 3. Diagonal marquee velocity skew (--v)
 * 4. Cursor-tracking hero spotlight (--lx/--ly), 3D character parallax (--hx/--hy),
 *    card hover spotlights (--mx/--my), device showcase 3D tilt (--rx/--ry), magnetic buttons (--tx/--ty)
 * 5. Scroll-scrubbed chapter marks (--p), Manifesto SVG morph (--mf), Download giant fill (--fill)
 */

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function initCindyMotion(getPromptText) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced) {
    document.documentElement.classList.add('fx-on');
  }

  const nav = document.getElementById('topNav');
  const heroPin = document.getElementById('heroPin');
  const heroEl = document.getElementById('heroStage');
  const portalEl = document.getElementById('heroPortal');
  const cursorEl = document.getElementById('heroLogoCursor');
  const execEl = document.getElementById('portalExecPct');
  const typedEl = document.getElementById('portalTypedText');
  const manifestoEl = document.getElementById('manifesto');
  const downloadEl = document.getElementById('connect');

  const scrubEls = [...document.querySelectorAll('[data-scrub]')];
  const velocityEls = [...document.querySelectorAll('[data-velocity]')];
  const cinPins = [...document.querySelectorAll('.cin-pin')].map((pin) => {
    const stage = pin.querySelector('.cin-stage');
    return {
      pin,
      stage,
      type: stage?.dataset.cin || '',
      pctEl: stage?.querySelector('[data-cin-pct]') || null,
      fstopEl: stage?.querySelector('[data-fstop]') || null,
      blades: stage ? [...stage.querySelectorAll('.iris-blade')] : [],
      glowRing: stage?.querySelector('[data-iris-ring]') || null,
      slats: stage ? [...stage.querySelectorAll('.slat-bar')] : [],
      rLerp: 0
    };
  });
  const scenePill = document.getElementById('scenePill');
  const scenePillText = document.getElementById('scenePillText');

  // IntersectionObserver for [data-reveal] & .sec-head
  const revealObs = new IntersectionObserver((entries) => {
    for (const ent of entries) {
      if (ent.isIntersecting) {
        ent.target.classList.add('revealed');
        revealObs.unobserve(ent.target);
      }
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('[data-reveal], .sec-head').forEach((el) => revealObs.observe(el));

  // Mouse states (lerped every animation frame for buttery inertia)
  const mouse = {
    hx: 0, hy: 0, thx: 0, thy: 0,
    lx: window.innerWidth * 0.45, ly: window.innerHeight * 0.45,
    tlx: window.innerWidth * 0.45, tly: window.innerHeight * 0.45
  };

  window.addEventListener('pointermove', (e) => {
    const vw = Math.max(window.innerWidth, 1);
    const vh = Math.max(window.innerHeight, 1);
    mouse.thx = (e.clientX / vw) * 2 - 1;
    mouse.thy = (e.clientY / vh) * 2 - 1;
    mouse.tlx = e.clientX;
    mouse.tly = e.clientY;
  }, { passive: true });

  // Spotlight hover cards ([data-spot])
  document.querySelectorAll('[data-spot]').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(1)}px`);
      card.style.setProperty('--my', `${(e.clientY - r.top).toFixed(1)}px`);
      card.setAttribute('data-pointer', 'on');
    }, { passive: true });
    card.addEventListener('pointerleave', () => card.removeAttribute('data-pointer'));
  });

  // 3D Tilt on .device-showcase ([data-tilt])
  document.querySelectorAll('[data-tilt]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const rx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ry = ((e.clientY - r.top) / r.height) * 2 - 1;
      el.style.setProperty('--rx', rx.toFixed(3));
      el.style.setProperty('--ry', ry.toFixed(3));
    }, { passive: true });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--rx', '0');
      el.style.setProperty('--ry', '0');
    });
  });

  // Magnetic buttons ([data-magnetic])
  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      if (reduced || window.innerWidth <= 760) return;
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      btn.style.setProperty('--tx', `${(dx * 0.22).toFixed(1)}px`);
      btn.style.setProperty('--ty', `${(dy * 0.32).toFixed(1)}px`);
    }, { passive: true });
    btn.addEventListener('pointerleave', () => {
      btn.style.setProperty('--tx', '0px');
      btn.style.setProperty('--ty', '0px');
    });
  });

  // Auto-hide / solid navbar & scroll velocity state
  let lastScrollY = window.scrollY;
  let vel = 0;
  let portalLerp = 0;
  let cachedCursorRect = null;

  function measureCursor() {
    if (!cursorEl || !heroEl) return;
    const hRect = heroEl.getBoundingClientRect();
    const cRect = cursorEl.getBoundingClientRect();
    if (cRect.width > 0 && cRect.height > 0) {
      cachedCursorRect = {
        left: cRect.left - hRect.left,
        top: cRect.top - hRect.top,
        right: cRect.right - hRect.left,
        bottom: cRect.bottom - hRect.top,
        width: cRect.width,
        height: cRect.height
      };
    }
  }
  window.addEventListener('resize', () => { cachedCursorRect = null; measureCursor(); }, { passive: true });
  setTimeout(measureCursor, 200);

  function updatePortal(r) {
    if (!portalEl || !heroEl || reduced) return;
    if (!cachedCursorRect) measureCursor();
    const vw = heroEl.clientWidth || window.innerWidth;
    const vh = heroEl.clientHeight || window.innerHeight;
    const b = cachedCursorRect || { left: 480, top: 280, right: 520, bottom: 306, width: 40, height: 26 };

    const active = r > 0.008;
    portalEl.classList.toggle('is-active', active);
    heroEl.style.setProperty('--portal', r.toFixed(4));
    if (!active) return;

    // 1. Horizontal band shoot across viewport (r: 0.02 -> 0.42)
    const tHoriz = Math.pow(smoothstep(0.02, 0.42, r), 1.25);
    const leftPx = lerp(b.left, -72, tHoriz);
    const rightPx = lerp(b.right, vw + 72, tHoriz);

    // 2. Band initial thickness expansion (r: 0.02 -> 0.30)
    const tThick = smoothstep(0.02, 0.30, r);
    const bandH = lerp(b.height, Math.max(2.6 * b.height, 88), tThick);
    const centerY = (b.top + b.bottom) * 0.5;

    // 3. Vertical ribbon pull-apart tearing open full-screen world (r: 0.34 -> 0.86)
    const tVert = Math.pow(smoothstep(0.34, 0.86, r), 1.6);
    const topPx = lerp(centerY - bandH * 0.5, -72, tVert);
    const bottomPx = lerp(centerY + bandH * 0.5, vh + 72, tVert);

    // 4. Chamfer cut & border rim scaling (r: 0.01 -> 0.16)
    const rim = smoothstep(0.01, 0.16, r);
    const curW = Math.max(1, rightPx - leftPx);
    const curH = Math.max(1, bottomPx - topPx);
    const chamfer = rim * Math.min(56, 0.22 * Math.min(curW, curH));

    // Phase A ribbon marquee fade (0.37 -> 0.50) & Phase B world reveal (0.30 -> 0.56)
    const bandOp = smoothstep(0.03, 0.12, r) * (1 - smoothstep(0.37, 0.50, r));
    const worldOp = smoothstep(0.30, 0.54, r);
    const hudOp = smoothstep(0.58, 0.86, r);
    const lockProg = smoothstep(0.36, 0.86, r);
    const lockScale = lerp(1.34, 1.0, lockProg);
    const lockRot = lerp(-4.4, -1.4, lockProg);
    const rowShift = lerp(-14, 16, r);

    portalEl.style.setProperty('--l', `${leftPx.toFixed(1)}px`);
    portalEl.style.setProperty('--r', `${rightPx.toFixed(1)}px`);
    portalEl.style.setProperty('--t', `${topPx.toFixed(1)}px`);
    portalEl.style.setProperty('--b', `${bottomPx.toFixed(1)}px`);
    portalEl.style.setProperty('--c', `${chamfer.toFixed(1)}px`);
    portalEl.style.setProperty('--rim', rim.toFixed(3));
    portalEl.style.setProperty('--bh', `${bandH.toFixed(1)}px`);
    portalEl.style.setProperty('--portal', r.toFixed(4));
    portalEl.style.setProperty('--band-op', bandOp.toFixed(3));
    portalEl.style.setProperty('--world-op', worldOp.toFixed(3));
    portalEl.style.setProperty('--hud-op', hudOp.toFixed(3));
    portalEl.style.setProperty('--lock-scale', lockScale.toFixed(3));
    portalEl.style.setProperty('--lock-rot', `${lockRot.toFixed(2)}deg`);
    portalEl.style.setProperty('--row-shift', `${rowShift.toFixed(2)}vw`);

    // Live EXEC percentage counter
    if (execEl) {
      const pct = String(Math.round(clamp(r * 100, 0, 100))).padStart(3, '0');
      execEl.textContent = `EXEC ${pct}%`;
    }
    // Scroll-scrubbed typewriter prompt across r = 0.44 -> 0.68
    if (typedEl) {
      const fullStr = getPromptText();
      const tp = smoothstep(0.42, 0.68, r);
      const count = Math.round(tp * fullStr.length);
      typedEl.textContent = fullStr.slice(0, count);
    }
  }

  function tick() {
    const sy = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    document.documentElement.style.setProperty('--scroll-progress', clamp(sy / maxScroll, 0, 1).toFixed(4));

    // Navbar solid + auto-hide on scroll down past 240px
    if (nav) {
      nav.classList.toggle('nav-solid', sy > 24);
      const dy = sy - lastScrollY;
      if (sy > 240 && dy > 6) nav.classList.add('nav-hidden');
      else if (dy < -4 || sy <= 240) nav.classList.remove('nav-hidden');
    }

    // Velocity skew for diagonal ribbons
    const delta = clamp((sy - lastScrollY) / 48, -1, 1);
    vel = lerp(vel, delta, 0.18);
    if (Math.abs(vel) < 0.001) vel = 0;
    for (const el of velocityEls) {
      el.style.setProperty('--v', vel.toFixed(3));
    }
    lastScrollY = sy;

    // Lerped hero pointer parallax & spotlight
    mouse.hx = lerp(mouse.hx, mouse.thx, 0.08);
    mouse.hy = lerp(mouse.hy, mouse.thy, 0.08);
    mouse.lx = lerp(mouse.lx, mouse.tlx, 0.16);
    mouse.ly = lerp(mouse.ly, mouse.tly, 0.16);
    if (heroEl) {
      heroEl.style.setProperty('--hx', mouse.hx.toFixed(4));
      heroEl.style.setProperty('--hy', mouse.hy.toFixed(4));
      heroEl.style.setProperty('--lx', `${mouse.lx.toFixed(1)}px`);
      heroEl.style.setProperty('--ly', `${mouse.ly.toFixed(1)}px`);
      heroEl.style.setProperty('--hero-scroll', `${Math.min(sy, 900).toFixed(1)}px`);
    }

    // Hero Ribbon-Split Portal scrub progress
    if (heroPin && heroEl) {
      const pinRect = heroPin.getBoundingClientRect();
      const travel = Math.max(1, heroPin.offsetHeight - heroEl.offsetHeight);
      const rawR = clamp(-pinRect.top / travel, 0, 1);
      portalLerp = lerp(portalLerp, rawR, 0.22);
      if (Math.abs(rawR - portalLerp) < 0.0005) portalLerp = rawR;
      updatePortal(portalLerp);
    }

    // Generic [data-scrub] progress --p (0 when entering bottom -> 1 when leaving top)
    const vh = window.innerHeight;
    for (const el of scrubEls) {
      const r = el.getBoundingClientRect();
      const p = clamp((vh - r.top) / (vh + r.height), 0, 1);
      el.style.setProperty('--p', p.toFixed(4));
    }

    // Red Manifesto SVG morph (serial -> central hub across 0.26 -> 0.56)
    if (manifestoEl) {
      const r = manifestoEl.getBoundingClientRect();
      const p = clamp((vh - r.top) / (vh + r.height), 0, 1);
      const mf = smoothstep(0.24, 0.54, p);
      manifestoEl.style.setProperty('--mf', mf.toFixed(3));
    }

    // Download/Connect giant outline-to-solid scroll fill
    if (downloadEl) {
      const r = downloadEl.getBoundingClientRect();
      const p = clamp((vh - r.top) / (vh * 0.85), 0, 1);
      downloadEl.style.setProperty('--fill', `${Math.round(smoothstep(0.15, 0.78, p) * 100)}%`);
    }

    // 5 Bespoke Cinematic Camera Transitions between sections
    if (!reduced) {
      for (const c of cinPins) {
        if (!c.stage) continue;
        const rect = c.pin.getBoundingClientRect();
        const travel = Math.max(1, c.pin.offsetHeight - c.stage.offsetHeight);
        const raw = clamp(-rect.top / travel, 0, 1);
        c.rLerp = lerp(c.rLerp, raw, 0.24);
        if (Math.abs(raw - c.rLerp) < 0.0006) c.rLerp = raw;
        const r = c.rLerp;
        c.stage.style.setProperty('--r', r.toFixed(4));

        if (c.pctEl) {
          c.pctEl.textContent = `${String(Math.round(r * 100)).padStart(3, '0')}%`;
        }

        if (c.type === 'iris') {
          // True Leica 8-Blade Mechanical Camera Aperture Iris Bloom (pivot pin at (500, -20), R_pin = 520)
          const irisR = Math.pow(smoothstep(0.03, 0.90, r), 1.48);
          const bladeSpread = Math.pow(smoothstep(0.04, 0.92, r), 1.72);
          const alphaDeg = lerp(1.5, 68.0, bladeSpread);
          const alphaRad = (alphaDeg * Math.PI) / 180;
          const apertureR = 520 * Math.sin(alphaRad);
          const fade = smoothstep(0.84, 0.98, r);
          const textOp = smoothstep(0.20, 0.44, r);
          const ringOp = smoothstep(0.04, 0.16, r) * (1 - smoothstep(0.80, 0.95, r));
          c.stage.style.setProperty('--iris-r', irisR.toFixed(4));
          c.stage.style.setProperty('--iris-fade', fade.toFixed(3));
          c.stage.style.setProperty('--iris-text-op', textOp.toFixed(3));
          c.stage.style.setProperty('--iris-ring-op', ringOp.toFixed(3));

          c.blades.forEach((b, idx) => {
            const baseDeg = idx * 45;
            b.setAttribute('transform', `rotate(${baseDeg}, 500, 500) rotate(${(-alphaDeg).toFixed(2)}, 500, -20)`);
          });
          if (c.glowRing) {
            c.glowRing.setAttribute('r', Math.max(10, apertureR).toFixed(1));
            c.glowRing.setAttribute('opacity', ringOp.toFixed(3));
          }
          if (c.fstopEl) {
            const fVal = lerp(16.0, 1.4, smoothstep(0.05, 0.90, r));
            c.fstopEl.textContent = `f/${fVal.toFixed(1)}`;
          }
        } else if (c.type === 'shear') {
          // Diagonal Twin-Blade Laser Shear Wipe (title locks in place at opacity 1)
          const beam = smoothstep(0.02, 0.24, r);
          const pSplit = Math.pow(smoothstep(0.18, 0.88, r), 1.38);
          const textOp = smoothstep(0.24, 0.52, r);
          c.stage.style.setProperty('--shear-beam', beam.toFixed(3));
          c.stage.style.setProperty('--shear-p', pSplit.toFixed(4));
          c.stage.style.setProperty('--shear-text-op', textOp.toFixed(3));
        } else if (c.type === 'slats') {
          // 6-Slat Staggered Venetian Cinema Shutters (title locks in place at opacity 1)
          c.slats.forEach((slat, i) => {
            const s0 = i * 0.085;
            const sScale = 1 - smoothstep(s0 + 0.04, s0 + 0.48, r);
            slat.style.setProperty('--slat-s', sScale.toFixed(4));
          });
          const textOp = smoothstep(0.26, 0.56, r);
          c.stage.style.setProperty('--slats-text-op', textOp.toFixed(3));
        } else if (c.type === 'diamond') {
          // 3-Layer Nested Diamond Prism Expansion (title locks in place at opacity 1)
          const dOut = Math.pow(smoothstep(0.04, 0.78, r), 1.25);
          const dIn = Math.pow(smoothstep(0.16, 0.90, r), 1.32);
          const textOp = smoothstep(0.26, 0.54, r);
          c.stage.style.setProperty('--d-out', dOut.toFixed(4));
          c.stage.style.setProperty('--d-in', dIn.toFixed(4));
          c.stage.style.setProperty('--dia-text-op', textOp.toFixed(3));
        } else if (c.type === 'gate') {
          // Anamorphic 2.39:1 Film Sprocket Gate Opening (title locks in place at opacity 1)
          const openP = Math.pow(smoothstep(0.10, 0.86, r), 1.35);
          const textOp = smoothstep(0.22, 0.50, r);
          c.stage.style.setProperty('--gate-open', openP.toFixed(4));
          c.stage.style.setProperty('--gate-text-op', textOp.toFixed(3));
        } else if (c.type === 'viewfinder') {
          // 4-Quadrant Precision Optical Viewfinder Split (title locks in place at opacity 1)
          const openP = Math.pow(smoothstep(0.08, 0.86, r), 1.38);
          const crossOp = (1 - smoothstep(0.42, 0.78, r));
          const textOp = smoothstep(0.20, 0.48, r);
          c.stage.style.setProperty('--vf-open', openP.toFixed(4));
          c.stage.style.setProperty('--vf-cross-op', crossOp.toFixed(3));
          c.stage.style.setProperty('--vf-text-op', textOp.toFixed(3));
        }
      }
    }

    // Update floating bottom-right Scene Lens Pill telemetry
    if (scenePill && scenePillText) {
      const stops = [
        { id: 'heroPin', lbl: '00 HERO → RIBBON SPLIT' },
        { id: 'cinIris', lbl: '01 → 02 IRIS BLOOM' },
        { id: 'cinShear', lbl: '02 → 03 SHEAR WIPE' },
        { id: 'cinSlats', lbl: '03 → 04 SHUTTER SLATS' },
        { id: 'cinDiamond', lbl: '04 → 05 DIAMOND PRISM' },
        { id: 'cinGate', lbl: '05 → 06 FILM GATE' },
        { id: 'cinViewfinder', lbl: '07 → 08 VIEWFINDER HUB' },
        { id: 'hub', lbl: '08 PLAYGROUND & NOTES' }
      ];
      let nextIdx = 0;
      for (let i = 0; i < stops.length; i++) {
        const el = document.getElementById(stops[i].id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + sy;
        if (sy + vh * 0.35 >= top) nextIdx = Math.min(stops.length - 1, i + 1);
      }
      scenePill.dataset.nextTarget = stops[nextIdx].id;
      scenePillText.textContent = stops[nextIdx].lbl;
    }

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);

  // Active nav link highlight
  const sections = [...document.querySelectorAll('section[id]')];
  const navLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  const secObs = new IntersectionObserver((entries) => {
    for (const ent of entries) {
      if (ent.isIntersecting) {
        const id = ent.target.id;
        navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
      }
    }
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach((s) => secObs.observe(s));

  // Floating Scene Pill smooth-scroll to next camera lens transition
  if (scenePill) {
    scenePill.addEventListener('click', () => {
      const targetId = scenePill.dataset.nextTarget || 'cinIris';
      const el = document.getElementById(targetId);
      if (!el) return;
      const stage = el.querySelector('.cin-stage');
      const offset = stage ? Math.round((el.offsetHeight - stage.offsetHeight) * 0.48) : 0;
      const top = el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  }

  return { measureCursor };
}

/**
 * 7-Card Fanned Harness Deck Hopping Token
 * Automatically yields while user inspects a Pillar or clicks a specific system (pillarLock === '1')
 */
export function initHarnessDeckHop(deckEl, tokenEl) {
  if (!deckEl || !tokenEl) return;
  const cards = [...deckEl.querySelectorAll('.h-card')];
  if (cards.length === 0) return;
  const step = cards.length === 7 ? 64 : 88;
  const mid = (cards.length - 1) / 2;
  const xOffsets = cards.map((_, i) => Math.round((i - mid) * step));
  let idx = 0;

  function highlight(i) {
    if (deckEl.dataset.pillarLock === '1') return;
    cards.forEach((c, k) => c.classList.toggle('lit', k === i));
    tokenEl.style.transform = `translate3d(calc(-50% + ${xOffsets[i]}px), 0, 0)`;
  }

  highlight(idx);
  const timer = setInterval(() => {
    if (deckEl.dataset.pillarLock === '1') return;
    idx = (idx + 1) % cards.length;
    highlight(idx);
  }, 2200);

  cards.forEach((c, i) => {
    c.addEventListener('pointerenter', () => {
      if (deckEl.dataset.pillarLock === '1') return;
      idx = i;
      highlight(i);
    });
  });

  return () => clearInterval(timer);
}
