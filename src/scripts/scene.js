import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

/**
 * Exact 1em = 1vh horizontal panoramic engine modeled 1:1 on the mobile & desktop demo:
 * - Click OPEN INVITATION -> curtains split and auto-play begins (~1:00 total)
 * - 0% -> 10%: Street pan + doorway hold
 * - 10% -> 18%: Facade crossfade, 3D doorway leaves rotateY(±102deg), zoom into Room 1
 * - 18% -> 100%: Consistent horizontal pan with viewport-centered holds on every focal scene
 */
export function initStoryScene() {
  const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const lenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: !isTouch,
    syncTouch: false,
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  const root = document.getElementById('hs-root');
  const streetEl = document.getElementById('hs-street');
  const swipeCue = document.getElementById('swipe-cue');
  const facadeEl = document.getElementById('hs-facade');
  const stripEl = document.getElementById('hs-strip');
  const skyEl = document.getElementById('hs-sky');
  const doorLeft = document.getElementById('door-left');
  const doorRight = document.getElementById('door-right');
  const openBtn = document.getElementById('open-invite-btn');
  const scrubTrack = document.getElementById('scrub-track');
  const scrubFill = document.getElementById('scrub-fill');
  const scrubThumb = document.getElementById('scrub-thumb');
  const playPauseBtn = document.getElementById('play-pause-btn');
  const audioToggleBtn = document.getElementById('audio-toggle-btn');
  const bgAudio = document.getElementById('bg-audio');
  const watchAgainBtn = document.getElementById('watch-again-btn');
  const inviteTextEl = document.querySelector('.hs-invite');

  let audioEnabled = true;
  if (bgAudio) {
    bgAudio.volume = 0.35;
  }

  function updateAudioUi() {
    if (!audioToggleBtn) return;
    const isPlaying = bgAudio && !bgAudio.paused && !bgAudio.muted;
    audioToggleBtn.textContent = isPlaying ? '🔊' : '🔇';
    audioToggleBtn.setAttribute('aria-label', isPlaying ? 'Mute background music' : 'Play background music');
    audioToggleBtn.setAttribute('aria-pressed', String(!isPlaying));
  }

  function tryStartAudio() {
    if (!bgAudio || !audioEnabled) return;
    bgAudio.muted = false;
    const p = bgAudio.play();
    if (p && typeof p.then === 'function') {
      p.then(updateAudioUi).catch(() => updateAudioUi());
    } else {
      updateAudioUi();
    }
  }

  audioToggleBtn?.addEventListener('click', () => {
    if (!bgAudio) return;
    if (bgAudio.paused || bgAudio.muted) {
      audioEnabled = true;
      bgAudio.muted = false;
      bgAudio.play().then(updateAudioUi).catch(() => updateAudioUi());
    } else {
      audioEnabled = false;
      bgAudio.pause();
      updateAudioUi();
    }
  });

  const TOTAL_DURATION_SEC = 59; // ~1:00 full storybook playback (including curtain opening delay)

  let sceneW = 0;
  let stripTotalW = 0;
  let autoPlaying = false;
  let autoRaf = 0;
  let lastAutoTime = 0;
  let currentProgress = 0;
  let focalStops = [];

  function clampStripX(x, maxStripX) {
    return Math.max(0, Math.min(maxStripX, x));
  }

  function layoutStage() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const em = vh * 0.01;
    // Match the 16:9 aspect ratio on portrait/mobile, and fill at least the full viewport width on widescreen
    sceneW = Math.max(vw, vh * (16 / 9));

    if (streetEl) {
      streetEl.style.width = `${sceneW}px`;
    }
    if (facadeEl) {
      facadeEl.style.width = `${vh * 1.7917}px`;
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
          // Scene 7 always fills at least the full viewport width so Scene 6 never peeks in at the end
          sc.style.width = `${finalW}px`;
          sc.style.left = `${6 * sceneW}px`;
        }
      });
      stripTotalW = 6 * sceneW + finalW;
      stripEl.style.width = `${stripTotalW}px`;
    }

    // Compute exact viewport-centered X offsets for every focal point (desktop & mobile)
    const maxStripX = Math.max(0, stripTotalW - vw);
    const centerAt = (sceneIdx, normX) => {
      const baseLeft = sceneIdx * sceneW;
      return clampStripX(baseLeft + normX * sceneW - vw * 0.5, maxStripX);
    };

    const isWide = vw >= vh * 1.25;
    const clampInScene = (sceneIdx, x) => {
      const baseLeft = sceneIdx * sceneW;
      const minX = baseLeft;
      const maxX = Math.max(baseLeft, baseLeft + sceneW - vw);
      return clampStripX(Math.max(minX, Math.min(maxX, x)), maxStripX);
    };
    const sceneCenter = (sceneIdx, normX = 0.5) => {
      const baseLeft = sceneIdx * sceneW;
      return clampInScene(sceneIdx, baseLeft + normX * sceneW - vw * 0.5);
    };

    const roomX = isWide ? sceneCenter(0, 0.5) : centerAt(0, 0.25);
    const coupleX = sceneCenter(1, 0.5);
    const groomArchX = centerAt(1, 0.305);
    const brideArchX = centerAt(1, 0.695);
    const famHeadX = isWide ? sceneCenter(2, 0.5) : centerAt(2, 0.5);
    const famGroomX = centerAt(2, 0.23);
    const famBrideX = centerAt(2, 0.78);
    const polStartX = isWide ? clampInScene(3, centerAt(3, 0.35)) : centerAt(3, 0.2);
    const polEndX = isWide ? clampInScene(3, centerAt(3, 0.65)) : centerAt(3, 0.78);
    const festStartX = isWide ? clampInScene(4, centerAt(4, 0.4)) : centerAt(4, 0.31);
    const festEndX = isWide ? clampInScene(4, centerAt(4, 0.62)) : centerAt(4, 0.73);
    const mandapX = isWide ? sceneCenter(5, 0.5) : centerAt(5, 0.505);
    const weddingInfoX = isWide ? clampInScene(5, centerAt(5, 0.7)) : centerAt(5, 0.85);
    const finalX = centerAt(6, 0.5);

    // 18% -> 100% normalized (u = 0..1) timeline stops
    focalStops = isWide
      ? [
          [0.0, roomX],
          [0.08, roomX],         // Hold centered on Room 1
          [0.14, coupleX],       // Pan to Couple Arches
          [0.25, coupleX],       // Hold cleanly centered on BOTH arches
          [0.31, famHeadX],      // Pan to Our Families
          [0.43, famHeadX],      // Hold cleanly centered on BOTH families
          [0.49, polStartX],     // Enter Polaroids
          [0.61, polEndX],       // Pan inside Polaroids scene
          [0.65, festStartX],    // Enter Festivities
          [0.81, festEndX],      // Slow readable pan across 5 banners
          [0.86, festEndX],      // Extra hold so guests can read all 5 events
          [0.89, mandapX],       // Center on Grand Mandap
          [0.93, mandapX],       // Hold on Grand Mandap
          [0.95, weddingInfoX],  // Pan to Wedding Details inside Mandap
          [0.97, weddingInfoX],  // Hold on Wedding Details
          [0.988, finalX],       // Glide to Closing Floral Card
          [1.0, finalX],         // Hold centered on Closing Floral Card
        ]
      : [
          [0.0, roomX],
          [0.08, roomX],         // Hold in Room 1 while invite lines reveal
          [0.14, groomArchX],    // Pan to Groom Arch
          [0.21, groomArchX],    // Hold on Groom Arch
          [0.26, brideArchX],    // Pan to Bride Arch
          [0.33, brideArchX],    // Hold on Bride Arch
          [0.37, famHeadX],      // Brief pause on Our Families
          [0.41, famGroomX],     // Pan to Groom Family
          [0.47, famGroomX],     // Hold on Groom Family
          [0.51, famBrideX],     // Pan to Bride Family
          [0.57, famBrideX],     // Hold on Bride Family
          [0.61, polStartX],     // Enter Polaroids
          [0.72, polEndX],       // Consistent pan across Polaroids
          [0.75, festStartX],    // Enter Festivities
          [0.84, festEndX],      // Pan across unrolling Festivities banners
          [0.87, mandapX],       // Center on Grand Mandap
          [0.92, mandapX],       // Hold on Grand Mandap
          [0.94, weddingInfoX],  // Pan to Wedding Details & Map
          [0.96, weddingInfoX],  // Hold on Wedding Details
          [0.985, finalX],       // Glide to Closing Floral Card
          [1.0, finalX],         // Hold centered on Closing Floral Card
        ];

    return { vw, vh, em };
  }

  let dims = layoutStage();
  window.addEventListener('resize', () => {
    dims = layoutStage();
    ScrollTrigger.refresh();
  });

  function getStripXAt(u) {
    if (!focalStops.length) return 0;
    for (let i = 0; i < focalStops.length - 1; i++) {
      const [u0, x0] = focalStops[i];
      const [u1, x1] = focalStops[i + 1];
      if (u <= u1) {
        if (Math.abs(x1 - x0) < 0.5) return x0;
        const local = Math.max(0, Math.min(1, (u - u0) / (u1 - u0)));
        const eased = 0.5 - 0.5 * Math.cos(Math.PI * local); // Smooth sine ease
        return x0 + (x1 - x0) * eased;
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
      playPauseBtn.textContent = '❚❚';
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
      playPauseBtn.textContent = '▶';
      playPauseBtn.setAttribute('aria-label', 'Auto-play story');
    }
  }

  function openCurtains(andPlay = false) {
    if (root && !root.classList.contains('hs-open')) {
      root.classList.add('hs-open');
      window.setTimeout(() => root.classList.add('hs-gone'), 1400);
      if (andPlay) {
        window.setTimeout(() => startAutoPlay(), 750);
      }
    } else if (andPlay && !autoPlaying) {
      startAutoPlay();
    }
  }

  openBtn?.addEventListener('click', () => {
    tryStartAudio();
    openCurtains(true);
  });

  function renderProgress(p) {
    const clampedP = Math.max(0, Math.min(1, p));
    currentProgress = clampedP;
    if (scrubFill) scrubFill.style.transform = `scaleX(${clampedP.toFixed(4)})`;
    if (scrubThumb) scrubThumb.style.left = `${(clampedP * 100).toFixed(2)}%`;
    if (scrubTrack) scrubTrack.setAttribute('aria-valuenow', String(Math.round(clampedP * 100)));
    if (clampedP > 0.004) openCurtains(false);

    const { vw, vh } = dims;
    const facadeW = vh * 1.7917;
    const streetPanMax = Math.max(0, sceneW - vw);

    if (swipeCue) {
      swipeCue.style.opacity = clampedP < 0.07 ? '1' : '0';
    }

    // 1. Street layer (0% -> 11% with smooth pan + doorway pause)
    if (streetEl) {
      if (clampedP <= 0.11) {
        const u = Math.min(1, clampedP / 0.095);
        // Smooth pan to center of doorway (0.50 * sceneW - vw * 0.5), then gentle zoom
        const targetPan = Math.min(streetPanMax, Math.max(0, sceneW * 0.5 - vw * 0.5));
        const panU = Math.min(1, u / 0.82);
        const panEased = 0.5 - 0.5 * Math.cos(Math.PI * panU);
        const panX = -panEased * targetPan;
        const sc = 1 + Math.max(0, (u - 0.82) / 0.18) * 0.25;
        const streetOp = clampedP <= 0.088 ? 1 : Math.max(0, 1 - (clampedP - 0.088) / 0.022);
        streetEl.style.opacity = streetOp.toFixed(3);
        streetEl.style.transform = `translate3d(${panX.toFixed(2)}px, 0, 0) scale(${sc.toFixed(4)})`;
        if (skyEl) {
          skyEl.style.opacity = String(Math.max(0, 1 - u * 1.25));
        }
      } else {
        streetEl.style.opacity = '0';
      }
    }

    // 2. Facade & 3D doors layer (8.8% -> 18.2%)
    if (facadeEl) {
      if (clampedP >= 0.088 && clampedP <= 0.182) {
        const u = Math.max(0, Math.min(1, (clampedP - 0.092) / 0.088));
        const centerFacadeX = (vw - facadeW) * 0.5;
        const fScale = u < 0.42 ? 0.96 + (u / 0.42) * 0.06 : 1.02 + ((u - 0.42) / 0.58) * 1.15;
        const fY = u < 0.42 ? 0 : -((u - 0.42) / 0.58) * vh * 0.42;
        const fX = centerFacadeX - (fScale - 1) * facadeW * 0.5;

        const fadeIn = clampedP < 0.104 ? (clampedP - 0.088) / 0.016 : 1;
        const fadeOut = clampedP > 0.168 ? Math.max(0, 1 - (clampedP - 0.168) / 0.014) : 1;
        facadeEl.style.opacity = Math.min(fadeIn, fadeOut).toFixed(3);
        facadeEl.style.transform = `translate3d(${fX.toFixed(2)}px, ${fY.toFixed(2)}px, 0) scale(${fScale.toFixed(4)})`;

        const leafT = Math.min(1, Math.max(0, (u - 0.16) / 0.42));
        const angle = leafT * 102;
        if (doorLeft) doorLeft.style.transform = `rotateY(-${angle.toFixed(2)}deg)`;
        if (doorRight) doorRight.style.transform = `rotateY(${angle.toFixed(2)}deg)`;
      } else {
        facadeEl.style.opacity = '0';
      }
    }

    // 3. Horizontal 7-scene strip
    if (stripEl) {
      if (clampedP < 0.18) {
        const u = Math.max(0, Math.min(1, (clampedP - 0.1) / 0.08));
        const stripScale = 1.22 - u * 0.22;
        const baseX = getStripXAt(0);
        stripEl.style.transform = `translate3d(${(-baseX - (stripScale - 1) * vw * 0.5).toFixed(2)}px, ${(-(stripScale - 1) * vh * 0.16).toFixed(2)}px, 0) scale(${stripScale.toFixed(4)})`;
      } else {
        const u = (clampedP - 0.18) / 0.82;
        const stripX = getStripXAt(u);
        stripEl.style.transform = `translate3d(${(-stripX).toFixed(2)}px, 0, 0) scale(1)`;
      }
    }

    // 4. Subtle Room 1 text reveal & Banner unroll
    if (inviteTextEl) {
      const reveal = Math.max(0, Math.min(1, (clampedP - 0.165) / 0.05));
      inviteTextEl.style.opacity = reveal.toFixed(3);
    }

    const banners = stripEl?.querySelectorAll('.hs-banner');
    if (banners?.length) {
      banners.forEach((b, idx) => {
        const startP = 0.71 + idx * 0.018;
        const bt = Math.max(0, Math.min(1, (clampedP - startP) / 0.028));
        b.style.transform = `scaleY(${(0.15 + bt * 0.85).toFixed(3)})`;
      });
    }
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

  renderProgress(0);
  initMandapPetals(document.getElementById('petals-canvas'));

  function stepAutoPlay(now) {
    if (!autoPlaying) return;
    if (!lastAutoTime) lastAutoTime = now;
    const dt = Math.min(0.05, (now - lastAutoTime) / 1000);
    lastAutoTime = now;

    const maxY = document.documentElement.scrollHeight - window.innerHeight;
    const currentY = window.scrollY;
    if (currentY >= maxY - 2) {
      stopAutoPlay();
      return;
    }

    const speedPxPerSec = maxY / TOTAL_DURATION_SEC;
    const nextY = Math.min(maxY, currentY + speedPxPerSec * dt);
    window.scrollTo(0, nextY);
    ScrollTrigger.update();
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

  // Interactive progress bar scrubbing
  if (scrubTrack) {
    let dragging = false;
    const scrubFromClientX = (clientX) => {
      const rect = scrubTrack.getBoundingClientRect();
      if (!rect.width) return;
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      openCurtains(false);
      stopAutoPlay();
      window.scrollTo(0, ratio * maxY);
      ScrollTrigger.update();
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
      const nextP = Math.max(0, Math.min(1, currentProgress + delta));
      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      window.scrollTo(0, nextP * maxY);
      ScrollTrigger.update();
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
    lenis.scrollTo(0, { duration: 1.2 });
  });

  return { lenis };
}

function initMandapPetals(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = 0;
  let h = 0;
  const petals = [];

  function resize() {
    w = canvas.clientWidth || 1200;
    h = canvas.clientHeight || 800;
    canvas.width = w;
    canvas.height = h;
    petals.length = 0;
    for (let i = 0; i < 28; i++) {
      const isGold = i % 2 === 0;
      petals.push({
        x: Math.random() * w,
        y: Math.random() * h,
        rx: isGold ? 3 : 4.5,
        ry: isGold ? 2 : 2.8,
        vy: 0.5 + Math.random() * 0.7,
        vx: (Math.random() - 0.5) * 0.5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.03,
        color: isGold ? 'rgba(229, 185, 92, 0.85)' : 'rgba(235, 130, 145, 0.78)',
      });
    }
  }

  function loop() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      p.y += p.vy;
      p.x += p.vx;
      p.rot += p.vRot;
      if (p.y > h + 10) {
        p.y = -10;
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
    window.requestAnimationFrame(loop);
  }

  resize();
  window.addEventListener('resize', resize);
  window.requestAnimationFrame(loop);
}
