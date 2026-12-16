import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { getEngagementCountdown } from "../utils/countdown";
import "./Sections.css";

const ENGAGEMENT_ISO = "2026-12-28T00:00:00+05:30";

function padTwo(n: number): string {
  return String(n).padStart(2, "0");
}

/**
 * Ornate "Shubh Muhurat" calendar centerpiece and live countdown
 * to Monday, December 28, 2026.
 */
export function DateMuhurat() {
  const sectionRef = useRef<HTMLElement>(null);
  const [remaining, setRemaining] = useState(() =>
    getEngagementCountdown(ENGAGEMENT_ISO)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining(getEngagementCountdown(ENGAGEMENT_ISO));
    }, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".muhurat-card",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".muhurat-card",
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".countdown-box",
        { scale: 0.84, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.7,
          stagger: 0.14,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: ".countdown-grid",
            start: "top 88%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="muhurat-section"
      aria-label="Engagement Date and Countdown"
    >
      <div className="muhurat-card">
        <p className="section-devanagari font-devanagari">शुभ मुहूर्त</p>
        <p className="muhurat-eyebrow">ENGAGEMENT SAVE THE DATE</p>

        <div className="muhurat-date-lockup">
          <span className="muhurat-side">MONDAY</span>
          <span className="muhurat-day">28</span>
          <span className="muhurat-side">DECEMBER 2026</span>
        </div>

        <p className="muhurat-venue">
          Venue to be announced &nbsp;•&nbsp; Invitation to follow
        </p>

        <div className="countdown-grid" aria-label="Countdown to Engagement">
          <div className="countdown-box">
            <span className="countdown-value">{padTwo(remaining.days)}</span>
            <span className="countdown-label">Days</span>
          </div>
          <div className="countdown-box">
            <span className="countdown-value">{padTwo(remaining.hours)}</span>
            <span className="countdown-label">Hours</span>
          </div>
          <div className="countdown-box">
            <span className="countdown-value">{padTwo(remaining.minutes)}</span>
            <span className="countdown-label">Minutes</span>
          </div>
        </div>

        <p className="blessings-wedding-note">
          Wedding to follow in February 2027
        </p>
      </div>
    </section>
  );
}
