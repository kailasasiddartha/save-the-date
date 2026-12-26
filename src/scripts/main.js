import { CONFIG } from '../config.js';
import { startIstCountdown, downloadCalendarIcs } from './calendar.js';
import { initStoryScene } from './scene.js';

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg) {
  const el = document.getElementById('app-toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  window.clearTimeout(window.__toastT);
  window.__toastT = window.setTimeout(() => {
    el.hidden = true;
  }, 3200);
}

function preloadImage(src) {
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
  if (typeof img.decode === 'function') {
    img.decode().catch(() => {});
  }
}

function applySidePerspective(side, sceneApi) {
  document.body.setAttribute('data-side', side);
  const copy = CONFIG.ceremonyCopy[CONFIG.ceremonyMode] || CONFIG.ceremonyCopy.engagement;

  const isGroom = side === 'groom';
  const primary = isGroom ? CONFIG.groom : CONFIG.bride;
  const secondary = isGroom ? CONFIG.bride : CONFIG.groom;

  // Toggle buttons & aria-pressed
  const btnGroom = document.getElementById('btn-side-groom');
  const btnBride = document.getElementById('btn-side-bride');
  btnGroom?.classList.toggle('is-active', isGroom);
  btnGroom?.setAttribute('aria-pressed', String(isGroom));
  btnBride?.classList.toggle('is-active', !isGroom);
  btnBride?.setAttribute('aria-pressed', String(!isGroom));

  // Side-specific street/house artwork (optimized WebP)
  const streetImg = document.getElementById('street-bg-img');
  const facadeImg = document.getElementById('facade-bg-img');
  if (streetImg) {
    streetImg.src = isGroom ? './assets/scenes/street-groom.webp' : './assets/scenes/street-bride.webp';
  }
  if (facadeImg) {
    facadeImg.src = isGroom ? './assets/scenes/facade-groom.webp' : './assets/scenes/facade-bride.webp';
  }

  // Cover & Room order
  setText('cover-groom', primary.shortName || primary.enName);
  setText('cover-bride', secondary.shortName || secondary.enName);
  setText('cover-meta', `${CONFIG.displayDate.en} • ${copy.enTitle}`);

  setText('room-te-title', copy.teTitle);
  setText('room-groom-name', primary.enName);
  setText('room-groom-par', primary.roomParentsLine || primary.parentsLine);
  setText('room-bride-name', secondary.enName);
  setText('room-bride-par', secondary.roomParentsLine || secondary.parentsLine);
  setText('room-date', CONFIG.displayDate.en);
  setText('room-venue', CONFIG.venue.enName);

  // Arches portraits (kept synced for semantic/fallback integrity)
  const leftImg = document.getElementById('arch-photo-left');
  const rightImg = document.getElementById('arch-photo-right');
  if (leftImg) leftImg.src = primary.photo;
  if (rightImg) rightImg.src = secondary.photo;
  setText('arch-role-left', primary.enRole.toUpperCase());
  setText('arch-name-left', primary.enName);
  setText('arch-role-right', secondary.enRole.toUpperCase());
  setText('arch-name-right', secondary.enName);

  // Families boxes
  const renderFamilyBox = (elId, sideObj) => {
    const box = document.getElementById(elId);
    if (!box) return;
    box.innerHTML = `
      <div class="hs-fam-eyebrow">${escapeHtml(sideObj.enRole.toUpperCase())}&rsquo;S FAMILY</div>
      <div class="hs-script hs-fam-title">The ${escapeHtml(sideObj.parentsLine)}</div>
      <div class="hs-fam-list">
        ${sideObj.familyMembers
          .map(
            (m) => `
          <div class="hs-fam-member">
            <div class="hs-fam-role">${escapeHtml(m.role.toUpperCase())}</div>
            <div class="hs-it hs-fam-name">${escapeHtml(m.name)}</div>
          </div>`
          )
          .join('')}
      </div>
    `;
  };
  renderFamilyBox('family-box-left', primary);
  renderFamilyBox('family-box-right', secondary);

  setText('closing-names', `${primary.shortName || primary.enName} & ${secondary.shortName || secondary.enName}`);
  setText('closing-compliments', `${primary.parentsLine} & ${secondary.parentsLine}`);

  sceneApi?.refreshSide(side);
}

function hydrateStaticSections() {
  const copy = CONFIG.ceremonyCopy[CONFIG.ceremonyMode] || CONFIG.ceremonyCopy.engagement;
  document.title = `${CONFIG.groom.enName} & ${CONFIG.bride.enName} — ${copy.enTitle}`;

  setText('cover-invocation', CONFIG.invocationTe);
  setText('sky-invocation', CONFIG.invocationTe);
  setText('door-sign-te', copy.doorSignTe);
  setText('mandap-te-title', copy.teTitle);
  setText('mandap-en-title', copy.enTitle);
  setText('mandap-date', CONFIG.displayDate.en);
  setText('mandap-time', CONFIG.muhurtham.en);
  setText('mandap-venue', CONFIG.venue.enName);

  // Polaroids (aligned gently across the terracotta courtyard wall with natural breeze sway)
  const polaroidLine = document.getElementById('polaroid-line');
  if (polaroidLine) {
    const polLefts = ['19%', '31%', '44.5%', '58%', '70%', '82%'];
    const polTilts = [-2.6, 2.2, -1.5, 2.6, -2.2, 1.8];
    const polDurs = ['5.8s', '6.6s', '7.2s', '6.1s', '6.9s', '5.6s'];
    const polDelays = ['-0.4s', '-1.8s', '-0.9s', '-2.4s', '-1.2s', '-0.6s'];
    polaroidLine.innerHTML = CONFIG.moments
      .map(
        (m, i) => `
        <div
          class="hs-pol${m.wide ? ' hs-pol--wide' : ''}"
          style="left:${polLefts[i] || `${19 + i * 12}%`};--tilt:${polTilts[i % polTilts.length]}deg;--sway-dur:${polDurs[i % polDurs.length]};--sway-delay:${polDelays[i % polDelays.length]}"
        >
          <img src="${escapeHtml(m.img)}" alt="${escapeHtml(m.caption)}" loading="eager" decoding="async" />
          <p class="hs-cap">${escapeHtml(m.caption)}</p>
        </div>`
      )
      .join('');
  }

  // Festivities banners (matching terracotta-gold woven border, relative URL safe for all deployments)
  const bannersRow = document.getElementById('banners-row');
  if (bannersRow) {
    const bannerLefts =
      CONFIG.festivities.length <= 3
        ? ['38%', '50%', '62%']
        : CONFIG.festivities.length === 4
          ? ['33.5%', '44.5%', '55.5%', '66.5%']
          : ['31.5%', '43.5%', '55.5%', '67.5%', '79.5%'];
    bannersRow.innerHTML = CONFIG.festivities
      .map(
        (f, i) => `
        <article class="hs-banner" style="left:${bannerLefts[i] || `${34 + i * 12}%`}">
          <img class="hs-banner-bg" src="./assets/scenes/banner-terracotta.webp" alt="" aria-hidden="true" decoding="async" />
          <div class="hs-bt">
            <p class="hs-te" lang="te">${escapeHtml(f.teTitle)}</p>
            <h3>${escapeHtml(f.enTitle)}</h3>
            <p>${escapeHtml(f.date)}</p>
            <p>${escapeHtml(f.venue)}</p>
          </div>
        </article>`
      )
      .join('');
  }

  // Closing venue card
  setText('closing-venue-name', CONFIG.venue.enName);
  setText('closing-venue-address', CONFIG.venue.enAddress);
}

function scheduleBackgroundPredecode() {
  const queue = [
    './assets/scenes/street-bride.webp',
    './assets/scenes/facade-bride.webp',
    './assets/scenes/room-terracotta-clean.webp',
    './assets/scenes/couple-terracotta-clean.webp',
    './assets/scenes/family-terracotta-clean.webp',
    './assets/scenes/gallery-new.webp',
    './assets/scenes/hall-terracotta.webp',
    './assets/scenes/mandap-terracotta-clean.webp',
    './assets/scenes/final-floral-clean.webp',
    './assets/scenes/banner-terracotta.webp',
    './assets/people/groom-opt.webp',
    './assets/people/bride-opt.webp',
    './assets/people/family-clean.webp',
  ];

  const run = () => queue.forEach((src) => preloadImage(src));
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(run, { timeout: 1200 });
  } else {
    window.setTimeout(run, 300);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  hydrateStaticSections();
  startIstCountdown(CONFIG.countdownTarget);
  const sceneApi = initStoryScene();
  applySidePerspective(CONFIG.defaultSide, sceneApi);
  scheduleBackgroundPredecode();

  document.getElementById('btn-side-groom')?.addEventListener('click', () => applySidePerspective('groom', sceneApi));
  document.getElementById('btn-side-bride')?.addEventListener('click', () => applySidePerspective('bride', sceneApi));

  const openVenueMap = () => {
    const url = (CONFIG.venue.googleMapsUrl || '').trim();
    if (!url) {
      showToast('Venue location will be shared once finalized');
      return;
    }
    window.open(url, '_blank', 'noopener noreferrer');
  };
  document.getElementById('view-map-btn')?.addEventListener('click', openVenueMap);
  document.getElementById('closing-map-btn')?.addEventListener('click', openVenueMap);

  document.getElementById('add-calendar-btn')?.addEventListener('click', () => {
    downloadCalendarIcs({
      ceremonyMode: CONFIG.ceremonyMode,
      ceremonyCopy: CONFIG.ceremonyCopy,
      groom: CONFIG.groom,
      bride: CONFIG.bride,
      displayDate: CONFIG.displayDate,
      venue: { enName: CONFIG.venue.enName, enNote: CONFIG.venue.enAddress },
      googleMapsUrl: CONFIG.venue.googleMapsUrl,
      calendar: CONFIG.calendar,
    });
    showToast('Calendar invite downloaded');
  });

  document.getElementById('share-whatsapp-btn')?.addEventListener('click', () => {
    const copy = CONFIG.ceremonyCopy[CONFIG.ceremonyMode] || CONFIG.ceremonyCopy.engagement;
    const text = `${copy.enTitle}: ${CONFIG.groom.enName} & ${CONFIG.bride.enName} on ${CONFIG.displayDate.en}. ${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener noreferrer');
  });
});
