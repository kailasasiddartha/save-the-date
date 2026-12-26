import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const TARGET_VOLUME = 0.35;
const TOTAL_DURATION_SEC = 58; // Smooth ~1 minute storybook journey

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function easeCos(t) {
  return 0.5 - 0.5 * Math.cos(Math.PI * clamp01(t));
}

function easeOutCubic(t) {
  const x = 1 - clamp01(t);
  return 1 - x * x * x;
}

/**
 * Silky-smooth horizontal panoramic engine (1em = 1vh coordinate system):
 * - Click Open Invitation -> floral curtains split & auto-play glides smoothly
 * - 0% -> 10%: Heritage street pan + gentle approach
 * - 10% -> 18%: Facade transition -> Groom golden doorway zoom OR Bride 3D wooden double-doors swing
 * - 18% -> 100%: Viewport-centered panoramic flow across all 7 hand-painted scenes
 */
export function initStoryScene() {
  const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const lenis = new Lenis({
    duration: prefersReduced ? 0.2 : 1.0,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: !isTouch && !prefersReduced,
    syncTouch: false,
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  const root = document.getElementById('hs-root');
  const streetEl = document.getElementById('hs-street');
  const swipeCue = document.getElementById('swipe-cue');
  const facadeEl = document.getElementById('hs-facade');
  const doorGlowEl = document.querySelector('.hs-door-glow');
  const stripEl = document.getElementById('hs-strip');
  const skyEl = document.getElementById('hs-sky');
  const doorLeft = document.getElementById('door-left');
  const doorRight = document.getElementById('door-right');
  const openBtn = document.getElementById('open-invite-btn');
  const scrubTrack = document.getElementById('scrub-track');
  const scrubFill = document.getElementById('scrub-fill');
  const scrubThumb = document.getElementById('scrub-thumb');
  const sceneLabelEl = document.getElementById('scene-label');
  const playPauseBtn = document.getElementById('play-pause-btn');
  const audioToggleBtn = document.getElementById('audio-toggle-btn');
  const bgAudio = document.getElementById('bg-audio');
  const watchAgainBtn = document.getElementById('watch-again-btn');

  // Cached scene overlay nodes for smooth micro-reveals
  const inviteTextEl = document.querySelector('.hs-invite');
  const famHeadEl = document.querySelector('.hs-famhead');
  const famLeftEl = document.getElementById('family-box-left');
  const famRightEl = document.getElementById('family-box-right');
  const weddingInfoEl = document.querySelector('.hs-wedding');
  const finalTextEl = document.querySelector('.hs-finaltext');
  let bannerEls = [];

  // Smooth Audio Controller with fade-in / fade-out
  let audioEnabled = true;
  let audioFadeRaf = 0;

  if (bgAudio) {
    bgAudio.volume = 0;
  }

  function updateAudioUi() {
    if (!audioToggleBtn) return;
    const isPlaying = Boolean(bgAudio && !bgAudio.paused && !bgAudio.muted);
    audioToggleBtn.classList.toggle('is-muted', !isPlaying);
    audioToggleBtn.setAttribute('aria-label', isPlaying ? 'Mute background music' : 'Play background music');
    audioToggleBtn.setAttribute('aria-pressed', String(!isPlaying));
  }

  function fadeAudioTo(targetVol, durationMs, onDone) {
    if (!bgAudio) return;
    if (audioFadeRaf) window.cancelAnimationFrame(audioFadeRaf);
    const startVol = bgAudio.volume;
    const startTime = performance.now();

    const step = (now) => {
      const t = clamp01((now - startTime) / durationMs);
      bgAudio.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * easeOutCubic(t)));
      if (t < 1) {
        audioFadeRaf = window.requestAnimationFrame(step);
      } else {
        audioFadeRaf = 0;
        onDone?.();
      }
    };
    audioFadeRaf = window.requestAnimationFrame(step);
  }

  function tryStartAudio() {
    if (!bgAudio || !audioEnabled) return;
    bgAudio.muted = false;
    const p = bgAudio.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        updateAudioUi();
        fadeAudioTo(TARGET_VOLUME, 750);
      }).catch(() => updateAudioUi());
    } else {
      updateAudioUi();
      fadeAudioTo(TARGET_VOLUME, 750);
    }
  }

  audioToggleBtn?.addEventListener('click', () => {
    if (!bgAudio) return;
    if (bgAudio.paused || bgAudio.muted) {
      audioEnabled = true;
      bgAudio.muted = false;
      bgAudio
        .play()
        .then(() => {
          updateAudioUi();
          fadeAudioTo(TARGET_VOLUME, 500);
        })
        .catch(() => updateAudioUi());
    } else {
      audioEnabled = false;
      fadeAudioTo(0, 260, () => {
        bgAudio.pause();
        updateAudioUi();
      });
    }
  });

  // Pause audio gracefully if tab is hidden? Only lower volume? Actually keep natural pause on hide & resume on show if user enabled it
  document.addEventListener('visibilitychange', () => {
    if (!bgAudio || !audioEnabled) return;
    if (document.hidden && !bgAudio.paused) {
      bgAudio.pause();
    } else if (!document.hidden && root?.classList.contains('hs-open') && bgAudio.paused) {
      bgAudio.play().then(updateAudioUi).catch(() => {});
    }
  });

  // Stage & timeline state
  let activeSide = document.body.getAttribute('data-side') || 'groom';
  let sceneW = 0;
  let stripTotalW = 0;
  let maxScrollY = 1;
  let autoPlaying = false;
  let autoRaf = 0;
  let lastAutoTime = 0;
  let currentProgress = 0;
  let lastRenderedP = -1;
  let lastLabel = '';
  let focalStops = [];

  const petalsController = initMandapPetals(document.getElementById('petals-canvas'), prefersReduced);

  function clampStripX(x, maxStripX) {
    return Math.max(0, Math.min(maxStripX, x));
  }

  function layoutStage() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const em = vh * 0.01;
    sceneW = Math.max(vw, vh * (16 / 9));

    if (streetEl) {
      streetEl.style.width = `${sceneW}px`;
    }
    if (facadeEl) {
      facadeEl.style.width = `${vh * (1344 / 756)}px`;
      facadeEl.style.fontSize = `${em}px`;
    }
    if (stripEl) {
      stripEl.style.fontSize = `${em}px`;
      const scenes = stripEl.querySelectorAll('.hs-scene');
      const finalW = Math.max(sceneW, vw);
      scenes.forEach((sc, idx) => {
        if (idx < 6) {
          sc.style.width = `${sceneW}px`;
          sc.style.left = `${idx * sceneW}px`;
        } else {
          sc.style.width = `${finalW}px`;
          sc.style.left = `${6 * sceneW}px`;
        }
      });
      stripTotalW = 6 * sceneW + finalW;
      stripEl.style.width = `${stripTotalW}px`;
      bannerEls = Array.from(stripEl.querySelectorAll('.hs-banner'));
    }

    const maxStripX = Math.max(0, stripTotalW - vw);
    const centerAt = (sceneIdx, normX) => clampStripX(sceneIdx * sceneW + normX * sceneW - vw * 0.5, maxStripX);

    const isWide = vw >= vh * 1.25;
    const clampInScene = (sceneIdx, x) => {
      const baseLeft = sceneIdx * sceneW;
      const minX = baseLeft;
      const maxX = Math.max(baseLeft, baseLeft + sceneW - vw);
      return clampStripX(Math.max(minX, Math.min(maxX, x)), maxStripX);
    };
    const sceneCenter = (sceneIdx, normX = 0.5) => clampInScene(sceneIdx, sceneIdx * sceneW + normX * sceneW - vw * 0.5);

    const roomX = isWide ? sceneCenter(0, 0.5) : clampInScene(0, centerAt(0, 0.26));
    const coupleX = sceneCenter(1, 0.5);
    const groomArchX = clampInScene(1, centerAt(1, 0.305));
    const brideArchX = clampInScene(1, centerAt(1, 0.695));
    const famHeadX = sceneCenter(2, 0.5);
    const famGroomX = clampInScene(2, centerAt(2, 0.23));
    const famBrideX = clampInScene(2, centerAt(2, 0.78));
    const polStartX = isWide ? clampInScene(3, centerAt(3, 0.35)) : clampInScene(3, centerAt(3, 0.19));
    const polEndX = isWide ? clampInScene(3, centerAt(3, 0.65)) : clampInScene(3, centerAt(3, 0.80));
    const festStartX = isWide ? clampInScene(4, centerAt(4, 0.4)) : clampInScene(4, centerAt(4, 0.31));
    const festEndX = isWide ? clampInScene(4, centerAt(4, 0.62)) : clampInScene(4, centerAt(4, 0.74));
    const mandapX = isWide ? sceneCenter(5, 0.5) : clampInScene(5, centerAt(5, 0.40));
    const weddingInfoX = clampInScene(5, centerAt(5, 0.78));
    const finalX = centerAt(6, 0.5);

    focalStops = isWide
      ? [
          [0.0, roomX],
          [0.085, roomX],
          [0.145, coupleX],
          [0.26, coupleX],
          [0.32, famHeadX],
          [0.44, famHeadX],
          [0.50, polStartX],
          [0.62, polEndX],
          [0.66, festStartX],
          [0.80, festEndX],
          [0.85, festEndX],
          [0.885, mandapX],
          [0.925, mandapX],
          [0.948, weddingInfoX],
          [0.968, weddingInfoX],
          [0.986, finalX],
          [1.0, finalX],
        ]
      : [
          [0.0, roomX],
          [0.08, roomX],
          [0.135, groomArchX],
          [0.21, groomArchX],
          [0.255, brideArchX],
          [0.33, brideArchX],
          [0.37, famHeadX],
          [0.41, famGroomX],
          [0.47, famGroomX],
          [0.51, famBrideX],
          [0.57, famBrideX],
          [0.61, polStartX],
          [0.72, polEndX],
          [0.75, festStartX],
          [0.84, festEndX],
          [0.87, mandapX],
          [0.915, mandapX],
          [0.938, weddingInfoX],
          [0.962, weddingInfoX],
          [0.984, finalX],
          [1.0, finalX],
        ];

    maxScrollY = Math.max(1, document.documentElement.scrollHeight - vh);
    return { vw, vh, em };
  }

  let dims = layoutStage();
  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      dims = layoutStage();
      ScrollTrigger.refresh();
      maxScrollY = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      renderProgress(currentProgress, true);
    }, 60);
  });

  function getStripXAt(u) {
    if (!focalStops.length) return 0;
    for (let i = 0; i < focalStops.length - 1; i++) {
      const [u0, x0] = focalStops[i];
      const [u1, x1] = focalStops[i + 1];
      if (u <= u1) {
        if (Math.abs(x1 - x0) < 0.5) return x0;
        return x0 + (x1 - x0) * easeCos((u - u0) / (u1 - u0));
      }
    }
    return focalStops[focalStops.length - 1][1];
  }

  function startAutoPlay() {
    if (autoPlaying) return;
    autoPlaying = true;
    lastAutoTime = 0;
    lenis.stop();
    if (playPauseBtn) {
      playPauseBtn.classList.add('is-playing');
      playPauseBtn.setAttribute('aria-label', 'Pause story');
    }
    autoRaf = window.requestAnimationFrame(stepAutoPlay);
  }

  function stopAutoPlay() {
    if (!autoPlaying) return;
    autoPlaying = false;
    lastAutoTime = 0;
    if (autoRaf) {
      window.cancelAnimationFrame(autoRaf);
      autoRaf = 0;
    }
    lenis.start();
    if (playPauseBtn) {
      playPauseBtn.classList.remove('is-playing');
      playPauseBtn.setAttribute('aria-label', 'Auto-play story');
    }
  }

  function openCurtains(andPlay = false) {
    if (root && !root.classList.contains('hs-open')) {
      root.classList.add('hs-open');
      window.setTimeout(() => root.classList.add('hs-gone'), prefersReduced ? 100 : 1200);
      if (andPlay && !prefersReduced) {
        window.setTimeout(() => startAutoPlay(), 620);
      }
    } else if (andPlay && !autoPlaying && !prefersReduced) {
      startAutoPlay();
    }
  }

  openBtn?.addEventListener('click', () => {
    tryStartAudio();
    openCurtains(true);
  });

  function applyReveal(el, t, translateY = 14) {
    if (!el) return;
    const e = easeOutCubic(t);
    el.style.opacity = e.toFixed(3);
    const y = (1 - e) * translateY;
    // Keep existing horizontal centering translateX(-50%) cleanly
    if (el === famLeftEl || el === famRightEl || el === finalTextEl) {
      el.style.transform = `translate3d(-50%, calc(-50% + ${y.toFixed(1)}px), 0)`;
    } else {
      el.style.transform = `translate3d(-50%, ${y.toFixed(1)}px, 0)`;
    }
  }

  function updateSceneLabel(p) {
    if (!sceneLabelEl) return;
    let label = 'Welcome';
    if (p >= 0.175) {
      // Derive label from the ACTUAL viewport-centered scene index on the strip
      const u = (p - 0.18) / 0.82;
      const stripCenterX = getStripXAt(Math.max(0, u)) + dims.vw * 0.5;
      const sceneIdx = Math.max(0, Math.min(6, Math.floor(stripCenterX / Math.max(1, sceneW))));
      const names = ['The Invite', 'The Couple', 'Families', 'Moments', 'Festivities', 'Shubh Vivah', 'With Love'];
      label = names[sceneIdx];
    } else if (p >= 0.088) {
      label = 'Welcome Home';
    }
    if (label !== lastLabel) {
      lastLabel = label;
      sceneLabelEl.textContent = label;
    }
  }

  function renderProgress(p, force = false) {
    const clampedP = clamp01(p);
    if (!force && Math.abs(clampedP - lastRenderedP) < 0.00005) return;
    lastRenderedP = clampedP;
    currentProgress = clampedP;

    if (scrubFill) scrubFill.style.transform = `scaleX(${clampedP.toFixed(4)})`;
    if (scrubThumb) scrubThumb.style.left = `${(clampedP * 100).toFixed(2)}%`;
    if (scrubTrack) scrubTrack.setAttribute('aria-valuenow', String(Math.round(clampedP * 100)));
    updateSceneLabel(clampedP);
    if (clampedP > 0.004) openCurtains(false);

    const { vw, vh } = dims;
    const facadeW = vh * (1344 / 756);
    const streetPanMax = Math.max(0, sceneW - vw);

    if (swipeCue) {
      swipeCue.style.opacity = clampedP < 0.065 ? '1' : '0';
    }

    // 1. Layer A — Street pan (0% -> 10.8%)
    if (streetEl) {
      if (clampedP <= 0.112) {
        streetEl.style.visibility = 'visible';
        const u = Math.min(1, clampedP / 0.096);
        const targetPan = Math.min(streetPanMax, Math.max(0, sceneW * 0.5 - vw * 0.5));
        const panU = Math.min(1, u / 0.8);
        const panX = -easeCos(panU) * targetPan;
        const sc = 1 + Math.max(0, (u - 0.8) / 0.2) * 0.22;
        const streetOp = clampedP <= 0.088 ? 1 : clamp01(1 - (clampedP - 0.088) / 0.024);
        streetEl.style.opacity = streetOp.toFixed(3);
        streetEl.style.transform = `translate3d(${panX.toFixed(2)}px, 0, 0) scale(${sc.toFixed(4)})`;
        if (skyEl) {
          const skyOp = clamp01(1 - u * 1.3);
          skyEl.style.opacity = skyOp.toFixed(3);
          skyEl.style.transform = `translate3d(-50%, ${(-u * 18).toFixed(1)}px, 0)`;
        }
      } else {
        streetEl.style.opacity = '0';
        streetEl.style.visibility = 'hidden';
      }
    }

    // 2. Layer C — Facade & Doorway transition (8.8% -> 18.4%)
    if (facadeEl) {
      if (clampedP >= 0.086 && clampedP <= 0.186) {
        facadeEl.style.visibility = 'visible';
        const u = clamp01((clampedP - 0.09) / 0.09);
        const isGroom = activeSide === 'groom';
        const fadeIn = clampedP < 0.104 ? (clampedP - 0.086) / 0.018 : 1;
        const fadeOut = clampedP > 0.168 ? clamp01(1 - (clampedP - 0.168) / 0.018) : 1;

        // Smooth camera zoom targeting the REAL entrance doorway center of each house!
        const doorNormX = isGroom ? 0.418 : 0.50;
        const doorNormY = isGroom ? 0.74 : 0.63;
        const zoomU = u < 0.36 ? 0 : easeCos((u - 0.36) / 0.64);
        const fScale = 1.0 + Math.min(1, u / 0.36) * 0.04 + zoomU * (isGroom ? 2.15 : 1.35);

        const baseCenterX = (vw - facadeW) * 0.5;
        const targetScreenX = vw * 0.5;
        const targetScreenY = vh * 0.5;
        const doorOffsetX = doorNormX * facadeW;
        const doorOffsetY = doorNormY * vh;

        const fX = baseCenterX * (1 - zoomU) + (targetScreenX - doorOffsetX * fScale) * zoomU - (fScale - 1) * facadeW * 0.5 * (1 - zoomU);
        const fY = (targetScreenY - doorOffsetY * fScale) * zoomU;

        facadeEl.style.opacity = Math.min(fadeIn, fadeOut).toFixed(3);
        facadeEl.style.transform = `translate3d(${fX.toFixed(2)}px, ${fY.toFixed(2)}px, 0) scale(${fScale.toFixed(4)})`;

        if (isGroom) {
          if (doorGlowEl) {
            const gOp = easeOutCubic((u - 0.18) / 0.55);
            doorGlowEl.style.opacity = gOp.toFixed(3);
            doorGlowEl.style.transform = `translate(-50%, -50%) scale(${(0.8 + gOp * 0.9).toFixed(3)})`;
          }
        } else {
          const leafT = easeOutCubic((u - 0.14) / 0.44);
          const angle = leafT * 104;
          if (doorLeft) doorLeft.style.transform = `rotateY(-${angle.toFixed(2)}deg)`;
          if (doorRight) doorRight.style.transform = `rotateY(${angle.toFixed(2)}deg)`;
        }
      } else {
        facadeEl.style.opacity = '0';
        facadeEl.style.visibility = 'hidden';
      }
    }

    // 3. Layer B — Horizontal 7-Scene Panoramic Strip
    if (stripEl) {
      if (clampedP < 0.18) {
        const u = clamp01((clampedP - 0.098) / 0.082);
        const stripScale = 1.18 - easeOutCubic(u) * 0.18;
        const baseX = getStripXAt(0);
        stripEl.style.transform = `translate3d(${(-baseX - (stripScale - 1) * vw * 0.5).toFixed(2)}px, ${(-(stripScale - 1) * vh * 0.14).toFixed(2)}px, 0) scale(${stripScale.toFixed(4)})`;
      } else {
        const u = (clampedP - 0.18) / 0.82;
        const stripX = getStripXAt(u);
        stripEl.style.transform = `translate3d(${(-stripX).toFixed(2)}px, 0, 0) scale(1)`;
      }
    }

    // 4. Staggered Scene Typography Reveals
    applyReveal(inviteTextEl, (clampedP - 0.155) / 0.055, 16);
    applyReveal(famHeadEl, (clampedP - 0.40) / 0.055, 14);
    applyReveal(famLeftEl, (clampedP - 0.42) / 0.055, 14);
    applyReveal(famRightEl, (clampedP - 0.435) / 0.055, 14);
    applyReveal(weddingInfoEl, (clampedP - 0.865) / 0.045, 14);
    applyReveal(finalTextEl, (clampedP - 0.958) / 0.025, 14);

    // 5. Crisp non-distorting Banner Unroll via GPU clip-path
    if (bannerEls.length) {
      for (let idx = 0; idx < bannerEls.length; idx++) {
        const startP = 0.69 + idx * 0.017;
        const bt = easeOutCubic((clampedP - startP) / 0.038);
        const bottomInset = (1 - bt) * 88;
        bannerEls[idx].style.clipPath = `inset(0 0 ${bottomInset.toFixed(2)}% 0)`;
        bannerEls[idx].style.opacity = Math.min(1, bt * 1.4).toFixed(3);
      }
    }

    // 6. Smart Petals Canvas — ONLY animates while near the Grand Mandap scene!
    petalsController.setActive(clampedP >= 0.74 && clampedP <= 0.99);
  }

  ScrollTrigger.create({
    trigger: '#scroll-track',
    start: 'top top',
    end: '+=900%',
    pin: '#hs-root',
    scrub: true,
    anticipatePin: 1,
    onUpdate: (self) => renderProgress(self.progress),
  });

  // Update cached maxScrollY right after ScrollTrigger injects pin-spacer
  maxScrollY = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  renderProgress(0, true);

  function stepAutoPlay(now) {
    if (!autoPlaying) return;
    if (!lastAutoTime) lastAutoTime = now;
    const dt = Math.min(0.05, (now - lastAutoTime) / 1000);
    lastAutoTime = now;

    const nextP = clamp01(currentProgress + dt / TOTAL_DURATION_SEC);
    window.scrollTo(0, nextP * maxScrollY);
    renderProgress(nextP);

    if (nextP >= 0.9999) {
      stopAutoPlay();
      return;
    }
    autoRaf = window.requestAnimationFrame(stepAutoPlay);
  }

  window.addEventListener('wheel', stopAutoPlay, { passive: true });
  window.addEventListener(
    'touchstart',
    (e) => {
      if (e.target && e.target.closest && e.target.closest('#hs-hud')) return;
      stopAutoPlay();
    },
    { passive: true }
  );

  // Keyboard Space toggles play/pause smoothly when story is open
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && root?.classList.contains('hs-open')) {
      const tag = document.activeElement?.tagName;
      if (tag === 'BUTTON' || tag === 'INPUT' || tag === 'A') return;
      e.preventDefault();
      if (autoPlaying) stopAutoPlay();
      else startAutoPlay();
    }
  });

  // Interactive progress bar scrubbing (smooth direct render + scroll sync)
  if (scrubTrack) {
    let dragging = false;
    const scrubFromClientX = (clientX) => {
      const rect = scrubTrack.getBoundingClientRect();
      if (!rect.width) return;
      const ratio = clamp01((clientX - rect.left) / rect.width);
      openCurtains(false);
      stopAutoPlay();
      window.scrollTo(0, ratio * maxScrollY);
      renderProgress(ratio);
    };

    scrubTrack.addEventListener('pointerdown', (e) => {
      dragging = true;
      scrubTrack.setPointerCapture?.(e.pointerId);
      scrubFromClientX(e.clientX);
    });

    scrubTrack.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      scrubFromClientX(e.clientX);
    });

    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      scrubTrack.releasePointerCapture?.(e.pointerId);
    };
    scrubTrack.addEventListener('pointerup', endDrag);
    scrubTrack.addEventListener('pointercancel', endDrag);

    scrubTrack.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      stopAutoPlay();
      openCurtains(false);
      const delta = e.key === 'ArrowRight' ? 0.03 : -0.03;
      const nextP = clamp01(currentProgress + delta);
      window.scrollTo(0, nextP * maxScrollY);
      renderProgress(nextP);
    });
  }

  playPauseBtn?.addEventListener('click', () => {
    openCurtains(false);
    if (autoPlaying) {
      stopAutoPlay();
    } else {
      startAutoPlay();
    }
  });

  watchAgainBtn?.addEventListener('click', () => {
    stopAutoPlay();
    lenis.scrollTo(0, { duration: 1.25 });
  });

  return {
    lenis,
    refreshSide(side) {
      activeSide = side;
      renderProgress(currentProgress, true);
    },
  };
}

