import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./HeroSection.css";

/**
 * Sunlit Vrindavan Raas hero section matching the reference video:
 * - Rotating sunbeams & floating petals
 * - Radha-Krishna rising onto the lotus center (transparent PNG)
 * - 4 flanking Gopikas / Raas dancers (2 left, 2 right, transparent PNGs)
 * - Mango-leaf & marigold corner garlands
 */
export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

      tl.fromTo(
        ".hero-fade",
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.08 }
      )
        .fromTo(
          ".hero-centerpiece",
          { y: 120, scale: 0.9, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 1.3, ease: "power3.out" },
          "-=0.3"
        )
        .fromTo(
          ".hero-garland-img",
          { x: -45, y: -35, opacity: 0 },
          { x: 0, y: 0, opacity: 1, duration: 0.95 },
          "-=0.8"
        )
        .fromTo(
          ".hero-dancer--left-outer, .hero-dancer--left-inner",
          { x: -110, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.0, stagger: 0.14 },
          "-=0.65"
        )
        .fromTo(
          ".hero-dancer--right-outer, .hero-dancer--right-inner",
          { x: 110, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.0, stagger: 0.14 },
          "<"
        );

      gsap.to(".hero-garland-img", {
        rotation: 2.2,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        transformOrigin: "top left",
      });

      gsap.to(".hero-dancer", {
        y: -7,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        stagger: 0.35,
        ease: "sine.inOut",
      });

      gsap.to(".hero-stage", {
        y: -32,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="hero-section" aria-label="Engagement Save the Date">
      <div className="hero-sunbeams" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="hero-garland hero-garland--left" aria-hidden="true">
        <img src="/assets/mango-garland.png" alt="" className="hero-garland-img" />
      </div>
      <div className="hero-garland hero-garland--right" aria-hidden="true">
        <img src="/assets/mango-garland.png" alt="" className="hero-garland-img" />
      </div>

      <div className="hero-inner">
        <div className="hero-header">
          <p className="hero-fade hero-mantra font-devanagari">राधे राधे</p>
          <p className="hero-fade hero-eyebrow">
            With the heart&apos;s first vow, you are invited to the engagement of
          </p>

          <h1 className="hero-fade hero-couple font-display">
            Dheeraj Konda <span className="hero-amp">&amp;</span> His Bride-to-Be
          </h1>

          <p className="hero-fade hero-meta">
            MONDAY, 28 DECEMBER 2026 &nbsp;•&nbsp; VENUE TO BE ANNOUNCED
          </p>
          <p className="hero-fade hero-subnote">
            Engagement Save the Date &nbsp;•&nbsp; Wedding in February 2027
          </p>
        </div>

        <div className="hero-stage">
          <img
            src="/assets/raas-dancer-left.png"
            alt="Gopika Raas dancer"
            className="hero-dancer hero-dancer--left-outer"
          />
          <img
            src="/assets/raas-dancer-right.png"
            alt="Gopika Raas dancer"
            className="hero-dancer hero-dancer--left-inner hero-dancer--flipped"
          />

          <img
            src="/assets/radha-krishna.png"
            alt="Radha and Krishna standing on a pink lotus"
            className="hero-centerpiece"
          />

          <img
            src="/assets/raas-dancer-left.png"
            alt="Gopika Raas dancer"
            className="hero-dancer hero-dancer--right-inner hero-dancer--flipped"
          />
          <img
            src="/assets/raas-dancer-right.png"
            alt="Gopika Raas dancer"
            className="hero-dancer hero-dancer--right-outer"
          />
        </div>

        <a href="#blessings" className="hero-fade hero-scroll-cue">
          SCROLL &nbsp;•&nbsp; FOLLOW THE FLUTE
        </a>
      </div>

      <div className="hero-pond-edge" aria-hidden="true">
        <img src="/assets/lotus-pond-footer.jpg" alt="" className="hero-pond-img" />
      </div>
    </section>
  );
}
