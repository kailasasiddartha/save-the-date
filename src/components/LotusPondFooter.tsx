import "./Sections.css";

/**
 * Clean Vrindavan closing footer with flute & peacock feather emblem
 * matching the bottom of the RSVP screenshot.
 */
export function LotusPondFooter() {
  return (
    <footer className="pond-footer">
      <div className="pond-caption">
        <div className="pond-emblem" aria-hidden="true">
          <svg viewBox="0 0 180 28" className="pond-flute-svg">
            <rect x="14" y="12" width="136" height="5" rx="2.5" fill="#c99c4a" />
            <circle cx="48" cy="14.5" r="1.3" fill="#4a3728" />
            <circle cx="62" cy="14.5" r="1.3" fill="#4a3728" />
            <circle cx="76" cy="14.5" r="1.3" fill="#4a3728" />
            <circle cx="90" cy="14.5" r="1.3" fill="#4a3728" />
            <circle cx="104" cy="14.5" r="1.3" fill="#4a3728" />
          </svg>
          <img
            src="/assets/peacock-feather.png"
            alt=""
            className="pond-feather"
          />
        </div>

        <p className="pond-names font-display">
          Dheeraj Konda <span>&amp;</span> His Bride&#8209;to&#8209;Be
        </p>
        <p className="pond-meta">
          28 DECEMBER 2026 &nbsp;•&nbsp; ENGAGEMENT SAVE THE DATE
        </p>
        <p className="pond-sub">
          Wedding in February 2027 &nbsp;•&nbsp; Venue to be announced &nbsp;•&nbsp; Invitation to follow
        </p>
      </div>
    </footer>
  );
}
