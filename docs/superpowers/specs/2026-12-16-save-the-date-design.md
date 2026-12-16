# Vrindavan Raas — Engagement Save-the-Date Design

## Intent & Purpose
A custom, paid **Engagement Save-the-Date** website in the concept/pitch phase to share the visual vision directly with others, inspired by the **Vrindavan Raas** aesthetic in [Screen Recording 2026-12-16 180309.mp4](file:///d:/projects/save%20the%20date/Screen%20Recording%202026-12-16%20180309.mp4). The architecture is modular so venue details, bride details, additional ceremonies, and RSVP can be added later.

## Event & Couple Details
- **Groom:** Dheeraj Konda
- **Bride:** His Bride-to-Be
- **Occasion:** Engagement Save the Date (Wedding to follow in February 2027)
- **Engagement Date:** Monday, December 28, 2026
- **Venue & Timing:** Venue to be announced • Invitation to follow

## Goals, Non-Goals & Constraints
- **Goals:**
  - Recreate the warm, sunlit Vrindavan Raas visual language: cream/peach radial glow, rotating sun-rays, floating petals, mango-leaf garlands, Radha-Krishna centerpiece, Raas dancers, reaching hands, and lotus pond footer.
  - Responsive layout across desktop and mobile.
  - Smooth entrance and scroll-triggered animations using GSAP.
- **Non-Goals (Excluded for Now):**
  - No love-story river timeline (arranged marriage).
  - No multi-event schedule cards (Haldi, Mehendi, Sangeet, Pheras, Reception).
  - No individual couple portrait reveal or RSVP form/backend.
- **Constraints:**
  - Built with **Vite + React + TypeScript + GSAP** using `bun`.
  - Custom unwatermarked Indian watercolor/miniature artwork generated into `public/assets/`.

## Approaches Considered
1. **Static HTML / CSS / JS + Custom Artwork** — Zero-build, fast to open anywhere, but less modular for future dynamic features.
2. **Vite + React + GSAP (Selected)** — Component-based React SPA with GSAP animations, making it straightforward to expand into a full wedding site with dynamic routes or RSVP later.

## Page Structure & Visual Sections
1. **Sunlit Vrindavan Hero (`HeroSection`)**
   - Warm cream-to-peach radial burst with slowly rotating sunbeams and drifting flower petals.
   - Mango-leaf & marigold garlands framing the top corners; lotus pond edge along the bottom.
   - Centered Radha-Krishna illustration on a pink lotus, flanked by Raas dancers.
   - Typography: *"राधे राधे"*, *"With the heart's first vow, you are invited to the engagement of"*, **"Dheeraj Konda & His Bride-to-Be"**, *"MONDAY, 28 DECEMBER 2026 • VENUE TO BE ANNOUNCED"*, and *"SCROLL • FOLLOW THE FLUTE"*.
2. **Blessings & Announcement Card (`BlessingsCard`)**
   - Hanging mango-leaf garland divider and peacock feather accent.
   - Cream card: *"श्री राधा कृष्णाय नमः / With the blessings of Shri Radha Krishna"*, formal engagement Save-the-Date message for Dheeraj Konda & His Bride-to-Be, and *"Venue to be announced • Invitation to follow"*.
3. **"Two Souls, One Song" Visual Showcase (`TwoSoulsBanner`)**
   - *"शुभ जोड़ी / Two souls, one song"* with the reaching-hands motif (Krishna's hand with peacock-feather flute & bride's mehndi-adorned hand), without portrait placeholders.
4. **Shubh Muhurat Date & Countdown (`DateMuhurat`)**
   - Ornate calendar-style centerpiece highlighting **Monday, December 28, 2026** (*"शुभ मुहूर्त"*), a live countdown (Days / Hours / Minutes), and *"Venue to be announced • Invitation to follow"*.
5. **Vrindavan Lotus Pond Footer (`LotusPondFooter`)**
   - Kadamb tree & lotus pond backdrop with *"Dheeraj Konda & His Bride-to-Be"*, *"28 DECEMBER 2026 • ENGAGEMENT SAVE THE DATE"*, and peacock-feather emblem.

## Left to the Builder
- Exact color palette tokens, Google Fonts pairing (serif display + Devanagari + clean sans), GSAP scroll choreography, and generating clean illustration assets.
