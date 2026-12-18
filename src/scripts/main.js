import { CONFIG } from '../config.js';
import { startIstCountdown, downloadCalendarIcs } from './calendar.js';
import { initStoryScene } from './scene.js';

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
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

function applySidePerspective(side) {
  document.body.setAttribute('data-side', side);
  const copy = CONFIG.ceremonyCopy[CONFIG.ceremonyMode] || CONFIG.ceremonyCopy.engagement;

  const isGroom = side === 'groom';
  const primary = isGroom ? CONFIG.groom : CONFIG.bride;
  const secondary = isGroom ? CONFIG.bride : CONFIG.groom;

  // Toggle buttons
  document.getElementById('btn-side-groom')?.classList.toggle('is-active', isGroom);
  document.getElementById('btn-side-bride')?.classList.toggle('is-active', !isGroom);

  // Side-specific street/house artwork
  const streetImg = document.getElementById('street-bg-img');
  const facadeImg = document.getElementById('facade-bg-img');
  if (streetImg) {
    streetImg.src = isGroom ? './assets/scenes/street-groom.jpg' : './assets/scenes/street-bride.jpg';
  }
  if (facadeImg) {
    facadeImg.src = isGroom ? './assets/scenes/facade-groom.jpg' : './assets/scenes/facade-bride.jpg';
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

  // Arches portraits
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
      <div style="font-size:1.35em;font-weight:700;letter-spacing:0.08em;color:var(--hs-terra)">
        ${sideObj.teRole} కుటుంబం
      </div>
      <div style="font-family:var(--font-display);font-size:2em;font-weight:700;color:var(--hs-navy);margin:0.15em 0 0.35em">
        ${sideObj.parentsLine}
      </div>
      ${sideObj.familyMembers
        .map((m) => `<div style="font-size:1.3em;color:var(--hs-muted);line-height:1.45"><strong>${m.role}:</strong> ${m.name}</div>`)
        .join('')}
    `;
  };
  renderFamilyBox('family-box-left', primary);
  renderFamilyBox('family-box-right', secondary);

  setText('closing-names', `${primary.shortName || primary.enName} & ${secondary.shortName || secondary.enName}`);
  setText('closing-compliments', `${primary.parentsLine} & ${secondary.parentsLine}`);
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

  // Polaroids
  const polaroidLine = document.getElementById('polaroid-line');
  if (polaroidLine) {
    const polLefts = ['21%', '33%', '45%', '57%', '69%', '81%'];
    const polTilts = [-3, 2.5, -2, 3, -2.5, 2];
    polaroidLine.innerHTML = CONFIG.moments
      .map(
        (m, i) => `
        <div class="hs-pol" style="left:${polLefts[i] || `${21 + i * 12}%`};transform:rotate(${polTilts[i % polTilts.length]}deg)">
          <img src="${m.img}" alt="${m.caption}" />
          <p class="hs-cap">${m.caption}</p>
        </div>`
      )
      .join('');
  }

  // Festivities banners
  const bannersRow = document.getElementById('banners-row');
  if (bannersRow) {
    const bannerLefts =
      CONFIG.festivities.length <= 3
        ? ['38%', '50%', '62%']
        : CONFIG.festivities.length === 4
          ? ['33.45%', '44.48%', '55.52%', '66.55%']
          : ['31%', '41.5%', '52%', '62.5%', '73%'];
    bannersRow.innerHTML = CONFIG.festivities
      .map(
        (f, i) => `
        <article class="hs-banner" style="left:${bannerLefts[i] || `${35 + i * 12}%`}">
          <div class="hs-bt">
            <p class="hs-te" lang="te">${f.teTitle}</p>
            <h3>${f.enTitle}</h3>
            <p>${f.date}</p>
            <p>${f.venue}</p>
          </div>
        </article>`
      )
      .join('');
  }

  // Closing venue card
  setText('closing-venue-name', CONFIG.venue.enName);
  setText('closing-venue-address', CONFIG.venue.enAddress);
}

document.addEventListener('DOMContentLoaded', () => {
  hydrateStaticSections();
  applySidePerspective(CONFIG.defaultSide);
  startIstCountdown(CONFIG.countdownTarget);
  initStoryScene();

  document.getElementById('btn-side-groom')?.addEventListener('click', () => applySidePerspective('groom'));
  document.getElementById('btn-side-bride')?.addEventListener('click', () => applySidePerspective('bride'));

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
  });

  document.getElementById('share-whatsapp-btn')?.addEventListener('click', () => {
    const copy = CONFIG.ceremonyCopy[CONFIG.ceremonyMode] || CONFIG.ceremonyCopy.engagement;
    const text = `${copy.enTitle}: ${CONFIG.groom.enName} & ${CONFIG.bride.enName} on ${CONFIG.displayDate.en}. ${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener noreferrer');
  });
});
