import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./Sections.css";

/**
 * Hanging mango-leaf garland divider and formal blessings invitation card
 * matching the Vrindavan Raas video.
 */
export function BlessingsCard() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".toran-divider",
        { y: -22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 88%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".blessings-card",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".blessings-card",
            start: "top 86%",
            once: true,
          },
        }
      );

      gsap.to(".blessings-feather", {
        y: -5,
        rotation: 3,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="blessings"
      ref={sectionRef}
      className="blessings-section"
      aria-label="Blessings and Invitation"
    >
      <div className="toran-divider" aria-hidden="true">
        <img src="/assets/mango-garland.png" alt="" className="toran-img toran-img--left" />
        <img src="/assets/mango-garland.png" alt="" className="toran-img toran-img--right" />
      </div>

      <article className="blessings-card">
        <img
          src="/assets/peacock-feather.png"
          alt=""
          aria-hidden="true"
          className="blessings-feather"
        />

        <p className="blessings-sanskrit font-devanagari">श्री राधा कृष्णाय नमः</p>
        <h2 className="blessings-heading font-display">
          With the blessings of{" "}
          <span className="nowrap">Shri Radha Krishna</span>
        </h2>

        <div className="blessings-parents">
          <p>Smt. &amp; Shri Konda Family</p>
          <p className="blessings-parents-sub">together with the Bride&apos;s Family</p>
        </div>

        <div className="gold-rule" aria-hidden="true" />

        <p className="blessings-invite">
          joyfully invite you to save the date for the auspicious
          <strong> Engagement Ceremony</strong> of
        </p>

        <p className="blessings-names font-display">
          Dheeraj Konda <span>&amp;</span>{" "}
          <span className="nowrap">His Bride&#8209;to&#8209;Be</span>
        </p>

        <p className="blessings-date">Monday, December 28, 2026</p>
        <p className="blessings-venue">Venue to be announced &nbsp;•&nbsp; Invitation to follow</p>
        <p className="blessings-wedding-note">
          Wedding Celebrations in February 2027
        </p>
      </article>
    </section>
  );
}
