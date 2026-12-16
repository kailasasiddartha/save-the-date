# Vrindavan Raas — Engagement Save-the-Date Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive, GSAP-animated **Engagement Save-the-Date** web app in Vite + React + TypeScript for **Dheeraj Konda & His Bride-to-Be** on **Monday, December 28, 2026** (Wedding to follow in February 2027), capturing the **Vrindavan Raas** visual aesthetic.

**Architecture:** A modular single-page React application composing five vertical visual sections (`HeroSection`, `BlessingsCard`, `TwoSoulsBanner`, `DateMuhurat`, `LotusPondFooter`) with a shared `PetalsOverlay` and pure countdown helper (`getEngagementCountdown`). Custom unwatermarked Indian watercolor/miniature illustrations live in `public/assets/`, and GSAP (`gsap` + `ScrollTrigger`) drives entrance, ambient sway/sunbeam, and scroll-reveal animations.

**Architecture Diagram:**

```mermaid
graph TD
    App[src/App.tsx] --> Petals[PetalsOverlay]
    App --> Hero[HeroSection]
    App --> Blessings[BlessingsCard]
    App --> TwoSouls[TwoSoulsBanner]
    App --> Muhurat[DateMuhurat]
    App --> Footer[LotusPondFooter]
    Muhurat --> Countdown[src/utils/countdown.ts]
```

**Tech Stack:** Vite, React 18, TypeScript, GSAP (`gsap` + `ScrollTrigger`), Bun (`bun`, `bunx`, `bun test`), Google Fonts (`Cormorant Garamond`, `Noto Serif Devanagari`, `Lato`).

