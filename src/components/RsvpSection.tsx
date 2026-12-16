import { useState, type FormEvent } from "react";
import "./Sections.css";

const EVENT_OPTIONS = ["Engagement", "Haldi", "Mehendi", "Sangeet", "Wedding"];

/**
 * "Will you join the Raas?" RSVP card over the full-bleed Vrindavan
 * lotus pond & Radha-Krishna landscape matching the reference screenshot.
 */
export function RsvpSection() {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [selectedEvents, setSelectedEvents] = useState<string[]>([
    "Engagement",
    "Haldi",
    "Mehendi",
    "Sangeet",
    "Wedding",
  ]);
  const [guests, setGuests] = useState("");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleEvent = (ev: string) => {
    setSelectedEvents((prev) =>
      prev.includes(ev) ? prev.filter((item) => item !== ev) : [...prev, ev]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="rsvp-section" aria-label="RSVP">
      <div className="rsvp-scene" aria-hidden="true">
        <img
          src="/assets/lotus-pond-footer.jpg"
          alt=""
          className="rsvp-landscape-img"
        />
        <img
          src="/assets/diya-leaf.png"
          alt=""
          className="rsvp-floating-diya"
        />
        <img
          src="/assets/radha-krishna.png"
          alt=""
          className="rsvp-krishna-right"
        />
      </div>

      <div className="rsvp-card">
        <p className="rsvp-hindi font-devanagari">पधारिए</p>
        <h2 className="rsvp-title font-display">Will you join the Raas?</h2>

        {submitted ? (
          <div className="rsvp-thanks" role="status">
            <p className="rsvp-thanks-heading font-display">
              Dhanyavaad, {name.trim() || "Dear Guest"}!
            </p>
            <p className="rsvp-thanks-body">
              Your response has been noted for the concept preview. Full RSVP
              and venue details will follow with the formal invitation.
            </p>
            <button
              type="button"
              className="rsvp-submit-btn"
              onClick={() => setSubmitted(false)}
            >
              UPDATE RESPONSE
            </button>
          </div>
        ) : (
          <form className="rsvp-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your name"
              aria-label="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rsvp-input"
              required
            />

            <fieldset className="rsvp-fieldset">
              <legend className="rsvp-legend">Will you be joining us?</legend>
              <div className="rsvp-radios">
                <label className="rsvp-choice">
                  <input
                    type="radio"
                    name="attending"
                    checked={attending === "yes"}
                    onChange={() => setAttending("yes")}
                  />
                  <span>Yes, joyfully</span>
                </label>
                <label className="rsvp-choice">
                  <input
                    type="radio"
                    name="attending"
                    checked={attending === "no"}
                    onChange={() => setAttending("no")}
                  />
                  <span>Sorry, cannot make it</span>
                </label>
              </div>
            </fieldset>

            <fieldset className="rsvp-fieldset">
              <legend className="rsvp-legend">Which events will you attend?</legend>
              <div className="rsvp-checks">
                {EVENT_OPTIONS.map((ev) => (
                  <label key={ev} className="rsvp-choice">
                    <input
                      type="checkbox"
                      checked={selectedEvents.includes(ev)}
                      onChange={() => toggleEvent(ev)}
                    />
                    <span>{ev}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <input
              id="guest-count"
              type="number"
              min={1}
              max={15}
              placeholder="How many guests?"
              aria-label="How many guests?"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="rsvp-input"
            />

            <textarea
              rows={3}
              placeholder="A note for the couple"
              aria-label="A note for the couple"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="rsvp-textarea"
            />

            <button type="submit" className="rsvp-submit-btn">
              SEND RSVP
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