function initMandapPetals(canvas, prefersReduced) {
  if (!canvas || prefersReduced) {
    return { setActive() {} };
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return { setActive() {} };
  }

  let w = 0;
  let h = 0;
  let active = false;
  let rafId = 0;
  let lastT = 0;
  const petals = [];

  const COLORS = [
    'rgba(229, 185, 92, 0.88)', // gold
    'rgba(235, 138, 62, 0.82)', // marigold
    'rgba(235, 126, 140, 0.78)', // rose
    'rgba(250, 210, 125, 0.72)', // soft saffron
  ];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth || window.innerWidth;
    h = canvas.clientHeight || window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    petals.length = 0;
    const count = w < 640 ? 22 : 34;
    for (let i = 0; i < count; i++) {
      petals.push({
        x: Math.random() * w,
        y: Math.random() * h,
        rx: 2.8 + Math.random() * 2.2,
        ry: 1.8 + Math.random() * 1.4,
        vy: 28 + Math.random() * 34, // px/sec (frame-rate independent!)
        swayAmp: 12 + Math.random() * 18,
        swayFreq: 0.7 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 1.9,
        color: COLORS[i % COLORS.length],
      });
    }
  }

  function frame(now) {
    if (!active || document.hidden) {
      rafId = 0;
      lastT = 0;
      return;
    }
    if (!lastT) lastT = now;
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;
    const sec = now * 0.001;

    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      p.y += p.vy * dt;
      p.x += Math.sin(sec * p.swayFreq + p.phase) * p.swayAmp * dt;
      p.rot += p.vRot * dt;
      if (p.y > h + 14) {
        p.y = -14;
        p.x = Math.random() * w;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    rafId = window.requestAnimationFrame(frame);
  }

  function setActive(next) {
    if (next === active) return;
    active = next;
    if (active && !rafId && !document.hidden) {
      lastT = 0;
      rafId = window.requestAnimationFrame(frame);
    } else if (!active && rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
      ctx.clearRect(0, 0, w, h);
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (active && !document.hidden && !rafId) {
      lastT = 0;
      rafId = window.requestAnimationFrame(frame);
    }
  });

  resize();
  window.addEventListener('resize', resize);
  return { setActive };
}
