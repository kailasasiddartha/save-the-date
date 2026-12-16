import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./Sections.css";

interface WeddingEvent {
  hindi: string;
  name: string;
  dateTime: string;
  venue: string;
  note: string;
  side: "left" | "right";
  cardArt: string;
  dancerImg: string;
}

const EVENTS: WeddingEvent[] = [
  {
    hindi: "सगाई",
    name: "Engagement",
    dateTime: "MON, 28 DEC 2026 • TIME TBA",
    venue: "Venue to be announced",
    note: "A joyful evening of blessings, rings, and family togetherness.",
    side: "left",
    cardArt: "/assets/peacock-feather.png",
    dancerImg: "/assets/raas-dancer-left.png",
  },
  {
    hindi: "हल्दी",
    name: "Haldi",
    dateTime: "FEB 2027 • MORNING (DATE TBA)",
    venue: "Venue to be announced",
    note: "Turmeric, marigold petals, and folk songs in the morning sun.",
    side: "right",
    cardArt: "/assets/diya-leaf.png",
    dancerImg: "/assets/raas-dancer-right.png",
  },
  {
    hindi: "मेहंदी",
    name: "Mehendi",
    dateTime: "FEB 2027 • AFTERNOON (DATE TBA)",
    venue: "Venue to be announced",
    note: "Henna, dholak rhythms, and vibrant hues by the courtyard.",
    side: "left",
    cardArt: "/assets/mango-garland.png",
    dancerImg: "/assets/raas-dancer-left.png",
  },
  {
    hindi: "संगीत",
    name: "Sangeet",
    dateTime: "FEB 2027 • EVENING (DATE TBA)",
    venue: "Venue to be announced",
    note: "A night of music, Raas dances, and celebration under the stars.",
    side: "right",
    cardArt: "/assets/raas-dancer-right.png",
    dancerImg: "/assets/raas-dancer-left.png",
  },
  {
    hindi: "फेरे",
    name: "Pheras & Reception",
    dateTime: "FEB 2027 • MUHURAT TBA",
    venue: "Venue to be announced",
    note: "Seven rounds of the sacred fire followed by a grand feast.",
    side: "left",
    cardArt: "/assets/radha-krishna.png",
    dancerImg: "/assets/raas-dancer-right.png",
  },
];

/**
 * Hanging golden-framed celebration cards with dual striped cords,
 * gentle pendulum tilt, sunlit art window, and flanking Raas dancers.
 */
export function EventsShowcase() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".event-row",
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.14,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".events-thread-wrap",
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.to(".event-card--left", {
        rotation: -0.6,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        transformOrigin: "top center",
      });

      gsap.to(".event-card--right", {
        rotation: 0.6,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        transformOrigin: "top center",
      });

      gsap.to(".matki-img", {
        rotation: 2.5,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        transformOrigin: "top center",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="events-section"
      aria-label="Ceremonies and Celebrations"
    >
      <p className="section-devanagari font-devanagari">उत्सव</p>
      <h2 className="section-title font-display">The Celebrations</h2>

      <div className="events-thread-wrap">
        <div className="events-center-thread" aria-hidden="true" />

        {EVENTS.map((ev) => (
          <div key={ev.name} className={`event-row event-row--${ev.side}`}>
            <div className="event-card-col">
              <article className={`event-card event-card--${ev.side}`}>
                <span className="event-rope event-rope--left" aria-hidden="true" />
                <span className="event-rope event-rope--right" aria-hidden="true" />

                <div className="event-card-top">
                  <img
                    src={ev.cardArt}
                    alt=""
                    aria-hidden="true"
                    className="event-card-art"
                  />
                </div>

                <div className="event-card-bottom">
                  <p className="event-hindi font-devanagari">{ev.hindi}</p>
                  <h3 className="event-name font-display">{ev.name}</h3>
                  <p className="event-datetime">{ev.dateTime}</p>
                  <p className="event-venue">{ev.venue}</p>
                  <p className="event-note">{ev.note}</p>
                  <span className="event-directions">DETAILS TO FOLLOW</span>
                </div>
              </article>
            </div>

            <div className="event-thread-node" aria-hidden="true" />

            <div className="event-dancer-col">
              <img
                src={ev.dancerImg}
                alt=""
                aria-hidden="true"
                className="event-dancer"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="matki-divider" aria-hidden="true">
        <img src="/assets/hanging-matki.png" alt="" className="matki-img" />
      </div>
    </section>
  );
}
