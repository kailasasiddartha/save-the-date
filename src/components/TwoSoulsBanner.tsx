import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./Sections.css";

/**
 * "Two souls, one song" section matching 0:13 - 0:19 of the video:
 * 1. Scroll-scrubbed reaching hands (Krishna's flute hand & Bride's mehndi hand)
 * 2. Blooming pink lotus pedestals revealing Groom & Bride medallions + Kamdhenu cow
 */
export function TwoSoulsBanner() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".twosouls-header",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".twosouls-hand--left",
        { x: -130, opacity: 0.35 },
        {
          x: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".twosouls-art-wrap",
            start: "top 88%",
            end: "center 55%",
            scrub: 0.9,
          },
        }
      );

      gsap.fromTo(
        ".twosouls-hand--right",
        { x: 130, opacity: 0.35 },
        {
          x: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".twosouls-art-wrap",
            start: "top 88%",
            end: "center 55%",
            scrub: 0.9,
          },
        }
      );

      gsap.fromTo(
        ".lotus-pedestal",
        { y: 36, scale: 0.88, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.95,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".lotus-pedestals-row",
            start: "top 84%",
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
      className="twosouls-section"
      aria-label="Two souls, one song"
    >
      <div className="twosouls-content">
        <div className="twosouls-header">
          <p className="section-devanagari font-devanagari">शुभ जोड़ी</p>
          <h2 className="section-title font-display">Two souls, one song</h2>
        </div>

        <div className="twosouls-art-wrap">
          <img
            src="/assets/reaching-hands.png"
            alt="Krishna's hand with peacock-feather flute reaching toward a bride's mehndi-adorned hand"
            className="twosouls-art twosouls-hand--left"
          />
          <img
            src="/assets/reaching-hands.png"
            alt=""
            aria-hidden="true"
            className="twosouls-art twosouls-art--overlay twosouls-hand--right"
          />
        </div>

        {/* Lotus pedestals row matching 0:17 - 0:19 of the video */}
        <div className="lotus-pedestals-row">
          <img
            src="/assets/sacred-cow.png"
            alt="Sacred Kamdhenu cow"
            className="sacred-cow-accent"
          />

          <div className="lotus-pedestal">
            <div className="lotus-aura" aria-hidden="true" />
            <div className="lotus-medallion">
              <span className="lotus-monogram font-display">DK</span>
            </div>
            <h3 className="pedestal-name font-display">Dheeraj Konda</h3>
            <p className="pedestal-role">The Groom • Konda Family</p>
          </div>

          <div className="lotus-center-bloom" aria-hidden="true">
            <svg viewBox="0 0 80 56" className="lotus-svg">
              <path d="M40 6 C30 22, 26 36, 40 48 C54 36, 50 22, 40 6Z" fill="#f3a6be" />
              <path d="M40 48 C22 40, 14 28, 12 18 C24 22, 32 32, 40 48Z" fill="#f7bfd1" />
              <path d="M40 48 C58 40, 66 28, 68 18 C56 22, 48 32, 40 48Z" fill="#f7bfd1" />
              <path d="M16 48 Q40 54 64 48" stroke="#8ec1b3" strokeWidth="2.5" fill="none" />
            </svg>
          </div>

          <div className="lotus-pedestal">
            <div className="lotus-aura" aria-hidden="true" />
            <div className="lotus-medallion lotus-medallion--bride">
              <span className="lotus-monogram font-display">ॐ</span>
            </div>
            <h3 className="pedestal-name font-display">His Bride&#8209;to&#8209;Be</h3>
            <p className="pedestal-role">The Bride • Name to follow</p>
          </div>

          <img
            src="/assets/sacred-cow.png"
            alt=""
            aria-hidden="true"
            className="sacred-cow-accent sacred-cow-accent--right"
          />
        </div>
      </div>
    </section>
  );
}