**Spec:** [2026-12-16-save-the-date-design.md](file:///d:/projects/save%20the%20date/docs/superpowers/specs/2026-12-16-save-the-date-design.md)

## Global Constraints
- Groom: `Dheeraj Konda`
- Bride: `His Bride-to-Be`
- Occasion: `Engagement Save the Date` (explicitly distinguish Engagement on `Monday, December 28, 2026` from Wedding in `February 2027`)
- Venue & Timing: `Venue to be announced • Invitation to follow`
- Excluded for now: No story timeline, no multi-event schedule cards, no couple portraits, no RSVP form.
- Package manager & scripts: Always use `bun` / `bunx`.
- Respect `prefers-reduced-motion: reduce` for GSAP and CSS ambient animations.

## Review Focus
- Countdown target passed or reached (`now >= Dec 28, 2026`) must clamp to `00` days / `00` hours / `00` minutes without negative numbers.
- Reduced-motion preference (`prefers-reduced-motion: reduce`) must keep all sections visible (`opacity: 1`) without hiding content behind un-triggered GSAP states.
- Narrow mobile viewports (`375px` width) must not overflow horizontally from decorative garlands, dancers, or sunbeams.
- Missing or slow-loading illustration assets must have clean layout reservations (`aspect-ratio` / `alt` text) so text remains legible.
- Exact copy distinction: hero, card, and footer must clearly state **Engagement** is on **December 28, 2026** and **Wedding** is in **February 2027**.

---

### Task 1: Project Scaffolding & Theme Setup

**Files:**
- Create: `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `src/main.tsx`, `src/styles/theme.css`

**Interfaces:**
- Produces: `src/styles/theme.css` (CSS custom properties `--color-cream`, `--color-peach`, `--color-teal`, `--color-gold`, `--font-display`, `--font-devanagari`, `--font-sans`) and working `bun run dev` / `bun run build` / `bun test` scripts.

- [ ] **Step 1: Initialize Vite + React + TypeScript project with Bun**

Run: `bun create vite . --template react-ts` (or scaffold files cleanly if directory is non-empty due to video/docs) and install `gsap`:
`bun add gsap`

- [ ] **Step 2: Configure Google Fonts & page title in `index.html`**

Set `<title>Dheeraj Konda &amp; His Bride-to-Be — Engagement Save the Date</title>` and load `Cormorant Garamond`, `Noto Serif Devanagari`, and `Lato` from Google Fonts.

- [ ] **Step 3: Create `src/styles/theme.css`**

Define the Vrindavan Raas palette (`#fdf6e9` cream, `#fae0bd` sunlit peach, `#0f4c5c` deep peacock teal, `#b8860b` / `#d4a84f` antique gold, `#4a3728` warm umber), typography classes, and `@media (prefers-reduced-motion: reduce)` rules.

- [ ] **Step 4: Verify dev build compiles**

Run: `bun run build`
Expected: Exits with code 0 and outputs `dist/`.

---

### Task 2: Bespoke Vrindavan Raas Illustration Assets

**Files:**
- Create: `public/assets/radha-krishna.png`
- Create: `public/assets/mango-garland.png`
- Create: `public/assets/raas-dancer-left.png`
- Create: `public/assets/raas-dancer-right.png`
- Create: `public/assets/reaching-hands.png`
- Create: `public/assets/lotus-pond-footer.png`
- Create: `public/assets/peacock-feather.png`

**Interfaces:**
- Produces: Transparent or warm-cream-blended watercolor/Indian miniature illustrations in `public/assets/` matching the Vrindavan Raas palette.

- [ ] **Step 1: Generate the 7 custom illustration assets**

Invoke `image-generator` subagent(s) with briefs matching the warm sunlit cream/gold/teal Indian miniature watercolor style seen in `Screen Recording 2026-12-16 180309.mp4`:
1. `radha-krishna.png`: Illustrated Radha and Krishna standing together on a blooming pink lotus, Krishna playing flute, soft sunlit cream background.
2. `mango-garland.png`: Lush green mango leaves with golden-yellow marigold and lemon blossoms, hanging corner garland.
3. `raas-dancer-left.png` & `raas-dancer-right.png`: Classical Indian Raas dancers in pastel/gold lehengas with peacock-feather accents.
4. `reaching-hands.png`: Artistic close-up of Krishna's hand with peacock-feather flute reaching toward a bride's mehndi-adorned hand with gold/red bangles on a warm cream backdrop.
5. `lotus-pond-footer.png`: Serene Vrindavan lotus pond with pink lotuses, Kadamb tree blossoms, and soft golden mist.
6. `peacock-feather.png`: Detailed watercolor peacock feather accent.

- [ ] **Step 2: Verify all 7 files exist in `public/assets/`**

Run: `Get-ChildItem public/assets`
Expected: All 7 `.png` files present and non-empty.

---

### Task 3: Countdown Utility & Unit Tests

**Files:**
- Create: `src/utils/countdown.ts`
- Test: `src/utils/countdown.test.ts`

**Interfaces:**
- Produces: `export interface CountdownResult { days: number; hours: number; minutes: number; isPast: boolean }`
- Produces: `export function getEngagementCountdown(targetIso: string, now?: Date): CountdownResult`

- [ ] **Step 1: Write failing unit tests in `src/utils/countdown.test.ts`**

```ts
import { describe, expect, test } from "bun:test";
import { getEngagementCountdown } from "./countdown";

describe("getEngagementCountdown", () => {
  test("computes days, hours, minutes before Dec 28, 2026", () => {
    const now = new Date("2026-12-16T18:00:00+05:30");
    const result = getEngagementCountdown("2026-12-28T00:00:00+05:30", now);
    expect(result).toEqual({ days: 11, hours: 6, minutes: 0, isPast: false });
  });

  test("clamps to zero when target date has passed", () => {
    const now = new Date("2026-12-29T10:00:00+05:30");
    const result = getEngagementCountdown("2026-12-28T00:00:00+05:30", now);
    expect(result).toEqual({ days: 0, hours: 0, minutes: 0, isPast: true });
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `bun test src/utils/countdown.test.ts`
Expected: FAIL (module not found).

- [ ] **Step 3: Implement `getEngagementCountdown` in `src/utils/countdown.ts`**

Compute remaining milliseconds `Math.max(0, targetMs - now.getTime())`, derive `days`, `hours`, `minutes`, and `isPast`.

- [ ] **Step 4: Run test to verify it passes**

Run: `bun test src/utils/countdown.test.ts`
Expected: PASS (2/2 tests).

---

### Task 4: Sunlit Hero & Floating Petals (`HeroSection` & `PetalsOverlay`)

**Files:**
- Create: `src/components/PetalsOverlay.tsx`
- Create: `src/components/HeroSection.tsx`
- Create: `src/components/HeroSection.css`

**Interfaces:**
- Produces: `export function PetalsOverlay(): JSX.Element`
- Produces: `export function HeroSection(): JSX.Element`

- [ ] **Step 1: Build `PetalsOverlay.tsx`**

Render lightweight SVG/CSS petals drifting across the viewport, disabled/static under `prefers-reduced-motion: reduce`.

- [ ] **Step 2: Build `HeroSection.tsx` and `HeroSection.css`**

Include:
- Rotating sunlit radial rays background (`conic-gradient` / CSS).
- Top-left & top-right `mango-garland.png` corners (clipped cleanly on mobile so zero horizontal overflow).
- Centered text: `राधे राधे`, *"With the heart's first vow, you are invited to the engagement of"*, **`Dheeraj Konda & His Bride-to-Be`**, `MONDAY, 28 DECEMBER 2026 • VENUE TO BE ANNOUNCED`, `Wedding to follow in February 2027`.
- Centered `radha-krishna.png` on lotus flanked by `raas-dancer-left.png` and `raas-dancer-right.png` (hidden or scaled cleanly on narrow mobile).
- Bottom *"SCROLL • FOLLOW THE FLUTE"* prompt.
- GSAP entrance timeline (`gsap.context` inside `useEffect`, respecting `prefers-reduced-motion`).

---

### Task 5: Blessings Card & "Two Souls, One Song" (`BlessingsCard` & `TwoSoulsBanner`)

**Files:**
- Create: `src/components/BlessingsCard.tsx`
- Create: `src/components/TwoSoulsBanner.tsx`
- Create: `src/components/Sections.css`

**Interfaces:**
- Produces: `export function BlessingsCard(): JSX.Element`
- Produces: `export function TwoSoulsBanner(): JSX.Element`

- [ ] **Step 1: Build `BlessingsCard.tsx`**

Include:
- Hanging mango-leaf garland divider + `peacock-feather.png` accent.
- Elevated cream card with antique gold border:
  - `श्री राधा कृष्णाय नमः`
  - `With the blessings of Shri Radha Krishna`
  - *"You are warmly invited to save the date for the engagement ceremony of"*
  - **`Dheeraj Konda & His Bride-to-Be`**
  - `Monday, December 28, 2026`
  - `Venue to be announced • Invitation to follow`
  - `Wedding celebrations to follow in February 2027`

- [ ] **Step 2: Build `TwoSoulsBanner.tsx`**

Include:
- `शुभ जोड़ी` / **`Two souls, one song`**
- Centered `reaching-hands.png` artwork with soft radial vignette blend and GSAP `ScrollTrigger` reveal.

---

### Task 6: Shubh Muhurat Date Highlight & Lotus Pond Footer (`DateMuhurat` & `LotusPondFooter`)

**Files:**
- Create: `src/components/DateMuhurat.tsx`
- Create: `src/components/LotusPondFooter.tsx`

**Interfaces:**
- Consumes: `getEngagementCountdown` from `../utils/countdown`
- Produces: `export function DateMuhurat(): JSX.Element`
- Produces: `export function LotusPondFooter(): JSX.Element`

- [ ] **Step 1: Build `DateMuhurat.tsx`**

Include:
- `शुभ मुहूर्त` / `ENGAGEMENT SAVE THE DATE`
- Ornate calendar-style centerpiece: `MONDAY` | **`28`** | `DECEMBER 2026`
- `Venue to be announced • Invitation to follow`
- Live 1-minute-interval countdown (`Days`, `Hours`, `Minutes`) to `2026-12-28T00:00:00+05:30` using `getEngagementCountdown`.
- Subtle pill note: `Wedding to follow in February 2027`.

- [ ] **Step 2: Build `LotusPondFooter.tsx`**

Include:
- `lotus-pond-footer.png` serene backdrop with soft top fade.
- `peacock-feather.png` emblem, **`Dheeraj Konda & His Bride-to-Be`**, `28 DECEMBER 2026 • ENGAGEMENT SAVE THE DATE`, `Wedding in February 2027 • Invitation to follow`.

---

### Task 7: Integration, Production Build & Browser Visual Verification

**Files:**
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: `PetalsOverlay`, `HeroSection`, `BlessingsCard`, `TwoSoulsBanner`, `DateMuhurat`, `LotusPondFooter`.

- [ ] **Step 1: Wire all sections in `src/App.tsx`**

Register `gsap.registerPlugin(ScrollTrigger)` once, render `PetalsOverlay` and the 5 vertical sections inside `<main>`.

- [ ] **Step 2: Run unit tests and production build**

Run: `bun test` and `bun run build`
Expected: All tests pass and `vite build` succeeds with 0 errors.

- [ ] **Step 3: Visual verification in browser**

Start `bun run dev` and inspect desktop (`1440x900`) and mobile (`375x812`) views via browser subagent to verify illustrations, typography, scroll reveals, no horizontal overflow, and exact Save-the-Date copy.
