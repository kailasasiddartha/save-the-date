/**
 * Live IST Countdown & Client-Side .ics Calendar Export
 */
export function startIstCountdown(targetIso) {
  const targetMs = new Date(targetIso).getTime();
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-minutes');
  const secondsEl = document.getElementById('cd-seconds');

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl || Number.isNaN(targetMs)) {
    return;
  }

  const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

  const last = { d: '', h: '', m: '', s: '' };

  const tick = () => {
    const diff = Math.max(0, targetMs - Date.now());
    const totalSec = Math.floor(diff / 1000);
    const days = String(Math.floor(totalSec / 86400));
    const hours = pad(Math.floor((totalSec % 86400) / 3600));
    const minutes = pad(Math.floor((totalSec % 3600) / 60));
    const seconds = pad(totalSec % 60);

    if (days !== last.d) { daysEl.textContent = days; last.d = days; }
    if (hours !== last.h) { hoursEl.textContent = hours; last.h = hours; }
    if (minutes !== last.m) { minutesEl.textContent = minutes; last.m = minutes; }
    if (seconds !== last.s) { secondsEl.textContent = seconds; last.s = seconds; }
  };

  tick();
  const id = window.setInterval(tick, 1000);
  return () => window.clearInterval(id);
}

function formatUtcIcsDate(isoString) {
  const date = new Date(isoString);
  const pad = (n) => String(n).padStart(2, '0');
  return (
    date.getUTCFullYear() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    'T' +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    'Z'
  );
}

function escapeIcsText(val) {
  return String(val || '')
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function downloadCalendarIcs(config) {
  const copy = config.ceremonyCopy[config.ceremonyMode] || config.ceremonyCopy.engagement;
  const title = `${copy.enTitle} — ${config.groom.enName} & ${config.bride.enName}`;
  const location = config.googleMapsUrl
    ? `${config.venue.enName} (${config.googleMapsUrl})`
    : config.venue.enName;

  const descriptionNote = config.venue.enNote || config.venue.enAddress || '';
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Dheeraj & Varsha//Save the Date//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:dheeraj-varsha-20270221@savethedate',
    `DTSTAMP:${formatUtcIcsDate(new Date().toISOString())}`,
    `DTSTART:${formatUtcIcsDate(config.calendar.startIso)}`,
    `DTEND:${formatUtcIcsDate(config.calendar.endIso)}`,
    `SUMMARY:${escapeIcsText(title)}`,
    `DESCRIPTION:${escapeIcsText(descriptionNote ? `${config.displayDate.en} — ${descriptionNote}` : config.displayDate.en)}`,
    `LOCATION:${escapeIcsText(location)}`,
    'STATUS:CONFIRMED',
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcsText(`Reminder: ${title}`)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = config.calendar.filename || 'save-the-date.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
