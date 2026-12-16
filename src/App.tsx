import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PetalsOverlay } from "./components/PetalsOverlay";
import { HeroSection } from "./components/HeroSection";
import { BlessingsCard } from "./components/BlessingsCard";
import { TwoSoulsBanner } from "./components/TwoSoulsBanner";
import { RiverTimeline } from "./components/RiverTimeline";
import { EventsShowcase } from "./components/EventsShowcase";
import { DateMuhurat } from "./components/DateMuhurat";
import { RsvpSection } from "./components/RsvpSection";
import { LotusPondFooter } from "./components/LotusPondFooter";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  return (
    <>
      <PetalsOverlay />
      <main className="vrindavan-main">
        <HeroSection />
        <BlessingsCard />
        <TwoSoulsBanner />
        <RiverTimeline />
        <EventsShowcase />
        <DateMuhurat />
        <RsvpSection />
        <LotusPondFooter />
      </main>
    </>
  );
}
