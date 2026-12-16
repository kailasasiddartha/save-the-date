import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./Sections.css";

interface Milestone {
  date: string;
  title: string;
  description: string;
  side: "left" | "right";
}

const MILESTONES: Milestone[] = [
  {
    date: "28 DECEMBER 2026",
    title: "The Engagement",
    description:
      "Two families come together with elders' blessings as Dheeraj Konda & His Bride-to-Be exchange rings.",
    side: "left",
  },
  {
    date: "JANUARY 2027",
    title: "Pre-Wedding Festivities",
    description:
      "Music, laughter, and marigold garlands as both homes prepare for the auspicious celebrations.",
    side: "right",
  },
  {
    date: "FEBRUARY 2027",
    title: "The Sacred Wedding",
    description:
      "Seven vows around the sacred fire, surrounded by family, friends, and Vrindavan's grace.",
    side: "left",
  },
];

/**
 * "Our story, down the river" timeline matching 0:20 - 0:22 of the video:
 * Vertical flowing Yamuna river with alternating diya-on-leaf milestone cards.
 */
export function RiverTimeline() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".river-card",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".river-track",
            start: "top 82%",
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
      className="river-section"
      aria-label="Our journey down the river"
    >
      <p className="section-devanagari font-devanagari">यमुना तट की कथा</p>
      <h2 className="section-title font-display">Our journey, down the river</h2>

      <div className="river-track">
        <svg
          className="river-stream-svg"
          viewBox="0 0 120 700"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="yamunaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#93c5d6" stopOpacity="0" />
              <stop offset="12%" stopColor="#88c2d6" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#6eb2c9" stopOpacity="0.55" />
              <stop offset="88%" stopColor="#88c2d6" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#93c5d6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M60 0 C28 115, 92 230, 60 350 C28 470, 92 585, 60 700"
            fill="none"
            stroke="url(#yamunaGrad)"
            strokeWidth="44"
            strokeLinecap="round"
          />
          <path
            d="M60 0 C28 115, 92 230, 60 350 C28 470, 92 585, 60 700"
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="3"
            strokeDasharray="10 14"
          />
        </svg>

        {MILESTONES.map((item) => (
          <div key={item.title} className={`river-row river-row--${item.side}`}>
            <article className="river-card">
              <img
                src="/assets/diya-leaf.png"
                alt=""
                aria-hidden="true"
                className="river-diya"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <span className="river-year">{item.date}</span>
              <h3 className="river-card-title font-display">{item.title}</h3>
              <p className="river-card-desc">{item.description}</p>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
